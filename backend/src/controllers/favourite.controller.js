const Favourite = require('../models/favourite.model');
const Property = require('../models/property.model');

const getFavourites = async (req, res, next) => {
  try {
    // userId is always sourced from the verified JWT — never from request params
    const favourites = await Favourite.find({ userId: req.user._id })
      .populate('propertyId', 'title location price type bedrooms bathrooms description')
      .sort({ createdAt: -1 });

    res.status(200).json({ count: favourites.length, favourites });
  } catch (err) {
    next(err);
  }
};

const addFavourite = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    const favourite = await Favourite.create({
      userId: req.user._id,
      propertyId,
    });

    await favourite.populate('propertyId', 'title location price type bedrooms bathrooms');

    res.status(201).json({ message: 'Property added to favourites', favourite });
  } catch (err) {
    // Duplicate compound index violation — user already favourited this property
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Property is already in your favourites' });
    }
    next(err);
  }
};

const removeFavourite = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    // Filter by both userId and propertyId to ensure users can only remove their own favourites
    const result = await Favourite.findOneAndDelete({
      userId: req.user._id,
      propertyId,
    });

    if (!result) {
      // Return 200 for idempotent DELETE — the desired state (not favourited) already holds
      return res.status(200).json({ message: 'Property was not in favourites' });
    }

    res.status(200).json({ message: 'Property removed from favourites' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite };