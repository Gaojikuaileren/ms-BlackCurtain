# Questions and answers

## The basics

### What is BlackCurtain?

BlackCurtain is a small Windows app that turns your monitors black while the PC keeps running. AI agents, remote desktop apps, recordings and capture cards still get the normal picture. It is made for people who let an AI agent work on their PC for hours, who run projects overnight, or who use their PC from another place, and who do not want the monitor lit for that.

### Why not just switch the monitor off?

Often you can, and then you do not need BlackCurtain. It helps when something still needs the picture: an AI agent, a remote session, a recording. Many monitors vanish from Windows when they are switched off, windows jump to other screens, and an agent or a remote session can lose its picture. With BlackCurtain the monitor stays connected and is simply black. There is a [comparison of all the ways](https://blackcurtain.pages.dev/guides/black-screen-or-monitor-off/).

### Which languages does it support?

All of them, because the interface has no words. It uses icons, the monitor names that Windows reports, and the key names of your keyboard. The [icon reference](https://blackcurtain.pages.dev/docs/icons/) explains each icon in English. Screen readers get English names for the buttons.

### Which versions of Windows does it need?

Windows 10 version 2004 or newer, or Windows 11, on a 64-bit Intel or AMD PC. Older versions of Windows cannot leave a window out of screen captures, so remote viewers would only see black.

### Where can I get it?

In the [Microsoft Store](https://apps.microsoft.com/detail/9PPH7T2TZB6N). You pay once, there is no subscription. The manual and the place to report problems are on [GitHub](https://github.com/Gaojikuaileren/BlackCurtain).

## AI agents and overnight jobs

### Can an AI agent still take screenshots while the screen is black?

Yes. An agent that takes screenshots through Windows gets the normal picture, because Windows leaves the black window out of every screen capture. Its clicks and typing reach the programs as usual. The only addition is a small mark at the top of the picture, and you can turn it off. See [AI agents and a black monitor](https://blackcurtain.pages.dev/guides/ai-agent-black-screen/).

### Why not just lock the PC while the AI works?

Because an agent that uses your desktop needs it unlocked. OpenAI, for example, [tells Windows users](https://learn.chatgpt.com/docs/computer-use) to keep the device unlocked for tasks that go on while they are away. BlackCurtain leaves the desktop unlocked and only takes the picture off the monitor. It does not protect the PC from someone who sits down at it.

### Which AI tools does it work with?

It should work with every tool that captures the screen through Windows. All three functions that Windows offers for this have been tested and return the normal picture. The AI apps themselves have not been tested one by one yet. If one of them sees black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

### Does the PC stay awake all night?

Yes, as long as the cup icon is on, which is the default, and a laptop is plugged in. It does not matter whether you pressed the shortcut or the screen went black by itself.

### Does a black screen save electricity?

On an OLED monitor it saves some, on an LCD hardly any. One [measured QD-OLED monitor](https://hwbusters.com/monitors/asrock-taichi-tco27qxa-500hz-qd-oled-monitor-review/7/) used 65 W for a white picture, 28 W for a black one and less than 1 W in standby. If nothing has to see the screen, standby is the better choice. More in [running a project overnight](https://blackcurtain.pages.dev/guides/overnight-oled/).

## Remote and recording

### Can remote viewers still see my screen while it is black?

Yes. The black window is left out of screen captures by Windows itself, so the remote picture stays normal. They also see a small mark that tells them the monitors are black. You can turn the mark off.

### Does it work with Parsec?

Yes, it has been tested with Parsec. You see and control the PC as usual while its monitors are black.

### Does it work with Sunlogin (向日葵)?

It should, because Sunlogin captures the screen in software, but it has not been tested yet. Sunlogin also has its own [privacy screen](https://service.oray.com/question/6011.html), which can be all black during a session. BlackCurtain does not depend on a session: the monitor is black before you connect and stays black after you disconnect.

### Does it work with other remote desktop apps, OBS or Discord?

It should work with every program that captures the screen in software, because Windows leaves the black window out and the program does not have to do anything. So far only Parsec has been tested. If another program shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

### How do I end the black screen from remote?

Press your shortcut, which is Ctrl + Alt + Shift + B unless you changed it, or hold Esc for three seconds. Normal clicks and typing from remote do not end it.

### Will my capture card record a black picture?

No, if the capture card is marked with the camera icon in the panel. If your monitor and the card show the same picture ("Duplicate"), also turn on the plug icon next to the monitor. BlackCurtain then disconnects the monitor for that time instead of covering it. See [capture cards](https://blackcurtain.pages.dev/docs/capture-card/).

## OLED monitors

### Does it prevent burn-in?

It reduces the hours in which the pixels are lit, and those hours are what causes burn-in. It cannot repair burn-in, and it does not replace the monitor's own pixel refresh, which often runs in standby only. See [black screens and burn-in](https://blackcurtain.pages.dev/guides/oled-black-screen/).

### Are the pixels really off?

On an OLED, yes. The window is pure black, and a black OLED pixel gives no light. After the first three seconds nothing else is drawn on the monitor. On an LCD the backlight stays on.

### Does it make sense without an OLED?

Yes, if you want the monitor to be dark while you work from remote or while an agent works on the PC. An LCD still glows a little, because its backlight stays on.

## Safety and privacy

### What if the black screen does not go away?

Hold Esc. After three seconds the screen comes back. If BlackCurtain has stopped responding, it is forced to close after six seconds. BlackCurtain does not go black at all if it cannot set up these ways back first. More under [bring the screen back](https://blackcurtain.pages.dev/docs/bring-the-screen-back/).

### Does it lock my PC?

No. A double-click brings the picture back. Press Win + L if you want to lock Windows.

### Does it collect any data?

No. It makes no network connections, has no account, no ads and no telemetry. The only thing that uses the internet is the help icon, which opens a web page in your browser. See the [privacy policy](https://blackcurtain.pages.dev/privacy/).

### Does it slow down the PC or a game?

It waits in the tray and looks once a second whether it has something to do. While the screen is black it only keeps the black windows in place. It does not capture, record or process the picture.
