import { J as renderSlot, K as openBlock, L as createElementBlock, P as createBaseVNode, nt as normalizeClass, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/code-snippet/vue-components/base-marquee/index.vue
var _sfc_main = {
	data() {
		return {
			timer: null,
			liHeight: 0,
			transition: false
		};
	},
	mounted() {
		this.initSize();
		this.timer = setInterval(this.showMarquee, 3e3);
	},
	destroyed() {
		clearInterval(this.timer);
	},
	methods: {
		initSize() {
			this.liHeight = this.$refs.marqueeList.firstElementChild.offsetHeight || 0;
			this.$refs.baseMarquee.style.height = this.liHeight + "px";
		},
		setMarqueeUlMarginTop(height) {
			if (this.$refs.marqueeList) this.$refs.marqueeList.style.marginTop = -height + "px";
		},
		showMarquee() {
			this.transition = true;
			this.setMarqueeUlMarginTop(this.liHeight);
		},
		transitionend() {
			this.transition = false;
			setTimeout(() => {
				const marqueeList = this.$refs.marqueeList;
				marqueeList.appendChild(marqueeList.firstElementChild);
				this.setMarqueeUlMarginTop(0);
			}, 0);
		}
	}
};
var _hoisted_1 = {
	ref: "baseMarquee",
	class: "base-marquee"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", {
		ref: "marqueeList",
		class: normalizeClass(["marquee-list", { "transition-top": $data.transition }]),
		onTransitionend: _cache[0] || (_cache[0] = (...args) => $options.transitionend && $options.transitionend(...args))
	}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 34)], 512);
}
var base_marquee_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-5864935b"],
	["__file", "index.vue"]
]);
export { base_marquee_default as default };
