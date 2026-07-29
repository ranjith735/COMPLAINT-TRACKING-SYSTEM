import React from 'react';
import { useSelector } from 'react-redux';
import {
  Box, Grid, Card, CardContent, Typography, useTheme,
} from '@mui/material';
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip as RechartsTooltip, BarChart, Bar, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { PRIORITY_COLORS, STATUS_COLORS, DEPARTMENTS, CATEGORY_LIST } from '../../utils/constants';

export default function AnalyticsPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const complaints = useSelector(state => state.complaints.items);
  const tooltipStyle = { background: isDark ? '#1e293b' : '#fff', border: 'none', borderRadius: 10, fontSize: '0.8rem' };

  const categoryData = CATEGORY_LIST.map(cat => ({ name: cat.split(' ')[0], value: complaints.filter(c => c.category === cat).length })).filter(c => c.value > 0);
  const deptData = DEPARTMENTS.slice(0, 7).map(d => ({ name: d.split(' ')[0], count: complaints.filter(c => c.department === d).length }));
  const priorityData = [
    { name: 'Critical', value: complaints.filter(c => c.priority === 'Critical').length, color: '#ef4444' },
    { name: 'High', value: complaints.filter(c => c.priority === 'High').length, color: '#f97316' },
    { name: 'Medium', value: complaints.filter(c => c.priority === 'Medium').length, color: '#f59e0b' },
    { name: 'Low', value: complaints.filter(c => c.priority === 'Low').length, color: '#10b981' },
  ];
  const monthlyTrend = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => ({ month: m, complaints: Math.floor(Math.random() * 80 + 30), resolved: Math.floor(Math.random() * 70 + 20) }));
  const ratingData = [1, 2, 3, 4, 5].map(r => ({ rating: `${r}★`, count: complaints.filter(c => c.feedbackRating === r).length }));
  const performanceData = ['Vikram', 'Amit', 'Sneha', 'Pooja', 'Karan'].map(n => ({
    name: n, resolved: Math.floor(Math.random() * 20 + 5), avgTime: Math.floor(Math.random() * 8 + 1), satisfaction: Math.floor(Math.random() * 30 + 70),
  }));

  const chartColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#f97316', '#14b8a6'];

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Analytics" subtitle="Deep insights into complaint patterns and team performance"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Analytics' }]} />

      <Grid container spacing={2.5}>
        {/* Category Distribution */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Complaints by Category</Typography>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart><Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((_, i) => <Cell key={i} fill={chartColors[i % chartColors.length]} />)}
                </Pie><RechartsTooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: '0.75rem' }} /></PieChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>

        {/* Department Distribution */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Complaints by Department</Typography>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={deptData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>

        {/* Monthly Trend */}
        <Grid size={{ xs: 12, md: 8 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Monthly Trend</Typography>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                    <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="complaints" stroke="#6366f1" fill="url(#gC)" strokeWidth={2} name="Filed" />
                  <Area type="monotone" dataKey="resolved" stroke="#10b981" fill="url(#gR)" strokeWidth={2} name="Resolved" />
                  <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>

        {/* Priority Donut */}
        <Grid size={{ xs: 12, md: 4 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Priority Distribution</Typography>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart><Pie data={priorityData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {priorityData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie><RechartsTooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: '0.75rem' }} /></PieChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>

        {/* Employee Performance Radar */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Employee Performance</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={performanceData}>
                  <PolarGrid stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} />
                  <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} />
                  <PolarRadiusAxis tick={{ fontSize: 10, fill: theme.palette.text.secondary }} />
                  <Radar name="Resolved" dataKey="resolved" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                  <Radar name="Satisfaction" dataKey="satisfaction" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>

        {/* Customer Rating */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Customer Rating Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ratingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                  <XAxis dataKey="rating" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" fill="#ec4899" radius={[6, 6, 0, 0]} name="Ratings" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}
