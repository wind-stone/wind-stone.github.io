import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/llm/knowledge/mcp/mcp-process.md
var _pageData = JSON.parse("{\"path\":\"/llm/knowledge/mcp/mcp-process.html\",\"title\":\"MCP 处理流程\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"MCP 处理流程 为了让你彻底看清 MCP 协议下大模型与外部工具的完整交互链路，我将整个流程拆解为 6 个核心步骤。 在这个架构中，我们需要明确四个核心参与方： 用户：发出自然语言指令的人。 MCP Host（宿主应用）：如 Claude Desktop、Cursor 或你的自定义 AI 应用，负责编排整体逻辑。 MCP Client（客户端）：内嵌...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"MCP 处理流程\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/llm/knowledge/mcp/mcp-process.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"MCP 处理流程\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"MCP 处理流程 为了让你彻底看清 MCP 协议下大模型与外部工具的完整交互链路，我将整个流程拆解为 6 个核心步骤。 在这个架构中，我们需要明确四个核心参与方： 用户：发出自然语言指令的人。 MCP Host（宿主应用）：如 Claude Desktop、Cursor 或你的自定义 AI 应用，负责编排整体逻辑。 MCP Client（客户端）：内嵌...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1779267401000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":3,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":5.49,\"words\":1647},\"filePathRelative\":\"llm/knowledge/mcp/mcp-process.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[14] || (_cache[14] = createStaticVNode("<h1 id=\"mcp-处理流程\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#mcp-处理流程\"><span>MCP 处理流程</span></a></h1><p>为了让你彻底看清 MCP 协议下大模型与外部工具的完整交互链路，我将整个流程拆解为 6 个核心步骤。</p><p>在这个架构中，我们需要明确四个核心参与方：</p><ul><li><strong>用户</strong>：发出自然语言指令的人。</li><li><strong>MCP Host（宿主应用）</strong>：如 Claude Desktop、Cursor 或你的自定义 AI 应用，负责编排整体逻辑。</li><li><strong>MCP Client（客户端）</strong>：内嵌在 Host 中，专门负责与 MCP Server 进行底层通信和协议转换的“翻译官”。</li><li><strong>MCP Server（服务端）</strong>：提供具体工具、资源或提示词的轻量级服务程序。</li><li><strong>LLM（大模型）</strong>：只负责推理和决策，不直接触碰 MCP 协议。</li></ul><p>以下是完整的交互流程及每一步的数据格式：</p><h2 id=\"📝-阶段一-能力发现与同步-建立连接\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#📝-阶段一-能力发现与同步-建立连接\"><span>📝 阶段一：能力发现与同步（建立连接）</span></a></h2><h3 id=\"步骤-1-初始化握手-initialize\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-1-初始化握手-initialize\"><span>步骤 1：初始化握手 (Initialize)</span></a></h3><ul><li><strong>参与方</strong>：MCP Client ➡️ MCP Server</li><li><strong>动作</strong>：当 Host 启动时，其内部的 MCP Client 会主动连接配置好的 MCP Server，并发起握手，协商协议版本和能力。</li><li><strong>通信格式</strong>采用 JSON-RPC 2.0。</li></ul>", 8)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "请求（Request）" }, { "id": "响应（Response）" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("请求（Request）", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("响应（Response）", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"jsonrpc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"method\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"initialize\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"params\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        \"protocolVersion\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2025-06-18\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "        \"capabilities\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {},")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        \"clientInfo\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"name\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"MyAIHost\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"version\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"1.0.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"jsonrpc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"result\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        \"protocolVersion\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2025-06-18\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        \"capabilities\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"tools\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": {} },")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        \"serverInfo\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"name\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"WeatherServer\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"version\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"1.2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[15] || (_cache[15] = createStaticVNode("<h3 id=\"步骤-2-获取工具列表-tools-discovery\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-2-获取工具列表-tools-discovery\"><span>步骤 2：获取工具列表 (Tools Discovery)</span></a></h3><ul><li><strong>参与方</strong>：MCP Client ➡️ MCP Server</li><li><strong>动作</strong>：握手成功后，MCP Client 向 Server 询问：“你有哪些工具可以提供？”</li><li><strong>响应</strong>包含 Server 返回的标准 MCP 工具描述及其 <code>inputSchema</code>。</li></ul>", 2)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "请求（Request）" }, { "id": "响应（Response）" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[4] || (_cache[4] = [createTextVNode("请求（Request）", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createTextVNode("响应（Response）", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [createBaseVNode("span", { class: "line" }, [
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{ "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "\"jsonrpc\""),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"2.0\""),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ", "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "\"id\""),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "2"),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ", "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "\"method\""),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": "),
				createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"tools/list\""),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " }")
			])])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [createBaseVNode("div", { class: "line-number" })])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"jsonrpc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"result\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "        \"tools\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                \"name\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"get_weather\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                \"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"查询天气\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                \"inputSchema\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                    \"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"object\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                    \"properties\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"city\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"string\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } },")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                    \"required\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"city\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        ]")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[16] || (_cache[16] = createStaticVNode("<h2 id=\"🔄-阶段二-格式转换与大模型推理\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#🔄-阶段二-格式转换与大模型推理\"><span>🔄 阶段二：格式转换与大模型推理</span></a></h2><h3 id=\"步骤-3-格式转换与注入上下文-translation-injection\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-3-格式转换与注入上下文-translation-injection\"><span>步骤 3：格式转换与注入上下文 (Translation &amp; Injection)</span></a></h3><ul><li><strong>参与方</strong>：MCP Host / Client ➡️ LLM</li><li><strong>动作</strong>：这是 MCP 最核心的“翻译”环节。MCP Client 拿到上述标准 JSON 后，将其<strong>转换</strong>成当前 LLM 能够理解的私有格式（例如 OpenAI 的 Function Calling 格式），并将其作为系统上下文（System Prompt）的一部分发送给 LLM。</li><li><strong>通信数据格式</strong>（以转换为 OpenAI 格式为例）： <ul><li><strong>发送给 LLM 的请求体</strong>：<div class=\"language-json line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"json\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-json\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;model&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;gpt-4o&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;messages&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [{ </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;role&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;user&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;content&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;帮我查一下北京的天气&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> }],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;tools&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">        // 经过转换后的格式</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">            &quot;type&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;function&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">            &quot;function&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">                &quot;name&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;get_weather&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">                &quot;parameters&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;type&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;object&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;properties&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;city&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;type&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;string&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } } }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div></li></ul></li></ul><h3 id=\"步骤-4-大模型推理与决策-reasoning\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-4-大模型推理与决策-reasoning\"><span>步骤 4：大模型推理与决策 (Reasoning)</span></a></h3><ul><li><strong>参与方</strong>：LLM（内部计算）</li><li><strong>动作</strong>：LLM 接收到用户指令和可用的工具列表，进行语义分析。它判断出需要调用 <code>get_weather</code> 工具，并提取出参数 <code>city=&quot;北京&quot;</code>。</li></ul><h2 id=\"⚙️-阶段三-工具执行与结果反馈\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#⚙️-阶段三-工具执行与结果反馈\"><span>⚙️ 阶段三：工具执行与结果反馈</span></a></h2><h3 id=\"步骤-5-解析响应并触发工具调用-tool-execution\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-5-解析响应并触发工具调用-tool-execution\"><span>步骤 5：解析响应并触发工具调用 (Tool Execution)</span></a></h3><ul><li><strong>参与方</strong>：LLM ➡️ MCP Host ➡️ MCP Client ➡️ MCP Server</li><li><strong>动作</strong>： <ol><li>LLM 返回带有 <code>tool_calls</code> 的响应给 Host。</li><li>Host/MCP Client 解析出 LLM 想要调用的工具名和参数。</li><li>MCP Client 将这些信息<strong>重新封装</strong>回标准的 MCP <code>tools/call</code> 请求，发送给 MCP Server。</li></ol></li></ul><p>下面依次展示 LLM 返回给 Host 的原始响应、MCP Client 发给 MCP Server 的请求和 Server 执行后返回的结果。</p>", 9)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "LLM 响应" },
			{ "id": "MCP 请求" },
			{ "id": "MCP 响应" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createTextVNode("LLM 响应", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[9] || (_cache[9] = [createTextVNode("MCP 请求", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[10] || (_cache[10] = [createTextVNode("MCP 响应", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"role\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"assistant\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"tool_calls\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"call_abc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"function\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"name\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"get_weather\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"arguments\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "\\\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "city"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "\\\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "\\\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "北京"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "\\\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "}\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    ]")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"jsonrpc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "3"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"method\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"tools/call\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"params\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"name\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"get_weather\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"arguments\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"city\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"北京\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab2: withCtx(({ value, isActive }) => [..._cache[13] || (_cache[13] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"jsonrpc\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"2.0\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "3"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"result\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"content\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": [{ "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"text\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"text\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"北京今天晴，气温 25°C\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }], "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"isError\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "false"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[17] || (_cache[17] = createStaticVNode("<h3 id=\"步骤-6-结果回填与最终生成-result-feedback-final-generation\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#步骤-6-结果回填与最终生成-result-feedback-final-generation\"><span>步骤 6：结果回填与最终生成 (Result Feedback &amp; Final Generation)</span></a></h3><ul><li><strong>参与方</strong>：MCP Client ➡️ LLM ➡️ 用户</li><li><strong>动作</strong>： <ol><li>MCP Client 拿到工具执行结果后，Host 将其组装成一条 <code>role: &quot;tool&quot;</code> 的消息，追加到之前的对话历史中。</li><li>再次将包含“问题 + 工具调用记录 + 工具执行结果”的完整对话历史发送给 LLM。</li><li>LLM 结合真实数据，生成最终的自然语言回复呈现给用户。</li></ol></li><li><strong>通信数据格式</strong>（第二次请求 LLM）：<div class=\"language-json line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"json\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-json\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  &quot;model&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;gpt-4o&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  &quot;messages&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;role&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;user&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;content&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;帮我查一下北京的天气&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> },</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;role&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;assistant&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;tool_calls&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#FFFFFF;\">...</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] }, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 上一步模型的决策</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;role&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;tool&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;tool_call_id&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;call_abc&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;name&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;get_weather&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">&quot;content&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;北京今天晴，气温 25°C&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 填入的真实结果</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div></li></ul><h2 id=\"💡-总结\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#💡-总结\"><span>💡 总结</span></a></h2><p>在整个流程中，<strong>大模型（LLM）始终被隔离在 MCP 协议之外</strong>。它只负责用自然语言和私有的 Function Call 格式做“大脑决策”，而所有底层的标准化通信（握手、发现、调用、传输）全部由 <strong>MCP Client</strong> 默默完成。这种设计完美解耦了模型与应用，让开发者可以随意更换底层的大模型，而无需修改任何工具侧的代码。</p><p>从上述阶段和步骤上来看，接入 MCP 只需要 <strong>MCP Host（宿主应用）</strong> 和 <strong>工具提供方（MCP Server）</strong> 去做适配工作，大模型（LLM）本身是完全不需要做任何更改的。</p><p>我们可以把这三者的分工再明确一下：</p><ul><li><strong>🔌 工具提供方 (MCP Server)</strong>：负责把自己的私有 API、数据库或本地能力，按照 MCP 的标准格式“包装”并暴露出来。</li><li><strong>💻 MCP Host（宿主应用）/大模型应用开发者 (集成 MCP Client)</strong>：负责在 AI 应用中内置一个“通用翻译官”（MCP Client）。它的工作是去发现这些标准工具，并把它们翻译成当前使用的大模型能听懂的私有格式（比如 OpenAI 的 Function Calling 格式）。</li><li><strong>🧠 大模型 (LLM)</strong>：它就像一个只管思考的大脑，只负责接收翻译好的指令、做决策并返回结果。<strong>它对底层的 MCP 协议一无所知，也不需要知道</strong>。无论底层接的是 MCP、私有插件还是其他协议，大模型接收到的永远是自己熟悉的调用格式。</li></ul><p>正因为这种完美的解耦设计，带来了两个巨大的好处：</p><ol><li><strong>对大模型厂商来说</strong>：他们不需要为市面上成千上万的新工具去单独开发适配器，只要 MCP Host（宿主应用）端做好了翻译，任何支持 Function Calling 的模型都能无缝使用 MCP 工具。</li><li><strong>对开发者/用户来说</strong>：你可以随意更换底层的大模型（比如今天用 GPT-4o，明天换成 Claude 3.5），而无需修改任何工具侧的代码，因为 MCP Client 会自动帮你完成不同模型的格式转换。</li></ol><p>所以，MCP 本质上就是一个<strong>专门为开发者和应用层设计的“万能插座”</strong>，它把所有的兼容性脏活累活都揽在了自己手里，从而让大模型能够专心地做它最擅长的推理工作。</p>", 10)),
		createVNode(_component_global_config)
	]);
}
var mcp_process_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "mcp-process.md" }, [["render", _sfc_render], ["__file", "mcp-process.md"]]);
export { _pageData, mcp_process_default as default };
