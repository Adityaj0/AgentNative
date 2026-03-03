(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var _h={exports:{}},Bo={};var J0;function _y(){if(J0)return Bo;J0=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Bo.Fragment=e,Bo.jsx=i,Bo.jsxs=i,Bo}var $0;function vy(){return $0||($0=1,_h.exports=_y()),_h.exports}var J=vy(),vh={exports:{}},ft={};var e_;function xy(){if(e_)return ft;e_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=_&&P[_]||P["@@iterator"],typeof P=="function"?P:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,x={};function y(P,Y,xe){this.props=P,this.context=Y,this.refs=x,this.updater=xe||b}y.prototype.isReactComponent={},y.prototype.setState=function(P,Y){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,Y,"setState")},y.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function w(){}w.prototype=y.prototype;function U(P,Y,xe){this.props=P,this.context=Y,this.refs=x,this.updater=xe||b}var D=U.prototype=new w;D.constructor=U,C(D,y.prototype),D.isPureReactComponent=!0;var F=Array.isArray;function B(){}var I={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function N(P,Y,xe){var Ce=xe.ref;return{$$typeof:s,type:P,key:Y,ref:Ce!==void 0?Ce:null,props:xe}}function re(P,Y){return N(P.type,Y,P.props)}function H(P){return typeof P=="object"&&P!==null&&P.$$typeof===s}function Q(P){var Y={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(xe){return Y[xe]})}var ie=/\/+/g;function fe(P,Y){return typeof P=="object"&&P!==null&&P.key!=null?Q(""+P.key):Y.toString(36)}function K(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(B,B):(P.status="pending",P.then(function(Y){P.status==="pending"&&(P.status="fulfilled",P.value=Y)},function(Y){P.status==="pending"&&(P.status="rejected",P.reason=Y)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function O(P,Y,xe,Ce,Ie){var Z=typeof P;(Z==="undefined"||Z==="boolean")&&(P=null);var ge=!1;if(P===null)ge=!0;else switch(Z){case"bigint":case"string":case"number":ge=!0;break;case"object":switch(P.$$typeof){case s:case e:ge=!0;break;case v:return ge=P._init,O(ge(P._payload),Y,xe,Ce,Ie)}}if(ge)return Ie=Ie(P),ge=Ce===""?"."+fe(P,0):Ce,F(Ie)?(xe="",ge!=null&&(xe=ge.replace(ie,"$&/")+"/"),O(Ie,Y,xe,"",function(Pe){return Pe})):Ie!=null&&(H(Ie)&&(Ie=re(Ie,xe+(Ie.key==null||P&&P.key===Ie.key?"":(""+Ie.key).replace(ie,"$&/")+"/")+ge)),Y.push(Ie)),1;ge=0;var Ee=Ce===""?".":Ce+":";if(F(P))for(var He=0;He<P.length;He++)Ce=P[He],Z=Ee+fe(Ce,He),ge+=O(Ce,Y,xe,Z,Ie);else if(He=M(P),typeof He=="function")for(P=He.call(P),He=0;!(Ce=P.next()).done;)Ce=Ce.value,Z=Ee+fe(Ce,He++),ge+=O(Ce,Y,xe,Z,Ie);else if(Z==="object"){if(typeof P.then=="function")return O(K(P),Y,xe,Ce,Ie);throw Y=String(P),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return ge}function z(P,Y,xe){if(P==null)return P;var Ce=[],Ie=0;return O(P,Ce,"","",function(Z){return Y.call(xe,Z,Ie++)}),Ce}function he(P){if(P._status===-1){var Y=P._result;Y=Y(),Y.then(function(xe){(P._status===0||P._status===-1)&&(P._status=1,P._result=xe)},function(xe){(P._status===0||P._status===-1)&&(P._status=2,P._result=xe)}),P._status===-1&&(P._status=0,P._result=Y)}if(P._status===1)return P._result.default;throw P._result}var $=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},ye={map:z,forEach:function(P,Y,xe){z(P,function(){Y.apply(this,arguments)},xe)},count:function(P){var Y=0;return z(P,function(){Y++}),Y},toArray:function(P){return z(P,function(Y){return Y})||[]},only:function(P){if(!H(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ft.Activity=g,ft.Children=ye,ft.Component=y,ft.Fragment=i,ft.Profiler=l,ft.PureComponent=U,ft.StrictMode=r,ft.Suspense=m,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,ft.__COMPILER_RUNTIME={__proto__:null,c:function(P){return I.H.useMemoCache(P)}},ft.cache=function(P){return function(){return P.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(P,Y,xe){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Ce=C({},P.props),Ie=P.key;if(Y!=null)for(Z in Y.key!==void 0&&(Ie=""+Y.key),Y)!T.call(Y,Z)||Z==="key"||Z==="__self"||Z==="__source"||Z==="ref"&&Y.ref===void 0||(Ce[Z]=Y[Z]);var Z=arguments.length-2;if(Z===1)Ce.children=xe;else if(1<Z){for(var ge=Array(Z),Ee=0;Ee<Z;Ee++)ge[Ee]=arguments[Ee+2];Ce.children=ge}return N(P.type,Ie,Ce)},ft.createContext=function(P){return P={$$typeof:f,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},ft.createElement=function(P,Y,xe){var Ce,Ie={},Z=null;if(Y!=null)for(Ce in Y.key!==void 0&&(Z=""+Y.key),Y)T.call(Y,Ce)&&Ce!=="key"&&Ce!=="__self"&&Ce!=="__source"&&(Ie[Ce]=Y[Ce]);var ge=arguments.length-2;if(ge===1)Ie.children=xe;else if(1<ge){for(var Ee=Array(ge),He=0;He<ge;He++)Ee[He]=arguments[He+2];Ie.children=Ee}if(P&&P.defaultProps)for(Ce in ge=P.defaultProps,ge)Ie[Ce]===void 0&&(Ie[Ce]=ge[Ce]);return N(P,Z,Ie)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(P){return{$$typeof:p,render:P}},ft.isValidElement=H,ft.lazy=function(P){return{$$typeof:v,_payload:{_status:-1,_result:P},_init:he}},ft.memo=function(P,Y){return{$$typeof:d,type:P,compare:Y===void 0?null:Y}},ft.startTransition=function(P){var Y=I.T,xe={};I.T=xe;try{var Ce=P(),Ie=I.S;Ie!==null&&Ie(xe,Ce),typeof Ce=="object"&&Ce!==null&&typeof Ce.then=="function"&&Ce.then(B,$)}catch(Z){$(Z)}finally{Y!==null&&xe.types!==null&&(Y.types=xe.types),I.T=Y}},ft.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},ft.use=function(P){return I.H.use(P)},ft.useActionState=function(P,Y,xe){return I.H.useActionState(P,Y,xe)},ft.useCallback=function(P,Y){return I.H.useCallback(P,Y)},ft.useContext=function(P){return I.H.useContext(P)},ft.useDebugValue=function(){},ft.useDeferredValue=function(P,Y){return I.H.useDeferredValue(P,Y)},ft.useEffect=function(P,Y){return I.H.useEffect(P,Y)},ft.useEffectEvent=function(P){return I.H.useEffectEvent(P)},ft.useId=function(){return I.H.useId()},ft.useImperativeHandle=function(P,Y,xe){return I.H.useImperativeHandle(P,Y,xe)},ft.useInsertionEffect=function(P,Y){return I.H.useInsertionEffect(P,Y)},ft.useLayoutEffect=function(P,Y){return I.H.useLayoutEffect(P,Y)},ft.useMemo=function(P,Y){return I.H.useMemo(P,Y)},ft.useOptimistic=function(P,Y){return I.H.useOptimistic(P,Y)},ft.useReducer=function(P,Y,xe){return I.H.useReducer(P,Y,xe)},ft.useRef=function(P){return I.H.useRef(P)},ft.useState=function(P){return I.H.useState(P)},ft.useSyncExternalStore=function(P,Y,xe){return I.H.useSyncExternalStore(P,Y,xe)},ft.useTransition=function(){return I.H.useTransition()},ft.version="19.2.4",ft}var t_;function tp(){return t_||(t_=1,vh.exports=xy()),vh.exports}var oe=tp(),xh={exports:{}},zo={},Sh={exports:{}},yh={};var n_;function Sy(){return n_||(n_=1,(function(s){function e(O,z){var he=O.length;O.push(z);e:for(;0<he;){var $=he-1>>>1,ye=O[$];if(0<l(ye,z))O[$]=z,O[he]=ye,he=$;else break e}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var z=O[0],he=O.pop();if(he!==z){O[0]=he;e:for(var $=0,ye=O.length,P=ye>>>1;$<P;){var Y=2*($+1)-1,xe=O[Y],Ce=Y+1,Ie=O[Ce];if(0>l(xe,he))Ce<ye&&0>l(Ie,xe)?(O[$]=Ie,O[Ce]=he,$=Ce):(O[$]=xe,O[Y]=he,$=Y);else if(Ce<ye&&0>l(Ie,he))O[$]=Ie,O[Ce]=he,$=Ce;else break e}}return z}function l(O,z){var he=O.sortIndex-z.sortIndex;return he!==0?he:O.id-z.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,p=f.now();s.unstable_now=function(){return f.now()-p}}var m=[],d=[],v=1,g=null,_=3,M=!1,b=!1,C=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(O){for(var z=i(d);z!==null;){if(z.callback===null)r(d);else if(z.startTime<=O)r(d),z.sortIndex=z.expirationTime,e(m,z);else break;z=i(d)}}function F(O){if(C=!1,D(O),!b)if(i(m)!==null)b=!0,B||(B=!0,Q());else{var z=i(d);z!==null&&K(F,z.startTime-O)}}var B=!1,I=-1,T=5,N=-1;function re(){return x?!0:!(s.unstable_now()-N<T)}function H(){if(x=!1,B){var O=s.unstable_now();N=O;var z=!0;try{e:{b=!1,C&&(C=!1,w(I),I=-1),M=!0;var he=_;try{t:{for(D(O),g=i(m);g!==null&&!(g.expirationTime>O&&re());){var $=g.callback;if(typeof $=="function"){g.callback=null,_=g.priorityLevel;var ye=$(g.expirationTime<=O);if(O=s.unstable_now(),typeof ye=="function"){g.callback=ye,D(O),z=!0;break t}g===i(m)&&r(m),D(O)}else r(m);g=i(m)}if(g!==null)z=!0;else{var P=i(d);P!==null&&K(F,P.startTime-O),z=!1}}break e}finally{g=null,_=he,M=!1}z=void 0}}finally{z?Q():B=!1}}}var Q;if(typeof U=="function")Q=function(){U(H)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,fe=ie.port2;ie.port1.onmessage=H,Q=function(){fe.postMessage(null)}}else Q=function(){y(H,0)};function K(O,z){I=y(function(){O(s.unstable_now())},z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(O){O.callback=null},s.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<O?Math.floor(1e3/O):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(O){switch(_){case 1:case 2:case 3:var z=3;break;default:z=_}var he=_;_=z;try{return O()}finally{_=he}},s.unstable_requestPaint=function(){x=!0},s.unstable_runWithPriority=function(O,z){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var he=_;_=O;try{return z()}finally{_=he}},s.unstable_scheduleCallback=function(O,z,he){var $=s.unstable_now();switch(typeof he=="object"&&he!==null?(he=he.delay,he=typeof he=="number"&&0<he?$+he:$):he=$,O){case 1:var ye=-1;break;case 2:ye=250;break;case 5:ye=1073741823;break;case 4:ye=1e4;break;default:ye=5e3}return ye=he+ye,O={id:v++,callback:z,priorityLevel:O,startTime:he,expirationTime:ye,sortIndex:-1},he>$?(O.sortIndex=he,e(d,O),i(m)===null&&O===i(d)&&(C?(w(I),I=-1):C=!0,K(F,he-$))):(O.sortIndex=ye,e(m,O),b||M||(b=!0,B||(B=!0,Q()))),O},s.unstable_shouldYield=re,s.unstable_wrapCallback=function(O){var z=_;return function(){var he=_;_=z;try{return O.apply(this,arguments)}finally{_=he}}}})(yh)),yh}var i_;function yy(){return i_||(i_=1,Sh.exports=Sy()),Sh.exports}var Mh={exports:{}},An={};var a_;function My(){if(a_)return An;a_=1;var s=tp();function e(m){var d="https://react.dev/errors/"+m;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)d+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,d,v){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:g==null?null:""+g,children:m,containerInfo:d,implementation:v}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,d){if(m==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,An.createPortal=function(m,d){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(e(299));return c(m,d,null,v)},An.flushSync=function(m){var d=f.T,v=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=d,r.p=v,r.d.f()}},An.preconnect=function(m,d){typeof m=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,r.d.C(m,d))},An.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},An.preinit=function(m,d){if(typeof m=="string"&&d&&typeof d.as=="string"){var v=d.as,g=p(v,d.crossOrigin),_=typeof d.integrity=="string"?d.integrity:void 0,M=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;v==="style"?r.d.S(m,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:g,integrity:_,fetchPriority:M}):v==="script"&&r.d.X(m,{crossOrigin:g,integrity:_,fetchPriority:M,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},An.preinitModule=function(m,d){if(typeof m=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var v=p(d.as,d.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&r.d.M(m)},An.preload=function(m,d){if(typeof m=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var v=d.as,g=p(v,d.crossOrigin);r.d.L(m,v,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},An.preloadModule=function(m,d){if(typeof m=="string")if(d){var v=p(d.as,d.crossOrigin);r.d.m(m,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else r.d.m(m)},An.requestFormReset=function(m){r.d.r(m)},An.unstable_batchedUpdates=function(m,d){return m(d)},An.useFormState=function(m,d,v){return f.H.useFormState(m,d,v)},An.useFormStatus=function(){return f.H.useHostTransitionStatus()},An.version="19.2.4",An}var r_;function Ey(){if(r_)return Mh.exports;r_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Mh.exports=My(),Mh.exports}var s_;function by(){if(s_)return zo;s_=1;var s=yy(),e=tp(),i=Ey();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function d(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return m(u),t;if(h===o)return m(u),n;h=h.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=h;else{for(var S=!1,A=u.child;A;){if(A===a){S=!0,a=u,o=h;break}if(A===o){S=!0,o=u,a=h;break}A=A.sibling}if(!S){for(A=h.child;A;){if(A===a){S=!0,a=h,o=u;break}if(A===o){S=!0,o=h,a=u;break}A=A.sibling}if(!S)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var g=Object.assign,_=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),x=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),U=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var ie=Symbol.for("react.client.reference");function fe(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ie?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case C:return"Fragment";case y:return"Profiler";case x:return"StrictMode";case F:return"Suspense";case B:return"SuspenseList";case N:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case U:return t.displayName||"Context";case w:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case I:return n=t.displayName||null,n!==null?n:fe(t.type)||"Memo";case T:n=t._payload,t=t._init;try{return fe(t(n))}catch{}}return null}var K=Array.isArray,O=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he={pending:!1,data:null,method:null,action:null},$=[],ye=-1;function P(t){return{current:t}}function Y(t){0>ye||(t.current=$[ye],$[ye]=null,ye--)}function xe(t,n){ye++,$[ye]=t.current,t.current=n}var Ce=P(null),Ie=P(null),Z=P(null),ge=P(null);function Ee(t,n){switch(xe(Z,n),xe(Ie,t),xe(Ce,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?y0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=y0(n),t=M0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Y(Ce),xe(Ce,t)}function He(){Y(Ce),Y(Ie),Y(Z)}function Pe(t){t.memoizedState!==null&&xe(ge,t);var n=Ce.current,a=M0(n,t.type);n!==a&&(xe(Ie,t),xe(Ce,a))}function Xe(t){Ie.current===t&&(Y(Ce),Y(Ie)),ge.current===t&&(Y(ge),Oo._currentValue=he)}var Wt,Je;function Ve(t){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",Je=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+t+Je}var tt=!1;function qe(t,n){if(!t||tt)return"";tt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Se=function(){throw Error()};if(Object.defineProperty(Se.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Se,[])}catch(ue){var se=ue}Reflect.construct(t,[],Se)}else{try{Se.call()}catch(ue){se=ue}t.call(Se.prototype)}}else{try{throw Error()}catch(ue){se=ue}(Se=t())&&typeof Se.catch=="function"&&Se.catch(function(){})}}catch(ue){if(ue&&se&&typeof ue.stack=="string")return[ue.stack,se.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),S=h[0],A=h[1];if(S&&A){var G=S.split(`
`),ne=A.split(`
`);for(u=o=0;o<G.length&&!G[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ne.length&&!ne[u].includes("DetermineComponentFrameRoot");)u++;if(o===G.length||u===ne.length)for(o=G.length-1,u=ne.length-1;1<=o&&0<=u&&G[o]!==ne[u];)u--;for(;1<=o&&0<=u;o--,u--)if(G[o]!==ne[u]){if(o!==1||u!==1)do if(o--,u--,0>u||G[o]!==ne[u]){var me=`
`+G[o].replace(" at new "," at ");return t.displayName&&me.includes("<anonymous>")&&(me=me.replace("<anonymous>",t.displayName)),me}while(1<=o&&0<=u);break}}}finally{tt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ve(a):""}function Pt(t,n){switch(t.tag){case 26:case 27:case 5:return Ve(t.type);case 16:return Ve("Lazy");case 13:return t.child!==n&&n!==null?Ve("Suspense Fallback"):Ve("Suspense");case 19:return Ve("SuspenseList");case 0:case 15:return qe(t.type,!1);case 11:return qe(t.type.render,!1);case 1:return qe(t.type,!0);case 31:return Ve("Activity");default:return""}}function V(t){try{var n="",a=null;do n+=Pt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var qt=Object.prototype.hasOwnProperty,rt=s.unstable_scheduleCallback,Rt=s.unstable_cancelCallback,Ze=s.unstable_shouldYield,L=s.unstable_requestPaint,E=s.unstable_now,q=s.unstable_getCurrentPriorityLevel,_e=s.unstable_ImmediatePriority,Me=s.unstable_UserBlockingPriority,pe=s.unstable_NormalPriority,Ke=s.unstable_LowPriority,De=s.unstable_IdlePriority,nt=s.log,st=s.unstable_setDisableYieldValue,Ae=null,be=null;function Fe(t){if(typeof nt=="function"&&st(t),be&&typeof be.setStrictMode=="function")try{be.setStrictMode(Ae,t)}catch{}}var Oe=Math.clz32?Math.clz32:W,Be=Math.log,pt=Math.LN2;function W(t){return t>>>=0,t===0?32:31-(Be(t)/pt|0)|0}var we=256,Re=262144,ze=4194304;function Te(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function de(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,h=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~h,o!==0?u=Te(o):(S&=A,S!==0?u=Te(S):a||(a=A&~t,a!==0&&(u=Te(a))))):(A=o&~h,A!==0?u=Te(A):S!==0?u=Te(S):a||(a=o&~t,a!==0&&(u=Te(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function ke(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function lt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function It(){var t=ze;return ze<<=1,(ze&62914560)===0&&(ze=4194304),t}function Tt(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Dn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function _i(t,n,a,o,u,h){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,G=t.expirationTimes,ne=t.hiddenUpdates;for(a=S&~a;0<a;){var me=31-Oe(a),Se=1<<me;A[me]=0,G[me]=-1;var se=ne[me];if(se!==null)for(ne[me]=null,me=0;me<se.length;me++){var ue=se[me];ue!==null&&(ue.lane&=-536870913)}a&=~Se}o!==0&&js(t,o,0),h!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=h&~(S&~n))}function js(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Oe(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Hr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Oe(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function ol(t,n){var a=n&-n;return a=(a&42)!==0?1:Gr(a),(a&(t.suspendedLanes|n))!==0?0:a}function Gr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Vr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ui(){var t=z.p;return t!==0?t:(t=window.event,t===void 0?32:W0(t.type))}function kr(t,n){var a=z.p;try{return z.p=t,n()}finally{z.p=a}}var vi=Math.random().toString(36).slice(2),sn="__reactFiber$"+vi,pn="__reactProps$"+vi,Yi="__reactContainer$"+vi,wa="__reactEvents$"+vi,ll="__reactListeners$"+vi,cl="__reactHandles$"+vi,ul="__reactResources$"+vi,ur="__reactMarker$"+vi;function Zs(t){delete t[sn],delete t[pn],delete t[wa],delete t[ll],delete t[cl]}function Da(t){var n=t[sn];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Yi]||a[sn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=w0(t);t!==null;){if(a=t[sn])return a;t=w0(t)}return n}t=a,a=t.parentNode}return null}function Ua(t){if(t=t[sn]||t[Yi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fr(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function R(t){var n=t[ul];return n||(n=t[ul]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function X(t){t[ur]=!0}var ce=new Set,ae={};function ee(t,n){Ue(t,n),Ue(t+"Capture",n)}function Ue(t,n){for(ae[t]=n,t=0;t<n.length;t++)ce.add(n[t])}var Ge=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ne={},Qe={};function et(t){return qt.call(Qe,t)?!0:qt.call(Ne,t)?!1:Ge.test(t)?Qe[t]=!0:(Ne[t]=!0,!1)}function ot(t,n,a){if(et(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function ut(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function We(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function mt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Kt(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,h=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ct(t){if(!t._valueTracker){var n=Zt(t)?"checked":"value";t._valueTracker=Kt(t,n,""+t[n])}}function mn(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Zt(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function je(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Un=/[\n"\\]/g;function ct(t){return t.replace(Un,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Nn(t,n,a,o,u,h,S,A){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+mt(n)):t.value!==""+mt(n)&&(t.value=""+mt(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?xi(t,S,mt(n)):a!=null?xi(t,S,mt(a)):o!=null&&t.removeAttribute("value"),u==null&&h!=null&&(t.defaultChecked=!!h),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+mt(A):t.removeAttribute("name")}function Yn(t,n,a,o,u,h,S,A){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){Ct(t);return}a=a!=null?""+mt(a):"",n=n!=null?""+mt(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Ct(t)}function xi(t,n,a){n==="number"&&je(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function jn(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+mt(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ot(t,n,a){if(n!=null&&(n=""+mt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+mt(a):""}function on(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(K(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=mt(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Ct(t)}function Ln(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ln=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Si(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||ln.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function ji(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Si(t,u,o)}else for(var h in n)n.hasOwnProperty(h)&&Si(t,h,n[h])}function Xr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),px=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fl(t){return px.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var du=null;function pu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Wr=null,qr=null;function Sp(t){var n=Ua(t);if(n&&(t=n.stateNode)){var a=t[pn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Nn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ct(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[pn]||null;if(!u)throw Error(r(90));Nn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&mn(o)}break e;case"textarea":Ot(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&jn(t,!!a.multiple,n,!1)}}}var mu=!1;function yp(t,n,a){if(mu)return t(n,a);mu=!0;try{var o=t(n);return o}finally{if(mu=!1,(Wr!==null||qr!==null)&&(Jl(),Wr&&(n=Wr,t=qr,qr=Wr=null,Sp(n),t)))for(n=0;n<t.length;n++)Sp(t[n])}}function Ks(t,n){var a=t.stateNode;if(a===null)return null;var o=a[pn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gu=!1;if(Ki)try{var Qs={};Object.defineProperty(Qs,"passive",{get:function(){gu=!0}}),window.addEventListener("test",Qs,Qs),window.removeEventListener("test",Qs,Qs)}catch{gu=!1}var Na=null,_u=null,hl=null;function Mp(){if(hl)return hl;var t,n=_u,a=n.length,o,u="value"in Na?Na.value:Na.textContent,h=u.length;for(t=0;t<a&&n[t]===u[t];t++);var S=a-t;for(o=1;o<=S&&n[a-o]===u[h-o];o++);return hl=u.slice(t,1<o?1-o:void 0)}function dl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Ep(){return!1}function Fn(t){function n(a,o,u,h,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(h):h[A]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?pl:Ep,this.isPropagationStopped=Ep,this}return g(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),n}var hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=Fn(hr),Js=g({},hr,{view:0,detail:0}),mx=Fn(Js),vu,xu,$s,gl=g({},Js,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==$s&&($s&&t.type==="mousemove"?(vu=t.screenX-$s.screenX,xu=t.screenY-$s.screenY):xu=vu=0,$s=t),vu)},movementY:function(t){return"movementY"in t?t.movementY:xu}}),bp=Fn(gl),gx=g({},gl,{dataTransfer:0}),_x=Fn(gx),vx=g({},Js,{relatedTarget:0}),Su=Fn(vx),xx=g({},hr,{animationName:0,elapsedTime:0,pseudoElement:0}),Sx=Fn(xx),yx=g({},hr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Mx=Fn(yx),Ex=g({},hr,{data:0}),Tp=Fn(Ex),bx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ax={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ax[t])?!!n[t]:!1}function yu(){return Rx}var Cx=g({},Js,{key:function(t){if(t.key){var n=bx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=dl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Tx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yu,charCode:function(t){return t.type==="keypress"?dl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?dl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wx=Fn(Cx),Dx=g({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ap=Fn(Dx),Ux=g({},Js,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yu}),Nx=Fn(Ux),Lx=g({},hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ox=Fn(Lx),Px=g({},gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ix=Fn(Px),Fx=g({},hr,{newState:0,oldState:0}),Bx=Fn(Fx),zx=[9,13,27,32],Mu=Ki&&"CompositionEvent"in window,eo=null;Ki&&"documentMode"in document&&(eo=document.documentMode);var Hx=Ki&&"TextEvent"in window&&!eo,Rp=Ki&&(!Mu||eo&&8<eo&&11>=eo),Cp=" ",wp=!1;function Dp(t,n){switch(t){case"keyup":return zx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Up(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Yr=!1;function Gx(t,n){switch(t){case"compositionend":return Up(n);case"keypress":return n.which!==32?null:(wp=!0,Cp);case"textInput":return t=n.data,t===Cp&&wp?null:t;default:return null}}function Vx(t,n){if(Yr)return t==="compositionend"||!Mu&&Dp(t,n)?(t=Mp(),hl=_u=Na=null,Yr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rp&&n.locale!=="ko"?null:n.data;default:return null}}var kx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Np(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!kx[t.type]:n==="textarea"}function Lp(t,n,a,o){Wr?qr?qr.push(o):qr=[o]:Wr=o,n=rc(n,"onChange"),0<n.length&&(a=new ml("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var to=null,no=null;function Xx(t){m0(t,0)}function _l(t){var n=fr(t);if(mn(n))return t}function Op(t,n){if(t==="change")return n}var Pp=!1;if(Ki){var Eu;if(Ki){var bu="oninput"in document;if(!bu){var Ip=document.createElement("div");Ip.setAttribute("oninput","return;"),bu=typeof Ip.oninput=="function"}Eu=bu}else Eu=!1;Pp=Eu&&(!document.documentMode||9<document.documentMode)}function Fp(){to&&(to.detachEvent("onpropertychange",Bp),no=to=null)}function Bp(t){if(t.propertyName==="value"&&_l(no)){var n=[];Lp(n,no,t,pu(t)),yp(Xx,n)}}function Wx(t,n,a){t==="focusin"?(Fp(),to=n,no=a,to.attachEvent("onpropertychange",Bp)):t==="focusout"&&Fp()}function qx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _l(no)}function Yx(t,n){if(t==="click")return _l(n)}function jx(t,n){if(t==="input"||t==="change")return _l(n)}function Zx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Zn=typeof Object.is=="function"?Object.is:Zx;function io(t,n){if(Zn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!qt.call(n,u)||!Zn(t[u],n[u]))return!1}return!0}function zp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hp(t,n){var a=zp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=zp(a)}}function Gp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=je(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=je(t.document)}return n}function Tu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Kx=Ki&&"documentMode"in document&&11>=document.documentMode,jr=null,Au=null,ao=null,Ru=!1;function kp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ru||jr==null||jr!==je(o)||(o=jr,"selectionStart"in o&&Tu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ao&&io(ao,o)||(ao=o,o=rc(Au,"onSelect"),0<o.length&&(n=new ml("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=jr)))}function dr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Zr={animationend:dr("Animation","AnimationEnd"),animationiteration:dr("Animation","AnimationIteration"),animationstart:dr("Animation","AnimationStart"),transitionrun:dr("Transition","TransitionRun"),transitionstart:dr("Transition","TransitionStart"),transitioncancel:dr("Transition","TransitionCancel"),transitionend:dr("Transition","TransitionEnd")},Cu={},Xp={};Ki&&(Xp=document.createElement("div").style,"AnimationEvent"in window||(delete Zr.animationend.animation,delete Zr.animationiteration.animation,delete Zr.animationstart.animation),"TransitionEvent"in window||delete Zr.transitionend.transition);function pr(t){if(Cu[t])return Cu[t];if(!Zr[t])return t;var n=Zr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xp)return Cu[t]=n[a];return t}var Wp=pr("animationend"),qp=pr("animationiteration"),Yp=pr("animationstart"),Qx=pr("transitionrun"),Jx=pr("transitionstart"),$x=pr("transitioncancel"),jp=pr("transitionend"),Zp=new Map,wu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wu.push("scrollEnd");function yi(t,n){Zp.set(t,n),ee(n,[t])}var vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ri=[],Kr=0,Du=0;function xl(){for(var t=Kr,n=Du=Kr=0;n<t;){var a=ri[n];ri[n++]=null;var o=ri[n];ri[n++]=null;var u=ri[n];ri[n++]=null;var h=ri[n];if(ri[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}h!==0&&Kp(a,u,h)}}function Sl(t,n,a,o){ri[Kr++]=t,ri[Kr++]=n,ri[Kr++]=a,ri[Kr++]=o,Du|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Uu(t,n,a,o){return Sl(t,n,a,o),yl(t)}function mr(t,n){return Sl(t,null,null,n),yl(t)}function Kp(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,h=t.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(u=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,u&&n!==null&&(u=31-Oe(a),t=h.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),h):null}function yl(t){if(50<Ro)throw Ro=0,Gf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Qr={};function eS(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,a,o){return new eS(t,n,a,o)}function Nu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Qi(t,n){var a=t.alternate;return a===null?(a=Kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Qp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ml(t,n,a,o,u,h){var S=0;if(o=t,typeof t=="function")Nu(t)&&(S=1);else if(typeof t=="string")S=ry(t,a,Ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case N:return t=Kn(31,a,n,u),t.elementType=N,t.lanes=h,t;case C:return gr(a.children,u,h,n);case x:S=8,u|=24;break;case y:return t=Kn(12,a,n,u|2),t.elementType=y,t.lanes=h,t;case F:return t=Kn(13,a,n,u),t.elementType=F,t.lanes=h,t;case B:return t=Kn(19,a,n,u),t.elementType=B,t.lanes=h,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:S=10;break e;case w:S=9;break e;case D:S=11;break e;case I:S=14;break e;case T:S=16,o=null;break e}S=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=Kn(S,a,n,u),n.elementType=t,n.type=o,n.lanes=h,n}function gr(t,n,a,o){return t=Kn(7,t,o,n),t.lanes=a,t}function Lu(t,n,a){return t=Kn(6,t,null,n),t.lanes=a,t}function Jp(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function Ou(t,n,a){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var $p=new WeakMap;function si(t,n){if(typeof t=="object"&&t!==null){var a=$p.get(t);return a!==void 0?a:(n={value:t,source:n,stack:V(n)},$p.set(t,n),n)}return{value:t,source:n,stack:V(n)}}var Jr=[],$r=0,El=null,ro=0,oi=[],li=0,La=null,Ni=1,Li="";function Ji(t,n){Jr[$r++]=ro,Jr[$r++]=El,El=t,ro=n}function em(t,n,a){oi[li++]=Ni,oi[li++]=Li,oi[li++]=La,La=t;var o=Ni;t=Li;var u=32-Oe(o)-1;o&=~(1<<u),a+=1;var h=32-Oe(n)+u;if(30<h){var S=u-u%5;h=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Ni=1<<32-Oe(n)+u|a<<u|o,Li=h+t}else Ni=1<<h|a<<u|o,Li=t}function Pu(t){t.return!==null&&(Ji(t,1),em(t,1,0))}function Iu(t){for(;t===El;)El=Jr[--$r],Jr[$r]=null,ro=Jr[--$r],Jr[$r]=null;for(;t===La;)La=oi[--li],oi[li]=null,Li=oi[--li],oi[li]=null,Ni=oi[--li],oi[li]=null}function tm(t,n){oi[li++]=Ni,oi[li++]=Li,oi[li++]=La,Ni=n.id,Li=n.overflow,La=t}var yn=null,Yt=null,Et=!1,Oa=null,ci=!1,Fu=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(si(n,t)),Fu}function nm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[sn]=t,n[pn]=o,a){case"dialog":St("cancel",n),St("close",n);break;case"iframe":case"object":case"embed":St("load",n);break;case"video":case"audio":for(a=0;a<wo.length;a++)St(wo[a],n);break;case"source":St("error",n);break;case"img":case"image":case"link":St("error",n),St("load",n);break;case"details":St("toggle",n);break;case"input":St("invalid",n),Yn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":St("invalid",n);break;case"textarea":St("invalid",n),on(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||x0(n.textContent,a)?(o.popover!=null&&(St("beforetoggle",n),St("toggle",n)),o.onScroll!=null&&St("scroll",n),o.onScrollEnd!=null&&St("scrollend",n),o.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Pa(t,!0)}function im(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:ci=!1;return;case 27:case 3:ci=!0;return;default:yn=yn.return}}function es(t){if(t!==yn)return!1;if(!Et)return im(t),Et=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||nh(t.type,t.memoizedProps)),a=!a),a&&Yt&&Pa(t),im(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=C0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=C0(t)}else n===27?(n=Yt,Za(t.type)?(t=oh,oh=null,Yt=t):Yt=n):Yt=yn?fi(t.stateNode.nextSibling):null;return!0}function _r(){Yt=yn=null,Et=!1}function Bu(){var t=Oa;return t!==null&&(Gn===null?Gn=t:Gn.push.apply(Gn,t),Oa=null),t}function so(t){Oa===null?Oa=[t]:Oa.push(t)}var zu=P(null),vr=null,$i=null;function Ia(t,n,a){xe(zu,n._currentValue),n._currentValue=a}function ea(t){t._currentValue=zu.current,Y(zu)}function Hu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Gu(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var h=u.dependencies;if(h!==null){var S=u.child;h=h.firstContext;e:for(;h!==null;){var A=h;h=u;for(var G=0;G<n.length;G++)if(A.context===n[G]){h.lanes|=a,A=h.alternate,A!==null&&(A.lanes|=a),Hu(h.return,a,t),o||(S=null);break e}h=A.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(r(341));S.lanes|=a,h=S.alternate,h!==null&&(h.lanes|=a),Hu(S,a,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function ts(t,n,a,o){t=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(r(387));if(S=S.memoizedProps,S!==null){var A=u.type;Zn(u.pendingProps.value,S.value)||(t!==null?t.push(A):t=[A])}}else if(u===ge.current){if(S=u.alternate,S===null)throw Error(r(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Oo):t=[Oo])}u=u.return}t!==null&&Gu(n,t,a,o),n.flags|=262144}function bl(t){for(t=t.firstContext;t!==null;){if(!Zn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function xr(t){vr=t,$i=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return am(vr,t)}function Tl(t,n){return vr===null&&xr(t),am(t,n)}function am(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},$i===null){if(t===null)throw Error(r(308));$i=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else $i=$i.next=n;return a}var tS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},nS=s.unstable_scheduleCallback,iS=s.unstable_NormalPriority,cn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vu(){return{controller:new tS,data:new Map,refCount:0}}function oo(t){t.refCount--,t.refCount===0&&nS(iS,function(){t.controller.abort()})}var lo=null,ku=0,ns=0,is=null;function aS(t,n){if(lo===null){var a=lo=[];ku=0,ns=Yf(),is={status:"pending",value:void 0,then:function(o){a.push(o)}}}return ku++,n.then(rm,rm),n}function rm(){if(--ku===0&&lo!==null){is!==null&&(is.status="fulfilled");var t=lo;lo=null,ns=0,is=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function rS(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var sm=O.S;O.S=function(t,n){kg=E(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aS(t,n),sm!==null&&sm(t,n)};var Sr=P(null);function Xu(){var t=Sr.current;return t!==null?t:Xt.pooledCache}function Al(t,n){n===null?xe(Sr,Sr.current):xe(Sr,n.pool)}function om(){var t=Xu();return t===null?null:{parent:cn._currentValue,pool:t}}var as=Error(r(460)),Wu=Error(r(474)),Rl=Error(r(542)),Cl={then:function(){}};function lm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function cm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fm(t),t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Xt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fm(t),t}throw Mr=n,as}}function yr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Mr=a,as):a}}var Mr=null;function um(){if(Mr===null)throw Error(r(459));var t=Mr;return Mr=null,t}function fm(t){if(t===as||t===Rl)throw Error(r(483))}var rs=null,co=0;function wl(t){var n=co;return co+=1,rs===null&&(rs=[]),cm(rs,t,n)}function uo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dl(t,n){throw n.$$typeof===_?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function hm(t){function n(j,k){if(t){var te=j.deletions;te===null?(j.deletions=[k],j.flags|=16):te.push(k)}}function a(j,k){if(!t)return null;for(;k!==null;)n(j,k),k=k.sibling;return null}function o(j){for(var k=new Map;j!==null;)j.key!==null?k.set(j.key,j):k.set(j.index,j),j=j.sibling;return k}function u(j,k){return j=Qi(j,k),j.index=0,j.sibling=null,j}function h(j,k,te){return j.index=te,t?(te=j.alternate,te!==null?(te=te.index,te<k?(j.flags|=67108866,k):te):(j.flags|=67108866,k)):(j.flags|=1048576,k)}function S(j){return t&&j.alternate===null&&(j.flags|=67108866),j}function A(j,k,te,ve){return k===null||k.tag!==6?(k=Lu(te,j.mode,ve),k.return=j,k):(k=u(k,te),k.return=j,k)}function G(j,k,te,ve){var it=te.type;return it===C?me(j,k,te.props.children,ve,te.key):k!==null&&(k.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===T&&yr(it)===k.type)?(k=u(k,te.props),uo(k,te),k.return=j,k):(k=Ml(te.type,te.key,te.props,null,j.mode,ve),uo(k,te),k.return=j,k)}function ne(j,k,te,ve){return k===null||k.tag!==4||k.stateNode.containerInfo!==te.containerInfo||k.stateNode.implementation!==te.implementation?(k=Ou(te,j.mode,ve),k.return=j,k):(k=u(k,te.children||[]),k.return=j,k)}function me(j,k,te,ve,it){return k===null||k.tag!==7?(k=gr(te,j.mode,ve,it),k.return=j,k):(k=u(k,te),k.return=j,k)}function Se(j,k,te){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Lu(""+k,j.mode,te),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case M:return te=Ml(k.type,k.key,k.props,null,j.mode,te),uo(te,k),te.return=j,te;case b:return k=Ou(k,j.mode,te),k.return=j,k;case T:return k=yr(k),Se(j,k,te)}if(K(k)||Q(k))return k=gr(k,j.mode,te,null),k.return=j,k;if(typeof k.then=="function")return Se(j,wl(k),te);if(k.$$typeof===U)return Se(j,Tl(j,k),te);Dl(j,k)}return null}function se(j,k,te,ve){var it=k!==null?k.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return it!==null?null:A(j,k,""+te,ve);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case M:return te.key===it?G(j,k,te,ve):null;case b:return te.key===it?ne(j,k,te,ve):null;case T:return te=yr(te),se(j,k,te,ve)}if(K(te)||Q(te))return it!==null?null:me(j,k,te,ve,null);if(typeof te.then=="function")return se(j,k,wl(te),ve);if(te.$$typeof===U)return se(j,k,Tl(j,te),ve);Dl(j,te)}return null}function ue(j,k,te,ve,it){if(typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint")return j=j.get(te)||null,A(k,j,""+ve,it);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case M:return j=j.get(ve.key===null?te:ve.key)||null,G(k,j,ve,it);case b:return j=j.get(ve.key===null?te:ve.key)||null,ne(k,j,ve,it);case T:return ve=yr(ve),ue(j,k,te,ve,it)}if(K(ve)||Q(ve))return j=j.get(te)||null,me(k,j,ve,it,null);if(typeof ve.then=="function")return ue(j,k,te,wl(ve),it);if(ve.$$typeof===U)return ue(j,k,te,Tl(k,ve),it);Dl(k,ve)}return null}function Ye(j,k,te,ve){for(var it=null,wt=null,$e=k,gt=k=0,Mt=null;$e!==null&&gt<te.length;gt++){$e.index>gt?(Mt=$e,$e=null):Mt=$e.sibling;var Dt=se(j,$e,te[gt],ve);if(Dt===null){$e===null&&($e=Mt);break}t&&$e&&Dt.alternate===null&&n(j,$e),k=h(Dt,k,gt),wt===null?it=Dt:wt.sibling=Dt,wt=Dt,$e=Mt}if(gt===te.length)return a(j,$e),Et&&Ji(j,gt),it;if($e===null){for(;gt<te.length;gt++)$e=Se(j,te[gt],ve),$e!==null&&(k=h($e,k,gt),wt===null?it=$e:wt.sibling=$e,wt=$e);return Et&&Ji(j,gt),it}for($e=o($e);gt<te.length;gt++)Mt=ue($e,j,gt,te[gt],ve),Mt!==null&&(t&&Mt.alternate!==null&&$e.delete(Mt.key===null?gt:Mt.key),k=h(Mt,k,gt),wt===null?it=Mt:wt.sibling=Mt,wt=Mt);return t&&$e.forEach(function(er){return n(j,er)}),Et&&Ji(j,gt),it}function at(j,k,te,ve){if(te==null)throw Error(r(151));for(var it=null,wt=null,$e=k,gt=k=0,Mt=null,Dt=te.next();$e!==null&&!Dt.done;gt++,Dt=te.next()){$e.index>gt?(Mt=$e,$e=null):Mt=$e.sibling;var er=se(j,$e,Dt.value,ve);if(er===null){$e===null&&($e=Mt);break}t&&$e&&er.alternate===null&&n(j,$e),k=h(er,k,gt),wt===null?it=er:wt.sibling=er,wt=er,$e=Mt}if(Dt.done)return a(j,$e),Et&&Ji(j,gt),it;if($e===null){for(;!Dt.done;gt++,Dt=te.next())Dt=Se(j,Dt.value,ve),Dt!==null&&(k=h(Dt,k,gt),wt===null?it=Dt:wt.sibling=Dt,wt=Dt);return Et&&Ji(j,gt),it}for($e=o($e);!Dt.done;gt++,Dt=te.next())Dt=ue($e,j,gt,Dt.value,ve),Dt!==null&&(t&&Dt.alternate!==null&&$e.delete(Dt.key===null?gt:Dt.key),k=h(Dt,k,gt),wt===null?it=Dt:wt.sibling=Dt,wt=Dt);return t&&$e.forEach(function(gy){return n(j,gy)}),Et&&Ji(j,gt),it}function Vt(j,k,te,ve){if(typeof te=="object"&&te!==null&&te.type===C&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case M:e:{for(var it=te.key;k!==null;){if(k.key===it){if(it=te.type,it===C){if(k.tag===7){a(j,k.sibling),ve=u(k,te.props.children),ve.return=j,j=ve;break e}}else if(k.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===T&&yr(it)===k.type){a(j,k.sibling),ve=u(k,te.props),uo(ve,te),ve.return=j,j=ve;break e}a(j,k);break}else n(j,k);k=k.sibling}te.type===C?(ve=gr(te.props.children,j.mode,ve,te.key),ve.return=j,j=ve):(ve=Ml(te.type,te.key,te.props,null,j.mode,ve),uo(ve,te),ve.return=j,j=ve)}return S(j);case b:e:{for(it=te.key;k!==null;){if(k.key===it)if(k.tag===4&&k.stateNode.containerInfo===te.containerInfo&&k.stateNode.implementation===te.implementation){a(j,k.sibling),ve=u(k,te.children||[]),ve.return=j,j=ve;break e}else{a(j,k);break}else n(j,k);k=k.sibling}ve=Ou(te,j.mode,ve),ve.return=j,j=ve}return S(j);case T:return te=yr(te),Vt(j,k,te,ve)}if(K(te))return Ye(j,k,te,ve);if(Q(te)){if(it=Q(te),typeof it!="function")throw Error(r(150));return te=it.call(te),at(j,k,te,ve)}if(typeof te.then=="function")return Vt(j,k,wl(te),ve);if(te.$$typeof===U)return Vt(j,k,Tl(j,te),ve);Dl(j,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,k!==null&&k.tag===6?(a(j,k.sibling),ve=u(k,te),ve.return=j,j=ve):(a(j,k),ve=Lu(te,j.mode,ve),ve.return=j,j=ve),S(j)):a(j,k)}return function(j,k,te,ve){try{co=0;var it=Vt(j,k,te,ve);return rs=null,it}catch($e){if($e===as||$e===Rl)throw $e;var wt=Kn(29,$e,null,j.mode);return wt.lanes=ve,wt.return=j,wt}}}var Er=hm(!0),dm=hm(!1),Fa=!1;function qu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Lt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=yl(t),Kp(t,null,a),n}return Sl(t,o,n,a),yl(t)}function fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Hr(t,a)}}function ju(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=S:h=h.next=S,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Zu=!1;function ho(){if(Zu){var t=is;if(t!==null)throw t}}function po(t,n,a,o){Zu=!1;var u=t.updateQueue;Fa=!1;var h=u.firstBaseUpdate,S=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var G=A,ne=G.next;G.next=null,S===null?h=ne:S.next=ne,S=G;var me=t.alternate;me!==null&&(me=me.updateQueue,A=me.lastBaseUpdate,A!==S&&(A===null?me.firstBaseUpdate=ne:A.next=ne,me.lastBaseUpdate=G))}if(h!==null){var Se=u.baseState;S=0,me=ne=G=null,A=h;do{var se=A.lane&-536870913,ue=se!==A.lane;if(ue?(yt&se)===se:(o&se)===se){se!==0&&se===ns&&(Zu=!0),me!==null&&(me=me.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Ye=t,at=A;se=n;var Vt=a;switch(at.tag){case 1:if(Ye=at.payload,typeof Ye=="function"){Se=Ye.call(Vt,Se,se);break e}Se=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=at.payload,se=typeof Ye=="function"?Ye.call(Vt,Se,se):Ye,se==null)break e;Se=g({},Se,se);break e;case 2:Fa=!0}}se=A.callback,se!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=u.callbacks,ue===null?u.callbacks=[se]:ue.push(se))}else ue={lane:se,tag:A.tag,payload:A.payload,callback:A.callback,next:null},me===null?(ne=me=ue,G=Se):me=me.next=ue,S|=se;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;ue=A,A=ue.next,ue.next=null,u.lastBaseUpdate=ue,u.shared.pending=null}}while(!0);me===null&&(G=Se),u.baseState=G,u.firstBaseUpdate=ne,u.lastBaseUpdate=me,h===null&&(u.shared.lanes=0),Xa|=S,t.lanes=S,t.memoizedState=Se}}function pm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function mm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)pm(a[t],n)}var ss=P(null),Ul=P(0);function gm(t,n){t=ca,xe(Ul,t),xe(ss,n),ca=t|n.baseLanes}function Ku(){xe(Ul,ca),xe(ss,ss.current)}function Qu(){ca=Ul.current,Y(ss),Y(Ul)}var Qn=P(null),ui=null;function Ha(t){var n=t.alternate;xe(tn,tn.current&1),xe(Qn,t),ui===null&&(n===null||ss.current!==null||n.memoizedState!==null)&&(ui=t)}function Ju(t){xe(tn,tn.current),xe(Qn,t),ui===null&&(ui=t)}function _m(t){t.tag===22?(xe(tn,tn.current),xe(Qn,t),ui===null&&(ui=t)):Ga()}function Ga(){xe(tn,tn.current),xe(Qn,Qn.current)}function Jn(t){Y(Qn),ui===t&&(ui=null),Y(tn)}var tn=P(0);function Nl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ta=0,dt=null,Ht=null,un=null,Ll=!1,os=!1,br=!1,Ol=0,mo=0,ls=null,sS=0;function $t(){throw Error(r(321))}function $u(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Zn(t[a],n[a]))return!1;return!0}function ef(t,n,a,o,u,h){return ta=h,dt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=t===null||t.memoizedState===null?eg:gf,br=!1,h=a(o,u),br=!1,os&&(h=xm(n,a,o,u)),vm(t),h}function vm(t){O.H=vo;var n=Ht!==null&&Ht.next!==null;if(ta=0,un=Ht=dt=null,Ll=!1,mo=0,ls=null,n)throw Error(r(300));t===null||fn||(t=t.dependencies,t!==null&&bl(t)&&(fn=!0))}function xm(t,n,a,o){dt=t;var u=0;do{if(os&&(ls=null),mo=0,os=!1,25<=u)throw Error(r(301));if(u+=1,un=Ht=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}O.H=tg,h=n(a,o)}while(os);return h}function oS(){var t=O.H,n=t.useState()[0];return n=typeof n.then=="function"?go(n):n,t=t.useState()[0],(Ht!==null?Ht.memoizedState:null)!==t&&(dt.flags|=1024),n}function tf(){var t=Ol!==0;return Ol=0,t}function nf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function af(t){if(Ll){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ll=!1}ta=0,un=Ht=dt=null,os=!1,mo=Ol=0,ls=null}function On(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?dt.memoizedState=un=t:un=un.next=t,un}function nn(){if(Ht===null){var t=dt.alternate;t=t!==null?t.memoizedState:null}else t=Ht.next;var n=un===null?dt.memoizedState:un.next;if(n!==null)un=n,Ht=t;else{if(t===null)throw dt.alternate===null?Error(r(467)):Error(r(310));Ht=t,t={memoizedState:Ht.memoizedState,baseState:Ht.baseState,baseQueue:Ht.baseQueue,queue:Ht.queue,next:null},un===null?dt.memoizedState=un=t:un=un.next=t}return un}function Pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function go(t){var n=mo;return mo+=1,ls===null&&(ls=[]),t=cm(ls,t,n),n=dt,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?eg:gf),t}function Il(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return go(t);if(t.$$typeof===U)return Mn(t)}throw Error(r(438,String(t)))}function rf(t){var n=null,a=dt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=dt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Pl(),dt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=re;return n.index++,a}function na(t,n){return typeof n=="function"?n(t):n}function Fl(t){var n=nn();return sf(n,Ht,t)}function sf(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,h=o.pending;if(h!==null){if(u!==null){var S=u.next;u.next=h.next,h.next=S}n.baseQueue=u=h,o.pending=null}if(h=t.baseState,u===null)t.memoizedState=h;else{n=u.next;var A=S=null,G=null,ne=n,me=!1;do{var Se=ne.lane&-536870913;if(Se!==ne.lane?(yt&Se)===Se:(ta&Se)===Se){var se=ne.revertLane;if(se===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),Se===ns&&(me=!0);else if((ta&se)===se){ne=ne.next,se===ns&&(me=!0);continue}else Se={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(A=G=Se,S=h):G=G.next=Se,dt.lanes|=se,Xa|=se;Se=ne.action,br&&a(h,Se),h=ne.hasEagerState?ne.eagerState:a(h,Se)}else se={lane:Se,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(A=G=se,S=h):G=G.next=se,dt.lanes|=Se,Xa|=Se;ne=ne.next}while(ne!==null&&ne!==n);if(G===null?S=h:G.next=A,!Zn(h,t.memoizedState)&&(fn=!0,me&&(a=is,a!==null)))throw a;t.memoizedState=h,t.baseState=S,t.baseQueue=G,o.lastRenderedState=h}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function of(t){var n=nn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do h=t(h,S.action),S=S.next;while(S!==u);Zn(h,n.memoizedState)||(fn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function Sm(t,n,a){var o=dt,u=nn(),h=Et;if(h){if(a===void 0)throw Error(r(407));a=a()}else a=n();var S=!Zn((Ht||u).memoizedState,a);if(S&&(u.memoizedState=a,fn=!0),u=u.queue,uf(Em.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||un!==null&&un.memoizedState.tag&1){if(o.flags|=2048,cs(9,{destroy:void 0},Mm.bind(null,o,u,a,n),null),Xt===null)throw Error(r(349));h||(ta&127)!==0||ym(o,n,a)}return a}function ym(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=dt.updateQueue,n===null?(n=Pl(),dt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Mm(t,n,a,o){n.value=a,n.getSnapshot=o,bm(n)&&Tm(t)}function Em(t,n,a){return a(function(){bm(n)&&Tm(t)})}function bm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Zn(t,a)}catch{return!0}}function Tm(t){var n=mr(t,2);n!==null&&Vn(n,t,2)}function lf(t){var n=On();if(typeof t=="function"){var a=t;if(t=a(),br){Fe(!0);try{a()}finally{Fe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:t},n}function Am(t,n,a,o){return t.baseState=a,sf(t,Ht,typeof o=="function"?o:na)}function lS(t,n,a,o,u){if(Hl(t))throw Error(r(485));if(t=n.action,t!==null){var h={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){h.listeners.push(S)}};O.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,Rm(n,h)):(h.next=a.next,n.pending=a.next=h)}}function Rm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var h=O.T,S={};O.T=S;try{var A=a(u,o),G=O.S;G!==null&&G(S,A),Cm(t,n,A)}catch(ne){cf(t,n,ne)}finally{h!==null&&S.types!==null&&(h.types=S.types),O.T=h}}else try{h=a(u,o),Cm(t,n,h)}catch(ne){cf(t,n,ne)}}function Cm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){wm(t,n,o)},function(o){return cf(t,n,o)}):wm(t,n,a)}function wm(t,n,a){n.status="fulfilled",n.value=a,Dm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Rm(t,a)))}function cf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Dm(n),n=n.next;while(n!==o)}t.action=null}function Dm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Um(t,n){return n}function Nm(t,n){if(Et){var a=Xt.formState;if(a!==null){e:{var o=dt;if(Et){if(Yt){t:{for(var u=Yt,h=ci;u.nodeType!==8;){if(!h){u=null;break t}if(u=fi(u.nextSibling),u===null){u=null;break t}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Yt=fi(u.nextSibling),o=u.data==="F!";break e}}Pa(o)}o=!1}o&&(n=a[0])}}return a=On(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Um,lastRenderedState:n},a.queue=o,a=Qm.bind(null,dt,o),o.dispatch=a,o=lf(!1),h=mf.bind(null,dt,!1,o.queue),o=On(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=lS.bind(null,dt,u,h,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Lm(t){var n=nn();return Om(n,Ht,t)}function Om(t,n,a){if(n=sf(t,n,Um)[0],t=Fl(na)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=go(n)}catch(S){throw S===as?Rl:S}else o=n;n=nn();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(dt.flags|=2048,cs(9,{destroy:void 0},cS.bind(null,u,a),null)),[o,h,t]}function cS(t,n){t.action=n}function Pm(t){var n=nn(),a=Ht;if(a!==null)return Om(n,a,t);nn(),n=n.memoizedState,a=nn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function cs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=dt.updateQueue,n===null&&(n=Pl(),dt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Im(){return nn().memoizedState}function Bl(t,n,a,o){var u=On();dt.flags|=t,u.memoizedState=cs(1|n,{destroy:void 0},a,o===void 0?null:o)}function zl(t,n,a,o){var u=nn();o=o===void 0?null:o;var h=u.memoizedState.inst;Ht!==null&&o!==null&&$u(o,Ht.memoizedState.deps)?u.memoizedState=cs(n,h,a,o):(dt.flags|=t,u.memoizedState=cs(1|n,h,a,o))}function Fm(t,n){Bl(8390656,8,t,n)}function uf(t,n){zl(2048,8,t,n)}function uS(t){dt.flags|=4;var n=dt.updateQueue;if(n===null)n=Pl(),dt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Bm(t){var n=nn().memoizedState;return uS({ref:n,nextImpl:t}),function(){if((Lt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function zm(t,n){return zl(4,2,t,n)}function Hm(t,n){return zl(4,4,t,n)}function Gm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Vm(t,n,a){a=a!=null?a.concat([t]):null,zl(4,4,Gm.bind(null,n,t),a)}function ff(){}function km(t,n){var a=nn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&$u(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Xm(t,n){var a=nn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&$u(n,o[1]))return o[0];if(o=t(),br){Fe(!0);try{t()}finally{Fe(!1)}}return a.memoizedState=[o,n],o}function hf(t,n,a){return a===void 0||(ta&1073741824)!==0&&(yt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Wg(),dt.lanes|=t,Xa|=t,a)}function Wm(t,n,a,o){return Zn(a,n)?a:ss.current!==null?(t=hf(t,a,o),Zn(t,n)||(fn=!0),t):(ta&42)===0||(ta&1073741824)!==0&&(yt&261930)===0?(fn=!0,t.memoizedState=a):(t=Wg(),dt.lanes|=t,Xa|=t,n)}function qm(t,n,a,o,u){var h=z.p;z.p=h!==0&&8>h?h:8;var S=O.T,A={};O.T=A,mf(t,!1,n,a);try{var G=u(),ne=O.S;if(ne!==null&&ne(A,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var me=rS(G,o);_o(t,n,me,ti(t))}else _o(t,n,o,ti(t))}catch(Se){_o(t,n,{then:function(){},status:"rejected",reason:Se},ti())}finally{z.p=h,S!==null&&A.types!==null&&(S.types=A.types),O.T=S}}function fS(){}function df(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=Ym(t).queue;qm(t,u,n,he,a===null?fS:function(){return jm(t),a(o)})}function Ym(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:he,baseState:he,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:he},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function jm(t){var n=Ym(t);n.next===null&&(n=t.alternate.memoizedState),_o(t,n.next.queue,{},ti())}function pf(){return Mn(Oo)}function Zm(){return nn().memoizedState}function Km(){return nn().memoizedState}function hS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ti();t=Ba(a);var o=za(n,t,a);o!==null&&(Vn(o,n,a),fo(o,n,a)),n={cache:Vu()},t.payload=n;return}n=n.return}}function dS(t,n,a){var o=ti();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hl(t)?Jm(n,a):(a=Uu(t,n,a,o),a!==null&&(Vn(a,t,o),$m(a,n,o)))}function Qm(t,n,a){var o=ti();_o(t,n,a,o)}function _o(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hl(t))Jm(n,u);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var S=n.lastRenderedState,A=h(S,a);if(u.hasEagerState=!0,u.eagerState=A,Zn(A,S))return Sl(t,n,u,0),Xt===null&&xl(),!1}catch{}if(a=Uu(t,n,u,o),a!==null)return Vn(a,t,o),$m(a,n,o),!0}return!1}function mf(t,n,a,o){if(o={lane:2,revertLane:Yf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Hl(t)){if(n)throw Error(r(479))}else n=Uu(t,a,o,2),n!==null&&Vn(n,t,2)}function Hl(t){var n=t.alternate;return t===dt||n!==null&&n===dt}function Jm(t,n){os=Ll=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function $m(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Hr(t,a)}}var vo={readContext:Mn,use:Il,useCallback:$t,useContext:$t,useEffect:$t,useImperativeHandle:$t,useLayoutEffect:$t,useInsertionEffect:$t,useMemo:$t,useReducer:$t,useRef:$t,useState:$t,useDebugValue:$t,useDeferredValue:$t,useTransition:$t,useSyncExternalStore:$t,useId:$t,useHostTransitionStatus:$t,useFormState:$t,useActionState:$t,useOptimistic:$t,useMemoCache:$t,useCacheRefresh:$t};vo.useEffectEvent=$t;var eg={readContext:Mn,use:Il,useCallback:function(t,n){return On().memoizedState=[t,n===void 0?null:n],t},useContext:Mn,useEffect:Fm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Bl(4194308,4,Gm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Bl(4194308,4,t,n)},useInsertionEffect:function(t,n){Bl(4,2,t,n)},useMemo:function(t,n){var a=On();n=n===void 0?null:n;var o=t();if(br){Fe(!0);try{t()}finally{Fe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=On();if(a!==void 0){var u=a(n);if(br){Fe(!0);try{a(n)}finally{Fe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=dS.bind(null,dt,t),[o.memoizedState,t]},useRef:function(t){var n=On();return t={current:t},n.memoizedState=t},useState:function(t){t=lf(t);var n=t.queue,a=Qm.bind(null,dt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ff,useDeferredValue:function(t,n){var a=On();return hf(a,t,n)},useTransition:function(){var t=lf(!1);return t=qm.bind(null,dt,t.queue,!0,!1),On().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=dt,u=On();if(Et){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xt===null)throw Error(r(349));(yt&127)!==0||ym(o,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,Fm(Em.bind(null,o,h,t),[t]),o.flags|=2048,cs(9,{destroy:void 0},Mm.bind(null,o,h,a,n),null),a},useId:function(){var t=On(),n=Xt.identifierPrefix;if(Et){var a=Li,o=Ni;a=(o&~(1<<32-Oe(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ol++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=sS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:pf,useFormState:Nm,useActionState:Nm,useOptimistic:function(t){var n=On();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=mf.bind(null,dt,!0,a),a.dispatch=n,[t,n]},useMemoCache:rf,useCacheRefresh:function(){return On().memoizedState=hS.bind(null,dt)},useEffectEvent:function(t){var n=On(),a={impl:t};return n.memoizedState=a,function(){if((Lt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},gf={readContext:Mn,use:Il,useCallback:km,useContext:Mn,useEffect:uf,useImperativeHandle:Vm,useInsertionEffect:zm,useLayoutEffect:Hm,useMemo:Xm,useReducer:Fl,useRef:Im,useState:function(){return Fl(na)},useDebugValue:ff,useDeferredValue:function(t,n){var a=nn();return Wm(a,Ht.memoizedState,t,n)},useTransition:function(){var t=Fl(na)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:go(t),n]},useSyncExternalStore:Sm,useId:Zm,useHostTransitionStatus:pf,useFormState:Lm,useActionState:Lm,useOptimistic:function(t,n){var a=nn();return Am(a,Ht,t,n)},useMemoCache:rf,useCacheRefresh:Km};gf.useEffectEvent=Bm;var tg={readContext:Mn,use:Il,useCallback:km,useContext:Mn,useEffect:uf,useImperativeHandle:Vm,useInsertionEffect:zm,useLayoutEffect:Hm,useMemo:Xm,useReducer:of,useRef:Im,useState:function(){return of(na)},useDebugValue:ff,useDeferredValue:function(t,n){var a=nn();return Ht===null?hf(a,t,n):Wm(a,Ht.memoizedState,t,n)},useTransition:function(){var t=of(na)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:go(t),n]},useSyncExternalStore:Sm,useId:Zm,useHostTransitionStatus:pf,useFormState:Pm,useActionState:Pm,useOptimistic:function(t,n){var a=nn();return Ht!==null?Am(a,Ht,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:rf,useCacheRefresh:Km};tg.useEffectEvent=Bm;function _f(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:g({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var vf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=ti(),u=Ba(o);u.payload=n,a!=null&&(u.callback=a),n=za(t,u,o),n!==null&&(Vn(n,t,o),fo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=ti(),u=Ba(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=za(t,u,o),n!==null&&(Vn(n,t,o),fo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ti(),o=Ba(a);o.tag=2,n!=null&&(o.callback=n),n=za(t,o,a),n!==null&&(Vn(n,t,a),fo(n,t,a))}};function ng(t,n,a,o,u,h,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,h,S):n.prototype&&n.prototype.isPureReactComponent?!io(a,o)||!io(u,h):!0}function ig(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&vf.enqueueReplaceState(n,n.state,null)}function Tr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=g({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function ag(t){vl(t)}function rg(t){console.error(t)}function sg(t){vl(t)}function Gl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function og(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function xf(t,n,a){return a=Ba(a),a.tag=3,a.payload={element:null},a.callback=function(){Gl(t,n)},a}function lg(t){return t=Ba(t),t.tag=3,t}function cg(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;t.payload=function(){return u(h)},t.callback=function(){og(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){og(n,a,o),typeof u!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function pS(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&ts(n,a,u,!0),a=Qn.current,a!==null){switch(a.tag){case 31:case 13:return ui===null?$l():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Xf(t,o,u)),!1;case 22:return a.flags|=65536,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Xf(t,o,u)),!1}throw Error(r(435,a.tag))}return Xf(t,o,u),$l(),!1}if(Et)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Fu&&(t=Error(r(422),{cause:o}),so(si(t,a)))):(o!==Fu&&(n=Error(r(423),{cause:o}),so(si(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=si(o,a),u=xf(t.stateNode,o,u),ju(t,u),en!==4&&(en=2)),!1;var h=Error(r(520),{cause:o});if(h=si(h,a),Ao===null?Ao=[h]:Ao.push(h),en!==4&&(en=2),n===null)return!0;o=si(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=xf(a.stateNode,o,t),ju(a,t),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Wa===null||!Wa.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=lg(u),cg(u,t,a,o),ju(a,u),!1}a=a.return}while(a!==null);return!1}var Sf=Error(r(461)),fn=!1;function En(t,n,a,o){n.child=t===null?dm(n,null,a,o):Er(n,t.child,a,o)}function ug(t,n,a,o,u){a=a.render;var h=n.ref;if("ref"in o){var S={};for(var A in o)A!=="ref"&&(S[A]=o[A])}else S=o;return xr(n),o=ef(t,n,a,S,h,u),A=tf(),t!==null&&!fn?(nf(t,n,u),ia(t,n,u)):(Et&&A&&Pu(n),n.flags|=1,En(t,n,o,u),n.child)}function fg(t,n,a,o,u){if(t===null){var h=a.type;return typeof h=="function"&&!Nu(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,hg(t,n,h,o,u)):(t=Ml(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(h=t.child,!Cf(t,u)){var S=h.memoizedProps;if(a=a.compare,a=a!==null?a:io,a(S,o)&&t.ref===n.ref)return ia(t,n,u)}return n.flags|=1,t=Qi(h,o),t.ref=n.ref,t.return=n,n.child=t}function hg(t,n,a,o,u){if(t!==null){var h=t.memoizedProps;if(io(h,o)&&t.ref===n.ref)if(fn=!1,n.pendingProps=o=h,Cf(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ia(t,n,u)}return yf(t,n,a,o,u)}function dg(t,n,a,o){var u=o.children,h=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~h}else o=0,n.child=null;return pg(t,n,h,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Al(n,h!==null?h.cachePool:null),h!==null?gm(n,h):Ku(),_m(n);else return o=n.lanes=536870912,pg(t,n,h!==null?h.baseLanes|a:a,a,o)}else h!==null?(Al(n,h.cachePool),gm(n,h),Ga(),n.memoizedState=null):(t!==null&&Al(n,null),Ku(),Ga());return En(t,n,u,a),n.child}function xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function pg(t,n,a,o,u){var h=Xu();return h=h===null?null:{parent:cn._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},t!==null&&Al(n,null),Ku(),_m(n),t!==null&&ts(t,n,o,!0),n.childLanes=u,null}function Vl(t,n){return n=Xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function mg(t,n,a){return Er(n,t.child,null,a),t=Vl(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function mS(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Et){if(o.mode==="hidden")return t=Vl(n,o),n.lanes=536870912,xo(null,t);if(Ju(n),(t=Yt)?(t=R0(t,ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Jp(t),a.return=n,n.child=a,yn=n,Yt=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return Vl(n,o)}var h=t.memoizedState;if(h!==null){var S=h.dehydrated;if(Ju(n),u)if(n.flags&256)n.flags&=-257,n=mg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||ts(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(o=Xt,o!==null&&(S=ol(o,a),S!==0&&S!==h.retryLane))throw h.retryLane=S,mr(t,S),Vn(o,t,S),Sf;$l(),n=mg(t,n,a)}else t=h.treeContext,Yt=fi(S.nextSibling),yn=n,Et=!0,Oa=null,ci=!1,t!==null&&tm(n,t),n=Vl(n,o),n.flags|=4096;return n}return t=Qi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function kl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function yf(t,n,a,o,u){return xr(n),a=ef(t,n,a,o,void 0,u),o=tf(),t!==null&&!fn?(nf(t,n,u),ia(t,n,u)):(Et&&o&&Pu(n),n.flags|=1,En(t,n,a,u),n.child)}function gg(t,n,a,o,u,h){return xr(n),n.updateQueue=null,a=xm(n,o,a,u),vm(t),o=tf(),t!==null&&!fn?(nf(t,n,h),ia(t,n,h)):(Et&&o&&Pu(n),n.flags|=1,En(t,n,a,h),n.child)}function _g(t,n,a,o,u){if(xr(n),n.stateNode===null){var h=Qr,S=a.contextType;typeof S=="object"&&S!==null&&(h=Mn(S)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=vf,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},qu(n),S=a.contextType,h.context=typeof S=="object"&&S!==null?Mn(S):Qr,h.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(_f(n,a,S,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(S=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),S!==h.state&&vf.enqueueReplaceState(h,h.state,null),po(n,o,h,u),ho(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){h=n.stateNode;var A=n.memoizedProps,G=Tr(a,A);h.props=G;var ne=h.context,me=a.contextType;S=Qr,typeof me=="object"&&me!==null&&(S=Mn(me));var Se=a.getDerivedStateFromProps;me=typeof Se=="function"||typeof h.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,me||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(A||ne!==S)&&ig(n,h,o,S),Fa=!1;var se=n.memoizedState;h.state=se,po(n,o,h,u),ho(),ne=n.memoizedState,A||se!==ne||Fa?(typeof Se=="function"&&(_f(n,a,Se,o),ne=n.memoizedState),(G=Fa||ng(n,a,G,o,se,ne,S))?(me||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ne),h.props=o,h.state=ne,h.context=S,o=G):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,Yu(t,n),S=n.memoizedProps,me=Tr(a,S),h.props=me,Se=n.pendingProps,se=h.context,ne=a.contextType,G=Qr,typeof ne=="object"&&ne!==null&&(G=Mn(ne)),A=a.getDerivedStateFromProps,(ne=typeof A=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(S!==Se||se!==G)&&ig(n,h,o,G),Fa=!1,se=n.memoizedState,h.state=se,po(n,o,h,u),ho();var ue=n.memoizedState;S!==Se||se!==ue||Fa||t!==null&&t.dependencies!==null&&bl(t.dependencies)?(typeof A=="function"&&(_f(n,a,A,o),ue=n.memoizedState),(me=Fa||ng(n,a,me,o,se,ue,G)||t!==null&&t.dependencies!==null&&bl(t.dependencies))?(ne||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,ue,G),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,ue,G)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ue),h.props=o,h.state=ue,h.context=G,o=me):(typeof h.componentDidUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),o=!1)}return h=o,kl(t,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,t!==null&&o?(n.child=Er(n,t.child,null,u),n.child=Er(n,null,a,u)):En(t,n,a,u),n.memoizedState=h.state,t=n.child):t=ia(t,n,u),t}function vg(t,n,a,o){return _r(),n.flags|=256,En(t,n,a,o),n.child}var Mf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ef(t){return{baseLanes:t,cachePool:om()}}function bf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function xg(t,n,a){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,S;if((S=h)||(S=t!==null&&t.memoizedState===null?!1:(tn.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(Et){if(u?Ha(n):Ga(),(t=Yt)?(t=R0(t,ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Jp(t),a.return=n,n.child=a,yn=n,Yt=null)):t=null,t===null)throw Pa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Ga(),u=n.mode,A=Xl({mode:"hidden",children:A},u),o=gr(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=Ef(a),o.childLanes=bf(t,S,a),n.memoizedState=Mf,xo(null,o)):(Ha(n),Tf(n,A))}var G=t.memoizedState;if(G!==null&&(A=G.dehydrated,A!==null)){if(h)n.flags&256?(Ha(n),n.flags&=-257,n=Af(t,n,a)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,n=null):(Ga(),A=o.fallback,u=n.mode,o=Xl({mode:"visible",children:o.children},u),A=gr(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,Er(n,t.child,null,a),o=n.child,o.memoizedState=Ef(a),o.childLanes=bf(t,S,a),n.memoizedState=Mf,n=xo(null,o));else if(Ha(n),sh(A)){if(S=A.nextSibling&&A.nextSibling.dataset,S)var ne=S.dgst;S=ne,o=Error(r(419)),o.stack="",o.digest=S,so({value:o,source:null,stack:null}),n=Af(t,n,a)}else if(fn||ts(t,n,a,!1),S=(a&t.childLanes)!==0,fn||S){if(S=Xt,S!==null&&(o=ol(S,a),o!==0&&o!==G.retryLane))throw G.retryLane=o,mr(t,o),Vn(S,t,o),Sf;rh(A)||$l(),n=Af(t,n,a)}else rh(A)?(n.flags|=192,n.child=t.child,n=null):(t=G.treeContext,Yt=fi(A.nextSibling),yn=n,Et=!0,Oa=null,ci=!1,t!==null&&tm(n,t),n=Tf(n,o.children),n.flags|=4096);return n}return u?(Ga(),A=o.fallback,u=n.mode,G=t.child,ne=G.sibling,o=Qi(G,{mode:"hidden",children:o.children}),o.subtreeFlags=G.subtreeFlags&65011712,ne!==null?A=Qi(ne,A):(A=gr(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,xo(null,o),o=n.child,A=t.child.memoizedState,A===null?A=Ef(a):(u=A.cachePool,u!==null?(G=cn._currentValue,u=u.parent!==G?{parent:G,pool:G}:u):u=om(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=bf(t,S,a),n.memoizedState=Mf,xo(t.child,o)):(Ha(n),a=t.child,t=a.sibling,a=Qi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function Tf(t,n){return n=Xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xl(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function Af(t,n,a){return Er(n,t.child,null,a),t=Tf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Sg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Hu(t.return,n,a)}function Rf(t,n,a,o,u,h){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:h}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=h)}function yg(t,n,a){var o=n.pendingProps,u=o.revealOrder,h=o.tail;o=o.children;var S=tn.current,A=(S&2)!==0;if(A?(S=S&1|2,n.flags|=128):S&=1,xe(tn,S),En(t,n,o,a),o=Et?ro:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sg(t,a,n);else if(t.tag===19)Sg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Nl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Rf(n,!1,u,a,h,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Nl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Rf(n,!0,a,null,h,o);break;case"together":Rf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ia(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Xa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ts(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Qi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Qi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Cf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&bl(t)))}function gS(t,n,a){switch(n.tag){case 3:Ee(n,n.stateNode.containerInfo),Ia(n,cn,t.memoizedState.cache),_r();break;case 27:case 5:Pe(n);break;case 4:Ee(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ju(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ha(n),n.flags|=128,null):(a&n.child.childLanes)!==0?xg(t,n,a):(Ha(n),t=ia(t,n,a),t!==null?t.sibling:null);Ha(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(ts(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return yg(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),xe(tn,tn.current),o)break;return null;case 22:return n.lanes=0,dg(t,n,a,n.pendingProps);case 24:Ia(n,cn,t.memoizedState.cache)}return ia(t,n,a)}function Mg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!Cf(t,a)&&(n.flags&128)===0)return fn=!1,gS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,Et&&(n.flags&1048576)!==0&&em(n,ro,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=yr(n.elementType),n.type=t,typeof t=="function")Nu(t)?(o=Tr(t,o),n.tag=1,n=_g(null,n,t,o,a)):(n.tag=0,n=yf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===D){n.tag=11,n=ug(null,n,t,o,a);break e}else if(u===I){n.tag=14,n=fg(null,n,t,o,a);break e}}throw n=fe(t)||t,Error(r(306,n,""))}}return n;case 0:return yf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Tr(o,n.pendingProps),_g(t,n,o,u,a);case 3:e:{if(Ee(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,Yu(t,n),po(n,o,null,a);var S=n.memoizedState;if(o=S.cache,Ia(n,cn,o),o!==h.cache&&Gu(n,[cn],a,!0),ho(),o=S.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=vg(t,n,o,a);break e}else if(o!==u){u=si(Error(r(424)),n),so(u),n=vg(t,n,o,a);break e}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Yt=fi(t.firstChild),yn=n,Et=!0,Oa=null,ci=!0,a=dm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(_r(),o===u){n=ia(t,n,a);break e}En(t,n,o,a)}n=n.child}return n;case 26:return kl(t,n),t===null?(a=L0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Et||(a=n.type,t=n.pendingProps,o=sc(Z.current).createElement(a),o[sn]=n,o[pn]=t,bn(o,a,t),X(o),n.stateNode=o):n.memoizedState=L0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Pe(n),t===null&&Et&&(o=n.stateNode=D0(n.type,n.pendingProps,Z.current),yn=n,ci=!0,u=Yt,Za(n.type)?(oh=u,Yt=fi(o.firstChild)):Yt=u),En(t,n,n.pendingProps.children,a),kl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Et&&((u=o=Yt)&&(o=qS(o,n.type,n.pendingProps,ci),o!==null?(n.stateNode=o,yn=n,Yt=fi(o.firstChild),ci=!1,u=!0):u=!1),u||Pa(n)),Pe(n),u=n.type,h=n.pendingProps,S=t!==null?t.memoizedProps:null,o=h.children,nh(u,h)?o=null:S!==null&&nh(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=ef(t,n,oS,null,null,a),Oo._currentValue=u),kl(t,n),En(t,n,o,a),n.child;case 6:return t===null&&Et&&((t=a=Yt)&&(a=YS(a,n.pendingProps,ci),a!==null?(n.stateNode=a,yn=n,Yt=null,t=!0):t=!1),t||Pa(n)),null;case 13:return xg(t,n,a);case 4:return Ee(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Er(n,null,o,a):En(t,n,o,a),n.child;case 11:return ug(t,n,n.type,n.pendingProps,a);case 7:return En(t,n,n.pendingProps,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Ia(n,n.type,o.value),En(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,xr(n),u=Mn(u),o=o(u),n.flags|=1,En(t,n,o,a),n.child;case 14:return fg(t,n,n.type,n.pendingProps,a);case 15:return hg(t,n,n.type,n.pendingProps,a);case 19:return yg(t,n,a);case 31:return mS(t,n,a);case 22:return dg(t,n,a,n.pendingProps);case 24:return xr(n),o=Mn(cn),t===null?(u=Xu(),u===null&&(u=Xt,h=Vu(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:o,cache:u},qu(n),Ia(n,cn,u)):((t.lanes&a)!==0&&(Yu(t,n),po(n,null,null,a),ho()),u=t.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,cn,o)):(o=h.cache,Ia(n,cn,o),o!==u.cache&&Gu(n,[cn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function aa(t){t.flags|=4}function wf(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Zg())t.flags|=8192;else throw Mr=Cl,Wu}else t.flags&=-16777217}function Eg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!B0(n))if(Zg())t.flags|=8192;else throw Mr=Cl,Wu}function Wl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?It():536870912,t.lanes|=n,ds|=n)}function So(t,n){if(!Et)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function jt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function _S(t,n,a){var o=n.pendingProps;switch(Iu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(n),null;case 1:return jt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ea(cn),He(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(es(n)?aa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Bu())),jt(n),null;case 26:var u=n.type,h=n.memoizedState;return t===null?(aa(n),h!==null?(jt(n),Eg(n,h)):(jt(n),wf(n,u,null,o,a))):h?h!==t.memoizedState?(aa(n),jt(n),Eg(n,h)):(jt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&aa(n),jt(n),wf(n,u,t,o,a)),null;case 27:if(Xe(n),a=Z.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return jt(n),null}t=Ce.current,es(n)?nm(n):(t=D0(u,o,a),n.stateNode=t,aa(n))}return jt(n),null;case 5:if(Xe(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return jt(n),null}if(h=Ce.current,es(n))nm(n);else{var S=sc(Z.current);switch(h){case 1:h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=S.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}h[sn]=n,h[pn]=o;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)h.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=h;e:switch(bn(h,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&aa(n)}}return jt(n),wf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=Z.current,es(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=yn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[sn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||x0(t.nodeValue,a)),t||Pa(n,!0)}else t=sc(t).createTextNode(o),t[sn]=n,n.stateNode=t}return jt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=es(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[sn]=n}else _r(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;jt(n),t=!1}else a=Bu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return jt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=es(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[sn]=n}else _r(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;jt(n),u=!1}else u=Bu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Wl(n,n.updateQueue),jt(n),null);case 4:return He(),t===null&&Qf(n.stateNode.containerInfo),jt(n),null;case 10:return ea(n.type),jt(n),null;case 19:if(Y(tn),o=n.memoizedState,o===null)return jt(n),null;if(u=(n.flags&128)!==0,h=o.rendering,h===null)if(u)So(o,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=Nl(t),h!==null){for(n.flags|=128,So(o,!1),t=h.updateQueue,n.updateQueue=t,Wl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Qp(a,t),a=a.sibling;return xe(tn,tn.current&1|2),Et&&Ji(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&E()>Kl&&(n.flags|=128,u=!0,So(o,!1),n.lanes=4194304)}else{if(!u)if(t=Nl(h),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Wl(n,t),So(o,!0),o.tail===null&&o.tailMode==="hidden"&&!h.alternate&&!Et)return jt(n),null}else 2*E()-o.renderingStartTime>Kl&&a!==536870912&&(n.flags|=128,u=!0,So(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(t=o.last,t!==null?t.sibling=h:n.child=h,o.last=h)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=E(),t.sibling=null,a=tn.current,xe(tn,u?a&1|2:a&1),Et&&Ji(n,o.treeForkCount),t):(jt(n),null);case 22:case 23:return Jn(n),Qu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(jt(n),n.subtreeFlags&6&&(n.flags|=8192)):jt(n),a=n.updateQueue,a!==null&&Wl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Y(Sr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ea(cn),jt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function vS(t,n){switch(Iu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ea(cn),He(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Xe(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(r(340));_r()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));_r()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Y(tn),null;case 4:return He(),null;case 10:return ea(n.type),null;case 22:case 23:return Jn(n),Qu(),t!==null&&Y(Sr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ea(cn),null;case 25:return null;default:return null}}function bg(t,n){switch(Iu(n),n.tag){case 3:ea(cn),He();break;case 26:case 27:case 5:Xe(n);break;case 4:He();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Y(tn);break;case 10:ea(n.type);break;case 22:case 23:Jn(n),Qu(),t!==null&&Y(Sr);break;case 24:ea(cn)}}function yo(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var h=a.create,S=a.inst;o=h(),S.destroy=o}a=a.next}while(a!==u)}}catch(A){Bt(n,n.return,A)}}function Va(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&t)===t){var S=o.inst,A=S.destroy;if(A!==void 0){S.destroy=void 0,u=n;var G=a,ne=A;try{ne()}catch(me){Bt(u,G,me)}}}o=o.next}while(o!==h)}}catch(me){Bt(n,n.return,me)}}function Tg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{mm(n,a)}catch(o){Bt(t,t.return,o)}}}function Ag(t,n,a){a.props=Tr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Bt(t,n,o)}}function Mo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Bt(t,n,u)}}function Oi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Bt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Bt(t,n,u)}else a.current=null}function Rg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Bt(t,t.return,u)}}function Df(t,n,a){try{var o=t.stateNode;HS(o,t.type,a,n),o[pn]=n}catch(u){Bt(t,t.return,u)}}function Cg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function Uf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Cg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi));else if(o!==4&&(o===27&&Za(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Nf(t,n,a),t=t.sibling;t!==null;)Nf(t,n,a),t=t.sibling}function ql(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Za(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(ql(t,n,a),t=t.sibling;t!==null;)ql(t,n,a),t=t.sibling}function wg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);bn(n,o,a),n[sn]=t,n[pn]=a}catch(h){Bt(t,t.return,h)}}var ra=!1,hn=!1,Lf=!1,Dg=typeof WeakSet=="function"?WeakSet:Set,xn=null;function xS(t,n){if(t=t.containerInfo,eh=dc,t=Vp(t),Tu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,h=o.focusNode;o=o.focusOffset;try{a.nodeType,h.nodeType}catch{a=null;break e}var S=0,A=-1,G=-1,ne=0,me=0,Se=t,se=null;t:for(;;){for(var ue;Se!==a||u!==0&&Se.nodeType!==3||(A=S+u),Se!==h||o!==0&&Se.nodeType!==3||(G=S+o),Se.nodeType===3&&(S+=Se.nodeValue.length),(ue=Se.firstChild)!==null;)se=Se,Se=ue;for(;;){if(Se===t)break t;if(se===a&&++ne===u&&(A=S),se===h&&++me===o&&(G=S),(ue=Se.nextSibling)!==null)break;Se=se,se=Se.parentNode}Se=ue}a=A===-1||G===-1?null:{start:A,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(th={focusedElem:t,selectionRange:a},dc=!1,xn=n;xn!==null;)if(n=xn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,xn=t;else for(;xn!==null;){switch(n=xn,h=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&h!==null){t=void 0,a=n,u=h.memoizedProps,h=h.memoizedState,o=a.stateNode;try{var Ye=Tr(a.type,u);t=o.getSnapshotBeforeUpdate(Ye,h),o.__reactInternalSnapshotBeforeUpdate=t}catch(at){Bt(a,a.return,at)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)ah(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":ah(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,xn=t;break}xn=n.return}}function Ug(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),o&4&&yo(5,a);break;case 1:if(oa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){Bt(a,a.return,S)}else{var u=Tr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Bt(a,a.return,S)}}o&64&&Tg(a),o&512&&Mo(a,a.return);break;case 3:if(oa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{mm(t,n)}catch(S){Bt(a,a.return,S)}}break;case 27:n===null&&o&4&&wg(a);case 26:case 5:oa(t,a),n===null&&o&4&&Rg(a),o&512&&Mo(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),o&4&&Og(t,a);break;case 13:oa(t,a),o&4&&Pg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=CS.bind(null,a),jS(t,a))));break;case 22:if(o=a.memoizedState!==null||ra,!o){n=n!==null&&n.memoizedState!==null||hn,u=ra;var h=hn;ra=o,(hn=n)&&!h?la(t,a,(a.subtreeFlags&8772)!==0):oa(t,a),ra=u,hn=h}break;case 30:break;default:oa(t,a)}}function Ng(t){var n=t.alternate;n!==null&&(t.alternate=null,Ng(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Zs(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,Bn=!1;function sa(t,n,a){for(a=a.child;a!==null;)Lg(t,n,a),a=a.sibling}function Lg(t,n,a){if(be&&typeof be.onCommitFiberUnmount=="function")try{be.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:hn||Oi(a,n),sa(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:hn||Oi(a,n);var o=Qt,u=Bn;Za(a.type)&&(Qt=a.stateNode,Bn=!1),sa(t,n,a),Uo(a.stateNode),Qt=o,Bn=u;break;case 5:hn||Oi(a,n);case 6:if(o=Qt,u=Bn,Qt=null,sa(t,n,a),Qt=o,Bn=u,Qt!==null)if(Bn)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(a.stateNode)}catch(h){Bt(a,n,h)}else try{Qt.removeChild(a.stateNode)}catch(h){Bt(a,n,h)}break;case 18:Qt!==null&&(Bn?(t=Qt,T0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ys(t)):T0(Qt,a.stateNode));break;case 4:o=Qt,u=Bn,Qt=a.stateNode.containerInfo,Bn=!0,sa(t,n,a),Qt=o,Bn=u;break;case 0:case 11:case 14:case 15:Va(2,a,n),hn||Va(4,a,n),sa(t,n,a);break;case 1:hn||(Oi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Ag(a,n,o)),sa(t,n,a);break;case 21:sa(t,n,a);break;case 22:hn=(o=hn)||a.memoizedState!==null,sa(t,n,a),hn=o;break;default:sa(t,n,a)}}function Og(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ys(t)}catch(a){Bt(n,n.return,a)}}}function Pg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ys(t)}catch(a){Bt(n,n.return,a)}}function SS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Dg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Dg),n;default:throw Error(r(435,t.tag))}}function Yl(t,n){var a=SS(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=wS.bind(null,t,o);o.then(u,u)}})}function zn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],h=t,S=n,A=S;e:for(;A!==null;){switch(A.tag){case 27:if(Za(A.type)){Qt=A.stateNode,Bn=!1;break e}break;case 5:Qt=A.stateNode,Bn=!1;break e;case 3:case 4:Qt=A.stateNode.containerInfo,Bn=!0;break e}A=A.return}if(Qt===null)throw Error(r(160));Lg(h,S,u),Qt=null,Bn=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ig(n,t),n=n.sibling}var Mi=null;function Ig(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:zn(n,t),Hn(t),o&4&&(Va(3,t,t.return),yo(3,t),Va(5,t,t.return));break;case 1:zn(n,t),Hn(t),o&512&&(hn||a===null||Oi(a,a.return)),o&64&&ra&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Mi;if(zn(n,t),Hn(t),o&512&&(hn||a===null||Oi(a,a.return)),o&4){var h=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":h=u.getElementsByTagName("title")[0],(!h||h[ur]||h[sn]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(o),u.head.insertBefore(h,u.querySelector("head > title"))),bn(h,o,a),h[sn]=t,X(h),o=h;break e;case"link":var S=I0("link","href",u).get(o+(a.href||""));if(S){for(var A=0;A<S.length;A++)if(h=S[A],h.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&h.getAttribute("rel")===(a.rel==null?null:a.rel)&&h.getAttribute("title")===(a.title==null?null:a.title)&&h.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(A,1);break t}}h=u.createElement(o),bn(h,o,a),u.head.appendChild(h);break;case"meta":if(S=I0("meta","content",u).get(o+(a.content||""))){for(A=0;A<S.length;A++)if(h=S[A],h.getAttribute("content")===(a.content==null?null:""+a.content)&&h.getAttribute("name")===(a.name==null?null:a.name)&&h.getAttribute("property")===(a.property==null?null:a.property)&&h.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&h.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(A,1);break t}}h=u.createElement(o),bn(h,o,a),u.head.appendChild(h);break;default:throw Error(r(468,o))}h[sn]=t,X(h),o=h}t.stateNode=o}else F0(u,t.type,t.stateNode);else t.stateNode=P0(u,o,t.memoizedProps);else h!==o?(h===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):h.count--,o===null?F0(u,t.type,t.stateNode):P0(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Df(t,t.memoizedProps,a.memoizedProps)}break;case 27:zn(n,t),Hn(t),o&512&&(hn||a===null||Oi(a,a.return)),a!==null&&o&4&&Df(t,t.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,t),Hn(t),o&512&&(hn||a===null||Oi(a,a.return)),t.flags&32){u=t.stateNode;try{Ln(u,"")}catch(Ye){Bt(t,t.return,Ye)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Df(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Lf=!0);break;case 6:if(zn(n,t),Hn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Ye){Bt(t,t.return,Ye)}}break;case 3:if(cc=null,u=Mi,Mi=oc(n.containerInfo),zn(n,t),Mi=u,Hn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{ys(n.containerInfo)}catch(Ye){Bt(t,t.return,Ye)}Lf&&(Lf=!1,Fg(t));break;case 4:o=Mi,Mi=oc(t.stateNode.containerInfo),zn(n,t),Hn(t),Mi=o;break;case 12:zn(n,t),Hn(t);break;case 31:zn(n,t),Hn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 13:zn(n,t),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Zl=E()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 22:u=t.memoizedState!==null;var G=a!==null&&a.memoizedState!==null,ne=ra,me=hn;if(ra=ne||u,hn=me||G,zn(n,t),hn=me,ra=ne,Hn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||G||ra||hn||Ar(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){G=a=n;try{if(h=G.stateNode,u)S=h.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{A=G.stateNode;var Se=G.memoizedProps.style,se=Se!=null&&Se.hasOwnProperty("display")?Se.display:null;A.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(Ye){Bt(G,G.return,Ye)}}}else if(n.tag===6){if(a===null){G=n;try{G.stateNode.nodeValue=u?"":G.memoizedProps}catch(Ye){Bt(G,G.return,Ye)}}}else if(n.tag===18){if(a===null){G=n;try{var ue=G.stateNode;u?A0(ue,!0):A0(G.stateNode,!1)}catch(Ye){Bt(G,G.return,Ye)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Yl(t,a))));break;case 19:zn(n,t),Hn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 30:break;case 21:break;default:zn(n,t),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Cg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,h=Uf(t);ql(t,h,u);break;case 5:var S=a.stateNode;a.flags&32&&(Ln(S,""),a.flags&=-33);var A=Uf(t);ql(t,A,S);break;case 3:case 4:var G=a.stateNode.containerInfo,ne=Uf(t);Nf(t,ne,G);break;default:throw Error(r(161))}}catch(me){Bt(t,t.return,me)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Fg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Fg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ug(t,n.alternate,n),n=n.sibling}function Ar(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Va(4,n,n.return),Ar(n);break;case 1:Oi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Ag(n,n.return,a),Ar(n);break;case 27:Uo(n.stateNode);case 26:case 5:Oi(n,n.return),Ar(n);break;case 22:n.memoizedState===null&&Ar(n);break;case 30:Ar(n);break;default:Ar(n)}t=t.sibling}}function la(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,h=n,S=h.flags;switch(h.tag){case 0:case 11:case 15:la(u,h,a),yo(4,h);break;case 1:if(la(u,h,a),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ne){Bt(o,o.return,ne)}if(o=h,u=o.updateQueue,u!==null){var A=o.stateNode;try{var G=u.shared.hiddenCallbacks;if(G!==null)for(u.shared.hiddenCallbacks=null,u=0;u<G.length;u++)pm(G[u],A)}catch(ne){Bt(o,o.return,ne)}}a&&S&64&&Tg(h),Mo(h,h.return);break;case 27:wg(h);case 26:case 5:la(u,h,a),a&&o===null&&S&4&&Rg(h),Mo(h,h.return);break;case 12:la(u,h,a);break;case 31:la(u,h,a),a&&S&4&&Og(u,h);break;case 13:la(u,h,a),a&&S&4&&Pg(u,h);break;case 22:h.memoizedState===null&&la(u,h,a),Mo(h,h.return);break;case 30:break;default:la(u,h,a)}n=n.sibling}}function Of(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&oo(a))}function Pf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&oo(t))}function Ei(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Bg(t,n,a,o),n=n.sibling}function Bg(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,o),u&2048&&yo(9,n);break;case 1:Ei(t,n,a,o);break;case 3:Ei(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&oo(t)));break;case 12:if(u&2048){Ei(t,n,a,o),t=n.stateNode;try{var h=n.memoizedProps,S=h.id,A=h.onPostCommit;typeof A=="function"&&A(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(G){Bt(n,n.return,G)}}else Ei(t,n,a,o);break;case 31:Ei(t,n,a,o);break;case 13:Ei(t,n,a,o);break;case 23:break;case 22:h=n.stateNode,S=n.alternate,n.memoizedState!==null?h._visibility&2?Ei(t,n,a,o):Eo(t,n):h._visibility&2?Ei(t,n,a,o):(h._visibility|=2,us(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Of(S,n);break;case 24:Ei(t,n,a,o),u&2048&&Pf(n.alternate,n);break;default:Ei(t,n,a,o)}}function us(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=t,S=n,A=a,G=o,ne=S.flags;switch(S.tag){case 0:case 11:case 15:us(h,S,A,G,u),yo(8,S);break;case 23:break;case 22:var me=S.stateNode;S.memoizedState!==null?me._visibility&2?us(h,S,A,G,u):Eo(h,S):(me._visibility|=2,us(h,S,A,G,u)),u&&ne&2048&&Of(S.alternate,S);break;case 24:us(h,S,A,G,u),u&&ne&2048&&Pf(S.alternate,S);break;default:us(h,S,A,G,u)}n=n.sibling}}function Eo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:Eo(a,o),u&2048&&Of(o.alternate,o);break;case 24:Eo(a,o),u&2048&&Pf(o.alternate,o);break;default:Eo(a,o)}n=n.sibling}}var bo=8192;function fs(t,n,a){if(t.subtreeFlags&bo)for(t=t.child;t!==null;)zg(t,n,a),t=t.sibling}function zg(t,n,a){switch(t.tag){case 26:fs(t,n,a),t.flags&bo&&t.memoizedState!==null&&sy(a,Mi,t.memoizedState,t.memoizedProps);break;case 5:fs(t,n,a);break;case 3:case 4:var o=Mi;Mi=oc(t.stateNode.containerInfo),fs(t,n,a),Mi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=bo,bo=16777216,fs(t,n,a),bo=o):fs(t,n,a));break;default:fs(t,n,a)}}function Hg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function To(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Vg(o,t)}Hg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gg(t),t=t.sibling}function Gg(t){switch(t.tag){case 0:case 11:case 15:To(t),t.flags&2048&&Va(9,t,t.return);break;case 3:To(t);break;case 12:To(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,jl(t)):To(t);break;default:To(t)}}function jl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Vg(o,t)}Hg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),jl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,jl(n));break;default:jl(n)}t=t.sibling}}function Vg(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:oo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,xn=o;else e:for(a=t;xn!==null;){o=xn;var u=o.sibling,h=o.return;if(Ng(o),o===a){xn=null;break e}if(u!==null){u.return=h,xn=u;break e}xn=h}}}var yS={getCacheForType:function(t){var n=Mn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Mn(cn).controller.signal}},MS=typeof WeakMap=="function"?WeakMap:Map,Lt=0,Xt=null,xt=null,yt=0,Ft=0,$n=null,ka=!1,hs=!1,If=!1,ca=0,en=0,Xa=0,Rr=0,Ff=0,ei=0,ds=0,Ao=null,Gn=null,Bf=!1,Zl=0,kg=0,Kl=1/0,Ql=null,Wa=null,gn=0,qa=null,ps=null,ua=0,zf=0,Hf=null,Xg=null,Ro=0,Gf=null;function ti(){return(Lt&2)!==0&&yt!==0?yt&-yt:O.T!==null?Yf():Ui()}function Wg(){if(ei===0)if((yt&536870912)===0||Et){var t=Re;Re<<=1,(Re&3932160)===0&&(Re=262144),ei=t}else ei=536870912;return t=Qn.current,t!==null&&(t.flags|=32),ei}function Vn(t,n,a){(t===Xt&&(Ft===2||Ft===9)||t.cancelPendingCommit!==null)&&(ms(t,0),Ya(t,yt,ei,!1)),Dn(t,a),((Lt&2)===0||t!==Xt)&&(t===Xt&&((Lt&2)===0&&(Rr|=a),en===4&&Ya(t,yt,ei,!1)),Pi(t))}function qg(t,n,a){if((Lt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ke(t,n),u=o?TS(t,n):kf(t,n,!0),h=o;do{if(u===0){hs&&!o&&Ya(t,n,0,!1);break}else{if(a=t.current.alternate,h&&!ES(a)){u=kf(t,n,!1),h=!1;continue}if(u===2){if(h=n,t.errorRecoveryDisabledLanes&h)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var A=t;u=Ao;var G=A.current.memoizedState.isDehydrated;if(G&&(ms(A,S).flags|=256),S=kf(A,S,!1),S!==2){if(If&&!G){A.errorRecoveryDisabledLanes|=h,Rr|=h,u=4;break e}h=Gn,Gn=u,h!==null&&(Gn===null?Gn=h:Gn.push.apply(Gn,h))}u=S}if(h=!1,u!==2)continue}}if(u===1){ms(t,0),Ya(t,n,0,!0);break}e:{switch(o=t,h=u,h){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ya(o,n,ei,!ka);break e;case 2:Gn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Zl+300-E(),10<u)){if(Ya(o,n,ei,!ka),de(o,0,!0)!==0)break e;ua=n,o.timeoutHandle=E0(Yg.bind(null,o,a,Gn,Ql,Bf,n,ei,Rr,ds,ka,h,"Throttled",-0,0),u);break e}Yg(o,a,Gn,Ql,Bf,n,ei,Rr,ds,ka,h,null,-0,0)}}break}while(!0);Pi(t)}function Yg(t,n,a,o,u,h,S,A,G,ne,me,Se,se,ue){if(t.timeoutHandle=-1,Se=n.subtreeFlags,Se&8192||(Se&16785408)===16785408){Se={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},zg(n,h,Se);var Ye=(h&62914560)===h?Zl-E():(h&4194048)===h?kg-E():0;if(Ye=oy(Se,Ye),Ye!==null){ua=h,t.cancelPendingCommit=Ye(t0.bind(null,t,n,h,a,o,u,S,A,G,me,Se,null,se,ue)),Ya(t,h,S,!ne);return}}t0(t,n,h,a,o,u,S,A,G)}function ES(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],h=u.getSnapshot;u=u.value;try{if(!Zn(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ya(t,n,a,o){n&=~Ff,n&=~Rr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var h=31-Oe(u),S=1<<h;o[h]=-1,u&=~S}a!==0&&js(t,a,n)}function Jl(){return(Lt&6)===0?(Co(0),!1):!0}function Vf(){if(xt!==null){if(Ft===0)var t=xt.return;else t=xt,$i=vr=null,af(t),rs=null,co=0,t=xt;for(;t!==null;)bg(t.alternate,t),t=t.return;xt=null}}function ms(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,kS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ua=0,Vf(),Xt=t,xt=a=Qi(t.current,null),yt=n,Ft=0,$n=null,ka=!1,hs=ke(t,n),If=!1,ds=ei=Ff=Rr=Xa=en=0,Gn=Ao=null,Bf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Oe(o),h=1<<u;n|=t[u],o&=~h}return ca=n,xl(),a}function jg(t,n){dt=null,O.H=vo,n===as||n===Rl?(n=um(),Ft=3):n===Wu?(n=um(),Ft=4):Ft=n===Sf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,xt===null&&(en=1,Gl(t,si(n,t.current)))}function Zg(){var t=Qn.current;return t===null?!0:(yt&4194048)===yt?ui===null:(yt&62914560)===yt||(yt&536870912)!==0?t===ui:!1}function Kg(){var t=O.H;return O.H=vo,t===null?vo:t}function Qg(){var t=O.A;return O.A=yS,t}function $l(){en=4,ka||(yt&4194048)!==yt&&Qn.current!==null||(hs=!0),(Xa&134217727)===0&&(Rr&134217727)===0||Xt===null||Ya(Xt,yt,ei,!1)}function kf(t,n,a){var o=Lt;Lt|=2;var u=Kg(),h=Qg();(Xt!==t||yt!==n)&&(Ql=null,ms(t,n)),n=!1;var S=en;e:do try{if(Ft!==0&&xt!==null){var A=xt,G=$n;switch(Ft){case 8:Vf(),S=6;break e;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var ne=Ft;if(Ft=0,$n=null,gs(t,A,G,ne),a&&hs){S=0;break e}break;default:ne=Ft,Ft=0,$n=null,gs(t,A,G,ne)}}bS(),S=en;break}catch(me){jg(t,me)}while(!0);return n&&t.shellSuspendCounter++,$i=vr=null,Lt=o,O.H=u,O.A=h,xt===null&&(Xt=null,yt=0,xl()),S}function bS(){for(;xt!==null;)Jg(xt)}function TS(t,n){var a=Lt;Lt|=2;var o=Kg(),u=Qg();Xt!==t||yt!==n?(Ql=null,Kl=E()+500,ms(t,n)):hs=ke(t,n);e:do try{if(Ft!==0&&xt!==null){n=xt;var h=$n;t:switch(Ft){case 1:Ft=0,$n=null,gs(t,n,h,1);break;case 2:case 9:if(lm(h)){Ft=0,$n=null,$g(n);break}n=function(){Ft!==2&&Ft!==9||Xt!==t||(Ft=7),Pi(t)},h.then(n,n);break e;case 3:Ft=7;break e;case 4:Ft=5;break e;case 7:lm(h)?(Ft=0,$n=null,$g(n)):(Ft=0,$n=null,gs(t,n,h,7));break;case 5:var S=null;switch(xt.tag){case 26:S=xt.memoizedState;case 5:case 27:var A=xt;if(S?B0(S):A.stateNode.complete){Ft=0,$n=null;var G=A.sibling;if(G!==null)xt=G;else{var ne=A.return;ne!==null?(xt=ne,ec(ne)):xt=null}break t}}Ft=0,$n=null,gs(t,n,h,5);break;case 6:Ft=0,$n=null,gs(t,n,h,6);break;case 8:Vf(),en=6;break e;default:throw Error(r(462))}}AS();break}catch(me){jg(t,me)}while(!0);return $i=vr=null,O.H=o,O.A=u,Lt=a,xt!==null?0:(Xt=null,yt=0,xl(),en)}function AS(){for(;xt!==null&&!Ze();)Jg(xt)}function Jg(t){var n=Mg(t.alternate,t,ca);t.memoizedProps=t.pendingProps,n===null?ec(t):xt=n}function $g(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=gg(a,n,n.pendingProps,n.type,void 0,yt);break;case 11:n=gg(a,n,n.pendingProps,n.type.render,n.ref,yt);break;case 5:af(n);default:bg(a,n),n=xt=Qp(n,ca),n=Mg(a,n,ca)}t.memoizedProps=t.pendingProps,n===null?ec(t):xt=n}function gs(t,n,a,o){$i=vr=null,af(n),rs=null,co=0;var u=n.return;try{if(pS(t,u,n,a,yt)){en=1,Gl(t,si(a,t.current)),xt=null;return}}catch(h){if(u!==null)throw xt=u,h;en=1,Gl(t,si(a,t.current)),xt=null;return}n.flags&32768?(Et||o===1?t=!0:hs||(yt&536870912)!==0?t=!1:(ka=t=!0,(o===2||o===9||o===3||o===6)&&(o=Qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),e0(n,t)):ec(n)}function ec(t){var n=t;do{if((n.flags&32768)!==0){e0(n,ka);return}t=n.return;var a=_S(n.alternate,n,ca);if(a!==null){xt=a;return}if(n=n.sibling,n!==null){xt=n;return}xt=n=t}while(n!==null);en===0&&(en=5)}function e0(t,n){do{var a=vS(t.alternate,t);if(a!==null){a.flags&=32767,xt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xt=t;return}xt=t=a}while(t!==null);en=6,xt=null}function t0(t,n,a,o,u,h,S,A,G){t.cancelPendingCommit=null;do tc();while(gn!==0);if((Lt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(h=n.lanes|n.childLanes,h|=Du,_i(t,a,h,S,A,G),t===Xt&&(xt=Xt=null,yt=0),ps=n,qa=t,ua=a,zf=h,Hf=u,Xg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,DS(pe,function(){return s0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=O.T,O.T=null,u=z.p,z.p=2,S=Lt,Lt|=4;try{xS(t,n,a)}finally{Lt=S,z.p=u,O.T=o}}gn=1,n0(),i0(),a0()}}function n0(){if(gn===1){gn=0;var t=qa,n=ps,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var o=z.p;z.p=2;var u=Lt;Lt|=4;try{Ig(n,t);var h=th,S=Vp(t.containerInfo),A=h.focusedElem,G=h.selectionRange;if(S!==A&&A&&A.ownerDocument&&Gp(A.ownerDocument.documentElement,A)){if(G!==null&&Tu(A)){var ne=G.start,me=G.end;if(me===void 0&&(me=ne),"selectionStart"in A)A.selectionStart=ne,A.selectionEnd=Math.min(me,A.value.length);else{var Se=A.ownerDocument||document,se=Se&&Se.defaultView||window;if(se.getSelection){var ue=se.getSelection(),Ye=A.textContent.length,at=Math.min(G.start,Ye),Vt=G.end===void 0?at:Math.min(G.end,Ye);!ue.extend&&at>Vt&&(S=Vt,Vt=at,at=S);var j=Hp(A,at),k=Hp(A,Vt);if(j&&k&&(ue.rangeCount!==1||ue.anchorNode!==j.node||ue.anchorOffset!==j.offset||ue.focusNode!==k.node||ue.focusOffset!==k.offset)){var te=Se.createRange();te.setStart(j.node,j.offset),ue.removeAllRanges(),at>Vt?(ue.addRange(te),ue.extend(k.node,k.offset)):(te.setEnd(k.node,k.offset),ue.addRange(te))}}}}for(Se=[],ue=A;ue=ue.parentNode;)ue.nodeType===1&&Se.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Se.length;A++){var ve=Se[A];ve.element.scrollLeft=ve.left,ve.element.scrollTop=ve.top}}dc=!!eh,th=eh=null}finally{Lt=u,z.p=o,O.T=a}}t.current=n,gn=2}}function i0(){if(gn===2){gn=0;var t=qa,n=ps,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var o=z.p;z.p=2;var u=Lt;Lt|=4;try{Ug(t,n.alternate,n)}finally{Lt=u,z.p=o,O.T=a}}gn=3}}function a0(){if(gn===4||gn===3){gn=0,L();var t=qa,n=ps,a=ua,o=Xg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?gn=5:(gn=0,ps=qa=null,r0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Wa=null),Vr(a),n=n.stateNode,be&&typeof be.onCommitFiberRoot=="function")try{be.onCommitFiberRoot(Ae,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=O.T,u=z.p,z.p=2,O.T=null;try{for(var h=t.onRecoverableError,S=0;S<o.length;S++){var A=o[S];h(A.value,{componentStack:A.stack})}}finally{O.T=n,z.p=u}}(ua&3)!==0&&tc(),Pi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Gf?Ro++:(Ro=0,Gf=t):Ro=0,Co(0)}}function r0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,oo(n)))}function tc(){return n0(),i0(),a0(),s0()}function s0(){if(gn!==5)return!1;var t=qa,n=zf;zf=0;var a=Vr(ua),o=O.T,u=z.p;try{z.p=32>a?32:a,O.T=null,a=Hf,Hf=null;var h=qa,S=ua;if(gn=0,ps=qa=null,ua=0,(Lt&6)!==0)throw Error(r(331));var A=Lt;if(Lt|=4,Gg(h.current),Bg(h,h.current,S,a),Lt=A,Co(0,!1),be&&typeof be.onPostCommitFiberRoot=="function")try{be.onPostCommitFiberRoot(Ae,h)}catch{}return!0}finally{z.p=u,O.T=o,r0(t,n)}}function o0(t,n,a){n=si(a,n),n=xf(t.stateNode,n,2),t=za(t,n,2),t!==null&&(Dn(t,2),Pi(t))}function Bt(t,n,a){if(t.tag===3)o0(t,t,a);else for(;n!==null;){if(n.tag===3){o0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Wa===null||!Wa.has(o))){t=si(a,t),a=lg(2),o=za(n,a,2),o!==null&&(cg(a,o,n,t),Dn(o,2),Pi(o));break}}n=n.return}}function Xf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new MS;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(If=!0,u.add(a),t=RS.bind(null,t,n,a),n.then(t,t))}function RS(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xt===t&&(yt&a)===a&&(en===4||en===3&&(yt&62914560)===yt&&300>E()-Zl?(Lt&2)===0&&ms(t,0):Ff|=a,ds===yt&&(ds=0)),Pi(t)}function l0(t,n){n===0&&(n=It()),t=mr(t,n),t!==null&&(Dn(t,n),Pi(t))}function CS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),l0(t,a)}function wS(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),l0(t,a)}function DS(t,n){return rt(t,n)}var nc=null,_s=null,Wf=!1,ic=!1,qf=!1,ja=0;function Pi(t){t!==_s&&t.next===null&&(_s===null?nc=_s=t:_s=_s.next=t),ic=!0,Wf||(Wf=!0,NS())}function Co(t,n){if(!qf&&ic){qf=!0;do for(var a=!1,o=nc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var S=o.suspendedLanes,A=o.pingedLanes;h=(1<<31-Oe(42|t)+1)-1,h&=u&~(S&~A),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,h0(o,h))}else h=yt,h=de(o,o===Xt?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||ke(o,h)||(a=!0,h0(o,h));o=o.next}while(a);qf=!1}}function US(){c0()}function c0(){ic=Wf=!1;var t=0;ja!==0&&VS()&&(t=ja);for(var n=E(),a=null,o=nc;o!==null;){var u=o.next,h=u0(o,n);h===0?(o.next=null,a===null?nc=u:a.next=u,u===null&&(_s=a)):(a=o,(t!==0||(h&3)!==0)&&(ic=!0)),o=u}gn!==0&&gn!==5||Co(t),ja!==0&&(ja=0)}function u0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var S=31-Oe(h),A=1<<S,G=u[S];G===-1?((A&a)===0||(A&o)!==0)&&(u[S]=lt(A,n)):G<=n&&(t.expiredLanes|=A),h&=~A}if(n=Xt,a=yt,a=de(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Ft===2||Ft===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Rt(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ke(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Rt(o),Vr(a)){case 2:case 8:a=Me;break;case 32:a=pe;break;case 268435456:a=De;break;default:a=pe}return o=f0.bind(null,t),a=rt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Rt(o),t.callbackPriority=2,t.callbackNode=null,2}function f0(t,n){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tc()&&t.callbackNode!==a)return null;var o=yt;return o=de(t,t===Xt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(qg(t,o,n),u0(t,E()),t.callbackNode!=null&&t.callbackNode===a?f0.bind(null,t):null)}function h0(t,n){if(tc())return null;qg(t,n,!0)}function NS(){XS(function(){(Lt&6)!==0?rt(_e,US):c0()})}function Yf(){if(ja===0){var t=ns;t===0&&(t=we,we<<=1,(we&261888)===0&&(we=256)),ja=t}return ja}function d0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:fl(""+t)}function p0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function LS(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var h=d0((u[pn]||null).action),S=o.submitter;S&&(n=(n=S[pn]||null)?d0(n.formAction):S.getAttribute("formAction"),n!==null&&(h=n,S=null));var A=new ml("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(ja!==0){var G=S?p0(u,S):new FormData(u);df(a,{pending:!0,data:G,method:u.method,action:h},null,G)}}else typeof h=="function"&&(A.preventDefault(),G=S?p0(u,S):new FormData(u),df(a,{pending:!0,data:G,method:u.method,action:h},h,G))},currentTarget:u}]})}}for(var jf=0;jf<wu.length;jf++){var Zf=wu[jf],OS=Zf.toLowerCase(),PS=Zf[0].toUpperCase()+Zf.slice(1);yi(OS,"on"+PS)}yi(Wp,"onAnimationEnd"),yi(qp,"onAnimationIteration"),yi(Yp,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(Qx,"onTransitionRun"),yi(Jx,"onTransitionStart"),yi($x,"onTransitionCancel"),yi(jp,"onTransitionEnd"),Ue("onMouseEnter",["mouseout","mouseover"]),Ue("onMouseLeave",["mouseout","mouseover"]),Ue("onPointerEnter",["pointerout","pointerover"]),Ue("onPointerLeave",["pointerout","pointerover"]),ee("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ee("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ee("onBeforeInput",["compositionend","keypress","textInput","paste"]),ee("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ee("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ee("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),IS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wo));function m0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var h=void 0;if(n)for(var S=o.length-1;0<=S;S--){var A=o[S],G=A.instance,ne=A.currentTarget;if(A=A.listener,G!==h&&u.isPropagationStopped())break e;h=A,u.currentTarget=ne;try{h(u)}catch(me){vl(me)}u.currentTarget=null,h=G}else for(S=0;S<o.length;S++){if(A=o[S],G=A.instance,ne=A.currentTarget,A=A.listener,G!==h&&u.isPropagationStopped())break e;h=A,u.currentTarget=ne;try{h(u)}catch(me){vl(me)}u.currentTarget=null,h=G}}}}function St(t,n){var a=n[wa];a===void 0&&(a=n[wa]=new Set);var o=t+"__bubble";a.has(o)||(g0(n,t,2,!1),a.add(o))}function Kf(t,n,a){var o=0;n&&(o|=4),g0(a,t,o,n)}var ac="_reactListening"+Math.random().toString(36).slice(2);function Qf(t){if(!t[ac]){t[ac]=!0,ce.forEach(function(a){a!=="selectionchange"&&(IS.has(a)||Kf(a,!1,t),Kf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ac]||(n[ac]=!0,Kf("selectionchange",!1,n))}}function g0(t,n,a,o){switch(W0(n)){case 2:var u=uy;break;case 8:u=fy;break;default:u=hh}a=u.bind(null,n,a,t),u=void 0,!gu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Jf(t,n,a,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var A=o.stateNode.containerInfo;if(A===u)break;if(S===4)for(S=o.return;S!==null;){var G=S.tag;if((G===3||G===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;A!==null;){if(S=Da(A),S===null)return;if(G=S.tag,G===5||G===6||G===26||G===27){o=h=S;continue e}A=A.parentNode}}o=o.return}yp(function(){var ne=h,me=pu(a),Se=[];e:{var se=Zp.get(t);if(se!==void 0){var ue=ml,Ye=t;switch(t){case"keypress":if(dl(a)===0)break e;case"keydown":case"keyup":ue=wx;break;case"focusin":Ye="focus",ue=Su;break;case"focusout":Ye="blur",ue=Su;break;case"beforeblur":case"afterblur":ue=Su;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=bp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=_x;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Nx;break;case Wp:case qp:case Yp:ue=Sx;break;case jp:ue=Ox;break;case"scroll":case"scrollend":ue=mx;break;case"wheel":ue=Ix;break;case"copy":case"cut":case"paste":ue=Mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=Ap;break;case"toggle":case"beforetoggle":ue=Bx}var at=(n&4)!==0,Vt=!at&&(t==="scroll"||t==="scrollend"),j=at?se!==null?se+"Capture":null:se;at=[];for(var k=ne,te;k!==null;){var ve=k;if(te=ve.stateNode,ve=ve.tag,ve!==5&&ve!==26&&ve!==27||te===null||j===null||(ve=Ks(k,j),ve!=null&&at.push(Do(k,ve,te))),Vt)break;k=k.return}0<at.length&&(se=new ue(se,Ye,null,a,me),Se.push({event:se,listeners:at}))}}if((n&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",ue=t==="mouseout"||t==="pointerout",se&&a!==du&&(Ye=a.relatedTarget||a.fromElement)&&(Da(Ye)||Ye[Yi]))break e;if((ue||se)&&(se=me.window===me?me:(se=me.ownerDocument)?se.defaultView||se.parentWindow:window,ue?(Ye=a.relatedTarget||a.toElement,ue=ne,Ye=Ye?Da(Ye):null,Ye!==null&&(Vt=c(Ye),at=Ye.tag,Ye!==Vt||at!==5&&at!==27&&at!==6)&&(Ye=null)):(ue=null,Ye=ne),ue!==Ye)){if(at=bp,ve="onMouseLeave",j="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(at=Ap,ve="onPointerLeave",j="onPointerEnter",k="pointer"),Vt=ue==null?se:fr(ue),te=Ye==null?se:fr(Ye),se=new at(ve,k+"leave",ue,a,me),se.target=Vt,se.relatedTarget=te,ve=null,Da(me)===ne&&(at=new at(j,k+"enter",Ye,a,me),at.target=te,at.relatedTarget=Vt,ve=at),Vt=ve,ue&&Ye)t:{for(at=FS,j=ue,k=Ye,te=0,ve=j;ve;ve=at(ve))te++;ve=0;for(var it=k;it;it=at(it))ve++;for(;0<te-ve;)j=at(j),te--;for(;0<ve-te;)k=at(k),ve--;for(;te--;){if(j===k||k!==null&&j===k.alternate){at=j;break t}j=at(j),k=at(k)}at=null}else at=null;ue!==null&&_0(Se,se,ue,at,!1),Ye!==null&&Vt!==null&&_0(Se,Vt,Ye,at,!0)}}e:{if(se=ne?fr(ne):window,ue=se.nodeName&&se.nodeName.toLowerCase(),ue==="select"||ue==="input"&&se.type==="file")var wt=Op;else if(Np(se))if(Pp)wt=jx;else{wt=qx;var $e=Wx}else ue=se.nodeName,!ue||ue.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ne&&Xr(ne.elementType)&&(wt=Op):wt=Yx;if(wt&&(wt=wt(t,ne))){Lp(Se,wt,a,me);break e}$e&&$e(t,se,ne),t==="focusout"&&ne&&se.type==="number"&&ne.memoizedProps.value!=null&&xi(se,"number",se.value)}switch($e=ne?fr(ne):window,t){case"focusin":(Np($e)||$e.contentEditable==="true")&&(jr=$e,Au=ne,ao=null);break;case"focusout":ao=Au=jr=null;break;case"mousedown":Ru=!0;break;case"contextmenu":case"mouseup":case"dragend":Ru=!1,kp(Se,a,me);break;case"selectionchange":if(Kx)break;case"keydown":case"keyup":kp(Se,a,me)}var gt;if(Mu)e:{switch(t){case"compositionstart":var Mt="onCompositionStart";break e;case"compositionend":Mt="onCompositionEnd";break e;case"compositionupdate":Mt="onCompositionUpdate";break e}Mt=void 0}else Yr?Dp(t,a)&&(Mt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Mt="onCompositionStart");Mt&&(Rp&&a.locale!=="ko"&&(Yr||Mt!=="onCompositionStart"?Mt==="onCompositionEnd"&&Yr&&(gt=Mp()):(Na=me,_u="value"in Na?Na.value:Na.textContent,Yr=!0)),$e=rc(ne,Mt),0<$e.length&&(Mt=new Tp(Mt,t,null,a,me),Se.push({event:Mt,listeners:$e}),gt?Mt.data=gt:(gt=Up(a),gt!==null&&(Mt.data=gt)))),(gt=Hx?Gx(t,a):Vx(t,a))&&(Mt=rc(ne,"onBeforeInput"),0<Mt.length&&($e=new Tp("onBeforeInput","beforeinput",null,a,me),Se.push({event:$e,listeners:Mt}),$e.data=gt)),LS(Se,t,ne,a,me)}m0(Se,n)})}function Do(t,n,a){return{instance:t,listener:n,currentTarget:a}}function rc(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Ks(t,a),u!=null&&o.unshift(Do(t,u,h)),u=Ks(t,n),u!=null&&o.push(Do(t,u,h))),t.tag===3)return o;t=t.return}return[]}function FS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _0(t,n,a,o,u){for(var h=n._reactName,S=[];a!==null&&a!==o;){var A=a,G=A.alternate,ne=A.stateNode;if(A=A.tag,G!==null&&G===o)break;A!==5&&A!==26&&A!==27||ne===null||(G=ne,u?(ne=Ks(a,h),ne!=null&&S.unshift(Do(a,ne,G))):u||(ne=Ks(a,h),ne!=null&&S.push(Do(a,ne,G)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var BS=/\r\n?/g,zS=/\u0000|\uFFFD/g;function v0(t){return(typeof t=="string"?t:""+t).replace(BS,`
`).replace(zS,"")}function x0(t,n){return n=v0(n),v0(t)===n}function Gt(t,n,a,o,u,h){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Ln(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Ln(t,""+o);break;case"className":ut(t,"class",o);break;case"tabIndex":ut(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":ut(t,a,o);break;case"style":ji(t,o,h);break;case"data":if(n!=="object"){ut(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=fl(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Gt(t,n,"name",u.name,u,null),Gt(t,n,"formEncType",u.formEncType,u,null),Gt(t,n,"formMethod",u.formMethod,u,null),Gt(t,n,"formTarget",u.formTarget,u,null)):(Gt(t,n,"encType",u.encType,u,null),Gt(t,n,"method",u.method,u,null),Gt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=fl(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Zi);break;case"onScroll":o!=null&&St("scroll",t);break;case"onScrollEnd":o!=null&&St("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=fl(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":St("beforetoggle",t),St("toggle",t),ot(t,"popover",o);break;case"xlinkActuate":We(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":We(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":We(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":We(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":We(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":We(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":We(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":We(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":We(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ot(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=dx.get(a)||a,ot(t,a,o))}}function $f(t,n,a,o,u,h){switch(a){case"style":ji(t,o,h);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Ln(t,o):(typeof o=="number"||typeof o=="bigint")&&Ln(t,""+o);break;case"onScroll":o!=null&&St("scroll",t);break;case"onScrollEnd":o!=null&&St("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ae.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),h=t[pn]||null,h=h!=null?h[a]:null,typeof h=="function"&&t.removeEventListener(n,h,u),typeof o=="function")){typeof h!="function"&&h!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):ot(t,a,o)}}}function bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":St("error",t),St("load",t);var o=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var S=a[h];if(S!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Gt(t,n,h,S,a,null)}}u&&Gt(t,n,"srcSet",a.srcSet,a,null),o&&Gt(t,n,"src",a.src,a,null);return;case"input":St("invalid",t);var A=h=S=u=null,G=null,ne=null;for(o in a)if(a.hasOwnProperty(o)){var me=a[o];if(me!=null)switch(o){case"name":u=me;break;case"type":S=me;break;case"checked":G=me;break;case"defaultChecked":ne=me;break;case"value":h=me;break;case"defaultValue":A=me;break;case"children":case"dangerouslySetInnerHTML":if(me!=null)throw Error(r(137,n));break;default:Gt(t,n,o,me,a,null)}}Yn(t,h,A,G,ne,S,u,!1);return;case"select":St("invalid",t),o=S=h=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":h=A;break;case"defaultValue":S=A;break;case"multiple":o=A;default:Gt(t,n,u,A,a,null)}n=h,a=S,t.multiple=!!o,n!=null?jn(t,!!o,n,!1):a!=null&&jn(t,!!o,a,!0);return;case"textarea":St("invalid",t),h=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(A=a[S],A!=null))switch(S){case"value":o=A;break;case"defaultValue":u=A;break;case"children":h=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Gt(t,n,S,A,a,null)}on(t,o,u,h);return;case"option":for(G in a)a.hasOwnProperty(G)&&(o=a[G],o!=null)&&(G==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":Gt(t,n,G,o,a,null));return;case"dialog":St("beforetoggle",t),St("toggle",t),St("cancel",t),St("close",t);break;case"iframe":case"object":St("load",t);break;case"video":case"audio":for(o=0;o<wo.length;o++)St(wo[o],t);break;case"image":St("error",t),St("load",t);break;case"details":St("toggle",t);break;case"embed":case"source":case"link":St("error",t),St("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in a)if(a.hasOwnProperty(ne)&&(o=a[ne],o!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Gt(t,n,ne,o,a,null)}return;default:if(Xr(n)){for(me in a)a.hasOwnProperty(me)&&(o=a[me],o!==void 0&&$f(t,n,me,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&Gt(t,n,A,o,a,null))}function HS(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,S=null,A=null,G=null,ne=null,me=null;for(ue in a){var Se=a[ue];if(a.hasOwnProperty(ue)&&Se!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":G=Se;default:o.hasOwnProperty(ue)||Gt(t,n,ue,null,o,Se)}}for(var se in o){var ue=o[se];if(Se=a[se],o.hasOwnProperty(se)&&(ue!=null||Se!=null))switch(se){case"type":h=ue;break;case"name":u=ue;break;case"checked":ne=ue;break;case"defaultChecked":me=ue;break;case"value":S=ue;break;case"defaultValue":A=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(r(137,n));break;default:ue!==Se&&Gt(t,n,se,ue,o,Se)}}Nn(t,S,A,G,ne,me,h,u);return;case"select":ue=S=A=se=null;for(h in a)if(G=a[h],a.hasOwnProperty(h)&&G!=null)switch(h){case"value":break;case"multiple":ue=G;default:o.hasOwnProperty(h)||Gt(t,n,h,null,o,G)}for(u in o)if(h=o[u],G=a[u],o.hasOwnProperty(u)&&(h!=null||G!=null))switch(u){case"value":se=h;break;case"defaultValue":A=h;break;case"multiple":S=h;default:h!==G&&Gt(t,n,u,h,o,G)}n=A,a=S,o=ue,se!=null?jn(t,!!a,se,!1):!!o!=!!a&&(n!=null?jn(t,!!a,n,!0):jn(t,!!a,a?[]:"",!1));return;case"textarea":ue=se=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Gt(t,n,A,null,o,u)}for(S in o)if(u=o[S],h=a[S],o.hasOwnProperty(S)&&(u!=null||h!=null))switch(S){case"value":se=u;break;case"defaultValue":ue=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==h&&Gt(t,n,S,u,o,h)}Ot(t,se,ue);return;case"option":for(var Ye in a)se=a[Ye],a.hasOwnProperty(Ye)&&se!=null&&!o.hasOwnProperty(Ye)&&(Ye==="selected"?t.selected=!1:Gt(t,n,Ye,null,o,se));for(G in o)se=o[G],ue=a[G],o.hasOwnProperty(G)&&se!==ue&&(se!=null||ue!=null)&&(G==="selected"?t.selected=se&&typeof se!="function"&&typeof se!="symbol":Gt(t,n,G,se,o,ue));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var at in a)se=a[at],a.hasOwnProperty(at)&&se!=null&&!o.hasOwnProperty(at)&&Gt(t,n,at,null,o,se);for(ne in o)if(se=o[ne],ue=a[ne],o.hasOwnProperty(ne)&&se!==ue&&(se!=null||ue!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(r(137,n));break;default:Gt(t,n,ne,se,o,ue)}return;default:if(Xr(n)){for(var Vt in a)se=a[Vt],a.hasOwnProperty(Vt)&&se!==void 0&&!o.hasOwnProperty(Vt)&&$f(t,n,Vt,void 0,o,se);for(me in o)se=o[me],ue=a[me],!o.hasOwnProperty(me)||se===ue||se===void 0&&ue===void 0||$f(t,n,me,se,o,ue);return}}for(var j in a)se=a[j],a.hasOwnProperty(j)&&se!=null&&!o.hasOwnProperty(j)&&Gt(t,n,j,null,o,se);for(Se in o)se=o[Se],ue=a[Se],!o.hasOwnProperty(Se)||se===ue||se==null&&ue==null||Gt(t,n,Se,se,o,ue)}function S0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function GS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],h=u.transferSize,S=u.initiatorType,A=u.duration;if(h&&A&&S0(S)){for(S=0,A=u.responseEnd,o+=1;o<a.length;o++){var G=a[o],ne=G.startTime;if(ne>A)break;var me=G.transferSize,Se=G.initiatorType;me&&S0(Se)&&(G=G.responseEnd,S+=me*(G<A?1:(A-ne)/(G-ne)))}if(--o,n+=8*(h+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var eh=null,th=null;function sc(t){return t.nodeType===9?t:t.ownerDocument}function y0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function M0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function nh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ih=null;function VS(){var t=window.event;return t&&t.type==="popstate"?t===ih?!1:(ih=t,!0):(ih=null,!1)}var E0=typeof setTimeout=="function"?setTimeout:void 0,kS=typeof clearTimeout=="function"?clearTimeout:void 0,b0=typeof Promise=="function"?Promise:void 0,XS=typeof queueMicrotask=="function"?queueMicrotask:typeof b0<"u"?function(t){return b0.resolve(null).then(t).catch(WS)}:E0;function WS(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function T0(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),ys(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Uo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Uo(a);for(var h=a.firstChild;h;){var S=h.nextSibling,A=h.nodeName;h[ur]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=S}}else a==="body"&&Uo(t.ownerDocument.body);a=u}while(a);ys(n)}function A0(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),Zs(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function qS(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[ur])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=fi(t.nextSibling),t===null)break}return null}function YS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=fi(t.nextSibling),t===null))return null;return t}function R0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fi(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function fi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function C0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return fi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function w0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function D0(t,n,a){switch(n=sc(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Uo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Zs(t)}var hi=new Map,U0=new Set;function oc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var fa=z.d;z.d={f:ZS,r:KS,D:QS,C:JS,L:$S,m:ey,X:ny,S:ty,M:iy};function ZS(){var t=fa.f(),n=Jl();return t||n}function KS(t){var n=Ua(t);n!==null&&n.tag===5&&n.type==="form"?jm(n):fa.r(t)}var vs=typeof document>"u"?null:document;function N0(t,n,a){var o=vs;if(o&&typeof n=="string"&&n){var u=ct(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),U0.has(u)||(U0.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),bn(n,"link",t),X(n),o.head.appendChild(n)))}}function QS(t){fa.D(t),N0("dns-prefetch",t,null)}function JS(t,n){fa.C(t,n),N0("preconnect",t,n)}function $S(t,n,a){fa.L(t,n,a);var o=vs;if(o&&t&&n){var u='link[rel="preload"][as="'+ct(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ct(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ct(a.imageSizes)+'"]')):u+='[href="'+ct(t)+'"]';var h=u;switch(n){case"style":h=xs(t);break;case"script":h=Ss(t)}hi.has(h)||(t=g({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),hi.set(h,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(No(h))||n==="script"&&o.querySelector(Lo(h))||(n=o.createElement("link"),bn(n,"link",t),X(n),o.head.appendChild(n)))}}function ey(t,n){fa.m(t,n);var a=vs;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ct(o)+'"][href="'+ct(t)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Ss(t)}if(!hi.has(h)&&(t=g({rel:"modulepreload",href:t},n),hi.set(h,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Lo(h)))return}o=a.createElement("link"),bn(o,"link",t),X(o),a.head.appendChild(o)}}}function ty(t,n,a){fa.S(t,n,a);var o=vs;if(o&&t){var u=R(o).hoistableStyles,h=xs(t);n=n||"default";var S=u.get(h);if(!S){var A={loading:0,preload:null};if(S=o.querySelector(No(h)))A.loading=5;else{t=g({rel:"stylesheet",href:t,"data-precedence":n},a),(a=hi.get(h))&&lh(t,a);var G=S=o.createElement("link");X(G),bn(G,"link",t),G._p=new Promise(function(ne,me){G.onload=ne,G.onerror=me}),G.addEventListener("load",function(){A.loading|=1}),G.addEventListener("error",function(){A.loading|=2}),A.loading|=4,lc(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:A},u.set(h,S)}}}function ny(t,n){fa.X(t,n);var a=vs;if(a&&t){var o=R(a).hoistableScripts,u=Ss(t),h=o.get(u);h||(h=a.querySelector(Lo(u)),h||(t=g({src:t,async:!0},n),(n=hi.get(u))&&ch(t,n),h=a.createElement("script"),X(h),bn(h,"link",t),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function iy(t,n){fa.M(t,n);var a=vs;if(a&&t){var o=R(a).hoistableScripts,u=Ss(t),h=o.get(u);h||(h=a.querySelector(Lo(u)),h||(t=g({src:t,async:!0,type:"module"},n),(n=hi.get(u))&&ch(t,n),h=a.createElement("script"),X(h),bn(h,"link",t),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function L0(t,n,a,o){var u=(u=Z.current)?oc(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=xs(a.href),a=R(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=xs(a.href);var h=R(u).hoistableStyles,S=h.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,S),(h=u.querySelector(No(t)))&&!h._p&&(S.instance=h,S.state.loading=5),hi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},hi.set(t,a),h||ay(u,t,a,S.state))),n&&o===null)throw Error(r(528,""));return S}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ss(a),a=R(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function xs(t){return'href="'+ct(t)+'"'}function No(t){return'link[rel="stylesheet"]['+t+"]"}function O0(t){return g({},t,{"data-precedence":t.precedence,precedence:null})}function ay(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),bn(n,"link",a),X(n),t.head.appendChild(n))}function Ss(t){return'[src="'+ct(t)+'"]'}function Lo(t){return"script[async]"+t}function P0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+ct(a.href)+'"]');if(o)return n.instance=o,X(o),o;var u=g({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),X(o),bn(o,"style",u),lc(o,a.precedence,t),n.instance=o;case"stylesheet":u=xs(a.href);var h=t.querySelector(No(u));if(h)return n.state.loading|=4,n.instance=h,X(h),h;o=O0(a),(u=hi.get(u))&&lh(o,u),h=(t.ownerDocument||t).createElement("link"),X(h);var S=h;return S._p=new Promise(function(A,G){S.onload=A,S.onerror=G}),bn(h,"link",o),n.state.loading|=4,lc(h,a.precedence,t),n.instance=h;case"script":return h=Ss(a.src),(u=t.querySelector(Lo(h)))?(n.instance=u,X(u),u):(o=a,(u=hi.get(h))&&(o=g({},a),ch(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),X(u),bn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,lc(o,a.precedence,t));return n.instance}function lc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,S=0;S<o.length;S++){var A=o[S];if(A.dataset.precedence===n)h=A;else if(h!==u)break}h?h.parentNode.insertBefore(t,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var cc=null;function I0(t,n,a){if(cc===null){var o=new Map,u=cc=new Map;u.set(a,o)}else u=cc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var h=a[u];if(!(h[ur]||h[sn]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var S=h.getAttribute(n)||"";S=t+S;var A=o.get(S);A?A.push(h):o.set(S,[h])}}return o}function F0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ry(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function B0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function sy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=xs(o.href),h=n.querySelector(No(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=uc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=h,X(h);return}h=n.ownerDocument||n,o=O0(o),(u=hi.get(u))&&lh(o,u),h=h.createElement("link"),X(h);var S=h;S._p=new Promise(function(A,G){S.onload=A,S.onerror=G}),bn(h,"link",o),a.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=uc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var uh=0;function oy(t,n){return t.stylesheets&&t.count===0&&hc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+n);0<t.imgBytes&&uh===0&&(uh=62500*GS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>uh?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)hc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fc=null;function hc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fc=new Map,n.forEach(ly,t),fc=null,uc.call(t))}function ly(t,n){if(!(n.state.loading&4)){var a=fc.get(t);if(a)var o=a.get(null);else{a=new Map,fc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var S=u[h];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),h=a.get(S)||o,h===o&&a.set(null,u),a.set(S,u),this.count++,o=uc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Oo={$$typeof:U,Provider:null,Consumer:null,_currentValue:he,_currentValue2:he,_threadCount:0};function cy(t,n,a,o,u,h,S,A,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.hiddenUpdates=Tt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function z0(t,n,a,o,u,h,S,A,G,ne,me,Se){return t=new cy(t,n,a,S,G,ne,me,Se,A),n=1,h===!0&&(n|=24),h=Kn(3,null,null,n),t.current=h,h.stateNode=t,n=Vu(),n.refCount++,t.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},qu(h),t}function H0(t){return t?(t=Qr,t):Qr}function G0(t,n,a,o,u,h){u=H0(u),o.context===null?o.context=u:o.pendingContext=u,o=Ba(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=za(t,o,n),a!==null&&(Vn(a,t,n),fo(a,t,n))}function V0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fh(t,n){V0(t,n),(t=t.alternate)&&V0(t,n)}function k0(t){if(t.tag===13||t.tag===31){var n=mr(t,67108864);n!==null&&Vn(n,t,67108864),fh(t,67108864)}}function X0(t){if(t.tag===13||t.tag===31){var n=ti();n=Gr(n);var a=mr(t,n);a!==null&&Vn(a,t,n),fh(t,n)}}var dc=!0;function uy(t,n,a,o){var u=O.T;O.T=null;var h=z.p;try{z.p=2,hh(t,n,a,o)}finally{z.p=h,O.T=u}}function fy(t,n,a,o){var u=O.T;O.T=null;var h=z.p;try{z.p=8,hh(t,n,a,o)}finally{z.p=h,O.T=u}}function hh(t,n,a,o){if(dc){var u=dh(o);if(u===null)Jf(t,n,o,pc,a),q0(t,o);else if(dy(u,t,n,a,o))o.stopPropagation();else if(q0(t,o),n&4&&-1<hy.indexOf(t)){for(;u!==null;){var h=Ua(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var S=Te(h.pendingLanes);if(S!==0){var A=h;for(A.pendingLanes|=2,A.entangledLanes|=2;S;){var G=1<<31-Oe(S);A.entanglements[1]|=G,S&=~G}Pi(h),(Lt&6)===0&&(Kl=E()+500,Co(0))}}break;case 31:case 13:A=mr(h,2),A!==null&&Vn(A,h,2),Jl(),fh(h,2)}if(h=dh(o),h===null&&Jf(t,n,o,pc,a),h===u)break;u=h}u!==null&&o.stopPropagation()}else Jf(t,n,o,null,a)}}function dh(t){return t=pu(t),ph(t)}var pc=null;function ph(t){if(pc=null,t=Da(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return pc=t,null}function W0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case _e:return 2;case Me:return 8;case pe:case Ke:return 32;case De:return 268435456;default:return 32}default:return 32}}var mh=!1,Ka=null,Qa=null,Ja=null,Po=new Map,Io=new Map,$a=[],hy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function q0(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":Po.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(n.pointerId)}}function Fo(t,n,a,o,u,h){return t===null||t.nativeEvent!==h?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=Ua(n),n!==null&&k0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function dy(t,n,a,o,u){switch(n){case"focusin":return Ka=Fo(Ka,t,n,a,o,u),!0;case"dragenter":return Qa=Fo(Qa,t,n,a,o,u),!0;case"mouseover":return Ja=Fo(Ja,t,n,a,o,u),!0;case"pointerover":var h=u.pointerId;return Po.set(h,Fo(Po.get(h)||null,t,n,a,o,u)),!0;case"gotpointercapture":return h=u.pointerId,Io.set(h,Fo(Io.get(h)||null,t,n,a,o,u)),!0}return!1}function Y0(t){var n=Da(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,kr(t.priority,function(){X0(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,kr(t.priority,function(){X0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dh(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);du=o,a.target.dispatchEvent(o),du=null}else return n=Ua(a),n!==null&&k0(n),t.blockedOn=a,!1;n.shift()}return!0}function j0(t,n,a){mc(t)&&a.delete(n)}function py(){mh=!1,Ka!==null&&mc(Ka)&&(Ka=null),Qa!==null&&mc(Qa)&&(Qa=null),Ja!==null&&mc(Ja)&&(Ja=null),Po.forEach(j0),Io.forEach(j0)}function gc(t,n){t.blockedOn===n&&(t.blockedOn=null,mh||(mh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,py)))}var _c=null;function Z0(t){_c!==t&&(_c=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){_c===t&&(_c=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(ph(o||a)===null)continue;break}var h=Ua(a);h!==null&&(t.splice(n,3),n-=3,df(h,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function ys(t){function n(G){return gc(G,t)}Ka!==null&&gc(Ka,t),Qa!==null&&gc(Qa,t),Ja!==null&&gc(Ja,t),Po.forEach(n),Io.forEach(n);for(var a=0;a<$a.length;a++){var o=$a[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)Y0(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],h=a[o+1],S=u[pn]||null;if(typeof h=="function")S||Z0(a);else if(S){var A=null;if(h&&h.hasAttribute("formAction")){if(u=h,S=h[pn]||null)A=S.formAction;else if(ph(u)!==null)continue}else A=S.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),Z0(a)}}}function K0(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function gh(t){this._internalRoot=t}vc.prototype.render=gh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=ti();G0(a,o,t,n,null,null)},vc.prototype.unmount=gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;G0(t.current,2,null,t,null,null),Jl(),n[Yi]=null}};function vc(t){this._internalRoot=t}vc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ui();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&Y0(t)}};var Q0=e.version;if(Q0!=="19.2.4")throw Error(r(527,Q0,"19.2.4"));z.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=d(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var my={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xc.isDisabled&&xc.supportsFiber)try{Ae=xc.inject(my),be=xc}catch{}}return zo.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=ag,h=rg,S=sg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=z0(t,1,!1,null,null,a,o,null,u,h,S,K0),t[Yi]=n.current,Qf(t),new gh(n)},zo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",h=ag,S=rg,A=sg,G=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=z0(t,1,!0,n,a??null,o,u,G,h,S,A,K0),n.context=H0(null),a=n.current,o=ti(),o=Gr(o),u=Ba(o),u.callback=null,za(a,u,o),a=o,n.current.lanes=a,Dn(n,a),Pi(n),t[Yi]=n.current,Qf(t),new vc(n)},zo.version="19.2.4",zo}var o_;function Ty(){if(o_)return xh.exports;o_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),xh.exports=by(),xh.exports}var Ay=Ty();var l_="popstate";function c_(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function Ry(s={}){function e(r,l){let c=l.state?.masked,{pathname:f,search:p,hash:m}=c||r.location;return rd("",{pathname:f,search:p,hash:m},l.state&&l.state.usr||null,l.state&&l.state.key||"default",c?{pathname:r.location.pathname,search:r.location.search,hash:r.location.hash}:void 0)}function i(r,l){return typeof l=="string"?l:Ko(l)}return wy(e,i,null,s)}function Jt(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Xi(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Cy(){return Math.random().toString(36).substring(2,10)}function u_(s,e){return{usr:s.state,key:s.key,idx:e,masked:s.unstable_mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function rd(s,e,i=null,r,l){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof e=="string"?ks(e):e,state:i,key:e&&e.key||r||Cy(),unstable_mask:l}}function Ko({pathname:s="/",search:e="",hash:i=""}){return e&&e!=="?"&&(s+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(s+=i.charAt(0)==="#"?i:"#"+i),s}function ks(s){let e={};if(s){let i=s.indexOf("#");i>=0&&(e.hash=s.substring(i),s=s.substring(0,i));let r=s.indexOf("?");r>=0&&(e.search=s.substring(r),s=s.substring(0,r)),s&&(e.pathname=s)}return e}function wy(s,e,i,r={}){let{window:l=document.defaultView,v5Compat:c=!1}=r,f=l.history,p="POP",m=null,d=v();d==null&&(d=0,f.replaceState({...f.state,idx:d},""));function v(){return(f.state||{idx:null}).idx}function g(){p="POP";let x=v(),y=x==null?null:x-d;d=x,m&&m({action:p,location:C.location,delta:y})}function _(x,y){p="PUSH";let w=c_(x)?x:rd(C.location,x,y);d=v()+1;let U=u_(w,d),D=C.createHref(w.unstable_mask||w);try{f.pushState(U,"",D)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;l.location.assign(D)}c&&m&&m({action:p,location:C.location,delta:1})}function M(x,y){p="REPLACE";let w=c_(x)?x:rd(C.location,x,y);d=v();let U=u_(w,d),D=C.createHref(w.unstable_mask||w);f.replaceState(U,"",D),c&&m&&m({action:p,location:C.location,delta:0})}function b(x){return Dy(x)}let C={get action(){return p},get location(){return s(l,f)},listen(x){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(l_,g),m=x,()=>{l.removeEventListener(l_,g),m=null}},createHref(x){return e(l,x)},createURL:b,encodeLocation(x){let y=b(x);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:_,replace:M,go(x){return f.go(x)}};return C}function Dy(s,e=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),Jt(i,"No window.location.(origin|href) available to create URL");let r=typeof s=="string"?s:Ko(s);return r=r.replace(/ $/,"%20"),!e&&r.startsWith("//")&&(r=i+r),new URL(r,i)}function dv(s,e,i="/"){return Uy(s,e,i,!1)}function Uy(s,e,i,r){let l=typeof e=="string"?ks(e):e,c=Ma(l.pathname||"/",i);if(c==null)return null;let f=pv(s);Ny(f);let p=null;for(let m=0;p==null&&m<f.length;++m){let d=ky(c);p=Gy(f[m],d,r)}return p}function pv(s,e=[],i=[],r="",l=!1){let c=(f,p,m=l,d)=>{let v={relativePath:d===void 0?f.path||"":d,caseSensitive:f.caseSensitive===!0,childrenIndex:p,route:f};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&m)return;Jt(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let g=Gi([r,v.relativePath]),_=i.concat(v);f.children&&f.children.length>0&&(Jt(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),pv(f.children,e,_,g,m)),!(f.path==null&&!f.index)&&e.push({path:g,score:zy(g,f.index),routesMeta:_})};return s.forEach((f,p)=>{if(f.path===""||!f.path?.includes("?"))c(f,p);else for(let m of mv(f.path))c(f,p,!0,m)}),e}function mv(s){let e=s.split("/");if(e.length===0)return[];let[i,...r]=e,l=i.endsWith("?"),c=i.replace(/\?$/,"");if(r.length===0)return l?[c,""]:[c];let f=mv(r.join("/")),p=[];return p.push(...f.map(m=>m===""?c:[c,m].join("/"))),l&&p.push(...f),p.map(m=>s.startsWith("/")&&m===""?"/":m)}function Ny(s){s.sort((e,i)=>e.score!==i.score?i.score-e.score:Hy(e.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}var Ly=/^:[\w-]+$/,Oy=3,Py=2,Iy=1,Fy=10,By=-2,f_=s=>s==="*";function zy(s,e){let i=s.split("/"),r=i.length;return i.some(f_)&&(r+=By),e&&(r+=Py),i.filter(l=>!f_(l)).reduce((l,c)=>l+(Ly.test(c)?Oy:c===""?Iy:Fy),r)}function Hy(s,e){return s.length===e.length&&s.slice(0,-1).every((r,l)=>r===e[l])?s[s.length-1]-e[e.length-1]:0}function Gy(s,e,i=!1){let{routesMeta:r}=s,l={},c="/",f=[];for(let p=0;p<r.length;++p){let m=r[p],d=p===r.length-1,v=c==="/"?e:e.slice(c.length)||"/",g=tu({path:m.relativePath,caseSensitive:m.caseSensitive,end:d},v),_=m.route;if(!g&&d&&i&&!r[r.length-1].route.index&&(g=tu({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},v)),!g)return null;Object.assign(l,g.params),f.push({params:l,pathname:Gi([c,g.pathname]),pathnameBase:Yy(Gi([c,g.pathnameBase])),route:_}),g.pathnameBase!=="/"&&(c=Gi([c,g.pathnameBase]))}return f}function tu(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[i,r]=Vy(s.path,s.caseSensitive,s.end),l=e.match(i);if(!l)return null;let c=l[0],f=c.replace(/(.)\/+$/,"$1"),p=l.slice(1);return{params:r.reduce((d,{paramName:v,isOptional:g},_)=>{if(v==="*"){let b=p[_]||"";f=c.slice(0,c.length-b.length).replace(/(.)\/+$/,"$1")}const M=p[_];return g&&!M?d[v]=void 0:d[v]=(M||"").replace(/%2F/g,"/"),d},{}),pathname:c,pathnameBase:f,pattern:s}}function Vy(s,e=!1,i=!0){Xi(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let r=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,p,m,d,v)=>{if(r.push({paramName:p,isOptional:m!=null}),m){let g=v.charAt(d+f.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(r.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),r]}function ky(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Xi(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),s}}function Ma(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,r=s.charAt(i);return r&&r!=="/"?null:s.slice(i)||"/"}var Xy=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Wy(s,e="/"){let{pathname:i,search:r="",hash:l=""}=typeof s=="string"?ks(s):s,c;return i?(i=i.replace(/\/\/+/g,"/"),i.startsWith("/")?c=h_(i.substring(1),"/"):c=h_(i,e)):c=e,{pathname:c,search:jy(r),hash:Zy(l)}}function h_(s,e){let i=e.replace(/\/+$/,"").split("/");return s.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function Eh(s,e,i,r){return`Cannot include a '${s}' character in a manually specified \`to.${e}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function qy(s){return s.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function gv(s){let e=qy(s);return e.map((i,r)=>r===e.length-1?i.pathname:i.pathnameBase)}function np(s,e,i,r=!1){let l;typeof s=="string"?l=ks(s):(l={...s},Jt(!l.pathname||!l.pathname.includes("?"),Eh("?","pathname","search",l)),Jt(!l.pathname||!l.pathname.includes("#"),Eh("#","pathname","hash",l)),Jt(!l.search||!l.search.includes("#"),Eh("#","search","hash",l)));let c=s===""||l.pathname==="",f=c?"/":l.pathname,p;if(f==null)p=i;else{let g=e.length-1;if(!r&&f.startsWith("..")){let _=f.split("/");for(;_[0]==="..";)_.shift(),g-=1;l.pathname=_.join("/")}p=g>=0?e[g]:"/"}let m=Wy(l,p),d=f&&f!=="/"&&f.endsWith("/"),v=(c||f===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(d||v)&&(m.pathname+="/"),m}var Gi=s=>s.join("/").replace(/\/\/+/g,"/"),Yy=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),jy=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,Zy=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,Ky=class{constructor(s,e,i,r=!1){this.status=s,this.statusText=e||"",this.internal=r,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function Qy(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function Jy(s){return s.map(e=>e.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var _v=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function vv(s,e){let i=s;if(typeof i!="string"||!Xy.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let r=i,l=!1;if(_v)try{let c=new URL(window.location.href),f=i.startsWith("//")?new URL(c.protocol+i):new URL(i),p=Ma(f.pathname,e);f.origin===c.origin&&p!=null?i=p+f.search+f.hash:l=!0}catch{Xi(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:l,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var xv=["POST","PUT","PATCH","DELETE"];new Set(xv);var $y=["GET",...xv];new Set($y);var Xs=oe.createContext(null);Xs.displayName="DataRouter";var su=oe.createContext(null);su.displayName="DataRouterState";var eM=oe.createContext(!1),Sv=oe.createContext({isTransitioning:!1});Sv.displayName="ViewTransition";var tM=oe.createContext(new Map);tM.displayName="Fetchers";var nM=oe.createContext(null);nM.displayName="Await";var gi=oe.createContext(null);gi.displayName="Navigation";var el=oe.createContext(null);el.displayName="Location";var Ra=oe.createContext({outlet:null,matches:[],isDataRoute:!1});Ra.displayName="Route";var ip=oe.createContext(null);ip.displayName="RouteError";var yv="REACT_ROUTER_ERROR",iM="REDIRECT",aM="ROUTE_ERROR_RESPONSE";function rM(s){if(s.startsWith(`${yv}:${iM}:{`))try{let e=JSON.parse(s.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function sM(s){if(s.startsWith(`${yv}:${aM}:{`))try{let e=JSON.parse(s.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new Ky(e.status,e.statusText,e.data)}catch{}}function oM(s,{relative:e}={}){Jt(tl(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:r}=oe.useContext(gi),{hash:l,pathname:c,search:f}=nl(s,{relative:e}),p=c;return i!=="/"&&(p=c==="/"?i:Gi([i,c])),r.createHref({pathname:p,search:f,hash:l})}function tl(){return oe.useContext(el)!=null}function Ca(){return Jt(tl(),"useLocation() may be used only in the context of a <Router> component."),oe.useContext(el).location}var Mv="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Ev(s){oe.useContext(gi).static||oe.useLayoutEffect(s)}function lM(){let{isDataRoute:s}=oe.useContext(Ra);return s?yM():cM()}function cM(){Jt(tl(),"useNavigate() may be used only in the context of a <Router> component.");let s=oe.useContext(Xs),{basename:e,navigator:i}=oe.useContext(gi),{matches:r}=oe.useContext(Ra),{pathname:l}=Ca(),c=JSON.stringify(gv(r)),f=oe.useRef(!1);return Ev(()=>{f.current=!0}),oe.useCallback((m,d={})=>{if(Xi(f.current,Mv),!f.current)return;if(typeof m=="number"){i.go(m);return}let v=np(m,JSON.parse(c),l,d.relative==="path");s==null&&e!=="/"&&(v.pathname=v.pathname==="/"?e:Gi([e,v.pathname])),(d.replace?i.replace:i.push)(v,d.state,d)},[e,i,c,l,s])}oe.createContext(null);function nl(s,{relative:e}={}){let{matches:i}=oe.useContext(Ra),{pathname:r}=Ca(),l=JSON.stringify(gv(i));return oe.useMemo(()=>np(s,JSON.parse(l),r,e==="path"),[s,l,r,e])}function uM(s,e){return bv(s,e)}function bv(s,e,i){Jt(tl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=oe.useContext(gi),{matches:l}=oe.useContext(Ra),c=l[l.length-1],f=c?c.params:{},p=c?c.pathname:"/",m=c?c.pathnameBase:"/",d=c&&c.route;{let x=d&&d.path||"";Av(p,!d||x.endsWith("*")||x.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${x}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${x}"> to <Route path="${x==="/"?"*":`${x}/*`}">.`)}let v=Ca(),g;if(e){let x=typeof e=="string"?ks(e):e;Jt(m==="/"||x.pathname?.startsWith(m),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${x.pathname}" was given in the \`location\` prop.`),g=x}else g=v;let _=g.pathname||"/",M=_;if(m!=="/"){let x=m.replace(/^\//,"").split("/");M="/"+_.replace(/^\//,"").split("/").slice(x.length).join("/")}let b=dv(s,{pathname:M});Xi(d||b!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Xi(b==null||b[b.length-1].route.element!==void 0||b[b.length-1].route.Component!==void 0||b[b.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let C=mM(b&&b.map(x=>Object.assign({},x,{params:Object.assign({},f,x.params),pathname:Gi([m,r.encodeLocation?r.encodeLocation(x.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?m:Gi([m,r.encodeLocation?r.encodeLocation(x.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathnameBase])})),l,i);return e&&C?oe.createElement(el.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,...g},navigationType:"POP"}},C):C}function fM(){let s=SM(),e=Qy(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),i=s instanceof Error?s.stack:null,r="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:r},c={padding:"2px 4px",backgroundColor:r},f=null;return console.error("Error handled by React Router default ErrorBoundary:",s),f=oe.createElement(oe.Fragment,null,oe.createElement("p",null,"💿 Hey developer 👋"),oe.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",oe.createElement("code",{style:c},"ErrorBoundary")," or"," ",oe.createElement("code",{style:c},"errorElement")," prop on your route.")),oe.createElement(oe.Fragment,null,oe.createElement("h2",null,"Unexpected Application Error!"),oe.createElement("h3",{style:{fontStyle:"italic"}},e),i?oe.createElement("pre",{style:l},i):null,f)}var hM=oe.createElement(fM,null),Tv=class extends oe.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,e){return e.location!==s.location||e.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:e.error,location:e.location,revalidation:s.revalidation||e.revalidation}}componentDidCatch(s,e){this.props.onError?this.props.onError(s,e):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const i=sM(s.digest);i&&(s=i)}let e=s!==void 0?oe.createElement(Ra.Provider,{value:this.props.routeContext},oe.createElement(ip.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?oe.createElement(dM,{error:s},e):e}};Tv.contextType=eM;var bh=new WeakMap;function dM({children:s,error:e}){let{basename:i}=oe.useContext(gi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let r=rM(e.digest);if(r){let l=bh.get(e);if(l)throw l;let c=vv(r.location,i);if(_v&&!bh.get(e))if(c.isExternal||r.reloadDocument)window.location.href=c.absoluteURL||c.to;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(c.to,{replace:r.replace}));throw bh.set(e,f),f}return oe.createElement("meta",{httpEquiv:"refresh",content:`0;url=${c.absoluteURL||c.to}`})}}return s}function pM({routeContext:s,match:e,children:i}){let r=oe.useContext(Xs);return r&&r.static&&r.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=e.route.id),oe.createElement(Ra.Provider,{value:s},i)}function mM(s,e=[],i){let r=i?.state;if(s==null){if(!r)return null;if(r.errors)s=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)s=r.matches;else return null}let l=s,c=r?.errors;if(c!=null){let v=l.findIndex(g=>g.route.id&&c?.[g.route.id]!==void 0);Jt(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),l=l.slice(0,Math.min(l.length,v+1))}let f=!1,p=-1;if(i&&r){f=r.renderFallback;for(let v=0;v<l.length;v++){let g=l[v];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(p=v),g.route.id){let{loaderData:_,errors:M}=r,b=g.route.loader&&!_.hasOwnProperty(g.route.id)&&(!M||M[g.route.id]===void 0);if(g.route.lazy||b){i.isStatic&&(f=!0),p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}}let m=i?.onError,d=r&&m?(v,g)=>{m(v,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:Jy(r.matches),errorInfo:g})}:void 0;return l.reduceRight((v,g,_)=>{let M,b=!1,C=null,x=null;r&&(M=c&&g.route.id?c[g.route.id]:void 0,C=g.route.errorElement||hM,f&&(p<0&&_===0?(Av("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,x=null):p===_&&(b=!0,x=g.route.hydrateFallbackElement||null)));let y=e.concat(l.slice(0,_+1)),w=()=>{let U;return M?U=C:b?U=x:g.route.Component?U=oe.createElement(g.route.Component,null):g.route.element?U=g.route.element:U=v,oe.createElement(pM,{match:g,routeContext:{outlet:v,matches:y,isDataRoute:r!=null},children:U})};return r&&(g.route.ErrorBoundary||g.route.errorElement||_===0)?oe.createElement(Tv,{location:r.location,revalidation:r.revalidation,component:C,error:M,children:w(),routeContext:{outlet:null,matches:y,isDataRoute:!0},onError:d}):w()},null)}function ap(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function gM(s){let e=oe.useContext(Xs);return Jt(e,ap(s)),e}function _M(s){let e=oe.useContext(su);return Jt(e,ap(s)),e}function vM(s){let e=oe.useContext(Ra);return Jt(e,ap(s)),e}function rp(s){let e=vM(s),i=e.matches[e.matches.length-1];return Jt(i.route.id,`${s} can only be used on routes that contain a unique "id"`),i.route.id}function xM(){return rp("useRouteId")}function SM(){let s=oe.useContext(ip),e=_M("useRouteError"),i=rp("useRouteError");return s!==void 0?s:e.errors?.[i]}function yM(){let{router:s}=gM("useNavigate"),e=rp("useNavigate"),i=oe.useRef(!1);return Ev(()=>{i.current=!0}),oe.useCallback(async(l,c={})=>{Xi(i.current,Mv),i.current&&(typeof l=="number"?await s.navigate(l):await s.navigate(l,{fromRouteId:e,...c}))},[s,e])}var d_={};function Av(s,e,i){!e&&!d_[s]&&(d_[s]=!0,Xi(!1,i))}oe.memo(MM);function MM({routes:s,future:e,state:i,isStatic:r,onError:l}){return bv(s,void 0,{state:i,isStatic:r,onError:l})}function qc(s){Jt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function EM({basename:s="/",children:e=null,location:i,navigationType:r="POP",navigator:l,static:c=!1,unstable_useTransitions:f}){Jt(!tl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=s.replace(/^\/*/,"/"),m=oe.useMemo(()=>({basename:p,navigator:l,static:c,unstable_useTransitions:f,future:{}}),[p,l,c,f]);typeof i=="string"&&(i=ks(i));let{pathname:d="/",search:v="",hash:g="",state:_=null,key:M="default",unstable_mask:b}=i,C=oe.useMemo(()=>{let x=Ma(d,p);return x==null?null:{location:{pathname:x,search:v,hash:g,state:_,key:M,unstable_mask:b},navigationType:r}},[p,d,v,g,_,M,r,b]);return Xi(C!=null,`<Router basename="${p}"> is not able to match the URL "${d}${v}${g}" because it does not start with the basename, so the <Router> won't render anything.`),C==null?null:oe.createElement(gi.Provider,{value:m},oe.createElement(el.Provider,{children:e,value:C}))}function bM({children:s,location:e}){return uM(sd(s),e)}function sd(s,e=[]){let i=[];return oe.Children.forEach(s,(r,l)=>{if(!oe.isValidElement(r))return;let c=[...e,l];if(r.type===oe.Fragment){i.push.apply(i,sd(r.props.children,c));return}Jt(r.type===qc,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Jt(!r.props.index||!r.props.children,"An index route cannot have child routes.");let f={id:r.props.id||c.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(f.children=sd(r.props.children,c)),i.push(f)}),i}var Yc="get",jc="application/x-www-form-urlencoded";function ou(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function TM(s){return ou(s)&&s.tagName.toLowerCase()==="button"}function AM(s){return ou(s)&&s.tagName.toLowerCase()==="form"}function RM(s){return ou(s)&&s.tagName.toLowerCase()==="input"}function CM(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function wM(s,e){return s.button===0&&(!e||e==="_self")&&!CM(s)}var Sc=null;function DM(){if(Sc===null)try{new FormData(document.createElement("form"),0),Sc=!1}catch{Sc=!0}return Sc}var UM=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Th(s){return s!=null&&!UM.has(s)?(Xi(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${jc}"`),null):s}function NM(s,e){let i,r,l,c,f;if(AM(s)){let p=s.getAttribute("action");r=p?Ma(p,e):null,i=s.getAttribute("method")||Yc,l=Th(s.getAttribute("enctype"))||jc,c=new FormData(s)}else if(TM(s)||RM(s)&&(s.type==="submit"||s.type==="image")){let p=s.form;if(p==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=s.getAttribute("formaction")||p.getAttribute("action");if(r=m?Ma(m,e):null,i=s.getAttribute("formmethod")||p.getAttribute("method")||Yc,l=Th(s.getAttribute("formenctype"))||Th(p.getAttribute("enctype"))||jc,c=new FormData(p,s),!DM()){let{name:d,type:v,value:g}=s;if(v==="image"){let _=d?`${d}.`:"";c.append(`${_}x`,"0"),c.append(`${_}y`,"0")}else d&&c.append(d,g)}}else{if(ou(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=Yc,r=null,l=jc,f=s}return c&&l==="text/plain"&&(f=c,c=void 0),{action:r,method:i.toLowerCase(),encType:l,formData:c,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function sp(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function LM(s,e,i,r){let l=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return i?l.pathname.endsWith("/")?l.pathname=`${l.pathname}_.${r}`:l.pathname=`${l.pathname}.${r}`:l.pathname==="/"?l.pathname=`_root.${r}`:e&&Ma(l.pathname,e)==="/"?l.pathname=`${e.replace(/\/$/,"")}/_root.${r}`:l.pathname=`${l.pathname.replace(/\/$/,"")}.${r}`,l}async function OM(s,e){if(s.id in e)return e[s.id];try{let i=await import(s.module);return e[s.id]=i,i}catch(i){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function PM(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function IM(s,e,i){let r=await Promise.all(s.map(async l=>{let c=e.routes[l.route.id];if(c){let f=await OM(c,i);return f.links?f.links():[]}return[]}));return HM(r.flat(1).filter(PM).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function p_(s,e,i,r,l,c){let f=(m,d)=>i[d]?m.route.id!==i[d].route.id:!0,p=(m,d)=>i[d].pathname!==m.pathname||i[d].route.path?.endsWith("*")&&i[d].params["*"]!==m.params["*"];return c==="assets"?e.filter((m,d)=>f(m,d)||p(m,d)):c==="data"?e.filter((m,d)=>{let v=r.routes[m.route.id];if(!v||!v.hasLoader)return!1;if(f(m,d)||p(m,d))return!0;if(m.route.shouldRevalidate){let g=m.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:i[0]?.params||{},nextUrl:new URL(s,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function FM(s,e,{includeHydrateFallback:i}={}){return BM(s.map(r=>{let l=e.routes[r.route.id];if(!l)return[];let c=[l.module];return l.clientActionModule&&(c=c.concat(l.clientActionModule)),l.clientLoaderModule&&(c=c.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(c=c.concat(l.hydrateFallbackModule)),l.imports&&(c=c.concat(l.imports)),c}).flat(1))}function BM(s){return[...new Set(s)]}function zM(s){let e={},i=Object.keys(s).sort();for(let r of i)e[r]=s[r];return e}function HM(s,e){let i=new Set;return new Set(e),s.reduce((r,l)=>{let c=JSON.stringify(zM(l));return i.has(c)||(i.add(c),r.push({key:c,link:l})),r},[])}function Rv(){let s=oe.useContext(Xs);return sp(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function GM(){let s=oe.useContext(su);return sp(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var op=oe.createContext(void 0);op.displayName="FrameworkContext";function Cv(){let s=oe.useContext(op);return sp(s,"You must render this element inside a <HydratedRouter> element"),s}function VM(s,e){let i=oe.useContext(op),[r,l]=oe.useState(!1),[c,f]=oe.useState(!1),{onFocus:p,onBlur:m,onMouseEnter:d,onMouseLeave:v,onTouchStart:g}=e,_=oe.useRef(null);oe.useEffect(()=>{if(s==="render"&&f(!0),s==="viewport"){let C=y=>{y.forEach(w=>{f(w.isIntersecting)})},x=new IntersectionObserver(C,{threshold:.5});return _.current&&x.observe(_.current),()=>{x.disconnect()}}},[s]),oe.useEffect(()=>{if(r){let C=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(C)}}},[r]);let M=()=>{l(!0)},b=()=>{l(!1),f(!1)};return i?s!=="intent"?[c,_,{}]:[c,_,{onFocus:Ho(p,M),onBlur:Ho(m,b),onMouseEnter:Ho(d,M),onMouseLeave:Ho(v,b),onTouchStart:Ho(g,M)}]:[!1,_,{}]}function Ho(s,e){return i=>{s&&s(i),i.defaultPrevented||e(i)}}function kM({page:s,...e}){let{router:i}=Rv(),r=oe.useMemo(()=>dv(i.routes,s,i.basename),[i.routes,s,i.basename]);return r?oe.createElement(WM,{page:s,matches:r,...e}):null}function XM(s){let{manifest:e,routeModules:i}=Cv(),[r,l]=oe.useState([]);return oe.useEffect(()=>{let c=!1;return IM(s,e,i).then(f=>{c||l(f)}),()=>{c=!0}},[s,e,i]),r}function WM({page:s,matches:e,...i}){let r=Ca(),{future:l,manifest:c,routeModules:f}=Cv(),{basename:p}=Rv(),{loaderData:m,matches:d}=GM(),v=oe.useMemo(()=>p_(s,e,d,c,r,"data"),[s,e,d,c,r]),g=oe.useMemo(()=>p_(s,e,d,c,r,"assets"),[s,e,d,c,r]),_=oe.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let C=new Set,x=!1;if(e.forEach(w=>{let U=c.routes[w.route.id];!U||!U.hasLoader||(!v.some(D=>D.route.id===w.route.id)&&w.route.id in m&&f[w.route.id]?.shouldRevalidate||U.hasClientLoader?x=!0:C.add(w.route.id))}),C.size===0)return[];let y=LM(s,p,l.unstable_trailingSlashAwareDataRequests,"data");return x&&C.size>0&&y.searchParams.set("_routes",e.filter(w=>C.has(w.route.id)).map(w=>w.route.id).join(",")),[y.pathname+y.search]},[p,l.unstable_trailingSlashAwareDataRequests,m,r,c,v,e,s,f]),M=oe.useMemo(()=>FM(g,c),[g,c]),b=XM(g);return oe.createElement(oe.Fragment,null,_.map(C=>oe.createElement("link",{key:C,rel:"prefetch",as:"fetch",href:C,...i})),M.map(C=>oe.createElement("link",{key:C,rel:"modulepreload",href:C,...i})),b.map(({key:C,link:x})=>oe.createElement("link",{key:C,nonce:i.nonce,...x,crossOrigin:x.crossOrigin??i.crossOrigin})))}function qM(...s){return e=>{s.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var YM=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{YM&&(window.__reactRouterVersion="7.13.1")}catch{}function jM({basename:s,children:e,unstable_useTransitions:i,window:r}){let l=oe.useRef();l.current==null&&(l.current=Ry({window:r,v5Compat:!0}));let c=l.current,[f,p]=oe.useState({action:c.action,location:c.location}),m=oe.useCallback(d=>{i===!1?p(d):oe.startTransition(()=>p(d))},[i]);return oe.useLayoutEffect(()=>c.listen(m),[c,m]),oe.createElement(EM,{basename:s,children:e,location:f.location,navigationType:f.action,navigator:c,unstable_useTransitions:i})}var wv=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ai=oe.forwardRef(function({onClick:e,discover:i="render",prefetch:r="none",relative:l,reloadDocument:c,replace:f,unstable_mask:p,state:m,target:d,to:v,preventScrollReset:g,viewTransition:_,unstable_defaultShouldRevalidate:M,...b},C){let{basename:x,navigator:y,unstable_useTransitions:w}=oe.useContext(gi),U=typeof v=="string"&&wv.test(v),D=vv(v,x);v=D.to;let F=oM(v,{relative:l}),B=Ca(),I=null;if(p){let K=np(p,[],B.unstable_mask?B.unstable_mask.pathname:"/",!0);x!=="/"&&(K.pathname=K.pathname==="/"?x:Gi([x,K.pathname])),I=y.createHref(K)}let[T,N,re]=VM(r,b),H=JM(v,{replace:f,unstable_mask:p,state:m,target:d,preventScrollReset:g,relative:l,viewTransition:_,unstable_defaultShouldRevalidate:M,unstable_useTransitions:w});function Q(K){e&&e(K),K.defaultPrevented||H(K)}let ie=!(D.isExternal||c),fe=oe.createElement("a",{...b,...re,href:(ie?I:void 0)||D.absoluteURL||F,onClick:ie?Q:e,ref:qM(C,N),target:d,"data-discover":!U&&i==="render"?"true":void 0});return T&&!U?oe.createElement(oe.Fragment,null,fe,oe.createElement(kM,{page:F})):fe});ai.displayName="Link";var ZM=oe.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:r="",end:l=!1,style:c,to:f,viewTransition:p,children:m,...d},v){let g=nl(f,{relative:d.relative}),_=Ca(),M=oe.useContext(su),{navigator:b,basename:C}=oe.useContext(gi),x=M!=null&&iE(g)&&p===!0,y=b.encodeLocation?b.encodeLocation(g).pathname:g.pathname,w=_.pathname,U=M&&M.navigation&&M.navigation.location?M.navigation.location.pathname:null;i||(w=w.toLowerCase(),U=U?U.toLowerCase():null,y=y.toLowerCase()),U&&C&&(U=Ma(U,C)||U);const D=y!=="/"&&y.endsWith("/")?y.length-1:y.length;let F=w===y||!l&&w.startsWith(y)&&w.charAt(D)==="/",B=U!=null&&(U===y||!l&&U.startsWith(y)&&U.charAt(y.length)==="/"),I={isActive:F,isPending:B,isTransitioning:x},T=F?e:void 0,N;typeof r=="function"?N=r(I):N=[r,F?"active":null,B?"pending":null,x?"transitioning":null].filter(Boolean).join(" ");let re=typeof c=="function"?c(I):c;return oe.createElement(ai,{...d,"aria-current":T,className:N,ref:v,style:re,to:f,viewTransition:p},typeof m=="function"?m(I):m)});ZM.displayName="NavLink";var KM=oe.forwardRef(({discover:s="render",fetcherKey:e,navigate:i,reloadDocument:r,replace:l,state:c,method:f=Yc,action:p,onSubmit:m,relative:d,preventScrollReset:v,viewTransition:g,unstable_defaultShouldRevalidate:_,...M},b)=>{let{unstable_useTransitions:C}=oe.useContext(gi),x=tE(),y=nE(p,{relative:d}),w=f.toLowerCase()==="get"?"get":"post",U=typeof p=="string"&&wv.test(p),D=F=>{if(m&&m(F),F.defaultPrevented)return;F.preventDefault();let B=F.nativeEvent.submitter,I=B?.getAttribute("formmethod")||f,T=()=>x(B||F.currentTarget,{fetcherKey:e,method:I,navigate:i,replace:l,state:c,relative:d,preventScrollReset:v,viewTransition:g,unstable_defaultShouldRevalidate:_});C&&i!==!1?oe.startTransition(()=>T()):T()};return oe.createElement("form",{ref:b,method:w,action:y,onSubmit:r?m:D,...M,"data-discover":!U&&s==="render"?"true":void 0})});KM.displayName="Form";function QM(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Dv(s){let e=oe.useContext(Xs);return Jt(e,QM(s)),e}function JM(s,{target:e,replace:i,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,unstable_defaultShouldRevalidate:m,unstable_useTransitions:d}={}){let v=lM(),g=Ca(),_=nl(s,{relative:f});return oe.useCallback(M=>{if(wM(M,e)){M.preventDefault();let b=i!==void 0?i:Ko(g)===Ko(_),C=()=>v(s,{replace:b,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,unstable_defaultShouldRevalidate:m});d?oe.startTransition(()=>C()):C()}},[g,v,_,i,r,l,e,s,c,f,p,m,d])}var $M=0,eE=()=>`__${String(++$M)}__`;function tE(){let{router:s}=Dv("useSubmit"),{basename:e}=oe.useContext(gi),i=xM(),r=s.fetch,l=s.navigate;return oe.useCallback(async(c,f={})=>{let{action:p,method:m,encType:d,formData:v,body:g}=NM(c,e);if(f.navigate===!1){let _=f.fetcherKey||eE();await r(_,i,f.action||p,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:g,formMethod:f.method||m,formEncType:f.encType||d,flushSync:f.flushSync})}else await l(f.action||p,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:g,formMethod:f.method||m,formEncType:f.encType||d,replace:f.replace,state:f.state,fromRouteId:i,flushSync:f.flushSync,viewTransition:f.viewTransition})},[r,l,e,i])}function nE(s,{relative:e}={}){let{basename:i}=oe.useContext(gi),r=oe.useContext(Ra);Jt(r,"useFormAction must be used inside a RouteContext");let[l]=r.matches.slice(-1),c={...nl(s||".",{relative:e})},f=Ca();if(s==null){c.search=f.search;let p=new URLSearchParams(c.search),m=p.getAll("index");if(m.some(v=>v==="")){p.delete("index"),m.filter(g=>g).forEach(g=>p.append("index",g));let v=p.toString();c.search=v?`?${v}`:""}}return(!s||s===".")&&l.route.index&&(c.search=c.search?c.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(c.pathname=c.pathname==="/"?i:Gi([i,c.pathname])),Ko(c)}function iE(s,{relative:e}={}){let i=oe.useContext(Sv);Jt(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Dv("useViewTransitionState"),l=nl(s,{relative:e});if(!i.isTransitioning)return!1;let c=Ma(i.currentLocation.pathname,r)||i.currentLocation.pathname,f=Ma(i.nextLocation.pathname,r)||i.nextLocation.pathname;return tu(l.pathname,f)!=null||tu(l.pathname,c)!=null}const lp="183",aE=0,m_=1,rE=2,Zc=1,sE=2,jo=3,cr=0,Wn=1,_a=2,xa=0,Is=1,od=2,g_=3,__=4,oE=5,Pr=100,lE=101,cE=102,uE=103,fE=104,hE=200,dE=201,pE=202,mE=203,ld=204,cd=205,gE=206,_E=207,vE=208,xE=209,SE=210,yE=211,ME=212,EE=213,bE=214,ud=0,fd=1,hd=2,Bs=3,dd=4,pd=5,md=6,gd=7,Uv=0,TE=1,AE=2,Vi=0,Nv=1,Lv=2,Ov=3,Pv=4,Iv=5,Fv=6,Bv=7,zv=300,zr=301,zs=302,Ah=303,Rh=304,lu=306,_d=1e3,va=1001,vd=1002,Tn=1003,RE=1004,yc=1005,wn=1006,Ch=1007,Fr=1008,mi=1009,Hv=1010,Gv=1011,Qo=1012,cp=1013,Wi=1014,zi=1015,Ea=1016,up=1017,fp=1018,Jo=1020,Vv=35902,kv=35899,Xv=1021,Wv=1022,wi=1023,ba=1026,Br=1027,qv=1028,hp=1029,Hs=1030,dp=1031,pp=1033,Kc=33776,Qc=33777,Jc=33778,$c=33779,xd=35840,Sd=35841,yd=35842,Md=35843,Ed=36196,bd=37492,Td=37496,Ad=37488,Rd=37489,Cd=37490,wd=37491,Dd=37808,Ud=37809,Nd=37810,Ld=37811,Od=37812,Pd=37813,Id=37814,Fd=37815,Bd=37816,zd=37817,Hd=37818,Gd=37819,Vd=37820,kd=37821,Xd=36492,Wd=36494,qd=36495,Yd=36283,jd=36284,Zd=36285,Kd=36286,CE=3200,wE=0,DE=1,or="",pi="srgb",Gs="srgb-linear",nu="linear",zt="srgb",Ms=7680,v_=519,UE=512,NE=513,LE=514,mp=515,OE=516,PE=517,gp=518,IE=519,x_=35044,S_="300 es",Hi=2e3,iu=2001;function FE(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function au(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function BE(){const s=au("canvas");return s.style.display="block",s}const y_={};function M_(...s){const e="THREE."+s.shift();console.log(e,...s)}function Yv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ht(...s){s=Yv(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Ut(...s){s=Yv(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function ru(...s){const e=s.join(" ");e in y_||(y_[e]=!0,ht(...s))}function zE(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const HE={[ud]:fd,[hd]:md,[dd]:gd,[Bs]:pd,[fd]:ud,[md]:hd,[gd]:dd,[pd]:Bs};class Ws{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=Math.PI/180,Qd=180/Math.PI;function il(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function bt(s,e,i){return Math.max(e,Math.min(i,s))}function GE(s,e){return(s%e+e)%e}function Dh(s,e,i){return(1-i)*s+i*e}function Go(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class kt{constructor(e=0,i=0){kt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*r-f*l+e.x,this.y=c*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,f,p){let m=r[l+0],d=r[l+1],v=r[l+2],g=r[l+3],_=c[f+0],M=c[f+1],b=c[f+2],C=c[f+3];if(g!==C||m!==_||d!==M||v!==b){let x=m*_+d*M+v*b+g*C;x<0&&(_=-_,M=-M,b=-b,C=-C,x=-x);let y=1-p;if(x<.9995){const w=Math.acos(x),U=Math.sin(w);y=Math.sin(y*w)/U,p=Math.sin(p*w)/U,m=m*y+_*p,d=d*y+M*p,v=v*y+b*p,g=g*y+C*p}else{m=m*y+_*p,d=d*y+M*p,v=v*y+b*p,g=g*y+C*p;const w=1/Math.sqrt(m*m+d*d+v*v+g*g);m*=w,d*=w,v*=w,g*=w}}e[i]=m,e[i+1]=d,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,c,f){const p=r[l],m=r[l+1],d=r[l+2],v=r[l+3],g=c[f],_=c[f+1],M=c[f+2],b=c[f+3];return e[i]=p*b+v*g+m*M-d*_,e[i+1]=m*b+v*_+d*g-p*M,e[i+2]=d*b+v*M+p*_-m*g,e[i+3]=v*b-p*g-m*_-d*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,f=e._order,p=Math.cos,m=Math.sin,d=p(r/2),v=p(l/2),g=p(c/2),_=m(r/2),M=m(l/2),b=m(c/2);switch(f){case"XYZ":this._x=_*v*g+d*M*b,this._y=d*M*g-_*v*b,this._z=d*v*b+_*M*g,this._w=d*v*g-_*M*b;break;case"YXZ":this._x=_*v*g+d*M*b,this._y=d*M*g-_*v*b,this._z=d*v*b-_*M*g,this._w=d*v*g+_*M*b;break;case"ZXY":this._x=_*v*g-d*M*b,this._y=d*M*g+_*v*b,this._z=d*v*b+_*M*g,this._w=d*v*g-_*M*b;break;case"ZYX":this._x=_*v*g-d*M*b,this._y=d*M*g+_*v*b,this._z=d*v*b-_*M*g,this._w=d*v*g+_*M*b;break;case"YZX":this._x=_*v*g+d*M*b,this._y=d*M*g+_*v*b,this._z=d*v*b-_*M*g,this._w=d*v*g-_*M*b;break;case"XZY":this._x=_*v*g-d*M*b,this._y=d*M*g-_*v*b,this._z=d*v*b+_*M*g,this._w=d*v*g+_*M*b;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],f=i[1],p=i[5],m=i[9],d=i[2],v=i[6],g=i[10],_=r+p+g;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(v-m)*M,this._y=(c-d)*M,this._z=(f-l)*M}else if(r>p&&r>g){const M=2*Math.sqrt(1+r-p-g);this._w=(v-m)/M,this._x=.25*M,this._y=(l+f)/M,this._z=(c+d)/M}else if(p>g){const M=2*Math.sqrt(1+p-r-g);this._w=(c-d)/M,this._x=(l+f)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+g-r-p);this._w=(f-l)/M,this._x=(c+d)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,f=e._w,p=i._x,m=i._y,d=i._z,v=i._w;return this._x=r*v+f*p+l*d-c*m,this._y=l*v+f*m+c*p-r*d,this._z=c*v+f*d+r*m-l*p,this._w=f*v-r*p-l*m-c*d,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,c=e._z,f=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,c=-c,f=-f,p=-p);let m=1-i;if(p<.9995){const d=Math.acos(p),v=Math.sin(d);m=Math.sin(m*d)/v,i=Math.sin(i*d)/v,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{constructor(e=0,i=0,r=0){le.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(E_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(E_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,f=e.y,p=e.z,m=e.w,d=2*(f*l-p*r),v=2*(p*i-c*l),g=2*(c*r-f*i);return this.x=i+m*d+f*g-p*v,this.y=r+m*v+p*d-c*g,this.z=l+m*g+c*v-f*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this.z=bt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this.z=bt(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,f=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*f-r*m,this.z=r*p-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uh=new le,E_=new qs;class _t{constructor(e,i,r,l,c,f,p,m,d){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,d)}set(e,i,r,l,c,f,p,m,d){const v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=i,v[4]=c,v[5]=m,v[6]=r,v[7]=f,v[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[3],m=r[6],d=r[1],v=r[4],g=r[7],_=r[2],M=r[5],b=r[8],C=l[0],x=l[3],y=l[6],w=l[1],U=l[4],D=l[7],F=l[2],B=l[5],I=l[8];return c[0]=f*C+p*w+m*F,c[3]=f*x+p*U+m*B,c[6]=f*y+p*D+m*I,c[1]=d*C+v*w+g*F,c[4]=d*x+v*U+g*B,c[7]=d*y+v*D+g*I,c[2]=_*C+M*w+b*F,c[5]=_*x+M*U+b*B,c[8]=_*y+M*D+b*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],d=e[7],v=e[8];return i*f*v-i*p*d-r*c*v+r*p*m+l*c*d-l*f*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],d=e[7],v=e[8],g=v*f-p*d,_=p*m-v*c,M=d*c-f*m,b=i*g+r*_+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=g*C,e[1]=(l*d-v*r)*C,e[2]=(p*r-l*f)*C,e[3]=_*C,e[4]=(v*i-l*m)*C,e[5]=(l*c-p*i)*C,e[6]=M*C,e[7]=(r*m-d*i)*C,e[8]=(f*i-r*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,f,p){const m=Math.cos(c),d=Math.sin(c);return this.set(r*m,r*d,-r*(m*f+d*p)+f+e,-l*d,l*m,-l*(-d*f+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(Nh.makeScale(e,i)),this}rotate(e){return this.premultiply(Nh.makeRotation(-e)),this}translate(e,i){return this.premultiply(Nh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nh=new _t,b_=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VE(){const s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===zt&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===zt&&(l.r=Fs(l.r),l.g=Fs(l.g),l.b=Fs(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===or?nu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return ru("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return ru("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Gs]:{primaries:e,whitePoint:r,transfer:nu,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:r,transfer:zt,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),s}const At=VE();function Sa(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Es;class kE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Es===void 0&&(Es=au("canvas")),Es.width=e.width,Es.height=e.height;const l=Es.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Es}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=au("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=Sa(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Sa(i[r]/255)*255):i[r]=Sa(i[r]);return{data:i,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let XE=0;class _p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=il(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,p=l.length;f<p;f++)l[f].isDataTexture?c.push(Lh(l[f].image)):c.push(Lh(l[f]))}else c=Lh(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Lh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kE.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let WE=0;const Oh=new le;class In extends Ws{constructor(e=In.DEFAULT_IMAGE,i=In.DEFAULT_MAPPING,r=va,l=va,c=wn,f=Fr,p=wi,m=mi,d=In.DEFAULT_ANISOTROPY,v=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=il(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=d,this.format=p,this.internalFormat=null,this.type=m,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){ht(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ht(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _d:e.x=e.x-Math.floor(e.x);break;case va:e.x=e.x<0?0:1;break;case vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _d:e.y=e.y-Math.floor(e.y);break;case va:e.y=e.y<0?0:1;break;case vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=zv;In.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,i=0,r=0,l=1){an.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,d=m[0],v=m[4],g=m[8],_=m[1],M=m[5],b=m[9],C=m[2],x=m[6],y=m[10];if(Math.abs(v-_)<.01&&Math.abs(g-C)<.01&&Math.abs(b-x)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+C)<.1&&Math.abs(b+x)<.1&&Math.abs(d+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(d+1)/2,D=(M+1)/2,F=(y+1)/2,B=(v+_)/4,I=(g+C)/4,T=(b+x)/4;return U>D&&U>F?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=B/r,c=I/r):D>F?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=B/l,c=T/l):F<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),r=I/c,l=T/c),this.set(r,l,c,i),this}let w=Math.sqrt((x-b)*(x-b)+(g-C)*(g-C)+(_-v)*(_-v));return Math.abs(w)<.001&&(w=1),this.x=(x-b)/w,this.y=(g-C)/w,this.z=(_-v)/w,this.w=Math.acos((d+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this.z=bt(this.z,e.z,i.z),this.w=bt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this.z=bt(this.z,e,i),this.w=bt(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qE extends Ws{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new an(0,0,e,i),this.scissorTest=!1,this.viewport=new an(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},c=new In(l),f=r.count;for(let p=0;p<f;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new _p(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends qE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class jv extends In{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YE extends In{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn{constructor(e,i,r,l,c,f,p,m,d,v,g,_,M,b,C,x){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,d,v,g,_,M,b,C,x)}set(e,i,r,l,c,f,p,m,d,v,g,_,M,b,C,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=c,y[5]=f,y[9]=p,y[13]=m,y[2]=d,y[6]=v,y[10]=g,y[14]=_,y[3]=M,y[7]=b,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,r=e.elements,l=1/bs.setFromMatrixColumn(e,0).length(),c=1/bs.setFromMatrixColumn(e,1).length(),f=1/bs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,f=Math.cos(r),p=Math.sin(r),m=Math.cos(l),d=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const _=f*v,M=f*g,b=p*v,C=p*g;i[0]=m*v,i[4]=-m*g,i[8]=d,i[1]=M+b*d,i[5]=_-C*d,i[9]=-p*m,i[2]=C-_*d,i[6]=b+M*d,i[10]=f*m}else if(e.order==="YXZ"){const _=m*v,M=m*g,b=d*v,C=d*g;i[0]=_+C*p,i[4]=b*p-M,i[8]=f*d,i[1]=f*g,i[5]=f*v,i[9]=-p,i[2]=M*p-b,i[6]=C+_*p,i[10]=f*m}else if(e.order==="ZXY"){const _=m*v,M=m*g,b=d*v,C=d*g;i[0]=_-C*p,i[4]=-f*g,i[8]=b+M*p,i[1]=M+b*p,i[5]=f*v,i[9]=C-_*p,i[2]=-f*d,i[6]=p,i[10]=f*m}else if(e.order==="ZYX"){const _=f*v,M=f*g,b=p*v,C=p*g;i[0]=m*v,i[4]=b*d-M,i[8]=_*d+C,i[1]=m*g,i[5]=C*d+_,i[9]=M*d-b,i[2]=-d,i[6]=p*m,i[10]=f*m}else if(e.order==="YZX"){const _=f*m,M=f*d,b=p*m,C=p*d;i[0]=m*v,i[4]=C-_*g,i[8]=b*g+M,i[1]=g,i[5]=f*v,i[9]=-p*v,i[2]=-d*v,i[6]=M*g+b,i[10]=_-C*g}else if(e.order==="XZY"){const _=f*m,M=f*d,b=p*m,C=p*d;i[0]=m*v,i[4]=-g,i[8]=d*v,i[1]=_*g+C,i[5]=f*v,i[9]=M*g-b,i[2]=b*g-M,i[6]=p*v,i[10]=C*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jE,e,ZE)}lookAt(e,i,r){const l=this.elements;return ni.subVectors(e,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),tr.crossVectors(r,ni),tr.lengthSq()===0&&(Math.abs(r.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),tr.crossVectors(r,ni)),tr.normalize(),Mc.crossVectors(ni,tr),l[0]=tr.x,l[4]=Mc.x,l[8]=ni.x,l[1]=tr.y,l[5]=Mc.y,l[9]=ni.y,l[2]=tr.z,l[6]=Mc.z,l[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[4],m=r[8],d=r[12],v=r[1],g=r[5],_=r[9],M=r[13],b=r[2],C=r[6],x=r[10],y=r[14],w=r[3],U=r[7],D=r[11],F=r[15],B=l[0],I=l[4],T=l[8],N=l[12],re=l[1],H=l[5],Q=l[9],ie=l[13],fe=l[2],K=l[6],O=l[10],z=l[14],he=l[3],$=l[7],ye=l[11],P=l[15];return c[0]=f*B+p*re+m*fe+d*he,c[4]=f*I+p*H+m*K+d*$,c[8]=f*T+p*Q+m*O+d*ye,c[12]=f*N+p*ie+m*z+d*P,c[1]=v*B+g*re+_*fe+M*he,c[5]=v*I+g*H+_*K+M*$,c[9]=v*T+g*Q+_*O+M*ye,c[13]=v*N+g*ie+_*z+M*P,c[2]=b*B+C*re+x*fe+y*he,c[6]=b*I+C*H+x*K+y*$,c[10]=b*T+C*Q+x*O+y*ye,c[14]=b*N+C*ie+x*z+y*P,c[3]=w*B+U*re+D*fe+F*he,c[7]=w*I+U*H+D*K+F*$,c[11]=w*T+U*Q+D*O+F*ye,c[15]=w*N+U*ie+D*z+F*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],f=e[1],p=e[5],m=e[9],d=e[13],v=e[2],g=e[6],_=e[10],M=e[14],b=e[3],C=e[7],x=e[11],y=e[15],w=m*M-d*_,U=p*M-d*g,D=p*_-m*g,F=f*M-d*v,B=f*_-m*v,I=f*g-p*v;return i*(C*w-x*U+y*D)-r*(b*w-x*F+y*B)+l*(b*U-C*F+y*I)-c*(b*D-C*B+x*I)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],d=e[7],v=e[8],g=e[9],_=e[10],M=e[11],b=e[12],C=e[13],x=e[14],y=e[15],w=i*p-r*f,U=i*m-l*f,D=i*d-c*f,F=r*m-l*p,B=r*d-c*p,I=l*d-c*m,T=v*C-g*b,N=v*x-_*b,re=v*y-M*b,H=g*x-_*C,Q=g*y-M*C,ie=_*y-M*x,fe=w*ie-U*Q+D*H+F*re-B*N+I*T;if(fe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/fe;return e[0]=(p*ie-m*Q+d*H)*K,e[1]=(l*Q-r*ie-c*H)*K,e[2]=(C*I-x*B+y*F)*K,e[3]=(_*B-g*I-M*F)*K,e[4]=(m*re-f*ie-d*N)*K,e[5]=(i*ie-l*re+c*N)*K,e[6]=(x*D-b*I-y*U)*K,e[7]=(v*I-_*D+M*U)*K,e[8]=(f*Q-p*re+d*T)*K,e[9]=(r*re-i*Q-c*T)*K,e[10]=(b*B-C*D+y*w)*K,e[11]=(g*D-v*B-M*w)*K,e[12]=(p*N-f*H-m*T)*K,e[13]=(i*H-r*N+l*T)*K,e[14]=(C*U-b*F-x*w)*K,e[15]=(v*F-g*U+_*w)*K,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=e.x,p=e.y,m=e.z,d=c*f,v=c*p;return this.set(d*f+r,d*p-l*m,d*m+l*p,0,d*p+l*m,v*p+r,v*m-l*f,0,d*m-l*p,v*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,f){return this.set(1,r,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,f=i._y,p=i._z,m=i._w,d=c+c,v=f+f,g=p+p,_=c*d,M=c*v,b=c*g,C=f*v,x=f*g,y=p*g,w=m*d,U=m*v,D=m*g,F=r.x,B=r.y,I=r.z;return l[0]=(1-(C+y))*F,l[1]=(M+D)*F,l[2]=(b-U)*F,l[3]=0,l[4]=(M-D)*B,l[5]=(1-(_+y))*B,l[6]=(x+w)*B,l[7]=0,l[8]=(b+U)*I,l[9]=(x-w)*I,l[10]=(1-(_+C))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinant();if(c===0)return r.set(1,1,1),i.identity(),this;let f=bs.set(l[0],l[1],l[2]).length();const p=bs.set(l[4],l[5],l[6]).length(),m=bs.set(l[8],l[9],l[10]).length();c<0&&(f=-f),bi.copy(this);const d=1/f,v=1/p,g=1/m;return bi.elements[0]*=d,bi.elements[1]*=d,bi.elements[2]*=d,bi.elements[4]*=v,bi.elements[5]*=v,bi.elements[6]*=v,bi.elements[8]*=g,bi.elements[9]*=g,bi.elements[10]*=g,i.setFromRotationMatrix(bi),r.x=f,r.y=p,r.z=m,this}makePerspective(e,i,r,l,c,f,p=Hi,m=!1){const d=this.elements,v=2*c/(i-e),g=2*c/(r-l),_=(i+e)/(i-e),M=(r+l)/(r-l);let b,C;if(m)b=c/(f-c),C=f*c/(f-c);else if(p===Hi)b=-(f+c)/(f-c),C=-2*f*c/(f-c);else if(p===iu)b=-f/(f-c),C=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return d[0]=v,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=g,d[9]=M,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=C,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,i,r,l,c,f,p=Hi,m=!1){const d=this.elements,v=2/(i-e),g=2/(r-l),_=-(i+e)/(i-e),M=-(r+l)/(r-l);let b,C;if(m)b=1/(f-c),C=f/(f-c);else if(p===Hi)b=-2/(f-c),C=-(f+c)/(f-c);else if(p===iu)b=-1/(f-c),C=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return d[0]=v,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=g,d[9]=0,d[13]=M,d[2]=0,d[6]=0,d[10]=b,d[14]=C,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const bs=new le,bi=new rn,jE=new le(0,0,0),ZE=new le(1,1,1),tr=new le,Mc=new le,ni=new le,A_=new rn,R_=new qs;class Ta{constructor(e=0,i=0,r=0,l=Ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],f=l[4],p=l[8],m=l[1],d=l[5],v=l[9],g=l[2],_=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,d)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(bt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-f,d)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-bt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,d));break;case"YZX":this._z=Math.asin(bt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,d),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return A_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(A_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return R_.setFromEuler(this),this.setFromQuaternion(R_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ta.DEFAULT_ORDER="XYZ";class Zv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let KE=0;const C_=new le,Ts=new qs,ha=new rn,Ec=new le,Vo=new le,QE=new le,JE=new qs,w_=new le(1,0,0),D_=new le(0,1,0),U_=new le(0,0,1),N_={type:"added"},$E={type:"removed"},As={type:"childadded",child:null},Ph={type:"childremoved",child:null};class qn extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qn.DEFAULT_UP.clone();const e=new le,i=new Ta,r=new qs,l=new le(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new rn},normalMatrix:{value:new _t}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ts.setFromAxisAngle(e,i),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,i){return Ts.setFromAxisAngle(e,i),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(w_,e)}rotateY(e){return this.rotateOnAxis(D_,e)}rotateZ(e){return this.rotateOnAxis(U_,e)}translateOnAxis(e,i){return C_.copy(e).applyQuaternion(this.quaternion),this.position.add(C_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(w_,e)}translateY(e){return this.translateOnAxis(D_,e)}translateZ(e){return this.translateOnAxis(U_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Ec.copy(e):Ec.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(Vo,Ec,this.up):ha.lookAt(Ec,Vo,this.up),this.quaternion.setFromRotationMatrix(ha),l&&(ha.extractRotation(l.matrixWorld),Ts.setFromRotationMatrix(ha),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N_),As.child=e,this.dispatchEvent(As),As.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent($E),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N_),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,QE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,JE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let d=0,v=m.length;d<v;d++){const g=m[d];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,d=this.material.length;m<d;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=f(e.geometries),m=f(e.materials),d=f(e.textures),v=f(e.images),g=f(e.shapes),_=f(e.skeletons),M=f(e.animations),b=f(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),d.length>0&&(r.textures=d),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),_.length>0&&(r.skeletons=_),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function f(p){const m=[];for(const d in p){const v=p[d];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}qn.DEFAULT_UP=new le(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bc extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eb={type:"move"};class Ih{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,f=null;const p=this._targetRay,m=this._grip,d=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(d&&e.hand){f=!0;for(const C of e.hand.values()){const x=i.getJointPose(C,r),y=this._getHandJoint(d,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],_=v.position.distanceTo(g.position),M=.02,b=.005;d.inputState.pinching&&_>M+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=M-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),d!==null&&(d.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new bc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Fh(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Nt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=At.workingColorSpace){return this.r=e,this.g=i,this.b=r,At.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=At.workingColorSpace){if(e=GE(e,1),i=bt(i,0,1),r=bt(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=Fh(f,c,e+1/3),this.g=Fh(f,c,e),this.b=Fh(f,c,e-1/3)}return At.colorSpaceToWorking(this,l),this}setStyle(e,i=pi){function r(c){c!==void 0&&parseFloat(c)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],p=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ht("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=pi){const r=Kv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return At.workingToColorSpace(Cn.copy(this),e),Math.round(bt(Cn.r*255,0,255))*65536+Math.round(bt(Cn.g*255,0,255))*256+Math.round(bt(Cn.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=At.workingColorSpace){At.workingToColorSpace(Cn.copy(this),i);const r=Cn.r,l=Cn.g,c=Cn.b,f=Math.max(r,l,c),p=Math.min(r,l,c);let m,d;const v=(p+f)/2;if(p===f)m=0,d=0;else{const g=f-p;switch(d=v<=.5?g/(f+p):g/(2-f-p),f){case r:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-r)/g+2;break;case c:m=(r-l)/g+4;break}m/=6}return e.h=m,e.s=d,e.l=v,e}getRGB(e,i=At.workingColorSpace){return At.workingToColorSpace(Cn.copy(this),i),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=pi){At.workingToColorSpace(Cn.copy(this),e);const i=Cn.r,r=Cn.g,l=Cn.b;return e!==pi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(Tc);const r=Dh(nr.h,Tc.h,i),l=Dh(nr.s,Tc.s,i),c=Dh(nr.l,Tc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Nt;Nt.NAMES=Kv;class tb extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ta,this.environmentIntensity=1,this.environmentRotation=new Ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ti=new le,da=new le,Bh=new le,pa=new le,Rs=new le,Cs=new le,L_=new le,zh=new le,Hh=new le,Gh=new le,Vh=new an,kh=new an,Xh=new an;class Ci{constructor(e=new le,i=new le,r=new le){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ti.subVectors(e,i),l.cross(Ti);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ti.subVectors(l,i),da.subVectors(r,i),Bh.subVectors(e,i);const f=Ti.dot(Ti),p=Ti.dot(da),m=Ti.dot(Bh),d=da.dot(da),v=da.dot(Bh),g=f*d-p*p;if(g===0)return c.set(0,0,0),null;const _=1/g,M=(d*m-p*v)*_,b=(f*v-p*m)*_;return c.set(1-M-b,b,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,i,r,l,c,f,p,m){return this.getBarycoord(e,i,r,l,pa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,pa.x),m.addScaledVector(f,pa.y),m.addScaledVector(p,pa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,f){return Vh.setScalar(0),kh.setScalar(0),Xh.setScalar(0),Vh.fromBufferAttribute(e,i),kh.fromBufferAttribute(e,r),Xh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Vh,c.x),f.addScaledVector(kh,c.y),f.addScaledVector(Xh,c.z),f}static isFrontFacing(e,i,r,l){return Ti.subVectors(r,i),da.subVectors(e,i),Ti.cross(da).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),da.subVectors(this.a,this.b),Ti.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ci.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ci.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let f,p;Rs.subVectors(l,r),Cs.subVectors(c,r),zh.subVectors(e,r);const m=Rs.dot(zh),d=Cs.dot(zh);if(m<=0&&d<=0)return i.copy(r);Hh.subVectors(e,l);const v=Rs.dot(Hh),g=Cs.dot(Hh);if(v>=0&&g<=v)return i.copy(l);const _=m*g-v*d;if(_<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(r).addScaledVector(Rs,f);Gh.subVectors(e,c);const M=Rs.dot(Gh),b=Cs.dot(Gh);if(b>=0&&M<=b)return i.copy(c);const C=M*d-m*b;if(C<=0&&d>=0&&b<=0)return p=d/(d-b),i.copy(r).addScaledVector(Cs,p);const x=v*b-M*g;if(x<=0&&g-v>=0&&M-b>=0)return L_.subVectors(c,l),p=(g-v)/(g-v+(M-b)),i.copy(l).addScaledVector(L_,p);const y=1/(x+C+_);return f=C*y,p=_*y,i.copy(r).addScaledVector(Rs,f).addScaledVector(Cs,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class al{constructor(e=new le(1/0,1/0,1/0),i=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,p=c.count;f<p;f++)e.isMesh===!0?e.getVertexPosition(f,Ai):Ai.fromBufferAttribute(c,f),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ac.copy(r.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Rc.subVectors(this.max,ko),ws.subVectors(e.a,ko),Ds.subVectors(e.b,ko),Us.subVectors(e.c,ko),ir.subVectors(Ds,ws),ar.subVectors(Us,Ds),Cr.subVectors(ws,Us);let i=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-Cr.z,Cr.y,ir.z,0,-ir.x,ar.z,0,-ar.x,Cr.z,0,-Cr.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-Cr.y,Cr.x,0];return!Wh(i,ws,Ds,Us,Rc)||(i=[1,0,0,0,1,0,0,0,1],!Wh(i,ws,Ds,Us,Rc))?!1:(Cc.crossVectors(ir,ar),i=[Cc.x,Cc.y,Cc.z],Wh(i,ws,Ds,Us,Rc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ma=[new le,new le,new le,new le,new le,new le,new le,new le],Ai=new le,Ac=new al,ws=new le,Ds=new le,Us=new le,ir=new le,ar=new le,Cr=new le,ko=new le,Rc=new le,Cc=new le,wr=new le;function Wh(s,e,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){wr.fromArray(s,c);const p=l.x*Math.abs(wr.x)+l.y*Math.abs(wr.y)+l.z*Math.abs(wr.z),m=e.dot(wr),d=i.dot(wr),v=r.dot(wr);if(Math.max(-Math.max(m,d,v),Math.min(m,d,v))>p)return!1}return!0}const dn=new le,wc=new kt;let nb=0;class Xn{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=x_,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)wc.fromBufferAttribute(this,i),wc.applyMatrix3(e),this.setXY(i,wc.x,wc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Go(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=kn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Go(i,this.array)),i}setX(e,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Go(i,this.array)),i}setY(e,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Go(i,this.array)),i}setZ(e,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Go(i,this.array)),i}setW(e,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=kn(i,this.array),r=kn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=kn(i,this.array),r=kn(r,this.array),l=kn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=kn(i,this.array),r=kn(r,this.array),l=kn(l,this.array),c=kn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==x_&&(e.usage=this.usage),e}}class Qv extends Xn{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Jv extends Xn{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class ya extends Xn{constructor(e,i,r){super(new Float32Array(e),i,r)}}const ib=new al,Xo=new le,qh=new le;class cu{constructor(e=new le,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ib.setFromPoints(e).getCenter(r);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);const i=Xo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Xo,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(qh)),this.expandByPoint(Xo.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ab=0;const di=new rn,Yh=new qn,Ns=new le,ii=new al,Wo=new al,Sn=new le;class Di extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FE(e)?Jv:Qv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new _t().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,i,r){return di.makeTranslation(e,i,r),this.applyMatrix4(di),this}scale(e,i,r){return di.makeScale(e,i,r),this.applyMatrix4(di),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new ya(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const p=i[c];Wo.setFromBufferAttribute(p),this.morphTargetsRelative?(Sn.addVectors(ii.min,Wo.min),ii.expandByPoint(Sn),Sn.addVectors(ii.max,Wo.max),ii.expandByPoint(Sn)):(ii.expandByPoint(Wo.min),ii.expandByPoint(Wo.max))}ii.getCenter(r);let l=0;for(let c=0,f=e.count;c<f;c++)Sn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(Sn));if(i)for(let c=0,f=i.length;c<f;c++){const p=i[c],m=this.morphTargetsRelative;for(let d=0,v=p.count;d<v;d++)Sn.fromBufferAttribute(p,d),m&&(Ns.fromBufferAttribute(e,d),Sn.add(Ns)),l=Math.max(l,r.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),p=[],m=[];for(let T=0;T<r.count;T++)p[T]=new le,m[T]=new le;const d=new le,v=new le,g=new le,_=new kt,M=new kt,b=new kt,C=new le,x=new le;function y(T,N,re){d.fromBufferAttribute(r,T),v.fromBufferAttribute(r,N),g.fromBufferAttribute(r,re),_.fromBufferAttribute(c,T),M.fromBufferAttribute(c,N),b.fromBufferAttribute(c,re),v.sub(d),g.sub(d),M.sub(_),b.sub(_);const H=1/(M.x*b.y-b.x*M.y);isFinite(H)&&(C.copy(v).multiplyScalar(b.y).addScaledVector(g,-M.y).multiplyScalar(H),x.copy(g).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(H),p[T].add(C),p[N].add(C),p[re].add(C),m[T].add(x),m[N].add(x),m[re].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,N=w.length;T<N;++T){const re=w[T],H=re.start,Q=re.count;for(let ie=H,fe=H+Q;ie<fe;ie+=3)y(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}const U=new le,D=new le,F=new le,B=new le;function I(T){F.fromBufferAttribute(l,T),B.copy(F);const N=p[T];U.copy(N),U.sub(F.multiplyScalar(F.dot(N))).normalize(),D.crossVectors(B,N);const H=D.dot(m[T])<0?-1:1;f.setXYZW(T,U.x,U.y,U.z,H)}for(let T=0,N=w.length;T<N;++T){const re=w[T],H=re.start,Q=re.count;for(let ie=H,fe=H+Q;ie<fe;ie+=3)I(e.getX(ie+0)),I(e.getX(ie+1)),I(e.getX(ie+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Xn(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,M=r.count;_<M;_++)r.setXYZ(_,0,0,0);const l=new le,c=new le,f=new le,p=new le,m=new le,d=new le,v=new le,g=new le;if(e)for(let _=0,M=e.count;_<M;_+=3){const b=e.getX(_+0),C=e.getX(_+1),x=e.getX(_+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,x),v.subVectors(f,c),g.subVectors(l,c),v.cross(g),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,x),p.add(v),m.add(v),d.add(v),r.setXYZ(b,p.x,p.y,p.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(x,d.x,d.y,d.z)}else for(let _=0,M=i.count;_<M;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),f.fromBufferAttribute(i,_+2),v.subVectors(f,c),g.subVectors(l,c),v.cross(g),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Sn.fromBufferAttribute(e,i),Sn.normalize(),e.setXYZ(i,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(p,m){const d=p.array,v=p.itemSize,g=p.normalized,_=new d.constructor(m.length*v);let M=0,b=0;for(let C=0,x=m.length;C<x;C++){p.isInterleavedBufferAttribute?M=m[C]*p.data.stride+p.offset:M=m[C]*v;for(let y=0;y<v;y++)_[b++]=d[M++]}return new Xn(_,v,g)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Di,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],d=e(m,r);i.setAttribute(p,d)}const c=this.morphAttributes;for(const p in c){const m=[],d=c[p];for(let v=0,g=d.length;v<g;v++){const _=d[v],M=e(_,r);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let p=0,m=f.length;p<m;p++){const d=f[p];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const d in m)m[d]!==void 0&&(e[d]=m[d]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const d=r[m];e.data.attributes[m]=d.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const d=this.morphAttributes[m],v=[];for(let g=0,_=d.length;g<_;g++){const M=d[g];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const d in l){const v=l[d];this.setAttribute(d,v.clone(i))}const c=e.morphAttributes;for(const d in c){const v=[],g=c[d];for(let _=0,M=g.length;_<M;_++)v.push(g[_].clone(i));this.morphAttributes[d]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let d=0,v=f.length;d<v;d++){const g=f[d];this.addGroup(g.start,g.count,g.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let rb=0;class rl extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=il(),this.name="",this.type="Material",this.blending=Is,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ld,this.blendDst=cd,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){ht(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ht(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(r.blending=this.blending),this.side!==cr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ld&&(r.blendSrc=this.blendSrc),this.blendDst!==cd&&(r.blendDst=this.blendDst),this.blendEquation!==Pr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==v_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const p in c){const m=c[p];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ga=new le,jh=new le,Dc=new le,rr=new le,Zh=new le,Uc=new le,Kh=new le;class $v{constructor(e=new le,i=new le(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){jh.copy(e).add(i).multiplyScalar(.5),Dc.copy(i).sub(e).normalize(),rr.copy(this.origin).sub(jh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Dc),p=rr.dot(this.direction),m=-rr.dot(Dc),d=rr.lengthSq(),v=Math.abs(1-f*f);let g,_,M,b;if(v>0)if(g=f*m-p,_=f*p-m,b=c*v,g>=0)if(_>=-b)if(_<=b){const C=1/v;g*=C,_*=C,M=g*(g+f*_+2*p)+_*(f*g+_+2*m)+d}else _=c,g=Math.max(0,-(f*_+p)),M=-g*g+_*(_+2*m)+d;else _=-c,g=Math.max(0,-(f*_+p)),M=-g*g+_*(_+2*m)+d;else _<=-b?(g=Math.max(0,-(-f*c+p)),_=g>0?-c:Math.min(Math.max(-c,-m),c),M=-g*g+_*(_+2*m)+d):_<=b?(g=0,_=Math.min(Math.max(-c,-m),c),M=_*(_+2*m)+d):(g=Math.max(0,-(f*c+p)),_=g>0?c:Math.min(Math.max(-c,-m),c),M=-g*g+_*(_+2*m)+d);else _=f>0?-c:c,g=Math.max(0,-(f*_+p)),M=-g*g+_*(_+2*m)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(jh).addScaledVector(Dc,_),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const r=ga.dot(this.direction),l=ga.dot(ga)-r*r,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),p=r-f,m=r+f;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,f,p,m;const d=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return d>=0?(r=(e.min.x-_.x)*d,l=(e.max.x-_.x)*d):(r=(e.max.x-_.x)*d,l=(e.min.x-_.x)*d),v>=0?(c=(e.min.y-_.y)*v,f=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,f=(e.min.y-_.y)*v),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),g>=0?(p=(e.min.z-_.z)*g,m=(e.max.z-_.z)*g):(p=(e.max.z-_.z)*g,m=(e.min.z-_.z)*g),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,r,l,c){Zh.subVectors(i,e),Uc.subVectors(r,e),Kh.crossVectors(Zh,Uc);let f=this.direction.dot(Kh),p;if(f>0){if(l)return null;p=1}else if(f<0)p=-1,f=-f;else return null;rr.subVectors(this.origin,e);const m=p*this.direction.dot(Uc.crossVectors(rr,Uc));if(m<0)return null;const d=p*this.direction.dot(Zh.cross(rr));if(d<0||m+d>f)return null;const v=-p*rr.dot(Kh);return v<0?null:this.at(v/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ex extends rl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.combine=Uv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const O_=new rn,Dr=new $v,Nc=new cu,P_=new le,Lc=new le,Oc=new le,Pc=new le,Qh=new le,Ic=new le,I_=new le,Fc=new le;class Aa extends qn{constructor(e=new Di,i=new ex){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Ic.set(0,0,0);for(let m=0,d=c.length;m<d;m++){const v=p[m],g=c[m];v!==0&&(Qh.fromBufferAttribute(g,e),f?Ic.addScaledVector(Qh,v):Ic.addScaledVector(Qh.sub(i),v))}i.add(Ic)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Nc.copy(r.boundingSphere),Nc.applyMatrix4(c),Dr.copy(e.ray).recast(e.near),!(Nc.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Nc,P_)===null||Dr.origin.distanceToSquared(P_)>(e.far-e.near)**2))&&(O_.copy(c).invert(),Dr.copy(e.ray).applyMatrix4(O_),!(r.boundingBox!==null&&Dr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Dr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,f=this.material,p=c.index,m=c.attributes.position,d=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,_=c.groups,M=c.drawRange;if(p!==null)if(Array.isArray(f))for(let b=0,C=_.length;b<C;b++){const x=_[b],y=f[x.materialIndex],w=Math.max(x.start,M.start),U=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let D=w,F=U;D<F;D+=3){const B=p.getX(D),I=p.getX(D+1),T=p.getX(D+2);l=Bc(this,y,e,r,d,v,g,B,I,T),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let x=b,y=C;x<y;x+=3){const w=p.getX(x),U=p.getX(x+1),D=p.getX(x+2);l=Bc(this,f,e,r,d,v,g,w,U,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let b=0,C=_.length;b<C;b++){const x=_[b],y=f[x.materialIndex],w=Math.max(x.start,M.start),U=Math.min(m.count,Math.min(x.start+x.count,M.start+M.count));for(let D=w,F=U;D<F;D+=3){const B=D,I=D+1,T=D+2;l=Bc(this,y,e,r,d,v,g,B,I,T),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),C=Math.min(m.count,M.start+M.count);for(let x=b,y=C;x<y;x+=3){const w=x,U=x+1,D=x+2;l=Bc(this,f,e,r,d,v,g,w,U,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function sb(s,e,i,r,l,c,f,p){let m;if(e.side===Wn?m=r.intersectTriangle(f,c,l,!0,p):m=r.intersectTriangle(l,c,f,e.side===cr,p),m===null)return null;Fc.copy(p),Fc.applyMatrix4(s.matrixWorld);const d=i.ray.origin.distanceTo(Fc);return d<i.near||d>i.far?null:{distance:d,point:Fc.clone(),object:s}}function Bc(s,e,i,r,l,c,f,p,m,d){s.getVertexPosition(p,Lc),s.getVertexPosition(m,Oc),s.getVertexPosition(d,Pc);const v=sb(s,e,i,r,Lc,Oc,Pc,I_);if(v){const g=new le;Ci.getBarycoord(I_,Lc,Oc,Pc,g),l&&(v.uv=Ci.getInterpolatedAttribute(l,p,m,d,g,new kt)),c&&(v.uv1=Ci.getInterpolatedAttribute(c,p,m,d,g,new kt)),f&&(v.normal=Ci.getInterpolatedAttribute(f,p,m,d,g,new le),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:p,b:m,c:d,normal:new le,materialIndex:0};Ci.getNormal(Lc,Oc,Pc,_.normal),v.face=_,v.barycoord=g}return v}class ob extends In{constructor(e=null,i=1,r=1,l,c,f,p,m,d=Tn,v=Tn,g,_){super(null,f,p,m,d,v,l,c,g,_),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jh=new le,lb=new le,cb=new _t;class Or{constructor(e=new le(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Jh.subVectors(r,i).cross(lb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Jh),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||cb.getNormalMatrix(e),l=this.coplanarPoint(Jh).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ur=new cu,ub=new kt(.5,.5),zc=new le;class tx{constructor(e=new Or,i=new Or,r=new Or,l=new Or,c=new Or,f=new Or){this.planes=[e,i,r,l,c,f]}set(e,i,r,l,c,f){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Hi,r=!1){const l=this.planes,c=e.elements,f=c[0],p=c[1],m=c[2],d=c[3],v=c[4],g=c[5],_=c[6],M=c[7],b=c[8],C=c[9],x=c[10],y=c[11],w=c[12],U=c[13],D=c[14],F=c[15];if(l[0].setComponents(d-f,M-v,y-b,F-w).normalize(),l[1].setComponents(d+f,M+v,y+b,F+w).normalize(),l[2].setComponents(d+p,M+g,y+C,F+U).normalize(),l[3].setComponents(d-p,M-g,y-C,F-U).normalize(),r)l[4].setComponents(m,_,x,D).normalize(),l[5].setComponents(d-m,M-_,y-x,F-D).normalize();else if(l[4].setComponents(d-m,M-_,y-x,F-D).normalize(),i===Hi)l[5].setComponents(d+m,M+_,y+x,F+D).normalize();else if(i===iu)l[5].setComponents(m,_,x,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);const i=ub.distanceTo(e.center);return Ur.radius=.7071067811865476+i,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(zc.x=l.normal.x>0?e.max.x:e.min.x,zc.y=l.normal.y>0?e.max.y:e.min.y,zc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(zc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nx extends rl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const F_=new rn,Jd=new $v,Hc=new cu,Gc=new le;class fb extends qn{constructor(e=new Di,i=new nx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Hc.copy(r.boundingSphere),Hc.applyMatrix4(l),Hc.radius+=c,e.ray.intersectsSphere(Hc)===!1)return;F_.copy(l).invert(),Jd.copy(e.ray).applyMatrix4(F_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,d=r.index,g=r.attributes.position;if(d!==null){const _=Math.max(0,f.start),M=Math.min(d.count,f.start+f.count);for(let b=_,C=M;b<C;b++){const x=d.getX(b);Gc.fromBufferAttribute(g,x),B_(Gc,x,m,l,e,i,this)}}else{const _=Math.max(0,f.start),M=Math.min(g.count,f.start+f.count);for(let b=_,C=M;b<C;b++)Gc.fromBufferAttribute(g,b),B_(Gc,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function B_(s,e,i,r,l,c,f){const p=Jd.distanceSqToPoint(s);if(p<i){const m=new le;Jd.closestPointToPoint(s,m),m.applyMatrix4(r);const d=l.ray.origin.distanceTo(m);if(d<l.near||d>l.far)return;c.push({distance:d,distanceToRay:Math.sqrt(p),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class ix extends In{constructor(e=[],i=zr,r,l,c,f,p,m,d,v){super(e,i,r,l,c,f,p,m,d,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $o extends In{constructor(e,i,r=Wi,l,c,f,p=Tn,m=Tn,d,v=ba,g=1){if(v!==ba&&v!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:g};super(_,l,c,f,p,m,v,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class hb extends $o{constructor(e,i=Wi,r=zr,l,c,f=Tn,p=Tn,m,d=ba){const v={width:e,height:e,depth:1},g=[v,v,v,v,v,v];super(e,e,i,r,l,c,f,p,m,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ax extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sl extends Di{constructor(e=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const p=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],d=[],v=[],g=[];let _=0,M=0;b("z","y","x",-1,-1,r,i,e,f,c,0),b("z","y","x",1,-1,r,i,-e,f,c,1),b("x","z","y",1,1,e,r,i,l,f,2),b("x","z","y",1,-1,e,r,-i,l,f,3),b("x","y","z",1,-1,e,i,r,l,c,4),b("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new ya(d,3)),this.setAttribute("normal",new ya(v,3)),this.setAttribute("uv",new ya(g,2));function b(C,x,y,w,U,D,F,B,I,T,N){const re=D/I,H=F/T,Q=D/2,ie=F/2,fe=B/2,K=I+1,O=T+1;let z=0,he=0;const $=new le;for(let ye=0;ye<O;ye++){const P=ye*H-ie;for(let Y=0;Y<K;Y++){const xe=Y*re-Q;$[C]=xe*w,$[x]=P*U,$[y]=fe,d.push($.x,$.y,$.z),$[C]=0,$[x]=0,$[y]=B>0?1:-1,v.push($.x,$.y,$.z),g.push(Y/I),g.push(1-ye/T),z+=1}}for(let ye=0;ye<T;ye++)for(let P=0;P<I;P++){const Y=_+P+K*ye,xe=_+P+K*(ye+1),Ce=_+(P+1)+K*(ye+1),Ie=_+(P+1)+K*ye;m.push(Y,xe,Ie),m.push(xe,Ce,Ie),he+=6}p.addGroup(M,he,N),M+=he,_+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class uu extends Di{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,f=i/2,p=Math.floor(r),m=Math.floor(l),d=p+1,v=m+1,g=e/p,_=i/m,M=[],b=[],C=[],x=[];for(let y=0;y<v;y++){const w=y*_-f;for(let U=0;U<d;U++){const D=U*g-c;b.push(D,-w,0),C.push(0,0,1),x.push(U/p),x.push(1-y/m)}}for(let y=0;y<m;y++)for(let w=0;w<p;w++){const U=w+d*y,D=w+d*(y+1),F=w+1+d*(y+1),B=w+1+d*y;M.push(U,D,B),M.push(D,F,B)}this.setIndex(M),this.setAttribute("position",new ya(b,3)),this.setAttribute("normal",new ya(C,3)),this.setAttribute("uv",new ya(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Vs(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Pn(s){const e={};for(let i=0;i<s.length;i++){const r=Vs(s[i]);for(const l in r)e[l]=r[l]}return e}function db(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function rx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const pb={clone:Vs,merge:Pn};var mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends rl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mb,this.fragmentShader=gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class _b extends qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vb extends rl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xb extends rl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Vc=new le,kc=new qs,Ii=new le;class sx extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vc,kc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vc,kc,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(Vc,kc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vc,kc,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const sr=new le,z_=new kt,H_=new kt;class Ri extends sx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Qd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qd*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,i){return this.getViewBounds(e,z_,H_),i.subVectors(H_,z_)}setViewOffset(e,i,r,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(wh*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,d=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/d,l*=f.width/m,r*=f.height/d}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class vp extends sx{constructor(e=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,f=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,f=c+d*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ls=-90,Os=1;class Sb extends qn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ri(Ls,Os,e,i);l.layers=this.layers,this.add(l);const c=new Ri(Ls,Os,e,i);c.layers=this.layers,this.add(c);const f=new Ri(Ls,Os,e,i);f.layers=this.layers,this.add(f);const p=new Ri(Ls,Os,e,i);p.layers=this.layers,this.add(p);const m=new Ri(Ls,Os,e,i);m.layers=this.layers,this.add(m);const d=new Ri(Ls,Os,e,i);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,p,m]=i;for(const d of i)this.remove(d);if(e===Hi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===iu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of i)this.add(d),d.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,p,m,d,v]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(r,1,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,2,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(g,_,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class yb extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function G_(s,e,i,r){const l=Mb(r);switch(i){case Xv:return s*e;case qv:return s*e/l.components*l.byteLength;case hp:return s*e/l.components*l.byteLength;case Hs:return s*e*2/l.components*l.byteLength;case dp:return s*e*2/l.components*l.byteLength;case Wv:return s*e*3/l.components*l.byteLength;case wi:return s*e*4/l.components*l.byteLength;case pp:return s*e*4/l.components*l.byteLength;case Kc:case Qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jc:case $c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sd:case Md:return Math.max(s,16)*Math.max(e,8)/4;case xd:case yd:return Math.max(s,8)*Math.max(e,8)/2;case Ed:case bd:case Ad:case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Td:case Cd:case wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xd:case Wd:case qd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Yd:case jd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zd:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Mb(s){switch(s){case mi:case Hv:return{byteLength:1,components:1};case Qo:case Gv:case Ea:return{byteLength:2,components:1};case up:case fp:return{byteLength:2,components:4};case Wi:case cp:case zi:return{byteLength:4,components:1};case Vv:case kv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);function ox(){let s=null,e=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function Eb(s){const e=new WeakMap;function i(p,m){const d=p.array,v=p.usage,g=d.byteLength,_=s.createBuffer();s.bindBuffer(m,_),s.bufferData(m,d,v),p.onUploadCallback();let M;if(d instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)M=s.HALF_FLOAT;else if(d instanceof Uint16Array)p.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)M=s.SHORT;else if(d instanceof Uint32Array)M=s.UNSIGNED_INT;else if(d instanceof Int32Array)M=s.INT;else if(d instanceof Int8Array)M=s.BYTE;else if(d instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:M,bytesPerElement:d.BYTES_PER_ELEMENT,version:p.version,size:g}}function r(p,m,d){const v=m.array,g=m.updateRanges;if(s.bindBuffer(d,p),g.length===0)s.bufferSubData(d,0,v);else{g.sort((M,b)=>M.start-b.start);let _=0;for(let M=1;M<g.length;M++){const b=g[_],C=g[M];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++_,g[_]=C)}g.length=_+1;for(let M=0,b=g.length;M<b;M++){const C=g[M];s.bufferSubData(d,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=e.get(p);(!v||v.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const d=e.get(p);if(d===void 0)e.set(p,i(p,m));else if(d.version<p.version){if(d.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,p,m),d.version=p.version}}return{get:l,remove:c,update:f}}var bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ib=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Yb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eT="gl_FragColor = linearToOutputTexel( gl_FragColor );",tT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,iT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,aT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,oT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_T=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,MT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ET=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,TT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,LT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,HT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,VT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,YT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$T=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,l1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,v1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,D1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,X1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,W1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:bb,alphahash_pars_fragment:Tb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:wb,aomap_fragment:Db,aomap_pars_fragment:Ub,batching_pars_vertex:Nb,batching_vertex:Lb,begin_vertex:Ob,beginnormal_vertex:Pb,bsdfs:Ib,iridescence_fragment:Fb,bumpmap_pars_fragment:Bb,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Vb,color_fragment:kb,color_pars_fragment:Xb,color_pars_vertex:Wb,color_vertex:qb,common:Yb,cube_uv_reflection_fragment:jb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Kb,displacementmap_vertex:Qb,emissivemap_fragment:Jb,emissivemap_pars_fragment:$b,colorspace_fragment:eT,colorspace_pars_fragment:tT,envmap_fragment:nT,envmap_common_pars_fragment:iT,envmap_pars_fragment:aT,envmap_pars_vertex:rT,envmap_physical_pars_fragment:gT,envmap_vertex:sT,fog_vertex:oT,fog_pars_vertex:lT,fog_fragment:cT,fog_pars_fragment:uT,gradientmap_pars_fragment:fT,lightmap_pars_fragment:hT,lights_lambert_fragment:dT,lights_lambert_pars_fragment:pT,lights_pars_begin:mT,lights_toon_fragment:_T,lights_toon_pars_fragment:vT,lights_phong_fragment:xT,lights_phong_pars_fragment:ST,lights_physical_fragment:yT,lights_physical_pars_fragment:MT,lights_fragment_begin:ET,lights_fragment_maps:bT,lights_fragment_end:TT,logdepthbuf_fragment:AT,logdepthbuf_pars_fragment:RT,logdepthbuf_pars_vertex:CT,logdepthbuf_vertex:wT,map_fragment:DT,map_pars_fragment:UT,map_particle_fragment:NT,map_particle_pars_fragment:LT,metalnessmap_fragment:OT,metalnessmap_pars_fragment:PT,morphinstance_vertex:IT,morphcolor_vertex:FT,morphnormal_vertex:BT,morphtarget_pars_vertex:zT,morphtarget_vertex:HT,normal_fragment_begin:GT,normal_fragment_maps:VT,normal_pars_fragment:kT,normal_pars_vertex:XT,normal_vertex:WT,normalmap_pars_fragment:qT,clearcoat_normal_fragment_begin:YT,clearcoat_normal_fragment_maps:jT,clearcoat_pars_fragment:ZT,iridescence_pars_fragment:KT,opaque_fragment:QT,packing:JT,premultiplied_alpha_fragment:$T,project_vertex:e1,dithering_fragment:t1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:s1,shadowmap_vertex:o1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:h1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:_1,transmission_pars_fragment:v1,uv_pars_fragment:x1,uv_pars_vertex:S1,uv_vertex:y1,worldpos_vertex:M1,background_vert:E1,background_frag:b1,backgroundCube_vert:T1,backgroundCube_frag:A1,cube_vert:R1,cube_frag:C1,depth_vert:w1,depth_frag:D1,distance_vert:U1,distance_frag:N1,equirect_vert:L1,equirect_frag:O1,linedashed_vert:P1,linedashed_frag:I1,meshbasic_vert:F1,meshbasic_frag:B1,meshlambert_vert:z1,meshlambert_frag:H1,meshmatcap_vert:G1,meshmatcap_frag:V1,meshnormal_vert:k1,meshnormal_frag:X1,meshphong_vert:W1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:j1,meshtoon_vert:Z1,meshtoon_frag:K1,points_vert:Q1,points_frag:J1,shadow_vert:$1,shadow_frag:eA,sprite_vert:tA,sprite_frag:nA},Le={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Bi={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Nt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Bi.physical={uniforms:Pn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Xc={r:0,b:0,g:0},Nr=new Ta,iA=new rn;function aA(s,e,i,r,l,c){const f=new Nt(0);let p=l===!0?0:1,m,d,v=null,g=0,_=null;function M(w){let U=w.isScene===!0?w.background:null;if(U&&U.isTexture){const D=w.backgroundBlurriness>0;U=e.get(U,D)}return U}function b(w){let U=!1;const D=M(w);D===null?x(f,p):D&&D.isColor&&(x(D,1),U=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||U)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(w,U){const D=M(U);D&&(D.isCubeTexture||D.mapping===lu)?(d===void 0&&(d=new Aa(new sl(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Vs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Nr.copy(U.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),d.material.uniforms.envMap.value=D,d.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(iA.makeRotationFromEuler(Nr)),d.material.toneMapped=At.getTransfer(D.colorSpace)!==zt,(v!==D||g!==D.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,v=D,g=D.version,_=s.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Aa(new uu(2,2),new qi({name:"BackgroundMaterial",uniforms:Vs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=At.getTransfer(D.colorSpace)!==zt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||g!==D.version||_!==s.toneMapping)&&(m.material.needsUpdate=!0,v=D,g=D.version,_=s.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function x(w,U){w.getRGB(Xc,rx(s)),i.buffers.color.setClear(Xc.r,Xc.g,Xc.b,U,c)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(w,U=1){f.set(w),p=U,x(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,x(f,p)},render:b,addToRenderList:C,dispose:y}}function rA(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=_(null);let c=l,f=!1;function p(H,Q,ie,fe,K){let O=!1;const z=g(H,fe,ie,Q);c!==z&&(c=z,d(c.object)),O=M(H,fe,ie,K),O&&b(H,fe,ie,K),K!==null&&e.update(K,s.ELEMENT_ARRAY_BUFFER),(O||f)&&(f=!1,D(H,Q,ie,fe),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function m(){return s.createVertexArray()}function d(H){return s.bindVertexArray(H)}function v(H){return s.deleteVertexArray(H)}function g(H,Q,ie,fe){const K=fe.wireframe===!0;let O=r[Q.id];O===void 0&&(O={},r[Q.id]=O);const z=H.isInstancedMesh===!0?H.id:0;let he=O[z];he===void 0&&(he={},O[z]=he);let $=he[ie.id];$===void 0&&($={},he[ie.id]=$);let ye=$[K];return ye===void 0&&(ye=_(m()),$[K]=ye),ye}function _(H){const Q=[],ie=[],fe=[];for(let K=0;K<i;K++)Q[K]=0,ie[K]=0,fe[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ie,attributeDivisors:fe,object:H,attributes:{},index:null}}function M(H,Q,ie,fe){const K=c.attributes,O=Q.attributes;let z=0;const he=ie.getAttributes();for(const $ in he)if(he[$].location>=0){const P=K[$];let Y=O[$];if(Y===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Y=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Y=H.instanceColor)),P===void 0||P.attribute!==Y||Y&&P.data!==Y.data)return!0;z++}return c.attributesNum!==z||c.index!==fe}function b(H,Q,ie,fe){const K={},O=Q.attributes;let z=0;const he=ie.getAttributes();for(const $ in he)if(he[$].location>=0){let P=O[$];P===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(P=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(P=H.instanceColor));const Y={};Y.attribute=P,P&&P.data&&(Y.data=P.data),K[$]=Y,z++}c.attributes=K,c.attributesNum=z,c.index=fe}function C(){const H=c.newAttributes;for(let Q=0,ie=H.length;Q<ie;Q++)H[Q]=0}function x(H){y(H,0)}function y(H,Q){const ie=c.newAttributes,fe=c.enabledAttributes,K=c.attributeDivisors;ie[H]=1,fe[H]===0&&(s.enableVertexAttribArray(H),fe[H]=1),K[H]!==Q&&(s.vertexAttribDivisor(H,Q),K[H]=Q)}function w(){const H=c.newAttributes,Q=c.enabledAttributes;for(let ie=0,fe=Q.length;ie<fe;ie++)Q[ie]!==H[ie]&&(s.disableVertexAttribArray(ie),Q[ie]=0)}function U(H,Q,ie,fe,K,O,z){z===!0?s.vertexAttribIPointer(H,Q,ie,K,O):s.vertexAttribPointer(H,Q,ie,fe,K,O)}function D(H,Q,ie,fe){C();const K=fe.attributes,O=ie.getAttributes(),z=Q.defaultAttributeValues;for(const he in O){const $=O[he];if($.location>=0){let ye=K[he];if(ye===void 0&&(he==="instanceMatrix"&&H.instanceMatrix&&(ye=H.instanceMatrix),he==="instanceColor"&&H.instanceColor&&(ye=H.instanceColor)),ye!==void 0){const P=ye.normalized,Y=ye.itemSize,xe=e.get(ye);if(xe===void 0)continue;const Ce=xe.buffer,Ie=xe.type,Z=xe.bytesPerElement,ge=Ie===s.INT||Ie===s.UNSIGNED_INT||ye.gpuType===cp;if(ye.isInterleavedBufferAttribute){const Ee=ye.data,He=Ee.stride,Pe=ye.offset;if(Ee.isInstancedInterleavedBuffer){for(let Xe=0;Xe<$.locationSize;Xe++)y($.location+Xe,Ee.meshPerAttribute);H.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Xe=0;Xe<$.locationSize;Xe++)x($.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Xe=0;Xe<$.locationSize;Xe++)U($.location+Xe,Y/$.locationSize,Ie,P,He*Z,(Pe+Y/$.locationSize*Xe)*Z,ge)}else{if(ye.isInstancedBufferAttribute){for(let Ee=0;Ee<$.locationSize;Ee++)y($.location+Ee,ye.meshPerAttribute);H.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)x($.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Ee=0;Ee<$.locationSize;Ee++)U($.location+Ee,Y/$.locationSize,Ie,P,Y*Z,Y/$.locationSize*Ee*Z,ge)}}else if(z!==void 0){const P=z[he];if(P!==void 0)switch(P.length){case 2:s.vertexAttrib2fv($.location,P);break;case 3:s.vertexAttrib3fv($.location,P);break;case 4:s.vertexAttrib4fv($.location,P);break;default:s.vertexAttrib1fv($.location,P)}}}}w()}function F(){N();for(const H in r){const Q=r[H];for(const ie in Q){const fe=Q[ie];for(const K in fe){const O=fe[K];for(const z in O)v(O[z].object),delete O[z];delete fe[K]}}delete r[H]}}function B(H){if(r[H.id]===void 0)return;const Q=r[H.id];for(const ie in Q){const fe=Q[ie];for(const K in fe){const O=fe[K];for(const z in O)v(O[z].object),delete O[z];delete fe[K]}}delete r[H.id]}function I(H){for(const Q in r){const ie=r[Q];for(const fe in ie){const K=ie[fe];if(K[H.id]===void 0)continue;const O=K[H.id];for(const z in O)v(O[z].object),delete O[z];delete K[H.id]}}}function T(H){for(const Q in r){const ie=r[Q],fe=H.isInstancedMesh===!0?H.id:0,K=ie[fe];if(K!==void 0){for(const O in K){const z=K[O];for(const he in z)v(z[he].object),delete z[he];delete K[O]}delete ie[fe],Object.keys(ie).length===0&&delete r[Q]}}}function N(){re(),f=!0,c!==l&&(c=l,d(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:N,resetDefaultState:re,dispose:F,releaseStatesOfGeometry:B,releaseStatesOfObject:T,releaseStatesOfProgram:I,initAttributes:C,enableAttribute:x,disableUnusedAttributes:w}}function sA(s,e,i){let r;function l(d){r=d}function c(d,v){s.drawArrays(r,d,v),i.update(v,r,1)}function f(d,v,g){g!==0&&(s.drawArraysInstanced(r,d,v,g),i.update(v,r,g))}function p(d,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,v,0,g);let M=0;for(let b=0;b<g;b++)M+=v[b];i.update(M,r,1)}function m(d,v,g,_){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<d.length;b++)f(d[b],v[b],_[b]);else{M.multiDrawArraysInstancedWEBGL(r,d,0,v,0,_,0,g);let b=0;for(let C=0;C<g;C++)b+=v[C]*_[C];i.update(b,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function oA(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(I){return!(I!==wi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(I){const T=I===Ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==mi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zi&&!T)}function m(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=i.precision!==void 0?i.precision:"highp";const v=m(d);v!==d&&(ht("WebGLRenderer:",d,"not supported, using",v,"instead."),d=v);const g=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),B=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:p,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:D,maxSamples:F,samples:B}}function lA(s){const e=this;let i=null,r=0,l=!1,c=!1;const f=new Or,p=new _t,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const M=g.length!==0||_||r!==0||l;return l=_,r=g.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,M){const b=g.clippingPlanes,C=g.clipIntersection,x=g.clipShadows,y=s.get(g);if(!l||b===null||b.length===0||c&&!x)c?v(null):d();else{const w=c?0:r,U=w*4;let D=y.clippingState||null;m.value=D,D=v(b,_,U,M);for(let F=0;F!==U;++F)D[F]=i[F];y.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function d(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,_,M,b){const C=g!==null?g.length:0;let x=null;if(C!==0){if(x=m.value,b!==!0||x===null){const y=M+C*4,w=_.matrixWorldInverse;p.getNormalMatrix(w),(x===null||x.length<y)&&(x=new Float32Array(y));for(let U=0,D=M;U!==C;++U,D+=4)f.copy(g[U]).applyMatrix4(w,p),f.normal.toArray(x,D),x[D+3]=f.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}const lr=4,V_=[.125,.215,.35,.446,.526,.582],Ir=20,cA=256,qo=new vp,k_=new Nt;let $h=null,ed=0,td=0,nd=!1;const uA=new le;class X_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,c={}){const{size:f=256,position:p=uA}=c;$h=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget($h,ed,td),this._renderer.xr.enabled=nd,e.scissorTest=!1,Ps(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===zr||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ea,format:wi,colorSpace:Gs,depthBuffer:!1},l=W_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W_(e,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=fA(c)),this._blurMaterial=dA(c,e,i),this._ggxMaterial=hA(c,e,i)}return l}_compileMaterial(e){const i=new Aa(new Di,e);this._renderer.compile(i,qo)}_sceneToCubeUV(e,i,r,l,c){const m=new Ri(90,1,i,r),d=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,M=g.toneMapping;g.getClearColor(k_),g.toneMapping=Vi,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Aa(new sl,new ex({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,x=C.material;let y=!1;const w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,y=!0):(x.color.copy(k_),y=!0);for(let U=0;U<6;U++){const D=U%3;D===0?(m.up.set(0,d[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[U],c.y,c.z)):D===1?(m.up.set(0,0,d[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[U],c.z)):(m.up.set(0,d[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[U]));const F=this._cubeSize;Ps(l,D*F,U>2?F:0,F,F),g.setRenderTarget(l),y&&g.render(C,m),g.render(e,m)}g.toneMapping=M,g.autoClear=_,e.background=w}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===zr||e.mapping===zs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q_());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Ps(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,qo)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,p=this._lodMeshes[r];p.material=f;const m=f.uniforms,d=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),g=Math.sqrt(d*d-v*v),_=0+d*1.25,M=g*_,{_lodMax:b}=this,C=this._sizeLods[r],x=3*C*(r>b-lr?r-b+lr:0),y=4*(this._cubeSize-C);m.envMap.value=e.texture,m.roughness.value=M,m.mipInt.value=b-i,Ps(c,x,y,3*C,2*C),l.setRenderTarget(c),l.render(p,qo),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=b-r,Ps(e,x,y,3*C,2*C),l.setRenderTarget(e),l.render(p,qo)}_blur(e,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",c),this._halfBlur(f,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,f,p){const m=this._renderer,d=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Ut("blur direction must be either latitudinal or longitudinal!");const v=3,g=this._lodMeshes[l];g.material=d;const _=d.uniforms,M=this._sizeLods[r]-1,b=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Ir-1),C=c/b,x=isFinite(c)?1+Math.floor(v*C):Ir;x>Ir&&ht(`sigmaRadians, ${c}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ir}`);const y=[];let w=0;for(let I=0;I<Ir;++I){const T=I/C,N=Math.exp(-T*T/2);y.push(N),I===0?w+=N:I<x&&(w+=2*N)}for(let I=0;I<y.length;I++)y[I]=y[I]/w;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=y,_.latitudinal.value=f==="latitudinal",p&&(_.poleAxis.value=p);const{_lodMax:U}=this;_.dTheta.value=b,_.mipInt.value=U-r;const D=this._sizeLods[l],F=3*D*(l>U-lr?l-U+lr:0),B=4*(this._cubeSize-D);Ps(i,F,B,3*D,2*D),m.setRenderTarget(i),m.render(g,qo)}}function fA(s){const e=[],i=[],r=[];let l=s;const c=s-lr+1+V_.length;for(let f=0;f<c;f++){const p=Math.pow(2,l);e.push(p);let m=1/p;f>s-lr?m=V_[f-s+lr-1]:f===0&&(m=0),i.push(m);const d=1/(p-2),v=-d,g=1+d,_=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,b=6,C=3,x=2,y=1,w=new Float32Array(C*b*M),U=new Float32Array(x*b*M),D=new Float32Array(y*b*M);for(let B=0;B<M;B++){const I=B%3*2/3-1,T=B>2?0:-1,N=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];w.set(N,C*b*B),U.set(_,x*b*B);const re=[B,B,B,B,B,B];D.set(re,y*b*B)}const F=new Di;F.setAttribute("position",new Xn(w,C)),F.setAttribute("uv",new Xn(U,x)),F.setAttribute("faceIndex",new Xn(D,y)),r.push(new Aa(F,null)),l>lr&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function W_(s,e,i){const r=new ki(s,e,i);return r.texture.mapping=lu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ps(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function hA(s,e,i){return new qi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function dA(s,e,i){const r=new Float32Array(Ir),l=new le(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function q_(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function Y_(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function fu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class lx extends ki{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new ix(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new sl(5,5,5),c=new qi({name:"CubemapFromEquirect",uniforms:Vs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:xa});c.uniforms.tEquirect.value=i;const f=new Aa(l,c),p=i.minFilter;return i.minFilter===Fr&&(i.minFilter=wn),new Sb(1,10,this).update(e,f),i.minFilter=p,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(c)}}function pA(s){let e=new WeakMap,i=new WeakMap,r=null;function l(_,M=!1){return _==null?null:M?f(_):c(_)}function c(_){if(_&&_.isTexture){const M=_.mapping;if(M===Ah||M===Rh)if(e.has(_)){const b=e.get(_).texture;return p(b,_.mapping)}else{const b=_.image;if(b&&b.height>0){const C=new lx(b.height);return C.fromEquirectangularTexture(s,_),e.set(_,C),_.addEventListener("dispose",d),p(C.texture,_.mapping)}else return null}}return _}function f(_){if(_&&_.isTexture){const M=_.mapping,b=M===Ah||M===Rh,C=M===zr||M===zs;if(b||C){let x=i.get(_);const y=x!==void 0?x.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return r===null&&(r=new X_(s)),x=b?r.fromEquirectangular(_,x):r.fromCubemap(_,x),x.texture.pmremVersion=_.pmremVersion,i.set(_,x),x.texture;if(x!==void 0)return x.texture;{const w=_.image;return b&&w&&w.height>0||C&&w&&m(w)?(r===null&&(r=new X_(s)),x=b?r.fromEquirectangular(_):r.fromCubemap(_),x.texture.pmremVersion=_.pmremVersion,i.set(_,x),_.addEventListener("dispose",v),x.texture):null}}}return _}function p(_,M){return M===Ah?_.mapping=zr:M===Rh&&(_.mapping=zs),_}function m(_){let M=0;const b=6;for(let C=0;C<b;C++)_[C]!==void 0&&M++;return M===b}function d(_){const M=_.target;M.removeEventListener("dispose",d);const b=e.get(M);b!==void 0&&(e.delete(M),b.dispose())}function v(_){const M=_.target;M.removeEventListener("dispose",v);const b=i.get(M);b!==void 0&&(i.delete(M),b.dispose())}function g(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:g}}function mA(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&ru("WebGLRenderer: "+r+" extension not supported."),l}}}function gA(s,e,i,r){const l={},c=new WeakMap;function f(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",f),delete l[_.id];const M=c.get(_);M&&(e.remove(M),c.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function p(g,_){return l[_.id]===!0||(_.addEventListener("dispose",f),l[_.id]=!0,i.memory.geometries++),_}function m(g){const _=g.attributes;for(const M in _)e.update(_[M],s.ARRAY_BUFFER)}function d(g){const _=[],M=g.index,b=g.attributes.position;let C=0;if(b===void 0)return;if(M!==null){const w=M.array;C=M.version;for(let U=0,D=w.length;U<D;U+=3){const F=w[U+0],B=w[U+1],I=w[U+2];_.push(F,B,B,I,I,F)}}else{const w=b.array;C=b.version;for(let U=0,D=w.length/3-1;U<D;U+=3){const F=U+0,B=U+1,I=U+2;_.push(F,B,B,I,I,F)}}const x=new(b.count>=65535?Jv:Qv)(_,1);x.version=C;const y=c.get(g);y&&e.remove(y),c.set(g,x)}function v(g){const _=c.get(g);if(_){const M=g.index;M!==null&&_.version<M.version&&d(g)}else d(g);return c.get(g)}return{get:p,update:m,getWireframeAttribute:v}}function _A(s,e,i){let r;function l(_){r=_}let c,f;function p(_){c=_.type,f=_.bytesPerElement}function m(_,M){s.drawElements(r,M,c,_*f),i.update(M,r,1)}function d(_,M,b){b!==0&&(s.drawElementsInstanced(r,M,c,_*f,b),i.update(M,r,b))}function v(_,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,_,0,b);let x=0;for(let y=0;y<b;y++)x+=M[y];i.update(x,r,1)}function g(_,M,b,C){if(b===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<_.length;y++)d(_[y]/f,M[y],C[y]);else{x.multiDrawElementsInstancedWEBGL(r,M,0,c,_,0,C,0,b);let y=0;for(let w=0;w<b;w++)y+=M[w]*C[w];i.update(y,r,1)}}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=d,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function vA(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,p){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=p*(c/3);break;case s.LINES:i.lines+=p*(c/2);break;case s.LINE_STRIP:i.lines+=p*(c-1);break;case s.LINE_LOOP:i.lines+=p*c;break;case s.POINTS:i.points+=p*c;break;default:Ut("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function xA(s,e,i){const r=new WeakMap,l=new an;function c(f,p,m){const d=f.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,g=v!==void 0?v.length:0;let _=r.get(p);if(_===void 0||_.count!==g){let re=function(){T.dispose(),r.delete(p),p.removeEventListener("dispose",re)};var M=re;_!==void 0&&_.texture.dispose();const b=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,x=p.morphAttributes.color!==void 0,y=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],U=p.morphAttributes.color||[];let D=0;b===!0&&(D=1),C===!0&&(D=2),x===!0&&(D=3);let F=p.attributes.position.count*D,B=1;F>e.maxTextureSize&&(B=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const I=new Float32Array(F*B*4*g),T=new jv(I,F,B,g);T.type=zi,T.needsUpdate=!0;const N=D*4;for(let H=0;H<g;H++){const Q=y[H],ie=w[H],fe=U[H],K=F*B*4*H;for(let O=0;O<Q.count;O++){const z=O*N;b===!0&&(l.fromBufferAttribute(Q,O),I[K+z+0]=l.x,I[K+z+1]=l.y,I[K+z+2]=l.z,I[K+z+3]=0),C===!0&&(l.fromBufferAttribute(ie,O),I[K+z+4]=l.x,I[K+z+5]=l.y,I[K+z+6]=l.z,I[K+z+7]=0),x===!0&&(l.fromBufferAttribute(fe,O),I[K+z+8]=l.x,I[K+z+9]=l.y,I[K+z+10]=l.z,I[K+z+11]=fe.itemSize===4?l.w:1)}}_={count:g,texture:T,size:new kt(F,B)},r.set(p,_),p.addEventListener("dispose",re)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let b=0;for(let x=0;x<d.length;x++)b+=d[x];const C=p.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",C),m.getUniforms().setValue(s,"morphTargetInfluences",d)}m.getUniforms().setValue(s,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:c}}function SA(s,e,i,r,l){let c=new WeakMap;function f(d){const v=l.render.frame,g=d.geometry,_=e.get(d,g);if(c.get(_)!==v&&(e.update(_),c.set(_,v)),d.isInstancedMesh&&(d.hasEventListener("dispose",m)===!1&&d.addEventListener("dispose",m),c.get(d)!==v&&(i.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&i.update(d.instanceColor,s.ARRAY_BUFFER),c.set(d,v))),d.isSkinnedMesh){const M=d.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return _}function p(){c=new WeakMap}function m(d){const v=d.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:p}}const yA={[Nv]:"LINEAR_TONE_MAPPING",[Lv]:"REINHARD_TONE_MAPPING",[Ov]:"CINEON_TONE_MAPPING",[Pv]:"ACES_FILMIC_TONE_MAPPING",[Fv]:"AGX_TONE_MAPPING",[Bv]:"NEUTRAL_TONE_MAPPING",[Iv]:"CUSTOM_TONE_MAPPING"};function MA(s,e,i,r,l){const c=new ki(e,i,{type:s,depthBuffer:r,stencilBuffer:l}),f=new ki(e,i,{type:Ea,depthBuffer:!1,stencilBuffer:!1}),p=new Di;p.setAttribute("position",new ya([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new ya([0,2,0,0,2,0],2));const m=new _b({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Aa(p,m),v=new vp(-1,1,1,-1,0,1);let g=null,_=null,M=!1,b,C=null,x=[],y=!1;this.setSize=function(w,U){c.setSize(w,U),f.setSize(w,U);for(let D=0;D<x.length;D++){const F=x[D];F.setSize&&F.setSize(w,U)}},this.setEffects=function(w){x=w,y=x.length>0&&x[0].isRenderPass===!0;const U=c.width,D=c.height;for(let F=0;F<x.length;F++){const B=x[F];B.setSize&&B.setSize(U,D)}},this.begin=function(w,U){if(M||w.toneMapping===Vi&&x.length===0)return!1;if(C=U,U!==null){const D=U.width,F=U.height;(c.width!==D||c.height!==F)&&this.setSize(D,F)}return y===!1&&w.setRenderTarget(c),b=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(w,U){w.toneMapping=b,M=!0;let D=c,F=f;for(let B=0;B<x.length;B++){const I=x[B];if(I.enabled!==!1&&(I.render(w,F,D,U),I.needsSwap!==!1)){const T=D;D=F,F=T}}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,m.defines={},At.getTransfer(g)===zt&&(m.defines.SRGB_TRANSFER="");const B=yA[_];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(C),w.render(d,v),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.dispose(),f.dispose(),p.dispose(),m.dispose()}}const cx=new In,$d=new $o(1,1),ux=new jv,fx=new YE,hx=new ix,j_=[],Z_=[],K_=new Float32Array(16),Q_=new Float32Array(9),J_=new Float32Array(4);function Ys(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=j_[l];if(c===void 0&&(c=new Float32Array(l),j_[l]=c),e!==0){r.toArray(c,0);for(let f=1,p=0;f!==e;++f)p+=i,s[f].toArray(c,p)}return c}function _n(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function vn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function hu(s,e){let i=Z_[e];i===void 0&&(i=new Int32Array(e),Z_[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function EA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function bA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;s.uniform2fv(this.addr,e),vn(i,e)}}function TA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;s.uniform3fv(this.addr,e),vn(i,e)}}function AA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;s.uniform4fv(this.addr,e),vn(i,e)}}function RA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;J_.set(r),s.uniformMatrix2fv(this.addr,!1,J_),vn(i,r)}}function CA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;Q_.set(r),s.uniformMatrix3fv(this.addr,!1,Q_),vn(i,r)}}function wA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;K_.set(r),s.uniformMatrix4fv(this.addr,!1,K_),vn(i,r)}}function DA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function UA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;s.uniform2iv(this.addr,e),vn(i,e)}}function NA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;s.uniform3iv(this.addr,e),vn(i,e)}}function LA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;s.uniform4iv(this.addr,e),vn(i,e)}}function OA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function PA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;s.uniform2uiv(this.addr,e),vn(i,e)}}function IA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;s.uniform3uiv(this.addr,e),vn(i,e)}}function FA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;s.uniform4uiv(this.addr,e),vn(i,e)}}function BA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?($d.compareFunction=i.isReversedDepthBuffer()?gp:mp,c=$d):c=cx,i.setTexture2D(e||c,l)}function zA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||fx,l)}function HA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||hx,l)}function GA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||ux,l)}function VA(s){switch(s){case 5126:return EA;case 35664:return bA;case 35665:return TA;case 35666:return AA;case 35674:return RA;case 35675:return CA;case 35676:return wA;case 5124:case 35670:return DA;case 35667:case 35671:return UA;case 35668:case 35672:return NA;case 35669:case 35673:return LA;case 5125:return OA;case 36294:return PA;case 36295:return IA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}function kA(s,e){s.uniform1fv(this.addr,e)}function XA(s,e){const i=Ys(e,this.size,2);s.uniform2fv(this.addr,i)}function WA(s,e){const i=Ys(e,this.size,3);s.uniform3fv(this.addr,i)}function qA(s,e){const i=Ys(e,this.size,4);s.uniform4fv(this.addr,i)}function YA(s,e){const i=Ys(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function jA(s,e){const i=Ys(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function ZA(s,e){const i=Ys(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function KA(s,e){s.uniform1iv(this.addr,e)}function QA(s,e){s.uniform2iv(this.addr,e)}function JA(s,e){s.uniform3iv(this.addr,e)}function $A(s,e){s.uniform4iv(this.addr,e)}function eR(s,e){s.uniform1uiv(this.addr,e)}function tR(s,e){s.uniform2uiv(this.addr,e)}function nR(s,e){s.uniform3uiv(this.addr,e)}function iR(s,e){s.uniform4uiv(this.addr,e)}function aR(s,e,i){const r=this.cache,l=e.length,c=hu(i,l);_n(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));let f;this.type===s.SAMPLER_2D_SHADOW?f=$d:f=cx;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||f,c[p])}function rR(s,e,i){const r=this.cache,l=e.length,c=hu(i,l);_n(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||fx,c[f])}function sR(s,e,i){const r=this.cache,l=e.length,c=hu(i,l);_n(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||hx,c[f])}function oR(s,e,i){const r=this.cache,l=e.length,c=hu(i,l);_n(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||ux,c[f])}function lR(s){switch(s){case 5126:return kA;case 35664:return XA;case 35665:return WA;case 35666:return qA;case 35674:return YA;case 35675:return jA;case 35676:return ZA;case 5124:case 35670:return KA;case 35667:case 35671:return QA;case 35668:case 35672:return JA;case 35669:case 35673:return $A;case 5125:return eR;case 36294:return tR;case 36295:return nR;case 36296:return iR;case 35678:case 36198:case 36298:case 36306:case 35682:return aR;case 35679:case 36299:case 36307:return rR;case 35680:case 36300:case 36308:case 36293:return sR;case 36289:case 36303:case 36311:case 36292:return oR}}class cR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=VA(i.type)}}class uR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lR(i.type)}}class fR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const p=l[c];p.setValue(e,i[p.id],r)}}}const id=/(\w+)(\])?(\[|\.)?/g;function $_(s,e){s.seq.push(e),s.map[e.id]=e}function hR(s,e,i){const r=s.name,l=r.length;for(id.lastIndex=0;;){const c=id.exec(r),f=id.lastIndex;let p=c[1];const m=c[2]==="]",d=c[3];if(m&&(p=p|0),d===void 0||d==="["&&f+2===l){$_(i,d===void 0?new cR(p,s,e):new uR(p,s,e));break}else{let g=i.map[p];g===void 0&&(g=new fR(p),$_(i,g)),i=g}}}class eu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const p=e.getActiveUniform(i,f),m=e.getUniformLocation(i,p.name);hR(p,m,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,f=i.length;c!==f;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function ev(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const dR=37297;let pR=0;function mR(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const p=f+1;r.push(`${p===e?">":" "} ${p}: ${i[f]}`)}return r.join(`
`)}const tv=new _t;function gR(s){At._getMatrix(tv,At.workingColorSpace,s);const e=`mat3( ${tv.elements.map(i=>i.toFixed(4))} )`;switch(At.getTransfer(s)){case nu:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nv(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const p=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+mR(s.getShaderSource(e),p)}else return c}function _R(s,e){const i=gR(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const vR={[Nv]:"Linear",[Lv]:"Reinhard",[Ov]:"Cineon",[Pv]:"ACESFilmic",[Fv]:"AgX",[Bv]:"Neutral",[Iv]:"Custom"};function xR(s,e){const i=vR[e];return i===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Wc=new le;function SR(){At.getLuminanceCoefficients(Wc);const s=Wc.x.toFixed(4),e=Wc.y.toFixed(4),i=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yR(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function MR(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function ER(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),f=c.name;let p=1;c.type===s.FLOAT_MAT2&&(p=2),c.type===s.FLOAT_MAT3&&(p=3),c.type===s.FLOAT_MAT4&&(p=4),i[f]={type:c.type,location:s.getAttribLocation(e,f),locationSize:p}}return i}function Zo(s){return s!==""}function iv(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function av(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bR=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(s){return s.replace(bR,AR)}const TR=new Map;function AR(s,e){let i=vt[e];if(i===void 0){const r=TR.get(e);if(r!==void 0)i=vt[r],ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return ep(i)}const RR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(s){return s.replace(RR,CR)}function CR(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function sv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const wR={[Zc]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function DR(s){return wR[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const UR={[zr]:"ENVMAP_TYPE_CUBE",[zs]:"ENVMAP_TYPE_CUBE",[lu]:"ENVMAP_TYPE_CUBE_UV"};function NR(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":UR[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const LR={[zs]:"ENVMAP_MODE_REFRACTION"};function OR(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":LR[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const PR={[Uv]:"ENVMAP_BLENDING_MULTIPLY",[TE]:"ENVMAP_BLENDING_MIX",[AE]:"ENVMAP_BLENDING_ADD"};function IR(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":PR[s.combine]||"ENVMAP_BLENDING_NONE"}function FR(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function BR(s,e,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,p=i.fragmentShader;const m=DR(i),d=NR(i),v=OR(i),g=IR(i),_=FR(i),M=yR(i),b=MR(c),C=l.createProgram();let x,y,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Zo).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Zo).join(`
`),y.length>0&&(y+=`
`)):(x=[sv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),y=[sv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Vi?"#define TONE_MAPPING":"",i.toneMapping!==Vi?vt.tonemapping_pars_fragment:"",i.toneMapping!==Vi?xR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,_R("linearToOutputTexel",i.outputColorSpace),SR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Zo).join(`
`)),f=ep(f),f=iv(f,i),f=av(f,i),p=ep(p),p=iv(p,i),p=av(p,i),f=rv(f),p=rv(p),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===S_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===S_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=w+x+f,D=w+y+p,F=ev(l,l.VERTEX_SHADER,U),B=ev(l,l.FRAGMENT_SHADER,D);l.attachShader(C,F),l.attachShader(C,B),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function I(H){if(s.debug.checkShaderErrors){const Q=l.getProgramInfoLog(C)||"",ie=l.getShaderInfoLog(F)||"",fe=l.getShaderInfoLog(B)||"",K=Q.trim(),O=ie.trim(),z=fe.trim();let he=!0,$=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,C,F,B);else{const ye=nv(l,F,"vertex"),P=nv(l,B,"fragment");Ut("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+K+`
`+ye+`
`+P)}else K!==""?ht("WebGLProgram: Program Info Log:",K):(O===""||z==="")&&($=!1);$&&(H.diagnostics={runnable:he,programLog:K,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:y}})}l.deleteShader(F),l.deleteShader(B),T=new eu(l,C),N=ER(l,C)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let N;this.getAttributes=function(){return N===void 0&&I(this),N};let re=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return re===!1&&(re=l.getProgramParameter(C,dR)),re},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=F,this.fragmentShader=B,this}let zR=0;class HR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new GR(e),i.set(e,r)),r}}class GR{constructor(e){this.id=zR++,this.code=e,this.usedTimes=0}}function VR(s,e,i,r,l,c){const f=new Zv,p=new HR,m=new Set,d=[],v=new Map,g=r.logarithmicDepthBuffer;let _=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return m.add(T),T===0?"uv":`uv${T}`}function C(T,N,re,H,Q){const ie=H.fog,fe=Q.geometry,K=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,O=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,z=e.get(T.envMap||K,O),he=z&&z.mapping===lu?z.image.height:null,$=M[T.type];T.precision!==null&&(_=r.getMaxPrecision(T.precision),_!==T.precision&&ht("WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));const ye=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,P=ye!==void 0?ye.length:0;let Y=0;fe.morphAttributes.position!==void 0&&(Y=1),fe.morphAttributes.normal!==void 0&&(Y=2),fe.morphAttributes.color!==void 0&&(Y=3);let xe,Ce,Ie,Z;if($){const Tt=Bi[$];xe=Tt.vertexShader,Ce=Tt.fragmentShader}else xe=T.vertexShader,Ce=T.fragmentShader,p.update(T),Ie=p.getVertexShaderID(T),Z=p.getFragmentShaderID(T);const ge=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),He=Q.isInstancedMesh===!0,Pe=Q.isBatchedMesh===!0,Xe=!!T.map,Wt=!!T.matcap,Je=!!z,Ve=!!T.aoMap,tt=!!T.lightMap,qe=!!T.bumpMap,Pt=!!T.normalMap,V=!!T.displacementMap,qt=!!T.emissiveMap,rt=!!T.metalnessMap,Rt=!!T.roughnessMap,Ze=T.anisotropy>0,L=T.clearcoat>0,E=T.dispersion>0,q=T.iridescence>0,_e=T.sheen>0,Me=T.transmission>0,pe=Ze&&!!T.anisotropyMap,Ke=L&&!!T.clearcoatMap,De=L&&!!T.clearcoatNormalMap,nt=L&&!!T.clearcoatRoughnessMap,st=q&&!!T.iridescenceMap,Ae=q&&!!T.iridescenceThicknessMap,be=_e&&!!T.sheenColorMap,Fe=_e&&!!T.sheenRoughnessMap,Oe=!!T.specularMap,Be=!!T.specularColorMap,pt=!!T.specularIntensityMap,W=Me&&!!T.transmissionMap,we=Me&&!!T.thicknessMap,Re=!!T.gradientMap,ze=!!T.alphaMap,Te=T.alphaTest>0,de=!!T.alphaHash,ke=!!T.extensions;let lt=Vi;T.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(lt=s.toneMapping);const It={shaderID:$,shaderType:T.type,shaderName:T.name,vertexShader:xe,fragmentShader:Ce,defines:T.defines,customVertexShaderID:Ie,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:Pe,batchingColor:Pe&&Q._colorsTexture!==null,instancing:He,instancingColor:He&&Q.instanceColor!==null,instancingMorph:He&&Q.morphTexture!==null,outputColorSpace:ge===null?s.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Gs,alphaToCoverage:!!T.alphaToCoverage,map:Xe,matcap:Wt,envMap:Je,envMapMode:Je&&z.mapping,envMapCubeUVHeight:he,aoMap:Ve,lightMap:tt,bumpMap:qe,normalMap:Pt,displacementMap:V,emissiveMap:qt,normalMapObjectSpace:Pt&&T.normalMapType===DE,normalMapTangentSpace:Pt&&T.normalMapType===wE,metalnessMap:rt,roughnessMap:Rt,anisotropy:Ze,anisotropyMap:pe,clearcoat:L,clearcoatMap:Ke,clearcoatNormalMap:De,clearcoatRoughnessMap:nt,dispersion:E,iridescence:q,iridescenceMap:st,iridescenceThicknessMap:Ae,sheen:_e,sheenColorMap:be,sheenRoughnessMap:Fe,specularMap:Oe,specularColorMap:Be,specularIntensityMap:pt,transmission:Me,transmissionMap:W,thicknessMap:we,gradientMap:Re,opaque:T.transparent===!1&&T.blending===Is&&T.alphaToCoverage===!1,alphaMap:ze,alphaTest:Te,alphaHash:de,combine:T.combine,mapUv:Xe&&b(T.map.channel),aoMapUv:Ve&&b(T.aoMap.channel),lightMapUv:tt&&b(T.lightMap.channel),bumpMapUv:qe&&b(T.bumpMap.channel),normalMapUv:Pt&&b(T.normalMap.channel),displacementMapUv:V&&b(T.displacementMap.channel),emissiveMapUv:qt&&b(T.emissiveMap.channel),metalnessMapUv:rt&&b(T.metalnessMap.channel),roughnessMapUv:Rt&&b(T.roughnessMap.channel),anisotropyMapUv:pe&&b(T.anisotropyMap.channel),clearcoatMapUv:Ke&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:De&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:be&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&b(T.sheenRoughnessMap.channel),specularMapUv:Oe&&b(T.specularMap.channel),specularColorMapUv:Be&&b(T.specularColorMap.channel),specularIntensityMapUv:pt&&b(T.specularIntensityMap.channel),transmissionMapUv:W&&b(T.transmissionMap.channel),thicknessMapUv:we&&b(T.thicknessMap.channel),alphaMapUv:ze&&b(T.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(Pt||Ze),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!fe.attributes.uv&&(Xe||ze),fog:!!ie,useFog:T.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||fe.attributes.normal===void 0&&Pt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ee,skinning:Q.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:Y,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&re.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Xe&&T.map.isVideoTexture===!0&&At.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:qt&&T.emissiveMap.isVideoTexture===!0&&At.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===_a,flipSided:T.side===Wn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return It.vertexUv1s=m.has(1),It.vertexUv2s=m.has(2),It.vertexUv3s=m.has(3),m.clear(),It}function x(T){const N=[];if(T.shaderID?N.push(T.shaderID):(N.push(T.customVertexShaderID),N.push(T.customFragmentShaderID)),T.defines!==void 0)for(const re in T.defines)N.push(re),N.push(T.defines[re]);return T.isRawShaderMaterial===!1&&(y(N,T),w(N,T),N.push(s.outputColorSpace)),N.push(T.customProgramCacheKey),N.join()}function y(T,N){T.push(N.precision),T.push(N.outputColorSpace),T.push(N.envMapMode),T.push(N.envMapCubeUVHeight),T.push(N.mapUv),T.push(N.alphaMapUv),T.push(N.lightMapUv),T.push(N.aoMapUv),T.push(N.bumpMapUv),T.push(N.normalMapUv),T.push(N.displacementMapUv),T.push(N.emissiveMapUv),T.push(N.metalnessMapUv),T.push(N.roughnessMapUv),T.push(N.anisotropyMapUv),T.push(N.clearcoatMapUv),T.push(N.clearcoatNormalMapUv),T.push(N.clearcoatRoughnessMapUv),T.push(N.iridescenceMapUv),T.push(N.iridescenceThicknessMapUv),T.push(N.sheenColorMapUv),T.push(N.sheenRoughnessMapUv),T.push(N.specularMapUv),T.push(N.specularColorMapUv),T.push(N.specularIntensityMapUv),T.push(N.transmissionMapUv),T.push(N.thicknessMapUv),T.push(N.combine),T.push(N.fogExp2),T.push(N.sizeAttenuation),T.push(N.morphTargetsCount),T.push(N.morphAttributeCount),T.push(N.numDirLights),T.push(N.numPointLights),T.push(N.numSpotLights),T.push(N.numSpotLightMaps),T.push(N.numHemiLights),T.push(N.numRectAreaLights),T.push(N.numDirLightShadows),T.push(N.numPointLightShadows),T.push(N.numSpotLightShadows),T.push(N.numSpotLightShadowsWithMaps),T.push(N.numLightProbes),T.push(N.shadowMapType),T.push(N.toneMapping),T.push(N.numClippingPlanes),T.push(N.numClipIntersection),T.push(N.depthPacking)}function w(T,N){f.disableAll(),N.instancing&&f.enable(0),N.instancingColor&&f.enable(1),N.instancingMorph&&f.enable(2),N.matcap&&f.enable(3),N.envMap&&f.enable(4),N.normalMapObjectSpace&&f.enable(5),N.normalMapTangentSpace&&f.enable(6),N.clearcoat&&f.enable(7),N.iridescence&&f.enable(8),N.alphaTest&&f.enable(9),N.vertexColors&&f.enable(10),N.vertexAlphas&&f.enable(11),N.vertexUv1s&&f.enable(12),N.vertexUv2s&&f.enable(13),N.vertexUv3s&&f.enable(14),N.vertexTangents&&f.enable(15),N.anisotropy&&f.enable(16),N.alphaHash&&f.enable(17),N.batching&&f.enable(18),N.dispersion&&f.enable(19),N.batchingColor&&f.enable(20),N.gradientMap&&f.enable(21),T.push(f.mask),f.disableAll(),N.fog&&f.enable(0),N.useFog&&f.enable(1),N.flatShading&&f.enable(2),N.logarithmicDepthBuffer&&f.enable(3),N.reversedDepthBuffer&&f.enable(4),N.skinning&&f.enable(5),N.morphTargets&&f.enable(6),N.morphNormals&&f.enable(7),N.morphColors&&f.enable(8),N.premultipliedAlpha&&f.enable(9),N.shadowMapEnabled&&f.enable(10),N.doubleSided&&f.enable(11),N.flipSided&&f.enable(12),N.useDepthPacking&&f.enable(13),N.dithering&&f.enable(14),N.transmission&&f.enable(15),N.sheen&&f.enable(16),N.opaque&&f.enable(17),N.pointsUvs&&f.enable(18),N.decodeVideoTexture&&f.enable(19),N.decodeVideoTextureEmissive&&f.enable(20),N.alphaToCoverage&&f.enable(21),T.push(f.mask)}function U(T){const N=M[T.type];let re;if(N){const H=Bi[N];re=pb.clone(H.uniforms)}else re=T.uniforms;return re}function D(T,N){let re=v.get(N);return re!==void 0?++re.usedTimes:(re=new BR(s,N,T,l),d.push(re),v.set(N,re)),re}function F(T){if(--T.usedTimes===0){const N=d.indexOf(T);d[N]=d[d.length-1],d.pop(),v.delete(T.cacheKey),T.destroy()}}function B(T){p.remove(T)}function I(){p.dispose()}return{getParameters:C,getProgramCacheKey:x,getUniforms:U,acquireProgram:D,releaseProgram:F,releaseShaderCache:B,programs:d,dispose:I}}function kR(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let p=s.get(f);return p===void 0&&(p={},s.set(f,p)),p}function r(f){s.delete(f)}function l(f,p,m){s.get(f)[p]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function XR(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ov(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function lv(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function f(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function p(_,M,b,C,x,y){let w=s[e];return w===void 0?(w={id:_.id,object:_,geometry:M,material:b,materialVariant:f(_),groupOrder:C,renderOrder:_.renderOrder,z:x,group:y},s[e]=w):(w.id=_.id,w.object=_,w.geometry=M,w.material=b,w.materialVariant=f(_),w.groupOrder=C,w.renderOrder=_.renderOrder,w.z=x,w.group=y),e++,w}function m(_,M,b,C,x,y){const w=p(_,M,b,C,x,y);b.transmission>0?r.push(w):b.transparent===!0?l.push(w):i.push(w)}function d(_,M,b,C,x,y){const w=p(_,M,b,C,x,y);b.transmission>0?r.unshift(w):b.transparent===!0?l.unshift(w):i.unshift(w)}function v(_,M){i.length>1&&i.sort(_||XR),r.length>1&&r.sort(M||ov),l.length>1&&l.sort(M||ov)}function g(){for(let _=e,M=s.length;_<M;_++){const b=s[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:d,finish:g,sort:v}}function WR(){let s=new WeakMap;function e(r,l){const c=s.get(r);let f;return c===void 0?(f=new lv,s.set(r,[f])):l>=c.length?(f=new lv,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function qR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new le,color:new Nt};break;case"SpotLight":i={position:new le,direction:new le,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new le,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new le,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":i={color:new Nt,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=i,i}}}function YR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let jR=0;function ZR(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function KR(s){const e=new qR,i=YR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new le);const l=new le,c=new rn,f=new rn;function p(d){let v=0,g=0,_=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let M=0,b=0,C=0,x=0,y=0,w=0,U=0,D=0,F=0,B=0,I=0;d.sort(ZR);for(let N=0,re=d.length;N<re;N++){const H=d[N],Q=H.color,ie=H.intensity,fe=H.distance;let K=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Hs?K=H.shadow.map.texture:K=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=Q.r*ie,g+=Q.g*ie,_+=Q.b*ie;else if(H.isLightProbe){for(let O=0;O<9;O++)r.probe[O].addScaledVector(H.sh.coefficients[O],ie);I++}else if(H.isDirectionalLight){const O=e.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const z=H.shadow,he=i.get(H);he.shadowIntensity=z.intensity,he.shadowBias=z.bias,he.shadowNormalBias=z.normalBias,he.shadowRadius=z.radius,he.shadowMapSize=z.mapSize,r.directionalShadow[M]=he,r.directionalShadowMap[M]=K,r.directionalShadowMatrix[M]=H.shadow.matrix,w++}r.directional[M]=O,M++}else if(H.isSpotLight){const O=e.get(H);O.position.setFromMatrixPosition(H.matrixWorld),O.color.copy(Q).multiplyScalar(ie),O.distance=fe,O.coneCos=Math.cos(H.angle),O.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),O.decay=H.decay,r.spot[C]=O;const z=H.shadow;if(H.map&&(r.spotLightMap[F]=H.map,F++,z.updateMatrices(H),H.castShadow&&B++),r.spotLightMatrix[C]=z.matrix,H.castShadow){const he=i.get(H);he.shadowIntensity=z.intensity,he.shadowBias=z.bias,he.shadowNormalBias=z.normalBias,he.shadowRadius=z.radius,he.shadowMapSize=z.mapSize,r.spotShadow[C]=he,r.spotShadowMap[C]=K,D++}C++}else if(H.isRectAreaLight){const O=e.get(H);O.color.copy(Q).multiplyScalar(ie),O.halfWidth.set(H.width*.5,0,0),O.halfHeight.set(0,H.height*.5,0),r.rectArea[x]=O,x++}else if(H.isPointLight){const O=e.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),O.distance=H.distance,O.decay=H.decay,H.castShadow){const z=H.shadow,he=i.get(H);he.shadowIntensity=z.intensity,he.shadowBias=z.bias,he.shadowNormalBias=z.normalBias,he.shadowRadius=z.radius,he.shadowMapSize=z.mapSize,he.shadowCameraNear=z.camera.near,he.shadowCameraFar=z.camera.far,r.pointShadow[b]=he,r.pointShadowMap[b]=K,r.pointShadowMatrix[b]=H.shadow.matrix,U++}r.point[b]=O,b++}else if(H.isHemisphereLight){const O=e.get(H);O.skyColor.copy(H.color).multiplyScalar(ie),O.groundColor.copy(H.groundColor).multiplyScalar(ie),r.hemi[y]=O,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=_;const T=r.hash;(T.directionalLength!==M||T.pointLength!==b||T.spotLength!==C||T.rectAreaLength!==x||T.hemiLength!==y||T.numDirectionalShadows!==w||T.numPointShadows!==U||T.numSpotShadows!==D||T.numSpotMaps!==F||T.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=x,r.point.length=b,r.hemi.length=y,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=D+F-B,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=I,T.directionalLength=M,T.pointLength=b,T.spotLength=C,T.rectAreaLength=x,T.hemiLength=y,T.numDirectionalShadows=w,T.numPointShadows=U,T.numSpotShadows=D,T.numSpotMaps=F,T.numLightProbes=I,r.version=jR++)}function m(d,v){let g=0,_=0,M=0,b=0,C=0;const x=v.matrixWorldInverse;for(let y=0,w=d.length;y<w;y++){const U=d[y];if(U.isDirectionalLight){const D=r.directional[g];D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(x),g++}else if(U.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(x),M++}else if(U.isRectAreaLight){const D=r.rectArea[b];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(x),f.identity(),c.copy(U.matrixWorld),c.premultiply(x),f.extractRotation(c),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(f),D.halfHeight.applyMatrix4(f),b++}else if(U.isPointLight){const D=r.point[_];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(x),_++}else if(U.isHemisphereLight){const D=r.hemi[C];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(x),C++}}}return{setup:p,setupView:m,state:r}}function cv(s){const e=new KR(s),i=[],r=[];function l(v){d.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function f(v){r.push(v)}function p(){e.setup(i)}function m(v){e.setupView(i,v)}const d={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:d,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:f}}function QR(s){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let p;return f===void 0?(p=new cv(s),e.set(l,[p])):c>=f.length?(p=new cv(s),f.push(p)):p=f[c],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const JR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$R=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e2=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],t2=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],uv=new rn,Yo=new le,ad=new le;function n2(s,e,i){let r=new tx;const l=new kt,c=new kt,f=new an,p=new vb,m=new xb,d={},v=i.maxTextureSize,g={[cr]:Wn,[Wn]:cr,[_a]:_a},_=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:JR,fragmentShader:$R}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const b=new Di;b.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Aa(b,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let y=this.type;this.render=function(B,I,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||B.length===0)return;this.type===sE&&(ht("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Zc);const N=s.getRenderTarget(),re=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(xa),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ie=y!==this.type;ie&&I.traverse(function(fe){fe.material&&(Array.isArray(fe.material)?fe.material.forEach(K=>K.needsUpdate=!0):fe.material.needsUpdate=!0)});for(let fe=0,K=B.length;fe<K;fe++){const O=B[fe],z=O.shadow;if(z===void 0){ht("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;l.copy(z.mapSize);const he=z.getFrameExtents();l.multiply(he),c.copy(z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/he.x),l.x=c.x*he.x,z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/he.y),l.y=c.y*he.y,z.mapSize.y=c.y));const $=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||ie===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===jo){if(O.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ki(l.x,l.y,{format:Hs,type:Ea,minFilter:wn,magFilter:wn,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new $o(l.x,l.y,zi),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=ba,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn}else O.isPointLight?(z.map=new lx(l.x),z.map.depthTexture=new hb(l.x,Wi)):(z.map=new ki(l.x,l.y),z.map.depthTexture=new $o(l.x,l.y,Wi)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=ba,this.type===Zc?(z.map.depthTexture.compareFunction=$?gp:mp,z.map.depthTexture.minFilter=wn,z.map.depthTexture.magFilter=wn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn);z.camera.updateProjectionMatrix()}const ye=z.map.isWebGLCubeRenderTarget?6:1;for(let P=0;P<ye;P++){if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,P),s.clear();else{P===0&&(s.setRenderTarget(z.map),s.clear());const Y=z.getViewport(P);f.set(c.x*Y.x,c.y*Y.y,c.x*Y.z,c.y*Y.w),Q.viewport(f)}if(O.isPointLight){const Y=z.camera,xe=z.matrix,Ce=O.distance||Y.far;Ce!==Y.far&&(Y.far=Ce,Y.updateProjectionMatrix()),Yo.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Yo),ad.copy(Y.position),ad.add(e2[P]),Y.up.copy(t2[P]),Y.lookAt(ad),Y.updateMatrixWorld(),xe.makeTranslation(-Yo.x,-Yo.y,-Yo.z),uv.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(uv,Y.coordinateSystem,Y.reversedDepth)}else z.updateMatrices(O);r=z.getFrustum(),D(I,T,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===jo&&w(z,T),z.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(N,re,H)};function w(B,I){const T=e.update(C);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ki(l.x,l.y,{format:Hs,type:Ea})),_.uniforms.shadow_pass.value=B.map.depthTexture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(I,null,T,_,C,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(I,null,T,M,C,null)}function U(B,I,T,N){let re=null;const H=T.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)re=H;else if(re=T.isPointLight===!0?m:p,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Q=re.uuid,ie=I.uuid;let fe=d[Q];fe===void 0&&(fe={},d[Q]=fe);let K=fe[ie];K===void 0&&(K=re.clone(),fe[ie]=K,I.addEventListener("dispose",F)),re=K}if(re.visible=I.visible,re.wireframe=I.wireframe,N===jo?re.side=I.shadowSide!==null?I.shadowSide:I.side:re.side=I.shadowSide!==null?I.shadowSide:g[I.side],re.alphaMap=I.alphaMap,re.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,re.map=I.map,re.clipShadows=I.clipShadows,re.clippingPlanes=I.clippingPlanes,re.clipIntersection=I.clipIntersection,re.displacementMap=I.displacementMap,re.displacementScale=I.displacementScale,re.displacementBias=I.displacementBias,re.wireframeLinewidth=I.wireframeLinewidth,re.linewidth=I.linewidth,T.isPointLight===!0&&re.isMeshDistanceMaterial===!0){const Q=s.properties.get(re);Q.light=T}return re}function D(B,I,T,N,re){if(B.visible===!1)return;if(B.layers.test(I.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&re===jo)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,B.matrixWorld);const ie=e.update(B),fe=B.material;if(Array.isArray(fe)){const K=ie.groups;for(let O=0,z=K.length;O<z;O++){const he=K[O],$=fe[he.materialIndex];if($&&$.visible){const ye=U(B,$,N,re);B.onBeforeShadow(s,B,I,T,ie,ye,he),s.renderBufferDirect(T,null,ie,ye,B,he),B.onAfterShadow(s,B,I,T,ie,ye,he)}}}else if(fe.visible){const K=U(B,fe,N,re);B.onBeforeShadow(s,B,I,T,ie,K,null),s.renderBufferDirect(T,null,ie,K,B,null),B.onAfterShadow(s,B,I,T,ie,K,null)}}const Q=B.children;for(let ie=0,fe=Q.length;ie<fe;ie++)D(Q[ie],I,T,N,re)}function F(B){B.target.removeEventListener("dispose",F);for(const T in d){const N=d[T],re=B.target.uuid;re in N&&(N[re].dispose(),delete N[re])}}}function i2(s,e){function i(){let W=!1;const we=new an;let Re=null;const ze=new an(0,0,0,0);return{setMask:function(Te){Re!==Te&&!W&&(s.colorMask(Te,Te,Te,Te),Re=Te)},setLocked:function(Te){W=Te},setClear:function(Te,de,ke,lt,It){It===!0&&(Te*=lt,de*=lt,ke*=lt),we.set(Te,de,ke,lt),ze.equals(we)===!1&&(s.clearColor(Te,de,ke,lt),ze.copy(we))},reset:function(){W=!1,Re=null,ze.set(-1,0,0,0)}}}function r(){let W=!1,we=!1,Re=null,ze=null,Te=null;return{setReversed:function(de){if(we!==de){const ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),we=de;const lt=Te;Te=null,this.setClear(lt)}},getReversed:function(){return we},setTest:function(de){de?ge(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(de){Re!==de&&!W&&(s.depthMask(de),Re=de)},setFunc:function(de){if(we&&(de=HE[de]),ze!==de){switch(de){case ud:s.depthFunc(s.NEVER);break;case fd:s.depthFunc(s.ALWAYS);break;case hd:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case dd:s.depthFunc(s.EQUAL);break;case pd:s.depthFunc(s.GEQUAL);break;case md:s.depthFunc(s.GREATER);break;case gd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ze=de}},setLocked:function(de){W=de},setClear:function(de){Te!==de&&(Te=de,we&&(de=1-de),s.clearDepth(de))},reset:function(){W=!1,Re=null,ze=null,Te=null,we=!1}}}function l(){let W=!1,we=null,Re=null,ze=null,Te=null,de=null,ke=null,lt=null,It=null;return{setTest:function(Tt){W||(Tt?ge(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(Tt){we!==Tt&&!W&&(s.stencilMask(Tt),we=Tt)},setFunc:function(Tt,Dn,_i){(Re!==Tt||ze!==Dn||Te!==_i)&&(s.stencilFunc(Tt,Dn,_i),Re=Tt,ze=Dn,Te=_i)},setOp:function(Tt,Dn,_i){(de!==Tt||ke!==Dn||lt!==_i)&&(s.stencilOp(Tt,Dn,_i),de=Tt,ke=Dn,lt=_i)},setLocked:function(Tt){W=Tt},setClear:function(Tt){It!==Tt&&(s.clearStencil(Tt),It=Tt)},reset:function(){W=!1,we=null,Re=null,ze=null,Te=null,de=null,ke=null,lt=null,It=null}}}const c=new i,f=new r,p=new l,m=new WeakMap,d=new WeakMap;let v={},g={},_=new WeakMap,M=[],b=null,C=!1,x=null,y=null,w=null,U=null,D=null,F=null,B=null,I=new Nt(0,0,0),T=0,N=!1,re=null,H=null,Q=null,ie=null,fe=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const he=s.getParameter(s.VERSION);he.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(he)[1]),O=z>=1):he.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),O=z>=2);let $=null,ye={};const P=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),xe=new an().fromArray(P),Ce=new an().fromArray(Y);function Ie(W,we,Re,ze){const Te=new Uint8Array(4),de=s.createTexture();s.bindTexture(W,de),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<Re;ke++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(we+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return de}const Z={};Z[s.TEXTURE_2D]=Ie(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),p.setClear(0),ge(s.DEPTH_TEST),f.setFunc(Bs),qe(!1),Pt(m_),ge(s.CULL_FACE),Ve(xa);function ge(W){v[W]!==!0&&(s.enable(W),v[W]=!0)}function Ee(W){v[W]!==!1&&(s.disable(W),v[W]=!1)}function He(W,we){return g[W]!==we?(s.bindFramebuffer(W,we),g[W]=we,W===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=we),W===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=we),!0):!1}function Pe(W,we){let Re=M,ze=!1;if(W){Re=_.get(we),Re===void 0&&(Re=[],_.set(we,Re));const Te=W.textures;if(Re.length!==Te.length||Re[0]!==s.COLOR_ATTACHMENT0){for(let de=0,ke=Te.length;de<ke;de++)Re[de]=s.COLOR_ATTACHMENT0+de;Re.length=Te.length,ze=!0}}else Re[0]!==s.BACK&&(Re[0]=s.BACK,ze=!0);ze&&s.drawBuffers(Re)}function Xe(W){return b!==W?(s.useProgram(W),b=W,!0):!1}const Wt={[Pr]:s.FUNC_ADD,[lE]:s.FUNC_SUBTRACT,[cE]:s.FUNC_REVERSE_SUBTRACT};Wt[uE]=s.MIN,Wt[fE]=s.MAX;const Je={[hE]:s.ZERO,[dE]:s.ONE,[pE]:s.SRC_COLOR,[ld]:s.SRC_ALPHA,[SE]:s.SRC_ALPHA_SATURATE,[vE]:s.DST_COLOR,[gE]:s.DST_ALPHA,[mE]:s.ONE_MINUS_SRC_COLOR,[cd]:s.ONE_MINUS_SRC_ALPHA,[xE]:s.ONE_MINUS_DST_COLOR,[_E]:s.ONE_MINUS_DST_ALPHA,[yE]:s.CONSTANT_COLOR,[ME]:s.ONE_MINUS_CONSTANT_COLOR,[EE]:s.CONSTANT_ALPHA,[bE]:s.ONE_MINUS_CONSTANT_ALPHA};function Ve(W,we,Re,ze,Te,de,ke,lt,It,Tt){if(W===xa){C===!0&&(Ee(s.BLEND),C=!1);return}if(C===!1&&(ge(s.BLEND),C=!0),W!==oE){if(W!==x||Tt!==N){if((y!==Pr||D!==Pr)&&(s.blendEquation(s.FUNC_ADD),y=Pr,D=Pr),Tt)switch(W){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case od:s.blendFunc(s.ONE,s.ONE);break;case g_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case __:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",W);break}else switch(W){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case od:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case g_:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case __:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",W);break}w=null,U=null,F=null,B=null,I.set(0,0,0),T=0,x=W,N=Tt}return}Te=Te||we,de=de||Re,ke=ke||ze,(we!==y||Te!==D)&&(s.blendEquationSeparate(Wt[we],Wt[Te]),y=we,D=Te),(Re!==w||ze!==U||de!==F||ke!==B)&&(s.blendFuncSeparate(Je[Re],Je[ze],Je[de],Je[ke]),w=Re,U=ze,F=de,B=ke),(lt.equals(I)===!1||It!==T)&&(s.blendColor(lt.r,lt.g,lt.b,It),I.copy(lt),T=It),x=W,N=!1}function tt(W,we){W.side===_a?Ee(s.CULL_FACE):ge(s.CULL_FACE);let Re=W.side===Wn;we&&(Re=!Re),qe(Re),W.blending===Is&&W.transparent===!1?Ve(xa):Ve(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const ze=W.stencilWrite;p.setTest(ze),ze&&(p.setMask(W.stencilWriteMask),p.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),p.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),qt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(W){re!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),re=W)}function Pt(W){W!==aE?(ge(s.CULL_FACE),W!==H&&(W===m_?s.cullFace(s.BACK):W===rE?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),H=W}function V(W){W!==Q&&(O&&s.lineWidth(W),Q=W)}function qt(W,we,Re){W?(ge(s.POLYGON_OFFSET_FILL),(ie!==we||fe!==Re)&&(ie=we,fe=Re,f.getReversed()&&(we=-we),s.polygonOffset(we,Re))):Ee(s.POLYGON_OFFSET_FILL)}function rt(W){W?ge(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function Rt(W){W===void 0&&(W=s.TEXTURE0+K-1),$!==W&&(s.activeTexture(W),$=W)}function Ze(W,we,Re){Re===void 0&&($===null?Re=s.TEXTURE0+K-1:Re=$);let ze=ye[Re];ze===void 0&&(ze={type:void 0,texture:void 0},ye[Re]=ze),(ze.type!==W||ze.texture!==we)&&($!==Re&&(s.activeTexture(Re),$=Re),s.bindTexture(W,we||Z[W]),ze.type=W,ze.texture=we)}function L(){const W=ye[$];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(W){Ut("WebGLState:",W)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(W){Ut("WebGLState:",W)}}function _e(){try{s.texSubImage2D(...arguments)}catch(W){Ut("WebGLState:",W)}}function Me(){try{s.texSubImage3D(...arguments)}catch(W){Ut("WebGLState:",W)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(W){Ut("WebGLState:",W)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(W){Ut("WebGLState:",W)}}function De(){try{s.texStorage2D(...arguments)}catch(W){Ut("WebGLState:",W)}}function nt(){try{s.texStorage3D(...arguments)}catch(W){Ut("WebGLState:",W)}}function st(){try{s.texImage2D(...arguments)}catch(W){Ut("WebGLState:",W)}}function Ae(){try{s.texImage3D(...arguments)}catch(W){Ut("WebGLState:",W)}}function be(W){xe.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),xe.copy(W))}function Fe(W){Ce.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Ce.copy(W))}function Oe(W,we){let Re=d.get(we);Re===void 0&&(Re=new WeakMap,d.set(we,Re));let ze=Re.get(W);ze===void 0&&(ze=s.getUniformBlockIndex(we,W.name),Re.set(W,ze))}function Be(W,we){const ze=d.get(we).get(W);m.get(we)!==ze&&(s.uniformBlockBinding(we,ze,W.__bindingPointIndex),m.set(we,ze))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},$=null,ye={},g={},_=new WeakMap,M=[],b=null,C=!1,x=null,y=null,w=null,U=null,D=null,F=null,B=null,I=new Nt(0,0,0),T=0,N=!1,re=null,H=null,Q=null,ie=null,fe=null,xe.set(0,0,s.canvas.width,s.canvas.height),Ce.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),p.reset()}return{buffers:{color:c,depth:f,stencil:p},enable:ge,disable:Ee,bindFramebuffer:He,drawBuffers:Pe,useProgram:Xe,setBlending:Ve,setMaterial:tt,setFlipSided:qe,setCullFace:Pt,setLineWidth:V,setPolygonOffset:qt,setScissorTest:rt,activeTexture:Rt,bindTexture:Ze,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:st,texImage3D:Ae,updateUBOMapping:Oe,uniformBlockBinding:Be,texStorage2D:De,texStorage3D:nt,texSubImage2D:_e,texSubImage3D:Me,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ke,scissor:be,viewport:Fe,reset:pt}}function a2(s,e,i,r,l,c,f){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new kt,v=new WeakMap;let g;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,E){return M?new OffscreenCanvas(L,E):au("canvas")}function C(L,E,q){let _e=1;const Me=Ze(L);if((Me.width>q||Me.height>q)&&(_e=q/Math.max(Me.width,Me.height)),_e<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pe=Math.floor(_e*Me.width),Ke=Math.floor(_e*Me.height);g===void 0&&(g=b(pe,Ke));const De=E?b(pe,Ke):g;return De.width=pe,De.height=Ke,De.getContext("2d").drawImage(L,0,0,pe,Ke),ht("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+pe+"x"+Ke+")."),De}else return"data"in L&&ht("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),L;return L}function x(L){return L.generateMipmaps}function y(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(L,E,q,_e,Me=!1){if(L!==null){if(s[L]!==void 0)return s[L];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=E;if(E===s.RED&&(q===s.FLOAT&&(pe=s.R32F),q===s.HALF_FLOAT&&(pe=s.R16F),q===s.UNSIGNED_BYTE&&(pe=s.R8)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(pe=s.R8UI),q===s.UNSIGNED_SHORT&&(pe=s.R16UI),q===s.UNSIGNED_INT&&(pe=s.R32UI),q===s.BYTE&&(pe=s.R8I),q===s.SHORT&&(pe=s.R16I),q===s.INT&&(pe=s.R32I)),E===s.RG&&(q===s.FLOAT&&(pe=s.RG32F),q===s.HALF_FLOAT&&(pe=s.RG16F),q===s.UNSIGNED_BYTE&&(pe=s.RG8)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(pe=s.RG8UI),q===s.UNSIGNED_SHORT&&(pe=s.RG16UI),q===s.UNSIGNED_INT&&(pe=s.RG32UI),q===s.BYTE&&(pe=s.RG8I),q===s.SHORT&&(pe=s.RG16I),q===s.INT&&(pe=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),q===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),q===s.UNSIGNED_INT&&(pe=s.RGB32UI),q===s.BYTE&&(pe=s.RGB8I),q===s.SHORT&&(pe=s.RGB16I),q===s.INT&&(pe=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),q===s.UNSIGNED_INT&&(pe=s.RGBA32UI),q===s.BYTE&&(pe=s.RGBA8I),q===s.SHORT&&(pe=s.RGBA16I),q===s.INT&&(pe=s.RGBA32I)),E===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),E===s.RGBA){const Ke=Me?nu:At.getTransfer(_e);q===s.FLOAT&&(pe=s.RGBA32F),q===s.HALF_FLOAT&&(pe=s.RGBA16F),q===s.UNSIGNED_BYTE&&(pe=Ke===zt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function D(L,E){let q;return L?E===null||E===Wi||E===Jo?q=s.DEPTH24_STENCIL8:E===zi?q=s.DEPTH32F_STENCIL8:E===Qo&&(q=s.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===Jo?q=s.DEPTH_COMPONENT24:E===zi?q=s.DEPTH_COMPONENT32F:E===Qo&&(q=s.DEPTH_COMPONENT16),q}function F(L,E){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function B(L){const E=L.target;E.removeEventListener("dispose",B),T(E),E.isVideoTexture&&v.delete(E)}function I(L){const E=L.target;E.removeEventListener("dispose",I),re(E)}function T(L){const E=r.get(L);if(E.__webglInit===void 0)return;const q=L.source,_e=_.get(q);if(_e){const Me=_e[E.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&N(L),Object.keys(_e).length===0&&_.delete(q)}r.remove(L)}function N(L){const E=r.get(L);s.deleteTexture(E.__webglTexture);const q=L.source,_e=_.get(q);delete _e[E.__cacheKey],f.memory.textures--}function re(L){const E=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(E.__webglFramebuffer[_e]))for(let Me=0;Me<E.__webglFramebuffer[_e].length;Me++)s.deleteFramebuffer(E.__webglFramebuffer[_e][Me]);else s.deleteFramebuffer(E.__webglFramebuffer[_e]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[_e])}else{if(Array.isArray(E.__webglFramebuffer))for(let _e=0;_e<E.__webglFramebuffer.length;_e++)s.deleteFramebuffer(E.__webglFramebuffer[_e]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _e=0;_e<E.__webglColorRenderbuffer.length;_e++)E.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[_e]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=L.textures;for(let _e=0,Me=q.length;_e<Me;_e++){const pe=r.get(q[_e]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),f.memory.textures--),r.remove(q[_e])}r.remove(L)}let H=0;function Q(){H=0}function ie(){const L=H;return L>=l.maxTextures&&ht("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function fe(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function K(L,E){const q=r.get(L);if(L.isVideoTexture&&rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const _e=L.image;if(_e===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,L,E);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function O(L,E){const q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Z(q,L,E);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function z(L,E){const q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Z(q,L,E);return}i.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function he(L,E){const q=r.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&q.__version!==L.version){ge(q,L,E);return}i.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}const $={[_d]:s.REPEAT,[va]:s.CLAMP_TO_EDGE,[vd]:s.MIRRORED_REPEAT},ye={[Tn]:s.NEAREST,[RE]:s.NEAREST_MIPMAP_NEAREST,[yc]:s.NEAREST_MIPMAP_LINEAR,[wn]:s.LINEAR,[Ch]:s.LINEAR_MIPMAP_NEAREST,[Fr]:s.LINEAR_MIPMAP_LINEAR},P={[UE]:s.NEVER,[IE]:s.ALWAYS,[NE]:s.LESS,[mp]:s.LEQUAL,[LE]:s.EQUAL,[gp]:s.GEQUAL,[OE]:s.GREATER,[PE]:s.NOTEQUAL};function Y(L,E){if(E.type===zi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===Ch||E.magFilter===yc||E.magFilter===Fr||E.minFilter===wn||E.minFilter===Ch||E.minFilter===yc||E.minFilter===Fr)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,$[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ye[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ye[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,P[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==yc&&E.minFilter!==Fr||E.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function xe(L,E){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",B));const _e=E.source;let Me=_.get(_e);Me===void 0&&(Me={},_.set(_e,Me));const pe=fe(E);if(pe!==L.__cacheKey){Me[pe]===void 0&&(Me[pe]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,q=!0),Me[pe].usedTimes++;const Ke=Me[L.__cacheKey];Ke!==void 0&&(Me[L.__cacheKey].usedTimes--,Ke.usedTimes===0&&N(E)),L.__cacheKey=pe,L.__webglTexture=Me[pe].texture}return q}function Ce(L,E,q){return Math.floor(Math.floor(L/q)/E)}function Ie(L,E,q,_e){const pe=L.updateRanges;if(pe.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,q,_e,E.data);else{pe.sort((Ae,be)=>Ae.start-be.start);let Ke=0;for(let Ae=1;Ae<pe.length;Ae++){const be=pe[Ke],Fe=pe[Ae],Oe=be.start+be.count,Be=Ce(Fe.start,E.width,4),pt=Ce(be.start,E.width,4);Fe.start<=Oe+1&&Be===pt&&Ce(Fe.start+Fe.count-1,E.width,4)===Be?be.count=Math.max(be.count,Fe.start+Fe.count-be.start):(++Ke,pe[Ke]=Fe)}pe.length=Ke+1;const De=s.getParameter(s.UNPACK_ROW_LENGTH),nt=s.getParameter(s.UNPACK_SKIP_PIXELS),st=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,be=pe.length;Ae<be;Ae++){const Fe=pe[Ae],Oe=Math.floor(Fe.start/4),Be=Math.ceil(Fe.count/4),pt=Oe%E.width,W=Math.floor(Oe/E.width),we=Be,Re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,W),i.texSubImage2D(s.TEXTURE_2D,0,pt,W,we,Re,q,_e,E.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,De),s.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),s.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function Z(L,E,q){let _e=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=s.TEXTURE_3D);const Me=xe(L,E),pe=E.source;i.bindTexture(_e,L.__webglTexture,s.TEXTURE0+q);const Ke=r.get(pe);if(pe.version!==Ke.__version||Me===!0){i.activeTexture(s.TEXTURE0+q);const De=At.getPrimaries(At.workingColorSpace),nt=E.colorSpace===or?null:At.getPrimaries(E.colorSpace),st=E.colorSpace===or||De===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ae=C(E.image,!1,l.maxTextureSize);Ae=Rt(E,Ae);const be=c.convert(E.format,E.colorSpace),Fe=c.convert(E.type);let Oe=U(E.internalFormat,be,Fe,E.colorSpace,E.isVideoTexture);Y(_e,E);let Be;const pt=E.mipmaps,W=E.isVideoTexture!==!0,we=Ke.__version===void 0||Me===!0,Re=pe.dataReady,ze=F(E,Ae);if(E.isDepthTexture)Oe=D(E.format===Br,E.type),we&&(W?i.texStorage2D(s.TEXTURE_2D,1,Oe,Ae.width,Ae.height):i.texImage2D(s.TEXTURE_2D,0,Oe,Ae.width,Ae.height,0,be,Fe,null));else if(E.isDataTexture)if(pt.length>0){W&&we&&i.texStorage2D(s.TEXTURE_2D,ze,Oe,pt[0].width,pt[0].height);for(let Te=0,de=pt.length;Te<de;Te++)Be=pt[Te],W?Re&&i.texSubImage2D(s.TEXTURE_2D,Te,0,0,Be.width,Be.height,be,Fe,Be.data):i.texImage2D(s.TEXTURE_2D,Te,Oe,Be.width,Be.height,0,be,Fe,Be.data);E.generateMipmaps=!1}else W?(we&&i.texStorage2D(s.TEXTURE_2D,ze,Oe,Ae.width,Ae.height),Re&&Ie(E,Ae,be,Fe)):i.texImage2D(s.TEXTURE_2D,0,Oe,Ae.width,Ae.height,0,be,Fe,Ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&we&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ze,Oe,pt[0].width,pt[0].height,Ae.depth);for(let Te=0,de=pt.length;Te<de;Te++)if(Be=pt[Te],E.format!==wi)if(be!==null)if(W){if(Re)if(E.layerUpdates.size>0){const ke=G_(Be.width,Be.height,E.format,E.type);for(const lt of E.layerUpdates){const It=Be.data.subarray(lt*ke/Be.data.BYTES_PER_ELEMENT,(lt+1)*ke/Be.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,lt,Be.width,Be.height,1,be,It)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Be.width,Be.height,Ae.depth,be,Be.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Te,Oe,Be.width,Be.height,Ae.depth,0,Be.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Re&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Be.width,Be.height,Ae.depth,be,Fe,Be.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Te,Oe,Be.width,Be.height,Ae.depth,0,be,Fe,Be.data)}else{W&&we&&i.texStorage2D(s.TEXTURE_2D,ze,Oe,pt[0].width,pt[0].height);for(let Te=0,de=pt.length;Te<de;Te++)Be=pt[Te],E.format!==wi?be!==null?W?Re&&i.compressedTexSubImage2D(s.TEXTURE_2D,Te,0,0,Be.width,Be.height,be,Be.data):i.compressedTexImage2D(s.TEXTURE_2D,Te,Oe,Be.width,Be.height,0,Be.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Re&&i.texSubImage2D(s.TEXTURE_2D,Te,0,0,Be.width,Be.height,be,Fe,Be.data):i.texImage2D(s.TEXTURE_2D,Te,Oe,Be.width,Be.height,0,be,Fe,Be.data)}else if(E.isDataArrayTexture)if(W){if(we&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ze,Oe,Ae.width,Ae.height,Ae.depth),Re)if(E.layerUpdates.size>0){const Te=G_(Ae.width,Ae.height,E.format,E.type);for(const de of E.layerUpdates){const ke=Ae.data.subarray(de*Te/Ae.data.BYTES_PER_ELEMENT,(de+1)*Te/Ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,Ae.width,Ae.height,1,be,Fe,ke)}E.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,be,Fe,Ae.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,Ae.width,Ae.height,Ae.depth,0,be,Fe,Ae.data);else if(E.isData3DTexture)W?(we&&i.texStorage3D(s.TEXTURE_3D,ze,Oe,Ae.width,Ae.height,Ae.depth),Re&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,be,Fe,Ae.data)):i.texImage3D(s.TEXTURE_3D,0,Oe,Ae.width,Ae.height,Ae.depth,0,be,Fe,Ae.data);else if(E.isFramebufferTexture){if(we)if(W)i.texStorage2D(s.TEXTURE_2D,ze,Oe,Ae.width,Ae.height);else{let Te=Ae.width,de=Ae.height;for(let ke=0;ke<ze;ke++)i.texImage2D(s.TEXTURE_2D,ke,Oe,Te,de,0,be,Fe,null),Te>>=1,de>>=1}}else if(pt.length>0){if(W&&we){const Te=Ze(pt[0]);i.texStorage2D(s.TEXTURE_2D,ze,Oe,Te.width,Te.height)}for(let Te=0,de=pt.length;Te<de;Te++)Be=pt[Te],W?Re&&i.texSubImage2D(s.TEXTURE_2D,Te,0,0,be,Fe,Be):i.texImage2D(s.TEXTURE_2D,Te,Oe,be,Fe,Be);E.generateMipmaps=!1}else if(W){if(we){const Te=Ze(Ae);i.texStorage2D(s.TEXTURE_2D,ze,Oe,Te.width,Te.height)}Re&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Fe,Ae)}else i.texImage2D(s.TEXTURE_2D,0,Oe,be,Fe,Ae);x(E)&&y(_e),Ke.__version=pe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ge(L,E,q){if(E.image.length!==6)return;const _e=xe(L,E),Me=E.source;i.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+q);const pe=r.get(Me);if(Me.version!==pe.__version||_e===!0){i.activeTexture(s.TEXTURE0+q);const Ke=At.getPrimaries(At.workingColorSpace),De=E.colorSpace===or?null:At.getPrimaries(E.colorSpace),nt=E.colorSpace===or||Ke===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,be=[];for(let de=0;de<6;de++)!st&&!Ae?be[de]=C(E.image[de],!0,l.maxCubemapSize):be[de]=Ae?E.image[de].image:E.image[de],be[de]=Rt(E,be[de]);const Fe=be[0],Oe=c.convert(E.format,E.colorSpace),Be=c.convert(E.type),pt=U(E.internalFormat,Oe,Be,E.colorSpace),W=E.isVideoTexture!==!0,we=pe.__version===void 0||_e===!0,Re=Me.dataReady;let ze=F(E,Fe);Y(s.TEXTURE_CUBE_MAP,E);let Te;if(st){W&&we&&i.texStorage2D(s.TEXTURE_CUBE_MAP,ze,pt,Fe.width,Fe.height);for(let de=0;de<6;de++){Te=be[de].mipmaps;for(let ke=0;ke<Te.length;ke++){const lt=Te[ke];E.format!==wi?Oe!==null?W?Re&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,lt.width,lt.height,Oe,lt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,pt,lt.width,lt.height,0,lt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Re&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,lt.width,lt.height,Oe,Be,lt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,pt,lt.width,lt.height,0,Oe,Be,lt.data)}}}else{if(Te=E.mipmaps,W&&we){Te.length>0&&ze++;const de=Ze(be[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,ze,pt,de.width,de.height)}for(let de=0;de<6;de++)if(Ae){W?Re&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,be[de].width,be[de].height,Oe,Be,be[de].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pt,be[de].width,be[de].height,0,Oe,Be,be[de].data);for(let ke=0;ke<Te.length;ke++){const It=Te[ke].image[de].image;W?Re&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,It.width,It.height,Oe,Be,It.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,pt,It.width,It.height,0,Oe,Be,It.data)}}else{W?Re&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe,Be,be[de]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pt,Oe,Be,be[de]);for(let ke=0;ke<Te.length;ke++){const lt=Te[ke];W?Re&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,Oe,Be,lt.image[de]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,pt,Oe,Be,lt.image[de])}}}x(E)&&y(s.TEXTURE_CUBE_MAP),pe.__version=Me.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ee(L,E,q,_e,Me,pe){const Ke=c.convert(q.format,q.colorSpace),De=c.convert(q.type),nt=U(q.internalFormat,Ke,De,q.colorSpace),st=r.get(E),Ae=r.get(q);if(Ae.__renderTarget=E,!st.__hasExternalTextures){const be=Math.max(1,E.width>>pe),Fe=Math.max(1,E.height>>pe);Me===s.TEXTURE_3D||Me===s.TEXTURE_2D_ARRAY?i.texImage3D(Me,pe,nt,be,Fe,E.depth,0,Ke,De,null):i.texImage2D(Me,pe,nt,be,Fe,0,Ke,De,null)}i.bindFramebuffer(s.FRAMEBUFFER,L),qt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,Me,Ae.__webglTexture,0,V(E)):(Me===s.TEXTURE_2D||Me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,Me,Ae.__webglTexture,pe),i.bindFramebuffer(s.FRAMEBUFFER,null)}function He(L,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const _e=E.depthTexture,Me=_e&&_e.isDepthTexture?_e.type:null,pe=D(E.stencilBuffer,Me),Ke=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;qt(E)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V(E),pe,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,V(E),pe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ke,s.RENDERBUFFER,L)}else{const _e=E.textures;for(let Me=0;Me<_e.length;Me++){const pe=_e[Me],Ke=c.convert(pe.format,pe.colorSpace),De=c.convert(pe.type),nt=U(pe.internalFormat,Ke,De,pe.colorSpace);qt(E)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V(E),nt,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,V(E),nt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,nt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(L,E,q){const _e=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Me=r.get(E.depthTexture);if(Me.__renderTarget=E,(!Me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),_e){if(Me.__webglInit===void 0&&(Me.__webglInit=!0,E.depthTexture.addEventListener("dispose",B)),Me.__webglTexture===void 0){Me.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),Y(s.TEXTURE_CUBE_MAP,E.depthTexture);const st=c.convert(E.depthTexture.format),Ae=c.convert(E.depthTexture.type);let be;E.depthTexture.format===ba?be=s.DEPTH_COMPONENT24:E.depthTexture.format===Br&&(be=s.DEPTH24_STENCIL8);for(let Fe=0;Fe<6;Fe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,be,E.width,E.height,0,st,Ae,null)}}else K(E.depthTexture,0);const pe=Me.__webglTexture,Ke=V(E),De=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,nt=E.depthTexture.format===Br?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ba)qt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,De,pe,0,Ke):s.framebufferTexture2D(s.FRAMEBUFFER,nt,De,pe,0);else if(E.depthTexture.format===Br)qt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,De,pe,0,Ke):s.framebufferTexture2D(s.FRAMEBUFFER,nt,De,pe,0);else throw new Error("Unknown depthTexture format")}function Xe(L){const E=r.get(L),q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const _e=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_e){const Me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_e.removeEventListener("dispose",Me)};_e.addEventListener("dispose",Me),E.__depthDisposeCallback=Me}E.__boundDepthTexture=_e}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let _e=0;_e<6;_e++)Pe(E.__webglFramebuffer[_e],L,_e);else{const _e=L.texture.mipmaps;_e&&_e.length>0?Pe(E.__webglFramebuffer[0],L,0):Pe(E.__webglFramebuffer,L,0)}else if(q){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]===void 0)E.__webglDepthbuffer[_e]=s.createRenderbuffer(),He(E.__webglDepthbuffer[_e],L,!1);else{const Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,pe)}}else{const _e=L.texture.mipmaps;if(_e&&_e.length>0?i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),He(E.__webglDepthbuffer,L,!1);else{const Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,pe)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(L,E,q){const _e=r.get(L);E!==void 0&&Ee(_e.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Xe(L)}function Je(L){const E=L.texture,q=r.get(L),_e=r.get(E);L.addEventListener("dispose",I);const Me=L.textures,pe=L.isWebGLCubeRenderTarget===!0,Ke=Me.length>1;if(Ke||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=E.version,f.memory.textures++),pe){q.__webglFramebuffer=[];for(let De=0;De<6;De++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[De]=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[De][nt]=s.createFramebuffer()}else q.__webglFramebuffer[De]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let De=0;De<E.mipmaps.length;De++)q.__webglFramebuffer[De]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ke)for(let De=0,nt=Me.length;De<nt;De++){const st=r.get(Me[De]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),f.memory.textures++)}if(L.samples>0&&qt(L)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let De=0;De<Me.length;De++){const nt=Me[De];q.__webglColorRenderbuffer[De]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[De]);const st=c.convert(nt.format,nt.colorSpace),Ae=c.convert(nt.type),be=U(nt.internalFormat,st,Ae,nt.colorSpace,L.isXRRenderTarget===!0),Fe=V(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,be,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,q.__webglColorRenderbuffer[De])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),He(q.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){i.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),Y(s.TEXTURE_CUBE_MAP,E);for(let De=0;De<6;De++)if(E.mipmaps&&E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Ee(q.__webglFramebuffer[De][nt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,nt);else Ee(q.__webglFramebuffer[De],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);x(E)&&y(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ke){for(let De=0,nt=Me.length;De<nt;De++){const st=Me[De],Ae=r.get(st);let be=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(be,Ae.__webglTexture),Y(be,st),Ee(q.__webglFramebuffer,L,st,s.COLOR_ATTACHMENT0+De,be,0),x(st)&&y(be)}i.unbindTexture()}else{let De=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(De=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(De,_e.__webglTexture),Y(De,E),E.mipmaps&&E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Ee(q.__webglFramebuffer[nt],L,E,s.COLOR_ATTACHMENT0,De,nt);else Ee(q.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,De,0);x(E)&&y(De),i.unbindTexture()}L.depthBuffer&&Xe(L)}function Ve(L){const E=L.textures;for(let q=0,_e=E.length;q<_e;q++){const Me=E[q];if(x(Me)){const pe=w(L),Ke=r.get(Me).__webglTexture;i.bindTexture(pe,Ke),y(pe),i.unbindTexture()}}}const tt=[],qe=[];function Pt(L){if(L.samples>0){if(qt(L)===!1){const E=L.textures,q=L.width,_e=L.height;let Me=s.COLOR_BUFFER_BIT;const pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ke=r.get(L),De=E.length>1;if(De)for(let st=0;st<E.length;st++)i.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer);const nt=L.texture.mipmaps;nt&&nt.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let st=0;st<E.length;st++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Me|=s.STENCIL_BUFFER_BIT)),De){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[st]);const Ae=r.get(E[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,q,_e,0,0,q,_e,Me,s.NEAREST),m===!0&&(tt.length=0,qe.length=0,tt.push(s.COLOR_ATTACHMENT0+st),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push(pe),qe.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,qe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),De)for(let st=0;st<E.length;st++){i.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[st]);const Ae=r.get(E[st]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,Ae,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function V(L){return Math.min(l.maxSamples,L.samples)}function qt(L){const E=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(L){const E=f.render.frame;v.get(L)!==E&&(v.set(L,E),L.update())}function Rt(L,E){const q=L.colorSpace,_e=L.format,Me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Gs&&q!==or&&(At.getTransfer(q)===zt?(_e!==wi||Me!==mi)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",q)),E}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=ie,this.resetTextureUnits=Q,this.setTexture2D=K,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=he,this.rebindTextures=Wt,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=qt,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function r2(s,e){function i(r,l=or){let c;const f=At.getTransfer(l);if(r===mi)return s.UNSIGNED_BYTE;if(r===up)return s.UNSIGNED_SHORT_4_4_4_4;if(r===fp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Vv)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===kv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hv)return s.BYTE;if(r===Gv)return s.SHORT;if(r===Qo)return s.UNSIGNED_SHORT;if(r===cp)return s.INT;if(r===Wi)return s.UNSIGNED_INT;if(r===zi)return s.FLOAT;if(r===Ea)return s.HALF_FLOAT;if(r===Xv)return s.ALPHA;if(r===Wv)return s.RGB;if(r===wi)return s.RGBA;if(r===ba)return s.DEPTH_COMPONENT;if(r===Br)return s.DEPTH_STENCIL;if(r===qv)return s.RED;if(r===hp)return s.RED_INTEGER;if(r===Hs)return s.RG;if(r===dp)return s.RG_INTEGER;if(r===pp)return s.RGBA_INTEGER;if(r===Kc||r===Qc||r===Jc||r===$c)if(f===zt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Kc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$c)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Kc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$c)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xd||r===Sd||r===yd||r===Md)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===xd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Md)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ed||r===bd||r===Td||r===Ad||r===Rd||r===Cd||r===wd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Ed||r===bd)return f===zt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Td)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ad)return c.COMPRESSED_R11_EAC;if(r===Rd)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Cd)return c.COMPRESSED_RG11_EAC;if(r===wd)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Dd||r===Ud||r===Nd||r===Ld||r===Od||r===Pd||r===Id||r===Fd||r===Bd||r===zd||r===Hd||r===Gd||r===Vd||r===kd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Dd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ud)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ld)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Od)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kd)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xd||r===Wd||r===qd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Xd)return f===zt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Wd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yd||r===jd||r===Zd||r===Kd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Yd)return c.COMPRESSED_RED_RGTC1_EXT;if(r===jd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Jo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const s2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class l2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new ax(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new qi({vertexShader:s2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Aa(new uu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c2 extends Ws{constructor(e,i){super();const r=this;let l=null,c=1,f=null,p="local-floor",m=1,d=null,v=null,g=null,_=null,M=null,b=null;const C=typeof XRWebGLBinding<"u",x=new l2,y={},w=i.getContextAttributes();let U=null,D=null;const F=[],B=[],I=new kt;let T=null;const N=new Ri;N.viewport=new an;const re=new Ri;re.viewport=new an;const H=[N,re],Q=new yb;let ie=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=F[Z];return ge===void 0&&(ge=new Ih,F[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=F[Z];return ge===void 0&&(ge=new Ih,F[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=F[Z];return ge===void 0&&(ge=new Ih,F[Z]=ge),ge.getHandSpace()};function K(Z){const ge=B.indexOf(Z.inputSource);if(ge===-1)return;const Ee=F[ge];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,d||f),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",O),l.removeEventListener("inputsourceschange",z);for(let Z=0;Z<F.length;Z++){const ge=B[Z];ge!==null&&(B[Z]=null,F[Z].disconnect(ge))}ie=null,fe=null,x.reset();for(const Z in y)delete y[Z];e.setRenderTarget(U),M=null,_=null,g=null,l=null,D=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,r.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){p=Z,r.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||f},this.setReferenceSpace=function(Z){d=Z},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",O),l.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await i.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,He=null,Pe=null;w.depth&&(Pe=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ee=w.stencil?Br:ba,He=w.stencil?Jo:Wi);const Xe={colorFormat:i.RGBA8,depthFormat:Pe,scaleFactor:c};g=this.getBinding(),_=g.createProjectionLayer(Xe),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new ki(_.textureWidth,_.textureHeight,{format:wi,type:mi,depthTexture:new $o(_.textureWidth,_.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Ee={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Ee),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new ki(M.framebufferWidth,M.framebufferHeight,{format:wi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),d=null,f=await l.requestReferenceSpace(p),Ie.setContext(l),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Z){for(let ge=0;ge<Z.removed.length;ge++){const Ee=Z.removed[ge],He=B.indexOf(Ee);He>=0&&(B[He]=null,F[He].disconnect(Ee))}for(let ge=0;ge<Z.added.length;ge++){const Ee=Z.added[ge];let He=B.indexOf(Ee);if(He===-1){for(let Xe=0;Xe<F.length;Xe++)if(Xe>=B.length){B.push(Ee),He=Xe;break}else if(B[Xe]===null){B[Xe]=Ee,He=Xe;break}if(He===-1)break}const Pe=F[He];Pe&&Pe.connect(Ee)}}const he=new le,$=new le;function ye(Z,ge,Ee){he.setFromMatrixPosition(ge.matrixWorld),$.setFromMatrixPosition(Ee.matrixWorld);const He=he.distanceTo($),Pe=ge.projectionMatrix.elements,Xe=Ee.projectionMatrix.elements,Wt=Pe[14]/(Pe[10]-1),Je=Pe[14]/(Pe[10]+1),Ve=(Pe[9]+1)/Pe[5],tt=(Pe[9]-1)/Pe[5],qe=(Pe[8]-1)/Pe[0],Pt=(Xe[8]+1)/Xe[0],V=Wt*qe,qt=Wt*Pt,rt=He/(-qe+Pt),Rt=rt*-qe;if(ge.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Rt),Z.translateZ(rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pe[10]===-1)Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Ze=Wt+rt,L=Je+rt,E=V-Rt,q=qt+(He-Rt),_e=Ve*Je/L*Ze,Me=tt*Je/L*Ze;Z.projectionMatrix.makePerspective(E,q,_e,Me,Ze,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function P(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ge=Z.near,Ee=Z.far;x.texture!==null&&(x.depthNear>0&&(ge=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),Q.near=re.near=N.near=ge,Q.far=re.far=N.far=Ee,(ie!==Q.near||fe!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ie=Q.near,fe=Q.far),Q.layers.mask=Z.layers.mask|6,N.layers.mask=Q.layers.mask&-5,re.layers.mask=Q.layers.mask&-3;const He=Z.parent,Pe=Q.cameras;P(Q,He);for(let Xe=0;Xe<Pe.length;Xe++)P(Pe[Xe],He);Pe.length===2?ye(Q,N,re):Q.projectionMatrix.copy(N.projectionMatrix),Y(Z,Q,He)};function Y(Z,ge,Ee){Ee===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(_===null&&M===null))return m},this.setFoveation=function(Z){m=Z,_!==null&&(_.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(Z){return y[Z]};let xe=null;function Ce(Z,ge){if(v=ge.getViewerPose(d||f),b=ge,v!==null){const Ee=v.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let He=!1;Ee.length!==Q.cameras.length&&(Q.cameras.length=0,He=!0);for(let Je=0;Je<Ee.length;Je++){const Ve=Ee[Je];let tt=null;if(M!==null)tt=M.getViewport(Ve);else{const Pt=g.getViewSubImage(_,Ve);tt=Pt.viewport,Je===0&&(e.setRenderTargetTextures(D,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(D))}let qe=H[Je];qe===void 0&&(qe=new Ri,qe.layers.enable(Je),qe.viewport=new an,H[Je]=qe),qe.matrix.fromArray(Ve.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ve.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),Je===0&&(Q.matrix.copy(qe.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),He===!0&&Q.cameras.push(qe)}const Pe=l.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=r.getBinding();const Je=g.getDepthInformation(Ee[0]);Je&&Je.isValid&&Je.texture&&x.init(Je,l.renderState)}if(Pe&&Pe.includes("camera-access")&&C){e.state.unbindTexture(),g=r.getBinding();for(let Je=0;Je<Ee.length;Je++){const Ve=Ee[Je].camera;if(Ve){let tt=y[Ve];tt||(tt=new ax,y[Ve]=tt);const qe=g.getCameraImage(Ve);tt.sourceTexture=qe}}}}for(let Ee=0;Ee<F.length;Ee++){const He=B[Ee],Pe=F[Ee];He!==null&&Pe!==void 0&&Pe.update(He,ge,d||f)}xe&&xe(Z,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),b=null}const Ie=new ox;Ie.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){xe=Z},this.dispose=function(){}}}const Lr=new Ta,u2=new rn;function f2(s,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,rx(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,w,U,D){y.isMeshBasicMaterial?c(x,y):y.isMeshLambertMaterial?(c(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(c(x,y),g(x,y)):y.isMeshPhongMaterial?(c(x,y),v(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(c(x,y),_(x,y),y.isMeshPhysicalMaterial&&M(x,y,D)):y.isMeshMatcapMaterial?(c(x,y),b(x,y)):y.isMeshDepthMaterial?c(x,y):y.isMeshDistanceMaterial?(c(x,y),C(x,y)):y.isMeshNormalMaterial?c(x,y):y.isLineBasicMaterial?(f(x,y),y.isLineDashedMaterial&&p(x,y)):y.isPointsMaterial?m(x,y,w,U):y.isSpriteMaterial?d(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Wn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Wn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const w=e.get(y),U=w.envMap,D=w.envMapRotation;U&&(x.envMap.value=U,Lr.copy(D),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),x.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(Lr)),x.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function f(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function p(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function m(x,y,w,U){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*w,x.scale.value=U*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function d(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function g(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function _(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,w){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){const w=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function h2(s,e,i,r){let l={},c={},f=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,U){const D=U.program;r.uniformBlockBinding(w,D)}function d(w,U){let D=l[w.id];D===void 0&&(b(w),D=v(w),l[w.id]=D,w.addEventListener("dispose",x));const F=U.program;r.updateUBOMapping(w,F);const B=e.render.frame;c[w.id]!==B&&(_(w),c[w.id]=B)}function v(w){const U=g();w.__bindingPointIndex=U;const D=s.createBuffer(),F=w.__size,B=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,F,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,D),D}function g(){for(let w=0;w<p;w++)if(f.indexOf(w)===-1)return f.push(w),w;return Ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(w){const U=l[w.id],D=w.uniforms,F=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let B=0,I=D.length;B<I;B++){const T=Array.isArray(D[B])?D[B]:[D[B]];for(let N=0,re=T.length;N<re;N++){const H=T[N];if(M(H,B,N,F)===!0){const Q=H.__offset,ie=Array.isArray(H.value)?H.value:[H.value];let fe=0;for(let K=0;K<ie.length;K++){const O=ie[K],z=C(O);typeof O=="number"||typeof O=="boolean"?(H.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,Q+fe,H.__data)):O.isMatrix3?(H.__data[0]=O.elements[0],H.__data[1]=O.elements[1],H.__data[2]=O.elements[2],H.__data[3]=0,H.__data[4]=O.elements[3],H.__data[5]=O.elements[4],H.__data[6]=O.elements[5],H.__data[7]=0,H.__data[8]=O.elements[6],H.__data[9]=O.elements[7],H.__data[10]=O.elements[8],H.__data[11]=0):(O.toArray(H.__data,fe),fe+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(w,U,D,F){const B=w.value,I=U+"_"+D;if(F[I]===void 0)return typeof B=="number"||typeof B=="boolean"?F[I]=B:F[I]=B.clone(),!0;{const T=F[I];if(typeof B=="number"||typeof B=="boolean"){if(T!==B)return F[I]=B,!0}else if(T.equals(B)===!1)return T.copy(B),!0}return!1}function b(w){const U=w.uniforms;let D=0;const F=16;for(let I=0,T=U.length;I<T;I++){const N=Array.isArray(U[I])?U[I]:[U[I]];for(let re=0,H=N.length;re<H;re++){const Q=N[re],ie=Array.isArray(Q.value)?Q.value:[Q.value];for(let fe=0,K=ie.length;fe<K;fe++){const O=ie[fe],z=C(O),he=D%F,$=he%z.boundary,ye=he+$;D+=$,ye!==0&&F-ye<z.storage&&(D+=F-ye),Q.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=D,D+=z.storage}}}const B=D%F;return B>0&&(D+=F-B),w.__size=D,w.__cache={},this}function C(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ht("WebGLRenderer: Unsupported uniform value type.",w),U}function x(w){const U=w.target;U.removeEventListener("dispose",x);const D=f.indexOf(U.__bindingPointIndex);f.splice(D,1),s.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function y(){for(const w in l)s.deleteBuffer(l[w]);f=[],l={},c={}}return{bind:m,update:d,dispose:y}}const d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function p2(){return Fi===null&&(Fi=new ob(d2,16,16,Hs,Ea),Fi.name="DFG_LUT",Fi.minFilter=wn,Fi.magFilter=wn,Fi.wrapS=va,Fi.wrapT=va,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class m2{constructor(e={}){const{canvas:i=BE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:d=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:M=mi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=f;const C=M,x=new Set([pp,dp,hp]),y=new Set([mi,Wi,Qo,Jo,up,fp]),w=new Uint32Array(4),U=new Int32Array(4);let D=null,F=null;const B=[],I=[];let T=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let re=!1;this._outputColorSpace=pi;let H=0,Q=0,ie=null,fe=-1,K=null;const O=new an,z=new an;let he=null;const $=new Nt(0);let ye=0,P=i.width,Y=i.height,xe=1,Ce=null,Ie=null;const Z=new an(0,0,P,Y),ge=new an(0,0,P,Y);let Ee=!1;const He=new tx;let Pe=!1,Xe=!1;const Wt=new rn,Je=new le,Ve=new an,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Pt(){return ie===null?xe:1}let V=r;function qt(R,X){return i.getContext(R,X)}try{const R={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:d,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${lp}`),i.addEventListener("webglcontextlost",ke,!1),i.addEventListener("webglcontextrestored",lt,!1),i.addEventListener("webglcontextcreationerror",It,!1),V===null){const X="webgl2";if(V=qt(X,R),V===null)throw qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Ut("WebGLRenderer: "+R.message),R}let rt,Rt,Ze,L,E,q,_e,Me,pe,Ke,De,nt,st,Ae,be,Fe,Oe,Be,pt,W,we,Re,ze;function Te(){rt=new mA(V),rt.init(),we=new r2(V,rt),Rt=new oA(V,rt,e,we),Ze=new i2(V,rt),Rt.reversedDepthBuffer&&_&&Ze.buffers.depth.setReversed(!0),L=new vA(V),E=new kR,q=new a2(V,rt,Ze,E,Rt,we,L),_e=new pA(N),Me=new Eb(V),Re=new rA(V,Me),pe=new gA(V,Me,L,Re),Ke=new SA(V,pe,Me,Re,L),Be=new xA(V,Rt,q),be=new lA(E),De=new VR(N,_e,rt,Rt,Re,be),nt=new f2(N,E),st=new WR,Ae=new QR(rt),Oe=new aA(N,_e,Ze,Ke,b,m),Fe=new n2(N,Ke,Rt),ze=new h2(V,L,Rt,Ze),pt=new sA(V,rt,L),W=new _A(V,rt,L),L.programs=De.programs,N.capabilities=Rt,N.extensions=rt,N.properties=E,N.renderLists=st,N.shadowMap=Fe,N.state=Ze,N.info=L}Te(),C!==mi&&(T=new MA(C,i.width,i.height,l,c));const de=new c2(N,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(R){R!==void 0&&(xe=R,this.setSize(P,Y,!1))},this.getSize=function(R){return R.set(P,Y)},this.setSize=function(R,X,ce=!0){if(de.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,Y=X,i.width=Math.floor(R*xe),i.height=Math.floor(X*xe),ce===!0&&(i.style.width=R+"px",i.style.height=X+"px"),T!==null&&T.setSize(i.width,i.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(P*xe,Y*xe).floor()},this.setDrawingBufferSize=function(R,X,ce){P=R,Y=X,xe=ce,i.width=Math.floor(R*ce),i.height=Math.floor(X*ce),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(C===mi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,X,ce,ae){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,X,ce,ae),Ze.viewport(O.copy(Z).multiplyScalar(xe).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,X,ce,ae){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,X,ce,ae),Ze.scissor(z.copy(ge).multiplyScalar(xe).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){Ze.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){Ce=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ce=!0){let ae=0;if(R){let ee=!1;if(ie!==null){const Ue=ie.texture.format;ee=x.has(Ue)}if(ee){const Ue=ie.texture.type,Ge=y.has(Ue),Ne=Oe.getClearColor(),Qe=Oe.getClearAlpha(),et=Ne.r,ot=Ne.g,ut=Ne.b;Ge?(w[0]=et,w[1]=ot,w[2]=ut,w[3]=Qe,V.clearBufferuiv(V.COLOR,0,w)):(U[0]=et,U[1]=ot,U[2]=ut,U[3]=Qe,V.clearBufferiv(V.COLOR,0,U))}else ae|=V.COLOR_BUFFER_BIT}X&&(ae|=V.DEPTH_BUFFER_BIT),ce&&(ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&V.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",ke,!1),i.removeEventListener("webglcontextrestored",lt,!1),i.removeEventListener("webglcontextcreationerror",It,!1),Oe.dispose(),st.dispose(),Ae.dispose(),E.dispose(),_e.dispose(),Ke.dispose(),Re.dispose(),ze.dispose(),De.dispose(),de.dispose(),de.removeEventListener("sessionstart",Gr),de.removeEventListener("sessionend",Vr),Ui.stop()};function ke(R){R.preventDefault(),M_("WebGLRenderer: Context Lost."),re=!0}function lt(){M_("WebGLRenderer: Context Restored."),re=!1;const R=L.autoReset,X=Fe.enabled,ce=Fe.autoUpdate,ae=Fe.needsUpdate,ee=Fe.type;Te(),L.autoReset=R,Fe.enabled=X,Fe.autoUpdate=ce,Fe.needsUpdate=ae,Fe.type=ee}function It(R){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){const X=R.target;X.removeEventListener("dispose",Tt),Dn(X)}function Dn(R){_i(R),E.remove(R)}function _i(R){const X=E.get(R).programs;X!==void 0&&(X.forEach(function(ce){De.releaseProgram(ce)}),R.isShaderMaterial&&De.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ce,ae,ee,Ue){X===null&&(X=tt);const Ge=ee.isMesh&&ee.matrixWorld.determinant()<0,Ne=ul(R,X,ce,ae,ee);Ze.setMaterial(ae,Ge);let Qe=ce.index,et=1;if(ae.wireframe===!0){if(Qe=pe.getWireframeAttribute(ce),Qe===void 0)return;et=2}const ot=ce.drawRange,ut=ce.attributes.position;let We=ot.start*et,mt=(ot.start+ot.count)*et;Ue!==null&&(We=Math.max(We,Ue.start*et),mt=Math.min(mt,(Ue.start+Ue.count)*et)),Qe!==null?(We=Math.max(We,0),mt=Math.min(mt,Qe.count)):ut!=null&&(We=Math.max(We,0),mt=Math.min(mt,ut.count));const Zt=mt-We;if(Zt<0||Zt===1/0)return;Re.setup(ee,ae,Ne,ce,Qe);let Kt,Ct=pt;if(Qe!==null&&(Kt=Me.get(Qe),Ct=W,Ct.setIndex(Kt)),ee.isMesh)ae.wireframe===!0?(Ze.setLineWidth(ae.wireframeLinewidth*Pt()),Ct.setMode(V.LINES)):Ct.setMode(V.TRIANGLES);else if(ee.isLine){let mn=ae.linewidth;mn===void 0&&(mn=1),Ze.setLineWidth(mn*Pt()),ee.isLineSegments?Ct.setMode(V.LINES):ee.isLineLoop?Ct.setMode(V.LINE_LOOP):Ct.setMode(V.LINE_STRIP)}else ee.isPoints?Ct.setMode(V.POINTS):ee.isSprite&&Ct.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)ru("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const mn=ee._multiDrawStarts,je=ee._multiDrawCounts,Un=ee._multiDrawCount,ct=Qe?Me.get(Qe).bytesPerElement:1,Nn=E.get(ae).currentProgram.getUniforms();for(let Yn=0;Yn<Un;Yn++)Nn.setValue(V,"_gl_DrawID",Yn),Ct.render(mn[Yn]/ct,je[Yn])}else if(ee.isInstancedMesh)Ct.renderInstances(We,Zt,ee.count);else if(ce.isInstancedBufferGeometry){const mn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,je=Math.min(ce.instanceCount,mn);Ct.renderInstances(We,Zt,je)}else Ct.render(We,Zt)};function js(R,X,ce){R.transparent===!0&&R.side===_a&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,wa(R,X,ce),R.side=cr,R.needsUpdate=!0,wa(R,X,ce),R.side=_a):wa(R,X,ce)}this.compile=function(R,X,ce=null){ce===null&&(ce=R),F=Ae.get(ce),F.init(X),I.push(F),ce.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(F.pushLight(ee),ee.castShadow&&F.pushShadow(ee))}),R!==ce&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(F.pushLight(ee),ee.castShadow&&F.pushShadow(ee))}),F.setupLights();const ae=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ue=ee.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){const Ne=Ue[Ge];js(Ne,ce,ee),ae.add(Ne)}else js(Ue,ce,ee),ae.add(Ue)}),F=I.pop(),ae},this.compileAsync=function(R,X,ce=null){const ae=this.compile(R,X,ce);return new Promise(ee=>{function Ue(){if(ae.forEach(function(Ge){E.get(Ge).currentProgram.isReady()&&ae.delete(Ge)}),ae.size===0){ee(R);return}setTimeout(Ue,10)}rt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Hr=null;function ol(R){Hr&&Hr(R)}function Gr(){Ui.stop()}function Vr(){Ui.start()}const Ui=new ox;Ui.setAnimationLoop(ol),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(R){Hr=R,de.setAnimationLoop(R),R===null?Ui.stop():Ui.start()},de.addEventListener("sessionstart",Gr),de.addEventListener("sessionend",Vr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;const ce=de.enabled===!0&&de.isPresenting===!0,ae=T!==null&&(ie===null||ce)&&T.begin(N,ie);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,X,ie),F=Ae.get(R,I.length),F.init(X),I.push(F),Wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),He.setFromProjectionMatrix(Wt,Hi,X.reversedDepth),Xe=this.localClippingEnabled,Pe=be.init(this.clippingPlanes,Xe),D=st.get(R,B.length),D.init(),B.push(D),de.enabled===!0&&de.isPresenting===!0){const Ge=N.xr.getDepthSensingMesh();Ge!==null&&kr(Ge,X,-1/0,N.sortObjects)}kr(R,X,0,N.sortObjects),D.finish(),N.sortObjects===!0&&D.sort(Ce,Ie),qe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,qe&&Oe.addToRenderList(D,R),this.info.render.frame++,Pe===!0&&be.beginShadows();const ee=F.state.shadowsArray;if(Fe.render(ee,R,X),Pe===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ae&&T.hasRenderPass())===!1){const Ge=D.opaque,Ne=D.transmissive;if(F.setupLights(),X.isArrayCamera){const Qe=X.cameras;if(Ne.length>0)for(let et=0,ot=Qe.length;et<ot;et++){const ut=Qe[et];sn(Ge,Ne,R,ut)}qe&&Oe.render(R);for(let et=0,ot=Qe.length;et<ot;et++){const ut=Qe[et];vi(D,R,ut,ut.viewport)}}else Ne.length>0&&sn(Ge,Ne,R,X),qe&&Oe.render(R),vi(D,R,X)}ie!==null&&Q===0&&(q.updateMultisampleRenderTarget(ie),q.updateRenderTargetMipmap(ie)),ae&&T.end(N),R.isScene===!0&&R.onAfterRender(N,R,X),Re.resetDefaultState(),fe=-1,K=null,I.pop(),I.length>0?(F=I[I.length-1],Pe===!0&&be.setGlobalState(N.clippingPlanes,F.state.camera)):F=null,B.pop(),B.length>0?D=B[B.length-1]:D=null};function kr(R,X,ce,ae){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ce=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)F.pushLight(R),R.castShadow&&F.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||He.intersectsSprite(R)){ae&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Wt);const Ge=Ke.update(R),Ne=R.material;Ne.visible&&D.push(R,Ge,Ne,ce,Ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||He.intersectsObject(R))){const Ge=Ke.update(R),Ne=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Ve.copy(Ge.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ne)){const Qe=Ge.groups;for(let et=0,ot=Qe.length;et<ot;et++){const ut=Qe[et],We=Ne[ut.materialIndex];We&&We.visible&&D.push(R,Ge,We,ce,Ve.z,ut)}}else Ne.visible&&D.push(R,Ge,Ne,ce,Ve.z,null)}}const Ue=R.children;for(let Ge=0,Ne=Ue.length;Ge<Ne;Ge++)kr(Ue[Ge],X,ce,ae)}function vi(R,X,ce,ae){const{opaque:ee,transmissive:Ue,transparent:Ge}=R;F.setupLightsView(ce),Pe===!0&&be.setGlobalState(N.clippingPlanes,ce),ae&&Ze.viewport(O.copy(ae)),ee.length>0&&pn(ee,X,ce),Ue.length>0&&pn(Ue,X,ce),Ge.length>0&&pn(Ge,X,ce),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function sn(R,X,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[ae.id]===void 0){const We=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[ae.id]=new ki(1,1,{generateMipmaps:!0,type:We?Ea:mi,minFilter:Fr,samples:Math.max(4,Rt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Ue=F.state.transmissionRenderTarget[ae.id],Ge=ae.viewport||O;Ue.setSize(Ge.z*N.transmissionResolutionScale,Ge.w*N.transmissionResolutionScale);const Ne=N.getRenderTarget(),Qe=N.getActiveCubeFace(),et=N.getActiveMipmapLevel();N.setRenderTarget(Ue),N.getClearColor($),ye=N.getClearAlpha(),ye<1&&N.setClearColor(16777215,.5),N.clear(),qe&&Oe.render(ce);const ot=N.toneMapping;N.toneMapping=Vi;const ut=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),F.setupLightsView(ae),Pe===!0&&be.setGlobalState(N.clippingPlanes,ae),pn(R,ce,ae),q.updateMultisampleRenderTarget(Ue),q.updateRenderTargetMipmap(Ue),rt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let mt=0,Zt=X.length;mt<Zt;mt++){const Kt=X[mt],{object:Ct,geometry:mn,material:je,group:Un}=Kt;if(je.side===_a&&Ct.layers.test(ae.layers)){const ct=je.side;je.side=Wn,je.needsUpdate=!0,Yi(Ct,ce,ae,mn,je,Un),je.side=ct,je.needsUpdate=!0,We=!0}}We===!0&&(q.updateMultisampleRenderTarget(Ue),q.updateRenderTargetMipmap(Ue))}N.setRenderTarget(Ne,Qe,et),N.setClearColor($,ye),ut!==void 0&&(ae.viewport=ut),N.toneMapping=ot}function pn(R,X,ce){const ae=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Ue=R.length;ee<Ue;ee++){const Ge=R[ee],{object:Ne,geometry:Qe,group:et}=Ge;let ot=Ge.material;ot.allowOverride===!0&&ae!==null&&(ot=ae),Ne.layers.test(ce.layers)&&Yi(Ne,X,ce,Qe,ot,et)}}function Yi(R,X,ce,ae,ee,Ue){R.onBeforeRender(N,X,ce,ae,ee,Ue),R.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(N,X,ce,ae,R,Ue),ee.transparent===!0&&ee.side===_a&&ee.forceSinglePass===!1?(ee.side=Wn,ee.needsUpdate=!0,N.renderBufferDirect(ce,X,ae,ee,R,Ue),ee.side=cr,ee.needsUpdate=!0,N.renderBufferDirect(ce,X,ae,ee,R,Ue),ee.side=_a):N.renderBufferDirect(ce,X,ae,ee,R,Ue),R.onAfterRender(N,X,ce,ae,ee,Ue)}function wa(R,X,ce){X.isScene!==!0&&(X=tt);const ae=E.get(R),ee=F.state.lights,Ue=F.state.shadowsArray,Ge=ee.state.version,Ne=De.getParameters(R,ee.state,Ue,X,ce),Qe=De.getProgramCacheKey(Ne);let et=ae.programs;ae.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,ae.fog=X.fog;const ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ae.envMap=_e.get(R.envMap||ae.environment,ot),ae.envMapRotation=ae.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",Tt),et=new Map,ae.programs=et);let ut=et.get(Qe);if(ut!==void 0){if(ae.currentProgram===ut&&ae.lightsStateVersion===Ge)return cl(R,Ne),ut}else Ne.uniforms=De.getUniforms(R),R.onBeforeCompile(Ne,N),ut=De.acquireProgram(Ne,Qe),et.set(Qe,ut),ae.uniforms=Ne.uniforms;const We=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=be.uniform),cl(R,Ne),ae.needsLights=Zs(R),ae.lightsStateVersion=Ge,ae.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.currentProgram=ut,ae.uniformsList=null,ut}function ll(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=eu.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function cl(R,X){const ce=E.get(R);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function ul(R,X,ce,ae,ee){X.isScene!==!0&&(X=tt),q.resetTextureUnits();const Ue=X.fog,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?X.environment:null,Ne=ie===null?N.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Gs,Qe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,et=_e.get(ae.envMap||Ge,Qe),ot=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ut=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),We=!!ce.morphAttributes.position,mt=!!ce.morphAttributes.normal,Zt=!!ce.morphAttributes.color;let Kt=Vi;ae.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Kt=N.toneMapping);const Ct=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,mn=Ct!==void 0?Ct.length:0,je=E.get(ae),Un=F.state.lights;if(Pe===!0&&(Xe===!0||R!==K)){const ln=R===K&&ae.id===fe;be.setState(ae,R,ln)}let ct=!1;ae.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Un.state.version||je.outputColorSpace!==Ne||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==et||ae.fog===!0&&je.fog!==Ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==be.numPlanes||je.numIntersection!==be.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==ut||je.morphTargets!==We||je.morphNormals!==mt||je.morphColors!==Zt||je.toneMapping!==Kt||je.morphTargetsCount!==mn)&&(ct=!0):(ct=!0,je.__version=ae.version);let Nn=je.currentProgram;ct===!0&&(Nn=wa(ae,X,ee));let Yn=!1,xi=!1,jn=!1;const Ot=Nn.getUniforms(),on=je.uniforms;if(Ze.useProgram(Nn.program)&&(Yn=!0,xi=!0,jn=!0),ae.id!==fe&&(fe=ae.id,xi=!0),Yn||K!==R){Ze.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ot.setValue(V,"projectionMatrix",R.projectionMatrix),Ot.setValue(V,"viewMatrix",R.matrixWorldInverse);const Si=Ot.map.cameraPosition;Si!==void 0&&Si.setValue(V,Je.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&Ot.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ot.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,xi=!0,jn=!0)}if(je.needsLights&&(Un.state.directionalShadowMap.length>0&&Ot.setValue(V,"directionalShadowMap",Un.state.directionalShadowMap,q),Un.state.spotShadowMap.length>0&&Ot.setValue(V,"spotShadowMap",Un.state.spotShadowMap,q),Un.state.pointShadowMap.length>0&&Ot.setValue(V,"pointShadowMap",Un.state.pointShadowMap,q)),ee.isSkinnedMesh){Ot.setOptional(V,ee,"bindMatrix"),Ot.setOptional(V,ee,"bindMatrixInverse");const ln=ee.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ot.setValue(V,"boneTexture",ln.boneTexture,q))}ee.isBatchedMesh&&(Ot.setOptional(V,ee,"batchingTexture"),Ot.setValue(V,"batchingTexture",ee._matricesTexture,q),Ot.setOptional(V,ee,"batchingIdTexture"),Ot.setValue(V,"batchingIdTexture",ee._indirectTexture,q),Ot.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ot.setValue(V,"batchingColorTexture",ee._colorsTexture,q));const Ln=ce.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Be.update(ee,ce,Nn),(xi||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,Ot.setValue(V,"receiveShadow",ee.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&X.environment!==null&&(on.envMapIntensity.value=X.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=p2()),xi&&(Ot.setValue(V,"toneMappingExposure",N.toneMappingExposure),je.needsLights&&ur(on,jn),Ue&&ae.fog===!0&&nt.refreshFogUniforms(on,Ue),nt.refreshMaterialUniforms(on,ae,xe,Y,F.state.transmissionRenderTarget[R.id]),eu.upload(V,ll(je),on,q)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(eu.upload(V,ll(je),on,q),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ot.setValue(V,"center",ee.center),Ot.setValue(V,"modelViewMatrix",ee.modelViewMatrix),Ot.setValue(V,"normalMatrix",ee.normalMatrix),Ot.setValue(V,"modelMatrix",ee.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const ln=ae.uniformsGroups;for(let Si=0,ji=ln.length;Si<ji;Si++){const Xr=ln[Si];ze.update(Xr,Nn),ze.bind(Xr,Nn)}}return Nn}function ur(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Zs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(R,X,ce){const ae=E.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),E.get(R.texture).__webglTexture=X,E.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ce=E.get(R);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0};const Da=V.createFramebuffer();this.setRenderTarget=function(R,X=0,ce=0){ie=R,H=X,Q=ce;let ae=null,ee=!1,Ue=!1;if(R){const Ne=E.get(R);if(Ne.__useDefaultFramebuffer!==void 0){Ze.bindFramebuffer(V.FRAMEBUFFER,Ne.__webglFramebuffer),O.copy(R.viewport),z.copy(R.scissor),he=R.scissorTest,Ze.viewport(O),Ze.scissor(z),Ze.setScissorTest(he),fe=-1;return}else if(Ne.__webglFramebuffer===void 0)q.setupRenderTarget(R);else if(Ne.__hasExternalTextures)q.rebindTextures(R,E.get(R.texture).__webglTexture,E.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ot=R.depthTexture;if(Ne.__boundDepthTexture!==ot){if(ot!==null&&E.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(R)}}const Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);const et=E.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[X])?ae=et[X][ce]:ae=et[X],ee=!0):R.samples>0&&q.useMultisampledRTT(R)===!1?ae=E.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[ce]:ae=et,O.copy(R.viewport),z.copy(R.scissor),he=R.scissorTest}else O.copy(Z).multiplyScalar(xe).floor(),z.copy(ge).multiplyScalar(xe).floor(),he=Ee;if(ce!==0&&(ae=Da),Ze.bindFramebuffer(V.FRAMEBUFFER,ae)&&Ze.drawBuffers(R,ae),Ze.viewport(O),Ze.scissor(z),Ze.setScissorTest(he),ee){const Ne=E.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,ce)}else if(Ue){const Ne=X;for(let Qe=0;Qe<R.textures.length;Qe++){const et=E.get(R.textures[Qe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qe,et.__webglTexture,ce,Ne)}}else if(R!==null&&ce!==0){const Ne=E.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ne.__webglTexture,ce)}fe=-1},this.readRenderTargetPixels=function(R,X,ce,ae,ee,Ue,Ge,Ne=0){if(!(R&&R.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Qe=Qe[Ge]),Qe){Ze.bindFramebuffer(V.FRAMEBUFFER,Qe);try{const et=R.textures[Ne],ot=et.format,ut=et.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),!Rt.textureFormatReadable(ot)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ut)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ae&&ce>=0&&ce<=R.height-ee&&V.readPixels(X,ce,ae,ee,we.convert(ot),we.convert(ut),Ue)}finally{const et=ie!==null?E.get(ie).__webglFramebuffer:null;Ze.bindFramebuffer(V.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,X,ce,ae,ee,Ue,Ge,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Qe=Qe[Ge]),Qe)if(X>=0&&X<=R.width-ae&&ce>=0&&ce<=R.height-ee){Ze.bindFramebuffer(V.FRAMEBUFFER,Qe);const et=R.textures[Ne],ot=et.format,ut=et.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),!Rt.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,We),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(X,ce,ae,ee,we.convert(ot),we.convert(ut),0);const mt=ie!==null?E.get(ie).__webglFramebuffer:null;Ze.bindFramebuffer(V.FRAMEBUFFER,mt);const Zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await zE(V,Zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,We),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.deleteBuffer(We),V.deleteSync(Zt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ce=0){const ae=Math.pow(2,-ce),ee=Math.floor(R.image.width*ae),Ue=Math.floor(R.image.height*ae),Ge=X!==null?X.x:0,Ne=X!==null?X.y:0;q.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,ce,0,0,Ge,Ne,ee,Ue),Ze.unbindTexture()};const Ua=V.createFramebuffer(),fr=V.createFramebuffer();this.copyTextureToTexture=function(R,X,ce=null,ae=null,ee=0,Ue=0){let Ge,Ne,Qe,et,ot,ut,We,mt,Zt;const Kt=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(ce!==null)Ge=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,Qe=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,ot=ce.min.y,ut=ce.isBox3?ce.min.z:0;else{const on=Math.pow(2,-ee);Ge=Math.floor(Kt.width*on),Ne=Math.floor(Kt.height*on),R.isDataArrayTexture?Qe=Kt.depth:R.isData3DTexture?Qe=Math.floor(Kt.depth*on):Qe=1,et=0,ot=0,ut=0}ae!==null?(We=ae.x,mt=ae.y,Zt=ae.z):(We=0,mt=0,Zt=0);const Ct=we.convert(X.format),mn=we.convert(X.type);let je;X.isData3DTexture?(q.setTexture3D(X,0),je=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(q.setTexture2DArray(X,0),je=V.TEXTURE_2D_ARRAY):(q.setTexture2D(X,0),je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);const Un=V.getParameter(V.UNPACK_ROW_LENGTH),ct=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Nn=V.getParameter(V.UNPACK_SKIP_PIXELS),Yn=V.getParameter(V.UNPACK_SKIP_ROWS),xi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Kt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Kt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,et),V.pixelStorei(V.UNPACK_SKIP_ROWS,ot),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ut);const jn=R.isDataArrayTexture||R.isData3DTexture,Ot=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const on=E.get(R),Ln=E.get(X),ln=E.get(on.__renderTarget),Si=E.get(Ln.__renderTarget);Ze.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let ji=0;ji<Qe;ji++)jn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(R).__webglTexture,ee,ut+ji),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(X).__webglTexture,Ue,Zt+ji)),V.blitFramebuffer(et,ot,Ge,Ne,We,mt,Ge,Ne,V.DEPTH_BUFFER_BIT,V.NEAREST);Ze.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||E.has(R)){const on=E.get(R),Ln=E.get(X);Ze.bindFramebuffer(V.READ_FRAMEBUFFER,Ua),Ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,fr);for(let ln=0;ln<Qe;ln++)jn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,ee,ut+ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,ee),Ot?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ln.__webglTexture,Ue,Zt+ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ln.__webglTexture,Ue),ee!==0?V.blitFramebuffer(et,ot,Ge,Ne,We,mt,Ge,Ne,V.COLOR_BUFFER_BIT,V.NEAREST):Ot?V.copyTexSubImage3D(je,Ue,We,mt,Zt+ln,et,ot,Ge,Ne):V.copyTexSubImage2D(je,Ue,We,mt,et,ot,Ge,Ne);Ze.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ot?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(je,Ue,We,mt,Zt,Ge,Ne,Qe,Ct,mn,Kt.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(je,Ue,We,mt,Zt,Ge,Ne,Qe,Ct,Kt.data):V.texSubImage3D(je,Ue,We,mt,Zt,Ge,Ne,Qe,Ct,mn,Kt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,We,mt,Ge,Ne,Ct,mn,Kt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,We,mt,Kt.width,Kt.height,Ct,Kt.data):V.texSubImage2D(V.TEXTURE_2D,Ue,We,mt,Ge,Ne,Ct,mn,Kt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Un),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ct),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Nn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Yn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,xi),Ue===0&&X.generateMipmaps&&V.generateMipmap(je),Ze.unbindTexture()},this.initRenderTarget=function(R){E.get(R).__webglFramebuffer===void 0&&q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?q.setTextureCube(R,0):R.isData3DTexture?q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?q.setTexture2DArray(R,0):q.setTexture2D(R,0),Ze.unbindTexture()},this.resetState=function(){H=0,Q=0,ie=null,Ze.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),i.unpackColorSpace=At._getUnpackColorSpace()}}const g2=({mode:s="cursor",targetRef:e=null,color1:i="#676A72",color2:r="#FF4641",color3:l="#346BF1",particleCount:c=2500})=>{const f=oe.useRef(),p=oe.useRef(),m=oe.useRef({x:0,y:0}),d=oe.useRef({x:0,y:0,width:0,height:0}),v=oe.useRef(s);return oe.useEffect(()=>{v.current=s},[s]),oe.useEffect(()=>{const g=new tb,_=new vp(window.innerWidth/-2,window.innerWidth/2,window.innerHeight/2,window.innerHeight/-2,.1,2e3);_.position.z=1e3;const M=new m2({canvas:p.current,alpha:!0,antialias:!0}),b=()=>{const $=window.innerWidth,ye=window.innerHeight;M.setSize($,ye),M.setPixelRatio(Math.min(window.devicePixelRatio,2)),_.left=$/-2,_.right=$/2,_.top=ye/2,_.bottom=ye/-2,_.updateProjectionMatrix()};b();const C=new Di,x=new Float32Array(c*3),y=new Float32Array(c*3),w=new Float32Array(c),U=new Float32Array(c),D=new Float32Array(c*3),F=new Float32Array(c),B=new Float32Array(c),I=new Uint8Array(c),T=new Nt(i),N=new Nt(r),re=new Nt(l),H=[T,N,re];for(let $=0;$<c;$++){D[$*3]=(Math.random()-.5)*window.innerWidth*1.5,D[$*3+1]=(Math.random()-.5)*window.innerHeight*1.5,D[$*3+2]=0,x[$*3]=D[$*3],x[$*3+1]=D[$*3+1],x[$*3+2]=0;const ye=H[Math.floor(Math.random()*H.length)];y[$*3]=ye.r,y[$*3+1]=ye.g,y[$*3+2]=ye.b,w[$]=(Math.random()*16+10)/2,U[$]=Math.random()*Math.PI,F[$]=1e-4+Math.random()*5e-4,B[$]=Math.random()*Math.PI*2,I[$]=Math.random()<.4?1:0}C.setAttribute("position",new Xn(x,3)),C.setAttribute("color",new Xn(y,3)),C.setAttribute("size",new Xn(w,1)),C.setAttribute("rotation",new Xn(U,1));const Q=new Float32Array(w),ie=new nx({size:2,vertexColors:!0,transparent:!0,opacity:.8,blending:od,sizeAttenuation:!1});ie.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("uniform float size;",`attribute float size;
attribute float rotation;
varying float vRotation;`),$.vertexShader=$.vertexShader.replace("gl_PointSize = size;",`gl_PointSize = size * 1.0;
vRotation = rotation;`),$.fragmentShader=$.fragmentShader.replace("void main() {",`varying float vRotation;
                void main() {
                    vec2 p = gl_PointCoord - vec2(0.5);
                    float c = cos(vRotation);
                    float s = sin(vRotation);
                    vec2 rotated = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
                    // Elongated ellipse: thin on x, long on y → rice shape
                    float d = (rotated.x * rotated.x) / (0.12 * 0.12) + (rotated.y * rotated.y) / (0.45 * 0.45);
                    if(d > 1.0) discard;
                `)};const fe=new fb(C,ie);g.add(fe);const K=$=>{m.current.x=$.clientX-window.innerWidth/2,m.current.y=-($.clientY-window.innerHeight/2)};window.addEventListener("mousemove",K);const O=()=>{if(v.current==="border"&&e?.current){const $=e.current.getBoundingClientRect();d.current={x:$.left-window.innerWidth/2+$.width/2,y:-($.top-window.innerHeight/2+$.height/2),width:$.width,height:$.height}}};let z=0;const he=()=>{requestAnimationFrame(he),z+=1,O();const $=fe.geometry.attributes.position,ye=$.array;for(let Z=0;Z<c;Z++){const ge=Z*3,Ee=ye[ge],He=ye[ge+1];let Pe,Xe;if(v.current==="border"&&e?.current&&I[Z]){const Je=d.current,Ve=24,tt=Math.max(0,Je.width-2*Ve),qe=Math.max(0,Je.height-2*Ve),Pt=2*tt+2*qe+2*Math.PI*Ve;let rt=(Z/c+z*5e-5)%1*Pt;const Rt=Math.sin(z*.01+Z)*8,Ze=(Math.random()-.5)*(15+Rt),L=(Math.random()-.5)*15;if(rt<tt)Pe=Je.x-tt/2+rt,Xe=Je.y+Je.height/2;else if(rt<tt+Math.PI/2*Ve){const E=(rt-tt)/(Math.PI/2*Ve)*(Math.PI/2);Pe=Je.x+tt/2+Math.sin(E)*Ve,Xe=Je.y+qe/2+Math.cos(E)*Ve}else if(rt<tt+qe+Math.PI/2*Ve)Pe=Je.x+Je.width/2,Xe=Je.y+qe/2-(rt-(tt+Math.PI/2*Ve));else if(rt<tt+qe+Math.PI*Ve){const E=Math.PI/2+(rt-(tt+qe+Math.PI/2*Ve))/(Math.PI/2*Ve)*(Math.PI/2);Pe=Je.x+tt/2+Math.sin(E)*Ve,Xe=Je.y-qe/2+Math.cos(E)*Ve}else if(rt<2*tt+qe+Math.PI*Ve)Pe=Je.x+tt/2-(rt-(tt+qe+Math.PI*Ve)),Xe=Je.y-Je.height/2;else if(rt<2*tt+qe+1.5*Math.PI*Ve){const E=Math.PI+(rt-(2*tt+qe+Math.PI*Ve))/(Math.PI/2*Ve)*(Math.PI/2);Pe=Je.x-tt/2+Math.sin(E)*Ve,Xe=Je.y-qe/2+Math.cos(E)*Ve}else if(rt<2*tt+2*qe+1.5*Math.PI*Ve)Pe=Je.x-Je.width/2,Xe=Je.y-qe/2+(rt-(2*tt+qe+1.5*Math.PI*Ve));else{const E=1.5*Math.PI+(rt-(2*tt+2*qe+1.5*Math.PI*Ve))/(Math.PI/2*Ve)*(Math.PI/2);Pe=Je.x-tt/2+Math.sin(E)*Ve,Xe=Je.y+qe/2+Math.cos(E)*Ve}Pe+=L,Xe+=Ze}else{const Je=Math.sin(z*F[Z]+B[Z])*300,Ve=Math.cos(z*F[Z]*.8+B[Z])*300;Pe=D[ge]+Je,Xe=D[ge+1]+Ve;const tt=m.current.x-Pe,qe=m.current.y-Xe,Pt=Math.sqrt(tt*tt+qe*qe);Pt<600&&(Pe+=tt*(1-Pt/600)*.4,Xe+=qe*(1-Pt/600)*.4)}const Wt=v.current==="border"&&I[Z]?.06:.025;ye[ge]+=(Pe-Ee)*Wt,ye[ge+1]+=(Xe-He)*Wt}$.needsUpdate=!0;const P=fe.geometry.attributes.size,Y=P.array,xe=m.current.x,Ce=m.current.y,Ie=180;for(let Z=0;Z<c;Z++){const ge=Z*3,Ee=xe-ye[ge],He=Ce-ye[ge+1],Pe=Math.sqrt(Ee*Ee+He*He),Xe=Pe<Ie?1+(1-Pe/Ie)*1:1;Y[Z]=Q[Z]*Xe}P.needsUpdate=!0,M.render(g,_)};return he(),window.addEventListener("resize",b),()=>{window.removeEventListener("mousemove",K),window.removeEventListener("resize",b),M.dispose()}},[c,i,r,l,e]),J.jsx("div",{className:"morphing-particles-container",ref:f,children:J.jsx("canvas",{className:"morphing-particles-canvas",ref:p})})};function fv({children:s,className:e="",style:i={},maxTilt:r=6,glare:l=!0}){const c=oe.useRef(null),f=oe.useRef(null),p=oe.useRef({rx:0,ry:0,tx:0,ty:0,scale:1}),m=oe.useRef({rx:0,ry:0,tx:0,ty:0,scale:1}),d=oe.useRef(null),v=oe.useRef(!1);return oe.useEffect(()=>{const g=c.current,_=f.current;if(!g)return;const M=.4,b=.015;function C(){const D=p.current,F=m.current;if(D.rx+=(F.rx-D.rx)*M,D.ry+=(F.ry-D.ry)*M,D.tx+=(F.tx-D.tx)*M,D.ty+=(F.ty-D.ty)*M,D.scale+=(F.scale-D.scale)*M,g.style.transform=`
        perspective(800px)
        rotateX(${D.rx}deg)
        rotateY(${D.ry}deg)
        translate(${D.tx}px, ${D.ty}px)
        scale(${D.scale})
      `,_){const I=Math.atan2(D.ry,-D.rx)*(180/Math.PI)+90,T=v.current?Math.sqrt(D.rx*D.rx+D.ry*D.ry)/r*.03:0;_.style.opacity=T,_.style.background=`linear-gradient(${I}deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)`}Math.abs(F.rx-D.rx)<b&&Math.abs(F.ry-D.ry)<b&&Math.abs(F.scale-D.scale)<5e-4?d.current=null:d.current=requestAnimationFrame(C)}function x(){d.current||(d.current=requestAnimationFrame(C))}function y(D){const F=g.getBoundingClientRect(),B=((D.clientX-F.left)/F.width-.5)*2,I=((D.clientY-F.top)/F.height-.5)*2;m.current.ry=B*r*.4,m.current.rx=-I*r*.4,m.current.tx=B*.6,m.current.ty=I*.6,m.current.scale=1.005,x()}function w(){v.current=!0,g.style.transition="box-shadow 0.3s ease",g.style.boxShadow="0 24px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10)",x()}function U(){v.current=!1,m.current={rx:0,ry:0,tx:0,ty:0,scale:1},g.style.boxShadow="",x()}return g.addEventListener("mousemove",y),g.addEventListener("mouseenter",w),g.addEventListener("mouseleave",U),()=>{g.removeEventListener("mousemove",y),g.removeEventListener("mouseenter",w),g.removeEventListener("mouseleave",U),d.current&&cancelAnimationFrame(d.current)}},[r]),J.jsxs("div",{ref:c,className:e,style:{...i,willChange:"transform",transformStyle:"preserve-3d",position:"relative"},children:[s,l&&J.jsx("div",{ref:f,style:{position:"absolute",inset:0,borderRadius:"inherit",pointerEvents:"none",opacity:0,transition:"opacity 0.1s"}})]})}const xp="/AgentNative/assets/logo-BDbEsp2a.webp",_2="/AgentNative/assets/green-BunJkNJr.jpeg",v2="/AgentNative/assets/aleksandr-zaitsev-cRS3WCABL18-unsplash-BfGRmQMN.jpg",x2="/AgentNative/assets/eugene-golovesov-wkb5BM3vlWY-unsplash-BEaOoKx_.jpg",S2="/AgentNative/assets/amy-w-YbVCgsg84lA-unsplash-D23kXGxY.jpg",y2="/AgentNative/assets/1-Dbk0qHQG.png",M2="/AgentNative/assets/2-CaKs0pYf.png",E2=[{icon:"⬡",accent:"#4285F4",image:_2,title:"Project Ingestion",desc:"Drop your React project ZIP. Our system performs deep AST analysis to map every interactive node and logical state."},{icon:"◎",accent:"#8430CE",image:v2,title:"Contextual Analysis",desc:"Large Language Models analyze your component hierarchy to understand the specific role and intent of every element."},{icon:"✦",accent:"#E84683",image:x2,title:"Wrapper Synthesis",desc:"We synthesize deterministic AOM wrappers, injecting correct ARIA semantics and readable identifiers into your source."},{icon:"◈",accent:"#34A853",image:S2,title:"Instant Deployment",desc:"Download a production-ready ZIP of your code, now fully optimized for both accessibility and agent-first control."}];function b2(){const[s,e]=oe.useState("cursor"),i=oe.useRef(null),[r,l]=oe.useState(!1),[c,f]=oe.useState(!0),[p,m]=oe.useState(0);return oe.useEffect(()=>{const d=()=>{const v=window.scrollY;l(v>30),v<p?f(!0):v>100&&v>p&&f(!1),m(v)};return window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[p]),oe.useEffect(()=>(document.documentElement.classList.add("snap-enabled"),()=>document.documentElement.classList.remove("snap-enabled")),[]),J.jsxs("div",{className:"hp-shell",children:[J.jsx(g2,{mode:s,targetRef:i,color1:"#2D6A4F",color2:"#52B788",color3:"#95D5B2"}),J.jsxs("nav",{className:`hp-nav${r?" hp-nav--island":""}${c?"":" hp-nav--hidden"}`,children:[J.jsxs(ai,{to:"/",className:"hp-nav-brand",children:[J.jsx("img",{src:xp,alt:"Agent Native logo",className:"hp-nav-logo"}),"Agent Native"]}),J.jsxs("div",{className:"hp-nav-center",children:[J.jsx(ai,{to:"/toolkit",className:"hp-nav-link",children:"Product"}),J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",className:"hp-nav-link",target:"_blank",rel:"noreferrer",children:"GitHub"}),J.jsx(ai,{to:"/team",className:"hp-nav-link",children:"About Us"})]})]}),J.jsx("section",{className:"hp-hero",children:J.jsxs("div",{className:"hp-hero-inner",children:[J.jsx("h1",{className:"hp-hero-title",children:"Reimagining the web for agent-first interactions."}),J.jsxs("p",{className:"hp-hero-sub",children:["Generate AOM wrappers for every web component. ",J.jsx("br",{}),"AI-powered and ready in seconds."]}),J.jsx("div",{className:"hp-hero-btns",children:J.jsx(ai,{to:"/toolkit",className:"hp-btn-primary",ref:i,onMouseEnter:()=>e("border"),onMouseLeave:()=>e("cursor"),children:"Try the Toolkit"})})]})}),J.jsx("section",{className:"hp-compare",children:J.jsxs("div",{className:"hp-compare-inner",children:[J.jsxs("div",{className:"hp-compare-left",children:[J.jsx("p",{className:"hp-eyebrow",children:"Why AOM"}),J.jsxs("h2",{className:"hp-compare-heading",children:["2 extra lines of code.",J.jsx("br",{}),"10x less work for every",J.jsx("br",{}),"AI agent that touches your site."]}),J.jsx("p",{className:"hp-compare-body",children:"Drop your source on the left — collect your AOM wrappers on the right."})]}),J.jsx("div",{className:"hp-compare-right",children:J.jsxs("div",{className:"hp-compare-cards",children:[J.jsxs(fv,{className:"hp-compare-card",maxTilt:6,children:[J.jsx("img",{src:y2,alt:"Before AOM",className:"hp-compare-img"}),J.jsxs("p",{className:"hp-compare-caption",children:["What AI agents see ",J.jsx("strong",{children:"today"})," — raw HTML they have to scrape, parse, and guess their way through."]})]}),J.jsxs(fv,{className:"hp-compare-card hp-compare-card--after",maxTilt:6,children:[J.jsx("img",{src:M2,alt:"After AOM",className:"hp-compare-img"}),J.jsxs("p",{className:"hp-compare-caption",children:["What AI agents see ",J.jsx("strong",{children:"with AOM"})," — a single wrapper that tells them exactly what it does. No scraping. No guessing."]})]})]})})]})}),J.jsxs("section",{className:"hp-features",children:[J.jsxs("h2",{className:"hp-section-title",children:["How it works.",J.jsx("br",{}),J.jsx("span",{style:{color:"#0e0e0e"},children:"A 4-step pipeline."})]}),J.jsx("p",{className:"hp-features-sub",children:"Our intelligent pipeline transforms your React source into a deterministic Agent Object Model, making your app natively readable by any AI agent."}),J.jsx("div",{className:"hp-features-grid",children:E2.map((d,v)=>J.jsxs("div",{className:"hp-feat-card",children:[J.jsxs("div",{className:"hp-feat-preview",style:{"--feat-accent":d.accent},children:[J.jsx("div",{className:"hp-feat-number",children:v+1}),d.image?J.jsx("img",{src:d.image,alt:d.title,className:"hp-feat-preview-img"}):J.jsx("span",{className:"hp-feat-preview-icon",children:d.icon})]}),J.jsxs("div",{className:"hp-feat-content",children:[J.jsx("div",{className:"hp-feat-title",children:d.title}),J.jsx("div",{className:"hp-feat-desc",children:d.desc})]})]},d.title))})]}),J.jsxs("section",{className:"hp-cta-band",children:[J.jsx("h2",{className:"hp-cta-title",children:"Achieve new heights"}),J.jsx("p",{className:"hp-cta-sub",children:"Make your React app accessible to every agent and user — in minutes."}),J.jsx(ai,{to:"/toolkit",className:"hp-btn-white",children:"Try the Toolkit"})]}),J.jsxs("footer",{className:"hp-footer",children:[J.jsx("span",{className:"hp-footer-brand",children:"Agent Native"}),J.jsx("span",{className:"hp-footer-copy",children:"© 2026 IrvineHacks2026 Team"}),J.jsx("div",{className:"hp-footer-links",children:J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",target:"_blank",rel:"noreferrer",children:"GitHub"})})]})]})}const hv=[{id:"analysis",icon:"◈",label:"Analysis",sub:"Contextual mapping"},{id:"synthesis",icon:"✦",label:"Synthesis",sub:"AOM Synthesis"}];function T2(){return J.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",children:[J.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),J.jsx("polyline",{points:"17 8 12 3 7 8"}),J.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"15"})]})}function A2(){return J.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",children:[J.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),J.jsx("polyline",{points:"7 10 12 15 17 10"}),J.jsx("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]})}function R2(){return J.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:J.jsx("polyline",{points:"20 6 9 17 4 12"})})}function C2(){const[s,e]=oe.useState("idle"),[i,r]=oe.useState(""),[l,c]=oe.useState(!1),[f,p]=oe.useState(""),[m,d]=oe.useState(-1),v=oe.useRef(null),g=oe.useRef([]),_=oe.useRef(null),M=oe.useRef(!1);function b(){g.current.forEach(clearTimeout),g.current=[]}function C(){if(!M.current||!_.current)return;const re=URL.createObjectURL(_.current),H=document.createElement("a");H.href=re,H.download="aom-wrappers.zip",H.click(),URL.revokeObjectURL(re),_.current=null,d(hv.length),e("done")}function x(){b(),M.current=!1,d(0),g.current.push(setTimeout(()=>d(1),3e3)),g.current.push(setTimeout(()=>{M.current=!0,C()},6e3))}oe.useEffect(()=>()=>b(),[]);async function y(re){if(!re||!re.name.endsWith(".zip")){r("Please upload a .zip file."),e("error");return}p(re.name),e("loading"),r(""),_.current=null,x();try{const H=new FormData;H.append("file",re);const Q=await fetch("/api/generate-aom",{method:"POST",body:H});if(!Q.ok)throw new Error(`Server error: ${Q.status}`);_.current=await Q.blob(),C()}catch(H){b(),_.current=null,r(H.message),e("error")}}function w(){b(),_.current=null,M.current=!1,e("idle"),r(""),p(""),d(-1),v.current&&(v.current.value="")}function U(re){y(re.target.files[0])}function D(re){re.preventDefault(),c(!1),y(re.dataTransfer.files[0])}const F=s==="loading",B=s==="done",I=s==="error";function T(re){return B?!0:F?m>=re:!1}function N(re){return B?"done":I&&m===re?"error":F&&m===re?"active":F&&m>re?"done":"idle"}return J.jsxs("div",{className:"tk-shell",children:[J.jsxs("nav",{className:"hp-nav",children:[J.jsxs(ai,{to:"/",className:"hp-nav-brand",children:[J.jsx("img",{src:xp,alt:"Agent Native logo",className:"hp-nav-logo"}),"Agent Native"]}),J.jsxs("div",{className:"hp-nav-center",children:[J.jsx(ai,{to:"/toolkit",className:"hp-nav-link",children:"Product"}),J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",className:"hp-nav-link",target:"_blank",rel:"noreferrer",children:"GitHub"}),J.jsx(ai,{to:"/team",className:"hp-nav-link",children:"About Us"})]})]}),J.jsxs("main",{className:"tk-body",children:[J.jsxs("div",{className:"tk-header",children:[J.jsxs("div",{className:"tk-badge",children:[J.jsx("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none",children:J.jsx("circle",{cx:"5",cy:"5",r:"4",fill:"#22c55e"})}),"Tool"]}),J.jsx("h1",{className:"tk-title",children:"AOM Wrapper Generator"}),J.jsx("p",{className:"tk-subtitle",children:"Drop your source on the left — collect your AOM wrappers on the right."})]}),J.jsxs("div",{className:"pl-pipeline",children:[J.jsxs("label",{className:["pl-node pl-node--io",l?"pl-node--drag":"",F||B?"pl-node--muted":"",I?"pl-node--error":""].filter(Boolean).join(" "),onDragOver:re=>{re.preventDefault(),!F&&!B&&c(!0)},onDragLeave:()=>c(!1),onDrop:D,children:[J.jsx("input",{ref:v,type:"file",accept:".zip",style:{display:"none"},onChange:U,disabled:F||B}),J.jsx("span",{className:"pl-node-eyebrow",children:"Input"}),J.jsx("div",{className:"pl-node-icon",children:J.jsx(T2,{})}),J.jsx("span",{className:"pl-node-name",children:f||"source.zip"}),J.jsx("span",{className:"pl-node-sub",children:F||B?f:"Drop or click to upload"})]}),J.jsx("div",{className:`pl-pipe ${T(0)?"pl-pipe--active":""}`}),hv.map((re,H)=>{const Q=N(H);return J.jsxs("div",{className:"pl-stage-group",children:[J.jsxs("div",{className:`pl-node pl-node--stage pl-node--${Q}`,children:[J.jsx("div",{className:"pl-stage-icon",children:Q==="done"?J.jsx(R2,{}):Q==="active"?J.jsx("div",{className:"pl-stage-spinner"}):J.jsx("span",{className:"pl-stage-glyph",children:re.icon})}),J.jsx("span",{className:"pl-node-name",children:re.label}),J.jsx("span",{className:"pl-node-sub",children:re.sub})]}),J.jsx("div",{className:`pl-pipe ${T(H+1)?"pl-pipe--active":""}`})]},re.id)}),J.jsxs("div",{className:`pl-node pl-node--io ${B?"pl-node--output-ready":"pl-node--muted"}`,children:[J.jsx("span",{className:"pl-node-eyebrow",children:"Output"}),J.jsx("div",{className:"pl-node-icon",children:J.jsx(A2,{})}),J.jsx("span",{className:"pl-node-name",children:"aom-wrappers.zip"}),J.jsx("span",{className:"pl-node-sub",children:B?"Downloaded ✓":"Waiting for input…"}),B&&J.jsx("button",{className:"pl-reset-btn",onClick:w,children:"Run again"})]})]}),I&&J.jsxs("div",{className:"pl-error-banner",children:[J.jsx("b",{children:"Error:"})," ",i," —"," ",J.jsx("button",{className:"pl-error-retry",onClick:w,children:"Try again"})]})]}),J.jsxs("footer",{className:"hp-footer",children:[J.jsx("span",{className:"hp-footer-brand",children:"Agent Native"}),J.jsx("span",{className:"hp-footer-copy",children:"© 2026 IrvineHacks2026 Team"}),J.jsx("div",{className:"hp-footer-links",children:J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",target:"_blank",rel:"noreferrer",children:"GitHub"})})]})]})}const w2="/AgentNative/assets/maanpatel-LISQNuEb.jpeg",D2="/AgentNative/assets/gauravkriplani-Bsy9fs41.png",U2="/AgentNative/assets/adityajain-fwNAy9pL.jpeg",N2="/AgentNative/assets/justinsiek-Dz2VNWXy.jpeg",L2=[{name:"Maan Patel",role:"Student",school:"University of California, Irvine",photo:w2,github:"https://github.com/maanpatel2005",linkedin:"https://www.linkedin.com/in/maanvpatel/"},{name:"Gaurav Kriplani",role:"Student",school:"University of California, Irvine",photo:D2,github:"https://github.com/gauravkriplani",linkedin:"https://www.linkedin.com/in/gaurav-kriplani/"},{name:"Aditya Jain",role:"Student",school:"University of California, Irvine",photo:U2,github:"https://github.com/adityaj0",linkedin:"https://www.linkedin.com/in/aditya-jain0714/"},{name:"Justin Siek",role:"Student",school:"University of California, Irvine",photo:N2,github:"https://github.com/justinsiek",linkedin:"https://www.linkedin.com/in/justin-siek/"}];function O2(){return J.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:J.jsx("path",{d:`M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483
               0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466
               -.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088
               2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951
               0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65
               0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115
               2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1
               2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566
               4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747
               0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z`})})}function P2(){return J.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:J.jsx("path",{d:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853
               0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046
               c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267
               5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065
               2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z`})})}function I2(){return J.jsxs("div",{className:"hp-shell tm-shell",children:[J.jsxs("nav",{className:"hp-nav",children:[J.jsxs(ai,{to:"/",className:"hp-nav-brand",children:[J.jsx("img",{src:xp,alt:"Agent Native logo",className:"hp-nav-logo"}),"Agent Native"]}),J.jsxs("div",{className:"hp-nav-center",children:[J.jsx(ai,{to:"/toolkit",className:"hp-nav-link",children:"Product"}),J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",className:"hp-nav-link",target:"_blank",rel:"noreferrer",children:"GitHub"}),J.jsx(ai,{to:"/team",className:"hp-nav-link",children:"About Us"})]})]}),J.jsxs("div",{className:"tm-body",children:[J.jsxs("section",{className:"tm-header",children:[J.jsx("p",{className:"hp-eyebrow",children:"Built at IrvineHacks 2026"}),J.jsx("h1",{className:"tm-title",children:"About Us"}),J.jsx("p",{className:"tm-sub",children:"We're a team of four students passionate about making the web more accessible through AI-powered tooling. [insert team tagline / mission statement here]"})]}),J.jsx("section",{className:"tm-grid-section",children:J.jsx("div",{className:"tm-grid",children:L2.map(s=>J.jsxs("div",{className:"tm-card",children:[J.jsx("div",{className:"tm-avatar",children:J.jsx("img",{src:s.photo,alt:s.name,className:"tm-avatar-img"})}),J.jsxs("div",{className:"tm-info",children:[J.jsx("div",{className:"tm-name",children:s.name}),J.jsx("div",{className:"tm-role",children:s.role}),J.jsx("div",{className:"tm-school",children:s.school}),J.jsx("p",{className:"tm-bio",children:s.bio}),J.jsxs("div",{className:"tm-links",children:[J.jsx("a",{href:s.github,className:"tm-icon-link",target:"_blank",rel:"noreferrer","aria-label":"GitHub",children:J.jsx(O2,{})}),J.jsx("a",{href:s.linkedin,className:"tm-icon-link",target:"_blank",rel:"noreferrer","aria-label":"LinkedIn",children:J.jsx(P2,{})})]})]})]},s.name))})})]}),J.jsxs("footer",{className:"hp-footer",children:[J.jsx("span",{className:"hp-footer-brand",children:"Agent Native"}),J.jsx("span",{className:"hp-footer-copy",children:"© 2026 IrvineHacks2026 Team"}),J.jsx("div",{className:"hp-footer-links",children:J.jsx("a",{href:"https://github.com/gauravkriplani/IrvineHacks2026",target:"_blank",rel:"noreferrer",children:"GitHub"})})]})]})}function F2(){const{pathname:s}=Ca();return oe.useEffect(()=>{document.documentElement.style.scrollBehavior="auto",document.body.style.overflow="hidden",window.scrollTo(0,0),requestAnimationFrame(()=>{window.scrollTo(0,0),requestAnimationFrame(()=>{window.scrollTo(0,0),document.body.style.overflow="",document.documentElement.style.scrollBehavior=""})});const e=setTimeout(()=>{window.scrollTo(0,0)},50);return()=>clearTimeout(e)},[s]),null}function B2(){return J.jsxs(jM,{children:[J.jsx(F2,{}),J.jsxs(bM,{children:[J.jsx(qc,{path:"/",element:J.jsx(b2,{})}),J.jsx(qc,{path:"/toolkit",element:J.jsx(C2,{})}),J.jsx(qc,{path:"/team",element:J.jsx(I2,{})})]})]})}Ay.createRoot(document.getElementById("root")).render(J.jsx(oe.StrictMode,{children:J.jsx(B2,{})}));
