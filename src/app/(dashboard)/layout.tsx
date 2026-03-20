import Sidebar from '@/components/layout/Sidebar'

export const dynamic = 'force-dynamic'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0f0f15]">
      <Sidebar />
      <main className="flex-1 lg:ml-60 min-h-screen flex flex-col">
        {children}
      </main>
    </div>
  )
}
