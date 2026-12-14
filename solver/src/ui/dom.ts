export const $ = (id: string) => document.getElementById(id)!;

export function el(name: string, klasse: string, ...kinder: (Node | string)[]): HTMLElement {
  const e = document.createElement(name);
  if (klasse) e.className = klasse;
  e.append(...kinder);
  return e;
}

export function knopf(klasse: string, klick: () => void, ...kinder: (Node | string)[]): HTMLButtonElement {
  const b = el('button', klasse, ...kinder) as HTMLButtonElement;
  b.type = 'button';
  b.addEventListener('click', klick);
  return b;
}
