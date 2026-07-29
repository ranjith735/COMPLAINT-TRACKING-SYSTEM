import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Button, TextField, Grid,
  IconButton, Select, MenuItem, FormControl, InputLabel, Divider, useTheme,
  Paper, Switch, FormControlLabel, Tooltip, Avatar
} from '@mui/material';
import {
  Add, Delete, Save, ArrowForward, Settings, KeyboardArrowUp,
  KeyboardArrowDown, AutoMode, Security, NotificationsActive
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useSnackbar } from 'notistack';
import PageHeader from '../../components/common/PageHeader';
import { ROLES } from '../../utils/constants';

const defaultWorkflowStates = [
  { id: 'state-1', name: 'New', roleRestriction: 'All', autoTrigger: 'None', notifyCustomer: true },
  { id: 'state-2', name: 'Verification', roleRestriction: ROLES.SUPPORT_EXECUTIVE, autoTrigger: 'Auto Assignment', notifyCustomer: false },
  { id: 'state-3', name: 'Department Assignment', roleRestriction: ROLES.TEAM_LEAD, autoTrigger: 'Rules Engine Run', notifyCustomer: true },
  { id: 'state-4', name: 'Engineer Assignment', roleRestriction: ROLES.TEAM_LEAD, autoTrigger: 'SLA Start', notifyCustomer: true },
  { id: 'state-5', name: 'Work In Progress', roleRestriction: ROLES.ENGINEER, autoTrigger: 'SLA Timer Resume', notifyCustomer: false },
  { id: 'state-6', name: 'Testing & QA', roleRestriction: ROLES.ENGINEER, autoTrigger: 'None', notifyCustomer: false },
  { id: 'state-7', name: 'Customer Confirmation', roleRestriction: ROLES.SUPPORT_EXECUTIVE, autoTrigger: 'SLA Warning Alert', notifyCustomer: true },
  { id: 'state-8', name: 'Resolved', roleRestriction: 'All', autoTrigger: 'SLA Timer Pause', notifyCustomer: true },
  { id: 'state-9', name: 'Closed', roleRestriction: ROLES.ADMIN, autoTrigger: 'None', notifyCustomer: true },
];

export default function WorkflowBuilder() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { enqueueSnackbar } = useSnackbar();

  const [states, setStates] = useState(defaultWorkflowStates);
  const [selectedStateId, setSelectedStateId] = useState(defaultWorkflowStates[0].id);

  const selectedState = states.find(s => s.id === selectedStateId);

  const handleSelectState = (id) => {
    setSelectedStateId(id);
  };

  const handleUpdateSelectedState = (key, val) => {
    const updated = states.map(s => s.id === selectedStateId ? { ...s, [key]: val } : s);
    setStates(updated);
  };

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const updated = [...states];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    setStates(updated);
    enqueueSnackbar('Workflow sequence shifted', { variant: 'success' });
  };

  const handleMoveDown = (index) => {
    if (index === states.length - 1) return;
    const updated = [...states];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    setStates(updated);
    enqueueSnackbar('Workflow sequence shifted', { variant: 'success' });
  };

  const handleAddState = () => {
    const newState = {
      id: `state-${Date.now()}`,
      name: 'New Custom State',
      roleRestriction: 'All',
      autoTrigger: 'None',
      notifyCustomer: false,
    };
    setStates([...states, newState]);
    setSelectedStateId(newState.id);
    enqueueSnackbar('New status step added to workflow', { variant: 'success' });
  };

  const handleDeleteState = (id) => {
    if (states.length <= 2) {
      enqueueSnackbar('Workflow must have at least 2 steps', { variant: 'error' });
      return;
    }
    const filtered = states.filter(s => s.id !== id);
    setStates(filtered);
    if (selectedStateId === id) {
      setSelectedStateId(filtered[0].id);
    }
    enqueueSnackbar('Workflow step removed', { variant: 'warning' });
  };

  const handleSaveWorkflow = () => {
    enqueueSnackbar('Visual workflow configurations deployed successfully!', { variant: 'success' });
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Visual Workflow Builder"
        subtitle="Design and order Complaint Tracking lifecycle workflow states without writing code"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Workflow' }]}
      >
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={handleSaveWorkflow}
          sx={{ borderRadius: '10px' }}
        >
          Deploy Workflow
        </Button>
      </PageHeader>

      <Grid container spacing={3}>
        {/* Node Flow Visualizer */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ minHeight: '520px', borderRadius: '16px' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Active Lifecycle Pipeline ({states.length} Steps)
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddState}
                  sx={{ borderRadius: '8px' }}
                >
                  Add Step
                </Button>
              </Box>

              {/* Connected Node Pipeline */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                <AnimatePresence>
                  {states.map((state, idx) => {
                    const isSelected = state.id === selectedStateId;
                    return (
                      <React.Fragment key={state.id}>
                        {idx > 0 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          >
                            <ArrowForward sx={{ transform: 'rotate(90deg)', color: 'text.secondary', fontSize: 20, opacity: 0.6 }} />
                          </motion.div>
                        )}
                        
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          style={{ width: '100%', maxWidth: '480px' }}
                        >
                          <Paper
                            elevation={0}
                            onClick={() => handleSelectState(state.id)}
                            sx={{
                              p: 2,
                              borderRadius: '12px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              border: `2px solid ${isSelected ? theme.palette.primary.main : theme.palette.divider}`,
                              bgcolor: isSelected ? (isDark ? '#6366f110' : '#6366f108') : 'background.paper',
                              transition: 'all 0.2s',
                              '&:hover': {
                                borderColor: theme.palette.primary.main,
                              }
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Avatar sx={{ width: 28, height: 28, fontSize: '0.85rem', bgcolor: 'primary.main', color: '#fff', fontWeight: 700 }}>
                                {idx + 1}
                              </Avatar>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>{state.name}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Access: {state.roleRestriction}
                                </Typography>
                              </Box>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 0.5 }} onClick={(e) => e.stopPropagation()}>
                              <IconButton size="small" onClick={() => handleMoveUp(idx)} disabled={idx === 0}>
                                <KeyboardArrowUp />
                              </IconButton>
                              <IconButton size="small" onClick={() => handleMoveDown(idx)} disabled={idx === states.length - 1}>
                                <KeyboardArrowDown />
                              </IconButton>
                              <IconButton size="small" color="error" onClick={() => handleDeleteState(state.id)}>
                                <Delete />
                              </IconButton>
                            </Box>
                          </Paper>
                        </motion.div>
                      </React.Fragment>
                    );
                  })}
                </AnimatePresence>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Step Configuration Panel */}
        <Grid size={{ xs: 12, lg: 4 }}>
          {selectedState ? (
            <Card sx={{ position: 'sticky', top: 88, borderRadius: '16px' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Settings sx={{ color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Configure Step</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />

                <TextField
                  fullWidth
                  label="State Name"
                  value={selectedState.name}
                  onChange={(e) => handleUpdateSelectedState('name', e.target.value)}
                  sx={{ mb: 2.5 }}
                />

                <FormControl fullWidth sx={{ mb: 2.5 }}>
                  <InputLabel>Role Restrictions</InputLabel>
                  <Select
                    value={selectedState.roleRestriction}
                    onChange={(e) => handleUpdateSelectedState('roleRestriction', e.target.value)}
                    label="Role Restrictions"
                  >
                    <MenuItem value="All">All Roles (Unrestricted)</MenuItem>
                    {Object.values(ROLES).map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                  </Select>
                </FormControl>

                <FormControl fullWidth sx={{ mb: 2.5 }}>
                  <InputLabel>Action Autotriggers</InputLabel>
                  <Select
                    value={selectedState.autoTrigger}
                    onChange={(e) => handleUpdateSelectedState('autoTrigger', e.target.value)}
                    label="Action Autotriggers"
                  >
                    <MenuItem value="None">None (Manual Transition)</MenuItem>
                    <MenuItem value="Auto Assignment">Auto Department/Team Assignment</MenuItem>
                    <MenuItem value="Rules Engine Run">Execute Business Rules Engine</MenuItem>
                    <MenuItem value="SLA Start">Start Response SLA</MenuItem>
                    <MenuItem value="SLA Timer Resume">Resume Resolution SLA</MenuItem>
                    <MenuItem value="SLA Timer Pause">Pause Resolution SLA</MenuItem>
                    <MenuItem value="SLA Warning Alert">Fire SLA Breach Warnings</MenuItem>
                  </Select>
                </FormControl>

                <Box sx={{ p: 2, borderRadius: '12px', border: `1px solid ${theme.palette.divider}`, bgcolor: 'action.hover' }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1.5, color: 'text.secondary' }}>
                    AUTOMATED NOTIFICATIONS
                  </Typography>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={selectedState.notifyCustomer}
                        onChange={(e) => handleUpdateSelectedState('notifyCustomer', e.target.checked)}
                      />
                    }
                    label={<Typography variant="body2">Notify customer on transition</Typography>}
                  />
                </Box>
              </CardContent>
            </Card>
          ) : (
            <Card sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">Select a step node to configure its parameters.</Typography>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
