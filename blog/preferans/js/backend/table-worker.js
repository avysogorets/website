// Background solve for PreferAnswer: the first (and largest) alpha-beta search runs here so the page
// stays responsive; the results are posted back and the page keeps using the same cache on demand.
import { LazyTable } from './lazy-table.js';

self.onmessage = (event) => {
    const table = new LazyTable().warm(event.data.game_str);
    self.postMessage(table.snapshot());
};
