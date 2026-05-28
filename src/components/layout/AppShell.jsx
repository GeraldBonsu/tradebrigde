import BottomNav from './BottomNav'

export default function AppShell({ children, noNav }) {
  return (
    <div className="min-h-screen bg-sand-50">
      <div className="relative max-w-[430px] mx-auto min-h-screen flex flex-col">
        <main className={noNav ? 'flex-1' : 'flex-1 pb-20'}>
          {children}
        </main>
        {!noNav && <BottomNav />}
      </div>
    </div>
  )
}
