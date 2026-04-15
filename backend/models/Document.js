import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  documentType: { type: String, required: true, trim: true },
  version: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Superseded'], default: 'Active' },
  file: {
    originalName: String,
    path: String,
    mimeType: String,
    size: Number,
  },
}, { timestamps: true });

documentSchema.index({ product: 1, documentType: 1 });
documentSchema.index({ product: 1, status: 1 });

export default mongoose.model('Document', documentSchema);
