import jwt from "jsonwebtoken";

const auth = (role = null) => (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) return res.status(401).json({ success: false, message: "No token provided" });

  // Support 'Bearer <token>' or raw token
  if (typeof token === 'string' && token.startsWith('Bearer ')) {
    token = token.split(' ')[1];
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info

    // If a role is specified, check it
    if (role && decoded.role !== role) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export default auth;
