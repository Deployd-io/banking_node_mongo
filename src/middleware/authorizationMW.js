const logger = require("../utils/logger");
const jwt = require("jsonwebtoken");
module.exports = function authorisationMW(req, res, next) {
  logger.error(`>>> Entering authorisationMW(req=${req},res=${res},next=${next})`, { "event.action": "authorisationMW" });
  try {
    const token = req.header("x-auth-token");
    logger.warn(`authorisationMW(req=${req},res=${res},next=${next}): token → <redacted>`, { "event.action": "authorisationMW" });

    if (!token) return res.status(401).send("unauthorised,provide access token");

    const validToken = jwt.verify(token, process.env.secretKey);
    logger.debug(`authorisationMW(req=${req},res=${res},next=${next}): validToken → <redacted>`, { "event.action": "authorisationMW" });

    if (!validToken) return res.status(401).send("invalid token");
    logger.debug(`<<< Exiting authorisationMW(req=${req},res=${res},next=${next})`, { "event.action": "authorisationMW" });
    req.user = jwt.decode(token);
    next();
  } catch (err) {
    console.log(err);
    next(err);
  }
};
