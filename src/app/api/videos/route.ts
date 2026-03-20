import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'
import type { VideoFormat } from '@/types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabase = any

export async function POST(req: NextRequest) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { generation_id, title, format, slides } = await req.json()
  if (!generation_id || !slides?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const { data: video, error } = await supabase.from('videos').insert({
    user_id: user.id,
    generation_id,
    title: title || 'Untitled Video',
    format: (format as VideoFormat) || 'square',
    slides,
    status: 'pending',
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Simulate async video generation
  setTimeout(async () => {
    await supabase.from('videos').update({
      status: 'completed',
      video_url: `https://placeholder.video/${video.id}.mp4`,
    }).eq('id', video.id)
  }, 5000)

  return NextResponse.json({ id: video.id, status: 'pending' })
}

export async function GET() {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase.from('videos').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
