import type { ModalItem } from './types';

function BlindSpotVisual() {
  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 580 500" preserveAspectRatio="xMidYMid slice">
        {/* Sensor arcs */}
        {[60, 100, 140, 180].map((r, i) => (
          <circle key={i} cx="290" cy="340" r={r} fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity={0.08 + i * 0.04} />
        ))}
        {/* Active detection arc */}
        <path d="M 150 340 A 140 140 0 0 1 430 340" fill="none" stroke="#10B981" strokeWidth="1.2" opacity="0.7" />
        <path d="M 190 340 A 100 100 0 0 1 390 340" fill="none" stroke="#10B981" strokeWidth="0.8" opacity="0.5" />
        {/* Car silhouette */}
        <rect x="245" y="290" width="90" height="50" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.4" />
        <rect x="260" y="278" width="60" height="16" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
        {/* Threat indicator */}
        <circle cx="175" cy="310" r="5" fill="#10B981" opacity="0.9" />
        <circle cx="175" cy="310" r="9" fill="none" stroke="#10B981" strokeWidth="0.8" opacity="0.5" />
        {/* Data readout */}
        <text x="20" y="30" fontFamily="JetBrains Mono" fontSize="9" fill="#FFFFFF" opacity="0.45">BLIND SPOT DETECTION</text>
        <text x="20" y="44" fontFamily="JetBrains Mono" fontSize="8" fill="#10B981" opacity="0.7">● OBJECT DETECTED · 1.4m</text>
        <text x="20" y="57" fontFamily="JetBrains Mono" fontSize="8" fill="#FFFFFF" opacity="0.3">BT LINK · 2.4GHz · ACTIVE</text>
      </svg>
    </div>
  );
}

function PawpularityVisual() {
  const points = [
    [40, 78], [55, 45], [70, 62], [85, 30], [100, 55],
    [115, 72], [130, 38], [145, 60], [160, 25], [175, 50],
    [190, 68], [205, 42], [220, 58], [235, 35], [250, 65],
    [265, 28], [280, 52], [295, 70], [310, 40], [325, 55],
  ] as [number, number][];

  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 500" preserveAspectRatio="xMidYMid slice">
        {/* Grid lines */}
        {[100, 200, 300, 400].map((y) => (
          <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="#FFFFFF" strokeWidth="0.3" opacity="0.1" />
        ))}
        {/* Scatter points */}
        {points.map(([x, y], i) => (
          <circle key={i} cx={x * 1.8 + 40} cy={y * 4.2 + 20} r={i % 4 === 0 ? 4 : 2.5}
            fill={i % 7 === 0 ? '#818CF8' : '#FFFFFF'} opacity={i % 4 === 0 ? 0.9 : 0.45} />
        ))}
        {/* Trend line */}
        <path d="M 100 310 Q 320 200 560 100" fill="none" stroke="#818CF8" strokeWidth="1.4" opacity="0.6" strokeDasharray="4 3" />
        {/* Labels */}
        <text x="20" y="22" fontFamily="JetBrains Mono" fontSize="9" fill="#FFFFFF" opacity="0.45">PAWPULARITY SCORE</text>
        <text x="20" y="36" fontFamily="JetBrains Mono" fontSize="8" fill="#818CF8" opacity="0.7">Swin-T · focal-weighted MSE</text>
        <text x="480" y="480" fontFamily="JetBrains Mono" fontSize="8" fill="#FFFFFF" opacity="0.3">image features →</text>
      </svg>
    </div>
  );
}

function AgentVisual() {
  return (
    <div className="absolute inset-0 p-5 flex flex-col justify-between">
      <div className="font-mono text-[10px]" style={{ color: '#FFFFFF', opacity: 0.45 }}>
        out-of-order agent · orchestration
      </div>
      <svg viewBox="0 0 300 200" className="flex-1 w-full">
        <circle cx="60" cy="60" r="18" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.6" />
        <text x="60" y="65" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#10B981" opacity="0.8">GraphQL</text>
        <circle cx="150" cy="100" r="22" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
        <text x="150" y="105" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#FFFFFF" opacity="0.7">LangGraph</text>
        <circle cx="240" cy="60" r="18" fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.3" />
        <text x="240" y="65" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#FFFFFF" opacity="0.4">Agent</text>
        <circle cx="240" cy="140" r="18" fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.3" />
        <text x="240" y="145" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#FFFFFF" opacity="0.4">Tools</text>
        <line x1="78" y1="65" x2="128" y2="90" stroke="#10B981" strokeWidth="0.6" opacity="0.5" />
        <line x1="172" y1="85" x2="222" y2="65" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.3" />
        <line x1="172" y1="115" x2="222" y2="135" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.3" />
      </svg>
      <div className="font-mono text-[9px]" style={{ color: '#FFFFFF', opacity: 0.3 }}>
        1M+ compensation instances
      </div>
    </div>
  );
}

function TerrainVisual() {
  const pts = Array.from({ length: 60 }, (_, i) => ({
    x: (i % 10) * 28 + Math.random() * 8 + 10,
    y: Math.floor(i / 10) * 28 + Math.random() * 8 + 20,
    ground: i % 5 !== 0,
  }));
  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.ground ? 1.2 : 2}
            fill={p.ground ? '#6EE7B7' : '#F59E0B'} opacity={p.ground ? 0.5 : 0.85} />
        ))}
        <text x="10" y="185" fontFamily="JetBrains Mono" fontSize="7" fill="#FFFFFF" opacity="0.35">
          SemanticKITTI · point cloud
        </text>
      </svg>
    </div>
  );
}

function NotebookVisual() {
  return (
    <div className="absolute inset-0 p-5 flex flex-col gap-2 justify-center">
      {['knowledge_base.md', 'onboarding_v3.pdf', 'arch_decisions.txt', 'sprint_retro.md'].map((f, i) => (
        <div key={f} className="flex items-center gap-2">
          <div className="font-mono text-[9px]" style={{ color: '#FFFFFF', opacity: 0.35, width: 16 }}>
            {String(i + 1).padStart(2, '0')}
          </div>
          <div className="h-px flex-1 rounded-full" style={{ background: '#FFFFFF', opacity: 0.15 }} />
          <div className="font-mono text-[9px]" style={{ color: i === 1 ? '#A78BFA' : '#FFFFFF', opacity: i === 1 ? 0.8 : 0.4 }}>
            {f}
          </div>
        </div>
      ))}
      <div className="mt-3 font-mono text-[8px]" style={{ color: '#A78BFA', opacity: 0.6 }}>
        → summarized · indexed · shared
      </div>
    </div>
  );
}

export const PROJECTS: ModalItem[] = [
  {
    id: 'blindspot',
    title: 'Blind-Spot Detector',
    year: '2023',
    role: 'Lead Engineer',
    client: 'Georgia Tech Senior Design',
    blurb: 'Award-winning aftermarket blind-spot detection system using ultrasonic sensors and C++ over Bluetooth bridges. Won Top Senior Design Project and a $5,000 grant.',
    longBlurb: "Engineered from scratch for Georgia Tech's Senior Design capstone — a fully aftermarket blind-spot detector that clips onto any vehicle without modification. Ultrasonic sensors transmit range data over Bluetooth bridges to a C++ processing layer that classifies blind-spot threats in real time. Won Top Senior Design Project among 23 competing teams and secured a $5,000 grant after pitching to 500+ investors and judges.",
    stack: ['C++', 'Arduino', 'Embedded Systems', 'Bluetooth', 'Ultrasonic Sensors'],
    metrics: [
      "Won 'Top Senior Design Project' among 23 competing teams at Georgia Tech.",
      'Secured a $5,000 grant after pitching to 500+ investors and engineering judges.',
      'Real-time threat classification via ultrasonic sensor fusion transmitted over Bluetooth bridges.',
      'Fully aftermarket — clips onto any vehicle with zero hardware modification.',
    ],
    visualBg: '#0A0A0C',
    visualNode: <BlindSpotVisual />,
  },
  {
    id: 'pawpularity',
    title: 'Pawpularity Predictor',
    year: '2025',
    role: 'Solo',
    client: 'Georgia Tech MS ML',
    blurb: 'Swin Transformer vision model predicting pet adoption likelihood from shelter photos, with custom focal-weighted loss and augmentation pipelines for class imbalance.',
    longBlurb: "A computer vision pipeline that ingests shelter pet photos and outputs an adoption-likelihood score. The architecture centers on a pretrained Swin Transformer backbone fine-tuned with a focal-weighted MSE loss function designed to improve accuracy on the heavily skewed tail of the adoption-rate distribution. Mixup and CutMix augmentation pipelines resolved severe class imbalance in the training set.",
    stack: ['Python', 'PyTorch', 'Swin Transformer', 'NumPy', 'Pandas'],
    metrics: [
      'Focal-weighted MSE loss improved accuracy on dataset outliers vs. standard MSE baseline.',
      'Mixup and CutMix data augmentation pipelines resolved severe class imbalances in training data.',
      'Fine-tuned pretrained Swin Transformer backbone for regression on image-level adoption scores.',
    ],
    visualBg: '#0F0F1A',
    visualNode: <PawpularityVisual />,
  },
];

export const QUESTS: ModalItem[] = [
  {
    id: 'agent',
    title: 'Out-of-Order Agent',
    kind: 'AI Agent · 2024',
    tagline: 'LangGraph + LangChain orchestration POC for out-of-order HR workflow processing at enterprise scale.',
    blurb: 'Built at Workday using AgentForge, LangGraph, and LangChain. Wired GraphQL opt-ins for compensation data sources and implemented pagination to handle 1M+ records.',
    stack: ['AgentForge', 'LangGraph', 'LangChain', 'GraphQL', 'Python'],
    metrics: ['Pagination layer processes 1M+ compensation instances.', 'GraphQL opt-ins pipe live XO compensation data to agent context.'],
    visualBg: '#0D1117',
    visualNode: <AgentVisual />,
  },
  {
    id: 'terrain',
    title: 'Terrain Classification',
    kind: 'Research · 2021',
    tagline: 'ROS + ML pipeline for autonomous terrain classification using LiDAR point clouds.',
    blurb: 'Processed ROS bag files and converted point clouds to build a SemanticKITTI labeler dataset. Evaluated ML models on SemanticKitti and Rellid3D for terrain segmentation.',
    stack: ['Python', 'ROS', 'SemanticKITTI', 'LiDAR', 'Machine Learning'],
    metrics: ['Full pipeline from raw ROS bag files to labeled point cloud datasets.', 'Evaluated on SemanticKITTI and Rellid3D benchmarks.'],
    visualBg: '#0A1A0F',
    visualNode: <TerrainVisual />,
  },
  {
    id: 'notebook',
    title: 'NotebookLLM Pipeline',
    kind: 'Automation · 2024',
    tagline: 'Custom LLM pipeline automating internal knowledge sharing across engineering teams at Workday.',
    blurb: "Earned 'Automation Champion' recognition at Workday for engineering a NotebookLLM pipeline that ingests, summarizes, and indexes internal documentation — cutting time spent on knowledge transfer.",
    stack: ['Python', 'LLM Tooling', 'NotebookLLM', 'Internal APIs'],
    metrics: ['Recognized as Automation Champion internally.', 'Reduced friction in knowledge sharing across engineering teams.'],
    visualBg: '#12101A',
    visualNode: <NotebookVisual />,
  },
];
