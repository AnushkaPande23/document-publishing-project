import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { api } from '../../api/axios';

export default function Categories() {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const fetchList = async () => {
    try {
      const { data } = await api.get('/categories');
      setList(data);
    } catch (_) {
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setName('');
    setOpen(true);
  };

  const openEdit = (row) => {
    setEditId(row._id);
    setName(row.name);
    setOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim()) return;
    try {
      if (editId) {
        await api.put(`/categories/${editId}`, { name: name.trim() });
      } else {
        await api.post('/categories', { name: name.trim() });
      }
      setOpen(false);
      fetchList();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchList();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Categories
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openAdd}>
          Add Category
        </Button>
      </Box>
      <Card>
        {isMobile ? (
          <Box sx={{ p: 2 }}>
            {loading ? (
              <Typography>Loading...</Typography>
            ) : (
              list.map((row) => (
                <Card key={row._id} variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Typography fontWeight={600}>{row.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{row.slug}</Typography>
                  <Box sx={{ mt: 2 }}>
                    <IconButton size="small" onClick={() => openEdit(row)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(row._id)}><DeleteIcon /></IconButton>
                  </Box>
                </Card>
              ))
            )}
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Slug</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={3}>Loading...</TableCell></TableRow>
                ) : (
                  list.map((row) => (
                    <TableRow key={row._id}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.slug}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => openEdit(row)}><EditIcon /></IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(row._id)}><DeleteIcon /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{editId ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
