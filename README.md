# 曹源忠 · AIGC Portfolio — 紫夜 / VIOLET NIGHT

曹源忠（AIGC 视频制作师 / AI 设计师）的个人作品集网站。深靛紫丝绸底 × 白色粗体大字 × 电影感 AI 影像，延续 PDF 作品集的视觉气质。

## 内容

- **精选项目**：国家安全局《国家安全的法治之光》、山东台《典籍中国·春秋》《探寻齐鲁大地上的文化标识》、《列国纪》IP 宇宙、东芝《玉兔 3.0》
- **更多项目**：《八宝丹》、联想乐碳圈、长安汽车系列
- **作品墙**：107 帧 AI 影像，按「文化叙事 / 品牌商业 / 暗黑幻想 / 个人创作」筛选，点击放大
- **原版画板**：10 张完整分镜画板横向浏览
- **关于 / 技能**：经历、数据、获奖与工具栈

## 技术

- 纯静态：vanilla HTML / CSS / JS，无构建步骤、无第三方请求（字体自托管，国内可正常访问）
- 自托管字体子集：Archivo Variable（拉丁展示字）+ Noto Sans SC Black（中文标题，按页面用字子集化，~90KB）
- 原生 `<dialog>` 案例弹窗与灯箱、CSS 多列瀑布流、scroll-snap 画板胶片条
- IntersectionObserver 滚动显现、粘性卡片牌组、鼠标视差、极光丝绸背景 + 胶片颗粒
- 尊重 `prefers-reduced-motion`；图片全部懒加载并标注宽高（零布局偏移）

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署

仓库根目录即站点根目录（含 `.nojekyll`），可直接启用 GitHub Pages（Deploy from branch）。
