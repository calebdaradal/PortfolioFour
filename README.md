# Futuristic Portfolio Website

A modern, responsive static portfolio website featuring a futuristic and techy aesthetic. Built with mobile-first responsive design principles and optimized for performance.

## Features

- 🚀 **Futuristic Design**: Neon accents, dark color schemes, and techy visual elements
- 📱 **Mobile-First**: Responsive design optimized for all devices
- ⚡ **Performance**: Optimized loading and smooth animations
- 🎨 **Interactive UI**: Hover effects, micro-interactions, and scroll animations
- 📧 **Contact Form**: Integrated contact form with validation
- 🔍 **Portfolio Gallery**: Filterable project showcase
- ⭐ **Reviews Section**: Client testimonials carousel
- 🎯 **Modern Architecture**: Clean, maintainable code structure

## Technology Stack

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Grid, Flexbox, Custom Properties, and modern features
- **JavaScript ES6+**: Modern JavaScript with modules
- **AOS**: Animate On Scroll library for scroll animations
- **Parcel**: Build tool for bundling and optimization

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PortfolioFour
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:1234`

### Building for Production

```bash
npm run build
```

The production files will be generated in the `dist` directory.

## Project Structure

```
PortfolioFour/
├── css/
│   └── main.css              # Main stylesheet with all components
├── js/
│   └── main.js               # Main JavaScript file
├── images/                   # Image assets
├── icons/                    # Icon assets
├── assets/                   # Additional assets
├── index.html                # Main HTML file
├── package.json              # Dependencies and scripts
├── postcss.config.js         # PostCSS configuration
├── .eslintrc.js             # ESLint configuration
├── .prettierrc              # Prettier configuration
└── README.md                # This file
```

## Customization

### Colors

The color scheme can be customized by modifying the CSS custom properties in `css/main.css`:

```css
:root {
  --color-primary: #00f5ff;     /* Electric Blue */
  --color-secondary: #39ff14;   /* Neon Green */
  --color-accent: #b537f7;      /* Cyber Purple */
  /* Add your custom colors */
}
```

### Content

1. **Personal Information**: Update the hero section, about section, and contact details in `index.html`
2. **Projects**: Modify the projects array in `js/main.js` to showcase your work
3. **Reviews**: Update the reviews array in `js/main.js` with actual testimonials
4. **Images**: Replace placeholder images in the `images/` directory

### Sections

The website includes the following sections:
- **Hero**: Landing section with call-to-action
- **About**: Personal information and skills
- **Services**: Service offerings
- **Offers**: Pricing packages
- **Collections**: Portfolio/project showcase
- **Gallery**: Image gallery
- **Reviews**: Client testimonials
- **Contact**: Contact form and information

## Performance Features

- **Lazy Loading**: Images and components load as needed
- **CSS Optimizations**: Minified and optimized CSS
- **JavaScript Optimizations**: Tree shaking and code splitting
- **Responsive Images**: Optimized for different screen sizes
- **Accessibility**: ARIA labels and semantic HTML

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE 11+ (limited support)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- AOS library for scroll animations
- Modern CSS Grid and Flexbox layouts
- Futuristic design inspiration from cyberpunk aesthetics

## Contact

For questions or support, please contact [your.email@example.com](mailto:your.email@example.com)