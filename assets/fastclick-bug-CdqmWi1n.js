const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/fastclick-CxWfujLX.js","assets/app-MQ8Lei1_.js"])))=>i.map(i=>d[i]);
import { K as openBlock, L as createElementBlock, P as createBaseVNode, nt as normalizeClass, st as __toESM, t as _plugin_vue_export_helper_default, w as __vitePreloadThunk } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/browser-env/scroll/fastclick-bug.vue
var _sfc_main = {
	name: "VueTapFastclickBug",
	data() {
		return { div2Bg: false };
	},
	mounted() {
		__vitePreloadThunk(() => import("./fastclick-CxWfujLX.js").then((m) => /* @__PURE__ */ __toESM(m.default)).then((Fastclick) => () => {
			Fastclick.attach(document.body);
		}), __vite__mapDeps([0,1]));
	},
	methods: {
		clickDiv1() {
			this.$refs.div2.click();
		},
		clickDiv2() {
			this.div2Bg = !this.div2Bg;
		}
	}
};
var _hoisted_1 = { class: "fastclick-bug" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", {
		class: "div1",
		onClick: _cache[0] || (_cache[0] = (...args) => $options.clickDiv1 && $options.clickDiv1(...args))
	}, " div1，点击此处，将在 div1 的 click 回调里触发 div2.click() "), createBaseVNode("div", {
		ref: "div2",
		class: normalizeClass(["div2", { "div2-bg": $data.div2Bg }]),
		onClick: _cache[1] || (_cache[1] = (...args) => $options.clickDiv2 && $options.clickDiv2(...args))
	}, " div2，div2 的 click 回调里将 tootle 背景色 ", 2)]);
}
var fastclick_bug_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-9a252761"],
	["__file", "fastclick-bug.vue"]
]);
export { fastclick_bug_default as default };
