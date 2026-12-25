import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/es6/babel/@babel/runtime-corejs2.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/es6/babel/@babel/runtime-corejs2.html\",\"title\":\"@babel/runtime-corejs2\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"@babel/runtime-corejs2 @babel/runtime-corejs2类似于，但是增加了polyfill的功能。 因此，该插件可以代替polyfill，将 Promise 或 Symbol 转换为引用core-js库里的函数 ，但不能对内置对象的实例方法进行转换。 转换为： Babel 的辅助工具函数helpers也是这么转换的。\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"@babel/runtime-corejs2\\\",\\\"dateModified\\\":\\\"2026-05-23T10:17:02.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/es6/babel/@babel/runtime-corejs2.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"@babel/runtime-corejs2\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"@babel/runtime-corejs2 @babel/runtime-corejs2类似于，但是增加了polyfill的功能。 因此，该插件可以代替polyfill，将 Promise 或 Symbol 转换为引用core-js库里的函数 ，但不能对内置对象的实例方法进行转换。 转换为： Babel 的辅助工具函数helpers也是这么转换的。\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-05-23T10:17:02.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-05-23T10:17:02.000Z\"}]]},\"git\":{\"createdTime\":1572942657000,\"updatedTime\":1779531422000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"9030638+wind-stone@users.noreply.github.com\",\"commits\":2,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":0.31,\"words\":94},\"filePathRelative\":\"frontend-fundamentals/es6/babel/@babel/runtime-corejs2.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[6] || (_cache[6] = createBaseVNode("h1", {
			id: "babel-runtime-corejs2",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#babel-runtime-corejs2"
		}, [createBaseVNode("span", null, "@babel/runtime-corejs2")])], -1)),
		createBaseVNode("p", null, [
			_cache[1] || (_cache[1] = createBaseVNode("a", {
				href: "https://www.babeljs.cn/docs/babel-runtime-corejs2",
				target: "_blank",
				rel: "noopener noreferrer"
			}, [createBaseVNode("code", null, "@babel/runtime-corejs2")], -1)),
			_cache[2] || (_cache[2] = createTextVNode("类似于", -1)),
			createVNode(_component_RouteLink, { to: "/frontend-fundamentals/es6/babel/@babel/runtime.html" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("code", null, "@babel/runtime", -1)])]),
				_: 1
			}),
			_cache[3] || (_cache[3] = createTextVNode("，但是增加了", -1)),
			_cache[4] || (_cache[4] = createBaseVNode("code", null, "polyfill", -1)),
			_cache[5] || (_cache[5] = createTextVNode("的功能。", -1))
		]),
		_cache[7] || (_cache[7] = createStaticVNode("<p>因此，该插件可以代替<code>polyfill</code>，将 Promise 或 Symbol 转换为引用<code>core-js</code>库里的函数 ，但不能对内置对象的实例方法进行转换。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>转换为：</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">var</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> _Promise</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> require</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;@babel/runtime-corejs2/core-js/promise.js&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>Babel 的辅助工具函数<code>helpers</code>也是这么转换的。</p>", 5)),
		createVNode(_component_global_config)
	]);
}
var runtime_corejs2_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "runtime-corejs2.md" }, [["render", _sfc_render], ["__file", "runtime-corejs2.md"]]);
export { _pageData, runtime_corejs2_default as default };
