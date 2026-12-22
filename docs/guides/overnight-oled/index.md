# Run a project overnight without leaving an OLED monitor lit

Builds, renders and long tests run until morning, and the monitor does not have to. When a black screen is right, when standby is better, and what each one uses.

Press one shortcut before you go to bed. The monitors are black, the PC stays awake and the job goes on. If nothing has to see the screen during the night, standby saves more power. If a test, an agent or a remote session does, use the black screen.

You start a build, a render, a training run or a long test in the evening. The PC has to work until morning. The monitor would show the same windows for eight hours, which is what wears an OLED panel: the same bright shapes in the same place.

## Which one for tonight?

| Your night | Best choice |
|---|---|
| The job runs in the background, and nothing looks at the screen | Let Windows switch the display off after a few minutes, but not the PC |
| Tests click through a program or compare screenshots | Black screen |
| An [AI agent](https://blackcurtain.pages.dev/guides/ai-agent-black-screen/) works on the desktop | Black screen |
| You want to check from bed with your phone or laptop | Black screen. The [remote picture](https://blackcurtain.pages.dev/guides/black-screen-while-remote/) stays normal |
| A capture card records | Black screen. The [monitor can be disconnected](https://blackcurtain.pages.dev/docs/capture-card/) for that time |
| Your windows are in a mess every time the monitor was off | Black screen. The monitor stays connected, so Windows does not move them |

## What it saves

A black OLED pixel gives no light, so it does not wear and needs almost no power. The electronics of the monitor keep running. Hardware Busters [measured a 27-inch QD-OLED monitor](https://hwbusters.com/monitors/asrock-taichi-tco27qxa-500hz-qd-oled-monitor-review/7/) like this:

| Picture | Power |
|---|---|
| All white, at 200 cd/m² | 65 W |
| Half grey, at 200 cd/m² | 37 W |
| All black | 28 W |
| Standby | Less than 1 W |

So black saves part of the power, and standby saves nearly all of it. Your monitor will have other numbers. An LCD keeps its backlight on, so there a black picture saves hardly anything.

## The evening routine

1. Start the job.
2. Press Ctrl + Alt + Shift + B. The black screen keeps the PC awake as long as ![Keep awake while black](https://blackcurtain.pages.dev/icons/cup.png) is on, which it is by default. A laptop has to be plugged in.
3. In the morning, double-click.
4. Let the monitor go to standby at some point during the day. Many OLED monitors run their [pixel refresh](https://blackcurtain.pages.dev/guides/oled-black-screen/) only then.

The [automatic mode](https://blackcurtain.pages.dev/docs/automatic/) works for this as well and keeps the PC awake too. After it, Windows may also switch the monitors off as you set it, so they reach standby in the same night.
