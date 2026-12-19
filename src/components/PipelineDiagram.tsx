export function PipelineDiagram() {
  return (
    <div className="rounded-lg border border-border bg-base p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
          Air-Gapped Local RAG Pipeline
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-warm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
          Socket Monitor: 0 Outbound
        </span>
      </div>

      <svg
        viewBox="0 0 760 132"
        className="h-auto w-full"
        role="img"
        aria-label="Sovereign Workbench air-gapped local AI pipeline diagram"
      >
        <defs>
          <marker
            id="arrow-accent"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L7,3 z" fill="var(--accent-primary)" />
          </marker>
        </defs>

        {/* Step 1 */}
        <rect x="8" y="20" width="132" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border)" strokeWidth="1.5" />
        <text x="74" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Ingest &amp; Vision
        </text>
        <text x="74" y="63" textAnchor="middle" fill="var(--accent-ai)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          qwen3.5:4b
        </text>
        <text x="74" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Ollama Local
        </text>

        <line x1="140" y1="58" x2="162" y2="58" stroke="var(--accent-primary)" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />

        {/* Step 2 */}
        <rect x="166" y="20" width="136" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border)" strokeWidth="1.5" />
        <text x="234" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Heading Chunking
        </text>
        <text x="234" y="63" textAnchor="middle" fill="var(--accent-ai)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          TF-IDF + Cosine
        </text>
        <text x="234" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          SQLite Store
        </text>

        <line x1="302" y1="58" x2="324" y2="58" stroke="var(--accent-primary)" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />

        {/* Step 3 */}
        <rect x="328" y="20" width="136" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border)" strokeWidth="1.5" />
        <text x="396" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Local Reasoning
        </text>
        <text x="396" y="63" textAnchor="middle" fill="var(--accent-ai)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          deepseek-r1
        </text>
        <text x="396" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Trace Logs
        </text>

        <line x1="464" y1="58" x2="486" y2="58" stroke="var(--accent-primary)" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />

        {/* Step 4 */}
        <rect x="490" y="20" width="132" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border)" strokeWidth="1.5" />
        <text x="556" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Verified Output
        </text>
        <text x="556" y="63" textAnchor="middle" fill="var(--accent-warm)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Live Evidence
        </text>
        <text x="556" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          .docx Approval
        </text>

        <line x1="622" y1="58" x2="644" y2="58" stroke="var(--accent-primary)" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />

        {/* Step 5: Sovereignty */}
        <rect x="648" y="20" width="104" height="76" rx="8" fill="var(--bg-tag)" stroke="var(--accent-warm)" strokeWidth="1.5" />
        <text x="700" y="47" textAnchor="middle" fill="var(--accent-warm)" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Sovereignty
        </text>
        <text x="700" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Socket Guard
        </text>
        <text x="700" y="80" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Air-Gapped
        </text>
      </svg>
    </div>
  );
}
