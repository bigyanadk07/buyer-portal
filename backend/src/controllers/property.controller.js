const Property = require('../models/property.model');

const getProperties = async (req, res, next) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.status(200).json({ count: properties.length, properties });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProperties };