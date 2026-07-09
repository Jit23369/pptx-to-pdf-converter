const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const uploadFiles = async (files) => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('files', file);
  });

  const response = await fetch(`${API_URL}/api/convert/convert`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return response.json();
};

export const downloadFile = (downloadUrl) => {
  window.open(downloadUrl, '_blank');
};