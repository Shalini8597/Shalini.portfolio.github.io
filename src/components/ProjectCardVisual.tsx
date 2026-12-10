import type {DemoType} from '../data/portfolioData';

interface ProjectCardVisualProps {
  projectId: DemoType;
}

export function ProjectCardVisual({projectId}: ProjectCardVisualProps) {
  switch (projectId) {
    case 'trustshield-ai':
      return (
        <svg
          viewBox="0 0 480 220"
          className="h-full w-full"
          role="img"
          aria-label="TrustShield AI Computer Vision Detection Schematic"
        >
          <rect width="480" height="220" style={{fill: 'var(--svg-bg)'}} />
          <g style={{stroke: 'var(--svg-grid)'}} strokeWidth="1">
            <line x1="0" y1="55" x2="480" y2="55" />
            <line x1="0" y1="110" x2="480" y2="110" />
            <line x1="0" y1="165" x2="480" y2="165" />
            <line x1="120" y1="0" x2="120" y2="220" />
            <line x1="240" y1="0" x2="240" y2="220" />
            <line x1="360" y1="0" x2="360" y2="220" />
          </g>
          {/* Vehicle Silhouette Outline */}
          <path
            d="M72 152 L96 152 L116 112 L206 106 L252 132 L274 152 L90 152"
            style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}}
            strokeWidth="2"
          />
          <circle cx="122" cy="154" r="14" style={{fill: 'var(--svg-bg)', stroke: 'var(--svg-muted)'}} strokeWidth="2" />
          <circle cx="232" cy="154" r="14" style={{fill: 'var(--svg-bg)', stroke: 'var(--svg-muted)'}} strokeWidth="2" />
          {/* Detected Person Bounding Box */}
          <rect
            x="295"
            y="42"
            width="86"
            height="130"
            rx="4"
            style={{fill: 'var(--svg-accent-soft)', stroke: 'var(--svg-accent)'}}
            strokeWidth="1.75"
            strokeDasharray="6 4"
          />
          {/* Corner Brackets */}
          <path
            d="M295 58 V42 H311 M365 42 H381 V58 M295 156 V172 H311 M365 172 H381 V156"
            fill="none"
            style={{stroke: 'var(--svg-accent)'}}
            strokeWidth="2.5"
          />
          {/* Stylized Subject */}
          <circle cx="338" cy="74" r="14" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <path d="M316 146 C316 112 360 112 360 146" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          {/* SMTP Pipeline Node */}
          <rect x="28" y="24" width="186" height="44" rx="6" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} strokeWidth="1.2" />
          <text x="42" y="43" style={{fill: 'var(--svg-muted)'}} fontSize="10" fontFamily="JetBrains Mono, monospace">
            CNN + OpenCV · Frame #418
          </text>
          <text x="42" y="58" style={{fill: 'var(--svg-accent)'}} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Unfamiliar Subject · SMTP Sent
          </text>
          <line x1="214" y1="46" x2="295" y2="70" style={{stroke: 'var(--svg-accent)'}} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    case 'codemate-ai':
      return (
        <svg
          viewBox="0 0 480 220"
          className="h-full w-full"
          role="img"
          aria-label="CodeMate AI RAG Retrieval and LLM Flow Schematic"
        >
          <rect width="480" height="220" style={{fill: 'var(--svg-bg)'}} />
          {/* Document Chunks Column */}
          <rect x="28" y="28" width="128" height="46" rx="6" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <text x="40" y="48" style={{fill: 'var(--svg-text)'}} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            rag_pipeline.py
          </text>
          <text x="40" y="63" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            similarity: 0.94
          </text>

          <rect x="28" y="86" width="128" height="46" rx="6" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <text x="40" y="106" style={{fill: 'var(--svg-accent)'}} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            auth_handler.py
          </text>
          <text x="40" y="121" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            top-k retrieved
          </text>

          <rect x="28" y="144" width="128" height="46" rx="6" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <text x="40" y="164" style={{fill: 'var(--svg-text)'}} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            embeddings.vec
          </text>
          <text x="40" y="179" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            chunk index: #14
          </text>

          {/* Connecting Vector Paths */}
          <path d="M156 51 C190 51 186 109 216 109" fill="none" style={{stroke: 'var(--svg-stroke)'}} strokeWidth="1.5" />
          <path d="M156 109 L216 109" fill="none" style={{stroke: 'var(--svg-accent)'}} strokeWidth="2" />
          <path d="M156 167 C190 167 186 109 216 109" fill="none" style={{stroke: 'var(--svg-stroke)'}} strokeWidth="1.5" />

          {/* LLM Synthesis Block */}
          <rect x="216" y="46" width="236" height="128" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} strokeWidth="1.5" />
          <text x="232" y="72" style={{fill: 'var(--svg-accent)'}} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Context-Grounded LLM Output
          </text>
          <rect x="232" y="86" width="184" height="8" rx="2" style={{fill: 'var(--svg-bar)'}} />
          <rect x="232" y="102" width="204" height="8" rx="2" style={{fill: 'var(--svg-bar)'}} />
          <rect x="232" y="118" width="160" height="8" rx="2" style={{fill: 'var(--svg-bar)'}} />
          <rect x="232" y="140" width="142" height="18" rx="4" style={{fill: 'var(--svg-accent-soft)', stroke: 'var(--svg-accent)'}} strokeWidth="1" />
          <text x="242" y="152" style={{fill: 'var(--svg-accent-text)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Fix &amp; Explain Ready
          </text>
        </svg>
      );

    case 'lung-cancer-cnn':
      return (
        <svg
          viewBox="0 0 480 220"
          className="h-full w-full"
          role="img"
          aria-label="Lung Cancer CNN TensorFlow Layer Architecture"
        >
          <rect width="480" height="220" style={{fill: 'var(--svg-bg)'}} />
          {/* Scan Frame */}
          <rect x="32" y="34" width="132" height="152" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <ellipse cx="78" cy="108" rx="24" ry="44" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}} strokeWidth="1.5" />
          <ellipse cx="118" cy="108" rx="24" ry="44" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}} strokeWidth="1.5" />
          <circle cx="122" cy="96" r="10" style={{fill: 'var(--svg-accent-soft)', stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <text x="44" y="174" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Input CT · 224x224
          </text>

          {/* Conv Layers */}
          <rect x="192" y="52" width="38" height="116" rx="4" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-accent)'}} strokeWidth="1.2" />
          <rect x="244" y="64" width="32" height="92" rx="4" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-accent)'}} strokeWidth="1.2" />
          <rect x="290" y="76" width="26" height="68" rx="4" style={{fill: 'var(--svg-accent-soft)', stroke: 'var(--svg-accent)'}} strokeWidth="1.2" />
          <line x1="164" y1="110" x2="192" y2="110" style={{stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <line x1="230" y1="110" x2="244" y2="110" style={{stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <line x1="276" y1="110" x2="290" y2="110" style={{stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />
          <line x1="316" y1="110" x2="342" y2="110" style={{stroke: 'var(--svg-accent)'}} strokeWidth="1.5" />

          {/* Result Metric */}
          <rect x="342" y="54" width="110" height="112" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <text x="356" y="84" style={{fill: 'var(--svg-muted)'}} fontSize="10" fontFamily="JetBrains Mono, monospace">
            TensorFlow CNN
          </text>
          <text x="356" y="118" style={{fill: 'var(--svg-accent)'}} fontSize="28" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            97%
          </text>
          <text x="356" y="142" style={{fill: 'var(--svg-text)'}} fontSize="10" fontFamily="DM Sans, sans-serif">
            Validation Accuracy
          </text>
        </svg>
      );

    case 'fraud-detection':
      return (
        <svg
          viewBox="0 0 480 220"
          className="h-full w-full"
          role="img"
          aria-label="Credit Card Fraud Random Forest Precision Recall Schematic"
        >
          <rect width="480" height="220" style={{fill: 'var(--svg-bg)'}} />
          <g style={{stroke: 'var(--svg-grid)'}} strokeWidth="1">
            <line x1="36" y1="172" x2="444" y2="172" />
            <line x1="36" y1="132" x2="444" y2="132" />
            <line x1="36" y1="92" x2="444" y2="92" />
            <line x1="36" y1="52" x2="444" y2="52" />
          </g>
          {/* Decision Curve */}
          <path
            d="M36 52 L240 54 C320 56 368 72 396 112 C414 138 430 162 444 172"
            fill="none"
            style={{stroke: 'var(--svg-accent)'}}
            strokeWidth="2.5"
          />
          <path
            d="M36 52 L240 54 C320 56 368 72 396 112 C414 138 430 162 444 172 L444 172 L36 172 Z"
            style={{fill: 'var(--svg-accent-soft)'}}
          />
          <circle cx="364" cy="79" r="5" style={{fill: 'var(--svg-accent)'}} />
          <rect x="48" y="72" width="176" height="76" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <text x="64" y="96" style={{fill: 'var(--svg-muted)'}} fontSize="10" fontFamily="JetBrains Mono, monospace">
            Random Forest · SMOTE
          </text>
          <text x="64" y="124" style={{fill: 'var(--svg-accent)'}} fontSize="22" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            92% F1 Score
          </text>
          <text x="64" y="140" style={{fill: 'var(--svg-text)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Precision &amp; Recall Balanced
          </text>
        </svg>
      );

    case 'spam-classifier':
      return (
        <svg
          viewBox="0 0 480 220"
          className="h-full w-full"
          role="img"
          aria-label="Spam Email Naive Bayes and SVM Classifier Visualization"
        >
          <rect width="480" height="220" style={{fill: 'var(--svg-bg)'}} />
          {/* Left Email Token Stream */}
          <rect x="28" y="34" width="212" height="152" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <text x="44" y="58" style={{fill: 'var(--svg-muted)'}} fontSize="10" fontFamily="JetBrains Mono, monospace">
            TF-IDF Token Weights
          </text>
          <rect x="44" y="74" width="142" height="16" rx="3" style={{fill: 'var(--svg-accent-soft)'}} />
          <text x="50" y="85" style={{fill: 'var(--svg-accent-text)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            urgent_verify_account
          </text>
          <rect x="44" y="100" width="112" height="16" rx="3" style={{fill: 'var(--svg-accent-soft)'}} />
          <text x="50" y="111" style={{fill: 'var(--svg-accent-text)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            claim_reward_now
          </text>
          <rect x="44" y="126" width="88" height="16" rx="3" style={{fill: 'var(--svg-panel)'}} />
          <text x="50" y="137" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            meeting_notes
          </text>
          <text x="44" y="168" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            +5 companion ML pipelines
          </text>

          {/* SVM Margin Plane */}
          <rect x="266" y="34" width="186" height="152" rx="8" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} />
          <line x1="286" y1="164" x2="432" y2="56" style={{stroke: 'var(--svg-accent)'}} strokeWidth="2" />
          <line x1="278" y1="150" x2="414" y2="48" style={{stroke: 'var(--svg-stroke)'}} strokeDasharray="4 4" />
          <line x1="296" y1="174" x2="438" y2="70" style={{stroke: 'var(--svg-stroke)'}} strokeDasharray="4 4" />
          <circle cx="312" cy="82" r="5" style={{fill: 'var(--svg-accent)'}} />
          <circle cx="334" cy="68" r="5" style={{fill: 'var(--svg-accent)'}} />
          <circle cx="394" cy="144" r="5" style={{fill: 'var(--svg-muted)'}} />
          <circle cx="416" cy="126" r="5" style={{fill: 'var(--svg-muted)'}} />
          <text x="282" y="174" style={{fill: 'var(--svg-muted)'}} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Naive Bayes · SVM Boundary
          </text>
        </svg>
      );
  }
}
