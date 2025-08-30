# 🎨 Morena Vata Fashion Portfolio

A modern, responsive fashion design portfolio website showcasing creative work and professional experience.

## ✨ Features

- **Modern Design**: Clean, minimalist aesthetic with professional typography
- **Responsive Layout**: Mobile-first design that works on all devices
- **Hero Section**: Compelling headline with call-to-action buttons
- **About Me**: Personal story and professional background
- **Resume Download**: Direct access to professional CV
- **Professional Images**: High-quality portfolio photography
- **Smooth Animations**: Subtle hover effects and transitions

## 🚀 Technologies Used

- **React 18** - Modern React with TypeScript
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS post-processing
- **Google Fonts** - Playfair Display & Inter typography
- **Responsive Design** - Mobile-first approach
- **Git** - Version control

## 🎯 Sections

### Header
- Professional logo (MV FASHION DESIGNER)
- Navigation menu (Home, About, Portfolio, Services, Contact)
- Dark charcoal background with white text

### Hero Section
- Compelling headline about fashion design
- Professional description
- Call-to-action buttons (Get Started, View Portfolio)
- Full-height hero image with overlay

### About Me Section
- Personal fashion philosophy and journey
- Professional background in set/costume design
- Three-paragraph personal story
- Resume download button
- Professional portrait image

## 🖼️ Image Assets

- `morenavata.png` - Hero section image
- `Me-MV.jpeg` - About Me section portrait
- `Morena Vata CV.pdf` - Downloadable resume

## 🎨 Color Palette

- **Light Gray**: `#F5F5F5` - Background
- **White**: `#FFFFFF` - Space and typography
- **Charcoal**: `#2C2C2C` - Primary text and buttons
- **Graphite**: `#404040` - Secondary text
- **Dark Charcoal**: `#1A1A1A` - Accents

## 📱 Responsive Design

- **Mobile**: Single-column layout with stacked content
- **Tablet**: Adaptive grid layouts
- **Desktop**: Two-column layouts with full-height images
- **Breakpoints**: Tailwind CSS responsive utilities

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone [your-repo-url]

# Navigate to project directory
cd fashion-portfolio

# Install dependencies
npm install

# Start development server
npm start
```

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
fashion-portfolio/
├── public/                 # Static assets
│   ├── Me-MV.jpeg        # About Me image
│   ├── morenavata.png    # Hero image
│   └── Morena Vata CV.pdf # Resume
├── src/                   # Source code
│   ├── App.tsx           # Main application component
│   ├── App.css           # Application styles
│   └── index.css         # Global styles
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Design Philosophy

This portfolio embodies the principle that fashion is more than design—it's an expression of soul, a dialogue between art, culture, and the everyday woman. The design reflects:

- **Minimalism**: Clean, uncluttered layouts
- **Typography**: Professional serif and sans-serif fonts
- **Spacing**: Generous whitespace for readability
- **Contrast**: Strong visual hierarchy
- **Accessibility**: Clear navigation and readable text

## 🔧 Customization

### Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  'light-gray': '#F5F5F5',
  'charcoal': '#2C2C2C',
  // Add your custom colors
}
```

### Fonts
Modify font families in `tailwind.config.js`:
```javascript
fontFamily: {
  'serif': ['Your Serif Font', 'serif'],
  'sans': ['Your Sans Font', 'sans-serif'],
}
```

### Content
Update text content in `src/App.tsx` to match your personal brand and story.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Morena Vata** - Fashion Designer & Creative Professional

## 🌟 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- Google Fonts for beautiful typography
- The fashion community for inspiration

---

*"Fashion for me is more than design—it is an expression of soul, a dialogue between art, culture, and the everyday woman."*
