import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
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
import EditIcon from '@mui/icons-material/Edit';
import { api } from '../../api/axios';

const statusColors = { Active: 'success', Inactive: 'default', Draft: 'warning' };

export default function Products() {
  const [list, setList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    organizationName: '',
    category: '',
    status: 'Draft',
    summary: '',
    disclaimer: '',
  });
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (_) {
      setCategories([]);
    }
  };

  const fetchList = async () => {
    try {
      const { data } = await api.get('/products');
      setList(data);
    } catch (_) {
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchList();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setForm({
      name: '',
      organizationName: '',
      category: categories[0]?._id || '',
      status: 'Draft',
      summary: '',
      disclaimer: '',
    });
    setOpen(true);
  };

  const openEdit = (row) => {
    setEditId(row._id);
    setForm({
      name: row.name,
      organizationName: row.organizationName,
      category: row.category?._id || row.category,
      status: row.status || 'Draft',
      summary: row.summary || '',
      disclaimer: row.disclaimer || '',
    });
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.organizationName.trim() || !form.category) return;
    try {
      if (editId) {
        await api.put(`/products/${editId}`, form);
      } else {
        await api.post('/products', form);
      }
      setOpen(false);
      fetchList();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : '-');

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Products
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openAdd} disabled={!categories.length}>
          Add Product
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
                  <Typography variant="body2" color="text.secondary">{row.organizationName}</Typography>
                  <Typography variant="body2">
                    <Box component="span" sx={{ color: `${statusColors[row.status] || 'default'}.main`, fontWeight: 600 }}>
                      {row.status}
                    </Box>
                    {' · '}{row.documentCount ?? 0} docs · Updated {formatDate(row.updatedAt)}
                  </Typography>
                  <Button size="small" startIcon={<EditIcon />} onClick={() => openEdit(row)} sx={{ mt: 1 }}>
                    Edit
                  </Button>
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
                  <TableCell>Organization</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Docs</TableCell>
                  <TableCell>Updated</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={7}>Loading...</TableCell></TableRow>
                ) : (
                  list.map((row) => (
                    <TableRow key={row._id}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.organizationName}</TableCell>
                      <TableCell>{row.category?.name || '-'}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color={`${statusColors[row.status] || 'default'}.main`} fontWeight={600}>
                          {row.status}
                        </Typography>
                      </TableCell>
                      <TableCell>{row.documentCount ?? 0}</TableCell>
                      <TableCell>{formatDate(row.updatedAt)}</TableCell>
                      <TableCell align="right">
                        <Button size="small" startIcon={<EditIcon />} onClick={() => openEdit(row)}>Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editId ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Product name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            sx={{ mt: 1 }}
          />
          <TextField
            fullWidth
            label="Organization name"
            value={form.organizationName}
            onChange={(e) => setForm((f) => ({ ...f, organizationName: e.target.value }))}
            sx={{ mt: 2 }}
          />
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={form.category}
              label="Category"
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {categories.map((c) => (
                <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={form.status}
              label="Status"
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            >
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Summary"
            multiline
            rows={2}
            value={form.summary}
            onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
            sx={{ mt: 2 }}
          />
          <TextField
            fullWidth
            label="Disclaimer"
            multiline
            rows={2}
            value={form.disclaimer}
            onChange={(e) => setForm((f) => ({ ...f, disclaimer: e.target.value }))}
            sx={{ mt: 2 }}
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
