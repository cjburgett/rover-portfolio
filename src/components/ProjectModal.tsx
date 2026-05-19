import { useEffect } from 'react';
import type { ModalItem } from '../types';

function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="hover-arrow">
      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="font-mono text-[11px] px-2 py-1 rounded-md"
      style={{
        background: '#FFFFFF',
        color: '#09090B',
        border: '1px solid #E4E4E9',
        letterSpacing: '0.02em',
      }}
    >
      {children}
    </span>
  );
}

interface ProjectModalProps {
  project: ModalItem;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const header = project.year
    ? `${project.year} · ${project.role}${project.client ? ` · ${project.client}` : ''}`
    : project.kind ?? '';

  return (
    <div className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 md:p-10">
      <div
        className="absolute inset-0 backdrop-in"
        style={{ background: 'rgba(9, 9, 11, 0.42)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />
      <div
        className="relative modal-in w-full max-w-[920px] max-h-[92vh] overflow-y-auto rounded-[28px] p-8 md:p-12"
        style={{ background: '#FFFFFF', boxShadow: '0 30px 80px rgba(9,9,11,0.18)' }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
          style={{ background: '#F4F4F7' }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#ECECF1')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#F4F4F7')}
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M6 6L18 18M6 18L18 6" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--muted)' }}>
          {header}
        </div>
        <h2 className="display text-4xl md:text-5xl font-medium mt-3">{project.title}</h2>
        <p className="mt-4 text-lg max-w-[58ch]" style={{ color: '#3A3A40' }}>
          {project.longBlurb || project.blurb}
        </p>

        <div
          className="mt-8 rounded-2xl relative overflow-hidden flex items-center justify-center"
          style={{ height: 320, background: project.visualBg || '#09090B' }}
        >
          {project.visualNode || (
            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-3" style={{ background: 'rgba(255,255,255,0.12)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5v14l11-7z" fill="#FFFFFF" />
                </svg>
              </div>
              <div className="font-mono text-[11px]" style={{ color: '#FFFFFF', opacity: 0.7 }}>
                Demo reel · {project.title}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8">
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase mb-3" style={{ color: 'var(--muted)' }}>
            Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => <Tag key={s}>{s}</Tag>)}
          </div>
        </div>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-8">
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase mb-3" style={{ color: 'var(--muted)' }}>
              Engineering notes
            </div>
            <ul className="space-y-2">
              {project.metrics.map((m, i) => (
                <li key={i} className="flex gap-3 text-[15px]" style={{ color: '#1F1F23' }}>
                  <span className="font-mono text-[11px] mt-1.5 flex-shrink-0" style={{ color: 'var(--muted)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.links && project.links.length > 0 && (
          <div className="mt-10 flex gap-6 pt-6 border-t" style={{ borderColor: '#E4E4E9' }}>
            {project.links.map((l) => (
              <a key={l.label} href={l.href} className="text-[14px] flex items-center gap-1.5 underline decoration-1 underline-offset-[5px] decoration-[#C7C7CC] hover:decoration-[#09090B]">
                {l.label} <Arrow size={14} />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
