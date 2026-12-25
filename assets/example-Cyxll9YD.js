import base_marquee_default from "./base-marquee-DsAPKvQH.js";
import { F as createBlock, K as openBlock, L as createElementBlock, M as Fragment, P as createBaseVNode, Y as resolveComponent, Z as withCtx, it as toDisplayString, q as renderList, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_BaseMarquee = resolveComponent("BaseMarquee");
	return openBlock(), createBlock(_component_BaseMarquee, { class: "base-marquee" }, {
		default: withCtx(() => [(openBlock(), createElementBlock(Fragment, null, renderList(10, (i) => {
			return createBaseVNode("div", {
				key: i,
				class: "marquee-item"
			}, toDisplayString(new Array(10).fill(i).join(" ")), 1);
		}), 64))]),
		_: 1
	});
}
var example_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	name: "SimpleMarqueeExample",
	components: { BaseMarquee: base_marquee_default }
}, [
	["render", _sfc_render],
	["__scopeId", "data-v-083610ac"],
	["__file", "example.vue"]
]);
export { example_default as default };
