import { I as createCommentVNode, J as renderSlot, K as openBlock, L as createElementBlock, P as createBaseVNode, Q as withDirectives, k as vShow, t as _plugin_vue_export_helper_default } from "./app-MQ8Lei1_.js";
// docs/.vuepress/components/code-snippet/common/js/util.js
/**
* 检查一个 DOM 元素是另一个 DOM 元素的后代
* @param  {Element} container 待检查的祖先元素
* @param  {Element} contained 待检查子孙元素
* @return {Boolean}           是否是后代
*/
function contains(container, contained) {
	if (contained) while (contained.parentNode) {
		contained = contained.parentNode;
		if (contained === container) return true;
	}
	return false;
}
// docs/.vuepress/components/code-snippet/vue-components/common-popup/index.vue
var CLOSE = "update:modelValue";
var _sfc_main = {
	name: "CommonPopup",
	props: {
		modelValue: {
			type: Boolean,
			required: false,
			default: false
		},
		showClose: {
			type: Boolean,
			required: false,
			default: true
		},
		forbidBgScroll: {
			type: Boolean,
			required: false,
			default: true
		},
		scrollAreaSelector: {
			type: String,
			required: false,
			default: ""
		}
	},
	data() {
		return {
			scrollArea: "",
			touchStartY: 0,
			scrollAreaOffsetHeight: 0,
			scrollAreaScrollHeight: 0
		};
	},
	mounted() {
		if (this.forbidBgScroll) {
			this.scrollArea = this.scrollAreaSelector && this.$refs.mask.querySelector(this.scrollAreaSelector);
			this.bindForbidBgScrollEvent();
		}
	},
	destroyed() {
		if (this.forbidBgScroll) this.removeForbidBgScrollEvent();
	},
	methods: {
		close() {
			this.$emit(CLOSE, false);
		},
		bindForbidBgScrollEvent() {
			this.$refs.mask && this.$refs.mask.addEventListener("touchmove", this.maskTouchMove);
			if (this.scrollArea) {
				this.scrollArea.addEventListener("touchstart", this.scrollAreaTouchStart);
				this.scrollArea.addEventListener("touchmove", this.scrollAreaTouchMove);
			}
		},
		removeForbidBgScrollEvent() {
			this.$refs.mask && this.$refs.mask.removeEventListener("touchmove", this.maskTouchMove);
			if (this.scrollArea) {
				this.scrollArea.removeEventListener("touchstart", this.scrollAreaTouchStart);
				this.scrollArea.removeEventListener("touchmove", this.scrollAreaTouchMove);
			}
		},
		maskTouchMove(evt) {
			const target = evt.target;
			if (!this.scrollArea || !contains(this.scrollArea, target)) evt.preventDefault();
		},
		scrollAreaTouchStart(evt) {
			const targetTouches = evt.targetTouches || [];
			if (targetTouches.length > 0) {
				const touch = targetTouches[0] || {};
				this.touchStartY = touch.clientY;
				this.scrollAreaOffsetHeight = this.scrollArea.offsetHeight;
				this.scrollAreaScrollHeight = this.scrollArea.scrollHeight;
			}
		},
		scrollAreaTouchMove(evt) {
			const changedTouches = evt.changedTouches;
			let canMove = false;
			const scrollTop = this.scrollArea.scrollTop;
			if (changedTouches.length > 0) {
				const moveY = (changedTouches[0] || {}).clientY;
				if (moveY > this.touchStartY && scrollTop <= 0) canMove = false;
				else if (moveY < this.touchStartY && scrollTop + this.scrollAreaOffsetHeight >= this.scrollAreaScrollHeight) canMove = false;
				else canMove = true;
				if (!canMove) evt.preventDefault();
			}
		}
	}
};
var _hoisted_1 = {
	ref: "mask",
	class: "common-popup-mask"
};
var _hoisted_2 = { class: "common-popup-content" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [$props.showClose ? (openBlock(), createElementBlock("a", {
		key: 0,
		class: "close-btn",
		onClick: _cache[0] || (_cache[0] = (...args) => $options.close && $options.close(...args))
	})) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default", {}, void 0, true)])], 512)), [[vShow, $props.modelValue]]);
}
var common_popup_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-930d317c"],
	["__file", "index.vue"]
]);
export { common_popup_default as default };
