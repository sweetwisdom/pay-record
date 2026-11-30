# 支付记录生成器

基于 React、Vite 和 PWA 的静态应用。

## 本地开发

```sh
npm ci
npm run dev
```

## 构建

```sh
npm run build
npm run preview
```

构建产物位于 `pay-record/`。Vite 使用相对资源路径，PWA 的启动路径和作用域也使用相对路径，适用于 GitHub Pages 仓库子路径部署。

## GitHub Pages 发布

- 发布地址：<https://sweetwisdom.github.io/pay-record/>
- 仓库的 Settings → Pages → Build and deployment → Source 设置为 **GitHub Actions**。
- 推送到 `main` 后，`.github/workflows/deploy-pages.yml` 自动安装锁定的依赖、构建并发布。
- 也可以在 Actions 的 **Deploy to GitHub Pages** 页面手动触发发布。
- 流水线使用 Node.js 22、`npm ci` 和 GitHub 官方 Pages Actions，不需要额外配置部署密钥。
