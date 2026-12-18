import { expect, it } from 'vitest';
import { version } from '../../package.json';

const [cargo] = Object.values(import.meta.glob<string>('../../../generator/Cargo.toml', { eager: true, query: '?raw', import: 'default' }));

it('solver und generator haben dieselbe Version nach Datum (OPL-0068)', () => {
  expect(version).toMatch(/^20\d\d\.([1-9]|1[0-2])\.(0|[1-9]\d*)$/);
  expect(cargo.match(/^version = "(.+)"$/m)?.[1]).toBe(version);
});
