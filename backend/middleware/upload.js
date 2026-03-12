const multer = require('multer');
const path = require('path');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    // Allow images, PDFs, and DOCX files
    const fileTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const mimeTypes = /jpeg|jpg|png|pdf|msword|wordprocessingml/;

    const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = mimeTypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Error: Invalid file type! Only images, PDF, and DOCX allowed.'));
    }
};

module.exports = multer({ storage, fileFilter });
