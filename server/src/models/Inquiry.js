import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 40 },
  business: { type: String, trim: true, maxlength: 160 },
  service: { type: String, trim: true, maxlength: 80 },
  budget: { type: String, trim: true, maxlength: 80 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  source: { type: String, trim: true, maxlength: 120 },
}, { timestamps: true });

export default mongoose.model('Inquiry', inquirySchema);
