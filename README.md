# GARAGE X — 3D Mechanic Simulator

Stage 1 Android APK starter project.

## Requirements
- Android Studio/Gradle 8.9 + JDK 17 for local builds, or GitHub Actions.
- Internet connection on first launch: Three.js and Google Fonts are loaded from CDNs.

## Build with GitHub Actions
1. Create a GitHub repository named `GARAGE-X`.
2. Upload/push this project to the `main` branch.
3. Open **Actions** → **Build GARAGE X APK**.
4. Download the `GARAGE-X-v1.0` artifact from a successful run.
5. Extract the artifact and install `app-debug.apk`.

## Build locally
```bash
gradle assembleDebug
```

APK output:
`app/build/outputs/apk/debug/app-debug.apk`

## Stage 1 included
- Landscape Android activity, immersive display.
- 3D garage environment and workbench.
- Touch drag camera rotation and pinch zoom.
- Prototype engine with separately named/selectable mesh parts.
- Initial UI navigation.

## Important prototype note
The engine is currently a procedural placeholder made from simple 3D geometry. It is not yet a mechanically accurate engine or a true exploded assembly system. Stage 2 will replace it with a detailed, separated GLB model and add component placement/assembly logic. Performance and rendering must be tested on the target Android device.
