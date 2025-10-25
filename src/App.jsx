// src/App.jsx
import { BrowserRouter, Routes, Route, Link as RouterLink, useLocation } from "react-router-dom";
import { ProductList } from "./components/ProductList";
import { AdminDashboard } from "./components/AdminDashboard";
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  CssBaseline, 
  Box, 
  Button,
  useScrollTrigger,
  Slide,
  Fab,
  Fade,
  alpha
} from "@mui/material";
import { KeyboardArrowUp, Dashboard, ShoppingBag } from "@mui/icons-material";
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8498f0',
      dark: '#5a6fd8',
    },
    secondary: {
      main: '#764ba2',
      light: '#8a65b5',
      dark: '#684190',
    },
    background: {
      default: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
      fontSize: '2.5rem',
    },
    h4: {
      fontWeight: 700,
      fontSize: '2rem',
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          border: `1px solid ${alpha('#667eea', 0.1)}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
  },
});

function ScrollTop({ children }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = (event) => {
    const anchor = (event.target.ownerDocument || document).querySelector(
      '#back-to-top-anchor',
    );
    if (anchor) {
      anchor.scrollIntoView({
        block: 'center',
        behavior: 'smooth'
      });
    }
  };

  return (
    <Fade in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: 'fixed', bottom: 32, right: 32 }}
      >
        {children}
      </Box>
    </Fade>
  );
}

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

function Layout() {
  const location = useLocation();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Enhanced Navigation Bar */}
      <HideOnScroll>
        <AppBar 
          position="sticky" 
          sx={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${alpha('#ffffff', 0.1)}`
          }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ py: 2 }}>
              <Typography
                variant="h5"
                noWrap
                component={RouterLink}
                to="/"
                sx={{
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  mr: 6,
                  background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
              >
                <ShoppingBag sx={{  fontSize: 28 }} />
                🛍️Product Cart
              </Typography>

              {/* Navigation Links */}
              <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                <Button 
                  component={RouterLink} 
                  to="/"
                  startIcon={<ShoppingBag />}
                  sx={{ 
                    color: 'white', 
                    borderRadius: 3,
                    px: 4,
                    py: 1,
                    background: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    border: location.pathname === '/' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'rgba(255,255,255,0.15)',
                      transform: 'translateY(-1px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Products
                </Button>
                <Button 
                  component={RouterLink} 
                  to="/admin"
                  startIcon={<Dashboard />}
                  sx={{ 
                    color: 'white', 
                    borderRadius: 3,
                    px: 4,
                    py: 1,
                    background: location.pathname === '/admin' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    border: location.pathname === '/admin' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'rgba(255,255,255,0.15)',
                      transform: 'translateY(-1px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Analytics
                </Button>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>
      
      <div id="back-to-top-anchor" />
      
      {/* Main Content with Gradient Background */}
      <Box sx={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: '100vh'
      }}>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <main>
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
        </Container>
      </Box>

      {/* Enhanced Scroll to Top Button */}
      <ScrollTop>
        <Fab 
          size="medium" 
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            '&:hover': {
              transform: 'scale(1.1)',
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
            },
            transition: 'all 0.3s ease'
          }}
          aria-label="scroll back to top"
        >
          <KeyboardArrowUp />
        </Fab>
      </ScrollTop>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;