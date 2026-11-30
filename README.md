# FreeRiemann | 商业机会研究实验室

> 从看似随机的商业现象中发现异常，再用可重复的实验验证收益。An open-source, Riemann-inspired business opportunity research toolkit.

**版本：v0.1.0 · MIT · 本地运行 · 无需 API Key**

由 AI 酋长 Andy 发起的开源研究方向：[个人官网](https://metaver.vip/) · [公司官网](https://www.a6no1.cn/) · [知识库](https://kb.metaver.vip/) · [GitHub](https://github.com/AIPMAndy)。微信 `AIPMAndy` · [咨询与服务](https://metaver.vip/services)。

## 1. 为什么做 FreeRiemann？

黎曼猜想的数学对象是 ζ 函数的非平凡零点，与质数分布的误差界相关。商业世界没有被证明服从这种数学结构。项目借鉴的是研究方法：**建立基线 → 度量偏差 → 提出可证伪假设 → 计算净收益 → 验证并迭代**。实际算法使用稳健统计和单位经济模型，不使用 ζ 零点预测收益，不宣称证明黎曼猜想。

## 2. 立即运行

1. [下载或克隆仓库](https://github.com/AIPMAndy/FreeRiemann)，双击根目录 [`index.html`](index.html)；不需要服务器，不需要安装依赖。
2. 网页展示 10 条同类历史样本和 3 个机会的**模拟数据**。改写输入或导入你自己的 JSON。
3. 按照 `docs/EXPERIMENTS.md` 设计实验，并下载 CSV 台账持续记录。没有真实数据时不要把演示结果当成实证。

开发者可运行（Node.js ≥ 18，重新构建需 Python ≥ 3.9）：

```sh
git clone https://github.com/AIPMAndy/FreeRiemann.git
cd FreeRiemann
node --test tests/engine.test.js
python3 src/build.py
```

网页自包含，`src/build.py` 只读取本地源文件并生成 `index.html`。发布网站可将仓库根目录设为 GitHub Pages 的构建来源（Settings → Pages → Deploy from a branch → main / root）。需要仓库写权限；截至 2026-11-30，仓库元数据未启用 Pages，暂以本地体验为准。本站不包含自动抓取、服务器或真实经营数据库；远端 CI 和浏览器视觉/交互须独立核验。

## 3. 工具与研究文档

| 模块 | 用途 | 文件 |
|---|---|---|
| 异常检测 | 同类组、观察时长、前序样本；log1p + MAD | `src/engine.js` |
| 收益情景 | 预期净贡献、测试工时收益、最坏情景、盈亏平衡 | `src/engine.js` |
| 可视化工具 | 导入/导出 JSON、计算、候选排序、CSV 下载 | `index.html` |
| 数学与方法 | 真实数学来源、公式、假设及误差边界 | [研究方法](docs/METHODOLOGY.md) |
| 实验体系 | 从低粉爆款、开源项目到付费转化 | [实验手册](docs/EXPERIMENTS.md) |
| 数据协议 | 真实数据录入、样本边界、隐私 | [数据协议](docs/DATA.md) |
| AI Team 执行 | 研究、反方、实验、验收分工与提示词 | [AI 协作](docs/AI_TEAM.md) |
| 开源路线图 | MVP 到可复现研究 | [路线图](docs/ROADMAP.md) |

## 4. 初始研究方向

- 低粉爆款：超出同类基线的内容，是否带来增量合格线索？
- 开源工具：用户需求是否真实，免费工具能否降低获客成本？
- SaaS 与企业服务：重复人工工作、可验证的交付成本与购买意愿。
- 知识付费：用户是否付费，退款与履约成本是否侵蚀边际利润？
- 跨境业务：语言、支付、法规及信任成本是否抵消价格差？

异常值只是研究线索；异常分数不能推导成功概率，流量也不等于收入。优先按预期测试资源产出排序，同时约束现金风险与交付容量。

## 5. 参与贡献

提交新的案例应包含来源、观察窗口、对照组、完整样本口径、成本和复现步骤。真实经营数据脱敏，未经同意不得公开客户或个人信息。欢迎负结果、反例、算法改进与测试。严禁伪造经营数据或宣称收益保证。

贡献流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。

**许可：** [MIT](LICENSE)。研究与商业实验工具，不是投资建议、数学证明或赚钱保证。
