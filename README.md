# 酒瘾人格测试

一个参考 SBTI 传播机制的小范围朋友娱乐测试网站。用户回答 10 道轻量选择题后，会得到一个酒类人格结果、六项性格维度、酒局表现、人生建议和最佳酒搭子。

## Product Background

这个项目不是严肃心理测评，而是面向朋友群、聚会和朋友圈的一次性娱乐体验。

设计思路来自 SBTI 一类测试的传播特点：

- 题目短，打开就能玩。
- 结果标签有梗，适合朋友互相讨论。
- 不依赖账号体系和长期留存。
- 结果需要有一定评分逻辑，避免用户觉得完全随机。

## Features

- 10 道选择题，覆盖工作、社交、情绪、生活和运动场景。
- 11 种酒类人格结果，从白开水、小甜水到二锅头形成连续谱系。
- 结果页包含人格标签、金句、六项维度、性格解析和最佳搭子。
- 支持重新测试。

## Scoring Logic

每个选项映射为一个轻量分值：

- A = 0
- B = 1
- C = 2

总分会映射到 11 个连续人格结果。这样既保留娱乐测试的轻松感，也让结果具备基本一致性。

## Tech Architecture

```text
index.html   page structure
style.css    visual styles and responsive layout
script.js    questions, scoring and result rendering
```

The project is a dependency-free static website and can be opened directly in a browser.

## Run Locally

Open `index.html` in a browser, or use any static server:

```bash
python3 -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```
