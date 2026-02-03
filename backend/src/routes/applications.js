const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { sendAdminNotification, sendUserConfirmation } = require('../services/email');

const schema = Joi.object({
  firstName: Joi.string().max(100).required(),
  lastName: Joi.string().max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(20).required(),
  address: Joi.string().max(200).required(),
  city: Joi.string().max(100).required(),
  state: Joi.string().length(2).required(),
  zip: Joi.string().max(10).required(),
  bankName: Joi.string().max(200).required(),
  consent: Joi.boolean().valid(true).required()
});

router.post('/', async (req, res) => {
  try {
    const { error, value } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const appRecord = await prisma.application.create({ data: {
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email,
      phone: value.phone,
      address: value.address,
      city: value.city,
      state: value.state,
      zip: value.zip,
      bankName: value.bankName,
      consent: true,
      status: 'NEW'
    }});

    // Send emails asynchronously (best-effort)
    sendAdminNotification(appRecord).catch(console.error);
    sendUserConfirmation(appRecord).catch(console.error);

    res.status(201).json({ id: appRecord.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;