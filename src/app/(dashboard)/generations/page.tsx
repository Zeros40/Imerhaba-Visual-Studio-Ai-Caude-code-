'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Search, Filter, Loader2, Image, Clock, MoreVertical } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import type { Generation } from '@/types'
import { formatRelativeTime, DESIGN_TYPE_LABELS } from '@/lib/utils'

const STATUS_COLORS = {
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  completed: 'bg-green-500/10 text-green-400 border-green-500/20',
  failed: 'bg-red-500/10 text-red-400 border-red-500/20',
}

// Mock data for demo
const MOCK_GENERATIONS: Generation[] = [
  {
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
        { id: 'd1', url: '#', thumbnail_url: '', title: 'Variant 1', template_type: 'promo_post', is_favorite: false, metadata: {} },
        { id: 'd2', url: '#', thumbnail_url: '', title: 'Variant 2', template_type: 'service_post', is_favorite: true, metadata: {} },
        { id: 'd3', url: '#', thumbnail_url: '', title: 'Variant 3', template_type: 'ad_creative', is_favorite: false, metadata: {} },
      ],
    },
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    user_id: 'user1',
    request: {
      design_type: 'carousel',
      brand_name: 'StyleHub',
      business_type: 'E-commerce',
      product: 'Fashion collection',
      audience: 'Fashion enthusiasts 18-35',
      goal: 'Showcase new arrivals',
      cta: 'Shop Now',
      tone: 'Bold',
      language: 'English',
      variants: 2,
    },
    status: 'completed',
    result: {
      designs: [
        { id: 'd4', url: '#', thumbnail_url: '', title: 'Carousel Set 1', template_type: 'carousel_cover', is_favorite: false, metadata: {} },
        { id: 'd5', url: '#', thumbnail_url: '', title: 'Carousel Set 2', template_type: 'carousel_cover', is_favorite: false, metadata: {} },
      ],
    },
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    user_id: 'user1',
    request: {
      design_type: 'explainer_slides',
      brand_name: 'DataFlow',
      business_type: 'Analytics',
      product: 'Business intelligence dashboard',
      audience: 'C-suite executives',
      goal: 'Explain product value',
      cta: 'Book a Demo',
      tone: 'Authoritative',
      language: 'English',
      variants: 1,
      slides_count: 10,
    },
    status: 'completed',
    result: {
      designs: [
        { id: 'd6', url: '#', thumbnail_url: '', title: 'Explainer Deck', template_type: 'educational', is_favorite: true, metadata: {} },
      ],
      slides: Array.from({ length: 10 }, (_, i) => ({
        index: i,
        headline: `Slide ${i + 1} Headline`,
        body: `Supporting content for slide ${i + 1}`,
        visual_direction: 'Clean minimal layout',
      })),
    },
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export default function GenerationsPage() {
  const [generations, setGenerations] = useState<Generation[]>(MOCK_GENERATIONS)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'completed' | 'processing' | 'failed'>('all')

  const filtered = generations.filter((g) => {
    if (filter !== 'all' && g.status !== filter) return false
    if (search) {
      const q = search.toLowerCase()
      const req = g.request as { brand_name?: string; design_type?: string }
      return (
        req.brand_name?.toLowerCase().includes(q) ||
        req.design_type?.toLowerCase().includes(q)
      )
    }
    return true
  })

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="My Designs" subtitle={`${generations.length} total generations`} />

      <div className="p-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search designs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#16161e] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'completed', 'processing', 'failed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                  filter === f
                    ? 'bg-[#4f7eff] text-white'
                    : 'bg-[#16161e] border border-[#2a2a3a] text-gray-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <Link
            href="/create"
            className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Design
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#4f7eff]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Image className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium mb-2">No designs found</h3>
            <p className="text-sm text-gray-500 mb-6">
              {search ? 'Try adjusting your search' : 'Create your first AI-generated design'}
            </p>
            <Link
              href="/create"
              className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Design
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((gen) => {
              const req = gen.request as {
                brand_name: string
                design_type: string
                variants: number
              }
              const designCount = (gen.result as { designs?: unknown[] })?.designs?.length || 0

              return (
                <Link
                  key={gen.id}
                  href={`/generations/${gen.id}`}
                  className="block bg-[#16161e] border border-[#2a2a3a] rounded-xl overflow-hidden hover:border-[#4f7eff]/30 transition-all group card-hover"
                >
                  {/* Thumbnail area */}
                  <div className="h-40 bg-gradient-to-br from-[#4f7eff]/10 to-[#8b5cf6]/10 flex items-center justify-center relative">
                    <Image className="w-12 h-12 text-[#4f7eff]/30" />
                    {/* Variants count */}
                    {designCount > 1 && (
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
                        {designCount} variants
                      </div>
                    )}
                    {/* Status badge */}
                    <div className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full border ${STATUS_COLORS[gen.status]}`}>
                      {gen.status}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{req.brand_name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {DESIGN_TYPE_LABELS[req.design_type] || req.design_type}
                        </p>
                      </div>
                      <button className="text-gray-600 hover:text-gray-300 p-1 rounded opacity-0 group-hover:opacity-100 transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(gen.created_at)}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
