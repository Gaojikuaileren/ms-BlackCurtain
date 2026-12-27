/** Every fact and every page of the site. build.mjs turns this into docs/. */

export const SITE = {
  origin: "https://blackcurtain.pages.dev",
  name: "BlackCurtain",
  tagline: "Your monitor goes black. Your AI still sees the screen.",
  updated: "2026-12-27",
  published: "2026-12-22",

  // One sentence that the pages, the search snippet and llms.txt all share.
  boilerplate:
    "BlackCurtain is a small Windows app that turns your monitors black while the PC keeps working, " +
    "so that AI agents, remote desktop apps, recordings and capture cards still get the normal picture.",

  store: "https://apps.microsoft.com/detail/9PPH7T2TZB6N", // the Microsoft Store address; while it is empty the site says "Coming to the Microsoft Store"
  github: "https://github.com/Gaojikuaileren/BlackCurtain",
  email: "freeketchup@icloud.com",
  author: { name: "Shipeng Ouyang", url: "https://github.com/Gaojikuaileren" },
  publisher: "GaojiKuaileren",
  os: "Windows 10 (version 2004 or newer) or Windows 11",

  googleVerification: "3-P0Gggj4h_8FEGWjD8w4hryCDer5nWKGT3ZkISDuso", // the content="…" value Search Console gives for the "HTML tag" method
  indexNowKey: "b7f1c0a94e5d4c2f8a36d1e09b5c7f42", // public by design: proves that whoever submits addresses owns the site
};

export const NAV = [
  { label: "Manual", href: "/docs/", section: "docs" },
  { label: "Guides", href: "/guides/", section: "guides" },
  { label: "FAQ", href: "/faq/", section: "faq" },
];

/* The icon reference. It is shown in the manual on the site and in the README on GitHub. */
export const ICONS = [
  ["The panel: click the tray icon", [
    ["curtain", "Go black", "Turns the monitors black. While they are black, this button shows the next icon"],
    ["lit", "Bring the screen back", "Also shown at the top of the hint you see right after going black"],
    ["keys", "Keyboard shortcut", "The keys next to the first button. Click them, then press a new combination that has Ctrl or Alt in it. Esc keeps the old one, Backspace removes it. This icon means that no shortcut is set"],
    ["dots", "Waiting for your keys", "Press the new combination now"],
    ["warn", "Shortcut taken", "Another program already uses this combination. Choose a different one"],
  ]],
  ["Each monitor has three choices", [
    ["moon", "Goes black", "The normal choice for a monitor"],
    ["sun", "Stays on", "The monitor stays usable while the others are black"],
    ["camera", "Is a capture card", "For capture cards that Windows lists as a monitor. They always keep the picture"],
    ["unplug", "May be disconnected", "Only shown for a monitor that is duplicated with a capture card. Off at first, and orange: the capture card records black too. On: Windows stops sending a picture to this monitor while black, and the card keeps the picture"],
    ["laptop", "Built-in screen", "Marks the screen of a laptop"],
  ]],
  ["Automatic and other options", [
    ["timer", "Go black when idle", "Goes black after nobody has used the mouse or keyboard for the time shown next to it"],
    ["minus", "Less time", "The time before it goes black, in minutes"],
    ["plus", "More time", "The time before it goes black, in minutes"],
    ["rocket", "Run at sign-in", "Starts BlackCurtain in the tray when you sign in to Windows. The keyboard shortcut only works while it is in the tray"],
    ["badge", "Mark for remote viewers", "Shows a small mark at the top of the picture that remote viewers get, so they know the monitors are black"],
    ["cup", "Keep awake while black", "The PC does not go to sleep while the monitors are black. Not used on battery"],
    ["help", "Help", "Opens the page on GitHub"],
    ["power", "Exit", "Closes BlackCurtain and brings the screen back"],
  ]],
  ["On a black monitor, for the first 3 seconds", [
    ["mouse", "×2: double-click", "Double-click the left mouse button on a black monitor"],
    ["space", "Ctrl + Space", "The wide key is the space bar"],
    ["shift", "Shift", "The arrow key, as printed on many keyboards"],
    ["move", "Move the mouse", "Shown when it went black because nobody was there"],
    ["keys", "Press any key", "Shown when it went black because nobody was there"],
  ]],
  ["In the picture that remote viewers see", [
    ["off", "The monitors are black", "People sitting at the PC cannot see this mark"],
  ]],
];

export const DOCS = [
  {
    slug: "getting-started", title: "Getting started", nav: "Getting started",
    description: "How to turn your monitors black with BlackCurtain, what happens in the first three seconds, and how to get the picture back.",
    body: `
BlackCurtain sits in the tray, next to the clock. Its interface has no words, only icons. Each one is explained in the [icon reference](/docs/icons/).

## Go black

1. Start BlackCurtain. A small dark panel opens above the taskbar, and its icon stays in the tray.
2. Press ![Go black](/icons/curtain.png) in the panel, or press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> at any time.

For the first three seconds each black monitor shows how to bring the picture back. After that it is completely black.

![The hint on a black monitor: double-click, Ctrl and space, or hold Esc for three seconds](/tip.png)

## Bring the picture back

Double-click, press <kbd>Ctrl</kbd> + <kbd>Space</kbd>, or press the shortcut again. If nothing reacts, hold <kbd>Esc</kbd> for three seconds. [All the ways back](/docs/bring-the-screen-back/) are listed on their own page.

## Things to know

- The PC keeps running normally. AI agents, builds, renders, downloads and remote sessions carry on.
- While the monitors are black, clicks and the wheel of the PC's own mouse are held back, so that you cannot click something you do not see. The keyboard is not held back: what you type still goes to the open program.
- It is not a lock. Anyone at the PC can bring the picture back. Press <kbd>Win</kbd> + <kbd>L</kbd> if you want to lock the PC.
- To have the shortcut ready after every restart, turn on ![Run at sign-in](/icons/rocket.png) in the panel.
`,
  },
  {
    slug: "icons", title: "Icon reference", nav: "Icon reference",
    description: "Every icon in BlackCurtain and what it does: the tray panel, the monitor choices, the hint on a black monitor and the mark for remote viewers.",
    body: `
BlackCurtain has no text in its interface, so it is the same in every language. Monitor names come from Windows, and key names come from your keyboard layout. A blue background means that an option is on.

![The BlackCurtain panel with three monitors, the idle timer and the options](/panel.png)

{{icons}}

## If you see a number

A message with only a number and a web address means that BlackCurtain could not do its job. The numbers are explained under [settings and error numbers](/docs/settings-file/#error-numbers).
`,
  },
  {
    slug: "bring-the-screen-back", title: "Bring the screen back", nav: "Bring the screen back",
    description: "Every way to leave the black screen: double-click, Ctrl + Space, the shortcut, holding Esc, and what to do if a monitor stays dark.",
    body: `
:::key
Double-click the left mouse button, or press <kbd>Ctrl</kbd> + <kbd>Space</kbd>. If that does nothing, hold <kbd>Esc</kbd> for three seconds.
:::

| What to do | Who can do it |
|---|---|
| Double-click the left mouse button | The mouse on the PC |
| Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> | The keyboard on the PC, if every monitor is black |
| Press your shortcut (<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> unless you changed it) | Anyone, also from remote |
| Hold <kbd>Esc</kbd> for three seconds | Anyone, also from remote |
| Move the mouse or press any key | The mouse and keyboard on the PC, if it went black by itself |

<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> always brings the screen back, even if you chose another shortcut.

If some monitors stay on, <kbd>Ctrl</kbd> + <kbd>Space</kbd> is left alone so that you can type normally. Double-click a black monitor or use the shortcut instead.

## If it does not react

- Keep holding <kbd>Esc</kbd>. After six seconds BlackCurtain is forced to close, even if it has stopped responding.
- A window that runs as administrator, such as Task Manager, may keep the mouse and keyboard to itself while it is in front. The shortcut still works then.
- If a monitor says "no signal" after you came back, press its power button once. It may still be waking up.
- If the PC lost power while a monitor was disconnected, start BlackCurtain once and bring the screen back. It reconnects the monitor.
`,
  },
  {
    slug: "remote-viewing", title: "AI agents, remote desktop and screen capture", nav: "AI, remote, capture",
    description: "Why AI agents, remote desktop apps and recordings still see the normal picture while the monitors are black, and how their clicks are told apart from yours.",
    body: `
:::key
AI agents and remote viewers see and control the PC as usual. Only the monitors are black. There is nothing to set up for software that captures the screen.
:::

BlackCurtain covers each monitor with a black window that Windows leaves out of every screen capture. Windows calls this [WDA_EXCLUDEFROMCAPTURE](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowdisplayaffinity), and it exists since Windows 10 version 2004. The people at the PC see black. A program that captures the screen gets the picture underneath.

This has been checked with the three functions that Windows offers for screen captures (desktop duplication, Windows graphics capture and GDI) and with Parsec. Other programs that capture the screen in software should behave the same way, because the black window is left out by Windows and not by the program. If one of them shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

## Clicks from an agent or from remote

Clicks from an AI agent or a remote viewer go through to the programs, and they do not end the black screen by accident. BlackCurtain does not look at names of programs. It looks at where the input comes from:

| The clicks come from | What you need to do |
|---|---|
| An AI agent or a remote app that sends the clicks itself | Nothing |
| Software with a virtual mouse or keyboard | Nothing. The device that moved last counts, so touching the real mouse switches back |
| A real USB device, such as a network KVM | Add the device to the [settings file](/docs/settings-file/) |

To bring the picture back from remote, press the shortcut or hold <kbd>Esc</kbd> for three seconds.

## The mark in the picture

A small ![The monitors are black](/icons/off.png) at the top of the remote picture says that the monitors are black. It is also in the screenshots of an AI agent. People at the PC cannot see it. You can turn it off with ![Mark for remote viewers](/icons/badge.png) in the panel.

## Microsoft Remote Desktop

The Remote Desktop built into Windows locks the PC you connect to, so its monitors already show the lock screen. You do not need BlackCurtain for that.
`,
  },
  {
    slug: "capture-card", title: "Monitor and capture card with the same picture", nav: "Capture cards",
    description: "When a monitor is duplicated with a capture card, a black window would be recorded too. BlackCurtain can disconnect the monitor for that time instead.",
    body: `
:::key
If your monitor and your capture card are set to "Duplicate", BlackCurtain can turn the monitor off instead of covering it. The capture card then keeps its picture. You switch this on once.
:::

A capture card records exactly what the graphics card sends out. If a monitor shows the same picture, covering that picture with black would also turn the recording black. So BlackCurtain can ask Windows to stop sending a picture to that monitor for a while, and leaves the capture card connected. The monitor says "no signal" or goes to standby. When you come back, it is connected again.

## Set it up

1. Open the panel from the tray.
2. Find the capture card in the list of monitors and press ![Is a capture card](/icons/camera.png). Cards with UGREEN in their name are recognised without this.
3. The monitor that shares its picture now has an extra button, ![May be disconnected](/icons/unplug.png). Press it, so that its background turns blue. It is off at first, because it changes your display setup for a while.

## What to expect

- You first see the hint for three seconds. Then the monitor turns off.
- Your saved display settings in Windows are not changed.
- Some monitors come back by themselves while they are in standby. BlackCurtain disconnects them again. If that happens more than three times in ten minutes, it covers the monitor with black instead, and the capture card then records black until you come back.
- Programs that capture the screen may need a moment to pick the picture up again when the monitor is disconnected or comes back.
- If BlackCurtain is closed by force, a second process with the same name reconnects the monitor. That is why Task Manager lists it twice.

This has been tested with an NVIDIA graphics card. It uses standard Windows functions, so AMD and Intel should work too, but that has not been tested yet.

If you would rather not have the monitor disconnected, leave the button off and set the capture card to "Extend" in the Windows display settings. The two then have separate pictures.
`,
  },
  {
    slug: "automatic", title: "Go black when nobody is there", nav: "Automatic",
    description: "Let BlackCurtain turn the monitors black when nobody has used the mouse or keyboard at the PC for a few minutes, even while an AI agent works on it.",
    body: `
:::key
Turn on ![Go black when idle](/icons/timer.png) in the panel and choose the minutes with − and +. A mouse movement or any key brings the picture back.
:::

This is off until you turn it on.

## Whose input counts

Only the mouse, keyboard, touchpad and touchscreen at the PC count. Clicks and typing from an AI agent or a remote viewer do not start the minutes again, so the monitors go black while the agent works. Input that BlackCurtain cannot place counts as yours.

If you only watch the agent and touch nothing, the monitors go black as well. Move the mouse to get the picture back.

## When it waits

BlackCurtain does not go black by itself while

- the PC is locked,
- a program keeps the display on, as most video players do while a video plays. If the monitors never go black by themselves, an app may be doing this. Use the shortcut then,
- a program fills the whole screen, for example a game or a remote desktop window,
- you are signed in to this PC through Microsoft Remote Desktop. The monitors show the lock screen then.

## Coming back

Only input at the PC brings the picture back from an automatic black screen. An AI agent or someone who works on the PC from remote does not light up your room.

## Sleep and standby

While ![Keep awake while black](/icons/cup.png) is on, the PC does not go to sleep after it went black, unless it runs on battery. Choose fewer minutes than Windows waits before it sleeps, or the PC is asleep before BlackCurtain gets its turn.

Windows may still switch the monitors off after the time you set there, which saves more power. As soon as an AI agent or a remote viewer uses the PC, BlackCurtain keeps them on, so that the picture is not lost. A black screen that you started yourself always keeps them on.
`,
  },
  {
    slug: "settings-file", title: "Settings file, commands and error numbers", nav: "Settings and errors",
    description: "Where BlackCurtain keeps its settings, the options that are not in the panel, the command line, and what the error numbers mean.",
    body: `
Changes in the panel are saved at once and used the next time the screen goes black. They are kept in one text file:

\`\`\`
%LOCALAPPDATA%\\BlackCurtain\\settings.ini
\`\`\`

The Microsoft Store version has its own copy, which Windows removes when you uninstall BlackCurtain. Look for it in the folder that starts with \`GaojiKuaileren.BlackCurtain\` inside \`%LOCALAPPDATA%\\Packages\`, under \`LocalCache\\Local\\BlackCurtain\`.

## Options that are not in the panel

\`\`\`ini
[screen]
; Monitors with one of these words in their name count as capture cards,
; unless you chose something else in the panel. Separate words with commas.
capture=UGREEN

[remote]
; USB devices that belong to a remote control, for example a network KVM.
; Their clicks pass through while the screen is black.
devices=VID_1234&PID_5678
\`\`\`

You find the VID and PID of a device in Device Manager: open its properties, choose Details, then Hardware Ids.

## Command line

| Command | What it does |
|---|---|
| \`BlackCurtain.exe\` | Goes black. Nothing happens if it is black already |
| \`BlackCurtain.exe --restore\` | Reconnects a monitor that was left disconnected |
| \`BlackCurtainTray.exe\` | Opens the panel |

## Error numbers

| Number | Meaning | What to do |
|---|---|---|
| 2 | Windows is too old | You need Windows 10 version 2004 or newer. On older versions a remote viewer would only see black |
| 5 | The ways to bring the screen back could not be prepared, so nothing went black | Restart the PC and try again |
| 6 | The monitors could not be covered, so nothing went black | Restart the PC and try again |
| 10 | No monitor is set to go black | Open the panel and press the moon for at least one monitor |
| 11 | \`BlackCurtain.exe\` was not found | Keep \`BlackCurtain.exe\` and \`BlackCurtainTray.exe\` in the same folder |
`,
  },
  {
    slug: "limits", title: "What BlackCurtain does not do", nav: "Limits",
    description: "BlackCurtain is not a lock, not a monitor power switch and not a cure for burn-in. An honest list of its limits.",
    body: `
- **It is not a lock.** Anyone at the PC can bring the picture back with a double-click. Lock Windows if you need protection.
- **It does not switch the monitor off.** The monitor stays on and shows black. An OLED panel gives no light then, but its electronics keep using power. An LCD still has its backlight on. The exception is a monitor that is [duplicated with a capture card](/docs/capture-card/).
- **It does not replace the care functions of an OLED monitor.** Many OLED monitors run their pixel refresh in standby. A monitor that shows black is not in standby, so let it sleep regularly. More in the guide on [black screens and burn-in](/guides/oled-black-screen/).
- **It does not repair burn-in** that is already there.
- **It does not hide anything from people with access to the PC.** It only stops the monitors from showing the picture.
- **The sound keeps playing.** Mute the PC if you do not want that.
- **It needs Windows 10 version 2004 or newer.** Older versions cannot leave a window out of screen captures.

## Not tested yet

- Disconnecting a monitor on AMD and Intel graphics
- Single AI apps. Only the capture functions of Windows that such apps use have been tested
- Remote programs other than Parsec, for example Sunlogin
- The automatic mode with a touchpad or a touchscreen
- Windows on ARM
`,
  },
];

export const GUIDES = [
  {
    slug: "ai-agent-black-screen",
    title: "Let an AI agent use your PC while the monitor is black",
    description: "An AI agent that works with screenshots and clicks needs an unlocked desktop. How to keep the monitor dark for those hours without getting in its way.",
    body: `
:::key
Do not lock the PC. Cover the monitor with a black window that Windows leaves out of screen captures. The agent still gets normal screenshots, its clicks still arrive, and the monitor is black. BlackCurtain does this with one shortcut.
:::

An agent that uses your desktop looks at screenshots, moves the mouse and types. A large task can take hours. You do not have to watch all of it, but the desktop has to stay open for that time, and the monitor shows it to an empty room.

## Why the usual ways get in the way

The makers of these agents ask for a desktop that is awake and unlocked. OpenAI writes that for Windows tasks that go on while you step away, you should [keep the device unlocked](https://learn.chatgpt.com/docs/computer-use). Anthropic writes that for Claude [your desktop must be active](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) and the computer awake.

| Way | Monitor | Can the agent go on? | Watch out for |
|---|---|---|---|
| Leave everything on | Lit for hours | Yes | An OLED monitor wears, and anyone in the room can read along |
| Lock Windows | Lock screen | No | The agent cannot reach the desktop |
| Let Windows switch the display off | Standby at first | Not reliably | Windows counts the agent's clicks as activity, so the display stays on or wakes up again |
| Press the monitor's power button | Off | Often | Many monitors disappear from Windows when they are off. Windows then moves windows around, which can confuse the agent |
| Run the agent in a virtual machine | Whatever you like | Yes | It works in the virtual machine and not on your own desktop with your programs |
| BlackCurtain | Black | Yes | It is not a lock, and the monitor stays on |

## With BlackCurtain

1. Give the agent its task.
2. Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>. The monitors go black, and the PC stays awake.
3. Leave. When you are back, double-click, and you see where the agent is.

Your own mouse clicks are held back while the monitors are black, so you cannot click into the agent's work by accident. The agent's clicks are not held back.

## Good to know

- **If you forget the shortcut,** the [automatic mode](/docs/automatic/) can do it. It goes by the mouse and keyboard at the PC, so the agent's clicks do not hold it up.
- **Leave ![Keep awake while black](/icons/cup.png) on,** so that Windows does not go to sleep in the middle of a task. It is on by default and does nothing on battery.
- **The agent sees a small mark** at the top of the picture. If it covers something that the agent needs, turn it off with ![Mark for remote viewers](/icons/badge.png).
- **The PC is unlocked.** Anyone who sits down at it can bring the picture back. Use this in a place where that is fine.
- **Not every agent needs it.** One that works only in a terminal or in a browser without a window does not need the picture. Then let Windows switch the display off.

## What has been tested

The three functions that Windows offers for screen captures (desktop duplication, Windows graphics capture and GDI) returned the same picture with and without the black screen, and clicks sent by a program arrived. Single AI apps have not been tested one by one yet. If one of them sees black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).
`,
  },
  {
    slug: "overnight-oled",
    title: "Run a project overnight without leaving an OLED monitor lit",
    description: "Builds, renders and long tests run until morning, and the monitor does not have to. When a black screen is right, when standby is better, and what each one uses.",
    body: `
:::key
Press one shortcut before you go to bed. The monitors are black, the PC stays awake and the job goes on. If nothing has to see the screen during the night, standby saves more power. If a test, an agent or a remote session does, use the black screen.
:::

You start a build, a render, a training run or a long test in the evening. The PC has to work until morning. The monitor would show the same windows for eight hours, which is what wears an OLED panel: the same bright shapes in the same place.

## Which one for tonight?

| Your night | Best choice |
|---|---|
| The job runs in the background, and nothing looks at the screen | Let Windows switch the display off after a few minutes, but not the PC |
| Tests click through a program or compare screenshots | Black screen |
| An [AI agent](/guides/ai-agent-black-screen/) works on the desktop | Black screen |
| You want to check from bed with your phone or laptop | Black screen. The [remote picture](/guides/black-screen-while-remote/) stays normal |
| A capture card records | Black screen. The [monitor can be disconnected](/docs/capture-card/) for that time |
| Your windows are in a mess every time the monitor was off | Black screen. The monitor stays connected, so Windows does not move them |

## What it saves

A black OLED pixel gives no light, so it does not wear and needs almost no power. The electronics of the monitor keep running. Hardware Busters [measured a 27-inch QD-OLED monitor](https://hwbusters.com/monitors/asrock-taichi-tco27qxa-500hz-qd-oled-monitor-review/7/) like this:

| Picture | Power |
|---|---|
| All white, at 200 cd/m² | 65 W |
| Half grey, at 200 cd/m² | 37 W |
| All black | 28 W |
| Standby | Less than 1 W |

So black saves part of the power, and standby saves nearly all of it. Your monitor will have other numbers. An LCD keeps its backlight on, so there a black picture saves hardly anything.

## The evening routine

1. Start the job.
2. Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>. The black screen keeps the PC awake as long as ![Keep awake while black](/icons/cup.png) is on, which it is by default. A laptop has to be plugged in.
3. In the morning, double-click.
4. Let the monitor go to standby at some point during the day. Many OLED monitors run their [pixel refresh](/guides/oled-black-screen/) only then.

The [automatic mode](/docs/automatic/) works for this as well and keeps the PC awake too. After it, Windows may also switch the monitors off as you set it, so they reach standby in the same night.
`,
  },
  {
    slug: "black-screen-while-remote",
    title: "How to keep your monitor black while you use the PC from remote",
    description: "Four ways to stop your monitor from showing what you do in a remote session, what each one breaks, and which one fits.",
    body: `
:::key
Switching the monitor off by its power button works for some setups, but it can take the display away from the remote program. A black window that Windows leaves out of screen captures avoids that: the monitor is black, and the remote picture stays as it is. BlackCurtain does this, whichever remote desktop app you use.
:::

When you connect to your own PC with an app like Parsec or Sunlogin (向日葵), the monitor at home usually shows everything you do. That is unwanted if other people are in the room, and it is wasted light and wear if nobody is.

## The options

| Way | Monitor at home | Remote picture | Watch out for |
|---|---|---|---|
| Press the monitor's power button | Off | Often fine | Many monitors disappear from Windows when they are off. Windows then moves windows around, and with a single monitor the remote program may have nothing left to show |
| Privacy mode of the remote app | Off or blank | Fine | It differs from app to app. Parsec has a [Privacy Mode](https://support.parsec.app/hc/en-us/articles/32361381211284-Privacy-Mode) for Teams and Warp customers, which needs a virtual display on Windows. Sunlogin has a [privacy screen](https://service.oray.com/question/6011.html) that can be all black |
| Microsoft Remote Desktop | Lock screen | Fine | Windows Home cannot be the PC you connect to |
| A black window that is left out of captures | Black | Fine | The monitor stays on. It is not a lock |

## With BlackCurtain

1. Start BlackCurtain on the PC you connect to.
2. Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>. You can do this at the PC before you leave or from the remote session.
3. Work as usual. A small mark at the top of the remote picture tells you that the monitors are black.
4. When you are done, press the same keys again, or hold <kbd>Esc</kbd> for three seconds.

The black screen does not belong to a session. It stays when you disconnect, when you change to another app, and when an [AI agent](/guides/ai-agent-black-screen/) carries on after you.

If you forget step 2, the [automatic mode](/docs/automatic/) can do it later. What you do from remote does not hold it up.

## Does it work with my app?

It has been tested with Parsec. Other apps that capture the screen in software, such as Sunlogin, should behave the same way, because Windows leaves the black window out and the app does not have to do anything. If yours shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

## Is this private?

It stops people from reading along on the monitor. It does not stop someone from sitting down and double-clicking, which brings the picture back. If that matters, use a tool that locks the PC.
`,
  },
  {
    slug: "oled-black-screen",
    title: "Does a black screen protect an OLED monitor from burn-in?",
    description: "Black OLED pixels give no light, so they do not wear while black. But a black picture is not standby, and standby is when many monitors run their pixel refresh.",
    body: `
:::key
Yes, for the time it is black. Burn-in comes from pixels that give light for many hours, and a black OLED pixel is switched off. But black is not the same as standby. Many OLED monitors run their own refresh cycle only in standby, so they still need regular breaks.
:::

## Why black helps

Each pixel of an OLED screen makes its own light and slowly loses brightness as it does. Things that stay in one place, like a taskbar or a game's health bar, wear their pixels faster than the rest. When the difference becomes visible, that is burn-in. A black pixel is off and does not wear.

On an LCD the backlight stays on behind a black picture. LCDs do not burn in like OLEDs, so there is little to protect.

## Why black is not enough

OLED monitors have a refresh function that evens out the pixels. The [Philips care guide for QD-OLED monitors](https://www.documents.philips.com/assets/20250603/90c03cc97dba48ed8432b2f1009ca50b.pdf), for example, suggests it after 4 hours of use in total, and starts it by itself after 16 hours or after 15 minutes in standby. Corsair recommends a cycle [at least every 8 hours of use](https://help.corsair.com/hc/en-us/articles/16905039211277-XENEON-FLEX-Preventing-OLED-Burn-in-Understanding-Pixel-Refresh-on-Xeneon-Flex) for the Xeneon Flex. The times differ, so check the manual of yours.

A monitor that shows a black window still receives a picture. It does not go to standby, so a refresh that waits for standby does not start.

## A sensible routine

- **An AI agent, a remote session or a recording needs the picture:** use a black screen.
- **Done for the day:** let the monitor go to standby and leave it connected to power, so that it can run its refresh.
- **All the time:** hide the taskbar automatically, use a dark theme and avoid full brightness for things that never move.

BlackCurtain covers the first case. It is made for the time when something else still needs the picture, such as an AI agent, a remote session or a capture card, and you do not. If nobody needs the picture, simply let Windows switch the monitor off.
`,
  },
  {
    slug: "black-screen-or-monitor-off",
    title: "Black screen, screensaver, sleep or monitor off: which one?",
    description: "What each way of darkening a Windows PC does to the monitor, running programs, AI screenshots, remote sessions and capture cards, in one table.",
    body: `
:::key
If nothing needs the picture, let Windows switch the monitor off. If an AI agent, a remote session or a recording still needs it, use a black screen that is left out of the capture.
:::

| | Monitor | Programs keep running | AI screenshots, remote apps, recordings | Capture card on the same picture |
|---|---|---|---|---|
| **Sleep** | Standby | No | Stop | No picture |
| **Windows switches the display off** | Standby | Yes | May stop until something wakes the display | No picture |
| **Monitor's power button** | Off | Yes | Fine, or no picture if Windows loses the monitor | Usually fine |
| **Screensaver** | Shows the screensaver | Yes | Show the screensaver too | Shows the screensaver |
| **An ordinary black window or picture** | Black | Yes | Show black too | Black |
| **BlackCurtain** | Black | Yes | Show the normal picture | Normal picture, if you let it [disconnect the monitor](/docs/capture-card/) for that time |

## In practice

- **An AI agent uses your desktop:** see [how to let it work while the monitor is black](/guides/ai-agent-black-screen/).
- **A job runs overnight:** see [overnight without a lit monitor](/guides/overnight-oled/).
- **You leave the PC and nothing has to be seen:** set a short time for switching off the display in the Windows power settings.
- **You work from remote:** see [how to keep the monitor black while you use the PC from remote](/guides/black-screen-while-remote/).
- **You have an OLED monitor:** see [whether a black screen protects it](/guides/oled-black-screen/). Short answer: yes, but it still needs standby from time to time.
- **You record with a capture card:** a normal black window would end up in the recording. See [capture cards](/docs/capture-card/).
`,
  },
];

export const FAQ = [
  ["The basics", [
    ["what-is-it", "What is BlackCurtain?", `BlackCurtain is a small Windows app that turns your monitors black while the PC keeps running. AI agents, remote desktop apps, recordings and capture cards still get the normal picture. It is made for people who let an AI agent work on their PC for hours, who run projects overnight, or who use their PC from another place, and who do not want the monitor lit for that.`],
    ["difference-monitor-off", "Why not just switch the monitor off?", `Often you can, and then you do not need BlackCurtain. It helps when something still needs the picture: an AI agent, a remote session, a recording. Many monitors vanish from Windows when they are switched off, windows jump to other screens, and an agent or a remote session can lose its picture. With BlackCurtain the monitor stays connected and is simply black. There is a [comparison of all the ways](/guides/black-screen-or-monitor-off/).`],
    ["languages", "Which languages does it support?", `All of them, because the interface has no words. It uses icons, the monitor names that Windows reports, and the key names of your keyboard. The [icon reference](/docs/icons/) explains each icon in English. Screen readers get English names for the buttons.`],
    ["requirements", "Which versions of Windows does it need?", `Windows 10 version 2004 or newer, or Windows 11, on a 64-bit Intel or AMD PC. Older versions of Windows cannot leave a window out of screen captures, so remote viewers would only see black.`],
    ["where-to-get", "Where can I get it?", `In the [Microsoft Store](https://apps.microsoft.com/detail/9PPH7T2TZB6N). You pay once, there is no subscription. The manual and the place to report problems are on [GitHub](https://github.com/Gaojikuaileren/BlackCurtain).`],
  ]],
  ["AI agents and overnight jobs", [
    ["ai-screenshots", "Can an AI agent still take screenshots while the screen is black?", `Yes. An agent that takes screenshots through Windows gets the normal picture, because Windows leaves the black window out of every screen capture. Its clicks and typing reach the programs as usual. The only addition is a small mark at the top of the picture, and you can turn it off. See [AI agents and a black monitor](/guides/ai-agent-black-screen/).`],
    ["ai-lock", "Why not just lock the PC while the AI works?", `Because an agent that uses your desktop needs it unlocked. OpenAI, for example, [tells Windows users](https://learn.chatgpt.com/docs/computer-use) to keep the device unlocked for tasks that go on while they are away. BlackCurtain leaves the desktop unlocked and only takes the picture off the monitor. It does not protect the PC from someone who sits down at it.`],
    ["ai-which", "Which AI tools does it work with?", `It should work with every tool that captures the screen through Windows. All three functions that Windows offers for this have been tested and return the normal picture. The AI apps themselves have not been tested one by one yet. If one of them sees black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).`],
    ["awake", "Does the PC stay awake all night?", `Yes, as long as the cup icon is on, which is the default, and a laptop is plugged in. It does not matter whether you pressed the shortcut or the screen went black by itself.`],
    ["power", "Does a black screen save electricity?", `On an OLED monitor it saves some, on an LCD hardly any. One [measured QD-OLED monitor](https://hwbusters.com/monitors/asrock-taichi-tco27qxa-500hz-qd-oled-monitor-review/7/) used 65 W for a white picture, 28 W for a black one and less than 1 W in standby. If nothing has to see the screen, standby is the better choice. More in [running a project overnight](/guides/overnight-oled/).`],
  ]],
  ["Remote and recording", [
    ["remote-see", "Can remote viewers still see my screen while it is black?", `Yes. The black window is left out of screen captures by Windows itself, so the remote picture stays normal. They also see a small mark that tells them the monitors are black. You can turn the mark off.`],
    ["parsec", "Does it work with Parsec?", `Yes, it has been tested with Parsec. You see and control the PC as usual while its monitors are black.`],
    ["sunlogin", "Does it work with Sunlogin (向日葵)?", `It should, because Sunlogin captures the screen in software, but it has not been tested yet. Sunlogin also has its own [privacy screen](https://service.oray.com/question/6011.html), which can be all black during a session. BlackCurtain does not depend on a session: the monitor is black before you connect and stays black after you disconnect.`],
    ["other-remote", "Does it work with other remote desktop apps, OBS or Discord?", `It should work with every program that captures the screen in software, because Windows leaves the black window out and the program does not have to do anything. So far only Parsec has been tested. If another program shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).`],
    ["remote-end", "How do I end the black screen from remote?", `Press your shortcut, which is Ctrl + Alt + Shift + B unless you changed it, or hold Esc for three seconds. Normal clicks and typing from remote do not end it.`],
    ["capture-card", "Will my capture card record a black picture?", `No, if the capture card is marked with the camera icon in the panel. If your monitor and the card show the same picture ("Duplicate"), also turn on the plug icon next to the monitor. BlackCurtain then disconnects the monitor for that time instead of covering it. See [capture cards](/docs/capture-card/).`],
  ]],
  ["OLED monitors", [
    ["burn-in", "Does it prevent burn-in?", `It reduces the hours in which the pixels are lit, and those hours are what causes burn-in. It cannot repair burn-in, and it does not replace the monitor's own pixel refresh, which often runs in standby only. See [black screens and burn-in](/guides/oled-black-screen/).`],
    ["really-off", "Are the pixels really off?", `On an OLED, yes. The window is pure black, and a black OLED pixel gives no light. After the first three seconds nothing else is drawn on the monitor. On an LCD the backlight stays on.`],
    ["lcd", "Does it make sense without an OLED?", `Yes, if you want the monitor to be dark while you work from remote or while an agent works on the PC. An LCD still glows a little, because its backlight stays on.`],
  ]],
  ["Safety and privacy", [
    ["stuck", "What if the black screen does not go away?", `Hold Esc. After three seconds the screen comes back. If BlackCurtain has stopped responding, it is forced to close after six seconds. BlackCurtain does not go black at all if it cannot set up these ways back first. More under [bring the screen back](/docs/bring-the-screen-back/).`],
    ["is-it-a-lock", "Does it lock my PC?", `No. A double-click brings the picture back. Press Win + L if you want to lock Windows.`],
    ["data", "Does it collect any data?", `No. It makes no network connections, has no account, no ads and no telemetry. The only thing that uses the internet is the help icon, which opens a web page in your browser. See the [privacy policy](/privacy/).`],
    ["resources", "Does it slow down the PC or a game?", `It waits in the tray and looks once a second whether it has something to do. While the screen is black it only keeps the black windows in place. It does not capture, record or process the picture.`],
  ]],
];

export const PAGES = [
  {
    path: "privacy/", title: "Privacy policy",
    description: "BlackCurtain collects no data and makes no network connections. Its settings stay in one file on your PC.",
    body: `
BlackCurtain does not collect any data about you.

- It makes no network connections. There are no analytics, no crash reports, no update checks, no ads and no accounts.
- It does not capture, record or save the picture on your screen.
- While the screen is black it checks mouse and keyboard input on your PC, only to notice when you want the picture back. The idle timer only notes that a mouse or keyboard was used, not which key. Nothing you type is stored or sent.
- Your settings are kept in one file on your PC, \`%LOCALAPPDATA%\\BlackCurtain\\settings.ini\`. It holds your choices, the model codes of your monitors and, if you added them, the ids of remote-control devices. Delete the file to remove it all. With the Microsoft Store version, Windows keeps this file inside the app's own data folder and removes it when you uninstall BlackCurtain.
- The help icon opens a page on GitHub in your browser. GitHub's own privacy policy applies there.

If you get BlackCurtain from the Microsoft Store, Microsoft handles the download and any payment under its own privacy policy.

## This website

This website has no analytics, no cookies and no ads. It is hosted by Cloudflare, which handles the technical data needed to deliver a page, such as your IP address.

## Contact

Questions: [freeketchup@icloud.com](mailto:freeketchup@icloud.com), or the [issues page on GitHub](https://github.com/Gaojikuaileren/BlackCurtain/issues).
`,
  },
  {
    path: "support/", title: "Support",
    description: "How to get help with BlackCurtain, what to include in a report, and who makes it.",
    body: `
If the screen is black right now and you need it back: hold <kbd>Esc</kbd> for three seconds. [More ways back](/docs/bring-the-screen-back/).

## Ask a question or report a problem

- Open an [issue on GitHub](https://github.com/Gaojikuaileren/BlackCurtain/issues), or
- write to [freeketchup@icloud.com](mailto:freeketchup@icloud.com).

It helps to know your Windows version, your graphics card, how your monitors are connected, and which remote or recording program you use. If you saw a number, include it.

## Who makes it

BlackCurtain is made by Shipeng Ouyang, who also makes [DeskDrawer](https://deskdrawer.pages.dev/), a desktop organizer for Windows. Both are published under the name GaojiKuaileren.
`,
  },
];
