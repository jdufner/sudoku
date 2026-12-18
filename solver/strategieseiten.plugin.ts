import { Window } from 'happy-dom';
import { createServer, type Plugin, type ViteDevServer } from 'vite';

const VERZEICHNIS = 'strategien/';

/**
 * Rendert die Hilfe-Seiten mit demselben Code wie das Spiel; das DOM dafür liefert happy-dom. Es ist danach wieder weg, weil andere
 * Werkzeuge im Build sonst annehmen, sie liefen im Browser.
 */
async function rendere(server: ViteDevServer, stil: string): Promise<Map<string, string>> {
  const { strategieseiten } = await server.ssrLoadModule('/src/seiten/strategieseiten.ts');
  const global = globalThis as { document?: unknown };
  global.document = new Window().document;
  try {
    return strategieseiten(stil);
  } finally {
    delete global.document;
  }
}

/** Erzeugt die Hilfe-Seiten unter strategien/ beim Build und liefert sie im Entwicklungsserver aus (REQ-0030, OPL-0072). */
export function strategieseitenPlugin(): Plugin {
  return {
    name: 'strategieseiten',
    configureServer(server) {
      server.middlewares.use(async (anfrage, antwort, weiter) => {
        const pfad = /^\/strategien\/([\w-]*\.html)?(?:\?.*)?$/.exec(anfrage.url ?? '');
        if (!pfad) return weiter();
        try {
          const html = (await rendere(server, '/src/ui/style.css')).get(pfad[1] ?? 'index.html');
          if (!html) return weiter();
          antwort.setHeader('Content-Type', 'text/html; charset=utf-8');
          antwort.end(html);
        } catch (fehler) {
          weiter(fehler);
        }
      });
    },
    async generateBundle(_, dateien) {
      const stil = Object.keys(dateien).find(name => /index-[^/]*\.css$/.test(name));
      if (!stil) this.error('Das Stylesheet für die Hilfe-Seiten fehlt.');
      const server = await createServer({ configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, ws: false, fs: { allow: ['..'] } } });
      try {
        for (const [name, source] of await rendere(server, `../${stil}`)) this.emitFile({ type: 'asset', fileName: VERZEICHNIS + name, source });
      } finally {
        await server.close();
      }
    },
  };
}
