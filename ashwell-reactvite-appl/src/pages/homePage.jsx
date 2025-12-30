// HomePage.jsx
import React, { useState, useRef, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useScrollTrigger,
  Slide,
  Fab,
  Zoom,
  Chip,
  Avatar,
  alpha,
  useTheme
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { 
  Menu as MenuIcon, 
  KeyboardArrowUp as KeyboardArrowUpIcon,
  PlayArrow as PlayIcon,
  Build as BuildIcon,
  Computer as ComputerIcon,
  Print as PrintIcon,
  Security as SecurityIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  SupportAgent as SupportIcon,
  LocalShipping as ShippingIcon,
  VerifiedUser as VerifiedIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  ArrowRightAlt as ArrowIcon,
  Star as StarIcon,
  TrendingUp as TrendingIcon,
  Groups as GroupsIcon
} from '@mui/icons-material';

// Import React Bits Dark Veil background
import DarkVeil from '../reactBits/DarkVeil';
import CircularGallery from '../reactBits/CircularGallery';
import SpotlightCard from '../reactBits/SpotlightCard';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00e5ff',
      light: '#69f0ff',
      dark: '#00b2cc'
    },
    secondary: {
      main: '#ff4081',
      light: '#ff79b0',
      dark: '#c60055'
    },
    success: {
      main: '#00ff88',
      light: '#66ffaa',
      dark: '#00cc66'
    },
    warning: {
      main: '#ffbb00',
      light: '#ffcc33',
      dark: '#ff8800'
    },
    background: {
      default: 'transparent',
      paper: 'rgba(26, 26, 26, 0.95)'
    }
  },
  typography: {
    fontFamily: '"Inter", "Montserrat", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '4rem',
      background: 'linear-gradient(45deg, #00e5ff 30%, #ff4081 90%)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    h2: {
      fontWeight: 700,
      fontSize: '3rem'
    },
    h3: {
      fontWeight: 600,
      fontSize: '2.2rem'
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 32px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            transition: 'left 0.5s'
          },
          '&:hover::before': {
            left: '100%'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: 'linear-gradient(145deg, rgba(37, 37, 37, 0.9), rgba(26, 26, 26, 0.9))',
          boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
          border: '1px solid rgba(0, 229, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, #00e5ff, #ff4081)',
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease'
          },
          '&:hover::before': {
            transform: 'scaleX(1)'
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(20px)',
          background: 'rgba(10, 10, 10, 0.85)',
          borderBottom: '1px solid rgba(0, 229, 255, 0.1)'
        }
      }
    }
  }
});

function ScrollTop(props) {
  const { children } = props;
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
    <Zoom in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ 
          position: 'fixed', 
          bottom: 24, 
          right: 24, 
          zIndex: 1000 
        }}
      >
        {children}
      </Box>
    </Zoom>
  );
}

// Hide AppBar on scroll
function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// New Floating Elements Component
const FloatingElements = () => {
  const elements = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10
  }));

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}
    >
      {elements.map((element) => (
        <Box
          key={element.id}
          sx={{
            position: 'absolute',
            width: element.size,
            height: element.size,
            left: `${element.left}%`,
            top: '-50px',
            background: `radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)`,
            borderRadius: '50%',
            animation: `float ${element.duration}s ease-in-out ${element.delay}s infinite`,
            '@keyframes float': {
              '0%, 100%': {
                transform: 'translateY(0px) rotate(0deg)',
                opacity: 0
              },
              '10%': {
                opacity: 0.3
              },
              '90%': {
                opacity: 0.3
              },
              '50%': {
                transform: `translateY(calc(100vh + 100px)) rotate(${180 + Math.random() * 180}deg)`,
                opacity: 0
              }
            }
          }}
        />
      ))}
    </Box>
  );
};

function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
const [currentSlide, setCurrentSlide] = useState(0);
  const muiTheme = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Add this useEffect after your existing scroll effect (around line 220)
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % 5);
  }, 10000); // Change slide every 5 seconds

  return () => clearInterval(interval);
}, []);


  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const services = [
    {
      icon: <ComputerIcon sx={{ fontSize: 48 }} />,
      title: "Laptop Rentals & Sales",
      description: "High-performance laptops for business and personal use. Flexible rental plans and competitive sales prices.",
      features: ["Daily/Monthly Rentals", "Latest Models", "Business Laptops", "Gaming Laptops"],
      gradientStart: "#00e5ff",
      gradientEnd: "#0099cc",
      borderColor: "rgba(0,229,255,0.3)",
      spotlightColor: "rgba(0,229,255,0.3)"
    },
    {
      icon: <PrintIcon sx={{ fontSize: 48 }} />,
      title: "Printers & Scanners",
      description: "Complete printing solutions including multi-functional devices, scanners, and copiers.",
      features: ["Laser Printers", "Inkjet Printers", "3D Printers", "Maintenance Contracts"],
      gradientStart: "#ff4081",
      gradientEnd: "#c60055",
      borderColor: "rgba(255,64,129,0.3)",
      spotlightColor: "rgba(255,64,129,0.3)"
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 48 }} />,
      title: "CCTV Systems",
      description: "Advanced surveillance systems for home and business security with professional installation.",
      features: ["HD Cameras", "Remote Monitoring", "Night Vision", "Cloud Storage"],
      gradientStart: "#00ff88",
      gradientEnd: "#00cc66",
      borderColor: "rgba(0,255,136,0.3)",
      spotlightColor: "rgba(0,255,136,0.3)"
    },
    {
      icon: <SupportIcon sx={{ fontSize: 48 }} />,
      title: "Technical Support",
      description: "24/7 technical support and repair services for all your electronic appliances.",
      features: ["On-site Support", "Remote Assistance", "Warranty Services", "Emergency Repairs"],
      gradientStart: "#ffbb00",
      gradientEnd: "#ff8800",
      borderColor: "rgba(255,187,0,0.3)",
      spotlightColor: "rgba(255,187,0,0.3)"
    }
  ];

  const stats = [
    { number: "13+", label: "Years Experience", icon: <TrendingIcon /> },
    { number: "10K+", label: "Happy Clients", icon: <GroupsIcon /> },
    { number: "24/7", label: "Support Available", icon: <SupportIcon /> },
    { number: "99%", label: "Satisfaction Rate", icon: <StarIcon /> }
  ];

  const features = [
    {
      icon: <ShippingIcon sx={{ fontSize: 32 }} />,
      title: "Fast Delivery",
      description: "Same-day delivery available for urgent requirements"
    },
    {
      icon: <VerifiedIcon sx={{ fontSize: 32 }} />,
      title: "Quality Assured",
      description: "All products thoroughly tested and certified"
    },
    {
      icon: <SupportIcon sx={{ fontSize: 32 }} />,
      title: "24/7 Support",
      description: "Round-the-clock technical support team"
    },
    {
      icon: <BuildIcon sx={{ fontSize: 32 }} />,
      title: "Expert Technicians",
      description: "Certified professionals for all repair needs"
    }
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', background: 'linear-gradient(180deg, rgba(10,10,10,0.95) 0%, rgba(26,26,26,0.95) 100%)', height: '100%' }}>
      <Typography variant="h6" sx={{ my: 2, color: 'primary.main', fontWeight: 700 }}>
        <Box 
          component="span" 
          sx={{ 
            display: 'inline-block',
            bgcolor: 'primary.main',
            color: '#000000',
            width: 32,
            height: 32,
            borderRadius: 2,
            textAlign: 'center',
            lineHeight: '32px',
            mr: 1,
            fontWeight: 800
          }}
        >
          A
        </Box>
        ASHWELL
      </Typography>
      <List>
        {['Home', 'Services', 'Products', 'About', 'Contact'].map((item) => (
          <ListItem key={item} disablePadding sx={{ py: 1 }}>
            <Button 
              fullWidth 
              sx={{ 
                justifyContent: 'center',
                color: 'white',
                fontWeight: 500,
                fontSize: '1.1rem',
                py: 2,
                '&:hover': {
                  background: 'linear-gradient(90deg, rgba(0,229,255,0.1) 0%, transparent 100%)'
                }
              }}
            >
              {item}
            </Button>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      {/* React Bits Dark Veil Background with Floating Elements */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          overflow: 'hidden'
        }}
      >
        <DarkVeil
          color="#00e5ff"
          backgroundColor="#0a0a0a"
          particleCount={100}
          particleSize={2}
          speed={0.5}
          style={{
            width: '100%',
            height: '100%'
          }}
        />
        <FloatingElements />
      </Box>
      
      {/* Main Content */}
      <Box sx={{ 
        flexGrow: 1, 
        minHeight: '100vh', 
        position: 'relative',
        zIndex: 1 
      }}>
        <HideOnScroll>
          <AppBar 
            component="nav" 
            sx={{ 
              bgcolor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.8)',
              backdropFilter: 'blur(20px)',
              boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
              borderBottom: '1px solid rgba(0, 229, 255, 0.15)',
              transition: 'all 0.3s ease'
            }}
          >
            <Toolbar>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              <Typography
                variant="h6"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                component="div"
                sx={{ 
                  flexGrow: 1, 
                  display: 'flex', 
                  cursor: 'pointer',
                  alignItems: 'center',
                  fontWeight: 700,
                  color: 'primary.main'
                }}
              >
                <Box 
                  component="span" 
                  sx={{ 
                    display: 'inline-block',
                    bgcolor: 'primary.main',
                    color: '#000000',
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    textAlign: 'center',
                    lineHeight: '36px',
                    mr: 1.5,
                    fontWeight: 800,
                    boxShadow: '0 4px 20px rgba(0,229,255,0.3)'
                  }}
                >
                  A
                </Box>
                ASHWELL
              </Typography>
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
                {['Home', 'Services', 'Products', 'About', 'Contact'].map((item) => (
                  <Button 
                    key={item} 
                    sx={{ 
                      color: '#fff', 
                      mx: 0.5, 
                      fontWeight: 500,
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        width: 0,
                        height: '2px',
                        background: 'linear-gradient(90deg, #00e5ff, #ff4081)',
                        transition: 'all 0.3s ease',
                        transform: 'translateX(-50%)'
                      },
                      '&:hover::after': {
                        width: '80%'
                      }
                    }}
                  >
                    {item}
                  </Button>
                ))}
                <Button 
                  variant="contained" 
                  disabled={!isLoggedIn}
                  color="primary" 
                  sx={{ 
                    ml: 2,
                    background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
                    boxShadow: '0 8px 32px rgba(0,229,255,0.3)',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0,229,255,0.5)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                  onClick={() => window.location.href = '/dashboard'}
                  endIcon={<PlayIcon />}
                >
                  Get Started
                </Button>
              </Box>
            </Toolbar>
          </AppBar>
        </HideOnScroll>

        <Box component="nav">
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { 
                boxSizing: 'border-box', 
                width: 280, 
                background: 'linear-gradient(180deg, rgba(10,10,10,0.95) 0%, rgba(26,26,26,0.95) 100%)',
                borderRight: '1px solid rgba(0, 229, 255, 0.2)',
                backdropFilter: 'blur(20px)'
              },
            }}
          >
            {drawer}
          </Drawer>
        </Box>

              {/* Enhanced Hero Section */}
              <Box id="back-to-top-anchor" ref={heroRef}>
          <Toolbar />
          <Container maxWidth="xl" sx={{ py: { xs: 8, md: 15 }, position: 'relative' }}>
            <Grid container spacing={6} alignItems="center" sx={{ minHeight: '80vh' }}>
              <Grid item xs={12} md={6}>
                {/* Hero content */}
                <Chip 
                  label="🚀 Trusted Since 2010" 
                  color="primary" 
                  sx={{ 
                    mb: 3, 
                    fontWeight: 700, 
                    backdropFilter: 'blur(10px)',
                    background: 'linear-gradient(45deg, rgba(0,229,255,0.2), rgba(255,64,129,0.2))',
                    border: '1px solid rgba(0,229,255,0.3)',
                    fontSize: '0.9rem',
                    py: 2
                  }}
                />
                <Typography 
                  variant="h1" 
                  component="h1" 
                  gutterBottom
                  sx={{ 
                    mb: 3,
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    lineHeight: 1.1
                  }}
                >
                  Next-Gen Tech Solutions for Modern Business
                </Typography>
                <Typography variant="h5" sx={{ mb: 4, color: 'text.secondary', fontWeight: 300, lineHeight: 1.6 }}>
                  Revolutionizing technology services with cutting-edge solutions in laptop rentals, security systems, and 24/7 technical support for the digital age.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 6 }}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    size="large"
                    startIcon={<PhoneIcon />}
                    sx={{ 
                      px: 4,
                      background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
                      boxShadow: '0 8px 32px rgba(0,229,255,0.4)',
                      '&:hover': {
                        boxShadow: '0 12px 40px rgba(0,229,255,0.6)',
                        transform: 'translateY(-3px)'
                      }
                    }}
                  >
                    Book Premium Service
                  </Button>
                  <Button 
                    variant="outlined" 
                    color="primary" 
                    size="large"
                    endIcon={<ArrowIcon />}
                    sx={{ 
                      px: 4,
                      borderWidth: '2px',
                      '&:hover': {
                        borderWidth: '2px',
                        background: 'rgba(0,229,255,0.1)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    Explore Products
                  </Button>
                </Box>

                {/* Stats Section */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  {stats.map((stat, index) => (
                    <Grid item xs={6} sm={3} key={index}>
                      <Box sx={{ textAlign: 'left' }}>
                        <Typography variant="h4" component="div" color="primary.main" fontWeight={800}>
                          {stat.number}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          {stat.icon} {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
              
             
            </Grid>
          </Container>
        </Box>

     
        <Box sx={{
          width: '100vw',
          position: 'relative',
          left: '50%',
          right: '50%',
          marginLeft: '-50vw',
          marginRight: '-50vw',
          height: { xs: 500, md: 600, lg: 700 },
          overflow: 'hidden',
          marginTop: { xs: -8, md: -10 }, // Negative margin to pull it up closer to hero
          marginBottom: { xs: 4, md: 6 }
        }}>
          {/* Full Width Slider Container */}
          <Box sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden'
          }}>
            {/* Slider Track */}
            <Box sx={{
              display: 'flex',
              width: '500%',
              height: '100%',
              transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: `translateX(-${currentSlide * 20}%)`
              
            }}>
              {/* Slide 1 - Premium Laptops */}
              <Box sx={{
    flex: '0 0 20%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      alt="Premium Laptops"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
       filter: 'brightness(0.8)'
      }}
    />
    
    {/* Content Overlay */}
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 4,
      background: 'linear-gradient(135deg, rgba(0,229,255,0.4) 0%, rgba(0,0,0,0.8) 50%, rgba(0,229,255,0.4) 100%)'
    }}>
      <Typography variant="h1" sx={{
        fontWeight: 900,
        fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
        color: 'white',
        mb: 2,
        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
      }}>
        Premium Laptops
      </Typography>
      <Typography variant="h4" sx={{
        fontWeight: 400,
        color: 'rgba(255,255,255,0.95)',
        mb: 4,
        maxWidth: 800,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        Latest models for business & gaming with cutting-edge performance
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{
          background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
          padding: '16px 40px',
          fontSize: '1.1rem',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(0,229,255,0.4)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(0,229,255,0.6)'
          }
        }}
      >
        Explore Collection →
      </Button>
    </Box>
  </Box>

              {/* Slide 2 - Security Systems */}
  <Box sx={{
    flex: '0 0 20%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      alt="Security Systems"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        filter: 'brightness(0.8)'
      }}
    />
    
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 4,
      background: 'linear-gradient(135deg, rgba(0,255,136,0.4) 0%, rgba(0,0,0,0.8) 50%, rgba(0,255,136,0.4) 100%)'
    }}>
      <Typography variant="h1" sx={{
        fontWeight: 900,
        fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
        color: 'white',
        mb: 2,
        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
      }}>
        Security Systems
      </Typography>
      <Typography variant="h4" sx={{
        fontWeight: 400,
        color: 'rgba(255,255,255,0.95)',
        mb: 4,
        maxWidth: 800,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        Advanced CCTV solutions with 24/7 monitoring and AI analytics
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{
          background: 'linear-gradient(45deg, #00ff88, #00cc66)',
          padding: '16px 40px',
          fontSize: '1.1rem',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(0,255,136,0.4)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(0,255,136,0.6)'
          }
        }}
      >
        Secure Your Space →
      </Button>
    </Box>
  </Box>

  {/* Slide 3 - Technical Support */}
  <Box sx={{
    flex: '0 0 20%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      alt="Technical Support"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        filter: 'brightness(0.7)'
      }}
    />
    
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 4,
      background: 'linear-gradient(135deg, rgba(255,64,129,0.4) 0%, rgba(0,0,0,0.8) 50%, rgba(255,64,129,0.4) 100%)'
    }}>
      <Typography variant="h1" sx={{
        fontWeight: 900,
        fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
        color: 'white',
        mb: 2,
        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
      }}>
        24/7 Support
      </Typography>
      <Typography variant="h4" sx={{
        fontWeight: 400,
        color: 'rgba(255,255,255,0.9)',
        mb: 4,
        maxWidth: 800,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        Round-the-clock expert technical assistance for all your needs
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{
          background: 'linear-gradient(45deg, #ff4081, #c60055)',
          padding: '16px 40px',
          fontSize: '1.1rem',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(255,64,129,0.4)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(255,64,129,0.6)'
          }
        }}
      >
        Get Support Now →
      </Button>
    </Box>
  </Box>

  {/* Slide 4 - Printing Solutions */}
  <Box sx={{
    flex: '0 0 20%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      alt="Printing Solutions"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        filter: 'brightness(0.7)'
      }}
    />
    
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 4,
      background: 'linear-gradient(135deg, rgba(255,187,0,0.4) 0%, rgba(0,0,0,0.8) 50%, rgba(255,187,0,0.4) 100%)'
    }}>
      <Typography variant="h1" sx={{
        fontWeight: 900,
        fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
        color: 'white',
        mb: 2,
        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
      }}>
        Printing Solutions
      </Typography>
      <Typography variant="h4" sx={{
        fontWeight: 400,
        color: 'rgba(255,255,255,0.9)',
        mb: 4,
        maxWidth: 800,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        High-quality printers & scanners for professional output
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{
          background: 'linear-gradient(45deg, #ffbb00, #ff8800)',
          padding: '16px 40px',
          fontSize: '1.1rem',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(255,187,0,0.4)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(255,187,0,0.6)'
          }
        }}
      >
        View Printers →
      </Button>
    </Box>
  </Box>

  {/* Slide 5 - Networking */}
  <Box sx={{
    flex: '0 0 20%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <Box
      component="img"
      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      alt="Networking"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        filter: 'brightness(0.7)'
      }}
    />
    
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 4,
      background: 'linear-gradient(135deg, rgba(156,39,176,0.4) 0%, rgba(0,0,0,0.8) 50%, rgba(156,39,176,0.4) 100%)'
    }}>
      <Typography variant="h1" sx={{
        fontWeight: 900,
        fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
        color: 'white',
        mb: 2,
        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
      }}>
        Networking
      </Typography>
      <Typography variant="h4" sx={{
        fontWeight: 400,
        color: 'rgba(255,255,255,0.9)',
        mb: 4,
        maxWidth: 800,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        Complete business infrastructure solutions for seamless operations
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{
          background: 'linear-gradient(45deg, #9c27b0, #673ab7)',
          padding: '16px 40px',
          fontSize: '1.1rem',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(156,39,176,0.4)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(156,39,176,0.6)'
          }
        }}
      >
        Build Network →
      </Button>
    </Box>
  </Box>
            </Box>

            {/* Navigation Dots - Positioned at bottom */}
            <Box sx={{
              position: 'absolute',
              bottom: 40,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 1.5,
              zIndex: 20
            }}>
              {[0, 1, 2, 3, 4].map((dot) => (
                <Box
                  key={dot}
                  onClick={() => setCurrentSlide(dot)}
                  sx={{
                    width: dot === currentSlide ? 40 : 12,
                    height: 12,
                    borderRadius: 6,
                    bgcolor: dot === currentSlide ? 'primary.main' : 'rgba(255, 255, 255, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
                    '&:hover': {
                      bgcolor: 'primary.light',
                      transform: 'scale(1.2)'
                    }
                  }}
                />
              ))}
            </Box>

            {/* Navigation Arrows */}
            <IconButton
              onClick={() => setCurrentSlide((prev) => (prev - 1 + 5) % 5)}
              sx={{
                position: 'absolute',
                left: 30,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0, 0, 0, 0.6)',
                color: 'white',
                zIndex: 20,
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(0, 229, 255, 0.3)',
                width: 60,
                height: 60,
                '&:hover': {
                  bgcolor: 'primary.main',
                  transform: 'translateY(-50%) scale(1.1)'
                }
              }}
            >
              <ArrowBackIcon fontSize="large" />
            </IconButton>

            <IconButton
              onClick={() => setCurrentSlide((prev) => (prev + 1) % 5)}
              sx={{
                position: 'absolute',
                right: 30,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0, 0, 0, 0.6)',
                color: 'white',
                zIndex: 20,
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(0, 229, 255, 0.3)',
                width: 60,
                height: 60,
                '&:hover': {
                  bgcolor: 'primary.main',
                  transform: 'translateY(-50%) scale(1.1)'
                }
              }}
            >
              <ArrowForwardIcon fontSize="large" />
            </IconButton>
          </Box>
        </Box>

      
      

     {/* Enhanced Services Section with Spotlight Cards */}
<Container maxWidth="xl" sx={{ py: 10 }}>
  <Box sx={{ textAlign: 'center', mb: 8 }}>
    <Typography 
  variant="h2" 
  component="h2" 
  gutterBottom 
  sx={{ 
    mb: 2,
    background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block'
  }}
>
  Premium <Box component="span" sx={{ 
    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  }}>Services</Box>
</Typography>
    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
      Cutting-edge technology solutions designed to empower your business and transform your digital experience
    </Typography>
  </Box>
  
  <Grid container spacing={4} justifyContent="center" alignItems="stretch">
    {services.map((service, index) => (
      <Grid item xs={12} sm={6} md={3} key={index} sx={{ display: 'flex' }}>
        <SpotlightCard
          gradientStart={service.gradientStart}
          gradientEnd={service.gradientEnd}
          spotlightColor={service.spotlightColor}
          borderRadius="20px"
          borderColor={service.borderColor}
          className="service-spotlight-card"
          sx={{ 
            width: '100%',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${service.gradientStart}, ${service.gradientEnd}, ${service.gradientStart})`,
              backgroundSize: '200% 100%',
              animation: 'shimmer 3s linear infinite',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease',
              '@keyframes shimmer': {
                '0%': { backgroundPosition: '-200% 0' },
                '100%': { backgroundPosition: '200% 0' }
              }
            },
            '&:hover': {
              transform: 'translateY(-12px) scale(1.02)',
              boxShadow: `0 24px 60px ${alpha(service.gradientStart, 0.4)}`,
              '&::before': {
                transform: 'scaleX(1)'
              },
              '& .service-icon': {
                transform: 'scale(1.1) rotate(5deg)',
                boxShadow: `0 12px 40px ${alpha(service.gradientStart, 0.6)}`
              },
              '& .service-title': {
                background: `linear-gradient(45deg, ${service.gradientStart}, ${service.gradientEnd})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              },
              '& .service-features .MuiChip-root': {
                background: `rgba(255,255,255,0.2)`,
                border: `2px solid ${service.gradientStart}`,
                transform: 'translateY(-2px)'
              }
            }
          }}
        >
          <Box sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Icon Container with Hover Animation */}
            <Box 
              className="service-icon"
              sx={{ 
                color: 'white', 
                mb: 3,
                width: 80,
                height: 80,
                mx: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                background: `linear-gradient(135deg, ${service.gradientStart} 0%, ${service.gradientEnd} 100%)`,
                boxShadow: `0 8px 32px ${alpha(service.gradientStart, 0.4)}`,
                border: `2px solid ${alpha(service.gradientStart, 0.5)}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              {service.icon}
            </Box>

            {/* Title with Gradient Hover Effect */}
            <Typography 
              className="service-title"
              variant="h5" 
              component="h3" 
              gutterBottom 
              sx={{ 
                fontWeight: 700, 
                mb: 2, 
                color: 'white',
                textAlign: 'center',
                minHeight: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
            >
              {service.title}
            </Typography>

            {/* Description */}
            <Typography 
              variant="body1" 
              sx={{ 
                mb: 3, 
                flexGrow: 1, 
                lineHeight: 1.6, 
                color: 'rgba(255,255,255,0.9)',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
            >
              {service.description}
            </Typography>

            {/* Features Chips with Hover Effects */}
            <Box className="service-features" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
              {service.features.map((feature, idx) => (
                <Chip 
                  key={idx}
                  label={feature}
                  size="small"
                  sx={{ 
                    background: 'rgba(255,255,255,0.15)',
                    border: `1px solid ${alpha(service.gradientStart, 0.5)}`,
                    color: 'white',
                    fontWeight: 500,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      background: `rgba(255,255,255,0.25)`,
                    }
                  }}
                />
              ))}
            </Box>

            {/* Hidden CTA Button that appears on hover */}
            <Box
              sx={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                mt: 2,
                '.service-spotlight-card:hover &': {
                  opacity: 1,
                  transform: 'translateY(0)'
                }
              }}
            >
              <Button
                variant="outlined"
                size="small"
                endIcon={<ArrowIcon />}
                sx={{
                  border: `2px solid ${service.gradientStart}`,
                  color: service.gradientStart,
                  fontWeight: 600,
                  '&:hover': {
                    background: alpha(service.gradientStart, 0.1),
                    border: `2px solid ${service.gradientStart}`,
                    transform: 'translateX(4px)'
                  }
                }}
              >
                Learn More
              </Button>
            </Box>
          </Box>

          {/* Floating particles effect on hover */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: 'none',
              opacity: 0,
              transition: 'opacity 0.3s ease',
              '.service-spotlight-card:hover &': {
                opacity: 0.6
              }
            }}
          >
            {[...Array(8)].map((_, i) => (
              <Box
                key={i}
                sx={{
                  position: 'absolute',
                  width: 4,
                  height: 4,
                  background: service.gradientStart,
                  borderRadius: '50%',
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `floatParticle 3s ease-in-out ${i * 0.5}s infinite`,
                  '@keyframes floatParticle': {
                    '0%, 100%': {
                      transform: 'translateY(0px) scale(1)',
                      opacity: 0
                    },
                    '50%': {
                      transform: 'translateY(-10px) scale(1.5)',
                      opacity: 1
                    }
                  }
                }}
              />
            ))}
          </Box>
        </SpotlightCard>
      </Grid>
    ))}
  </Grid>
</Container>

        {/* Enhanced CTA Section */}
        <Container maxWidth="lg" sx={{ py: 10 }}>
          <Card sx={{ 
            p: { xs: 4, md: 8 },
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(0,229,255,0.15) 0%, rgba(255,64,129,0.15) 100%)',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #00e5ff, #ff4081, #00e5ff)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 3s linear infinite',
              '@keyframes shimmer': {
                '0%': { backgroundPosition: '-200% 0' },
                '100%': { backgroundPosition: '200% 0' }
              }
            }
          }}>
            <Typography variant="h3" component="h3" gutterBottom sx={{ fontWeight: 800 }}>
              Ready to Transform Your Technology Experience?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
              Join thousands of satisfied clients who trust Ashwell for their technology needs
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                color="primary" 
                size="large"
                startIcon={<PhoneIcon />}
                sx={{ 
                  px: 4,
                  background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
                  boxShadow: '0 8px 32px rgba(0,229,255,0.4)',
                  '&:hover': {
                    boxShadow: '0 12px 40px rgba(0,229,255,0.6)'
                  }
                }}
              >
                Call Now: 1800-ASHWELL
              </Button>
              <Button 
                variant="outlined" 
                color="primary" 
                size="large"
                startIcon={<EmailIcon />}
                sx={{ 
                  px: 4,
                  borderWidth: '2px',
                  '&:hover': {
                    borderWidth: '2px',
                    background: 'rgba(0,229,255,0.1)'
                  }
                }}
              >
                Email Support
              </Button>
            </Box>
          </Card>
        </Container>

        {/* Enhanced Footer */}
        <Box component="footer" sx={{ 
          bgcolor: 'rgba(10, 10, 10, 0.95)', 
          py: 8, 
          mt: 8, 
          borderTop: '1px solid rgba(0, 229, 255, 0.2)',
          backdropFilter: 'blur(20px)',
          position: 'relative'
        }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'primary.main', mb: 2 }}>
                  <Box 
                    component="span" 
                    sx={{ 
                      display: 'inline-block',
                      bgcolor: 'primary.main',
                      color: '#000000',
                      width: 36,
                      height: 36,
                      borderRadius: 2,
                      textAlign: 'center',
                      lineHeight: '36px',
                      mr: 1.5,
                      fontWeight: 800
                    }}
                  >
                    A
                  </Box>
                  ASHWELL TECHNOLOGIES
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 3, maxWidth: 400, lineHeight: 1.6 }}>
                  Your premier partner for innovative technology solutions. We deliver excellence in appliance rentals, security systems, and technical support, driving digital transformation since 2010.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Button 
                    startIcon={<PhoneIcon />} 
                    color="primary"
                    sx={{ 
                      background: 'rgba(0,229,255,0.1)',
                      '&:hover': { background: 'rgba(0,229,255,0.2)' }
                    }}
                  >
                    Call
                  </Button>
                  <Button 
                    startIcon={<EmailIcon />} 
                    color="primary"
                    sx={{ 
                      background: 'rgba(0,229,255,0.1)',
                      '&:hover': { background: 'rgba(0,229,255,0.2)' }
                    }}
                  >
                    Email
                  </Button>
                  <Button 
                    startIcon={<LocationIcon />} 
                    color="primary"
                    sx={{ 
                      background: 'rgba(0,229,255,0.1)',
                      '&:hover': { background: 'rgba(0,229,255,0.2)' }
                    }}
                  >
                    Locate
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="h6" gutterBottom>
                  Services
                </Typography>
                {['Laptop Rentals', 'Printer Solutions', 'CCTV Systems', 'Technical Support'].map((item) => (
                  <Typography key={item} variant="body2" color="text.secondary" sx={{ display: 'block', my: 1.5, cursor: 'pointer', transition: 'color 0.3s', '&:hover': { color: 'primary.main' } }}>
                    {item}
                  </Typography>
                ))}
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="h6" gutterBottom>
                  Company
                </Typography>
                {['About Us', 'Careers', 'Contact', 'Support'].map((item) => (
                  <Typography key={item} variant="body2" color="text.secondary" sx={{ display: 'block', my: 1.5, cursor: 'pointer', transition: 'color 0.3s', '&:hover': { color: 'primary.main' } }}>
                    {item}
                  </Typography>
                ))}
              </Grid>
            </Grid>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              © {new Date().getFullYear()} Ashwell Technologies. All rights reserved. | Innovating Tomorrow, Today.
            </Typography>
          </Container>
        </Box>

        {/* Enhanced Scroll to top button */}
        <ScrollTop>
          <Fab 
            color="primary" 
            size="medium" 
            aria-label="scroll back to top"
            sx={{
              background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
              boxShadow: '0 8px 32px rgba(0,229,255,0.3)',
              '&:hover': {
                boxShadow: '0 12px 40px rgba(0,229,255,0.5)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </ScrollTop>
      </Box>
    </ThemeProvider>
  );
}

export default HomePage;