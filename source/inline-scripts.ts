import { transformSync } from 'esbuild';

const readableInlineScripts = {
  enhancement: "document.documentElement.dataset.enhanced = '';",
  theme: `(() => {
  const savedTheme = (() => {
    try {
      return localStorage.getItem('biblia-colorida:theme');
    } catch {
      return null;
    }
  })();
  const prefersDark = globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches === true;
  const isDark = savedTheme === 'dark' || (savedTheme !== 'light' && prefersDark);
  document.querySelector('[data-part="store"]').dataset.theme = isDark ? 'dark' : 'light';
})();`,
} as const;

export const inlineScripts: Readonly<Record<InlineScriptName, string>> = import.meta.env.PROD
  ? compactInlineScripts(readableInlineScripts)
  : readableInlineScripts;

export function compactInlineScript(script: string): string {
  const { code } = transformSync(script, { legalComments: 'none', minify: true, target: 'esnext' });
  return code.trim();
}

export function servedInlineScript(script: string): string {
  return import.meta.env.PROD ? compactInlineScript(script) : script;
}

export async function scriptHash(code: string): Promise<`sha256-${string}`> {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
  return `sha256-${btoa(String.fromCodePoint(...new Uint8Array(digest)))}`;
}

function compactInlineScripts(
  scripts: Readonly<Record<InlineScriptName, string>>,
): Record<InlineScriptName, string> {
  return {
    enhancement: compactInlineScript(scripts.enhancement),
    theme: compactInlineScript(scripts.theme),
  };
}

type InlineScriptName = keyof typeof readableInlineScripts;
