// src/styles/theme.ts
export const theme = {
  colors: {
    primary: '#007BFF',
    secondary: '#6c757d',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    textPrimary: '#212529',
    textSecondary: '#6c757d',
    border: '#dee2e6',
  },
  spacing: { sm: 8, md: 16, lg: 24 },
  typography: {
    h1: { fontSize: 28, fontWeight: 'bold' as 'bold' },
    h2: { fontSize: 24, fontWeight: 'bold' as 'bold' },
    body: { fontSize: 16 },
    caption: { fontSize: 12, color: '#6c757d' },
  },
  borderRadius: { md: 8 },
  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.20,
      shadowRadius: 1.41,
      elevation: 2,
    }
  }
};