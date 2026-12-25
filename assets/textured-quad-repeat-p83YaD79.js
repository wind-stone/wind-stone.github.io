import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
import { n as initShaders, t as getWebGLContext } from "./cuon-utils-kWB9r1I3.js";
import { t as sky_default } from "./sky-D7bAPEj1.js";
// docs/.vuepress/components/webgl-programming-guide/ch05/textured-quad-repeat.vue?vue&type=script&setup=true&lang.ts
var textured_quad_repeat_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "textured-quad-repeat",
	setup(__props, { expose: __expose }) {
		__expose();
		var VSHADER_SOURCE = "attribute vec4 a_Position;\nattribute vec2 a_TexCoord;\nvarying vec2 v_TexCoord;\nvoid main() {\n  gl_Position = a_Position;\n  v_TexCoord = a_TexCoord;\n}\n";
		var FSHADER_SOURCE = "#ifdef GL_ES\nprecision mediump float;\n#endif\nuniform sampler2D u_Sampler;\nvarying vec2 v_TexCoord;\nvoid main() {\n  gl_FragColor = texture2D(u_Sampler, v_TexCoord);\n}\n";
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
			if (!initTextures(gl, n)) {
				console.log("Failed to intialize the texture.");
				return;
			}
		}
		function initVertexBuffers(gl) {
			var verticesTexCoords = new Float32Array([
				-.5,
				.5,
				-.3,
				1.7,
				-.5,
				-.5,
				-.3,
				-.2,
				.5,
				.5,
				1.7,
				1.7,
				.5,
				-.5,
				1.7,
				-.2
			]);
			var n = 4;
			var vertexTexCoordBuffer = gl.createBuffer();
			if (!vertexTexCoordBuffer) {
				console.log("Failed to create the buffer object");
				return -1;
			}
			gl.bindBuffer(gl.ARRAY_BUFFER, vertexTexCoordBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, verticesTexCoords, gl.STATIC_DRAW);
			var FSIZE = verticesTexCoords.BYTES_PER_ELEMENT;
			var a_Position = gl.getAttribLocation(gl.program, "a_Position");
			if (a_Position < 0) {
				console.log("Failed to get the storage location of a_Position");
				return -1;
			}
			gl.vertexAttribPointer(a_Position, 2, gl.FLOAT, false, FSIZE * 4, 0);
			gl.enableVertexAttribArray(a_Position);
			var a_TexCoord = gl.getAttribLocation(gl.program, "a_TexCoord");
			if (a_TexCoord < 0) {
				console.log("Failed to get the storage location of a_TexCoord");
				return -1;
			}
			gl.vertexAttribPointer(a_TexCoord, 2, gl.FLOAT, false, FSIZE * 4, FSIZE * 2);
			gl.enableVertexAttribArray(a_TexCoord);
			gl.bindBuffer(gl.ARRAY_BUFFER, null);
			return n;
		}
		function initTextures(gl, n) {
			var texture = gl.createTexture();
			if (!texture) {
				console.log("Failed to create the texture object");
				return false;
			}
			var u_Sampler = gl.getUniformLocation(gl.program, "u_Sampler");
			if (!u_Sampler) {
				console.log("Failed to get the storage location of u_Sampler");
				return false;
			}
			var image = new Image();
			if (!image) {
				console.log("Failed to create the image object");
				return false;
			}
			image.onload = function() {
				loadTexture(gl, n, texture, u_Sampler, image);
			};
			image.src = sky_default;
			return true;
		}
		function loadTexture(gl, n, texture, u_Sampler, image) {
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
			gl.uniform1i(u_Sampler, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, n);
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
			initVertexBuffers,
			initTextures,
			loadTexture
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/webgl-programming-guide/ch05/textured-quad-repeat.vue
var _hoisted_1 = { class: "textured-quad-repeat" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "webgl",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var textured_quad_repeat_default = /*#__PURE__*/ _plugin_vue_export_helper_default(textured_quad_repeat_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "textured-quad-repeat.vue"]]);
export { textured_quad_repeat_default as default };
