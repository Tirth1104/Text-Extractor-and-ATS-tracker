require('dotenv').config();
const express = require('express');
const cors = require('cors');
const uploadRoutes = require('./routes/upload');
const atsRoutes = require('./routes/ats');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', uploadRoutes);
app.use('/api/ats', atsRoutes);

app.get('/', (req, res) => {
    res.send('Image Text Extractor Backend API is running.');
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
