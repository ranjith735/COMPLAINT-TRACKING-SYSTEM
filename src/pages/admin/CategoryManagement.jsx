import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Card, CardContent, Typography, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Chip, Grid, useTheme } from '@mui/material';
import { Add, Edit, Delete, Category } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { addCategory, updateCategory, deleteCategory } from '../../store/slices/settingsSlice';

export default function CategoryManagement() {
  const dispatch = useDispatch();
  const categories = useSelector(state => state.settings.categories);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editCat, setEditCat] = useState(null);
  const [name, setName] = useState('');
  const [subs, setSubs] = useState('');

  const handleOpen = (cat = null) => { setEditCat(cat); setName(cat?.name || ''); setSubs(cat?.subcategories?.join(', ') || ''); setDialogOpen(true); };
  const handleSave = () => {
    const subcategories = subs.split(',').map(s => s.trim()).filter(Boolean);
    if (editCat) dispatch(updateCategory({ id: editCat.id, name, subcategories }));
    else dispatch(addCategory({ name, subcategories }));
    setDialogOpen(false);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Category Management" subtitle={`${categories.length} categories configured`} breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Categories' }]}>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()} sx={{ borderRadius: '10px' }}>Add Category</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Grid container spacing={2}>
          {categories.map(cat => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={cat.id}>
              <Card sx={{ '&:hover': { transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: '10px', bgcolor: '#8b5cf615', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Category sx={{ color: '#8b5cf6', fontSize: 20 }} />
                    </Box>
                    <Box sx={{ flex: 1 }}><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{cat.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{cat.subcategories.length} subcategories</Typography></Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1.5 }}>
                    {cat.subcategories.slice(0, 4).map(s => <Chip key={s} label={s} size="small" sx={{ fontSize: '0.65rem', height: 22 }} />)}
                    {cat.subcategories.length > 4 && <Chip label={`+${cat.subcategories.length - 4}`} size="small" sx={{ fontSize: '0.65rem', height: 22 }} />}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" onClick={() => handleOpen(cat)}><Edit sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => dispatch(deleteCategory(cat.id))}><Delete sx={{ fontSize: 16 }} /></IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editCat ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Category Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mt: 1, mb: 2 }} />
          <TextField fullWidth multiline minRows={2} label="Subcategories (comma separated)" value={subs} onChange={(e) => setSubs(e.target.value)} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
