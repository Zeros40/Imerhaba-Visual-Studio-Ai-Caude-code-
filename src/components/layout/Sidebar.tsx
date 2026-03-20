'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Sparkles, FolderOpen, Image, Palette,
  Download, Settings, LogOut, Zap, Video, ChevronLeft,
  Menu
} from 'lucide-react'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/create', label: 'Create Design', icon: Sparkles, highlight: true },
  { href: '/generations', label: 'My Designs', icon: Image },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/media', label: 'Media Library', icon: Video },
  { href: '/brand-kit', label: 'Brand Kit', icon: Palette },
  { href: '/exports', label: 'Exports', icon: Download },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-[#16161e] border border-[#2a2a3a] rounded-lg flex items-center justify-center"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full bg-[#16161e] border-r border-[#2a2a3a] z-40 flex flex-col transition-all duration-300',
          collapsed ? 'w-16' : 'w-60',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center h-16 border-b border-[#2a2a3a] flex-shrink-0',
          collapsed ? 'justify-center px-3' : 'px-4 gap-2'
        )}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4f7eff] to-[#8b5cf6] flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <span className="font-bold text-sm whitespace-nowrap">VisualForge AI</span>
              <span className="block text-xs text-[#4f7eff] whitespace-nowrap">Content Generator</span>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-[#16161e] border border-[#2a2a3a] rounded-full items-center justify-center hover:bg-[#2a2a3a] transition-colors"
        >
          <ChevronLeft className={cn('w-3.5 h-3.5 transition-transform', collapsed && 'rotate-180')} />
        </button>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-lg transition-all group relative',
                  collapsed ? 'px-2 py-2 justify-center' : 'px-3 py-2',
                  active
                    ? 'bg-[#4f7eff]/10 text-[#4f7eff]'
                    : 'text-gray-400 hover:text-white hover:bg-[#1e1e2a]',
                  item.highlight && !active && 'text-[#4f7eff] hover:bg-[#4f7eff]/10'
                )}
              >
                {item.highlight && !active && (
                  <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#4f7eff]/5 to-[#8b5cf6]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
                <item.icon className={cn('flex-shrink-0', collapsed ? 'w-5 h-5' : 'w-4 h-4')} />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
                {item.highlight && !collapsed && (
                  <span className="ml-auto text-[10px] bg-[#4f7eff]/20 text-[#4f7eff] px-1.5 py-0.5 rounded-full font-semibold">
                    NEW
                  </span>
                )}
                {active && !collapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4f7eff]" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-[#2a2a3a] p-2 space-y-1">
          <Link
            href="/settings"
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e2a] transition-all',
              collapsed && 'justify-center px-2'
            )}
            title={collapsed ? 'Settings' : undefined}
          >
            <Settings className={cn('flex-shrink-0', collapsed ? 'w-5 h-5' : 'w-4 h-4')} />
            {!collapsed && <span className="text-sm font-medium">Settings</span>}
          </Link>
          <button
            onClick={handleSignOut}
            className={cn(
              'w-full flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all',
              collapsed && 'justify-center px-2'
            )}
            title={collapsed ? 'Sign Out' : undefined}
          >
            <LogOut className={cn('flex-shrink-0', collapsed ? 'w-5 h-5' : 'w-4 h-4')} />
            {!collapsed && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </div>

        {/* Usage indicator */}
        {!collapsed && (
          <div className="p-4 border-t border-[#2a2a3a]">
            <div className="bg-[#0f0f15] rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">Monthly Generations</span>
                <span className="text-xs font-medium text-[#4f7eff]">3/10</span>
              </div>
              <div className="h-1.5 bg-[#2a2a3a] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#4f7eff] to-[#8b5cf6] rounded-full" style={{ width: '30%' }} />
              </div>
              <Link
                href="/register"
                className="mt-2 text-[10px] text-[#4f7eff] hover:underline block"
              >
                Upgrade for unlimited →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
