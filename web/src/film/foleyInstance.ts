import { Foley } from './sound';

/** One shared foley engine for the page (the sound toggle and the film loop both use it). */
export const foley = new Foley();
