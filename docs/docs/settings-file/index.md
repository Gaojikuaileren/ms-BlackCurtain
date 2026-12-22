# Settings file, commands and error numbers

Where BlackCurtain keeps its settings, the options that are not in the panel, the command line, and what the error numbers mean.

Changes in the panel are saved at once and used the next time the screen goes black. They are kept in one text file:

```
%LOCALAPPDATA%\BlackCurtain\settings.ini
```

The Microsoft Store version has its own copy, which Windows removes when you uninstall BlackCurtain. Look for it in the folder that starts with `GaojiKuaileren.BlackCurtain` inside `%LOCALAPPDATA%\Packages`, under `LocalCache\Local\BlackCurtain`.

## Options that are not in the panel

```ini
[screen]
; Monitors with one of these words in their name count as capture cards,
; unless you chose something else in the panel. Separate words with commas.
capture=UGREEN

[remote]
; USB devices that belong to a remote control, for example a network KVM.
; Their clicks pass through while the screen is black.
devices=VID_1234&PID_5678
```

You find the VID and PID of a device in Device Manager: open its properties, choose Details, then Hardware Ids.

## Command line

| Command | What it does |
|---|---|
| `BlackCurtain.exe` | Goes black. Nothing happens if it is black already |
| `BlackCurtain.exe --restore` | Reconnects a monitor that was left disconnected |
| `BlackCurtainTray.exe` | Opens the panel |

## Error numbers

| Number | Meaning | What to do |
|---|---|---|
| 2 | Windows is too old | You need Windows 10 version 2004 or newer. On older versions a remote viewer would only see black |
| 5 | The ways to bring the screen back could not be prepared, so nothing went black | Restart the PC and try again |
| 6 | The monitors could not be covered, so nothing went black | Restart the PC and try again |
| 10 | No monitor is set to go black | Open the panel and press the moon for at least one monitor |
| 11 | `BlackCurtain.exe` was not found | Keep `BlackCurtain.exe` and `BlackCurtainTray.exe` in the same folder |
