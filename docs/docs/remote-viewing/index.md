# Remote desktop, streaming and screen capture

Why remote desktop apps and screen capture still see the normal picture while the monitors are black, and how remote clicks are told apart from local ones.

Remote viewers see and control the PC as usual. Only the monitors are black. There is nothing to set up for software that captures the screen.

BlackCurtain covers each monitor with a black window that Windows leaves out of every screen capture. Windows calls this [WDA_EXCLUDEFROMCAPTURE](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowdisplayaffinity), and it exists since Windows 10 version 2004. The people at the PC see black. A program that captures the screen gets the picture underneath.

BlackCurtain has been tested with Parsec. Other programs that capture the screen in software should behave the same way, because the black window is left out by Windows and not by the program. If one of them shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

## Remote clicks

Clicks from a remote viewer go through to the programs, and they do not end the black screen by accident. BlackCurtain does not look at names of programs. It looks at where the input comes from:

| Remote control through | What you need to do |
|---|---|
| Software that sends the clicks itself | Nothing |
| Software with a virtual mouse or keyboard | Nothing. The device that moved last counts, so touching the real mouse switches back |
| A real USB device, such as a network KVM | Add the device to the [settings file](https://blackcurtain.pages.dev/docs/settings-file/) |

To bring the picture back from remote, press the shortcut or hold Esc for three seconds.

## The mark for remote viewers

A small ![The monitors are black](https://blackcurtain.pages.dev/icons/off.png) at the top of the remote picture says that the monitors are black. People at the PC cannot see it. You can turn it off with ![Mark for remote viewers](https://blackcurtain.pages.dev/icons/badge.png) in the panel.

## Microsoft Remote Desktop

The Remote Desktop built into Windows locks the PC you connect to, so its monitors already show the lock screen. You do not need BlackCurtain for that.
