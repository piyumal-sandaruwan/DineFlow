const Category = require('../models/Category');

const listPublicCategories = ({ activeOnly = true } = {}) => {
  const filter = activeOnly ? { isActive: true } : {};
  return Category.find(filter).sort({ displayOrder: 1, name: 1 }).lean();
};

module.exports = { listPublicCategories };
