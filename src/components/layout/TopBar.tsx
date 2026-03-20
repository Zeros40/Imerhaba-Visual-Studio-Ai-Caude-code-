'use client'

import { Bell, Search, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface TopBarProps {
  title: string
  subtitle?: string
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="h-16 border-b border-[#2a2a3a] bg-[#0f0f15]/80 backdrop-blur-xl flex items-center justify-between px-6 flex-shrink-0">
      {/* Title */}
      <div className="flex items-center gap-4">
        {/* Mobile spacer for hamburger */}
        <div className="w-10 lg:hidden" />
        <div>
          <h1 className="text-lg font-bold leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-[#1e1e2a] transition-all"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-[#1e1e2a] transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#4f7eff] rounded-full" />
        </button>

        {/* Create button */}
        <Link
          href="/create"
          className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all hover:shadow-[0_0_15px_rgba(79,126,255,0.3)]"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Create</span>
        </Link>
      </div>
    </header>
  )
}
