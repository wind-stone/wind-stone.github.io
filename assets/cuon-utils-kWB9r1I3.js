// docs/.vuepress/components/webgl-programming-guide/lib/webgl-utils.ts
/**
* @fileoverview This file contains functions every webgl program will need
* a version of one way or another.
*
* Instead of setting up a context manually it is recommended to
* use. This will check for success or failure. On failure it
* will attempt to present an approriate message to the user.
*
*       gl = WebGLUtils.setupWebGL(canvas);
*
* For animated WebGL apps use of setTimeout or setInterval are
* discouraged. It is recommended you structure your rendering
* loop like this.
*
*       function render() {
*         window.requestAnimationFrame(render, canvas);
*
*         // do rendering
*         ...
*       }
*       render();
*
* This will call your rendering function up to the refresh rate
* of your display but will stop rendering if your app is not
* visible.
*/
/**
* Mesasge for getting a webgl browser
* @type {string}
*/
var GET_A_WEBGL_BROWSER = "This page requires a browser that supports WebGL.<br/><a href=\"http://get.webgl.org\">Click here to upgrade your browser.</a>";
/**
* Mesasge for need better hardware
* @type {string}
*/
var OTHER_PROBLEM = "It doesn't appear your computer can support WebGL.<br/><a href=\"http://get.webgl.org\">Click here for more information.</a>";
/**
* Creates the HTLM for a failure message
* @param {string} canvasContainerId id of container of th
*        canvas.
* @return {string} The html.
*/
function makeFailHTML(msg) {
	return "<div style=\"margin: auto; width:500px;z-index:10000;margin-top:20em;text-align:center;\">" + msg + "</div>";
}
function handleCreationError(msg) {
	const container = document.getElementsByTagName("body")[0];
	if (container) {
		let str = window.WebGLRenderingContext ? OTHER_PROBLEM : GET_A_WEBGL_BROWSER;
		if (msg) str += "<br/><br/>Status: " + msg;
		container.innerHTML = makeFailHTML(str);
	}
}
/**
* Creates a webgl context.
* @param {!Canvas} canvas The canvas tag to get context
*     from. If one is not passed in one will be created.
* @return {!WebGLContext} The created context.
*/
function create3DContext(canvas, opt_attribs) {
	const names = [
		"webgl",
		"experimental-webgl",
		"webkit-3d",
		"moz-webgl"
	];
	let context = null;
	for (let ii = 0; ii < names.length; ++ii) {
		try {
			context = canvas.getContext(names[ii], opt_attribs);
		} catch (e) {}
		if (context) break;
	}
	return context;
}
/**
* Creates a webgl context. If creation fails it will
* change the contents of the container of the <canvas>
* tag to an error message with the correct links for WebGL.
* @param {Element} canvas. The canvas element to create a
*     context from.
* @param {WebGLContextCreationAttirbutes} opt_attribs Any
*     creation attributes you want to pass in.
* @param {function:(msg)} opt_onError An function to call
*     if there is an error during creation.
* @return {WebGLRenderingContext} The created context.
*/
function setupWebGL(canvas, opt_attribs, opt_onError = handleCreationError) {
	if (canvas.addEventListener) canvas.addEventListener("webglcontextcreationerror", function(event) {
		opt_onError(event.statusMessage);
	});
	const context = create3DContext(canvas, opt_attribs);
	if (!context) {
		if (!window.WebGLRenderingContext) opt_onError("");
		else opt_onError("");
	}
	return context;
}
// docs/.vuepress/components/webgl-programming-guide/lib/webgl-debug.ts
/**
* Wrapped logging function.
* @param {string} msg Message to log.
*/
var log = function(msg) {
	if (window.console && window.console.log) window.console.log(msg);
};
/**
* Which arguements are enums.
*/
var glValidEnumContexts = {
	enable: { 0: true },
	disable: { 0: true },
	getParameter: { 0: true },
	drawArrays: { 0: true },
	drawElements: {
		0: true,
		2: true
	},
	createShader: { 0: true },
	getShaderParameter: { 1: true },
	getProgramParameter: { 1: true },
	getVertexAttrib: { 1: true },
	vertexAttribPointer: { 2: true },
	bindTexture: { 0: true },
	activeTexture: { 0: true },
	getTexParameter: {
		0: true,
		1: true
	},
	texParameterf: {
		0: true,
		1: true
	},
	texParameteri: {
		0: true,
		1: true,
		2: true
	},
	texImage2D: {
		0: true,
		2: true,
		6: true,
		7: true
	},
	texSubImage2D: {
		0: true,
		6: true,
		7: true
	},
	copyTexImage2D: {
		0: true,
		2: true
	},
	copyTexSubImage2D: { 0: true },
	generateMipmap: { 0: true },
	bindBuffer: { 0: true },
	bufferData: {
		0: true,
		2: true
	},
	bufferSubData: { 0: true },
	getBufferParameter: {
		0: true,
		1: true
	},
	pixelStorei: {
		0: true,
		1: true
	},
	readPixels: {
		4: true,
		5: true
	},
	bindRenderbuffer: { 0: true },
	bindFramebuffer: { 0: true },
	checkFramebufferStatus: { 0: true },
	framebufferRenderbuffer: {
		0: true,
		1: true,
		2: true
	},
	framebufferTexture2D: {
		0: true,
		1: true,
		2: true
	},
	getFramebufferAttachmentParameter: {
		0: true,
		1: true,
		2: true
	},
	getRenderbufferParameter: {
		0: true,
		1: true
	},
	renderbufferStorage: {
		0: true,
		1: true
	},
	clear: { 0: true },
	depthFunc: { 0: true },
	blendFunc: {
		0: true,
		1: true
	},
	blendFuncSeparate: {
		0: true,
		1: true,
		2: true,
		3: true
	},
	blendEquation: { 0: true },
	blendEquationSeparate: {
		0: true,
		1: true
	},
	stencilFunc: { 0: true },
	stencilFuncSeparate: {
		0: true,
		1: true
	},
	stencilMaskSeparate: { 0: true },
	stencilOp: {
		0: true,
		1: true,
		2: true
	},
	stencilOpSeparate: {
		0: true,
		1: true,
		2: true,
		3: true
	},
	cullFace: { 0: true },
	frontFace: { 0: true }
};
/**
* Checks the utils have been initialized.
*/
function checkInit() {
	if (glEnums == null) throw "WebGLDebugUtils.init(ctx) not called";
}
/**
* Gets an string version of an WebGL enum.
*
* Example:
*   var str = glEnumToString(ctx.getError());
*
* @param {number} value Value to return an enum for
* @return {string} The string version of the enum.
*/
function glEnumToString(value) {
	checkInit();
	var name = glEnums[value];
	return name !== void 0 ? name : "*UNKNOWN WebGL ENUM (0x" + value.toString(16) + ")";
}
/**
* Returns the string version of a WebGL argument.
* Attempts to convert enum arguments to strings.
* @param {string} functionName the name of the WebGL function.
* @param {number} argumentIndx the index of the argument.
* @param {*} value The value of the argument.
* @return {string} The value as a string.
*/
function glFunctionArgToString(functionName, argumentIndex, value) {
	var funcInfo = glValidEnumContexts[functionName];
	if (funcInfo !== void 0) {
		if (funcInfo[argumentIndex]) return glEnumToString(value);
	}
	return value.toString();
}
/**
* Initializes this module. Safe to call more than once.
* @param ctx A WebGL context. If
*    you have more than one context it doesn't matter which one
*    you pass in, it is only used to pull out constants.
*/
/**
* Map of numbers to names.
* @type {Object}
*/
var glEnums = null;
function init(ctx) {
	if (glEnums == null) {
		glEnums = {};
		for (const propertyName in ctx) if (typeof ctx[propertyName] == "number") glEnums[ctx[propertyName]] = propertyName;
	}
}
/**
* Given a WebGL context returns a wrapped context that calls
* gl.getError after every command and calls a function if the
* result is not gl.NO_ERROR.
*
* @param {!WebGLRenderingContext} ctx The webgl context to
*        wrap.
* @param {!function(err, funcName, args): void} opt_onErrorFunc
*        The function to call when gl.getError returns an
*        error. If not specified the default function calls
*        console.log with a message.
*/
function makeDebugContext(ctx, opt_onErrorFunc) {
	init(ctx);
	opt_onErrorFunc = opt_onErrorFunc || function(err, functionName, args) {
		var argStr = "";
		for (var ii = 0; ii < args.length; ++ii) argStr += (ii == 0 ? "" : ", ") + glFunctionArgToString(functionName, ii, args[ii]);
		log("WebGL error " + glEnumToString(err) + " in " + functionName + "(" + argStr + ")");
	};
	var glErrorShadow = {};
	function makeErrorWrapper(ctx, functionName) {
		return function() {
			const result = ctx[functionName].apply(ctx, arguments);
			const err = ctx.getError();
			if (err != 0) {
				glErrorShadow[err] = true;
				opt_onErrorFunc(err, functionName, arguments);
			}
			return result;
		};
	}
	const wrapper = {};
	for (const propertyName in ctx) if (typeof ctx[propertyName] == "function") wrapper[propertyName] = makeErrorWrapper(ctx, propertyName);
	else wrapper[propertyName] = ctx[propertyName];
	wrapper.getError = function() {
		for (var err in glErrorShadow) if (glErrorShadow[err]) {
			glErrorShadow[err] = false;
			return err;
		}
		return ctx.NO_ERROR;
	};
	return wrapper;
}
// docs/.vuepress/components/webgl-programming-guide/lib/cuon-utils.ts
/**
* Create a program object and make current
* @param gl GL context
* @param vshader a vertex shader program (string)
* @param fshader a fragment shader program (string)
* @return true, if the program object was created and successfully made current
*/
function initShaders(gl, vshader, fshader) {
	var program = createProgram(gl, vshader, fshader);
	if (!program) {
		console.log("Failed to create program");
		return false;
	}
	gl.useProgram(program);
	gl.program = program;
	return true;
}
/**
* Create the linked program object
* @param gl GL context
* @param vshader a vertex shader program (string)
* @param fshader a fragment shader program (string)
* @return created program object, or null if the creation has failed
*/
function createProgram(gl, vshader, fshader) {
	var vertexShader = loadShader(gl, gl.VERTEX_SHADER, vshader);
	var fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fshader);
	if (!vertexShader || !fragmentShader) return null;
	var program = gl.createProgram();
	if (!program) return null;
	gl.attachShader(program, vertexShader);
	gl.attachShader(program, fragmentShader);
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		var error = gl.getProgramInfoLog(program);
		console.log("Failed to link program: " + error);
		gl.deleteProgram(program);
		gl.deleteShader(fragmentShader);
		gl.deleteShader(vertexShader);
		return null;
	}
	return program;
}
/**
* Create a shader object
* @param gl GL context
* @param type the type of the shader object to be created
* @param source shader program (string)
* @return created shader object, or null if the creation has failed.
*/
function loadShader(gl, type, source) {
	var shader = gl.createShader(type);
	if (shader == null) {
		console.log("unable to create shader");
		return null;
	}
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		var error = gl.getShaderInfoLog(shader);
		console.log("Failed to compile shader: " + error);
		gl.deleteShader(shader);
		return null;
	}
	return shader;
}
/**
* Initialize and get the rendering for WebGL
* @param canvas <cavnas> element
* @param opt_debug flag to initialize the context for debugging
* @return the rendering context for WebGL
*/
function getWebGLContext(canvas, opt_debug = true) {
	let gl = setupWebGL(canvas);
	if (!gl) return null;
	if (opt_debug) gl = makeDebugContext(gl);
	return gl;
}
export { initShaders as n, getWebGLContext as t };
