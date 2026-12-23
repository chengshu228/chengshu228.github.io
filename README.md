[**简体中文**](https://github.com/chengshu228/chengshu228.github.io/blob/main/README.md)　|　[English](https://github.com/chengshu228/chengshu228.github.io/blob/main/README.en.md)

# 程术 · Shu Cheng

**机器人运动控制、视觉感知与机器学习研究的中英文个人网站。** 这里可以看机器人动作演示、查阅论文与配套代码，也可以从工程案例进入技术文章。

[中文首页](https://chengshu228.github.io/) · [英文首页](https://chengshu228.github.io/en/) · [工程项目](https://chengshu228.github.io/#projects) · [学术研究](https://chengshu228.github.io/#papers) · [技术文章](https://chengshu228.github.io/#articles) · [GitHub 主页](https://github.com/chengshu228)

## 先看三个例子

| 展示内容 | 网站入口 | 源文件 |
| --- | --- | --- |
| 机器人舞蹈与平衡控制 | [宇树 G1 的阶段性动作演示](https://chengshu228.github.io/projects/g1/) | [项目页面](projects/g1/) |
| 视觉感知与机械臂控制 | [客房垃圾识别、定位与拾取](https://chengshu228.github.io/projects/arm/) | [项目页面](projects/arm/) |
| 供水管网智能监测 | [泄漏检测综述与文献补充表](https://chengshu228.github.io/papers/review/) | [论文页面](papers/review/) |

## 修改内容和页面

- [entries.js](entries.js) 集中组织中英文条目与研究材料。[app.js](app.js) 负责页面渲染、导航和交互。
- [index.html](index.html) 是首页入口。[style.css](style.css) 管理布局与响应式样式，[icons.js](icons.js) 和 [assets](assets/) 提供图标及媒体资源。
- 详情页由[个人经历](experience/)、[工程项目](projects/)、[学术研究](papers/)和[技术文章](articles/)四个目录提供独立入口。

## 本地预览

在仓库根目录执行以下命令，无需安装前端构建工具。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8000/)，切换中英文并检查窄屏布局。修改内容后，也可以直接打开对应的详情页，核对视频、图片与外部链接。

## 更新中英文静态页面

上面的本地服务器可直接预览已生成的版本。修改条目或公共布局后，使用 [构建脚本](scripts/build.cjs) 重新生成中英文页面、预览卡片与 [站点地图](sitemap.xml)，再运行 [站点检查](scripts/check.cjs)。

```bash
npm ci
npx playwright install chromium
npm run build
npm run check
```

如果已有可用的 Chrome，可以设置 `CHROME_PATH` 指向浏览器可执行文件，跳过浏览器下载。发布前检查 [中文首页](index.html)、[英文首页](en/index.html)和改动条目的直达链接，确认两种语言的图片与导航都能正常打开。
