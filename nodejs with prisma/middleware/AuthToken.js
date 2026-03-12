const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.AuthenticationFilter = (requiredRoles = []) => {
  return (req, res, next) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ error: "Access denied" });
    try {
      console.log("#######################");
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      //   console.log(decoded);
      req.user = decoded;
      if (requiredRoles.length > 0) {
        const userRole = decoded.role;
        if (!requiredRoles.includes(userRole)) {
          return res
            .status(403)
            .json({ error: "Forbidden: insufficient role" });
        }
      }
      next();
    } catch (error) {
      res.json({ Access: error.message });
    }
  };
};
// exports.authorizeRoles = (...allowedRoles) => {
//   return (req, res, next) => {
//     const userRole = req.user.role; // decoded from JWT
//     if (!allowedRoles.includes(userRole)) {
//       return res.status(403).json({ error: "Access denied" });
//     }
//     next();
//   };
// };
