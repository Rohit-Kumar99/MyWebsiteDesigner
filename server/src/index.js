import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import Inquiry from './models/Inquiry.js';

const app = express();
const port = process.env.PORT || 5000;
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));

const inquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 6, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Please wait a little before sending another message.' } });

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

app.post('/api/inquiries', inquiryLimiter, async (req, res) => {
  if (req.body?.website) return res.status(201).json({ message: 'Thanks — your note is on its way.' });
  const { name, email, phone = '', business = '', service = '', budget = '', message } = req.body || {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ''));
  if (!String(name || '').trim() || !emailOk || String(message || '').trim().length < 10) {
    return res.status(400).json({ message: 'Please add your name, a valid email, and a message of at least 10 characters.' });
  }
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: 'The inquiry service is not configured yet. Please email info@mywebsitedesigner.us.' });
  try {
    const inquiry = await Inquiry.create({ name, email, phone, business, service, budget, message, source: 'website' });
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: process.env.CONTACT_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO || 'info@mywebsitedesigner.us',
        replyTo: email,
        subject: `New website inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nBusiness: ${business}\nService: ${service}\nBudget: ${budget}\n\n${message}`,
      });
    }
    return res.status(201).json({ message: 'Thanks — your note is on its way.', id: inquiry.id });
  } catch (error) {
    console.error('Inquiry submission failed:', error.message);
    return res.status(500).json({ message: 'We could not send that just now. Please try again or email us directly.' });
  }
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection failed:', error.message));
}

app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
