const rateLimit = require("express-rate-limit");

// Uses user id if authenticated, else IP fallback with proper IPv6 handling
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    if (req.user?.id) {
      return `user:${req.user.id}`;
    }
    return rateLimit.ipKeyGenerator(req, res);
  }
});

module.exports = limiter;
