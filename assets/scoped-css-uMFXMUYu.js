import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/vue/vue-series/vuejs/scoped-css.md
var _pageData = JSON.parse("{\"path\":\"/vue/vue-series/vuejs/scoped-css.html\",\"title\":\"Scoped CSS\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"Scoped CSS 使用 转换结果： 渲染规则 给组件内的（不包括子组件）所有 DOM 节点添加唯一的data-v属性(形如data-v-24167b06a) 子组件的根节点会添加属于父组件的data-v属性，但根节点之下的 DOM 不会添加输入父组件的data-v属性 在每条（编译后生成的）CSS 规则的最后一个选择器之后，再添加一data-v属性...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"Scoped CSS\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/vue/vue-series/vuejs/scoped-css.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"Scoped CSS\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"Scoped CSS 使用 转换结果： 渲染规则 给组件内的（不包括子组件）所有 DOM 节点添加唯一的data-v属性(形如data-v-24167b06a) 子组件的根节点会添加属于父组件的data-v属性，但根节点之下的 DOM 不会添加输入父组件的data-v属性 在每条（编译后生成的）CSS 规则的最后一个选择器之后，再添加一data-v属性...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1533973348000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":7,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":4.69,\"words\":1406},\"filePathRelative\":\"vue/vue-series/vuejs/scoped-css.md\",\"autoDesc\":true}");
var _sfc_main = { name: "scoped-css.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[22] || (_cache[22] = createBaseVNode("h1", {
			id: "scoped-css",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#scoped-css"
		}, [createBaseVNode("span", null, "Scoped CSS")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#使用" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("使用", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#渲染规则" }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("渲染规则", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#深度作用选择器" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("深度作用选择器", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#问题的产生" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("问题的产生", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#解决方案" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("解决方案", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#其他情况" }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("其他情况", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#父子组件都有scoped" }, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("父子组件都有scoped", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#父子组件都无scoped" }, {
						default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("父子组件都无scoped", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#父组件无scoped-子组件有scoped" }, {
						default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("父组件无scoped，子组件有scoped", -1)])]),
						_: 1
					})])
				])])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#最佳实践" }, {
				default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode("最佳实践", -1)])]),
				_: 1
			})])
		])]),
		_cache[23] || (_cache[23] = createStaticVNode("<h2 id=\"使用\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#使用\"><span>使用</span></a></h2><div class=\"language-html line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"html\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-html\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">template</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;hello&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;world&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">template</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">style</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> lang</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;less&quot;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> scoped</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">333</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .world</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">444</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>转换结果：</p>", 3)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "HTML" }, { "id": "CSS" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[10] || (_cache[10] = [createTextVNode("HTML", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[11] || (_cache[11] = [createTextVNode("CSS", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
				class: "language-html line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "html",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-html" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"hello\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"world\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[13] || (_cache[13] = [createBaseVNode("div", {
				class: "language-css line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "css",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-css" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".hello"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "333"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".hello"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .world"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "444"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
			_: 1
		}),
		_cache[24] || (_cache[24] = createStaticVNode("<h2 id=\"渲染规则\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#渲染规则\"><span>渲染规则</span></a></h2><ul><li>给组件内的（不包括子组件）所有 DOM 节点添加唯一的<code>data-v</code>属性(形如<code>data-v-24167b06a</code>) <ul><li>子组件的根节点会添加属于父组件的<code>data-v</code>属性，但根节点之下的 DOM 不会添加输入父组件的<code>data-v</code>属性</li></ul></li><li>在每条（编译后生成的）CSS 规则的最后一个选择器之后，再添加一<code>data-v</code>属性选择器（如<code>[data-v-24167b06a]</code>）,以便这条规则仅对该组件内拥有该<code>data-v</code>属性的 DOM 节点生效</li></ul><h2 id=\"深度作用选择器\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#深度作用选择器\"><span>深度作用选择器</span></a></h2><h3 id=\"问题的产生\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#问题的产生\"><span>问题的产生</span></a></h3><p>若是父组件的样式是<code>scoped</code>，如何在父组件里，覆盖子组件里 DOM 元素的样式呢？</p>", 5)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "父组件" }, { "id": "子组件" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[14] || (_cache[14] = [createTextVNode("父组件", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[15] || (_cache[15] = [createTextVNode("子组件", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[16] || (_cache[16] = [createBaseVNode("div", {
				class: "language-html line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "html",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-html" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "template"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"hello\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"world\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#E06C75"
					} }, "ChildComponent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#E06C75"
					} }, "ChildComponent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "template"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "script"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " ChildComponent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './ChildComponent'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'HelloWorld'"),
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
					} }, "  components"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    ChildComponent")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "script"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " lang"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"less\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " scoped"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, ".hello"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "333"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .world"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "444"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "  button"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    background-color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "green"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				])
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
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[17] || (_cache[17] = [createBaseVNode("div", {
				class: "language-html line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "html",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-html" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "template"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"child-component\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "button"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">你好</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "button"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "template"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "script"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'ChildComponent'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "script"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " lang"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"less\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "button"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    background-color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "red"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				])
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
		_cache[25] || (_cache[25] = createStaticVNode("<p>子组件 <code>ChildComponent</code> 将 <code>button</code> 的背景色设为 <code>red</code>。父组件 <code>HelloWorld</code> 想把它改为 <code>green</code>，但父组件的样式加了 <code>scoped</code>，按钮的背景色仍然是 <code>red</code>。</p><p>最终渲染出来的 HTML 和 CSS 如下所示。</p>", 2)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "HTML" }, { "id": "CSS" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[18] || (_cache[18] = [createTextVNode("HTML", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[19] || (_cache[19] = [createTextVNode("CSS", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[20] || (_cache[20] = [createBaseVNode("div", {
				class: "language-html line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "html",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-html" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"hello\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#FFFFFF"
					} }, "\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"world\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"child-component\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "button"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">你好</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "button"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "div"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				])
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
			tab1: withCtx(({ value, isActive }) => [..._cache[21] || (_cache[21] = [createBaseVNode("div", {
				class: "language-css line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "css",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-css" }, [
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<!-- "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "子组件样式 --"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "button"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  background-color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "red"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "<!-- "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "父组件样式 --"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".hello"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "333"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".hello"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .world"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "#"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "444"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".hello"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " button"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "data-v-469af010"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  background-color: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "green"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
		_cache[26] || (_cache[26] = createStaticVNode("<p>最终编译出的 CSS 里，关于<code>button</code>的规则里，<code>button</code>选择器后追加了属性选择器<code>[data-v-469af010]</code>。但是在渲染出的 HTML 里，<code>button</code>元素并没有<code>data-v-469af010</code>属性，导致父组件样式里声明的背景颜色<code>green</code>实际上并没有覆盖子组件里<code>button</code>的背景颜色<code>red</code>。</p><p>这是什么原因呢？</p><p>正如之前渲染规则里所说，若组件存在子组件，则仅有子组件的根节点会有<code>data-v</code>属性，子组件根节点之下的 DOM 节点不会有<code>data-v</code>组件（前提是子组件的 CSS 是非 scoped 的）。此时，如果想覆盖子组件内 DOM 元素的样式，将变得较为困难。因为在父组件 CSS 的每条规则的最后，都会添加<code>data-v</code>属性选择器，而子组件内的 DOM 节点是没有父组件的<code>data-v</code>属性的，最终导致在父组件里无法覆盖子组件里 DOM 元素的样式。</p><h3 id=\"解决方案\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#解决方案\"><span>解决方案</span></a></h3><p>针对以上的问题，<code>vue-loader</code>给出了解决方案，就是使用深度作用选择器。</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;style </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">lang=&quot;less&quot; scoped</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">333</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .world</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">444</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /* button 元素选择器前添加 /deep/ 深度作用选择器 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#000000;--shiki-dark:#FFFFFF;\">  /deep/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">green</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/style&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>父组件里在<code>button</code>元素选择器前添加<code>/deep/</code>深度作用选择器，最终生产的 CSS 如下所示。</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;!-- </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">子组件样式 --</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">red</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;!-- </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">父组件样式 --</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">]</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">333</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .world</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">]</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">444</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">] </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">green</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>加上深度选择器之后，<code>data-v</code>属性选择器将加在声明时的<code>/deep/</code>选择器之前的选择器上（此例里是加在<code>.hello</code>选择器上），而不是最后一个选择器上（此例里是<code>button</code>选择器），父元素最终覆盖了子组件里 DOM 元素的样式。</p><p>注意：</p><ul><li><code>/deep/</code>这种写法是用在预处理器里的，常规的 CSS 里，可以使用<code>&gt;&gt;&gt;</code>来替换掉<code>/deep/</code></li></ul><h3 id=\"其他情况\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#其他情况\"><span>其他情况</span></a></h3><p>上述示例是基于父组件有<code>scoped</code>、子组件无<code>scoped</code>来阐述的，我们顺便将另外几种情况也说明一下。</p><h4 id=\"父子组件都有scoped\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#父子组件都有scoped\"><span>父子组件都有<code>scoped</code></span></a></h4><div class=\"language-html line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"html\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-html\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> data-v-469af010</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;hello&quot;</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#FFFFFF;\">&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> data-v-469af010</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;world&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> data-v-71c74cf1</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> data-v-469af010</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;child-component&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> data-v-71c74cf1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;你好&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>父子组件都使用<code>scoped</code>，渲染出的 HTML 如上所示。</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;style </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">lang=&quot;less&quot; scoped</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">333</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .world</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">444</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /* button 元素选择器前添加 /deep/ 深度作用选择器 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#000000;--shiki-dark:#FFFFFF;\">  /deep/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">green</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/style&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>我们依然在父组件里使用深度选择器，最终产出的 CSS 如下所示。</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;!-- </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">子组件样式 --</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-71c74cf1</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">]</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">red</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;!-- </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">父组件样式 --</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">]</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">333</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .world</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">]</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">#</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">444</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hello</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">data-v-469af010</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">] </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  background-color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">green</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>可以看到，尽管父子组件都添加了<code>scoped</code>，但是使用深度选择器之后，父组件里的选择器<code>.hello[data-v-469af010] button</code>的优先级高于子组件里的选择器<code>button[data-v-71c74cf1]</code>，最终父组件成功改写子组件的样式。</p><h4 id=\"父子组件都无scoped\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#父子组件都无scoped\"><span>父子组件都无<code>scoped</code></span></a></h4><p>这种情况比较简单，无需使用深度选择器，只需要加大在父组件里选择器的优先级即可覆盖子组件里的样式。</p><h4 id=\"父组件无scoped-子组件有scoped\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#父组件无scoped-子组件有scoped\"><span>父组件无<code>scoped</code>，子组件有<code>scoped</code></span></a></h4><h2 id=\"最佳实践\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#最佳实践\"><span>最佳实践</span></a></h2><ul><li>通用组件/基础组件，不要添加<code>scoped</code><ul><li>方便调用方覆盖样式</li></ul></li><li>业务组件，可以添加<code>scoped</code><ul><li>防止被全局样式覆盖</li><li>防止组件内的样式影响子组件的样式</li></ul></li></ul><p>参考：</p><ul><li><a href=\"https://vue-loader.vuejs.org/zh-cn/features/scoped-css.html\" target=\"_blank\" rel=\"noopener noreferrer\">vue-loader: 有作用域的 CSS</a></li><li><a href=\"https://cn.vuejs.org/v2/style-guide/index.html#%E4%B8%BA%E7%BB%84%E4%BB%B6%E6%A0%B7%E5%BC%8F%E8%AE%BE%E7%BD%AE%E4%BD%9C%E7%94%A8%E5%9F%9F-%E5%BF%85%E8%A6%81\" target=\"_blank\" rel=\"noopener noreferrer\">Vue.js 风格指南-为组件样式设置作用域</a></li></ul>", 27)),
		createVNode(_component_global_config)
	]);
}
var scoped_css_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "scoped-css.md"]]);
export { _pageData, scoped_css_default as default };
