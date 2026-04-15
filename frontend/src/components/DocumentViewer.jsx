import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Box, Button, Typography, IconButton, Alert } from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
// Import the legacy worker
import 'pdfjs-dist/legacy/build/pdf.worker.entry';
pdfjs.GlobalWorkerOptions.workerSrc = null; 

export default function DocumentViewer({ fileUrl, isPdf, isSuperseded, originalName }) {
  const [numPages, setNumPages] = useState(null);
  const [page, setPage] = useState(1);
  const [scale, setScale] = useState(1.2);
  const [error, setError] = useState(null);

  const onLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPage(1);
  };

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load document: {error}
      </Alert>
    );
  }

  if (isPdf) {
    return (
      <Box sx={{ mt: 2 }}>
        {(isSuperseded !== undefined) && (
          <Alert
            severity={isSuperseded ? 'warning' : 'success'}
            sx={{ mb: 2 }}
            icon={false}
          >
            {isSuperseded ? '⚠ Superseded version' : '🟢 Current version'}
          </Alert>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 2 }}>
          <IconButton size="small" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
            <NavigateBeforeIcon />
          </IconButton>
          <Typography variant="body2">
            Page {page} of {numPages ?? '-'}
          </Typography>
          <IconButton size="small" onClick={() => setPage((p) => Math.min(numPages || 1, p + 1))} disabled={page >= (numPages || 1)}>
            <NavigateNextIcon />
          </IconButton>
          <IconButton size="small" onClick={() => setScale((s) => Math.min(2.5, s + 0.2))}>
            <ZoomInIcon />
          </IconButton>
          <Typography variant="body2">{Math.round(scale * 100)}%</Typography>
          <IconButton size="small" onClick={() => setScale((s) => Math.max(0.5, s - 0.2))}>
            <ZoomOutIcon />
          </IconButton>
        </Box>
        <Box sx={{ overflow: 'auto', maxHeight: '70vh', border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
          <Document
            file={fileUrl}
            onLoadSuccess={onLoadSuccess}
            onLoadError={(e) => setError(e?.message || 'Load failed')}
            loading={<Typography sx={{ p: 4 }}>Loading PDF…</Typography>}
          >
            <Page pageNumber={page} scale={scale} renderTextLayer />
          </Document>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      {(isSuperseded !== undefined) && (
        <Alert severity={isSuperseded ? 'warning' : 'success'} sx={{ mb: 2 }} icon={false}>
          {isSuperseded ? '⚠ Superseded version' : '🟢 Current version'}
        </Alert>
      )}
      <Box
        component="img"
        src={fileUrl}
        alt={originalName || 'Document'}
        onError={() => setError('Failed to load image')}
        sx={{ maxWidth: '100%', height: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 1 }}
      />
    </Box>
  );
}
