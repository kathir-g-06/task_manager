import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, MenuItem, Stack, Box } from '@mui/material';

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

const emptyTask = { title: '', description: '', status: 'pending' };

const TaskForm = ({ open, onClose, onSave, initialTask }) => {
  const [task, setTask] = useState(emptyTask);

  useEffect(() => {
    setTask(initialTask ? { ...initialTask } : emptyTask);
  }, [initialTask, open]);

  const handleChange = (field) => (e) => setTask((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(task);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          border: '1px solid rgba(237,239,243,0.1)',
          backgroundColor: 'rgba(20,26,36,0.95)',
          backdropFilter: 'blur(16px)',
          position: 'relative',
          overflow: 'hidden',
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #F0A868, #E85D75, #8B5FD6, #6C7FF0)',
        }}
      />
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontFamily: '"Space Grotesk", sans-serif', pt: 3 }}>
          {initialTask ? 'Edit task' : 'New task'}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField label="Title" value={task.title} onChange={handleChange('title')} required fullWidth autoFocus />
            <TextField label="Description" value={task.description} onChange={handleChange('description')} fullWidth multiline rows={3} />
            <TextField select label="Status" value={task.status} onChange={handleChange('status')} fullWidth>
              {statusOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} color="inherit">Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TaskForm;