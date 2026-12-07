# NOVA.DEV — 科技风个人博客

一个纯静态（HTML / CSS / JavaScript）的科技风个人博客，可直接部署到 GitHub Pages。

## 本地预览

直接在浏览器打开 `index.html`，或在本目录启动任意静态服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 自定义内容

- **网站标题 / 名字**：`index.html` 中的 `NOVA.DEV`、`NOVA`（全局替换）
- **文章与项目**：`assets/js/main.js` 顶部的 `posts` 和 `projects` 数组
- **配色与样式**：`assets/css/style.css` 顶部的 `:root` CSS 变量
- **联系方式**：`index.html` 中的 `mailto:hello@example.com` 与 GitHub 链接

## 部署到 GitHub Pages

1. 将本目录内容推送到 GitHub 仓库（例如 `yourname.github.io`）
2. 进入仓库 **Settings → Pages**
3. Source 选择 `Deploy from a branch`，Branch 选择 `main` / `/root`
4. 保存后访问 `https://yourname.github.io/`
