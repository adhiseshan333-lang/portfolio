# 🚀 Modern Portfolio Website

A stunning, responsive portfolio website built with the latest web technologies. Perfect for Computer Science students and developers to showcase their skills, projects, and experience.

## ✨ Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent user preference
- **Responsive**: Optimized for all devices and screen sizes
- **Interactive**: Smooth scrolling, hover effects, and engaging animations
- **Contact Form**: Functional contact form with validation
- **SEO Ready**: Optimized meta tags and structure
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **React 18** - Modern React with TypeScript
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **React Hook Form** - Performant form handling
- **Lucide React** - Beautiful icons
- **Vite** - Fast build tool and development server

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env with your actual values
   # Update your EmailJS credentials and personal information
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 Environment Variables

This project uses environment variables to keep sensitive information secure. 

### Setup

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Update `.env` with your actual values:**
   ```env
   # EmailJS Configuration (get from https://emailjs.com/)
   VITE_EMAILJS_SERVICE_ID=your_actual_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id  
   VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key

   # Personal Information
   VITE_CONTACT_EMAIL=your.actual.email@example.com
   VITE_GITHUB_USERNAME=youractualusername
   VITE_LINKEDIN_PROFILE=youractualprofile
   VITE_TWITTER_USERNAME=youractualtwitterhandle
   VITE_OWNER_NAME=Your Actual Name
   ```

### For Production/Deployment

- **Vercel**: Add environment variables in the Vercel dashboard
- **Netlify**: Add them in Site Settings → Environment Variables  
- **Other platforms**: Check their documentation for environment variable setup

⚠️ **Never commit your `.env` file to git!** It's already included in `.gitignore`.

## 📝 Customization

### Personal Information
Update the following files with your information:

1. **src/components/sections/Hero.tsx** - Your name, title, and introduction
2. **src/components/sections/About.tsx** - Your story and background
3. **src/components/sections/TechStack.tsx** - Your skills and technologies
4. **src/components/sections/Resume.tsx** - Education, projects, and certifications
5. **src/components/sections/Contact.tsx** - Contact information and social links
6. **src/components/layout/Layout.tsx** - Navigation and footer links

### Colors and Styling
- Customize colors in `tailwind.config.js`
- Modify animations in component files
- Adjust layouts and spacing in individual components

### Resume/CV
- Add your resume PDF to the `public` folder as `resume.pdf`
- Update download links in the Hero and Resume sections

## 📱 Sections

- **Hero** - Eye-catching introduction with call-to-action
- **About** - Personal story and interests
- **Tech Stack** - Skills and technologies with progress bars
- **Resume** - Education, projects, and certifications
- **Contact** - Contact form and social links

## 🎨 Customization Guide

### Adding New Sections
1. Create a new component in `src/components/sections/`
2. Import and add it to `App.tsx`
3. Add navigation link in `Layout.tsx`

### Changing Colors
Modify the color palette in `tailwind.config.js`:
```js
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Adding Projects
Update the `projects` array in `src/components/sections/Resume.tsx` with your own projects.

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## 🚀 Deployment

This portfolio can be easily deployed to:

- **Vercel** (Recommended)
- **Netlify** 
- **GitHub Pages**
- **Firebase Hosting**

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Your site will be deployed with each push to main branch

## 📋 TODO

- [ ] Add your personal information
- [ ] Update social media links
- [ ] Add your resume PDF
- [ ] Customize colors and styling
- [ ] Add your projects
- [ ] Set up form backend (Formspree, Netlify Forms, etc.)
- [ ] Add Google Analytics (optional)
- [ ] Test on different devices
- [ ] Deploy to hosting platform

## 🤝 Contributing

Feel free to fork this project and customize it for your own use. If you find any bugs or have suggestions for improvements, please open an issue.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Made with ❤️ using React + TypeScript + Tailwind CSS**

Remember to:
- ⭐ Star this repository if you found it helpful
- 🔗 Share it with other students and developers
- 🐛 Report any issues you find