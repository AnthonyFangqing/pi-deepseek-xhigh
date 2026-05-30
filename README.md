# pi-deepseek-xhigh

Pi extension that automatically sets the thinking level to **xhigh** whenever you switch to **DeepSeek V4 Pro** through the official DeepSeek provider.

## Install

```bash
pi install git:github.com/AnthonyFangqing/pi-deepseek-xhigh
```

## What it does

- Listens for model switches (via `/model`, `Ctrl+P` cycling, or session restore)
- When `deepseek/deepseek-v4-pro` is selected, sets thinking level to `xhigh`
- Also applies on session start if the model is already selected

No configuration needed — install and forget.

## License

MIT
