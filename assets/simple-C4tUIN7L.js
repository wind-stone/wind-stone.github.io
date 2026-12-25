import { K as openBlock, L as createElementBlock, M as Fragment, P as createBaseVNode, V as defineComponent, et as ref, it as toDisplayString, q as renderList, rt as normalizeStyle, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/virtual-scroll/simple.vue
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", {
		class: "view-container",
		style: normalizeStyle({ height: $setup.viewHeight + "px" }),
		onScroll: $setup.handleScroll
	}, [createBaseVNode("div", {
		class: "content-container",
		style: normalizeStyle({ height: $setup.itemHeight * $setup.data.length + "px" })
	}, null, 4), createBaseVNode("div", {
		class: "item-container",
		style: normalizeStyle({ transform: "translateY(" + $setup.scrollTop + "px)" })
	}, [(openBlock(true), createElementBlock(Fragment, null, renderList($setup.showData, (item, index) => {
		return openBlock(), createElementBlock("div", {
			key: index,
			class: "item",
			style: normalizeStyle({ height: $setup.itemHeight + "px" })
		}, toDisplayString(item), 5);
	}), 128))], 4)], 36);
}
var simple_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/*@__PURE__*/ defineComponent({
	__name: "simple",
	setup(__props, { expose: __expose }) {
		__expose();
		const data = Array.from({ length: 1e3 }, (_, i) => i + 1);
		const viewHeight = ref(400);
		const itemHeight = ref(20);
		const showData = ref([]);
		showData.value = data.slice(0, 20);
		const scrollTop = ref(0);
		const handleScroll = (e) => {
			scrollTop.value = e.target.scrollTop;
			const startIndex = Math.round(scrollTop.value / itemHeight.value);
			const endIndex = startIndex + viewHeight.value / itemHeight.value;
			showData.value = data.slice(startIndex, endIndex);
			console.log(showData.value);
		};
		const __returned__ = {
			data,
			viewHeight,
			itemHeight,
			showData,
			scrollTop,
			handleScroll
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
}), [
	["render", _sfc_render],
	["__scopeId", "data-v-57183d38"],
	["__file", "simple.vue"]
]);
export { simple_default as default };
