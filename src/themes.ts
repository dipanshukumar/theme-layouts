export interface Theme {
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

export const themes: Record<string, Theme> = {
  minimalist: {
    name: 'Minimalist',
    layout: 'minimalist',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: {
      small: '0.875rem',
      medium: '1rem',
      large: '1.5rem',
      xlarge: '2.5rem',
    },
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '2rem',
      lg: '3rem',
      xl: '4rem',
    },
    borderRadius: '4px',
    colors: {
      primary: '#2c3e50',
      secondary: '#34495e',
      background: '#ffffff',
      surface: '#f8f9fa',
      text: '#2c3e50',
      textSecondary: '#7f8c8d',
      accent: '#3498db',
      border: '#ecf0f1',
      shadow: 'rgba(0, 0, 0, 0.05)',
    },
  },
  dark: {
    name: 'Dark Sidebar',
    layout: 'sidebar',
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: {
      small: '1rem',
      medium: '1.25rem',
      large: '2rem',
      xlarge: '3rem',
    },
    spacing: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2.5rem',
      lg: '4rem',
      xl: '6rem',
    },
    borderRadius: '0px',
    colors: {
      primary: '#ffffff',
      secondary: '#e0e0e0',
      background: '#1a1a1a',
      surface: '#2d2d2d',
      text: '#ffffff',
      textSecondary: '#b0b0b0',
      accent: '#ff6b6b',
      border: '#404040',
      shadow: 'rgba(0, 0, 0, 0.4)',
    },
  },
  colorful: {
    name: 'Colorful Grid',
    layout: 'grid',
    fontFamily: '"Pacifico", cursive',
    fontSize: {
      small: '1.2rem',
      medium: '1.5rem',
      large: '2.2rem',
      xlarge: '3.5rem',
    },
    spacing: {
      xs: '0.75rem',
      sm: '1.25rem',
      md: '2rem',
      lg: '3.5rem',
      xl: '5rem',
    },
    borderRadius: '20px',
    colors: {
      primary: '#ff6b9d',
      secondary: '#c44569',
      background: '#f8f9fa',
      surface: '#ffffff',
      text: '#2d3436',
      textSecondary: '#636e72',
      accent: '#00cec9',
      border: '#dfe6e9',
      shadow: 'rgba(0, 0, 0, 0.1)',
    },
  },
}; 