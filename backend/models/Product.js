import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  organizationName: { type: String, required: true, trim: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  status: { type: String, enum: ['Active', 'Inactive', 'Draft'], default: 'Draft' },
  summary: { type: String, default: '' },
  disclaimer: { type: String, default: '' },
}, { timestamps: true });

productSchema.index({ category: 1 });
productSchema.index({ status: 1 });

export default mongoose.model('Product', productSchema);
