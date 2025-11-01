# CyberSec Tools - Cybersecurity Tools Website

A modern, professional cybersecurity tools showcase website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Dark Theme**: Professional cybersecurity aesthetic with cyan/blue accents
- **Responsive Design**: Fully responsive layout that works on all devices
- **Tool Categories**:
  - Network Security Tools (Port Scanner, Network Analyzer, DNS Lookup, IP Geolocation)
  - Encryption & Privacy Tools (AES Encryption, Hash Generator, SSL/TLS Checker, File Encryptor)
  - Vulnerability Assessment Tools (Vulnerability Scanner, SQL Injection Tester, XSS Detector, Security Audit)
  - Password & Authentication Tools (Password Generator, Strength Checker, Breach Checker, 2FA Authenticator)
- **Interactive Components**: Smooth navigation, hover effects, and animations
- **Contact Form**: Functional contact form for user inquiries
- **SEO Optimized**: Proper meta tags and semantic HTML

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Webpack (via Next.js)

## Project Structure

```
/vercel/sandbox/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   ├── Contact.tsx          # Contact form section
│   ├── Features.tsx         # Features showcase section
│   ├── Footer.tsx           # Footer component
│   ├── Hero.tsx             # Hero/landing section
│   ├── Navigation.tsx       # Navigation bar
│   ├── ToolCard.tsx         # Individual tool card component
│   └── ToolsSection.tsx     # Tools showcase section
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Build

Create an optimized production build:
```bash
npm run build
```

### Start Production Server

After building, start the production server:
```bash
npm start
```

## Components Overview

### Navigation
- Fixed navigation bar with smooth scrolling
- Mobile-responsive hamburger menu
- Links to all major sections

### Hero Section
- Eye-catching landing section
- Call-to-action buttons
- Statistics showcase
- Animated background elements

### Tools Section
- 16 different security tools organized by category
- Interactive tool cards with hover effects
- Detailed descriptions for each tool

### Features Section
- 6 key features of the platform
- Numbered feature cards
- Call-to-action section

### Contact Section
- Functional contact form
- Contact information display
- Form validation

### Footer
- Brand information
- Quick links
- Resources section
- Copyright information

## Customization

### Colors
The color scheme uses cyan/blue accents on a dark background. To customize:
- Edit `tailwind.config.ts` for theme colors
- Modify `app/globals.css` for CSS variables

### Content
- Tool information: Edit `components/ToolsSection.tsx`
- Features: Edit `components/Features.tsx`
- Hero content: Edit `components/Hero.tsx`

## Performance

- Static page generation for optimal performance
- Optimized bundle size (~89 kB First Load JS)
- Lazy loading and code splitting
- Responsive images and assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

See LICENSE file for details.

## Author

Built with ❤️ for cybersecurity professionals
