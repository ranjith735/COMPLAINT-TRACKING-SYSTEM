import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Typography, useTheme } from '@mui/material';

export default function AuthLayout() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      backgroundImage: 'url(/support_bg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        bgcolor: isDark ? 'rgba(9, 13, 24, 0.86)' : 'rgba(248, 250, 252, 0.72)',
        backdropFilter: 'blur(8px)',
        zIndex: 0,
      }
    }}>
      {/* Dynamic Security/Grid Pattern */}
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: isDark
          ? 'radial-gradient(rgba(99,102,241,0.06) 1px, transparent 1px)'
          : 'radial-gradient(rgba(99,102,241,0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.8,
        zIndex: 1,
      }} />

      {/* Centered Login Card */}
      <Box sx={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 460, mx: 2 }}>
        {/* Top Header Branding */}
        <Box sx={{ textAlign: 'center', mb: 3.5 }}>
          <Box sx={{
            width: 52, height: 52, borderRadius: '14px', mx: 'auto', mb: 2,
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
          }}>
            <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1.3rem' }}>CT</Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.5 }}>CTMS</Typography>
          <Typography variant="body2" color="text.secondary">
            Complaint Tracking System
          </Typography>
        </Box>

        {/* Auth Panel */}
        <Box sx={{
          background: isDark ? 'rgba(15, 23, 42, 0.55)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(148,163,184,0.15)'}`,
          boxShadow: isDark ? '0 24px 64px rgba(0, 0, 0, 0.45)' : '0 24px 64px rgba(99, 102, 241, 0.05)',
          p: { xs: 3.5, sm: 4.5 },
        }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
