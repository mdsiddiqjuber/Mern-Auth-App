const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization")?.split(" ")[1];
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing", success: false });
  }
  try{
    const decoded = jwt.verify(authHeader, JWT_SECRET);
    req.user = decoded;
    next();
  }catch(error){
    return res.status(401).json({ message: "Invalid token", success: false });
  }
};

module.exports = authMiddleware;