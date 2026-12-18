import { bewerte } from '../core/grad';
import type { Spielfeld } from '../core/spielfeld';

onmessage = (e: MessageEvent<Spielfeld>) => postMessage(bewerte(e.data));
