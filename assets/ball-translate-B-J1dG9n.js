import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, et as ref, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/animation-delay/ball-translate.vue?vue&type=script&setup=true&lang.ts
var defaultValue = .5;
var ball_translate_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ball-translate",
	setup(__props, { expose: __expose }) {
		__expose();
		const ballRef = ref();
		const rangeRef = ref(0);
		const onInputChange = (e) => {
			onRangeChange(e.target.value);
		};
		const onRangeChange = (value) => {
			ballRef.value.style.setProperty("--delay", `${-value}s`);
		};
		onMounted(() => {
			onRangeChange(defaultValue);
		});
		const __returned__ = {
			ballRef,
			rangeRef,
			defaultValue,
			onInputChange,
			onRangeChange
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/animation-effects/animation-delay/ball-translate.vue
var _hoisted_1 = { class: "container" };
var _hoisted_2 = {
	ref: "ballRef",
	class: "ball"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, null, 512), createBaseVNode("input", {
		ref: "rangeRef",
		type: "range",
		max: "1",
		min: "0",
		step: "0.01",
		value: $setup.defaultValue,
		onInput: $setup.onInputChange
	}, null, 544)]);
}
var ball_translate_default = /*#__PURE__*/ _plugin_vue_export_helper_default(ball_translate_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-98294f5a"],
	["__file", "ball-translate.vue"]
]);
export { ball_translate_default as default };
