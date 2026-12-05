import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, useCallback, useMemo, useState} from 'react';

import {categories, Category, projects} from '../../data/data';

type Folder = 'All' | Category;

const sorted = [...projects].sort((a, b) => b.finished.localeCompare(a.finished));

const FolderButton: FC<{name: Folder; count: number; active: boolean; onPick: (f: Folder) => void}> = memo(
  ({name, count, active, onPick}) => {
    const pick = useCallback(() => onPick(name), [name, onPick]);
    return (
      <button
        aria-pressed={active}
        className={classNames('folder press', {'folder-active': active})}
        onClick={pick}
        type="button">
        <span>{name === 'All' ? 'All projects' : name}</span>
        <span className="mono">{count}</span>
      </button>
    );
  },
);

const ProjectsBrowser: FC = memo(() => {
  const [folder, setFolder] = useState<Folder>('All');

  const folders = useMemo(
    () =>
      (['All', ...categories] as Folder[]).map(name => ({
        name,
        count: name === 'All' ? sorted.length : sorted.filter(p => p.category === name).length,
      })),
    [],
  );
  const shown = useMemo(() => sorted.filter(p => folder === 'All' || p.category === folder), [folder]);

  return (
    <div className="browser">
      <div className="browser-address">
        <span>Address: C:\vaibhav\projects{folder === 'All' ? '' : `\\${folder.toLowerCase()}`}</span>
        <span>Newest first</span>
      </div>
      <div className="browser-main">
        <nav aria-label="Project folders" className="browser-folders">
          <span className="browser-label">Folders</span>
          {folders.map(f => (
            <FolderButton active={f.name === folder} count={f.count} key={f.name} name={f.name} onPick={setFolder} />
          ))}
        </nav>
        <div className="browser-list">
          <div aria-hidden="true" className="browser-head">
            <span>Preview</span>
            <span>Name and description</span>
            <span>Date · language</span>
          </div>
          <ul className="browser-rows">
            {shown.map(p => (
              <li key={p.title}>
                <a className="project press" href={p.href} rel="noopener noreferrer" target="_blank">
                  {p.image ? (
                    <Image
                      alt={p.image.alt}
                      className="project-thumb"
                      placeholder="blur"
                      sizes="112px"
                      src={p.image.src}
                    />
                  ) : p.tile ? (
                    <span
                      aria-hidden="true"
                      className="project-thumb project-tile mono"
                      style={{background: p.tile.bg, color: p.tile.fg}}>
                      {p.tile.file}
                    </span>
                  ) : (
                    <span aria-hidden="true" className="project-thumb" />
                  )}
                  <span className="project-text">
                    <b>{p.title}</b>
                    <span>{p.summary}</span>
                  </span>
                  <span className="project-meta mono">
                    <span>{p.date}</span>
                    <span>{p.lang}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="browser-status">{shown.length} objects · click a project to open its code</div>
        </div>
      </div>
    </div>
  );
});

export default ProjectsBrowser;
