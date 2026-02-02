const { verifyJwt } = require("../utils/generateJwt");

async function verifyUser(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please sign in",
      });
    }

    const token = authHeader.split(" ")[1];

    const user = await verifyJwt(token);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Please sign in",
      });
    }

    req.user = user._id;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = verifyUser;
