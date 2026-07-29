import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Button, TextField, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton, Chip, Grid, List, ListItem,
  ListItemText, ListItemSecondaryAction, useTheme,
} from '@mui/material';
import { Add, Edit, Delete, Business } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { addDepartment, updateDepartment, deleteDepartment } from '../../store/slices/settingsSlice';

export default function DepartmentManagement() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const departments = useSelector(state => state.settings.departments);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDept, setEditDept] = useState(null);
  const [name, setName] = useState('');

  const handleOpen = (dept = null) => {
    setEditDept(dept);
    setName(dept?.name || '');
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editDept) dispatch(updateDepartment({ id: editDept.id, name }));
    else dispatch(addDepartment({ name, headCount: 0 }));
    setDialogOpen(false);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Department Management" subtitle={`${departments.length} departments configured`}
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Departments' }]}>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()} sx={{ borderRadius: '10px' }}>Add Department</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Grid container spacing={2}>
          {departments.map(dept => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={dept.id}>
              <Card sx={{ '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }, transition: 'all 0.2s' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: '10px', bgcolor: '#6366f115', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Business sx={{ color: '#6366f1', fontSize: 20 }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{dept.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{dept.headCount} members</Typography>
                    </Box>
                    <Chip label={dept.status} size="small" sx={{ bgcolor: '#10b98115', color: '#10b981', fontSize: '0.65rem', fontWeight: 600 }} />
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" onClick={() => handleOpen(dept)}><Edit sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => dispatch(deleteDepartment(dept.id))}><Delete sx={{ fontSize: 16 }} /></IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editDept ? 'Edit Department' : 'Add Department'}</DialogTitle>
        <DialogContent><TextField fullWidth label="Department Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mt: 1 }} /></DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
