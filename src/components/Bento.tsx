import type { ModalItem } from '../types';

export function Tag({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className="font-mono text-[11px] px-2 py-1 rounded-md"
      style={{
        background: accent ? '#09090B' : '#FFFFFF',
        color: accent ? '#FFFFFF' : '#09090B',
        border: accent ? 'none' : '1px solid #E4E4E9',
        letterSpacing: '0.02em',
      }}
    >
      {children}
    </span>
  );
}

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="hover-arrow">
      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--muted)' }}>
      {children}
    </div>
  );
}

export function HeroCard() {
  return (
    <div className="surface p-9 flex flex-col justify-between" style={{ height: '100%', width: '100%' }}>
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full" style={{ background: '#10B981' }} />
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--muted)' }}>
          Open to the right role · 2026
        </span>
      </div>
      <div>
        <h1 className="display font-medium" style={{ fontSize: 58, letterSpacing: '-0.035em', lineHeight: 0.95 }}>
          Christopher<br />
          Burgett<span style={{ color: 'var(--muted)' }}>.</span>
        </h1>
        <p className="mt-5 text-base max-w-[28ch]" style={{ color: '#3A3A40' }}>
          Software engineer & ML researcher building intelligent systems. Currently shipping AI agents at{' '}
          <span className="underline decoration-2 underline-offset-4 decoration-[#09090B]">Workday</span>{' '}
          and pursuing an ML Masters at Georgia Tech.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag accent>ML / AI</Tag>
        <Tag>Python · PyTorch</Tag>
        <Tag>TypeScript · React</Tag>
        <Tag>Embedded Systems</Tag>
      </div>
    </div>
  );
}

export function SectionLabel({ index, title, sub }: { index: string; title: string; sub?: string }) {
  return (
    <div className="surface p-7 flex flex-col justify-between" style={{ height: '100%', width: '100%' }}>
      <Eyebrow>{index}</Eyebrow>
      <div>
        <h3 className="display text-3xl font-medium">{title}</h3>
        {sub && <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>{sub}</p>}
      </div>
    </div>
  );
}

export function ProjectCard({ project, onOpen }: { project: ModalItem; onOpen: (p: ModalItem) => void }) {
  return (
    <div
      className="surface clickable p-7 flex flex-col justify-between"
      style={{ height: '100%', width: '100%' }}
      onClick={() => onOpen(project)}
    >
      <div className="flex items-start justify-between gap-4 flex-shrink-0">
        <div>
          <Eyebrow>{project.year} · {project.role}</Eyebrow>
          <h3 className="display text-2xl font-medium mt-2">{project.title}</h3>
        </div>
        <Arrow />
      </div>

      <div
        className="my-5 rounded-2xl relative overflow-hidden flex-1 min-h-0"
        style={{ background: project.visualBg || '#09090B' }}
      >
        {project.visualNode || (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="font-mono text-[11px]" style={{ color: '#FFFFFF', opacity: 0.7 }}>
              {project.visualLabel}
            </div>
          </div>
        )}
      </div>

      <div className="flex-shrink-0">
        <p className="text-[14px] leading-snug max-w-[36ch]" style={{ color: '#3A3A40' }}>
          {project.blurb}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}
        </div>
      </div>
    </div>
  );
}

export function SkillsCard() {
  const groups = [
    { title: 'Languages', items: ['Python', 'TypeScript / JS', 'C / C++', 'SQL', 'C#', 'Java'] },
    { title: 'ML / AI', items: ['PyTorch', 'LangGraph', 'LangChain', 'AgentForge', 'Swin Transformer'] },
    { title: 'Web & Backend', items: ['React', 'Spring Boot', 'Node.js', 'Flask', 'Angular'] },
    { title: 'Tools', items: ['Git', 'Arduino', 'Firebase', 'Azure DevOps', 'Cursor'] },
  ];
  return (
    <div className="surface p-7" style={{ height: '100%', width: '100%' }}>
      <div className="flex items-baseline justify-between mb-5">
        <h3 className="display text-2xl font-medium">Toolkit</h3>
        <Eyebrow>04 — Stack</Eyebrow>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="font-mono text-[10px] tracking-[0.14em] uppercase mb-2" style={{ color: 'var(--muted)' }}>
              {g.title}
            </div>
            <ul className="space-y-1">
              {g.items.map((it) => (
                <li key={it} className="text-[14px]" style={{ color: '#1F1F23' }}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SideQuestCard({ quest, onOpen }: { quest: ModalItem; onOpen: (q: ModalItem) => void }) {
  return (
    <div
      className="surface clickable p-6 flex flex-col justify-between"
      style={{ height: '100%', width: '100%' }}
      onClick={() => onOpen(quest)}
    >
      <div className="flex items-start justify-between">
        <Eyebrow>{quest.kind}</Eyebrow>
        <Arrow size={16} />
      </div>
      <div>
        <h4 className="display text-xl font-medium">{quest.title}</h4>
        <p className="mt-2 text-[13px] leading-snug" style={{ color: 'var(--muted)' }}>{quest.tagline}</p>
      </div>
    </div>
  );
}

export function NowCard() {
  return (
    <div className="surface p-6 flex flex-col gap-3" style={{ height: '100%', width: '100%' }}>
      <Eyebrow>Now</Eyebrow>
      <div className="font-mono text-[12px] space-y-1.5" style={{ color: '#1F1F23' }}>
        <div className="flex justify-between gap-4"><span>Studying</span><span style={{ color: 'var(--muted)' }}>ML Theory, Georgia Tech</span></div>
        <div className="flex justify-between gap-4"><span>Reading</span><span style={{ color: 'var(--muted)' }}>Attention Is All You Need</span></div>
        <div className="flex justify-between gap-4"><span>Watching</span><span style={{ color: 'var(--muted)' }}>Severance S2</span></div>
        <div className="flex justify-between gap-4"><span>Drinking</span><span style={{ color: 'var(--muted)' }}>Cold brew</span></div>
      </div>
    </div>
  );
}

export function LinksCard() {
  const links = [
    { label: 'Email', value: 'christopher.burgett@gmail.com', href: 'mailto:christopher.burgett@gmail.com' },
    { label: 'LinkedIn', value: '/in/cjburgett', href: 'https://linkedin.com/in/cjburgett' },
    { label: 'GitHub', value: '@cjburgett', href: 'https://github.com/cjburgett' },
  ];
  return (
    <div className="surface p-8" style={{ height: '100%', width: '100%' }}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 h-full">
        <div>
          <h3 className="display text-2xl font-medium max-w-[14ch]">
            Let's build something smart.
          </h3>
          <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
            Open to AI/ML engineering, full-stack roles, and research-adjacent work.
          </p>
        </div>
        <ul className="flex flex-col gap-3" style={{ listStyle: 'none', padding: 0 }}>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="group flex items-center gap-3" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase flex-shrink-0" style={{ color: 'var(--muted)', width: 56 }}>
                  {l.label}
                </span>
                <span className="text-[13px] underline decoration-1 underline-offset-[5px] decoration-[#C7C7CC] group-hover:decoration-[#09090B] truncate">
                  {l.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
