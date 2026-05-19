interface RobotProps {
  size?: number;
  mouseAngle?: number;
  mouseDist?: number;
  heading?: number;
  reversing?: boolean;
  active?: boolean;
  eyeScale?: number;
  reverseColor?: string;
  onTap?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function Robot({
  size = 70,
  mouseAngle = 0,
  mouseDist = 0,
  heading = 0,
  reversing = false,
  active = true,
  eyeScale = 1.15,
  reverseColor = '#10B981',
  onTap,
  className = '',
  style = {},
}: RobotProps) {
  const lensR = 9 * eyeScale;
  const pupilR = 2.6 * eyeScale;
  const highlightR = 0.7 * eyeScale;
  const pupilOffsetMax = 2.3 * eyeScale;
  const px = Math.cos(mouseAngle) * mouseDist * pupilOffsetMax;
  const py = Math.sin(mouseAngle) * mouseDist * pupilOffsetMax;

  const visorPad = 2 * Math.max(0, eyeScale - 1);
  const visorX = 24 - visorPad;
  const visorY = 32 - visorPad;
  const visorW = 52 + visorPad * 2;
  const visorH = 22 + visorPad * 2;

  const headTilt = reversing ? -6 : Math.max(-3, Math.min(3, heading * 0.04));
  const chassisTilt = reversing ? -8 : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      onClick={onTap}
      role="img"
      aria-label="Roko, the portfolio robot"
    >
      <defs>
        <radialGradient id="lensGrad" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#2A2A2E" />
          <stop offset="60%" stopColor="#0E0E10" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAFAFB" />
          <stop offset="100%" stopColor="#E4E4E9" />
        </linearGradient>
        <linearGradient id="treadGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F1F23" />
          <stop offset="100%" stopColor="#0A0A0C" />
        </linearGradient>
        <clipPath id="lensClip-L">
          <circle cx="36" cy="42" r={lensR} />
        </clipPath>
        <clipPath id="lensClip-R">
          <circle cx="64" cy="42" r={lensR} />
        </clipPath>
      </defs>

      <ellipse cx="50" cy="92" rx="26" ry="2.4" fill="#09090B" opacity={active ? 0.12 : 0.06} />

      <g style={{
        transform: `rotate(${chassisTilt}deg)`,
        transformOrigin: '50px 70px',
        transition: 'transform 380ms cubic-bezier(.2,.7,.2,1)',
      }}>
        <g>
          <rect x="18" y="68" width="64" height="18" rx="9" fill="url(#treadGrad)" />
          <circle cx="30" cy="77" r="4.2" fill="#3A3A40" />
          <circle cx="30" cy="77" r="1.6" fill="#0A0A0C" />
          <circle cx="50" cy="77" r="4.2" fill="#3A3A40" />
          <circle cx="50" cy="77" r="1.6" fill="#0A0A0C" />
          <circle cx="70" cy="77" r="4.2" fill="#3A3A40" />
          <circle cx="70" cy="77" r="1.6" fill="#0A0A0C" />
          {[24, 38, 52, 66, 76].map((x) => (
            <rect key={x} x={x} y={70} width="1" height="3" fill="#000" opacity="0.5" />
          ))}
        </g>

        <rect x="46" y="62" width="8" height="8" rx="2" fill="#1F1F23" />

        <g style={{
          transform: `rotate(${headTilt}deg)`,
          transformOrigin: '50px 50px',
          transition: 'transform 220ms cubic-bezier(.2,.7,.2,1)',
        }}>
          <rect x="20" y="22" width="60" height="42" rx="14" fill="url(#bodyGrad)" stroke="#09090B" strokeWidth="1.4" />

          <rect x={visorX} y={visorY} width={visorW} height={visorH} rx={visorH / 2} fill="#0A0A0C" />

          {/* Left lens */}
          <g>
            <circle cx="36" cy="42" r={lensR} fill="url(#lensGrad)" />
            <circle cx="36" cy="42" r={lensR} fill="none" stroke="#2A2A2E" strokeWidth="0.6" />
            {reversing && (
              <g clipPath="url(#lensClip-L)">
                <circle cx="36" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring" />
                <circle cx="36" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring d2" />
                <circle cx="36" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring d3" />
              </g>
            )}
            <g className="blink" style={{ transformOrigin: '36px 42px' }}>
              <circle
                cx={36 + px}
                cy={42 + py}
                r={pupilR}
                fill={reversing ? reverseColor : '#F4F4F7'}
                style={{ transition: 'fill 280ms ease' }}
              />
              <circle cx={36 + px - highlightR} cy={42 + py - highlightR * 1.1} r={highlightR} fill="#FFFFFF" opacity="0.9" />
            </g>
            {reversing && (
              <g clipPath="url(#lensClip-L)">
                <rect
                  x="27" y="41" width="18" height="1.2"
                  fill={reverseColor} opacity="0.85"
                  className="scanline"
                  style={{ transformOrigin: '36px 42px' }}
                />
              </g>
            )}
          </g>

          {/* Right lens */}
          <g>
            <circle cx="64" cy="42" r={lensR} fill="url(#lensGrad)" />
            <circle cx="64" cy="42" r={lensR} fill="none" stroke="#2A2A2E" strokeWidth="0.6" />
            {reversing && (
              <g clipPath="url(#lensClip-R)">
                <circle cx="64" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring" />
                <circle cx="64" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring d2" />
                <circle cx="64" cy="42" r="5" fill="none" stroke={reverseColor} strokeWidth="0.6" className="pulse-ring d3" />
              </g>
            )}
            <g className="blink blink-delay" style={{ transformOrigin: '64px 42px' }}>
              <circle
                cx={64 + px}
                cy={42 + py}
                r={pupilR}
                fill={reversing ? reverseColor : '#F4F4F7'}
                style={{ transition: 'fill 280ms ease' }}
              />
              <circle cx={64 + px - highlightR} cy={42 + py - highlightR * 1.1} r={highlightR} fill="#FFFFFF" opacity="0.9" />
            </g>
            {reversing && (
              <g clipPath="url(#lensClip-R)">
                <rect
                  x="55" y="41" width="18" height="1.2"
                  fill={reverseColor} opacity="0.85"
                  className="scanline"
                  style={{ transformOrigin: '64px 42px', animationDelay: '0.15s' }}
                />
              </g>
            )}
          </g>

          <rect x="46" y="40" width="8" height="4" rx="2" fill="#1A1A1E" />
          <rect x="22" y="38" width="1.4" height="10" rx="0.7" fill="#09090B" opacity="0.55" />
          <rect x="76.6" y="38" width="1.4" height="10" rx="0.7" fill="#09090B" opacity="0.55" />

          <line x1="50" y1="22" x2="50" y2="14" stroke="#09090B" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="50" cy="12" r="2.2" fill={reversing ? reverseColor : '#09090B'} className="antenna-led" />
        </g>
      </g>
    </svg>
  );
}
