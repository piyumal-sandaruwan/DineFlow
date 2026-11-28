const express = require('express');
const { getMenu, getMenuItem } = require('../controllers/menu.controller');
const router = express.Router();

router.get('/', getMenu);
router.get('/:idOrSlug', getMenuItem);

module.exports = router;
