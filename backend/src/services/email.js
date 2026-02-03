const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'localhost',
  port: Number(process.env.SMTP_PORT || 1025),
  secure: false,
  auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
});

async function sendAdminNotification(app) {
  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to: process.env.ADMIN_EMAIL,
    subject: `New Loan Application: ${app.firstName} ${app.lastName}`,
    text: `A new application was submitted:\n\n${JSON.stringify(app, null, 2)}`
  });
}

async function sendUserConfirmation(app) {
  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to: app.email,
    subject: `We received your loan application`,
    text: `Hi ${app.firstName},\n\nThanks — we received your application and will contact you soon.`
  });
}

module.exports = { sendAdminNotification, sendUserConfirmation };
