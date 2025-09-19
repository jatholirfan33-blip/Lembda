# Lambda Tech Corporate Website

## Overview

This is a modern, fully responsive corporate website for Lambda Tech, a software development company. The website features a sleek, futuristic design with interactive animations, smooth scrolling, and professional presentation of services and company information. Built with vanilla HTML, CSS, and JavaScript, it includes sections for hero landing, about us, services, portfolio, careers, and contact information with animated elements and particle effects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static Website Structure**: Pure HTML5, CSS3, and vanilla JavaScript implementation without frameworks
- **Component-Based Layout**: Modular sections (header, hero, about, services, portfolio, careers, contact) organized as discrete components
- **CSS Variables System**: Centralized design tokens for colors, typography, spacing, and shadows enabling consistent theming
- **Mobile-First Responsive Design**: CSS Grid and Flexbox layouts with breakpoint-based media queries

### Styling and Design System
- **CSS Custom Properties**: Comprehensive design system with predefined color palettes, typography scales, spacing units, and border radius values
- **Typography Stack**: Poppins font family from Google Fonts with fallback system fonts
- **Color Scheme**: Professional blue-purple gradient palette with semantic color naming (primary, secondary, accent, text variants)
- **Component Styling**: Modular CSS architecture with component-specific styles and utility classes

### Interactive Features
- **Smooth Animations**: CSS transitions and JavaScript-powered scroll animations
- **Navigation System**: Sticky header with mobile hamburger menu and smooth scroll-to-section functionality
- **Particle Effects**: JavaScript particle system for dynamic background animations
- **Animated Counters**: JavaScript-powered counting animations for statistics display
- **Portfolio Filtering**: Interactive project gallery with category-based filtering
- **Form Handling**: Contact form with client-side validation

### Performance Optimizations
- **Preloader System**: Loading animation to enhance perceived performance during initial page load
- **Lazy Loading**: Deferred loading of non-critical resources and animations
- **Efficient Event Handling**: Optimized scroll and resize event listeners with throttling
- **CSS Optimization**: Organized stylesheets with efficient selectors and minimal redundancy

## External Dependencies

### Content Delivery Networks (CDN)
- **Google Fonts**: Poppins font family loaded via Google Fonts API
- **Font Awesome**: Icon library (version 6.4.0) loaded from cdnjs.cloudflare.com for consistent iconography

### Third-Party Libraries
- **Particles.js**: Likely integrated for animated particle background effects in hero section
- **CSS Animation Libraries**: Potential integration of animation libraries for enhanced visual effects

### Browser APIs
- **DOM API**: Extensive use of modern DOM manipulation methods
- **Intersection Observer API**: For scroll-based animations and lazy loading
- **Local Storage API**: Potential use for theme preferences and user settings
- **Form API**: HTML5 form validation and submission handling