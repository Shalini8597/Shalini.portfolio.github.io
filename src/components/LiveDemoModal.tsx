import {
  AlertTriangle,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Github,
  Mail,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {PROJECTS, type DemoType} from '../data/portfolioData';

interface LiveDemoModalProps {
  activeDemo: DemoType | null;
  onSelectDemo: (demoId: DemoType) => void;
  onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/* 1. TrustShield AI Interactive Vision & SMTP Demo                           */
/* -------------------------------------------------------------------------- */
function TrustShieldDemo() {
  const [scene, setScene] = useState<'empty' | 'owner' | 'intruder'>('intruder');
  const [alertSent, setAlertSent] = useState(true);
  const [events, setEvents] = useState<string[]>([
    'Frame #418 · Unfamiliar individual detected (96.4%) · Capture saved & SMTP alert queued',
  ]);

  const handleSceneChange = (nextScene: 'empty' | 'owner' | 'intruder') => {
    setScene(nextScene);
    if (nextScene === 'intruder') {
      setAlertSent(true);
      setEvents((prev) => [
        'Frame #422 · Unfamiliar individual detected (96.8%) · Capture saved & SMTP alert sent',
        ...prev.slice(0, 3),
      ]);
    } else if (nextScene === 'owner') {
      setAlertSent(false);
      setEvents((prev) => [
        'Frame #421 · Authorized owner recognized (98.2%) · Monitoring normal',
        ...prev.slice(0, 3),
      ]);
    } else {
      setAlertSent(false);
      setEvents((prev) => [
        'Frame #420 · Perimeter clear · Idle monitoring',
        ...prev.slice(0, 3),
      ]);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Select Live Camera Feed Scenario
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              {id: 'intruder' as const, label: 'Unfamiliar Person'},
              {id: 'owner' as const, label: 'Authorized Owner'},
              {id: 'empty' as const, label: 'Clear Perimeter'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSceneChange(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  scene === item.id
                    ? 'bg-[#0369A1] text-white font-semibold dark:bg-[#38BDF8] dark:text-[#050B16]'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Simulated OpenCV Viewport */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9] dark:border-slate-800 dark:bg-[#070D19]">
          <svg viewBox="0 0 560 280" className="h-auto w-full" role="img" aria-label="TrustShield Live Feed">
            <rect width="560" height="280" style={{fill: 'var(--svg-bg)'}} />
            <g style={{stroke: 'var(--svg-grid)'}} strokeWidth="1">
              <line x1="0" y1="70" x2="560" y2="70" />
              <line x1="0" y1="140" x2="560" y2="140" />
              <line x1="0" y1="210" x2="560" y2="210" />
              <line x1="140" y1="0" x2="140" y2="280" />
              <line x1="280" y1="0" x2="280" y2="280" />
              <line x1="420" y1="0" x2="420" y2="280" />
            </g>

            <path
              d="M78 205 L108 205 L136 146 L262 138 L322 174 L350 205 L96 205"
              style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}}
              strokeWidth="2"
            />
            <circle cx="144" cy="208" r="18" style={{fill: 'var(--svg-bg)', stroke: 'var(--svg-muted)'}} strokeWidth="2.5" />
            <circle cx="294" cy="208" r="18" style={{fill: 'var(--svg-bg)', stroke: 'var(--svg-muted)'}} strokeWidth="2.5" />

            {scene !== 'empty' && (
              <g>
                <rect
                  x="372"
                  y="62"
                  width="112"
                  height="162"
                  rx="4"
                  fill={scene === 'intruder' ? 'rgba(225, 29, 72, 0.10)' : 'var(--svg-accent-soft)'}
                  stroke={scene === 'intruder' ? '#E11D48' : 'var(--svg-accent)'}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="428"
                  cy="104"
                  r="18"
                  style={{fill: 'var(--svg-panel)'}}
                  stroke={scene === 'intruder' ? '#E11D48' : 'var(--svg-accent)'}
                  strokeWidth="1.5"
                />
                <path
                  d="M398 198 C398 152 458 152 458 198"
                  style={{fill: 'var(--svg-panel)'}}
                  stroke={scene === 'intruder' ? '#E11D48' : 'var(--svg-accent)'}
                  strokeWidth="1.5"
                />
                <text
                  x="376"
                  y="52"
                  fill={scene === 'intruder' ? '#E11D48' : 'var(--svg-accent)'}
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {scene === 'intruder' ? 'UNKNOWN_PERSON · 96.8%' : 'OWNER_MATCH · 98.2%'}
                </text>
              </g>
            )}

            <text x="20" y="28" style={{fill: 'var(--svg-muted)'}} fontSize="11" fontFamily="JetBrains Mono, monospace">
              RPi Camera Module · OpenCV + CNN Inference
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B1424]">
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-300">Detection Event Log</p>
          <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
            {events.map((ev, i) => (
              <li key={`${ev}-${i}`}>{ev}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                SMTP Owner Alert Preview
              </h4>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {alertSent ? 'Dispatched' : 'Standby'}
            </span>
          </div>

          {alertSent ? (
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Security Alert: Unfamiliar Person Near Vehicle</span>
              </div>
              <div className="space-y-1 text-slate-600 dark:text-slate-400 font-mono">
                <p>To: vehicle-owner@domain.com</p>
                <p>Protocol: SMTP TLS (Port 587)</p>
                <p>Attachment: detected_frame_422.jpg</p>
              </div>
              <p className="rounded-lg border border-slate-200 bg-white p-3 text-slate-700 leading-relaxed dark:border-slate-800 dark:bg-[#070D19] dark:text-slate-300">
                TrustShield AI detected an unrecognized individual near your parked vehicle via Raspberry Pi live camera. Captured image attached for immediate verification.
              </p>
            </div>
          ) : (
            <div className="mt-4 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
              <Camera className="h-4 w-4 shrink-0 text-[#0369A1] dark:text-[#38BDF8] mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                No unauthorized activity in current frame. Switch the camera scenario to &ldquo;Unfamiliar Person&rdquo; to trigger CNN detection and automated SMTP email dispatch.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CodeMate AI RAG & LLM Sandbox                                           */
/* -------------------------------------------------------------------------- */
const RAG_CORPUS = [
  {
    id: 'rag_pipeline',
    filename: 'rag_pipeline.py',
    similarity: '0.94',
    snippet: `def retrieve_context(query: str, vector_store, top_k: int = 3):
    query_vec = embedder.encode(query)
    matches = vector_store.similarity_search(query_vec, k=top_k)
    return "\\n---\\n".join([doc.page_content for doc in matches])`,
    explain:
      'Encodes the developer prompt into a dense embedding vector, performs top-k nearest-neighbor retrieval against indexed codebase chunks, and concatenates the most relevant passages into a grounded LLM prompt context.',
    debug:
      'Potential issue: If `vector_store` is empty or `query` exceeds the embedding token limit, `similarity_search` may return noisy chunks. Add a minimum cosine threshold (`score >= 0.72`) and chunk truncation before calling the LLM.',
    optimize:
      'Cache query embeddings with an LRU cache and apply hybrid BM25 + dense vector re-ranking so exact symbol names (e.g., function or class identifiers) rank higher in `top_k`.',
  },
  {
    id: 'auth_middleware',
    filename: 'auth_middleware.py',
    similarity: '0.91',
    snippet: `def verify_session(token: str):
    payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    if payload["exp"] < time.time():
        raise HTTPException(status_code=401, detail="Expired")
    return payload["sub"]`,
    explain:
      'Validates a signed HS256 JWT token, checks expiration against current epoch time, and returns the authenticated subject identifier for downstream route handlers.',
    debug:
      'Bug found: `jwt.decode` raises `ExpiredSignatureError` and `InvalidTokenError` before the manual `if payload["exp"]` check executes unless wrapped in a `try/except` block returning HTTP 401.',
    optimize:
      'Delegate expiration validation directly to PyJWT `options={"require": ["exp", "sub"]}` and return structured error codes with constant-time failure paths.',
  },
  {
    id: 'cnn_classifier',
    filename: 'lung_cnn_model.py',
    similarity: '0.89',
    snippet: `model = Sequential([
    Conv2D(32, (3, 3), activation="relu", input_shape=(224, 224, 3)),
    MaxPooling2D((2, 2)),
    Flatten(),
    Dense(3, activation="softmax")
])`,
    explain:
      'Defines a Keras Sequential CNN taking 224x224 RGB medical images, extracting local spatial edges via 3x3 convolutions, downsampling with 2x2 max-pooling, and predicting 3 diagnostic classes via softmax.',
    debug:
      'Diagnostic note: Going directly from a single `Conv2D` layer into `Flatten()` creates a huge dense parameter matrix prone to overfitting on small medical datasets. Add a second `Conv2D` + `BatchNormalization` + `Dropout(0.3)`.',
    optimize:
      'Replace `Flatten()` with `GlobalAveragePooling2D()` to cut trainable parameters sharply and stabilize validation accuracy near 97%.',
  },
];

function CodeMateDemo() {
  const [selectedDocId, setSelectedDocId] = useState(RAG_CORPUS[0].id);
  const [task, setTask] = useState<'explain' | 'debug' | 'optimize'>('explain');
  const [customNote, setCustomNote] = useState('');

  const activeDoc = RAG_CORPUS.find((d) => d.id === selectedDocId) ?? RAG_CORPUS[0];
  const generatedAnswer =
    task === 'explain'
      ? activeDoc.explain
      : task === 'debug'
        ? activeDoc.debug
        : activeDoc.optimize;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">1. Select Indexed Document</p>
          <div className="mt-2 space-y-2">
            {RAG_CORPUS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  selectedDocId === doc.id
                    ? 'border-[#0369A1] bg-sky-50/70 dark:border-[#38BDF8] dark:bg-[#0F1F38]'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1424] dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileCode2 className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                    {doc.filename}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                  sim {doc.similarity}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">2. Choose Assistant Action</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              {id: 'explain' as const, label: 'Explain Code'},
              {id: 'debug' as const, label: 'Find Bug'},
              {id: 'optimize' as const, label: 'Optimize'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTask(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  task === item.id
                    ? 'bg-[#0369A1] text-white font-semibold dark:bg-[#38BDF8] dark:text-[#050B16]'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="codemate-prompt" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
            Optional Context Note
          </label>
          <input
            id="codemate-prompt"
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="e.g. Check edge cases for empty input..."
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0369A1] focus:outline-none dark:border-slate-800 dark:bg-[#070D19] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
          />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100 dark:border-slate-800 dark:bg-[#060C18]">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2.5 dark:border-slate-800">
            <span className="font-mono text-xs text-[#38BDF8]">
              Retrieved Context · {activeDoc.filename}
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              Cosine {activeDoc.similarity}
            </span>
          </div>
          <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-100">
            <code>{activeDoc.snippet}</code>
          </pre>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
          <p className="text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
            Grounded LLM Response ({task === 'explain' ? 'Code Explanation' : task === 'debug' ? 'Debug Analysis' : 'Optimization Plan'})
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{generatedAnswer}</p>
          {customNote.trim() && (
            <p className="mt-3 border-t border-slate-200 pt-2.5 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Applied focus note: &ldquo;{customNote.trim()}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Lung Cancer CNN Classifier Demo                                         */
/* -------------------------------------------------------------------------- */
const SCAN_PRESETS = [
  {
    id: 'normal',
    label: 'Scan A · Normal Tissue',
    diagnosis: 'Normal Pulmonary Parenchyma',
    probs: [
      {label: 'Normal', value: 96.4},
      {label: 'Benign Nodule', value: 2.8},
      {label: 'Malignant', value: 0.8},
    ],
    lesion: false,
    lesionColor: '#0369A1',
  },
  {
    id: 'benign',
    label: 'Scan B · Benign Nodule',
    diagnosis: 'Benign Calcified Nodule',
    probs: [
      {label: 'Normal', value: 6.1},
      {label: 'Benign Nodule', value: 89.7},
      {label: 'Malignant', value: 4.2},
    ],
    lesion: true,
    lesionColor: '#0369A1',
  },
  {
    id: 'malignant',
    label: 'Scan C · Malignant Case',
    diagnosis: 'High-Confidence Malignant Lesion',
    probs: [
      {label: 'Normal', value: 1.2},
      {label: 'Benign Nodule', value: 3.4},
      {label: 'Malignant', value: 95.4},
    ],
    lesion: true,
    lesionColor: '#E11D48',
  },
];

function LungCancerDemo() {
  const [presetId, setPresetId] = useState('malignant');
  const active = SCAN_PRESETS.find((p) => p.id === presetId) ?? SCAN_PRESETS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {SCAN_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                presetId === preset.id
                  ? 'bg-[#0369A1] text-white font-semibold dark:bg-[#38BDF8] dark:text-[#050B16]'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9] p-4 dark:border-slate-800 dark:bg-[#070D19]">
          <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="CT Scan Activation View">
            <rect width="360" height="220" style={{fill: 'var(--svg-bg)'}} />
            <ellipse cx="180" cy="110" rx="118" ry="86" style={{fill: 'var(--svg-card)', stroke: 'var(--svg-stroke)'}} strokeWidth="2" />
            <ellipse cx="136" cy="110" rx="38" ry="62" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}} strokeWidth="1.5" />
            <ellipse cx="224" cy="110" rx="38" ry="62" style={{fill: 'var(--svg-panel)', stroke: 'var(--svg-muted)'}} strokeWidth="1.5" />
            {active.lesion && (
              <g>
                <circle
                  cx="230"
                  cy="94"
                  r="14"
                  fill={active.lesionColor}
                  fillOpacity="0.22"
                  stroke={active.lesionColor}
                  strokeWidth="2"
                />
                <text x="252" y="98" fill={active.lesionColor} fontSize="10" fontFamily="JetBrains Mono, monospace">
                  CNN ROI
                </text>
              </g>
            )}
            <text x="16" y="24" style={{fill: 'var(--svg-muted)'}} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              TensorFlow / Keras · Input 224x224x3
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Predicted Classification</p>
          <h4 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {active.diagnosis}
          </h4>
          <p className="mt-1 font-mono text-xs text-[#0369A1] dark:text-[#38BDF8]">
            Model Benchmark: 97% Validation Accuracy
          </p>

          <div className="mt-5 space-y-3.5">
            {active.probs.map((prob) => (
              <div key={prob.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-800 dark:text-slate-200 font-medium">{prob.label}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">{prob.value}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-[#0369A1] dark:bg-[#38BDF8] transition-all duration-200"
                    style={{width: `${prob.value}%`}}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Credit Card Fraud Random Forest Risk Scorer                             */
/* -------------------------------------------------------------------------- */
function FraudDetectionDemo() {
  const [amount, setAmount] = useState(1450);
  const [distanceKm, setDistanceKm] = useState(320);
  const [velocity, setVelocity] = useState(6);
  const [foreignCurrency, setForeignCurrency] = useState(true);

  const score = useMemo(() => {
    let raw = 12;
    raw += Math.min(40, (amount / 2500) * 40);
    raw += Math.min(26, (distanceKm / 500) * 26);
    raw += Math.min(18, (velocity / 10) * 18);
    if (foreignCurrency) raw += 10;
    return Math.min(99, Math.max(2, Math.round(raw)));
  }, [amount, distanceKm, velocity, foreignCurrency]);

  const isFraud = score >= 62;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Transaction Feature Inputs</p>

        <div>
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
            <label htmlFor="tx-amount">Transaction Amount</label>
            <span className="font-mono tabular-nums">${amount}</span>
          </div>
          <input
            id="tx-amount"
            type="range"
            min={20}
            max={3000}
            step={10}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#0369A1] dark:accent-[#38BDF8]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
            <label htmlFor="tx-dist">Distance from Cardholder Home</label>
            <span className="font-mono tabular-nums">{distanceKm} km</span>
          </div>
          <input
            id="tx-dist"
            type="range"
            min={0}
            max={1000}
            step={10}
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#0369A1] dark:accent-[#38BDF8]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
            <label htmlFor="tx-vel">Hourly Transaction Velocity</label>
            <span className="font-mono tabular-nums">{velocity} tx/hr</span>
          </div>
          <input
            id="tx-vel"
            type="range"
            min={1}
            max={12}
            step={1}
            value={velocity}
            onChange={(e) => setVelocity(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#0369A1] dark:accent-[#38BDF8]"
          />
        </div>

        <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-200 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={foreignCurrency}
            onChange={(e) => setForeignCurrency(e.target.checked)}
            className="h-4 w-4 rounded accent-[#0369A1] dark:accent-[#38BDF8]"
          />
          <span>Cross-border / Foreign Currency Merchant</span>
        </label>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Random Forest Risk Score</span>
            <span className="font-mono text-xs text-[#0369A1] dark:text-[#38BDF8]">92% F1 Benchmark</span>
          </div>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {score}%
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                isFraud ? 'text-rose-700 dark:text-rose-300' : 'text-[#0369A1] dark:text-[#38BDF8]'
              }`}
            >
              {isFraud ? (
                <>
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Flagged as Potential Fraud</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Cleared as Legitimate</span>
                </>
              )}
            </span>
          </div>

          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-150 ${
                isFraud ? 'bg-rose-600 dark:bg-rose-400' : 'bg-[#0369A1] dark:bg-[#38BDF8]'
              }`}
              style={{width: `${score}%`}}
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
            <div>
              <p className="text-slate-500 dark:text-slate-400">Precision</p>
              <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">0.93</p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">Recall</p>
              <p className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">0.91</p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">F1-Score</p>
              <p className="mt-0.5 font-mono font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">0.92</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Spam Email Naive Bayes & SVM Classifier Demo                            */
/* -------------------------------------------------------------------------- */
const SPAM_KEYWORDS = [
  'urgent',
  'winner',
  'claim',
  'verify',
  'free',
  'prize',
  'click',
  'lottery',
  'suspended',
  'password',
  'cash',
  'bonus',
];

const EMAIL_PRESETS = [
  {
    label: 'Phishing Alert',
    text: 'URGENT: Your bank account has been suspended! Click here to verify your password immediately and claim your free bonus.',
  },
  {
    label: 'Interview Invite',
    text: 'Hi Shalini, thank you for submitting your portfolio and GitHub projects. Are you available Thursday at 11 AM for a technical interview?',
  },
  {
    label: 'Lottery Scam',
    text: 'Congratulations winner! Claim your cash prize of $5,000 today. Free entry lottery reward expires in 2 hours.',
  },
];

function SpamClassifierDemo() {
  const [text, setText] = useState(EMAIL_PRESETS[0].text);

  const analysis = useMemo(() => {
    const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
    const matched = Array.from(new Set(words.filter((w) => SPAM_KEYWORDS.includes(w))));
    const spamProb = Math.min(98, Math.max(4, 10 + matched.length * 18));
    return {
      matched,
      spamProb,
      isSpam: spamProb >= 50,
    };
  }, [text]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="spam-input" className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Email Body Input
          </label>
          <div className="flex flex-wrap gap-1.5">
            {EMAIL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setText(preset.text)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 hover:border-[#0369A1] hover:text-slate-900 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-white"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          id="spam-input"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#0369A1] focus:outline-none dark:border-slate-800 dark:bg-[#070D19] dark:text-slate-100 dark:focus:border-[#38BDF8]"
        />
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0B1424]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Naive Bayes &amp; SVM Classification</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              {analysis.isSpam ? 'Spam Detected' : 'Legitimate (Ham)'}
            </span>
            <span className="font-mono text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
              {analysis.isSpam ? analysis.spamProb : 100 - analysis.spamProb}% conf.
            </span>
          </div>

          <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Detected Trigger Tokens</p>
            <p className="mt-1.5 font-mono text-xs text-slate-800 dark:text-slate-200">
              {analysis.matched.length > 0 ? analysis.matched.join(' · ') : 'No spam trigger tokens matched'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Modal Shell                                                                */
/* -------------------------------------------------------------------------- */
export function LiveDemoModal({activeDemo, onSelectDemo, onClose}: LiveDemoModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!activeDemo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDemo, onClose]);

  if (!activeDemo) return null;

  const project = PROJECTS.find((p) => p.id === activeDemo) ?? PROJECTS[0];

  const handleCopyDemoLink = async () => {
    const shareUrl = `${window.location.origin}/#${project.demoSlug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.shortTitle} Live Demo`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6 backdrop-blur-sm dark:bg-[#03060E]/88 dark:backdrop-blur-none"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#081020]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Demo Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-[#0A1324]">
          <div className="flex flex-wrap items-center gap-1.5">
            {PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectDemo(item.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  item.id === activeDemo
                    ? 'bg-[#0369A1] text-white font-semibold dark:bg-[#38BDF8] dark:text-[#050B16]'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.number}. {item.shortTitle}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close live demo"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Project Header Info */}
        <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">{project.categoryLabel}</p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50 sm:text-xl">
              {project.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyDemoLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-200 dark:hover:border-[#38BDF8]/60 dark:hover:text-white"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span>Demo URL Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Demo Link</span>
                </>
              )}
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Demo Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeDemo === 'trustshield-ai' && <TrustShieldDemo />}
          {activeDemo === 'codemate-ai' && <CodeMateDemo />}
          {activeDemo === 'lung-cancer-cnn' && <LungCancerDemo />}
          {activeDemo === 'fraud-detection' && <FraudDetectionDemo />}
          {activeDemo === 'spam-classifier' && <SpamClassifierDemo />}
        </div>

        {/* Clean Footer Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#0A1324] dark:text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>Interactive Client-Side Simulation · {project.techStack.join(' · ')}</span>
          </div>
          <span className="font-mono text-slate-500 dark:text-slate-400">#{project.demoSlug}</span>
        </div>
      </div>
    </div>
  );
}
