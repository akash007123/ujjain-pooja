import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let cachedTransporter = null;

function isSmtpConfigured() {
  return Boolean(env.smtpHost && env.smtpUser && env.smtpPass);
}

function getTransporter() {
  if (!isSmtpConfigured()) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }
  return cachedTransporter;
}

function wrapEmailLayout(title, bodyHtml) {
  return `
    <div style="font-family: Arial, sans-serif; background:#FFF9F0; padding:24px; color:#35251D;">
      <div style="max-width:560px; margin:0 auto; background:#FFFFFF; border:1px solid #E5DDD0; border-radius:12px; overflow:hidden;">
        <div style="background:#701F27; color:#FFFFFF; padding:18px 24px;">
          <h1 style="margin:0; font-size:20px;">Ujjain Puja</h1>
        </div>
        <div style="padding:24px;">
          <h2 style="margin:0 0 12px; color:#701F27; font-size:18px;">${title}</h2>
          ${bodyHtml}
        </div>
        <div style="padding:14px 24px; background:#FAF7F2; border-top:1px solid #E5DDD0; font-size:12px; color:#665045;">
          Jai Shri Mahakal · Automated notification from Ujjain Puja
        </div>
      </div>
    </div>
  `;
}

export async function sendEmail({ to, subject, html, text }) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn(`[EMAIL] SMTP not configured — skipped sending "${subject}" to ${to}`);
    return { delivered: false, reason: 'SMTP_NOT_CONFIGURED' };
  }
  const info = await transporter.sendMail({
    from: env.smtpFrom,
    to,
    subject,
    text,
    html,
  });
  return { delivered: true, messageId: info.messageId };
}

export async function sendVerificationOtpEmail({ to, firstName, otp }) {
  return sendEmail({
    to,
    subject: 'Verify Your Email – Ujjain Puja OTP',
    text: `Namaste ${firstName || 'Devotee'}, your verification OTP is ${otp}. It expires in ${env.otpExpiryMinutes} minutes.`,
    html: wrapEmailLayout(
      'Verify Your Email Address',
      `<p>Namaste ${firstName || 'Devotee'},</p>
       <p>Use the following 6-digit One-Time Password (OTP) to verify your Ujjain Puja account:</p>
       <p style="font-size:28px; font-weight:bold; letter-spacing:6px; color:#E87516; margin:16px 0;">${otp}</p>
       <p>This code expires in <strong>${env.otpExpiryMinutes} minutes</strong>. Never share your OTP with anyone.</p>`
    ),
  });
}

export async function sendPasswordResetEmail({ to, resetUrl }) {
  return sendEmail({
    to,
    subject: 'Password Reset Request – Ujjain Puja',
    text: `Reset your Ujjain Puja password using this link (valid for 30 minutes): ${resetUrl}`,
    html: wrapEmailLayout(
      'Reset Your Password',
      `<p>We received a request to reset your password. Click the button below within 30 minutes:</p>
       <p style="margin:20px 0;">
         <a href="${resetUrl}" style="display:inline-block; background:#E87516; color:#FFFFFF; padding:12px 22px; text-decoration:none; border-radius:8px; font-weight:bold;">
           Reset Password
         </a>
       </p>
       <p style="font-size:12px; color:#665045;">If you did not request this, you can safely ignore this email.</p>`
    ),
  });
}

export async function sendBookingConfirmationEmail({ to, booking }) {
  return sendEmail({
    to,
    subject: `Booking Received: ${booking.bookingId} – Ujjain Puja`,
    text: `Namaste ${booking.userName}, your booking ${booking.bookingId} for ${booking.pujaName} (${booking.pujaModeLabel}) on ${booking.preferredDate} has been recorded with status ${booking.status}.`,
    html: wrapEmailLayout(
      'Booking Confirmation Received',
      `<p>Namaste ${booking.userName},</p>
       <p>Your puja booking request has been saved with the following details:</p>
       <ul style="line-height:1.8;">
         <li><strong>Booking ID:</strong> ${booking.bookingId}</li>
         <li><strong>Puja:</strong> ${booking.pujaName}</li>
         <li><strong>Mode:</strong> ${booking.pujaModeLabel}</li>
         <li><strong>Preferred Date:</strong> ${booking.preferredDate} (${booking.preferredTime})</li>
         <li><strong>Total Amount:</strong> ₹${booking.amount}</li>
         <li><strong>Status:</strong> ${booking.status}</li>
       </ul>`
    ),
  });
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendCustomerQueryConfirmationEmail({ to, queryDoc }) {
  return sendEmail({
    to,
    subject: `Query Received (${queryDoc.referenceId}) – Ujjain Puja`,
    text: `Namaste ${queryDoc.fullName}, thank you for contacting Ujjain Puja. Your query (${queryDoc.referenceId}) has been received: "${queryDoc.query}". Our team will respond soon.`,
    html: wrapEmailLayout(
      'We Received Your Query',
      `<p>Namaste ${escapeHtml(queryDoc.fullName)},</p>
       <p>Thank you for reaching out through Poojan Assistant. Your query has been logged with our support team:</p>
       <ul style="line-height:1.8;">
         <li><strong>Reference ID:</strong> ${escapeHtml(queryDoc.referenceId)}</li>
         <li><strong>Your Query:</strong> ${escapeHtml(queryDoc.query)}</li>
         <li><strong>Status:</strong> ${escapeHtml(queryDoc.status)}</li>
       </ul>
       <p style="font-size:13px; color:#665045;">Our team will review your message and get back to you shortly.</p>`
    ),
  });
}

export async function sendKundliConfirmationEmail({ to, request, supportPhone, supportEmail }) {
  return sendEmail({
    to,
    subject: `Kundli Request Confirmed (${request.requestId}) – Ujjain Puja`,
    text: `Namaste ${request.firstName} ${request.lastName}, your payment of ₹${request.amount} INR for Janam Kundli request ${request.requestId} is verified. Status: ${request.requestStatus}. Support: ${supportEmail || env.smtpFrom} ${supportPhone || ''}`.trim(),
    html: wrapEmailLayout(
      'Kundli Request Confirmed',
      `<p>Namaste ${escapeHtml(request.firstName)} ${escapeHtml(request.lastName)},</p>
       <p>Your Cashfree payment has been verified and your personalized Janam Kundli request is now queued with our team:</p>
       <ul style="line-height:1.8;">
         <li><strong>Request ID:</strong> ${escapeHtml(request.requestId)}</li>
         <li><strong>Amount Paid:</strong> ₹${escapeHtml(request.amount)} ${escapeHtml(request.currency || 'INR')}</li>
         <li><strong>Payment Status:</strong> ${escapeHtml(request.paymentStatus)}</li>
         <li><strong>Transaction Reference:</strong> ${escapeHtml(request.paymentReference || request.paymentOrderId || '—')}</li>
         <li><strong>Request Status:</strong> ${escapeHtml(request.requestStatus)}</li>
       </ul>
       <p style="font-size:13px; color:#665045;">
         You can track progress anytime from your Devotee Dashboard under <strong>My Kundli Requests</strong>.
         For help, contact ${escapeHtml(supportEmail || 'support@ujjainpuja.com')}${supportPhone ? ` or ${escapeHtml(supportPhone)}` : ''}.
       </p>`
    ),
  });
}

export async function sendKundliStatusUpdateEmail({ to, request, note, supportEmail }) {
  const deliveredNote =
    request.requestStatus === 'DELIVERED' && request.deliveryMessage
      ? `<p><strong>Delivery Note:</strong> ${escapeHtml(request.deliveryMessage)}</p>`
      : '';
  return sendEmail({
    to,
    subject: `Kundli Update (${request.requestId}): ${request.requestStatus} – Ujjain Puja`,
    text: `Namaste ${request.firstName}, your Kundli request ${request.requestId} status is now ${request.requestStatus}.${note ? ` Note: ${note}` : ''}`,
    html: wrapEmailLayout(
      `Kundli Request ${escapeHtml(request.requestStatus)}`,
      `<p>Namaste ${escapeHtml(request.firstName)} ${escapeHtml(request.lastName)},</p>
       <p>Your Janam Kundli request <strong>${escapeHtml(request.requestId)}</strong> has moved to status <strong>${escapeHtml(request.requestStatus)}</strong>.</p>
       ${note ? `<p style="font-size:13px; color:#35251D;"><strong>Update:</strong> ${escapeHtml(note)}</p>` : ''}
       ${deliveredNote}
       <p style="font-size:13px; color:#665045;">Sign in to your dashboard under <strong>My Kundli Requests</strong> to view full details${request.requestStatus === 'DELIVERED' ? ' and access your completed Kundli link' : ''}. Need help? Email ${escapeHtml(supportEmail || 'support@ujjainpuja.com')}.</p>`
    ),
  });
}

