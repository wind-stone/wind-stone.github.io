import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/browser-env/compatibility/input-delay/README.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/browser-env/compatibility/input-delay/\",\"title\":\"非视口内 input 输入延迟\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"非视口内 input 输入延迟 问题描述 UIWebView 环境下，如果 input 标签不在视口范围内，当该 input 聚焦 focus 的时候，输入将会产生延迟，更严重的会导致页面卡死。 结论：UIWebView 的 bug（也有可能是 feature） 复现：使用 iOS 系统，打开一款 APP 如支付宝、淘宝等，扫码打开测试页面 解决方案 ...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"非视口内 input 输入延迟\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/browser-env/compatibility/input-delay/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"非视口内 input 输入延迟\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"非视口内 input 输入延迟 问题描述 UIWebView 环境下，如果 input 标签不在视口范围内，当该 input 聚焦 focus 的时候，输入将会产生延迟，更严重的会导致页面卡死。 结论：UIWebView 的 bug（也有可能是 feature） 复现：使用 iOS 系统，打开一款 APP 如支付宝、淘宝等，扫码打开测试页面 解决方案 ...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1499432594000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":14,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":3.59,\"words\":1076},\"filePathRelative\":\"frontend-fundamentals/browser-env/compatibility/input-delay/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[12] || (_cache[12] = createBaseVNode("h1", {
			id: "非视口内-input-输入延迟",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#非视口内-input-输入延迟"
		}, [createBaseVNode("span", null, "非视口内 input 输入延迟")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#问题描述" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("问题描述", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#问题产生" }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("问题产生", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#解决方案" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("解决方案", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#不推荐-方案一-scale-0" }, {
				default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("（不推荐）方案一：scale(0)", -1)])]),
				_: 1
			})]), createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#推荐-方案二-输入框祖先元素-fixed-定位" }, {
				default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("（推荐）方案二：输入框祖先元素 fixed 定位", -1)])]),
				_: 1
			})])])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#html-示例" }, {
				default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("html 示例", -1)])]),
				_: 1
			})])
		])]),
		_cache[13] || (_cache[13] = createStaticVNode("<h2 id=\"问题描述\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#问题描述\"><span>问题描述</span></a></h2><p>UIWebView 环境下，如果 input 标签不在视口范围内，当该 input 聚焦 focus 的时候，输入将会产生延迟，更严重的会导致页面卡死。</p><ul><li>结论：UIWebView 的 bug（也有可能是 feature）</li><li>复现：使用 iOS 系统，打开一款 APP 如支付宝、淘宝等，扫码打开测试页面</li><li>解决方案 <ul><li>方案一：（不推荐使用）将 input 放在视口范围内，并设置 transform: scale(0)，但是低版本 iOS 下，键盘不能将输入区域顶起</li><li>方案二：（推荐）给输入框的父级的父级或其祖先元素添加 fixed 定位</li></ul></li></ul><h2 id=\"问题产生\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#问题产生\"><span>问题产生</span></a></h2><figure><img src=\"/assets/square-input-RoVqPwuI.png\" alt=\"滴滴方块输入框\" tabindex=\"0\" loading=\"lazy\"><figcaption>滴滴方块输入框</figcaption></figure>", 5)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "HTML" },
			{ "id": "CSS" },
			{ "id": "JavaScript" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createTextVNode("HTML", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createTextVNode("CSS", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createTextVNode("JavaScript", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[9] || (_cache[9] = [createBaseVNode("div", {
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
					} }, " class"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"input-wrapper\""),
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
					} }, "\"hidden-input-ctn\""),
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
					} }, "input"),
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
					} }, "\"hidden-input\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " type"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"tel\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " maxLength"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"4\""),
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
					} }, "\"displayed-input-ctn\""),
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
					} }, "span"),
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
					} }, "\"square\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "span"),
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
					} }, "span"),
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
					} }, "\"square\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "span"),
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
					} }, "span"),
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
					} }, "\"square\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "span"),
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
					} }, "span"),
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
					} }, "\"square\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "></"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "span"),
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
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[10] || (_cache[10] = [createBaseVNode("div", {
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "<style>")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "  .input-wrapper"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    position: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "relative"),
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
					} }, "    width: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "230"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    margin: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "200"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, " auto"),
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
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "  .displayed-input-ctn"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    font-size: "), createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "0")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "  .displayed-input-ctn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .square"),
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
					} }, "    display: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "inline-block"),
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
					} }, "    width: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "48"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    height: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "48"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    margin-right: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "10"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    border: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, " solid"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " #"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#D19A66"
					} }, "e5e5e5"),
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
					} }, "    border-radius: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    font-size: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "30"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    line-height: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "50"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
					} }, "    vertical-align: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "middle"),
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
					} }, "    color: "),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    text-align: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "center"),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "  .displayed-input-ctn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .square"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#56B6C2"
					} }, ":last-child"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    margin-right: "), createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "0")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, "  .hidden-input-ctn"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    position: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "absolute"),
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
					} }, "    width: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "100"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "%"),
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
					} }, "    height: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "100"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "%"),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "  .hidden-input-ctn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " .hidden-input"),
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
					} }, "    position: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#D19A66"
					} }, "relative"),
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
					} }, "    top: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "    /* 问题就处在 left 这里，这样导致 input 不在视口范围内 */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    left: "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "-1000"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E06C75"
					} }, "px"),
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
				} }, "</style>")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab2: withCtx(({ value, isActive }) => [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  var inputWrapper = document.querySelector('.input-wrapper')")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  var hiddenInput = document.querySelector('.hidden-input')")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  var squares = document.querySelectorAll('.displayed-input-ctn .square')")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  var squaresLen = squares.length")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  inputWrapper.addEventListener('click', function () "), createBaseVNode("span", { style: {
					"--shiki-light": "#CA1243",
					"--shiki-dark": "#C678DD"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "    hiddenInput"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "focus"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#CA1243",
					"--shiki-dark": "#C678DD"
				} }, "  }"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ", false)")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  hiddenInput.addEventListener('input', function () "), createBaseVNode("span", { style: {
					"--shiki-light": "#CA1243",
					"--shiki-dark": "#C678DD"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "    var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, " this"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "value")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "    for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " squaresLen"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "      squares["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, ".textContent = value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " || ''")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "  }, false)")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "<\/script>")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[14] || (_cache[14] = createStaticVNode("<p>滴滴的密码/图形验证码采取的是如下图所示的输入框，采取四个方框来替代传统的 input 输入框，其实现逻辑大概是上面这样的。（请忽略方框高亮，demo 里没有实现）</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .hidden-input</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">relative</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  top: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /* 问题就处在 left 这里，这样导致 input 不在视口范围内 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  left: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">-1000</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>请重点关注 css 里最后一条规则，这里 left 的声明导致 input 元素跑到视口范围之外，导致用户无法直接见到且无法感知到 input 的存在，此时，如果让 input 元素 focus 并进行输入，在 UIWebView 里将产生严重的延迟，十分影响用户体验。</p><p>（纯属）猜测：可能是 webview 的实现策略，简言之就是故意这么做的，而原因可能是&quot;input 在视口内，可以让用户看到自己亲手输入，防止产生安全问题&quot;，而 input 在视口外时，故意产生输入延迟，以警示用户。</p><h2 id=\"解决方案\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#解决方案\"><span>解决方案</span></a></h2><h3 id=\"不推荐-方案一-scale-0\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#不推荐-方案一-scale-0\"><span>（不推荐）方案一：scale(0)</span></a></h3><p>如何解决呢？</p><p>只有一个思路：只能将 input 放在视口内，且让用户感知不到 input 的存在。</p><p>input 放在视口内好办，但是让用户感知不到 input 的存在，这一点有些困难。 我们尝试了各种方法，都不能解决这个问题，这些方法不能解决的原因分为这几类：</p><ol><li>input 聚焦 focus 时不能弹出键盘 <ul><li>设置 input 或者其父元素 的可见性为 visibility: hidden;</li><li>设置 input 的 height: 0</li></ul></li><li>input 有光标出现 <ul><li>设置 input 及其父元素为 z-index: -999</li><li>设置 position: absolute 且设置 clip （裁剪）属性</li><li>设置 opacity: 0</li></ul></li><li>input 无法获取焦点 <ul><li>input 的 type=&quot;hidden&quot;</li></ul></li></ol><p>目前（已知）只有一个方法解决：</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .hidden-input</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /* 完美解决不能弹出键盘和光标问题 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  transform: </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">scale</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"推荐-方案二-输入框祖先元素-fixed-定位\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#推荐-方案二-输入框祖先元素-fixed-定位\"><span>（推荐）方案二：输入框祖先元素 fixed 定位</span></a></h3><p>经过与滴滴 webapp 登录 sdk 实现对比发现，如果在 input 祖先元素（不包括父级元素）添加 fixed 定位，可将 input 定位到视口范围之外而不引起输入延迟的问题。</p><div class=\"language-css line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"css\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-css\"><span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.input-wrapper</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  /* 关键解决代码 */</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">fixed</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  left: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  right: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">230</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  margin-top: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">200</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  font-size: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .square</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  display: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">inline-block</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">48</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">48</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  margin-right: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">10</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  border: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">1</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\"> solid</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> #</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">e5e5e5</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  border-radius: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">2</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  font-size: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">30</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  line-height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">50</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  vertical-align: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">middle</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">red</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  text-align: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">center</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .square</span><span style=\"--shiki-light:#986801;--shiki-dark:#56B6C2;\">:last-child</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  margin-right: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">absolute</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">100</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">%</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">100</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">%</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">.hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .hidden-input</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">relative</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  top: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  left: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">-1000</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>如上代码所示，fixed 定位加在 input-wrapper 元素上，还可以加在 input-wrapper 元素的祖先元素上，但是不能加在 hidden-input-ctn 和 hidden-input 元素上。</p><h2 id=\"html-示例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#html-示例\"><span>html 示例</span></a></h2><div class=\"language-html line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"html\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-html\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;!</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">DOCTYPE</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> html</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">html</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">head</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">meta</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> charset</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;utf-8&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">meta</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> name</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;viewport&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">        content</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">meta</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> name</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;x5-cache&quot;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> content</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;disable&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">title</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;方框输入框&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">title</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .input-wrapper</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">relative</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">230</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      margin: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">200</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\"> auto</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      font-size: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .square</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      display: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">inline-block</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">48</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">48</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      margin-right: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">10</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      border: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">1</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\"> solid</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> #</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#D19A66;\">e5e5e5</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      border-radius: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">2</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      font-size: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">30</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      line-height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">50</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">px</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      vertical-align: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">middle</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      color: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">red</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      text-align: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">center</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .displayed-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .square</span><span style=\"--shiki-light:#986801;--shiki-dark:#56B6C2;\">:last-child</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      margin-right: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      position: </span><span style=\"--shiki-light:#383A42;--shiki-dark:#D19A66;\">absolute</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      width: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">100</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">%</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      height: </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">100</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">%</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">    .hidden-input-ctn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> .hidden-input</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      transform: </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">scale</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">style</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">head</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;input-wrapper&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;hidden-input-ctn&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">input</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;hidden-input&quot;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> type</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;tel&quot;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> maxLength</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;4&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;displayed-input-ctn&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;square&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;square&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;square&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> class</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;square&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">div</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">script</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> inputWrapper</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">querySelector</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;.input-wrapper&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> hiddenInput</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">querySelector</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;.hidden-input&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> squares</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">querySelectorAll</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;.displayed-input-ctn .square&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> squaresLen</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> squares</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">length</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    inputWrapper</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;click&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">      hiddenInput</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">focus</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    hiddenInput</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;input&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">      var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> value</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\"> this</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">value</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">      for</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> &lt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> squaresLen</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">++</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">        squares</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">].</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">textContent</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">||</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">script</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">html</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div>", 18)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
