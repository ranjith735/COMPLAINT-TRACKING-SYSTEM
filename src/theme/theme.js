import { createTheme, alpha } from '@mui/material/styles';

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'dark'
      ? {
          primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', contrastText: '#fff' },
          secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
          background: {
            default: '#0a0e1a',
            paper: '#111827',
            card: 'rgba(17, 24, 39, 0.8)',
            sidebar: '#0d1117',
            hover: 'rgba(99, 102, 241, 0.08)',
          },
          text: {
            primary: '#f1f5f9',
            secondary: '#94a3b8',
            disabled: '#475569',
          },
          divider: 'rgba(148, 163, 184, 0.12)',
          success: { main: '#10b981', light: '#34d399', dark: '#059669' },
          warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
          error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
          info: { main: '#3b82f6', light: '#60a5fa', dark: '#2563eb' },
          priority: {
            low: '#10b981',
            medium: '#f59e0b',
            high: '#f97316',
            critical: '#ef4444',
          },
          status: {
            new: '#6366f1',
            assigned: '#8b5cf6',
            accepted: '#3b82f6',
            inProgress: '#f59e0b',
            waitingForCustomer: '#f97316',
            resolved: '#10b981',
            closed: '#6b7280',
            rejected: '#ef4444',
            reopen: '#ec4899',
            escalated: '#dc2626',
          },
          glassmorphism: {
            background: 'rgba(17, 24, 39, 0.6)',
            border: 'rgba(148, 163, 184, 0.1)',
            shadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          },
        }
      : {
          primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', contrastText: '#fff' },
          secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
          background: {
            default: '#f1f5f9',
            paper: '#ffffff',
            card: 'rgba(255, 255, 255, 0.8)',
            sidebar: '#ffffff',
            hover: 'rgba(99, 102, 241, 0.04)',
          },
          text: {
            primary: '#1e293b',
            secondary: '#64748b',
            disabled: '#94a3b8',
          },
          divider: 'rgba(148, 163, 184, 0.2)',
          success: { main: '#10b981', light: '#34d399', dark: '#059669' },
          warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
          error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
          info: { main: '#3b82f6', light: '#60a5fa', dark: '#2563eb' },
          priority: {
            low: '#10b981',
            medium: '#f59e0b',
            high: '#f97316',
            critical: '#ef4444',
          },
          status: {
            new: '#6366f1',
            assigned: '#8b5cf6',
            accepted: '#3b82f6',
            inProgress: '#f59e0b',
            waitingForCustomer: '#f97316',
            resolved: '#10b981',
            closed: '#6b7280',
            rejected: '#ef4444',
            reopen: '#ec4899',
            escalated: '#dc2626',
          },
          glassmorphism: {
            background: 'rgba(255, 255, 255, 0.6)',
            border: 'rgba(148, 163, 184, 0.2)',
            shadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          },
        }),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, fontSize: '2.25rem', letterSpacing: '-0.02em', lineHeight: 1.2 },
    h2: { fontWeight: 700, fontSize: '1.875rem', letterSpacing: '-0.02em', lineHeight: 1.3 },
    h3: { fontWeight: 600, fontSize: '1.5rem', letterSpacing: '-0.01em', lineHeight: 1.3 },
    h4: { fontWeight: 600, fontSize: '1.25rem', letterSpacing: '-0.01em', lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: '1.1rem', lineHeight: 1.4 },
    h6: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.5 },
    subtitle1: { fontWeight: 500, fontSize: '0.95rem', lineHeight: 1.5 },
    subtitle2: { fontWeight: 500, fontSize: '0.85rem', lineHeight: 1.5 },
    body1: { fontSize: '0.9rem', lineHeight: 1.6 },
    body2: { fontSize: '0.825rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem', lineHeight: 1.4 },
    overline: { fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' },
    button: { fontWeight: 600, fontSize: '0.85rem', textTransform: 'none', letterSpacing: '0.01em' },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.08)',
    '0 4px 12px rgba(0,0,0,0.08)',
    '0 6px 16px rgba(0,0,0,0.1)',
    '0 8px 24px rgba(0,0,0,0.12)',
    '0 12px 32px rgba(0,0,0,0.14)',
    '0 16px 40px rgba(0,0,0,0.16)',
    '0 20px 48px rgba(0,0,0,0.18)',
    ...Array(16).fill('0 24px 56px rgba(0,0,0,0.2)'),
  ],
});

export const createAppTheme = (mode) => {
  const designTokens = getDesignTokens(mode);

  return createTheme({
    ...designTokens,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
            scrollbarColor: mode === 'dark' ? '#334155 transparent' : '#cbd5e1 transparent',
            '&::-webkit-scrollbar': { width: 6, height: 6 },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: mode === 'dark' ? '#334155' : '#cbd5e1',
              borderRadius: 3,
            },
            '&::-webkit-scrollbar-track': { background: 'transparent' },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '8px 20px',
            transition: 'all 0.2s ease',
            '&:hover': { transform: 'translateY(-1px)' },
          },
          contained: {
            background: `linear-gradient(135deg, ${designTokens.palette.primary.main}, ${designTokens.palette.primary.dark})`,
            '&:hover': {
              background: `linear-gradient(135deg, ${designTokens.palette.primary.light}, ${designTokens.palette.primary.main})`,
            },
          },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 16,
            background: designTokens.palette.background.card,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${designTokens.palette.divider}`,
            transition: 'all 0.3s ease',
          },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundImage: 'none',
          },
        },
      },
      MuiTextField: {
        defaultProps: { variant: 'outlined', size: 'small' },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              transition: 'all 0.2s ease',
              '&:hover': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: designTokens.palette.primary.main,
                },
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '0.75rem',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${designTokens.palette.divider}`,
            padding: '12px 16px',
          },
          head: {
            fontWeight: 600,
            textTransform: 'uppercase',
            fontSize: '0.7rem',
            letterSpacing: '0.06em',
            color: designTokens.palette.text.secondary,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            backgroundImage: 'none',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: `1px solid ${designTokens.palette.divider}`,
            backgroundImage: 'none',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            margin: '2px 8px',
            padding: '8px 12px',
            transition: 'all 0.2s ease',
            '&.Mui-selected': {
              backgroundColor: alpha(designTokens.palette.primary.main, 0.12),
              '&:hover': {
                backgroundColor: alpha(designTokens.palette.primary.main, 0.18),
              },
            },
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            fontSize: '0.85rem',
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            borderRadius: 8,
            fontSize: '0.75rem',
            fontWeight: 500,
          },
        },
      },
      MuiDataGrid: {
        styleOverrides: {
          root: {
            border: 'none',
            borderRadius: 16,
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: mode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              borderRadius: '16px 16px 0 0',
            },
            '& .MuiDataGrid-cell': {
              borderBottom: `1px solid ${designTokens.palette.divider}`,
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: designTokens.palette.background.hover,
            },
          },
        },
      },
    },
  });
};
