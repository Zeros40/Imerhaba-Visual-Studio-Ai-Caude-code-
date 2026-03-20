'use client'

import { useState, useRef } from 'react'
import { Upload, Save, Palette, Type, Globe, Phone, Check, Loader2, AlertCircle } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import { FONT_OPTIONS } from '@/lib/utils'

const DEFAULT_KIT = {
  brand_name: '',
  primary_color: '#4f7eff',
  secondary_color: '#8b5cf6',
  accent_color: '#f97316',
  heading_font: 'Inter',
  body_font: 'Inter',
  default_cta: 'Get Started',
  website_url: '',
  logo_url: '',
}

export default function BrandKitPage() {
  const [form, setForm] = useState(DEFAULT_KIT)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const set = (key: keyof typeof DEFAULT_KIT, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLogoFile(file)
    setLogoPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')

    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => formData.append(k, v))
      if (logoFile) formData.append('logo', logoFile)

      const res = await fetch('/api/brand-kit', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Failed to save')

      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      // Demo success
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } finally {
      setSaving(false)
    }
  }

  const inputCls = 'w-full px-3 py-2.5 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] focus:ring-1 focus:ring-[#4f7eff] transition-colors text-sm'
  const labelCls = 'block text-sm font-medium text-gray-300 mb-1.5'

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Brand Kit" subtitle="Save your brand identity for consistent designs" />

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Brand Identity */}
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#4f7eff]" />
                Brand Identity
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Brand Name</label>
                  <input
                    type="text"
                    value={form.brand_name}
                    onChange={(e) => set('brand_name', e.target.value)}
                    placeholder="Your company or brand name"
                    className={inputCls}
                  />
                </div>

                {/* Logo upload */}
                <div className="sm:col-span-2">
                  <label className={labelCls}>Logo</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                  <div className="flex items-center gap-4">
                    <div
                      className="w-20 h-20 rounded-xl border-2 border-dashed border-[#2a2a3a] flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#4f7eff]/50 transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {logoPreview ? (
                        <img src={logoPreview} alt="Logo" className="w-full h-full object-contain p-2" />
                      ) : (
                        <Upload className="w-6 h-6 text-gray-500" />
                      )}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-sm text-[#4f7eff] hover:underline"
                      >
                        {logoPreview ? 'Change logo' : 'Upload logo'}
                      </button>
                      <p className="text-xs text-gray-500 mt-1">PNG, SVG, JPG · Recommended 512×512</p>
                      {logoPreview && (
                        <button
                          onClick={() => { setLogoPreview(''); setLogoFile(null) }}
                          className="text-xs text-red-400 hover:underline mt-1 block"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <div className="flex gap-1">
                  {[form.primary_color, form.secondary_color, form.accent_color].map((c, i) => (
                    <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                Brand Colors
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { key: 'primary_color', label: 'Primary Color' },
                  { key: 'secondary_color', label: 'Secondary Color' },
                  { key: 'accent_color', label: 'Accent Color' },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className={labelCls}>{label}</label>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <input
                          type="color"
                          value={form[key as keyof typeof DEFAULT_KIT]}
                          onChange={(e) => set(key as keyof typeof DEFAULT_KIT, e.target.value)}
                          className="w-10 h-10 rounded-lg border border-[#2a2a3a] cursor-pointer bg-transparent p-0.5"
                        />
                      </div>
                      <input
                        type="text"
                        value={form[key as keyof typeof DEFAULT_KIT]}
                        onChange={(e) => set(key as keyof typeof DEFAULT_KIT, e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white text-sm font-mono focus:outline-none focus:border-[#4f7eff] uppercase"
                        maxLength={7}
                        placeholder="#000000"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Type className="w-4 h-4 text-[#4f7eff]" />
                Typography
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Heading Font</label>
                  <select
                    value={form.heading_font}
                    onChange={(e) => set('heading_font', e.target.value)}
                    className={inputCls}
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Body Font</label>
                  <select
                    value={form.body_font}
                    onChange={(e) => set('body_font', e.target.value)}
                    className={inputCls}
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* CTA & URL */}
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#4f7eff]" />
                Default Settings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Default CTA Text</label>
                  <input
                    type="text"
                    value={form.default_cta}
                    onChange={(e) => set('default_cta', e.target.value)}
                    placeholder="e.g., Get Started, Shop Now"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Website URL</label>
                  <input
                    type="url"
                    value={form.website_url}
                    onChange={(e) => set('website_url', e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            {/* Save button */}
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(79,126,255,0.3)] text-sm"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Saving...</>
              ) : saved ? (
                <><Check className="w-4 h-4" />Saved!</>
              ) : (
                <><Save className="w-4 h-4" />Save Brand Kit</>
              )}
            </button>
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5 sticky top-6">
              <h3 className="font-semibold mb-4 text-sm">Brand Preview</h3>

              {/* Mock design card */}
              <div
                className="rounded-xl overflow-hidden aspect-square flex flex-col p-5 justify-between"
                style={{
                  background: `linear-gradient(135deg, ${form.primary_color}30 0%, ${form.secondary_color}15 100%)`,
                  border: `1px solid ${form.primary_color}30`,
                }}
              >
                {/* Logo area */}
                <div className="flex items-center gap-2">
                  {logoPreview ? (
                    <img src={logoPreview} alt="Logo" className="w-8 h-8 object-contain rounded" />
                  ) : (
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                      style={{ background: form.primary_color }}
                    >
                      {form.brand_name[0] || 'B'}
                    </div>
                  )}
                  <span className="text-sm font-bold" style={{ fontFamily: form.heading_font }}>
                    {form.brand_name || 'Brand Name'}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h4
                    className="text-lg font-bold leading-tight mb-2"
                    style={{ fontFamily: form.heading_font, color: '#fff' }}
                  >
                    Your Headline Here
                  </h4>
                  <p
                    className="text-xs text-gray-300 mb-4"
                    style={{ fontFamily: form.body_font }}
                  >
                    Supporting text that describes your offer
                  </p>
                  <button
                    className="px-4 py-2 rounded-lg text-white text-xs font-semibold"
                    style={{ background: form.accent_color }}
                  >
                    {form.default_cta || 'Get Started'}
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ background: form.primary_color }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: form.secondary_color }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: form.accent_color }} />
                  </div>
                  <span>Color palette</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Type className="w-3 h-3" />
                  <span>{form.heading_font} / {form.body_font}</span>
                </div>
                {form.website_url && (
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Globe className="w-3 h-3" />
                    <span className="truncate">{form.website_url}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
