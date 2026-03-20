import type { GenerationRequest, GenerationResult, Slide } from '@/types'

const GAMMA_API_BASE = process.env.NEXT_PUBLIC_GAMMA_API_BASE || 'https://api.gamma.app/v1'
const GAMMA_API_KEY = process.env.GAMMA_API_KEY

export interface GammaGenerationPayload {
  prompt: string
  mode?: 'presentation' | 'document' | 'webpage'
  theme?: string
  language?: string
  slides_count?: number
}

export interface GammaGenerationResponse {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  url?: string
  slides?: GammaSlide[]
  error?: string
}

export interface GammaSlide {
  index: number
  title: string
  content: string
  image_url?: string
}

/**
 * Build a dynamic prompt for Gamma API based on generation request
 */
export function buildGammaPrompt(req: GenerationRequest): string {
  const lines = [
    `Generate a ${formatDesignType(req.design_type)} for ${req.brand_name}.`,
    `Business type: ${req.business_type}`,
    `Product or service: ${req.product}`,
    `Target audience: ${req.audience}`,
    `Goal: ${req.goal}`,
  ]

  if (req.offer) lines.push(`Offer: ${req.offer}`)
  lines.push(`CTA: ${req.cta}`)
  if (req.platform) lines.push(`Platform: ${req.platform}`)
  lines.push(`Tone: ${req.tone}`)
  lines.push(`Language: ${req.language}`)

  if (req.design_type === 'explainer_slides' && req.slides_count) {
    lines.push(`Number of slides: ${req.slides_count}`)
  }

  lines.push('')
  lines.push('Design requirements:')
  lines.push('- Clean layout with strong visual hierarchy')
  lines.push('- High readability and contrast')
  lines.push('- Clear, prominent CTA')
  lines.push('- Professional structure')
  lines.push('- Brand-consistent styling')

  if (req.image_urls && req.image_urls.length > 0) {
    lines.push('')
    lines.push('Image guidance:')
    lines.push('- Use provided images as main visuals')
    lines.push('- Keep space for text overlay')
    lines.push('- Maintain image quality and composition')
  }

  if (req.variants > 1) {
    lines.push('')
    lines.push(`Return ${req.variants} distinct design concepts with varied layouts and color treatments.`)
  }

  return lines.join('\n')
}

function formatDesignType(type: string): string {
  const map: Record<string, string> = {
    social_post: 'social media post',
    carousel: 'carousel post',
    infographic: 'infographic',
    poster: 'promotional poster',
    diagram: 'diagram',
    explainer_slides: 'explainer slide deck',
  }
  return map[type] || type
}

/**
 * Create a new generation on Gamma API
 */
export async function createGammaGeneration(
  req: GenerationRequest
): Promise<{ gamma_id: string } | { error: string }> {
  const prompt = buildGammaPrompt(req)

  const payload: GammaGenerationPayload = {
    prompt,
    mode: req.design_type === 'explainer_slides' ? 'presentation' : 'document',
    language: req.language,
    slides_count: req.slides_count,
  }

  try {
    const response = await fetch(`${GAMMA_API_BASE}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GAMMA_API_KEY}`,
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const err = await response.text()
      return { error: `Gamma API error: ${err}` }
    }

    const data = await response.json()
    return { gamma_id: data.id }
  } catch (error) {
    // In development without real API key, simulate generation
    if (process.env.NODE_ENV === 'development') {
      const simulatedId = `sim_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
      return { gamma_id: simulatedId }
    }
    return { error: `Network error: ${error}` }
  }
}

/**
 * Poll generation status from Gamma API
 */
export async function pollGammaGeneration(
  gammaId: string
): Promise<GammaGenerationResponse> {
  try {
    const response = await fetch(`${GAMMA_API_BASE}/generations/${gammaId}`, {
      headers: {
        'Authorization': `Bearer ${GAMMA_API_KEY}`,
      },
    })

    if (!response.ok) {
      return { id: gammaId, status: 'failed', error: 'API error' }
    }

    return await response.json()
  } catch {
    // In development, simulate completed status after a delay
    if (process.env.NODE_ENV === 'development') {
      return simulateCompletedGeneration(gammaId)
    }
    return { id: gammaId, status: 'failed', error: 'Network error' }
  }
}

/**
 * Simulate a completed generation for development/demo purposes
 */
export function simulateCompletedGeneration(gammaId: string): GammaGenerationResponse {
  return {
    id: gammaId,
    status: 'completed',
    url: `https://gamma.app/docs/${gammaId}`,
    slides: [
      { index: 0, title: 'Main Visual', content: 'Hero design with brand identity', image_url: undefined },
      { index: 1, title: 'Key Benefits', content: 'Highlighting core value propositions', image_url: undefined },
      { index: 2, title: 'Call to Action', content: 'Clear, compelling CTA design', image_url: undefined },
    ],
  }
}

/**
 * Convert Gamma slides to our internal Slide format
 */
export function convertGammaSlides(gammaSlides: GammaSlide[]): Slide[] {
  return gammaSlides.map((s) => ({
    index: s.index,
    headline: s.title,
    body: s.content,
    visual_direction: 'Professional clean layout with strong hierarchy',
    image_url: s.image_url,
  }))
}

/**
 * Build mock generation result for development
 */
export function buildMockResult(req: GenerationRequest): GenerationResult {
  const designs = Array.from({ length: req.variants }, (_, i) => ({
    id: `design_${i + 1}_${Date.now()}`,
    url: `https://gamma.app/preview/design_${i + 1}`,
    thumbnail_url: `https://placehold.co/600x600/1a1a2e/4f7eff?text=${encodeURIComponent(req.brand_name + '\nDesign ' + (i + 1))}`,
    title: `${req.brand_name} - Variant ${i + 1}`,
    template_type: 'promo_post' as const,
    is_favorite: false,
    metadata: { variant: i + 1, design_type: req.design_type },
  }))

  const slides =
    req.design_type === 'explainer_slides'
      ? Array.from({ length: req.slides_count || 8 }, (_, i) => ({
          index: i,
          headline: getSlideHeadline(i, req),
          body: getSlideBody(i, req),
          visual_direction: getVisualDirection(i),
        }))
      : undefined

  return { designs, slides }
}

function getSlideHeadline(index: number, req: GenerationRequest): string {
  const headlines = [
    `Welcome to ${req.brand_name}`,
    `The Problem We Solve`,
    `Our Solution`,
    `How It Works`,
    `Key Benefits`,
    `Real Results`,
    `Why Choose Us`,
    `Get Started Today`,
  ]
  return headlines[index] || `Slide ${index + 1}`
}

function getSlideBody(index: number, req: GenerationRequest): string {
  const bodies = [
    `${req.business_type} solutions for ${req.audience}.`,
    `${req.audience} struggle with common challenges in their journey.`,
    `${req.product} is designed to eliminate friction and deliver results.`,
    `Simple 3-step process to get started with ${req.brand_name}.`,
    `Key advantages that set ${req.brand_name} apart from alternatives.`,
    `Real outcomes from customers who trusted ${req.brand_name}.`,
    `Our expertise and commitment to ${req.audience} excellence.`,
    `${req.cta} — Start your journey with ${req.brand_name} today.`,
  ]
  return bodies[index] || `Supporting content for slide ${index + 1}.`
}

function getVisualDirection(index: number): string {
  const directions = [
    'Full-screen hero image with brand overlay',
    'Dark background with contrasting problem icons',
    'Split layout: image left, text right',
    'Step-by-step numbered visual flow',
    'Icon grid with benefit cards',
    'Testimonial quote with portrait photo',
    'Team or certification badges layout',
    'Bold CTA with gradient background',
  ]
  return directions[index] || 'Clean minimal layout'
}
