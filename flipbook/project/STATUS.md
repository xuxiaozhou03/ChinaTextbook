# 项目状态

- 当前阶段：MVP 已实现并合并，等待 Pages 设置后部署
- 产品方向：PDF 翻页阅读 + 页面知识点点击扩展
- 主分支合并提交：abafd21（MVP）；c22c946（Pages 部署配置）
- 自动化验证：Node smoke tests 与模块语法检查通过
- 部署：等待仓库所有者一次性启用 GitHub Pages（Source = GitHub Actions）
- 用户验收：等待部署后真机体验

## 已确认的产品原则

- 原 PDF 页面保持原貌，不重排、不重写。
- 知识点扩展独立于 PDF，作为覆盖层/侧栏呈现。
- 用户选择的 PDF 默认只在本地浏览器处理，不上传。
- 第一阶段采用手工标记知识点，暂不做自动识别。
- 优先完成一个端到端样板，再扩展自动化能力。

## 下一步

用户在 Settings → Pages 将 Source 设置为 GitHub Actions 后，重新运行 Deploy textbook flipbook；随后进行真实 iPhone Safari 体验。
