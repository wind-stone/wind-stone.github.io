import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/llm/frontend/frontend-skills-stack/sse.md
var _pageData = JSON.parse("{\"path\":\"/llm/frontend/frontend-skills-stack/sse.html\",\"title\":\"SSE（Server-Sent Events）\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"SSE（Server-Sent Events） SSE（Server-Sent Events，服务器推送事件）和 WebSocket 都是现代 Web 应用中实现实时通信的主流技术，但它们的底层原理和适用场景有着本质的区别。 📡 SSE 的工作原理 SSE 是一种基于标准 HTTP/HTTPS 协议的单向流式传输技术。它的核心能力是允许服务器持续向客...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"SSE（Server-Sent Events）\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/llm/frontend/frontend-skills-stack/sse.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"SSE（Server-Sent Events）\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"SSE（Server-Sent Events） SSE（Server-Sent Events，服务器推送事件）和 WebSocket 都是现代 Web 应用中实现实时通信的主流技术，但它们的底层原理和适用场景有着本质的区别。 📡 SSE 的工作原理 SSE 是一种基于标准 HTTP/HTTPS 协议的单向流式传输技术。它的核心能力是允许服务器持续向客...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1778753093000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":3,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":15.76,\"words\":4727},\"filePathRelative\":\"llm/frontend/frontend-skills-stack/sse.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[6] || (_cache[6] = createStaticVNode("<h1 id=\"sse-server-sent-events\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#sse-server-sent-events\"><span>SSE（Server-Sent Events）</span></a></h1><p>SSE（Server-Sent Events，服务器推送事件）和 WebSocket 都是现代 Web 应用中实现实时通信的主流技术，但它们的底层原理和适用场景有着本质的区别。</p><h2 id=\"📡-sse-的工作原理\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#📡-sse-的工作原理\"><span>📡 SSE 的工作原理</span></a></h2><p>SSE 是一种基于标准 HTTP/HTTPS 协议的<strong>单向流式传输技术</strong>。它的核心能力是允许服务器持续向客户端推送数据，而无需客户端反复发起请求。</p><p>SSE 的工作流程非常直观：</p><ol><li><strong>建立连接</strong>：客户端通过原生的 <code>EventSource</code> 对象向服务器发起一个普通的 HTTP 请求，并在请求头中携带 <code>Accept: text/event-stream</code> 来标识需要流式数据。</li><li><strong>保持长连接</strong>：服务器接收到请求后，会设置响应头（<code>Content-Type: text/event-stream</code>、<code>Cache-Control: no-cache</code>、<code>Connection: keep-alive</code>），从而建立一个不关闭的 HTTP 长连接。</li><li><strong>持续推送</strong>：服务器可以随时通过这个长连接，以 <code>data: 内容\\n\\n</code> 的标准格式向客户端分片发送数据。客户端通过监听 <code>message</code> 事件，就能逐段接收并实时渲染（例如大模型对话时的“打字机效果”）。</li><li><strong>自动重连</strong>：如果连接意外断开，浏览器会原生支持自动重连（默认间隔 3 秒），无需开发者编写额外的重连逻辑。</li></ol><p>由于 SSE 完美契合了大模型“边推理、边输出”的场景，它能有效消除用户等待全量结果的延迟，同时大幅降低前后端的内存压力。</p><h2 id=\"⚖️-sse-与-websocket-的区别\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#⚖️-sse-与-websocket-的区别\"><span>⚖️ SSE 与 WebSocket 的区别</span></a></h2><p>WebSocket 是一种独立于 HTTP 的<strong>全双工（双向）通信协议</strong>。虽然两者都能实现服务器向客户端推送数据，但在通信方向、协议基础、实现复杂度等方面存在显著差异：</p><table><thead><tr><th style=\"text-align:left;\">对比维度</th><th style=\"text-align:left;\">SSE (Server-Sent Events)</th><th style=\"text-align:left;\">WebSocket</th></tr></thead><tbody><tr><td style=\"text-align:left;\"><strong>通信方向</strong></td><td style=\"text-align:left;\"><strong>单向</strong>（仅服务端 → 客户端）</td><td style=\"text-align:left;\"><strong>全双工</strong>（客户端 ↔ 服务端双向同时通信）</td></tr><tr><td style=\"text-align:left;\"><strong>协议基础</strong></td><td style=\"text-align:left;\">基于标准 HTTP 协议，属于 HTTP 扩展</td><td style=\"text-align:left;\">独立的 <code>ws://</code> 或 <code>wss://</code> 协议</td></tr><tr><td style=\"text-align:left;\"><strong>数据格式</strong></td><td style=\"text-align:left;\">仅支持文本格式（如 JSON、纯文本）</td><td style=\"text-align:left;\">支持文本和二进制数据（如图片、音视频流）</td></tr><tr><td style=\"text-align:left;\"><strong>重连机制</strong></td><td style=\"text-align:left;\">浏览器原生支持自动重连，零代码自愈</td><td style=\"text-align:left;\">无原生重连，需手动编写断线重连逻辑</td></tr><tr><td style=\"text-align:left;\"><strong>实现复杂度</strong></td><td style=\"text-align:left;\">极低，前后端基础 HTTP 代码即可实现</td><td style=\"text-align:left;\">较高，需处理握手、心跳检测、帧解析等</td></tr><tr><td style=\"text-align:left;\"><strong>适用场景</strong></td><td style=\"text-align:left;\">实时通知、日志流、AI 逐字输出、任务进度</td><td style=\"text-align:left;\">在线聊天、多人游戏、实时协同编辑、金融交易</td></tr></tbody></table><h3 id=\"💡-总结与选型建议\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#💡-总结与选型建议\"><span>💡 总结与选型建议</span></a></h3><ul><li>如果你的业务场景只需要<strong>服务器单向推送数据</strong>给客户端（例如：AI 大模型的流式回复、实时新闻推送、运维监控看板），<strong>优先选择 SSE</strong>。它更轻量、实现极其简单，且能很好地兼容现有的 HTTP 代理和网关。</li><li>如果你的业务场景需要<strong>客户端和服务器频繁地双向实时交互</strong>（例如：即时通讯聊天室、多人在线竞技游戏、协同文档编辑），<strong>必须选择 WebSocket</strong>，以满足低延迟和双向数据传输的需求。</li></ul><h2 id=\"eventsource-和-fetch-的区别\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#eventsource-和-fetch-的区别\"><span>EventSource 和 fetch 的区别</span></a></h2><p>在前端实现 SSE（服务器推送事件）时，原生的 <code>EventSource</code> 和 <code>fetch</code> 是两种截然不同的实现路径。它们的核心区别主要体现在<strong>请求灵活性</strong>、<strong>功能完备性</strong>以及<strong>开发复杂度</strong>这三个方面。</p><h3 id=\"📊-核心区别对比\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#📊-核心区别对比\"><span>📊 核心区别对比</span></a></h3><table><thead><tr><th style=\"text-align:left;\">对比维度</th><th style=\"text-align:left;\">EventSource (原生 API)</th><th style=\"text-align:left;\">fetch (配合 ReadableStream)</th></tr></thead><tbody><tr><td style=\"text-align:left;\"><strong>请求方式</strong></td><td style=\"text-align:left;\">仅支持 GET 请求</td><td style=\"text-align:left;\">支持 GET、POST 等任意 HTTP 方法</td></tr><tr><td style=\"text-align:left;\"><strong>自定义请求头</strong></td><td style=\"text-align:left;\">不支持（无法携带 Authorization 等）</td><td style=\"text-align:left;\">完全支持自定义 Header</td></tr><tr><td style=\"text-align:left;\"><strong>自动重连</strong></td><td style=\"text-align:left;\">浏览器原生内置，断线自动恢复</td><td style=\"text-align:left;\">无，需开发者手动编写重试逻辑</td></tr><tr><td style=\"text-align:left;\"><strong>数据解析</strong></td><td style=\"text-align:left;\">自动解析 SSE 协议格式</td><td style=\"text-align:left;\">需手动处理流式字节与协议解析</td></tr><tr><td style=\"text-align:left;\"><strong>开发复杂度</strong></td><td style=\"text-align:left;\">极低，开箱即用</td><td style=\"text-align:left;\">较高，需处理底层流和边界情况</td></tr></tbody></table><h3 id=\"💡-详细解析\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#💡-详细解析\"><span>💡 详细解析</span></a></h3><p><strong>1. EventSource：简单但受限的“专用工具”</strong><code>EventSource</code> 是 HTML5 专门为 SSE 设计的 API。它的最大优势是<strong>极其简单</strong>，你只需要提供一个 URL，浏览器就会自动处理连接、解析 <code>data:</code> 格式的数据，甚至在网络断开时自动重连。 但它的致命短板在于<strong>不够灵活</strong>：它只能发起简单的 GET 请求，且无法在请求头中携带自定义信息（比如用户登录后的 Token 认证）。这在很多需要鉴权的现代 Web 应用中是非常不方便的。</p><p><strong>2. fetch：灵活但繁琐的“底层管道”</strong> 使用 <code>fetch</code> 发起 SSE 请求，本质上是利用其强大的网络请求能力，配合 <code>ReadableStream</code> 来读取服务器源源不断返回的流式数据。 它的最大优势是<strong>绝对的控制权</strong>：你可以像发普通 API 请求一样，使用 POST 方法发送用户数据，并在 Header 中轻松带上 <code>Authorization: Bearer token</code> 等认证信息。 但代价是<strong>开发复杂度陡增</strong>。你需要自己编写代码去处理底层的字节流拼接（防止中文或长文本被切成两半导致乱码）、手动识别 SSE 的 <code>\\n\\n</code> 消息边界，并且还要自己实现断线重连的逻辑。</p><h3 id=\"🚀-总结与最佳实践建议\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#🚀-总结与最佳实践建议\"><span>🚀 总结与最佳实践建议</span></a></h3><ul><li><strong>简单场景选 EventSource</strong>：如果你的需求只是单向接收公开数据（比如实时股票行情、公共新闻推送），不需要携带 Token 也不需要发 POST 请求，直接用原生的 <code>EventSource</code> 最省心。</li><li><strong>复杂场景别手撸 fetch</strong>：在现代业务中（比如带用户鉴权的 AI 对话），我们既需要 <code>fetch</code> 的灵活性（POST + 自定义 Header），又不想处理繁琐的流式解析和重连逻辑。因此，<strong>强烈建议直接使用成熟的第三方库（如微软开源的 <a href=\"https://github.com/Azure/fetch-event-source\" target=\"_blank\" rel=\"noopener noreferrer\">@microsoft/fetch-event-source</a>）</strong>。它在底层帮你完美封装了 <code>fetch</code> 的流式处理细节，让你既能享受 <code>fetch</code> 的灵活，又能拥有像 <code>EventSource</code> 一样优雅的开发体验。</li></ul><h3 id=\"示例\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#示例\"><span>示例</span></a></h3><p><span id=\"eventsource-请求示例\"></span><span id=\"fetch-sse-请求示例\"></span><span id=\"microsoft-fetch-event-source-请求示例\"></span></p>", 23)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "EventSource" },
			{ "id": "Fetch" },
			{ "id": "fetch-event-source" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("EventSource", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("Fetch", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createTextVNode("fetch-event-source", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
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
				} }, "// 1. 创建 EventSource 实例并建立连接")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " eventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " EventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'/api/sse-events'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 将 token 作为 query 参数传给后端")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// const token = 'your_user_token_here';")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// const eventSource = new EventSource(`/api/sse-events?token=${token}`);")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 跨域请求携带 Cookie")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// const eventSource = new EventSource('/api/sse-events', {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "//   withCredentials: true // 允许跨域携带凭证（Cookie）")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// });")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 2. 监听连接成功")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "eventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "onopen"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " () "),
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
					} }, "'SSE 连接已建立'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 3. 监听默认的 message 事件（服务器发送 data: xxx 时触发）")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "eventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "onmessage"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, " event"),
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
					} }, "'收到服务器推送：'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "event"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// SSE 协议允许服务器发送带有特定 event 字段的消息，前端可以分别监听这些自定义事件：")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 监听服务器发送的 event: userUpdate 消息")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// eventSource.addEventListener('userUpdate', (event) => {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "//   const data = JSON.parse(event.data);")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "//   console.log('用户信息更新了：', data);")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// });")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// // 监听服务器发送的 event: systemNotify 消息")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// eventSource.addEventListener('systemNotify', (event) => {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "//   console.log('系统通知：', event.data);")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// });")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 4. 监听连接错误（断线时会自动触发，浏览器会尝试自动重连）")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "eventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "onerror"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, " error"),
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
					} }, "error"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'SSE 连接发生错误：'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "error"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 5. 手动关闭连接（比如在组件销毁或用户退出时）")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "eventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "close"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "();")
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
			tab1: withCtx(({ value, isActive }) => [..._cache[4] || (_cache[4] = [createBaseVNode("div", {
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
					} }, " fetchSSE"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "url"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "options"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "onMessage"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " response"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " await"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " fetch"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "url"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, "        ..."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "options"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        headers"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "            'Content-Type'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'application/json'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, "            ..."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "options"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "headers"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    });")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "!"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "response"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "ok"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "throw"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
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
					} }, "`HTTP 错误："),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "${"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "response"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "status"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#CA1243",
						"--shiki-dark": "#C678DD"
					} }, "}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "`"),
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
					} }, "    if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "!"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "response"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "throw"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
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
					} }, "'响应体不可用'"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " reader"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " response"),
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
					} }, "getReader"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "();")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " decoder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " TextDecoder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "();")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " buffer"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " ''"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 用于缓存不完整的消息片段")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    while"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "true"),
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
					} }, "        const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "done"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " await"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " reader"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "read"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "();")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "done"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "break"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // 将二进制数据解码为字符串，并拼接到缓冲区")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        buffer"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " decoder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "decode"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "stream"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " true"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " });")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // 按 SSE 的消息结束符 \\n\\n 进行分割")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " lines"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " buffer"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "split"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "\\n\\n"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        buffer"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " lines"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "pop"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "() "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " ''"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 将最后可能不完整的一段保留在缓冲区")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " line"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " of"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " lines"),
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
					} }, "            if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "!"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "line"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "startsWith"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'data:'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")) "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "continue"),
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
					} }, "            const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " dataStr"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " line"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "slice"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "5"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "trim"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "(); "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 去掉 'data:' 前缀")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "            if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "dataStr"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "                // 触发消息回调，通常这里会是 JSON 数据")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "                onMessage"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "JSON"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "parse"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "dataStr"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "));")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 调用示例：发送 POST 请求并接收流式回复")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#4078F2",
					"--shiki-dark": "#61AFEF"
				} }, "fetchSSE"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "(")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "    '/api/stream-chat'"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ",")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        method"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'POST'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " JSON"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "stringify"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "({ "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "userInput"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " '你好，请介绍一下你自己'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }),")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "    data"),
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
					} }, "        console"),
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
					} }, "'收到流式数据：'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ");")])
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
			tab2: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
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
					} }, "fetchEventSource"),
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
					} }, " '@microsoft/fetch-event-source'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 使用第三方库的简洁实现")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "await"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " fetchEventSource"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'/api/stream-chat'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    method"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'POST'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    headers"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "        'Content-Type'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'application/json'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "        Authorization"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'Bearer YOUR_TOKEN'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 轻松携带认证信息")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    body"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " JSON"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "stringify"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "({ "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "userInput"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " '你好'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " }),")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "    onmessage"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "event"),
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
					} }, "        const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " JSON"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "parse"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "event"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        console"),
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
					} }, "'收到数据：'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "data"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "    onerror"),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        console"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "error"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'连接发生错误'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "err"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // 可以在这里自定义重连逻辑")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    },")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "});")])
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
			_: 1
		}),
		_cache[7] || (_cache[7] = createStaticVNode("<h2 id=\"fetch-api-和-传统的-xhr-有什么区别-在处理-ai-流式输出时你会选择哪一个\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fetch-api-和-传统的-xhr-有什么区别-在处理-ai-流式输出时你会选择哪一个\"><span>Fetch API 和 传统的 XHR 有什么区别？在处理 AI 流式输出时你会选择哪一个？</span></a></h2><p>这是前端开发中一个很经典的技术选型点。</p><h3 id=\"fetch-api-与-xhr-的核心区别\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fetch-api-与-xhr-的核心区别\"><span>Fetch API 与 XHR 的核心区别</span></a></h3><p>简单来说，<strong>Fetch 是 XHR 的现代化替代方案</strong>，但并非在所有场景下都能完全替代。</p><table><thead><tr><th style=\"text-align:left;\">特性</th><th style=\"text-align:left;\">XHR (XMLHttpRequest)</th><th style=\"text-align:left;\">Fetch API</th></tr></thead><tbody><tr><td style=\"text-align:left;\"><strong>API 设计</strong></td><td style=\"text-align:left;\">基于事件回调 (<code>onreadystatechange</code>)，代码冗长，容易形成回调地狱</td><td style=\"text-align:left;\">基于 Promise，支持 <code>async/await</code>，代码更简洁、可读性更强</td></tr><tr><td style=\"text-align:left;\"><strong>流式处理</strong></td><td style=\"text-align:left;\">支持有限，早期浏览器实现不统一，处理流数据比较麻烦</td><td style=\"text-align:left;\"><strong>原生支持</strong> <code>ReadableStream</code>，可以边接收边处理数据，非常适合大文件或实时数据流</td></tr><tr><td style=\"text-align:left;\"><strong>请求取消</strong></td><td style=\"text-align:left;\">通过 <code>xhr.abort()</code> 直接取消，简单粗暴</td><td style=\"text-align:left;\">需要借助 <code>AbortController</code>，稍微多一步操作，但更灵活</td></tr><tr><td style=\"text-align:left;\"><strong>上传进度</strong></td><td style=\"text-align:left;\"><strong>原生支持</strong> <code>upload.onprogress</code> 事件，可以实时监听上传进度</td><td style=\"text-align:left;\"><strong>不原生支持</strong>，需要借助 <code>ReadableStream</code> 自己模拟，实现复杂且兼容性差</td></tr><tr><td style=\"text-align:left;\"><strong>错误处理</strong></td><td style=\"text-align:left;\">需要手动检查 <code>status</code> 码（如 <code>xhr.status === 200</code>）</td><td style=\"text-align:left;\">只有网络错误（断网、DNS 失败）才会 <code>reject</code>，HTTP 错误（如 404、500）依然 <code>resolve</code>，需要手动检查 <code>response.ok</code></td></tr><tr><td style=\"text-align:left;\"><strong>Cookie 携带</strong></td><td style=\"text-align:left;\">默认自动携带同源 Cookie</td><td style=\"text-align:left;\">默认<strong>不携带</strong>，需要显式设置 <code>credentials: &#39;include&#39;</code></td></tr><tr><td style=\"text-align:left;\"><strong>兼容性</strong></td><td style=\"text-align:left;\">兼容性极好，支持 IE10+</td><td style=\"text-align:left;\">现代浏览器支持良好，但 IE 完全不支持，需要 polyfill</td></tr></tbody></table><h3 id=\"处理-ai-流式输出时的选择\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#处理-ai-流式输出时的选择\"><span>处理 AI 流式输出时的选择</span></a></h3><p><strong>我会毫不犹豫地选择 Fetch API + ReadableStream。</strong></p><p>原因非常明确：<strong>AI 流式输出的核心需求，恰好是 Fetch 的强项，但却是 XHR 的短板。</strong></p><ol><li><p><strong>流式处理是刚需</strong>：AI 大模型（如 ChatGPT、通义千问）的回复是逐 token 生成的。我们需要<strong>边接收边渲染</strong>，而不是等全部生成完再一次性展示。<code>fetch</code> 的 <code>response.body.getReader()</code> 可以让我们拿到一个 <code>ReadableStream</code>，逐块读取数据，完美契合这个场景。</p></li><li><p><strong>控制力更强</strong>：AI 对话中，用户随时可能<strong>打断</strong>（停止生成）。<code>AbortController</code> 可以让我们优雅地中断请求，而 XHR 的 <code>abort()</code> 虽然也能做到，但在 Promise 链中集成不如 Fetch 自然。</p></li><li><p><strong>代码更优雅</strong>：AI 流式输出的处理逻辑本身就很复杂（处理半包、粘包、解析 JSON 块等）。用 <code>async/await</code> 配合 <code>while</code> 循环来读取流，代码结构远比 XHR 的回调嵌套清晰得多。</p></li></ol><p><strong>实际代码示例（Fetch 处理 AI 流式输出）：</strong></p><div class=\"language-javascript line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"javascript\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-javascript\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">async</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> fetchAIStream</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">url</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">options</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">onChunk</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">onDone</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">onError</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> controller</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> AbortController</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    try</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> response</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> fetch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">url</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">            ...</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">options</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">            signal</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> controller</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">signal</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        });</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">!</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">response</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">ok</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">            throw</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> Error</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">`HTTP error! status: </span><span style=\"--shiki-light:#CA1243;--shiki-dark:#C678DD;\">${</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">response</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">status</span><span style=\"--shiki-light:#CA1243;--shiki-dark:#C678DD;\">}</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">`</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> reader</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> response</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">body</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">getReader</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> decoder</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> TextDecoder</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> buffer</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        while</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">            const</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> { </span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">done</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> await</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> reader</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">read</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">            if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">done</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">                // 处理最后剩余的 buffer</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">                if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">buffer</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">                    onChunk</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">buffer</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">                }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">                onDone</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">                break</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">            // 解码并处理数据块</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">            buffer</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> +=</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> decoder</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">decode</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">value</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">stream</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> });</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">            // 处理粘包：按行分割，解析完整的 JSON 块</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">            const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> parts</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> buffer</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">split</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">\\n</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">            while</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">parts</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">length</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> &gt;</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 1</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">                const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> chunk</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> parts</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">shift</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">                if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">chunk</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">                    onChunk</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">chunk</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">); </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 将每个完整的块传给回调</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">                }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">            }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">            buffer</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> parts</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">]; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 剩余的不完整部分留到下次处理</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">catch</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">        if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">name</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;AbortError&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">            console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;请求被用户中断&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">else</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">            onError</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 返回一个中断函数，供外部调用</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    return</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> controller</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">abort</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"总结\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#总结\"><span>总结</span></a></h3><ul><li><strong>通用场景</strong>：优先用 Fetch，代码更现代、更简洁。</li><li><strong>需要上传进度</strong>：用 XHR（或基于 XHR 封装的库，如 axios）。</li><li><strong>处理 AI 流式输出</strong>：<strong>必须用 Fetch</strong>，因为它的 <code>ReadableStream</code> 是处理流式数据的原生利器，XHR 在这方面能力不足。</li></ul><p>所以，对于你提到的 AI 流式输出场景，<strong>Fetch API 是更优、更现代的选择</strong>。</p><h2 id=\"fetch-接收到的-chunk-如何保证是有序的\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fetch-接收到的-chunk-如何保证是有序的\"><span>fetch 接收到的 chunk，如何保证是有序的？</span></a></h2><p>在使用 <code>fetch</code> 接收流式响应（比如 SSE 或大文件下载）时，<strong>你完全不需要担心 chunk 的乱序问题，浏览器底层已经为你保证了绝对的顺序</strong>。</p><h3 id=\"🛡️-为什么-fetch-的-chunk-是绝对有序的\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#🛡️-为什么-fetch-的-chunk-是绝对有序的\"><span>🛡️ 为什么 fetch 的 chunk 是绝对有序的？</span></a></h3><ol><li><p><strong>TCP 协议的底层保证</strong><code>fetch</code> 请求是基于 HTTP 协议的，而 HTTP 又是建立在 TCP 协议之上的。TCP 是一种面向连接的、<strong>可靠的、基于字节流</strong>的传输层通信协议。它的核心特性之一就是<strong>保证数据包按发送顺序到达</strong>。即使网络中的数据包走了不同的路径导致后发的包先到了，TCP 协议也会在底层把它们重新排好序，再完整地交给上层的浏览器。</p></li><li><p><strong>ReadableStream 的队列机制</strong> 当你在前端使用 <code>response.body.getReader()</code> 获取到一个 <code>ReadableStreamDefaultReader</code> 时，它本质上是一个带内部队列的管道。浏览器会把底层 TCP 传过来的有序字节流，按顺序放入这个队列中。当你调用 <code>await reader.read()</code> 时，只是按顺序从这个队列的头部把数据取出来。因此，<strong>你每次 <code>read()</code> 拿到的 chunk，绝对是你收到数据的先后顺序，也就是服务器发出的先后顺序</strong>。</p></li></ol><h3 id=\"💡-为什么网上会有-分片乱序-的说法\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#💡-为什么网上会有-分片乱序-的说法\"><span>💡 为什么网上会有“分片乱序”的说法？</span></a></h3><p>你可能在一些大文件上传或视频录制的资料中看到过“如何保证分片顺序”的讨论。<strong>这完全是另一个维度的问题，千万不要混淆：</strong></p><ul><li><strong><code>fetch</code> 接收流式数据（下载/ SSE）</strong>：是<strong>单条</strong> TCP 连接内的字节流。浏览器保证顺序，开发者<strong>不需要</strong>做任何处理。</li><li><strong>大文件分片上传（上传）</strong>：是前端把一个文件切成几十甚至上百个 chunk，然后<strong>并发发起几十个独立的 HTTP 请求</strong>传给服务器。因为这几十个请求是独立的，网络延迟不同，服务器接收到的顺序可能会乱，所以<strong>上传场景</strong>才需要给每个分片带上 <code>index</code> 序号，让服务器去重新排序合并。</li></ul><h3 id=\"⚠️-你真正需要处理的是-不完整片段\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#⚠️-你真正需要处理的是-不完整片段\"><span>⚠️ 你真正需要处理的是“不完整片段”</span></a></h3><p>正如我们上一轮沟通的，在 <code>fetch</code> 接收流时，你唯一需要手动处理的是**“不完整片段（Partial Chunk）”**。</p><p>但这<strong>不是乱序</strong>，而是“截断”。比如服务器发了 <code>data: 你好\\n\\n</code>，网络可能把它拆成两次给你：第一次拿到 <code>data: 你</code>，第二次拿到 <code>好\\n\\n</code>。这两次拿到的数据依然是<strong>按顺序</strong>的，只是第一条数据没说完。所以你才需要用 <code>buffer</code> 把它们按顺序拼起来，直到遇到完整的结束符 <code>\\n\\n</code>。</p><p><strong>总结一下：</strong> 放心使用 <code>fetch</code> 配合 <code>while (true) { reader.read() }</code> 的流式读取模式。浏览器和 TCP 协议已经为你把数据排得整整齐齐，你只需要通过 <code>buffer</code> 缓冲区去拼接那些被网络截断的“半句话”即可。</p><h2 id=\"如果浏览器不支持-fetch-如何实现流式数据的监听\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#如果浏览器不支持-fetch-如何实现流式数据的监听\"><span>如果浏览器不支持 fetch，如何实现流式数据的监听？</span></a></h2><p>如果浏览器不支持 <code>fetch</code> 或者不支持 <code>fetch</code> 中的流式读取（<code>ReadableStream</code>），实现流式数据监听的最佳方案是退回到浏览器原生的 <strong><code>EventSource</code> API</strong>。</p><p><code>EventSource</code> 是专门为 SSE（Server-Sent Events）设计的原生接口，它的兼容性极好，甚至支持到 IE11 以及早期的 Safari 和移动端浏览器。</p><p>以下是针对不同情况的详细解决方案：</p><h3 id=\"_1-最佳替代方案-使用原生-eventsource\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#_1-最佳替代方案-使用原生-eventsource\"><span>1. 最佳替代方案：使用原生 <code>EventSource</code></span></a></h3><p><code>EventSource</code> 天生就是为了处理流式数据而生的，它不需要像 <code>fetch</code> 那样手动去拼接二进制流或处理缓冲区，浏览器底层已经帮你做好了所有的解析和自动重连工作。</p><p><strong>基础实现代码：</strong></p><div class=\"language-javascript line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"javascript\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-javascript\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 1. 创建连接（仅支持 GET 请求）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> eventSource</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> EventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;/api/sse-stream&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 2. 监听默认消息（服务器发送 data: xxx 时触发）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">eventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">onmessage</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">event</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> data</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> event</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 获取流式数据片段</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;收到流式数据:&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 在这里将数据追加到页面 DOM 中</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 3. 监听自定义事件（如果服务器发送了 event: update）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">eventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">addEventListener</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;update&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">event</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;收到特定事件数据:&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">event</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">data</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">});</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 4. 错误与重连处理（EventSource 默认会自动重连）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">eventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">onerror</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">error</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;连接发生错误:&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">err</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 如果连接彻底关闭，eventSource.readyState === 2 (EventSource.CLOSED)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    if</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">eventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">readyState</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> ===</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> EventSource</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#986801;--shiki-dark:#E06C75;\">CLOSED</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">        console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;连接已断开&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 5. 在页面销毁或不需要时手动关闭</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// eventSource.close();</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"_2-如果需要-post-请求或自定义-header\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#_2-如果需要-post-请求或自定义-header\"><span>2. 如果需要 POST 请求或自定义 Header</span></a></h3><p><code>EventSource</code> 的唯一致命短板是<strong>只支持 GET 请求，且无法自定义请求头</strong>。如果你的流式接口必须通过 POST 发送参数，或者需要在 Header 中携带 Token 鉴权，在不支持 <code>fetch</code> 的环境下，你有以下两种选择：</p><ul><li><p><strong>方案 A：使用成熟的 Polyfill（首选）</strong> 你可以引入社区成熟的 Polyfill 库，例如 <code>eventsource-polyfill</code> 或 <code>@microsoft/fetch-event-source</code> 的旧版本兼容方案。这些库在底层会自动判断：如果浏览器支持 <code>fetch</code> 流式读取就用 <code>fetch</code>；如果不支持，它们会退回到使用古老的 <code>XMLHttpRequest</code> (XHR) 来模拟流式数据的监听和解析。</p></li><li><p><strong>方案 B：手动封装 <code>XMLHttpRequest</code> (XHR)</strong> 如果不想引入第三方库，你可以手动使用 <code>XMLHttpRequest</code> 来监听流。XHR 有一个 <code>progress</code> 事件，会在服务器传输数据的过程中不断触发。 <strong>大致逻辑如下：</strong></p><div class=\"language-javascript line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"javascript\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-javascript\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> xhr</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> new</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\"> XMLHttpRequest</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">open</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;POST&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;/api/sse-stream&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">setRequestHeader</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;Content-Type&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;application/json&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 设置鉴权 Header</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">setRequestHeader</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;Authorization&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;Bearer YOUR_TOKEN&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">let</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\"> lastPosition</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> 0</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 记录上一次读取的位置</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">onprogress</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> function</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> () {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 截取从上一次位置到当前最新的数据</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">    const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> newData</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">responseText</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">substring</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">lastPosition</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">    lastPosition</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\"> xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">responseText</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">length</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // 处理新获取的流式片段（注意：这里需要自己按 \\n\\n 分割 SSE 消息）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">    console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&#39;收到新片段:&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">newData</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">};</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">xhr</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">send</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\">JSON</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">stringify</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">({ </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">prompt</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;你好&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> }));</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div></li></ul><h3 id=\"_3-针对极老旧浏览器-如-ie8-9-的兜底方案\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#_3-针对极老旧浏览器-如-ie8-9-的兜底方案\"><span>3. 针对极老旧浏览器（如 IE8/9）的兜底方案</span></a></h3><p>如果你的应用需要兼容 IE8/IE9 这种连 <code>EventSource</code> 都没有的极老旧浏览器，通常有两种妥协方案：</p><ul><li><strong>引入 Polyfill</strong>：直接使用 <code>eventsource-polyfill</code>，它会利用 XHR 或 iframe 等古老技术来模拟 SSE 标准。</li><li><strong>短轮询 (Short Polling)</strong>：这是最原始的方法。即使用 <code>setInterval</code> 每隔几秒钟发一次普通的 HTTP 请求去询问服务器“有没有新数据”。虽然实时性较差且浪费资源，但在极端环境下是最稳妥的保底方案。</li></ul><p><strong>总结建议：</strong> 只要你的业务场景允许使用 <strong>GET 请求</strong>，在不支持 <code>fetch</code> 的环境下，<strong>无脑选择原生的 <code>EventSource</code></strong> 即可。它开箱即用，自带自动重连，且完美避开了手动处理流式字节和乱码的复杂工程问题。</p>", 40)),
		createVNode(_component_global_config)
	]);
}
var sse_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "sse.md" }, [["render", _sfc_render], ["__file", "sse.md"]]);
export { _pageData, sse_default as default };
