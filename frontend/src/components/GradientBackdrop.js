import React from 'react';
import { Box } from '@mui/material';

// Decorative animated gradient mesh, sits behind content
const GradientBackdrop = () => (
  <Box
    sx={{
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      overflow: 'hidden',
      bgcolor: '#0B0F17',
      '&::before, &::after': {
        content: '""',
        position: 'absolute',
        borderRadius: '50%',
        filter: 'blur(90px)',
        opacity: 0.55,
      },
      '&::before': {
        width: 500,
        height: 500,
        top: '-10%',
        left: '-5%',
        background: 'radial-gradient(circle, #F0A868 0%, #E85D75 60%, transparent 70%)',
        animation: 'float1 14s ease-in-out infinite',
      },
      '&::after': {
        width: 600,
        height: 600,
        bottom: '-15%',
        right: '-10%',
        background: 'radial-gradient(circle, #6C7FF0 0%, #8B5FD6 60%, transparent 70%)',
        animation: 'float2 16s ease-in-out infinite',
      },
      '@keyframes float1': {
        '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
        '50%': { transform: 'translate(40px, 60px) scale(1.1)' },
      },
      '@keyframes float2': {
        '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
        '50%': { transform: 'translate(-40px, -30px) scale(1.05)' },
      },
    }}
  />
);

export default GradientBackdrop;