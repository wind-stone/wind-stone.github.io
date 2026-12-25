import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/code-snippet/browser-env/rem/README.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/code-snippet/browser-env/rem/\",\"title\":\"rem 组件\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"rem 组件 移动端开发中，有时需要使用rem作为尺寸单位来做各个机型的适配。 如下介绍的是如何设置rem和通过less函数来做浏览器适配。 使用方式 Android 设置系统字体大小影响 rem 的值 在开发 APP 内的 h5 页面且使用上述的rem布局时，若改变 Android 机型的系统字体大小后，会导致页面布局错乱，其原因是，系统字体大小的改...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"rem 组件\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/code-snippet/browser-env/rem/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"rem 组件\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"rem 组件 移动端开发中，有时需要使用rem作为尺寸单位来做各个机型的适配。 如下介绍的是如何设置rem和通过less函数来做浏览器适配。 使用方式 Android 设置系统字体大小影响 rem 的值 在开发 APP 内的 h5 页面且使用上述的rem布局时，若改变 Android 机型的系统字体大小后，会导致页面布局错乱，其原因是，系统字体大小的改...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1508235319000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":8,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":2.35,\"words\":706},\"filePathRelative\":\"frontend-fundamentals/code-snippet/browser-env/rem/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[9] || (_cache[9] = createBaseVNode("h1", {
			id: "rem-组件",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#rem-组件"
		}, [createBaseVNode("span", null, "rem 组件")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#使用方式" }, {
			default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("使用方式", -1)])]),
			_: 1
		})]), createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#android-设置系统字体大小影响-rem-的值" }, {
			default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Android 设置系统字体大小影响 rem 的值", -1)])]),
			_: 1
		}), createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#方案一-客户端固定-webview-的默认字体大小-推荐" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("方案一: 客户端固定 webview 的默认字体大小（推荐）", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#方案二-获取系统字体大小后改写-html-的大小为百分比" }, {
				default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("方案二: 获取系统字体大小后改写 html 的大小为百分比", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#方案三-先设置再读取-不一致的话-重新设置" }, {
				default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("方案三: 先设置再读取，不一致的话，重新设置", -1)])]),
				_: 1
			})])
		])])])]),
		_cache[10] || (_cache[10] = createStaticVNode("<p>移动端开发中，有时需要使用<code>rem</code>作为尺寸单位来做各个机型的适配。</p><p>如下介绍的是如何设置<code>rem</code>和通过<code>less</code>函数来做浏览器适配。</p><h2 id=\"使用方式\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#使用方式\"><span>使用方式</span></a></h2><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 引入 rem/index.js 去动态修改 rootElement 的 font-size 值为屏幕款的 1/10</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> rem</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;./rem&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">/* 引入 rem/index.less 以便使用 .rem 函数 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">@import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;.rem/index.less&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">/* 其中 640 为该元素的设计稿宽度，单位是px（设计稿宽度为 640px，如需修改，可更改 rem/index.less 文件） */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.class-name</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    .rem(width, 640);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div>", 5)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "index.js" }, { "id": "index.less" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createTextVNode("index.js", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createTextVNode("index.less", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createBaseVNode("div", {
				class: "language-js line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "js",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-js" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "/**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " * "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "@"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "file"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " 初始化页面时设置 html 元素的 font-size 为屏幕宽度的 1/10")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " *       即屏幕宽度 = 10rem")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " * "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "@"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "author"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, ": wind-stone")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "window"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " window"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rootElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "documentElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "readyState"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'complete'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#4078F2",
					"--shiki-dark": "#61AFEF"
				} }, "        setBodyFontSize"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "();")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "addEventListener"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'DOMContentLoaded'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "completed"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "false"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "addEventListener"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'load'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "completed"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "false"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#4078F2",
					"--shiki-dark": "#61AFEF"
				} }, "    setRootElementFontSize"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "();")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    /**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     * 设置 html 根元素的 font-size")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " setRootElementFontSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    // 不能这样获取屏幕宽度，因为在低端 OPPO & VIVO 手机上会返回 980")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    // var rootElementWidth = window.innerWidth")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // 也可以这样获取屏幕宽度")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // var rootElementWidth = document.documentElement.clientWidth")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rootElementWidth"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " rootElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "getBoundingClientRect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "width"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " pxPerRem"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rootElementWidth"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " /"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 10"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        rootElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "fontSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " pxPerRem"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'px'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    /**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     * 设置 body 元素的 font-size（以便继承 font-size）")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " setBodyFontSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "fontSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " '14px'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    /**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     * DOMContentLoaded/load 完成之后执行")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "     */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " completed"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "removeEventListener"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'DOMContentLoaded'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "completed"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "removeEventListener"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'load'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "completed"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#4078F2",
					"--shiki-dark": "#61AFEF"
				} }, "        setBodyFontSize"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "();")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "})("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "window"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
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
			tab1: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
				class: "language-less line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "less",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-less" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "/**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " * @file rem 函数")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " * @author: wind-stone")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " * 使用示例：.rem(width, 640); 640为设计稿宽度，可以修改为需要的值")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, ".rem"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "@name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "@px"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, ")"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "{")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    @{name}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " @px"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#56B6C2"
					} }, " /"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 640"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#56B6C2"
					} }, " *"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 10"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "rem"),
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[11] || (_cache[11] = createStaticVNode("<h2 id=\"android-设置系统字体大小影响-rem-的值\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#android-设置系统字体大小影响-rem-的值\"><span>Android 设置系统字体大小影响 rem 的值</span></a></h2><p>在开发 APP 内的 h5 页面且使用上述的<code>rem</code>布局时，若改变 Android 机型的系统字体大小后，会导致页面布局错乱，其原因是，系统字体大小的改变，会覆盖上述用户自己修改的<code>html</code>的<code>font-size</code>（但覆盖的时机不确定），网上有如下几种解决方案。</p><p>参考：<a href=\"https://blog.csdn.net/u013778905/article/details/77972841\" target=\"_blank\" rel=\"noopener noreferrer\">rem布局在webview中页面错乱</a></p><h3 id=\"方案一-客户端固定-webview-的默认字体大小-推荐\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方案一-客户端固定-webview-的默认字体大小-推荐\"><span>方案一: 客户端固定 webview 的默认字体大小（推荐）</span></a></h3><p>安卓客户端通过<code>webview</code>配置<code>webview.getSettings().setTextZoom(100)</code>就可以禁止缩放，按照百分百显示。</p><h3 id=\"方案二-获取系统字体大小后改写-html-的大小为百分比\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方案二-获取系统字体大小后改写-html-的大小为百分比\"><span>方案二: 获取系统字体大小后改写 html 的大小为百分比</span></a></h3><p>此方案会先获取到系统字体大小，再将<code>html</code>元素的<code>font-size</code>设置为基于系统字体大小的百分比数值，以最终达到想要的<code>px</code>值。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">/**</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> * </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:italic;--shiki-dark:#C678DD;--shiki-dark-font-style:italic;\">@</span><span style=\"--shiki-light:#A626A4;--shiki-light-font-style:italic;--shiki-dark:#C678DD;--shiki-dark-font-style:italic;\">file</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> 初始化页面时设置 html 元素的 font-size 为屏幕宽度的 1/10</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> *       即屏幕宽度 = 10rem</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> * </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:italic;--shiki-dark:#C678DD;--shiki-dark-font-style:italic;\">@</span><span style=\"--shiki-light:#A626A4;--shiki-light-font-style:italic;--shiki-dark:#C678DD;--shiki-dark-font-style:italic;\">author</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">: wind-stone</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> document</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> rootElement</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">readyState</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;complete&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    setBodyFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">else</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;DOMContentLoaded&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">completed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;load&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">completed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  setRootElementFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /**</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     * 获取系统默认字体大小</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getSystemDefaultFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> d</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">createElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;p&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    d</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;1rem&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    d</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">display</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;none&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> head</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getElementsByTagName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;head&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">];</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    head</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">appendChild</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">d</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> defaultFontSize</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> parseFloat</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">      window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getComputedStyle</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">d</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">null</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">).</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getPropertyValue</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;width&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    );</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> defaultFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /**</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     * 设置 html 根元素的 font-size</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> setRootElementFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 不能这样获取屏幕宽度，因为在低端 OPPO &amp; VIVO 手机上会返回 980</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // var rootElementWidth = window.innerWidth</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 也可以这样获取屏幕宽度</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // var rootElementWidth = document.documentElement.clientWidth</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> rootElementWidth</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> rootElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getBoundingClientRect</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">width</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> pxPerRem</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> rootElementWidth</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> /</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 10</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // rootElement.style.fontSize = pxPerRem + &#39;px&#39;;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    rootElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">fontSize</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">rootElementWidth</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> /</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getSystemDefaultFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()) </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">*</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 100</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;%&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /**</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     * 设置 body 元素的 font-size（以便继承 font-size）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> setBodyFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">fontSize</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;14px&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /**</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     * DOMContentLoaded/load 完成之后执行</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">     */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> completed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">removeEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;DOMContentLoaded&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">completed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">removeEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;load&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">completed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    setBodyFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">})(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>此方案尽管经过测试是有效的，但是因为没有任何资料显示设置系统字体大小后系统覆盖<code>html</code>的<code>font-size</code>的时机，会存在通过<code>setRootElementFontSize</code>设置<code>html</code>的<code>font-size</code>之后系统再覆盖字体大小的可能。</p><p>PS: 关于这种方法，我猜测在<code>getSystemDefaultFontSize</code>方法里获取<code>div</code>元素的宽度时，就已经确定了系统默认字体大小了，因此之后改写<code>html</code>的<code>font-size</code>，就不会再被系统覆盖。</p><h3 id=\"方案三-先设置再读取-不一致的话-重新设置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方案三-先设置再读取-不一致的话-重新设置\"><span>方案三: 先设置再读取，不一致的话，重新设置</span></a></h3><p>此方案是先按要求设置<code>html</code>的<code>font-size</code>，再通过 DOM API 读取出来，对比设置值和读取值，若不一致，再按照比例再设置一次。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> htmlFontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(){</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> h</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> Math</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">max</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientHeight</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">innerHeight</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ||</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> w</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> Math</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">max</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientWidth</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">innerWidth</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ||</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> w</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> &gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> h</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#C678DD;\"> ?</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> h</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#C678DD;\"> :</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> w</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 720</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#C678DD;\"> ?</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 720</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#C678DD;\"> :</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> width</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> fz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ~~</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">*</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">100000</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">/</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">36</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">/</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">10000</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getElementsByTagName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;html&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">].</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">cssText</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;font-size: &#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> fz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;px&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> realfz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ~~</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">+</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getComputedStyle</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getElementsByTagName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;html&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">]).</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">fontSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">replace</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;px&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">*</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">10000</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">/</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">10000</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">fz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> !==</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> realfz</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">        document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getElementsByTagName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;html&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">].</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">cssText</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;font-size: &#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> fz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> *</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">fz</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> /</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> realfz</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">+</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;px&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p><code>~</code>是 NOT 操作符。对于浮点数，<code>~~value</code>可以代替<code>parseInt(value)</code>，且效率更高。</p><p>假设<code>fz</code>为<code>100</code>，得到的<code>realfz</code>为<code>200</code>，则将<code>html</code>的<code>font-size</code>设置为<code>50</code>时，最终得到的<code>realfz</code>就为一开始想要的<code>fz</code>即<code>100</code>了。</p>", 15)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
