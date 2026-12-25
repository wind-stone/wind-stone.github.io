import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, Y as resolveComponent, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/webgl-programming-guide/examples/book.md
var _pageData = JSON.parse("{\"path\":\"/webgl-programming-guide/examples/book.html\",\"title\":\"电子书\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"电子书 WebGL 编程指南-PDF 电子书\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"电子书\\\",\\\"dateModified\\\":\\\"2025-12-10T08:57:39.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/webgl-programming-guide/examples/book.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"电子书\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"电子书 WebGL 编程指南-PDF 电子书\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2025-12-10T08:57:39.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2025-12-10T08:57:39.000Z\"}]]},\"git\":{\"createdTime\":1765357059000,\"updatedTime\":1765357059000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"9030638+wind-stone@users.noreply.github.com\",\"commits\":1,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":0.06,\"words\":17},\"filePathRelative\":\"webgl-programming-guide/examples/book.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[0] || (_cache[0] = createBaseVNode("h1", {
			id: "电子书",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#电子书"
		}, [createBaseVNode("span", null, "电子书")])], -1)),
		_cache[1] || (_cache[1] = createBaseVNode("p", null, [createBaseVNode("a", { href: "/pdf/webgl-programming-guide.pdf" }, "WebGL 编程指南-PDF 电子书")], -1)),
		createVNode(_component_global_config)
	]);
}
var book_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "book.md" }, [["render", _sfc_render], ["__file", "book.md"]]);
export { _pageData, book_default as default };
