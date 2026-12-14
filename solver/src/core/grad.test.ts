import { describe, expect, it } from 'vitest';
import { ermittleGrad } from './grad';
import { parse } from './spielfeld';

describe('ermittleGrad', () => {
  it.each([
    ['leicht', '3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4'],
    ['schwierig', '926851347..72436.9.43679.25439586271765412938281937564.7239.4.63981647526.472..93'], // BUG+1
    [null, '8..........36......7..9.2...5...7.......457.....1...3...1....68..85...1..9....4..'],
  ])('%s', (grad, raetsel) => {
    expect(ermittleGrad(parse(raetsel))).toBe(grad);
  });
});
