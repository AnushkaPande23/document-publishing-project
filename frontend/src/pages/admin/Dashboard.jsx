import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Skeleton } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import DescriptionIcon from '@mui/icons-material/Description';
import { api } from '../../api/axios';

const StatCard = ({ title, value, icon, loading }) => (
  <Card>
    <CardContent>
      {loading ? (
        <Skeleton variant="rectangular" height={60} />
      ) : (
        <>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography color="text.secondary">{title}</Typography>
            {icon}
          </Box>
          <Typography variant="h4" fontWeight={700}>
            {value}
          </Typography>
        </>
      )}
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const [stats, setStats] = useState({ categories: 0, products: 0, documents: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [cat, prod, doc] = await Promise.all([
          api.get('/categories'),
          api.get('/products'),
          api.get('/documents'),
        ]);
        setStats({
          categories: cat.data.length,
          products: prod.data.length,
          documents: doc.data.length,
        });
      } catch (_) {
        setStats({ categories: 0, products: 0, documents: 0 });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h5" fontWeight={700}>
          Dashboard
        </Typography>
        <Typography color="text.secondary">Overview of your portal</Typography>
      </Grid>
      <Grid item xs={12} sm={4}>
        <StatCard
          title="Categories"
          value={stats.categories}
          icon={<CategoryIcon color="primary" sx={{ fontSize: 40 }} />}
          loading={loading}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <StatCard
          title="Products"
          value={stats.products}
          icon={<InventoryIcon color="primary" sx={{ fontSize: 40 }} />}
          loading={loading}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <StatCard
          title="Documents"
          value={stats.documents}
          icon={<DescriptionIcon color="primary" sx={{ fontSize: 40 }} />}
          loading={loading}
        />
      </Grid>
    </Grid>
  );
}
