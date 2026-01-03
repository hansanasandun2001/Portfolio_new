# Professional Portfolio Website

A modern, high-performance portfolio website built with React (Vite) and Tailwind CSS, featuring dark/light mode toggle, smooth animations, and a responsive design.

## 🚀 Features

- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎨 **Modern Design** - Glassmorphism aesthetic with Bento Grid layout
- 🌙 **Dark/Light Mode** - Smooth theme switching with persistent preferences
- 📱 **Fully Responsive** - Mobile-first approach for all screen sizes
- ♿ **Accessible** - ARIA labels and keyboard navigation support
- 🎭 **Smooth Animations** - Powered by Framer Motion
- 🎯 **SEO Optimized** - Meta tags and semantic HTML
- 🔧 **Easy to Customize** - Centralized data management

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
my-portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── layout/        # Layout components (Navbar, Footer, Layout)
│   │   └── sections/      # Page sections (Hero, Projects, TechStack, Contact)
│   ├── context/           # React Context (ThemeContext)
│   ├── hooks/             # Custom hooks (useScroll, useSmoothScroll)
│   ├── data/              # Portfolio data (portfolio.js)
│   ├── assets/            # Images, fonts, etc.
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main App component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚦 Getting Started

### Prerequisites

Make sure you have Node.js installed (version 16 or higher recommended):

- [Download Node.js](https://nodejs.org/)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd e:\project\my_portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📝 Customization

### 1. Personal Information

Edit `src/data/portfolio.js` to update your personal information:

```javascript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio description",
  email: "your.email@example.com",
  location: "Your Location",
  resumeUrl: "/resume.pdf",
};
```

### 2. Social Links

Update your social media links in `src/data/portfolio.js`:

```javascript
export const socialLinks = [
  { name: "GitHub", url: "https://github.com/yourusername", icon: "Github" },
  // ... add more links
];
```

### 3. Projects

Add or modify projects in `src/data/portfolio.js`:

```javascript
export const projects = [
  {
    id: 1,
    title: "Project Title",
    description: "Project description",
    image: "image-url",
    tags: ["React", "Node.js"],
    githubUrl: "github-url",
    liveUrl: "live-demo-url",
    featured: true
  },
  // ... add more projects
];
```

### 4. Tech Stack

Update your skills in `src/data/portfolio.js`:

```javascript
export const techStack = [
  { name: "React", category: "Frontend" },
  // ... add more skills
];
```

### 5. Theme Colors

Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // ... your color palette
      }
    }
  }
}
```

## 🎨 Components

### Hero Section
- Animated background with gradient orbs
- Call-to-action buttons
- Social media links
- Scroll indicator

### Navbar
- Sticky header with blur effect
- Smooth scrolling navigation
- Dark/light mode toggle
- Mobile-responsive menu

### Projects Section
- Card-based grid layout
- Project thumbnails with hover effects
- GitHub and live demo links
- Featured project badges

### Tech Stack Section
- Categorized skills display
- Animated tech badges
- Infinite scrolling marquee

### Contact Section
- Functional contact form
- Contact information display
- Form validation
- Success/error messages

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder, ready for deployment.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## ♿ Accessibility

This portfolio follows accessibility best practices:
- Semantic HTML elements
- ARIA labels for screen readers
- Keyboard navigation support
- Focus visible states
- Color contrast compliance

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)

## 📧 Contact

For questions or suggestions, reach out via the contact form on the website or email at your.email@example.com

---

Built with ❤️ using React and Tailwind CSS
