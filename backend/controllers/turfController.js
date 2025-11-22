const Turf = require('../models/turf');

exports.createTurf = async (req, res) => {
  if (req.userRole !== 'owner' && req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { name, location, description, price_per_hour, amenities, images } = req.body;

  try {
    const turf = await Turf.create({
      owner_id: req.userId,
      name,
      location,
      description,
      price_per_hour,
      amenities,
      images,
    });
    res.status(201).json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.getTurfs = async (req, res) => {
  try {
    const turfs = await Turf.findAll();
    res.status(200).json(turfs);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.getTurfById = async (req, res) => {
  const { id } = req.params;

  try {
    const turf = await Turf.findByPk(id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.status(200).json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.updateTurf = async (req, res) => {
  if (req.userRole !== 'owner' && req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { id } = req.params;
  const { name, location, description, price_per_hour, amenities, images } = req.body;

  try {
    const turf = await Turf.findByPk(id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }

    if (req.userRole === 'owner' && turf.owner_id !== req.userId) {
      return res.status(403).json({ message: 'You do not own this turf' });
    }

    turf.name = name;
    turf.location = location;
    turf.description = description;
    turf.price_per_hour = price_per_hour;
    turf.amenities = amenities;
    turf.images = images;

    await turf.save();
    res.status(200).json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.deleteTurf = async (req, res) => {
  if (req.userRole !== 'owner' && req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { id } = req.params;

  try {
    const turf = await Turf.findByPk(id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }

    if (req.userRole === 'owner' && turf.owner_id !== req.userId) {
      return res.status(403).json({ message: 'You do not own this turf' });
    }

    await turf.destroy();
    res.status(200).json({ message: 'Turf deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};
