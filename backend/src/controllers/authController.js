const jwt = require('jsonwebtoken');
const prisma = require('../config/database');
const config = require('../config/env');
const otpService = require('../services/otpService');
const emailService = require('../services/emailService');

exports.sendOTP = async (req, res) => {
  try {
    const { mode, credential } = req.body;

    if (!credential || !mode) {
      return res.status(400).json({ error: 'mode and credentials are required' });
    }
    let user=null;
    if(mode=='phone'){
     user = await prisma.user.findUnique({ where: { phone: credential } });
    }else{
       user = await prisma.user.findUnique({ where: { email: credential } });
    }

    if (!user) {
      if(mode=='phone'){
          user = await prisma.user.create({ data: { phone: credential } });
      }else{
      user = await prisma.user.create({ data: { email: credential } });
      }
    }
    
    const otp = await otpService.createOTP(user.id, mode);
    if(mode=='phone'){
      await otpService.sendOTPviaSMS(credential, otp);
    }else{
    await emailService.sendOTPEmail(credential, otp);
    }
    res.json({ message: 'OTP sent successfully', userId: user.id });
  } catch (error) {
    console.error('Send OTP Error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    if (!userId || !otp) {
      return res.status(400).json({ error: 'User ID and OTP are required' });
    }

    const result = await otpService.verifyOTP(userId, otp);

    if (!result.valid) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    const token = jwt.sign({ userId: user.id }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    res.json({ message: 'OTP verified successfully', token, user });
  } catch (error) {
    console.error('Verify OTP Error:', error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, email: true, name: true, phone: true, isVerified: true },
    });

    res.json({ user });
  } catch (error) {
    console.error('Get User Error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
};
