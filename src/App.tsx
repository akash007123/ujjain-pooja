import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './auth/AuthProvider';
import { UserProtectedRoute } from './auth/routeGuards/UserProtectedRoute';
import { AdminProtectedRoute } from './auth/routeGuards/AdminProtectedRoute';
import { PublicOnlyRoute } from './auth/routeGuards/PublicOnlyRoute';
import { Layout } from './components/layout/Layout';

// Public Pages
import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { AllPujasPage } from './pages/Pujas/AllPujasPage';
import { PujaDetailPage } from './pages/PujaDetails/PujaDetailPage';
import { CategoriesPage } from './pages/Categories/CategoriesPage';
import { CategoryDetailPage } from './pages/Categories/CategoryDetailPage';
import { BookingPage } from './pages/Booking/BookingPage';
import { TestimonialsPage } from './pages/Testimonials/TestimonialsPage';
import { GalleryPage } from './pages/Gallery/GalleryPage';
import { BlogListPage } from './pages/Blog/BlogListPage';
import { BlogDetailPage } from './pages/Blog/BlogDetailPage';
import { KundliMakingPage } from './pages/Kundli/KundliMakingPage';
import { KundliPaymentPage } from './pages/Kundli/KundliPaymentPage';
import { KundliSuccessPage } from './pages/Kundli/KundliSuccessPage';
import { TaxiBookingHubPage } from './pages/Taxi/TaxiBookingHubPage';
import { LocalTaxiDetailPage } from './pages/Taxi/LocalTaxiDetailPage';
import { LongDistanceCabPage } from './pages/Taxi/LongDistanceCabPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { FaqsPage } from './pages/FAQs/FaqsPage';
import { LegalPage } from './pages/Legal/LegalPage';
import { NewsletterUnsubscribePage } from './pages/Newsletter/NewsletterUnsubscribePage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

// Auth Pages
import { UserLoginPage } from './pages/Auth/UserLoginPage';
import { UserSignupPage } from './pages/Auth/UserSignupPage';
import { VerifyEmailPage } from './pages/Auth/VerifyEmailPage';
import { ForgotPasswordPage } from './pages/Auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/Auth/ResetPasswordPage';
import { AdminLoginPage } from './pages/Auth/AdminLoginPage';
import { ForbiddenPage } from './pages/Auth/ForbiddenPage';

// User Portal
import { UserPortalLayout } from './pages/User/UserPortalLayout';
import { UserDashboardPage } from './pages/User/UserDashboardPage';
import { UserBookingsPage } from './pages/User/UserBookingsPage';
import { UserBookingTrackingPage } from './pages/User/UserBookingTrackingPage';
import { UserKundliRequestsPage } from './pages/User/UserKundliRequestsPage';
import { UserTaxiCabBookingsPage } from './pages/User/UserTaxiCabBookingsPage';
import { UserAssignedPanditsPage } from './pages/User/UserAssignedPanditsPage';
import { UserNotificationsPage } from './pages/User/UserNotificationsPage';
import { UserProfilePage } from './pages/User/UserProfilePage';
import { UserChangePasswordPage } from './pages/User/UserChangePasswordPage';
import { UserSupportPage } from './pages/User/UserSupportPage';

// Admin Portal
import { AdminPortalLayout } from './pages/Admin/AdminPortalLayout';
import { AdminDashboardPage } from './pages/Admin/AdminDashboardPage';
import { AdminBookingsPage } from './pages/Admin/AdminBookingsPage';
import { AdminBookingDetailPage } from './pages/Admin/AdminBookingDetailPage';
import { AdminUsersPage } from './pages/Admin/AdminUsersPage';
import { AdminUserDetailPage } from './pages/Admin/AdminUserDetailPage';
import { AdminPanditsPage } from './pages/Admin/AdminPanditsPage';
import { AdminPanditFormPage } from './pages/Admin/AdminPanditFormPage';
import { AdminPanditDetailPage } from './pages/Admin/AdminPanditDetailPage';
import { AdminPujasPage } from './pages/Admin/AdminPujasPage';
import { AdminPujaFormPage } from './pages/Admin/AdminPujaFormPage';
import { AdminCategoriesPage } from './pages/Admin/AdminCategoriesPage';
import { AdminCalendarPage } from './pages/Admin/AdminCalendarPage';
import { AdminPaymentsPage } from './pages/Admin/AdminPaymentsPage';
import { AdminNotificationsPage } from './pages/Admin/AdminNotificationsPage';
import { AdminReportsPage } from './pages/Admin/AdminReportsPage';
import { AdminSettingsPage } from './pages/Admin/AdminSettingsPage';
import { AdminChatQueriesPage } from './pages/Admin/AdminChatQueriesPage';
import { AdminBlogsPage } from './pages/Admin/AdminBlogsPage';
import { AdminBlogFormPage } from './pages/Admin/AdminBlogFormPage';
import { AdminBlogDetailPage } from './pages/Admin/AdminBlogDetailPage';
import { AdminBlogCommentsPage } from './pages/Admin/AdminBlogCommentsPage';
import { AdminGalleryPage } from './pages/Admin/AdminGalleryPage';
import { AdminGalleryFormPage } from './pages/Admin/AdminGalleryFormPage';
import { AdminGalleryDetailPage } from './pages/Admin/AdminGalleryDetailPage';
import { AdminGalleryCategoriesPage } from './pages/Admin/AdminGalleryCategoriesPage';
import { AdminKundliRequestsPage } from './pages/Admin/AdminKundliRequestsPage';
import { AdminKundliDetailPage } from './pages/Admin/AdminKundliDetailPage';
import { AdminKundliSettingsPage } from './pages/Admin/AdminKundliSettingsPage';
import { AdminLocalTaxiBookingsPage } from './pages/Admin/AdminLocalTaxiBookingsPage';
import { AdminLongDistanceCabBookingsPage } from './pages/Admin/AdminLongDistanceCabBookingsPage';
import { AdminNewsletterSubscribersPage } from './pages/Admin/AdminNewsletterSubscribersPage';
import { AdminHomepageSettingsPage } from './pages/Admin/AdminHomepageSettingsPage';
import { AdminTestimonialsPage } from './pages/Admin/AdminTestimonialsPage';

export default function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Site Shell */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/pujas" element={<AllPujasPage />} />
              <Route path="/pujas/:slug" element={<PujaDetailPage />} />
              <Route path="/puja/:slug" element={<PujaDetailPage />} />
              <Route path="/puja-categories" element={<CategoriesPage />} />
              <Route path="/puja-categories/:categorySlug" element={<CategoryDetailPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/blog" element={<BlogListPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/kundli-making" element={<KundliMakingPage />} />
              <Route path="/taxi-booking" element={<TaxiBookingHubPage />} />
              <Route
                path="/taxi-booking/ujjain-darshan"
                element={<LocalTaxiDetailPage serviceType="UJJAIN_DARSHAN" />}
              />
              <Route
                path="/taxi-booking/nalkheda-darshan"
                element={<LocalTaxiDetailPage serviceType="NALKHEDA_DARSHAN" />}
              />
              <Route
                path="/taxi-booking/omkareshwar-darshan"
                element={<LocalTaxiDetailPage serviceType="OMKARESHWAR_DARSHAN" />}
              />
              <Route
                path="/taxi-booking/indore-visiting"
                element={<LocalTaxiDetailPage serviceType="INDORE_VISITING" />}
              />
              <Route path="/cab-booking" element={<LongDistanceCabPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
              <Route path="/cancellation-refund-policy" element={<LegalPage type="cancellation" />} />
              <Route path="/booking-policy" element={<LegalPage type="booking" />} />
              <Route path="/newsletter/unsubscribe" element={<NewsletterUnsubscribePage />} />
              <Route path="/newsletter/unsubscribe/:token" element={<NewsletterUnsubscribePage />} />

              {/* Authenticated Booking Route (redirects logged-out users to /login?redirect=...) */}
              <Route element={<UserProtectedRoute />}>
                <Route path="/book-puja" element={<BookingPage />} />
                <Route path="/kundli-making/payment/:requestId" element={<KundliPaymentPage />} />
                <Route path="/kundli-making/success/:requestId" element={<KundliSuccessPage />} />
              </Route>

              {/* Access Denied */}
              <Route path="/403" element={<ForbiddenPage />} />
            </Route>

            {/* User Auth Pages (Public Only for USER role) */}
            <Route element={<PublicOnlyRoute role="USER" />}>
              <Route path="/login" element={<UserLoginPage />} />
              <Route path="/signup" element={<UserSignupPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
            </Route>

            {/* Separate Admin Login Page (NO /admin/signup exists) */}
            <Route element={<PublicOnlyRoute role="ADMIN" />}>
              <Route path="/admin/login" element={<AdminLoginPage />} />
            </Route>

            {/* Protected User Dashboard Routes */}
            <Route element={<UserProtectedRoute />}>
              <Route path="/user" element={<UserPortalLayout />}>
                <Route index element={<UserDashboardPage />} />
                <Route path="dashboard" element={<UserDashboardPage />} />
                <Route path="bookings" element={<UserBookingsPage />} />
                <Route path="booking-tracking" element={<UserBookingTrackingPage />} />
                <Route path="kundli-requests" element={<UserKundliRequestsPage />} />
                <Route path="taxi-bookings" element={<UserTaxiCabBookingsPage />} />
                <Route path="pandits" element={<UserAssignedPanditsPage />} />
                <Route path="notifications" element={<UserNotificationsPage />} />
                <Route path="profile" element={<UserProfilePage />} />
                <Route path="change-password" element={<UserChangePasswordPage />} />
                <Route path="support" element={<UserSupportPage />} />
              </Route>
            </Route>

            {/* Protected Admin Panel Routes */}
            <Route element={<AdminProtectedRoute />}>
              <Route path="/admin" element={<AdminPortalLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="bookings" element={<AdminBookingsPage presetMode="ALL" />} />
                <Route path="bookings/pending" element={<AdminBookingsPage presetMode="PENDING" />} />
                <Route path="bookings/confirmed" element={<AdminBookingsPage presetMode="CONFIRMED" />} />
                <Route path="bookings/:bookingId" element={<AdminBookingDetailPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="users/:userId" element={<AdminUserDetailPage />} />
                <Route path="pandits" element={<AdminPanditsPage />} />
                <Route path="pandits/add" element={<AdminPanditFormPage />} />
                <Route path="pandits/:panditId/edit" element={<AdminPanditFormPage />} />
                <Route path="pandits/:panditId" element={<AdminPanditDetailPage />} />
                <Route path="pujas" element={<AdminPujasPage />} />
                <Route path="pujas/add" element={<AdminPujaFormPage />} />
                <Route path="pujas/:pujaId/edit" element={<AdminPujaFormPage />} />
                <Route path="categories" element={<AdminCategoriesPage />} />
                <Route path="blogs" element={<AdminBlogsPage />} />
                <Route path="blogs/add" element={<AdminBlogFormPage />} />
                <Route path="blogs/:id/edit" element={<AdminBlogFormPage />} />
                <Route path="blogs/:id" element={<AdminBlogDetailPage />} />
                <Route path="blog-comments" element={<AdminBlogCommentsPage />} />
                <Route path="gallery" element={<AdminGalleryPage />} />
                <Route path="gallery/add" element={<AdminGalleryFormPage />} />
                <Route path="gallery/categories" element={<AdminGalleryCategoriesPage />} />
                <Route path="gallery/:id/edit" element={<AdminGalleryFormPage />} />
                <Route path="gallery/:id" element={<AdminGalleryDetailPage />} />
                <Route path="kundli" element={<AdminKundliRequestsPage />} />
                <Route path="kundli/settings" element={<AdminKundliSettingsPage />} />
                <Route path="kundli/:id" element={<AdminKundliDetailPage />} />
                <Route path="taxi-bookings" element={<AdminLocalTaxiBookingsPage />} />
                <Route path="cab-bookings" element={<AdminLongDistanceCabBookingsPage />} />
                <Route path="newsletter" element={<AdminNewsletterSubscribersPage />} />
                <Route path="homepage" element={<AdminHomepageSettingsPage />} />
                <Route path="testimonials" element={<AdminTestimonialsPage />} />
                <Route path="calendar" element={<AdminCalendarPage />} />
                <Route path="payments" element={<AdminPaymentsPage />} />
                <Route path="notifications" element={<AdminNotificationsPage />} />
                <Route path="chat-queries" element={<AdminChatQueriesPage />} />
                <Route path="reports" element={<AdminReportsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>
            </Route>

            {/* Fallback 404 (including /admin/signup) */}
            <Route element={<Layout />}>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AppProvider>
  );
}
