import React from 'react';
import { Download, Check, X } from 'lucide-react';
import '../styles/ConversionStatus.css';

function ConversionStatus({ conversions }) {
  const handleDownload = (downloadUrl) => {
    window.open(downloadUrl, '_blank');
  };

  const successCount = conversions.filter(c => c.status === 'success').length;
  const errorCount = conversions.filter(c => c.status === 'error').length;

  return (
    <div className="conversion-status-container">
      <h2>Conversion Results</h2>
      <div className="stats">
        <div className="stat">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{conversions.length}</span>
        </div>
        <div className="stat success">
          <span className="stat-label">✓ Success:</span>
          <span className="stat-value">{successCount}</span>
        </div>
        {errorCount > 0 && (
          <div className="stat error">
            <span className="stat-label">✗ Failed:</span>
            <span className="stat-value">{errorCount}</span>
          </div>
        )}
      </div>

      <div className="conversions-list">
        {conversions.map((conversion, index) => (
          <div key={index} className={`conversion-item ${conversion.status}`}>
            <div className="conversion-info">
              <div className="file-details">
                <p className="file-name">{conversion.fileName}</p>
                {conversion.size && (
                  <p className="file-size">{(conversion.size / 1024).toFixed(2)} KB</p>
                )}
              </div>
              
              {conversion.status === 'success' ? (
                <>
                  <div className="status success">
                    <Check size={16} /> Converted
                  </div>
                  <button 
                    className="btn-download"
                    onClick={() => handleDownload(conversion.downloadUrl)}
                  >
                    <Download size={16} /> Download
                  </button>
                </>
              ) : (
                <div className="status error">
                  <X size={16} /> {conversion.error}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConversionStatus;