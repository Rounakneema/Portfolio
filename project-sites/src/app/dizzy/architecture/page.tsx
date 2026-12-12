import { Metadata } from 'next';
import MermaidDiagram from '@/components/Mermaid';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = {
  title: 'Dizzy Architecture Spec · Voice-to-Figma Engine',
  description: 'Proposed topology, WebSocket bridge, and semantic buffer for the Dizzy voice-to-Figma concept.',
  alternates: {
    canonical: 'https://dizzy.rounakneema.in/architecture',
  },
};

export default function DizzyArchitecturePage() {
  return (
    <div className="w-full bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white font-sans min-h-screen">
      <ProjectJsonLd slug="dizzy" pageType="Architecture" />
      
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 pt-16 lg:pt-24 pb-32">
        
        {/* Header */}
        <header className="mb-20">
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500 font-mono mb-4">
            PROPOSED ARCHITECTURE
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.05] mb-6">
            Architecture Spec
          </h1>
          <p className="text-lg lg:text-xl font-normal text-neutral-600 max-w-3xl leading-relaxed">
            Proposed voice-to-Figma WebSocket bridge and semantic AST compiler. The diagrams and examples describe a pre-launch concept, not a running service.
          </p>
        </header>

        {/* Diagram Section */}
        <section className="mb-24">
          <div className="border-b border-neutral-200 pb-4 mb-8">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest font-mono">
              Topology Overview
            </h2>
          </div>
          
          <div className="bg-neutral-50/70 border border-neutral-200/90 rounded-2xl p-6 md:p-10 overflow-x-auto shadow-sm">
            <MermaidDiagram chart={`
flowchart TD
    User["User Voice Stream"]
    
    Gateway["<b>Voice Gateway</b><br/>Web Speech VAD + Audio Streaming<br/>Canvas Context Injection (Selected Node ID)"]
    
    Orchestrator["<b>Intent Parser & Router</b><br/>Layout Handler (Flexbox & Grids)<br/>Typography Handler (Fonts & Hierarchy)<br/>Styling Handler (Fills & Borders)<br/>AST Schema Validator"]
    
    Buffer["<b>Semantic Command Buffer</b><br/>Diff Engine (Minimal Property Delta)<br/>WebSocket Bridge to Plugin (Port 4040)<br/>Native Node Object Generator"]
    
    Figma["<b>Figma Native Desktop App</b><br/>Auto-Layout Frame Mutation via Plugin API"]

    User --> Gateway
    Gateway --> Orchestrator
    Orchestrator --> Buffer
    Buffer --> Figma
`} />
          </div>
        </section>

        {/* Layer Definitions */}
        <section className="border-t border-neutral-200 pt-16">
          <div className="border-b border-neutral-200 pb-4 mb-12">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest font-mono">
              Layer Definitions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            <div className="space-y-4">
              <span className="text-xs font-mono font-medium text-neutral-400 block">01</span>
              <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Voice Ingestion</h3>
              <p className="text-neutral-600 leading-relaxed text-base">
                The planned client would capture microphone audio and pair the interpreted request with the selected Figma node. For example, &quot;make this darker&quot; could refer to the selected button’s fill.
              </p>
            </div>
            
            <div className="space-y-4">
              <span className="text-xs font-mono font-medium text-neutral-400 block">02</span>
              <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Intent Parsing</h3>
              <p className="text-neutral-600 leading-relaxed text-base">
                The proposed parser would route requests by layout, typography, or styling and check generated JSON against the schema before passing it along.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-medium text-neutral-400 block">03</span>
              <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Semantic Buffer</h3>
              <p className="text-neutral-600 leading-relaxed text-base">
                The proposed model maintains a document tree. It would compare an intended edit with the active canvas and pass a property-level change to the Figma plugin through a local WebSocket bridge.
              </p>
            </div>
          </div>
        </section>

        {/* Illustrative Command Trace */}
        <section className="border-t border-neutral-200 pt-16 mt-20">
          <div className="border border-neutral-200 rounded-2xl bg-white overflow-hidden shadow-sm">
            <div className="bg-neutral-100/70 border-b border-neutral-200 px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-bold font-mono uppercase tracking-widest text-neutral-800">
                  Illustrative Voice-to-Figma Edit Flow
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500">Pre-launch concept</span>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm border-b border-neutral-100 pb-6">
                <div>
                  <span className="block text-neutral-400 font-mono text-xs mb-1">Input</span>
                  <span className="text-neutral-900 font-semibold font-mono">Spoken command</span>
                </div>
                <div>
                  <span className="block text-neutral-400 font-mono text-xs mb-1">Bridge Protocol</span>
                  <span className="text-neutral-900 font-semibold font-mono">WebSocket + MCP</span>
                </div>
                <div>
                  <span className="block text-neutral-400 font-mono text-xs mb-1">Edit scope</span>
                  <span className="text-neutral-900 font-semibold font-mono">Selected node</span>
                </div>
                <div>
                  <span className="block text-neutral-400 font-mono text-xs mb-1">Output Target</span>
                  <span className="text-neutral-900 font-semibold font-mono">Figma Auto-Layout</span>
                </div>
              </div>

              <div>
                <span className="block text-neutral-500 font-mono text-xs mb-2">Illustrative log (not a recorded run)</span>
                <pre className="font-mono text-xs bg-neutral-950 text-neutral-200 p-5 rounded-xl overflow-x-auto leading-relaxed border border-neutral-800 shadow-inner">
{`Input: "make the sidebar narrower"
Selection: frame_sidebar
Proposed patch: { width: 240 }
Expected result: apply the width change to the selected Figma frame`}
                </pre>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
