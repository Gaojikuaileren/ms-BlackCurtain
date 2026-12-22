# AI agents, remote desktop and screen capture

Why AI agents, remote desktop apps and recordings still see the normal picture while the monitors are black, and how their clicks are told apart from yours.

AI agents and remote viewers see and control the PC as usual. Only the monitors are black. There is nothing to set up for software that captures the screen.

BlackCurtain covers each monitor with a black window that Windows leaves out of every screen capture. Windows calls this [WDA_EXCLUDEFROMCAPTURE](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowdisplayaffinity), and it exists since Windows 10 version 2004. The people at the PC see black. A program that captures the screen gets the picture underneath.

This has been checked with the three functions that Windows offers for screen captures (desktop duplication, Windows graphics capture and GDI) and with Parsec. Other programs that capture the screen in software should behave the same way, because the black window is left out by Windows and not by the program. If one of them shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

## Clicks from an agent or from remote

Clicks from an AI agent or a remote viewer go through to the programs, and they do not end the black screen by accident. BlackCurtain does not look at names of programs. It looks at where the input comes from:

| The clicks come from | What you need to do |
|---|---|
| An AI agent or a remote app that sends the clicks itself | Nothing |
| Software with a virtual mouse or keyboard | Nothing. The device that moved last counts, so touching the real mouse switches back |
| A real USB device, such as a network KVM | Add the device to the [settings file](https://blackcurtain.pages.dev/docs/settings-file/) |

To bring the picture back from remote, press the shortcut or hold Esc for three seconds.

## The mark in the picture

A small ![The monitors are black](https://blackcurtain.pages.dev/icons/off.png) at the top of the remote picture says that the monitors are black. It is also in the screenshots of an AI agent. People at the PC cannot see it. You can turn it off with ![Mark for remote viewers](https://blackcurtain.pages.dev/icons/badge.png) in the panel.

## Microsoft Remote Desktop

The Remote Desktop built into Windows locks the PC you connect to, so its monitors already show the lock screen. You do not need BlackCurtain for that.
