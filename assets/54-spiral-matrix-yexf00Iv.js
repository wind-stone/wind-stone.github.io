import { B as createVNode, K as openBlock, L as createElementBlock, P as createBaseVNode, R as createStaticVNode, Y as resolveComponent, Z as withCtx, t as _plugin_vue_export_helper_default, z as createTextVNode } from "./app-MQ8Lei1_.js";
// docs/interview/algorithm/leetcode/54-spiral-matrix.md
var _pageData = JSON.parse("{\"path\":\"/interview/algorithm/leetcode/54-spiral-matrix.html\",\"title\":\"54. 螺旋矩阵[中等]\",\"lang\":\"en-US\",\"frontmatter\":{\"description\":\"54. 螺旋矩阵[中等] 题目：54. 螺旋矩阵 题解：螺旋矩阵 AC 代码 模拟（推荐） 和按层模拟思路相同，换方向时的处理更巧妙。 按层模拟 先遍历最外一圈，再依次向内遍历。 暴力求解 是我自己写的版本。\",\"head\":[[\"script\",{\"type\":\"application/ld+json\"},\"{\\\"@context\\\":\\\"https://schema.org\\\",\\\"@type\\\":\\\"Article\\\",\\\"headline\\\":\\\"54. 螺旋矩阵[中等]\\\",\\\"dateModified\\\":\\\"2026-12-25T06:09:53.000Z\\\",\\\"author\\\":[]}\"],[\"meta\",{\"property\":\"og:url\",\"content\":\"https://blog.windstone.work/interview/algorithm/leetcode/54-spiral-matrix.html\"}],[\"meta\",{\"property\":\"og:site_name\",\"content\":\"风动之石的博客\"}],[\"meta\",{\"property\":\"og:title\",\"content\":\"54. 螺旋矩阵[中等]\"}],[\"meta\",{\"property\":\"og:description\",\"content\":\"54. 螺旋矩阵[中等] 题目：54. 螺旋矩阵 题解：螺旋矩阵 AC 代码 模拟（推荐） 和按层模拟思路相同，换方向时的处理更巧妙。 按层模拟 先遍历最外一圈，再依次向内遍历。 暴力求解 是我自己写的版本。\"}],[\"meta\",{\"property\":\"og:type\",\"content\":\"article\"}],[\"meta\",{\"property\":\"og:locale\",\"content\":\"en-US\"}],[\"meta\",{\"property\":\"og:updated_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}],[\"meta\",{\"property\":\"article:modified_time\",\"content\":\"2026-12-25T06:09:53.000Z\"}]]},\"git\":{\"createdTime\":1781955858000,\"updatedTime\":1798178993000,\"contributors\":[{\"name\":\"wind-stone\",\"username\":\"wind-stone\",\"email\":\"wind-stone@qq.com\",\"commits\":2,\"url\":\"https://github.com/wind-stone\"}]},\"readingTime\":{\"minutes\":2.26,\"words\":679},\"filePathRelative\":\"interview/algorithm/leetcode/54-spiral-matrix.md\",\"autoDesc\":true}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_VPCodeTabs = resolveComponent("VPCodeTabs");
	const _component_global_config = resolveComponent("global-config");
	return openBlock(), createElementBlock("div", null, [
		_cache[6] || (_cache[6] = createStaticVNode("<h1 id=\"_54-螺旋矩阵-中等\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#_54-螺旋矩阵-中等\"><span>54. 螺旋矩阵[中等]</span></a></h1><ul><li>题目：<a href=\"https://leetcode.cn/problems/spiral-matrix/description/\" target=\"_blank\" rel=\"noopener noreferrer\">54. 螺旋矩阵</a></li><li>题解：<a href=\"https://leetcode.cn/problems/spiral-matrix/solutions/275393/luo-xuan-ju-zhen-by-leetcode-solution/\" target=\"_blank\" rel=\"noopener noreferrer\">螺旋矩阵</a></li></ul><h2 id=\"ac-代码\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#ac-代码\"><span>AC 代码</span></a></h2><ul><li><strong>模拟（推荐）</strong> 和按层模拟思路相同，换方向时的处理更巧妙。</li><li><strong>按层模拟</strong> 先遍历最外一圈，再依次向内遍历。</li><li><strong>暴力求解</strong> 是我自己写的版本。</li></ul><p><span id=\"方法一-模拟【推荐】\"></span><span id=\"方法二-按层模拟\"></span><span id=\"方法二-暴力求解\"></span></p>", 5)),
		createVNode(_component_VPCodeTabs, { data: [
			{ "id": "模拟（推荐）" },
			{ "id": "按层模拟" },
			{ "id": "暴力求解" }
		] }, {
			title0: withCtx(({ value, isActive }) => [..._cache[0] || (_cache[0] = [createTextVNode("模拟（推荐）", -1)])]),
			title1: withCtx(({ value, isActive }) => [..._cache[1] || (_cache[1] = [createTextVNode("按层模拟", -1)])]),
			title2: withCtx(({ value, isActive }) => [..._cache[2] || (_cache[2] = [createTextVNode("暴力求解", -1)])]),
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " spiralOrder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "matrix"),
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
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " !"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "        return"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " [];")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "        columns"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " visited"),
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
					} }, " Array"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "fill"),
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
					} }, ")."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "map"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "(() "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "=>"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " new"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " Array"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "columns"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "fill"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "false"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "));")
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
					} }, " total"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " *"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columns"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " order"),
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
					} }, " Array"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "total"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ")."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "fill"),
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
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " directions"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " [")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "], "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 向右")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "], "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 向下")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "-"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "], "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 向左")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "-"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "], "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 向上")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    ];")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " total"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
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
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        visited"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "] "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "="),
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
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "        // 下一个元素的 i, j")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " nextRow"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " directions"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "],")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "            nextColumn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " directions"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "        if"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " (")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#0184BC",
					"--shiki-dark": "#56B6C2"
				} }, "            !"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "(")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "                0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " nextRow"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                nextRow"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "                0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " nextColumn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                nextColumn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columns"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "                !"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "visited"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "nextRow"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "nextColumn"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            )")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        ) {")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "            // 如果元素下标越界，或者已经访问过，更换方向")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "            directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "%"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 4"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " directions"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " directions"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "directionIndex"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " spiralOrder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "matrix"),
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
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " !"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ") {")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "        return"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, " [];")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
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
					} }, " rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ",")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, "        columns"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " [];")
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
					} }, " left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 左侧可用边界")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columns"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 右侧可用边界")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 上侧可用边界")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rows"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 下侧可用边界")
				]),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " bottom"),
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
					} }, "        for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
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
				} }, "            // 向右遍历")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "            order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "push"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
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
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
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
				} }, "            // 向下遍历")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "            order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "push"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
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
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " &&"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " bottom"),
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
					} }, "            for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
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
				} }, "                // 向左遍历")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "                order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "push"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "column"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "            for"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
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
				} }, "                // 向上遍历")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "                order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "push"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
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
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "bottom"),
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
						"--shiki-dark": "#ABB2BF"
					} }, " ["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "left"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "right"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "top"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " +"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "bottom"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " order"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "/**")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " * "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "@"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "param"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#E5C07B",
						"--shiki-dark-font-style": "italic"
					} }, " {number[][]}"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, " matrix")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, " * "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "@"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#C678DD",
						"--shiki-dark-font-style": "italic"
					} }, "return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#C18401",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#E5C07B",
						"--shiki-dark-font-style": "italic"
					} }, " {number[]}")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, " */")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "var"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, " spiralOrder"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " function"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "matrix"),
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
					} }, "    if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
				} }, "        // 单行")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "] "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " [];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "    } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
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
				} }, "        // 单列")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "        return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "map"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-light-font-style": "inherit",
						"--shiki-dark": "#E06C75",
						"--shiki-dark-font-style": "italic"
					} }, "row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " =>"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " row"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "    }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'right'"),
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
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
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
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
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
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowCount"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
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
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columnCount"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, "0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#E45649",
						"--shiki-dark": "#E06C75"
					} }, "length"),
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
					} }, "    const"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#E5C07B"
					} }, " res"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " [];")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    let"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowStart"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 可用的行，开始下标")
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
					} }, " rowEnd"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowCount"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 可用的行，结束下标")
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
					} }, " columnStart"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// 可用的列，开始下标")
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
					} }, " colunmEnd"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columnCount"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " -"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 1"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "; "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A0A1A7",
						"--shiki-light-font-style": "italic",
						"--shiki-dark": "#7F848E",
						"--shiki-dark-font-style": "italic"
					} }, "// // 可用的列，结束下标")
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "direct"),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "] "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " undefined"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowCount"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " 0"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ||"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columnCount"),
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
					} }, "            console"),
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
					} }, "'break'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ", "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ");")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A626A4",
					"--shiki-dark": "#C678DD"
				} }, "            break"), createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, ";")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "        }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E5C07B"
					} }, "        res"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "."),
					createBaseVNode("span", { style: {
						"--shiki-light": "#4078F2",
						"--shiki-dark": "#61AFEF"
					} }, "push"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]);")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "        matrix"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "]["),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "] "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#986801",
						"--shiki-dark": "#D19A66"
					} }, " undefined"),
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
					} }, "        if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'right'"),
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
				} }, "            // 向右移动")]),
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
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " colunmEnd"),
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
				} }, "                // 未移动到最后一列，继续向右")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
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
					} }, "            } "),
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "                // 移动到最后一列，向下")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                rowStart"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'down'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'down'"),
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
				} }, "            // 向下移动")]),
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
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " <"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowEnd"),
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
				} }, "                // 未移动到最后一行，继续向下")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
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
					} }, "            } "),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                colunmEnd"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'left'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'left'"),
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
				} }, "            // 向左移动")]),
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
					} }, "j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " columnStart"),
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
				} }, "                // 未移动到第一列，继续向左")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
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
					} }, "            } "),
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
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#A0A1A7",
					"--shiki-light-font-style": "italic",
					"--shiki-dark": "#7F848E",
					"--shiki-dark-font-style": "italic"
				} }, "                // 移动到第一列，向上")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                rowEnd"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'up'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [createBaseVNode("span", { style: {
					"--shiki-light": "#383A42",
					"--shiki-dark": "#ABB2BF"
				} }, "            }")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, "        } "),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "else"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, " if"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, " ("),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ==="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'up'"),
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
				} }, "            // 向上移动")]),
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
					} }, "i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " >"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " rowStart"),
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
				} }, "                // 未移动到第一行，继续向上")]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                i"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "--"),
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
					} }, "            } "),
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
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                j"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                columnStart"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, "++"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
				]),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, "                direct"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#0184BC",
						"--shiki-dark": "#56B6C2"
					} }, " ="),
					createBaseVNode("span", { style: {
						"--shiki-light": "#50A14F",
						"--shiki-dark": "#98C379"
					} }, " 'right'"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
				createBaseVNode("span", { class: "line" }),
				createTextVNode("\n"),
				createBaseVNode("span", { class: "line" }, [
					createBaseVNode("span", { style: {
						"--shiki-light": "#A626A4",
						"--shiki-dark": "#C678DD"
					} }, "    return"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#E06C75"
					} }, " res"),
					createBaseVNode("span", { style: {
						"--shiki-light": "#383A42",
						"--shiki-dark": "#ABB2BF"
					} }, ";")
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
		createVNode(_component_global_config)
	]);
}
var _54_spiral_matrix_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "54-spiral-matrix.md" }, [["render", _sfc_render], ["__file", "54-spiral-matrix.md"]]);
export { _pageData, _54_spiral_matrix_default as default };
