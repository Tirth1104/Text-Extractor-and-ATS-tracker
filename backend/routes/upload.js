const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { extractText } = require('../controllers/extractController');

router.post('/upload', upload.single('image'), extractText);

module.exports = router;
