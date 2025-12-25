'use client'

import { motion, type Variants } from 'framer-motion'
import Image from 'next/image'
import { Rocket as RocketIcon } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  formatDate,
  getLaunchStatus,
  getStatusLabel,
} from '@/lib/utils/formatters'
import { STATUS_COLORS } from '@/lib/constants'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { Launch } from '@/types/spacex'

interface LaunchCardProps {
  launch: Launch
  onClick: () => void
  variants?: Variants
}

interface PopulatedRocket {
  name: string
  type?: string
}

export function LaunchCard({ launch, onClick, variants }: LaunchCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const status = getLaunchStatus(launch.success, launch.upcoming)
  const statusLabel = getStatusLabel(launch.success, launch.upcoming)
  const patchUrl = launch.links.patch.small

  const rocketName =
    typeof launch.rocket === 'object' && launch.rocket !== null
      ? (launch.rocket as PopulatedRocket).name
      : null

  return (
    <motion.div
      tabIndex={-1}
      variants={variants}
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Card
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onClick()
          }
        }}
        className={cn(
          'cursor-pointer transition-all duration-200',
          'hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        )}
        aria-label={`View details for ${launch.name} mission`}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start gap-3 overflow-hidden">
            <div className="relative h-16 w-16 shrink-0 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
              {patchUrl ? (
                <Image
                  src={patchUrl}
                  alt={`${launch.name} mission patch`}
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              ) : (
                <RocketIcon className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {launch.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatDate(launch.date_utc)}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-between">
            <Badge
              variant="secondary"
              className={cn('text-xs font-medium', STATUS_COLORS[status])}
            >
              {statusLabel}
            </Badge>
            {rocketName && (
              <span className="text-xs text-muted-foreground truncate ml-2">
                {rocketName}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
