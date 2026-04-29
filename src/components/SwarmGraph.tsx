import { useRef, useEffect, useState } from 'react'
import * as d3 from 'd3'
import { swarms } from '@/data/mock-swarms'
import type { Swarm, Agent } from '@/data/types'
import { motion } from 'framer-motion'

interface GraphNode extends d3.SimulationNodeDatum {
  id: string
  name: string
  type: 'swarm' | 'agent'
  color: string
  status?: Agent['status']
  description?: string
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: string | GraphNode
  target: string | GraphNode
}

export function SwarmGraph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedSwarm, setSelectedSwarm] = useState<Swarm | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = 500

    d3.select(containerRef.current).selectAll('*').remove()

    const nodes: GraphNode[] = swarms.map(swarm => ({
      id: swarm.id,
      name: swarm.name,
      type: 'swarm',
      color: swarm.color,
    }))

    const links: GraphLink[] = swarms.map(swarm => ({
      source: 'center',
      target: swarm.id,
    }))

    nodes.unshift({
      id: 'center',
      name: 'AIMI',
      type: 'swarm',
      color: '#A855F7',
    })

    const svg = d3.select(containerRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d: unknown) => (d as GraphNode).id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40))

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#2A2A3E')
      .attr('stroke-width', 2)

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('cursor', 'pointer')
      .call(d3.drag<SVGGElement, GraphNode>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as unknown as (selection: d3.Selection<SVGGElement, GraphNode, SVGGElement, unknown>) => void)
      .on('click', (_event, d) => {
        if (d.type === 'swarm' && d.id !== 'center') {
          const swarm = swarms.find(s => s.id === d.id)
          if (swarm) setSelectedSwarm(swarm)
        }
      })

    node.append('circle')
      .attr('r', d => d.id === 'center' ? 30 : d.type === 'swarm' ? 25 : 15)
      .attr('fill', d => d.color)
      .attr('stroke', '#0A0A0F')
      .attr('stroke-width', 3)

    node.append('text')
      .text(d => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', d => d.id === 'center' ? 50 : 40)
      .attr('fill', '#FAFAFA')
      .attr('font-size', d => d.id === 'center' ? '14px' : '12px')
      .attr('font-family', 'JetBrains Mono, monospace')

    simulation.on('tick', () => {
      link
        .attr('x1', (d: unknown) => (d as { source: { x: number } }).source.x)
        .attr('y1', (d: unknown) => (d as { source: { y: number } }).source.y)
        .attr('x2', (d: unknown) => (d as { target: { x: number } }).target.x)
        .attr('y2', (d: unknown) => (d as { target: { y: number } }).target.y)

      node.attr('transform', (d: unknown) => `translate(${(d as { x: number }).x},${(d as { y: number }).y})`)
    })

    function dragstarted(event: d3.D3DragEvent<SVGGElement, GraphNode, GraphNode>, d: GraphNode) {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      d.fx = d.x
      d.fy = d.y
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, GraphNode, GraphNode>, d: GraphNode) {
      d.fx = event.x
      d.fy = event.y
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, GraphNode, GraphNode>, d: GraphNode) {
      if (!event.active) simulation.alphaTarget(0)
      d.fx = null
      d.fy = null
    }

    return () => {
      simulation.stop()
    }
  }, [])

  return (
    <div className="relative">
      <div ref={containerRef} className="w-full" />
      {selectedSwarm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 bg-card border border-border rounded-lg p-4 w-64"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold" style={{ color: selectedSwarm.color }}>
              {selectedSwarm.name}
            </h3>
            <button
              onClick={() => setSelectedSwarm(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              ×
            </button>
          </div>
          <div className="space-y-2">
            {selectedSwarm.agents.map(agent => (
              <div key={agent.id} className="flex items-center gap-2 text-sm">
                <span className={`w-2 h-2 rounded-full ${
                  agent.status === 'active' ? 'bg-green-500' :
                  agent.status === 'warning' ? 'bg-yellow-500' :
                  agent.status === 'error' ? 'bg-red-500' : 'bg-gray-500'
                }`} />
                <span className="text-foreground">{agent.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}