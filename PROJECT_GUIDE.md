# Portfolio Website - Project Overview

## 📋 Folder Structure Explained

### `/src/components`
Contains all React components, organized by functionality:

#### `/components/layout`
- **Navbar.jsx** - Sticky navigation with blur effect, theme toggle, and smooth scrolling
- **Footer.jsx** - Footer with social links and copyright information
- **Layout.jsx** - Main layout wrapper that includes Navbar, Footer, and ThemeProvider

#### `/components/sections`
- **Hero.jsx** - Landing section with animated background, CTA buttons, and social links
- **Projects.jsx** - Project showcase with cards, tags, and external links
- **TechStack.jsx** - Skills display with categories and animated marquee
- **Contact.jsx** - Contact form with validation and contact information

### `/src/context`
- **ThemeContext.jsx** - React Context for dark/light mode management with localStorage persistence

### `/src/hooks`
- **useScroll.js** - Custom hooks for scroll detection and smooth scrolling to sections

### `/src/data`
- **portfolio.js** - Centralized data file for all portfolio content (personal info, projects, skills, social links)

### `/src/assets`
- Placeholder for images, fonts, and other static assets

### `/src/utils`
- Placeholder for utility functions and helpers

## 🎨 Key Features Implemented

### 1. **Dark/Light Mode Toggle**
- Uses React Context for global state management
- Persists theme preference in localStorage
- Smooth transitions between themes
- System preference detection

### 2. **Glassmorphism Design**
- Custom utility classes in `index.css`
- `.glass` and `.glass-strong` for different opacity levels
- Backdrop blur effects throughout

### 3. **Smooth Animations**
- Framer Motion for all animations
- Staggered children animations
- Hover and tap animations
- Page scroll animations with viewport detection

### 4. **Responsive Navigation**
- Desktop: Horizontal menu with smooth scrolling
- Mobile: Hamburger menu with slide-out drawer
- Active section highlighting
- Hide on scroll down, show on scroll up

### 5. **Hero Section Features**
- Animated gradient orbs in background
- Grid pattern overlay
- Staggered text animations
- Social media icon links
- Scroll indicator with animation

### 6. **Project Cards**
- Hover effects with scale and elevation
- Featured project badges
- Technology tags
- GitHub and live demo links
- Lazy loading images

### 7. **Contact Form**
- Form validation
- Loading state during submission
- Success/error messages
- Accessible form labels

### 8. **Accessibility**
- ARIA labels on all interactive elements
- Semantic HTML structure
- Focus visible states
- Keyboard navigation support
- Screen reader friendly

## 🎯 Customization Guide

### Step 1: Update Personal Information
Edit `src/data/portfolio.js` and change:
- Your name, title, and bio
- Email and location
- Resume URL

### Step 2: Add Your Projects
In `src/data/portfolio.js`, add your projects to the `projects` array:
- Update image URLs (use Unsplash or your own images)
- Add project descriptions
- Include GitHub and live demo URLs
- Mark featured projects

### Step 3: Update Tech Stack
Modify the `techStack` array with your skills:
- Organize by categories (Frontend, Backend, Tools, etc.)
- Add as many as needed

### Step 4: Update Social Links
Change URLs in the `socialLinks` array:
- GitHub, LinkedIn, Twitter, Email
- Add or remove platforms as needed

### Step 5: Customize Colors
Edit `tailwind.config.js` to change the color scheme:
- Primary color (default: blue)
- Dark mode colors
- Add custom color palettes

### Step 6: Add Your Logo/Brand
Replace "Portfolio" text in Navbar with your logo or brand name

## 🔧 Technical Details

### State Management
- Theme state managed via Context API
- Form state with useState
- Scroll state with custom hook

### Performance Optimizations
- Lazy loading images
- Framer Motion viewport optimization
- CSS containment for animations
- Minimal re-renders

### SEO Considerations
- Meta tags in `index.html`
- Semantic HTML structure
- Alt text for images
- Proper heading hierarchy

## 🚀 Next Steps

1. **Install Node.js** if not already installed
2. **Run `npm install`** to install dependencies
3. **Run `npm run dev`** to start the development server
4. **Customize** the content in `src/data/portfolio.js`
5. **Add your images** to the `src/assets` folder
6. **Test** on different devices and browsers
7. **Deploy** to your hosting platform

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)

## 💡 Tips

- Keep your portfolio updated regularly
- Use high-quality project images
- Write clear, concise project descriptions
- Test on multiple devices
- Optimize images for web (WebP format)
- Add Google Analytics for tracking
- Consider adding a blog section
- Implement proper error boundaries
- Add unit tests for critical components

---

Happy coding! 🎉
