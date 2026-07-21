import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 588,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || "placeholder",
        pass: process.env.EMAIL_PASS || "placeholder"
      }
    });

    const mailOptions = {
      from: '"Ziva Cosmetics" <no-reply@zivacosmetics.com>',
      to,
      subject,
      text,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    // Silent fail in development to avoid crashing checkout or auth processes
  }
};

export default sendEmail;
