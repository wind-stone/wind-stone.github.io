import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
// docs/.vuepress/components/webgl-programming-guide/ch02/hello-canvas.vue?vue&type=script&setup=true&lang.ts
var hello_canvas_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "hello-canvas",
	setup(__props, { expose: __expose }) {
		__expose();
		function main() {
			const canvas = document.getElementById("webgl");
			const gl = getWebGLContext(canvas);
			if (!gl) {
				console.log("Failed to get the rendering context for WebGL");
				return;
			}
			gl.clearColor(0, 0, 0, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
		}
		onMounted(() => {
			main();
		});
		const __returned__ = { main };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/webgl-programming-guide/ch02/hello-canvas.vue
var _hoisted_1 = { class: "hello-canvas" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var hello_canvas_default = /*#__PURE__*/ _plugin_vue_export_helper_default(hello_canvas_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "hello-canvas.vue"]]);
export { hello_canvas_default as default };
