// readSurfaceOverview() without the skin's main page.
//
// The Skin > plugin surfaces page lists what each plugin offers. Upstream reads that
// through plugin-surfaces-ui.js, which also draws the surfaces on the main page and
// imports most of it (same call as ui-lite.js and profiles-lite.js). Read-only.
import { getPlugins, callPluginEndpoint } from './api.js';
import { isDye2Enabled } from './dye2-enabled.js';
import { logger } from './logger.js';
import { parseSkinAnswer, skinPlugins } from './plugin-surfaces.js';

const READ_TIMEOUT_MS = 2000;
const DYE2_PLUGIN_ID = 'dye2.reaplugin';

function withTimeout(promise, ms) {
    let timer;
    return Promise.race([
        promise,
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), ms); }),
    ]).finally(() => clearTimeout(timer));
}

/** Every surface on offer, plus the plugins whose `skin` endpoint did not answer. */
export async function readSurfaceOverview() {
    const plugins = skinPlugins(await getPlugins()).filter(p => p.id !== DYE2_PLUGIN_ID || isDye2Enabled());
    const answers = await Promise.all(plugins.map(async plugin => {
        try {
            const answer = await withTimeout(callPluginEndpoint(plugin.id, 'skin', null, 'GET'), READ_TIMEOUT_MS);
            return { plugin, ...parseSkinAnswer(answer) };
        } catch (error) {
            logger.debug(`Plugin surfaces: ${plugin.id} skin not read:`, error?.message);
            return { plugin, surfaces: [], failed: true };
        }
    }));
    return {
        entries: answers.flatMap(({ plugin, surfaces }) => surfaces.map(surface => ({ plugin, surface }))),
        failed: answers.filter(a => a.failed).map(a => a.plugin),
    };
}
