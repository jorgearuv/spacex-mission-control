'use client'

import { Rocket, TrendingUp, XCircle, Clock, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { CommandTrigger } from '@/components/command'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { SidebarStatsSkeleton } from '@/components/shared/LoadingSkeleton'
import { useLaunchStats } from '@/hooks/useLaunches'
import type { LaunchStatus } from '@/types/spacex'

interface SidebarProps {
  currentStatus: LaunchStatus
  onStatusChange: (status: LaunchStatus) => void
  onCommandPaletteOpen?: () => void
  className?: string
}

function StatsDisplay() {
  const { data: stats, isLoading, isError } = useLaunchStats()

  if (isLoading) {
    return <SidebarStatsSkeleton />
  }

  if (isError || !stats) {
    return <p className="text-sm text-muted-foreground">Unable to load stats</p>
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
        <BarChart3 className="h-4 w-4" />
        Statistics
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-0.5">
          <p className="text-xl font-bold text-foreground">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Total Launches</p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xl font-bold text-success">{stats.successRate}%</p>
          <p className="text-xs text-muted-foreground">Success Rate</p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xl font-bold text-foreground">
            {stats.successful}
          </p>
          <p className="text-xs text-muted-foreground">Successful</p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xl font-bold text-foreground">{stats.upcoming}</p>
          <p className="text-xs text-muted-foreground">Upcoming</p>
        </div>
      </div>
    </div>
  )
}

function StatusFilterButtons({
  currentStatus,
  onStatusChange,
}: {
  currentStatus: LaunchStatus
  onStatusChange: (status: LaunchStatus) => void
}) {
  const statuses: {
    value: LaunchStatus
    label: string
    icon: typeof Rocket
  }[] = [
    { value: 'all', label: 'All Missions', icon: Rocket },
    { value: 'successful', label: 'Successful', icon: TrendingUp },
    { value: 'failed', label: 'Failed', icon: XCircle },
    { value: 'upcoming', label: 'Upcoming', icon: Clock },
  ]

  return (
    <div className="space-y-1">
      {statuses.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onStatusChange(value)}
          aria-pressed={currentStatus === value}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset',
            currentStatus === value
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-sidebar-foreground',
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  )
}

export function Sidebar({
  currentStatus,
  onStatusChange,
  onCommandPaletteOpen,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex h-full w-[280px] flex-col bg-sidebar border-r border-sidebar-border',
        className,
      )}
    >
      <div className="flex h-16 items-center gap-2 px-4 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Rocket className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-semibold text-sidebar-foreground">SpaceX</h1>
          <p className="text-xs text-muted-foreground">Mission Control</p>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-6">
          {onCommandPaletteOpen && (
            <CommandTrigger
              onClick={onCommandPaletteOpen}
              variant="sidebar"
            />
          )}

          <Separator className="bg-sidebar-border" />

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground px-3">
              Filter by Status
            </h3>
            <StatusFilterButtons
              currentStatus={currentStatus}
              onStatusChange={onStatusChange}
            />
          </div>

          <Separator className="bg-sidebar-border" />

          <StatsDisplay />
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-sidebar-border">
        <ThemeToggle />
      </div>
    </aside>
  )
}
