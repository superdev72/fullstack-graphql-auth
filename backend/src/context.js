const jwt = require("jsonwebtoken");

const buildContext = ({ req, res, prisma }) => {
  const auth = req.headers.authorization || "";
  let user = null;
  if (auth.startsWith("Bearer ")) {
    const token = auth.slice(7);
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      user = { id: payload.userId, email: payload.email };
    } catch (err) {
      // invalid token
    }
  }
  return { req, res, prisma, user };
};

module.exports = { buildContext };
