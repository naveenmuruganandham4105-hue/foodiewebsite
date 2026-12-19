import { createTheme } from '@mui/material/styles';

export const brandPalette = {
  // Core colors sampled from foodie-logo.png
  berry: '#FF2E63',
  berryDark: '#D81B60',
  cyan: '#0EA5E9',
  cyanBright: '#22D3EE',
  mango: '#F59E0B',
  mangoBright: '#FBBF24',
  emerald: '#10B981',
  emeraldDark: '#059669',
  indigo: '#141937',
  indigoSoft: '#263056',
  slate: '#52607D',
  bg: '#F7F9FF',
  surface: '#FFFFFF',
  surfaceTint: '#EEF4FF',
  border: '#DFE7FA',
  gradient: 'linear-gradient(135deg, #FF2E63 0%, #F59E0B 50%, #0EA5E9 100%)',
  gradientCool: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 100%)',
  gradientWarm: 'linear-gradient(135deg, #FF2E63 0%, #F59E0B 100%)',
  swiggy: '#FC8019',
  zomato: '#E23744',
  mcdonalds: '#DA291C',
};

// Backwards-compatible alias mapped to the new logo palette
export const indianPalette = {
  saffron: brandPalette.cyan,
  saffronBright: brandPalette.cyanBright,
  turmeric: brandPalette.mangoBright,
  tandoori: brandPalette.berry,
  tandooriLight: '#FF5482',
  cardamom: brandPalette.emeraldDark,
  cardamomLight: brandPalette.emerald,
  cream: brandPalette.bg,
  ivory: brandPalette.surface,
  sand: brandPalette.surfaceTint,
  sandBorder: brandPalette.border,
  espresso: brandPalette.indigo,
  espressoSoft: brandPalette.indigoSoft,
  cinnamon: brandPalette.slate,
  swiggy: brandPalette.swiggy,
  zomato: brandPalette.zomato,
  mcdonalds: brandPalette.mcdonalds,
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: brandPalette.cyan,
      light: brandPalette.cyanBright,
      dark: '#0284C7',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: brandPalette.berry,
      light: '#FF5482',
      dark: brandPalette.berryDark,
      contrastText: '#FFFFFF',
    },
    warning: {
      main: brandPalette.mango,
      light: brandPalette.mangoBright,
      contrastText: brandPalette.indigo,
    },
    success: {
      main: brandPalette.emeraldDark,
      light: brandPalette.emerald,
      contrastText: '#FFFFFF',
    },
    background: {
      default: brandPalette.bg,
      paper: brandPalette.surface,
    },
    text: {
      primary: brandPalette.indigo,
      secondary: brandPalette.slate,
    },
    divider: brandPalette.border,
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 18,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          paddingBlock: 9,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 10px 22px rgba(20, 25, 55, 0.16)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 22,
          border: `1px solid ${brandPalette.border}`,
          boxShadow: '0 10px 30px rgba(20, 25, 55, 0.06)',
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 999,
        },
      },
    },
  },
});

export default theme;
