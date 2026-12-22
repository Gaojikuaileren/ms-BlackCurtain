# How to keep your monitor black while you use the PC from remote

Four ways to stop your monitor from showing what you do in a remote session, what each one breaks, and which one fits.

Switching the monitor off by its power button works for some setups, but it can take the display away from the remote program. A black window that Windows leaves out of screen captures avoids that: the monitor is black, and the remote picture stays as it is. BlackCurtain does this.

When you connect to your own PC with a tool like Parsec, the monitor at home usually shows everything you do. That is unwanted if other people are in the room, and it is wasted light and wear if nobody is.

## The options

| Way | Monitor at home | Remote picture | Watch out for |
|---|---|---|---|
| Press the monitor's power button | Off | Often fine | Many monitors disappear from Windows when they are off. Windows then moves windows around, and with a single monitor the remote program may have nothing left to show |
| Privacy mode of the remote tool | Off or blank | Fine | Not every tool or plan has it. Parsec has a [Privacy Mode](https://support.parsec.app/hc/en-us/articles/32361381211284-Privacy-Mode) for Teams and Warp customers. On Windows it needs a virtual display |
| Microsoft Remote Desktop | Lock screen | Fine | Windows Home cannot be the PC you connect to |
| A black window that is left out of captures | Black | Fine | The monitor stays on. It is not a lock |

## With BlackCurtain

1. Start BlackCurtain on the PC you connect to.
2. Press Ctrl + Alt + Shift + B. You can do this at the PC before you leave or from the remote session.
3. Work as usual. A small mark at the top of the remote picture tells you that the monitors are black.
4. When you are done, press the same keys again, or hold Esc for three seconds.

If you forget step 2, the [automatic mode](https://blackcurtain.pages.dev/docs/automatic/) can do it after a few minutes without mouse or keyboard input at the PC.

## Is this private?

It stops people from reading along on the monitor. It does not stop someone from sitting down and double-clicking, which brings the picture back. If that matters, use a tool that locks the PC.
