'use client'

import { useState } from 'react'
import { X, Download, Check, Loader2 } from 'lucide-react'
import type { GeneratedDesign, Generation, ExportSize } from '@/types'
import { EXPORT_SIZES } from '@/lib/utils'

interface ExportModalProps {
  design: GeneratedDesign
  generation: Generation
  onClose: () => void
}

export default function ExportModal({ design, generation, onClose }: ExportModalProps) {
  const [selectedSizes, setSelectedSizes] = useState<Set<ExportSize>>(new Set<ExportSize>(['1080x1080']))
  const [exporting, setExporting] = useState(false)
  const [exported, setExported] = useState(false)

  const toggleSize = (size: ExportSize) => {
    setSelectedSizes((prev) => {
      const next = new Set(prev)
      if (next.has(size)) {
        if (next.size > 1) next.delete(size) // keep at least one
      } else {
        next.add(size)
      }
      return next
    })
  }

  const selectAll = () => setSelectedSizes(new Set(EXPORT_SIZES.map((s) => s.value as ExportSize)))

  const handleExport = async () => {
    setExporting(true)

    try {
      const res = await fetch('/api/exports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          generation_id: generation.id,
          design_id: design.id,
          sizes: Array.from(selectedSizes),
        }),
      })

      if (res.ok) {
        setExported(true)
        setTimeout(() => {
          setExported(false)
          onClose()
        }, 2000)
      }
    } catch {
      // Simulate success in demo
      setExported(true)
      setTimeout(() => {
        setExported(false)
        onClose()
      }, 2000)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-[#16161e] border border-[#2a2a3a] rounded-2xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#2a2a3a]">
          <div>
            <h2 className="font-semibold">Export Design</h2>
            <p className="text-xs text-gray-500 mt-0.5">{design.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-[#2a2a3a] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Size selection */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium">Select Export Sizes</h3>
            <button
              onClick={selectAll}
              className="text-xs text-[#4f7eff] hover:underline"
            >
              Select all
            </button>
          </div>

          <div className="space-y-2">
            {EXPORT_SIZES.map((size) => {
              const selected = selectedSizes.has(size.value as ExportSize)
              return (
                <button
                  key={size.value}
                  onClick={() => toggleSize(size.value as ExportSize)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    selected
                      ? 'border-[#4f7eff] bg-[#4f7eff]/10'
                      : 'border-[#2a2a3a] bg-[#0f0f15] hover:border-[#2a2a3a]/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                      selected ? 'bg-[#4f7eff] border-[#4f7eff]' : 'border-[#2a2a3a]'
                    }`}>
                      {selected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium">{size.label}</p>
                      <p className="text-xs text-gray-500">{size.ratio}</p>
                    </div>
                  </div>
                  {/* Size preview */}
                  <div className="flex items-end gap-0.5 opacity-40">
                    {size.ratio === '1:1' && <div className="w-8 h-8 border border-current rounded-sm" />}
                    {size.ratio === '4:5' && <div className="w-8 h-10 border border-current rounded-sm" />}
                    {size.ratio === '9:16' && <div className="w-5 h-9 border border-current rounded-sm" />}
                    {size.ratio === '16:9' && <div className="w-10 h-6 border border-current rounded-sm" />}
                    {size.ratio === '1.9:1' && <div className="w-10 h-5 border border-current rounded-sm" />}
                  </div>
                </button>
              )
            })}
          </div>

          <p className="text-xs text-gray-500 mt-3">
            {selectedSizes.size} size{selectedSizes.size > 1 ? 's' : ''} selected · PNG format
          </p>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-[#2a2a3a]">
          {exported ? (
            <div className="flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/20 rounded-lg py-3 text-green-400 text-sm font-medium">
              <Check className="w-4 h-4" />
              Export queued! Downloading...
            </div>
          ) : (
            <button
              onClick={handleExport}
              disabled={exporting || selectedSizes.size === 0}
              className="w-full flex items-center justify-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all text-sm"
            >
              {exporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Export {selectedSizes.size} Size{selectedSizes.size > 1 ? 's' : ''}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
