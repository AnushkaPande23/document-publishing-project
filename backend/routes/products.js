import express from 'express';
import Product from '../models/Product.js';
import Document from '../models/Document.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const publicList = req.query.public === 'true';
    const query = publicList ? { status: 'Active' } : {};
    const list = await Product.find(query)
      .populate('category', 'name slug')
      .sort({ updatedAt: -1 });
    if (publicList) {
      const withCount = await Promise.all(
        list.map(async (p) => {
          const doc = p.toObject();
          doc.documentCount = await Document.countDocuments({ product: p._id });
          return doc;
        })
      );
      return res.json(withCount);
    }
    const withCount = await Promise.all(
      list.map(async (p) => {
        const doc = p.toObject();
        doc.documentCount = await Document.countDocuments({ product: p._id });
        return doc;
      })
    );
    res.json(withCount);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.use(protect);

router.post('/', async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      organizationName: req.body.organizationName,
      category: req.body.category,
      status: req.body.status || 'Draft',
      summary: req.body.summary || '',
      disclaimer: req.body.disclaimer || '',
    });
    res.status(201).json(await product.populate('category', 'name slug'));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        organizationName: req.body.organizationName,
        category: req.body.category,
        status: req.body.status,
        summary: req.body.summary,
        disclaimer: req.body.disclaimer,
      },
      { new: true }
    ).populate('category', 'name slug');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
