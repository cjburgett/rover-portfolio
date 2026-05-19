import { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react';
import { useScrollProgress, useScrollDirection, useMouse, useIsMobile, useFitScale } from './hooks';
import { PROJECTS, QUESTS } from './data';
import Robot from './components/Robot';
import ProjectModal from './components/ProjectModal';
import {
  HeroCard, SectionLabel, ProjectCard, SkillsCard,
  SideQuestCard, NowCard, LinksCard,
} from './components/Bento';
import type { ModalItem, Card } from './types';
import './index.css';

const PAGE_W = 1100;
const PAGE_H = 2760;
const EYE_SCALE = 1.45;
const ROBOT_SIZE = 74;
const REVERSE_COLOR = '#10B981';

const CARDS: Card[] = [
  { id: 'hero',   x: 0,   y: 0,    w: 560, h: 460 },
  { id: 'label1', x: 620, y: 60,   w: 480, h: 220 },
  { id: 'projA',  x: 0,   y: 500,  w: 580, h: 500 },
  { id: 'now',    x: 620, y: 320,  w: 480, h: 260 },
  { id: 'projB',  x: 460, y: 1040, w: 640, h: 500 },
  { id: 'skills', x: 0,   y: 1060, w: 420, h: 480 },
  { id: 'label2', x: 0,   y: 1580, w: 380, h: 220 },
  { id: 'quest1', x: 420, y: 1580, w: 360, h: 260 },
  { id: 'quest2', x: 800, y: 1580, w: 300, h: 260 },
  { id: 'quest3', x: 0,   y: 1920, w: 420, h: 260 },
  { id: 'links',  x: 0,   y: 2240, w: 1100, h: 240 },
];

const PATH_D = [
  'M 590 -50',
  'C 600 80 600 200 595 300',
  'C 590 360 595 440 600 500',
  'C 600 580 610 700 610 820',
  'C 610 940 580 1010 500 1020',
  'C 440 1060 440 1200 440 1340',
  'C 440 1440 430 1500 420 1560',
  'C 410 1620 400 1700 400 1780',
  'C 400 1820 440 1860 480 1880',
  'C 520 1940 540 2080 550 2200',
  'C 550 2240 550 2240 550 2240',
].join(' ');

function renderCard(id: string, onOpen: (item: ModalItem) => void) {
  switch (id) {
    case 'hero':   return <HeroCard />;
    case 'label1': return <SectionLabel index="01" title="Selected work" sub="Two systems shipped in the last 18 months." />;
    case 'projA':  return <ProjectCard project={PROJECTS[0]} onOpen={onOpen} />;
    case 'projB':  return <ProjectCard project={PROJECTS[1]} onOpen={onOpen} />;
    case 'skills': return <SkillsCard />;
    case 'label2': return <SectionLabel index="03" title="Side quests" sub="Type, hardware, weekend apps." />;
    case 'quest1': return <SideQuestCard quest={QUESTS[0]} onOpen={onOpen} />;
    case 'quest2': return <SideQuestCard quest={QUESTS[1]} onOpen={onOpen} />;
    case 'quest3': return <SideQuestCard quest={QUESTS[2]} onOpen={onOpen} />;
    case 'now':    return <NowCard />;
    case 'links':  return <LinksCard />;
    default:       return null;
  }
}

function MobileNavRobot({
  mouseAngle, mouseDist, reversing, tapState, onTap,
}: {
  mouseAngle: number;
  mouseDist: number;
  reversing: boolean;
  tapState: string;
  onTap: () => void;
}) {
  return (
    <div
      className="fixed top-3 right-3 z-50 rounded-full px-2.5 py-1.5 flex items-center gap-2 bob"
      style={{ background: '#FFFFFF', border: '1px solid #E4E4E9', boxShadow: '0 6px 20px rgba(9,9,11,0.06)' }}
    >
      <Robot
        size={36}
        mouseAngle={mouseAngle}
        mouseDist={mouseDist}
        heading={0}
        reversing={reversing || tapState === 'reverse'}
        eyeScale={EYE_SCALE}
        reverseColor={REVERSE_COLOR}
        active
        onTap={onTap}
      />
      <span className="font-mono text-[10px] tracking-[0.14em] uppercase pr-2" style={{ color: 'var(--muted)' }}>
        roko · v2.3
      </span>
    </div>
  );
}

function MobileLayout({ onOpen, tapState, onTap, mouseAngle, mouseDist, reversing }: {
  onOpen: (item: ModalItem) => void;
  tapState: string;
  onTap: () => void;
  mouseAngle: number;
  mouseDist: number;
  reversing: boolean;
}) {
  return (
    <main className="px-4 py-6 max-w-[640px] mx-auto">
      <MobileNavRobot mouseAngle={mouseAngle} mouseDist={mouseDist} reversing={reversing} tapState={tapState} onTap={onTap} />
      <div className="space-y-4 mt-20">
        <HeroCard />
        <SectionLabel index="01 — Selected work" title="Built recently." />
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={onOpen} />
        ))}
        <SkillsCard />
        <SectionLabel index="03 — Side quests" title="Other rabbit holes." />
        {QUESTS.map((q) => (
          <SideQuestCard key={q.id} quest={q} onOpen={onOpen} />
        ))}
        <NowCard />
        <LinksCard />
      </div>
    </main>
  );
}

export default function App() {
  const isMobile = useIsMobile();
  const progress = useScrollProgress();
  const reversing = useScrollDirection();
  const mouse = useMouse();
  const scale = useFitScale(PAGE_W);

  const pathRef = useRef<SVGPathElement>(null);
  const robotWrapRef = useRef<HTMLDivElement>(null);

  const [pathLen, setPathLen] = useState(0);
  const [pos, setPos] = useState({ x: PAGE_W / 2, y: -40, angle: 90 });
  const [modalItem, setModalItem] = useState<ModalItem | null>(null);
  const [tapState, setTapState] = useState('idle');

  const handleMobileTap = () => {
    setTapState('reverse');
    setTimeout(() => setTapState('idle'), 1200);
  };

  useLayoutEffect(() => {
    if (!pathRef.current) return;
    setPathLen(pathRef.current.getTotalLength());
  }, [isMobile, PATH_D]);

  useEffect(() => {
    if (!pathRef.current || !pathLen || isMobile) return;
    const t = progress * pathLen;
    const p = pathRef.current.getPointAtLength(t);
    const ahead = pathRef.current.getPointAtLength(Math.min(t + 2, pathLen));
    const angleRad = Math.atan2(ahead.y - p.y, ahead.x - p.x);
    const angle = (angleRad * 180) / Math.PI - 90;
    setPos({ x: p.x, y: p.y, angle });
  }, [progress, pathLen, isMobile]);

  const eyeData = useMemo(() => {
    if (!robotWrapRef.current) return { angle: 0, dist: 0 };
    const rect = robotWrapRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = mouse.x - cx;
    const dy = mouse.y - cy;
    const d = Math.hypot(dx, dy);
    return { angle: Math.atan2(dy, dx), dist: Math.min(1, d / 280) };
  }, [mouse, pos, isMobile]);

  if (isMobile) {
    return (
      <>
        <MobileLayout
          onOpen={setModalItem}
          tapState={tapState}
          onTap={handleMobileTap}
          mouseAngle={eyeData.angle}
          mouseDist={eyeData.dist}
          reversing={reversing || tapState === 'reverse'}
        />
        {modalItem && <ProjectModal project={modalItem} onClose={() => setModalItem(null)} />}
      </>
    );
  }

  const traversed = pathLen * progress;

  return (
    <>
      <header className="fixed top-6 left-6 z-40 font-mono text-[11px] tracking-[0.14em] uppercase flex items-center gap-2" style={{ color: 'var(--muted)' }}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#09090B' }} />
        Christopher Burgett · Portfolio · 2026
      </header>
      <div className="fixed top-6 right-6 z-40 font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--muted)' }}>
        {reversing ? '↑ REV · SCAN MODE' : '↓ SCROLL'}
      </div>

      <main className="py-24">
        <div
          className="relative mx-auto"
          style={{ width: PAGE_W * scale, height: PAGE_H * scale }}
        >
          <div
            style={{
              width: PAGE_W,
              height: PAGE_H,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          >
            {/* SVG path + tread marks */}
            <svg
              className="path-track absolute inset-0 pointer-events-none"
              viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
              preserveAspectRatio="none"
              style={{ width: PAGE_W, height: PAGE_H }}
            >
              <defs>
                <mask id="trackReveal" maskUnits="userSpaceOnUse" x="0" y="0" width={PAGE_W} height={PAGE_H}>
                  <rect width={PAGE_W} height={PAGE_H} fill="black" />
                  <path
                    d={PATH_D}
                    stroke="white"
                    strokeWidth="22"
                    fill="none"
                    strokeLinecap="butt"
                    strokeDasharray={`${traversed} ${Math.max(0, pathLen - traversed)}`}
                  />
                </mask>
              </defs>

              <path ref={pathRef} d={PATH_D} stroke="transparent" fill="none" />

              <path
                d={PATH_D}
                stroke="#09090B"
                strokeWidth="2"
                strokeDasharray="2 9"
                strokeLinecap="round"
                fill="none"
                opacity="0.55"
                mask="url(#trackReveal)"
              />

              <path
                d={PATH_D}
                stroke="#09090B"
                strokeWidth="0.6"
                strokeDasharray="1 6"
                fill="none"
                opacity="0.06"
              />
            </svg>

            {/* Bento cards */}
            {CARDS.map((c) => (
              <div
                key={c.id}
                style={{
                  position: 'absolute',
                  left: c.x,
                  top: c.y,
                  width: c.w,
                  height: c.h,
                  overflow: 'hidden',
                  borderRadius: 24,
                }}
              >
                {renderCard(c.id, setModalItem)}
              </div>
            ))}

            {/* Robot */}
            <div
              ref={robotWrapRef}
              className="absolute pointer-events-none"
              style={{
                left: 0,
                top: 0,
                width: ROBOT_SIZE,
                height: ROBOT_SIZE,
                transform: `translate(${pos.x - ROBOT_SIZE / 2}px, ${pos.y - ROBOT_SIZE / 2}px) rotate(${pos.angle * 0.18}deg)`,
                transition: 'transform 80ms linear',
                zIndex: 30,
              }}
            >
              <Robot
                size={ROBOT_SIZE}
                mouseAngle={eyeData.angle}
                mouseDist={eyeData.dist}
                heading={pos.angle}
                reversing={reversing}
                eyeScale={EYE_SCALE}
                reverseColor={REVERSE_COLOR}
                active
              />
            </div>
          </div>
        </div>
      </main>

      {modalItem && <ProjectModal project={modalItem} onClose={() => setModalItem(null)} />}
    </>
  );
}
