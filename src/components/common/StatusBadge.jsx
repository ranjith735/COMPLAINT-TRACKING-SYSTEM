import React from 'react';
import { Chip } from '@mui/material';
import { STATUS_COLORS } from '../../utils/constants';

export default function StatusBadge({ status, size = 'small', ...props }) {
  const color = STATUS_COLORS[status] || '#6b7280';

  return (
    <Chip
      label={status}
      size={size}
      sx={{
        bgcolor: `${color}18`,
        color: color,
        fontWeight: 600,
        fontSize: '0.72rem',
        borderRadius: '8px',
        border: `1px solid ${color}30`,
        ...props.sx,
      }}
      {...props}
    />
  );
}
