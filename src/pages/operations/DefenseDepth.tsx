import { useState } from 'react'
import { defenseLayers } from '@/data/mock-defense-layers'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronDown, ChevronRight, Shield } from 'lucide-react'

const teamColors: Record<string, string> = {
  purple: '#A855F7',
  red: '#EF4444',
  blue: '#06B6D4',
  compliance: '#22C55E',
}

const statusColors: Record<string, string> = {
  active: '#22C55E',
  warning: '#EAB308',
  inactive: '#6B7280',
}

export function DefenseDepth() {
  const [expanded, setExpanded] = useState<number[]>([1])

  const toggle = (layer: number) => {
    setExpanded(expanded.includes(layer)
      ? expanded.filter(l => l !== layer)
      : [...expanded, layer])
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-mono font-bold">Defense Depth Overview</h1>
      {defenseLayers.map(layer => {
        const isExpanded = expanded.includes(layer.layer)
        const color = teamColors[layer.team] || teamColors.purple

        return (
          <Card key={layer.layer} className="bg-card/50 border-border">
            <CardContent className="p-4">
              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => toggle(layer.layer)}
              >
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                )}
                <Shield className="w-5 h-5" style={{ color }} />
                <span className="font-mono font-bold text-lg">Layer {layer.layer}</span>
                <span className="font-medium">{layer.name}</span>
                <span
                  className="ml-auto px-2 py-1 rounded text-xs font-medium text-white"
                  style={{ backgroundColor: color }}
                >
                  {layer.team}
                </span>
              </div>

              {isExpanded && (
                <div className="mt-4 pl-11 space-y-2">
                  {layer.controls.map(control => (
                    <div
                      key={control.id}
                      className="flex items-center gap-3 p-2 rounded bg-muted/30"
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: statusColors[control.status] }}
                      />
                      <span className="text-sm">{control.name}</span>
                      <span
                        className="ml-auto text-xs px-2 py-0.5 rounded"
                        style={{
                          color: statusColors[control.status],
                          backgroundColor: `${statusColors[control.status]}20`,
                        }}
                      >
                        {control.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}