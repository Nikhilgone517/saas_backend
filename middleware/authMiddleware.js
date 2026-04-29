const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  // Get the token from the header (Format: "Bearer <token>")
  const token = req.header('Authorization')?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Attach the user ID from the token to the request object
    req.user = decoded; 
    next(); // Move to the next function (the controller)
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = protect;