export type DesignType =
  | 'social_post'
  | 'carousel'
  | 'infographic'
  | 'poster'
  | 'diagram'
  | 'explainer_slides'

export type TemplateType =
  | 'promo_post'
  | 'service_post'
  | 'discount_offer'
  | 'carousel_cover'
  | 'carousel_slide'
  | 'testimonial'
  | 'quote'
  | 'educational'
  | 'before_after'
  | 'event'
  | 'booking_cta'
  | 'ad_creative'

export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed'

export type ExportSize =
  | '1080x1080'
  | '1080x1350'
  | '1080x1920'
  | '1280x720'
  | '1200x628'

export type VideoFormat = 'vertical' | 'square' | 'landscape'

export interface User {
  id: string
  email: string
  name?: string
  avatar_url?: string
  created_at: string
}

export interface BrandKit {
  id: string
  user_id: string
  brand_name: string
  logo_url?: string
  primary_color: string
  secondary_color: string
  accent_color: string
  heading_font: string
  body_font: string
  default_cta: string
  website_url?: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  user_id: string
  name: string
  description?: string
  cover_image?: string
  design_count: number
  created_at: string
  updated_at: string
}

export interface Template {
  id: string
  type: TemplateType
  name: string
  description: string
  preview_image: string
  supported_design_types: DesignType[]
  default_layout: TemplateLayout
  created_at: string
}

export interface TemplateLayout {
  headline: boolean
  subheadline: boolean
  cta: boolean
  image: boolean
  logo: boolean
  colors: boolean
}

export interface Asset {
  id: string
  user_id: string
  name: string
  url: string
  type: 'image' | 'logo' | 'generated'
  size: number
  mime_type: string
  created_at: string
}

export interface GenerationRequest {
  design_type: DesignType
  brand_name: string
  business_type: string
  product: string
  audience: string
  goal: string
  offer?: string
  cta: string
  tone: string
  language: string
  platform?: string
  variants: number
  slides_count?: number
  template_type?: TemplateType
  image_urls?: string[]
  brand_kit_id?: string
  project_id?: string
}

export interface Generation {
  id: string
  user_id: string
  project_id?: string
  request: GenerationRequest
  gamma_id?: string
  status: GenerationStatus
  result?: GenerationResult
  error?: string
  created_at: string
  updated_at: string
}

export interface GenerationResult {
  designs: GeneratedDesign[]
  slides?: Slide[]
}

export interface GeneratedDesign {
  id: string
  url: string
  thumbnail_url: string
  title: string
  template_type: TemplateType
  is_favorite: boolean
  metadata: Record<string, unknown>
}

export interface Slide {
  index: number
  headline: string
  body: string
  visual_direction: string
  image_url?: string
}

export interface EditControls {
  logo_position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'
  border_style: 'none' | 'solid' | 'rounded' | 'thick'
  overlay_style: 'none' | 'dark' | 'light' | 'gradient' | 'blur'
  text_alignment: 'left' | 'center' | 'right'
  cta_style: 'button' | 'underline' | 'badge' | 'arrow'
  corner_radius: number
  shadow: boolean
}

export interface Export {
  id: string
  user_id: string
  generation_id: string
  design_id: string
  size: ExportSize
  url: string
  created_at: string
}

export interface Video {
  id: string
  user_id: string
  generation_id: string
  title: string
  format: VideoFormat
  slides: Slide[]
  audio_url?: string
  video_url?: string
  status: GenerationStatus
  created_at: string
}

export interface DashboardStats {
  total_generations: number
  total_exports: number
  total_projects: number
  total_assets: number
  recent_generations: Generation[]
}
