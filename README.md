# hottaro.app

HOTTARO 品牌单页官网，纯静态文件，托管在 GitHub Pages（免费，自动配 HTTPS）。

## 第一次部署

```bash
cd hottaro-site
git init -b main && git add . && git commit -m "hottaro.app landing page"
gh repo create hottaro-site --public --source=. --remote=origin
git push -u origin main
```

然后：

1. GitHub 仓库 → Settings → Pages → Source 选 `main` 分支、`/ (root)`，保存。
2. Custom domain 填 `hottaro.app`（仓库里的 CNAME 文件已经写好）。
3. 在域名注册商的 DNS 设置里，给 `@`（根域名）加四条 A 记录：
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
   并删掉注册商默认的停放页记录（ALIAS / A / CNAME 指向 parking 的那些）。
4. 再加一条 CNAME：`www` → `<你的 GitHub 用户名>.github.io`
5. 等 DNS 生效、证书签发（一般几十分钟到一小时）后，在 Pages 设置里勾选 Enforce HTTPS。
   .app 域名强制 HTTPS，证书签发前网站打不开，属于正常现象。

## 以后更新

改完文件后 `git commit` + `git push`，一两分钟后网站自动更新。

## 文件

- `index.html`：整个页面
- `assets/`：Logo、图标、分享预览图（来自设计师的文件）
- `CNAME`：自定义域名
