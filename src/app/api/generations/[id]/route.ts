import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'
import { pollGammaGeneration, convertGammaSlides, buildMockResult } from '@/lib/gamma/client'
import type { GenerationRequest } from '@/types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabase = any

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: generation, error } = await supabase
    .from('generations')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (error || !generation) return NextResponse.json({ error: 'Generation not found' }, { status: 404 })

  // If still processing, poll Gamma API
  if (generation.status === 'processing' && generation.gamma_id) {
    const gammaResult = await pollGammaGeneration(generation.gamma_id)

    if (gammaResult.status === 'completed') {
      const request = generation.request as GenerationRequest
      const mockResult = buildMockResult(request)
      if (gammaResult.slides?.length) mockResult.slides = convertGammaSlides(gammaResult.slides)

      await supabase.from('generations').update({ status: 'completed', result: mockResult }).eq('id', generation.id)
      return NextResponse.json({ ...generation, status: 'completed', result: mockResult })
    }

    if (gammaResult.status === 'failed') {
      await supabase.from('generations').update({ status: 'failed', error: gammaResult.error || 'Generation failed' }).eq('id', generation.id)
      return NextResponse.json({ ...generation, status: 'failed' })
    }
  }

  return NextResponse.json(generation)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { error } = await supabase.from('generations').delete().eq('id', params.id).eq('user_id', user.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createServerSupabase() as AnySupabase
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { data, error } = await supabase.from('generations').update(body).eq('id', params.id).eq('user_id', user.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
