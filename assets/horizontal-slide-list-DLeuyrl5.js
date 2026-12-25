import { K as openBlock, L as createElementBlock, M as Fragment, N as computed, P as createBaseVNode, V as defineComponent, W as onMounted, et as ref, it as toDisplayString, ot as __exportAll, q as renderList, rt as normalizeStyle, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/animation-effects/horizontal-slide-list/index.vue?vue&type=script&setup=true&lang.ts
var containerMinHeight = 69;
var THRESHOLD = .5;
var SWIPE_VELOCITY_THRESHOLD = .5;
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	props: {
		list: {},
		countPerRow: { default: 4 }
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const containerDom = ref(null);
		const rows = Math.ceil((props.list.length - props.countPerRow) / props.countPerRow);
		const containerMaxHeight = containerMinHeight * rows + (rows - 1) * 8;
		const singleItemWidth = ref(0);
		const touchStartX = ref(0);
		const touchStartY = ref(0);
		const scrollX = ref(0);
		const maxScrollDistance = ref(0);
		const isHorizontalScroll = ref(false);
		const isTouching = ref(false);
		const isAnimating = ref(false);
		const lastTouchX = ref(0);
		const lastTouchTime = ref(0);
		const velocityX = ref(0);
		const scrollProgress = computed(() => {
			if (maxScrollDistance.value <= 0) return 0;
			return Math.min(Math.max(scrollX.value / maxScrollDistance.value, 0), 1);
		});
		const containerHeight = computed(() => {
			return containerMinHeight + (containerMaxHeight - containerMinHeight) * scrollProgress.value;
		});
		const containerTranslateX = computed(() => {
			return -scrollProgress.value * singleItemWidth.value * props.countPerRow;
		});
		const scrollIndicatorTranslateX = computed(() => {
			return `${scrollProgress.value * 2 * 100}%`;
		});
		const animateScrollTo = (targetX) => {
			if (isAnimating.value) return;
			isAnimating.value = true;
			const startX = scrollX.value;
			const distance = targetX - startX;
			const duration = 300;
			const startTime = performance.now();
			const animate = (currentTime) => {
				const elapsed = currentTime - startTime;
				const progress = Math.min(elapsed / duration, 1);
				const easeProgress = 1 - Math.pow(1 - progress, 3);
				scrollX.value = startX + distance * easeProgress;
				if (progress < 1) requestAnimationFrame(animate);
				else isAnimating.value = false;
			};
			requestAnimationFrame(animate);
		};
		const handleTouchStart = (e) => {
			touchStartX.value = e.touches[0].clientX;
			touchStartY.value = e.touches[0].clientY;
			isHorizontalScroll.value = false;
			isTouching.value = true;
			lastTouchX.value = e.touches[0].clientX;
			lastTouchTime.value = performance.now();
			velocityX.value = 0;
		};
		const handleTouchMove = (e) => {
			if (!isTouching.value) return;
			const touchX = e.touches[0].clientX;
			const touchY = e.touches[0].clientY;
			const deltaX = touchStartX.value - touchX;
			const deltaY = Math.abs(touchStartY.value - touchY);
			if (!isHorizontalScroll.value && Math.abs(deltaX) > 5) isHorizontalScroll.value = Math.abs(deltaX) > deltaY;
			if (isHorizontalScroll.value) {
				e.preventDefault();
				const newScrollX = scrollX.value + deltaX;
				scrollX.value = Math.min(Math.max(newScrollX, 0), maxScrollDistance.value);
				touchStartX.value = touchX;
				touchStartY.value = touchY;
				const currentTime = performance.now();
				const timeDelta = currentTime - lastTouchTime.value;
				if (timeDelta > 0) {
					const distance = lastTouchX.value - touchX;
					velocityX.value = distance / timeDelta;
					lastTouchX.value = touchX;
					lastTouchTime.value = currentTime;
				}
			}
		};
		const handleTouchEnd = () => {
			isTouching.value = false;
			isHorizontalScroll.value = false;
			if (velocityX.value > SWIPE_VELOCITY_THRESHOLD) {
				animateScrollTo(maxScrollDistance.value);
				return;
			}
			if (velocityX.value < -.5) {
				animateScrollTo(0);
				return;
			}
			if (scrollProgress.value < THRESHOLD) animateScrollTo(0);
			else animateScrollTo(maxScrollDistance.value);
		};
		onMounted(() => {
			if (containerDom.value) {
				maxScrollDistance.value = containerDom.value.clientWidth;
				singleItemWidth.value = containerDom.value.clientWidth / props.countPerRow;
			}
		});
		const __returned__ = {
			props,
			containerDom,
			containerMinHeight,
			rows,
			containerMaxHeight,
			singleItemWidth,
			touchStartX,
			touchStartY,
			scrollX,
			maxScrollDistance,
			isHorizontalScroll,
			isTouching,
			isAnimating,
			lastTouchX,
			lastTouchTime,
			velocityX,
			THRESHOLD,
			SWIPE_VELOCITY_THRESHOLD,
			scrollProgress,
			containerHeight,
			containerTranslateX,
			scrollIndicatorTranslateX,
			animateScrollTo,
			handleTouchStart,
			handleTouchMove,
			handleTouchEnd
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
// docs/.vuepress/components/animation-effects/horizontal-slide-list/index.vue
var horizontal_slide_list_exports = /* @__PURE__ */ __exportAll({ default: () => horizontal_slide_list_default });
var _hoisted_1 = { class: "horizontal-slide-list" };
var _hoisted_2 = { class: "left-area slide-list" };
var _hoisted_3 = ["src"];
var _hoisted_4 = ["textContent"];
var _hoisted_5 = { class: "right-area slide-list" };
var _hoisted_6 = ["src"];
var _hoisted_7 = ["textContent"];
var _hoisted_8 = { class: "scrollbar" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", {
		ref: "containerDom",
		class: "slide-list-wrap",
		style: normalizeStyle({
			height: `${$setup.containerHeight}px`,
			transform: `translateX(${$setup.containerTranslateX}px)`
		}),
		onTouchstart: $setup.handleTouchStart,
		onTouchmove: $setup.handleTouchMove,
		onTouchend: $setup.handleTouchEnd
	}, [createBaseVNode("ul", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.list.slice(0, 4), (item) => {
		return openBlock(), createElementBlock("li", {
			key: item.id,
			class: "slide-item",
			style: normalizeStyle({ width: `calc(100% / ${$props.countPerRow})` })
		}, [createBaseVNode("img", {
			src: item.icon,
			class: "image"
		}, null, 8, _hoisted_3), createBaseVNode("span", {
			class: "title",
			textContent: toDisplayString(item.title)
		}, null, 8, _hoisted_4)], 4);
	}), 128))]), createBaseVNode("ul", _hoisted_5, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.list.slice(4), (item) => {
		return openBlock(), createElementBlock("li", {
			key: item.id,
			class: "slide-item",
			style: normalizeStyle({ width: `calc(100% / ${$props.countPerRow})` })
		}, [createBaseVNode("img", {
			src: item.icon,
			class: "image"
		}, null, 8, _hoisted_6), createBaseVNode("span", {
			class: "title",
			textContent: toDisplayString(item.title)
		}, null, 8, _hoisted_7)], 4);
	}), 128))])], 36), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", {
		class: "scroll-indicator",
		style: normalizeStyle({ transform: `translateX(${$setup.scrollIndicatorTranslateX})` })
	}, null, 4)])]);
}
var horizontal_slide_list_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [
	["render", _sfc_render],
	["__scopeId", "data-v-949003ca"],
	["__file", "index.vue"]
]);
export { horizontal_slide_list_exports as n, horizontal_slide_list_default as t };
