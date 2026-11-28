const categoryService = require('../services/category.service');
const { validateCategoriesQuery } = require('../validators/menu.validators');

const getCategories = async (req, res) => {
  const options = validateCategoriesQuery(req.query);
  const categories = await categoryService.listPublicCategories(options);
  res.status(200).json({ success: true, message: 'Categories retrieved', data: categories.map((category) => ({
    id: String(category._id),
    name: category.name,
    slug: category.slug,
    description: category.description,
    displayOrder: category.displayOrder,
    isActive: category.isActive,
  })) });
};

module.exports = { getCategories };
