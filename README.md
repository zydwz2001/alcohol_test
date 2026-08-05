# 酒瘾人格测试

一个纯前端的轻娱乐人格测试：用户回答 10 道题后，页面按固定评分区间生成酒类人格、维度数据和结果解读。

在线体验：<https://zydwz2001.github.io/alcohol_test/>

> 本项目仅供娱乐，不是医学、心理或饮酒风险评估工具，也不鼓励饮酒。

## 使用方式

无需安装依赖，直接打开 `index.html` 即可。也可以启动本地静态服务器：

```bash
git clone https://github.com/zydwz2001/alcohol_test.git
cd alcohol_test
python3 -m http.server 8000
```

访问 <http://localhost:8000>，点击“开始测试”，完成答题后即可查看结果并重新测试。

页面没有后端、账号体系或分析 SDK；答案仅保存在当前页面的内存中，刷新后会清空。

## 修改题目与结果

- `index.html`：页面结构
- `style.css`：视觉样式和响应式布局
- `script.js`：题目、结果文案、评分与交互

在 `script.js` 中：

- `questions` 保存题目和 A/B/C 选项。
- `results` 保存人格结果、维度和描述。
- `scoreMap` 与 `resultScale` 把答案总分映射到稳定结果。

修改题目数量或选项分值时，应同时检查进度显示、最大总分和结果区间，避免出现无法命中的结果。

## 发布到 GitHub Pages

仓库包含 Pages 工作流。推送到 `main` 后，在 **Settings → Pages** 中确认 Source 为 **GitHub Actions**；工作流会发布 `index.html`、`style.css` 和 `script.js`。

## 隐私

不要在题目、结果文案、截图或提交历史中加入真实姓名、联系方式、聊天记录或其他个人数据。若后续接入统计服务，应在 README 和页面中明确收集范围与用途。
