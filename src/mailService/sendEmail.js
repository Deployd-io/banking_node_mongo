const logger = require("../utils/logger");
const transporter = require("./transporter");

module.exports = async function sendEmail(to, subject, message) {
  logger.error(`>>> Entering sendEmail(to=<redacted>,subject=${subject},message=<redacted>)`, { "event.action": "sendEmail", "user.name": String(subject) });
  logger.debug(`<<< Exiting sendEmail(to=<redacted>,subject=${subject},message=<redacted>)`, { "event.action": "sendEmail", "user.name": String(subject) });
  return transporter.sendMail({
    sender: "bankMailer@gmail.com",
    from: "tgodmuna@yahoo.com",
    to: to,
    subject: subject,
    html: message,
    priority: "high",
  });
};
