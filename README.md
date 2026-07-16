# KPomo
<img width="auto" height="600" alt="image" src="https://github.com/user-attachments/assets/0422d226-58ab-48d8-ae23-8f1d3766347a" />
<br /><br />
<a href="https://ko-fi.com/kurizu" target="_blank">
   <img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support me on Ko-fi" />
</a>
<br /><br />
KPomo is a simple Pomodoro focus timer designed for jailbroken Kindle devices.

## Overview

- Configurable work and break sessions
- Direct selection of the next Work or Break session
- Start, pause, reset controls
- Simple countdown display tuned for Kindle screen size
- No external dependencies: just HTML, CSS and vanilla JavaScript
- Installs as a Kindle booklet using the same packaging pattern as [KWordle](https://github.com/crizmo/KWordle)

## How to Install

**Note:** If you have an older Kindle (5.6.1.1), download the zip with `-legacy` in its name.

1. Download the latest release from this repository (or build it yourself).
2. Connect your Kindle to your computer via USB.
3. Copy the entire `kpomo` folder and `kpomo.sh` file into the **Documents** folder
   of your Kindle.
4. Safely eject your Kindle.
5. On the device open the **KPomo** booklet to start the timer.
6. Optional: adjust **Settings → Device Options → Sleep Timer** so the Kindle
   remains awake for the desired session length.

Avoid disabling the screensaver permanently unless you understand the battery
impact. On some firmware versions, doing so may also prevent cover sleep.

## Usage

1. Select **Work** or **Break** while the timer is idle.
2. Adjust the Work and Break durations with the `-` and `+` controls.
3. Tap **Start** to begin the selected session.
4. When the timer ends, a notification is shown and the next session type is
   selected automatically.
5. Use **Pause** to pause the countdown or **Reset** to return to the current
   session length.

## Development

The application is a static Web Application Framework (WAF) project:

- `kpomo/main.js` contains timer and UI logic.
- `kpomo/main.css` contains the Kindle-friendly monochrome layout.
- `kpomo/index.html` contains the application structure and Kindle chrome
  integration.
- `kpomo/config.xml` is the Mesquite application manifest and the single source
  for the version shown in the footer.
- `kpomo.sh` installs, registers, and launches the application on the Kindle.

There is no build step. Start a local development server from the repository
root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/kpomo/`.

The timer and layout can be tested in a desktop browser. Kindle chrome,
touch behavior, sleep/background behavior, and e-ink rendering must still be
verified on a compatible jailbroken Kindle. Keep application JavaScript
compatible with old WebKit/Safari 5 syntax; use ES5 functions and `var`.
