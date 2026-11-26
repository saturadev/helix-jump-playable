# Helix Jump

A Unity 3D Helix Jump clone turned into a playable ad: one HTML file of 266 KB with the real game logic, 3D rendering and physics, and no Unity runtime inside.

**Play it:** https://saturaspace.com/play/helix-jump/ (or open [`dist/helix-jump.html`](dist/helix-jump.html) in any browser)

<img src="docs/screenshot.png" alt="Helix Jump playable" width="320">

## Based on

[DrinkingWater64/Helix-jump-clone](https://github.com/DrinkingWater64/Helix-jump-clone) by drinkingWater, MIT licensed. Its full git history is kept in this repository. The game logic is the original: three C# scripts, none of them changed.

## What changed

- **Unity 6.** The project is upgraded from Unity 2022.1 to Unity 6000.3. Unused packages (Visual Scripting, Timeline, TextMeshPro, Collab and others) are removed.
- **Input System.** Active Input Handling is set to the Input System package and the scene's `StandaloneInputModule` is replaced by `InputSystemUIInputModule`. The game reads its drag through `IBeginDragHandler`, `IDragHandler` and `IEndDragHandler`, so no script had to change.
- **Ad layer.** In the playable only: a hint, a CTA button, and an end card when the ball hits a danger piece or reaches the end. The scene's world space background canvas is switched off through a config override.

## How it was made

With the `playables` plugin of [Satura Space](https://github.com/saturadev/satura-space) 3.4 ([guide](https://github.com/saturadev/satura-space/blob/v3.4.0/plugins/playables/agent.md)):

1. **Export.** The editor exports the scene, the ring prefab, meshes, materials and a still of the skybox as the backdrop.
2. **JS twins.** `BallControll.cs`, `CameraControl.cs` and `ScreenControl.cs` each have a JavaScript twin in `Playable/game/` with the same class, method and field names, written 1:1. There is no transpiler. The runtime's optional 3D and physics modules handle meshes, colliders and the ball's `Rigidbody`.
3. **Pack.** Runtime, game code and assets go into one HTML file, with meshes decimated and quantized.
4. **Verify.** Seeded input scripts in `Playable/verify/` are played in Unity and in the HTML with the same input, and the state (ball position and velocity, tower rotation, camera) is compared after every step. `main.json` (drags and taps): 60 of 60 states equal. `fall.json` (the ball bouncing on its own): 102 of 102.
5. **Ad networks.** One variant each for AppLovin, Unity Ads, ironSource, Mintegral, Google Ads, Meta and TikTok, all passing the plugin's checks.

Details of the translation are in [`Playable/game/MAPPING.md`](Playable/game/MAPPING.md).

## Rebuild it

1. Open the project in Unity 6000.3 from Satura Space 3.4 or later. The app adds its engine package to the project on its own.
2. Run `playables.export`, then `playables.pack`. The HTML lands in `Playable/out/helix-jump.html`.
3. Run `playables.verify` with `verify/main.json` or `verify/fall.json` to compare it with Unity. `node Playable/verify/make.mjs` regenerates the scripts.
4. Optionally run `playables.networks` for the seven ad network variants.

## Layout

```
Assets/              the Unity game (scene, scripts, ring prefab, materials, helix mesh)
Packages/            Unity package manifest
ProjectSettings/     Unity project settings
Playable/
  playable.json      playable config: scene, overrides, CTA, end card, mesh and texture reduction, networks
  game/              JS twins of the C# scripts, hooks.js (ad wiring), main.js, MAPPING.md
  verify/            seeded verify scripts and make.mjs that writes them
dist/                the built playable
RepoMedia/           media from the original repository
```

## Licence

MIT, see [`LICENSE`](LICENSE): the original copyright of drinkingWater and the copyright for the new work.

## Links

- More playables: https://saturaspace.com/playables
- Satura Space: https://github.com/saturadev/satura-space
- Agent Match, a 2D match-3 playable made the same way: https://github.com/saturadev/agent-match-playable
