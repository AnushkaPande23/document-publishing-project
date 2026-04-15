import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Skeleton,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { api } from '../../api/axios';

const statusColors = { Active: 'success', Inactive: 'default', Draft: 'warning' };

export default function ProductList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/products?public=true');
        setList(data);
      } catch (_) {
        setList([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : '-');

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          py: 3,
          px: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" fontWeight={700} color="primary">
            Product Documentation
          </Typography>
          <Typography component={Link} to="/admin/login" variant="body2" color="text.secondary" sx={{ textDecoration: 'none' }}>
            Admin
          </Typography>
        </Box>
      </Box>
      <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
          Products
        </Typography>
        {loading ? (
          <Grid container spacing={2}>
            {[1, 2, 3].map((i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card><CardContent><Skeleton variant="rectangular" height={120} /></CardContent></Card>
              </Grid>
            ))}
          </Grid>
        ) : list.length === 0 ? (
          <Typography color="text.secondary">No active products yet.</Typography>
        ) : (
          <Grid container spacing={2}>
            {list.map((row) => (
              <Grid item xs={12} sm={6} md={4} key={row._id}>
                <Card
                  component={Link}
                  to={`/products/${row._id}`}
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'block',
                    height: '100%',
                    transition: 'box-shadow 0.2s',
                    '&:hover': { boxShadow: 4 },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {row.name}
                    </Typography>
                    <Chip
                      size="small"
                      label={row.status}
                      color={statusColors[row.status] || 'default'}
                      sx={{ mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {row.category?.name} · Updated {formatDate(row.updatedAt)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {row.documentCount ?? 0} document(s)
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
}
