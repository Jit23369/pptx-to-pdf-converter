# PPTX to PDF Converter

A web application that converts PowerPoint (PPTX) files to PDF format with support for bulk uploads and local downloads.

## Features

- ✅ Convert single or multiple PPTX files to PDF
- ✅ Support for files up to 25 MB
- ✅ Download converted PDFs locally
- ✅ Bulk processing with progress tracking
- ✅ Drag-and-drop file upload
- ✅ Real-time conversion status
- ✅ No authentication required (simplified)

## Tech Stack

- **Frontend**: React 18, Axios, React-Dropzone
- **Backend**: Node.js, Express, LibreOffice
- **Deployment**: Render.com (Free Tier)

## Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/Jit23369/pptx-to-pdf-converter.git
cd pptx-to-pdf-converter
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup (new terminal)
```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

## Deployment on Render.com

### Step 1: Push Code to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Create Render Account
1. Go to [Render.com](https://render.com)
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 3: Deploy Backend
1. Click **New → Web Service**
2. Select your repository
3. Configure:
   - **Name**: pptx-to-pdf-backend
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Plan**: Free
4. Click **Create Web Service**
5. Wait for deployment (2-3 minutes)
6. Copy the backend URL (e.g., `https://pptx-to-pdf-backend.onrender.com`)

### Step 4: Deploy Frontend
1. Click **New → Static Site**
2. Select your repository
3. Configure:
   - **Name**: pptx-to-pdf-frontend
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
4. Add **Environment Variable**:
   - **Key**: `REACT_APP_API_URL`
   - **Value**: `https://pptx-to-pdf-backend.onrender.com` (your backend URL)
5. Click **Create Static Site**
6. Wait for deployment (2-3 minutes)

### Step 5: Update Backend CORS (After Deployment)
After you have frontend URL from Render, update `backend/src/server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://pptx-to-pdf-frontend.onrender.com'],
  credentials: true
}));
```

Then push the changes:
```bash
git add backend/src/server.js
git commit -m "Update CORS for production"
git push origin main
```

## API Endpoints

### File Conversion
- `POST /api/convert/convert` - Convert PPTX to PDF
- `GET /api/convert/download/:filename` - Download converted PDF
- `GET /health` - Health check

## File Structure

```
pptx-to-pdf-converter/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── convert.js
│   │   ├── utils/
│   │   │   └── converter.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── Procfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileUpload.jsx
│   │   │   └── ConversionStatus.jsx
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── FileUpload.css
│   │   │   └── ConversionStatus.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── .env.example
│   └── package.json
└── README.md
```

## Troubleshooting

### Issue: "LibreOffice not found"
**Solution**: Render.com automatically includes LibreOffice. No action needed.

### Issue: Backend timeout on first request
**Solution**: Free tier can take 50+ seconds. Wait for response.

### Issue: CORS errors
**Solution**: Ensure `REACT_APP_API_URL` matches backend URL in `.env`

### Issue: npm install fails
**Solution**: Make sure you cloned the repository and are in the correct directory

## License

MIT

## Support

For issues, create an issue on GitHub.