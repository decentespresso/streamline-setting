// VENDORED from streamline_project/src/modules/grinder-runtime.js — do not edit.
// Canon is the skin. Change it there, then run `npm run sync` here.
// The port's own edits to this file live as patches in sync-upstream.mjs.
import { getGrinderInfo, subscribeGrinderConnectionChanges } from './api.js';
import { setGrinderGrindStep } from './ui-lite.js';
import { grindStepFromInfo } from './grinder-step.js';

let started = false;

async function refreshGrindStep() {
    setGrinderGrindStep(grindStepFromInfo(await getGrinderInfo()));
}

export function initGrinderStep() {
    if (started) return;
    started = true;
    refreshGrindStep();
    subscribeGrinderConnectionChanges(refreshGrindStep);
}
