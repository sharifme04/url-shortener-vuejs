const { validationResult } = require('express-validator');
const { customAlphabet } = require('nanoid');
const Link = require('../models/Link');

const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nano = customAlphabet(alphabet, 7);

async function createUniqueCode() {
  let code;
  let exists = true;
  while (exists) {
    code = nano();
    exists = await Link.findOne({ shortCode: code });
  }
  return code;
}

exports.createLink = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { originalUrl, customAlias, title, expiresAt } = req.body;
    if (customAlias) {
      const exists = await Link.findOne({ customAlias });
      if (exists) return res.status(400).json({ msg: 'Alias already in use' });
    }
    const shortCode = customAlias || await createUniqueCode();
    const link = new Link({ shortCode, originalUrl, customAlias: customAlias || undefined, user: req.user?.id, title, expiresAt });
    await link.save();
    res.json(link);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.listLinks = async (req, res) => {
  try {
    const links = await Link.find({ user: req.user?.id }).sort({ createdAt: -1 });
    res.json(links);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);
    if (!link) return res.status(404).json({ msg: 'Not found' });
    res.json(link);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteLink = async (req, res) => {
  try {
    const link = await Link.findOneAndDelete({ _id: req.params.id, user: req.user?.id });
    if (!link) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
