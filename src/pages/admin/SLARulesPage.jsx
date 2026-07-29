import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Card, CardContent, Typography, TextField, Grid, IconButton, Chip, useTheme } from '@mui/material';
import { Save, Timer } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { updateSLARule } from '../../store/slices/settingsSlice';
import { PRIORITY_COLORS } from '../../utils/constants';

export default function SLARulesPage() {
  const dispatch = useDispatch();
  const slaRules = useSelector(state => state.settings.slaRules);
  const [editing, setEditing] = useState({});

  const handleChange = (id, field, value) => {
    setEditing(prev => ({ ...prev, [id]: { ...(prev[id] || {}), [field]: Number(value) } }));
  };

  const handleSave = (rule) => {
    const updates = editing[rule.id];
    if (updates) {
      dispatch(updateSLARule({ id: rule.id, ...updates }));
      setEditing(prev => { const copy = { ...prev }; delete copy[rule.id]; return copy; });
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="SLA Rules" subtitle="Configure Service Level Agreement targets for each priority level"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'SLA Rules' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Grid container spacing={2.5}>
          {slaRules.map(rule => {
            const color = PRIORITY_COLORS[rule.priority] || '#6366f1';
            const edits = editing[rule.id] || {};
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={rule.id}>
                <Card sx={{ borderTop: `3px solid ${color}`, '&:hover': { transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                      <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Timer sx={{ color, fontSize: 22 }} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color }}>{rule.priority}</Typography>
                        <Typography variant="caption" color="text.secondary">Priority Level</Typography>
                      </Box>
                      <Chip label={rule.status} size="small" sx={{ bgcolor: '#10b98115', color: '#10b981', fontWeight: 600, fontSize: '0.65rem' }} />
                    </Box>
                    <Grid container spacing={2}>
                      <Grid size={6}>
                        <TextField fullWidth label="Response Time (hrs)" type="number" size="small"
                          value={edits.responseHours ?? rule.responseHours} onChange={(e) => handleChange(rule.id, 'responseHours', e.target.value)} />
                      </Grid>
                      <Grid size={6}>
                        <TextField fullWidth label="Resolution Time (hrs)" type="number" size="small"
                          value={edits.resolutionHours ?? rule.resolutionHours} onChange={(e) => handleChange(rule.id, 'resolutionHours', e.target.value)} />
                      </Grid>
                    </Grid>
                    {editing[rule.id] && (
                      <Box sx={{ mt: 1.5, textAlign: 'right' }}>
                        <IconButton size="small" color="primary" onClick={() => handleSave(rule)}><Save sx={{ fontSize: 18 }} /></IconButton>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </motion.div>
    </Box>
  );
}
