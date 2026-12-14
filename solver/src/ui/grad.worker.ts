import { ermittleGrad } from '../core/grad';
import type { Spielfeld } from '../core/spielfeld';

onmessage = (e: MessageEvent<Spielfeld>) => postMessage(ermittleGrad(e.data));
