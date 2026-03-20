'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Plus, FolderOpen, MoreVertical, Image, Clock, Trash2,
  Edit3, Search, Grid3X3
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import { formatRelativeTime } from '@/lib/utils'

const MOCK_PROJECTS = [
  { id: '1', name: 'Q4 Campaign', description: 'Holiday promotional campaign', design_count: 12, cover_image: null, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '2', name: 'Product Launch', description: 'New feature launch materials', design_count: 8, cover_image: null, created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '3', name: 'Brand Refresh', description: 'Updated visual identity', design_count: 5, cover_image: null, created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '4', name: 'Social Media Pack', description: 'Weekly content templates', design_count: 24, cover_image: null, created_at: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '5', name: 'Email Campaign', description: 'Newsletter header designs', design_count: 3, cover_image: null, created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '6', name: 'Event Flyers', description: 'Conference and workshop materials', design_count: 7, cover_image: null, created_at: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString() },
]

const PROJECT_COLORS = ['#4f7eff', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899', '#10b981']

export default function ProjectsPage() {
  const [projects, setProjects] = useState(MOCK_PROJECTS)
  const [search, setSearch] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const filtered = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = () => {
    if (!newName.trim()) return
    const newProject = {
      id: Date.now().toString(),
      name: newName.trim(),
      description: newDesc.trim(),
      design_count: 0,
      cover_image: null,
      created_at: new Date().toISOString(),
    }
    setProjects([newProject, ...projects])
    setNewName('')
    setNewDesc('')
    setShowNew(false)
  }

  const handleDelete = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id))
    setOpenMenu(null)
  }

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Projects" subtitle={`${projects.length} projects`} />

      <div className="p-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#16161e] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm"
            />
          </div>
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>

        {/* New project modal */}
        {showNew && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setShowNew(false)}>
            <div
              className="bg-[#16161e] border border-[#2a2a3a] rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-semibold text-lg mb-4">Create New Project</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Project Name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g., Q4 Marketing Campaign"
                    className="w-full px-3 py-2.5 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm"
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Description (optional)</label>
                  <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="What is this project for?"
                    rows={2}
                    className="w-full px-3 py-2.5 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] text-sm resize-none"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setShowNew(false)}
                  className="flex-1 py-2.5 rounded-lg border border-[#2a2a3a] text-gray-400 hover:text-white text-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  disabled={!newName.trim()}
                  className="flex-1 py-2.5 rounded-lg bg-[#4f7eff] hover:bg-[#3d6cef] disabled:opacity-50 text-white font-semibold text-sm transition-all"
                >
                  Create Project
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <FolderOpen className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium mb-2">No projects yet</h3>
            <p className="text-sm text-gray-500 mb-6">
              Create projects to organize your designs
            </p>
            <button
              onClick={() => setShowNew(true)}
              className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {/* New project card */}
            <button
              onClick={() => setShowNew(true)}
              className="bg-[#16161e] border-2 border-dashed border-[#2a2a3a] rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#4f7eff]/50 hover:bg-[#1e1e2a] transition-all group min-h-[180px]"
            >
              <div className="w-12 h-12 rounded-xl border-2 border-dashed border-[#2a2a3a] group-hover:border-[#4f7eff]/50 flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5 text-gray-500 group-hover:text-[#4f7eff] transition-colors" />
              </div>
              <span className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors font-medium">
                New Project
              </span>
            </button>

            {filtered.map((project, idx) => {
              const color = PROJECT_COLORS[idx % PROJECT_COLORS.length]

              return (
                <div
                  key={project.id}
                  className="bg-[#16161e] border border-[#2a2a3a] rounded-xl overflow-hidden hover:border-[#4f7eff]/20 transition-all group card-hover relative"
                >
                  {/* Cover */}
                  <div
                    className="h-32 flex items-center justify-center relative"
                    style={{ background: `linear-gradient(135deg, ${color}20, ${color}05)` }}
                  >
                    <Grid3X3 className="w-10 h-10 opacity-20" style={{ color }} />

                    {/* Menu button */}
                    <div className="absolute top-2 right-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === project.id ? null : project.id) }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-black/40 text-white/60 hover:text-white hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {openMenu === project.id && (
                        <div className="absolute right-0 top-8 bg-[#16161e] border border-[#2a2a3a] rounded-lg py-1 w-36 z-10 shadow-xl">
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-[#1e1e2a] transition-colors">
                            <Edit3 className="w-3.5 h-3.5" />
                            Rename
                          </button>
                          <button
                            onClick={() => handleDelete(project.id)}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <Link href={`/projects/${project.id}`} className="block p-4">
                    <h3 className="font-semibold text-sm mb-0.5">{project.name}</h3>
                    {project.description && (
                      <p className="text-xs text-gray-500 mb-3 line-clamp-1">{project.description}</p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Image className="w-3 h-3" />
                        {project.design_count} designs
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(project.created_at)}
                      </span>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
