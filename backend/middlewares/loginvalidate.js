const jwt = require('jsonwebtoken')
const SECRET_KEY = '9f8c3a7b2e4d5f6a8b9c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2';

// Middleware to check JWT
function verifyToken(req, res, next) {
    // console.log('cookie', req.cookies)
  const token = req.cookies.token;
  if (!token) return res.status(403).json({ error: "No token" });

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ error: "Invalid token" });
    req.user = decoded;
    next();
  });
}

module.exports = verifyToken
