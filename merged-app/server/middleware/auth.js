const jwt = require("jsonwebtoken");

/**
 * Expects an existing login/auth flow elsewhere in the app that issues a
 * JWT signed with process.env.JWT_SECRET, containing at least the user id.
 *
 * If your existing auth middleware already does this (likely, since you
 * said auth exists elsewhere), just import THAT middleware in
 * routes/bookingRoutes.js instead of this file, as long as it sets
 * req.user.id the same way.
 *
 * --- TEMPORARY DEV BYPASS ---
 * Set SKIP_AUTH=true in your .env to skip real token verification and
 * use a fake logged-in user instead. This lets you test/demo the booking
 * flow before the real login/auth module is wired up. Remove or set
 * SKIP_AUTH=false once real auth is ready — no other code changes needed.
 */
function verifyToken(req, res, next) {
  if (process.env.SKIP_AUTH === "true") {
    req.user = { id: "000000000000000000000001" }; // fake but valid-looking ObjectId string
    return next();
  }

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Adjust field name below to match whatever your login route puts in the payload
    req.user = { id: decoded.id || decoded._id || decoded.userId };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = verifyToken;