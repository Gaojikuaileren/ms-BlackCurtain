# BlackCurtain

**Your monitor goes black. Your AI still sees the screen.**

BlackCurtain is a small Windows app that turns your monitors black while the PC keeps working, so that AI agents, remote desktop apps, recordings and capture cards still get the normal picture.

| When | What it does for you |
|---|---|
| [An AI agent works on your PC](https://blackcurtain.pages.dev/guides/ai-agent-black-screen/) for hours | The desktop stays unlocked, screenshots and clicks work as usual, and the monitor is black |
| [Your project runs all night](https://blackcurtain.pages.dev/guides/overnight-oled/) | The PC stays awake, and your OLED monitor does not light an empty room |
| [You connect from somewhere else](https://blackcurtain.pages.dev/guides/black-screen-while-remote/) with Parsec, Sunlogin or another app | You see everything, and nobody at home reads along |

> **[Get it from the Microsoft Store](https://apps.microsoft.com/detail/9PPH7T2TZB6N)**. You pay once, there is no subscription.
>
> [Website](https://blackcurtain.pages.dev/) · [Manual](https://blackcurtain.pages.dev/docs/) · [Questions and answers](https://blackcurtain.pages.dev/faq/) · [Report a problem](https://github.com/Gaojikuaileren/BlackCurtain/issues)

<img src="docs/panel.png" width="320" alt="The BlackCurtain panel: the button to go black, the keyboard shortcut, three monitors with their choices, the idle timer and the options">

## Use it

1. Start BlackCurtain. A small panel opens above the taskbar, and its icon stays in the tray next to the clock. Click the icon to open the panel again.
2. Press the first button in the panel, or press **Ctrl + Alt + Shift + B** at any time.

For the first three seconds each black monitor shows how to bring the picture back:

<img src="docs/tip.png" width="640" alt="The hint on a black monitor: double-click the mouse, press Ctrl and space, or hold Esc for three seconds">

### Bring the picture back

| What to do | Who can do it |
|---|---|
| **Double-click** the left mouse button | The mouse on the PC |
| **Ctrl + Space** | The keyboard on the PC, if every monitor is black |
| **Your shortcut** again (Ctrl + Alt + Shift + B always works too) | Anyone, also from remote |
| Hold **Esc** for three seconds | Anyone, also from remote |
| **Move the mouse** or press **any key** | The mouse and keyboard on the PC, if it went black by itself |

If nothing reacts, keep holding Esc. After six seconds BlackCurtain is forced to close.

## Icon reference

The interface has no words, only icons, so it is the same in every language. A blue background means that an option is on.

<!-- icons:start (written by site/build.mjs) -->

### The panel: click the tray icon

| Icon | Name | What it does |
|:---:|---|---|
| ![Go black](docs/icons/curtain.png) | **Go black** | Turns the monitors black. While they are black, this button shows the next icon |
| ![Bring the screen back](docs/icons/lit.png) | **Bring the screen back** | Also shown at the top of the hint you see right after going black |
| ![Keyboard shortcut](docs/icons/keys.png) | **Keyboard shortcut** | The keys next to the first button. Click them, then press a new combination that has Ctrl or Alt in it. Esc keeps the old one, Backspace removes it. This icon means that no shortcut is set |
| ![Waiting for your keys](docs/icons/dots.png) | **Waiting for your keys** | Press the new combination now |
| ![Shortcut taken](docs/icons/warn.png) | **Shortcut taken** | Another program already uses this combination. Choose a different one |

### Each monitor has three choices

| Icon | Name | What it does |
|:---:|---|---|
| ![Goes black](docs/icons/moon.png) | **Goes black** | The normal choice for a monitor |
| ![Stays on](docs/icons/sun.png) | **Stays on** | The monitor stays usable while the others are black |
| ![Is a capture card](docs/icons/camera.png) | **Is a capture card** | For capture cards that Windows lists as a monitor. They always keep the picture |
| ![May be disconnected](docs/icons/unplug.png) | **May be disconnected** | Only shown for a monitor that is duplicated with a capture card. Off at first, and orange: the capture card records black too. On: Windows stops sending a picture to this monitor while black, and the card keeps the picture |
| ![Built-in screen](docs/icons/laptop.png) | **Built-in screen** | Marks the screen of a laptop |

### Automatic and other options

| Icon | Name | What it does |
|:---:|---|---|
| ![Go black when idle](docs/icons/timer.png) | **Go black when idle** | Goes black after nobody has used the mouse or keyboard for the time shown next to it |
| ![Less time](docs/icons/minus.png) | **Less time** | The time before it goes black, in minutes |
| ![More time](docs/icons/plus.png) | **More time** | The time before it goes black, in minutes |
| ![Run at sign-in](docs/icons/rocket.png) | **Run at sign-in** | Starts BlackCurtain in the tray when you sign in to Windows. The keyboard shortcut only works while it is in the tray |
| ![Mark for remote viewers](docs/icons/badge.png) | **Mark for remote viewers** | Shows a small mark at the top of the picture that remote viewers get, so they know the monitors are black |
| ![Keep awake while black](docs/icons/cup.png) | **Keep awake while black** | The PC does not go to sleep while the monitors are black. Not used on battery |
| ![Help](docs/icons/help.png) | **Help** | Opens the page on GitHub |
| ![Exit](docs/icons/power.png) | **Exit** | Closes BlackCurtain and brings the screen back |

### On a black monitor, for the first 3 seconds

| Icon | Name | What it does |
|:---:|---|---|
| ![×2: double-click](docs/icons/mouse.png) | **×2: double-click** | Double-click the left mouse button on a black monitor |
| ![Ctrl + Space](docs/icons/space.png) | **Ctrl + Space** | The wide key is the space bar |
| ![Shift](docs/icons/shift.png) | **Shift** | The arrow key, as printed on many keyboards |
| ![Move the mouse](docs/icons/move.png) | **Move the mouse** | Shown when it went black because nobody was there |
| ![Press any key](docs/icons/keys.png) | **Press any key** | Shown when it went black because nobody was there |

### In the picture that remote viewers see

| Icon | Name | What it does |
|:---:|---|---|
| ![The monitors are black](docs/icons/off.png) | **The monitors are black** | People sitting at the PC cannot see this mark |

<!-- icons:end -->

## Good to know

- **It is not a lock.** Anyone at the PC can bring the picture back. Press Win + L to lock Windows.
- **Black is not off.** Black OLED pixels give no light and use less power, but the monitor is not in standby, which uses less still. Many OLED monitors run their pixel refresh in standby, so let yours sleep regularly. An LCD still has its backlight on.
- **Clicks are held back** while the screen is black, so that you cannot click something you do not see. The keyboard is not held back.
- **Goes black by itself** only if you turn it on. It waits while the PC is locked, while a video keeps the display on, and while a program fills the whole screen. Only input at the PC itself counts, so an AI agent or a remote viewer who clicks does not hold it up.
- **It sends nothing.** No network connections, no account, no ads, no telemetry. See the [privacy policy](PRIVACY.md).

### AI agents, remote desktop and recordings

There is nothing to set up for software that captures the screen. Windows leaves the black window out of the capture. Tested with the three capture functions of Windows (desktop duplication, Windows graphics capture, GDI) and with Parsec. Single AI apps and other remote programs should work the same way but have not been tested one by one.

### Monitor and capture card with the same picture

If your monitor and your capture card are set to "Duplicate", a black window would end up in the recording. Mark the card with the camera icon and turn on the plug icon next to the monitor. BlackCurtain then disconnects the monitor while it is black, and reconnects it afterwards. Tested with NVIDIA graphics so far. [More about capture cards](https://blackcurtain.pages.dev/docs/capture-card/)

### If you see a number

| Number | Meaning | What to do |
|:---:|---|---|
| 2 | Windows is too old | You need Windows 10 version 2004 or newer |
| 5 | The ways to bring the screen back could not be prepared, so nothing went black | Restart the PC and try again |
| 6 | The monitors could not be covered, so nothing went black | Restart the PC and try again |
| 10 | No monitor is set to go black | Press the moon for at least one monitor |
| 11 | `BlackCurtain.exe` was not found | Keep both programs in the same folder |

## Requirements

Windows 10 (version 2004 or newer) or Windows 11, 64-bit Intel or AMD.

## Help

Open an [issue](https://github.com/Gaojikuaileren/BlackCurtain/issues) or write to [freeketchup@icloud.com](mailto:freeketchup@icloud.com). Please include your Windows version, your graphics card, how your monitors are connected, and which remote or recording program you use.

---

This repository holds the manual and the [website](https://blackcurtain.pages.dev/). The source code of the app is not public. © 2026 GaojiKuaileren, see [LICENSE](LICENSE).
