# Pitch AI Insights

A modern React application for generating AI-powered insights from images, built with Vite and Tailwind CSS following best practices.

## Features

- 🖼️ **Multiple Image Upload**: Drag & drop interface for uploading multiple images
- 🤖 **AI Insights Generation**: Generate insights from uploaded images
- 🎨 **Beautiful UI**: Modern design with Tailwind CSS
- 📱 **Responsive**: Works on all device sizes
- ⚡ **Fast**: Built with Vite for optimal performance

## Tech Stack

- **React 19** - Latest React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting and formatting

## Project Structure

Following feature-based architecture as per best practices:

```
src/
├── app/                    # App-wide configuration
│   ├── App.jsx            # Root component
│   └── index.js           # App barrel exports
├── features/              # Feature-based modules
│   └── insights/          # Insights feature
│       ├── components/    # Feature components
│       │   ├── ImageUpload.jsx
│       │   ├── GenerateButton.jsx
│       │   └── index.js
│       ├── pages/         # Feature pages
│       │   └── InsightsPage.jsx
│       └── index.js       # Feature barrel exports
├── components/            # Shared reusable components
├── hooks/                 # Global custom hooks
├── utils/                 # Helper functions
└── assets/                # Static assets
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Usage

1. Open the application in your browser
2. Drag and drop images into the upload area or click to browse
3. View uploaded image previews
4. Click "Generate Insights" to process the images
5. Wait for AI analysis to complete

## Development

- Follow the established coding conventions
- Use feature-based organization for new functionality
- Keep components small and focused
- Use custom hooks for reusable logic
- Follow React best practices and hooks rules
