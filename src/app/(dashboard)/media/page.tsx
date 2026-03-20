'use client'

import { useState, useRef } from 'react'
import { Upload, Search, Image, FileImage, Star, Trash2, Download, Filter, Plus } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import { formatFileSize, formatRelativeTime } from '@/lib/utils'
import type { Asset } from '@/types'

const MOCK_ASSETS: Asset[] = [
  { id: '1', user_id: 'u1', name: 'brand-hero.jpg', url: '', type: 'image', size: 2048000, mime_type: 'image/jpeg', created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: '2', user_id: 'u1', name: 'company-logo.png', url: '', type: 'logo', size: 256000, mime_type: 'image/png', created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '3', user_id: 'u1', name: 'product-photo-1.jpg', url: '', type: 'image', size: 3145728, mime_type: 'image/jpeg', created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '4', user_id: 'u1', name: 'generated-post-1.png', url: '', type: 'generated', size: 1024000, mime_type: 'image/png', created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '5', user_id: 'u1', name: 'team-photo.jpg', url: '', type: 'image', size: 4194304, mime_type: 'image/jpeg', created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '6', user_id: 'u1', name: 'icon-set.png', url: '', type: 'image', size: 512000, mime_type: 'image/png', created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
]

const ASSET_TYPE_COLORS: Record<string, string> = {
  image: '#4f7eff',
  logo: '#8b5cf6',
  generated: '#06b6d4',
}

type FilterType = 'all' | 'image' | 'logo' | 'generated'

export default function MediaLibraryPage() {
  const [assets, setAssets] = useState<Asset[]>(MOCK_ASSETS)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filtered = assets.filter((a) => {
    if (filter !== 'all' && a.type !== filter) return false
    return a.name.toLowerCase().includes(search.toLowerCase())
  })

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleUpload = (files: FileList | null) => {
    if (!files) return
    const newAssets: Asset[] = Array.from(files).map((f, i) => ({
      id: `new_${Date.now()}_${i}`,
      user_id: 'u1',
      name: f.name,
      url: URL.createObjectURL(f),
      type: 'image' as const,
      size: f.size,
      mime_type: f.type,
      created_at: new Date().toISOString(),
    }))
    setAssets([...newAssets, ...assets])
  }

  const handleDelete = (ids: string[]) => {
    setAssets(assets.filter((a) => !ids.includes(a.id)))
    setSelectedIds(new Set())
  }

  const totalSize = assets.reduce((sum, a) => sum + a.size, 0)

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Media Library" subtitle={`${assets.length} files · ${formatFileSize(totalSize)}`} />

      <div className="p-6 space-y-6">
        {/* Upload area */}
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
            dragging
              ? 'border-[#4f7eff] bg-[#4f7eff]/10'
              : 'border-[#2a2a3a] hover:border-[#4f7eff]/50 hover:bg-[#1e1e2a]'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            handleUpload(e.dataTransfer.files)
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
          />
          <Upload className={`w-8 h-8 mx-auto mb-3 ${dragging ? 'text-[#4f7eff]' : 'text-gray-500'}`} />
          <p className="font-medium mb-1">{dragging ? 'Drop to upload' : 'Drop files here or click to browse'}</p>
          <p className="text-sm text-gray-500 mb-4">PNG, JPG, SVG, WebP · Max 10MB per file</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            Upload Files
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#16161e] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'image', 'logo', 'generated'] as FilterType[]).map((f) => (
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
          {selectedIds.size > 0 && (
            <button
              onClick={() => handleDelete(Array.from(selectedIds))}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-medium transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete ({selectedIds.size})
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileImage className="w-12 h-12 text-gray-600 mb-4" />
            <p className="text-gray-400">No files found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((asset) => {
              const color = ASSET_TYPE_COLORS[asset.type] || '#4f7eff'
              const selected = selectedIds.has(asset.id)

              return (
                <div
                  key={asset.id}
                  onClick={() => toggleSelect(asset.id)}
                  className={`group relative rounded-xl border overflow-hidden cursor-pointer transition-all ${
                    selected
                      ? 'border-[#4f7eff] ring-1 ring-[#4f7eff]'
                      : 'border-[#2a2a3a] hover:border-[#4f7eff]/30'
                  }`}
                >
                  {/* Image preview */}
                  <div
                    className="aspect-square flex items-center justify-center relative"
                    style={{ background: `${color}10` }}
                  >
                    {asset.url && asset.url.startsWith('blob:') ? (
                      <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                    ) : (
                      <Image className="w-8 h-8" style={{ color }} />
                    )}

                    {/* Type badge */}
                    <div
                      className="absolute top-1.5 left-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-semibold capitalize"
                      style={{ background: `${color}20`, color }}
                    >
                      {asset.type}
                    </div>

                    {/* Selection overlay */}
                    {selected && (
                      <div className="absolute inset-0 bg-[#4f7eff]/20 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-[#4f7eff] flex items-center justify-center">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                      <button
                        onClick={(e) => { e.stopPropagation() }}
                        className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5 text-white" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete([asset.id]) }}
                        className="w-7 h-7 bg-red-500/20 rounded-lg flex items-center justify-center hover:bg-red-500/40 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  </div>

                  {/* File info */}
                  <div className="p-2 bg-[#16161e]">
                    <p className="text-xs font-medium truncate">{asset.name}</p>
                    <p className="text-[10px] text-gray-500">{formatFileSize(asset.size)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-6 text-xs text-gray-500 pt-2 border-t border-[#2a2a3a]">
          <span>{assets.filter(a => a.type === 'image').length} images</span>
          <span>{assets.filter(a => a.type === 'logo').length} logos</span>
          <span>{assets.filter(a => a.type === 'generated').length} generated</span>
          <span className="ml-auto">Total: {formatFileSize(totalSize)}</span>
        </div>
      </div>
    </div>
  )
}
