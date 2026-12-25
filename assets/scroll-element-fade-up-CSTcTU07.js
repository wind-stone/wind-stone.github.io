import { K as openBlock, L as createElementBlock, M as Fragment, Q as withDirectives, V as defineComponent, it as toDisplayString, nt as normalizeClass, q as renderList, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/scroll-element-fade-up.vue?vue&type=script&setup=true&lang.ts
var DISTANCE = 100;
var DURATION = 500;
var scroll_element_fade_up_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "scroll-element-fade-up",
	setup(__props, { expose: __expose }) {
		__expose();
		const weakMap = /* @__PURE__ */ new WeakMap();
		const observer = typeof IntersectionObserver !== "undefined" && new IntersectionObserver((entries) => {
			for (const entry of entries) {
				const el = entry.target;
				if (entry.isIntersecting) {
					const animation = weakMap.get(el);
					animation && animation.play();
					observer.unobserve(el);
				}
			}
		});
		const isBelowViewport = (el) => {
			return el.getBoundingClientRect().top > window.innerHeight;
		};
		const __returned__ = {
			DISTANCE,
			DURATION,
			weakMap,
			observer,
			isBelowViewport,
			vSlideIn: {
				mounted(el) {
					if (!isBelowViewport(el)) return;
					const animation = el.animate([{
						transform: `translateY(${DISTANCE}px)`,
						opacity: .5
					}, {
						transform: "translateY(0px)",
						opacity: 1
					}], {
						duration: DURATION,
						easeing: "ease-out",
						fill: "forwards"
					});
					animation.pause();
					weakMap.set(el, animation);
					observer.observe(el);
				},
				unmounted(el) {
					observer.unobserve(el);
				}
			}
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/animation-effects/scroll-element-fade-up.vue
var _hoisted_1 = { class: "container" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createElementBlock(Fragment, null, renderList(10, (n) => {
		return withDirectives((openBlock(), createElementBlock("div", {
			key: n,
			class: normalizeClass(["item", `item-${n}`])
		}, [createTextVNode(toDisplayString(n), 1)], 2)), [[$setup["vSlideIn"]]]);
	}), 64))]);
}
var scroll_element_fade_up_default = /*#__PURE__*/ _plugin_vue_export_helper_default(scroll_element_fade_up_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-fdee9945"],
	["__file", "scroll-element-fade-up.vue"]
]);
export { scroll_element_fade_up_default as default };
