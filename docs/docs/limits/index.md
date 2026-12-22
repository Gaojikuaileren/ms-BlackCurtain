# What BlackCurtain does not do

BlackCurtain is not a lock, not a monitor power switch and not a cure for burn-in. An honest list of its limits.

- **It is not a lock.** Anyone at the PC can bring the picture back with a double-click. Lock Windows if you need protection.
- **It does not switch the monitor off.** The monitor stays on and shows black. An OLED panel gives no light then, but its electronics keep using power. An LCD still has its backlight on. The exception is a monitor that is [duplicated with a capture card](https://blackcurtain.pages.dev/docs/capture-card/).
- **It does not replace the care functions of an OLED monitor.** Many OLED monitors run their pixel refresh in standby. A monitor that shows black is not in standby, so let it sleep regularly. More in the guide on [black screens and burn-in](https://blackcurtain.pages.dev/guides/oled-black-screen/).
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
