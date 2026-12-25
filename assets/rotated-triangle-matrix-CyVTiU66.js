import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { n as initShaders, t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
// docs/.vuepress/components/webgl-programming-guide/ch03/rotated-triangle-matrix.vue?vue&type=script&setup=true&lang.ts
var rotated_triangle_matrix_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "rotated-triangle-matrix",
	setup(__props, { expose: __expose }) {
		__expose();
		var VSHADER_SOURCE = "attribute vec4 a_Position;\nuniform mat4 u_xformMatrix;\nvoid main() {\n  gl_Position = u_xformMatrix * a_Position;\n}\n";
		var FSHADER_SOURCE = "void main() {\n  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);\n}\n";
		var ANGLE = 90;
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
			var radian = Math.PI * ANGLE / 180;
			var cosB = Math.cos(radian), sinB = Math.sin(radian);
			var xformMatrix = new Float32Array([
				cosB,
				sinB,
				0,
				0,
				-sinB,
				cosB,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1
			]);
			var u_xformMatrix = gl.getUniformLocation(gl.program, "u_xformMatrix");
			if (!u_xformMatrix) {
				console.log("Failed to get the storage location of u_xformMatrix");
				return;
			}
			gl.uniformMatrix4fv(u_xformMatrix, false, xformMatrix);
			gl.clearColor(0, 0, 0, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLES, 0, n);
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
			var vertexBuffer = gl.createBuffer();
			if (!vertexBuffer) {
				console.log("Failed to create the buffer object");
				return false;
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
			get ANGLE() {
				return ANGLE;
			},
			set ANGLE(v) {
				ANGLE = v;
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
// docs/.vuepress/components/webgl-programming-guide/ch03/rotated-triangle-matrix.vue
var _hoisted_1 = { class: "rotated-triangle-matrix" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var rotated_triangle_matrix_default = /*#__PURE__*/ _plugin_vue_export_helper_default(rotated_triangle_matrix_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "rotated-triangle-matrix.vue"]]);
export { rotated_triangle_matrix_default as default };
