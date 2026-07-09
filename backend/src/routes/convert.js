const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { convertPptxToPdf } = require('../utils/converter');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.pptx', '.ppt'].includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PPTX and PPT files are allowed'));
    }
  },
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || 26214400) }
});

router.post('/convert', upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const conversions = [];

    for (const file of req.files) {
      const jobId = uuidv4();
      const outputFileName = `${path.basename(file.filename, path.extname(file.filename))}.pdf`;
      const outputPath = path.join(process.env.OUTPUT_DIR, outputFileName);

      try {
        console.log(`Converting: ${file.originalname}`);
        await convertPptxToPdf(file.path, outputPath);
        
        conversions.push({
          jobId,
          fileName: file.originalname,
          outputFileName,
          status: 'success',
          outputPath: `/downloads/${outputFileName}`,
          downloadUrl: `${process.env.API_URL || 'http://localhost:5000'}/downloads/${outputFileName}`,
          size: fs.statSync(outputPath).size
        });

        console.log(`Successfully converted: ${file.originalname}`);
        // Clean up uploaded file
        fs.unlinkSync(file.path);
      } catch (error) {
        console.error(`Conversion error for ${file.originalname}:`, error);
        conversions.push({
          jobId,
          fileName: file.originalname,
          status: 'error',
          error: error.message
        });
      }
    }

    res.json({ conversions, message: 'Conversion complete' });
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/download/:filename', (req, res) => {
  try {
    const filename = path.basename(req.params.filename);
    const filepath = path.join(process.env.OUTPUT_DIR, filename);
    
    // Security check: prevent directory traversal
    if (!filepath.startsWith(path.resolve(process.env.OUTPUT_DIR))) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    if (fs.existsSync(filepath)) {
      res.download(filepath, filename);
    } else {
      res.status(404).json({ error: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;