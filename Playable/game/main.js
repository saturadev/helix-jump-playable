import { Playable, registerTypes } from 'playables';
import 'playables/physics.js';
import { GameTypes } from './index.js';
import { InstallHooks } from './hooks.js';

registerTypes(GameTypes);
InstallHooks(window.__PLAYABLE__.config);
Playable.boot(window.__PLAYABLE__).catch((error) => {
  Playable.errors.push(String(error));
  console.error(error);
});
