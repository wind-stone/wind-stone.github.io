import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/react/hooks/useContext.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/react/hooks/useContext.html\",\"title\":\"useContext\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"useContext 若想详细了解，请阅读如下官方文档： React 官方文档 - useContext React 官方文档 - 使用 Context 深层传递参数，如何想详细了解如何使用 Context，可以精度这篇文章。 Context 的背景 通常来说，你会通过 props 将信息从父组件传递到子组件。但是，如果你必须通过许多中间组件向下传递 ...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"useContext\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/react/hooks/useContext.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"useContext\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"useContext 若想详细了解，请阅读如下官方文档： React 官方文档 - useContext React 官方文档 - 使用 Context 深层传递参数，如何想详细了解如何使用 Context，可以精度这篇文章。 Context 的背景 通常来说，你会通过 props 将信息从父组件传递到子组件。但是，如果你必须通过许多中间组件向下传递 ...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1729601117000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":4,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":5.62,\"words\":1685},\"filePathRelative\":\"frontend-fundamentals/react/hooks/useContext.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[8] || (_cache[8] = createStaticVNode("<h1 id=\"usecontext\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#usecontext\"><span>useContext</span></a></h1><p>若想详细了解，请阅读如下官方文档：</p><ul><li><a href=\"https://zh-hans.react.dev/reference/react/useContext\" target=\"_blank\" rel=\"noopener noreferrer\">React 官方文档 - useContext</a></li><li><a href=\"https://zh-hans.react.dev/learn/passing-data-deeply-with-context\" target=\"_blank\" rel=\"noopener noreferrer\">React 官方文档 - 使用 Context 深层传递参数</a>，如何想详细了解如何使用 Context，可以精度这篇文章。</li></ul><h2 id=\"context-的背景\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#context-的背景\"><span>Context 的背景</span></a></h2><p>通常来说，你会通过 <code>props</code> 将信息从父组件传递到子组件。但是，如果你必须通过许多中间组件向下传递 <code>props</code>，或是在你应用中的许多组件需要相同的信息，传递 <code>props</code> 会变的十分冗长和不便。Context 允许父组件向其下层无论多深的任何组件提供信息，而无需通过 <code>props</code> 显式传递。</p><h2 id=\"用法\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#用法\"><span>用法</span></a></h2><p>在组件的最顶级调用 <code>useContext</code> 来读取和订阅 <a href=\"https://zh-hans.react.dev/learn/passing-data-deeply-with-context\" target=\"_blank\" rel=\"noopener noreferrer\">context</a>。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">useContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;react&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> Button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> theme</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> useContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">ThemeContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p><code>useContext</code> 返回你向 <code>context</code> 传递的 <code>context value</code>。为了确定 <code>context</code> 值，React 搜索组件树，为这个特定的 <code>context</code> 向上查找最近的 <code>context provider</code>。</p><p>若要将 <code>context</code> 传递给 <code>Button</code>，请将其或其父组件之一包装到相应的 <code>context provider</code>：</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">createContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;react&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> ThemeContext</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> createContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">null</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> MyPage</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">theme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">setTheme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> useState</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;dark&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">{</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">theme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">}</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            &lt;</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> onClick</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">{</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">                setTheme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;light&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            }</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">}</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;Switch to light theme&lt;/</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">span</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Form</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> /&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;/</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    );</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> Form</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // ... 在内部渲染 buttons ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p><code>provider</code> 和 <code>Button</code> 之间有多少层组件并不重要。当 <code>Form</code> 中的任何位置的 <code>Button</code> 调用 <code>useContext(ThemeContext)</code> 时，它都将接收 <code>&quot;dark&quot;</code> 作为值。</p><h3 id=\"provider-默认值与实际提供值\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#provider-默认值与实际提供值\"><span>provider 默认值与实际提供值</span></a></h3><p>如果 React 没有在父树中找到该特定 <code>context</code> 的任何 <code>provider</code>，<code>useContext()</code> 返回的 <code>context</code> 值将等于你在创建 <code>context</code> 时指定的默认值：</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">createContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">useContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">useState</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;react&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 创建 context 时指定默认值为 light，默认值从不改变</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> ThemeContext</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> createContext</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;light&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#E45649;--shiki-dark:#C678DD;\"> default</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> MyApp</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">theme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">setTheme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> useState</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;light&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#CA1243;--shiki-dark:#C678DD;\">        {</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">/* 实际提供的值，可以通过 useState 来提供 state，后续使用 setState 可以更改，进而重新渲染 MyApp 组件及所有子组件 */</span><span style=\"--shiki-light:#CA1243;--shiki-dark:#C678DD;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">{</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">theme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">}</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Form</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> /&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;/</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Button</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> onClick</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">{</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">            setTheme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">theme</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;dark&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\"> ?</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;light&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\"> :</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;dark&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\">}</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            Toggle theme</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        &lt;/</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Button</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;/&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  )</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"多次嵌套和覆盖-provider\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#多次嵌套和覆盖-provider\"><span>多次嵌套和覆盖 provider</span></a></h3><p>通过在 <code>provider</code> 中使用不同的值包装树的某个部分，可以覆盖该部分的 <code>context</code>。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;dark&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#986801;--shiki-light-font-style:inherit;--shiki-dark:#D19A66;--shiki-dark-font-style:italic;\"> value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;light&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    &lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">Footer</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> /&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  &lt;/</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;/</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">ThemeContext.Provider</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>你可以根据需要多次嵌套和覆盖 <code>provider</code>。</p><p>经典案例：自动嵌套标题。最终 App.js 渲染出来的 Heading 组件，按嵌套次序，Heading 组件依次渲染成 H1/H2/H3/H4。</p>", 20)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "App.js" },
			{ "id": "Section.js" },
			{ "id": "Heading.js" },
			{ "id": "LevelContext.js" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("App.js", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("Section.js", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createTextVNode("Heading.js", -1)])]),
			title3: withCtx(({ value, isActive }) => [..._cache[3] || (_cache[3] = [createTextVNode("LevelContext.js", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[4] || (_cache[4] = [createBaseVNode("div", {
				class: "language-js line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "js",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-js" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// App.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './Heading.js'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './Section.js'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Page"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "  return"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " (")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "        {"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "/* H1 */"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Title</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "            {"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "/* H2 */"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "            <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "            <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "            <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "            <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "                {"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "/* H3 */"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "                    {"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "/* H4 */"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">Sub-sub-heading</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "                </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "            </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  );")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
				class: "language-js line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "js",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-js" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// Section.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "useContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'react'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "LevelContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './LevelContext.js'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "({ "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }) {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " level"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " useContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "LevelContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "  return"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " (")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#D19A66",
						"--shiki-dark-font-style": "italic"
					} }, " className"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#56B6C2"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"section\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "      <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "LevelContext.Provider"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#D19A66",
						"--shiki-dark-font-style": "italic"
					} }, " value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#56B6C2"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "level"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#C678DD"
					} }, "        {"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#C678DD"
					} }, "}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "      </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "LevelContext.Provider"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    </"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "section"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  );")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab2: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createBaseVNode("div", {
				class: "language-js line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "js",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-js" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// Heading.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "useContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'react'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "LevelContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './LevelContext.js'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Heading"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "({ "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }) {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " level"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " useContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "LevelContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  switch"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "level"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      throw"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Error"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'Heading must be inside a Section!'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 3"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h3"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h3"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 4"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h4"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h4"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 5"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h5"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h5"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    case"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 6"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h6"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "{"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "children"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "</"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "h6"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ">;")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "    default"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ":")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "      throw"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Error"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'Unknown level: '"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " level"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab3: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createBaseVNode("div", {
				class: "language-js line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "js",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-js" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// LevelContext.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "createContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'react'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " LevelContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " createContext"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[9] || (_cache[9] = createStaticVNode("<h2 id=\"注意事项\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#注意事项\"><span>注意事项</span></a></h2><h3 id=\"当-usecontext-接收到新值后-react-自动重新渲染使用了该特定-context-的所有子级\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#当-usecontext-接收到新值后-react-自动重新渲染使用了该特定-context-的所有子级\"><span>当 useContext 接收到新值后，React 自动重新渲染使用了该特定 context 的所有子级</span></a></h3><p>从 <code>provider</code> 接收到不同的 <code>value</code> 开始，React 自动重新渲染使用了该特定 <code>context</code> 的所有子级。先前的值和新的值会使用 <code>Object.is</code> 来做比较。使用 <code>memo</code> 来跳过重新渲染并不妨碍子级接收到新的 <code>context</code> 值。</p><h3 id=\"如何寻找-provider\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#如何寻找-provider\"><span>如何寻找 provider？</span></a></h3><p><code>useContext()</code> 总是在调用它的组件上面寻找最近的 <code>provider</code>。它向上搜索，不考虑调用 <code>useContext()</code> 的组件中的 <code>provider</code>。</p><h2 id=\"写在你使用-context-之前\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#写在你使用-context-之前\"><span>写在你使用 context 之前</span></a></h2><p>使用 Context 看起来非常诱人！然而，这也意味着它也太容易被过度使用了。如果你只想把一些 <code>props</code> 传递到多个层级中，这并不意味着你需要把这些信息放到 <code>context</code> 里。</p><p>在使用 <code>context</code> 之前，你可以考虑以下几种替代方案：</p><ul><li><strong>从传递 <code>props</code> 开始</strong>。 如果你的组件看起来不起眼，那么通过十几个组件向下传递一堆 <code>props</code> 并不罕见。这有点像是在埋头苦干，但是<strong>这样做可以让哪些组件用了哪些数据变得十分清晰</strong>！维护你代码的人会很高兴你用 <code>props</code> 让数据流变得更加清晰。</li><li><strong>抽象组件并将 JSX 作为 <code>children</code> 传递给它们</strong>。 如果你通过很多层不使用该数据的中间组件（并且只会向下传递）来传递数据，这通常意味着你在此过程中忘记了抽象组件。举个例子，你可能想传递一些像 <code>posts</code> 的数据 <code>props</code> 到不会直接使用这个参数的组件，类似 <code>&lt;Layout posts={posts} /&gt;</code>。取而代之的是，让 Layout 把 <code>children</code> 当做一个参数，然后渲染 <code>&lt;Layout&gt;&lt;Posts posts={posts} /&gt;&lt;/Layout&gt;</code>。这样就减少了定义数据的组件和使用数据的组件之间的层级。</li></ul><p>如果这两种方法都不适合你，再考虑使用 <code>context</code>。</p><h2 id=\"context-的使用场景\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#context-的使用场景\"><span>Context 的使用场景</span></a></h2><ul><li><strong>主题</strong>： 如果你的应用允许用户更改其外观（例如暗夜模式），你可以在应用顶层放一个 <code>context provider</code>，并在需要调整其外观的组件中使用该 <code>context</code>。</li><li><strong>当前账户</strong>： 许多组件可能需要知道当前登录的用户信息。将它放到 <code>context</code> 中可以方便地在树中的任何位置读取它。某些应用还允许你同时操作多个账户（例如，以不同用户的身份发表评论）。在这些情况下，将 UI 的一部分包裹到具有不同账户数据的 <code>provider</code> 中会很方便。</li><li><strong>路由</strong>： 大多数路由解决方案在其内部使用 <code>context</code> 来保存当前路由。这就是每个链接“知道”它是否处于活动状态的方式。如果你创建自己的路由库，你可能也会这么做。</li><li><strong>状态管理</strong>： 随着你的应用的增长，最终在靠近应用顶部的位置可能会有很多 <code>state</code>。许多遥远的下层组件可能想要修改它们。通常 将 <code>reducer</code> 与 <code>context</code> 搭配使用来管理复杂的状态并将其传递给深层的组件来避免过多的麻烦。</li></ul><p>Context 不局限于静态值。如果你在下一次渲染时传递不同的值，React 将会更新读取它的所有下层组件！这就是 <code>context</code> 经常和 <code>state</code> 结合使用的原因。</p><p>一般而言，如果树中不同部分的远距离组件需要某些信息，<code>context</code> 将会对你大有帮助。</p>", 14)),
		createVNode(_component_global_config)
	]);
}
var useContext_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "useContext.md" }, [["render", _sfc_render], ["__file", "useContext.md"]]);
export { _pageData, useContext_default as default };
