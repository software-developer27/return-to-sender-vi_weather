// A field that grows with what I write: one line that becomes three at most, or more for a letter. "Enter" goes on in a field for one line.
import { useLayoutEffect, useRef, type ComponentProps } from 'react';

export function AutoText({ most = 3, onEnter, className = '', ...rest }: ComponentProps<'textarea'> & { most?: number; onEnter?: () => void }) {
  const field = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    const fit = () => {
      const c = getComputedStyle(el), line = parseFloat(c.lineHeight) || 24, edge = parseFloat(c.paddingTop) + parseFloat(c.paddingBottom) + parseFloat(c.borderTopWidth) * 2;
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight + parseFloat(c.borderTopWidth) * 2, line * most + edge)}px`;
    };
    fit();
    const o = new ResizeObserver(() => { if (el.clientWidth !== width) { width = el.clientWidth; fit(); } });
    let width = el.clientWidth;
    o.observe(el);
    return () => o.disconnect();
  }, [rest.value, most]);
  return (
    <textarea ref={field} rows={1} className={`field grows ${className}`} enterKeyHint={onEnter ? 'next' : undefined}
      onKeyDown={(e) => { if (e.key === 'Enter' && onEnter && !e.nativeEvent.isComposing) { e.preventDefault(); onEnter(); } }} {...rest} />
  );
}
