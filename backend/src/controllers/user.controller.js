const getMe = async (req, res, next) => {
  try {
    // req.user is attached by auth middleware; no DB call needed here
    const { _id, name, email, role, createdAt } = req.user;

    res.status(200).json({
      user: { id: _id, name, email, role, createdAt },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMe };