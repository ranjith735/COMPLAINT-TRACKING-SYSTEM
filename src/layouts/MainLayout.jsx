import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Drawer, AppBar, Toolbar, IconButton, Typography, Avatar, Badge,
  List, ListItemButton, ListItemIcon, ListItemText, Collapse, Divider,
  Menu, MenuItem, Tooltip, InputBase, alpha, useTheme, useMediaQuery,
  ListSubheader, Chip, Button, Card, Switch, FormControl, InputLabel, Select
} from '@mui/material';
import {
  Menu as MenuIcon, Search as SearchIcon, Notifications as NotificationsIcon,
  DarkMode, LightMode, Dashboard, ConfirmationNumber, AddCircle, Home,
  ListAlt, Chat, AdminPanelSettings, People, Business, Category, Timer,
  TrendingUp, LocationOn, Settings, Assessment, Analytics, History,
  ExpandLess, ExpandMore, ChevronLeft, Logout, Person, KeyboardCommandKey,
  AccountTree, Rule, FactCheck, MenuBook, ViewHeadline, ViewSidebar, Close, ChevronRight, CloudUpload, Download, Delete,
} from '@mui/icons-material';
import { useThemeMode } from '../theme/ThemeContext';
import { getNavItems } from '../utils/constants';
import { getInitials, formatRelativeTime } from '../utils/formatters';
import { logout } from '../store/slices/authSlice';
import { setFilters } from '../store/slices/complaintSlice';
import { togglePanel, closePanel, markAsRead, markAllAsRead, removeNotification } from '../store/slices/notificationSlice';
import NotificationCenter from '../components/common/NotificationCenter';
import { useSnackbar } from 'notistack';

const SIDEBAR_WIDTH = 270;
const SIDEBAR_COLLAPSED = 72;

const iconMap = {
  Dashboard, ConfirmationNumber, AddCircle, Home, ListAlt, Chat,
  AdminPanelSettings, People, Business, Category, Timer, TrendingUp,
  LocationOn, Settings, Assessment, Analytics, History,
  AccountTree, Rule, FactCheck, MenuBook,
};

export default function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { mode, toggleTheme, isDark } = useThemeMode();
  const user = useSelector(state => state.auth.user);
  const unreadCount = useSelector(state => state.notifications.unreadCount);
  const notifications = useSelector(state => state.notifications.items) || [];
  const panelOpen = useSelector(state => state.notifications.panelOpen);

  const { enqueueSnackbar } = useSnackbar();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('ctms-sidebar-collapsed') === 'true');

  React.useEffect(() => {
    if (isMobile) {
      setCollapsed(true);
    }
  }, [isMobile]);

  const [adminOpen, setAdminOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [layoutMode, setLayoutMode] = useState(() => localStorage.getItem('ctms-layout-mode') || 'vertical');
  const [adminMenuAnchor, setAdminMenuAnchor] = useState(null);

  // Horizontal Navigation Scroll Ref & Actions
  const scrollRef = React.useRef(null);
  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 300 : scrollLeft + 300;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  // Enterprise Settings Drawer States
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [prefTheme, setPrefTheme] = useState(() => localStorage.getItem('pref-theme') || 'light');
  const [prefSidebar, setPrefSidebar] = useState(() => localStorage.getItem('pref-sidebar') || 'expanded');
  const [prefDensity, setPrefDensity] = useState(() => localStorage.getItem('pref-density') || 'comfortable');
  const [prefPageSize, setPrefPageSize] = useState(() => localStorage.getItem('pref-pagesize') || '10');
  const [prefNotifications, setPrefNotifications] = useState(() => localStorage.getItem('pref-notifications') === 'true');
  const [prefLanguage, setPrefLanguage] = useState(() => localStorage.getItem('pref-language') || 'en');
  const [prefAccent, setPrefAccent] = useState(() => localStorage.getItem('pref-accent') || 'blue');

  const handleSavePreferences = () => {
    localStorage.setItem('pref-theme', prefTheme);
    localStorage.setItem('pref-sidebar', prefSidebar);
    localStorage.setItem('pref-density', prefDensity);
    localStorage.setItem('pref-pagesize', prefPageSize);
    localStorage.setItem('pref-notifications', prefNotifications);
    localStorage.setItem('pref-language', prefLanguage);
    localStorage.setItem('pref-accent', prefAccent);

    // Apply Theme Mode immediately
    if (prefTheme !== mode) {
      toggleTheme();
    }
    
    // Apply Sidebar Collapse immediately
    if (prefSidebar === 'collapsed') {
      setCollapsed(true);
    } else {
      setCollapsed(false);
    }

    setIsSettingsOpen(false);
    enqueueSnackbar('Preferences saved successfully!', { variant: 'success' });
  };

  const searchVal = useSelector(state => state.complaints?.filters?.search || '');

  const handleSearchChange = (e) => {
    dispatch(setFilters({ search: e.target.value }));
    if (location.pathname !== '/complaints') {
      navigate('/complaints');
    }
  };

  const modules = [
    { id: 'dashboard', name: 'Dashboard', subtitle: 'Overview & KPIs', icon: 'Dashboard', path: '/dashboard', color: '#3b82f6', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
    { id: 'raise-complaint', name: 'Raise Complaint', subtitle: 'Submit a new ticket', icon: 'AddCircle', path: '/complaints?raise=true', color: '#ec4899', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
    { id: 'complaints', name: 'Complaints', subtitle: 'Raise & Track complaints', icon: 'ListAlt', path: '/complaints', color: '#f97316', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
    { id: 'chat', name: 'Chat Support', subtitle: 'Support Discussion & Chat', icon: 'Chat', path: '/chat', color: '#10b981', roles: ['Admin', 'Support Executive', 'Team Lead', 'Customer'] },
    { id: 'knowledge', name: 'Knowledge Base', subtitle: 'Support Articles & FAQs', icon: 'MenuBook', path: '/knowledge', color: '#6366f1', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
    { id: 'billing', name: 'Billing', subtitle: 'Invoice and Billing info', icon: 'Business', path: '/complaints', color: '#a855f7', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
    { id: 'reports', name: 'Reports', subtitle: 'Business Reports', icon: 'Assessment', path: '/reports', color: '#06b6d4', roles: ['Admin', 'Manager', 'Team Lead'] },
    { id: 'analytics', name: 'Analytics', subtitle: 'Business Intelligence', icon: 'Analytics', path: '/analytics', color: '#14b8a6', roles: ['Admin', 'Manager'] },
    { id: 'admin-users', name: 'Users & Teams', subtitle: 'Team Directory', icon: 'People', path: '/admin/users', color: '#f43f5e', roles: ['Admin'] },
    { id: 'audit-logs', name: 'Administration', subtitle: 'System Administration', icon: 'AdminPanelSettings', path: '/audit-logs', color: '#0ea5e9', roles: ['Admin'] },
    { id: 'settings', name: 'Settings', subtitle: 'Platform Configuration', icon: 'Settings', path: '/settings', color: '#64748b', roles: ['Admin', 'Manager', 'Team Lead', 'Support Executive', 'Engineer', 'Customer'] },
  ];

  const filteredModules = modules.filter(module => !module.roles || module.roles.includes(user?.role));

  const navItems = getNavItems(user?.role);
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH;

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) setSidebarOpen(false);
  };

  const isActive = (path) => {
    if (path === '/dashboard' && location.pathname === '/') return true;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const getBackgroundImage = () => {
    const path = location.pathname;
    if (path.startsWith('/chat')) {
      return 'url(/support_bg.png)';
    }
    if (path.startsWith('/complaints')) {
      return 'url(/clean_dashboard_bg.png)';
    }
    if (path.startsWith('/admin') || path.startsWith('/settings') || path.startsWith('/profile') || path.startsWith('/dashboard')) {
      return 'url(/clean_dashboard_bg.png)';
    }
    return 'url(/dashboard_bg.png)';
  };

  const renderNavIcon = (iconName) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon sx={{ fontSize: 20 }} /> : <Dashboard sx={{ fontSize: 20 }} />;
  };

  const sidebarContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Brand */}
      <Box sx={{
        p: collapsed ? '16px 12px' : '20px 20px 16px',
        display: 'flex', alignItems: 'center', gap: 1.5,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}>
        <Box sx={{
          width: 38, height: 38, borderRadius: '12px', flexShrink: 0,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
        }}>
          <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '1rem' }}>CT</Typography>
        </Box>
        {!collapsed && (
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.01em' }}>CTMS</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>Complaint Tracking System</Typography>
          </Box>
        )}
        {!isMobile && (
          <IconButton
            size="small"
            onClick={() => {
              const nextVal = !collapsed;
              setCollapsed(nextVal);
              localStorage.setItem('ctms-sidebar-collapsed', String(nextVal));
            }}
            sx={{ ml: 'auto', opacity: 0.7, '&:hover': { opacity: 1 } }}
          >
            {collapsed ? <ChevronRight sx={{ fontSize: 18 }} /> : <ChevronLeft sx={{ fontSize: 18 }} />}
          </IconButton>
        )}
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1 }}>
        <List component="nav" sx={{ px: collapsed ? 0.5 : 1 }}>
          {navItems.map(item => {
            if (item.children) {
              return (
                <React.Fragment key={item.id}>
                  <Tooltip title={collapsed ? item.label : ''} placement="right" arrow>
                    <ListItemButton
                      onClick={() => collapsed ? handleNavigate(item.children[0].path) : setAdminOpen(!adminOpen)}
                      sx={{
                        borderRadius: '10px', mb: 0.3, minHeight: 42,
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        px: collapsed ? 1.5 : 1.5,
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, justifyContent: 'center', color: 'text.secondary' }}>
                        {renderNavIcon(item.icon)}
                      </ListItemIcon>
                      {!collapsed && <ListItemText primary={item.label} slotProps={{ primary: { fontSize: '0.82rem', fontWeight: 500 } }} />}
                      {!collapsed && (adminOpen ? <ExpandLess sx={{ fontSize: 16 }} /> : <ExpandMore sx={{ fontSize: 16 }} />)}
                    </ListItemButton>
                  </Tooltip>
                  {!collapsed && (
                    <Collapse in={adminOpen} timeout="auto">
                      <List component="div" disablePadding sx={{ pl: 2 }}>
                        {item.children.map(child => (
                          <ListItemButton
                            key={child.id}
                            onClick={() => handleNavigate(child.path)}
                            selected={isActive(child.path)}
                            sx={{ borderRadius: '10px', mb: 0.2, minHeight: 36, pl: 2 }}
                          >
                            <ListItemIcon sx={{ minWidth: 30, color: isActive(child.path) ? 'primary.main' : 'text.secondary' }}>
                              {renderNavIcon(child.icon)}
                            </ListItemIcon>
                            <ListItemText primary={child.label} slotProps={{ primary: { fontSize: '0.78rem', fontWeight: isActive(child.path) ? 600 : 400 } }} />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </React.Fragment>
              );
            }

            return (
              <Tooltip key={item.id} title={collapsed ? item.label : ''} placement="right" arrow>
                <ListItemButton
                  onClick={() => handleNavigate(item.path)}
                  selected={isActive(item.path)}
                  sx={{
                    borderRadius: '10px', mb: 0.3, minHeight: 42,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    px: collapsed ? 1.5 : 1.5,
                  }}
                >
                  <ListItemIcon sx={{
                    minWidth: collapsed ? 0 : 36, justifyContent: 'center',
                    color: isActive(item.path) ? 'primary.main' : 'text.secondary'
                  }}>
                    {renderNavIcon(item.icon)}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: {
                          fontSize: '0.82rem',
                          fontWeight: isActive(item.path) ? 600 : 500,
                          color: isActive(item.path) ? 'primary.main' : 'text.primary',
                        }
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
      </Box>

      {/* User Profile */}
      <Box sx={{ p: collapsed ? '12px 8px' : '12px 16px', borderTop: `1px solid ${theme.palette.divider}` }}>
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 1.5,
          p: 1, borderRadius: '10px', cursor: 'pointer',
          '&:hover': { bgcolor: 'action.hover' },
          justifyContent: collapsed ? 'center' : 'flex-start',
        }} onClick={(e) => setProfileAnchor(e.currentTarget)}>
          <Avatar sx={{
            width: 34, height: 34, fontSize: '0.8rem', fontWeight: 700,
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
          }}>
            {getInitials(user?.name)}
          </Avatar>
          {!collapsed && (
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }} noWrap>{user?.name}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>{user?.role}</Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar */}
      {isMobile ? (
        <Drawer
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          sx={{ '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, bgcolor: 'background.sidebar', borderRight: `1px solid ${theme.palette.divider}` } }}
        >
          {sidebarContent}
        </Drawer>
      ) : (
        layoutMode === 'vertical' && (
          <Box
            component="aside"
            sx={{
              width: sidebarWidth, flexShrink: 0,
              bgcolor: 'background.sidebar',
              borderRight: `1px solid ${theme.palette.divider}`,
              transition: 'width 0.3s ease',
              position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 1200,
              display: 'flex', flexDirection: 'column',
            }}
          >
            {sidebarContent}
          </Box>
        )
      )}

      {/* Main Area */}
      <Box sx={{
        flex: 1,
        ml: isMobile ? 0 : (layoutMode === 'horizontal' ? 0 : `${sidebarWidth}px`),
        transition: 'margin-left 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        maxWidth: '100vw',
        overflowX: 'hidden',
      }}>
        {/* Top Bar */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: alpha(theme.palette.background.paper, 0.8),
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${theme.palette.divider}`,
            color: 'text.primary',
          }}
        >
          <Toolbar sx={{ gap: 1, minHeight: '64px !important' }}>
            {isMobile && (
              <IconButton onClick={() => setSidebarOpen(true)} edge="start">
                <MenuIcon />
              </IconButton>
            )}
            {!isMobile && collapsed && layoutMode === 'vertical' && (
              <IconButton onClick={() => setCollapsed(false)} size="small">
                <MenuIcon sx={{ fontSize: 20 }} />
              </IconButton>
            )}

            {/* Brand Logo & Org/Dept details */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mr: 3 }}>
                <Box sx={{
                  width: 32, height: 32, borderRadius: '8px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '0.85rem' }}>CTS</Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, lineHeight: 1.2 }}>Complaint Tracking System</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.68rem', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    Enterprise HQ • Operations Center
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Global Search Bar */}
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 1,
              bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              borderRadius: '10px', px: 1.5, py: 0.5, flex: 1, maxWidth: 360,
              border: `1px solid ${searchFocused ? theme.palette.primary.main : 'transparent'}`,
              transition: 'all 0.2s ease',
            }}>
              <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              <InputBase
                placeholder="Search complaints, customers, knowledge..."
                sx={{ flex: 1, fontSize: '0.82rem' }}
                value={searchVal}
                onChange={handleSearchChange}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </Box>

            <Box sx={{ flex: 1 }} />


            {/* Actions */}
            <Tooltip title={layoutMode === 'vertical' ? 'Switch to Horizontal Layout' : 'Switch to Vertical Layout'}>
              <IconButton onClick={() => {
                const nextMode = layoutMode === 'vertical' ? 'horizontal' : 'vertical';
                setLayoutMode(nextMode);
                localStorage.setItem('ctms-layout-mode', nextMode);
                enqueueSnackbar(`Layout mode toggled to ${nextMode}`, { variant: 'success' });
              }} size="small">
                {layoutMode === 'vertical' ? <ViewHeadline sx={{ fontSize: 20 }} /> : <ViewSidebar sx={{ fontSize: 20 }} />}
              </IconButton>
            </Tooltip>

            <Tooltip title={isDark ? 'Light Mode' : 'Dark Mode'}>
              <IconButton onClick={toggleTheme} size="small">
                {isDark ? <LightMode sx={{ fontSize: 20 }} /> : <DarkMode sx={{ fontSize: 20 }} />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Notifications">
              <IconButton onClick={() => dispatch(togglePanel())} size="small">
                <Badge badgeContent={unreadCount} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.65rem', minWidth: 18, height: 18 } }}>
                  <NotificationsIcon sx={{ fontSize: 20 }} />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Enterprise Settings">
              <IconButton onClick={() => setIsSettingsOpen(true)} size="small">
                <Settings sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Sign Out">
              <IconButton onClick={() => { dispatch(logout()); navigate('/login'); }} size="small" sx={{ color: 'error.main' }}>
                <Logout sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>

            <Avatar
              onClick={(e) => setProfileAnchor(e.currentTarget)}
              sx={{
                width: 34, height: 34, cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700,
                background: 'linear-gradient(135deg, #6366f1, #ec4899)',
              }}
            >
              {getInitials(user?.name)}
            </Avatar>
          </Toolbar>
        </AppBar>

        {/* Horizontal Card Modules Launcher */}
        {layoutMode === 'horizontal' && !isMobile && (
          <Box sx={{
            position: 'sticky',
            top: 64,
            zIndex: 1100,
            bgcolor: alpha(theme.palette.background.paper, 0.75),
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            alignItems: 'center',
            px: 2,
            width: '100%',
            maxWidth: '100vw',
            boxSizing: 'border-box',
            overflow: 'hidden',
          }}>
            <IconButton onClick={() => handleScroll('left')} size="small" sx={{ mr: 1, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
              <ChevronLeft sx={{ fontSize: 18 }} />
            </IconButton>

            <Box
              ref={scrollRef}
              sx={{
                flex: 1,
                py: 1.5,
                display: 'flex',
                gap: 2,
                overflowX: 'auto',
                whiteSpace: 'nowrap',
                scrollBehavior: 'smooth',
                minWidth: 0,
                '&::-webkit-scrollbar': { display: 'none' },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
              }}
            >
              {filteredModules.map(module => {
                const active = isActive(module.path);
                return (
                  <Card
                    key={module.id}
                    onClick={() => handleNavigate(module.path)}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1.5,
                      p: '10px 16px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      bgcolor: active ? alpha(module.color, 0.15) : 'background.paper',
                      border: `1px solid ${active ? module.color : theme.palette.divider}`,
                      minWidth: 190,
                      maxWidth: 220,
                      flexShrink: 0,
                      transition: 'all 0.2s ease',
                      boxShadow: 'none',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: theme.shadows[1],
                        borderColor: module.color,
                        bgcolor: alpha(module.color, 0.08)
                      }
                    }}
                  >
                    <Avatar sx={{ bgcolor: module.color, color: '#fff', width: 34, height: 34 }}>
                      {renderNavIcon(module.icon)}
                    </Avatar>
                    <Box sx={{ minWidth: 0, overflow: 'hidden', textAlign: 'left' }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.8rem' }} noWrap>{module.name}</Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', fontSize: '0.68rem' }}>{module.subtitle}</Typography>
                    </Box>
                  </Card>
                );
              })}
            </Box>

            <IconButton onClick={() => handleScroll('right')} size="small" sx={{ ml: 1, bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
              <ChevronRight sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        )}

        {/* Page Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            overflow: 'auto',
            backgroundImage: getBackgroundImage(),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: 0,
              bgcolor: isDark ? 'rgba(8, 12, 22, 0.92)' : 'rgba(248, 250, 252, 0.92)',
              zIndex: 0,
              pointerEvents: 'none',
            },
            '& > *': {
              position: 'relative',
              zIndex: 1,
            }
          }}
        >
          <Outlet />
        </Box>
      </Box>

      {/* Notification Panel */}
      <NotificationCenter />

      {/* Profile Menu */}
      <Menu
        anchorEl={profileAnchor}
        open={Boolean(profileAnchor)}
        onClose={() => setProfileAnchor(null)}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: { sx: { width: 220, mt: 1, borderRadius: '12px' } }
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{user?.name}</Typography>
          <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
        </Box>
        <Divider />
        <MenuItem onClick={() => { setProfileAnchor(null); navigate('/profile'); }}><Person sx={{ fontSize: 18, mr: 1.5 }} /> Profile</MenuItem>
        <MenuItem onClick={() => { setProfileAnchor(null); navigate('/settings'); }}><Settings sx={{ fontSize: 18, mr: 1.5 }} /> Settings</MenuItem>
        <Divider />
        <MenuItem onClick={() => { setProfileAnchor(null); dispatch(logout()); navigate('/login'); }} sx={{ color: 'error.main' }}>
          <Logout sx={{ fontSize: 18, mr: 1.5 }} /> Sign Out
        </MenuItem>
      </Menu>

      {/* Enterprise Settings Drawer */}
      <Drawer
        anchor="right"
        open={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        slotProps={{
          paper: { sx: { width: 340, p: 3, borderRadius: '16px 0 0 16px' } }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Platform Settings</Typography>
          <IconButton onClick={() => setIsSettingsOpen(false)}>
            <Close />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1, overflowY: 'auto', pr: 0.5 }}>
          {/* Theme Preference */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Appearance Theme</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefTheme} onChange={(e) => setPrefTheme(e.target.value)}>
                <MenuItem value="light">Light Theme</MenuItem>
                <MenuItem value="dark">Dark Theme</MenuItem>
                <MenuItem value="system">System Theme</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Sidebar Default Layout */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Sidebar Default State</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefSidebar} onChange={(e) => setPrefSidebar(e.target.value)}>
                <MenuItem value="expanded">Expanded Sidebar</MenuItem>
                <MenuItem value="collapsed">Collapsed Sidebar</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Density Preference */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Layout Mode Density</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefDensity} onChange={(e) => setPrefDensity(e.target.value)}>
                <MenuItem value="comfortable">Comfortable</MenuItem>
                <MenuItem value="dense">Dense</MenuItem>
                <MenuItem value="compact">Compact</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Table default pagination limit */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Default Pagination Limit</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefPageSize} onChange={(e) => setPrefPageSize(e.target.value)}>
                <MenuItem value="10">10 Rows per page</MenuItem>
                <MenuItem value="25">25 Rows per page</MenuItem>
                <MenuItem value="50">50 Rows per page</MenuItem>
                <MenuItem value="100">100 Rows per page</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Language Preference */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Language / Localization</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefLanguage} onChange={(e) => setPrefLanguage(e.target.value)}>
                <MenuItem value="en">English (US)</MenuItem>
                <MenuItem value="ta">Tamil (தமிழ்)</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Accent Color Theme */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Accent Color Theme</Typography>
            <FormControl fullWidth size="small">
              <Select value={prefAccent} onChange={(e) => setPrefAccent(e.target.value)}>
                <MenuItem value="blue">Enterprise Blue</MenuItem>
                <MenuItem value="green">Operational Green</MenuItem>
                <MenuItem value="purple">Modern Purple</MenuItem>
                <MenuItem value="orange">Warning Orange</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Notification toggles */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Enable Real-time Alerts</Typography>
            <Switch
              checked={prefNotifications}
              onChange={(e) => setPrefNotifications(e.target.checked)}
              color="primary"
            />
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" fullWidth onClick={() => setIsSettingsOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained" fullWidth onClick={handleSavePreferences}>
            Save
          </Button>
        </Box>
      </Drawer>

      {/* Notifications Drawer */}
      <Drawer
        anchor="right"
        open={panelOpen}
        onClose={() => dispatch(closePanel())}
        PaperProps={{ sx: { width: { xs: '100%', sm: 380 }, p: 3, display: 'flex', flexDirection: 'column' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <NotificationsIcon color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Notifications</Typography>
            {unreadCount > 0 && (
              <Chip label={`${unreadCount} New`} size="small" color="error" sx={{ fontWeight: 700 }} />
            )}
          </Box>
          <IconButton onClick={() => dispatch(closePanel())} size="small">
            <Close />
          </IconButton>
        </Box>

        {unreadCount > 0 && (
          <Button
            size="small"
            onClick={() => {
              dispatch(markAllAsRead());
              enqueueSnackbar('All notifications marked as read', { variant: 'success' });
            }}
            sx={{ textTransform: 'none', mb: 2, alignSelf: 'flex-start' }}
          >
            Mark all as read
          </Button>
        )}

        <Divider sx={{ mb: 2 }} />

        <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {notifications.length === 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8, color: 'text.secondary' }}>
              <NotificationsIcon sx={{ fontSize: 48, mb: 1, opacity: 0.3 }} />
              <Typography variant="body2">No notifications found</Typography>
            </Box>
          ) : (
            notifications.map((n) => (
              <Box
                key={n.id}
                onClick={() => {
                  dispatch(markAsRead(n.id));
                  dispatch(closePanel());
                  navigate('/complaints');
                }}
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  border: `1px solid ${theme.palette.divider}`,
                  bgcolor: n.read ? 'background.paper' : alpha(theme.palette.primary.main, 0.04),
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    transform: 'translateY(-1px)',
                  }
                }}
              >
                {!n.read && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                    }}
                  />
                )}
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, pr: 2 }}>{n.title}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>{n.message}</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    {formatRelativeTime ? formatRelativeTime(n.timestamp) : new Date(n.timestamp).toLocaleTimeString()}
                  </Typography>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch(removeNotification(n.id));
                      enqueueSnackbar('Notification removed', { variant: 'info' });
                    }}
                  >
                    <Delete sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Drawer>
    </Box>
  );
}
