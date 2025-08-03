# Hipster - Multi-Theme React Application

A modern React application showcasing three distinct themes with advanced features including API integration, routing, security measures, and responsive design.

## 🎨 Features

### ✅ Theme System
- **3 Distinct Themes**: Minimalist, Dark Sidebar, and Colorful Grid
- **Theme Persistence**: Themes are saved in localStorage and persist across page reloads
- **Context API**: Theme management using React Context API
- **Smooth Animations**: Subtle animations when switching between themes
- **Theme-Aware Styling**: Each theme has unique layouts, fonts, spacing, and color schemes

### ✅ Layout Variations
- **Minimalist**: Clean, centered layout with simple sans-serif fonts
- **Dark Sidebar**: Professional dark theme with sidebar navigation and serif fonts
- **Colorful Grid**: Playful card-based grid layout with Pacifico Google Font

### ✅ API Integration
- **Fake Store API**: Integrated with https://fakestoreapi.com/products
- **Product Display**: Shows real product data with images, prices, and ratings
- **Error Handling**: Comprehensive error handling for API requests
- **Loading States**: Loading spinners and error messages

### ✅ React Router
- **Multiple Pages**: Home, About, and Contact pages
- **Navigation**: Theme-aware navigation component
- **Route Protection**: Secure routing implementation
- **Active Link Styling**: Visual indicators for current page

### ✅ Styled Components
- **Theme-Aware Styling**: All components adapt to current theme
- **Responsive Design**: Mobile-first approach with breakpoints
- **CSS-in-JS**: Styled-components for better theme integration
- **Global Styles**: Consistent styling across the application

### ✅ Security Features
- **CSRF Protection**: CSRF token generation and validation
- **Input Sanitization**: XSS prevention with input sanitization
- **Content Security Policy**: CSP headers for security
- **Clickjacking Prevention**: Frame-ancestors protection
- **Secure Storage**: Encrypted localStorage for sensitive data
- **Rate Limiting**: API request rate limiting
- **Input Validation**: Email and form validation

### ✅ Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **CSS Grid & Flexbox**: Modern layout techniques
- **Touch-Friendly**: Optimized for touch devices
- **Progressive Enhancement**: Works on all browsers

### ✅ TypeScript
- **Type Safety**: Full TypeScript implementation
- **Interface Definitions**: Proper type definitions for all components
- **API Types**: TypeScript interfaces for API responses
- **Theme Types**: Strongly typed theme configuration

### ✅ Performance
- **Code Splitting**: Route-based code splitting
- **Optimized Animations**: Hardware-accelerated CSS transitions
- **Lazy Loading**: Images and components loaded on demand
- **Bundle Optimization**: Minimal bundle size

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd themes-layout

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.tsx          # Navigation component
│   └── styled/
│       ├── GlobalStyles.ts     # Global styled components
│       └── Layout.ts           # Layout styled components
├── pages/
│   ├── Home.tsx               # Home page with products
│   ├── About.tsx              # About page
│   └── Contact.tsx            # Contact page with form
├── services/
│   └── api.ts                 # API service with security
├── utils/
│   └── security.ts            # Security utilities
├── ThemeContext.tsx           # Theme context provider
├── ThemeSwitcher.tsx          # Theme switcher component
├── themes.ts                  # Theme configurations
├── App.tsx                    # Main app component
└── main.tsx                   # App entry point
```

## 🎨 Theme Configuration

Each theme includes:
- **Layout Type**: minimalist, sidebar, or grid
- **Font Family**: Custom fonts for each theme
- **Font Sizes**: Theme-specific typography scales
- **Spacing**: Consistent spacing system
- **Border Radius**: Theme-specific corner rounding
- **Color Palette**: Complete color scheme

### Theme Properties
```typescript
interface Theme {
  name: string;
  layout: 'minimalist' | 'sidebar' | 'grid';
  fontFamily: string;
  fontSize: {
    small: string;
    medium: string;
    large: string;
    xlarge: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    border: string;
    shadow: string;
  };
}
```

## 🔒 Security Features

### Implemented Security Measures
- **Content Security Policy (CSP)**: Prevents XSS attacks
- **CSRF Protection**: Token-based CSRF protection
- **Input Sanitization**: Removes malicious HTML/JavaScript
- **Clickjacking Prevention**: Frame-ancestors protection
- **Secure Headers**: Security headers for all requests
- **Rate Limiting**: Prevents abuse of API endpoints
- **Secure Storage**: Encrypted localStorage usage

### Security Headers
```typescript
{
  'Content-Security-Policy': "default-src 'self'; script-src 'self'...",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
}
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Features
- **Mobile-First**: Designed for mobile devices first
- **Flexible Grid**: CSS Grid and Flexbox layouts
- **Touch-Friendly**: Optimized touch targets
- **Progressive Enhancement**: Works on all devices

## 🛠️ Technologies Used

- **React 18**: Latest React features
- **TypeScript**: Type safety and better development experience
- **React Router**: Client-side routing
- **Styled Components**: CSS-in-JS styling
- **Axios**: HTTP client for API requests
- **Vite**: Fast build tool and dev server

## 🎯 Requirements Met

- ✅ Theme persistence across page reload (localStorage)
- ✅ Context API for theme management
- ✅ API integration (Fake Store API)
- ✅ Responsive design with styled-components
- ✅ No large UI libraries (Material UI, Ant Design)
- ✅ Subtle animations during theme switching
- ✅ React Router with multiple pages (Home, About, Contact)
- ✅ Full TypeScript implementation
- ✅ Comprehensive security measures
- ✅ Cross-device compatibility

## 🚀 Performance Optimizations

- **Code Splitting**: Route-based lazy loading
- **Optimized Images**: Responsive image loading
- **CSS Optimization**: Minimal CSS with styled-components
- **Bundle Analysis**: Optimized bundle size
- **Caching**: Efficient caching strategies

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Environment Variables
```bash
VITE_API_BASE_URL=https://fakestoreapi.com
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please contact us through the Contact page in the application.
