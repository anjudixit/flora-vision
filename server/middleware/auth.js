import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // contains id, email
    next();
  } catch (e) { // eslint-disable-line no-unused-vars
    return res.status(401).json({ message: "Invalid token" });
  }
};
