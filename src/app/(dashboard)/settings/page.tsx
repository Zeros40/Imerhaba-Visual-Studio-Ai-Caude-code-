'use client'

import { useState } from 'react'
import { User, Bell, Shield, CreditCard, Check, Loader2 } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ]

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputCls = 'w-full px-3 py-2.5 bg-[#0f0f15] border border-[#2a2a3a] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#4f7eff] focus:ring-1 focus:ring-[#4f7eff] transition-colors text-sm'
  const labelCls = 'block text-sm font-medium text-gray-300 mb-1.5'

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Settings" subtitle="Manage your account preferences" />

      <div className="p-6">
        <div className="max-w-3xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-1 bg-[#16161e] border border-[#2a2a3a] rounded-xl p-1 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#4f7eff] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-4">Profile Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input type="text" defaultValue="Demo User" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Email</label>
                    <input type="email" defaultValue="demo@visualforge.ai" className={inputCls} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Bio</label>
                    <textarea rows={3} placeholder="Tell us about yourself..." className={`${inputCls} resize-none`} />
                  </div>
                </div>
              </div>

              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-4">Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Default Language</label>
                    <select className={inputCls} defaultValue="English">
                      <option>English</option>
                      <option>Turkish</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Default Tone</label>
                    <select className={inputCls} defaultValue="Professional">
                      <option>Professional</option>
                      <option>Friendly</option>
                      <option>Bold</option>
                      <option>Playful</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-[#4f7eff] hover:bg-[#3d6cef] disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : null}
                {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
              <h3 className="font-semibold mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: 'Generation complete', desc: 'Notify when AI generation finishes' },
                  { label: 'Export ready', desc: 'Notify when export files are ready' },
                  { label: 'Weekly digest', desc: 'Weekly summary of your activity' },
                  { label: 'Product updates', desc: 'New features and improvements' },
                ].map((notif) => (
                  <div key={notif.label} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium">{notif.label}</p>
                      <p className="text-xs text-gray-500">{notif.desc}</p>
                    </div>
                    <button className="relative w-10 h-5 rounded-full bg-[#4f7eff]">
                      <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-4">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Current Password</label>
                    <input type="password" placeholder="••••••••" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>New Password</label>
                    <input type="password" placeholder="••••••••" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className={inputCls} />
                  </div>
                </div>
                <button className="mt-4 text-sm bg-[#4f7eff] hover:bg-[#3d6cef] text-white px-5 py-2.5 rounded-lg transition-all font-medium">
                  Update Password
                </button>
              </div>

              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-2">Danger Zone</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Once you delete your account, there is no going back.
                </p>
                <button className="text-sm border border-red-500/30 text-red-400 hover:bg-red-500/10 px-5 py-2.5 rounded-lg transition-all font-medium">
                  Delete Account
                </button>
              </div>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="bg-[#16161e] border border-[#4f7eff]/20 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">Free Plan</h3>
                    <p className="text-sm text-gray-400 mt-0.5">10 generations per month</p>
                  </div>
                  <span className="text-xs bg-[#4f7eff]/10 text-[#4f7eff] border border-[#4f7eff]/20 px-3 py-1 rounded-full font-medium">
                    Current Plan
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Generations used</span>
                    <span>3 / 10</span>
                  </div>
                  <div className="h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
                    <div className="h-full bg-[#4f7eff] rounded-full w-[30%]" />
                  </div>
                </div>
                <button className="w-full flex items-center justify-center bg-[#4f7eff] hover:bg-[#3d6cef] text-white font-semibold py-3 rounded-xl transition-all text-sm">
                  Upgrade to Pro — $29/mo
                </button>
              </div>

              <div className="bg-[#16161e] border border-[#2a2a3a] rounded-xl p-5">
                <h3 className="font-semibold mb-2">Pro Plan Features</h3>
                <ul className="space-y-2">
                  {['Unlimited generations', 'All design types', 'All export sizes', 'Brand Kit', 'Video generation', 'Priority support'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#4f7eff] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
