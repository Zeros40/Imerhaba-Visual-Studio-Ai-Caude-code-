'use client'

import { Download, Copy, FolderOpen, Share2, Video } from 'lucide-react'
import type { GeneratedDesign, EditControls, Generation } from '@/types'
import Link from 'next/link'

interface EditPanelProps {
  design: GeneratedDesign | null
  controls: EditControls
  onChange: (controls: EditControls) => void
  onExport: () => void
  generation: Generation
}

const LOGO_POSITIONS = [
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'bottom-left', label: 'Bot. Left' },
  { value: 'bottom-right', label: 'Bot. Right' },
  { value: 'center', label: 'Center' },
] as const

const BORDER_STYLES = [
  { value: 'none', label: 'None' },
  { value: 'solid', label: 'Solid' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'thick', label: 'Thick' },
] as const

const OVERLAY_STYLES = [
  { value: 'none', label: 'None' },
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'gradient', label: 'Gradient' },
  { value: 'blur', label: 'Blur' },
] as const

const TEXT_ALIGNMENTS = [
  { value: 'left', label: '←' },
  { value: 'center', label: '↔' },
  { value: 'right', label: '→' },
] as const

const CTA_STYLES = [
  { value: 'button', label: 'Button' },
  { value: 'underline', label: 'Underline' },
  { value: 'badge', label: 'Badge' },
  { value: 'arrow', label: 'Arrow' },
] as const

export default function EditPanel({ design, controls, onChange, onExport, generation }: EditPanelProps) {
  const set = <K extends keyof EditControls>(key: K, value: EditControls[K]) => {
    onChange({ ...controls, [key]: value })
  }

  const btnCls = (active: boolean) =>
    `px-2 py-1.5 rounded-md text-xs font-medium transition-all ${
      active
        ? 'bg-[#4f7eff] text-white'
        : 'bg-[#0f0f15] border border-[#2a2a3a] text-gray-400 hover:text-white hover:border-[#4f7eff]/30'
    }`

  const req = generation.request as { design_type: string; brand_name: string }
  const isSlides = req.design_type === 'explainer_slides'

  return (
    <div className="w-72 border-l border-[#2a2a3a] bg-[#16161e] flex flex-col overflow-y-auto flex-shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#2a2a3a]">
        <h3 className="font-semibold text-sm mb-0.5">Edit Controls</h3>
        <p className="text-xs text-gray-500">Light adjustments, no drag-drop</p>
      </div>

      {!design ? (
        <div className="p-4 text-center text-sm text-gray-500">
          Select a design to edit
        </div>
      ) : (
        <div className="flex-1 p-4 space-y-5">
          {/* Logo Position */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">Logo Position</label>
            <div className="grid grid-cols-3 gap-1.5">
              {LOGO_POSITIONS.map((pos) => (
                <button
                  key={pos.value}
                  onClick={() => set('logo_position', pos.value)}
                  className={btnCls(controls.logo_position === pos.value)}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          {/* Border Style */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">Border Style</label>
            <div className="grid grid-cols-2 gap-1.5">
              {BORDER_STYLES.map((style) => (
                <button
                  key={style.value}
                  onClick={() => set('border_style', style.value)}
                  className={btnCls(controls.border_style === style.value)}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overlay Style */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">Image Overlay</label>
            <div className="grid grid-cols-3 gap-1.5">
              {OVERLAY_STYLES.map((style) => (
                <button
                  key={style.value}
                  onClick={() => set('overlay_style', style.value)}
                  className={btnCls(controls.overlay_style === style.value)}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Text Alignment */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">Text Alignment</label>
            <div className="flex gap-1.5">
              {TEXT_ALIGNMENTS.map((align) => (
                <button
                  key={align.value}
                  onClick={() => set('text_alignment', align.value)}
                  className={`flex-1 ${btnCls(controls.text_alignment === align.value)}`}
                >
                  {align.label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Style */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">CTA Style</label>
            <div className="grid grid-cols-2 gap-1.5">
              {CTA_STYLES.map((style) => (
                <button
                  key={style.value}
                  onClick={() => set('cta_style', style.value)}
                  className={btnCls(controls.cta_style === style.value)}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Corner Radius */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-400">Corner Radius</label>
              <span className="text-xs text-[#4f7eff]">{controls.corner_radius}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={controls.corner_radius}
              onChange={(e) => set('corner_radius', parseInt(e.target.value))}
              className="w-full accent-[#4f7eff]"
            />
          </div>

          {/* Shadow Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-400">Drop Shadow</label>
            <button
              onClick={() => set('shadow', !controls.shadow)}
              className={`relative w-10 h-5 rounded-full transition-colors ${controls.shadow ? 'bg-[#4f7eff]' : 'bg-[#2a2a3a]'}`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${controls.shadow ? 'translate-x-5' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="p-4 border-t border-[#2a2a3a] space-y-2">
        <button
          onClick={onExport}
          className="w-full flex items-center justify-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold py-2.5 rounded-lg transition-all text-sm"
        >
          <Download className="w-4 h-4" />
          Export Design
        </button>

        <div className="grid grid-cols-3 gap-2">
          <button className="flex items-center justify-center gap-1 py-2 rounded-lg border border-[#2a2a3a] text-gray-400 hover:text-white hover:border-[#4f7eff]/30 text-xs transition-all">
            <Copy className="w-3.5 h-3.5" />
            Duplicate
          </button>
          <Link
            href="/projects"
            className="flex items-center justify-center gap-1 py-2 rounded-lg border border-[#2a2a3a] text-gray-400 hover:text-white hover:border-[#4f7eff]/30 text-xs transition-all"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            Save
          </Link>
          <button className="flex items-center justify-center gap-1 py-2 rounded-lg border border-[#2a2a3a] text-gray-400 hover:text-white hover:border-[#4f7eff]/30 text-xs transition-all">
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>

        {isSlides && (
          <Link
            href={`/generations/${generation.id}/video`}
            className="w-full flex items-center justify-center gap-2 border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 hover:bg-[#8b5cf6]/20 text-[#8b5cf6] font-semibold py-2.5 rounded-lg transition-all text-sm"
          >
            <Video className="w-4 h-4" />
            Generate Video
          </Link>
        )}
      </div>
    </div>
  )
}
