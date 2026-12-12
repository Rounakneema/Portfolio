'use client';

import React, { useState } from 'react';

interface FeatureItem {
  id: string;
  title: string;
  tagline: string;
  howItWorks: string;
  useCase: string;
  spec: {
    label: string;
    code: string;
  };
}

const features: FeatureItem[] = [
  {
    id: 'memory',
    title: 'Project context memory',
    tagline: "Planned: use the selected frame and recent edit context",
    howItWorks: "The proposed document tree would map selected frames, layer IDs, and design tokens so a follow-up can target an existing change.",
    useCase: "Example: after making a pricing card taller, say “now add a badge to it.”",
    spec: {
      label: 'AST Mutation Diff',
      code: `patch_node({
  target: "node_pricing_card_82f",
  mutation: "APPEND_CHILD",
  child: { type: "BADGE", label: "POPULAR", fillToken: "brand.primary" }
})`
    }
  },
  {
    id: 'brand',
    title: 'Brand and design system awareness',
    tagline: "Planned: reuse styles and variables from the design file",
    howItWorks: "The plugin design explores resolving descriptive requests against available variables instead of picking arbitrary colors.",
    useCase: "For “make the header feel warmer,” the example resolves a matching accent variable from the project palette.",
    spec: {
      label: 'Token Resolution',
      code: `resolve_token("color.accent.warm")
-> MATCH: VariableID: "VariableID:382:941" (Brand/Amber/500)
-> BINDING: frame.fills = [{ type: 'VARIABLE_ALIAS', id: '382:941' }]`
    }
  },
  {
    id: 'reuse',
    title: 'Component reuse',
    tagline: "Planned: use library components where possible",
    howItWorks: "The concept would try to find a matching instance and variant in the library instead of drawing loose shapes.",
    useCase: "An example command adds a secondary button using the project’s existing Button component.",
    spec: {
      label: 'Component Instantiation',
      code: `instantiate_component({
  componentKey: "button_core_v2",
  properties: { Variant: "Secondary", State: "Default", HasIcon: false }
})`
    }
  },
  {
    id: 'responsive',
    title: 'Multi-screen and responsive layouts',
    tagline: "Planned: draft Auto-Layout frames for different viewports",
    howItWorks: "The concept uses horizontal and vertical resizing constraints to describe layouts for separate desktop and mobile frames.",
    useCase: "An example voice prompt asks for the same checkout flow at desktop and mobile widths.",
    spec: {
      label: 'Auto-Layout Constraints',
      code: `layout_engine.apply_constraints({
  desktop: { width: 1440, layoutMode: "HORIZONTAL", primaryAxisSizing: "FIXED" },
  mobile:  { width: 390,  layoutMode: "VERTICAL",   primaryAxisSizing: "FIXED" }
})`
    }
  },
  {
    id: 'figma-native',
    title: 'Figma native workflow',
    tagline: "Proposed local bridge to the Figma Desktop plugin",
    howItWorks: "The planned bridge would pass structured edit messages to a Figma plugin. The sample payload shows the intended protocol shape, not a measured result.",
    useCase: "The goal is to let designers make a spoken change alongside normal Figma edits.",
    spec: {
      label: 'Example WebSocket Payload',
      code: `WS localhost:4040/figma/mcp
-> SEND: { op: "EXECUTE_TRANSACTION", batchSize: 4, txId: "tx_91a0f" }
<- RECV: { status: "COMMITTED", nodesModified: 3 }`
    }
  }
];

export function ContextFeatureExplorer() {
  const [activeId, setActiveId] = useState<string>('memory');

  const activeFeature = features.find((f) => f.id === activeId) || features[0];

  return (
    <div className="space-y-4">
      {/* List of 5 items with interactive expand / click */}
      <div className="divide-y divide-neutral-200/80 border-y border-neutral-200/80">
        {features.map((feature) => {
          const isActive = feature.id === activeId;
          return (
            <div key={feature.id} className="transition-colors">
              <button
                type="button"
                onClick={() => setActiveId(feature.id)}
                className={`w-full py-4 text-left flex items-center justify-between group transition-all ${
                  isActive ? 'text-blue-600 font-bold pl-2' : 'text-neutral-900 hover:text-black hover:pl-1'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-2 h-2 rounded-full transition-all ${
                      isActive ? 'bg-blue-600 scale-125' : 'bg-neutral-300 group-hover:bg-neutral-500'
                    }`}
                  />
                  <span className="text-sm sm:text-base">{feature.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-neutral-400 hidden sm:inline">
                    {isActive ? 'Active' : 'Inspect'}
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive ? 'rotate-90 text-blue-600' : 'text-neutral-400 group-hover:text-black group-hover:translate-x-1'
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>

              {/* Mobile inline expansion */}
              {isActive && (
                <div className="pb-4 pl-5 sm:hidden space-y-3 animate-in fade-in duration-200">
                  <p className="text-xs text-neutral-600 font-medium">{feature.tagline}</p>
                  <div className="p-3.5 bg-neutral-100 rounded-xl space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase font-bold text-neutral-500 block">How It Works</span>
                      <p className="text-neutral-700 leading-relaxed">{feature.howItWorks}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase font-bold text-neutral-500 block">Use Case</span>
                      <p className="text-neutral-700 leading-relaxed">{feature.useCase}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop Detailed Inspector Card */}
      <div className="hidden sm:block p-6 rounded-2xl bg-neutral-100/70 border border-neutral-200/80 space-y-4 animate-in fade-in duration-200">
        <div className="flex items-center justify-between border-b border-neutral-200/70 pb-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-600 block">
              Feature Deep Dive
            </span>
            <h4 className="text-base font-bold text-neutral-900">{activeFeature.title}</h4>
          </div>
          <span className="text-[11px] font-mono text-neutral-500">Illustrative design details</span>
        </div>

        <p className="text-xs text-neutral-600 font-medium leading-relaxed">
          {activeFeature.tagline}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-white rounded-xl border border-neutral-200/60 space-y-1.5 shadow-sm">
            <span className="text-[10px] font-mono uppercase font-bold text-neutral-500 block">
              Under The Hood
            </span>
            <p className="text-neutral-700 leading-relaxed">{activeFeature.howItWorks}</p>
          </div>
          <div className="p-3.5 bg-white rounded-xl border border-neutral-200/60 space-y-1.5 shadow-sm">
            <span className="text-[10px] font-mono uppercase font-bold text-neutral-500 block">
              Practical Scenario
            </span>
            <p className="text-neutral-700 leading-relaxed">{activeFeature.useCase}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-1.5">
            <span>{activeFeature.spec.label}</span>
            <span>JSON Patch / MCP Protocol</span>
          </div>
          <pre className="font-mono text-[11px] bg-neutral-950 text-neutral-200 p-3.5 rounded-xl overflow-x-auto leading-relaxed border border-neutral-800 shadow-inner">
            {activeFeature.spec.code}
          </pre>
        </div>
      </div>
    </div>
  );
}
