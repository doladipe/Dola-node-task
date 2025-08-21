const nodemailer = require('nodemailer');

async function send() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const info = await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    subject: 'Hello from Node',
    html: '<h1>Hello Node!!!!</h1><p>Sent via Nodemailer.</p>',
  });

  console.log('Message sent:', info.messageId);
}

send().catch((error) => {
  console.error('Failed to send email:', error);
  process.exit(1);
});
