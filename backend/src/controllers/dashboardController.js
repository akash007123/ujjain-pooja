import { User } from '../models/User.js';
import { Pandit } from '../models/Pandit.js';
import { Puja } from '../models/Puja.js';
import { Category } from '../models/Category.js';
import { Booking } from '../models/Booking.js';
import { Blog } from '../models/Blog.js';
import { BlogComment } from '../models/BlogComment.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAdminDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalUsers,
    activeUsers,
    totalPandits,
    activePandits,
    totalPujas,
    totalCategories,
    bookingStats,
    revenueAgg,
    statusBreakdown,
    popularPujas,
    recentBookings,
    totalBlogs,
    publishedBlogs,
    draftBlogs,
    unpublishedBlogs,
    featuredBlogs,
    totalComments,
    pendingComments,
    approvedComments,
    rejectedComments,
  ] = await Promise.all([
    User.countDocuments({ deletedAt: null }),
    User.countDocuments({ deletedAt: null, status: 'ACTIVE' }),
    Pandit.countDocuments(),
    Pandit.countDocuments({ status: 'ACTIVE' }),
    Puja.countDocuments(),
    Category.countDocuments(),
    Booking.aggregate([
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          pending: {
            $sum: { $cond: [{ $in: ['$status', ['PENDING', 'UNDER_REVIEW']] }, 1, 0] },
          },
          confirmed: {
            $sum: {
              $cond: [{ $in: ['$status', ['CONFIRMED', 'PANDIT_ASSIGNED', 'SCHEDULED', 'IN_PROGRESS']] }, 1, 0],
            },
          },
          completed: { $sum: { $cond: [{ $eq: ['$status', 'COMPLETED'] }, 1, 0] } },
        },
      },
    ]),
    Booking.aggregate([
      { $match: { paymentStatus: 'PAID' } },
      { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
    ]),
    Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Booking.aggregate([
      { $group: { _id: '$pujaName', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
    Booking.find().sort({ createdAt: -1 }).limit(6),
    Blog.countDocuments(),
    Blog.countDocuments({ status: 'PUBLISHED' }),
    Blog.countDocuments({ status: 'DRAFT' }),
    Blog.countDocuments({ status: 'UNPUBLISHED' }),
    Blog.countDocuments({ isFeatured: true }),
    BlogComment.countDocuments(),
    BlogComment.countDocuments({ status: 'PENDING' }),
    BlogComment.countDocuments({ status: 'APPROVED' }),
    BlogComment.countDocuments({ status: 'REJECTED' }),
  ]);

  const bStats = bookingStats[0] || { totalBookings: 0, pending: 0, confirmed: 0, completed: 0 };

  res.json({
    success: true,
    data: {
      totalUsers,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      totalPandits,
      activePandits,
      totalPujas,
      totalCategories,
      ...bStats,
      totalRevenue: revenueAgg[0]?.totalRevenue || 0,
      statusBreakdown: statusBreakdown.map((s) => ({ status: s._id, count: s.count })),
      popularPujas: popularPujas.map((p) => ({ name: p._id, count: p.count })),
      recentBookings: recentBookings.map((b) => b.toJSON()),
      blogStats: {
        totalBlogs,
        publishedBlogs,
        draftBlogs,
        unpublishedBlogs,
        featuredBlogs,
        totalComments,
        pendingComments,
        approvedComments,
        rejectedComments,
      },
    },
  });
});

export const getUserDashboardStats = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ userId: req.auth.id }).sort({ createdAt: -1 });
  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === 'PENDING' || b.status === 'UNDER_REVIEW').length;
  const confirmed = bookings.filter((b) =>
    ['CONFIRMED', 'PANDIT_ASSIGNED', 'SCHEDULED', 'IN_PROGRESS'].includes(b.status)
  ).length;
  const completed = bookings.filter((b) => b.status === 'COMPLETED').length;
  const cancelled = bookings.filter((b) => b.status === 'CANCELLED' || b.status === 'REJECTED').length;

  res.json({
    success: true,
    data: {
      stats: { total, pending, confirmed, upcoming: pending + confirmed, completed, cancelled },
      recentBookings: bookings.slice(0, 5).map((b) => {
        const j = b.toJSON();
        delete j.internalNotes;
        return j;
      }),
    },
  });
});
