# Twitter Cover Generator

一个用于生成 X / Twitter 封面图的静态 HTML 工具。

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Deploy

This project is a static site. Vercel can deploy it directly from the repository root.


## llms-full.txt

`llms-full.txt` 由 `llms.txt` 和 `index.html` 的页面文字生成。改了页面文案或 llms.txt 后运行：

```sh
node scripts/build-llms-full.mjs . https://xcover.defou.ai/
```
