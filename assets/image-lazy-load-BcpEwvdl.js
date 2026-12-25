import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/browser-env/html-dom/image/image-lazy-load.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/browser-env/html-dom/image/image-lazy-load.html\",\"title\":\"图片 - 懒加载\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"图片 - 懒加载 图片的懒加载其实就是延迟加载图片，仅当图片出现在可视区域内（或离可视区域有一定距离时）才开始加载图片。 对于有大量图片的网页来说，懒加载可以避免在打开网页时同时加载过多资源，起到性能优化的作用。 原理 初始加载时不设置img的src属性（或者src属性设置成占位图片地址），将真实的图片地址放置在 data-src属性里，后续当图片进入...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"图片 - 懒加载\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/browser-env/html-dom/image/image-lazy-load.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"图片 - 懒加载\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"图片 - 懒加载 图片的懒加载其实就是延迟加载图片，仅当图片出现在可视区域内（或离可视区域有一定距离时）才开始加载图片。 对于有大量图片的网页来说，懒加载可以避免在打开网页时同时加载过多资源，起到性能优化的作用。 原理 初始加载时不设置img的src属性（或者src属性设置成占位图片地址），将真实的图片地址放置在 data-src属性里，后续当图片进入...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1503402837000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":7,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":1.97,\"words\":590},\"filePathRelative\":\"frontend-fundamentals/browser-env/html-dom/image/image-lazy-load.md\",\"autoDesc\":true}");
var _sfc_main = { name: "image-lazy-load.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[10] || (_cache[10] = createBaseVNode("h1", {
			id: "图片-懒加载",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#图片-懒加载"
		}, [createBaseVNode("span", null, "图片 - 懒加载")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#原理" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("原理", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#相关插件" }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("相关插件", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#如何判断图片处于页面可视区域" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("如何判断图片处于页面可视区域？", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#计算元素相对于视口的位置" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("计算元素相对于视口的位置", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#方法三-原生-intersectionobserver-函数" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("方法三：原生 IntersectionObserver 函数", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#工具函数" }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("工具函数", -1)])]),
					_: 1
				})])
			])])
		])]),
		_cache[11] || (_cache[11] = createStaticVNode("<p>图片的懒加载其实就是延迟加载图片，仅当图片出现在可视区域内（或离可视区域有一定距离时）才开始加载图片。</p><p>对于有大量图片的网页来说，懒加载可以避免在打开网页时同时加载过多资源，起到性能优化的作用。</p><h2 id=\"原理\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#原理\"><span>原理</span></a></h2><p>初始加载时不设置<code>img</code>的<code>src</code>属性（或者<code>src</code>属性设置成占位图片地址），将真实的图片地址放置在 <code>data-src</code>属性里，后续当图片进入到页面的可视区域后，将<code>data-src</code>属性值取出赋值给<code>src</code>属性，此时再去请求图片</p><h2 id=\"相关插件\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#相关插件\"><span>相关插件</span></a></h2><h2 id=\"如何判断图片处于页面可视区域\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#如何判断图片处于页面可视区域\"><span>如何判断图片处于页面可视区域？</span></a></h2><h3 id=\"计算元素相对于视口的位置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#计算元素相对于视口的位置\"><span>计算元素相对于视口的位置</span></a></h3><p><strong>方法一（推荐）</strong> 使用 <code>Element.getBoundingClientRect()</code>。它返回的 <code>DOMRect</code> 对象包含元素的尺寸（<code>width</code>、<code>height</code>）及其相对于视口左上角的位置（<code>top</code>、<code>left</code>、<code>right</code>、<code>bottom</code>）。</p><p><strong>方法二</strong> 通过 <code>offsetTop</code>、<code>offsetLeft</code> 和滚动距离 <code>scrollTop</code>、<code>scrollLeft</code> 计算元素相对于视口的位置。</p><p><span id=\"方法一-getboundingclientrect-推荐\"></span><span id=\"方法二-offsettop-offsetleft、scrolltop-srollleft\"></span></p>", 10)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "getBoundingClientRect" }, { "id": "offsetTop" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createTextVNode("getBoundingClientRect", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createTextVNode("offsetTop", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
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
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " isInViewport"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "el"),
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
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " rect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " el"),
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
					} }, "()")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " getViewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " vpHeight"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "width")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " vpWidth"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "height")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " rect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " rect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " vpHeight"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "         0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " rect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " rect"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " vpWidth")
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
			tab1: withCtx(({ value, isActive }) => [..._cache[9] || (_cache[9] = [createBaseVNode("div", {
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
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " isInViewport"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "el"),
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
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " scrollOffset"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " getScrollOffset"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " scrollTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " scrollOffset"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "scrollTop")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " scrollLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " scrollOffset"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "scrollLeft")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " getViewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " vpHeight"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "height")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " vpWidth"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " viewportSize"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "width")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " height"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " el"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "offsetHeight")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " width"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " el"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "offsetWidth")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " elPos"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " getElementPosition"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "el"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " offsetLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " elPos"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "offsetLeft")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " offsetTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " elPos"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "offsetTop")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "height"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " offsetTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " scrollTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " offsetTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " scrollTop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " vpHeight"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "         -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "width"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " offsetLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " scrollLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " offsetLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " scrollLeft"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " vpWidth")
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
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[12] || (_cache[12] = createStaticVNode("<h3 id=\"方法三-原生-intersectionobserver-函数\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方法三-原生-intersectionobserver-函数\"><span>方法三：原生 IntersectionObserver 函数</span></a></h3><p>Referrence:</p><ul><li><a href=\"https://github.com/justjavac/the-front-end-knowledge-you-may-dont-know/issues/10\" target=\"_blank\" rel=\"noopener noreferrer\">justjavac：IntersectionObserver #10</a></li><li><a href=\"http://www.ruanyifeng.com/blog/2016/11/intersectionobserver_api.html\" target=\"_blank\" rel=\"noopener noreferrer\">阮一峰：IntersectionObserver API 使用教程</a></li><li><a href=\"https://segmentfault.com/a/1190000010744417\" target=\"_blank\" rel=\"noopener noreferrer\">原生JS实现最简单的图片懒加载</a></li></ul><h3 id=\"工具函数\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#工具函数\"><span>工具函数</span></a></h3><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 获取视口尺寸</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getViewportSize</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">win</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">innerWidth</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> !==</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> undefined</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">innerWidth</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      height</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">innerHeight</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">document</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">compatMode</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;CSS1Compat&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 标准模式下的 IE（或任何浏览器）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientWidth</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      height</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientHeight</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 怪异模式下的浏览器</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientWidth</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    height</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">clientHeight</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 获取元素距离文档的距离</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getElementPosition</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">el</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> offsetLeft</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">offsetTop</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  while</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">el</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> !==</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> undefined</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    offsetLeft</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> el</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">offsetLeft</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    offsetTop</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> el</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">offsetTop</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    el</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> el</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">offsetParent</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    offsetLeft</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    offsetTop</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 获取文档的滚动距离</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getScrollOffset</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">win</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">pageXOffset</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> !==</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> undefined</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 除了 IE8 及更早版本，其他浏览器都能用</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      scrollTop</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">pageYOffset</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      scrollLeft</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">pageXOffset</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> win</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">document</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">compatMode</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;CSS1Compat&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 标准模式下的 IE（或任何浏览器）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      scrollTop</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">scrollTop</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">      scrollLeft</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">documentElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">scrollLeft</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 怪异模式下的浏览器</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    scrollTop</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">scrollTop</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    scrollLeft</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">scrollLeft</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div>", 5)),
		createVNode(_component_global_config)
	]);
}
var image_lazy_load_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "image-lazy-load.md"]]);
export { _pageData, image_lazy_load_default as default };
