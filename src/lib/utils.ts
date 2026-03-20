import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatRelativeTime(date: string | Date) {
  const now = new Date()
  const d = new Date(date)
  const diff = now.getTime() - d.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export const DESIGN_TYPE_LABELS: Record<string, string> = {
  social_post: 'Social Post',
  carousel: 'Carousel',
  infographic: 'Infographic',
  poster: 'Poster',
  diagram: 'Diagram',
  explainer_slides: 'Explainer Slides',
}

export const TEMPLATE_LABELS: Record<string, string> = {
  promo_post: 'Promo Post',
  service_post: 'Service Post',
  discount_offer: 'Discount Offer',
  carousel_cover: 'Carousel Cover',
  carousel_slide: 'Carousel Slide',
  testimonial: 'Testimonial',
  quote: 'Quote',
  educational: 'Educational',
  before_after: 'Before & After',
  event: 'Event',
  booking_cta: 'Booking CTA',
  ad_creative: 'Ad Creative',
}

export const EXPORT_SIZES = [
  { value: '1080x1080', label: '1080×1080 (Square)', ratio: '1:1' },
  { value: '1080x1350', label: '1080×1350 (Portrait)', ratio: '4:5' },
  { value: '1080x1920', label: '1080×1920 (Story)', ratio: '9:16' },
  { value: '1280x720', label: '1280×720 (Landscape)', ratio: '16:9' },
  { value: '1200x628', label: '1200×628 (Banner)', ratio: '1.9:1' },
]

export const TONE_OPTIONS = [
  'Professional', 'Friendly', 'Bold', 'Playful', 'Luxury',
  'Minimalist', 'Energetic', 'Calm', 'Authoritative', 'Conversational',
]

export const PLATFORM_OPTIONS = [
  'Instagram', 'Facebook', 'LinkedIn', 'Twitter/X', 'TikTok',
  'YouTube', 'Pinterest', 'Google Ads', 'Email',
]

export const FONT_OPTIONS = [
  'Inter', 'Poppins', 'Roboto', 'Playfair Display', 'Montserrat',
  'Raleway', 'Open Sans', 'Lato', 'Merriweather', 'Source Sans Pro',
]

export const LANGUAGE_OPTIONS = [
  'English', 'Turkish', 'Spanish', 'French', 'German',
  'Italian', 'Portuguese', 'Arabic', 'Japanese', 'Chinese',
]
