import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, Y as resolveComponent, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/articles/wechat-mini-program-sourcemap/sourcemap.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/articles/wechat-mini-program-sourcemap/sourcemap.html\",\"title\":\"Source Map\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"Source Map sourcesContent Source Map 文件里的sourcesContent属性，用于在出错的时候还原源代码，否则只能知道出错位置在源代码里的文件名、行、列信息，无法在控制台直观地看到。\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"Source Map\\\",\\\"dateModified\\\":\\\"2026-05-23T10:17:02.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/articles/wechat-mini-program-sourcemap/sourcemap.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"Source Map\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"Source Map sourcesContent Source Map 文件里的sourcesContent属性，用于在出错的时候还原源代码，否则只能知道出错位置在源代码里的文件名、行、列信息，无法在控制台直观地看到。\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-05-23T10:17:02.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-05-23T10:17:02.000Z\"}]]},\"git\":{\"createdTime\":1618406057000,\"updatedTime\":1779531422000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"9030638+wind-stone@users.noreply.github.com\",\"commits\":4,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":0.2,\"words\":61},\"filePathRelative\":\"frontend-fundamentals/articles/wechat-mini-program-sourcemap/sourcemap.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[0] || (_cache[0] = createBaseVNode("h1", {
			id: "source-map",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#source-map"
		}, [createBaseVNode("span", null, "Source Map")])], -1)),
		_cache[1] || (_cache[1] = createBaseVNode("h2", {
			id: "sourcescontent",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#sourcescontent"
		}, [createBaseVNode("span", null, "sourcesContent")])], -1)),
		_cache[2] || (_cache[2] = createBaseVNode("p", null, [
			createTextVNode("Source Map 文件里的"),
			createBaseVNode("code", null, "sourcesContent"),
			createTextVNode("属性，用于在出错的时候还原源代码，否则只能知道出错位置在源代码里的文件名、行、列信息，无法在控制台直观地看到。")
		], -1)),
		createVNode(_component_global_config)
	]);
}
var sourcemap_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "sourcemap.md" }, [["render", _sfc_render], ["__file", "sourcemap.md"]]);
export { _pageData, sourcemap_default as default };
