import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/frontend-fundamentals/frontend-engineering/tools/build/source-map.md
var _pageData = JSON.parse("{\"path\":\"/frontend-fundamentals/frontend-engineering/tools/build/source-map.html\",\"title\":\"Source Map\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"Source Map 标准 Source Map 第三版提案 结构 version：Source Map 的版本，目前为3。 file：转换后的文件名。 -sourceRoot：转换前的文件所在的目录。如果与转换前的文件在同一目录，该项为空。 -sources：转换前的文件。该项是一个数组，表示可能存在多个文件合并。 -names：转换前的所有变量名和...\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"Source Map\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/frontend-fundamentals/frontend-engineering/tools/build/source-map.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"Source Map\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"Source Map 标准 Source Map 第三版提案 结构 version：Source Map 的版本，目前为3。 file：转换后的文件名。 -sourceRoot：转换前的文件所在的目录。如果与转换前的文件在同一目录，该项为空。 -sources：转换前的文件。该项是一个数组，表示可能存在多个文件合并。 -names：转换前的所有变量名和...\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1621955675000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":9,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":3.46,\"words\":1039},\"filePathRelative\":\"frontend-fundamentals/frontend-engineering/tools/build/source-map.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[6] || (_cache[6] = createStaticVNode("<h1 id=\"source-map\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#source-map\"><span>Source Map</span></a></h1><h2 id=\"标准\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#标准\"><span>标准</span></a></h2><p><a href=\"https://docs.google.com/document/d/1U1RGAehQwRypUTovF1KRlpiOFze0b-_2gc6fAH0KY0k/edit\" target=\"_blank\" rel=\"noopener noreferrer\">Source Map 第三版提案</a></p><h2 id=\"结构\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#结构\"><span>结构</span></a></h2><div class=\"language-json line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"json\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-json\"><span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">{</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;version&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\"> : </span><span style=\"--shiki-light:#986801;--shiki-dark:#D19A66;\">3</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;file&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;out.js&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;sourceRoot&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;sources&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;foo.js&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;bar.js&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;sourcesContent&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">null</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#0184BC;--shiki-dark:#56B6C2;\">null</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;names&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: [</span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;src&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;maps&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;are&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">, </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;fun&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">],</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#E45649;--shiki-dark:#E06C75;\">    &quot;mappings&quot;</span><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">: </span><span style=\"--shiki-light:#50A14F;--shiki-dark:#98C379;\">&quot;AAgBC,SAAQ,CAAEA&quot;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#383A42;--shiki-dark:#ABB2BF;\">}</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><ul><li><code>version</code>：Source Map 的版本，目前为<code>3</code>。</li><li><code>file</code>：转换后的文件名。 -<code>sourceRoot</code>：转换前的文件所在的目录。如果与转换前的文件在同一目录，该项为空。 -<code>sources</code>：转换前的文件。该项是一个数组，表示可能存在多个文件合并。 -<code>names</code>：转换前的所有变量名和属性名。 -<code>mappings</code>：记录位置信息的字符串。</li></ul><p><code>mappings</code>属性的内容是这样的：</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>mappings: &quot;AAAAA,BBBBB;CCCCC&quot;</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>就表示，转换后的源码分成两行，第一行有两个位置，第二行有一个位置。</p><p>每个位置使用五位，表示五个字段。</p><p>从左边算起，</p><ul><li>第一位，表示这个位置在（转换后的代码的）的第几列。</li><li>第二位，表示这个位置属于<code>sources</code>属性中的哪一个文件。</li><li>第三位，表示这个位置属于转换前代码的第几行。</li><li>第四位，表示这个位置属于转换前代码的第几列。</li><li>第五位，表示这个位置属于<code>names</code>属性中的哪一个变量。</li></ul><h3 id=\"base-vlq-编码是如何让-source-map-文件尽量小的\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#base-vlq-编码是如何让-source-map-文件尽量小的\"><span>Base VLQ 编码是如何让 Source Map 文件尽量小的？</span></a></h3><ul><li>通过<code>;</code>来分隔每一行，因此可以省略打包后文件的行号</li><li>通过第二位指明是<code>sources</code>里的哪一个文件，通过第五位指名是<code>names</code>里的哪一个变量</li><li>使用相对偏移，将原先较大的数字变为较小的数字</li></ul><p>更多内容可参考：</p><ul><li><a href=\"http://www.ruanyifeng.com/blog/2013/01/javascript_source_map.html\" target=\"_blank\" rel=\"noopener noreferrer\">阮一峰 - JavaScript Source Map 详解</a></li><li><a href=\"https://docs.microsoft.com/en-us/archive/blogs/davidni/source-maps-under-the-hood-vlq-base64-and-yoda\" target=\"_blank\" rel=\"noopener noreferrer\">Source Maps under the hood – VLQ, Base64 and Yoda</a>，这篇文章非常详细地说明了编码过程。</li></ul><p>Q: 每个 Base64 的字符是 6 比特，代表一个 VLQ 的二进制组（<code>binary group</code>），在这个 6 比特的二进制组里第一位是连续的指示符（<code>0</code>为不连续，<code>1</code>为连续），最后一位是符号位（<code>0</code>为正，<code>1</code>为负），只有剩下的 4 位表示一个数字，这意味着 Source Map 里的最大偏移量为 16 ？</p><p>A: 不会，若偏移超过 16，则会用 2 个及以上二进制组来表示，因此一个偏移量可能会产生多个 Base64 字符。因此<code>mappings</code>里的每个位置上的字符数可能不止 5 个，但是其所代表的信息最多 5 个，也就是说，里面的多个字符可能代表 1 个信息。</p><p>以 <code>program.ts</code> 为例，TypeScript 编译器会生成 <code>program.js</code> 和 <code>program.js.map</code>。</p>", 19)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "program.ts" },
			{ "id": "program.js" },
			{ "id": "program.js.map" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("program.ts", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("program.js", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createTextVNode("program.js.map", -1)])]),
			tab0: withCtx(({ value, isActive }) => [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
				class: "language-ts line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "ts",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-ts" }, [createBaseVNode("span", { class: "line" }, [
				createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "const"),
				createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#E5C07B"
				} }, " aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"),
				createBaseVNode("span", { style: {
					"--shiki-light": "#0184BC",
					"--shiki-dark": "#56B6C2"
				} }, " ="),
				createBaseVNode("span", { style: {
					"--shiki-light": "#986801",
					"--shiki-dark": "#D19A66"
				} }, " 1"),
				createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")
			])])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [createBaseVNode("div", { class: "line-number" })])], -1)])]),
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
				} }, "//# sourceMappingURL=program.js.map")])
			])]), createBaseVNode("div", {
				class: "line-numbers",
				"aria-hidden": "true",
				style: { "counter-reset": "line-number 0" }
			}, [
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" }),
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			tab2: withCtx(({ value, isActive }) => [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
				class: "language-json line-numbers-mode",
				"data-highlighter": "shiki",
				"data-ext": "json",
				style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#abb2bf",
					"--shiki-light-bg": "#FAFAFA",
					"--shiki-dark-bg": "#282c34"
				}
			}, [createBaseVNode("pre", { class: "shiki shiki-themes one-light one-dark-pro vp-code" }, [createBaseVNode("code", { class: "language-json" }, [
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "{")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"version\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "3"),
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
					} }, "    \"file\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"program.js\""),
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
					} }, "    \"sourceRoot\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"\""),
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
					} }, "    \"sources\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\"../src/program.ts\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "],")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#E45649",
					"--shiki-dark": "#E06C75"
				} }, "    \"names\""), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ":[],")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "    \"mappings\""),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ":"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, "\";AAAA,IAAM,oCAAoC,GAAG,CAAC,CAAC\"")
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
				createBaseVNode("div", { class: "line-number" })
			])], -1)])]),
			_: 1
		}),
		_cache[7] || (_cache[7] = createStaticVNode("<p>其中的<code>mappings</code>经过<a href=\"https://www.murzwin.com/base64vlq.html\" target=\"_blank\" rel=\"noopener noreferrer\">Base64 VLQ 解码</a>后，得到:</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>1) [0,0,0,0], [4,0,0,6], [36,0,0,36], [3,0,0,3], [1,0,0,1], [1,0,0,1]</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>注意，上面的数字都是表示偏移。</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>Format: (([from_position](source_index)=&gt;[to_position]))</span></span>\n<span class=\"line\"><span>([0,0](#0)=&gt;[1,0]) | ([0,6](#0)=&gt;[1,4]) | ([0,42](#0)=&gt;[1,40]) | ([0,45](#0)=&gt;[1,43]) | ([0,46](#0)=&gt;[1,44]) | ([0,47](#0)=&gt;[1,45])</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>可以发现，<code>oCAAoC</code>里的第一个<code>oC</code>只代表第一位，即转换后的列号，<code>oC</code>是对<code>36</code>的编码；第二个<code>oC</code>是转换前的列号。</p><h2 id=\"前提知识\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#前提知识\"><span>前提知识</span></a></h2><ul><li><a href=\"https://zh.wikipedia.org/wiki/Base64\" target=\"_blank\" rel=\"noopener noreferrer\">维基百科 - Base64</a></li></ul><h2 id=\"疑问\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#疑问\"><span>疑问</span></a></h2><h3 id=\"source-map-文件是否影响网页性能\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#source-map-文件是否影响网页性能\"><span>Source Map 文件是否影响网页性能？</span></a></h3><p>不会影响。Source Map 只有在打开 DevTools 的情况下才会开始下载，而绝大部分用户不会打开 DevTools，因此不会有影响。</p><p>此外，Source Map 文件的请求不会显示在 Network 里（因为浏览器隐藏了），若是通过抓包工具，就能看到 Source Map 文件的请求。</p><h3 id=\"浏览器如何知道源文件与-source-map-文件的映射关系\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#浏览器如何知道源文件与-source-map-文件的映射关系\"><span>浏览器如何知道源文件与 Source Map 文件的映射关系？</span></a></h3><h4 id=\"方式一\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方式一\"><span>方式一</span></a></h4><div class=\"language-js line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"js\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-js\"><span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 打包后的代码..</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//# sourceMappingURL=bundle.js.map</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 或者</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//# sourceMappingURL=http://example.com/path/to/your/bundle.js.map</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">// 或者</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;\">//# sourceMappingURL=base64 编码的文件内容</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div><div class=\"line-number\"></div></div></div><p>打包后的<code>bunlde.js</code>文件的末尾，会存在一行注释，指明该文件对应的 Source Map 文件的地址。详见：<a href=\"https://developer.mozilla.org/en-US/docs/Tools/Debugger/How_to/Use_a_source_map\" target=\"_blank\" rel=\"noopener noreferrer\">MDN - Use a source map</a>。</p><h4 id=\"方式二\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#方式二\"><span>方式二</span></a></h4><p>在请求打包文件<code>bundle.js</code>的响应里，添加一个响应头：</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>SourceMap: http://example.com/path/to/your/bundle.js.map</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><p>或</p><div class=\"language-txt line-numbers-mode\" data-highlighter=\"shiki\" data-ext=\"txt\" style=\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;\"><pre class=\"shiki shiki-themes one-light one-dark-pro vp-code\"><code class=\"language-txt\"><span class=\"line\"><span>SourceMap: bundle.js.map</span></span></code></pre><div class=\"line-numbers\" aria-hidden=\"true\" style=\"counter-reset:line-number 0;\"><div class=\"line-number\"></div></div></div><h3 id=\"heading\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#heading\"><span></span></a></h3>", 21)),
		createVNode(_component_global_config)
	]);
}
var source_map_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "source-map.md" }, [["render", _sfc_render], ["__file", "source-map.md"]]);
export { _pageData, source_map_default as default };
