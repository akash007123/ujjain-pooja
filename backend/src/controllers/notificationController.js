import { Notification } from '../models/Notification.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listMyNotifications = asyncHandler(async (req, res) => {
  const recipientId = req.auth.role === 'ADMIN' ? 'ALL_ADMINS' : req.auth.id;
  const notifications = await Notification.find({
    recipientRole: req.auth.role,
    recipientId,
  }).sort({ createdAt: -1 });

  res.json({ success: true, data: notifications.map((n) => n.toJSON()) });
});

export const markNotificationRead = asyncHandler(async (req, res) => {
  const recipientId = req.auth.role === 'ADMIN' ? 'ALL_ADMINS' : req.auth.id;
  await Notification.findOneAndUpdate(
    { _id: req.params.id, recipientRole: req.auth.role, recipientId },
    { $set: { read: true } }
  );
  res.json({ success: true });
});

export const markAllNotificationsRead = asyncHandler(async (req, res) => {
  const recipientId = req.auth.role === 'ADMIN' ? 'ALL_ADMINS' : req.auth.id;
  await Notification.updateMany(
    { recipientRole: req.auth.role, recipientId, read: false },
    { $set: { read: true } }
  );
  res.json({ success: true });
});
