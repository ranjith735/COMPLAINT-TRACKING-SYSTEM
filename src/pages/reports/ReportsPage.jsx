import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Button, TextField, MenuItem, Grid, Chip,
  Table, TableHead, TableBody, TableRow, TableCell, useTheme,
} from '@mui/material';
import { Download, CalendarToday, Assessment } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { formatDateTime } from '../../utils/formatters';

const reportTypes = [
  { value: 'daily', label: 'Daily Report' },
  { value: 'weekly', label: 'Weekly Report' },
  { value: 'monthly', label: 'Monthly Report' },
  { value: 'department', label: 'Department Report' },
  { value: 'employee', label: 'Employee Performance' },
  { value: 'satisfaction', label: 'Customer Satisfaction' },
  { value: 'sla_breach', label: 'SLA Breach Report' },
  { value: 'escalation', label: 'Escalation Report' },
  { value: 'category', label: 'Category Wise Report' },
  { value: 'priority', label: 'Priority Wise Report' },
];

export default function ReportsPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const complaints = useSelector(state => state.complaints.items);
  const [reportType, setReportType] = useState('daily');

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Reports" subtitle="Generate and export detailed reports"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Reports' }]}>
        <Button variant="outlined" startIcon={<Download />} sx={{ borderRadius: '10px' }}>Export PDF</Button>
        <Button variant="outlined" startIcon={<Download />} sx={{ borderRadius: '10px' }}>Export Excel</Button>
        <Button variant="outlined" startIcon={<Download />} sx={{ borderRadius: '10px' }}>Export CSV</Button>
      </PageHeader>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Report Controls */}
        <Card sx={{ mb: 2.5 }}>
          <CardContent sx={{ p: 2 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField select fullWidth label="Report Type" value={reportType} onChange={(e) => setReportType(e.target.value)}>
                  {reportTypes.map(r => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth label="From Date" type="date" InputLabelProps={{ shrink: true }} defaultValue="2026-07-01" /></Grid>
              <Grid size={{ xs: 6, sm: 3 }}><TextField fullWidth label="To Date" type="date" InputLabelProps={{ shrink: true }} defaultValue="2026-07-19" /></Grid>
              <Grid size={{ xs: 12, sm: 2 }}><Button fullWidth variant="contained" startIcon={<Assessment />} sx={{ borderRadius: '10px', py: 1.2 }}>Generate</Button></Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Report Type Cards */}
        <Grid container spacing={2} sx={{ mb: 2.5 }}>
          {reportTypes.slice(0, 5).map((rt, i) => (
            <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={rt.value}>
              <Card sx={{ cursor: 'pointer', border: reportType === rt.value ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
                '&:hover': { transform: 'translateY(-2px)' }, transition: 'all 0.2s' }} onClick={() => setReportType(rt.value)}>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.72rem' }}>{rt.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Report Data Table */}
        <Card>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>{reportTypes.find(r => r.value === reportType)?.label || 'Report'} — Results</Typography>
            <Box sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Ticket ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Subject</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Priority</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Created</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {complaints.slice(0, 10).map(c => (
                    <TableRow key={c.id} hover>
                      <TableCell><Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.8rem' }}>{c.id}</Typography></TableCell>
                      <TableCell><Typography variant="body2" sx={{ fontSize: '0.8rem' }} noWrap>{c.subject}</Typography></TableCell>
                      <TableCell><Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{c.customerName}</Typography></TableCell>
                      <TableCell><StatusBadge status={c.status} /></TableCell>
                      <TableCell><PriorityBadge priority={c.priority} /></TableCell>
                      <TableCell><Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{c.department}</Typography></TableCell>
                      <TableCell><Typography variant="caption">{formatDateTime(c.createdDate)}</Typography></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}
