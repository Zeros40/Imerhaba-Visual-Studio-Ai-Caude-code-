'use client'

import { useState } from 'react'
import { Download, Search, Filter, Image, Clock, ExternalLink } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import { formatRelativeTime } from '@/lib/utils'

const MOCK_EXPORTS = [
  { id: '1', design_title: 'Summer Sale Promo', brand: 'Acme Corp', size: '1080x1080', created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), color: '#4f7eff' },
  { id: '2', design_title: 'Summer Sale Promo', brand: 'Acme Corp', size: '1080x1920', created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), color: '#4f7eff' },
  { id: '3', design_title: 'Product Launch', brand: 'StyleHub', size: '1080x1080', created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), color: '#8b5cf6' },
  { id: '4', design_title: 'Explainer Deck - Slide 1', brand: 'DataFlow', size: '1280x720', created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), color: '#06b6d4' },
  { id: '5', design_title: 'Brand Poster', brand: 'Acme Corp', size: '1200x628', created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), color: '#f97316' },
  { id: '6', design_title: 'Event Flyer', brand: 'EventCo', size: '1080x1350', created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), color: '#ec4899' },
]

const SIZE_LABELS: Record<string, string> = {
  '1080x1080': 'Square (1:1)',
  '1080x1350': 'Portrait (4:5)',
  '1080x1920': 'Story (9:16)',
  '1280x720': 'Landscape (16:9)',
  '1200x628': 'Banner (1.9:1)',
}

export default function ExportsPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const sizes = ['all', ...Array.from(new Set(MOCK_EXPORTS.map(e => e.size)))]

  const filtered = MOCK_EXPORTS.filter((e) => {
    if (filter !== 'all' && e.size !== filter) return false
    return (
      e.design_title.toLowerCase().includes(search.toLowerCase()) ||
      e.brand.toLowerCase().includes(search.toLowerCase())
    )
  })

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Exports" subtitle={`${MOCK_EXPORTS.length} exported files`} />

      <div className="p-6 space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search exports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#16161e] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2.5 bg-[#16161e] border border-[#2a2a3a] rounded-lg text-white text-sm focus:outline-none focus:border-[#4f7eff]"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? 'All Sizes' : SIZE_LABELS[s] || s}
              </option>
            ))}
          </select>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Exports', value: MOCK_EXPORTS.length },
            { label: 'Square (1:1)', value: MOCK_EXPORTS.filter(e => e.size === '1080x1080').length },
            { label: 'Story (9:16)', value: MOCK_EXPORTS.filter(e => e.size === '1080x1920').length },
            { label: 'Landscape', value: MOCK_EXPORTS.filter(e => e.size === '1280x720').length },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-4">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-4 py-3 border-b border-[#2a2a3a] text-xs font-medium text-gray-500 uppercase tracking-wide">
            <span>Design</span>
            <span>Size</span>
            <span>Date</span>
            <span>Action</span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Download className="w-8 h-8 text-gray-600 mb-3" />
              <p className="text-gray-400 text-sm">No exports found</p>
            </div>
          ) : (
            <div className="divide-y divide-[#2a2a3a]">
              {filtered.map((exp) => (
                <div key={exp.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-4 py-3 hover:bg-[#1e1e2a] transition-colors group">
                  {/* Design */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                      style={{ background: `${exp.color}20` }}
                    >
                      <Image className="w-4 h-4" style={{ color: exp.color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{exp.design_title}</p>
                      <p className="text-xs text-gray-500">{exp.brand}</p>
                    </div>
                  </div>

                  {/* Size */}
                  <div className="text-right">
                    <span className="text-xs font-mono bg-[#0f0f15] border border-[#2a2a3a] px-2 py-1 rounded">
                      {exp.size}
                    </span>
                  </div>

                  {/* Date */}
                  <div className="text-right">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(exp.created_at)}
                    </span>
                  </div>

                  {/* Action */}
                  <div className="flex items-center gap-1">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-[#4f7eff] hover:bg-[#4f7eff]/10 transition-all opacity-0 group-hover:opacity-100">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-[#2a2a3a] transition-all opacity-0 group-hover:opacity-100">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
