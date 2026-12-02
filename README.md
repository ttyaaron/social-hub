# Authid Bai · Social Hub

独立的中英双语数字名片，计划使用 `hi.autumnhid.com`。纯 HTML、CSS、JavaScript，无运行时依赖、数据库或构建步骤。

## 文件

- `index.html`：页面结构、平台链接、昵称和内嵌 SVG 图标。
- `styles.css`：响应式布局与跟随系统的明暗模式。
- `app.js`：中英切换和文案；记住选择的语言，存储不可用时仍能操作。
- `favicon.svg`：本地字母标识。
- `THIRD-PARTY-NOTICES.md`、`LICENSES/simple-icons-CC0.txt`：图标来源与许可。

## 内容与链接

| 平台 | 显示昵称 | 地址 |
| --- | --- | --- |
| QQ | @伊克 | https://qm.qq.com/q/6l9w3uMPcc |
| X | @AuthidBai | https://x.com/AuthidBai |
| Instagram | @AuthidBai | https://www.instagram.com/authidbai |
| Bluesky | @authidxiaotian.bsky.social | https://bsky.app/profile/authidxiaotian.bsky.social |

显示昵称可以使用易读的大小写，与实际链接分别维护。账号链接直接写在 HTML，因此关闭 JavaScript 后仍可访问。

首次根据浏览器语言选择中文或英文，不通过 IP 推断所在地；之后优先使用访客自己选择的语言。没有社交嵌入、外部字体、追踪脚本或第三方图标 CDN 请求。这里的 A 字母标识是第一版的本地标识，后续可替换为经确认的头像。

## 本地查看

用 VS Code Live Server 打开，或在已安装 Python 的电脑运行：

```sh
python3 -m http.server 3000
```

访问 http://localhost:3000 。不需要安装 Node、npm 或 Hexo。

## 分步上线

1. 先检查页面设计和链接。
2. 在 GitHub 仓库 Settings → Pages，选择 Deploy from a branch、main、/ (root)。
3. 先使用 GitHub 提供的项目地址检查手机、电脑和两种语言。所有资源使用相对路径，兼容项目子路径。
4. 确认后在 Pages 的 Custom domain 填入 `hi.autumnhid.com`。
5. 在域名当前 DNS 服务商增加 `hi` 的 CNAME，目标为 GitHub Pages 给出的站点主机（通常为 `ttyaaron.github.io`，不要填仓库路径）。
6. 等域名与证书状态就绪，再开启 Enforce HTTPS。保存 GitHub Pages 生成的 CNAME 文件。
7. 给正式地址添加 canonical 等最终分享元数据。

不要为了这个项目修改博客根域名已有的 A/AAAA/CNAME 或 MX 记录。本站作为独立项目维护。

## 日常维护与恢复

在 GitHub 网页编辑对应文件并提交，Pages 会发布新提交。改账号时编辑 HTML 的 href 和显示昵称；改双语文案时编辑 app.js 的两个文案对象。

需要恢复时，在 GitHub 中找到对应提交并恢复文件为新提交，保留历史，不必强制推送。

## 验证记录

第一版源码通过连接工具准备。当前 Cloud 环境启动失败，无法进行真实浏览器视觉检查；上线前必须补做 320px、手机与桌面宽度，以及明暗模式和键盘操作检查。源码检查或模拟 DOM 检查不能替代浏览器验收。
