# 🚀 Quick Start Guide

## Prerequisites Installation

### Install Node.js

1. **Download Node.js:**
   - Visit https://nodejs.org/
   - Download the LTS (Long Term Support) version
   - Run the installer and follow the prompts

2. **Verify Installation:**
   Open PowerShell and run:
   ```powershell
   node --version
   npm --version
   ```
   You should see version numbers displayed.

## Project Setup

Once Node.js is installed, follow these steps:

### 1. Install Dependencies
```powershell
cd e:\project\my_portfolio
npm install
```

This will install:
- React & React DOM
- Vite (build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Lucide React (icons)
- And all other dependencies

### 2. Start Development Server
```powershell
npm run dev
```

Your portfolio will open automatically at `http://localhost:3000`

### 3. Customize Your Portfolio

#### Update Personal Information
Open `src/data/portfolio.js` and update:

```javascript
export const personalInfo = {
  name: "Your Actual Name",           // ← Change this
  title: "Your Job Title",            // ← Change this
  bio: "Your bio...",                 // ← Change this
  email: "your.real@email.com",       // ← Change this
  location: "Your City, Country",     // ← Change this
  resumeUrl: "/resume.pdf",           // ← Add your resume PDF to /public folder
};
```

#### Update Social Links
```javascript
export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/YOUR_USERNAME",  // ← Change this
    icon: "Github"
  },
  // Update all other links...
];
```

#### Add Your Projects
```javascript
export const projects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "What does it do?",
    image: "https://your-image-url.com/image.jpg",  // ← Use your image
    tags: ["React", "Node.js"],
    githubUrl: "https://github.com/you/project",
    liveUrl: "https://your-project.com",
    featured: true  // Shows in featured section
  },
  // Add more projects...
];
```

#### Update Your Tech Stack
```javascript
export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Your Tech", category: "Your Category" },
  // Add all technologies you know...
];
```

### 4. Add Your Images

Place images in the `public` folder:
```
public/
├── resume.pdf          ← Your resume
├── profile.jpg         ← Your photo
└── projects/           ← Project screenshots
    ├── project1.jpg
    ├── project2.jpg
    └── ...
```

Then reference them in your code:
```javascript
image: "/projects/project1.jpg"
```

### 5. Customize Theme Colors (Optional)

Edit `tailwind.config.js` to change colors:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // ← Change to your brand color
    600: '#0284c7',
    // ...
  }
}
```

## 📝 Common Commands

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🎨 Customization Tips

### Change the Logo
In `src/components/layout/Navbar.jsx`, line ~57:
```javascript
<button ... >
  Portfolio  // ← Change to your name or logo
</button>
```

### Modify Sections
In `src/App.jsx`, you can:
- Reorder sections by changing their order
- Remove sections by deleting the import and component
- Add new sections by creating them in `src/components/sections/`

### Update About Section Stats
In `src/components/sections/About.jsx`, update the numbers:
```javascript
<div className="text-3xl font-bold gradient-text mb-1">5+</div>
// Change to your actual years of experience
```

## 🚀 Deployment

### Deploy to Vercel (Recommended - Free)

1. Install Vercel CLI:
   ```powershell
   npm install -g vercel
   ```

2. Deploy:
   ```powershell
   vercel
   ```

3. Follow the prompts, and you'll get a live URL!

### Deploy to Netlify

1. Build the project:
   ```powershell
   npm run build
   ```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

## 🐛 Troubleshooting

### Port 3000 already in use?
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001,  // ← Change to any available port
}
```

### Dependencies not installing?
Try:
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### Styles not applying?
Make sure Tailwind is properly configured. Run:
```powershell
npm run dev
```
And check the browser console for errors.

## 📚 Learn More

- **React:** https://react.dev/learn
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/
- **Vite:** https://vitejs.dev/guide/

## ✅ Checklist Before Going Live

- [ ] Updated all personal information
- [ ] Added your projects with real data
- [ ] Updated tech stack with your skills
- [ ] Added your resume PDF
- [ ] Tested on mobile devices
- [ ] Changed social media links
- [ ] Replaced placeholder images
- [ ] Updated page title in `index.html`
- [ ] Added your actual photo
- [ ] Tested contact form
- [ ] Checked accessibility
- [ ] Optimized images
- [ ] Updated meta description

## 🎉 You're All Set!

Your portfolio is ready to showcase your work to the world. Keep it updated with your latest projects and achievements!

Need help? Check the full README.md or PROJECT_GUIDE.md for more details.

---

Happy coding! 🚀
