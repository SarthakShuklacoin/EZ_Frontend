# Quick Setup Guide

## Step-by-Step Instructions

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including React, Vite, Tailwind CSS, and other development tools.

### 2. Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or another port if 5173 is busy).

### 3. Build for Production

When you're ready to build for production:

```bash
npm run build
```

This will create an optimized build in the `dist` folder.

### 4. Test the Build Locally

```bash
npm run preview
```

This will preview the production build locally.

## Testing the Contact Form

1. Fill in the required fields (Name, Email, Message)
2. Optionally add a phone number
3. Click "Submit"
4. You should see a "Form Submitted" message on success
5. The form will reset after successful submission

## API Testing with Postman

1. Import the `postman_collection.json` file into Postman
2. Use the "Contact Us" request to test the API
3. Modify the request body as needed
4. Send the request to test different scenarios

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port.

### Dependencies Issues
If you encounter dependency issues, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Make sure all files are saved and there are no syntax errors. Check the terminal for detailed error messages.

## Next Steps

- Review the code structure in `src/components/`
- Customize styling in `tailwind.config.js`
- Modify form validation in `src/components/ContactForm.jsx`
- Deploy to Vercel, Netlify, or GitHub Pages

