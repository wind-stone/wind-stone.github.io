import { K as openBlock, L as createElementBlock, P as createBaseVNode, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/css/css-spec/margin-collapse/complicated.vue
var _sfc_main = { name: "MarginCollapseComplicated" };
var _hoisted_1 = { class: "example" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "ctn" }, [
		createBaseVNode("div", { class: "float" }, " 浮动元素 "),
		createBaseVNode("div", { class: "clear-float" }),
		createBaseVNode("div", { class: "last" }),
		createBaseVNode("div", null, "这是 .ctn 元素的最后一个子元素")
	], -1), createBaseVNode("p", null, "这是 .ctn 元素的兄弟元素", -1)])]);
}
var complicated_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-2afef1fd"],
	["__file", "complicated.vue"]
]);
export { complicated_default as default };
