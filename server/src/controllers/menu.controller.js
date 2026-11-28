const menuItemService = require('../services/menuItem.service');
const { validateMenuQuery, validateIdOrSlug } = require('../validators/menu.validators');

const getMenu = async (req, res) => {
  const options = validateMenuQuery(req.query);
  const data = await menuItemService.listPublicMenuItems(options);
  res.status(200).json({ success: true, message: 'Menu items retrieved', data });
};

const getMenuItem = async (req, res) => {
  const idOrSlug = validateIdOrSlug(req.params.idOrSlug);
  const item = await menuItemService.getPublicMenuItem(idOrSlug);
  res.status(200).json({ success: true, message: 'Menu item retrieved', data: item });
};

module.exports = { getMenu, getMenuItem };
