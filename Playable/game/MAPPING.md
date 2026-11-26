# C# to JS mapping

| C# file | JS file | Anything beyond the standard rules |
|---|---|---|
| `Assets/Scripts/BallControll.cs` | `game/BallControll.js` | none. `OnCollisionEnter` is called by the runtime's `Rigidbody` step (`playables/physics.js`) |
| `Assets/Scripts/CameraControl.cs` | `game/CameraControl.js` | none |
| `Assets/Scripts/ScreenControl.cs` | `game/ScreenControl.js` | `Space.Self` is the runtime's `Space` object. `eventData.delta` is in canvas pixels, as it is in screen pixels in Unity |

Not translated: nothing, the scene has three scripts.

## Outside the scripts

- `game/main.js` imports `playables/physics.js`: 3D colliders, the `PhysicsRaycaster` on the camera and the `Rigidbody` of the ball.
- `game/hooks.js` wraps `BallControll.OnCollisionEnter`: a live hit on a `danger` piece schedules the lose end card, a hit on an `end` piece the win end card. The game itself only logs these.
- `playable.json` `overrides` switches the `Canvas` object off: it is a world space canvas with one white `Image` 28 units behind the tower, which the runtime would draw as a screen overlay.
- The `TrailRenderer` under the ball is not drawn (not supported).
- The `Cylinder` carries a missing script in the original repository (guid `68eedff1d8c4004458ed4cfe8057825d`, not in the repo or its packages); the export skips it with a warning.

## Changes to the Unity project

- Opened in Unity 6000.3.24f1 (from 2022.1.23f1): `ProjectVersion.txt`, `packages-lock.json`.
- `Packages/manifest.json`: removed `com.unity.toolchain.win-x86_64-linux-x86_64`, `collab-proxy`, `feature.development`, `ide.visualstudio`, `ide.vscode`, `test-framework`, `textmeshpro`, `timeline`, `visualscripting`; added `com.unity.inputsystem` 1.20.1.
- `ProjectSettings.asset`: Active Input Handling set to Input System Package (`activeInputHandler: 1`).
- `Assets/Scenes/SampleScene.unity`: the `StandaloneInputModule` on `EventSystem` replaced by `InputSystemUIInputModule`, because the old module reads `UnityEngine.Input` and throws every frame under the Input System. No C# file was changed: the game takes its input through `IBeginDragHandler`, `IDragHandler` and `IEndDragHandler`.
