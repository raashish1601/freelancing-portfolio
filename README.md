# Professional Freelancing Portfolio

A modern, dynamic, and professional portfolio website built with React and Vite. Showcase your projects, skills, and expertise with a beautiful, responsive design.

## Features

- 🎨 **Modern UI/UX** - Professional design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast & Optimized** - Built with Vite for lightning-fast performance
- 🎯 **Dynamic Content** - Easy to add/update projects via JSON
- 🌈 **Beautiful Animations** - Powered by Framer Motion
- 🎭 **Dark Theme** - Modern dark theme with gradient accents

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Adding Projects

Projects are managed through the `projects.json` file. To add a new project:

1. Open `projects.json`
2. Add a new project object to the `projects` array:

```json
{
  "id": 14,
  "title": "Your Project Title",
  "description": "A brief description of your project",
  "technologies": ["React", "Node.js", "MongoDB"],
  "category": "Full-Stack",
  "image": "project-image",
  "features": [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ]
}
```

### Available Categories

- Machine Learning
- Deep Learning
- Web Development
- AI/ML
- Full-Stack
- Computer Vision
- NLP
- Test Automation

## Customization

### Personal Information

Update the following files to add your personal details:

1. **Contact Information** - Edit `src/components/Contact.jsx`
   - Update email, phone, and location
   - Add your social media links

2. **About Section** - Edit `src/components/About.jsx`
   - Modify the description text
   - Update features list

3. **Hero Section** - Edit `src/components/Hero.jsx`
   - Update the main heading and description
   - Modify statistics

### Styling

- Global styles: `src/index.css`
- Component styles: Individual CSS files in `src/components/`
- Color scheme: Modify CSS variables in `src/index.css`

### Skills

Update skills in `projects.json` under the `skills` object:

```json
"skills": {
  "frontend": ["React", "Vue", "Angular"],
  "backend": ["Node.js", "Python", "Java"],
  ...
}
```

## Project Structure

```
freelancing-portfolio/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── projects.json
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ for showcasing your amazing work!

