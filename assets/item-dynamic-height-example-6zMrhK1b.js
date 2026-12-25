import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, Z as withCtx, it as toDisplayString, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { t as item_dynamic_height_default } from "./item-dynamic-height-BVl0H0Kh.js";
// docs/.vuepress/components/animation-effects/virtual-scroll/item-dynamic-height-example.vue?vue&type=script&setup=true&lang.ts
var item_dynamic_height_example_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "item-dynamic-height-example",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			list: new Array(100).fill(0).map((_, index) => {
				const lines = index % 3 + 1;
				return {
					id: String(index),
					name: `${index}、${new Array(lines).fill(0).map(() => "虚拟列表元素占满").join("\n")}`
				};
			}),
			VirtualScroll: item_dynamic_height_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/animation-effects/virtual-scroll/item-dynamic-height-example.vue
var _hoisted_1 = { class: "container" };
var _hoisted_2 = { class: "item" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createVNode($setup["VirtualScroll"], {
		list: $setup.list,
		"buffer-count": 5
	}, {
		default: withCtx(({ item }) => [createBaseVNode("div", _hoisted_2, toDisplayString(item.name), 1)]),
		_: 1
	}, 8, ["list"])]);
}
var item_dynamic_height_example_default = /*#__PURE__*/ _plugin_vue_export_helper_default(item_dynamic_height_example_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-80e923a2"],
	["__file", "item-dynamic-height-example.vue"]
]);
export { item_dynamic_height_example_default as default };
