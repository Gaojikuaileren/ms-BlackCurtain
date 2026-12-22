# How to keep your monitor black while you use the PC from remote

Four ways to stop your monitor from showing what you do in a remote session, what each one breaks, and which one fits.

Switching the monitor off by its power button works for some setups, but it can take the display away from the remote program. A black window that Windows leaves out of screen captures avoids that: the monitor is black, and the remote picture stays as it is. BlackCurtain does this, whichever remote desktop app you use.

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
2. Press Ctrl + Alt + Shift + B. You can do this at the PC before you leave or from the remote session.
3. Work as usual. A small mark at the top of the remote picture tells you that the monitors are black.
4. When you are done, press the same keys again, or hold Esc for three seconds.

The black screen does not belong to a session. It stays when you disconnect, when you change to another app, and when an [AI agent](https://blackcurtain.pages.dev/guides/ai-agent-black-screen/) carries on after you.

If you forget step 2, the [automatic mode](https://blackcurtain.pages.dev/docs/automatic/) can do it later. It waits for some minutes without any input, and what you do from remote counts as input.

## Does it work with my app?

It has been tested with Parsec. Other apps that capture the screen in software, such as Sunlogin, should behave the same way, because Windows leaves the black window out and the app does not have to do anything. If yours shows black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).

## Is this private?

It stops people from reading along on the monitor. It does not stop someone from sitting down and double-clicking, which brings the picture back. If that matters, use a tool that locks the PC.
