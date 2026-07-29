import React from 'react';
import { Box, Typography, Breadcrumbs, Link, Button } from '@mui/material';
import { NavigateNext } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function PageHeader({ title, subtitle, breadcrumbs = [], actions, children }) {
  const navigate = useNavigate();

  return (
    <Box sx={{
      display: 'flex',
      alignItems: { xs: 'flex-start', sm: 'center' },
      justifyContent: 'space-between',
      flexDirection: { xs: 'column', sm: 'row' },
      gap: 2,
      mb: 3,
    }}>
      <Box>
        {breadcrumbs.length > 0 && (
          <Breadcrumbs
            separator={<NavigateNext sx={{ fontSize: 14 }} />}
            sx={{ mb: 0.5, '& .MuiBreadcrumbs-li': { fontSize: '0.75rem' } }}
          >
            {breadcrumbs.map((crumb, i) => (
              i < breadcrumbs.length - 1 ? (
                <Link
                  key={i}
                  color="text.secondary"
                  sx={{ cursor: 'pointer', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                  onClick={() => crumb.path && navigate(crumb.path)}
                >
                  {crumb.label}
                </Link>
              ) : (
                <Typography key={i} color="text.primary" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                  {crumb.label}
                </Typography>
              )
            ))}
          </Breadcrumbs>
        )}
        <Typography variant="h4" sx={{ fontWeight: 700 }}>{title}</Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>{subtitle}</Typography>
        )}
      </Box>
      {(actions || children) && (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
          {actions || children}
        </Box>
      )}
    </Box>
  );
}
