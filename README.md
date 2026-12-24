# Sky Pointer

The Gwaltney Sky Pointer app and the pointer's software.

- `index.html`, `sw.js`, `manifest.json`, icons: the app at https://juge88.github.io/sky
- `fw/`: pointer updates. `fw/latest.json` names the newest one; the app's Setup > Software > Check for updates installs it.
- `source/firmware/ISS_Pointer/`: the ESP32 sketch (ESP32 core 3.3.12, ESP32 Dev Module, Minimal SPIFFS).
- `source/app/`: the app's parts; `build_page.py` joins them into `index.html`.
- `source/tools/`: the command-line build used to make updates without the Arduino IDE.

This repo is public, so nothing personal is kept here: no passwords, link codes, names, photos, addresses or home locations. Those live only inside the pointer and on the phones linked to it.
