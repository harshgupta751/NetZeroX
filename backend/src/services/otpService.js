
const twilio = require('twilio');
const config = require('../config/env');
const prisma = require('../config/database');

const client = twilio(config.twilio.accountSid, config.twilio.authToken);

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


const sendOTPviaSMS = async (phone, otp) => {
  try {
    await client.messages.create({
      body: `Your CarbonZero verification code is: ${otp}. Valid for 10 minutes.`,
      from: config.twilio.phoneNumber,
      to: phone,
    });
    return { success: true };
  } catch (error) {
    console.error('Twilio SMS Error:', error);
    return { success: false, error: error.message };
  }
};

const createOTP = async (userId, type) => {
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); 

  await prisma.oTP.create({
    data: {
      userId,
      code,
      type,
      expiresAt,
    },
  });

  return code;
};

const verifyOTP = async (userId, code) => {
  const otp = await prisma.oTP.findFirst({
    where: {
      userId,
      code,
      verified: false,
      expiresAt: { gte: new Date() },
    },
  });

  if (!otp) {
    return { valid: false };
  }

  await prisma.oTP.update({
    where: { id: otp.id },
    data: { verified: true },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { isVerified: true },
  });

  return { valid: true };
};

module.exports = {
  generateOTP,
  sendOTPviaSMS,
  createOTP,
  verifyOTP,
};