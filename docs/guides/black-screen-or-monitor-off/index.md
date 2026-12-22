# Black screen, screensaver, sleep or monitor off: which one?

What each way of darkening a Windows PC does to the monitor, running programs, remote sessions and capture cards, in one table.

If nobody needs the picture, let Windows switch the monitor off. If a remote session, a stream or a recording still needs it, use a black screen that is left out of the capture.

| | Monitor | Programs keep running | Remote programs and screen capture | Capture card on the same picture |
|---|---|---|---|---|
| **Sleep** | Standby | No | Stop | No picture |
| **Windows switches the display off** | Standby | Yes | May stop until something wakes the display | No picture |
| **Monitor's power button** | Off | Yes | Fine, or no picture if Windows loses the monitor | Usually fine |
| **Screensaver** | Shows the screensaver | Yes | Show the screensaver too | Shows the screensaver |
| **An ordinary black window or picture** | Black | Yes | Show black too | Black |
| **BlackCurtain** | Black | Yes | Show the normal picture | Normal picture, because the [monitor is disconnected](https://blackcurtain.pages.dev/docs/capture-card/) for that time |

## In practice

- **You leave the PC and nothing has to be seen:** set a short time for switching off the display in the Windows power settings.
- **You work from remote:** see [how to keep the monitor black while you use the PC from remote](https://blackcurtain.pages.dev/guides/black-screen-while-remote/).
- **You have an OLED monitor:** see [whether a black screen protects it](https://blackcurtain.pages.dev/guides/oled-black-screen/). Short answer: yes, but it still needs standby from time to time.
- **You record with a capture card:** a normal black window would end up in the recording. See [capture cards](https://blackcurtain.pages.dev/docs/capture-card/).
