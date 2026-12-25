import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/typescript/typescript-compilation/README.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/typescript/typescript-compilation/\",\"title\":\"编译\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"编译 编译时将包含哪些 ts 文件 files、include选项指定的文件，都会被加入到编译过程中 默认情况下，TypeScript 将导入node_modules/@types目录下所有包的类型声明文件，即使有些包并没有import到我们的源码里。 import语句涉及到的包 TypeScript 在将.ts文件编译为.js文件时，只会针对语法层面...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"编译\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/typescript/typescript-compilation/\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"编译\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"编译 编译时将包含哪些 ts 文件 files、include选项指定的文件，都会被加入到编译过程中 默认情况下，TypeScript 将导入node_modules/@types目录下所有包的类型声明文件，即使有些包并没有import到我们的源码里。 import语句涉及到的包 TypeScript 在将.ts文件编译为.js文件时，只会针对语法层面...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1619335441000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":8,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":5.66,\"words\":1697},\"filePathRelative\":\"frontend-fundamentals/typescript/typescript-compilation/README.md\",\"autoDesc\":true}");
var _sfc_main = { name: "README.md" };
var _hoisted_1 = { class: "table-of-contents" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_router_link = resolveComponent("router-link");
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[22] || (_cache[22] = createBaseVNode("h1", {
			id: "编译",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#编译"
		}, [createBaseVNode("span", null, "编译")])], -1)),
		createBaseVNode("nav", _hoisted_1, [createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#编译时将包含哪些-ts-文件" }, {
			default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("编译时将包含哪些 ts 文件", -1)])]),
			_: 1
		})]), createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#重难点说明" }, {
			default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("重难点说明", -1)])]),
			_: 1
		}), createBaseVNode("ul", null, [
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#类型去除" }, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("类型去除", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#在声明文件里有声明但在运行时里不一定有对应实现" }, {
				default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("在声明文件里有声明但在运行时里不一定有对应实现", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#为什么-typescript-文件里的-import-即可以导入模块的实现也能导入模块的类型声明文件" }, {
				default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("为什么 TypeScript 文件里的 import 即可以导入模块的实现也能导入模块的类型声明文件？", -1)])]),
				_: 1
			})]),
			createBaseVNode("li", null, [createVNode(_component_router_link, { to: "#为什么-typescript-代码里的-import-语句即可以引入值也可以引入类型声明" }, {
				default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("为什么 TypeScript 代码里的 import 语句即可以引入值也可以引入类型声明?", -1)])]),
				_: 1
			})])
		])])])]),
		_cache[23] || (_cache[23] = createStaticVNode("<h2 id=\"编译时将包含哪些-ts-文件\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#编译时将包含哪些-ts-文件\"><span>编译时将包含哪些 ts 文件</span></a></h2><ul><li><code>files</code>、<code>include</code>选项指定的文件，都会被加入到编译过程中</li><li>默认情况下，TypeScript 将导入<code>node_modules/@types</code>目录下所有包的类型声明文件，即使有些包并没有<code>import</code>到我们的源码里。</li><li><code>import</code>语句涉及到的包</li></ul><p>TypeScript 在将<code>.ts</code>文件编译为<code>.js</code>文件时，只会针对语法层面做转换，而不会添加<code>polyfills</code>。比如当将<code>target</code>设置为<code>ES5</code>时，会将<code>let</code>转换成<code>var</code>，也会将箭头函数转成常规的函数表达式，但是不会处理<code>Promise</code>，<code>Promise</code>会保留在最终的产出文件里。因此需要我们在运行时自己添加<code>polyfills</code>。</p><h2 id=\"重难点说明\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#重难点说明\"><span>重难点说明</span></a></h2><h3 id=\"类型去除\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#类型去除\"><span>类型去除</span></a></h3><p>TypeScript 在编译时会将类型声明及类型声明的<code>import</code>都移除掉，因为类型声明并不会打包到产出文件里。</p><p>若是通过<code>import</code>引入的成员同时可以是类型和值，需要判断这个成员是否作为“值”被使用了，若是，则编译时需要保留<code>import</code>该成员，否则移除<code>import</code>语句。</p><div class=\"language-ts line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"ts\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-ts\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// person.ts</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> class</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Person</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">  name</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#E5C07B;\"> string</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p><code>Person</code> 既是值也是类型。先看只把 <code>Person</code> 作为类型使用的情况。</p>", 9)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "index.ts" }, { "id": "编译后的 index.js" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[6] || (_cache[6] = [createTextVNode("index.ts", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[7] || (_cache[7] = [createTextVNode("编译后的 index.js", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
				class: "language-ts line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "ts",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-ts" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// index.ts")]),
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
					} }, "Person"),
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
					} }, " './person'"),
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
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " person"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, " Person"),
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
					} }, "    name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'wind-stone'")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[9] || (_cache[9] = [createBaseVNode("div", {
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
				} }, "// index.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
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
					} }, ", { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "value"),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " person"),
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
					} }, "    name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'wind-stone'")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[24] || (_cache[24] = createBaseVNode("p", null, [
			createTextVNode("可以发现，产出文件里并没有"),
			createBaseVNode("code", null, "import"),
			createTextVNode("语句对应的代码。")
		], -1)),
		_cache[25] || (_cache[25] = createBaseVNode("p", null, [
			createTextVNode("如果把上例的对象字面量改成 "),
			createBaseVNode("code", null, "new Person(...)"),
			createTextVNode("，运行时就需要用到 "),
			createBaseVNode("code", null, "Person"),
			createTextVNode(" 这个值。对比原来的类型用法和实例化后的 JavaScript，可以看到编译器保留了对 "),
			createBaseVNode("code", null, "./person"),
			createTextVNode(" 的模块导入。")
		], -1)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "index.ts（仅用作类型）" }, { "id": "index.js（实例化）" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[10] || (_cache[10] = [createTextVNode("index.ts（仅用作类型）", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[11] || (_cache[11] = [createTextVNode("index.js（实例化）", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
				class: "language-ts line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "ts",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-ts" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// index.ts")]),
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
					} }, "Person"),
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
					} }, " './person'"),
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
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " person"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, " Person"),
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
					} }, "    name"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'wind-stone'")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[13] || (_cache[13] = [createBaseVNode("div", {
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
				} }, "// index.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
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
					} }, ", { "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "value"),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " person_1"),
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
					} }, "\"./person\""),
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
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " person"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " person_1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "Person"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "'wind-stone'"),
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
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[26] || (_cache[26] = createBaseVNode("h3", {
			id: "在声明文件里有声明但在运行时里不一定有对应实现",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#在声明文件里有声明但在运行时里不一定有对应实现"
		}, [createBaseVNode("span", null, "在声明文件里有声明但在运行时里不一定有对应实现")])], -1)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "my-file.ts" }, { "id": "编译后的 my-file.js" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[14] || (_cache[14] = [createTextVNode("my-file.ts", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[15] || (_cache[15] = [createTextVNode("编译后的 my-file.js", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[16] || (_cache[16] = [createBaseVNode("div", {
				class: "language-ts line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "ts",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-ts" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// my-file.ts")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// append global `Number` interface")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "interface"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-dark": "#E5C07B"
					} }, " Number"),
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
					} }, "  isEven"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "()"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#E5C07B"
					} }, " boolean"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " num"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 10"),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "num"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "isEven"),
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[17] || (_cache[17] = [createBaseVNode("div", {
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
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " num"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 10"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// 上面通过对全局 Number 进行扩展")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "num"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "isEven"),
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[27] || (_cache[27] = createStaticVNode("<p>上面的 TypeScript 代码通过对全局<code>Number</code>进行扩展，添加了<code>isEven</code>方法，因此<code>num.isEven()</code>不会引起 TypeScript 的报错。</p><p>在实际运行时，因为并没有实现<code>Number</code>上的<code>isEven</code>方法，会导致运行时报错。</p><h3 id=\"为什么-typescript-文件里的-import-即可以导入模块的实现也能导入模块的类型声明文件\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#为什么-typescript-文件里的-import-即可以导入模块的实现也能导入模块的类型声明文件\"><span>为什么 TypeScript 文件里的 import 即可以导入模块的实现也能导入模块的类型声明文件？</span></a></h3><p>TypeScript 编译器在处理<code>import</code>模块时，只会<code>import</code>这个模块的<code>.ts</code>文件或<code>.d.ts</code>（类型声明文件），而不会导入这个模块具体的实现文件。当经过 TypeScript 编译后的文件被执行时，才会导入模块具体的实现文件。</p><p>假设项目结构是这样的：</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>project</span></span>\n<span class=\"line\"><span>├── program.ts</span></span>\n<span class=\"line\"><span>└── box/</span></span>\n<span class=\"line\"><span>   ├── index.d.ts</span></span>\n<span class=\"line\"><span>   ├── index.js</span></span>\n<span class=\"line\"><span>   └── package.json</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>我们先来看一下<code>box</code>目录下的各个文件。</p><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// box/index.js</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;use strict&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">exports</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">__esModule</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\"> true</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E5C07B;\">exports</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;default&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">] </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">=</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;hello&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><div class=\"language-ts line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"ts\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-ts\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// box/index.d.ts</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">declare</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> _default</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &quot;box&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#E45649;--shiki-dark:#C678DD;\"> default</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> _default</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>这里需要说明的是，尽管我们在<code>box</code>模块的类型声明文件里声明了该模块会存在默认导出，导出的值是字符串类型的<code>box</code>，但是在<code>box/index.js</code>里我们实现的是默认导出<code>hello</code>。</p><div class=\"language-json line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"json\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-json\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// box/package.json</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;name&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;box&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;version&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;1.0.0&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;main&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;index.js&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 供 Node.js 导入，以执行该文件并返回结果（运行时）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;typings&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;index.d.ts&quot;</span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"> // 供 TypeScript 编译器或 IDE 导入，以了解该模块的 API（静态分析）</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>我们在 <code>program.ts</code> 里导入 <code>box</code> 模块，执行 <code>tsc program.ts</code> 得到 <code>program.js</code>。</p>", 12)),
		createVNode(_component_VPCodeTabs, { data: [{ "id": "program.ts" }, { "id": "编译后的 program.js" }] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[18] || (_cache[18] = [createTextVNode("program.ts", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[19] || (_cache[19] = [createTextVNode("编译后的 program.js", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[20] || (_cache[20] = [createBaseVNode("div", {
				class: "language-ts line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "ts",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-ts" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "// program.ts")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "import"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, " box"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " from"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " './box'"),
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
					} }, "box"),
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab1: withCtx(({ value, isActive }) => [..._cache[21] || (_cache[21] = [createBaseVNode("div", {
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
				} }, "// program.js")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#50A14F",
					"--shiki-dark": "#98C379"
				} }, "\"use strict\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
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
					} }, "__esModule"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " true"),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " box_1"),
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
					} }, "\"./box\""),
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
					} }, "box_1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"default\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[28] || (_cache[28] = createStaticVNode("<p>我们发现，最终产出的<code>program.js</code>文件里是通过<code>require(&quot;./box&quot;)</code>来导入<code>box</code>模块的，且模块的路径仍为<code>./box</code>。</p><div class=\"language-sh line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"sh\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-sh\"><span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">node</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> program.js</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\"># 输出: hello</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>只是当我们通过<code>node program.js</code>执行编译后的文件，当遇到<code>require(&#39;./box&#39;)</code>语句时，Node.js 的模块解析系统会找到<code>box/index.js</code>文件进行执行并获得执行结果，因此最终的输出的结果是<code>hello</code>。</p><p>这也说明，TypeScript 编译器在导入模块时，只导入该模块的<code>.ts</code>或<code>.d.ts</code>文件（而不关心该模块的<code>main</code>或<code>module</code>指向的文件是怎么实现该模块的），并在编译时将原先的<code>import</code>语句转换成对应模块系统的导入语句（比如针对 CommonJS 来说，变成了<code>require</code>）并保持模块路径不变。</p><p>在最终执行编译后的文件时，再根据执行环境对应的模块系统的解析规则去解析出该模块的入口文件具体是哪个。针对 CommonJS 来说，会使用<code>main</code>指向的文件；针对 ES Module 来说，会使用<code>module</code>指向的文件。</p><h3 id=\"为什么-typescript-代码里的-import-语句即可以引入值也可以引入类型声明\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#为什么-typescript-代码里的-import-语句即可以引入值也可以引入类型声明\"><span>为什么 TypeScript 代码里的 import 语句即可以引入值也可以引入类型声明?</span></a></h3><div class=\"language-ts line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"ts\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-ts\"><span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> axios</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">Method</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;axios&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>以上面的代码为例，引入的<code>axios</code>是个值，引入的<code>Method</code>是个枚举类型的类型声明。</p><p>我们打开<code>axios</code>的类型声明文件<code>node_modules/axios/index.d.ts</code>。</p><div class=\"language-ts line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"ts\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-ts\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// ...</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> type</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Method</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\"> =</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;get&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;GET&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;delete&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;DELETE&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;head&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;HEAD&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;options&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;OPTIONS&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;post&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;POST&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;put&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;PUT&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;patch&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;PATCH&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;purge&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;PURGE&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;link&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;LINK&#39;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">  |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;unlink&#39;</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;UNLINK&#39;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// ...</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> interface</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> AxiosStatic</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> extends</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> AxiosInstance</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  create</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">config</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#C678DD;\">?</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> AxiosRequestConfig</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> AxiosInstance</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">  Cancel</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> CancelStatic</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">  CancelToken</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> CancelTokenStatic</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  isCancel</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">value</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#E5C07B;\"> any</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#E5C07B;\"> boolean</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  all</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;(</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">values</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">T</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\"> |</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;)[])</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> Promise</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[]&gt;;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">  spread</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&lt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\">R</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">&gt;(</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">callback</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">...</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">args</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[]) </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> R</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">)</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> (</span><span style=\"--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;\">array</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> T</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">[]) </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">=&gt;</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> R</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">declare</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> Axios</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#ABB2BF;\">:</span><span style=\"--shiki-light:#C18401;--shiki-dark:#E5C07B;\"> AxiosStatic</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#E45649;--shiki-dark:#C678DD;\"> default</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> Axios</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">export</span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\"> const</span><span style=\"--shiki-light:#986801;--shiki-dark:#E5C07B;\"> helloWorld</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">; </span><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 新增的常量声明</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>从类型声明文件可知，默认导出的<code>Axios</code>（项目里引入时命名为<code>axios</code>）已经声明为一个常量，其类型为<code>AxiosStatic</code>，而导出的<code>Method</code>是个类型声明。</p><p>在静态分析时，<code>import</code>语句能引入什么内容，值或是类型，完全取决于该模块的类型声明文件里会导出哪些内容，这与运行时是否存在导入的这些内容无关。</p><p>举个例子，我们在<code>axios</code>的类型声明文件<code>node_modules/axios/index.d.ts</code>里新增一条声明<code>export const helloWorld</code>，而这个常量<code>helloWorld</code>并没有在运行时实现。但是我们可以在代码里<code>import</code>进来并打印出来，在 TypeScript 做静态分析时这并不会报错，但是在运行时一定会报错。</p><div class=\"language-ts line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"ts\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-ts\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 额外引入 helloWorld 并打印</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">import</span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\"> axios</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, { </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">Method</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">helloWorld</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> } </span><span style=\"--shiki-light:#A626A4;--shiki-dark:#C678DD;\">from</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\"> &#39;axios&#39;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#E5C07B;\">console</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">.</span><span style=\"--shiki-light:#4078F2;--shiki-dark:#61AFEF;\">log</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">(</span><span style=\"--shiki-light:#383A42;--shiki-dark:#E06C75;\">helloWorld</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">);</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>由此我们可以发现，实际上 TypeScript 在做静态分析时，是通过<code>import</code>语句去查找模块的类型声明文件<code>.d.ts</code>，并检查导入进来的这些值或类型声明是否存在于类型声明文件里，若不存在则报错提示，否则导入正常。</p><p>在 TypeScript 做静态分析时，完全不涉及到运行时，若导入的值已在模块的类型声明文件里声明过，则 TypeScript 就认为该值在运行时也会存在。</p>", 16)),
		createVNode(_component_global_config)
	]);
}
var README_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "README.md"]]);
export { _pageData, README_default as default };
