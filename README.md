# #60 Pomodoro Timer — Beginner

## What it does
Classic 25/5 Pomodoro timer with a long break after every 4 focus sessions.

## Features
- Start / pause / reset / skip phase, session counter
- Custom focus, break and long-break durations
- Task label shown during the session
- WebAudio chime at phase change (no audio file needed)
- Completed sessions and focus minutes saved in localStorage

## How to run
Open `index.html` by double-clicking it. Works offline via `file://`.

## Tech
Single HTML file, inline CSS/JavaScript, Web Audio API.

## Honest limitations
- Browsers may throttle timers in background tabs, so the countdown can drift if the tab is hidden for long.
- Chime needs a user interaction first in some browsers (press Start).

Built by MITHAIGHAR TOUFIQ
