# Image Text Extractor

A full-stack application that extracts text from images using advanced OCR (Optical Character Recognition). 

## Technology Stack
- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion
- **Backend**: Node.js + Express + Multer
- **OCR Service**: Python + Flask + pytesseract (Tesseract OCR)

---

## 🚀 Prerequisites

1. **Node.js** (v16+)
2. **Python** (v3.8+)
3. **Tesseract OCR** must be installed on your operating system.
   - **Windows**: Download the installer from [UB-Mannheim](https://github.com/UB-Mannheim/tesseract/wiki) and add to your system PATH.
   - **macOS**: `brew install tesseract`
   - **Linux**: `sudo apt-get install tesseract-ocr`

---

## 🛠️ Installation & Setup

You need to run 3 separate terminal windows to run this application locally.

### 1. Python OCR Service (Port 5000)
```bash
cd python-ocr

# Create and activate virtual environment (Windows)
python -m venv venv
.\venv\Scripts\activate
# For Mac/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask app
python app.py
```
*(If you get a TesseractNotFoundError on Windows, uncomment line 5 in `python-ocr/ocr.py` and set it to your Tesseract path)*

### 2. Node.js Backend (Port 3000)
```bash
cd backend

# Install dependencies
npm install

# Run the Express server
node server.js
```

### 3. React Frontend (Port 5173 / Vite default)
```bash
cd frontend

# Install dependencies
npm install

# Run the Vite development server
npm run dev
```

---

## 🌍 Application Usage

Once all three servers are running:
1. Open your browser and navigate to the frontend URL (usually `http://localhost:5173`).
2. Drag and drop an image (JPEG, PNG) or click to upload.
3. Click **Extract Text Now**.
4. The backend will route the image to the Python OCR service, and the extracted text will be displayed with an option to copy to clipboard or download as a `.txt` file.

---

## 🚢 Deployment Guide

- **Frontend (Vercel)**: Connect your GitHub repository to Vercel. Set the root directory to `frontend/`. It will automatically detect Vite and deploy. Ensure the backend URL is updated in `App.jsx` pointing to your deployed backend instead of `localhost:3000`.
- **Backend (Render)**: Deploy as a Web Service on Render. Set Root directory to `backend/`. Build Command: `npm install`. Start Command: `node server.js`. Add Environment Variable `PYTHON_OCR_URL` pointing to your deployed Python service.
- **Python OCR (Railway/Render)**: Deploy as a Web Service or Docker container. You will need a Dockerfile to install the `tesseract-ocr` system dependency along with Python, because standard Python buildpacks do not include Tesseract.
