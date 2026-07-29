import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Button, Grid, IconButton, Chip,
  TextField, MenuItem, Select, FormControl, InputLabel, Divider, useTheme,
  List, ListItem, ListItemText
} from '@mui/material';
import { Add, Delete, PlayArrow, Save, Settings } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';

const initialRules = [
  {
    id: 'rule-1',
    name: 'Critical Priority Routing',
    trigger: 'Ticket Created',
    conditions: [
      { field: 'Priority', operator: 'equals', value: 'Critical' }
    ],
    actions: [
      { type: 'Assign Team', value: 'L3 Support' },
      { type: 'Send Alert', value: 'WhatsApp & Email' },
      { type: 'Start SLA Timer', value: 'Critical SLA (4 hours)' }
    ],
    active: true,
  },
  {
    id: 'rule-2',
    name: 'Billing Department Assignment',
    trigger: 'Ticket Created',
    conditions: [
      { field: 'Category', operator: 'equals', value: 'Billing Issue' }
    ],
    actions: [
      { type: 'Assign Department', value: 'Billing' },
      { type: 'Assign Team', value: 'Finance Queue' }
    ],
    active: true,
  },
  {
    id: 'rule-3',
    name: 'VIP Customer Service Escalation',
    trigger: 'SLA Elapsed 50%',
    conditions: [
      { field: 'Customer Type', operator: 'equals', value: 'VIP' },
      { field: 'Priority', operator: 'equals', value: 'High' }
    ],
    actions: [
      { type: 'Escalate Level', value: 'Highest' },
      { type: 'Notify Manager', value: 'Ananya Desai' }
    ],
    active: true,
  },
];

export default function RulesEngine() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [rules, setRules] = useState(initialRules);
  const [selectedRule, setSelectedRule] = useState(initialRules[0]);

  const handleToggleActive = (id) => {
    setRules(rules.map(r => r.id === id ? { ...r, active: !r.active } : r));
    if (selectedRule?.id === id) {
      setSelectedRule(prev => ({ ...prev, active: !prev.active }));
    }
  };

  const handleAddCondition = () => {
    if (!selectedRule) return;
    const updated = {
      ...selectedRule,
      conditions: [...selectedRule.conditions, { field: 'Category', operator: 'equals', value: '' }],
    };
    setSelectedRule(updated);
    setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
  };

  const handleAddAction = () => {
    if (!selectedRule) return;
    const updated = {
      ...selectedRule,
      actions: [...selectedRule.actions, { type: 'Assign Team', value: '' }],
    };
    setSelectedRule(updated);
    setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
  };

  const handleDeleteCondition = (idx) => {
    const conds = [...selectedRule.conditions];
    conds.splice(idx, 1);
    const updated = { ...selectedRule, conditions: conds };
    setSelectedRule(updated);
    setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
  };

  const handleDeleteAction = (idx) => {
    const acts = [...selectedRule.actions];
    acts.splice(idx, 1);
    const updated = { ...selectedRule, actions: acts };
    setSelectedRule(updated);
    setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Business Rules Engine"
        subtitle="Automate routing, assignments, notifications, and escalation based on rules"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Rules Engine' }]}
      >
        <Button variant="contained" startIcon={<Save />} sx={{ borderRadius: '10px' }}>
          Save Rules
        </Button>
      </PageHeader>

      <Grid container spacing={2.5}>
        {/* Rules List */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Active Rules</Typography>
                <Button size="small" startIcon={<Add />} onClick={() => {
                  const newRule = {
                    id: `rule-${Date.now()}`,
                    name: 'New Business Rule',
                    trigger: 'Ticket Created',
                    conditions: [{ field: 'Priority', operator: 'equals', value: 'Low' }],
                    actions: [{ type: 'Assign Team', value: 'General Queue' }],
                    active: true,
                  };
                  setRules([...rules, newRule]);
                  setSelectedRule(newRule);
                }}>
                  New Rule
                </Button>
              </Box>

              <List sx={{ p: 0 }}>
                {rules.map(rule => (
                  <ListItem
                    key={rule.id}
                    button
                    selected={selectedRule?.id === rule.id}
                    onClick={() => setSelectedRule(rule)}
                    sx={{
                      borderRadius: '10px', mb: 1, border: '1px solid transparent',
                      borderColor: selectedRule?.id === rule.id ? 'primary.main' : 'transparent',
                      bgcolor: selectedRule?.id === rule.id ? 'action.hover' : 'transparent',
                    }}
                  >
                    <ListItemText
                      primary={<Typography variant="body2" sx={{ fontWeight: 600 }}>{rule.name}</Typography>}
                      secondary={<Typography variant="caption" color="text.secondary">{rule.trigger}</Typography>}
                    />
                    <Chip
                      label={rule.active ? 'Active' : 'Inactive'}
                      size="small"
                      color={rule.active ? 'success' : 'default'}
                      onClick={(e) => { e.stopPropagation(); handleToggleActive(rule.id); }}
                      sx={{ fontSize: '0.65rem', height: 20 }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Rule Editor Card */}
        <Grid size={{ xs: 12, md: 8 }}>
          {selectedRule ? (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Rule Builder</Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button variant="outlined" color="error" startIcon={<Delete />} onClick={() => {
                        const updated = rules.filter(r => r.id !== selectedRule.id);
                        setRules(updated);
                        setSelectedRule(updated[0] || null);
                      }}>
                        Delete Rule
                      </Button>
                    </Box>
                  </Box>

                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Rule Name"
                        value={selectedRule.name}
                        onChange={(e) => {
                          const updated = { ...selectedRule, name: e.target.value };
                          setSelectedRule(updated);
                          setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select
                        fullWidth
                        label="Trigger Event"
                        value={selectedRule.trigger}
                        onChange={(e) => {
                          const updated = { ...selectedRule, trigger: e.target.value };
                          setSelectedRule(updated);
                          setRules(rules.map(r => r.id === selectedRule.id ? updated : r));
                        }}
                      >
                        <MenuItem value="Ticket Created">Ticket Created</MenuItem>
                        <MenuItem value="Ticket Updated">Ticket Updated</MenuItem>
                        <MenuItem value="SLA Elapsed 50%">SLA Elapsed 50%</MenuItem>
                        <MenuItem value="SLA Elapsed 75%">SLA Elapsed 75%</MenuItem>
                        <MenuItem value="Ticket Closed">Ticket Closed</MenuItem>
                      </TextField>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 3 }} />

                  {/* Conditions Section */}
                  <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        IF Conditions (ALL Match)
                      </Typography>
                      <Button size="small" startIcon={<Add />} onClick={handleAddCondition}>
                        Add Condition
                      </Button>
                    </Box>

                    {selectedRule.conditions.map((cond, idx) => (
                      <Grid container spacing={1.5} alignItems="center" key={idx} sx={{ mb: 1.5 }}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Field</InputLabel>
                            <Select label="Field" value={cond.field} onChange={(e) => {
                              const conds = [...selectedRule.conditions];
                              conds[idx] = { ...conds[idx], field: e.target.value };
                              setSelectedRule({ ...selectedRule, conditions: conds });
                            }}>
                              <MenuItem value="Priority">Priority</MenuItem>
                              <MenuItem value="Category">Category</MenuItem>
                              <MenuItem value="Customer Type">Customer Type</MenuItem>
                              <MenuItem value="Branch">Branch</MenuItem>
                              <MenuItem value="Status">Status</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3 }}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Operator</InputLabel>
                            <Select label="Operator" value={cond.operator} onChange={(e) => {
                              const conds = [...selectedRule.conditions];
                              conds[idx] = { ...conds[idx], operator: e.target.value };
                              setSelectedRule({ ...selectedRule, conditions: conds });
                            }}>
                              <MenuItem value="equals">Equals</MenuItem>
                              <MenuItem value="contains">Contains</MenuItem>
                              <MenuItem value="not_equal">Not Equals</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Value"
                            value={cond.value}
                            onChange={(e) => {
                              const conds = [...selectedRule.conditions];
                              conds[idx] = { ...conds[idx], value: e.target.value };
                              setSelectedRule({ ...selectedRule, conditions: conds });
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 1 }} sx={{ textAlign: 'center' }}>
                          <IconButton size="small" color="error" onClick={() => handleDeleteCondition(idx)}>
                            <Delete sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Grid>
                      </Grid>
                    ))}
                  </Box>

                  <Divider sx={{ my: 3 }} />

                  {/* Actions Section */}
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'success.main' }}>
                        THEN Actions
                      </Typography>
                      <Button size="small" startIcon={<Add />} onClick={handleAddAction}>
                        Add Action
                      </Button>
                    </Box>

                    {selectedRule.actions.map((act, idx) => (
                      <Grid container spacing={1.5} alignItems="center" key={idx} sx={{ mb: 1.5 }}>
                        <Grid size={{ xs: 12, sm: 5 }}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Action Type</InputLabel>
                            <Select label="Action Type" value={act.type} onChange={(e) => {
                              const acts = [...selectedRule.actions];
                              acts[idx] = { ...acts[idx], type: e.target.value };
                              setSelectedRule({ ...selectedRule, actions: acts });
                            }}>
                              <MenuItem value="Assign Team">Assign Team</MenuItem>
                              <MenuItem value="Assign Department">Assign Department</MenuItem>
                              <MenuItem value="Send Alert">Send Notification</MenuItem>
                              <MenuItem value="Start SLA Timer">Start SLA Timer</MenuItem>
                              <MenuItem value="Notify Manager">Notify Manager</MenuItem>
                              <MenuItem value="Escalate Level">Escalate Ticket</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Target Value"
                            value={act.value}
                            onChange={(e) => {
                              const acts = [...selectedRule.actions];
                              acts[idx] = { ...acts[idx], value: e.target.value };
                              setSelectedRule({ ...selectedRule, actions: acts });
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 1 }} sx={{ textAlign: 'center' }}>
                          <IconButton size="small" color="error" onClick={() => handleDeleteAction(idx)}>
                            <Delete sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Grid>
                      </Grid>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">Create a rule or select one from the list to start building logic</Typography>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
