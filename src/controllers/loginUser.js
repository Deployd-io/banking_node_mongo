const logger = require("../utils/logger");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const _ = require("lodash");
const Account = require("../models/accountModel");
const tokenGen = require("../utils/tokenGen");
async function authController(body) {
  logger.error(`>>> Entering authController(body=${body})`, { "event.action": "authController" });
  const userData = _.pick(body, ["email", "password"]);

  logger.debug(`authController(body=${body}): userData → ${userData}`, { "event.action": "authController" });
  const __log_start = Date.now();

  let user = await User.findOne({ email: userData.email }).select('-createdAt -updatedAt -deleteAccount')

  logger.debug(`authController(body=${body}): user → <redacted>`, { "event.action": "authController" });
  logger.info(`authController(body)=${body}: find operation took ${Date.now() - __log_start} ms`, { "event.action": "authController", "event.category": "database" });
  if (!user) {
    console.log("User not found");
    return "User not found";
  }

  //get the associated user account
  const id = user._id;
  logger.debug(`authController(body=${body}): id → ${id}`, { "event.action": "authController" });
  const accountDetails = await Account.findOne({ owner: id }).select("-createdAt -updatedAt -timestamps");
  logger.debug(`authController(body=${body}): accountDetails → ${accountDetails}`, { "event.action": "authController" });

  const decodedPassword = await bcrypt.compare(userData.password, user.password);
  logger.debug(`authController(body=${body}): decodedPassword → <redacted>`, { "event.action": "authController" });

  if (!decodedPassword) {
    console.log("Password mismatch");
    return null;
  }

  const token = tokenGen(
    _.pick(user, ["name", "email", "gender", "dateOfBirth", "address", "_id"]),
    // @ts-ignore
    process.env.secretKey,
    "20min"
  );

  logger.warn(`authController(body=${body}): token → <redacted>`, { "event.action": "authController" });
  console.log("Authentication successful");
  logger.debug(`<<< Exiting authController(body=${body})`, { "event.action": "authController" });
  return { user, token, accountDetails };
}

module.exports = authController;
