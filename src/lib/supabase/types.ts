export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      brand_kits: {
        Row: {
          id: string
          user_id: string
          brand_name: string
          logo_url: string | null
          primary_color: string
          secondary_color: string
          accent_color: string
          heading_font: string
          body_font: string
          default_cta: string
          website_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['brand_kits']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['brand_kits']['Insert']>
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          cover_image: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['projects']['Insert']>
      }
      assets: {
        Row: {
          id: string
          user_id: string
          name: string
          url: string
          type: 'image' | 'logo' | 'generated'
          size: number
          mime_type: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['assets']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['assets']['Insert']>
      }
      generations: {
        Row: {
          id: string
          user_id: string
          project_id: string | null
          request: Json
          gamma_id: string | null
          status: 'pending' | 'processing' | 'completed' | 'failed'
          result: Json | null
          error: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['generations']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['generations']['Insert']>
      }
      exports: {
        Row: {
          id: string
          user_id: string
          generation_id: string
          design_id: string
          size: string
          url: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['exports']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['exports']['Insert']>
      }
      videos: {
        Row: {
          id: string
          user_id: string
          generation_id: string
          title: string
          format: 'vertical' | 'square' | 'landscape'
          slides: Json
          audio_url: string | null
          video_url: string | null
          status: 'pending' | 'processing' | 'completed' | 'failed'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['videos']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['videos']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
