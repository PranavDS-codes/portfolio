import type { Metadata } from "next";
import { CaseStudyHeader, CaseStudySection, CaseStudyStats } from "@/components/CaseStudyHeader";

export const metadata: Metadata = {
  title: "Legal Sentinel | Pranav Pant",
  description: "Turning a contract into a risk-ranked clause graph, without ever letting documents leak across sessions.",
};

export default function LegalSentinelCaseStudy() {
  return (
    <main className="glass mx-3 my-4 max-w-4xl px-5 py-8 sm:px-10 sm:py-12 md:mx-auto md:my-8">
      <CaseStudyHeader
        meta="Legal AI · Clause Graphs · Document Intelligence"
        title="Legal Sentinel"
        summary="Contract review is slow because it's structural work disguised as reading: cross-references, obligations, and risk live in the relationships between clauses, not just the text of any one of them. Legal Sentinel makes those relationships explicit instead of asking a human to hold them in their head."
        tags={["FastAPI", "Pydantic", "RAG", "NVIDIA", "Python"]}
      />

      <p className="mt-4 text-xs text-slate-500">
        Built with a co-contributor, Vishnu Jayanth Senthil Kumar, who led frontend and UX. This case study covers
        the backend, pipeline, and deployment work, which was mine.
      </p>

      <CaseStudySection title="The problem">
        <p>
          Reviewing a legal agreement means tracking which clauses reference which, where risk actually
          concentrates across dozens of sections, and what the practical implications are — work that&apos;s slow
          and easy to get subtly wrong under time pressure. The goal wasn&apos;t to replace that judgment, but to
          turn a flat PDF into a structure a reviewer can actually navigate: sections, the graph of references
          between them, and a ranked list of what needs attention first.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Architecture">
        <p>
          PDF extraction runs through a dual-parser pipeline with heuristic quality routing — different contract
          PDFs (scanned, native-text, mixed) parse better with different extraction strategies, and the pipeline
          picks based on measured extraction quality rather than assuming one parser handles everything.
        </p>
        <p>
          Clause graph construction combines regex-based reference mining with LLM verification: cheap pattern
          matching finds candidate references, and the model confirms them, enforcing known-section IDs and
          grounded evidence quotes rather than letting it hallucinate a reference structure that isn&apos;t
          actually in the document. Each edge also gets a contextual relation label — &quot;overrides referenced
          clause,&quot; &quot;conditioned by,&quot; &quot;governed by,&quot; &quot;incorporates definition
          from&quot; — instead of a generic &quot;references,&quot; with a rule-based fallback covering cases
          where the LLM label doesn&apos;t come back. Follow-up chat runs on a lightweight RAG layer over the extracted sections and
          risk findings, with search embeddings computed inside the app&apos;s own container.
        </p>
        <p>
          The pipeline stages (clause repair, link checks, risk analysis and the final report) run on NVIDIA&apos;s
          Nemotron 3.5 Super through its OpenAI-compatible endpoint, with Nemotron 3.5 Lightning and then Nano Omni
          as backups, so one unavailable model doesn&apos;t stop a review.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Risk analysis, schema-validated">
        <p>
          The risk-analysis step is graph-aware: it doesn&apos;t score clauses in isolation, it reasons about them
          in the context of what they reference and what references them. Every flag it emits is
          schema-validated — a risk type, a severity, a rationale, a grounded evidence quote, and a confidence
          score — specifically so the output can be trusted as structured data, not just prose a reviewer has to
          re-verify from scratch.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Keeping documents from leaking across sessions">
        <p>
          A contract-review tool handling multiple users&apos; documents has an obvious failure mode: retrieval
          for one user&apos;s follow-up question pulling context from a different user&apos;s uploaded contract.
          Legal Sentinel&apos;s retrieval is run-local by design — each session&apos;s index is scoped to that
          session&apos;s documents only, which closes off cross-document leakage at the architecture level instead
          of relying on query-time filtering to catch it.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Results">
        <p>On a sample contract, the pipeline identified:</p>
        <CaseStudyStats
          stats={[
            { value: "18", label: "Risk flags identified" },
            { value: "111", label: "Sections structurally extracted" },
            { value: "69", label: "Clause links in the reference graph" },
          ]}
        />
      </CaseStudySection>

      <p className="pt-6 text-xs text-slate-500">
        <a href="https://bored26-legal-sentinel.hf.space/" className="text-teal hover:text-white" target="_blank" rel="noopener noreferrer">
          Live app ↗
        </a>
      </p>
    </main>
  );
}
