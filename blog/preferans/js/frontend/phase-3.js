import * as globals from '../globals.js'
import { Game } from '../backend/game.js'
import { Hand } from '../backend/hand.js'
import { LazyTable } from '../backend/lazy-table.js'
import { fadeClearInsideElement } from './utils.js';

// solving takes well under a second, so a message only appears if it runs longer than this
const SLOW_SOLVE_MS = 300;

export class Phase_3 {
    constructor(dispatcher) {
        this.dispatcher = dispatcher;
        this.master_middle = document.getElementById(globals.MASTER_MIDDLE);
        this.dispatched = false
    };

    init() {
        return new Promise((resolve) => {
            for (let i=0; i<3; i++) {
                for (const cardElement of this.dispatcher.hands[i].childNodes) {
                    cardElement.incLock()
                }
            }
            this.phase_middle = document.createElement("div");
            this.phase_middle.className = "middle-phase-3";
            this.phase_middle.id = "middle-phase-3";
            this.master_middle.appendChild(this.phase_middle);
            this.messageContainer = document.createElement('div')
            this.messageContainer.classList.add('message-container')
            this.phase_middle.appendChild(this.messageContainer)
            let parameters = this.dispatcher.phases[1].parameters;
            let type = globals.GAME_NAMES.indexOf(parameters["contract type"]);
            let player_id = globals.PLAYER_NAMES.indexOf(parameters["playing hand"]);
            let turn_id = globals.PLAYER_NAMES.indexOf(parameters["first hand"]);
            let trump_id = NaN;
            if (parameters["trump suit"] == "NA") {
                trump_id = globals.NO_TRUMP_ID;
            }
            else {
                trump_id = globals.SUIT_NAMES.indexOf(parameters["trump suit"]);
            };
            let hands = []
            for (let i=0; i<3; i++) {
                let cards = []
                this.dispatcher.hands[i].childNodes.forEach(cardElement => {
                    let card_id = parseInt(cardElement.id);
                    cards.push(globals.CARDS[card_id]);
                });
                hands.push(new Hand(cards))
            };
            this.game = new Game(hands, type, turn_id, player_id, trump_id);
            resolve();
            this.solve();
        })
    };

    async dispatch() {
        if (!this.dispatched) {
            this.dispatched = true
            await fadeClearInsideElement(this.master_middle)
            this.dispatcher.dispatch()
        }
    }

    // Alpha-beta search on demand: the worker solves the opening position and the
    // first moves, then hands its cache over; later positions are solved as they come up.
    solve() {
        const game_str = this.game.to_string();
        const slow = setTimeout(() => {
            this.messageContainer.innerHTML = 'SOLVING';
        }, SLOW_SOLVE_MS);
        const done = (table) => {
            clearTimeout(slow);
            this.dp = table.asTable();
            this.dispatch();
        };
        const fallback = () => done(new LazyTable().warm(game_str));
        let worker;
        try {
            worker = new Worker(workerURL(), { type: 'module' });
        }
        catch {
            return fallback();
        }
        worker.onmessage = (event) => {
            worker.terminate();
            done(LazyTable.fromSnapshot(event.data));
        };
        worker.onerror = () => {
            worker.terminate();
            fallback();
        };
        worker.postMessage({ game_str: game_str });
    };
};

// the page's import map holds the versioned URL of every module, so the worker is never stale
function workerURL() {
    const url = new URL('../backend/table-worker.js', import.meta.url);
    try {
        const importMap = document.querySelector('script[type="importmap"]');
        return JSON.parse(importMap.textContent).imports[url.pathname] || url;
    }
    catch {
        return url;
    }
};
