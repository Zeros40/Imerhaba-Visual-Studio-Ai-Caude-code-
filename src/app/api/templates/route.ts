import { NextRequest, NextResponse } from 'next/server'
import { TEMPLATES, getTemplatesForType } from '@/lib/templates'
import type { DesignType } from '@/types'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const designType = searchParams.get('design_type') as DesignType | null

  if (designType) {
    return NextResponse.json(getTemplatesForType(designType))
  }

  return NextResponse.json(TEMPLATES)
}
