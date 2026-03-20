import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabase = any

export async function GET() {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data } = await supabase.from('brand_kits').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1).single()
  return NextResponse.json(data || null)
}

export async function POST(req: NextRequest) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await req.formData()
  const brandKit = {
    user_id: user.id,
    brand_name: formData.get('brand_name') as string || '',
    primary_color: formData.get('primary_color') as string || '#4f7eff',
    secondary_color: formData.get('secondary_color') as string || '#8b5cf6',
    accent_color: formData.get('accent_color') as string || '#f97316',
    heading_font: formData.get('heading_font') as string || 'Inter',
    body_font: formData.get('body_font') as string || 'Inter',
    default_cta: formData.get('default_cta') as string || 'Get Started',
    website_url: (formData.get('website_url') as string) || null,
    logo_url: null as string | null,
  }

  // Handle logo upload
  const logo = formData.get('logo') as File | null
  if (logo && logo.size > 0) {
    const logoPath = `${user.id}/logos/${Date.now()}_${logo.name}`
    const { data: uploadData } = await supabase.storage.from('logos').upload(logoPath, logo, { upsert: true })
    if (uploadData) {
      const { data: { publicUrl } } = supabase.storage.from('logos').getPublicUrl(logoPath)
      brandKit.logo_url = publicUrl
    }
  }

  // Upsert brand kit
  const { data: existing } = await supabase.from('brand_kits').select('id').eq('user_id', user.id).single()
  let result
  if (existing) {
    result = await supabase.from('brand_kits').update(brandKit).eq('id', existing.id).select().single()
  } else {
    result = await supabase.from('brand_kits').insert(brandKit).select().single()
  }

  if (result.error) return NextResponse.json({ error: result.error.message }, { status: 500 })
  return NextResponse.json(result.data)
}
