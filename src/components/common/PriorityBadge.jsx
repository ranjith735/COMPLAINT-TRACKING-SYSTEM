import React from 'react';
import { Chip } from '@mui/material';
import { FiberManualRecord } from '@mui/icons-material';
import { PRIORITY_COLORS } from '../../utils/constants';

export default function PriorityBadge({ priority, size = 'small', showDot = true, ...props }) {
  const color = PRIORITY_COLORS[priority] || '#6b7280';

  return (
    <Chip
      icon={showDot ? <FiberManualRecord sx={{ fontSize: '8px !important', color: `${color} !important` }} /> : undefined}
      label={priority}
      size={size}
      sx={{
        bgcolor: `${color}14`,
        color: color,
        fontWeight: 600,
        fontSize: '0.72rem',
        borderRadius: '8px',
        border: `1px solid ${color}25`,
        '& .MuiChip-icon': { ml: '6px' },
        ...props.sx,
      }}
      {...props}
    />
  );
}
