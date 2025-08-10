# PeopleConnect - Lightweight KYC Verification with AI Assistance

A modern, lightweight KYC (Know Your Customer) application prototype featuring three intelligent features to enhance the verification process.

## 🚀 Features

### 1. AI KYC Assistant (Chatbot)
- **Intelligent FAQ System**: Rule-based chatbot that answers common KYC questions
- **Context-Aware Responses**: Understands queries about Aadhaar, PAN, photo uploads, and verification
- **Suggested Questions**: Quick access to common queries with one-click responses
- **Real-time Chat Interface**: Modern chat UI with typing indicators and timestamps

### 2. Smart Error Explanations
- **User-Friendly Error Messages**: Plain language explanations for common KYC errors
- **Actionable Solutions**: Clear suggestions on how to fix each error
- **Interactive Error Cards**: Click to see detailed explanations and solutions
- **Demo Mode**: Simulate errors to test the system

### 3. Intelligent Verification Recommendations
- **Smart Alternatives**: Suggests alternative verification methods when one fails
- **Success Rate Indicators**: Shows success probability for different methods
- **Contextual Suggestions**: Tailored recommendations based on failure type
- **Pro Tips**: Best practices for successful KYC verification

## 🛠️ Technology Stack

- **Frontend**: React 18 with modern CSS and responsive design
- **Backend**: Python Flask with RESTful API
- **AI**: Rule-based chatbot with intelligent response system
- **Styling**: Modern CSS with gradients, shadows, and animations
- **Responsive**: Mobile-first design with breakpoints

## 📋 Prerequisites

- Python 3.7+
- Node.js 14+
- npm or yarn

## 🚀 Quick Start

### 1. Clone and Setup
```bash
git clone <repository-url>
cd peopleconnect
```

### 2. Backend Setup
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Install Node.js dependencies
npm install

# Start React development server
npm start
```

The frontend will run on `http://localhost:3000`

## 📱 API Endpoints

### Chatbot
- `POST /api/chat` - Send message to AI assistant

### Error Explanations
- `GET /api/errors/<error_code>` - Get error details and solutions

### Verification Recommendations
- `GET /api/recommendations/<failure_type>` - Get smart recommendations

### Health Check
- `GET /api/health` - API status check

## 🎯 Usage Examples

### Chatbot Queries
- "How to upload Aadhaar?"
- "My photo isn't uploading"
- "What documents do I need?"
- "How long does verification take?"

### Error Types
- `BLURRY_IMAGE` - Image quality issues
- `DOCUMENT_EXPIRED` - Expired documents
- `FILE_TOO_LARGE` - File size problems
- `INVALID_FORMAT` - Unsupported formats
- `DOCUMENT_DAMAGED` - Damaged documents
- `FACE_NOT_VISIBLE` - Photo issues

### Failure Types
- `DIGILOCKER_FAILED` - Digital verification failures
- `AADHAAR_FAILED` - Aadhaar verification issues
- `PHOTO_UPLOAD_FAILED` - Photo upload problems
- `DOCUMENT_VERIFICATION_FAILED` - General verification failures

## 🎨 UI Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Tab Navigation**: Easy switching between features
- **Card-based Layout**: Organized information presentation
- **Color-coded Elements**: Visual hierarchy and status indicators

## 🔧 Customization

### Adding New Error Types
1. Add error code to `error_explanations` in `app.py`
2. Update the frontend error grid in `ErrorExplainer.js`
3. Add corresponding CSS styles

### Adding New Chatbot Responses
1. Extend the `KYCChatbot` class in `app.py`
2. Add new response patterns and keywords
3. Update suggested questions in the frontend

### Adding New Recommendation Types
1. Add failure type to `verification_recommendations` in `app.py`
2. Update the frontend failure types grid
3. Add alternative methods and success rates

## 🚀 Deployment

### Production Build
```bash
# Build React app
npm run build

# Serve with Flask
python app.py
```

### Environment Variables
Create a `.env` file for production settings:
```env
FLASK_ENV=production
FLASK_DEBUG=False
```

## 📱 Mobile Optimization

- Responsive grid layouts
- Touch-friendly buttons and interactions
- Optimized spacing for mobile devices
- Collapsible navigation for small screens

## 🔒 Security Features

- Input validation and sanitization
- CORS configuration for API access
- Error handling without exposing system details
- Rate limiting considerations (can be added)

## 🧪 Testing

### Manual Testing
- Test all three features in different browsers
- Verify responsive design on various screen sizes
- Test error scenarios and edge cases
- Validate API responses

### Automated Testing (Future)
- Unit tests for React components
- API endpoint testing
- Integration tests for full workflow

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is a prototype for demonstration purposes.

## 🆘 Support

For issues or questions:
1. Check the API health endpoint
2. Verify backend is running
3. Check browser console for errors
4. Ensure all dependencies are installed

## 🎯 Future Enhancements

- **Real AI Integration**: Replace rule-based system with actual LLM
- **Multi-language Support**: Add localization for different regions
- **Advanced Analytics**: Track user interactions and success rates
- **Document Processing**: Real document upload and validation
- **Biometric Integration**: Face recognition and liveness detection
- **Blockchain Verification**: Decentralized identity verification
- **Mobile App**: Native iOS and Android applications

---

**Note**: This is a prototype application designed to demonstrate KYC verification concepts. For production use, additional security, validation, and compliance measures would be required. 