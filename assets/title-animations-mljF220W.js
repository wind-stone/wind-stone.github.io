import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, et as ref, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/text-effects/title-animations.vue?vue&type=script&setup=true&lang.ts
var title_animations_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "title-animations",
	setup(__props, { expose: __expose }) {
		__expose();
		const dom = ref();
		onMounted(() => {
			if (dom.value) {
				let index = 0;
				[...dom.value.children].forEach((p) => {
					p.innerHTML = p.textContent.split("").map((char) => {
						return `<span style="animation-delay: ${index++ * .1}s">${char}</span>`;
					}).join("");
				});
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
// docs/.vuepress/components/animation-effects/text-effects/title-animations.vue
var _hoisted_1 = {
	ref: "dom",
	class: "title-animations"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [
		createBaseVNode("p", { class: "title first-line" }, " 这是 ", -1),
		createBaseVNode("p", { class: "title second-line" }, " 风动之石 ", -1),
		createBaseVNode("p", { class: "title third-line" }, " 的 blog ", -1)
	])], 512);
}
var title_animations_default = /*#__PURE__*/ _plugin_vue_export_helper_default(title_animations_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "title-animations.vue"]]);
export { title_animations_default as default };
