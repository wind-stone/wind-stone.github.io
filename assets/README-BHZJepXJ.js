import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/full-stack/operating-system/git/README.md
var _pageData = JSON.parse("{\"path\":\"/full-stack/operating-system/git/\",\"title\":\"GIT\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"GIT git 文件夹名称/文件名称 不区分大小写 git 默认对文件夹名称/文件名称的大小写是不敏感的，如果仅是修改了文件夹名称/文件名称的大小写，通过git status无法发现代码有任何变化。 配置配置 修改默认配置，使 git 区分大小写\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"GIT\\\",\\\"dateModified\\\":\\\"2024-05-04T08:32:47.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/full-stack/operating-system/git/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"GIT\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"GIT git 文件夹名称/文件名称 不区分大小写 git 默认对文件夹名称/文件名称的大小写是不敏感的，如果仅是修改了文件夹名称/文件名称的大小写，通过git status无法发现代码有任何变化。 配置配置 修改默认配置，使 git 区分大小写\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2024-05-04T08:32:47.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2024-05-04T08:32:47.000Z\"}]]},\"git\":{\"createdTime\":1502780413000,\"updatedTime\":1714811567000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"9030638+wind-stone@users.noreply.github.com\",\"commits\":16,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":0.34,\"words\":102},\"filePathRelative\":\"full-stack/operating-system/git/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[1] || (_cache[1] = createBaseVNode("h1", {
			id: "git",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#git"
		}, [createBaseVNode("span", null, "GIT")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#git-文件夹名称-文件名称-不区分大小写" }, {
			default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("git 文件夹名称/文件名称 不区分大小写", -1)])]),
			_: 1
		})])])]),
		_cache[2] || (_cache[2] = createStaticVNode("<h2 id=\"git-文件夹名称-文件名称-不区分大小写\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#git-文件夹名称-文件名称-不区分大小写\"><span>git 文件夹名称/文件名称 不区分大小写</span></a></h2><p>git 默认对文件夹名称/文件名称的大小写是不敏感的，如果仅是修改了文件夹名称/文件名称的大小写，通过<code>git status</code>无法发现代码有任何变化。</p><p>配置配置</p><div class=\"language-sh line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"sh\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-sh\"><span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">core.ignorecase</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">=</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">true</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>修改默认配置，使 git 区分大小写</p><div class=\"language-sh line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"sh\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-sh\"><span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">git</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> config</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> core.ignorecase</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> false</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div>", 6)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
