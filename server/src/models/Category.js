const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, lowercase: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, trim: true },
    displayOrder: { type: Number, required: true, default: 0, min: 0, validate: Number.isInteger },
    isActive: { type: Boolean, required: true, default: true },
  },
  { timestamps: true, collection: 'categories' }
);

categorySchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.models.Category || mongoose.model('Category', categorySchema);
