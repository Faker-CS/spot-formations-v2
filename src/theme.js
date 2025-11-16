import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    // Principal Colors
    primary: {
      main: '#FFBC42', // Yellow
      contrastText: '#1D1D1D', // Black text
    },
    gradients: {
      orangeRed: "linear-gradient(135deg, #FFBC42 26%, #FF5757 100%)",
    },
    secondary: {
      main: '#FF5757', // Red Rose
      contrastText: '#FFFFFF', // White text
    },
    darkBlue: {
      main: '#1B365E', // Dark Blue
      contrastText: '#FFFFFF',
    },
    // Secondary Colors
    green: {
      main: '#B6C93E',
      contrastText: '#1D1D1D',
    },
    lightBlue: {
      main: '#40BFDE',
      contrastText: '#1D1D1D',
    },
    fuchsia: {
      main: '#A36490',
      contrastText: '#FFFFFF',
    },
    darkGreen: {
      main: '#1B515E',
      contrastText: '#FFFFFF',
    },
    orange: {
      main: '#FC7F16',
      contrastText: '#1D1D1D',
    },
    error: {
      main: '#E92626', // Red Error
      contrastText: '#FFFFFF',
    },
    // Text Colors
    text: {
      primary: '#1D1D1D', // Black
      secondary: '#1B365E', // Dark Blue
      white: '#FFFFFF',
    },
    // Background Colors
    background: {
      default: '#FFFFFF', // White
      lightYellow: '#FFE4B4',
      lightBlue: '#C7F8FF',
    },
    // Grays
    grey: {
      333: '#333333',
      gray1: '#ABABAB',
      lightGray: '#D9D9D9',
      extraLightGray: '#EFEFEF',
    },
  },
  typography: {
    fontFamily: '"Red Hat Display", "Lato", Arial, sans-serif',
    // Headings
    h1: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '3.75rem', // 60px
      lineHeight: 1.5, // WCAG: 1.5x font size
      letterSpacing: '0.072rem', // WCAG: 0.12x font size
    },
    h2: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 300, // Light
      fontSize: '3.75rem', // 60px
      lineHeight: 1.5,
      letterSpacing: '0.072rem',
    },
    h3: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 600, // SemiBold
      fontSize: '3.625rem', // 58px
      lineHeight: 1.5,
      letterSpacing: '0.0696rem',
    },
    h4: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 300, // Light
      fontSize: '2.5rem', // 40px
      lineHeight: 1.5,
      letterSpacing: '0.048rem',
    },
    h5: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 300, // Light
      fontSize: '1.875rem', // 30px
      lineHeight: 1.5,
      letterSpacing: '0.036rem',
    },
    h6: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 500, // Medium
      fontSize: '1.25rem', // 20px
      lineHeight: 1.5,
      letterSpacing: '0.024rem',
    },
    h7: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '1rem', // 16px
      lineHeight: 1.5,
      letterSpacing: '0.0192rem',
    },
    h8: {
      fontFamily: '"Red Hat Display", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '0.75rem', // 12px
      lineHeight: 1.5,
      letterSpacing: '0.0144rem',
    },
    // Paragraphs
    body1: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '1rem', // 16px
      lineHeight: 1.5,
      letterSpacing: '0.0192rem',
    },
    body1Bold: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '1rem', // 16px
      lineHeight: 1.5,
      letterSpacing: '0.0192rem',
    },
    body2: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '0.9375rem', // 15px
      lineHeight: 1.5,
      letterSpacing: '0.018rem',
    },
    body3: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '0.875rem', // 14px
      lineHeight: 1.5,
      letterSpacing: '0.0168rem',
    },
    button: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '0.875rem', // 14px
      lineHeight: 1.5,
      letterSpacing: '0.0168rem',
    },
    caption: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '0.75rem', // 12px
      lineHeight: 1.5,
      letterSpacing: '0.0144rem',
    },
    captionBold: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '0.75rem', // 12px
      lineHeight: 1.5,
      letterSpacing: '0.0144rem',
    },
    overline: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 400, // Regular
      fontSize: '0.625rem', // 10px
      lineHeight: 1.5,
      letterSpacing: '0.012rem',
    },
    // Web-specific
    ctaButton: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 900, // Extra Bold
      fontSize: '1rem', // 16px
      lineHeight: 1.5,
      letterSpacing: '0.0192rem',
    },
    menuButton: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '0.75rem', // 12px
      lineHeight: 1.5,
      letterSpacing: '0.0144rem',
    },
    buttonSmall: {
      fontFamily: '"Lato", sans-serif',
      fontWeight: 700, // Bold
      fontSize: '0.9375rem', // 15px
      lineHeight: 1.2, // 18px for 15px
      letterSpacing: '0.02em',
      textTransform: 'none',
    },
  },
  components: {
    // Apply WCAG spacing globally
    MuiTypography: {
      styleOverrides: {
        root: {
          marginBottom: '2em', // WCAG: 2x font size between paragraphs (adjusted per component)
          wordSpacing: '0.16em', // WCAG: 0.16x font size between words
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          letterSpacing: '0.0168rem', // Match body3/button typography
          borderRadius: '8px', // Default border radius
          padding: '16px 40px', // Default padding (normal)
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
        },
      },
    },
  },
});

export default theme;