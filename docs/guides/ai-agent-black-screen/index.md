# Let an AI agent use your PC while the monitor is black

An AI agent that works with screenshots and clicks needs an unlocked desktop. How to keep the monitor dark for those hours without getting in its way.

Do not lock the PC. Cover the monitor with a black window that Windows leaves out of screen captures. The agent still gets normal screenshots, its clicks still arrive, and the monitor is black. BlackCurtain does this with one shortcut.

An agent that uses your desktop looks at screenshots, moves the mouse and types. A large task can take hours. You do not have to watch all of it, but the desktop has to stay open for that time, and the monitor shows it to an empty room.

## Why the usual ways get in the way

The makers of these agents ask for a desktop that is awake and unlocked. OpenAI writes that for Windows tasks that go on while you step away, you should [keep the device unlocked](https://learn.chatgpt.com/docs/computer-use). Anthropic writes that for Claude [your desktop must be active](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) and the computer awake.

| Way | Monitor | Can the agent go on? | Watch out for |
|---|---|---|---|
| Leave everything on | Lit for hours | Yes | An OLED monitor wears, and anyone in the room can read along |
| Lock Windows | Lock screen | No | The agent cannot reach the desktop |
| Let Windows switch the display off | Standby at first | Not reliably | Windows counts the agent's clicks as activity, so the display stays on or wakes up again |
| Press the monitor's power button | Off | Often | Many monitors disappear from Windows when they are off. Windows then moves windows around, which can confuse the agent |
| Run the agent in a virtual machine | Whatever you like | Yes | It works in the virtual machine and not on your own desktop with your programs |
| BlackCurtain | Black | Yes | It is not a lock, and the monitor stays on |

## With BlackCurtain

1. Give the agent its task.
2. Press Ctrl + Alt + Shift + B. The monitors go black, and the PC stays awake.
3. Leave. When you are back, double-click, and you see where the agent is.

Your own mouse clicks are held back while the monitors are black, so you cannot click into the agent's work by accident. The agent's clicks are not held back.

## Good to know

- **If you forget the shortcut,** the [automatic mode](https://blackcurtain.pages.dev/docs/automatic/) can do it. It goes by the mouse and keyboard at the PC, so the agent's clicks do not hold it up.
- **Leave ![Keep awake while black](https://blackcurtain.pages.dev/icons/cup.png) on,** so that Windows does not go to sleep in the middle of a task. It is on by default and does nothing on battery.
- **The agent sees a small mark** at the top of the picture. If it covers something that the agent needs, turn it off with ![Mark for remote viewers](https://blackcurtain.pages.dev/icons/badge.png).
- **The PC is unlocked.** Anyone who sits down at it can bring the picture back. Use this in a place where that is fine.
- **Not every agent needs it.** One that works only in a terminal or in a browser without a window does not need the picture. Then let Windows switch the display off.

## What has been tested

The three functions that Windows offers for screen captures (desktop duplication, Windows graphics capture and GDI) returned the same picture with and without the black screen, and clicks sent by a program arrived. Single AI apps have not been tested one by one yet. If one of them sees black, please [report it](https://github.com/Gaojikuaileren/BlackCurtain/issues).
