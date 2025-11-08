# EZ Frontend - Contact Page

A single-page responsive web application built with React.js and Vite, featuring a contact form integrated with a backend API.

## Features

- ✨ Fully responsive design (mobile, tablet, desktop)
- 🎨 Beautiful UI matching the provided design
- 📝 Contact form with validation
- 🔌 API integration with error handling
- ✅ Form submission success feedback
- 🎭 Decorative mandala patterns
- 📱 Mobile-friendly hamburger menu

## Tech Stack

- **React.js** (v18.2.0)
- **Vite** (v5.0.8)
- **Tailwind CSS** (v3.3.6)
- **PostCSS** & **Autoprefixer**

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## API Integration

The contact form integrates with the following endpoint:

- **URL**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: `POST`
- **Content-Type**: `application/json`

### Request Format:
```json
{
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message"
}
```

### Response Format (200):
```json
{
  "created_at": "2025-10-10T05:27:59.371578Z",
  "email": "testuser@gmail.com",
  "id": 49,
  "message": "This is a message",
  "name": "Test user",
  "phone": "908765498",
  "updated_at": "2025-10-10T05:27:59.371598Z"
}
```

## Form Validation

- **Required fields**: Name, Email, Message
- **Email validation**: Valid email format required
- **Empty form submission**: Not allowed
- **Success message**: Displays "Form Submitted" on successful submission

## Project Structure

```
ez-frontend/
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx    # Contact form component with validation
│   │   ├── Header.jsx         # Header with logo and menu
│   │   └── LeftSection.jsx    # Left content section
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Deployment

This project can be deployed to:

- **Vercel**: Connect your GitHub repo to Vercel
- **Netlify**: Drag and drop the `dist` folder after building
- **GitHub Pages**: Use GitHub Actions or deploy the `dist` folder

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository to Vercel
3. Vercel will automatically detect Vite and configure the build settings
4. Deploy!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repo for continuous deployment

## Development

- Development server runs on `http://localhost:5173`
- Hot Module Replacement (HMR) is enabled
- ESLint is configured for code quality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for the EZ Labs assignment.

## Contact Information

- Email: vernita@varnanfilms.co.in
- Phone: +91 98736 84567

