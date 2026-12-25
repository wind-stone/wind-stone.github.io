import { K as openBlock, L as createElementBlock, P as createBaseVNode, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/css/css-spec/margin-collapse/box-self.vue
var _sfc_main = {};
var _hoisted_1 = { class: "example" };
function _sfc_render(_ctx, _cache) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "ctn" }, [createBaseVNode("div", { class: "last" }), createBaseVNode("p", null, "需要注意，该段落之前的 .last 元素的上下外边距实际上已经折叠了，但是通过 DevTools --> Elements --> Styles 查看外边距时，视觉显示的却是没折叠的情况，但是这段文字是位于 .last 元素上下外边距折叠之后的外边距之下的，可打开 DevTools 查看页面元素详细查看")], -1)])]);
}
var box_self_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-14881b3a"],
	["__file", "box-self.vue"]
]);
export { box_self_default as default };
