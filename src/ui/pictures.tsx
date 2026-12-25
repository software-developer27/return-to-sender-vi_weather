// Three still pictures in the colours of the app: the closed envelope, the envelope with a stamp, a drawer. They do not move.
import type { ReactNode } from 'react';

/** The envelope of the first page. */
export const Envelope = () => (
  <svg className="picture" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="294" height="194" rx="10" fill="var(--envelope)" stroke="var(--envelope-edge)" strokeWidth="3" />
    <path d="M9 11 L150 112 L291 11" fill="none" stroke="var(--envelope-edge)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

/** The envelope with my lines on it. After the tap there is a stamp. Only the stamp is violet. */
export function StampedEnvelope({ children, stamp }: { children: ReactNode; stamp?: string }) {
  return (
    <div className="envelope" data-testid="envelope">
      <svg className="envelope-flap" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2 2 L150 92 L298 2" fill="none" stroke="var(--envelope-edge)" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      {stamp ? <p className="stamp" data-testid="stamped">{stamp}</p> : null}
      <div className="envelope-lines">{children}</div>
    </div>
  );
}

/** A chest with two drawers. The lower one is a little open, and a letter lies in it. */
export const Drawer = () => (
  <svg className="picture" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
    <rect x="34" y="10" width="232" height="180" rx="8" fill="var(--card)" stroke="var(--edge)" strokeWidth="3" />
    <rect x="50" y="26" width="200" height="56" rx="5" fill="none" stroke="var(--edge)" strokeWidth="3" />
    <path d="M132 54 h36" stroke="var(--edge)" strokeWidth="5" strokeLinecap="round" />
    <rect x="50" y="94" width="200" height="34" fill="var(--line)" />
    <path d="M92 128 L96 102 H204 L208 128 Z" fill="var(--envelope)" stroke="var(--envelope-edge)" strokeWidth="3" strokeLinejoin="round" />
    <path d="M97 103 L150 122 L203 103" fill="none" stroke="var(--envelope-edge)" strokeWidth="3" strokeLinejoin="round" />
    <rect x="42" y="118" width="216" height="62" rx="5" fill="var(--card)" stroke="var(--edge)" strokeWidth="3" />
    <path d="M130 149 h40" stroke="var(--edge)" strokeWidth="5" strokeLinecap="round" />
  </svg>
);
