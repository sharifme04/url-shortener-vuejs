const Click = require('../models/Click');

exports.clicksForLink = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const match = { 'link': require('mongoose').Types.ObjectId(req.params.linkId) };
    // For simplicity: return raw clicks by link id passed in query
    const clicks = await Click.find({ link: req.params.linkId }).sort({ clickedAt: -1 }).limit(100);
    res.json(clicks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
