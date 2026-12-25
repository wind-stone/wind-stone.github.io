import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { n as initShaders, t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
import { t as Matrix4 } from "./cuon-matrix-CNx-Ojch.js";
// docs/.vuepress/components/webgl-programming-guide/ch07/z-fighting.vue?vue&type=script&setup=true&lang.ts
var z_fighting_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "z-fighting",
	setup(__props, { expose: __expose }) {
		__expose();
		var VSHADER_SOURCE = "attribute vec4 a_Position;\nattribute vec4 a_Color;\nuniform mat4 u_ViewProjMatrix;\nvarying vec4 v_Color;\nvoid main() {\n  gl_Position = u_ViewProjMatrix * a_Position;\n  v_Color = a_Color;\n}\n";
		var FSHADER_SOURCE = "#ifdef GL_ES\nprecision mediump float;\n#endif\nvarying vec4 v_Color;\nvoid main() {\n  gl_FragColor = v_Color;\n}\n";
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
				console.log("Failed to set the vertex information");
				return;
			}
			gl.clearColor(0, 0, 0, 1);
			gl.enable(gl.DEPTH_TEST);
			var u_ViewProjMatrix = gl.getUniformLocation(gl.program, "u_ViewProjMatrix");
			if (!u_ViewProjMatrix) {
				console.log("Failed to get the storage locations of u_ViewProjMatrix");
				return;
			}
			var viewProjMatrix = new Matrix4();
			viewProjMatrix.setPerspective(30, canvas.width / canvas.height, 1, 100);
			viewProjMatrix.lookAt(3.06, 2.5, 10, 0, 0, -2, 0, 1, 0);
			gl.uniformMatrix4fv(u_ViewProjMatrix, false, viewProjMatrix.elements);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
			gl.enable(gl.POLYGON_OFFSET_FILL);
			gl.drawArrays(gl.TRIANGLES, 0, n / 2);
			gl.polygonOffset(1, 1);
			gl.drawArrays(gl.TRIANGLES, n / 2, n / 2);
		}
		function initVertexBuffers(gl) {
			var verticesColors = new Float32Array([
				0,
				2.5,
				-5,
				.4,
				1,
				.4,
				-2.5,
				-2.5,
				-5,
				.4,
				1,
				.4,
				2.5,
				-2.5,
				-5,
				1,
				.4,
				.4,
				0,
				3,
				-5,
				1,
				.4,
				.4,
				-3,
				-3,
				-5,
				1,
				1,
				.4,
				3,
				-3,
				-5,
				1,
				1,
				.4
			]);
			var n = 6;
			var vertexColorbuffer = gl.createBuffer();
			if (!vertexColorbuffer) {
				console.log("Failed to create the buffer object");
				return -1;
			}
			gl.bindBuffer(gl.ARRAY_BUFFER, vertexColorbuffer);
			gl.bufferData(gl.ARRAY_BUFFER, verticesColors, gl.STATIC_DRAW);
			var FSIZE = verticesColors.BYTES_PER_ELEMENT;
			var a_Position = gl.getAttribLocation(gl.program, "a_Position");
			if (a_Position < 0) {
				console.log("Failed to get the storage location of a_Position");
				return -1;
			}
			gl.vertexAttribPointer(a_Position, 3, gl.FLOAT, false, FSIZE * 6, 0);
			gl.enableVertexAttribArray(a_Position);
			var a_Color = gl.getAttribLocation(gl.program, "a_Color");
			if (a_Color < 0) {
				console.log("Failed to get the storage location of a_Color");
				return -1;
			}
			gl.vertexAttribPointer(a_Color, 3, gl.FLOAT, false, FSIZE * 6, FSIZE * 3);
			gl.enableVertexAttribArray(a_Color);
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
// docs/.vuepress/components/webgl-programming-guide/ch07/z-fighting.vue
var _hoisted_1 = { class: "z-fighting" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1), createBaseVNode("p", { id: "nearFar" }, "The near and far values are displayed here.", -1)])]);
}
var z_fighting_default = /*#__PURE__*/ _plugin_vue_export_helper_default(z_fighting_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "z-fighting.vue"]]);
export { z_fighting_default as default };
