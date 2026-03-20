import Link from 'next/link'
import {
  Sparkles, Image, FolderOpen, Download, TrendingUp,
  Plus, ArrowRight, Clock, Zap, Star
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'

const stats = [
  { label: 'Total Designs', value: '24', change: '+12', icon: Image, color: '#4f7eff' },
  { label: 'Projects', value: '6', change: '+2', icon: FolderOpen, color: '#8b5cf6' },
  { label: 'Exports', value: '18', change: '+8', icon: Download, color: '#06b6d4' },
  { label: 'This Month', value: '3/10', change: 'generations', icon: Zap, color: '#f97316' },
]

const recentDesigns = [
  { id: 1, title: 'Summer Sale Promo', type: 'Social Post', status: 'completed', time: '2h ago', thumb: '#4f7eff' },
  { id: 2, title: 'Product Launch Carousel', type: 'Carousel', status: 'completed', time: '1d ago', thumb: '#8b5cf6' },
  { id: 3, title: 'Q3 Results Infographic', type: 'Infographic', status: 'completed', time: '3d ago', thumb: '#06b6d4' },
  { id: 4, title: 'Brand Story Slides', type: 'Explainer Slides', status: 'completed', time: '5d ago', thumb: '#f97316' },
]

const quickActions = [
  { label: 'Social Post', href: '/create?type=social_post', icon: Image, desc: 'Instagram, LinkedIn, Twitter' },
  { label: 'Carousel', href: '/create?type=carousel', icon: Sparkles, desc: '5-10 swipeable slides' },
  { label: 'Infographic', href: '/create?type=infographic', icon: TrendingUp, desc: 'Data & information visuals' },
  { label: 'Poster', href: '/create?type=poster', icon: Star, desc: 'Events, promotions, ads' },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Dashboard" subtitle="Welcome back! Ready to create?" />

      <div className="flex-1 p-6 space-y-8">
        {/* Hero CTA */}
        <div className="bg-gradient-to-r from-[#4f7eff]/20 via-[#8b5cf6]/10 to-transparent border border-[#4f7eff]/20 rounded-2xl p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Create your next viral design</h2>
            <p className="text-gray-400 text-sm">
              Describe your brand and let AI generate stunning visual content in seconds.
            </p>
          </div>
          <Link
            href="/create"
            className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(79,126,255,0.4)] whitespace-nowrap group text-sm"
          >
            <Sparkles className="w-4 h-4" />
            Start Creating
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-4 hover:border-[#2a2a3a]/80 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">{stat.label}</span>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${stat.color}20` }}
                >
                  <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.change}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#4f7eff]" />
              Quick Create
            </h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1e1e2a] border border-transparent hover:border-[#2a2a3a] transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#4f7eff]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4f7eff]/20 transition-colors">
                    <action.icon className="w-4 h-4 text-[#4f7eff]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{action.label}</p>
                    <p className="text-xs text-gray-500 truncate">{action.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-[#4f7eff] group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}

              <Link
                href="/create"
                className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-[#2a2a3a] hover:border-[#4f7eff]/30 text-gray-500 hover:text-[#4f7eff] transition-all group"
              >
                <div className="w-9 h-9 rounded-lg border border-dashed border-[#2a2a3a] group-hover:border-[#4f7eff]/30 flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <span className="text-sm">View all design types</span>
              </Link>
            </div>
          </div>

          {/* Recent Designs */}
          <div className="lg:col-span-2 bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#4f7eff]" />
                Recent Designs
              </h3>
              <Link href="/generations" className="text-xs text-[#4f7eff] hover:underline">
                View all
              </Link>
            </div>

            <div className="space-y-3">
              {recentDesigns.map((design) => (
                <div
                  key={design.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1e1e2a] border border-transparent hover:border-[#2a2a3a] transition-all cursor-pointer group"
                >
                  {/* Thumbnail */}
                  <div
                    className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: `${design.thumb}30`, border: `1px solid ${design.thumb}30` }}
                  >
                    <Image className="w-5 h-5" style={{ color: design.thumb }} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{design.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{design.type}</span>
                      <span className="text-gray-700">·</span>
                      <span className="text-xs text-gray-500">{design.time}</span>
                    </div>
                  </div>

                  {/* Status */}
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 flex-shrink-0">
                    {design.status}
                  </span>
                </div>
              ))}

              {recentDesigns.length === 0 && (
                <div className="text-center py-8">
                  <Image className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">No designs yet</p>
                  <Link href="/create" className="text-xs text-[#4f7eff] hover:underline mt-1 block">
                    Create your first design
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Templates CTA */}
        <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">Explore Templates</h3>
              <p className="text-sm text-gray-400">
                12 built-in templates: promo posts, testimonials, carousels, event flyers, and more.
              </p>
            </div>
            <Link
              href="/create"
              className="flex items-center gap-2 border border-[#2a2a3a] hover:border-[#4f7eff]/30 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition-all text-sm whitespace-nowrap"
            >
              Browse Templates
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Template previews */}
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 mt-4">
            {['Promo', 'Service', 'Discount', 'Carousel', 'Testimonial', 'Quote', 'Educational', 'Before/After', 'Event', 'Booking', 'Ad Creative', 'Explainer'].map((t, i) => (
              <div
                key={t}
                className="aspect-square rounded-lg flex items-center justify-center text-[9px] text-center p-1 cursor-pointer hover:scale-105 transition-transform"
                style={{
                  background: `hsl(${(i * 30) % 360}, 60%, 15%)`,
                  border: `1px solid hsl(${(i * 30) % 360}, 60%, 25%)`,
                  color: `hsl(${(i * 30) % 360}, 80%, 70%)`,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
