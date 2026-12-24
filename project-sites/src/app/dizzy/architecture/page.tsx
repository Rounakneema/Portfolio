import { dizzyMetadata } from '@/lib/dizzy-seo';
import { ProjectReferenceHeader } from '@/components/ProjectReferenceHeader';
import { Metadata } from 'next';
import MermaidDiagram from '@/components/Mermaid';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = dizzyMetadata(
  '/architecture',
  'Dizzy Architecture Archive | Earlier Figma Bridge',
  'Earlier Figma bridge research; see the standalone editor’s current design direction and semantic diff qualification.',
);

export default function DizzyArchitecturePage() {
  return (
    <div className="project-reference-surface w-full bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white font-sans min-h-screen">
      <ProjectJsonLd slug="dizzy" pageType="Architecture" />
      
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10 pb-32">
        
        {/* Header */}
        <ProjectReferenceHeader slug="dizzy" section="architecture" title={"Architecture Spec"}>
          This is an archive of the earlier Figma-focused exploration, not the current standalone editor architecture. Diagrams and examples are illustrative, not a running service.
        </ProjectReferenceHeader>
        <nav className="mb-10 flex flex-wrap gap-4 text-sm font-semibold text-[#a42050] underline underline-offset-4" aria-label="Current standalone editor research">
          <a href="https://dizzy.rounakneema.in/docs/ast-ui-diffing">Semantic UI diffing</a>
          <a href="https://dizzy.rounakneema.in/docs/project-context-memory">Project context memory</a>
          <a href="https://dizzy.rounakneema.in/">Current product direction: targeted dashboard revisions</a>
        </nav>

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

        <section className="border-t border-neutral-200 pt-10 mt-16 max-w-3xl" aria-labelledby="edit-acceptance">
          <h2 id="edit-acceptance" className="text-2xl font-bold tracking-tight">What would count as a successful edit?</h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            For “shorten this headline,” compare the proposed patch with the original document. Only the selected text layer’s content should change. Its text style, parent layout, and nearby button instance should stay the same. Comparing those properties makes it possible to reject an edit even when the resulting screen looks fine.
          </p>
          <p className="mt-3 text-neutral-600 leading-relaxed">
            A narrow patch does not by itself prove the rendered layout is unchanged: different text can still reflow a frame. Inspect the resulting desktop and mobile layout as well as the patch. This describes an acceptance test, not a result we’re claiming.
          </p>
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
