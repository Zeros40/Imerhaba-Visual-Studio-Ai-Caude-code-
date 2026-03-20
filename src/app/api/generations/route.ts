import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'
import { createGammaGeneration, buildMockResult } from '@/lib/gamma/client'
import type { GenerationRequest } from '@/types'

export async function POST(req: NextRequest) {
  const supabase = createServerSupabase()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body: GenerationRequest = await req.json()
  if (!body.brand_name || !body.product || !body.audience) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Create generation record
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: generation, error: dbError } = await (supabase as any)
    .from('generations')
    .insert({
      user_id: user.id,
      project_id: body.project_id || null,
      request: body,
      status: 'pending',
    })
    .select()
    .single()

  if (dbError || !generation) {
    return NextResponse.json({ error: 'Failed to create generation' }, { status: 500 })
  }

  // Start Gamma API generation
  const gammaResult = await createGammaGeneration(body)

  if ('error' in gammaResult) {
    if (process.env.NODE_ENV === 'development') {
      const mockResult = buildMockResult(body)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from('generations').update({
        status: 'completed',
        result: mockResult,
        gamma_id: `mock_${Date.now()}`,
      }).eq('id', generation.id)
      return NextResponse.json({ id: generation.id, status: 'completed' })
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('generations').update({ status: 'failed', error: gammaResult.error }).eq('id', generation.id)
    return NextResponse.json({ error: gammaResult.error }, { status: 500 })
  }

  // Update with gamma_id
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any).from('generations').update({
    gamma_id: gammaResult.gamma_id,
    status: 'processing',
  }).eq('id', generation.id)

  // In development, immediately complete
  if (process.env.NODE_ENV === 'development') {
    const mockResult = buildMockResult(body)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('generations').update({
      status: 'completed',
      result: mockResult,
    }).eq('id', generation.id)
  }

  return NextResponse.json({ id: generation.id, gamma_id: gammaResult.gamma_id })
}

export async function GET(req: NextRequest) {
  const supabase = createServerSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const projectId = searchParams.get('project_id')
  const limit = parseInt(searchParams.get('limit') || '20')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query = (supabase as any)
    .from('generations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (projectId) query = query.eq('project_id', projectId)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
