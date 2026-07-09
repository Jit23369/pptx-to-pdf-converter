const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const convertPptxToPdf = (inputPath, outputPath) => {
  return new Promise((resolve, reject) => {
    const outputDir = path.dirname(outputPath);
    const command = `libreoffice --headless --convert-to pdf --outdir "${outputDir}" "${inputPath}"`;
    
    console.log('Executing command:', command);
    
    const timeout = setTimeout(() => {
      reject(new Error('Conversion timeout - took too long'));
    }, 120000); // 2 minutes timeout
    
    exec(command, { maxBuffer: 10 * 1024 * 1024 }, (error, stdout, stderr) => {
      clearTimeout(timeout);
      
      if (error) {
        console.error('Conversion error:', stderr);
        reject(new Error(`Conversion failed: ${stderr || error.message}`));
        return;
      }
      
      // Check if PDF was created
      const pdfName = path.basename(inputPath, path.extname(inputPath)) + '.pdf';
      const generatedPdfPath = path.join(outputDir, pdfName);
      
      if (fs.existsSync(generatedPdfPath)) {
        resolve();
      } else {
        reject(new Error('PDF file was not generated'));
      }
    });
  });
};

module.exports = { convertPptxToPdf };