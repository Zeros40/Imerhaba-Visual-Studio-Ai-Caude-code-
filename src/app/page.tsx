import Link from 'next/link'
import {
  Sparkles, Zap, Image, Layout, BarChart2, Video,
  ChevronRight, Check, Star, ArrowRight
} from 'lucide-react'

const features = [
  { icon: Image, title: 'Social Posts', desc: 'Platform-optimized posts for Instagram, LinkedIn, Twitter & more' },
  { icon: Layout, title: 'Carousels', desc: 'Multi-slide carousels that drive engagement and shares' },
  { icon: BarChart2, title: 'Infographics', desc: 'Data-rich infographics that educate and inform your audience' },
  { icon: Sparkles, title: 'Posters & Ads', desc: 'High-converting ad creatives and promotional posters' },
  { icon: Zap, title: 'Explainer Slides', desc: '8-10 slide sequences that tell your brand story' },
  { icon: Video, title: 'Simple Videos', desc: 'Convert slides to video with voiceover automatically' },
]

const steps = [
  { step: '01', title: 'Describe your brand', desc: 'Enter your brand details, product, audience, and goal' },
  { step: '02', title: 'Choose design type', desc: 'Pick from social post, carousel, infographic, poster, or slides' },
  { step: '03', title: 'AI generates variants', desc: 'Gamma AI creates multiple professional design concepts' },
  { step: '04', title: 'Export & publish', desc: 'Download in any size and format, ready for publishing' },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Marketing Director',
    company: 'TechFlow',
    text: 'VisualForge AI cut our design time by 80%. We generate a week of social content in under an hour.',
    rating: 5,
  },
  {
    name: 'Marcus Webb',
    role: 'Founder',
    company: 'GrowthHQ',
    text: 'The infographic generator is incredible. Our engagement tripled since we started using it.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Content Strategist',
    company: 'BrandLab',
    text: 'Finally an AI tool that understands brand consistency. The Brand Kit feature is a game changer.',
    rating: 5,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f0f15] text-white">
      {/* Nav */}
      <nav className="border-b border-[#2a2a3a] bg-[#0f0f15]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4f7eff] to-[#8b5cf6] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">VisualForge AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24 px-4">
        <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#4f7eff]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-[#8b5cf6]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-[#4f7eff]/10 border border-[#4f7eff]/20 rounded-full px-4 py-2 mb-8 text-sm text-[#4f7eff]">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Gamma AI — Generate in seconds
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Create stunning{' '}
            <span className="gradient-text">visual content</span>
            <br />in seconds with AI
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Generate social posts, carousels, infographics, posters, diagrams, and
            explainer slides — all from a single prompt. No design skills needed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-[0_0_30px_rgba(79,126,255,0.4)] group"
            >
              Start Creating Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 border border-[#2a2a3a] hover:border-[#4f7eff]/50 text-gray-300 hover:text-white px-8 py-4 rounded-xl text-lg transition-all"
            >
              View Demo
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            No credit card required · Free to start · 10 free generations/month
          </p>

          {/* Preview cards */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Social Post', 'Infographic', 'Carousel', 'Poster'].map((type) => (
              <div
                key={type}
                className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-4 aspect-square flex flex-col items-center justify-center gap-2 card-hover group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#4f7eff]/20 to-[#8b5cf6]/20 flex items-center justify-center group-hover:from-[#4f7eff]/40 group-hover:to-[#8b5cf6]/40 transition-all">
                  <Sparkles className="w-5 h-5 text-[#4f7eff]" />
                </div>
                <span className="text-sm font-medium text-gray-300">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 border-t border-[#2a2a3a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need to create</h2>
            <p className="text-xl text-gray-400">
              6 content types, 12 templates, unlimited creativity
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-6 hover:border-[#4f7eff]/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#4f7eff]/10 flex items-center justify-center mb-4 group-hover:bg-[#4f7eff]/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-[#4f7eff]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-4 bg-[#16161e]/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How it works</h2>
            <p className="text-xl text-gray-400">From idea to export in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#4f7eff]/30 to-transparent z-0" />
                )}
                <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-6 relative z-10">
                  <span className="text-4xl font-bold text-[#4f7eff]/30">{step.step}</span>
                  <h3 className="font-semibold mt-3 mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 border-t border-[#2a2a3a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Loved by creators</h2>
            <p className="text-xl text-gray-400">Join thousands generating content daily</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">&quot;{t.text}&quot;</p>
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role} · {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-[#16161e]/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, honest pricing</h2>
            <p className="text-xl text-gray-400">Start free, upgrade when you need more</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                features: ['10 generations/month', '3 projects', 'Basic templates', 'Standard export', 'Email support'],
                cta: 'Start Free',
                href: '/register',
                highlighted: false,
              },
              {
                name: 'Pro',
                price: '$29',
                period: '/month',
                features: ['Unlimited generations', 'Unlimited projects', 'All 12 templates', 'All export sizes', 'Brand Kit', 'Video generation', 'Priority support'],
                cta: 'Start Pro Trial',
                href: '/register',
                highlighted: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-8 border ${plan.highlighted
                  ? 'bg-gradient-to-br from-[#4f7eff]/10 to-[#8b5cf6]/10 border-[#4f7eff]/30'
                  : 'bg-[#16161e] border-[#2a2a3a]'
                }`}
              >
                {plan.highlighted && (
                  <span className="text-xs font-semibold bg-[#4f7eff] text-white px-3 py-1 rounded-full mb-4 inline-block">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400 mb-1">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-[#4f7eff] flex-shrink-0" />
                      <span className="text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlighted
                      ? 'bg-[#4f7eff] hover:bg-[#3d6cef] text-white hover:shadow-[0_0_20px_rgba(79,126,255,0.4)]'
                      : 'border border-[#2a2a3a] hover:border-[#4f7eff]/30 text-gray-300 hover:text-white'
                  }`}
                >
                  {plan.cta}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 border-t border-[#2a2a3a]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to forge your visual content?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join thousands of creators and marketers using VisualForge AI to create stunning content daily.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold px-10 py-4 rounded-xl text-lg transition-all hover:shadow-[0_0_30px_rgba(79,126,255,0.4)] group"
          >
            Start Creating for Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3a] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[#4f7eff] to-[#8b5cf6] flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm">VisualForge AI</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2026 VisualForge AI. Powered by Gamma API.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
