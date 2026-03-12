const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const axios = require('axios');
const FormData = require('form-data');
const jobSkills = require('../data/jobSkills.json');

// POST /api/ats/analyze
router.post('/analyze', upload.single('resume_file'), async (req, res) => {
    try {
        const job_role = req.body.job_role;
        const resume_text = req.body.resume_text;

        if (!job_role) {
            return res.status(400).json({ error: 'Job role is required.' });
        }

        const required_skills_json = jobSkills[job_role];
        if (!required_skills_json) {
             return res.status(400).json({ error: 'Invalid job role selected.' });
        }

        const formData = new FormData();
        formData.append('skills_json', JSON.stringify(required_skills_json));

        // If file was uploaded, forward the file
        if (req.file) {
            formData.append('resume_file', req.file.buffer, {
                filename: req.file.originalname,
                contentType: req.file.mimetype,
            });
        }
        // If text was pasted, send the text
        else if (resume_text) {
            formData.append('resume_text', resume_text);
        } else {
            return res.status(400).json({ error: 'Provide either a resume file or pasted text.' });
        }

        // Forward to Python ATS Service
        const baseUrl = process.env.PYTHON_OCR_URL ? process.env.PYTHON_OCR_URL.replace(/\/extract\/?$/, '') : 'http://127.0.0.1:5000';
        const pythonUrl = `${baseUrl}/ats-score`;

        const response = await axios.post(pythonUrl, formData, {
            headers: {
                ...formData.getHeaders()
            }
        });

        res.json(response.data);
    } catch (error) {
        console.error('OCR/ATS Service Error:', error.message);
        if (error.response) {
            return res.status(error.response.status).json({ error: error.response.data.error || 'Failed to process resume via AI service.' });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
