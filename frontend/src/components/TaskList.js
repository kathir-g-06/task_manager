import React from 'react';
import { Card, Typography, IconButton, Grid, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const statusMeta = {
  pending: { label: 'Pending', gradient: 'linear-gradient(135deg, #F0A868, #E85D75)' },
  'in-progress': { label: 'In progress', gradient: 'linear-gradient(135deg, #6C7FF0, #8B5FD6)' },
  done: { label: 'Done', gradient: 'linear-gradient(135deg, #4FD1A5, #38B584)' },
};

const timeAgo = (dateStr) => {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

const EmptyIllustration = () => (
  <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
    <ellipse cx="70" cy="105" rx="50" ry="8" fill="rgba(237,239,243,0.05)" />
    <rect x="35" y="25" width="70" height="60" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(237,239,243,0.15)" />
    <line x1="48" y1="42" x2="92" y2="42" stroke="url(#g1)" strokeWidth="3" strokeLinecap="round" />
    <line x1="48" y1="56" x2="80" y2="56" stroke="rgba(237,239,243,0.15)" strokeWidth="3" strokeLinecap="round" />
    <line x1="48" y1="70" x2="86" y2="70" stroke="rgba(237,239,243,0.15)" strokeWidth="3" strokeLinecap="round" />
    <defs>
      <linearGradient id="g1" x1="48" y1="0" x2="92" y2="0">
        <stop stopColor="#F0A868" />
        <stop offset="1" stopColor="#E85D75" />
      </linearGradient>
    </defs>
  </svg>
);

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <EmptyIllustration />
        <Typography variant="h6" sx={{ mt: 2 }}>No tasks yet</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Click "New task" to add your first one
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2.5}>
      {tasks.map((task) => {
        const meta = statusMeta[task.status];
        return (
          <Grid item xs={12} sm={6} md={4} key={task._id}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: '16px',
                p: '1.5px',
                background: 'rgba(237,239,243,0.08)',
                transition: 'background 0.25s ease',
                '&:hover': { background: meta.gradient },
              }}
            >
              <Card
                sx={{
                  borderRadius: '14.5px',
                  border: 'none',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ p: 2.5, flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.2 }}>
                    <Typography variant="h6" sx={{ fontSize: '1.05rem', pr: 1 }}>
                      {task.title}
                    </Typography>
                    <Box
                      sx={{
                        flexShrink: 0,
                        px: 1.2,
                        py: 0.4,
                        borderRadius: '999px',
                        background: meta.gradient,
                      }}
                    >
                      <Typography variant="caption" sx={{ color: '#0B0F17', fontWeight: 700, fontSize: '0.68rem' }}>
                        {meta.label}
                      </Typography>
                    </Box>
                  </Box>
                  {task.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                      {task.description}
                    </Typography>
                  )}
                  <Typography variant="caption" sx={{ fontFamily: '"JetBrains Mono", monospace', color: 'text.secondary', opacity: 0.7 }}>
                    {timeAgo(task.updatedAt || task.createdAt)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 1.5, pb: 1, borderTop: '1px solid rgba(237,239,243,0.06)', pt: 1 }}>
                  <IconButton size="small" onClick={() => onEdit(task)} aria-label="edit task">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => onDelete(task._id)} aria-label="delete task">
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Card>
            </Box>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default TaskList;