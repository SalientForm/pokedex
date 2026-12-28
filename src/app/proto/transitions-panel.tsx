import { useState } from 'react';
import {
  saveTransitionSettings,
  supportsViewTransitions,
  transitionSettings,
  type TransitionMode,
} from './transitions';
import styles from './transitions-panel.module.scss';

const OPEN_KEY = 'proto-transitions-open';

const takes: { mode: TransitionMode; label: string; note: string }[] = [
  { mode: 'today', label: 'Today', note: 'useDelayNavigate: the page leaves, then the next one mounts' },
  { mode: 'vt-page', label: 'View Transitions: page', note: 'the whole page leaves, then the next one arrives' },
  { mode: 'vt-series', label: 'View Transitions: series', note: 'each part leaves in turn, then each arrives in turn' },
];

/** PROTOTYPE: the switch between the takes, fixed in the corner. */
export function TransitionsPanel() {
  const s = transitionSettings;
  // Starts collapsed, so it covers nothing; remembered across the reloads a change makes.
  const [open, setOpen] = useState(() => localStorage.getItem(OPEN_KEY) === 'true');
  const toggle = () => {
    localStorage.setItem(OPEN_KEY, String(!open));
    setOpen(!open);
  };
  return (
    <aside className={`${styles['panel']} ${open ? '' : styles['collapsed']}`} aria-label='Transitions prototype'>
      <button type='button' className={styles['heading']} onClick={toggle} aria-expanded={open}>
        Transitions prototype {open ? '▾' : '▸'}
      </button>
      {open ? (
        <>
          {takes.map((take) => (
            <label key={take.mode} className={styles['option']}>
              <input
                type='radio'
                name='take'
                checked={s.mode === take.mode}
                onChange={() => saveTransitionSettings({ ...s, mode: take.mode })}
              />
              <span>
                <strong>{take.label}</strong>
                <small>{take.note}</small>
              </span>
            </label>
          ))}
          <label className={styles['option']}>
            <input
              type='checkbox'
              checked={s.keepHistory}
              disabled={s.mode !== 'vt-series'}
              onChange={() => saveTransitionSettings({ ...s, keepHistory: !s.keepHistory })}
            />
            <span>
              <strong>History moves between pages</strong>
              <small>series only: the history column glides to its new place instead of leaving</small>
            </span>
          </label>
          <label className={styles['option']}>
            <input type='checkbox' checked={s.slow} onChange={() => saveTransitionSettings({ ...s, slow: !s.slow })} />
            <span>
              <strong>Slow motion (×5)</strong>
            </span>
          </label>
          {!supportsViewTransitions ? (
            <p className={styles['warning']}>This browser has no View Transitions: their takes change pages at once.</p>
          ) : null}
        </>
      ) : null}
    </aside>
  );
}

export default TransitionsPanel;
