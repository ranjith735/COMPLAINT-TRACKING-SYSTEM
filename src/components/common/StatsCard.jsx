import React from 'react';
import { Card, CardContent, Box, Typography, useTheme } from '@mui/material';
import { TrendingUp, TrendingDown, TrendingFlat } from '@mui/icons-material';
import { motion } from 'framer-motion';

export default function StatsCard({ title, value, subtitle, icon, trend, trendValue, color = '#6366f1', delay = 0, onClick }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : TrendingFlat;
  const trendColor = trend === 'up' ? '#10b981' : trend === 'down' ? '#ef4444' : '#6b7280';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.08, ease: 'easeOut' }}
    >
      <Card
        onClick={onClick}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          cursor: onClick ? 'pointer' : 'default',
          background: isDark ? 'rgba(17, 24, 39, 0.6)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(148, 163, 184, 0.15)'}`,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: `0 12px 32px ${color}15`,
            borderColor: `${color}30`,
          },
        }}
      >
        {/* Gradient Accent */}
        <Box sx={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${color}, ${color}80)`,
        }} />

        <CardContent sx={{ p: '20px !important' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="overline" sx={{ color: 'text.secondary', fontSize: '0.68rem', mb: 0.5, display: 'block' }}>
                {title}
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1, mb: 0.5, fontSize: '1.8rem' }}>
                {value}
              </Typography>
              {subtitle && (
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                  {subtitle}
                </Typography>
              )}
              {trendValue && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                  <TrendIcon sx={{ fontSize: 14, color: trendColor }} />
                  <Typography variant="caption" sx={{ fontWeight: 600, color: trendColor, fontSize: '0.7rem' }}>
                    {trendValue}
                  </Typography>
                </Box>
              )}
            </Box>

            {icon && (
              <Box sx={{
                width: 44, height: 44, borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${color}15`,
                color: color,
              }}>
                {icon}
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
