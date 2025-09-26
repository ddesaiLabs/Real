# Webze - React ICO & Crypto Landing Page

A modern React conversion of the original Webze ICO & Crypto Landing Page Template, built with cutting-edge technologies for optimal performance and maintainability.

## 🚀 Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Vite** - Lightning-fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework for rapid UI development
- **Lucide React** - Beautiful, customizable SVG icons (replacing FontAwesome)
- **Swiper.js** - Modern touch slider for brand carousel
- **AOS** - Animate On Scroll library for smooth animations
- **React Countdown** - Countdown timer component for token sale
- **Framer Motion** - Smooth animations and transitions

## ✨ Features

- **Fully Responsive** - Optimized for all devices and screen sizes
- **Modern React Architecture** - Component-based structure with hooks
- **Dark Theme** - Professional cryptocurrency-themed design
- **Interactive Elements** - Countdown timers, carousels, and smooth scrolling
- **Performance Optimized** - Fast loading with Vite's optimization
- **Accessibility** - WCAG compliant with proper ARIA labels
- **SEO Ready** - Meta tags and semantic HTML structure

## 🎨 Sections Included

- **Header** - Sticky navigation with mobile menu
- **Hero Banner** - Eye-catching banner with email capture form
- **Brand Carousel** - Rotating partner/sponsor logos
- **Features** - Core platform features with icons
- **Token Sale** - Live countdown and progress tracking
- **How It Works** - 4-step process explanation
- **Exchange Availability** - Supported trading platforms
- **Crypto Direction** - Whitepaper, token pricing, and participation stats
- **FAQ** - Expandable accordion for common questions
- **Roadmap** - Timeline from 2014 to 2025
- **Team** - Team member showcase with social links
- **Footer** - Social links and copyright information

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd webze-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # Site footer
│   ├── Preloader.jsx   # Loading animation
│   └── ScrollToTop.jsx # Scroll-to-top button
├── sections/           # Page sections
│   ├── Banner.jsx      # Hero section
│   ├── Brand.jsx       # Brand carousel
│   ├── Features.jsx    # Features section
│   ├── Token.jsx       # Token sale section
│   ├── Work.jsx        # How it works
│   ├── Exchange.jsx    # Exchange availability
│   ├── Crypto.jsx      # Crypto direction
│   ├── FAQ.jsx         # FAQ accordion
│   ├── Roadmap.jsx     # Timeline roadmap
│   └── Team.jsx        # Team showcase
├── App.jsx            # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles & Tailwind
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  'purple-primary': '#6366f1',
  'purple-secondary': '#8b5cf6',
  'dark-bg': '#0f0f23',
  'dark-card': '#1a1a3e',
}
```

### Fonts
The project uses Google Fonts (Parkinsans). You can change this in `index.html` and `tailwind.config.js`.

### Content
All text content, images, and data are easily customizable within each component file.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Performance Features

- **Code Splitting** - Automatic code splitting with Vite
- **Tree Shaking** - Unused code elimination
- **Asset Optimization** - Optimized images and fonts
- **Modern JavaScript** - ES6+ features for better performance
- **CSS Purging** - Unused CSS removal with TailwindCSS

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This is a converted version of the original Webze template. Please refer to the original template's license terms.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Built with ❤️ using React, Vite, and TailwindCSS**
