# 技能 + MCP 控制台共享版

这是一个面向个人 AI 基建治理的控制台原型，用来把散落在本地环境里的技能、MCP 服务、风险信号和治理策略放到同一个可视化入口里。

项目的核心思路不是“多装几个工具”，而是给 AI 工作流增加一层可观察、可审计、可回滚的控制面：知道有哪些能力、来自哪里、风险如何、是否可调用、应该怎样更新，以及哪些能力需要被显式批准。

## 两个控制台

- **Skill Console**：展示 AI 技能清单、来源分层、风险提示、更新状态、评分结果、快照和回滚概念。
- **MCP Console**：展示 MCP 服务清单、传输类型、目标地址、来源可信度、可用性、模型访问判断、白名单状态和问题建议。

这份仓库是**分享版**，不是我的真实运行环境。它保留了平台的界面、数据结构和治理思路，但把真实执行能力收敛成只读模拟数据，方便交流方案而不暴露个人配置。

## 快速入门

```powershell
npm start
```

打开：

- Skill Console: http://127.0.0.1:8765/
- MCP Console: http://127.0.0.1:8765/mcp

如果端口被占用，可以指定端口：

```powershell
$env:SKILL_CONSOLE_PORT=8767
npm start
```

## 分享版做了哪些收敛

为了让仓库可以公开分享，当前版本刻意去掉了所有会触碰真实本机环境的能力：

- 不读取真实 `.codex` 文件夹。
- 不枚举真实本地 skill、plugin、automation、memory。
- 不读取真实 MCP 配置，也不暴露真实 MCP 服务名、命令、URL 或鉴权信息。
- 不调用 MCP registry、OpenAI、GitHub 或任何专用网络。
- 不执行 skill 更新、卸载、回滚、优化、安装。
- 不执行 MCP 白名单变更、健康探测或服务调用。
- 不提交 `.env`、日志、runtime、快照、缓存、历史状态。

也就是说，别人运行这个仓库时看到的是 `examples/share-data.json` 中的脱敏样例数据，而不是我的本地环境。

## 仓库内容

- `reports/skills_inventory_dashboard.html`：Skill Console 页面。
- `reports/mcp_console_dashboard.html`：MCP Console 页面。
- `scripts/serve_share_console.mjs`：只读模拟 API 服务。
- `examples/share-data.json`：脱敏后的样例库存数据。
- `examples/mcp.config.example.json`：MCP 配置模板，不包含真实服务。
- `config/*`：治理策略示例。
- `docs/*`：设计说明和控制台 UI 基线。
- `SECURITY.md`：安全边界和二次开发注意事项。

## 适合用来交流什么

- 个人 AI 基建如何做资产盘点。
- skill 与 MCP 如何分层治理。
- 工具调用能力如何做白名单、风险提示和可用性判断。
- 本地私有能力如何抽象成可分享的控制台方案。
- 一个真实控制台如何拆成“UI + 数据契约 + provider + 执行动作”。

## 安全检查

发布前可以运行：

```powershell
npm run scan:safety
```

扫描器会检查常见的个人路径、用户名、密钥关键词和私有配置痕迹。它不是完整的企业级密钥扫描器，但可以作为分享前的第一道防线。

