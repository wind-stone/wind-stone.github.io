import { B as createVNode, G as onUnmounted, I as createCommentVNode, K as openBlock, L as createElementBlock, M as Fragment, P as createBaseVNode, V as defineComponent, W as onMounted, et as ref, it as toDisplayString, t as _plugin_vue_export_helper_default, w as __vitePreloadThunk, z as createTextVNode } from "./app-MQ8Lei1_.js";
// node_modules/.pnpm/@giscus+vue@3.1.1_vue@3.5.48_typescript@6.0.3_/node_modules/@giscus/vue/dist/index.js
var d = [
	"id",
	"host",
	"repo",
	"repoid",
	"category",
	"categoryid",
	"mapping",
	"term",
	"strict",
	"reactionsenabled",
	"emitmetadata",
	"inputposition",
	"theme",
	"lang",
	"loading"
], l = /* @__PURE__ */ defineComponent({
	__name: "Giscus",
	props: {
		id: {},
		host: {},
		repo: {},
		repoId: {},
		category: {},
		categoryId: {},
		mapping: {},
		term: {},
		theme: {},
		strict: {},
		reactionsEnabled: {},
		emitMetadata: {},
		inputPosition: {},
		lang: {},
		loading: {}
	},
	setup(s) {
		const t = ref(!1);
		return onMounted(() => {
			__vitePreloadThunk(() => import("./giscus-Ci9LqPcC-vXlyW11I.js").then(() => () => t.value = !0), []);
		}), (e, m) => t.value ? (openBlock(), createElementBlock("giscus-widget", {
			key: 0,
			id: e.id,
			host: e.host,
			repo: e.repo,
			repoid: e.repoId,
			category: e.category,
			categoryid: e.categoryId,
			mapping: e.mapping,
			term: e.term,
			strict: e.strict,
			reactionsenabled: e.reactionsEnabled,
			emitmetadata: e.emitMetadata,
			inputposition: e.inputPosition,
			theme: e.theme,
			lang: e.lang,
			loading: e.loading
		}, null, 8, d)) : createCommentVNode("", !0);
	}
});
// docs/.vuepress/components/global-config.vue?vue&type=script&setup=true&lang.ts
var historyPV = 104640;
var global_config_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "global-config",
	setup(__props, { expose: __expose }) {
		__expose();
		const format = new Intl.NumberFormat("zh-CN").format;
		const current = ref(null);
		const unavailable = ref(false);
		const counter = ref(null);
		let dispose;
		onMounted(() => {
			const target = counter.value;
			if (!target) return;
			const observer = new MutationObserver(() => {
				const raw = target.textContent?.trim() ?? "";
				if (!/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) return;
				current.value = Number(raw);
				window.clearTimeout(timer);
			});
			observer.observe(target, {
				childList: true,
				characterData: true,
				subtree: true
			});
			const onError = () => {
				unavailable.value = true;
			};
			const timer = window.setTimeout(onError, 1e4);
			const script = document.createElement("script");
			script.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
			script.onerror = onError;
			document.body.appendChild(script);
			dispose = () => {
				observer.disconnect();
				window.clearTimeout(timer);
				script.onerror = null;
				script.remove();
			};
		});
		onUnmounted(() => dispose?.());
		const __returned__ = {
			historyPV,
			format,
			current,
			unavailable,
			counter,
			get dispose() {
				return dispose;
			},
			set dispose(v) {
				dispose = v;
			},
			get Giscus() {
				return l;
			}
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/global-config.vue
var _hoisted_1 = { class: "global-config" };
var _hoisted_2 = {
	class: "visits",
	"aria-label": "访问量统计"
};
var _hoisted_3 = {
	id: "busuanzi_value_site_pv",
	ref: "counter",
	hidden: ""
};
var _hoisted_4 = {
	class: "total",
	"aria-live": "polite"
};
var _hoisted_5 = {
	key: 1,
	class: "status"
};
var _hoisted_6 = { class: "branches" };
var _hoisted_7 = { class: "source" };
var _hoisted_8 = { class: "source active" };
var _hoisted_9 = { key: 0 };
var _hoisted_10 = {
	key: 1,
	class: "status"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("section", _hoisted_2, [
		createBaseVNode("span", _hoisted_3, null, 512),
		createBaseVNode("div", _hoisted_4, [_cache[1] || (_cache[1] = createTextVNode(" 本站总访问量 ", -1)), $setup.current !== null ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("strong", null, toDisplayString($setup.format($setup.historyPV + $setup.current)), 1), _cache[0] || (_cache[0] = createTextVNode(" 次 ", -1))], 64)) : (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString($setup.unavailable ? "暂不可用" : "统计中…"), 1))]),
		createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [
			_cache[3] || (_cache[3] = createBaseVNode("span", null, "原域名", -1)),
			_cache[4] || (_cache[4] = createBaseVNode("span", { class: "domain" }, "blog.windstone.cc", -1)),
			createBaseVNode("div", null, [createBaseVNode("b", null, toDisplayString($setup.format($setup.historyPV)), 1), _cache[2] || (_cache[2] = createTextVNode(" 次", -1))])
		]), createBaseVNode("div", _hoisted_8, [
			_cache[6] || (_cache[6] = createBaseVNode("span", null, "当前域名", -1)),
			_cache[7] || (_cache[7] = createBaseVNode("span", { class: "domain" }, "blog.windstone.work", -1)),
			$setup.current !== null ? (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("b", null, toDisplayString($setup.format($setup.current)), 1), _cache[5] || (_cache[5] = createTextVNode(" 次", -1))])) : (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString($setup.unavailable ? "暂不可用" : "统计中…"), 1))
		])])
	]), createVNode($setup["Giscus"], {
		id: "comments",
		repo: "wind-stone/blog",
		"repo-id": "MDEwOlJlcG9zaXRvcnk4MzIwNDgwMw==",
		category: "Announcements",
		"category-id": "DIC_kwDOBPWaw84Ciupj",
		mapping: "pathname",
		strict: "0",
		"reactions-enabled": "1",
		"emit-metadata": "0",
		"input-position": "bottom",
		theme: "preferred_color_scheme",
		lang: "zh-CN"
	})]);
}
var global_config_default = /*#__PURE__*/ _plugin_vue_export_helper_default(global_config_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-f71b283b"],
	["__file", "global-config.vue"]
]);
export { global_config_default as default };
