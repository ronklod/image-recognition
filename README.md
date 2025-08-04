# 🔍 AI Image Recognition App

A modern web application that uses artificial intelligence to analyze and describe the contents of uploaded images. Built with React frontend and FastAPI backend.

## ✨ Features

- **Drag & Drop Upload**: Easy image uploading with drag-and-drop interface
- **AI-Powered Analysis**: Uses advanced BLIP (Bootstrapping Language-Image Pre-training) model
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Real-time Processing**: Fast image analysis with loading indicators
- **Multiple Formats**: Supports JPG, PNG, GIF, WebP image formats
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **Transformers**: Hugging Face library for AI models
- **BLIP Model**: Pre-trained vision-language model for image captioning
- **PyTorch**: Deep learning framework
- **PIL (Pillow)**: Python Imaging Library

### Frontend
- **React**: JavaScript library for building user interfaces
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with gradients and animations
- **HTML5**: Semantic markup structure

## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn package manager

## 🚀 Getting Started

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the FastAPI server:**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   The backend API will be available at `http://localhost:8000`

### Frontend Setup

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## 📖 Usage

1. **Open your browser** and navigate to `http://localhost:3000`

2. **Upload an image** by either:
   - Dragging and dropping an image onto the upload area
   - Clicking the upload area and selecting a file

3. **Click "Analyze Image"** to send the image to the AI for analysis

4. **View the results** showing what the AI detected in your image

## 🎯 API Endpoints

### Backend API (`http://localhost:8000`)

- `GET /` - Health check endpoint
- `POST /analyze-image` - Upload and analyze an image
- `GET /health` - Check model loading status
- `GET /docs` - Interactive API documentation (Swagger UI)

### Example API Usage

```bash
# Upload an image for analysis
curl -X POST "http://localhost:8000/analyze-image" \
     -H "accept: application/json" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@your-image.jpg"
```

## 🔧 Configuration

### Backend Configuration

The backend automatically loads the BLIP model on startup. You can modify the model in `backend/main.py`:

```python
# Change the model to use different pre-trained models
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")
```

### Frontend Configuration

The frontend is configured to connect to the backend at `http://localhost:8000`. You can change this in `frontend/src/App.js`:

```javascript
const response = await axios.post('http://localhost:8000/analyze-image', formData, {
  // API configuration
});
```

## 🎨 Customization

### Styling

The app uses modern CSS with gradients and animations. Main styles are in:
- `frontend/src/App.css` - Global styles and component styling

### AI Model

You can experiment with different models by changing the model name in the backend:
- `Salesforce/blip-image-captioning-base` (current)
- `Salesforce/blip-image-captioning-large`
- Other compatible vision-language models

## 🐛 Troubleshooting

### Common Issues

1. **Backend won't start:**
   - Check Python version (3.8+)
   - Ensure all dependencies are installed
   - Check if port 8000 is available

2. **Frontend won't connect to backend:**
   - Ensure backend is running on port 8000
   - Check CORS settings in `backend/main.py`

3. **Model loading errors:**
   - Ensure internet connection for initial model download
   - Check available disk space (models can be large)

4. **Upload errors:**
   - Check file format (must be an image)
   - Verify file size isn't too large

### Log Files

- Backend logs appear in the terminal where you started the FastAPI server
- Frontend logs appear in the browser console

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🌟 Features to Add

- [ ] Support for batch image processing
- [ ] Image classification (in addition to captioning)
- [ ] User authentication and history
- [ ] Export results to PDF/JSON
- [ ] Mobile app version
- [ ] Custom model training interface

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the development team.

---

**Happy Image Recognition! 🔍📸** 