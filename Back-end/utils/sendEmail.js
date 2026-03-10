const nodemailer = require('nodemailer');

const sendEmail = async (email, subject, message) => {
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.MY_EMAIL,
            pass: process.env.MY_PASSWORD
        }
    });

    await transporter.sendMail({
        from: `"Auth App" <${process.env.MY_EMAIL}>`,
        to: email,
        subject: subject,
        text: message
    });

    console.log(`✅ Email sent to ${email}`);
};

module.exports = sendEmail;