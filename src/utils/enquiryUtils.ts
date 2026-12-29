/**
 * Enquiry utilities — email only, no database (Supabase removed 2026-12-29)
 * 
 * ⚠️ IMPORTANT: Supabase is used EXCLUSIVELY for:
 * - Contact form submissions
 * - Product inquiry forms
 * - Service inquiry forms
 * - Lead capture popups
 * 
 * Products, services, and other content use static data files.
 * Blogs use Sanity CMS.
 */

import { sendNotificationEmail, ContactFormData, ProductInquiryData, ServiceInquiryData } from './emailService';
import { sendResendTeamNotification } from './resendService';

// Form submission types
export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  form_type?: string;
  user_type?: string;
  subject?: string;
  message: string;
  location?: string;
  system_type?: string;
  monthly_bill?: string;
  business_type?: string;
  power_consumption?: string;
  industrial_scale?: string;
  source?: string;
  priority?: string;
  status?: string;
  metadata?: Record<string, unknown>;
  ip_address?: string;
  user_agent?: string;
  referer?: string;
  email_sent?: boolean;
  email_sent_at?: string;
  email_error?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProductInquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  product_name: string;
  product_category?: string;
  quantity_required?: string;
  budget_range?: string;
  timeline?: string;
  message?: string;
  location?: string;
  specifications?: string;
  priority?: string;
  status?: string;
  source?: string;
  metadata?: Record<string, unknown>;
  ip_address?: string;
  email_sent?: boolean;
  email_sent_at?: string;
  email_error?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ServiceInquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_name: string;
  service_category?: string;
  service_type?: string;
  project_timeline?: string;
  budget_range?: string;
  property_type?: string;
  property_size?: string;
  current_monthly_bill?: string;
  message?: string;
  location?: string;
  special_requirements?: string;
  priority?: string;
  status?: string;
  source?: string;
  metadata?: Record<string, unknown>;
  ip_address?: string;
  email_sent?: boolean;
  email_sent_at?: string;
  email_error?: string;
  created_at?: string;
  updated_at?: string;
}

// Helper function to get client IP from request headers
export const getClientIP = (headers: Headers): string => {
  const forwarded = headers.get('x-forwarded-for');
  const realIP = headers.get('x-real-ip');
  const cfConnectingIP = headers.get('cf-connecting-ip');
  
  if (cfConnectingIP) return cfConnectingIP;
  if (realIP) return realIP;
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  return '127.0.0.1';
};


// Enquiries are delivered by email (Resend, Zoho fallback). No database:
// the team records every enquiry in the Autosys Enquiry & Order Tracker.
// SINGLE send path: routes must use email_sent from here and must NOT
// send a second team notification themselves (duplicate-send bug fixed).
export const WHATSAPP_FALLBACK = {
  phone: '+91 8818880540',
  whatsapp: 'https://wa.me/918818880540?text=' + encodeURIComponent('Hello Autosys Sunergy, I want to enquire about solar for my facility.'),
  message: 'Your enquiry could not be delivered. Please WhatsApp us on 8818880540 so we do not miss it.',
};
async function notify(kind: 'contact'|'product'|'service', data: never) {
  let r: { success: boolean; error?: string; provider?: string } =
    await sendResendTeamNotification(data as ContactFormData).catch(() => ({ success: false, error: 'resend error' }));
  if (!r.success) r = await sendNotificationEmail(kind, data).catch(() => ({ success: false, error: 'email error' }));
  return r;
}
export const submitContactForm = async (formData: ContactFormData & { ip_address?: string; user_agent?: string; referer?: string }) => {
  const r = await notify('contact', formData as never);
  return { ...formData, id: `web-${Date.now()}`, status: 'pending', email_sent: r.success, email_error: r.success ? undefined : r.error } as unknown as ContactSubmission;
};
export const submitProductInquiry = async (inquiryData: ProductInquiryData & { ip_address?: string }) => {
  const r = await notify('product', inquiryData as never);
  return { ...inquiryData, id: `web-${Date.now()}`, status: 'pending', email_sent: r.success, email_error: r.success ? undefined : r.error } as unknown as ProductInquiry;
};
export const submitServiceInquiry = async (inquiryData: ServiceInquiryData & { ip_address?: string }) => {
  const r = await notify('service', inquiryData as never);
  return { ...inquiryData, id: `web-${Date.now()}`, status: 'pending', email_sent: r.success, email_error: r.success ? undefined : r.error } as unknown as ServiceInquiry;
};
export const getContactSubmissions = async (_status?: string) => [] as ContactSubmission[];
export const getProductInquiries = async (_status?: string) => [] as ProductInquiry[];
export const getServiceInquiries = async (_status?: string) => [] as ServiceInquiry[];
export const updateContactSubmissionStatus = async (..._args: unknown[]) => null;
