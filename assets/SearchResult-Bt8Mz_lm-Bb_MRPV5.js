import { $ as reactive, C as useRouteLocale, E as useRouter, H as h, N as computed, S as RouteLink, T as isPlainObject, V as defineComponent, X as watch, a as z, c as Q, d as pe, et as ref, f as ue, i as Y, l as de, m as useEventListener, n as B, o as $, p as qe, r as X, s as F, tt as toRef, u as fe } from "./app-MQ8Lei1_.js";
// node_modules/.pnpm/@vuepress+search-helper@2.0.0-rc.144_@vuepress+bundler-vite@2.0.0-rc.33_@rspack+core@1.0.8_@s_udjhe5i76xd6dkl3jt64slkwge/node_modules/@vuepress/search-helper/dist/SearchResult-Bt8Mz_lm.js
var C = (e, t) => Math.min(Math.max(e, 0), t), w = ({ enableQueryHistory: e, enableResultHistory: t, queryHistories: n, resultHistories: i }) => {
	let a = computed(() => e ? n.value.length : 0), s = computed(() => t ? i.value.length : 0), c = computed(() => a.value > 0 || s.value > 0), u = reactive({
		isQuery: !0,
		index: 0
	}), d = (e) => e ? a.value : s.value, f = () => {
		c.value ? (d(u.isQuery) || (u.isQuery = !u.isQuery), u.index = C(u.index, d(u.isQuery) - 1)) : (u.isQuery = !0, u.index = 0);
	};
	return watch([a, s], f, { immediate: !0 }), {
		activatedHistoryStatus: u,
		hasHistory: c,
		activePreviousHistory: () => {
			if (f(), !c.value) return;
			let { isQuery: e, index: t } = u;
			if (t > 0) {
				u.index = t - 1;
				return;
			}
			let n = !e, r = d(n);
			r > 0 ? (u.isQuery = n, u.index = r - 1) : u.index = d(e) - 1;
		},
		activeNextHistory: () => {
			if (f(), !c.value) return;
			let { isQuery: e, index: t } = u;
			if (t < d(e) - 1) {
				u.index = t + 1;
				return;
			}
			let n = !e;
			d(n) > 0 && (u.isQuery = n), u.index = 0;
		},
		syncActivatedHistory: f
	};
}, T = (e, t) => Math.min(Math.max(e, 0), t), E = (e) => {
	let t = ref(0), n = ref(0), i = computed(() => e.value[t.value] ?? null), a = computed(() => i.value?.contents[n.value] ?? null), o = () => {
		if (!e.value.length) {
			t.value = 0, n.value = 0;
			return;
		}
		t.value = T(t.value, e.value.length - 1);
		let r = e.value[t.value].contents.length;
		n.value = r ? T(n.value, r - 1) : 0;
	};
	watch(e, o);
	let c = () => {
		o(), e.value.length && (t.value = t.value > 0 ? t.value - 1 : e.value.length - 1, n.value = Math.max((i.value?.contents.length ?? 0) - 1, 0));
	}, u = () => {
		o(), e.value.length && (t.value = t.value < e.value.length - 1 ? t.value + 1 : 0, n.value = 0);
	};
	return {
		activatedResultIndex: t,
		activatedResultContentIndex: n,
		activatedResult: i,
		activatedContent: a,
		activePreviousResult: c,
		activeNextResult: u,
		activeNextResultContent: () => {
			o();
			let e = i.value?.contents.length ?? 0;
			e && (n.value < e - 1 ? n.value += 1 : u());
		},
		activePreviousResultContent: () => {
			o(), i.value?.contents.length && (n.value > 0 ? --n.value : c());
		},
		resetResultNavigation: () => {
			t.value = 0, n.value = 0;
		}
	};
}, D = ({ text: e, highlights: t }) => {
	let n = [], r = 0;
	for (let i = 0; i < t.length; i += 2) {
		let o = t[i], s = t[i + 1];
		o > r && n.push(e.slice(r, o)), n.push(h(`mark`, e.slice(o, s))), r = s;
	}
	return r < e.length && n.push(e.slice(r)), n;
};
var O = defineComponent({
	name: `SearchResult`,
	props: {
		queries: {
			type: Array,
			required: !0
		},
		isFocusing: Boolean
	},
	emits: [`close`, `updateQuery`],
	setup(i, { emit: o }) {
		let s = useRouter(), C = useRouteLocale(), T = qe(F().locales), { enabled: O, addQueryHistory: k, queryHistories: A, removeQueryHistory: j } = z(), { enabled: M, resultHistories: N, addResultHistory: P, removeResultHistory: F$1 } = Y(), I = O || M, L = toRef(i, `queries`), { results: R, isSearching: z$1 } = X(L), { activatedResultIndex: B$1, activatedResultContentIndex: V, activatedContent: H, activeNextResultContent: U, activePreviousResultContent: W, resetResultNavigation: G } = E(R), { activatedHistoryStatus: K, hasHistory: q, activePreviousHistory: J, activeNextHistory: Y$1, syncActivatedHistory: X$1 } = w({
			enableQueryHistory: O,
			enableResultHistory: M,
			queryHistories: A,
			resultHistories: N
		}), Z = computed(() => R.value.length > 0), Q$1 = (t) => {
			if (t.type === `customField`) {
				let n = F().customFieldConfig?.[t.index], [r, i = ``] = ((isPlainObject(n) ? n[C.value] : n) ?? ``).split(`$content`);
				return t.display.map((e) => h(`div`, [
					r,
					...D(e),
					i
				]));
			}
			return t.display.map((e) => h(`div`, D(e)));
		}, $$1 = () => {
			G(), o(`updateQuery`, ``), o(`close`);
		}, te = () => O ? h(`div`, { class: `vp-search-records` }, h(`div`, { class: `vp-search-record` }, [h(`div`, { class: `vp-search-record-title` }, T.value.queryHistory), h(`ul`, {
			class: `vp-search-record-contents`,
			role: `listbox`
		}, A.value.map((e, t) => {
			let n = K.isQuery && K.index === t;
			return h(`li`, {
				class: [`vp-search-record-matches`, { active: n }],
				role: `option`,
				"aria-selected": n,
				onClick: () => {
					o(`updateQuery`, e);
				}
			}, h(`div`, [
				h(fe, { class: `vp-search-record-type` }),
				h(`div`, { class: `vp-search-record-content` }, e),
				h(`button`, {
					type: `button`,
					class: `vp-search-remove-icon`,
					title: T.value.remove,
					"aria-label": T.value.remove,
					innerHTML: Q,
					onClick: (e) => {
						e.preventDefault(), e.stopPropagation(), j(t);
					}
				})
			]));
		}))])) : null, ne = () => M ? h(`ul`, { class: `vp-search-records` }, h(`li`, { class: `vp-search-record` }, [h(`div`, { class: `vp-search-record-title` }, T.value.resultHistory), h(`ul`, {
			class: `vp-search-record-contents`,
			role: `listbox`
		}, N.value.map((e, t) => {
			let n = !K.isQuery && K.index === t;
			return h(`li`, {
				class: [`vp-search-record-matches`, { active: n }],
				role: `option`,
				"aria-selected": n
			}, h(RouteLink, {
				to: e.link,
				onClick: () => {
					$$1();
				}
			}, () => [
				h(fe, { class: `vp-search-record-type` }),
				h(`div`, { class: `vp-search-record-content` }, [e.header ? h(`div`, { class: `vp-search-record-content-header` }, e.header) : null, h(`div`, e.display.flatMap((e) => D(e)))]),
				h(`button`, {
					type: `button`,
					class: `vp-search-remove-icon`,
					title: T.value.remove,
					"aria-label": T.value.remove,
					innerHTML: Q,
					onClick: (e) => {
						e.preventDefault(), e.stopPropagation(), F$1(t);
					}
				})
			]));
		}))])) : null;
		return useEventListener(`keydown`, (e) => {
			if (i.isFocusing) {
				if (i.queries.length === 0) {
					if (!q.value) return;
					if (e.key === `ArrowUp`) J();
					else if (e.key === `ArrowDown`) Y$1();
					else if (e.key === `Enter`) {
						X$1();
						let { isQuery: t, index: n } = K;
						if (t) {
							let t = A.value[n];
							t !== void 0 && (e.preventDefault(), o(`updateQuery`, t));
						} else {
							let e = N.value[n];
							e && (s.push(e.link), $$1());
						}
					}
				} else if (!z$1.value && Z.value) {
					if (e.key === `ArrowUp`) W();
					else if (e.key === `ArrowDown`) U();
					else if (e.key === `Enter`) {
						let e = H.value;
						e && (k(i.queries.join(` `)), P(e), s.push(B(e)), $$1());
					}
				}
			}
		}), watch([B$1, V], () => {
			document.querySelector(`.vp-search-record.active .vp-search-record-matches.active`)?.scrollIntoView(!1);
		}, { flush: `post` }), () => h(`div`, {
			id: `vp-search-results`,
			class: [`vp-search-result-wrapper`, { empty: i.queries.length > 0 ? !Z.value : !q.value }]
		}, i.queries.length > 0 ? z$1.value ? h($, { hint: T.value.searching }) : Z.value ? h(`div`, {
			class: `vp-search-records`,
			role: `listbox`,
			"aria-labelledby": `vp-search-label`
		}, R.value.map(({ title: e, contents: t }, n) => {
			let r = B$1.value === n;
			return h(`div`, {
				class: [`vp-search-record`, { active: r }],
				role: `group`,
				"aria-selected": r
			}, [h(`div`, { class: `vp-search-record-title` }, e || T.value.defaultTitle), h(`ul`, { class: `vp-search-record-contents` }, t.map((e, t) => {
				let n = r && V.value === t;
				return h(`li`, {
					class: [`vp-search-record-matches`, { active: n }],
					role: `option`,
					"aria-selected": n
				}, h(RouteLink, {
					to: B(e),
					onClick: () => {
						k(i.queries.join(` `)), P(e), $$1();
					}
				}, () => [e.type === `text` ? null : h(e.type === `title` ? pe : e.type === `heading` ? ue : de, { class: `vp-search-record-type` }), h(`div`, { class: `vp-search-record-content` }, [e.type === `text` && e.header ? h(`div`, { class: `vp-search-record-content-header` }, e.header) : null, h(`div`, Q$1(e))])]));
			}))]);
		})) : T.value.emptyResult : I ? q.value ? [te(), ne()] : T.value.emptyHistory : T.value.emptyResult);
	}
});
export { O as default };
