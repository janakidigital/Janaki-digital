# Janaki Digital Solutions - React Application

A modern, responsive React application for Janaki Digital Solutions Pvt. Ltd., a leading provider of end-to-end digital transformation services.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices
- **Modern UI/UX**: Enterprise-grade design with smooth animations and transitions
- **React Router**: Client-side routing for fast page navigation
- **Component-Based Architecture**: Modular, reusable React components
- **Performance Optimized**: Lazy loading and optimized bundle size
- **Accessibility**: Semantic HTML and ARIA labels for better accessibility
- **Mobile-First Approach**: Progressive enhancement from mobile to desktop

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Components](#components)
- [Pages](#pages)
- [Styling](#styling)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [Contact](#contact)

## 📁 Project Structure

```
janaki_digital - Copy/
├── public/
│   └── index.html                 # HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation bar with mobile menu
│   │   ├── Footer.jsx            # Footer component
│   │   └── FloatingButton.jsx     # Floating contact button
│   ├── pages/
│   │   ├── Home.jsx              # Home page
│   │   ├── About.jsx             # About Us page
│   │   ├── Services.jsx          # Services page
│   │   └── Contact.jsx           # Contact page with form
│   ├── styles/
│   │   ├── globals.css           # Global styles and theme
│   │   ├── navbar.css            # Navbar styles
│   │   ├── footer.css            # Footer styles
│   │   ├── floatingButton.css     # Floating button styles
│   │   └── hero.css              # Hero section styles
│   ├── assets/
│   │   ├── logo.png              # Company logo
│   │   └── full.jpeg             # Additional assets
│   ├── App.jsx                   # Main App component with routing
│   └── index.js                  # React entry point
├── package.json                   # Project dependencies
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js (v14.0 or higher)
- npm (v6.0 or higher) or yarn

### Setup Steps

1. **Clone or navigate to the project directory**:
   ```bash
   cd "janaki_digital - Copy"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all required packages:
   - `react` - React library
   - `react-dom` - React DOM rendering
   - `react-router-dom` - Client-side routing
   - `react-scripts` - Build and development tools

## 🚀 Getting Started

### Start the Development Server

```bash
npm start
```

The application will open automatically in your default browser at [http://localhost:3000](http://localhost:3000).

The page will reload when you make changes, and any lint errors will be displayed in the console.

### Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder. The build is minified and optimized for the best performance.

### Run Tests

```bash
npm test
```

Launches the test runner in interactive watch mode.

## 📦 Available Scripts

In the project directory, you can run:

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm build` | Builds the app for production |
| `npm test` | Runs the test suite |
| `npm eject` | Exposes build configuration (one-way operation) |

> **Note**: `eject` is a one-way operation. Once you eject, you can't go back!

## 🧩 Components

### Navbar Component
- **File**: `src/components/Navbar.jsx`
- **Features**:
  - Responsive navigation bar
  - Mobile hamburger menu
  - Location dropdown toggle
  - Navigation links with active states
  - Logo display

### Footer Component
- **File**: `src/components/Footer.jsx`
- **Features**:
  - Company information
  - Navigation links
  - Compliance links
  - Copyright notice
  - Responsive grid layout

### FloatingButton Component
- **File**: `src/components/FloatingButton.jsx`
- **Features**:
  - Fixed floating contact button
  - Quick access to contact page
  - Smooth hover animations
  - Mobile responsive positioning

## 📄 Pages

### Home Page (`/`)
- Hero section with call-to-action
- Company profile section
- Core practice areas showcase
- Service highlights
- Scroll-triggered animations

### About Us (`/about`)
- Company overview
- Mission and values
- Core objectives
- Team highlights
- Service expertise

### Services (`/services`)
- Comprehensive service catalog
- Smart Automation solutions
- Web Development offerings
- Mobile App development
- Cloud & IT Infrastructure
- ERP/CRM Systems
- Digital Marketing services
- Why Choose Janaki Digital section

### Contact (`/contact`)
- Contact information display
- Email and phone details
- Office location
- Contact form with validation
- Form submission handling

## 🎨 Styling

### Color Theme

The application uses a professional enterprise color scheme:

| Variable | Color | Usage |
|----------|-------|-------|
| `--brand-primary` | #d40000 | Primary brand color (Red) |
| `--brand-secondary` | #1f2937 | Secondary color (Dark Gray) |
| `--bg-base` | #f5f6f8 | Background base color |
| `--bg-surface` | #ffffff | Surface/card background |
| `--text-main` | #111827 | Primary text color |
| `--text-muted` | #4b5563 | Secondary text color |

### CSS Files

- **globals.css**: Core theme variables, animations, utility classes
- **navbar.css**: Navigation bar and mobile menu styles
- **footer.css**: Footer section styles
- **floatingButton.css**: Floating contact button styles
- **hero.css**: Hero section and header styles

### Responsive Breakpoints

- Mobile: < 900px
- Tablet/Desktop: ≥ 900px

## 📱 Mobile Optimization

The application includes:
- Mobile-first responsive design
- Touch-friendly interface
- Optimized images and assets
- Hamburger menu for mobile navigation
- Adjusted spacing and sizing for small screens
- Mobile-specific floating button positioning

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Connect your Git repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to GitHub Pages

1. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/janaki-digital"
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add deployment scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 🌐 Browser Support

The application is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory for environment-specific configuration:

```env
REACT_APP_API_URL=https://api.example.com
REACT_APP_CONTACT_EMAIL=info@example.com
```

### Public Assets

Place public assets in the `public` folder. They will be served directly without processing.

## 📚 Technologies Used

- **React 18.2.0** - UI library
- **React Router DOM 6.20.0** - Client-side routing
- **CSS3** - Styling with CSS variables and flexbox
- **JavaScript ES6+** - Modern JavaScript features

## 🎯 Key Features Implementation

### Scroll Animations
The application uses Intersection Observer API for smooth scroll-triggered animations without external dependencies.

### Mobile Menu
State-managed mobile menu with automatic closing on navigation and location toggle functionality.

### Form Handling
Contact form with local state management, validation, and success feedback.

### Responsive Images
Logo and images are optimized for different screen sizes using CSS object-fit and transform properties.

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### Build Errors
```bash
# Clear build directory and rebuild
rm -rf build
npm run build
```

## 📞 Contact & Support

**Company**: Janaki Digital Solutions Pvt. Ltd.

**Email**: janakidigitalsolutions@gmail.com

**Phone**: +977 9700227418

**Location**: Bengaluru, India

**Developer**: Ram Kishor Yadav

## 📄 License

This project is proprietary software. All rights reserved by Janaki Digital Solutions Pvt. Ltd.

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] Blog section
- [ ] Portfolio/Case studies
- [ ] Testimonials carousel
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Newsletter subscription
- [ ] Advanced analytics integration
- [ ] CMS integration
- [ ] Payment gateway integration

## 🤝 Contributing

For internal development, follow these guidelines:
1. Create a new branch for features
2. Follow React best practices
3. Write clean, documented code
4. Test on multiple browsers and devices
5. Submit pull requests for review

## 📝 Version History

### v1.0.0 (Current)
- Initial React conversion from static HTML
- Responsive design implementation
- Component-based architecture
- React Router setup
- Contact form with local state management

---

**Last Updated**: May 2026

For more information or support, please contact the development team at janakidigitalsolutions@gmail.com
