import mongoose from 'mongoose';

const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    companyInfo: {
      legalName: { type: String, default: 'PROGIX TECHNOLOGIES LLP' },
      phone: { type: String, default: '+91 89532 08952' },
      whatsapp: { type: String, default: '918953208952' },
      email: { type: String, default: 'info@progixtechnology.com' },
      address: {
        type: String,
        default:
          'D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
      },
      hours: { type: String, default: 'Mon – Sat: 10:00 AM – 6:00 PM (Sunday Closed)' },
      mainWebsiteUrl: { type: String, default: 'https://progixtechnology.com/' },
    },
    heroSlides: { type: [mongoose.Schema.Types.Mixed], default: [] },
    marqueeUpdates: [{ text: String, isActive: { type: Boolean, default: true } }],
    trainingCards: { type: [mongoose.Schema.Types.Mixed], default: [] },
    projects: { type: [mongoose.Schema.Types.Mixed], default: [] },
    testimonials: { type: [mongoose.Schema.Types.Mixed], default: [] },
    gallery: { type: [mongoose.Schema.Types.Mixed], default: [] },
    faqs: [{ category: { type: String, default: 'general' }, q: String, a: String }],
    blogs: { type: [mongoose.Schema.Types.Mixed], default: [] },
    socialLinks: {
      twitter: { type: String, default: 'https://twitter.com/progixtechnology' },
      facebook: { type: String, default: 'https://facebook.com/progixtechnology' },
      instagram: { type: String, default: 'https://instagram.com/progixtechnology' },
      linkedin: { type: String, default: 'https://linkedin.com/company/progixtechnology' },
      youtube: { type: String, default: 'https://youtube.com/progixtechnology' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteSetting', siteSettingSchema);
