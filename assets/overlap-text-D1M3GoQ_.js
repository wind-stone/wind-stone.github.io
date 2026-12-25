import { K as openBlock, L as createElementBlock, V as defineComponent, W as onMounted, et as ref, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/text-effects/overlap-text.vue?vue&type=script&setup=true&lang.ts
var overlap_text_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "overlap-text",
	setup(__props, { expose: __expose }) {
		__expose();
		const dom = ref();
		onMounted(() => {
			if (dom.value) {
				const len = dom.value.textContent.length;
				dom.value.innerHTML = dom.value.textContent.split("").map((text, index) => `<span style="z-index: ${len - index}">${text}</span>`).join("");
			}
		});
		const __returned__ = { dom };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/animation-effects/text-effects/overlap-text.vue
var _hoisted_1 = {
	ref: "dom",
	class: "overlap-text"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, " CROSS OVER ", 512);
}
var overlap_text_default = /*#__PURE__*/ _plugin_vue_export_helper_default(overlap_text_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-74d54a61"],
	["__file", "overlap-text.vue"]
]);
export { overlap_text_default as default };
