# Monitor and capture card with the same picture

When a monitor is duplicated with a capture card, a black window would be recorded too. BlackCurtain can disconnect the monitor for that time instead.

If your monitor and your capture card are set to "Duplicate", BlackCurtain can turn the monitor off instead of covering it. The capture card then keeps its picture. You switch this on once.

A capture card records exactly what the graphics card sends out. If a monitor shows the same picture, covering that picture with black would also turn the recording black. So BlackCurtain can ask Windows to stop sending a picture to that monitor for a while, and leaves the capture card connected. The monitor says "no signal" or goes to standby. When you come back, it is connected again.

## Set it up

1. Open the panel from the tray.
2. Find the capture card in the list of monitors and press ![Is a capture card](https://blackcurtain.pages.dev/icons/camera.png). Cards with UGREEN in their name are recognised without this.
3. The monitor that shares its picture now has an extra button, ![May be disconnected](https://blackcurtain.pages.dev/icons/unplug.png). Press it, so that its background turns blue. It is off at first, because it changes your display setup for a while.

## What to expect

- You first see the hint for three seconds. Then the monitor turns off.
- Your saved display settings in Windows are not changed.
- Some monitors come back by themselves while they are in standby. BlackCurtain disconnects them again. If that happens more than three times in ten minutes, it covers the monitor with black instead, and the capture card then records black until you come back.
- Programs that capture the screen may need a moment to pick the picture up again when the monitor is disconnected or comes back.
- If BlackCurtain is closed by force, a second process with the same name reconnects the monitor. That is why Task Manager lists it twice.

This has been tested with an NVIDIA graphics card. It uses standard Windows functions, so AMD and Intel should work too, but that has not been tested yet.

If you would rather not have the monitor disconnected, leave the button off and set the capture card to "Extend" in the Windows display settings. The two then have separate pictures.
