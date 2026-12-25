import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { n as initShaders, t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
// docs/.vuepress/components/webgl-programming-guide/ch05/multi-attribute-size.vue?vue&type=script&setup=true&lang.ts
var multi_attribute_size_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "multi-attribute-size",
	setup(__props, { expose: __expose }) {
		__expose();
		var VSHADER_SOURCE = "attribute vec4 a_Position;\nattribute float a_PointSize;\nvoid main() {\n  gl_Position = a_Position;\n  gl_PointSize = a_PointSize;\n}\n";
		var FSHADER_SOURCE = "void main() {\n  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);\n}\n";
		function main() {
			var canvas = document.getElementById("webgl");
			var gl = getWebGLContext(canvas);
			if (!gl) {
				console.log("Failed to get the rendering context for WebGL");
				return;
			}
			if (!initShaders(gl, VSHADER_SOURCE, FSHADER_SOURCE)) {
				console.log("Failed to intialize shaders.");
				return;
			}
			var n = initVertexBuffers(gl);
			if (n < 0) {
				console.log("Failed to set the positions of the vertices");
				return;
			}
			gl.clearColor(0, 0, 0, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.POINTS, 0, n);
		}
		function initVertexBuffers(gl) {
			var vertices = new Float32Array([
				0,
				.5,
				-.5,
				-.5,
				.5,
				-.5
			]);
			var n = 3;
			var sizes = new Float32Array([
				10,
				20,
				30
			]);
			var vertexBuffer = gl.createBuffer();
			var sizeBuffer = gl.createBuffer();
			if (!vertexBuffer || !sizeBuffer) {
				console.log("Failed to create the buffer object");
				return -1;
			}
			gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
			var a_Position = gl.getAttribLocation(gl.program, "a_Position");
			if (a_Position < 0) {
				console.log("Failed to get the storage location of a_Position");
				return -1;
			}
			gl.vertexAttribPointer(a_Position, 2, gl.FLOAT, false, 0, 0);
			gl.enableVertexAttribArray(a_Position);
			gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);
			var a_PointSize = gl.getAttribLocation(gl.program, "a_PointSize");
			if (a_PointSize < 0) {
				console.log("Failed to get the storage location of a_PointSize");
				return -1;
			}
			gl.vertexAttribPointer(a_PointSize, 1, gl.FLOAT, false, 0, 0);
			gl.enableVertexAttribArray(a_PointSize);
			gl.bindBuffer(gl.ARRAY_BUFFER, null);
			return n;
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
			main,
			initVertexBuffers
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/webgl-programming-guide/ch05/multi-attribute-size.vue
var _hoisted_1 = { class: "multi-attribute-size" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var multi_attribute_size_default = /*#__PURE__*/ _plugin_vue_export_helper_default(multi_attribute_size_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "multi-attribute-size.vue"]]);
export { multi_attribute_size_default as default };
