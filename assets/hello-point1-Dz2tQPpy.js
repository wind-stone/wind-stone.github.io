import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { n as initShaders, t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
// docs/.vuepress/components/webgl-programming-guide/ch02/hello-point1.vue?vue&type=script&setup=true&lang.ts
var hello_point1_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "hello-point1",
	setup(__props, { expose: __expose }) {
		__expose();
		var VSHADER_SOURCE = "void main() {\n  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);\n  gl_PointSize = 10.0;\n}\n";
		var FSHADER_SOURCE = "void main() {\n  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);\n}\n";
		function main() {
			const canvas = document.getElementById("webgl");
			var gl = getWebGLContext(canvas);
			if (!gl) {
				console.log("Failed to get the rendering context for WebGL");
				return;
			}
			if (!initShaders(gl, VSHADER_SOURCE, FSHADER_SOURCE)) {
				console.log("Failed to intialize shaders.");
				return;
			}
			gl.clearColor(0, 0, 0, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.POINTS, 0, 1);
		}
		onMounted(() => {
			main();
		});
		const __returned__ = {
			get VSHADER_SOURCE() {
				return VSHADER_SOURCE;
			},
			set VSHADER_SOURCE(v) {
				VSHADER_SOURCE = v;
			},
			get FSHADER_SOURCE() {
				return FSHADER_SOURCE;
			},
			set FSHADER_SOURCE(v) {
				FSHADER_SOURCE = v;
			},
			main
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/webgl-programming-guide/ch02/hello-point1.vue
var _hoisted_1 = { class: "hello-point1" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var hello_point1_default = /*#__PURE__*/ _plugin_vue_export_helper_default(hello_point1_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "hello-point1.vue"]]);
export { hello_point1_default as default };
