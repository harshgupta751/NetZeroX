const nodemailer = require('nodemailer');
const config = require('../config/env');

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: false,
  auth: {
    user: config.email.user,
    pass: config.email.password,
  },
});

const sendOTPEmail = async (email, otp) => {
  try {
    await transporter.sendMail({
      from: config.email.from,
      to: email,
      subject: 'Your CarbonZero Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #10b981;">CarbonZero Verification</h2>
          <p>Your verification code is:</p>
          <h1 style="color: #10b981; font-size: 36px; letter-spacing: 5px;">${otp}</h1>
          <p>This code will expire in 10 minutes.</p>
          <p style="color: #666; font-size: 12px;">If you didn't request this code, please ignore this email.</p>
        </div>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error('Email Error:', error);
    return { success: false, error: error.message };
  }
};

const sendOrderConfirmation = async (email, orderDetails) => {
  try {
    await transporter.sendMail({
      from: config.email.from,
      to: email,
      subject: 'Order Confirmation - CarbonZero',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #10b981;">Thank You for Your Order!</h2>
          <p>Order ID: <strong>${orderDetails.id}</strong></p>
          <p>Total: <strong>$${orderDetails.total}</strong></p>
          <p>Your carbon offset credits will be processed shortly.</p>
          <p style="margin-top: 30px;">Together, we're making a difference! 🌱</p>
        </div>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error('Email Error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendOTPEmail,
  sendOrderConfirmation,
};