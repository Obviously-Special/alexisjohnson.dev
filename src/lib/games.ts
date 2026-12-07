import data from '../data/games.json';

// The games log behind /games and the "Right now I'm playing" line on the home page.
// Edit src/data/games.json, or use Lists > Games in the editor at /admin.
export type Game = {
  title: string;
  platform?: string;
  status: 'playing' | 'finished' | 'dropped' | 'next';
  started?: string;
  finished?: string;
  note?: string;
};

const games: Game[] = (data.games as Game[]).filter((g) => g && g.title);

const newestFirst = (key: 'started' | 'finished') => (a: Game, b: Game) => (b[key] ?? '').localeCompare(a[key] ?? '');

export const hasGames = games.length > 0;
export const playing = games.filter((g) => g.status === 'playing').sort(newestFirst('started'));
export const next = games.filter((g) => g.status === 'next');
export const dropped = games.filter((g) => g.status === 'dropped').sort(newestFirst('started'));

// Finished games grouped by the year they were finished, newest first.
export const finishedByYear: [string, Game[]][] = (() => {
  const groups = new Map<string, Game[]>();
  for (const g of games.filter((x) => x.status === 'finished').sort(newestFirst('finished'))) {
    const year = g.finished?.slice(0, 4) || 'Some time ago';
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(g);
  }
  return [...groups];
})();
