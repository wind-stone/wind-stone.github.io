import { K as openBlock, L as createElementBlock, V as defineComponent, W as onMounted, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/interview/javascript/coding/basic-api-usage/es6/synchronous-event-listener-with-proxy.vue?vue&type=script&setup=true&lang.ts
var synchronous_event_listener_with_proxy_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "synchronous-event-listener-with-proxy",
	setup(__props, { expose: __expose }) {
		__expose();
		onMounted(() => {
			const getElement = (cssSelector) => {
				const dom = document.querySelector(cssSelector);
				return new Proxy(dom, { get(target, prop, receiver) {
					if (!prop.startsWith("wait")) return Reflect.get(target, prop, receiver);
					return new Promise((resolve) => {
						const eventName = prop.slice(4).toLowerCase();
						target.addEventListener(eventName, resolve, { once: true });
					});
				} });
			};
			(async () => {
				const btn = getElement(".sync-button");
				while (true) {
					await btn.waitClick;
					console.log("click!");
				}
			})();
		});
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/interview/javascript/coding/basic-api-usage/es6/synchronous-event-listener-with-proxy.vue
var _hoisted_1 = { class: "sync-button" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("button", _hoisted_1, "按钮");
}
var synchronous_event_listener_with_proxy_default = /*#__PURE__*/ _plugin_vue_export_helper_default(synchronous_event_listener_with_proxy_vue_vue_type_script_setup_true_lang_default, [["render", _sfc_render], ["__file", "synchronous-event-listener-with-proxy.vue"]]);
export { synchronous_event_listener_with_proxy_default as default };
