import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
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
import UploadIcon from '@mui/icons-material/Upload';
import { api } from '../../api/axios';

export default function Documents() {
  const [list, setList] = useState([]);
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(''); // '' = All
  const [documentType, setDocumentType] = useState('');
  const [version, setVersion] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (_) {
      setProducts([]);
    }
  };

  const fetchList = async () => {
    try {
      const url = product ? `/documents?product=${product}` : '/documents';
      const { data } = await api.get(url);
      setList(data);
    } catch (_) {
      setList([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setLoading(true);
    fetchList();
  }, [product]);

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !product || !documentType.trim() || !version.trim()) {
      alert('Select product, document type, version and file.');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('product', product);
      fd.append('documentType', documentType.trim());
      fd.append('version', version.trim());
      await api.post('/documents/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFile(null);
      setDocumentType('');
      setVersion('');
      fetchList();
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleString() : '-');

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
        Documents
      </Typography>
      <Card sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Upload PDF or image. Same product + document type: previous Active → Superseded; new one becomes Active.
        </Typography>
        <Box
          component="form"
          onSubmit={handleUpload}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            alignItems: 'flex-end',
          }}
        >
          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel>Product</InputLabel>
            <Select
              value={product}
              label="Product"
              onChange={(e) => setProduct(e.target.value)}
            >
              {products.map((p) => (
                <MenuItem key={p._id} value={p._id}>{p.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Document type"
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            placeholder="e.g. Fact Sheet"
            sx={{ minWidth: 140 }}
          />
          <TextField
            label="Version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            placeholder="e.g. 1.0"
            sx={{ minWidth: 100 }}
          />
          <Button variant="outlined" component="label">
            Choose file
            <input type="file" hidden accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0])} />
          </Button>
          {file && <Typography variant="body2">{file.name}</Typography>}
          <Button type="submit" variant="contained" startIcon={<UploadIcon />} disabled={uploading}>
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
        </Box>
      </Card>
      <Card>
        <Box sx={{ p: 2 }}>
          <FormControl size="small" sx={{ minWidth: 200, mb: 2 }}>
            <InputLabel>Filter by product</InputLabel>
            <Select
              value={product}
              label="Filter by product"
              onChange={(e) => setProduct(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              {products.map((p) => (
                <MenuItem key={p._id} value={p._id}>{p.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        {isMobile ? (
          <Box sx={{ p: 2 }}>
            {loading ? (
              <Typography>Loading...</Typography>
            ) : (
              list.map((row) => (
                <Card key={row._id} variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Typography fontWeight={600}>{row.file?.originalName || 'File'}</Typography>
                  <Typography variant="body2">{row.product?.name} · {row.documentType} v{row.version}</Typography>
                  <Typography variant="body2" color={row.status === 'Active' ? 'success.main' : 'text.secondary'}>
                    {row.status} · {formatDate(row.updatedAt)}
                  </Typography>
                </Card>
              ))
            )}
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>File</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Version</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Updated</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6}>Loading...</TableCell></TableRow>
                ) : (
                  list.map((row) => (
                    <TableRow key={row._id}>
                      <TableCell>{row.file?.originalName || '-'}</TableCell>
                      <TableCell>{row.product?.name || '-'}</TableCell>
                      <TableCell>{row.documentType}</TableCell>
                      <TableCell>{row.version}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color={row.status === 'Active' ? 'success.main' : 'text.secondary'}>
                          {row.status}
                        </Typography>
                      </TableCell>
                      <TableCell>{formatDate(row.updatedAt)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );
}
