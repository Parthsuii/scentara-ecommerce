const { Brand } = require('../models');

exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.findAll();
    res.json({ success: true, data: brands });
  } catch (error) {
    next(error);
  }
};
