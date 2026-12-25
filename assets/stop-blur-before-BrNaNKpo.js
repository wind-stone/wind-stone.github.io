import { K as openBlock, L as createElementBlock, N as computed, O as vModelText, P as createBaseVNode, Q as withDirectives, V as defineComponent, et as ref, k as vShow, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/browser-env/events/blur/stop-blur-before.vue?vue&type=script&lang.ts
var stop_blur_before_vue_vue_type_script_lang_default = defineComponent({ setup() {
	const input = ref("");
	const isInputFocus = ref(false);
	return {
		input,
		isClearIconVisible: computed(() => {
			return isInputFocus.value && input.value.length > 0;
		}),
		handleBlur() {
			isInputFocus.value = false;
		},
		handleFocus() {
			console.log("focus");
			isInputFocus.value = true;
		},
		clear() {
			input.value = "";
		}
	};
} });
// docs/.vuepress/components/browser-env/events/blur/stop-blur-before.vue
var _hoisted_1 = { class: "stop-blur" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [withDirectives(createBaseVNode("input", {
		"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.input = $event),
		type: "text",
		class: "input",
		onBlur: _cache[1] || (_cache[1] = (...args) => _ctx.handleBlur && _ctx.handleBlur(...args)),
		onFocus: _cache[2] || (_cache[2] = (...args) => _ctx.handleFocus && _ctx.handleFocus(...args))
	}, null, 544), [[vModelText, _ctx.input]]), withDirectives(createBaseVNode("i", {
		class: "clear-icon",
		onClick: _cache[3] || (_cache[3] = (...args) => _ctx.clear && _ctx.clear(...args))
	}, "×", 512), [[vShow, _ctx.isClearIconVisible]])]);
}
var stop_blur_before_default = /*#__PURE__*/ _plugin_vue_export_helper_default(stop_blur_before_vue_vue_type_script_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-c935c7f1"],
	["__file", "stop-blur-before.vue"]
]);
export { stop_blur_before_default as default };
