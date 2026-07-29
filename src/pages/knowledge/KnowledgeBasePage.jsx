import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Grid, Chip,
  List, ListItem, ListItemText, ListItemAvatar, Avatar, InputAdornment,
  Collapse, Accordion, AccordionSummary, AccordionDetails, useTheme,
} from '@mui/material';
import { Search, MenuBook, ExpandMore, Info, Speed } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';

const initialArticles = [
  {
    id: 'KB-001',
    title: 'How to troubleshoot screen flickering issues on Windows 11 Laptops',
    category: 'Hardware Support',
    tags: ['Windows 11', 'Display', 'Intel Graphics'],
    content: '1. Update your Intel/Nvidia/AMD display driver to the latest release.\n2. Adjust your refresh rate from Settings > System > Display > Advanced display.\n3. Turn off HDR options if your monitor has compatibility problems.',
    views: 412,
  },
  {
    id: 'KB-002',
    title: 'Configuring VPN client credentials on macOS and Linux systems',
    category: 'Network Setup',
    tags: ['VPN', 'macOS', 'Linux', 'Security'],
    content: 'Use OpenVPN client to configure connection files. Import the configuration file provided by the infrastructure team. Update DNS settings to reference internal routers.',
    views: 298,
  },
  {
    id: 'KB-003',
    title: 'Standard refund authorization limits and billing approval steps',
    category: 'Billing & Payments',
    tags: ['Refund', 'Billing', 'Policy'],
    content: 'Refunds below ₹5,000 can be approved by L1 support team leads. Refunds up to ₹25,000 require L2 Manager sign-off. Critical cases exceeding ₹25,000 need L3 Director authorization.',
    views: 185,
  },
];

const faqs = [
  { q: 'How long does standard billing resolution take?', a: 'Billing complaints are routed directly to the accounts team and are resolved within 24 business hours.' },
  { q: 'Where do I find my asset serial number?', a: 'The asset number is located on the silver barcode sticker on the bottom of your organization-issued device.' },
  { q: 'How do I request software license upgrades?', a: 'Submit a Service Request under the Category: Software Issue and Subcategory: Access Permission.' },
];

export default function KnowledgeBasePage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState(initialArticles);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filtered = articles.filter(a =>
    !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Knowledge Base"
        subtitle="Search solution articles, guides, and FAQs"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Knowledge Base' }]}
      />

      <Grid container spacing={2.5}>
        {/* Main Search & Articles */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ mb: 2.5 }}>
            <CardContent sx={{ p: 2.5 }}>
               <TextField
                fullWidth
                placeholder="Search solution articles, policy guides, system updates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><Search sx={{ color: 'text.secondary' }} /></InputAdornment>,
                    endAdornment: search && (
                      <Chip label="AI Search Active" color="primary" size="small" variant="outlined" sx={{ mr: 1, fontSize: '0.65rem' }} />
                    )
                  }
                }}
              />
            </CardContent>
          </Card>

          {selectedArticle ? (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
              <Card sx={{ mb: 2.5 }}>
                <CardContent sx={{ p: 3 }}>
                  <Button size="small" sx={{ mb: 2 }} onClick={() => setSelectedArticle(null)}>
                    ← Back to Articles
                  </Button>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5 }}>{selectedArticle.title}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                    <Chip label={selectedArticle.category} size="small" color="primary" sx={{ fontSize: '0.68rem', fontWeight: 600 }} />
                    {selectedArticle.tags.map(t => (
                      <Chip key={t} label={`#${t}`} size="small" sx={{ fontSize: '0.68rem' }} />
                    ))}
                  </Box>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8, color: 'text.secondary' }}>
                    {selectedArticle.content}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Grid container spacing={2}>
              {filtered.map(art => (
                <Grid size={{ xs: 12 }} key={art.id}>
                  <motion.div whileHover={{ scale: 1.01 }}>
                    <Card sx={{ cursor: 'pointer', '&:hover': { borderColor: 'primary.main' } }} onClick={() => setSelectedArticle(art)}>
                      <CardContent sx={{ p: 2.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', color: '#fff' }}>
                            <MenuBook sx={{ fontSize: 16 }} />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{art.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{art.category} • {art.views} views</Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 1.5 }}>
                          {art.tags.map(t => <Chip key={t} label={`#${t}`} size="small" sx={{ fontSize: '0.6rem', height: 18 }} />)}
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>

        {/* Sidebar FAQs */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Frequently Asked Questions</Typography>
              {faqs.map((faq, i) => (
                <Accordion key={i} elevation={0} sx={{ borderBottom: `1px solid ${theme.palette.divider}`, '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ExpandMore sx={{ fontSize: 18 }} />} sx={{ px: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.78rem' }}>{faq.q}</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 0, pb: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', lineHeight: 1.6 }}>{faq.a}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
