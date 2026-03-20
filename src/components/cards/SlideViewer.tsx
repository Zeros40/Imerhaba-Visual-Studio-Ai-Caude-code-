'use client'

import { ChevronLeft, ChevronRight, Video, Download } from 'lucide-react'
import Link from 'next/link'

interface Slide {
  index: number
  headline: string
  body: string
  visual_direction: string
  image_url?: string
}

interface SlideViewerProps {
  slides: Slide[]
  currentSlide: number
  onSlideChange: (index: number) => void
  brandName: string
  generationId: string
}

const SLIDE_COLORS = [
  '#4f7eff', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899',
  '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#14b8a6',
]

export default function SlideViewer({ slides, currentSlide, onSlideChange, brandName, generationId }: SlideViewerProps) {
  const slide = slides[currentSlide]
  if (!slide) return null

  const color = SLIDE_COLORS[currentSlide % SLIDE_COLORS.length]

  return (
    <div className="space-y-6">
      {/* Main preview */}
      <div className="max-w-2xl mx-auto">
        <div
          className="aspect-video rounded-2xl overflow-hidden relative flex flex-col justify-between p-8"
          style={{ background: `linear-gradient(135deg, ${color}20 0%, ${color}05 100%)`, border: `1px solid ${color}30` }}
        >
          {/* Slide number */}
          <div className="flex items-center justify-between">
            <div
              className="text-xs font-bold px-3 py-1.5 rounded-full"
              style={{ background: `${color}20`, color }}
            >
              Slide {currentSlide + 1} / {slides.length}
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: color }}
            >
              {brandName[0]}
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold mb-3 leading-tight">
              {slide.headline}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              {slide.body}
            </p>
          </div>

          {/* Visual direction badge */}
          <div className="flex items-center gap-2">
            <div
              className="text-xs px-3 py-1.5 rounded-full border"
              style={{ borderColor: `${color}30`, color: `${color}`, background: `${color}10` }}
            >
              Visual: {slide.visual_direction}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => onSlideChange(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2a2a3a] text-sm text-gray-400 hover:text-white hover:border-[#4f7eff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => onSlideChange(i)}
                className={`transition-all rounded-full ${
                  i === currentSlide
                    ? 'w-6 h-2 bg-[#4f7eff]'
                    : 'w-2 h-2 bg-[#2a2a3a] hover:bg-[#4f7eff]/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => onSlideChange(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2a2a3a] text-sm text-gray-400 hover:text-white hover:border-[#4f7eff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* All slides list */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-gray-400">All Slides</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {slides.map((s, i) => {
            const c = SLIDE_COLORS[i % SLIDE_COLORS.length]
            return (
              <button
                key={i}
                onClick={() => onSlideChange(i)}
                className={`relative p-3 rounded-xl text-left transition-all ${
                  i === currentSlide
                    ? 'border-2 border-[#4f7eff] bg-[#4f7eff]/10'
                    : 'border border-[#2a2a3a] bg-[#16161e] hover:border-[#2a2a3a]/80 hover:bg-[#1e1e2a]'
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold mb-2"
                  style={{ background: c }}
                >
                  {i + 1}
                </div>
                <p className="text-xs font-medium leading-tight line-clamp-2">{s.headline}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Link
          href={`/generations/${generationId}/video`}
          className="flex items-center gap-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
        >
          <Video className="w-4 h-4" />
          Generate Video
        </Link>
        <button className="flex items-center gap-2 border border-[#2a2a3a] hover:border-[#4f7eff]/30 text-gray-300 hover:text-white text-sm px-5 py-2.5 rounded-xl transition-all">
          <Download className="w-4 h-4" />
          Export Slides
        </button>
      </div>
    </div>
  )
}
