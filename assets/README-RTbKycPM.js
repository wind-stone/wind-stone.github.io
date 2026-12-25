import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/es6/babel/README.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/es6/babel/\",\"title\":\"Babel\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"Babel Babel 是处于构建时（也就是传统 Java 等语言的编译时），转译出来的结果在默认情况下并不包括 ES6 对运行时的扩展，例如，builtins（内建，包括 Promise、Set、Map 等）、内建类型上的原型扩展（如 ES6 对 Array、Object、String 等内建类型原型上的扩展）以及 Regenerator（用于 ge...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"Babel\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/es6/babel/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"Babel\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"Babel Babel 是处于构建时（也就是传统 Java 等语言的编译时），转译出来的结果在默认情况下并不包括 ES6 对运行时的扩展，例如，builtins（内建，包括 Promise、Set、Map 等）、内建类型上的原型扩展（如 ES6 对 Array、Object、String 等内建类型原型上的扩展）以及 Regenerator（用于 ge...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1533973348000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":8,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":8.33,\"words\":2498},\"filePathRelative\":\"frontend-fundamentals/es6/babel/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[32] || (_cache[32] = createBaseVNode("h1", {
			id: "babel",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#babel"
		}, [createBaseVNode("span", null, "Babel")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#精选文章" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("精选文章", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-的三个阶段-解析-转换-生成" }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("babel 的三个阶段：解析，转换，生成", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#构建时" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("构建时", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#运行时" }, {
				default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("运行时", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#基础依赖库" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("基础依赖库", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-runtime-babel-plugin-transform-runtime" }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("babel-runtime + babel-plugin-transform-runtime", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-plugin-transform-runtime-配置" }, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("babel-plugin-transform-runtime 配置", -1)])]),
					_: 1
				})])])]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-polyfill" }, {
					default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("babel-polyfill", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-polyfill-配置" }, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("babel-polyfill 配置", -1)])]),
					_: 1
				})])])])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#模块" }, {
				default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode("模块", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#esmodule" }, {
					default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode("__esModule", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#为什么可以用-commonjs-的require去引用-es6-的模块" }, {
					default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode("为什么可以用 CommonJS 的require去引用 ES6 的模块", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#为什么可以使用-es6-的import去引用-commonjs-定义的模块" }, {
					default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode("为什么可以使用 ES6 的import去引用 CommonJS 定义的模块", -1)])]),
					_: 1
				})])
			])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-之-webpack" }, {
				default: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode("babel 之 webpack", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#与-webpack-有关的-babel-配置详解" }, {
				default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode("与 webpack 有关的 Babel 配置详解", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#modules-false" }, {
				default: withCtx(() => [..._cache[15] || (_cache[15] = [createTextVNode("\"modules\": false", -1)])]),
				_: 1
			})])])]), createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#有些-ui-组件库比如-element-ui-和-cube-ui-可以用import或require按需引入单个模块-是如何做到的" }, {
				default: withCtx(() => [..._cache[16] || (_cache[16] = [createTextVNode("有些 UI 组件库比如 element-ui 和 cube-ui 可以用import或require按需引入单个模块，是如何做到的", -1)])]),
				_: 1
			})])])]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babelrc-配置" }, {
				default: withCtx(() => [..._cache[17] || (_cache[17] = [createTextVNode(".babelrc 配置", -1)])]),
				_: 1
			}), createBaseVNode("ul", null, [
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#配置" }, {
					default: withCtx(() => [..._cache[18] || (_cache[18] = [createTextVNode("配置", -1)])]),
					_: 1
				}), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#babel-presets-env" }, {
						default: withCtx(() => [..._cache[19] || (_cache[19] = [createTextVNode("babel-presets-env", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#modules" }, {
						default: withCtx(() => [..._cache[20] || (_cache[20] = [createTextVNode("modules", -1)])]),
						_: 1
					})]),
					createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#usebuiltins" }, {
						default: withCtx(() => [..._cache[21] || (_cache[21] = [createTextVNode("useBuiltIns", -1)])]),
						_: 1
					})])
				])]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#通过-package-json-使用-babelrc" }, {
					default: withCtx(() => [..._cache[22] || (_cache[22] = [createTextVNode("通过 package.json 使用 .babelrc", -1)])]),
					_: 1
				})]),
				createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#查找" }, {
					default: withCtx(() => [..._cache[23] || (_cache[23] = [createTextVNode("查找", -1)])]),
					_: 1
				})])
			])])
		])]),
		_cache[33] || (_cache[33] = createStaticVNode("<p>Babel 是处于构建时（也就是传统 Java 等语言的编译时），转译出来的结果在默认情况下并不包括 ES6 对运行时的扩展，例如，builtins（内建，包括 Promise、Set、Map 等）、内建类型上的原型扩展（如 ES6 对 Array、Object、String 等内建类型原型上的扩展）以及 Regenerator（用于 generators / yield）等都不包括在内。</p><p>以下所有内容，都是基于 Babel 6。</p><h2 id=\"精选文章\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#精选文章\"><span>精选文章</span></a></h2><ul><li><a href=\"https://juejin.cn/post/6956224866312060942\" target=\"_blank\" rel=\"noopener noreferrer\">回顾 babel 6和7，来预测下 babel 8</a></li></ul><h2 id=\"babel-的三个阶段-解析-转换-生成\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-的三个阶段-解析-转换-生成\"><span>babel 的三个阶段：解析，转换，生成</span></a></h2><p>Babel 本身不具有任何转化功能，它把转化的功能都分解到一个个 plugin 里面。因此当我们不配置任何插件时，经过 babel 的代码和输入是相同的。</p><p>插件总共分为两种：语法插件和转译插件。</p><p>当我们添加 语法插件 之后，在解析这一步就使得 babel 能够解析更多的语法。(顺带一提，babel 内部试用的解析类库叫做 babylon，并非 babel 自行开发)。举个简单的例子，当我们定义或者调用方法时，最后一个参数之后是不允许增加逗号的，如 callFoo(param1, param2,) 就是非法的。如果源码是这种写法，经过 babel 之后就会提示语法错误。</p><p>但最近的 JS 提案中已经允许了这种新的写法(让代码 diff 更加清晰)。为了避免 babel 报错，就需要增加语法插件 babel-plugin-syntax-trailing-function-commas</p><p>当我们添加 转译插件 之后，在转换这一步把源码转换并输出。这也是我们使用 babel 最本质的需求。</p><p>比起语法插件，转译插件其实更好理解，比如箭头函数 (a) =&gt; a 就会转化为 function (a) {return a}。完成这个工作的插件叫做 babel-plugin-transform-es2015-arrow-functions。</p><p>同一类语法可能同时存在语法插件版本和转译插件版本。如果我们使用了转译插件，就不用再使用语法插件了。</p><h2 id=\"构建时\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#构建时\"><span>构建时</span></a></h2><p>构建时，是语法（比如箭头函数、const、let、块级作用域等）层次的编译，包括以下模块：</p><ul><li>babel-core：Babel 的核心，包含各个核心的 API，供 Babel 插件和打包工具使用</li><li>babel-cli：命令行对 js 文件进行换码的工具</li><li>babel-node：命令行 REPL，支持 ES6 的 js 执行环境</li><li>babel-register：Babel 的一个注册器，它在底层改写了 node 的<code>require</code>方法，所有通过<code>require</code>并以<code>.es6</code>、<code>.es</code>、<code>.jsx</code>和<code>.js</code>为后缀引入的模块都会经过 Babel 的转译</li></ul><h2 id=\"运行时\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#运行时\"><span>运行时</span></a></h2><p>运行时（API，包含内建类型如<code>Promise</code>、<code>Set</code>、<code>Map</code>，及 ES6 对<code>Array</code>、<code>Object</code>、<code>String</code>等内建类型原原型上的扩展，以及 Regenerator 等）</p><h3 id=\"基础依赖库\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#基础依赖库\"><span>基础依赖库</span></a></h3><ul><li>core-js 标准库：提供 ES5、ES6 的 polyfills，包括 promises 、symbols、collections、iterators、typed arrays、ECMAScript 7+ proposals、setImmediate 等等</li><li>regenerator 运行时库：实现 ES6/ES7 中 generators、yield、async 及 await 等相关的 polyfills</li></ul><h3 id=\"babel-runtime-babel-plugin-transform-runtime\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-runtime-babel-plugin-transform-runtime\"><span>babel-runtime + babel-plugin-transform-runtime</span></a></h3><ul><li>更适合开发类库时使用</li><li>babel-runtime 库：由 Babel 提供的 polyfill 库 <ul><li>它本身就是由 core-js 与 regenerator-runtime 库组成，除了做简单的合并与映射外，并没有做任何额外的加工</li><li>使用时需要手动引入需要的模块</li><li>不会污染全局变量、不会污染 prototype</li><li>不支持转换实例方法，支持转换静态方法，但是，只支持显示调用如：<code>Array.from</code>，不支持隐式调用如<code>Array[&#39;from&#39;]</code></li></ul></li><li>babel-plugin-transform-runtime 插件 <ul><li>让 Babel 发现代码中使用到 Symbol、Promise、Map 等新类型时，自动且按需进行 polyfill</li></ul></li><li>使用方式：配置<code>.babelrc</code>里的<code>plugins</code></li></ul><h4 id=\"babel-plugin-transform-runtime-配置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-plugin-transform-runtime-配置\"><span>babel-plugin-transform-runtime 配置</span></a></h4><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">  &quot;presets&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;env&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;modules&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;targets&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;browsers&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;ie &lt;= 8&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">    &quot;stage-2&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">  &quot;plugins&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;transform-runtime&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;helpers&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//自动引入helpers</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;polyfill&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//自动引入polyfill（core-js提供的polyfill）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;regenerator&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//自动引入regenerator</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    }]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"babel-polyfill\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-polyfill\"><span>babel-polyfill</span></a></h3><ul><li>更适合开发应用时使用</li><li>babel-polyfill <ul><li>初衷是模拟一整套 ES2015+ 运行时环境</li><li>会以全局变量的形式 polyfill Map、Set、Promise 之类的类型</li><li>会以类似 Array.prototype.includes() 的方式去注入污染原型</li><li>占文件空间并且无法按需定制</li></ul></li><li>使用方式：在你应用程序的入口点顶部或打包配置中引入</li></ul><h4 id=\"babel-polyfill-配置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-polyfill-配置\"><span>babel-polyfill 配置</span></a></h4><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 应用程序的入口点顶部或打包配置中引入</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;babel-polyfill&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h2 id=\"模块\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#模块\"><span>模块</span></a></h2><h3 id=\"esmodule\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#esmodule\"><span><code>__esModule</code></span></a></h3><p>Babel 默认是将 ES6 规范的代码转化成 CommonJS 规范的代码 （默认使用<code>transform-es2015-modules-commonjs</code>插件，通过别的插件也可以转换成其他规范的代码）。</p>", 30)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "转换前" }, { "id": "转换后" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[24] || (_cache[24] = [createTextVNode("转换前", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[25] || (_cache[25] = [createTextVNode("转换后", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[26] || (_cache[26] = [createBaseVNode("div", {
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
				} }, "// 转化前")]),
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
					} }, "bar"),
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
					} }, " \"./b\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#4078F2",
					"--shiki-dark": "#61AFEF"
				} }, "bar"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "();")]),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  a"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
					} }, "  b"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 2")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[27] || (_cache[27] = [createBaseVNode("div", {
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
				} }, "// 转换后")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "Object"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "defineProperty"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "exports"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"__esModule\""),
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
					} }, "  value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " true")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "});")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " _b"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " require"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"./b\""),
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
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "exports"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  a"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
					} }, "  b"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 2")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[34] || (_cache[34] = createBaseVNode("p", null, [
			createTextVNode("转化成 CommonJS 规范的代码里，都会在"),
			createBaseVNode("code", null, "exports"),
			createTextVNode("对象上添加"),
			createBaseVNode("code", null, "__esModule"),
			createTextVNode("属性，表明这个模块是经过 Babel 转码的符合 CommonJS 规范的模块。")
		], -1)),
		_cache[35] || (_cache[35] = createBaseVNode("p", null, [
			createTextVNode("而"),
			createBaseVNode("code", null, "__esModule"),
			createTextVNode("这个属性的作用，就是在该模块被引用时，用以判断该模块是经过 Babel 转码的模块，还是普通的 CommonJS 模块。如果是普通的 CommonJS 模块，会进行对应的处理。")
		], -1)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "转换前" }, { "id": "转换后" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[28] || (_cache[28] = [createTextVNode("转换前", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[29] || (_cache[29] = [createTextVNode("转换后", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[30] || (_cache[30] = [createBaseVNode("div", {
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
				} }, "// 转换前")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " a"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " \"./a\""),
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
					} }, "b"),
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
					} }, " \"./b\""),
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
						"--shiki-dark": "#D19A66"
					} }, " *"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#C678DD"
					} }, " as"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " c"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " \"./c\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "console"),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "a"),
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
					} }, "export"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#C678DD"
					} }, " default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  foo"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
					} }, "  bar"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 2")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[31] || (_cache[31] = [createBaseVNode("div", {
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
				} }, "// 转换后")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "Object"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "defineProperty"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "exports"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"__esModule\""),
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
					} }, "  value"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " true")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "});")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " _a"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " require"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"./a\""),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " _a2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " _interopRequireDefault"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "_a"),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " _b"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " require"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"./b\""),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " _c"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " require"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"./c\""),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " c"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " _interopRequireWildcard"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "_c"),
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
				} }, "// import * as c from './c'")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 上面这一句会导致转码里包含 _interopRequireWildcard 函数")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " _interopRequireWildcard"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "obj"),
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
					} }, "  if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "__esModule"),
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
					} }, "    return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " newObj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {};")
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " !="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " null"),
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
					} }, "      for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " key"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " in"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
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
					} }, "        if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, "Object"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "prototype"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "hasOwnProperty"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "call"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "key"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "))")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "          newObj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "key"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "] "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "key"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "      }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "    newObj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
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
					} }, "    return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " newObj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
				} }, "}")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// import a from './a'")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 上面这一句会导致转码里包含 _interopRequireDefault 函数")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " _interopRequireDefault"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "obj"),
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
					} }, "  return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "__esModule"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#C678DD"
					} }, " ?"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#C678DD"
					} }, " :"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " obj"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " };")
				]),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "console"),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "_a2"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E5C07B"
					} }, "exports"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "default"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "  foo"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
					} }, "  bar"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 2")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "};")])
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[36] || (_cache[36] = createStaticVNode("<h3 id=\"为什么可以用-commonjs-的require去引用-es6-的模块\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#为什么可以用-commonjs-的require去引用-es6-的模块\"><span>为什么可以用 CommonJS 的<code>require</code>去引用 ES6 的模块</span></a></h3><ul><li>ES6 的模块会经过 Babel 转换成 CommonJS 的模块，因此最终通过<code>require</code>引入的是 CommonJS 模块</li><li>所以，如果 ES6 模块里定义了<code>default</code>，通过<code>require</code>引入后想使用<code>default</code>的值，需要显示获取<code>default</code>属性，即<code>require(&#39;./a&#39;).default</code></li></ul><h3 id=\"为什么可以使用-es6-的import去引用-commonjs-定义的模块\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#为什么可以使用-es6-的import去引用-commonjs-定义的模块\"><span>为什么可以使用 ES6 的<code>import</code>去引用 CommonJS 定义的模块</span></a></h3><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> a</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;./a&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 引入 _interopRequireDefault</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#E45649;--shiki-dark:#D19A66;\"> *</span><span style=\"--shiki-light:#383A42;--shiki-dark:#C678DD;\"> as</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> c</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;./c&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 引入_interopRequireWildcard</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>ES6 的模块，最终会转换为 CommonJS 的模块，且在转换时如果遇到上面的两种 ES6 引入方式，会在转换后的代码里添加 <code>_interopRequireWildcard</code>辅助函数和<code>_interopRequireDefault</code>辅助函数，这两个函数可以将 CommonJS 模块转化为转换后的代码需要的模块形式。</p><h2 id=\"babel-之-webpack\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-之-webpack\"><span>babel 之 webpack</span></a></h2><h3 id=\"与-webpack-有关的-babel-配置详解\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#与-webpack-有关的-babel-配置详解\"><span>与 webpack 有关的 Babel 配置详解</span></a></h3><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// .babelrc</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">  &quot;presets&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;env&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;modules&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;useBuiltIns&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;targets&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">          &quot;browsers&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;&gt; 0.01%&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;last 2 versions&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;not ie &lt;= 8&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">          ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    ],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">    &quot;stage-2&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h4 id=\"modules-false\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#modules-false\"><span>&quot;modules&quot;: false</span></a></h4><p>webpack 2 开始引入<code>tree-shaking</code>技术，通过静态分析 ES6 语法，可以删除没有被使用的模块，但是这只对 ES6 的模块有效，所以一旦 Babel 将 ES6 的模块转换成 CommonJS 的模块，webpack 2 将无法使用这项优化。所以要使用这项技术，我们只能使用 webpack 的模块处理，加上 Babel 的 ES6 转换能力（即需要关闭模块转换<code>&quot;modules&quot;: false</code>）</p><h3 id=\"有些-ui-组件库比如-element-ui-和-cube-ui-可以用import或require按需引入单个模块-是如何做到的\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#有些-ui-组件库比如-element-ui-和-cube-ui-可以用import或require按需引入单个模块-是如何做到的\"><span>有些 UI 组件库比如 element-ui 和 cube-ui 可以用<code>import</code>或<code>require</code>按需引入单个模块，是如何做到的</span></a></h3><ol><li>组件库发布时，webpack 等打包工具会将单个模块（如<code>button.js</code>）模块导出成 CommonJS 模块，放在 lib 目录下（如<code>lib/button.js</code>）</li><li>Babel 里使用<code>babel-plugin-component</code>插件或类似插件，并做一些配置</li><li>用户在使用<code>import { Button } from &#39;element-ui&#39;</code>引入组件时，Babel 会自引入<code>lib/button.js</code>的结果并复制给<code>Button</code></li><li>如果没有第<code>2</code>步的配置，引入的则是整个组件库</li></ol><h2 id=\"babelrc-配置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babelrc-配置\"><span>.babelrc 配置</span></a></h2><h3 id=\"配置\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#配置\"><span>配置</span></a></h3><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">  &quot;presets&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">      &quot;env&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 简写，即 babel-preset-env，https://babeljs.cn/docs/plugins/#pluginpreset-%E8%B7%AF%E5%BE%84</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;modules&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> false</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;useBuiltIns&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">        &quot;targets&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">          &quot;browsers&quot;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> [</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;&gt; 0.01%&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;last 2 versions&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">            &quot;not ie &lt;= 8&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">          ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">        }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">      }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">    ],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">    &quot;stage-2&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  ]</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p><code>presets</code>配置项，是对 Babel 构建时的配置，而 Babel 构建时只转换新语法，而不转换新的内建对象或者新的 API。</p><p>需要注意，本文里的所有配置都是 JSON 格式的，不能添加注释，示例里的注释是为了方便说明，实际使用时需要删除所有注释。</p><h4 id=\"babel-presets-env\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#babel-presets-env\"><span><code>babel-presets-env</code></span></a></h4><p>以下只对<code>modules</code>和<code>useBuiltIns</code>做详细说明，其他配置项可参考<a href=\"https://babeljs.cn/docs/plugins/preset-env\" target=\"_blank\" rel=\"noopener noreferrer\">官网</a></p><h4 id=\"modules\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#modules\"><span><code>modules</code></span></a></h4><p><code>&quot;amd&quot; | &quot;umd&quot; | &quot;systemjs&quot; | &quot;commonjs&quot; | false， 默认为 &quot;commonjs&quot;.</code></p><p>配置将 ES6 模块语法转换成哪一种模块类型，设置成<code>false</code>将不会转换模块（比如需要利用 webpack 的 tree-shaking 功能时）。</p><h4 id=\"usebuiltins\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#usebuiltins\"><span><code>useBuiltIns</code></span></a></h4><p>默认情况下，Babel 只转换新语法，不转换新的内建对象或新的 API。</p><p>如果需要转换新的内建对象或新的 API，有两种方式：</p><ul><li><code>babel-polyfill</code><ul><li>一次引入全部的 polyfill</li><li>污染全局变量和原型</li><li>适合开发应用时使用</li></ul></li><li><code>babel-runtime</code>&amp;<code>babel-plugin-transform-runtime</code><ul><li>按需引入 polyfill</li><li>不污染全局变量和原型</li><li>适合开发类库时使用</li></ul></li></ul><p>以上两种方式，一般只会使用一种。</p><p>而<code>useBuiltIns</code>值为<code>true</code>时，Babel 在转换时将（通过<code>babel-polyfill</code>）应用 polyfill。其原理是启用一个新的插件来替换语句<code>import &quot;babel-polyfill&quot;</code>或<code>require(&quot;babel-polyfill&quot;)</code>以及基于浏览器环境的<code>babel-polyfill</code>个性化需求。</p><p>In</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 这行代码是用户编码时，在应用程序的入口点顶部添加的</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;babel-polyfill&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>Out (基于环境的不同)</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;core-js/modules/es7.string.pad-start&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;core-js/modules/es7.string.pad-end&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;core-js/modules/web.timers&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;core-js/modules/web.immediate&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;core-js/modules/web.dom.iterable&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"通过-package-json-使用-babelrc\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#通过-package-json-使用-babelrc\"><span>通过 package.json 使用 .babelrc</span></a></h3><div class=\"language-json line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"json\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-json\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  &quot;name&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;my-package&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  &quot;version&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;1.0.0&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">  &quot;babel&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">    // my babel config here</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">  }</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><h3 id=\"查找\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#查找\"><span>查找</span></a></h3><p>Babel 会在正在被转录的文件的当前目录中查找一个<code>.babelrc</code>文件。 如果不存在，它会遍历目录树，直到找到一个<code>.babelrc</code>文件，或一个<code>package.json</code>文件中有<code>&quot;babel&quot;: {}</code>。</p><p>Reference:</p><ul><li><a href=\"https://mp.weixin.qq.com/s/qetiJo47IyssYWAr455xHQ\" target=\"_blank\" rel=\"noopener noreferrer\">前端早读课【第 1378 期】 一口(很长的)气了解 Babel</a></li><li><a href=\"https://juejin.im/post/59ec657ef265da431b6c5b03\" target=\"_blank\" rel=\"noopener noreferrer\">babel 到底该如何配置？</a></li><li><a href=\"https://www.zhihu.com/question/49382420\" target=\"_blank\" rel=\"noopener noreferrer\">知乎——Babel 编译出来还是 ES 6？难道只能上 polyfill？</a></li><li><a href=\"https://github.com/ShowJoy-com/showjoy-blog/issues/39\" target=\"_blank\" rel=\"noopener noreferrer\">import、require、export、module.exports 混合使用详解</a></li></ul>", 38)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
