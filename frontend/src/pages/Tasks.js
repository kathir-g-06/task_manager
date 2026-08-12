import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box, Fab, Snackbar, Alert, CircularProgress } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import GradientBackdrop from '../components/GradientBackdrop';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { user, logout } = useAuth();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      setSnackbar({ open: true, message: 'Failed to load tasks', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleOpenNew = () => { setEditingTask(null); setFormOpen(true); };
  const handleOpenEdit = (task) => { setEditingTask(task); setFormOpen(true); };

  const handleSave = async (task) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, task);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
        setSnackbar({ open: true, message: 'Task updated', severity: 'success' });
      } else {
        const { data } = await api.post('/tasks', task);
        setTasks((prev) => [data, ...prev]);
        setSnackbar({ open: true, message: 'Task created', severity: 'success' });
      }
      setFormOpen(false);
    } catch (err) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Save failed', severity: 'error' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setSnackbar({ open: true, message: 'Task deleted', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Delete failed', severity: 'error' });
    }
  };

  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative' }}>
      <GradientBackdrop />
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'transparent', borderBottom: '1px solid rgba(237,239,243,0.08)', position: 'relative', zIndex: 1 }}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '1rem',
              background: 'linear-gradient(135deg, #F0A868, #8B5FD6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            task-manager
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>{user?.name}</Typography>
          <Button color="inherit" onClick={logout} size="small">Logout</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 5, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, mb: 4 }}>
          <Box>
            <Typography variant="h4">Your tasks</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>
              {pendingCount} pending · {inProgressCount} in progress · {doneCount} done
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenNew}>
            New task
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress sx={{ color: 'primary.main' }} />
          </Box>
        ) : (
          <TaskList tasks={tasks} onEdit={handleOpenEdit} onDelete={handleDelete} />
        )}

        <Fab
          color="primary"
          aria-label="add task"
          sx={{ position: 'fixed', bottom: 24, right: 24, display: { sm: 'none' } }}
          onClick={handleOpenNew}
        >
          <AddIcon />
        </Fab>
      </Container>

      <TaskForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} initialTask={editingTask} />

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Tasks;