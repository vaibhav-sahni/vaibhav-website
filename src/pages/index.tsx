import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, ReactNode, useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {DocIcon, FolderIcon, GitHubIcon, LinkedInIcon, PdfIcon, PersonIcon} from '../components/Desktop/icons';
import ProjectsBrowser from '../components/Desktop/ProjectsBrowser';
import Window, {Rect} from '../components/Desktop/Window';
import Page from '../components/Layout/Page';
import {about, research, site} from '../data/data';
import profile from '../images/profile.jpg';

type WinId = 'about' | 'research' | 'projects';
type WinState = {open: boolean; z: number; rect: Rect | null};

const titles: Record<WinId, string> = {about: 'about_me.txt', research: 'research.md', projects: 'My Projects'};
const order: WinId[] = ['about', 'research', 'projects'];

const initialWindows: Record<WinId, WinState> = {
  about: {open: true, z: 1, rect: null},
  research: {open: true, z: 2, rect: null},
  projects: {open: true, z: 3, rect: null},
};

const icons = {
  folder: <FolderIcon />,
  doc: <DocIcon />,
  person: <PersonIcon />,
  pdf: <PdfIcon />,
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
};

const DesktopIcon: FC<{label: string; short: string; icon: ReactNode; href?: string; onOpen?: () => void}> = memo(
  ({label, short, icon, href, onOpen}) =>
    href ? (
      <a className="icon press" href={href} rel="noopener noreferrer" target="_blank">
        {icon}
        <span className="icon-label">
          <span className="label-long">{label}</span>
          <span className="label-short">{short}</span>
        </span>
      </a>
    ) : (
      <button className="icon press" onClick={onOpen} type="button">
        {icon}
        <span className="icon-label">
          <span className="label-long">{label}</span>
          <span className="label-short">{short}</span>
        </span>
      </button>
    ),
);

const Clock: FC = memo(() => {
  const [now, setNow] = useState<string>('');
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return <span>{now}</span>;
});

const TaskButton: FC<{id: WinId; open: boolean; active: boolean; onToggle: (id: WinId) => void}> = memo(
  ({id, open, active, onToggle}) => {
    const toggle = useCallback(() => onToggle(id), [id, onToggle]);
    return (
      <button
        aria-pressed={active}
        className={classNames('task press', {'task-active': active, 'task-closed': !open})}
        onClick={toggle}
        type="button">
        {titles[id]}
      </button>
    );
  },
);

const Home: FC = memo(() => {
  const [wins, setWins] = useState(initialWindows);
  const [menuOpen, setMenuOpen] = useState(false);
  const top = useRef(3);
  const menuRef = useRef<HTMLDivElement>(null);

  // On phones there is room for one window: opening one closes the rest.
  const narrow = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1099px)');
    let first = true;
    const apply = () => {
      narrow.current = mq.matches;
      const opening = first;
      first = false;
      if (!mq.matches) return;
      setWins(w => {
        const topmost = order.filter(id => w[id].open).sort((a, b) => w[b].z - w[a].z)[0];
        const keep = opening ? 'about' : topmost ?? 'about';
        return {
          about: {...w.about, open: keep === 'about'},
          research: {...w.research, open: keep === 'research'},
          projects: {...w.projects, open: keep === 'projects'},
        };
      });
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const focus = useCallback((id: string) => {
    setWins(w => {
      const cur = w[id as WinId];
      if (cur.open && cur.z === top.current) return w;
      top.current += 1;
      const next = {...w, [id]: {...cur, open: true, z: top.current}};
      if (narrow.current) order.forEach(o => o !== id && (next[o] = {...next[o], open: false}));
      return next;
    });
  }, []);
  const close = useCallback((id: string) => setWins(w => ({...w, [id]: {...w[id as WinId], open: false}})), []);
  const move = useCallback((id: string, rect: Rect) => setWins(w => ({...w, [id]: {...w[id as WinId], rect}})), []);

  const activeId = useMemo(() => order.filter(id => wins[id].open).sort((a, b) => wins[b].z - wins[a].z)[0], [wins]);

  const toggleFromTaskbar = useCallback(
    (id: WinId) => (wins[id].open && id === activeId ? close(id) : focus(id)),
    [wins, activeId, close, focus],
  );

  const openAbout = useCallback(() => focus('about'), [focus]);
  const openResearch = useCallback(() => focus('research'), [focus]);
  const openProjects = useCallback(() => focus('projects'), [focus]);
  const toggleMenu = useCallback(() => setMenuOpen(o => !o), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const winProps = (id: WinId) => ({
    id,
    title: titles[id],
    className: `win-${id}`,
    z: wins[id].z,
    active: id === activeId,
    rect: wins[id].rect,
    onFocus: focus,
    onClose: close,
    onMinimize: close,
    onMove: move,
  });

  return (
    <Page description={site.description} title={site.title}>
      <main className="desktop">
        <h1 className="sr-only">{site.name}</h1>
        <nav aria-label="Desktop" className="icons">
          <DesktopIcon icon={icons.folder} label="My Projects" onOpen={openProjects} short="Projects" />
          <DesktopIcon icon={icons.person} label="about_me.txt" onOpen={openAbout} short="About" />
          <DesktopIcon icon={icons.doc} label="research.md" onOpen={openResearch} short="Research" />
          <DesktopIcon href={site.resume} icon={icons.pdf} label="résumé.pdf" short="Résumé" />
          <DesktopIcon href={site.github} icon={icons.github} label="GitHub" short="GitHub" />
          <DesktopIcon href={site.linkedin} icon={icons.linkedin} label="LinkedIn" short="LinkedIn" />
        </nav>

        {wins.about.open && (
          <Window {...winProps('about')}>
            <div className="about">
              <Image
                alt="Vaibhav Sahni in the mountains"
                className="photo"
                placeholder="blur"
                priority
                sizes="112px"
                src={profile}
              />
              <div className="about-text">
                <h2>{site.name}</h2>
                <p>{about.intro}</p>
                <p className="mono muted small">{about.details}</p>
                <div className="actions">
                  <a className="btn press" href={site.resume} rel="noopener noreferrer" target="_blank">
                    Résumé
                  </a>
                  <a className="btn press" href={`mailto:${site.email}`}>
                    Email me
                  </a>
                </div>
              </div>
            </div>
          </Window>
        )}

        {wins.research.open && (
          <Window {...winProps('research')}>
            <div className="research">
              <span className="mono muted small">
                {research.date} · {research.place}
              </span>
              <b>{research.role}</b>
              <p>{research.summary}</p>
              <p className="muted">{research.note}</p>
            </div>
          </Window>
        )}

        {wins.projects.open && (
          <Window {...winProps('projects')}>
            <ProjectsBrowser />
          </Window>
        )}

        <footer className="taskbar">
          <div className="start-wrap" ref={menuRef}>
            <button aria-expanded={menuOpen} className="start press" onClick={toggleMenu} type="button">
              vaibhav
            </button>
            {menuOpen && (
              <div className="start-menu">
                <div className="start-head">{site.name}</div>
                <a className="press" href={site.resume} rel="noopener noreferrer" target="_blank">
                  <PdfIcon size={22} /> Résumé
                </a>
                <a className="press" href={`mailto:${site.email}`}>
                  <DocIcon size={22} /> {site.email}
                </a>
                <a className="press" href={site.github} rel="noopener noreferrer" target="_blank">
                  <GitHubIcon size={24} /> GitHub
                </a>
                <a className="press" href={site.linkedin} rel="noopener noreferrer" target="_blank">
                  <LinkedInIcon size={22} /> LinkedIn
                </a>
              </div>
            )}
          </div>
          <div className="tasks">
            {order.map(id => (
              <TaskButton active={id === activeId} id={id} key={id} onToggle={toggleFromTaskbar} open={wins[id].open} />
            ))}
          </div>
          <div className="tray">
            <span className="tray-status">netsec-lab: running</span>
            <Clock />
          </div>
        </footer>
      </main>
    </Page>
  );
});

export default Home;
