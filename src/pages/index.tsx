import classNames from 'classnames';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {FC, memo, ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';

import {playClick} from '../components/Desktop/clickSound';
import {
  ComputerIcon,
  DocIcon,
  FolderIcon,
  GitHubIcon,
  LinkedInIcon,
  PdfIcon,
  PersonIcon,
} from '../components/Desktop/icons';
import ProjectsBrowser from '../components/Desktop/ProjectsBrowser';
import Window, {Rect} from '../components/Desktop/Window';
import Page from '../components/Layout/Page';
import {about, research, site} from '../data/data';
import profile from '../images/profile.jpg';

type WinId = 'about' | 'research' | 'projects' | 'skills';
type WinState = {open: boolean; z: number; rect: Rect | null};

const titles: Record<WinId, string> = {
  about: 'About Me',
  research: 'My Research',
  projects: 'My Projects',
  skills: 'My Skills',
};
const order: WinId[] = ['about', 'research', 'projects', 'skills'];

// Open or close every window at once, keeping each one's place and stacking.
const setOpen = (w: Record<WinId, WinState>, isOpen: (id: WinId) => boolean) =>
  Object.fromEntries(order.map(id => [id, {...w[id], open: isOpen(id)}])) as Record<WinId, WinState>;

const initialWindows: Record<WinId, WinState> = {
  about: {open: true, z: 1, rect: null},
  research: {open: true, z: 2, rect: null},
  projects: {open: true, z: 3, rect: null},
  skills: {open: false, z: 0, rect: null},
};

// The skill logos are about 30 KB of SVG paths, so they load only when the window opens.
const SkillsPanel = memo(dynamic(() => import('../components/Desktop/SkillsPanel'), {ssr: false}));

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const icons = {
  folder: <FolderIcon />,
  computer: <ComputerIcon />,
  doc: <DocIcon />,
  person: <PersonIcon />,
  pdf: <PdfIcon />,
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
};

type IconProps = {
  label: string;
  short: string;
  icon: ReactNode;
  href?: string;
  name?: WinId;
  pressed?: boolean;
  onOpen?: () => void;
};

const DesktopIcon: FC<IconProps> = memo(({label, short, icon, href, name, pressed, onOpen}) =>
  href ? (
    <a className="icon press" href={href} rel="noopener noreferrer" target="_blank">
      {icon}
      <span className="icon-label">
        <span className="label-long">{label}</span>
        <span className="label-short">{short}</span>
      </span>
    </a>
  ) : (
    <button
      className={classNames('icon press', {'is-pressed': pressed})}
      data-icon={name}
      onClick={onOpen}
      type="button">
      {icon}
      <span className="icon-label">
        <span className="label-long">{label}</span>
        <span className="label-short">{short}</span>
      </span>
    </button>
  ),
);

// First visit: a pointer opens the windows from their icons, so people see that the icons and
// windows go together. On a desktop a cursor clicks all three; on a phone, where one window shows
// at a time, a finger taps Projects and then About, which replaces it. Any click, tap, key or
// scroll skips straight to the end.
const desktopSteps: WinId[] = ['about', 'research', 'projects'];
const phoneSteps: WinId[] = ['projects', 'about'];

const IntroPointer: FC<{onPress: (id: WinId | null) => void; onOpen: (id: WinId) => void; onDone: () => void}> = memo(
  ({onPress, onOpen, onDone}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [touch] = useState(() => window.matchMedia('(max-width: 1099px)').matches);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const steps = touch ? phoneSteps : desktopSteps;
      const timers: number[] = [];
      let opened = 0;
      const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
      const place = (x: number, y: number) => (el.style.transform = `translate(${x}px, ${y}px)`);
      const iconBox = (id: WinId) => document.querySelector(`[data-icon="${id}"] svg`)?.getBoundingClientRect();
      const open = (id: WinId) => {
        onPress(null);
        onOpen(id);
        opened += 1;
      };

      const finish = () => {
        timers.forEach(clearTimeout);
        steps.slice(opened).forEach(onOpen);
        opened = steps.length;
        onPress(null);
        try {
          sessionStorage.setItem('intro-seen', '1');
        } catch {
          // Private mode: the intro just plays again next time.
        }
        onDone();
      };

      let t: number;
      if (touch) {
        // A fingertip appears on the icon, presses, and lifts.
        t = 500;
        steps.forEach(id => {
          const box = iconBox(id);
          at(t, () => {
            if (box) place(box.left + box.width / 2 - 20, box.top + box.height / 2 - 20);
            el.classList.remove('tap');
            void el.offsetHeight;
            el.classList.add('tap');
            el.style.opacity = '1';
          });
          t += 300;
          at(t, () => onPress(id));
          t += 180;
          at(t, () => {
            el.style.opacity = '0';
            open(id);
          });
          t += 750;
        });
        at(t, finish);
      } else {
        // A cursor glides in from the middle of the screen and clicks each icon.
        el.style.transition = 'none';
        place(window.innerWidth * 0.55, window.innerHeight * 0.5);
        void el.offsetHeight;
        el.style.transition = '';
        t = 450;
        steps.forEach(id => {
          const box = iconBox(id);
          if (box) at(t, () => place(box.left + box.width * 0.55, box.top + box.height * 0.6));
          t += 650;
          at(t, () => onPress(id));
          t += 150;
          at(t, () => open(id));
          t += 320;
        });
        at(t + 150, () => (el.style.opacity = '0'));
        at(t + 400, finish);
      }

      const events = ['pointerdown', 'keydown', 'wheel'] as const;
      events.forEach(e => window.addEventListener(e, finish, {capture: true, once: true}));
      return () => {
        timers.forEach(clearTimeout);
        events.forEach(e => window.removeEventListener(e, finish, {capture: true}));
      };
    }, [touch, onPress, onOpen, onDone]);

    return <div aria-hidden="true" className={touch ? 'intro-touch' : 'intro-cursor'} ref={ref} />;
  },
);

const SpeakerIcon: FC<{muted: boolean}> = memo(({muted}) => (
  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16">
    <path d="M2 6h3l4-3v10L5 10H2z" fill="#FFFFFF" stroke="#0A3F8A" strokeLinejoin="round" />
    {muted ? (
      <path d="M11 6l4 4M15 6l-4 4" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="1.5" />
    ) : (
      <path
        d="M11 5.5c1 .7 1.5 1.6 1.5 2.5s-.5 1.8-1.5 2.5"
        fill="none"
        stroke="#FFFFFF"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    )}
  </svg>
));

const menuIcons: Record<WinId, ReactNode> = {
  projects: <FolderIcon size={26} />,
  about: <PersonIcon size={24} />,
  research: <DocIcon size={20} />,
  skills: <ComputerIcon size={26} />,
};

const StartItem: FC<{id: WinId; onPick: (id: WinId) => void}> = memo(({id, onPick}) => {
  const pick = useCallback(() => onPick(id), [id, onPick]);
  return (
    <button className="press" onClick={pick} type="button">
      {menuIcons[id]} {titles[id]}
    </button>
  );
});

const MailIcon: FC = memo(() => (
  <svg aria-hidden="true" height="18" viewBox="0 0 24 18" width="24">
    <rect fill="#FFFFFF" height="16" rx="2" stroke="#151515" strokeWidth="1.5" width="22" x="1" y="1" />
    <path d="M2 2l10 8 10-8" fill="none" stroke="#151515" strokeWidth="1.5" />
  </svg>
));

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
  const [intro, setIntro] = useState(false);
  const [pressed, setPressed] = useState<WinId | null>(null);
  const top = useRef(3);
  const menuRef = useRef<HTMLDivElement>(null);

  // On phones there is room for one window: opening one closes the rest.
  const narrow = useRef(false);
  const introStarted = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1099px)');
    let first = true;
    const apply = () => {
      narrow.current = mq.matches;
      const opening = first;
      first = false;
      if (!mq.matches || (opening && introStarted.current)) return;
      setWins(w => {
        const topmost = order.filter(id => w[id].open).sort((a, b) => w[b].z - w[a].z)[0];
        const keep = opening ? 'about' : topmost ?? 'about';
        return setOpen(w, id => id === keep);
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
  // The script in _document flags a first visit before paint; start from an empty desktop.
  useIsoLayoutEffect(() => {
    if (document.documentElement.dataset.intro !== '1') return;
    introStarted.current = true;
    setWins(w => setOpen(w, () => false));
    setIntro(true);
  }, []);
  useIsoLayoutEffect(() => {
    if (intro) delete document.documentElement.dataset.intro;
  }, [intro]);
  const endIntro = useCallback(() => setIntro(false), []);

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
  const openSkills = useCallback(() => focus('skills'), [focus]);
  const toggleMenu = useCallback(() => setMenuOpen(o => !o), []);
  const pickFromMenu = useCallback(
    (id: WinId) => {
      setMenuOpen(false);
      focus(id);
    },
    [focus],
  );

  // Everything pressable clicks, unless sound is muted from the tray. Only real presses: the intro
  // plays before anyone has touched the page, and browsers keep audio off until then anyway.
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('muted') === '1';
      mutedRef.current = saved;
      setMuted(saved);
    } catch {
      // Storage blocked: sound stays on.
    }
    const onDown = (e: PointerEvent) => {
      if (!mutedRef.current && e.isTrusted && (e.target as Element).closest?.('.press')) playClick();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
  const toggleMute = useCallback(() => {
    setMuted(m => {
      mutedRef.current = !m;
      try {
        localStorage.setItem('muted', m ? '0' : '1');
      } catch {
        // Storage blocked: the choice lasts for this visit.
      }
      return !m;
    });
  }, []);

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
          <DesktopIcon
            icon={icons.folder}
            label="My Projects"
            name="projects"
            onOpen={openProjects}
            pressed={pressed === 'projects'}
            short="My Projects"
          />
          <DesktopIcon
            icon={icons.person}
            label="About Me"
            name="about"
            onOpen={openAbout}
            pressed={pressed === 'about'}
            short="About Me"
          />
          <DesktopIcon
            icon={icons.doc}
            label="My Research"
            name="research"
            onOpen={openResearch}
            pressed={pressed === 'research'}
            short="My Research"
          />
          <DesktopIcon icon={icons.computer} label="My Skills" name="skills" onOpen={openSkills} short="My Skills" />
          <DesktopIcon href={site.resume} icon={icons.pdf} label="My Résumé" short="My Résumé" />
          <DesktopIcon href={site.github} icon={icons.github} label="My GitHub" short="My GitHub" />
          <DesktopIcon href={site.linkedin} icon={icons.linkedin} label="My LinkedIn" short="My LinkedIn" />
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

        {wins.skills.open && (
          <Window {...winProps('skills')}>
            <SkillsPanel />
          </Window>
        )}

        {wins.projects.open && (
          <Window {...winProps('projects')}>
            <ProjectsBrowser />
          </Window>
        )}

        {intro && <IntroPointer onDone={endIntro} onOpen={focus} onPress={setPressed} />}

        <footer className="taskbar">
          <div className="start-wrap" ref={menuRef}>
            <button aria-expanded={menuOpen} className="start press" onClick={toggleMenu} type="button">
              vaibhav
            </button>
            {menuOpen && (
              <div className="start-menu">
                <div className="start-head">{site.name}</div>
                <div className="start-cols">
                  <div className="start-left">
                    {order.map(id => (
                      <StartItem id={id} key={id} onPick={pickFromMenu} />
                    ))}
                  </div>
                  <div className="start-right">
                    <a className="press" href={site.resume} rel="noopener noreferrer" target="_blank">
                      <PdfIcon size={22} /> My Résumé
                    </a>
                    <a className="press" href={site.github} rel="noopener noreferrer" target="_blank">
                      <GitHubIcon size={24} /> My GitHub
                    </a>
                    <a className="press" href={site.linkedin} rel="noopener noreferrer" target="_blank">
                      <LinkedInIcon size={22} /> My LinkedIn
                    </a>
                    <a className="press" href={`mailto:${site.email}`}>
                      <MailIcon /> Email me
                    </a>
                  </div>
                </div>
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
            <button
              aria-label={muted ? 'Turn click sound on' : 'Turn click sound off'}
              aria-pressed={!muted}
              className="tray-sound press"
              onClick={toggleMute}
              type="button">
              <SpeakerIcon muted={muted} />
            </button>
            <Clock />
          </div>
        </footer>
      </main>
    </Page>
  );
});

export default Home;
