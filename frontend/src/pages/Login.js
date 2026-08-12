import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Paper, TextField, Button, Typography, Alert, Stack } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import GradientBackdrop from '../components/GradientBackdrop';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
      <GradientBackdrop />
      <Paper elevation={0} sx={{ p: 5, width: '100%', maxWidth: 420, position: 'relative', zIndex: 1, border: '1px solid rgba(237,239,243,0.1)' }}>
        <Typography
          variant="overline"
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            letterSpacing: '0.15em',
            background: 'linear-gradient(135deg, #F0A868, #E85D75)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          task-manager
        </Typography>
        <Typography variant="h4" sx={{ mt: 1, mb: 0.5 }}>Welcome back</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Log in to pick up where you left off
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
            <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
            <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ py: 1.3 }}>
              {loading ? 'Logging in…' : 'Log in'}
            </Button>
          </Stack>
        </form>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#F0A868', fontWeight: 600, textDecoration: 'none' }}>Sign up</Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;