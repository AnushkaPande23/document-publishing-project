import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  Skeleton,
  Typography,
} from '@mui/material';
import { api } from '../../api/axios';
import DocumentViewer from '../../components/DocumentViewer';

const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || '';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch product and documents whenever the URL id changes
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [prodRes, docRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/documents?product=${id}`),
        ]);

        setProduct(prodRes.data);
        setDocuments(docRes.data);

        // Auto-select first active document or first available
        if (docRes.data.length) {
          setSelectedDoc(
            docRes.data.find((d) => d.status === 'Active') || docRes.data[0]
          );
        } else {
          setSelectedDoc(null);
        }
      } catch (_) {
        setProduct(null);
        setDocuments([]);
        setSelectedDoc(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const formatDate = (d) => (d ? new Date(d).toLocaleString() : '-');
  const statusColors = { Active: 'success', Inactive: 'default', Draft: 'warning' };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 3 }}>
        <Skeleton variant="text" width={300} height={40} />
        <Skeleton variant="text" width={200} height={24} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Product not found.</Typography>
        <Typography component={Link} to="/products" sx={{ display: 'block', mt: 2 }}>
          Back to products
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          py: 2,
          px: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography
            component={Link}
            to="/products"
            variant="body2"
            color="primary"
            sx={{ textDecoration: 'none', display: 'block', mb: 1 }}
          >
            ← Back to products
          </Typography>
          <Typography variant="h5" fontWeight={700}>
            {product.name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {product.organizationName}
          </Typography>
          <Chip
            label={product.status}
            color={statusColors[product.status] || 'default'}
            size="small"
            sx={{ mt: 1 }}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Last updated: {formatDate(product.updatedAt)}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
        {product.disclaimer && (
          <Alert severity="info" sx={{ mb: 3 }} icon={false}>
            <Typography variant="body2">{product.disclaimer}</Typography>
          </Alert>
        )}

        {/* Product Summary */}
        <Typography variant="h6" fontWeight={600} sx={{ mt: 3, mb: 1 }}>
          Summary
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {product.summary || 'No summary provided.'}
        </Typography>

        {/* Documents */}
        <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
          Documents
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Document List */}
          <Card sx={{ minWidth: { md: 280 }, maxHeight: 400, overflow: 'auto' }}>
            <List dense>
              {documents.map((doc) => (
                <ListItemButton
                  key={doc._id}
                  selected={selectedDoc?._id === doc._id}
                  onClick={() => setSelectedDoc(doc)}
                >
                  <ListItemText
                    primary={`${doc.documentType} · v${doc.version}`}
                    secondary={doc.status}
                  />
                </ListItemButton>
              ))}
            </List>
            {documents.length === 0 && (
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  No documents uploaded yet.
                </Typography>
              </CardContent>
            )}
          </Card>

          {/* Document Viewer */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {selectedDoc ? (
              <>
                <Typography variant="subtitle2" color="text.secondary">
                  {selectedDoc.documentType} · Version {selectedDoc.version}
                </Typography>
                <DocumentViewer
                  key={selectedDoc._id} // Forces React to remount on document change
                  fileUrl={
                    selectedDoc?.file?.path
                      ? `${baseUrl}/api/documents/${selectedDoc._id}/file?ts=${Date.now()}`
                      : null
                  }
                  isPdf={selectedDoc?.file?.mimeType === 'application/pdf'}
                  isSuperseded={selectedDoc.status === 'Superseded'}
                  originalName={selectedDoc.file?.originalName}
                />
              </>
            ) : (
              <Typography color="text.secondary">Select a document to view.</Typography>
            )}
          </Box>
        </Box>

        {/* Footer */}
        <Box
          component="footer"
          sx={{
            mt: 4,
            pt: 3,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            This information is provided for transparency. Documents are read-only; no download or edit. For official records, contact the organization.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}