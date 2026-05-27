# ZackShi AI PM Adventure Map

> 一个游戏化 AI 产品经理个人网站：用开放世界地图、场景跳转、任务面板和幻想风 UI 来展示个人介绍、技能、项目和职业经历。

## 它能做什么

- **地图式首页**：用一张开放世界插画地图承载主要入口。
- **四个冒险地点**：点击不同热点进入 profile、skills、projects、career 等内容场景。
- **游戏化履历**：把能力、经历和项目包装成任务、地点、石板和卷轴。
- **自定义 HUD**：包含标记点、任务面板、场景过渡和移动端控制。
- **响应式展示**：桌面和手机都能访问。
- **静态部署**：Vite 构建后可以部署到任意静态托管。

## 使用流程

```mermaid
flowchart TD
    Start([打开网站]) --> Map["进入冒险地图"]
    Map --> Choose{选择地点}
    Choose --> Profile["查看个人介绍"]
    Choose --> Skills["查看能力面板"]
    Choose --> Projects["查看项目经历"]
    Choose --> Career["查看职业路径"]
    Profile --> Back["回到地图"]
    Skills --> Back
    Projects --> Back
    Career --> Back
```

## 快速开始

```bash
npm install
npm run dev
```

然后打开 Vite 输出的本地地址，一般是：

```text
http://localhost:5173
```

## 构建

```bash
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

## 内容定制

- 改页面逻辑：`src/main.js`
- 改视觉样式：`src/style.css`
- 替换地图和场景图：`src/assets/`
- 改入口 HTML：`index.html`
- 改图标：`public/icons.svg`

## 技术栈

- Vite
- 原生 HTML/CSS/JavaScript
- 本地生成图片资产
- 静态站点部署

## 文件结构

```text
ui-css-text-ui-webgl-ai/
├── index.html
├── src/
│   ├── main.js
│   ├── style.css
│   └── assets/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── package.json
├── LICENSE
└── README.md
```

## 已知限制

- 这是一个静态个人网站，没有后端和后台管理系统。
- 图片资产是本地生成内容，替换主题时需要同步调整文案和视觉。
- 当前项目更适合作为视觉实验和作品集模板，不是通用 CMS。

## License

MIT License.
