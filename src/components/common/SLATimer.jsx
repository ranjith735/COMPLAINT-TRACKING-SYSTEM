import React, { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, useTheme } from '@mui/material';
import { formatSLATime, calculateSLAPercentage, getSLAStatus } from '../../utils/formatters';

const statusColors = {
  healthy: '#10b981',
  warning: '#f59e0b',
  critical: '#f97316',
  breached: '#ef4444',
};

export default function SLATimer({ remainingSeconds, totalSeconds, size = 'medium', showLabel = true }) {
  const theme = useTheme();
  const [seconds, setSeconds] = useState(remainingSeconds);

  useEffect(() => {
    setSeconds(remainingSeconds);
  }, [remainingSeconds]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const percentage = calculateSLAPercentage(seconds, totalSeconds);
  const status = getSLAStatus(percentage);
  const color = statusColors[status];
  const isBreached = seconds <= 0;

  const dimensions = {
    small: { size: 44, thickness: 3, fontSize: '0.6rem' },
    medium: { size: 64, thickness: 4, fontSize: '0.72rem' },
    large: { size: 80, thickness: 5, fontSize: '0.85rem' },
  };

  const dim = dimensions[size] || dimensions.medium;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        {/* Background Circle */}
        <CircularProgress
          variant="determinate"
          value={100}
          size={dim.size}
          thickness={dim.thickness}
          sx={{ color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}
        />
        {/* Progress Circle */}
        <CircularProgress
          variant="determinate"
          value={Math.max(0, percentage)}
          size={dim.size}
          thickness={dim.thickness}
          sx={{
            color: color,
            position: 'absolute', left: 0, top: 0,
            transform: 'rotate(-90deg) !important',
            transition: 'color 0.3s ease',
            ...(isBreached && {
              animation: 'pulse 1.5s infinite',
              '@keyframes pulse': {
                '0%, 100%': { opacity: 1 },
                '50%': { opacity: 0.5 },
              },
            }),
          }}
        />
        {/* Center Text */}
        <Box sx={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Typography sx={{ fontSize: dim.fontSize, fontWeight: 700, color, lineHeight: 1 }}>
            {isBreached ? '!' : `${Math.round(percentage)}%`}
          </Typography>
        </Box>
      </Box>

      {showLabel && (
        <Box>
          <Typography variant="caption" sx={{ fontWeight: 600, color, display: 'block', lineHeight: 1.2 }}>
            {isBreached ? 'BREACHED' : status.toUpperCase()}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
            {formatSLATime(seconds)}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
