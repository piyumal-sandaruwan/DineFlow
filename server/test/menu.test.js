const { test } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');

const Category = require('../src/models/Category');
const MenuItem = require('../src/models/MenuItem');
const categoryService = require('../src/services/category.service');
const menuService = require('../src/services/menuItem.service');
const { getCategories } = require('../src/controllers/category.controller');
const { getMenu, getMenuItem } = require('../src/controllers/menu.controller');

const categoryId = new mongoose.Types.ObjectId();
const activeCategory = { _id: categoryId, name: 'Main Course', slug: 'main-course' };

test('category and menu item schemas define required fields, defaults, and indexes', async () => {
  const category = new Category({ name: 'Main', slug: 'main' });
  assert.equal(category.isActive, true);
  assert.equal(category.displayOrder, 0);
  assert.equal(category.name, 'main');
  await category.validate();
  const missingCategory = new Category({});
  await assert.rejects(missingCategory.validate(), (error) => Boolean(error.errors.name && error.errors.slug));

  const item = new MenuItem({ name: 'Soup', slug: 'soup', price: 100, category: categoryId });
  assert.equal(item.isAvailable, true);
  assert.equal(item.isFeatured, false);
  assert.equal(item.displayOrder, 0);
  assert.equal(item.category.toString(), categoryId.toString());
  const invalidPrice = new MenuItem({ name: 'Soup', slug: 'soup', price: 100.5, category: categoryId });
  await assert.rejects(invalidPrice.validate(), (error) => Boolean(error.errors.price));
  assert.ok(Category.schema.indexes().some(([index]) => index.isActive === 1 && index.displayOrder === 1));
  assert.ok(MenuItem.schema.indexes().some(([index]) => index.category === 1 && index.isAvailable === 1));
});

test('public category service returns active categories in display order', async (t) => {
  const originalFind = Category.find;
  const query = { sort(spec) { this.sortSpec = spec; return this; }, lean: async () => [activeCategory] };
  Category.find = (filter) => {
    assert.deepEqual(filter, { isActive: true });
    return query;
  };
  t.after(() => { Category.find = originalFind; });
  assert.deepEqual(await categoryService.listPublicCategories(), [activeCategory]);
  assert.deepEqual(query.sortSpec, { displayOrder: 1, name: 1 });
});

test('public menu service filters unavailable and inactive-category records and paginates', async (t) => {
  const originals = { distinct: Category.distinct, find: MenuItem.find, count: MenuItem.countDocuments };
  Category.distinct = async (field, filter) => {
    assert.equal(field, '_id');
    assert.deepEqual(filter, { isActive: true });
    return [categoryId];
  };
  let seenFilter;
  const item = {
    _id: new mongoose.Types.ObjectId(), name: 'Soup', slug: 'soup', price: 100,
    category: activeCategory, isAvailable: true, isFeatured: true,
  };
  MenuItem.find = (filter) => {
    seenFilter = filter;
    const query = {
      populate() { return this; }, sort() { return this; }, skip(value) { this.skipValue = value; return this; },
      limit(value) { this.limitValue = value; return this; }, lean: async () => [item],
    };
    return query;
  };
  MenuItem.countDocuments = async () => 1;
  t.after(() => { Category.distinct = originals.distinct; MenuItem.find = originals.find; MenuItem.countDocuments = originals.count; });

  const result = await menuService.listPublicMenuItems({ page: 2, limit: 1, search: 'soup', featured: true });
  assert.equal(seenFilter.isAvailable, true);
  assert.equal(seenFilter.isFeatured, true);
  assert.deepEqual(seenFilter.category, { $in: [categoryId] });
  assert.match(seenFilter.$or[0].name.$regex, /soup/i);
  assert.equal(result.items[0].category.slug, 'main-course');
  assert.deepEqual(result.pagination, { page: 2, limit: 1, totalItems: 1, totalPages: 1 });
});

test('public controllers validate query parameters and return API contract envelopes', async (t) => {
  const originalCategories = categoryService.listPublicCategories;
  const originalMenu = menuService.listPublicMenuItems;
  const originalMenuItem = menuService.getPublicMenuItem;
  categoryService.listPublicCategories = async () => [activeCategory];
  menuService.listPublicMenuItems = async (options) => ({ items: [], pagination: { page: options.page, limit: options.limit, totalItems: 0, totalPages: 0 } });
  menuService.getPublicMenuItem = async () => { throw Object.assign(new Error('Menu item not found'), { statusCode: 404 }); };
  t.after(() => {
    categoryService.listPublicCategories = originalCategories;
    menuService.listPublicMenuItems = originalMenu;
    menuService.getPublicMenuItem = originalMenuItem;
  });

  const response = () => ({
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  });
  const categoryResponse = response();
  await getCategories({ query: {} }, categoryResponse);
  assert.equal(categoryResponse.statusCode, 200);
  assert.equal(categoryResponse.body.success, true);
  assert.equal(categoryResponse.body.data[0].slug, 'main-course');

  const menuResponse = response();
  await getMenu({ query: { page: '1', limit: '12', featured: 'true' } }, menuResponse);
  assert.deepEqual(menuResponse.body.data.pagination, { page: 1, limit: 12, totalItems: 0, totalPages: 0 });

  await assert.rejects(getMenu({ query: { page: '0' } }, response()), (error) => error.statusCode === 400);
  await assert.rejects(getMenuItem({ params: { idOrSlug: '../bad' } }, response()), (error) => error.statusCode === 400);
  await assert.rejects(getMenuItem({ params: { idOrSlug: 'missing-item' } }, response()), (error) => error.statusCode === 404);
});
