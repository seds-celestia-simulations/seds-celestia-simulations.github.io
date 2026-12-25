import type { ReactNode } from 'react'
import { Intro, PullQuote, Reference, Equation, Figure } from './Chrome'
import { AttributionGraph } from './AttributionGraph'
import { CumulativeChart } from './CumulativeChart'
import { DataTable } from './DataTable'
import { HeroArt } from './HeroArt'
import { Shot } from './Shot'
import { BiomeGrid } from './BiomeGrid'
import { SobelKernels } from './SobelKernels'
import { Pipeline } from './Pipeline'
import { PerceptionTree } from './PerceptionTree'
import { GateHeatmaps } from './GateHeatmaps'
import { GateTable } from './GateTable'
import { GateBars } from './GateBars'
import { KpiGrid } from './KpiGrid'
import { Callout } from './Callout'
import { Roadmap } from './Roadmap'
import { FlowStrip } from './FlowStrip'
import { DualFlow } from './DualFlow'
import { SeqFlow } from './SeqFlow'
import { InductionRoadmap } from './InductionRoadmap'
import { slugifyHeading } from '@/lib/mdx'

function flattenText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(flattenText).join('')
  if (typeof node === 'object' && 'props' in (node as any)) {
    return flattenText((node as any).props?.children)
  }
  return ''
}

function MdxH2({ children, ...props }: { children?: ReactNode } & Record<string, unknown>) {
  const text = flattenText(children)
  const id = slugifyHeading(text)
  return (
    <h2 id={id} {...props}>
      {children}
    </h2>
  )
}

export const mdxComponents: Record<string, React.ComponentType<any>> = {
  Intro,
  PullQuote,
  Reference,
  Equation,
  Figure,
  AttributionGraph,
  CumulativeChart,
  DataTable,
  HeroArt,
  Shot,
  BiomeGrid,
  SobelKernels,
  Pipeline,
  PerceptionTree,
  GateHeatmaps,
  GateTable,
  GateBars,
  KpiGrid,
  Callout,
  Roadmap,
  FlowStrip,
  DualFlow,
  SeqFlow,
  InductionRoadmap,
  h2: MdxH2,
}
