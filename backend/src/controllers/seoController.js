import mongoose from 'mongoose';
import { SlugRedirect } from '../models/SlugRedirect.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { badRequest, notFound } from '../utils/ApiError.js';
import { sanitizePlainText } from '../utils/htmlSanitizer.js';
import { isValidSafeSeoUrl, normalizeBaseUrl } from '../services/seoRules.js';
import {
  generateBlogRssXml,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  getOrCreateSeoSettings,
  getPublicSeoBundle,
  resolveSlugRedirect,
  runAdminSeoAudit,
  sanitizeSeoOverrideInput,
} from '../services/seoService.js';

// ---------------------------------------------------------------------------
// PUBLIC DISCOVERY & SEO METADATA ENDPOINTS
// ---------------------------------------------------------------------------

export const getSitemapXml = asyncHandler(async (_req, res) => {
  const xml = await generateSitemapXml();
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.send(xml);
});

export const getRobotsTxt = asyncHandler(async (_req, res) => {
  const txt = await generateRobotsTxt();
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(txt);
});

export const getLlmsTxt = asyncHandler(async (_req, res) => {
  const txt = await generateLlmsTxt();
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(txt);
});

export const getBlogRssXml = asyncHandler(async (_req, res) => {
  const xml = await generateBlogRssXml();
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.send(xml);
});

export const getPublicSeoConfig = asyncHandler(async (_req, res) => {
  const bundle = await getPublicSeoBundle();
  res.json({ success: true, data: bundle });
});

export const lookupSlugRedirect = asyncHandler(async (req, res) => {
  const { entityType, slug } = req.query;
  const redirect = await resolveSlugRedirect(entityType, slug);
  if (!redirect) {
    return res.json({ success: true, data: null });
  }
  return res.json({
    success: true,
    data: {
      entityType: redirect.entityType,
      oldSlug: redirect.oldSlug,
      newSlug: redirect.newSlug,
      targetPath: redirect.targetPath,
      statusCode: redirect.statusCode,
    },
  });
});

// ---------------------------------------------------------------------------
// ADMIN SEO MANAGEMENT & AUDIT ENDPOINTS
// ---------------------------------------------------------------------------

export const getAdminSeoSettings = asyncHandler(async (_req, res) => {
  const doc = await getOrCreateSeoSettings();
  res.json({ success: true, data: doc.toJSON() });
});

export const updateAdminSeoSettings = asyncHandler(async (req, res) => {
  const doc = await getOrCreateSeoSettings();
  const payload = req.body || {};

  if (payload.siteName !== undefined) doc.siteName = sanitizePlainText(payload.siteName, 100) || 'Ujjain Puja';
  if (payload.siteUrl !== undefined) {
    if (payload.siteUrl && !isValidSafeSeoUrl(payload.siteUrl, { allowRelative: false })) {
      throw badRequest('Site URL must be a valid http(s) origin URL.');
    }
    doc.siteUrl = payload.siteUrl ? normalizeBaseUrl(payload.siteUrl) : '';
  }
  if (payload.defaultTitleSuffix !== undefined) doc.defaultTitleSuffix = sanitizePlainText(payload.defaultTitleSuffix, 80);
  if (payload.defaultDescription !== undefined) doc.defaultDescription = sanitizePlainText(payload.defaultDescription, 320);
  if (payload.defaultOgImage !== undefined) doc.defaultOgImage = String(payload.defaultOgImage || '').trim();
  if (payload.twitterHandle !== undefined) doc.twitterHandle = sanitizePlainText(payload.twitterHandle, 60);
  if (payload.locale !== undefined) doc.locale = sanitizePlainText(payload.locale, 20) || 'en_IN';
  if (payload.contactPhone !== undefined) doc.contactPhone = sanitizePlainText(payload.contactPhone, 40);
  if (payload.contactEmail !== undefined) doc.contactEmail = sanitizePlainText(payload.contactEmail, 120);
  if (payload.verifiedStreetAddress !== undefined) doc.verifiedStreetAddress = sanitizePlainText(payload.verifiedStreetAddress, 240);
  if (payload.verifiedPostalCode !== undefined) doc.verifiedPostalCode = sanitizePlainText(payload.verifiedPostalCode, 20);
  if (Array.isArray(payload.serviceAreas)) {
    doc.serviceAreas = payload.serviceAreas.map((s) => sanitizePlainText(s, 80)).filter(Boolean);
  }
  if (payload.robotsTxtExtra !== undefined) doc.robotsTxtExtra = String(payload.robotsTxtExtra || '').trim();
  if (payload.llmsTxtIntro !== undefined) doc.llmsTxtIntro = sanitizePlainText(payload.llmsTxtIntro, 1000);

  if (Array.isArray(payload.pageOverrides)) {
    try {
      const seenPaths = new Set();
      const cleaned = [];
      for (const item of payload.pageOverrides) {
        const sanitized = sanitizeSeoOverrideInput(item);
        if (seenPaths.has(sanitized.path)) continue;
        seenPaths.add(sanitized.path);
        cleaned.push(sanitized);
      }
      doc.pageOverrides = cleaned;
    } catch (err) {
      throw badRequest(err.message);
    }
  }

  doc.updatedBy = req.auth?.id || null;
  await doc.save();

  res.json({
    success: true,
    message: 'SEO settings saved successfully.',
    data: doc.toJSON(),
  });
});

export const getAdminSeoAudit = asyncHandler(async (_req, res) => {
  const report = await runAdminSeoAudit();
  res.json({ success: true, data: report });
});

export const listAdminRedirects = asyncHandler(async (_req, res) => {
  const items = await SlugRedirect.find({}).sort({ updatedAt: -1 }).limit(200);
  res.json({ success: true, data: items.map((r) => r.toJSON()) });
});

export const createAdminRedirect = asyncHandler(async (req, res) => {
  const { entityType, oldSlug, newSlug, targetPath, statusCode = 301 } = req.body;
  if (oldSlug === newSlug) {
    throw badRequest('Old slug and new slug cannot be identical.');
  }

  const created = await SlugRedirect.findOneAndUpdate(
    { entityType, oldSlug },
    {
      $set: {
        newSlug,
        targetPath,
        statusCode,
        createdBy: req.auth?.id || null,
      },
    },
    { upsert: true, new: true }
  );

  res.status(201).json({
    success: true,
    message: 'Redirect rule saved.',
    data: created.toJSON(),
  });
});

export const deleteAdminRedirect = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    throw badRequest('Invalid redirect ID.');
  }
  const deleted = await SlugRedirect.findByIdAndDelete(id);
  if (!deleted) {
    throw notFound('Redirect rule not found.');
  }
  res.json({ success: true, message: 'Redirect rule deleted.' });
});
