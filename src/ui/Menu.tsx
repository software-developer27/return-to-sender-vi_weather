// The menu: at the bottom on a phone, on the left on a tablet or computer. To add a page: add a line here and a route in App.tsx.
// Keep it at five entries or fewer, with short names. On a bad day there are only three: nothing I have written can come up by chance.
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP } from '../config';
import { T } from '../content/texts';
import { Icon, type IconName } from './icons';

interface Item { to: string; label: string; icon: IconName; also?: RegExp }
const MENU: Item[] = [
  { to: '/', label: T.nav.today, icon: 'today', also: /^\/(next|enough|bad-day|helps|hour|my-sentences|path|which-memory)/ },
  { to: '/exercises', label: T.nav.exercises, icon: 'exercises', also: /^\/(exercise\/|read)/ },
  { to: '/entries', label: T.nav.entries, icon: 'entries', also: /^\/(entry|memory)\// },
  { to: '/changes', label: T.nav.changes, icon: 'changes', also: /^\/(look-back|signs)/ },
  { to: '/settings', label: T.nav.settings, icon: 'settings', also: /^\/(about|news|app-notes)/ },
];
const BAD_DAY_MENU: Item[] = [
  { to: '/bad-day', label: T.nav.badDays, icon: 'quiet', also: /^\/($|exercise\/|hour|helps)/ },
  { to: '/settings', label: T.nav.settings, icon: 'settings', also: /^\/news/ },
  { to: '/about', label: T.nav.about, icon: 'about' },
];

export function Menu({ badDay }: { badDay: boolean }) {
  const { pathname } = useLocation(), nav = useRef<HTMLElement>(null);
  // "Today is a bad day" stands just above the menu, whatever the size of the text.
  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const o = new ResizeObserver(() => document.documentElement.style.setProperty('--menu', getComputedStyle(el).borderTopWidth === '0px' ? '0px' : `${el.offsetHeight}px`));
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <nav ref={nav} className="menu" aria-label={T.nav.main}>
      <p className="menu-name">{APP.name}</p>
      <ul>
        {(badDay ? BAD_DAY_MENU : MENU).map((m) => (
          <li key={m.to}>
            <Link to={m.to} aria-current={pathname === m.to || m.also?.test(pathname) ? 'page' : undefined} data-testid={`menu-${m.icon}`}>
              <span className="menu-icon"><Icon name={m.icon} /></span><span>{m.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
