import { useState } from 'react';
import { 
  TextField, 
  Button, 
  Paper, 
  Typography, 
  Container, 
  Box,
  Alert,
  CircularProgress 
} from '@mui/material';
import Avatar from '@mui/material/Avatar';
import { UserApiStore } from '../api/ApiStore';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email,SetEmail] = useState('');
  const [password,SetPassword] = useState('');
  const { login, loading, error } = UserApiStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email,password);
    if (result.token || result.success) {
        navigate('/myAccounts')
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ padding: 4, width: '100%', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
            </Avatar>
            <Typography component="h1" variant="h5">
              Sign In
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}


          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => SetEmail(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => SetPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
            </Button>
            
            <Button 
              fullWidth 
              href='/register'
              variant="text" 
              onClick={() => navigate('/signup')}
              sx={{ textTransform: 'none' }}
            >
              Don't have an account? Sign Up
            </Button>
              <Button 
              fullWidth 
              href='/'
              variant="text" 
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none' }}
            >
              home page
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginPage;