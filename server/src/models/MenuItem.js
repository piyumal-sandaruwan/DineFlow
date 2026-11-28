const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0, validate: Number.isInteger },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    imageUrl: { type: String, trim: true },
    isAvailable: { type: Boolean, required: true, default: true },
    isFeatured: { type: Boolean, required: true, default: false },
    displayOrder: { type: Number, required: true, default: 0, min: 0, validate: Number.isInteger },
  },
  { timestamps: true, collection: 'menuItems' }
);

menuItemSchema.index({ category: 1, isAvailable: 1 });
menuItemSchema.index({ isAvailable: 1, isFeatured: 1 });

module.exports = mongoose.models.MenuItem || mongoose.model('MenuItem', menuItemSchema);
