# Jobsika - Job Board Application

A modern job board application built with React and Firebase, featuring job posting, search, and admin management capabilities.

## Features

- **Job Management**: Add, edit, and delete job postings
- **Image Upload**: Upload job images directly to Firebase Storage
- **Search & Filter**: Search jobs by title and filter by location and job type
- **Admin Panel**: Manage user roles and system settings
- **Authentication**: Secure login with email/password or Google
- **Responsive Design**: Mobile-friendly interface

## Image Upload Functionality

The application now supports direct image uploads for job postings:

- **File Upload**: Upload images directly from your device (JPG, PNG, GIF)
- **Image Preview**: See a preview of the selected image before posting
- **Alternative URL**: Still supports providing direct image URLs as an alternative
- **Firebase Storage**: Images are securely stored in Firebase Storage
- **Automatic Processing**: Images are automatically processed and optimized

### How to Use Image Upload

1. **Adding a New Job**:
   - Click "Add Job" button
   - Use the file input to select an image from your device
   - Or provide a direct image URL in the alternative field
   - Preview the image before submitting

2. **Editing a Job**:
   - Click the edit button on any job card
   - Upload a new image or keep the existing one
   - See the current image and preview the new one

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure Firebase environment variables
4. Run the development server: `npm run dev`

## Firebase Configuration

Ensure your Firebase project has:
- Authentication enabled
- Firestore Database configured
- Storage enabled with appropriate security rules

## Environment Variables

Create a `.env` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Storage Rules

Make sure your Firebase Storage rules allow authenticated users to upload images:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /job_images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Technologies Used

- React 19
- Firebase (Auth, Firestore, Storage)
- Vite
- CSS3 with modern design patterns
