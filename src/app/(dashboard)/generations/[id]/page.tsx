'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft, Download, Star, Copy, FolderOpen, Loader2,
  Check, Eye, Play, Maximize2, Heart, Share2, Video,
  ChevronLeft, ChevronRight, Layers
} from 'lucide-react'
import Link from 'next/link'
import TopBar from '@/components/layout/TopBar'
import ExportModal from '@/components/cards/ExportModal'
import EditPanel from '@/components/cards/EditPanel'
import SlideViewer from '@/components/cards/SlideViewer'
import type { Generation, GeneratedDesign, EditControls } from '@/types'
import { DESIGN_TYPE_LABELS, formatRelativeTime } from '@/lib/utils'

const DEFAULT_EDIT: EditControls = {
  logo_position: 'top-left',
  border_style: 'rounded',
  overlay_style: 'none',
  text_alignment: 'left',
  cta_style: 'button',
  corner_radius: 12,
  shadow: false,
}

// Mock completed generation
const MOCK_GENERATION: Generation = {
  id: '1',
  user_id: 'user1',
  request: {
    design_type: 'social_post',
    brand_name: 'Acme Corp',
    business_type: 'SaaS',
    product: 'AI marketing platform',
    audience: 'Marketing managers',
    goal: 'Drive signups',
    cta: 'Start Free Trial',
    tone: 'Professional',
    language: 'English',
    variants: 3,
  },
  status: 'completed',
  result: {
    designs: [
      { id: 'd1', url: '#', thumbnail_url: '', title: 'Bold Blue — Professional', template_type: 'promo_post', is_favorite: false, metadata: { color: '#4f7eff' } },
      { id: 'd2', url: '#', thumbnail_url: '', title: 'Purple Gradient — Modern', template_type: 'service_post', is_favorite: true, metadata: { color: '#8b5cf6' } },
      { id: 'd3', url: '#', thumbnail_url: '', title: 'Dark Minimal — Clean', template_type: 'ad_creative', is_favorite: false, metadata: { color: '#06b6d4' } },
    ],
  },
  created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
}

const DESIGN_COLORS = ['#4f7eff', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899']

export default function GenerationDetailPage() {
  const params = useParams()
  const router = useRouter()

  const [generation, setGeneration] = useState<Generation | null>(null)
  const [loading, setLoading] = useState(true)
  const [polling, setPolling] = useState(false)
  const [selectedDesign, setSelectedDesign] = useState<GeneratedDesign | null>(null)
  const [editControls, setEditControls] = useState<EditControls>(DEFAULT_EDIT)
  const [showExport, setShowExport] = useState(false)
  const [activeTab, setActiveTab] = useState<'designs' | 'slides'>('designs')
  const [favorited, setFavorited] = useState<Set<string>>(new Set())
  const [currentSlide, setCurrentSlide] = useState(0)

  const fetchGeneration = useCallback(async () => {
    try {
      const res = await fetch(`/api/generations/${params.id}`)
      if (!res.ok) throw new Error('Not found')
      const data: Generation = await res.json()
      setGeneration(data)

      const designs = (data.result as { designs?: GeneratedDesign[] })?.designs || []
      if (designs.length > 0 && !selectedDesign) {
        setSelectedDesign(designs[0])
      }

      return data.status
    } catch {
      // Use mock in demo
      setGeneration(MOCK_GENERATION)
      const designs = MOCK_GENERATION.result?.designs || []
      if (designs.length > 0) setSelectedDesign(designs[0])
      return 'completed'
    }
  }, [params.id, selectedDesign])

  useEffect(() => {
    let timer: NodeJS.Timeout

    const init = async () => {
      setLoading(true)
      const status = await fetchGeneration()
      setLoading(false)

      if (status === 'processing' || status === 'pending') {
        setPolling(true)
        const poll = async () => {
          const s = await fetchGeneration()
          if (s === 'processing' || s === 'pending') {
            timer = setTimeout(poll, 3000)
          } else {
            setPolling(false)
          }
        }
        timer = setTimeout(poll, 3000)
      }
    }

    init()
    return () => clearTimeout(timer)
  }, [fetchGeneration])

  const toggleFavorite = (id: string) => {
    setFavorited((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-full">
        <TopBar title="Loading..." />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-10 h-10 animate-spin text-[#4f7eff] mx-auto mb-4" />
            <p className="text-gray-400">Loading your designs...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!generation) {
    return (
      <div className="flex flex-col min-h-full">
        <TopBar title="Not Found" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-400 mb-4">Generation not found</p>
            <Link href="/generations" className="text-[#4f7eff] hover:underline">
              Back to Designs
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const req = generation.request as { brand_name: string; design_type: string; variants: number; slides_count?: number }
  const designs = (generation.result as { designs?: GeneratedDesign[] })?.designs || []
  const slides = (generation.result as { slides?: { index: number; headline: string; body: string; visual_direction: string }[] })?.slides || []
  const isSlides = req.design_type === 'explainer_slides'

  const isPending = generation.status === 'pending' || generation.status === 'processing'

  return (
    <div className="flex flex-col min-h-full">
      <TopBar
        title={req.brand_name}
        subtitle={`${DESIGN_TYPE_LABELS[req.design_type] || req.design_type} · ${formatRelativeTime(generation.created_at)}`}
      />

      {/* Processing state */}
      {isPending && (
        <div className="p-6 flex-1 flex items-center justify-center">
          <div className="max-w-sm text-center">
            <div className="w-20 h-20 rounded-full bg-[#4f7eff]/10 flex items-center justify-center mx-auto mb-6 relative">
              <Loader2 className="w-10 h-10 animate-spin text-[#4f7eff]" />
              <div className="absolute inset-0 rounded-full border-2 border-[#4f7eff]/20 animate-ping" />
            </div>
            <h2 className="text-xl font-bold mb-2">Generating your designs...</h2>
            <p className="text-gray-400 text-sm mb-4">
              AI is crafting {req.variants} unique design variants for {req.brand_name}. This usually takes 10-30 seconds.
            </p>
            <div className="h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#4f7eff] to-[#8b5cf6] rounded-full animate-pulse-slow" style={{ width: '60%' }} />
            </div>
            <p className="text-xs text-gray-500 mt-2">Status: {generation.status}</p>
          </div>
        </div>
      )}

      {/* Completed state */}
      {generation.status === 'completed' && (
        <div className="flex flex-1 overflow-hidden">
          {/* Left: Design grid or slides */}
          <div className="flex-1 overflow-y-auto">
            {/* Toolbar */}
            <div className="flex items-center gap-2 p-4 border-b border-[#2a2a3a] bg-[#16161e]/50">
              <button
                onClick={() => router.back()}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-[#2a2a3a] transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {isSlides && (
                <div className="flex rounded-lg overflow-hidden border border-[#2a2a3a]">
                  <button
                    onClick={() => setActiveTab('designs')}
                    className={`px-3 py-1.5 text-xs font-medium transition-all ${activeTab === 'designs' ? 'bg-[#4f7eff] text-white' : 'bg-[#16161e] text-gray-400 hover:text-white'}`}
                  >
                    Designs
                  </button>
                  <button
                    onClick={() => setActiveTab('slides')}
                    className={`px-3 py-1.5 text-xs font-medium transition-all ${activeTab === 'slides' ? 'bg-[#4f7eff] text-white' : 'bg-[#16161e] text-gray-400 hover:text-white'}`}
                  >
                    Slides ({slides.length})
                  </button>
                </div>
              )}

              <div className="ml-auto flex items-center gap-2">
                {polling && (
                  <div className="flex items-center gap-1.5 text-xs text-[#4f7eff]">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Refreshing
                  </div>
                )}
                <span className="text-xs text-gray-500">{designs.length} variants</span>
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'designs' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {designs.map((design, i) => {
                    const color = (design.metadata as { color?: string }).color || DESIGN_COLORS[i % DESIGN_COLORS.length]
                    const isFav = favorited.has(design.id) || design.is_favorite
                    const isSelected = selectedDesign?.id === design.id

                    return (
                      <div
                        key={design.id}
                        onClick={() => setSelectedDesign(design)}
                        className={`design-card group relative bg-[#16161e] rounded-xl border overflow-hidden cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#4f7eff] shadow-[0_0_20px_rgba(79,126,255,0.2)]'
                            : 'border-[#2a2a3a] hover:border-[#2a2a3a]/80'
                        }`}
                      >
                        {/* Design preview */}
                        <div
                          className="aspect-square flex items-center justify-center relative overflow-hidden"
                          style={{ background: `linear-gradient(135deg, ${color}20, ${color}05)` }}
                        >
                          {/* Simulated design preview */}
                          <div className="w-full h-full p-6 flex flex-col justify-between">
                            <div className="flex items-start justify-between">
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                style={{ background: color }}
                              >
                                {req.brand_name[0]}
                              </div>
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ background: color }}
                              />
                            </div>
                            <div>
                              <div
                                className="h-2 rounded-full mb-2 w-3/4"
                                style={{ background: color }}
                              />
                              <div className="h-1.5 rounded-full mb-1.5 w-full opacity-30" style={{ background: color }} />
                              <div className="h-1.5 rounded-full w-2/3 opacity-20" style={{ background: color }} />
                              <div
                                className="mt-4 px-3 py-1.5 rounded-lg text-white text-xs font-medium inline-block"
                                style={{ background: color }}
                              >
                                {(generation.request as { cta?: string }).cta || 'Get Started'}
                              </div>
                            </div>
                          </div>

                          {/* Hover overlay */}
                          <div className="design-overlay absolute inset-0 bg-black/60 flex items-center justify-center gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedDesign(design) }}
                              className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                              title="Preview"
                            >
                              <Eye className="w-4 h-4 text-white" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setShowExport(true) }}
                              className="w-9 h-9 bg-[#4f7eff] rounded-lg flex items-center justify-center hover:bg-[#3d6cef] transition-colors"
                              title="Export"
                            >
                              <Download className="w-4 h-4 text-white" />
                            </button>
                          </div>

                          {/* Selected indicator */}
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-6 h-6 bg-[#4f7eff] rounded-full flex items-center justify-center">
                              <Check className="w-3.5 h-3.5 text-white" />
                            </div>
                          )}
                        </div>

                        {/* Card footer */}
                        <div className="p-3 flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{design.title}</p>
                            <p className="text-xs text-gray-500">Variant {i + 1}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleFavorite(design.id) }}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#2a2a3a] transition-colors"
                            >
                              <Heart
                                className={`w-3.5 h-3.5 ${isFav ? 'fill-red-400 text-red-400' : 'text-gray-500 hover:text-red-400'}`}
                              />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setShowExport(true) }}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#2a2a3a] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5 text-gray-500 hover:text-[#4f7eff]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <SlideViewer
                  slides={slides}
                  currentSlide={currentSlide}
                  onSlideChange={setCurrentSlide}
                  brandName={req.brand_name}
                  generationId={generation.id}
                />
              )}
            </div>
          </div>

          {/* Right: Edit Panel */}
          {activeTab === 'designs' && (
            <EditPanel
              design={selectedDesign}
              controls={editControls}
              onChange={setEditControls}
              onExport={() => setShowExport(true)}
              generation={generation}
            />
          )}
        </div>
      )}

      {/* Failed state */}
      {generation.status === 'failed' && (
        <div className="p-6 flex-1 flex items-center justify-center">
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <h2 className="text-lg font-bold mb-2">Generation Failed</h2>
            <p className="text-sm text-gray-400 mb-6">
              {generation.error || 'An unexpected error occurred during generation.'}
            </p>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all"
            >
              Try Again
            </Link>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExport && selectedDesign && (
        <ExportModal
          design={selectedDesign}
          generation={generation}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  )
}
