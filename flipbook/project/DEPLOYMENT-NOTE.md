# 部署记录

## 当前状态

阅读器代码已合并，自动化语法检查与 smoke tests 通过。首次部署因仓库尚未启用 GitHub Pages 而失败。

## 需要的一次性仓库设置

当前 GitHub 连接没有管理权限，无法代替仓库所有者创建 Pages site。请在仓库设置中完成：

1. 打开 Settings → Pages。
2. 在 Build and deployment 中，将 Source 设为 GitHub Actions。
3. 保存设置。

完成后，Deploy textbook flipbook 工作流会使用 pages:write 和 id-token:write 权限完成部署。工作流保留 enablement=true，以便在已启用的仓库中读取/配置 Pages。

## 隐私

部署产物只包含 flipbook 阅读器代码，不包含教材 PDF。用户选择的 PDF 仍在本地浏览器处理。
