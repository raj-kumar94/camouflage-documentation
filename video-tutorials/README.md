# Camouflage — Tutorial Videos (draft cuts)

Five auto-generated tutorial videos: one master walkthrough and four feature shorts.
Open `player.html` in a browser to watch all five, or play the MP4s directly.

| File | Topic | Runtime |
| --- | --- | --- |
| `master.mp4` | Meet Camouflage (full walkthrough) | ~1:45 |
| `01-hide-sold-out.mp4` | Hide sold-out variants | ~0:55 |
| `02-hide-specific.mp4` | Hide specific variants & rules | ~1:00 |
| `03-schedule-hide.mp4` | Schedule hide | ~0:55 |
| `04-native-publishing.mp4` | Native publishing | ~1:00 |

## Status / how these were made

- **Visuals** are high-fidelity animated recreations of the live admin (Setup, Hide
  specific variants, Schedule hide, Publishing) — real cursor motion, checkboxes
  ticking, the bulk bar appearing, swatches disappearing.
- **Narration** is currently macOS text-to-speech (**draft quality**). To finish,
  render each script block in ElevenLabs and drop the files into the build's
  `el_audio/` folder — the pipeline re-muxes with no re-animation. Scripts + the exact
  ElevenLabs voice/settings live in the **Video Production Kit** artifact.
- **Music** is a subtle generated ambient bed, ducked under the voice.

## ⚠️ Before publishing

These MP4s are binaries (~30 MB total). GitBook publishes `main` live on push. Consider
hosting the finals on YouTube/Vimeo and **embedding** them in the docs rather than
committing the binaries — or keep this folder out of the published build. Nothing here
is committed yet; review first.
