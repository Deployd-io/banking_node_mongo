const logger = require("./logger");
/**
 * Generates a JSON Web Token (JWT) with the provided payload, secret key, and expiration time.
 *
 * @param {Object} payload - The data to be encoded in the JWT.
 * @param {string} secretKey - The secret key used to sign the JWT.
 * @param {string} time - The expiration time for the JWT, in a format accepted by `jsonwebtoken.sign()`.
 * @returns {string} The generated JWT.
 */
module.exports = function TokenGen(payload, secretKey, time) {
  logger.error(`>>> Entering TokenGen(payload=${payload},secretKey=<redacted>,time=${time})`, { "event.action": "TokenGen", "logrite.time": time });
  const jwt = require("jsonwebtoken");

  logger.debug(`TokenGen(payload=${payload},secretKey=<redacted>,time=${time}): jwt → <redacted>`, { "event.action": "TokenGen", "logrite.time": time });
  const token = jwt.sign(payload, secretKey, { expiresIn: time });
  logger.warn(`TokenGen(payload=${payload},secretKey=<redacted>,time=${time}): token → <redacted>`, { "event.action": "TokenGen", "logrite.time": time });

  logger.debug(`<<< Exiting TokenGen(payload=${payload},secretKey=<redacted>,time=${time})`, { "event.action": "TokenGen", "logrite.time": time });
  return token;
};
