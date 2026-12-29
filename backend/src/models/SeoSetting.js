import mongoose from 'mongoose';
import { SEO_SCHEMA_TYPES } from '../services/seoRules.js';

const pageSeoOverrideSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
      trim: true,
      maxlength: 240,
    },
    label: { type: String, trim: true, default: '', maxlength: 120 },
    metaTitle: { type: String, trim: true, default: '', maxlength: 160 },
    metaDescription: { type: String, trim: true, default: '', maxlength: 320 },
    focusKeyword: { type: String, trim: true, default: '', maxlength: 120 },
    secondaryKeywords: { type: [String], default: [] },
    canonicalUrl: { type: String, trim: true, default: '', maxlength: 500 },
    ogTitle: { type: String, trim: true, default: '', maxlength: 160 },
    ogDescription: { type: String, trim: true, default: '', maxlength: 320 },
    ogImageUrl: { type: String, trim: true, default: '', maxlength: 1000 },
    twitterTitle: { type: String, trim: true, default: '', maxlength: 160 },
    twitterDescription: { type: String, trim: true, default: '', maxlength: 320 },
    twitterImageUrl: { type: String, trim: true, default: '', maxlength: 1000 },
    schemaType: {
      type: String,
      enum: SEO_SCHEMA_TYPES,
      default: 'WebPage',
    },
    noIndex: { type: Boolean, default: false },
    noFollow: { type: Boolean, default: false },
  },
  { _id: false }
);

const seoSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'default',
      unique: true,
      immutable: true,
    },
    siteName: { type: String, trim: true, default: 'Ujjain Puja', maxlength: 100 },
    siteUrl: { type: String, trim: true, default: '', maxlength: 300 },
    defaultTitleSuffix: { type: String, trim: true, default: 'Ujjain Puja', maxlength: 80 },
    defaultDescription: {
      type: String,
      trim: true,
      default:
        'Explore traditional Vedic pujas, Janam Kundli making, local sightseeing taxi requests, and long-distance cab booking in Ujjain, Madhya Pradesh.',
      maxlength: 320,
    },
    defaultOgImage: { type: String, trim: true, default: '', maxlength: 1000 },
    twitterHandle: { type: String, trim: true, default: '', maxlength: 60 },
    locale: { type: String, trim: true, default: 'en_IN', maxlength: 20 },
    contactPhone: { type: String, trim: true, default: '', maxlength: 40 },
    contactEmail: { type: String, trim: true, default: '', maxlength: 120 },
    verifiedStreetAddress: { type: String, trim: true, default: '', maxlength: 240 },
    verifiedPostalCode: { type: String, trim: true, default: '', maxlength: 20 },
    serviceAreas: {
      type: [String],
      default: ['Ujjain', 'Indore', 'Nalkheda', 'Omkareshwar'],
    },
    robotsTxtExtra: { type: String, trim: true, default: '', maxlength: 2000 },
    llmsTxtIntro: { type: String, trim: true, default: '', maxlength: 1000 },
    pageOverrides: { type: [pageSeoOverrideSchema], default: [] },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', default: null },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const SeoSetting = mongoose.model('SeoSetting', seoSettingSchema);
