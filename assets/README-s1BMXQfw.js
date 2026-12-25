import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/es6/async-await/README.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/es6/async-await/\",\"title\":\"async/await\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"async/await async函数就是 Generator 函数的语法糖。 async 函数的优势 async对 Generator 函数的改进，体现在以下四点: 内置执行器 Generator 函数的执行必须靠执行器，所以才有了co模块，而async函数自带执行器。也就是说，async函数的执行，与普通函数一模一样，只要一行。 上面的代码调用了a...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"async/await\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/es6/async-await/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"async/await\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"async/await async函数就是 Generator 函数的语法糖。 async 函数的优势 async对 Generator 函数的改进，体现在以下四点: 内置执行器 Generator 函数的执行必须靠执行器，所以才有了co模块，而async函数自带执行器。也就是说，async函数的执行，与普通函数一模一样，只要一行。 上面的代码调用了a...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1526134374000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":8,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":7.68,\"words\":2305},\"filePathRelative\":\"frontend-fundamentals/es6/async-await/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[25] || (_cache[25] = createBaseVNode("h1", {
			id: "async-await",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#async-await"
		}, [createBaseVNode("span", null, "async/await")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数的优势" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("async 函数的优势", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#内置执行器" }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("内置执行器", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#更好的语义" }, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("更好的语义", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#更广的适用性" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("更广的适用性", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#返回值是-promise" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("返回值是 Promise", -1)])]),
					_: 1
				})])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#基本用法" }, {
				default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("基本用法", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数定义" }, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("async 函数定义", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数的返回值" }, {
					default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("async 函数的返回值", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数-return-非-promise-实例" }, {
						default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("async 函数 return 非 Promise 实例", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数内抛错" }, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode("async 函数内抛错", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数-return-promise-实例" }, {
						default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode("async 函数 return Promise 实例", -1)])]),
						_: 1
					})])
				])]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数的返回时机" }, {
					default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode("async 函数的返回时机", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#遇到首个-await-返回-promise-实例" }, {
					default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode("遇到首个 await 返回 Promise 实例", -1)])]),
					_: 1
				})]), createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#遇到-return-返回-promise-实例" }, {
					default: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode("遇到 return 返回 Promise 实例", -1)])]),
					_: 1
				})])])]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#await-命令" }, {
					default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode("await 命令", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#result-await-promise-里-result-的值" }, {
					default: withCtx(() => [..._cache[15] || (_cache[15] = [createTextVNode("result = await promise 里 result 的值", -1)])]),
					_: 1
				})])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#async-函数的常用场景" }, {
				default: withCtx(() => [..._cache[16] || (_cache[16] = [createTextVNode("async 函数的常用场景", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#sleep-休眠" }, {
				default: withCtx(() => [..._cache[17] || (_cache[17] = [createTextVNode("sleep 休眠", -1)])]),
				_: 1
			})])])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#使用注意点" }, {
				default: withCtx(() => [..._cache[18] || (_cache[18] = [createTextVNode("使用注意点", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#reference" }, {
				default: withCtx(() => [..._cache[19] || (_cache[19] = [createTextVNode("Reference", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#使用技巧" }, {
				default: withCtx(() => [..._cache[20] || (_cache[20] = [createTextVNode("使用技巧", -1)])]),
				_: 1
			})])
		])]),
		_cache[26] || (_cache[26] = createStaticVNode("<p><code>async</code>函数就是 Generator 函数的语法糖。</p><h2 id=\"async-函数的优势\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数的优势\"><span>async 函数的优势</span></a></h2><p><code>async</code>对 Generator 函数的改进，体现在以下四点:</p><h3 id=\"内置执行器\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#内置执行器\"><span>内置执行器</span></a></h3><p>Generator 函数的执行必须靠执行器，所以才有了<code>co</code>模块，而<code>async</code>函数自带执行器。也就是说，<code>async</code>函数的执行，与普通函数一模一样，只要一行。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">asyncReadFile</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>上面的代码调用了<code>asyncReadFile</code>函数，然后它就会自动执行，输出最后结果。这完全不像 Generator 函数，需要调用<code>next</code>方法，或者用<code>co</code>模块，才能真正执行，得到最后结果。</p><h3 id=\"更好的语义\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#更好的语义\"><span>更好的语义</span></a></h3><p><code>async</code>和<code>await</code>，比起星号和<code>yield</code>，语义更清楚了。<code>async</code>表示函数里有异步操作，<code>await</code>表示紧跟在后面的表达式需要等待结果。</p><h3 id=\"更广的适用性\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#更广的适用性\"><span>更广的适用性</span></a></h3><p><code>co</code>模块约定，<code>yield</code>命令后面只能是 Thunk 函数或 Promise 对象，而<code>async</code>函数的<code>await</code>命令后面，可以是 Promise 对象和原始类型的值（数值、字符串和布尔值，但这时会自动转成立即<code>resolved</code>的 Promise 对象）。</p><h3 id=\"返回值是-promise\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#返回值是-promise\"><span>返回值是 Promise</span></a></h3><p><code>async</code>函数的返回值是 Promise 对象，这比 Generator 函数的返回值是 Iterator 对象方便多了。你可以用<code>then</code>方法指定下一步的操作。进一步说，<code>async</code>函数完全可以看作多个异步操作，包装成的一个 Promise 对象，而<code>await</code>命令就是内部<code>then</code>命令的语法糖。</p><h2 id=\"基本用法\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#基本用法\"><span>基本用法</span></a></h2><p>占位词说明</p><ul><li><code>returnedPromise</code>：<code>async</code>函数返回的 Promise 实例对象</li><li><code>awaitedPromise</code>：<code>await</code>后面的 Promise 实例对象，即 <code>awaitedPromise = new Promise(fn)</code></li><li><code>fn</code>：创建 Promise 实例对象时传给构造函数的参数，形如<code>function(resolve, reject) {...}</code></li></ul><h3 id=\"async-函数定义\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数定义\"><span>async 函数定义</span></a></h3><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 函数声明</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> foo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 函数表达式</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> foo</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 对象的方法</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> obj</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  async</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> foo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">obj</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">foo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">...</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// Class 的方法</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">class</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Storage</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  constructor</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  async</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getAvatar</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">name</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 箭头函数</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> foo</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> async</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"async-函数的返回值\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数的返回值\"><span>async 函数的返回值</span></a></h3><p>执行<code>async</code>函数，无论在什么情况下，一定会返回 Promise 实例对象。只是在不同的情况下，返回的 Promise 实例对象的状态改变的情况不一样。</p><h4 id=\"async-函数-return-非-promise-实例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数-return-非-promise-实例\"><span>async 函数 return 非 Promise 实例</span></a></h4><p>若是<code>async</code>函数正常执行完，<code>async</code>函数里最终<code>return</code>的值（假设<code>return</code>的不是 Promise 实例），会成为添加到 Promise 实例对象的<code>resolved</code>回调函数的参数。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 未抛错情况下</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;hello world&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;data&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// &quot;hello world&quot;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 什么都没有，即 return undefined</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> undefined</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// true</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h4 id=\"async-函数内抛错\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数内抛错\"><span>async 函数内抛错</span></a></h4><p>若是<code>async</code>函数执行过程中抛出错误，则返回的 Promise 实例对象的状态将改变为<code>rejected</code>，可通过添加到 Promise 实例对象上的<code>rejected</code>回调函数处理错误。注意，这种情况下，此时必须做好调用<code>async</code>函数的错误处理，详情请见之后的错误处理一节。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 抛错情况下</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  throw</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> Error</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;出错了&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;data&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">).</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// err Error: 出错了</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h4 id=\"async-函数-return-promise-实例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数-return-promise-实例\"><span>async 函数 return Promise 实例</span></a></h4><p>若是<code>async</code>函数最终返回的是另一个 Promise 实例，则该 Promise 实例的状态将决定之前的 Promise 实例的状态。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;resolved&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;data&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">).</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// data resolved</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;rejected&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;data&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">).</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// err rejected</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"async-函数的返回时机\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数的返回时机\"><span>async 函数的返回时机</span></a></h3><h4 id=\"遇到首个-await-返回-promise-实例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#遇到首个-await-返回-promise-实例\"><span>遇到首个 await 返回 Promise 实例</span></a></h4><p>当<code>async</code>函数执行的时候，一旦遇到首个<code>await</code>，会先将<code>await</code>命令之后的语句执行完，之后立即先返回一个 Promise 实例对象即<code>returnedPromise</code>，此时<code>returnedPromise</code>的状态仍是<code>pending</code>。</p><p>注意这里各条语句的执行顺序，<code>await</code>后面的<code>new Promise(fn)</code>会先执行，其执行的过程中会执行<code>fn</code>函数，并返回一个 Promise 实例对象即<code>promise</code>，此时<code>async</code>函数获得返回值<code>returnedPromise</code>。等到异步操作完成即<code>promise</code>的状态<code>resolved/rejected</code>后，计算<code>await promise</code>的值，再接着执行<code>await promise</code>之后的语句，最终<code>return</code>的值将决定<code>returnedPromise</code>的状态改变。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 执行顺序的示例</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> a</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">resolve</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    setTimeout</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(() </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">      resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">5</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">200</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  })</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;a&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">a</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 6</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> pro</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">3</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">pro</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;data&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">4</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 执行结果</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 1</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 2</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 3</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 4</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// a 5</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// data 6</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h4 id=\"遇到-return-返回-promise-实例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#遇到-return-返回-promise-实例\"><span>遇到 return 返回 Promise 实例</span></a></h4><p>若是在<code>async</code>函数过程中始终没有遇到<code>await</code>命令，则就一直不返回 Promise 实例，直到遇到<code>return</code>，或<code>async</code>函数执行结束（这是<code>return undefined</code>的特例）。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">((</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">2</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">4</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  })</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> returnedPromise</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">3</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">returnedPromise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  data</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 执行结果</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 1</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 2</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 3</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 4</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"await-命令\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#await-命令\"><span>await 命令</span></a></h3><ul><li>正常情况下，<code>await</code>命令后面是一个 Promise 实例对象。如果不是，会被转成一个立即<code>resolved</code>的 Promise 实例对象</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 123</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">v</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">v</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">))</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 123</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li><code>await</code>命令后面的 Promise 实例对象如果变为<code>rejected</code>状态，则<code>reject</code>的参数会被<code>catch</code>方法的回调函数接收到。</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;出错了&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">v</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">v</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">))</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">e</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">e</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">))</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 出错了</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li>只要一个<code>await</code>语句后面的 Promise 实例对象变为<code>rejected</code>状态，那么整个<code>async</code>函数都会中断执行</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;出错了&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;hello world&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">); </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 不会执行</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>有时，我们希望即使前一个异步操作失败，也不要中断后面的异步操作。这时可以将第一个<code>await</code>放在<code>try...catch</code>结构里面，这样不管这个异步操作是否成功，第二个<code>await</code>都会执行。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  try</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;出错了&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">e</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;hello world&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">v</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">v</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">))</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// hello world</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;出错了&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    .</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">e</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">e</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">));</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;hello world&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">f</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">v</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">v</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">))</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 出错了</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// hello world</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"result-await-promise-里-result-的值\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#result-await-promise-里-result-的值\"><span>result = await promise 里 result 的值</span></a></h3><ul><li><code>await</code>是运算符，<code>await promise</code>是表达式，该表达式返回的是<code>promise</code>异步操作的结果</li><li><code>promise</code>的状态变为<code>resolved</code>时，<code>result</code>的值即为<code>resolved</code>时传递的参数值</li><li><code>promise</code>的状态变为<code>rejected</code>时 <ul><li><code>promise</code>有错误处理，进行错误处理 <ul><li>处理方式一<code>try...catch</code>：<code>promise</code>的状态改为<code>rejected</code>后直接<code>catch</code>处理，无法执行到赋值操作及<code>await</code>后面的代码，<code>result</code>保持原值</li><li>处理方式二<code>promise.then/catch</code>：<code>result</code>的值为<code>then/catch</code>方法里的<code>rejected</code>函数<code>return</code>的值</li></ul></li><li><code>promise</code>无错误处理，则会结束<code>async</code>函数的执行，改变<code>returnedPromise</code>的状态为<code>rejected</code></li></ul></li></ul>", 49)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "try...catch" }, { "id": "Promise.catch" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[21] || (_cache[21] = [createTextVNode("try...catch", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[22] || (_cache[22] = [createTextVNode("Promise.catch", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[23] || (_cache[23] = [createBaseVNode("div", {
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
				} }, "// promise 状态变为 rejected 且通过 try...catch 的方式进行错误处理")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "async"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " asyncFn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "  let"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#E06C75"
				} }, " result")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "  try"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " result"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " await"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, " Promise"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "(("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "resolve"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "reject"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "=>"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "      reject"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'错误'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    })")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "    console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "log"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'这里打印出来了吗？并没有！'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "catch"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "err"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "    console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "log"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'err: '"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " err"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "log"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'result: '"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " result"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // 执行结果")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // err: 错误")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // result: undefined")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " pro"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " asyncFn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[24] || (_cache[24] = [createBaseVNode("div", {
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
				} }, "// promise 状态变为 rejected 且通过 then/catch 的方式进行错误处理")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "async"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " asyncFn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // 通过 catch 进行错误处理")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " result"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " await"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, " Promise"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "(("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "resolve"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "reject"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "=>"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "    reject"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'错误'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "  })."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "catch"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "err"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " =>"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "    console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "log"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'err: '"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " err"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "    return"), createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, " 'catch 返回的值'")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "  })")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "log"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'result: '"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " result"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // 执行结果：")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // err: 错误")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // result: catch 返回的值")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " pro"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " asyncFn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()")
				])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[27] || (_cache[27] = createStaticVNode("<h2 id=\"async-函数的常用场景\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#async-函数的常用场景\"><span>async 函数的常用场景</span></a></h2><h3 id=\"sleep-休眠\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#sleep-休眠\"><span>sleep 休眠</span></a></h3><p>JavaScript 一直没有休眠的语法，但是借助<code>await</code>命令就可以让程序停顿指定的时间。下面给出了一个简化的<code>sleep</code>实现。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> sleep</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">interval</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  return</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">resolve</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    setTimeout</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">interval</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  })</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 用法</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> one2FiveInAsync</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  for</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> &lt;=</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 5</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">++</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">i</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> sleep</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">1000</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">one2FiveInAsync</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h2 id=\"使用注意点\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#使用注意点\"><span>使用注意点</span></a></h2><ul><li><code>await</code>命令后面的 Promise 实例对象，最终的状态可能是<code>rejected</code>，所以必须做好错误处理</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// async 函数内给 await 添加 try...catch</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  try</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> somethingThatReturnsAPromise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// async 函数内给 await 后的 Promise 实例添加 then/catch</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> somethingThatReturnsAPromise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">    err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  );</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// async 函数外，添加 catch</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">  err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li>对<code>await</code>进行<code>try..catch</code>后再抛出错误跟不进行<code>try..catch</code>的效果是一样的</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  try</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    await</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">((</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">      reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;error&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    })</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">})</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// err error</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>下面这种写法，跟上面的结果是一样的:</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">() {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">((</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">resolve</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    reject</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;error&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  })</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">asyncFn</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">err</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> =&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;err&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">})</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// err error</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li>多个<code>await</code>命令后面的异步操作，如果不存在继发关系，最好让它们同时触发</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> foo</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getFoo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> bar</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getBar</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 方式一</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">foo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">bar</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">all</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">([</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getFoo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(), </span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getBar</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">()]);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 方式二</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> fooPromise</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getFoo</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> barPromise</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> getBar</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> foo</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> fooPromise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> bar</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> barPromise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li><code>await</code>命令只能用在<code>async</code>函数之中，如果用在普通函数，就会报错</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> dbFuc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">db</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> docs</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [{}, {}, {}];</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 报错</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  docs</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">forEach</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    await</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> db</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">post</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">doc</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  });</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li><code>async</code>函数可以保留运行堆栈。</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> a</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  b</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">then</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(() </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> c</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">());</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>上面代码中，函数<code>a</code>内部运行了一个异步任务<code>b()</code>。当<code>b()</code>运行的时候，函数<code>a()</code>不会中断，而是继续执行。等到<code>b()</code>运行结束，可能<code>a()</code>早就运行结束了，<code>b()</code>所在的上下文环境已经消失了。如果<code>b()</code>或<code>c()</code>报错，错误堆栈将不包括<code>a()</code>。</p><p>现在将这个例子改成<code>async</code>函数。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> a</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> async</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> b</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  c</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>上面代码中，<code>b()</code>运行的时候，<code>a()</code>是暂停执行，上下文环境都保存着。一旦<code>b()</code>或<code>c()</code>报错，错误堆栈将包括<code>a()</code>。</p><h2 id=\"reference\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#reference\"><span>Reference</span></a></h2><ul><li><a href=\"http://es6.ruanyifeng.com/#docs/async\" target=\"_blank\" rel=\"noopener noreferrer\">阮一峰-ECMAScript 6 入门：async 函数</a></li></ul><h2 id=\"使用技巧\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#使用技巧\"><span>使用技巧</span></a></h2><ul><li><a href=\"https://juejin.im/post/5dd1498df265da0bd315cca8\" target=\"_blank\" rel=\"noopener noreferrer\">如何在使用async &amp; await 时优雅的处理异常</a></li></ul>", 25)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
