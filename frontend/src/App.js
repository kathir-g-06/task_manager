import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Tasks from './pages/Tasks';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#0B0F17', paper: '#141A24' },
    primary: { main: '#F0A868', contrastText: '#0B0F17' },
    secondary: { main: '#8B5FD6' },
    text: { primary: '#EDEFF3', secondary: '#93A0B4' },
    divider: 'rgba(237,239,243,0.08)',
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, letterSpacing: '-0.02em' },
    h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(237,239,243,0.08)',
          backgroundColor: 'rgba(20,26,36,0.85)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, borderRadius: 10 },
        containedPrimary: {
          background: 'linear-gradient(135deg, #F0A868 0%, #E85D75 100%)',
          color: '#0B0F17',
          '&:hover': { background: 'linear-gradient(135deg, #F5B87E 0%, #EE6F8A 100%)' },
        },
      },
    },
    MuiTextField: { defaultProps: { variant: 'filled' } },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.05)',
          borderRadius: 10,
          '&:before, &:after': { display: 'none' },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/tasks" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;