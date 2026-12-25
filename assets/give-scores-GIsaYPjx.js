import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, et as ref, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/animation-delay/give-scores.vue?vue&type=script&setup=true&lang.ts
var defaultValue = 0;
var give_scores_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "give-scores",
	setup(__props, { expose: __expose }) {
		__expose();
		const faceRef = ref();
		const rangeRef = ref(0);
		const onInputChange = (e) => {
			onRangeChange(e.target.value);
		};
		const onRangeChange = (value) => {
			faceRef.value.style.setProperty("--delay", `${-value}s`);
		};
		onMounted(() => {
			onRangeChange(defaultValue);
		});
		const __returned__ = {
			faceRef,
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
// docs/.vuepress/components/animation-effects/animation-delay/give-scores.vue
var _hoisted_1 = { class: "container" };
var _hoisted_2 = { class: "content" };
var _hoisted_3 = {
	ref: "faceRef",
	class: "face"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: "title" }, " 你对我们的印象是： ", -1)), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [..._cache[0] || (_cache[0] = [
		createBaseVNode("div", { class: "eye left-eye" }, null, -1),
		createBaseVNode("div", { class: "eye right-eye" }, null, -1),
		createBaseVNode("div", { class: "mouse" }, null, -1)
	])], 512), createBaseVNode("input", {
		ref: "rangeRef",
		type: "range",
		max: "1",
		min: "0",
		step: "0.01",
		value: $setup.defaultValue,
		onInput: $setup.onInputChange
	}, null, 544)])]);
}
var give_scores_default = /*#__PURE__*/ _plugin_vue_export_helper_default(give_scores_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-f027b0ac"],
	["__file", "give-scores.vue"]
]);
export { give_scores_default as default };
