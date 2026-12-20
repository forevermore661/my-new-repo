# DROPZONE // LAST SIGNAL

一个无需构建步骤的 Three.js 第一人称生存射击游戏。打开 `index.html` 或将仓库根目录部署到静态托管即可游玩。

## 游玩方式

- `WASD` 移动，`Shift` 冲刺
- 鼠标移动瞄准，左键射击
- `R` 换弹，`Esc` 释放鼠标
- 移动设备使用左侧虚拟摇杆移动，右侧按钮射击/换弹
- 击倒全部敌人即可完成任务；离开绿色安全区会持续受伤

## 本地运行

建议通过静态服务器打开，避免浏览器对 ES Module 的 `file://` 限制：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## GitHub Pages

仓库设置中选择 **Settings → Pages → Deploy from a branch → main / root**。项目不需要构建命令，发布目录就是仓库根目录。

Three.js 通过 jsDelivr CDN 加载。
