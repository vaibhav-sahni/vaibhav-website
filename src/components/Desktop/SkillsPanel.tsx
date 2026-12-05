import {FC, memo} from 'react';

import {skills} from '../../data/data';
import {logos} from '../../data/logos';

// Light marks (JavaScript yellow, React cyan) vanish on white, so they get a dark tile.
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
};

const SkillsPanel: FC = memo(() => (
  <ul className="skills">
    {skills.map(s => {
      const logo = s.logo && logos[s.logo];
      return (
        <li key={s.name}>
          {logo ? (
            <span aria-hidden="true" className={isLight(logo.hex) ? 'skill-tile skill-tile-dark' : 'skill-tile'}>
              <svg fill={logo.hex} height="28" viewBox="0 0 24 24" width="28">
                <path d={logo.path} />
              </svg>
            </span>
          ) : (
            <span aria-hidden="true" className="skill-tile skill-tile-dark skill-tile-text mono">
              {s.text}
            </span>
          )}
          <span className="skill-name">{s.name}</span>
        </li>
      );
    })}
  </ul>
));

export default SkillsPanel;
