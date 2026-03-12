from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from ocr import extract_text_from_image

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def health_check():
    return "Python OCR Service is running."

@app.route('/extract', methods=['POST'])
def extract():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400
        
    file = request.files['image']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
        
    if file:
        try:
            filename = file.filename.lower()
            if filename.endswith('.pdf'):
                from ocr import extract_text_from_pdf
                text = extract_text_from_pdf(file)
            else:
                from ocr import extract_text_from_image
                text = extract_text_from_image(file)
                
            return jsonify({
                'success': True,
                'text': text
            })
        except Exception as e:
            print(f"Error during extraction: {e}")
            return jsonify({'error': str(e)}), 500

@app.route('/ats-score', methods=['POST'])
def ats_score():
    try:
        import ats_analyzer
        import json
        
        skills_json_str = request.form.get('skills_json', '{}')
        try:
            skills_dict = json.loads(skills_json_str)
        except json.JSONDecodeError:
            skills_dict = {}
        
        resume_text = ""
        if 'resume_file' in request.files:
            file = request.files['resume_file']
            resume_text = ats_analyzer.extract_text_from_file(file)
        elif 'resume_text' in request.form:
            resume_text = request.form.get('resume_text', '')
            
        if not resume_text or not resume_text.strip():
            return jsonify({"error": "No resume content provided or unsupported file format."}), 400
            
        result = ats_analyzer.analyze_resume(resume_text, skills_dict)
        
        # If the analyzer returned an error dict instead of result dict
        if "error" in result:
             return jsonify(result), 400
             
        return jsonify(result), 200
    except Exception as e:
        print(f"Error during ATS analysis: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
