import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import Document from '../models/Document.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const productId = req.query.product;
    const list = productId
      ? await Document.find({ product: productId }).populate('product', 'name').sort({ documentType: 1, version: -1 })
      : await Document.find().populate('product', 'name').sort({ updatedAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id/file', async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc || !doc.file?.path) return res.status(404).json({ message: 'File not found' });
    const uploadPath = process.env.UPLOAD_PATH || path.join(__dirname, '..', 'uploads');
    res.sendFile(path.resolve(uploadPath, doc.file.path));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.use(protect);

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const { product, documentType, version } = req.body;
    if (!product || !documentType || !version) {
      return res.status(400).json({ message: 'product, documentType and version required' });
    }
    await Document.updateMany(
      { product, documentType, status: 'Active' },
      { status: 'Superseded' }
    );
    const doc = await Document.create({
      product,
      documentType,
      version,
      status: 'Active',
      file: {
        originalName: req.file.originalname,
        path: req.file.filename,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
    });
    res.status(201).json(await doc.populate('product', 'name'));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const doc = await Document.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Document not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
