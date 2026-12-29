import { apiRequest, isBackendApiEnabled } from './apiClient';
import type {
  SeoAuditReport,
  SeoSettings,
  SlugRedirectRecord,
} from '../types/seo';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export const seoApi = {
  isEnabled(): boolean {
    return isBackendApiEnabled();
  },

  async getPublicConfig() {
    return apiRequest<ApiResponse<SeoSettings>>('/seo/config', {
      skipAuth: true,
    });
  },

  async lookupRedirect(entityType: 'PUJA' | 'BLOG' | 'PAGE', slug: string) {
    const qs = new URLSearchParams({ entityType, slug }).toString();
    return apiRequest<ApiResponse<SlugRedirectRecord | null>>(`/seo/redirect?${qs}`, {
      skipAuth: true,
    });
  },

  async getAdminSettings() {
    return apiRequest<ApiResponse<SeoSettings>>('/admin/seo/settings', {
      role: 'ADMIN',
    });
  },

  async updateAdminSettings(payload: Partial<SeoSettings>) {
    return apiRequest<ApiResponse<SeoSettings>>('/admin/seo/settings', {
      method: 'PUT',
      role: 'ADMIN',
      body: JSON.stringify(payload),
    });
  },

  async getAdminAudit() {
    return apiRequest<ApiResponse<SeoAuditReport>>('/admin/seo/audit', {
      role: 'ADMIN',
    });
  },

  async listAdminRedirects() {
    return apiRequest<ApiResponse<SlugRedirectRecord[]>>('/admin/seo/redirects', {
      role: 'ADMIN',
    });
  },

  async createAdminRedirect(payload: {
    entityType: 'PUJA' | 'BLOG' | 'PAGE';
    oldSlug: string;
    newSlug: string;
    targetPath: string;
    statusCode?: 301 | 302;
  }) {
    return apiRequest<ApiResponse<SlugRedirectRecord>>('/admin/seo/redirects', {
      method: 'POST',
      role: 'ADMIN',
      body: JSON.stringify(payload),
    });
  },

  async deleteAdminRedirect(id: string) {
    return apiRequest<ApiResponse<unknown>>(`/admin/seo/redirects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      role: 'ADMIN',
    });
  },
};
