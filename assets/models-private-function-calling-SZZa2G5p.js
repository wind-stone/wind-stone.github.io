import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/llm/knowledge/mcp/models-private-function-calling.md
var _pageData = JSON.parse("{\"path\":\"/llm/knowledge/mcp/models-private-function-calling.html\",\"title\":\"模型私有 Function calling 示例\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"模型私有 Function calling 示例 在 MCP 出现之前，各大模型厂商（如 OpenAI、Google、Anthropic 等）都有自己私有的 Function Calling 标准，参数结构和返回格式各不相同。 虽然各大厂商在定义工具（Function/Tool）时，底层的参数描述都采用了通用的 JSON Schema 标准（即如何描述...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"模型私有 Function calling 示例\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/llm/knowledge/mcp/models-private-function-calling.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"模型私有 Function calling 示例\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"模型私有 Function calling 示例 在 MCP 出现之前，各大模型厂商（如 OpenAI、Google、Anthropic 等）都有自己私有的 Function Calling 标准，参数结构和返回格式各不相同。 虽然各大厂商在定义工具（Function/Tool）时，底层的参数描述都采用了通用的 JSON Schema 标准（即如何描述...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1779267401000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":3,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":2.3,\"words\":689},\"filePathRelative\":\"llm/knowledge/mcp/models-private-function-calling.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[10] || (_cache[10] = createStaticVNode("<h1 id=\"模型私有-function-calling-示例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#模型私有-function-calling-示例\"><span>模型私有 Function calling 示例</span></a></h1><p>在 MCP 出现之前，各大模型厂商（如 OpenAI、Google、Anthropic 等）都有自己私有的 Function Calling 标准，参数结构和返回格式各不相同。</p><p>虽然各大厂商在定义工具（Function/Tool）时，底层的参数描述都采用了通用的 <strong>JSON Schema</strong> 标准（即如何描述一个字符串、数字或枚举），但在**请求（Request）<strong>和</strong>响应（Response）**的 API 结构上，OpenAI、Anthropic (Claude) 和 Google (Gemini) 确实有着明显的差异。</p><p>为了让你直观地感受到这些不同，我们以同一个“查询天气”的工具为例，看看这三大厂商具体的格式区别：</p><h3 id=\"请求格式\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#请求格式\"><span>请求格式</span></a></h3><p><span id=\"_1-openai-tools-数组与-tool-calls-响应\"></span><span id=\"_2-anthropic-claude-input-schema-与-tool-use-内容块\"></span><span id=\"_3-google-gemini-functiondeclarations\"></span></p><ul><li><strong>OpenAI</strong> 在 <code>tools</code> 数组里定义工具，每项都要用 <code>type: &quot;function&quot;</code> 标明类型，参数写在 <code>function.parameters</code> 中。</li><li><strong>Anthropic (Claude)</strong> 直接在 <code>tools</code> 的每一项中用 <code>input_schema</code> 描述参数，省去了 <code>function</code> 这一层嵌套。</li><li><strong>Google (Gemini)</strong> 用 <code>functionDeclarations</code> 声明工具。</li></ul>", 7)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "OpenAI" },
			{ "id": "Claude" },
			{ "id": "Gemini" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("OpenAI", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("Claude", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createTextVNode("Gemini", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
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
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// OpenAI 的请求格式")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"tools\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "            \"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"function\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "            \"function\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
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
					} }, "\"获取指定城市的天气\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                \"parameters\""), createBaseVNode("span", { style: {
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                    \"properties\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                        \"city\""),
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
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"城市名称\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                    },")]),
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
				} }, "        }")]),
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
			tab1: withCtx(({ value, isActive }) => [..._cache[4] || (_cache[4] = [createBaseVNode("div", {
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
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// Claude 的请求格式")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"tools\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "            \"name\""),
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
					} }, "            \"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"获取指定城市的天气\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "            \"input_schema\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "                // 注意：字段名是 input_schema")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                \"type\""),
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                \"properties\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                    \"city\""),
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
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"城市名称\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                \"required\""),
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
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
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
			tab2: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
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
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// Gemini 的请求格式")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"tools\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "            \"functionDeclarations\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "                // 注意：字段名是 functionDeclarations")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                    \"name\""),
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
					} }, "                    \"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"获取指定城市的天气\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                    \"parameters\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                        \"type\""),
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "                        \"properties\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                            \"city\""),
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
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "\"description\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"城市名称\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                        },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "                        \"required\""),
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
				} }, "                    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "                }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            ]")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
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
		_cache[11] || (_cache[11] = createStaticVNode("<h3 id=\"响应格式\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#响应格式\"><span>响应格式</span></a></h3><ul><li><strong>OpenAI</strong> 在 <code>tool_calls</code> 数组中返回调用指令，参数 <code>arguments</code> 是一个<strong>转义后的 JSON 字符串</strong>。</li><li><strong>Anthropic (Claude)</strong> 在 <code>content</code> 数组中返回类型为 <code>tool_use</code> 的内容块，参数 <code>input</code> 是一个<strong>原生的 JSON 对象</strong>。</li></ul>", 2)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "OpenAI" }, { "id": "Claude" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createTextVNode("OpenAI", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createTextVNode("Claude", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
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
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// OpenAI 的响应格式")]),
				createTextVNode("\n"),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"content\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "null"),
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "            \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"call_abc123\""),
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
					} }, "            \"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"function\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "            \"function\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": {")]),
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
					} }, "                \"arguments\""),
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
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " // 注意：这里是字符串，需要手动 JSON.parse")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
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
			tab1: withCtx(({ value, isActive }) => [..._cache[9] || (_cache[9] = [createBaseVNode("div", {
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
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// Claude 的响应格式")]),
				createTextVNode("\n"),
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
				} }, "    \"content\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ": [")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "            \"type\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"tool_use\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 注意：类型标识在这里")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "            \"id\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ": "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"toolu_xyz789\""),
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
					} }, "            \"name\""),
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
					} }, "            \"input\""),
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
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 注意：这里直接是对象，不需要 JSON.parse")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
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
		_cache[12] || (_cache[12] = createStaticVNode("<h3 id=\"总结对比\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#总结对比\"><span>总结对比</span></a></h3><table><thead><tr><th style=\"text-align:left;\">维度</th><th style=\"text-align:left;\">OpenAI (GPT)</th><th style=\"text-align:left;\">Anthropic (Claude)</th><th style=\"text-align:left;\">Google (Gemini)</th></tr></thead><tbody><tr><td style=\"text-align:left;\"><strong>请求字段名</strong></td><td style=\"text-align:left;\"><code>tools[].function.parameters</code></td><td style=\"text-align:left;\"><code>tools[].input_schema</code></td><td style=\"text-align:left;\"><code>tools[].functionDeclarations</code></td></tr><tr><td style=\"text-align:left;\"><strong>响应结构</strong></td><td style=\"text-align:left;\"><code>message.tool_calls[]</code></td><td style=\"text-align:left;\"><code>content[].tool_use</code></td><td style=\"text-align:left;\"><code>candidates[].functionCall</code></td></tr><tr><td style=\"text-align:left;\"><strong>参数格式</strong></td><td style=\"text-align:left;\"><strong>JSON 字符串</strong> (需解析)</td><td style=\"text-align:left;\"><strong>原生 JSON 对象</strong></td><td style=\"text-align:left;\">通常为原生对象</td></tr></tbody></table><p>正是因为这些在字段命名、嵌套层级以及数据类型上的不一致，导致开发者如果想同时兼容这三家模型，就需要写大量的适配代码（胶水代码）。而 MCP 的出现，正是为了抹平这些底层协议差异，让开发者用一套标准就能对接所有大模型。</p>", 3)),
		createVNode(_component_global_config)
	]);
}
var models_private_function_calling_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "models-private-function-calling.md" }, [["render", _sfc_render], ["__file", "models-private-function-calling.md"]]);
export { _pageData, models_private_function_calling_default as default };
