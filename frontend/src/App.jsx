import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ConversionStatus from './components/ConversionStatus';
import './styles/App.css';

function App() {
  const [conversions, setConversions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFilesSelected = async (files) => {
    setLoading(true);
    const formData = new FormData();
    
    files.forEach(file => {
      formData.append('files', file);
    });

    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/convert/convert`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Conversion failed');
      }

      const data = await response.json();
      setConversions(data.conversions);
    } catch (error) {
      console.error('Error converting files:', error);
      alert('Error converting files: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📊 PPTX to PDF Converter</h1>
        <p>Convert your PowerPoint files to PDF instantly</p>
      </header>

      <main className="app-main">
        <FileUpload onFilesSelected={handleFilesSelected} loading={loading} />
        {conversions.length > 0 && (
          <ConversionStatus conversions={conversions} />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2024 PPTX to PDF Converter | Free & Easy</p>
      </footer>
    </div>
  );
}

export default App;