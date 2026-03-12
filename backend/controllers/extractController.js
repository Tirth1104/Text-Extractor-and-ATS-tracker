const axios = require('axios');
const FormData = require('form-data');

exports.extractText = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image uploaded.' });
        }

        const formData = new FormData();
        formData.append('image', req.file.buffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype,
        });

        const pythonServiceUrl = process.env.PYTHON_OCR_URL || 'http://localhost:5000/extract';

        const response = await axios.post(pythonServiceUrl, formData, {
            headers: {
                ...formData.getHeaders(),
            },
        });

        return res.json({
            success: true,
            text: response.data.text,
            confidence: response.data.confidence || null
        });

    } catch (error) {
        console.error('Error in extractText:', error.message);
        if (error.response) {
            console.error('Python API Error Details:', error.response.data);
        }
        return res.status(500).json({ error: 'Failed to extract text from image.' });
    }
};
