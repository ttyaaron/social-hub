# 伊克 / Eik · 晓天 / Authid — Social Hub

独立的中英双语数字名片，正式地址为 https://hi.autumnhid.com/ （HTTPS 与 HTTP 自动跳转已验证）。纯 HTML、CSS、JavaScript，无运行时依赖、数据库或构建步骤。

## 文件

- `index.html`：页面结构、平台链接、昵称和内嵌 SVG 图标。
- `styles.css`：响应式布局与跟随系统的明暗模式。
- `app.js`：中英切换和文案；记住选择的语言，存储不可用时仍能操作。
- 头像和站点图标：使用站主提供的 Cloudinary PNG，保持原图比例。
- `THIRD-PARTY-NOTICES.md`、`LICENSES/simple-icons-CC0.txt`：图标来源与许可。

## 内容与链接

| 平台 | 显示昵称 | 地址 |
| --- | --- | --- |
| X | @AuthidBai | https://x.com/AuthidBai |
| Instagram | @AuthidBai | https://www.instagram.com/authidbai |
| Bluesky | @authidxiaotian.bsky.social | https://bsky.app/profile/authidxiaotian.bsky.social |
| QQ | @伊克 · 2282803992 | https://qm.qq.com/q/6l9w3uMPcc |

显示昵称可以使用易读的大小写，与实际链接分别维护。账号链接直接写在 HTML，因此关闭 JavaScript 后仍可访问。

首次根据浏览器语言选择中文或英文，不通过 IP 推断所在地；之后优先使用访客自己选择的语言。没有社交嵌入、外部字体、追踪脚本或第三方图标 CDN 请求。头像使用站主指定的 Cloudinary 图片地址，独立于语言切换；以圆角方形完整显示，不使用圆形裁切。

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

初版因 Cloud 环境故障只做了源码检查。本次角色介绍修改已通过真实 Chrome 158 浏览器检查：1440px 桌面中文、390px 手机中文、390px 手机英文深色和 320px 窄屏英文。验证了角色名与朋友称呼、全部替换文案、语言切换和刷新记忆、头像真实加载、键盘操作、四个社交链接及无横向溢出。截图在测试机安装官方 Noto 中文字体后验收，头像使用真实 Cloudinary 图片，没有替代图片。

## 域名核对与二维码（2026-12-02）

- GitHub CNAME 文件已保存为 `hi.autumnhid.com`。
- 临时的只读 [联网检查任务](https://github.com/ttyaaron/social-hub/actions/runs/46886292120) 确认 DNS CNAME 为 `ttyaaron.github.io.`，并解析到 GitHub Pages 地址。
- 首次检查发现服务端 TLS 证书与 `hi.autumnhid.com` 不匹配。当时证书尚未就绪；随后对同一只读任务进行复查，证书已通过正常校验。
- 最新复查（北京时间 2026-12-02 21:02）确认首页、styles.css、app.js、favicon.svg 均通过有效证书返回 HTTP 200；四个指定社交链接齐全；HTTP 请求最终自动跳转为 HTTPS。
- 此临时工作流没有 checkout、第三方 action 或仓库写权限，检查后已移除。

二维码的实际内容为完整 URL：`https://hi.autumnhid.com/`。展示文字可以简写为 hi.autumnhid.com。

- [PNG 二维码，528 × 528](assets/qr-hi.png)：适合保存到手机、分享或插入图片。
- [SVG 矢量二维码](assets/qr-hi.svg)：适合缩放和印刷。
- 使用 M 级纠错，四周保留 4 模块空白；没有叠加 Logo。
- 由 qrcode-generator 生成，并用独立的 jsQR 解码器从实际像素验证，解码结果与完整 HTTPS URL 一致。
- HTTPS 证书已经通过复查，可以分享。以后更改社交账号无需重做二维码，只需更新名片页中的链接。

网络与证书检查在 GitHub 托管的美国区域 runner 完成；不等同于中国大陆各运营商访问实测，也不代替浏览器视觉验收。

## 角色与称呼

- 伊克 / Eik：角色名，物种是「龙犬 · 狗狗龙 / Dog + Dragon Hybrid」。名字旁标明「（角色名）/ (character name)」。
- 晓天 / Authid：朋友可以使用的称呼，分别放在「也可以叫我 / I also go by」下方。
- 页顶问候为「很高兴认识你！ / Good to meet you!」，社交账号地址和昵称仍分别维护。
- 当前头像来源：https://res.cloudinary.com/dekmp7ltk/image/upload/v1796217381/avatar_square_tbm6o6.png
- 修改前的恢复点：`0583da9805ab163d5e933f00a54da471325e0407`。

本次浏览器检查：[Review Eik contact design](https://github.com/ttyaaron/social-hub/actions/runs/46894799862)。检查仅在独立开发分支运行，使用临时浏览器驱动和测试字体，站点本身没有新增 npm 或构建依赖；测试工作流在完成后移除。
