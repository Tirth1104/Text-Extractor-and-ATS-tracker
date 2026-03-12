import pytesseract
from PIL import Image
import os
import fitz  # PyMuPDF

# Uncomment and modify the line below if Tesseract is not in your system PATH (especially on Windows)
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

def extract_text_from_image(file_storage):
    """
    Extracts text from an uploaded image file using Tesseract OCR.
    """
    from PIL import ImageEnhance, ImageOps

    # Open the image using PIL
    image = Image.open(file_storage.stream)
    
    # Preprocess the image to improve OCR accuracy
    # Convert to grayscale
    image = image.convert('L')
    
    # Enhance contrast
    enhancer = ImageEnhance.Contrast(image)
    image = enhancer.enhance(2.0)
    
    # Configure custom parameters:
    # OEM 3: Default LSTM
    # PSM 11: Sparse text. Find as much text as possible in no particular order.
    # (Alternatively PSM 3 for fully automatic page segmentation)
    custom_config = r'--oem 3 --psm 11'
    
    # Extract text
    text = pytesseract.image_to_string(image, config=custom_config)
    
    cleaned_text = text.strip()
    
    # Filter out pure noise (e.g., Tesseract hallucinating text from high-contrast edges in photos)
    import re
    
    # Heuristic 1: Does it have at least one valid word? 
    # Let's require at least one 4+ letter word OR multiple 3-letter words to rule out "oot", "ba", "By "
    words = re.findall(r'[A-Za-z]+', cleaned_text)
    long_words = [w for w in words if len(w) >= 4]
    medium_words = [w for w in words if len(w) >= 3]
    
    has_valid_words = len(long_words) >= 1 or len(medium_words) >= 2
    
    # Heuristic 2: What is the ratio of alphanumeric characters to total characters?
    total_chars = len(cleaned_text)
    alnum_chars = sum(c.isalnum() for c in cleaned_text)
    ratio = alnum_chars / total_chars if total_chars > 0 else 0
    
    # Heuristic 3: If it's very short, it needs to be VERY clean (high ratio)
    is_suspiciously_short = total_chars < 15 and ratio < 0.7
    
    if not cleaned_text or not has_valid_words or ratio < 0.4 or is_suspiciously_short:
        return "No text found in this image."
        
    return cleaned_text

def extract_text_from_pdf(file_storage):
    """
    Extracts text directly from an uploaded PDF file using PyMuPDF.
    """
    # Read the file data into memory
    pdf_bytes = file_storage.read()
    
    # Open the PDF using fitz
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    
    extracted_text = []
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        
        # Extract text blocks which preserves paragraphs and natural reading order better
        blocks = page.get_text("blocks")
        
        # Sort blocks by vertical position then horizontal position to ensure top-to-bottom reading
        blocks.sort(key=lambda b: (b[1], b[0]))
        
        page_text = []
        for b in blocks:
            # b[4] contains the actual text of the block
            if b[4].strip():
                # Replace irregular newlines within a block with spaces to prevent broken sentences
                cleaned_block = b[4].replace('\n', ' ').strip()
                page_text.append(cleaned_block)
                
        extracted_text.append("\n\n".join(page_text))
        
    return "\n\n".join(extracted_text).strip()
