import { K as openBlock, L as createElementBlock, P as createBaseVNode, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/webgl-programming-guide/ch02/drawing-rectangle.vue?vue&type=script&setup=true&lang.ts
var drawing_rectangle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "drawing-rectangle",
	setup(__props, { expose: __expose }) {
		__expose();
		function main() {
			const canvas = document.getElementById("example");
			if (!canvas) {
				console.log("Failed to retrieve the <canvas> element");
				return false;
			}
			const ctx = canvas.getContext("2d");
			ctx.fillStyle = "rgba(0, 0, 255, 1.0)";
			ctx.fillRect(120, 10, 150, 150);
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
// docs/.vuepress/components/webgl-programming-guide/ch02/drawing-rectangle.vue
var _hoisted_1 = { class: "drawing-rectangle" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("canvas", {
		id: "example",
		width: "400",
		height: "400"
	}, " Please use a browser that supports \"canvas\" ", -1)])]);
}
var drawing_rectangle_default = /*#__PURE__*/ _plugin_vue_export_helper_default(drawing_rectangle_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "drawing-rectangle.vue"]]);
export { drawing_rectangle_default as default };
