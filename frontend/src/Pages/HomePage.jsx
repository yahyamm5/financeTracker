import { 
  Box, 
  Button, 
  Container, 
  Typography, 
  Stack, 
  Grid, 
  Paper, 
  useTheme 
} from "@mui/material";
import { Shield, Wallet, FolderKanban ,TrendingUp   } from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AIChatBox from "../components/AIChatBox";

const FeatureCard = ({ icon, title, description }) => (
  
  <Paper 
    elevation={0} 
    sx={{ 
      p: 4, 
      height: '100%', 
      textAlign: 'center', 
      border: '1px solid', 
      borderColor: 'divider',
      transition: 'transform 0.3s ease-in-out',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: 3
      }
    }}
  >
    <Box sx={{ color: 'primary.main', mb: 2 }}>
      {icon}
    </Box>
    <Box></Box>
    <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {description}
    </Typography>
  </Paper>
);

const HomePage = () => {
  const theme = useTheme();

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Hero Section */}
      <Box 
        sx={{ 
          pt: 12, 
          pb: 10, 
          background: `linear-gradient(45deg, ${theme.palette.primary.dark} 30%, ${theme.palette.primary.main} 90%)`,
          color: 'white',
          clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)'
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ fontWeight: 800, textAlign: 'center', mb: 3 }}
          >
            Visualize Your Wealth, <br/>Master Your Future.
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ textAlign: 'center', mb: 6, opacity: 0.9, lineHeight: 1.6 }}
          >
            The ultimate dashboard to manage all your accounts and track financial trends with beautiful, interactive charts.
          </Typography>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2} 
            justifyContent="center"
          >
            <Button 
              component={Link} 
              to="/register" 
              variant="contained" 
              size="large" 
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main', 
                px: 4, 
                py: 1.5,
                fontWeight: 'bold',
                '&:hover': { bgcolor: 'grey.100' }
              }}
            >
              Get Started for Free
            </Button>
            <Button 
              component={Link} 
              to="/login" 
              variant="outlined" 
              size="large" 
              sx={{ 
                borderColor: 'white', 
                color: 'white', 
                px: 4,
                '&:hover': { borderColor: 'grey.300', bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Sign In
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          textAlign="center" 
          fontWeight="bold" 
          gutterBottom 
          mb={8}
        >
          Everything you need to stay on top
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <FeatureCard 
              icon={<Wallet/>}
              title="Account Management"
              description="Keep track of all your bank accounts, savings, and investments in one unified interface."
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FeatureCard 
              icon={<FolderKanban/>}
              title="Interactive Visualizations"
              description="Transform complex data into intuitive charts that show you exactly where your money is going."
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FeatureCard 
              icon={<Shield/>}
              title="Secure & Private"
              description="We use industry-standard encryption to ensure your financial data stays private and safe."
            />
          </Grid>
        </Grid>
      </Container>

      {/* Statistics / Trust Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 8, borderY: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={6} md={3}>
              <Typography variant="h4" fontWeight="bold" color="primary">99.9%</Typography>
              <Typography variant="body2" color="text.secondary">Uptime</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <TrendingUp/>
              <Typography variant="body2" color="text.secondary">Continuous Growth</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'white', py: 6, mt: 'auto', borderTop: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} FinTrack Inc.
          </Typography>
        </Container>
      </Box>
      <AIChatBox/>
    </Box>
  );
};

export default HomePage;