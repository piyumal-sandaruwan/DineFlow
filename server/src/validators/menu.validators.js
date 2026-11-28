const AppError = require('../utils/AppError');
const mongoose = require('mongoose');

const fail = (field, message) => {
  throw new AppError('Validation failed', 400, [{ field, message }]);
};

const parseBoolean = (value, field) => {
  if (value === 'true') return true;
  if (value === 'false') return false;
  fail(field, 'Must be true or false');
};

const parsePagination = (query) => {
  const page = query.page === undefined ? 1 : Number(query.page);
  const limit = query.limit === undefined ? 12 : Number(query.limit);
  if (!Number.isInteger(page) || page < 1) fail('page', 'Must be a positive integer');
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) fail('limit', 'Must be an integer between 1 and 100');
  return { page, limit };
};

const validateCategoriesQuery = (query) => {
  const activeOnly = query.activeOnly === undefined ? true : parseBoolean(query.activeOnly, 'activeOnly');
  return { activeOnly };
};

const validateMenuQuery = (query) => {
  const { page, limit } = parsePagination(query);
  const search = query.search === undefined ? '' : String(query.search).trim();
  if (search.length > 100) fail('search', 'Must be 100 characters or fewer');
  const featured = query.featured === undefined ? undefined : parseBoolean(query.featured, 'featured');
  const category = query.category === undefined ? undefined : String(query.category).trim();
  if (category !== undefined && (!category || category.length > 100)) fail('category', 'Must be a valid category ID or slug');
  return { page, limit, search, featured, category };
};

const validateIdOrSlug = (value) => {
  if (!value || value.length > 100 || (mongoose.isValidObjectId(value) === false && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(value))) {
    fail('idOrSlug', 'Must be a valid menu item ID or slug');
  }
  return value;
};

module.exports = { validateCategoriesQuery, validateMenuQuery, validateIdOrSlug };
