import { writeFileSync } from 'node:fs';

const probes = [
  { type: 'UnityEngine.Rigidbody', members: ['position', 'linearVelocity'] },
  { type: 'BallControll', members: ['_canJump'] },
  { type: 'ScreenControl', members: ['transform.eulerAngles', '_rotationVelocity', '_dragged'] },
  { type: 'UnityEngine.Camera', members: ['pixelWidth', 'pixelHeight', 'transform.position'] },
];
const wait = (frames) => ({ kind: 'wait', frames });
const waits = (count, frames) => Array.from({ length: count }, () => wait(frames));
const drag = (from, to, frames) => ({ kind: 'drag', from, to, frames });

const main = [
  ...waits(3, 10),
  { kind: 'tap', from: [-0.2, 6.8, -0.24] },
  ...waits(2, 10),
  drag([-0.2, 6.8, -0.24], [6.92, 6.8, -0.24], 30),
  ...waits(3, 10),
  drag([-0.2, 6.8, -0.24], [6.92, 6.8, -0.24], 30),
  ...waits(14, 10),
  drag([-0.2, 1.6, -0.24], [-3.32, 1.6, -0.24], 14),
  ...waits(14, 10),
  { kind: 'hold', from: [0.2, -3.4, -0.24], frames: 12 },
  drag([-0.2, -3.4, -0.24], [2.77, -3.4, -0.24], 14),
  ...waits(16, 10),
];

const script = (steps, screen) => ({ screen, settleMax: 1, finalWait: 30, deadline: 300, probes, runs: [{ scene: 'SampleScene', seed: 1, steps }] });
const unityScreen = [1920, 1080];
const pageHeight = 960;
const portrait = main.map((step) => (step.kind === 'drag' ? { ...step, to: [step.from[0] + ((step.to[0] - step.from[0]) * unityScreen[1]) / pageHeight, step.to[1], step.to[2]] } : step));
const write = (name, value) => writeFileSync(new URL('./' + name, import.meta.url), JSON.stringify(value, null, 1) + '\n');
write('main.json', script(main, unityScreen));
write('fall.json', script(waits(100, 1), unityScreen));
write('preview.json', script(portrait));
