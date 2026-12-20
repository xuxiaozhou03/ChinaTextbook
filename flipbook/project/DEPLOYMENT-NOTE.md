# 部署记录

## 当前状态

GitHub Pages 已启用，二年级数学「认识时间」样板已部署。部署工作流成功从仓库中的人教版二年级上册 PDF 渲染 PDF 第 95–100 页，并将 6 张页面图片与静态网站一起发布。

体验地址：
https://xuxiaozhou03.github.io/ChinaTextbook/flipbook/

## 自动化处理

- 工作流通过 sparse checkout 只检出阅读器代码、部署配置和指定教材 PDF。
- 使用 Poppler 将教材 PDF 第 95–100 页渲染为 JPEG。
- 只将这 6 张样板页面图片放入 Pages 部署产物。
- 原始 45 MB PDF 不进入 Pages 部署产物，也不要求用户上传。
- 生成的页面图片只存在于 Actions 部署工作区和 Pages 产物中，不需要提交回仓库。

## 验证

- GitHub Actions 部署成功。
- Pages 产物包含 index.html 和 assets/grade2-time/page-95.jpg 至 page-100.jpg。
- Node 静态测试通过。
- 桌面与移动浏览器交互测试正在执行/以最新 Actions 结果为准。

## 后续

完成浏览器交互测试与截图自评后，再进行真实 iPhone Safari 体验验收。自动化浏览器测试不能替代真实设备体验和真实学生的教学效果验证。
