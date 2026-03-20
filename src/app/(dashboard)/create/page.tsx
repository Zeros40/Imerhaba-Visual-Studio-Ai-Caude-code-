'use client'

import { useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Sparkles, Image, Upload, X, ChevronDown, Loader2,
  Layout, BarChart2, Video, FileText, Grid3X3,
  AlertCircle, Check, Info
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import type { DesignType, TemplateType, GenerationRequest } from '@/types'
import {
  TONE_OPTIONS, PLATFORM_OPTIONS, LANGUAGE_OPTIONS,
  TEMPLATE_LABELS, cn
} from '@/lib/utils'

const DESIGN_TYPES = [
  { value: 'social_post', label: 'Social Post', icon: Image, desc: 'Instagram, Facebook, LinkedIn, Twitter', platforms: true },
  { value: 'carousel', label: 'Carousel', icon: Grid3X3, desc: 'Multi-slide swipeable posts', platforms: true },
  { value: 'infographic', label: 'Infographic', icon: BarChart2, desc: 'Data-driven visual stories', platforms: false },
  { value: 'poster', label: 'Poster', icon: Layout, desc: 'Event, promo, and ad posters', platforms: false },
  { value: 'diagram', label: 'Diagram', icon: FileText, desc: 'Process, flow, and concept diagrams', platforms: false },
  { value: 'explainer_slides', label: 'Explainer Slides', icon: Video, desc: '8-10 slides that tell your story', platforms: false },
]

const TEMPLATES: { value: TemplateType; label: string; types: DesignType[] }[] = [
  { value: 'promo_post', label: 'Promo Post', types: ['social_post', 'poster'] },
  { value: 'service_post', label: 'Service Post', types: ['social_post', 'carousel'] },
  { value: 'discount_offer', label: 'Discount Offer', types: ['social_post', 'poster'] },
  { value: 'carousel_cover', label: 'Carousel Cover', types: ['carousel'] },
  { value: 'carousel_slide', label: 'Carousel Slide', types: ['carousel'] },
  { value: 'testimonial', label: 'Testimonial', types: ['social_post', 'carousel'] },
  { value: 'quote', label: 'Quote', types: ['social_post', 'poster'] },
  { value: 'educational', label: 'Educational', types: ['infographic', 'carousel', 'explainer_slides'] },
  { value: 'before_after', label: 'Before & After', types: ['social_post', 'carousel'] },
  { value: 'event', label: 'Event', types: ['poster', 'social_post'] },
  { value: 'booking_cta', label: 'Booking CTA', types: ['social_post', 'poster'] },
  { value: 'ad_creative', label: 'Ad Creative', types: ['social_post', 'poster'] },
]

interface FormData {
  design_type: DesignType
  template_type: TemplateType | ''
  brand_name: string
  business_type: string
  product: string
  audience: string
  goal: string
  offer: string
  cta: string
  tone: string
  language: string
  platform: string
  variants: number
  slides_count: number
}

const defaultForm: FormData = {
  design_type: 'social_post',
  template_type: '',
  brand_name: '',
  business_type: '',
  product: '',
  audience: '',
  goal: '',
  offer: '',
  cta: 'Get Started',
  tone: 'Professional',
  language: 'English',
  platform: 'Instagram',
  variants: 2,
  slides_count: 8,
}

export default function CreatePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState<FormData>({
    ...defaultForm,
    design_type: (searchParams.get('type') as DesignType) || 'social_post',
  })
  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (key: keyof FormData, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const selectedType = DESIGN_TYPES.find((t) => t.value === form.design_type)
  const availableTemplates = TEMPLATES.filter((t) => t.types.includes(form.design_type))

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const valid = files.filter((f) => f.type.startsWith('image/') && f.size < 10_000_000)

    const newImages = [...images, ...valid].slice(0, 5)
    setImages(newImages)

    const previews = newImages.map((f) => URL.createObjectURL(f))
    setImagePreviews(previews)
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    const newPreviews = imagePreviews.filter((_, i) => i !== index)
    setImages(newImages)
    setImagePreviews(newPreviews)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.brand_name || !form.product || !form.audience) {
      setError('Please fill in brand name, product/service, and target audience.')
      return
    }

    setError('')
    setLoading(true)

    try {
      const req: GenerationRequest = {
        design_type: form.design_type,
        brand_name: form.brand_name,
        business_type: form.business_type,
        product: form.product,
        audience: form.audience,
        goal: form.goal,
        offer: form.offer || undefined,
        cta: form.cta,
        tone: form.tone,
        language: form.language,
        platform: form.platform || undefined,
        variants: form.variants,
        slides_count: form.design_type === 'explainer_slides' ? form.slides_count : undefined,
        template_type: form.template_type || undefined,
      }

      const response = await fetch('/api/generations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Generation failed')
      }

      const { id } = await response.json()
      router.push(`/generations/${id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
  }

  const inputCls = 'w-full px-3 py-2.5 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] focus:ring-1 focus:ring-[#4f7eff] transition-colors text-sm'
  const labelCls = 'block text-sm font-medium text-gray-300 mb-1.5'

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Create Design" subtitle="AI-powered visual content generation" />

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col lg:flex-row">
        {/* Main Form */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto p-6 space-y-8">
            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Step 1: Design Type */}
            <section>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">1</span>
                Choose Design Type
                <span className="text-red-400 text-sm">*</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {DESIGN_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => { set('design_type', type.value); set('template_type', '') }}
                    className={cn(
                      'flex flex-col items-start p-4 rounded-xl border text-left transition-all',
                      form.design_type === type.value
                        ? 'border-[#4f7eff] bg-[#4f7eff]/10 text-white'
                        : 'border-[#2a2a3a] bg-[#16161e] text-gray-400 hover:border-[#2a2a3a]/80 hover:text-gray-300 hover:bg-[#1e1e2a]'
                    )}
                  >
                    <type.icon className={cn('w-5 h-5 mb-2', form.design_type === type.value ? 'text-[#4f7eff]' : 'text-gray-500')} />
                    <span className="text-sm font-semibold">{type.label}</span>
                    <span className="text-xs mt-0.5 opacity-70">{type.desc}</span>
                    {form.design_type === type.value && (
                      <Check className="w-4 h-4 text-[#4f7eff] mt-2" />
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Template */}
            {availableTemplates.length > 0 && (
              <section>
                <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">2</span>
                  Select Template
                  <span className="text-xs text-gray-500 font-normal">(optional)</span>
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => set('template_type', '')}
                    className={cn(
                      'p-3 rounded-lg border text-sm font-medium text-left transition-all',
                      form.template_type === ''
                        ? 'border-[#4f7eff] bg-[#4f7eff]/10 text-[#4f7eff]'
                        : 'border-[#2a2a3a] bg-[#16161e] text-gray-400 hover:bg-[#1e1e2a]'
                    )}
                  >
                    Auto Select
                    <span className="block text-xs font-normal mt-0.5 opacity-70">AI chooses best</span>
                  </button>
                  {availableTemplates.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => set('template_type', t.value)}
                      className={cn(
                        'p-3 rounded-lg border text-sm font-medium text-left transition-all',
                        form.template_type === t.value
                          ? 'border-[#4f7eff] bg-[#4f7eff]/10 text-[#4f7eff]'
                          : 'border-[#2a2a3a] bg-[#16161e] text-gray-400 hover:bg-[#1e1e2a]'
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Step 3: Brand Info */}
            <section>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">3</span>
                Brand & Business Info
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>
                    Brand Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.brand_name}
                    onChange={(e) => set('brand_name', e.target.value)}
                    placeholder="e.g., Acme Corp"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls}>Business Type</label>
                  <input
                    type="text"
                    value={form.business_type}
                    onChange={(e) => set('business_type', e.target.value)}
                    placeholder="e.g., SaaS, E-commerce, Agency"
                    className={inputCls}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelCls}>
                    Product / Service <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.product}
                    onChange={(e) => set('product', e.target.value)}
                    placeholder="e.g., AI-powered email marketing platform"
                    className={inputCls}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Step 4: Audience & Goal */}
            <section>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">4</span>
                Audience & Goal
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelCls}>
                    Target Audience <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.audience}
                    onChange={(e) => set('audience', e.target.value)}
                    placeholder="e.g., Small business owners aged 25-45"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls}>Goal</label>
                  <input
                    type="text"
                    value={form.goal}
                    onChange={(e) => set('goal', e.target.value)}
                    placeholder="e.g., Drive trial signups, increase awareness"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Offer (optional)</label>
                  <input
                    type="text"
                    value={form.offer}
                    onChange={(e) => set('offer', e.target.value)}
                    placeholder="e.g., 30% off first month"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Call to Action</label>
                  <input
                    type="text"
                    value={form.cta}
                    onChange={(e) => set('cta', e.target.value)}
                    placeholder="e.g., Start Free Trial"
                    className={inputCls}
                  />
                </div>
              </div>
            </section>

            {/* Step 5: Style Settings */}
            <section>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">5</span>
                Style & Format
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Tone</label>
                  <select
                    value={form.tone}
                    onChange={(e) => set('tone', e.target.value)}
                    className={inputCls}
                  >
                    {TONE_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Language</label>
                  <select
                    value={form.language}
                    onChange={(e) => set('language', e.target.value)}
                    className={inputCls}
                  >
                    {LANGUAGE_OPTIONS.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
                {selectedType?.platforms && (
                  <div>
                    <label className={labelCls}>Platform</label>
                    <select
                      value={form.platform}
                      onChange={(e) => set('platform', e.target.value)}
                      className={inputCls}
                    >
                      {PLATFORM_OPTIONS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className={labelCls}>
                    Number of Variants
                    <span className="ml-1 text-gray-500">(1-5)</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={form.variants}
                    onChange={(e) => set('variants', parseInt(e.target.value))}
                    className="w-full accent-[#4f7eff]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1</span>
                    <span className="font-medium text-[#4f7eff]">{form.variants} variant{form.variants > 1 ? 's' : ''}</span>
                    <span>5</span>
                  </div>
                </div>
                {form.design_type === 'explainer_slides' && (
                  <div>
                    <label className={labelCls}>
                      Number of Slides
                      <span className="ml-1 text-gray-500">(8-15)</span>
                    </label>
                    <input
                      type="range"
                      min="8"
                      max="15"
                      value={form.slides_count}
                      onChange={(e) => set('slides_count', parseInt(e.target.value))}
                      className="w-full accent-[#4f7eff]"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>8</span>
                      <span className="font-medium text-[#4f7eff]">{form.slides_count} slides</span>
                      <span>15</span>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Step 6: Images */}
            <section>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4f7eff] text-white text-xs flex items-center justify-center font-bold">6</span>
                Upload Images
                <span className="text-xs text-gray-500 font-normal">(optional, max 5)</span>
              </h2>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />

              {imagePreviews.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-3">
                  {imagePreviews.map((preview, i) => (
                    <div key={i} className="relative w-20 h-20">
                      <img
                        src={preview}
                        alt={`Upload ${i + 1}`}
                        className="w-full h-full object-cover rounded-lg border border-[#2a2a3a]"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {imagePreviews.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-3 w-full p-4 rounded-xl border-2 border-dashed border-[#2a2a3a] hover:border-[#4f7eff]/50 hover:bg-[#4f7eff]/5 transition-all text-gray-500 hover:text-gray-300 group"
                >
                  <Upload className="w-5 h-5 group-hover:text-[#4f7eff] transition-colors" />
                  <div className="text-left">
                    <p className="text-sm font-medium">Upload images</p>
                    <p className="text-xs">PNG, JPG, WebP up to 10MB each</p>
                  </div>
                </button>
              )}

              {imagePreviews.length > 0 && (
                <div className="flex items-start gap-2 mt-2 text-xs text-gray-500 bg-[#4f7eff]/5 border border-[#4f7eff]/10 rounded-lg p-3">
                  <Info className="w-3.5 h-3.5 text-[#4f7eff] flex-shrink-0 mt-0.5" />
                  Your images will be used as main visuals in the generated designs, with space preserved for text overlay.
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Right Side Panel */}
        <div className="lg:w-80 border-t lg:border-t-0 lg:border-l border-[#2a2a3a] bg-[#16161e] flex flex-col">
          <div className="p-5 flex-1 overflow-y-auto">
            {/* Summary */}
            <h3 className="font-semibold mb-4 text-sm">Generation Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Design Type</span>
                <span className="font-medium text-[#4f7eff]">
                  {DESIGN_TYPES.find(t => t.value === form.design_type)?.label || '—'}
                </span>
              </div>
              {form.template_type && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Template</span>
                  <span className="font-medium">{TEMPLATE_LABELS[form.template_type]}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Brand</span>
                <span className="font-medium truncate max-w-[150px]">{form.brand_name || '—'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Tone</span>
                <span className="font-medium">{form.tone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Language</span>
                <span className="font-medium">{form.language}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Variants</span>
                <span className="font-medium">{form.variants}</span>
              </div>
              {form.design_type === 'explainer_slides' && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Slides</span>
                  <span className="font-medium">{form.slides_count}</span>
                </div>
              )}
              {imagePreviews.length > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Images</span>
                  <span className="font-medium">{imagePreviews.length} uploaded</span>
                </div>
              )}
            </div>

            <div className="h-px bg-[#2a2a3a] mb-6" />

            {/* Prompt Preview */}
            <div className="bg-[#0f0f15] border border-[#2a2a3a] rounded-lg p-3 mb-6">
              <p className="text-xs font-medium text-gray-400 mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                AI Prompt Preview
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">
                {form.brand_name
                  ? `Generate a ${DESIGN_TYPES.find(t => t.value === form.design_type)?.label.toLowerCase()} for ${form.brand_name}. ${form.product ? `Product: ${form.product}.` : ''} ${form.audience ? `Audience: ${form.audience}.` : ''} Tone: ${form.tone}. Language: ${form.language}.`
                  : 'Fill in the form to see your prompt...'}
              </p>
            </div>

            {/* Credits info */}
            <div className="bg-[#0f0f15] border border-[#2a2a3a] rounded-lg p-3 mb-6">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Generation cost</span>
                <span className="text-[#4f7eff] font-semibold">1 credit</span>
              </div>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-gray-400">Remaining</span>
                <span className="font-medium">7/10 credits</span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="p-5 border-t border-[#2a2a3a]">
            <button
              type="submit"
              disabled={loading || !form.brand_name || !form.product || !form.audience}
              className="w-full flex items-center justify-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(79,126,255,0.4)] text-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Design
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-500 mt-2">
              AI generation takes 10-30 seconds
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
