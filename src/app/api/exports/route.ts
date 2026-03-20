import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabase = any

export async function POST(req: NextRequest) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { generation_id, design_id, sizes } = await req.json()
  if (!generation_id || !design_id || !sizes?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const exports = sizes.map((size: string) => ({
    user_id: user.id,
    generation_id,
    design_id,
    size,
    url: `https://placeholder.export/${design_id}/${size}.png`,
  }))

  const { data, error } = await supabase.from('exports').insert(exports).select()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ exports: data, download_urls: exports.map((e: { url: string }) => e.url) })
}

export async function GET() {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase.from('exports').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
