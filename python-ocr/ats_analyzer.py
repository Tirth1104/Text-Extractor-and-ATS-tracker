import fitz  # PyMuPDF
import docx
import re
from io import BytesIO

def extract_text_from_file(file_storage):
    filename = file_storage.filename.lower()
    file_bytes = file_storage.read()
    
    try:
        if filename.endswith('.pdf'):
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            text = ""
            for page in doc:
                text += page.get_text()
            return text
        elif filename.endswith('.docx'):
            doc = docx.Document(BytesIO(file_bytes))
            text = "\n".join([para.text for para in doc.paragraphs])
            return text
        else:
            return ""
    except Exception as e:
        print(f"Error extracting text from file {filename}: {e}")
        return ""

def preprocess_text(text):
    # Lowercase and remove punctuation, replace with spaces
    text = text.lower()
    text = re.sub(r'[^\w\s]', ' ', text)
    # Condense excess whitespace
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def analyze_resume(resume_text, skills_dict):
    if not resume_text or not resume_text.strip():
         return {"error": "Empty resume text."}
         
    if not skills_dict or not isinstance(skills_dict, dict):
        return {"error": "No valid skills provided."}
    
    # Process resume text for accurate matching
    processed_resume = preprocess_text(resume_text)
    padded_resume = f" {processed_resume} "
    
    matched_categorized = {}
    missing_categorized = {}
    total_skills = 0
    total_matched = 0
    
    # Iterate through categories (e.g., "languages", "tools")
    for category, skills in skills_dict.items():
        matched_category = []
        missing_category = []
        
        for original_skill in skills:
            total_skills += 1
            processed_skill = preprocess_text(original_skill)
            
            # Exact word match heuristic
            if f" {processed_skill} " in padded_resume:
                matched_category.append(original_skill)
                total_matched += 1
            # Fallback inline string match (e.g., "Node.js" inside resume)
            elif original_skill.lower() in resume_text.lower():
                matched_category.append(original_skill)
                total_matched += 1
            else:
                missing_category.append(original_skill)
                
        if matched_category:
            # Format display names
            matched_categorized[category.title().replace('_', ' ')] = [s.title() if len(s) > 3 else s.upper() for s in matched_category]
        if missing_category:
            missing_categorized[category.title().replace('_', ' ')] = [s.title() if len(s) > 3 else s.upper() for s in missing_category]
            
    score = 0
    if total_skills > 0:
        score = int((total_matched / total_skills) * 100)
        
    suggestions = []
    if missing_categorized:
        flat_missing = [skill for cat_list in missing_categorized.values() for skill in cat_list]
        suggestions.append(f"Consider adding explicit mentions of these required skills: {', '.join(flat_missing)}")
        suggestions.append("Ensure you describe your hands-on experience using these missing tools in your work history.")
    if score < 70:
        suggestions.append("Your match score is low. ATS systems often scan for exact keyword matches. Try adjusting the phrasing in your resume to closer match the job description.")
    if total_matched == total_skills and total_skills > 0:
        suggestions.append("Excellent keyword targeting! To strengthen your application, ensure you also describe the *impact* you had using these skills, not just listing them.")
        
    return {
        "score": score,
        "matched_skills": matched_categorized,
        "missing_skills": missing_categorized,
        "suggestions": suggestions
    }
