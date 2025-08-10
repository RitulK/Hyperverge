from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import re

app = Flask(__name__)
CORS(app)

# KYC Chatbot - Rule-based with AI-like responses
class KYCChatbot:
    def __init__(self):
        self.responses = {
            'aadhaar': [
                "To upload Aadhaar, please ensure the image is clear and all details are visible. Make sure the document is not expired and is in good condition.",
                "For Aadhaar upload, place the card on a flat surface and take a photo from above. Ensure good lighting and avoid shadows.",
                "Aadhaar upload requires: clear image, all 12 digits visible, and document not older than 10 years."
            ],
            'photo': [
                "If your photo isn't uploading, check that the file size is under 5MB and the format is JPG, PNG, or PDF.",
                "Photo upload issues? Ensure the image is clear, well-lit, and shows your full face clearly.",
                "For photo upload problems: check file size, format, and image quality. Try taking a new photo in better lighting."
            ],
            'pan': [
                "PAN card upload requires a clear image with all letters and numbers visible. Ensure the card is not damaged.",
                "For PAN upload, make sure the image shows the complete card and all details are readable.",
                "PAN card should be clearly visible with good contrast. Avoid glare and ensure all information is legible."
            ],
            'verification': [
                "KYC verification typically takes 24-48 hours. You'll receive an email/SMS once completed.",
                "Verification status can be checked in your dashboard. Processing time varies based on document quality.",
                "KYC verification involves multiple checks. Please wait for the confirmation message."
            ],
            'general': [
                "I'm here to help with your KYC process. What specific question do you have?",
                "Feel free to ask about document uploads, verification status, or any KYC-related queries.",
                "I can assist with Aadhaar, PAN, photo uploads, and verification processes. What do you need help with?"
            ]
        }
    
    def get_response(self, user_input):
        user_input = user_input.lower()
        
        # Check for specific keywords
        if any(word in user_input for word in ['aadhaar', 'aadhar', 'uid']):
            return self.responses['aadhaar'][hash(user_input) % len(self.responses['aadhaar'])]
        elif any(word in user_input for word in ['photo', 'picture', 'image', 'upload']):
            return self.responses['photo'][hash(user_input) % len(self.responses['photo'])]
        elif any(word in user_input for word in ['pan', 'card']):
            return self.responses['pan'][hash(user_input) % len(self.responses['pan'])]
        elif any(word in user_input for word in ['verify', 'verification', 'status', 'check']):
            return self.responses['verification'][hash(user_input) % len(self.responses['verification'])]
        else:
            return self.responses['general'][hash(user_input) % len(self.responses['general'])]

# Error explanations in plain language
error_explanations = {
    'BLURRY_IMAGE': {
        'title': 'Image Too Blurry',
        'message': 'The uploaded image is not clear enough. Please retake the photo with better lighting and ensure the camera is steady.',
        'suggestion': 'Try taking the photo in natural daylight or use a flash if needed.'
    },
    'DOCUMENT_EXPIRED': {
        'title': 'Document Expired',
        'message': 'The document you uploaded has expired. Please upload a valid, non-expired document.',
        'suggestion': 'Check the expiry date on your document before uploading.'
    },
    'FILE_TOO_LARGE': {
        'title': 'File Too Large',
        'message': 'The file size exceeds the maximum limit of 5MB. Please compress the image or take a new photo.',
        'suggestion': 'Use image compression tools or take a photo with lower resolution.'
    },
    'INVALID_FORMAT': {
        'title': 'Invalid File Format',
        'message': 'The file format is not supported. Please upload JPG, PNG, or PDF files only.',
        'suggestion': 'Convert your file to a supported format before uploading.'
    },
    'DOCUMENT_DAMAGED': {
        'title': 'Document Damaged',
        'message': 'The document appears to be damaged or unreadable. Please upload a clear, undamaged copy.',
        'suggestion': 'Ensure the document is in good condition with all text clearly visible.'
    },
    'FACE_NOT_VISIBLE': {
        'title': 'Face Not Clearly Visible',
        'message': 'Your face is not clearly visible in the photo. Please take a new photo showing your full face.',
        'suggestion': 'Remove sunglasses, hats, or any obstructions and ensure good lighting.'
    }
}

# Smart recommendations for verification methods
verification_recommendations = {
    'DIGILOCKER_FAILED': {
        'primary': 'Try uploading PAN card photo instead',
        'alternatives': [
            'Upload Aadhaar card manually',
            'Use physical document upload',
            'Try video verification'
        ]
    },
    'AADHAAR_FAILED': {
        'primary': 'Try PAN card verification',
        'alternatives': [
            'Use DigiLocker integration',
            'Upload driving license',
            'Try passport verification'
        ]
    },
    'PHOTO_UPLOAD_FAILED': {
        'primary': 'Try taking photo in better lighting',
        'alternatives': [
            'Use a different device',
            'Try video selfie verification',
            'Upload from gallery instead'
        ]
    },
    'DOCUMENT_VERIFICATION_FAILED': {
        'primary': 'Try a different document type',
        'alternatives': [
            'Use manual verification process',
            'Try video call verification',
            'Visit nearest verification center'
        ]
    }
}

chatbot = KYCChatbot()

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({'error': 'Message is required'}), 400
        
        response = chatbot.get_response(user_message)
        
        return jsonify({
            'response': response,
            'timestamp': '2024-01-01T12:00:00Z'
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/errors/<error_code>', methods=['GET'])
def get_error_explanation(error_code):
    try:
        error_code = error_code.upper()
        
        if error_code in error_explanations:
            return jsonify(error_explanations[error_code])
        else:
            return jsonify({
                'title': 'Unknown Error',
                'message': 'An unexpected error occurred. Please try again or contact support.',
                'suggestion': 'Refresh the page and try the operation again.'
            })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/recommendations/<failure_type>', methods=['GET'])
def get_verification_recommendations(failure_type):
    try:
        failure_type = failure_type.upper()
        
        if failure_type in verification_recommendations:
            return jsonify(verification_recommendations[failure_type])
        else:
            return jsonify({
                'primary': 'Try alternative verification method',
                'alternatives': [
                    'Contact customer support',
                    'Try again later',
                    'Use manual verification process'
                ]
            })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'KYC API is running'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 