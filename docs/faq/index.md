# Questions and answers

## The basics

### What is BlackCurtain?

BlackCurtain is a small Windows app that turns your monitors black while the PC keeps running. Remote desktop apps, streams and capture cards still get the normal picture. It is made for people who use their PC from another place, and for owners of OLED monitors who do not want them lit while nobody is looking.

### Why not just switch the monitor off?

Often you can, and then you do not need BlackCurtain. It helps when the picture is still needed somewhere else. Many monitors vanish from Windows when they are switched off, windows jump to other screens, and a remote session can lose its picture. With BlackCurtain the monitor stays connected and is simply black. There is a [comparison of all the ways](https://blackcurtain.pages.dev/guides/black-screen-or-monitor-off/).

### Which languages does it support?

All of them, because the interface has no words. It uses icons, the monitor names that Windows reports, and the key names of your keyboard. The [icon reference](https://blackcurtain.pages.dev/docs/icons/) explains each icon in English. Screen readers get English names for the buttons.

### Which versions of Windows does it need?

Windows 10 version 2004 or newer, or Windows 11, on a 64-bit Intel or AMD PC. Older versions of Windows cannot leave a window out of screen captures, so remote viewers would only see black.

### Where can I get it?

It is coming to the Microsoft Store. It is not available yet. The [project on GitHub](https://github.com/Gaojikuaileren/BlackCurtain) will have the news.

## Remote and recording

### Can remote viewers still see my screen while it is black?

Yes. The black window is left out of screen captures by Windows itself, so the remote picture stays normal. They also see a small mark that tells them the monitors are black. You can turn the mark off.

### Does it work with Parsec?

Yes, it has been tested with Parsec. You see and control the PC as usual while its monitors are black.

### Does it work with other remote desktop apps, OBS or Discord?

It should work with every program that captures the screen in software, because Windows leaves the black window out and the program does not have to do anything. So far only Parsec has been tested. If another program shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

### How do I end the black screen from remote?

Press your shortcut, which is Ctrl + Alt + Shift + B unless you changed it, or hold Esc for three seconds. Normal clicks and typing from remote do not end it.

### Will my capture card record a black picture?

No, if the capture card is marked with the camera icon in the panel. If your monitor and the card show the same picture ("Duplicate"), BlackCurtain disconnects the monitor for that time instead of covering it. See [capture cards](https://blackcurtain.pages.dev/docs/capture-card/).

## OLED monitors

### Does it prevent burn-in?

It reduces the hours in which the pixels are lit, and those hours are what causes burn-in. It cannot repair burn-in, and it does not replace the monitor's own pixel refresh, which often runs in standby only. See [black screens and burn-in](https://blackcurtain.pages.dev/guides/oled-black-screen/).

### Are the pixels really off?

On an OLED, yes. The window is pure black, and a black OLED pixel gives no light. After the first three seconds nothing else is drawn on the monitor. On an LCD the backlight stays on.

### Does it make sense without an OLED?

Yes, if you want the monitor to be dark while you work from remote or while the PC does something overnight. An LCD still glows a little, because its backlight stays on.

## Safety and privacy

### What if the black screen does not go away?

Hold Esc. After three seconds the screen comes back. If BlackCurtain has stopped responding, it is forced to close after six seconds. BlackCurtain does not go black at all if it cannot set up these ways back first. More under [bring the screen back](https://blackcurtain.pages.dev/docs/bring-the-screen-back/).

### Does it lock my PC?

No. A double-click brings the picture back. Press Win + L if you want to lock Windows.

### Does it collect any data?

No. It makes no network connections, has no account, no ads and no telemetry. The only thing that uses the internet is the help icon, which opens a web page in your browser. See the [privacy policy](https://blackcurtain.pages.dev/privacy/).

### Does it slow down the PC or a game?

It waits in the tray and looks once a second whether it has something to do. While the screen is black it only keeps the black windows in place. It does not capture, record or process the picture.
