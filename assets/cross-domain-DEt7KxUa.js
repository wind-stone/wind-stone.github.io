import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/browser-env/security/cross-domain.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/browser-env/security/cross-domain.html\",\"title\":\"跨域\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"跨域 同源策略 当两个域具有相同的协议, 相同的端口，相同的域名，那么我们就可以认为它们是相同的域。 只要协议、域名、端口有任何一个不同，都被当作是不同的域，之间的请求就是跨域操作。 造成跨域的两种策略 浏览器的同源策略会导致跨域，这里同源策略又分为以下两种： DOM 层面的同源策略：禁止对不同源页面 DOM 进行操作。 比如 iframe 跨域的情况...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"跨域\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/browser-env/security/cross-domain.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"跨域\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"跨域 同源策略 当两个域具有相同的协议, 相同的端口，相同的域名，那么我们就可以认为它们是相同的域。 只要协议、域名、端口有任何一个不同，都被当作是不同的域，之间的请求就是跨域操作。 造成跨域的两种策略 浏览器的同源策略会导致跨域，这里同源策略又分为以下两种： DOM 层面的同源策略：禁止对不同源页面 DOM 进行操作。 比如 iframe 跨域的情况...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1517408532000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":14,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":7.98,\"words\":2393},\"filePathRelative\":\"frontend-fundamentals/browser-env/security/cross-domain.md\",\"autoDesc\":true}");
var _sfc_main = { name: "cross-domain.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[21] || (_cache[21] = createBaseVNode("h1", {
			id: "跨域",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#跨域"
		}, [createBaseVNode("span", null, "跨域")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#同源策略" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("同源策略", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#造成跨域的两种策略" }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("造成跨域的两种策略", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#为什么要有跨域限制" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("为什么要有跨域限制", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#跨域方法" }, {
				default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("跨域方法", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#cors-跨域资源共享" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("CORS（跨域资源共享）", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#jsonp" }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("JSONP", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#postmessage" }, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("postMessage", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#服务器代理" }, {
					default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("服务器代理", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#表单提交" }, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("表单提交", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#document-domain-主域相同的跨域" }, {
					default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode("document.domain（主域相同的跨域）", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#window-name" }, {
					default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode("window.name", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#location-hash" }, {
					default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode("location.hash", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#websocket" }, {
					default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode("WebSocket", -1)])]),
					_: 1
				})])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#xmlhttprequest-之-withcredentials" }, {
				default: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode("XMLHttpRequest 之 withCredentials", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#reference" }, {
				default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode("Reference", -1)])]),
				_: 1
			})])
		])]),
		_cache[22] || (_cache[22] = createStaticVNode("<h2 id=\"同源策略\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#同源策略\"><span>同源策略</span></a></h2><p>当两个域具有相同的协议, 相同的端口，相同的域名，那么我们就可以认为它们是相同的域。</p><p>只要协议、域名、端口有任何一个不同，都被当作是不同的域，之间的请求就是跨域操作。</p><h2 id=\"造成跨域的两种策略\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#造成跨域的两种策略\"><span>造成跨域的两种策略</span></a></h2><p>浏览器的同源策略会导致跨域，这里同源策略又分为以下两种：</p><ul><li>DOM 层面的同源策略：禁止对不同源页面 DOM 进行操作。 <ul><li>比如 iframe 跨域的情况，不同域名的 iframe 是限制互相访问的。</li><li>比如通过 A 页面打开 B 页面，B 不同源的话，B 页面无法操作 A 页面的 DOM。</li></ul></li><li>数据层面的同源策略：限制不同源站点读取当前站点的 Cookie、IndexDB、LocalStorge 等数据。</li><li>网络层面的同源策略：禁止使用 XHR 对象向不同源的服务器地址发起 HTTP 请求。（实际上是可以请求，但是请求返回后，浏览器会告知你这是跨域请求，返回结果无法使用）</li></ul><h2 id=\"为什么要有跨域限制\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#为什么要有跨域限制\"><span>为什么要有跨域限制</span></a></h2><p>跨域限制主要是为了安全考虑。</p><p>Ajax 同源策略主要用来防止 CSRF 攻击。如果没有 Ajax 同源策略，相当危险，我们发起的每一次 HTTP 请求都会带上请求地址对应的 cookie，那么可以做如下攻击：</p><ol><li>用户登录了自己的银行页面<code>http://mybank.com</code>，<code>http://mybank.com</code>向用户的 cookie 中添加用户标识。</li><li>用户浏览了恶意页面<code>http://evil.com</code>，执行了页面中的恶意 Ajax 请求代码。</li><li><code>http://evil.com</code>向<code>http://mybank.com</code>发起 Ajax 请求，请求会默认把<code>http://mybank.com</code>对应 cookie 也同时发送过去。</li><li>银行页面从发送的 cookie 中提取用户标识，验证用户无误，response 中返回请求数据。此时数据就泄露了。</li><li>而且由于 Ajax 在后台执行，用户无法感知这一过程。</li></ol><p>DOM 同源策略也一样，如果 iframe 之间可以跨域访问，可以这样攻击：</p><ol><li>做一个假网站，里面用 iframe 嵌套一个银行网站 http://mybank.com</li><li>把 iframe 宽高啥的调整到页面全部，这样用户进来除了域名，别的部分和银行的网站没有任何差别</li><li>这时如果用户输入账号密码，我们的主网站可以跨域访问到 http://mybank.com 的 dom 节点，就可以拿到用户的输入了，那么就完成了一次攻击。所以说有了跨域跨域限制之后，我们才能更安全的上网了。</li></ol><h2 id=\"跨域方法\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#跨域方法\"><span>跨域方法</span></a></h2><p>如下列举所有我已知的跨域方法，包括</p><ul><li>CORS</li><li>JSONP</li><li>postMessage</li><li>服务器代理（一般用于开发阶段）</li><li>表单提交</li><li>document.domain</li><li>window.name</li><li>location.hash</li><li>WebSocket</li></ul><p>其中前五项最为常用，我也实际在项目里使用过，现在分别介绍这些跨域方法的原理。</p><h3 id=\"cors-跨域资源共享\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#cors-跨域资源共享\"><span>CORS（跨域资源共享）</span></a></h3><p>CORS 是一个 W3C 标准，全称是“跨域资源共享”（Cross-origin resource sharing）。 对于这个方式，阮一峰老师总结的文章特别好，希望深入了解的可以看一下 <a href=\"http://www.ruanyifeng.com/blog/2016/04/cors.html\" target=\"_blank\" rel=\"noopener noreferrer\">阮一峰-跨域资源共享 CORS 详解</a></p><p>简单的说一说大体流程。</p><ol><li>对于客户端，我们还是正常使用 xhr 对象发送 Ajax 请求。唯一需要注意的是，我们需要设置我们的 xhr 属性 <code>withCredentials</code>为<code>true</code>，即<code>xhr.withCredentials = true</code>，否则 cookie 是带不过去的</li><li>对于服务器端，需要在 response header 中设置如下两个字段，如此便可以跨域请求接口了</li></ol><div class=\"language-sh line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"sh\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-sh\"><span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">Access-Control-Allow-Origin:</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> http://www.yourhost.com</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">Access-Control-Allow-Credentials:true</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>优点：CORS 支持所有类型的 HTTP 请求，是跨域 HTTP 请求的根本解决方案</p><h3 id=\"jsonp\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#jsonp\"><span>JSONP</span></a></h3><p>预先在 js 里注册好函数<code>callback</code>，新建<code>script</code>并设置<code>src</code>携带函数名称<code>callback</code>，服务器端会返回 js 文件，其内容为<code>callback(data)</code>，将<code>script</code>插入到文档里执行。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> jsonp</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">url</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">callback</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> callbackName</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;callback&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> math</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">random</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">().</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">replace</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;.&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> script</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">createElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;script&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> head</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">querySelector</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;head&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">  window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">callbackName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">res</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 清理 script 标签和回调函数</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    head</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">removeElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">script</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">callbackName</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> undefined</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">    callback</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">res</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 简单处理 url 及 data</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  script</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">src</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> url</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> data</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;&amp;callback=&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> callbackName</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  head</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">appendChild</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">script</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>优点：简单适用，老式浏览器全部支持，服务器改造小。不需要XMLHttpRequest或ActiveX的支持。</p><p>缺点：只支持GET请求。</p><h3 id=\"postmessage\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#postmessage\"><span>postMessage</span></a></h3><p>信息传递除了客户端与服务器之前的传递，还存在以下几个问题：</p><ul><li>页面和新开的窗口的数据交互</li><li>多窗口之间的数据交互</li><li>页面与所嵌套的 iframe 之间的信息传递</li></ul><p><code>window.postMessage</code>是一个 HTML5 的 API，允许两个窗口之间进行跨域发送消息。</p><p>以主页面与其内的 iframe 通信为例：</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 主页面监听从 iframe 发来的消息</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;message&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">evt</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">  console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">evt</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">evt</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 主页面发送消息（可以指定给特定域名发送消息）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> iframe</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">querySelector</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;iframe&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">contentWindow</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">postMessage</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">({</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  width</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">screen</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">width</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;*&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"服务器代理\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#服务器代理\"><span>服务器代理</span></a></h3><p>浏览器有跨域限制，但是服务器不存在跨域问题，所以可以由服务器请求所要域的资源再返回给客户端。</p><p>一般在项目开发阶段，会使用本地服务器转发接口（比如可以通过 webpack 的<code>webpack-dev-server</code>去配置<code>proxy</code>），从而达到通过服务器代理解决跨域问题。</p><h3 id=\"表单提交\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#表单提交\"><span>表单提交</span></a></h3><p>表单可以设置 action 为任何域名，进而实现跨域提交，但是表单提交默认会进行跳转，因此一般会新建 iframe 并在其内创建表单并提交</p><p>Reference: <a href=\"http://blog.csdn.net/cxl444905143/article/details/41923497\" target=\"_blank\" rel=\"noopener noreferrer\">http://blog.csdn.net/cxl444905143/article/details/41923497</a></p><h3 id=\"document-domain-主域相同的跨域\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#document-domain-主域相同的跨域\"><span>document.domain（主域相同的跨域）</span></a></h3><p>document.domain 的场景只适用于不同子域的框架间的交互，及主域必须相同的不同源。</p><p>各个子域通过将页面文档的 document.domain 设置为相同的主域，实现多个页面处于同一域名下，这样就不存在跨域的问题了。</p><p>Reference:</p><ul><li><a href=\"https://github.com/wengjq/Blog/issues/2\" target=\"_blank\" rel=\"noopener noreferrer\">前端跨域问题及解决方案 #2</a></li><li><a href=\"http://www.cnblogs.com/fsjohnhuang/articles/2279554.html\" target=\"_blank\" rel=\"noopener noreferrer\">设置document.domain实现js跨域注意点 【转】</a></li></ul><h3 id=\"window-name\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#window-name\"><span>window.name</span></a></h3><p><code>window</code>对象有个<code>name</code>属性，该属性有个特征：即在一个窗口（<code>window</code>）的生命周期内,窗口载入的所有的页面都是共享一个<code>window.name</code>的，每个页面对<code>window.name</code>都有读写的权限，<code>window.name</code>是持久存在一个窗口载入过的所有页面中的。<code>window.name</code>属性的神奇之处在于<code>name</code>值在不同的页面（甚至不同域名）加载后依旧存在（如果没修改则值不会变化），并且可以支持非常长的<code>name</code>值（2MB）。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// example.com/index.html</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">name</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;example&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">location</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;target.com/index.html&#39;</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 此时页面会跳转到 target.com/index.html</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// target.com/index.html</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">name</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> // 打印 window.name，其值仍为 example</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>因此使用该方法跨域的方案就是：</p><ul><li>准备三个页面 <ul><li>主页面<code>source/main.html</code></li><li>代理页面<code>source/proxy.html</code>（需要与主页面同域）</li><li>要跨域的页面<code>target.com/target.html</code>（与主页面不同域）</li></ul></li><li>主页面内新建 iframe，且<code>iframe.src = &#39;target.com/target.html&#39;</code>，<code>target.com/target.html</code>页面渲染 js 执行（该页面执行时会设置<code>window.name = &#39;要传递给主页面的数据&#39;</code>）</li><li>主页面通过<code>iframe.onload</code>监控到<code>target.com/target.html</code>加载并执行后，设置 iframe 为代理页面的地址<code>iframe.src = &#39;source/proxy.html&#39;</code></li><li>代理页面加载并执行，既可取到<code>window.name</code>里的数据，且跟主页面同域，可以相互调用 window 的方法或者属性，最终完成跨域功能</li></ul><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// source/main.html</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> ready</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> iframe</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">createElement</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;iframe&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">onload</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">  if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">ready</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 主页面获取到 代理页面的 window.name，这个数据就是要跨域获取的数据</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> data</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">contentWindow</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">name</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 销毁 iframe</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // iframe.contentWindow.document.write(&#39;&#39;)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // iframe.contentWindow.close()</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // document.body.removeChild(iframe)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">else</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    ready</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">contentWindow</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">location</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;source/proxy.html&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">src</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;target.com/target.html&#39;</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">  // 先设置成要跨域的页面</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">document</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">appendChild</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">iframe</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// target.com/target.html</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">window</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">name</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;some data from server or somewhere&#39;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"location-hash\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#location-hash\"><span>location.hash</span></a></h3><p><code>location.hash</code>可以跨域的原理是，子框架具有修改父框架<code>src</code>里<code>hash</code>值的功能，通过修改<code>hash</code>可以传递数据，且页面不会刷新。但是传递的数据长度是有限的。</p><p>因此使用该方法跨域的方案就是：</p><ul><li>准备两个/三个页面（如果是在 IE、Chrome 下，不同源的话不允许修改<code>parent.location.hash</code>，则需要三个页面） <ul><li>主页面<code>source/main.html</code></li><li>代理页面<code>source/proxy.html</code>（解决兼容性问题）</li><li>要跨域的页面<code>target.com/target.html</code></li></ul></li></ul>", 55)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "主页面" },
			{ "id": "目标页面" },
			{ "id": "代理页面" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[15] || (_cache[15] = [createTextVNode("主页面", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[16] || (_cache[16] = [createTextVNode("目标页面", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[17] || (_cache[17] = [createTextVNode("代理页面", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[18] || (_cache[18] = [createBaseVNode("div", {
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
				} }, "// source.com/main.html")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "window"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "addEventListener"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"hashchange\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " () {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "  // 获取 hash")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " location"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "hash"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "substring"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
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
					} }, "}, "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "false"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "createElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'iframe'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "display"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'none'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "src"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'target.com/target.html'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "appendChild"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[19] || (_cache[19] = [createBaseVNode("div", {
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
				} }, "// target.com/target.html")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'some data from server or somewhere'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "try"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  parent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "location"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "hash"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " data")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "} "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "catch"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "e"),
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
					} }, "  const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "createElement"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'iframe'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "style"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "display"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'none'")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "src"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'sourece.com/proxy.html#data'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";  "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 这里的 data 需要做编码处理")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "  document"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "appendChild"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "iframe"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab2: withCtx(({ value, isActive }) => [..._cache[20] || (_cache[20] = [createBaseVNode("div", {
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
				} }, "// source.com/proxy.html")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "parent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "parent"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "location"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "hash"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " self"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "location"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "hash"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "substring"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")")
				])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [createBaseVNode("div", { class: "line-number" }), createBaseVNode("div", { class: "line-number" })])], -1)])]),
			_: 1
		}),
		_cache[23] || (_cache[23] = createStaticVNode("<p>优点：</p><ul><li>可以解决域名完全不同的跨域</li><li>可以实现双向通讯（待分析）</li></ul><p>缺点：</p><ul><li>数据暴露在 url 上，数据不安全</li><li>改变 hash 会产生历史记录，影响用户体验</li><li>url 上的数据大小有限制</li><li>不支持<code>hashchange</code>事件的浏览器，需要轮询来获取 url 里 hash 的改变</li></ul><h3 id=\"websocket\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#websocket\"><span>WebSocket</span></a></h3><p>WebSocket 是一种通信协议，使用ws://（非加密）和wss://（加密）作为协议前缀。该协议不实行同源政策，只要服务器支持，就可以通过它进行跨源通信。</p><h2 id=\"xmlhttprequest-之-withcredentials\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#xmlhttprequest-之-withcredentials\"><span>XMLHttpRequest 之 withCredentials</span></a></h2><p>当通过 XMLHttpRequest 实例发送跨域 Ajax 请求时，可以设置<code>withCredentials</code>属性为<code>true</code>，其作用是请求可以携带目标页面所在域的 Cookie。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> xhr</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> XMLHttpRequest</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">open</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;GET&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;https://b.com/api&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">withCredentials</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">send</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>假设上述代码所在的页面为<code>https://a.com/page</code>，向<code>https://b.com/api</code>发送了跨域 Ajax 请求，若是设置<code>withCredentials</code>为<code>true</code>，则会将<code>https://b.com</code>域下的 Cookie 都携带上。</p><h2 id=\"reference\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#reference\"><span>Reference</span></a></h2><ul><li><a href=\"https://zhuanlan.zhihu.com/p/28562290\" target=\"_blank\" rel=\"noopener noreferrer\">知乎专栏-跨域的那些事儿</a></li><li><a href=\"https://github.com/wengjq/Blog/issues/2\" target=\"_blank\" rel=\"noopener noreferrer\">前端跨域问题及解决方案 #2</a></li></ul>", 12)),
		createVNode(_component_global_config)
	]);
}
var cross_domain_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "cross-domain.md"]]);
export { _pageData, cross_domain_default as default };
