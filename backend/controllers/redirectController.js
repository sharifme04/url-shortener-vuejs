const Link = require('../models/Link');
const Click = require('../models/Click');
const ua = require('useragent');
const geoip = require('geoip-lite');

exports.redirect = async (req, res) => {
  try {
    const { code } = req.params;
    const link = await Link.findOne({ $or: [{ shortCode: code }, { customAlias: code }], isActive: true });
    if (!link) return res.status(404).send('Not found');
    if (link.expiresAt && new Date() > link.expiresAt) return res.status(410).send('Expired');

    // async track
    (async () => {
      try {
        const agent = ua.parse(req.headers['user-agent'] || '');
        const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        const geo = geoip.lookup(ip) || {};
        const click = new Click({
          link: link._id,
          ipAddress: ip,
          country: geo.country,
          city: geo.city,
          device: agent.device.toString(),
          browser: agent.toAgent(),
          os: agent.os.toString(),
          referrer: req.get('Referrer') || req.get('Referer') || '',
          userAgent: req.headers['user-agent'] || ''
        });
        await click.save();
      } catch (e) { console.error('track error', e); }
    })();

    link.clicks = (link.clicks || 0) + 1;
    link.lastClickedAt = new Date();
    await link.save();
    return res.redirect(link.originalUrl);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server error');
  }
};
