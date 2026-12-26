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
import { FlowStrip } from './FlowStrip'
import { DualFlow } from './DualFlow'
import { BranchFlow } from './BranchFlow'
import { SeqFlow } from './SeqFlow'
import { Roadmap } from './Roadmap'
import { InductionRoadmap } from './InductionRoadmap'
import { KpiGrid } from './KpiGrid'
import { Callout } from './Callout'
import { CodeBlock } from './CodeBlock'
import { CodeTabs } from './CodeTabs'
import { Gallery } from './Gallery'
import { PerceptionTree } from './PerceptionTree'
import { ScrollablePre } from './Scrollable'
import { GateHeatmaps } from './GateHeatmaps'
import { GateTable } from './GateTable'
import { GateBars } from './GateBars'
import { LineChart } from './LineChart'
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
  FlowStrip,
  DualFlow,
  BranchFlow,
  SeqFlow,
  Roadmap,
  InductionRoadmap,
  PerceptionTree,
  GateHeatmaps,
  GateTable,
  GateBars,
  KpiGrid,
  Callout,
  CodeBlock,
  CodeTabs,
  Gallery,
  LineChart,
  pre: ScrollablePre,
  h2: MdxH2,
}
