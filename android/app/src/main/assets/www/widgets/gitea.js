import { api, h, rich, shortDur, t, tp } from '../main.js';
import { W } from '../registry.js';
import { every } from './helpers.js';

// ---------------------------------------------------------------- Gitea or GitLab: review requests and my own
// The agent reads the user's own Gitea server (Settings › Connections › Gitea, docs/GITEA.md) or GitLab.com or their own GitLab
// server (Settings › Connections › GitLab, docs/GITLAB.md), read-only, every five minutes while a widget with that source is on
// an enabled page, so the widget reads /api/gitea or /api/gitlab: each pull or merge request's repository, number, title,
// author and CI state. Never the server address, the token or a link: the phone cannot open one.

// Gitea's own states, as the GitHub widget shows them
const CI_ICON = { SUCCESS: '✓', FAILURE: '✗', ERROR: '✗', PENDING: '●', EXPECTED: '●', WARNING: '!', SKIPPED: '–' };

/** A pull request row: its repository and number, its title and when it changed. */
function prRow(p, mine, sep) {
  const row = h('div', 'gh-pr' + (p.draft ? ' draft' : ''));
  const state = mine ? (p.ci || 'none') : 'none';
  row.appendChild(h('span', 'ci ' + state, mine ? (CI_ICON[p.ci] || '–') : '◇'));
  const repo = String(p.repo || '');
  row.append(h('span', 'rp', (repo.split('/').pop() || repo) + sep + p.number), h('span', 'tt', p.title));
  if (p.updated > 0) {
    const time = h('time', 'gh-ago', shortDur(Math.max(0, Date.now() - p.updated)));
    time.dateTime = new Date(p.updated).toISOString();
    row.appendChild(time);
  }
  return row;
}

/** An unread notification row: what it is about and when it changed. */
function noteRow(n) {
  const repo = String(n.repo || '');
  const row = h('div', 'gh-pr', h('span', 'ci none', '•'),
    h('span', 'rp', repo.split('/').pop() || repo), h('span', 'tt', n.title));
  if (n.updated > 0) {
    const time = h('time', 'gh-ago', shortDur(Math.max(0, Date.now() - n.updated)));
    time.dateTime = new Date(n.updated).toISOString();
    row.appendChild(time);
  }
  return row;
}

/**
 * The widget for one source, drawn from the agent's cached answer: Gitea (/api/gitea) and GitLab (/api/gitlab) send the
 * same shape. `sep` goes between the repository and the number ("#" for pull requests, "!" for GitLab merge requests).
 */
function forgeWidget({ path, color, title, turnOn, turnOnHint, sep, notesLabel, notesOption, mineLabel }) {
  return {
  needs: ['tick'],
  create(box, { o }) {
    box.style.setProperty('--c', color);
    const user = h('span', 'w-sum'), bell = h('span', 'gh-bell');
    const nc = h('b'), notes = h('div', 'gh-list'), noteSec = h('div', 'gh-sec', h('span', null, tp(notesLabel)), nc);
    const rc = h('b'), mc = h('b'), rev = h('div', 'gh-list'), mine = h('div', 'gh-list'), err = h('div', 'gh-err');
    noteSec.style.display = notes.style.display = 'none'; // until an update has notification rows to show
    box.append(h('div', 'w-head', h('span', 's-label', t(title)), user, bell),
      noteSec, notes,
      h('div', 'gh-sec', h('span', null, tp('Review requests')), rc), rev,
      h('div', 'gh-sec', h('span', null, tp(mineLabel)), mc), mine, err);

    let data = null, failed = false;
    const load = () => api(path, 'GET', 8000).then((r) => { data = r; failed = false; return true; },
      () => { failed = true; return false; });

    const render = () => {
      if (failed) { err.textContent = t('w.unavailable'); return; }
      if (!data) return;
      if (!data.enabled) {
        // the Source option is easy to miss: a turned-off Gitea also says how to show GitLab instead
        err.textContent = turnOnHint ? t(turnOn) + ' ' + t(turnOnHint) : t(turnOn);
        // a turned-off host leaves nothing behind: no rows and no notification titles
        user.textContent = '';
        bell.replaceChildren();
        nc.textContent = '';
        rc.textContent = '';
        mc.textContent = '';
        noteSec.style.display = notes.style.display = 'none';
        notes.replaceChildren();
        rev.replaceChildren();
        mine.replaceChildren();
        return;
      }
      const s = data.snapshot || {};
      if (s.error) { err.textContent = s.error; } else { err.textContent = ''; }
      const items = o?.[notesOption] === true ? (s.notificationItems || []) : [];
      const count = s.notifications || 0;
      user.textContent = s.user ? '@' + s.user : '';
      bell.replaceChildren(rich('🔔 ' + (count >= 50 ? '50+' : count)));
      nc.textContent = count >= 50 ? '50+' : count;
      const reviews = s.reviewRequests || [];
      const myPrs = s.myPrs || [];
      rc.textContent = reviews.length;
      mc.textContent = myPrs.length;
      // the notifications get up to half the rows, and only the rows the two pull request lists leave over
      const withNotes = Math.floor((box.clientHeight - 118) / 25);
      const nNotes = items.length ? Math.max(0, Math.min(items.length, Math.floor(withNotes / 2), withNotes - 2)) : 0;
      noteSec.style.display = notes.style.display = nNotes ? '' : 'none';
      const rows = nNotes ? withNotes - nNotes : Math.max(1, Math.floor((box.clientHeight - 90) / 25));
      notes.replaceChildren(...items.slice(0, nNotes).map(noteRow));
      const nRev = Math.min(reviews.length || 1, Math.max(1, Math.floor(rows / 2)));
      rev.replaceChildren(...(reviews.length ? reviews.slice(0, nRev).map((p) => prRow(p, false, sep)) : [h('div', 'gh-pr', t('w.noReviews'))]));
      mine.replaceChildren(...(myPrs.length ? myPrs.slice(0, Math.max(1, rows - nRev)).map((p) => prRow(p, true, sep)) : [h('div', 'gh-pr', t('w.noPrs'))]));
    };

    const tick = every(60_000, async () => { const ok = await load(); render(); return ok; }, 15_000);
    return { update: () => { tick(); render(); } };
  },
  };
}

const SOURCES = {
  gitea: forgeWidget({ path: '/gitea', color: '#609926', title: 'w.gitea.title', turnOn: 'w.gitea.turnOn', turnOnHint: 'w.gitea.forGitlab', sep: '#',
    notesLabel: 'Notifications', notesOption: 'notifications', mineLabel: 'My pull requests' }), // Gitea's own green
  gitlab: forgeWidget({ path: '/gitlab', color: '#fc6d26', title: 'w.gitlab.title', turnOn: 'w.gitlab.turnOn', sep: '!',
    notesLabel: 'To-dos', notesOption: 'todos', mineLabel: 'My merge requests' }), // GitLab's own orange
};

// the Source option picks the host (Gitea by default, so pages saved before it keep theirs); a changed option re-creates the widget
W.gitea = { needs: ['tick'], create: (box, ctx) => (SOURCES[ctx.o?.source] || SOURCES.gitea).create(box, ctx) };
