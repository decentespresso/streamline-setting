// VENDORED from streamline_project/src/modules/log-export.js — do not edit.
// Canon is the skin. Change it there, then run `npm run sync` here.
// The port's own edits to this file live as patches in sync-upstream.mjs.
import { getLogFiles } from './api.js';

export async function downloadLogFiles() {
    const [app, web] = await getLogFiles();
    const date = new Date().toISOString().slice(0, 10);
    return [['decaid_log', app], ['webview_console', web]].map(([name, text]) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
        link.download = `${name}-${date}.txt`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
        return link.download;
    });
}
