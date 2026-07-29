import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Card, CardContent, Typography, LinearProgress, Chip,
  List, ListItem, ListItemText, ListItemAvatar, Avatar, useTheme, Divider,
  IconButton, Tooltip, Paper,
} from '@mui/material';
import {
  ConfirmationNumber, PendingActions, CheckCircle, Warning, TrendingUp,
  Speed, SentimentSatisfied, AccessTime, OpenInNew, FiberManualRecord,
  LocalFireDepartment, BugReport, Receipt, AccountCircle, Security,
  Build, Help, Storage, Wifi,
} from '@mui/icons-material';
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip as RechartsTooltip, BarChart, Bar, Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import StatsCard from '../../components/common/StatsCard';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import SLATimer from '../../components/common/SLATimer';
import PageHeader from '../../components/common/PageHeader';
import { selectComplaintStats, selectAllComplaints, tickSLA } from '../../store/slices/complaintSlice';
import { formatRelativeTime } from '../../utils/formatters';
import { STATUS, PRIORITY, PRIORITY_COLORS, STATUS_COLORS, DEPARTMENTS } from '../../utils/constants';

const categoryIcons = {
  'Hardware Issue': <BugReport sx={{ fontSize: 18 }} />,
  'Software Issue': <Storage sx={{ fontSize: 18 }} />,
  'Network Issue': <Wifi sx={{ fontSize: 18 }} />,
  'Billing Issue': <Receipt sx={{ fontSize: 18 }} />,
  'Account Issue': <AccountCircle sx={{ fontSize: 18 }} />,
  'Security Issue': <Security sx={{ fontSize: 18 }} />,
  'Service Request': <Build sx={{ fontSize: 18 }} />,
  'Performance Issue': <Speed sx={{ fontSize: 18 }} />,
  'General Inquiry': <Help sx={{ fontSize: 18 }} />,
};

// Generate mock trend data
const generateTrendData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  return months.map(month => ({
    month,
    complaints: Math.floor(Math.random() * 80) + 40,
    resolved: Math.floor(Math.random() * 70) + 30,
  }));
};

const generateWeeklyData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    count: Math.floor(Math.random() * 25) + 5,
  }));
};

export default function DashboardPage() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === 'dark';
  const stats = useSelector(selectComplaintStats);
  const complaints = useSelector(selectAllComplaints);

  // SLA ticker
  useEffect(() => {
    const interval = setInterval(() => dispatch(tickSLA()), 1000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const trendData = React.useMemo(() => generateTrendData(), []);
  const weeklyData = React.useMemo(() => generateWeeklyData(), []);

  // Priority distribution for pie chart
  const priorityData = [
    { name: 'Critical', value: stats.criticalCount, color: PRIORITY_COLORS[PRIORITY.CRITICAL] },
    { name: 'High', value: stats.highCount, color: PRIORITY_COLORS[PRIORITY.HIGH] },
    { name: 'Medium', value: complaints.filter(c => c.priority === PRIORITY.MEDIUM).length, color: PRIORITY_COLORS[PRIORITY.MEDIUM] },
    { name: 'Low', value: complaints.filter(c => c.priority === PRIORITY.LOW).length, color: PRIORITY_COLORS[PRIORITY.LOW] },
  ];

  // Department distribution
  const deptData = DEPARTMENTS.slice(0, 6).map(dept => ({
    name: dept.split(' ')[0],
    count: complaints.filter(c => c.department === dept).length,
  }));

  // Category breakdown
  const categoryData = Object.keys(categoryIcons).map(cat => ({
    name: cat,
    count: complaints.filter(c => c.category === cat).length,
    icon: categoryIcons[cat],
  })).filter(c => c.count > 0).sort((a, b) => b.count - a.count);

  // Urgent SLA tickets
  const urgentTickets = complaints
    .filter(c => ![STATUS.RESOLVED, STATUS.CLOSED].includes(c.status))
    .sort((a, b) => a.slaRemainingSeconds - b.slaRemainingSeconds)
    .slice(0, 5);

  // Recent activity
  const recentActivity = complaints
    .flatMap(c => c.timeline.map(t => ({ ...t, ticketId: c.id, subject: c.subject })))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 8);

  // SLA compliance
  const resolvedComplaints = complaints.filter(c => [STATUS.RESOLVED, STATUS.CLOSED].includes(c.status));
  const slaCompliance = resolvedComplaints.length > 0
    ? Math.round((resolvedComplaints.filter(c => c.slaRemainingSeconds >= 0).length / resolvedComplaints.length) * 100)
    : 100;

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back! Here's an overview of your complaint management system.`}
        breadcrumbs={[{ label: 'CTMS' }, { label: 'Dashboard' }]}
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Total Tickets" value={stats.total} icon={<ConfirmationNumber sx={{ fontSize: 22 }} />} color="#6366f1" trend="up" trendValue="+12%" delay={0} onClick={() => navigate('/complaints')} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Pending" value={stats.pendingCount} icon={<PendingActions sx={{ fontSize: 22 }} />} color="#f59e0b" trend="down" trendValue="-5%" delay={1} onClick={() => navigate('/complaints?status=Pending')} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Resolved" value={stats.resolvedCount + stats.closedCount} icon={<CheckCircle sx={{ fontSize: 22 }} />} color="#10b981" trend="up" trendValue="+8%" delay={2} onClick={() => navigate('/complaints?status=Resolved')} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Escalated" value={stats.escalatedCount} icon={<TrendingUp sx={{ fontSize: 22 }} />} color="#ef4444" delay={3} onClick={() => navigate('/complaints?priority=High')} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Overdue" value={stats.overdueCount} icon={<Warning sx={{ fontSize: 22 }} />} color="#f97316" delay={4} onClick={() => navigate('/complaints?overdue=true')} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <StatsCard title="Avg Rating" value={`${stats.avgRating}/5`} icon={<SentimentSatisfied sx={{ fontSize: 22 }} />} color="#ec4899" trend="up" trendValue="+0.3" delay={5} />
        </Grid>
      </Grid>

      {/* Enterprise System Nodes Monitor */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: '16px',
            border: `1.5px solid ${theme.palette.divider}`,
            background: isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.05em', color: 'primary.main', textTransform: 'uppercase' }}>
              System Cluster Nodes & Daemon Status
            </Typography>
            <Chip
              label="HEALTHY"
              size="small"
              color="success"
              sx={{ height: 16, fontSize: '0.55rem', fontWeight: 800, borderRadius: '4px' }}
            />
          </Box>
          <Grid container spacing={2}>
            {[
              { label: 'API Gateway', status: 'Online (12ms)', color: '#10b981' },
              { label: 'Workflow Engine', status: 'Active (0.2s)', color: '#10b981' },
              { label: 'SLA Engine Daemon', status: 'Ticking (1.0s)', color: '#10b981' },
              { label: 'Redis Cache Layer', status: 'Hit Rate: 98.4%', color: '#3b82f6' },
              { label: 'RabbitMQ Broker', status: '0 Q / Connected', color: '#10b981' },
              { label: 'AI Predictor Service', status: 'Ready (84ms)', color: '#8b5cf6' },
            ].map((node, idx) => (
              <Grid size={{ xs: 6, sm: 4, md: 2 }} key={idx}>
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: '10px',
                    border: `1px solid ${theme.palette.divider}`,
                    bgcolor: isDark ? 'rgba(15, 23, 42, 0.3)' : 'rgba(255, 255, 255, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.5
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.68rem' }} noWrap>
                    {node.label}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: node.color, animation: 'pulse 2s infinite', '@keyframes pulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.4 } } }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.72rem' }} noWrap>
                      {node.status}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </motion.div>

      <Grid container spacing={2.5}>
        {/* Monthly Trend Chart */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Complaint Trends</Typography>
                    <Typography variant="caption" color="text.secondary">Monthly overview of complaints vs resolved</Typography>
                  </Box>
                  <Chip label="2026" size="small" sx={{ bgcolor: 'primary.main', color: '#fff', fontSize: '0.7rem' }} />
                </Box>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorComplaints" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                    <RechartsTooltip
                      contentStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: 'none', borderRadius: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                        fontSize: '0.8rem',
                      }}
                    />
                    <Area type="monotone" dataKey="complaints" stroke="#6366f1" fill="url(#colorComplaints)" strokeWidth={2.5} name="Complaints" />
                    <Area type="monotone" dataKey="resolved" stroke="#10b981" fill="url(#colorResolved)" strokeWidth={2.5} name="Resolved" />
                    <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Priority Distribution */}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Priority Distribution</Typography>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={priorityData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                      {priorityData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ background: isDark ? '#1e293b' : '#fff', border: 'none', borderRadius: 10, fontSize: '0.8rem' }} />
                  </PieChart>
                </ResponsiveContainer>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                  {priorityData.map(item => (
                    <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <FiberManualRecord sx={{ fontSize: 8, color: item.color }} />
                      <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>{item.name}: {item.value}</Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Urgent SLA Monitor */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>SLA Monitor</Typography>
                    <Chip icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#10b981', animation: 'pulse 2s infinite', '@keyframes pulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.4 } } }} />}
                      label="LIVE" size="small" sx={{ bgcolor: '#10b98115', color: '#10b981', fontWeight: 700, fontSize: '0.6rem', height: 22 }} />
                  </Box>
                </Box>
                {urgentTickets.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>All SLAs are healthy</Typography>
                ) : (
                  urgentTickets.map(ticket => (
                    <Box key={ticket.id} sx={{
                      display: 'flex', alignItems: 'center', gap: 2, py: 1.5,
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' }, borderRadius: '8px', px: 1,
                    }} onClick={() => navigate(`/complaints/${ticket.id}`)}>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
                          <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.72rem' }}>{ticket.id}</Typography>
                          <PriorityBadge priority={ticket.priority} size="small" />
                        </Box>
                        <Typography variant="body2" noWrap sx={{ fontWeight: 500, fontSize: '0.82rem' }}>{ticket.subject}</Typography>
                        <Typography variant="caption" color="text.secondary">{ticket.customerName} • {ticket.department}</Typography>
                      </Box>
                      <SLATimer remainingSeconds={ticket.slaRemainingSeconds} totalSeconds={ticket.slaHours * 3600} size="small" />
                    </Box>
                  ))
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* SLA Compliance + Category Breakdown */}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>SLA Compliance</Typography>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                    <Box sx={{
                      width: 120, height: 120, borderRadius: '50%',
                      background: `conic-gradient(${slaCompliance >= 80 ? '#10b981' : slaCompliance >= 60 ? '#f59e0b' : '#ef4444'} ${slaCompliance * 3.6}deg, ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} 0deg)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Box sx={{
                        width: 96, height: 96, borderRadius: '50%',
                        bgcolor: 'background.paper', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
                      }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>{slaCompliance}%</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Compliance</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>Top Categories</Typography>
                {categoryData.slice(0, 4).map(cat => (
                  <Box key={cat.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <Avatar sx={{ width: 28, height: 28, bgcolor: 'action.hover', color: 'text.secondary' }}>{cat.icon}</Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>{cat.name}</Typography>
                      <LinearProgress
                        variant="determinate"
                        value={(cat.count / stats.total) * 100}
                        sx={{ height: 4, borderRadius: 2, bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}
                      />
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, minWidth: 20, textAlign: 'right' }}>{cat.count}</Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Weekly Activity Bar Chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>This Week's Activity</Typography>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: theme.palette.text.secondary }} axisLine={false} tickLine={false} />
                    <RechartsTooltip contentStyle={{ background: isDark ? '#1e293b' : '#fff', border: 'none', borderRadius: 10, fontSize: '0.8rem' }} />
                    <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} name="Complaints" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Recent Activity */}
        <Grid size={{ xs: 12, md: 6 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Recent Activity</Typography>
                <List sx={{ p: 0 }}>
                  {recentActivity.map((item, i) => (
                    <ListItem key={item.id + i} sx={{ px: 0, py: 0.8 }} secondaryAction={
                      <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.65rem' }}>
                        {formatRelativeTime(item.timestamp)}
                      </Typography>
                    }>
                      <ListItemAvatar sx={{ minWidth: 36 }}>
                        <Avatar sx={{
                          width: 28, height: 28, fontSize: '0.65rem',
                          bgcolor: item.type === 'created' ? '#6366f115' : item.type === 'status_change' ? '#f59e0b15' : item.type === 'escalation' ? '#ef444415' : '#3b82f615',
                          color: item.type === 'created' ? '#6366f1' : item.type === 'status_change' ? '#f59e0b' : item.type === 'escalation' ? '#ef4444' : '#3b82f6',
                        }}>
                          {item.actor?.[0] || 'S'}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={<Typography variant="body2" sx={{ fontSize: '0.78rem', fontWeight: 500 }} noWrap>{item.message}</Typography>}
                        secondary={<Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.68rem' }}>{item.ticketId} • {item.actor}</Typography>}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}
