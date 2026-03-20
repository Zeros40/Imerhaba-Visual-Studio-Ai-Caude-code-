'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Video, Play, Loader2, Check, Download, Mic, Settings } from 'lucide-react'
import Link from 'next/link'
import TopBar from '@/components/layout/TopBar'
import type { VideoFormat } from '@/types'

const VIDEO_FORMATS: { value: VideoFormat; label: string; size: string; ratio: string }[] = [
  { value: 'vertical', label: 'Vertical', size: '1080×1920', ratio: '9:16 — Stories/Reels' },
  { value: 'square', label: 'Square', size: '1080×1080', ratio: '1:1 — Feed Post' },
  { value: 'landscape', label: 'Landscape', size: '1280×720', ratio: '16:9 — YouTube/LinkedIn' },
]

const SLIDE_DURATIONS = [3, 4, 5, 6, 8, 10]

const MOCK_SLIDES = [
  { index: 0, headline: 'Welcome to Acme Corp', body: 'SaaS solutions for marketing managers.', visual_direction: 'Full-screen hero image with brand overlay' },
  { index: 1, headline: 'The Problem We Solve', body: 'Marketing managers struggle with fragmented tools.', visual_direction: 'Dark background with contrasting problem icons' },
  { index: 2, headline: 'Our Solution', body: 'AI-powered marketing platform eliminates friction.', visual_direction: 'Split layout: image left, text right' },
  { index: 3, headline: 'How It Works', body: 'Simple 3-step process to get started.', visual_direction: 'Step-by-step numbered visual flow' },
  { index: 4, headline: 'Key Benefits', body: 'Save 10+ hours per week on content creation.', visual_direction: 'Icon grid with benefit cards' },
  { index: 5, headline: 'Real Results', body: '3x engagement from customers using Acme Corp.', visual_direction: 'Testimonial quote with portrait photo' },
  { index: 6, headline: 'Why Choose Us', body: 'Trusted by 1,000+ marketing teams worldwide.', visual_direction: 'Team or certification badges layout' },
  { index: 7, headline: 'Get Started Today', body: 'Start Free Trial — No credit card required.', visual_direction: 'Bold CTA with gradient background' },
]

type VideoStatus = 'idle' | 'generating' | 'completed' | 'failed'

export default function VideoGenerationPage() {
  const params = useParams()
  const router = useRouter()

  const [format, setFormat] = useState<VideoFormat>('square')
  const [duration, setDuration] = useState(5)
  const [voiceover, setVoiceover] = useState(true)
  const [status, setStatus] = useState<VideoStatus>('idle')
  const [progress, setProgress] = useState(0)

  const handleGenerate = async () => {
    setStatus('generating')
    setProgress(0)

    // Simulate video generation progress
    const steps = [
      { progress: 15, msg: 'Converting slides to images...' },
      { progress: 35, msg: 'Generating voice script...' },
      { progress: 55, msg: 'Creating voice audio (TTS)...' },
      { progress: 75, msg: 'Combining slides and audio...' },
      { progress: 90, msg: 'Rendering final video...' },
      { progress: 100, msg: 'Complete!' },
    ]

    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 800))
      setProgress(step.progress)
    }

    await new Promise((r) => setTimeout(r, 500))
    setStatus('completed')
  }

  const totalDuration = MOCK_SLIDES.length * duration

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Generate Video" subtitle="Convert slides to video with voiceover" />

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Back */}
          <Link
            href={`/generations/${params.id}`}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Designs
          </Link>

          {status === 'idle' && (
            <>
              {/* Slide preview */}
              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#4f7eff]" />
                  Slides ({MOCK_SLIDES.length})
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MOCK_SLIDES.map((slide, i) => (
                    <div
                      key={i}
                      className="bg-[#0f0f15] border border-[#2a2a3a] rounded-lg p-3 text-xs"
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold mb-2 text-[10px]"
                        style={{ background: `hsl(${i * 45}, 70%, 50%)` }}
                      >
                        {i + 1}
                      </div>
                      <p className="font-medium leading-tight line-clamp-2">{slide.headline}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Settings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Format */}
                <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[#4f7eff]" />
                    Video Format
                  </h3>
                  <div className="space-y-2">
                    {VIDEO_FORMATS.map((f) => (
                      <button
                        key={f.value}
                        onClick={() => setFormat(f.value)}
                        className={`w-full flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                          format === f.value
                            ? 'border-[#4f7eff] bg-[#4f7eff]/10'
                            : 'border-[#2a2a3a] hover:border-[#2a2a3a]/80 hover:bg-[#1e1e2a]'
                        }`}
                      >
                        {/* Format preview */}
                        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10">
                          {f.value === 'vertical' && <div className={`w-4 h-8 rounded-sm border-2 ${format === f.value ? 'border-[#4f7eff]' : 'border-gray-500'}`} />}
                          {f.value === 'square' && <div className={`w-7 h-7 rounded-sm border-2 ${format === f.value ? 'border-[#4f7eff]' : 'border-gray-500'}`} />}
                          {f.value === 'landscape' && <div className={`w-9 h-5 rounded-sm border-2 ${format === f.value ? 'border-[#4f7eff]' : 'border-gray-500'}`} />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{f.label}</p>
                          <p className="text-xs text-gray-500">{f.size} · {f.ratio}</p>
                        </div>
                        {format === f.value && <Check className="w-4 h-4 text-[#4f7eff]" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timing & Voice */}
                <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5 space-y-5">
                  {/* Duration per slide */}
                  <div>
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#4f7eff]" />
                      Slide Duration
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {SLIDE_DURATIONS.map((d) => (
                        <button
                          key={d}
                          onClick={() => setDuration(d)}
                          className={`py-2 rounded-lg text-sm font-medium transition-all ${
                            duration === d
                              ? 'bg-[#4f7eff] text-white'
                              : 'bg-[#0f0f15] border border-[#2a2a3a] text-gray-400 hover:text-white'
                          }`}
                        >
                          {d}s
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Total video: ~{Math.ceil(totalDuration / 60)}:{(totalDuration % 60).toString().padStart(2, '0')} min
                    </p>
                  </div>

                  <div className="h-px bg-[#2a2a3a]" />

                  {/* Voiceover */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Mic className="w-4 h-4 text-[#4f7eff]" />
                        AI Voiceover
                      </h4>
                      <button
                        onClick={() => setVoiceover(!voiceover)}
                        className={`relative w-10 h-5 rounded-full transition-colors ${voiceover ? 'bg-[#4f7eff]' : 'bg-[#2a2a3a]'}`}
                      >
                        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${voiceover ? 'translate-x-5' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500">
                      {voiceover
                        ? 'AI will generate a professional voiceover narration for each slide.'
                        : 'Video will be silent (no audio).'}
                    </p>
                    {voiceover && (
                      <div className="mt-3 p-3 bg-[#0f0f15] rounded-lg text-xs text-gray-500">
                        <p className="font-medium text-gray-400 mb-1">Voice: Professional English (TTS)</p>
                        <p>Script auto-generated from slide content.</p>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-[#2a2a3a]" />

                  {/* Summary */}
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Format</span>
                      <span className="font-medium capitalize">{format}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Slides</span>
                      <span className="font-medium">{MOCK_SLIDES.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration</span>
                      <span className="font-medium">~{totalDuration}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Voiceover</span>
                      <span className={`font-medium ${voiceover ? 'text-green-400' : 'text-gray-400'}`}>
                        {voiceover ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Generate button */}
              <button
                onClick={handleGenerate}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#4f7eff] to-[#8b5cf6] hover:opacity-90 text-white font-bold py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(79,126,255,0.3)] text-base"
              >
                <Video className="w-5 h-5" />
                Generate Video
              </button>

              <p className="text-center text-xs text-gray-500">
                Video generation takes 30-90 seconds · Export as MP4
              </p>
            </>
          )}

          {status === 'generating' && (
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-2xl p-8 text-center max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-[#8b5cf6]/10 flex items-center justify-center mx-auto mb-6 relative">
                <Video className="w-10 h-10 text-[#8b5cf6]" />
                <div className="absolute inset-0 rounded-full border-2 border-[#8b5cf6]/20 animate-ping" />
              </div>
              <h2 className="text-xl font-bold mb-2">Creating your video...</h2>
              <p className="text-sm text-gray-400 mb-6">
                Converting {MOCK_SLIDES.length} slides to video with{voiceover ? ' AI voiceover' : 'out audio'}
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#4f7eff] to-[#8b5cf6] rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {status === 'completed' && (
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-2xl p-8 text-center max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-xl font-bold mb-2">Video Ready!</h2>
              <p className="text-sm text-gray-400 mb-6">
                Your {format} video ({MOCK_SLIDES.length} slides, ~{totalDuration}s) has been generated successfully.
              </p>

              {/* Video placeholder */}
              <div className="bg-[#0f0f15] border border-[#2a2a3a] rounded-xl aspect-video flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4f7eff]/10 to-[#8b5cf6]/10" />
                <button className="relative w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group">
                  <Play className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
                </button>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold py-3 rounded-xl transition-all text-sm">
                  <Download className="w-4 h-4" />
                  Download MP4
                </button>
                <button
                  onClick={() => setStatus('idle')}
                  className="flex-1 flex items-center justify-center gap-2 border border-[#2a2a3a] hover:border-[#4f7eff]/30 text-gray-300 hover:text-white py-3 rounded-xl transition-all text-sm"
                >
                  Generate Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Missing import - add this
function Layers({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  )
}
