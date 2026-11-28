const mongoose = require('mongoose');
const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
const AppError = require('../utils/AppError');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const resolveCategory = async (category) => {
  if (!category) return undefined;
  const categoryQuery = mongoose.isValidObjectId(category)
    ? { _id: category, isActive: true }
    : { slug: category, isActive: true };
  const found = await Category.findOne(categoryQuery).select('_id').lean();
  if (!found) throw new AppError('Category not found', 404);
  return found._id;
};

const listPublicMenuItems = async ({ page = 1, limit = 12, search = '', featured, category } = {}) => {
  const categoryId = await resolveCategory(category);
  const filter = { isAvailable: true };
  if (featured !== undefined) filter.isFeatured = featured;
  if (categoryId) filter.category = categoryId;
  if (search) filter.$or = [
    { name: { $regex: escapeRegex(search), $options: 'i' } },
    { description: { $regex: escapeRegex(search), $options: 'i' } },
  ];

  const activeCategoryIds = await Category.distinct('_id', { isActive: true });
  if (categoryId && !activeCategoryIds.some((id) => String(id) === String(categoryId))) {
    return { items: [], pagination: { page, limit, totalItems: 0, totalPages: 0 } };
  }
  filter.category = categoryId ? categoryId : { $in: activeCategoryIds };

  const skip = (page - 1) * limit;
  const [docs, totalItems] = await Promise.all([
    MenuItem.find(filter)
      .populate({ path: 'category', match: { isActive: true }, select: 'name slug' })
      .sort({ displayOrder: 1, name: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    MenuItem.countDocuments(filter),
  ]);
  const items = docs.filter((item) => item.category).map(formatMenuItem);

  return {
    items,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    },
  };
};

const getPublicMenuItem = async (idOrSlug) => {
  const identity = mongoose.isValidObjectId(idOrSlug) ? { _id: idOrSlug } : { slug: idOrSlug };
  const item = await MenuItem.findOne({ ...identity, isAvailable: true })
    .populate({ path: 'category', match: { isActive: true }, select: 'name slug' })
    .lean();
  if (!item || !item.category) throw new AppError('Menu item not found', 404);
  return formatMenuItem(item);
};

const formatMenuItem = (item) => ({
  id: String(item._id),
  name: item.name,
  slug: item.slug,
  description: item.description,
  price: item.price,
  currency: 'LKR',
  category: {
    id: String(item.category._id),
    name: item.category.name,
    slug: item.category.slug,
  },
  imageUrl: item.imageUrl,
  isAvailable: item.isAvailable,
  isFeatured: item.isFeatured,
});

module.exports = { listPublicMenuItems, getPublicMenuItem };
