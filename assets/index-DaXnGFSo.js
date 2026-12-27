(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qa="174",mu=0,Nl=1,gu=2,el=1,xu=2,Bn=3,Hn=0,Zt=1,Lt=2,Jn=0,ji=1,Qo=2,Bl=3,Fl=4,_u=5,gi=100,vu=101,Mu=102,yu=103,Su=104,bu=200,Eu=201,wu=202,Tu=203,ea=204,ta=205,Au=206,Ru=207,Cu=208,Pu=209,Iu=210,Lu=211,Du=212,Uu=213,Nu=214,na=0,ia=1,sa=2,Ji=3,ra=4,oa=5,aa=6,la=7,Yr=0,Bu=1,Fu=2,Qn=0,zu=1,Ou=2,ku=3,hf=4,Gu=5,Hu=6,Vu=7,df=300,Qi=301,es=302,ca=303,fa=304,qr=306,Si=1e3,Tn=1001,ua=1002,wt=1003,Wu=1004,Ks=1005,An=1006,ao=1007,_i=1008,Vn=1009,pf=1010,mf=1011,Is=1012,tl=1013,bi=1014,Rn=1015,Hs=1016,nl=1017,il=1018,ts=1020,gf=35902,xf=1021,_f=1022,gn=1023,vf=1024,Mf=1025,Zi=1026,ns=1027,sl=1028,rl=1029,yf=1030,ol=1031,al=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,ha=35840,da=35841,pa=35842,ma=35843,ga=36196,xa=37492,_a=37496,va=37808,Ma=37809,ya=37810,Sa=37811,ba=37812,Ea=37813,wa=37814,Ta=37815,Aa=37816,Ra=37817,Ca=37818,Pa=37819,Ia=37820,La=37821,Ir=36492,Da=36494,Ua=36495,Sf=36283,Na=36284,Ba=36285,Fa=36286,Xu=3200,Yu=3201,ll=0,qu=1,Kn="",Rt="srgb",is="srgb-linear",Ur="linear",ot="srgb",Pi=7680,zl=519,$u=512,ju=513,Zu=514,bf=515,Ku=516,Ju=517,Qu=518,eh=519,Ol=35044,th=35048,kl="300 es",zn=2e3,Nr=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Cs=Math.PI/180,Ls=180/Math.PI;function ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function cl(n,e){return(n%e+e)%e}function nh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ih(n,e,t){return n!==e?(t-n)/(e-n):0}function Ps(n,e,t){return(1-t)*n+t*e}function sh(n,e,t,i){return Ps(n,e,1-Math.exp(-t*i))}function rh(n,e=1){return e-Math.abs(cl(n,e*2)-e)}function oh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ah(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ch(n,e){return n+Math.random()*(e-n)}function fh(n){return n*(.5-Math.random())}function uh(n){n!==void 0&&(Gl=n);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hh(n){return n*Cs}function dh(n){return n*Ls}function ph(n){return(n&n-1)===0&&n!==0}function mh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xh(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),u=r((e-i)/2),h=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*f,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*f,a*c);break;case"XZX":n.set(a*f,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const za={DEG2RAD:Cs,RAD2DEG:Ls,generateUUID:ls,clamp:$e,euclideanModulo:cl,mapLinear:nh,inverseLerp:ih,lerp:Ps,damp:sh,pingpong:rh,smoothstep:oh,smootherstep:ah,randInt:lh,randFloat:ch,randFloatSpread:fh,seededRandom:uh,degToRad:hh,radToDeg:dh,isPowerOfTwo:ph,ceilPowerOfTwo:mh,floorPowerOfTwo:gh,setQuaternionFromProperEuler:xh,normalize:Ht,denormalize:qi};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,i,s,r,o,a,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],E=s[4],y=s[7],I=s[2],R=s[5],C=s[8];return r[0]=o*_+a*b+l*I,r[3]=o*m+a*E+l*R,r[6]=o*p+a*y+l*C,r[1]=c*_+f*b+u*I,r[4]=c*m+f*E+u*R,r[7]=c*p+f*y+u*C,r[2]=h*_+d*b+g*I,r[5]=h*m+d*E+g*R,r[8]=h*p+d*y+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,h=a*l-f*r,d=c*r-o*l,g=t*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-f*i)*_,e[2]=(a*i-s*o)*_,e[3]=h*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new Fe;function Ef(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _h(){const n=Ds("canvas");return n.style.display="block",n}const Hl={};function pi(n){n in Hl||(Hl[n]=!0,console.warn(n))}function vh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Mh(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yh(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){const n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Ur:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}const et=Sh();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ki(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ii;class bh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=Ds("canvas")),Ii.width=e.width,Ii.height=e.height;const i=Ii.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ii}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ds("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Eh=0;class fl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(co(s[o].image)):r.push(co(s[o]))}else r=co(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function co(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wh=0;class Ut extends as{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Tn,s=Tn,r=An,o=_i,a=gn,l=Vn,c=Ut.DEFAULT_ANISOTROPY,f=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ls(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=df;Ut.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,i=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(d+1)/2,I=(p+1)/2,R=(f+h)/4,C=(u+_)/4,D=(g+m)/4;return E>y&&E>I?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=R/i,r=C/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=D/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=D/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(h-f)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends as{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ut(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new fl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Th{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class wf extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ah extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==h||c!==d||f!==g){let m=1-a;const p=l*h+c*d+f*g+u*_,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const I=Math.sqrt(E),R=Math.atan2(I,p*b);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}const y=a*b;if(l=l*m+h*y,c=c*m+d*y,f=f*m+g*y,u=u*m+_*y,m===1-a){const I=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=I,c*=I,f*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+f*u+l*d-c*h,e[t+1]=l*g+f*h+c*u-a*d,e[t+2]=c*g+f*d+a*h-l*u,e[t+3]=f*g-a*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),u=a(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*f,this.y=i+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new z,Xl=new Vs;class Ri{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),Qs.subVectors(this.max,gs),Li.subVectors(e.a,gs),Di.subVectors(e.b,gs),Ui.subVectors(e.c,gs),Wn.subVectors(Di,Li),Xn.subVectors(Ui,Di),ai.subVectors(Li,Ui);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!uo(t,Li,Di,Ui,Qs)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Li,Di,Ui,Qs))?!1:(er.crossVectors(Wn,Xn),t=[er.x,er.y,er.z],uo(t,Li,Di,Ui,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new z,new z,new z,new z,new z,new z,new z,new z],un=new z,Js=new Ri,Li=new z,Di=new z,Ui=new z,Wn=new z,Xn=new z,ai=new z,gs=new z,Qs=new z,er=new z,li=new z;function uo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){li.fromArray(n,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=e.dot(li),c=t.dot(li),f=i.dot(li);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Rh=new Ri,xs=new z,ho=new z;class Ws{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Rh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(ho)),this.expandByPoint(xs.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new z,po=new z,tr=new z,Yn=new z,mo=new z,nr=new z,go=new z;class Tf{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){po.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(po);const r=e.distanceTo(t)*.5,o=-this.direction.dot(tr),a=Yn.dot(this.direction),l=-Yn.dot(tr),c=Yn.lengthSq(),f=Math.abs(1-o*o);let u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=r*f,u>=0)if(h>=-g)if(h<=g){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(tr,h),d}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);const i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,i,s,r){mo.subVectors(t,e),nr.subVectors(i,e),go.crossVectors(mo,nr);let o=this.direction.dot(go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);const l=a*this.direction.dot(nr.crossVectors(Yn,nr));if(l<0)return null;const c=a*this.direction.dot(mo.cross(Yn));if(c<0||l+c>o)return null;const f=-a*Yn.dot(go);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m)}set(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*f,d=l*u,g=c*f,_=c*u;t[0]=h+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*f,d=l*u,g=c*f,_=c*u;t[0]=h-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=l*f,t[4]=g*c-d,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=_-h*u,t[8]=g*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+g,t[10]=h-_*u}else if(e.order==="XZY"){const h=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+_,t[5]=o*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*f,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ch,e,Ph)}lookAt(e,t,i){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),qn.crossVectors(i,Qt),qn.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),qn.crossVectors(i,Qt)),qn.normalize(),ir.crossVectors(Qt,qn),s[0]=qn.x,s[4]=ir.x,s[8]=Qt.x,s[1]=qn.y,s[5]=ir.y,s[9]=Qt.y,s[2]=qn.z,s[6]=ir.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],E=i[7],y=i[11],I=i[15],R=s[0],C=s[4],D=s[8],T=s[12],M=s[1],v=s[5],L=s[9],O=s[13],X=s[2],Y=s[6],W=s[10],Z=s[14],H=s[3],ne=s[7],oe=s[11],fe=s[15];return r[0]=o*R+a*M+l*X+c*H,r[4]=o*C+a*v+l*Y+c*ne,r[8]=o*D+a*L+l*W+c*oe,r[12]=o*T+a*O+l*Z+c*fe,r[1]=f*R+u*M+h*X+d*H,r[5]=f*C+u*v+h*Y+d*ne,r[9]=f*D+u*L+h*W+d*oe,r[13]=f*T+u*O+h*Z+d*fe,r[2]=g*R+_*M+m*X+p*H,r[6]=g*C+_*v+m*Y+p*ne,r[10]=g*D+_*L+m*W+p*oe,r[14]=g*T+_*O+m*Z+p*fe,r[3]=b*R+E*M+y*X+I*H,r[7]=b*C+E*v+y*Y+I*ne,r[11]=b*D+E*L+y*W+I*oe,r[15]=b*T+E*O+y*Z+I*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*h+i*c*h+s*a*d-i*l*d)+_*(+t*l*d-t*c*h+r*o*h-s*o*d+s*c*f-r*l*f)+m*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*f-i*c*f)+p*(-s*a*f-t*l*u+t*a*h+s*o*u-i*o*h+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*c-_*h*c+_*l*d-a*m*d-u*l*p+a*h*p,E=g*h*c-f*m*c-g*l*d+o*m*d+f*l*p-o*h*p,y=f*_*c-g*u*c+g*a*d-o*_*d-f*a*p+o*u*p,I=g*u*l-f*_*l-g*a*h+o*_*h+f*a*m-o*u*m,R=t*b+i*E+s*y+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=b*C,e[1]=(_*h*r-u*m*r-_*s*d+i*m*d+u*s*p-i*h*p)*C,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*C,e[3]=(u*l*r-a*h*r-u*s*c+i*h*c+a*s*d-i*l*d)*C,e[4]=E*C,e[5]=(f*m*r-g*h*r+g*s*d-t*m*d-f*s*p+t*h*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*h*r-f*l*r+f*s*c-t*h*c-o*s*d+t*l*d)*C,e[8]=y*C,e[9]=(g*u*r-f*_*r-g*i*d+t*_*d+f*i*p-t*u*p)*C,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*C,e[11]=(f*a*r-o*u*r-f*i*c+t*u*c+o*i*d-t*a*d)*C,e[12]=I*C,e[13]=(f*_*s-g*u*s+g*i*h-t*_*h-f*i*m+t*u*m)*C,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*C,e[15]=(o*u*s-f*a*s+f*i*l-t*u*l-o*i*h+t*a*h)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,h=r*c,d=r*f,g=r*u,_=o*f,m=o*u,p=a*u,b=l*c,E=l*f,y=l*u,I=i.x,R=i.y,C=i.z;return s[0]=(1-(_+p))*I,s[1]=(d+y)*I,s[2]=(g-E)*I,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(h+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+E)*C,s[9]=(m-b)*C,s[10]=(1-(h+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);const c=1/r,f=1/o,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=f,hn.elements[5]*=f,hn.elements[6]*=f,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zn){const l=this.elements,c=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let d,g;if(a===zn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Nr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zn){const l=this.elements,c=1/(t-e),f=1/(i-s),u=1/(o-r),h=(t+e)*c,d=(i+s)*f;let g,_;if(a===zn)g=(o+r)*u,_=-2*u;else if(a===Nr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ni=new z,hn=new lt,Ch=new z(0,0,0),Ph=new z(1,1,1),qn=new z,ir=new z,Qt=new z,Yl=new lt,ql=new Vs;class _n{constructor(e=0,t=0,i=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class ul{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ih=0;const $l=new z,Bi=new Vs,Dn=new lt,sr=new z,_s=new z,Lh=new z,Dh=new Vs,jl=new z(1,0,0),Zl=new z(0,1,0),Kl=new z(0,0,1),Jl={type:"added"},Uh={type:"removed"},Fi={type:"childadded",child:null},xo={type:"childremoved",child:null};class Tt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new z,t=new _n,i=new Vs,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Fe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sr.copy(e):sr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(_s,sr,this.up):Dn.lookAt(sr,_s,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uh),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Dh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new z,Un=new z,_o=new z,Nn=new z,zi=new z,Oi=new z,Ql=new z,vo=new z,Mo=new z,yo=new z,So=new Mt,bo=new Mt,Eo=new Mt;class mn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),dn.subVectors(e,t),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){dn.subVectors(s,t),Un.subVectors(i,t),_o.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(Un),l=dn.dot(_o),c=Un.dot(Un),f=Un.dot(_o),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return So.setScalar(0),bo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,i),Eo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(So,r.x),o.addScaledVector(bo,r.y),o.addScaledVector(Eo,r.z),o}static isFrontFacing(e,t,i,s){return dn.subVectors(i,t),Un.subVectors(e,t),dn.cross(Un).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),dn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;zi.subVectors(s,i),Oi.subVectors(r,i),vo.subVectors(e,i);const l=zi.dot(vo),c=Oi.dot(vo);if(l<=0&&c<=0)return t.copy(i);Mo.subVectors(e,s);const f=zi.dot(Mo),u=Oi.dot(Mo);if(f>=0&&u<=f)return t.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(zi,o);yo.subVectors(e,r);const d=zi.dot(yo),g=Oi.dot(yo);if(g>=0&&d<=g)return t.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Oi,a);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Ql.subVectors(r,s),a=(u-f)/(u-f+(d-g)),t.copy(s).addScaledVector(Ql,a);const p=1/(m+_+h);return o=_*p,a=h*p,t.copy(i).addScaledVector(zi,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},rr={h:0,s:0,l:0};function wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=cl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wo(o,r,e+1/3),this.g=wo(o,r,e),this.b=wo(o,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const i=Af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return et.fromWorkingColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Rt){et.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(rr);const i=Ps($n.h,rr.h,t),s=Ps($n.s,rr.s,t),r=Ps($n.l,rr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ve;Ve.NAMES=Af;let Nh=0;class cs extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ji,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ta&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tt extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new z,or=new We;let Bh=0;class Kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}}class Rf extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cf extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Fh=0;const an=new lt,To=new Tt,ki=new z,en=new Ri,vs=new Ri,It=new z;class Yt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?Cf:Rf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,i){return an.makeTranslation(e,t,i),this.applyMatrix4(an),this}scale(e,t,i){return an.makeScale(e,t,i),this.applyMatrix4(an),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(en.min,vs.min),en.expandByPoint(It),It.addVectors(en.max,vs.max),en.expandByPoint(It)):(en.expandByPoint(vs.min),en.expandByPoint(vs.max))}en.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)It.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(e,c),It.add(ki)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new z,l[D]=new z;const c=new z,f=new z,u=new z,h=new We,d=new We,g=new We,_=new z,m=new z;function p(D,T,M){c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,M),h.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),f.sub(c),u.sub(c),d.sub(h),g.sub(h);const v=1/(d.x*g.y-g.x*d.y);isFinite(v)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(v),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(v),a[D].add(_),a[T].add(_),a[M].add(_),l[D].add(m),l[T].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,T=b.length;D<T;++D){const M=b[D],v=M.start,L=M.count;for(let O=v,X=v+L;O<X;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const E=new z,y=new z,I=new z,R=new z;function C(D){I.fromBufferAttribute(s,D),R.copy(I);const T=a[D];E.copy(T),E.sub(I.multiplyScalar(I.dot(T))).normalize(),y.crossVectors(R,T);const v=y.dot(l[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,v)}for(let D=0,T=b.length;D<T;++D){const M=b[D],v=M.start,L=M.count;for(let O=v,X=v+L;O<X;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,f=new z,u=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new Kt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ec=new lt,ci=new Tf,ar=new Ws,tc=new z,lr=new z,cr=new z,fr=new z,Ao=new z,ur=new z,nc=new z,hr=new z;class ge extends Tt{constructor(e=new Yt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],u=r[l];f!==0&&(Ao.fromBufferAttribute(u,e),o?ur.addScaledVector(Ao,f):ur.addScaledVector(Ao.sub(t),f))}t.add(ur)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(ar.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ar,tc)===null||ci.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(r).invert(),ci.copy(e.ray).applyMatrix4(ec),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,I=E;y<I;y+=3){const R=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);s=dr(this,p,e,i,c,f,u,R,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=dr(this,o,e,i,c,f,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,I=E;y<I;y+=3){const R=y,C=y+1,D=y+2;s=dr(this,p,e,i,c,f,u,R,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,E=m+1,y=m+2;s=dr(this,o,e,i,c,f,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function zh(n,e,t,i,s,r,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Hn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:n}}function dr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,lr),n.getVertexPosition(l,cr),n.getVertexPosition(c,fr);const f=zh(n,e,t,i,lr,cr,fr,nc);if(f){const u=new z;mn.getBarycoord(nc,lr,cr,fr,u),s&&(f.uv=mn.getInterpolatedAttribute(s,a,l,c,u,new We)),r&&(f.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new We)),o&&(f.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new z,materialIndex:0};mn.getNormal(lr,cr,fr,h.normal),f.face=h,f.barycoord=u}return f}class at extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function g(_,m,p,b,E,y,I,R,C,D,T){const M=y/C,v=I/D,L=y/2,O=I/2,X=R/2,Y=C+1,W=D+1;let Z=0,H=0;const ne=new z;for(let oe=0;oe<W;oe++){const fe=oe*v-O;for(let Se=0;Se<Y;Se++){const Re=Se*M-L;ne[_]=Re*b,ne[m]=fe*E,ne[p]=X,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=R>0?1:-1,f.push(ne.x,ne.y,ne.z),u.push(Se/C),u.push(1-oe/D),Z+=1}}for(let oe=0;oe<D;oe++)for(let fe=0;fe<C;fe++){const Se=h+fe+Y*oe,Re=h+fe+Y*(oe+1),$=h+(fe+1)+Y*(oe+1),ee=h+(fe+1)+Y*oe;l.push(Se,Re,ee),l.push(Re,$,ee),H+=6}a.addGroup(d,H,T),d+=H,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const s in i)e[s]=i[s]}return e}function Oh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const kh={clone:ss,merge:Vt};var Gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=Oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class If extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new z,ic=new We,sc=new We;class ln extends If{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,ic,sc),t.subVectors(sc,ic)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Hi=1;class Vh extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new ln(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const o=new ln(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const a=new ln(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const l=new ln(Gi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new ln(Gi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lf extends Ut{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wh extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Jn});r.uniforms.tEquirect.value=t;const o=new ge(s,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=An),new Vh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Xt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xh={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class hl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yh extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qh extends Ut{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wt,f=wt,u,h){super(null,o,a,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rc extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new lt,oc=new lt,pr=[],ac=new Ri,$h=new lt,Ms=new ge,ys=new Ws;class dl extends ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$h)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vi),ac.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(ac)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vi),ys.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),oc.multiplyMatrices(i,Vi),Ms.matrixWorld=oc,Ms.raycast(e,pr);for(let o=0,a=pr.length;o<a;o++){const l=pr[o];l.instanceId=r,l.object=this,t.push(l)}pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qh(new Float32Array(s*this.count),s,this.count,sl,Rn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Co=new z,jh=new z,Zh=new Fe;class Zn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Co.subVectors(i,t).cross(jh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zh.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Ws,mr=new z;class pl{constructor(e=new Zn,t=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],E=s[14],y=s[15];if(i[0].setComponents(l-r,h-c,m-d,y-p).normalize(),i[1].setComponents(l+r,h+c,m+d,y+p).normalize(),i[2].setComponents(l+o,h+f,m+g,y+b).normalize(),i[3].setComponents(l-o,h-f,m-g,y-b).normalize(),i[4].setComponents(l-a,h-u,m-_,y-E).normalize(),t===zn)i[5].setComponents(l+a,h+u,m+_,y+E).normalize();else if(t===Nr)i[5].setComponents(a,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(mr.x=s.normal.x>0?e.max.x:e.min.x,mr.y=s.normal.y>0?e.max.y:e.min.y,mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $r extends Ut{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Df extends Ut{constructor(e,t,i,s,r,o,a,l,c,f=Zi){if(f!==Zi&&f!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Zi&&(i=bi),i===void 0&&f===ns&&(i=ts),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wt,this.minFilter=l!==void 0?l:wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fs extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new z,f=new We;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bn extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function b(){const y=new z,I=new z;let R=0;const C=(t-e)/i;for(let D=0;D<=r;D++){const T=[],M=D/r,v=M*(t-e)+e;for(let L=0;L<=s;L++){const O=L/s,X=O*l+a,Y=Math.sin(X),W=Math.cos(X);I.x=v*Y,I.y=-M*i+m,I.z=v*W,u.push(I.x,I.y,I.z),y.set(Y,C,W).normalize(),h.push(y.x,y.y,y.z),d.push(O,1-M),T.push(g++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const M=_[T][D],v=_[T+1][D],L=_[T+1][D+1],O=_[T][D+1];(e>0||T!==0)&&(f.push(M,v,O),R+=3),(t>0||T!==r-1)&&(f.push(v,L,O),R+=3)}c.addGroup(p,R,0),p+=R}function E(y){const I=g,R=new We,C=new z;let D=0;const T=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*M,0),h.push(0,M,0),d.push(.5,.5),g++;const v=g;for(let L=0;L<=s;L++){const X=L/s*l+a,Y=Math.cos(X),W=Math.sin(X);C.x=T*W,C.y=m*M,C.z=T*Y,u.push(C.x,C.y,C.z),h.push(0,M,0),R.x=Y*.5+.5,R.y=W*.5*M+.5,d.push(R.x,R.y),g++}for(let L=0;L<s;L++){const O=I+L,X=v+L;y===!0?f.push(X,X+1,O):f.push(X+1,X,O),D+=3}c.addGroup(p,D,y===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ml extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const E=new z,y=new z,I=new z;for(let R=0;R<t.length;R+=3)d(t[R+0],E),d(t[R+1],y),d(t[R+2],I),l(E,y,I,b)}function l(b,E,y,I){const R=I+1,C=[];for(let D=0;D<=R;D++){C[D]=[];const T=b.clone().lerp(y,D/R),M=E.clone().lerp(y,D/R),v=R-D;for(let L=0;L<=v;L++)L===0&&D===R?C[D][L]=T:C[D][L]=T.clone().lerp(M,L/v)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){const M=Math.floor(T/2);T%2===0?(h(C[D][M+1]),h(C[D+1][M]),h(C[D][M])):(h(C[D][M+1]),h(C[D+1][M+1]),h(C[D+1][M]))}}function c(b){const E=new z;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(b),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function f(){const b=new z;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];const y=m(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;o.push(y,1-I)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const E=o[b+0],y=o[b+2],I=o[b+4],R=Math.max(E,y,I),C=Math.min(E,y,I);R>.9&&C<.1&&(E<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,E){const y=b*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){const b=new z,E=new z,y=new z,I=new z,R=new We,C=new We,D=new We;for(let T=0,M=0;T<r.length;T+=9,M+=6){b.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),R.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),I.copy(b).add(E).add(y).divideScalar(3);const v=m(I);_(R,M+0,b,v),_(C,M+2,E,v),_(D,M+4,y,v)}}function _(b,E,y,I){I<0&&b.x===1&&(o[E]=b.x-1),y.x===0&&y.z===0&&(o[E]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.vertices,e.indices,e.radius,e.details)}}class Br extends ml{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Br(e.radius,e.detail)}}class ii extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,u=e/a,h=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const b=p*h-o;for(let E=0;E<c;E++){const y=E*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const E=b+c*p,y=b+c*(p+1),I=b+1+c*(p+1),R=b+1+c*p;d.push(E,y,R),d.push(y,I,R)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class ei extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let u=e;const h=(t-e)/s,d=new z,g=new We;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}u+=h}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,E=b,y=b+i+1,I=b+i+2,R=b+1;a.push(E,y,R),a.push(y,I,R)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gl extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new z,h=new z,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],E=p/i;let y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){const R=I/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(R+y,1-E),b.push(c++)}f.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const E=f[p][b+1],y=f[p][b],I=f[p+1][b],R=f[p+1][b+1];(p!==0||o>0)&&d.push(E,y,R),(p!==i-1||l<Math.PI)&&d.push(y,I,R)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fr extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new z,u=new z,h=new z;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),h.subVectors(u,f).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Kh extends cs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jh extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qh extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class ed{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}}const td=new ed;class xl{constructor(e){this.manager=e!==void 0?e:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}xl.DEFAULT_MATERIAL_NAME="__DEFAULT";class nd extends xl{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=lc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ds("img");function l(){f(),lc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class id extends xl{constructor(e){super(e)}load(e,t,i,s){const r=new Ut,o=new nd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Uf extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sd extends Uf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Po=new lt,cc=new z,fc=new z;class rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;cc.setFromMatrixPosition(e.matrixWorld),t.position.copy(cc),fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fc),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Nf extends If{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class od extends rd{constructor(){super(new Nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ad extends Uf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new od}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ld extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const uc=new lt;class cd{constructor(e,t,i=0,s=1/0){this.ray=new Tf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ul,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,i=[]){return Oa(e,this,i,t),i.sort(hc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Oa(e[s],this,i,t);return i.sort(hc),i}}function hc(n,e){return n.distance-e.distance}function Oa(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Oa(r[o],e,t,!0)}}function dc(n,e,t,i){const s=fd(i);switch(t){case xf:return n*e;case vf:return n*e;case Mf:return n*e*2;case sl:return n*e/s.components*s.byteLength;case rl:return n*e/s.components*s.byteLength;case yf:return n*e*2/s.components*s.byteLength;case ol:return n*e*2/s.components*s.byteLength;case _f:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case al:return n*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case da:case ma:return Math.max(n,16)*Math.max(e,8)/4;case ha:case pa:return Math.max(n,8)*Math.max(e,8)/2;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ya:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case La:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ir:case Da:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sf:case Na:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ba:case Fa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fd(n){switch(n){case Vn:case pf:return{byteLength:1,components:1};case Is:case mf:case Hs:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case bi:case tl:case Rn:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ud(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nd=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,up=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Nm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Fm=`#define TOON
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
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Om=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:hd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:vd,batching_pars_vertex:Md,batching_vertex:yd,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Pd,color_fragment:Id,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Fd,displacementmap_pars_vertex:zd,displacementmap_vertex:Od,emissivemap_fragment:kd,emissivemap_pars_fragment:Gd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:Yd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sp,envmap_vertex:$d,fog_vertex:jd,fog_pars_vertex:Zd,fog_fragment:Kd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:fp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:_p,map_pars_fragment:vp,map_particle_fragment:Mp,map_particle_pars_fragment:yp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Ep,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:zp,opaque_fragment:Op,packing:kp,premultiplied_alpha_fragment:Gp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:$p,shadowmap_vertex:jp,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:Qp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:om,uv_pars_fragment:am,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:fm,background_vert:um,background_frag:hm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:_m,distanceRGBA_vert:vm,distanceRGBA_frag:Mm,equirect_vert:ym,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:Em,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Bm,meshtoon_vert:Fm,meshtoon_frag:zm,points_vert:Om,points_frag:km,shadow_vert:Gm,shadow_frag:Hm,sprite_vert:Vm,sprite_frag:Wm},ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},En={basic:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Vt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Vt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Vt([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Vt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Vt([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Vt([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Vt([ce.common,ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Vt([ce.lights,ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};En.physical={uniforms:Vt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const gr={r:0,b:0,g:0},ui=new _n,Xm=new lt;function Ym(n,e,t,i,s,r,o){const a=new Ve(0);let l=r===!0?0:1,c,f,u=null,h=0,d=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const I=g(E);I===null?p(a,l):I&&I.isColor&&(p(I,1),y=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const I=g(y);I&&(I.isCubeTexture||I.mapping===qr)?(f===void 0&&(f=new ge(new at(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ss(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ui.copy(y.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(ui)),f.material.toneMapped=et.getTransfer(I.colorSpace)!==ot,(u!==I||h!==I.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=I,h=I.version,d=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new ge(new ii(2,2),new ni({name:"BackgroundMaterial",uniforms:ss(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(I.colorSpace)!==ot,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||h!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=I,h=I.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(gr,Pf(n)),i.buffers.color.setClear(gr.r,gr.g,gr.b,y,o)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m,dispose:b}}function qm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(M,v,L,O,X){let Y=!1;const W=u(O,L,v);r!==W&&(r=W,c(r.object)),Y=d(M,O,L,X),Y&&g(M,O,L,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,v,L,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function u(M,v,L){const O=L.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Y=X[v.id];Y===void 0&&(Y={},X[v.id]=Y);let W=Y[O];return W===void 0&&(W=h(l()),Y[O]=W),W}function h(M){const v=[],L=[],O=[];for(let X=0;X<t;X++)v[X]=0,L[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:L,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,v,L,O){const X=r.attributes,Y=v.attributes;let W=0;const Z=L.getAttributes();for(const H in Z)if(Z[H].location>=0){const oe=X[H];let fe=Y[H];if(fe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(M,v,L,O){const X={},Y=v.attributes;let W=0;const Z=L.getAttributes();for(const H in Z)if(Z[H].location>=0){let oe=Y[H];oe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),X[H]=fe,W++}r.attributes=X,r.attributesNum=W,r.index=O}function _(){const M=r.newAttributes;for(let v=0,L=M.length;v<L;v++)M[v]=0}function m(M){p(M,0)}function p(M,v){const L=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;L[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),X[M]!==v&&(n.vertexAttribDivisor(M,v),X[M]=v)}function b(){const M=r.newAttributes,v=r.enabledAttributes;for(let L=0,O=v.length;L<O;L++)v[L]!==M[L]&&(n.disableVertexAttribArray(L),v[L]=0)}function E(M,v,L,O,X,Y,W){W===!0?n.vertexAttribIPointer(M,v,L,X,Y):n.vertexAttribPointer(M,v,L,O,X,Y)}function y(M,v,L,O){_();const X=O.attributes,Y=L.getAttributes(),W=v.defaultAttributeValues;for(const Z in Y){const H=Y[Z];if(H.location>=0){let ne=X[Z];if(ne===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){const oe=ne.normalized,fe=ne.itemSize,Se=e.get(ne);if(Se===void 0)continue;const Re=Se.buffer,$=Se.type,ee=Se.bytesPerElement,le=$===n.INT||$===n.UNSIGNED_INT||ne.gpuType===tl;if(ne.isInterleavedBufferAttribute){const se=ne.data,we=se.stride,Xe=ne.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)p(H.location+Ie,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)m(H.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Ie=0;Ie<H.locationSize;Ie++)E(H.location+Ie,fe/H.locationSize,$,oe,we*ee,(Xe+fe/H.locationSize*Ie)*ee,le)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)p(H.location+se,ne.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let se=0;se<H.locationSize;se++)E(H.location+se,fe/H.locationSize,$,oe,fe*ee,fe/H.locationSize*se*ee,le)}}else if(W!==void 0){const oe=W[Z];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(H.location,oe);break;case 3:n.vertexAttrib3fv(H.location,oe);break;case 4:n.vertexAttrib4fv(H.location,oe);break;default:n.vertexAttrib1fv(H.location,oe)}}}}b()}function I(){D();for(const M in i){const v=i[M];for(const L in v){const O=v[L];for(const X in O)f(O[X].object),delete O[X];delete v[L]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const v=i[M.id];for(const L in v){const O=v[L];for(const X in O)f(O[X].object),delete O[X];delete v[L]}delete i[M.id]}function C(M){for(const v in i){const L=i[v];if(L[M.id]===void 0)continue;const O=L[M.id];for(const X in O)f(O[X].object),delete O[X];delete L[M.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function $m(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function a(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,i,1)}function l(c,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*h[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:I,maxSamples:R}}function Zm(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Zn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{const b=r?0:i,E=b*4;let y=p.clippingState||null;l.value=y,y=f(g,h,E,d);for(let I=0;I!==E;++I)y[I]=t[I];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=d;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Km(n){let e=new WeakMap;function t(o,a){return a===ca?o.mapping=Qi:a===fa&&(o.mapping=es),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===fa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Wh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const $i=4,pc=[.125,.215,.35,.446,.526,.582],xi=20,Io=new Nf,mc=new Ve;let Lo=null,Do=0,Uo=0,No=!1;const mi=(1+Math.sqrt(5))/2,Wi=1/mi,gc=[new z(-mi,Wi,0),new z(mi,Wi,0),new z(-Wi,0,mi),new z(Wi,0,mi),new z(0,mi,-Wi),new z(0,mi,Wi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Jm=new z;class xc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Jm}=r;Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Do,Uo),this._renderer.xr.enabled=No,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Hs,format:gn,colorSpace:is,depthBuffer:!1},s=_c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=e0(r,e,t)}return s}_compileMaterial(e){const t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,i,s,r){const l=new ln(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(mc),u.toneMapping=Qn,u.autoClear=!1;const g=new tt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),_=new ge(new at,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(mc),m=!0);for(let b=0;b<6;b++){const E=b%3;E===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[b],r.y,r.z)):E===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[b]));const y=this._cubeSize;xr(s,E*y,b>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Qi||e.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Io)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gc[(s-r-1)%gc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ge(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xi-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let b=0;for(let C=0;C<xi;++C){const D=C/_,T=Math.exp(-D*D/2);p.push(T),C===0?b+=T:C<m&&(b+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const y=this._sizeLods[s],I=3*y*(s>E-$i?s-E+$i:0),R=4*(this._cubeSize-y);xr(t,I,R,3*y,2*y),l.setRenderTarget(t),l.render(u,Io)}}function Qm(n){const e=[],t=[],i=[];let s=n;const r=n-$i+1+pc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-$i?l=pc[o-n+$i-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),E=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let R=0;R<d;R++){const C=R%3*2/3-1,D=R>2?0:-1,T=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];b.set(T,_*g*R),E.set(h,m*g*R);const M=[R,R,R,R,R,R];y.set(M,p*g*R)}const I=new Yt;I.setAttribute("position",new Kt(b,_)),I.setAttribute("uv",new Kt(E,m)),I.setAttribute("faceIndex",new Kt(y,p)),e.push(I),s>$i&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _c(n,e,t){const i=new Ei(n,e,t);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e0(n,e,t){const i=new Float32Array(xi),s=new z(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function vc(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Mc(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function t0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ca||l===fa,f=l===Qi||l===es;if(c||f){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new xc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new xc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function n0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&pi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i0(n,e,t,i){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER)}function c(u){const h=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let E=0,y=b.length;E<y;E+=3){const I=b[E+0],R=b[E+1],C=b[E+2];h.push(I,R,R,C,C,I)}}else if(g!==void 0){const b=g.array;_=g.version;for(let E=0,y=b.length/3-1;E<y;E+=3){const I=E+0,R=E+1,C=E+2;h.push(I,R,R,C,C,I)}}else return;const m=new(Ef(h)?Cf:Rf)(h,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function s0(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*o,g),t.update(d,i,g))}function f(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(h,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function r0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o0(n,e,t){const i=new WeakMap,s=new Mt;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==u){let M=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let I=a.attributes.position.count*y,R=1;I>e.maxTextureSize&&(R=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const C=new Float32Array(I*R*4*u),D=new wf(C,I,R,u);D.type=Rn,D.needsUpdate=!0;const T=y*4;for(let v=0;v<u;v++){const L=p[v],O=b[v],X=E[v],Y=I*R*4*v;for(let W=0;W<L.count;W++){const Z=W*T;g===!0&&(s.fromBufferAttribute(L,W),C[Y+Z+0]=s.x,C[Y+Z+1]=s.y,C[Y+Z+2]=s.z,C[Y+Z+3]=0),_===!0&&(s.fromBufferAttribute(O,W),C[Y+Z+4]=s.x,C[Y+Z+5]=s.y,C[Y+Z+6]=s.z,C[Y+Z+7]=0),m===!0&&(s.fromBufferAttribute(X,W),C[Y+Z+8]=s.x,C[Y+Z+9]=s.y,C[Y+Z+10]=s.z,C[Y+Z+11]=X.itemSize===4?s.w:1)}}h={count:u,texture:D,size:new We(I,R)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function a0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Ff=new Ut,yc=new Df(1,1),zf=new wf,Of=new Ah,kf=new Lf,Sc=[],bc=[],Ec=new Float32Array(16),wc=new Float32Array(9),Tc=new Float32Array(4);function us(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Sc[s];if(r===void 0&&(r=new Float32Array(s),Sc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jr(n,e){let t=bc[e];t===void 0&&(t=new Int32Array(e),bc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function u0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function h0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Tc.set(i),n.uniformMatrix2fv(this.addr,!1,Tc),Pt(t,i)}}function d0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;wc.set(i),n.uniformMatrix3fv(this.addr,!1,wc),Pt(t,i)}}function p0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Ec.set(i),n.uniformMatrix4fv(this.addr,!1,Ec),Pt(t,i)}}function m0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function _0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function v0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function M0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function S0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function b0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yc.compareFunction=bf,r=yc):r=Ff,t.setTexture2D(e||r,s)}function E0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Of,s)}function w0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kf,s)}function T0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zf,s)}function A0(n){switch(n){case 5126:return l0;case 35664:return c0;case 35665:return f0;case 35666:return u0;case 35674:return h0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return M0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}function R0(n,e){n.uniform1fv(this.addr,e)}function C0(n,e){const t=us(e,this.size,2);n.uniform2fv(this.addr,t)}function P0(n,e){const t=us(e,this.size,3);n.uniform3fv(this.addr,t)}function I0(n,e){const t=us(e,this.size,4);n.uniform4fv(this.addr,t)}function L0(n,e){const t=us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D0(n,e){const t=us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U0(n,e){const t=us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function N0(n,e){n.uniform1iv(this.addr,e)}function B0(n,e){n.uniform2iv(this.addr,e)}function F0(n,e){n.uniform3iv(this.addr,e)}function z0(n,e){n.uniform4iv(this.addr,e)}function O0(n,e){n.uniform1uiv(this.addr,e)}function k0(n,e){n.uniform2uiv(this.addr,e)}function G0(n,e){n.uniform3uiv(this.addr,e)}function H0(n,e){n.uniform4uiv(this.addr,e)}function V0(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ff,r[o])}function W0(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Of,r[o])}function X0(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kf,r[o])}function Y0(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zf,r[o])}function q0(n){switch(n){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return B0;case 35668:case 35672:return F0;case 35669:case 35673:return z0;case 5125:return O0;case 36294:return k0;case 36295:return G0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return Y0}}class $0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A0(t.type)}}class j0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}}class Z0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function Ac(n,e){n.seq.push(e),n.map[e.id]=e}function K0(n,e,t){const i=n.name,s=i.length;for(Bo.lastIndex=0;;){const r=Bo.exec(i),o=Bo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ac(t,c===void 0?new $0(a,n,e):new j0(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Z0(a),Ac(t,u)),t=u}}}class Lr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);K0(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Rc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const J0=37297;let Q0=0;function eg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Cc=new Fe;function tg(n){et._getMatrix(Cc,et.workingColorSpace,n);const e=`mat3( ${Cc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+eg(n.getShaderSource(e),o)}else return s}function ng(n,e){const t=tg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ig(n,e){let t;switch(e){case zu:t="Linear";break;case Ou:t="Reinhard";break;case ku:t="Cineon";break;case hf:t="ACESFilmic";break;case Hu:t="AgX";break;case Vu:t="Neutral";break;case Gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _r=new z;function sg(){et.getLuminanceCoefficients(_r);const n=_r.x.toFixed(4),e=_r.y.toFixed(4),t=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function og(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ag(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ts(n){return n!==""}function Ic(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(n){return n.replace(lg,fg)}const cg=new Map;function fg(n,e){let t=Ge[e];if(t===void 0){const i=cg.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ka(t)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(n){return n.replace(ug,hg)}function hg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case es:e="ENVMAP_MODE_REFRACTION";break}return e}function gg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yr:e="ENVMAP_BLENDING_MULTIPLY";break;case Bu:e="ENVMAP_BLENDING_MIX";break;case Fu:e="ENVMAP_BLENDING_ADD";break}return e}function xg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _g(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=dg(t),c=pg(t),f=mg(t),u=gg(t),h=xg(t),d=rg(t),g=og(r),_=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Qn?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=ka(o),o=Ic(o,t),o=Lc(o,t),a=ka(a),a=Ic(a,t),a=Lc(a,t),o=Dc(o),a=Dc(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=b+m+o,y=b+p+a,I=Rc(s,s.VERTEX_SHADER,E),R=Rc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(v){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(R).trim();let Y=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,R);else{const Z=Pc(s,I,"vertex"),H=Pc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+L+`
`+Z+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||X==="")&&(W=!1);W&&(v.diagnostics={runnable:Y,programLog:L,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(I),s.deleteShader(R),D=new Lr(s,_),T=ag(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,J0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}let vg=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new yg(e),t.set(e,i)),i}}class yg{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}}function Sg(n,e,t,i,s,r,o){const a=new ul,l=new Mg,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,M,v,L,O){const X=L.fog,Y=O.geometry,W=T.isMeshStandardMaterial?L.environment:null,Z=(T.isMeshStandardMaterial?t:e).get(T.envMap||W),H=Z&&Z.mapping===qr?Z.image.height:null,ne=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fe=oe!==void 0?oe.length:0;let Se=0;Y.morphAttributes.position!==void 0&&(Se=1),Y.morphAttributes.normal!==void 0&&(Se=2),Y.morphAttributes.color!==void 0&&(Se=3);let Re,$,ee,le;if(ne){const rt=En[ne];Re=rt.vertexShader,$=rt.fragmentShader}else Re=T.vertexShader,$=T.fragmentShader,l.update(T),ee=l.getVertexShaderID(T),le=l.getFragmentShaderID(T);const se=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Xe=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,ft=!!T.map,pt=!!T.matcap,Ye=!!Z,U=!!T.aoMap,kt=!!T.lightMap,Oe=!!T.bumpMap,qe=!!T.normalMap,Te=!!T.displacementMap,mt=!!T.emissiveMap,Ae=!!T.metalnessMap,A=!!T.roughnessMap,S=T.anisotropy>0,k=T.clearcoat>0,K=T.dispersion>0,Q=T.iridescence>0,j=T.sheen>0,Ee=T.transmission>0,de=S&&!!T.anisotropyMap,_e=k&&!!T.clearcoatMap,Ke=k&&!!T.clearcoatNormalMap,ie=k&&!!T.clearcoatRoughnessMap,ve=Q&&!!T.iridescenceMap,De=Q&&!!T.iridescenceThicknessMap,Ue=j&&!!T.sheenColorMap,Me=j&&!!T.sheenRoughnessMap,je=!!T.specularMap,ke=!!T.specularColorMap,ut=!!T.specularIntensityMap,N=Ee&&!!T.transmissionMap,ue=Ee&&!!T.thicknessMap,q=!!T.gradientMap,J=!!T.alphaMap,me=T.alphaTest>0,pe=!!T.alphaHash,ze=!!T.extensions;let _t=Qn;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(_t=n.toneMapping);const Bt={shaderID:ne,shaderType:T.type,shaderName:T.name,vertexShader:Re,fragmentShader:$,defines:T.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&O.instanceColor!==null,instancingMorph:Xe&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:is,alphaToCoverage:!!T.alphaToCoverage,map:ft,matcap:pt,envMap:Ye,envMapMode:Ye&&Z.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:kt,bumpMap:Oe,normalMap:qe,displacementMap:h&&Te,emissiveMap:mt,normalMapObjectSpace:qe&&T.normalMapType===qu,normalMapTangentSpace:qe&&T.normalMapType===ll,metalnessMap:Ae,roughnessMap:A,anisotropy:S,anisotropyMap:de,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:Me,specularMap:je,specularColorMap:ke,specularIntensityMap:ut,transmission:Ee,transmissionMap:N,thicknessMap:ue,gradientMap:q,opaque:T.transparent===!1&&T.blending===ji&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:me,alphaHash:pe,combine:T.combine,mapUv:ft&&_(T.map.channel),aoMapUv:U&&_(T.aoMap.channel),lightMapUv:kt&&_(T.lightMap.channel),bumpMapUv:Oe&&_(T.bumpMap.channel),normalMapUv:qe&&_(T.normalMap.channel),displacementMapUv:Te&&_(T.displacementMap.channel),emissiveMapUv:mt&&_(T.emissiveMap.channel),metalnessMapUv:Ae&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:de&&_(T.anisotropyMap.channel),clearcoatMapUv:_e&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(T.sheenRoughnessMap.channel),specularMapUv:je&&_(T.specularMap.channel),specularColorMapUv:ke&&_(T.specularColorMap.channel),specularIntensityMapUv:ut&&_(T.specularIntensityMap.channel),transmissionMapUv:N&&_(T.transmissionMap.channel),thicknessMapUv:ue&&_(T.thicknessMap.channel),alphaMapUv:J&&_(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(qe||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ft||J),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:ft&&T.map.isVideoTexture===!0&&et.getTransfer(T.map.colorSpace)===ot,decodeVideoTextureEmissive:mt&&T.emissiveMap.isVideoTexture===!0&&et.getTransfer(T.emissiveMap.colorSpace)===ot,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Lt,flipSided:T.side===Zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ze&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&T.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function p(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const v in T.defines)M.push(v),M.push(T.defines[v]);return T.isRawShaderMaterial===!1&&(b(M,T),E(M,T),M.push(n.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function b(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function E(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const M=g[T.type];let v;if(M){const L=En[M];v=kh.clone(L.uniforms)}else v=T.uniforms;return v}function I(T,M){let v;for(let L=0,O=f.length;L<O;L++){const X=f[L];if(X.cacheKey===M){v=X,++v.usedTimes;break}}return v===void 0&&(v=new _g(n,M,T,r),f.push(v)),v}function R(T){if(--T.usedTimes===0){const M=f.indexOf(T);f[M]=f[f.length-1],f.pop(),T.destroy()}}function C(T){l.remove(T)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:R,releaseShaderCache:C,programs:f,dispose:D}}function bg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Eg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,h,d,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||Eg),i.length>1&&i.sort(h||Nc),s.length>1&&s.sort(h||Nc)}function f(){for(let u=e,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function wg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Bc,n.set(i,[o])):s>=r.length?(o=new Bc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Ag(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Rg=0;function Cg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Pg(n){const e=new Tg,t=Ag(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const s=new z,r=new lt,o=new lt;function a(c){let f=0,u=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,E=0,y=0,I=0,R=0,C=0;c.sort(Cg);for(let T=0,M=c.length;T<M;T++){const v=c[T],L=v.color,O=v.intensity,X=v.distance,Y=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)f+=L.r*O,u+=L.g*O,h+=L.b*O;else if(v.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(v.sh.coefficients[W],O);C++}else if(v.isDirectionalLight){const W=e.get(v);if(W.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const Z=v.shadow,H=t.get(v);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=v.shadow.matrix,b++}i.directional[d]=W,d++}else if(v.isSpotLight){const W=e.get(v);W.position.setFromMatrixPosition(v.matrixWorld),W.color.copy(L).multiplyScalar(O),W.distance=X,W.coneCos=Math.cos(v.angle),W.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),W.decay=v.decay,i.spot[_]=W;const Z=v.shadow;if(v.map&&(i.spotLightMap[I]=v.map,I++,Z.updateMatrices(v),v.castShadow&&R++),i.spotLightMatrix[_]=Z.matrix,v.castShadow){const H=t.get(v);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=Y,y++}_++}else if(v.isRectAreaLight){const W=e.get(v);W.color.copy(L).multiplyScalar(O),W.halfWidth.set(v.width*.5,0,0),W.halfHeight.set(0,v.height*.5,0),i.rectArea[m]=W,m++}else if(v.isPointLight){const W=e.get(v);if(W.color.copy(v.color).multiplyScalar(v.intensity),W.distance=v.distance,W.decay=v.decay,v.castShadow){const Z=v.shadow,H=t.get(v);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=v.shadow.matrix,E++}i.point[g]=W,g++}else if(v.isHemisphereLight){const W=e.get(v);W.skyColor.copy(v.color).multiplyScalar(O),W.groundColor.copy(v.groundColor).multiplyScalar(O),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const D=i.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==I||D.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+I-R,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=I,D.numLightProbes=C,i.version=Rg++)}function l(c,f){let u=0,h=0,d=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const E=c[p];if(E.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(E.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Fc(n){const e=new Pg(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ig(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Fc(n),e.set(s,[a])):r>=o.length?(a=new Fc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ug(n,e,t){let i=new pl;const s=new We,r=new We,o=new Mt,a=new Jh({depthPacking:Yu}),l=new Qh,c={},f=t.maxTextureSize,u={[Hn]:Zt,[Zt]:Hn,[Lt]:Lt},h=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ge(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let p=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const T=n.getRenderTarget(),M=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Jn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=p!==Bn&&this.type===Bn,X=p===Bn&&this.type!==Bn;for(let Y=0,W=R.length;Y<W;Y++){const Z=R[Y],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||O===!0||X===!0){const fe=this.type!==Bn?{minFilter:wt,magFilter:wt}:{};H.map!==null&&H.map.dispose(),H.map=new Ei(s.x,s.y,fe),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const oe=H.getViewportCount();for(let fe=0;fe<oe;fe++){const Se=H.getViewport(fe);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),L.viewport(o),H.updateMatrices(Z,fe),i=H.getFrustum(),y(C,D,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Bn&&b(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,M,v)};function b(R,C){const D=e.update(_);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ei(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,D,h,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,D,d,_,null)}function E(R,C,D,T){let M=null;const v=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(v!==void 0)M=v;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const L=M.uuid,O=C.uuid;let X=c[L];X===void 0&&(X={},c[L]=X);let Y=X[O];Y===void 0&&(Y=M.clone(),X[O]=Y,C.addEventListener("dispose",I)),M=Y}if(M.visible=C.visible,M.wireframe=C.wireframe,T===Bn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=D}return M}function y(R,C,D,T,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const O=e.update(R),X=R.material;if(Array.isArray(X)){const Y=O.groups;for(let W=0,Z=Y.length;W<Z;W++){const H=Y[W],ne=X[H.materialIndex];if(ne&&ne.visible){const oe=E(R,ne,T,M);R.onBeforeShadow(n,R,C,D,O,oe,H),n.renderBufferDirect(D,null,O,oe,R,H),R.onAfterShadow(n,R,C,D,O,oe,H)}}}else if(X.visible){const Y=E(R,X,T,M);R.onBeforeShadow(n,R,C,D,O,Y,null),n.renderBufferDirect(D,null,O,Y,R,null),R.onAfterShadow(n,R,C,D,O,Y,null)}}const L=R.children;for(let O=0,X=L.length;O<X;O++)y(L[O],C,D,T,M)}function I(R){R.target.removeEventListener("dispose",I);for(const D in c){const T=c[D],M=R.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const Ng={[na]:ia,[sa]:aa,[ra]:la,[Ji]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:Ji};function Bg(n,e){function t(){let N=!1;const ue=new Mt;let q=null;const J=new Mt(0,0,0,0);return{setMask:function(me){q!==me&&!N&&(n.colorMask(me,me,me,me),q=me)},setLocked:function(me){N=me},setClear:function(me,pe,ze,_t,Bt){Bt===!0&&(me*=_t,pe*=_t,ze*=_t),ue.set(me,pe,ze,_t),J.equals(ue)===!1&&(n.clearColor(me,pe,ze,_t),J.copy(ue))},reset:function(){N=!1,q=null,J.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,q=null,J=null,me=null;return{setReversed:function(pe){if(ue!==pe){const ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const _t=me;me=null,this.setClear(_t)}ue=pe},getReversed:function(){return ue},setTest:function(pe){pe?se(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(pe){q!==pe&&!N&&(n.depthMask(pe),q=pe)},setFunc:function(pe){if(ue&&(pe=Ng[pe]),J!==pe){switch(pe){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case Ji:n.depthFunc(n.LEQUAL);break;case ra:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case aa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=pe}},setLocked:function(pe){N=pe},setClear:function(pe){me!==pe&&(ue&&(pe=1-pe),n.clearDepth(pe),me=pe)},reset:function(){N=!1,q=null,J=null,me=null,ue=!1}}}function s(){let N=!1,ue=null,q=null,J=null,me=null,pe=null,ze=null,_t=null,Bt=null;return{setTest:function(rt){N||(rt?se(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!N&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,cn,Pn){(q!==rt||J!==cn||me!==Pn)&&(n.stencilFunc(rt,cn,Pn),q=rt,J=cn,me=Pn)},setOp:function(rt,cn,Pn){(pe!==rt||ze!==cn||_t!==Pn)&&(n.stencilOp(rt,cn,Pn),pe=rt,ze=cn,_t=Pn)},setLocked:function(rt){N=rt},setClear:function(rt){Bt!==rt&&(n.clearStencil(rt),Bt=rt)},reset:function(){N=!1,ue=null,q=null,J=null,me=null,pe=null,ze=null,_t=null,Bt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,E=null,y=null,I=null,R=null,C=new Ve(0,0,0),D=0,T=!1,M=null,v=null,L=null,O=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Z>=2);let ne=null,oe={};const fe=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Re=new Mt().fromArray(fe),$=new Mt().fromArray(Se);function ee(N,ue,q,J){const me=new Uint8Array(4),pe=n.createTexture();n.bindTexture(N,pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<q;ze++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ue+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return pe}const le={};le[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ji),Oe(!1),qe(Nl),se(n.CULL_FACE),U(Jn);function se(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function we(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function Xe(N,ue){return u[N]!==ue?(n.bindFramebuffer(N,ue),u[N]=ue,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(N,ue){let q=d,J=!1;if(N){q=h.get(ue),q===void 0&&(q=[],h.set(ue,q));const me=N.textures;if(q.length!==me.length||q[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,ze=me.length;pe<ze;pe++)q[pe]=n.COLOR_ATTACHMENT0+pe;q.length=me.length,J=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,J=!0);J&&n.drawBuffers(q)}function ft(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const pt={[gi]:n.FUNC_ADD,[vu]:n.FUNC_SUBTRACT,[Mu]:n.FUNC_REVERSE_SUBTRACT};pt[yu]=n.MIN,pt[Su]=n.MAX;const Ye={[bu]:n.ZERO,[Eu]:n.ONE,[wu]:n.SRC_COLOR,[ea]:n.SRC_ALPHA,[Iu]:n.SRC_ALPHA_SATURATE,[Cu]:n.DST_COLOR,[Au]:n.DST_ALPHA,[Tu]:n.ONE_MINUS_SRC_COLOR,[ta]:n.ONE_MINUS_SRC_ALPHA,[Pu]:n.ONE_MINUS_DST_COLOR,[Ru]:n.ONE_MINUS_DST_ALPHA,[Lu]:n.CONSTANT_COLOR,[Du]:n.ONE_MINUS_CONSTANT_COLOR,[Uu]:n.CONSTANT_ALPHA,[Nu]:n.ONE_MINUS_CONSTANT_ALPHA};function U(N,ue,q,J,me,pe,ze,_t,Bt,rt){if(N===Jn){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),N!==_u){if(N!==m||rt!==T){if((p!==gi||y!==gi)&&(n.blendEquation(n.FUNC_ADD),p=gi,y=gi),rt)switch(N){case ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,E=null,I=null,R=null,C.set(0,0,0),D=0,m=N,T=rt}return}me=me||ue,pe=pe||q,ze=ze||J,(ue!==p||me!==y)&&(n.blendEquationSeparate(pt[ue],pt[me]),p=ue,y=me),(q!==b||J!==E||pe!==I||ze!==R)&&(n.blendFuncSeparate(Ye[q],Ye[J],Ye[pe],Ye[ze]),b=q,E=J,I=pe,R=ze),(_t.equals(C)===!1||Bt!==D)&&(n.blendColor(_t.r,_t.g,_t.b,Bt),C.copy(_t),D=Bt),m=N,T=!1}function kt(N,ue){N.side===Lt?we(n.CULL_FACE):se(n.CULL_FACE);let q=N.side===Zt;ue&&(q=!q),Oe(q),N.blending===ji&&N.transparent===!1?U(Jn):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function qe(N){N!==mu?(se(n.CULL_FACE),N!==v&&(N===Nl?n.cullFace(n.BACK):N===gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),v=N}function Te(N){N!==L&&(W&&n.lineWidth(N),L=N)}function mt(N,ue,q){N?(se(n.POLYGON_OFFSET_FILL),(O!==ue||X!==q)&&(n.polygonOffset(ue,q),O=ue,X=q)):we(n.POLYGON_OFFSET_FILL)}function Ae(N){N?se(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function A(N){N===void 0&&(N=n.TEXTURE0+Y-1),ne!==N&&(n.activeTexture(N),ne=N)}function S(N,ue,q){q===void 0&&(ne===null?q=n.TEXTURE0+Y-1:q=ne);let J=oe[q];J===void 0&&(J={type:void 0,texture:void 0},oe[q]=J),(J.type!==N||J.texture!==ue)&&(ne!==q&&(n.activeTexture(q),ne=q),n.bindTexture(N,ue||le[N]),J.type=N,J.texture=ue)}function k(){const N=oe[ne];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){Re.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Re.copy(N))}function Me(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function je(N,ue){let q=c.get(ue);q===void 0&&(q=new WeakMap,c.set(ue,q));let J=q.get(N);J===void 0&&(J=n.getUniformBlockIndex(ue,N.name),q.set(N,J))}function ke(N,ue){const J=c.get(ue).get(N);l.get(ue)!==J&&(n.uniformBlockBinding(ue,J,N.__bindingPointIndex),l.set(ue,J))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ne=null,oe={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,E=null,y=null,I=null,R=null,C=new Ve(0,0,0),D=0,T=!1,M=null,v=null,L=null,O=null,X=null,Re.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:we,bindFramebuffer:Xe,drawBuffers:Ie,useProgram:ft,setBlending:U,setMaterial:kt,setFlipSided:Oe,setCullFace:qe,setLineWidth:Te,setPolygonOffset:mt,setScissorTest:Ae,activeTexture:A,bindTexture:S,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ve,texImage3D:De,updateUBOMapping:je,uniformBlockBinding:ke,texStorage2D:Ke,texStorage3D:ie,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Ue,viewport:Me,reset:ut}}function Fg(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return d?new OffscreenCanvas(A,S):Ds("canvas")}function _(A,S,k){let K=1;const Q=Ae(A);if((Q.width>k||Q.height>k)&&(K=k/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(K*Q.width),Ee=Math.floor(K*Q.height);u===void 0&&(u=g(j,Ee));const de=S?g(j,Ee):u;return de.width=j,de.height=Ee,de.getContext("2d").drawImage(A,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Ee+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,S,k,K,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=S;if(S===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),S===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),S===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),S===n.RGBA){const Ee=Q?Ur:et.getTransfer(K);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Ee===ot?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(A,S){let k;return A?S===null||S===bi||S===ts?k=n.DEPTH24_STENCIL8:S===Rn?k=n.DEPTH32F_STENCIL8:S===Is&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bi||S===ts?k=n.DEPTH_COMPONENT24:S===Rn?k=n.DEPTH_COMPONENT32F:S===Is&&(k=n.DEPTH_COMPONENT16),k}function I(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==wt&&A.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){const S=A.target;S.removeEventListener("dispose",R),D(S),S.isVideoTexture&&f.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),M(S)}function D(A){const S=i.get(A);if(S.__webglInit===void 0)return;const k=A.source,K=h.get(k);if(K){const Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(A),Object.keys(K).length===0&&h.delete(k)}i.remove(A)}function T(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const k=A.source,K=h.get(k);delete K[S.__cacheKey],o.memory.textures--}function M(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,Q=k.length;K<Q;K++){const j=i.get(k[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(k[K])}i.remove(A)}let v=0;function L(){v=0}function O(){const A=v;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),v+=1,A}function X(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Y(A,S){const k=i.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,S);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function W(A,S){const k=i.get(A);if(A.version>0&&k.__version!==A.version){$(k,A,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function Z(A,S){const k=i.get(A);if(A.version>0&&k.__version!==A.version){$(k,A,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function H(A,S){const k=i.get(A);if(A.version>0&&k.__version!==A.version){ee(k,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const ne={[Si]:n.REPEAT,[Tn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},oe={[wt]:n.NEAREST,[Wu]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[ao]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},fe={[$u]:n.NEVER,[eh]:n.ALWAYS,[ju]:n.LESS,[bf]:n.LEQUAL,[Zu]:n.EQUAL,[Qu]:n.GEQUAL,[Ku]:n.GREATER,[Ju]:n.NOTEQUAL};function Se(A,S){if(S.type===Rn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===ao||S.magFilter===Ks||S.magFilter===_i||S.minFilter===An||S.minFilter===ao||S.minFilter===Ks||S.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ne[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wt||S.minFilter!==Ks&&S.minFilter!==_i||S.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Re(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));const K=S.source;let Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));const j=X(S);if(j!==A.__cacheKey){Q[j]===void 0&&(Q[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[j].usedTimes++;const Ee=Q[A.__cacheKey];Ee!==void 0&&(Q[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(S)),A.__cacheKey=j,A.__webglTexture=Q[j].texture}return k}function $(A,S,k){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);const Q=Re(A,S),j=S.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+k);const Ee=i.get(j);if(j.version!==Ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const de=et.getPrimaries(et.workingColorSpace),_e=S.colorSpace===Kn?null:et.getPrimaries(S.colorSpace),Ke=S.colorSpace===Kn||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ie=_(S.image,!1,s.maxTextureSize);ie=mt(S,ie);const ve=r.convert(S.format,S.colorSpace),De=r.convert(S.type);let Ue=E(S.internalFormat,ve,De,S.colorSpace,S.isVideoTexture);Se(K,S);let Me;const je=S.mipmaps,ke=S.isVideoTexture!==!0,ut=Ee.__version===void 0||Q===!0,N=j.dataReady,ue=I(S,ie);if(S.isDepthTexture)Ue=y(S.format===ns,S.type),ut&&(ke?t.texStorage2D(n.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,De,null));else if(S.isDataTexture)if(je.length>0){ke&&ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,je[0].width,je[0].height);for(let q=0,J=je.length;q<J;q++)Me=je[q],ke?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Me.width,Me.height,ve,De,Me.data):t.texImage2D(n.TEXTURE_2D,q,Ue,Me.width,Me.height,0,ve,De,Me.data);S.generateMipmaps=!1}else ke?(ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,ie.width,ie.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,ve,De,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,De,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ke&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,je[0].width,je[0].height,ie.depth);for(let q=0,J=je.length;q<J;q++)if(Me=je[q],S.format!==gn)if(ve!==null)if(ke){if(N)if(S.layerUpdates.size>0){const me=dc(Me.width,Me.height,S.format,S.type);for(const pe of S.layerUpdates){const ze=Me.data.subarray(pe*me/Me.data.BYTES_PER_ELEMENT,(pe+1)*me/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,pe,Me.width,Me.height,1,ve,ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ie.depth,ve,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ue,Me.width,Me.height,ie.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ie.depth,ve,De,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ue,Me.width,Me.height,ie.depth,0,ve,De,Me.data)}else{ke&&ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,je[0].width,je[0].height);for(let q=0,J=je.length;q<J;q++)Me=je[q],S.format!==gn?ve!==null?ke?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Me.width,Me.height,ve,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ue,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Me.width,Me.height,ve,De,Me.data):t.texImage2D(n.TEXTURE_2D,q,Ue,Me.width,Me.height,0,ve,De,Me.data)}else if(S.isDataArrayTexture)if(ke){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,ie.width,ie.height,ie.depth),N)if(S.layerUpdates.size>0){const q=dc(ie.width,ie.height,S.format,S.type);for(const J of S.layerUpdates){const me=ie.data.subarray(J*q/ie.data.BYTES_PER_ELEMENT,(J+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ve,De,me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,De,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,ve,De,ie.data);else if(S.isData3DTexture)ke?(ut&&t.texStorage3D(n.TEXTURE_3D,ue,Ue,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,De,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,ve,De,ie.data);else if(S.isFramebufferTexture){if(ut)if(ke)t.texStorage2D(n.TEXTURE_2D,ue,Ue,ie.width,ie.height);else{let q=ie.width,J=ie.height;for(let me=0;me<ue;me++)t.texImage2D(n.TEXTURE_2D,me,Ue,q,J,0,ve,De,null),q>>=1,J>>=1}}else if(je.length>0){if(ke&&ut){const q=Ae(je[0]);t.texStorage2D(n.TEXTURE_2D,ue,Ue,q.width,q.height)}for(let q=0,J=je.length;q<J;q++)Me=je[q],ke?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ve,De,Me):t.texImage2D(n.TEXTURE_2D,q,Ue,ve,De,Me);S.generateMipmaps=!1}else if(ke){if(ut){const q=Ae(ie);t.texStorage2D(n.TEXTURE_2D,ue,Ue,q.width,q.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,De,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ue,ve,De,ie);m(S)&&p(K),Ee.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ee(A,S,k){if(S.image.length!==6)return;const K=Re(A,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const j=i.get(Q);if(Q.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Ee=et.getPrimaries(et.workingColorSpace),de=S.colorSpace===Kn?null:et.getPrimaries(S.colorSpace),_e=S.colorSpace===Kn||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ke=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Ke&&!ie?ve[J]=_(S.image[J],!0,s.maxCubemapSize):ve[J]=ie?S.image[J].image:S.image[J],ve[J]=mt(S,ve[J]);const De=ve[0],Ue=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),je=E(S.internalFormat,Ue,Me,S.colorSpace),ke=S.isVideoTexture!==!0,ut=j.__version===void 0||K===!0,N=Q.dataReady;let ue=I(S,De);Se(n.TEXTURE_CUBE_MAP,S);let q;if(Ke){ke&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,je,De.width,De.height);for(let J=0;J<6;J++){q=ve[J].mipmaps;for(let me=0;me<q.length;me++){const pe=q[me];S.format!==gn?Ue!==null?ke?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,pe.width,pe.height,Ue,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,je,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,pe.width,pe.height,Ue,Me,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,je,pe.width,pe.height,0,Ue,Me,pe.data)}}}else{if(q=S.mipmaps,ke&&ut){q.length>0&&ue++;const J=Ae(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,je,J.width,J.height)}for(let J=0;J<6;J++)if(ie){ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Ue,Me,ve[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,ve[J].width,ve[J].height,0,Ue,Me,ve[J].data);for(let me=0;me<q.length;me++){const ze=q[me].image[J].image;ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,ze.width,ze.height,Ue,Me,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,je,ze.width,ze.height,0,Ue,Me,ze.data)}}else{ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,Me,ve[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Ue,Me,ve[J]);for(let me=0;me<q.length;me++){const pe=q[me];ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,Ue,Me,pe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,je,Ue,Me,pe.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),j.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function le(A,S,k,K,Q,j){const Ee=r.convert(k.format,k.colorSpace),de=r.convert(k.type),_e=E(k.internalFormat,Ee,de,k.colorSpace),Ke=i.get(S),ie=i.get(k);if(ie.__renderTarget=S,!Ke.__hasExternalTextures){const ve=Math.max(1,S.width>>j),De=Math.max(1,S.height>>j);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,_e,ve,De,S.depth,0,Ee,de,null):t.texImage2D(Q,j,_e,ve,De,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,ie.__webglTexture,0,Oe(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,ie.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(A,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,j=y(S.stencilBuffer,Q),Ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Oe(S);qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,j,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,A)}else{const K=S.textures;for(let Q=0;Q<K.length;Q++){const j=K[Q],Ee=r.convert(j.format,j.colorSpace),de=r.convert(j.type),_e=E(j.internalFormat,Ee,de,j.colorSpace),Ke=Oe(S);k&&qe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,_e,S.width,S.height):qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const Q=K.__webglTexture,j=Oe(S);if(S.depthTexture.format===Zi)qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ns)qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const S=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");we(S.__webglFramebuffer,A)}else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),se(S.__webglDepthbuffer[K],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),se(S.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(A,S,k){const K=i.get(A);S!==void 0&&le(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xe(A)}function ft(A){const S=A.texture,k=i.get(A),K=i.get(S);A.addEventListener("dispose",C);const Q=A.textures,j=A.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let _e=0;_e<S.mipmaps.length;_e++)k.__webglFramebuffer[de][_e]=n.createFramebuffer()}else k.__webglFramebuffer[de]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)k.__webglFramebuffer[de]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,_e=Q.length;de<_e;de++){const Ke=i.get(Q[de]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&qe(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){const _e=Q[de];k.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[de]);const Ke=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),ve=E(_e.internalFormat,Ke,ie,_e.colorSpace,A.isXRRenderTarget===!0),De=Oe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,ve,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,k.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),se(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Se(n.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)le(k.__webglFramebuffer[de][_e],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else le(k.__webglFramebuffer[de],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,_e=Q.length;de<_e;de++){const Ke=Q[de],ie=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Se(n.TEXTURE_2D,Ke),le(k.__webglFramebuffer,A,Ke,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(Ke)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Se(de,S),S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)le(k.__webglFramebuffer[_e],A,S,n.COLOR_ATTACHMENT0,de,_e);else le(k.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,de,0);m(S)&&p(de),t.unbindTexture()}A.depthBuffer&&Xe(A)}function pt(A){const S=A.textures;for(let k=0,K=S.length;k<K;k++){const Q=S[k];if(m(Q)){const j=b(A),Ee=i.get(Q).__webglTexture;t.bindTexture(j,Ee),p(j),t.unbindTexture()}}}const Ye=[],U=[];function kt(A){if(A.samples>0){if(qe(A)===!1){const S=A.textures,k=A.width,K=A.height;let Q=n.COLOR_BUFFER_BIT;const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),de=S.length>1;if(de)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ke=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Q,n.NEAREST),l===!0&&(Ye.length=0,U.length=0,Ye.push(n.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ye.push(j),U.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ke=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Oe(A){return Math.min(s.maxSamples,A.samples)}function qe(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(A){const S=o.render.frame;f.get(A)!==S&&(f.set(A,S),A.update())}function mt(A,S){const k=A.colorSpace,K=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==is&&k!==Kn&&(et.getTransfer(k)===ot?(K!==gn||Q!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ie,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=qe}function zg(n,e){function t(i,s=Kn){let r;const o=et.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Hs)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===_f)return n.RGB;if(i===gn)return n.RGBA;if(i===vf)return n.LUMINANCE;if(i===Mf)return n.LUMINANCE_ALPHA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===yf)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ha||i===da||i===pa||i===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ga||i===xa||i===_a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ga||i===xa)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===va||i===Ma||i===ya||i===Sa||i===ba||i===Ea||i===wa||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===Ia||i===La)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===La)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ir||i===Da||i===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ir)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===Na||i===Ba||i===Fa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ni({vertexShader:Og,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends as{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null;const _=new Gg,m=t.getContextAttributes();let p=null,b=null;const E=[],y=[],I=new We;let R=null;const C=new ln;C.viewport=new Mt;const D=new ln;D.viewport=new Mt;const T=[C,D],M=new ld;let v=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=E[$];return ee===void 0&&(ee=new Ro,E[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=E[$];return ee===void 0&&(ee=new Ro,E[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=E[$];return ee===void 0&&(ee=new Ro,E[$]=ee),ee.getHandSpace()};function O($){const ee=y.indexOf($.inputSource);if(ee===-1)return;const le=E[ee];le!==void 0&&(le.update($.inputSource,$.frame,c||o),le.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<E.length;$++){const ee=y[$];ee!==null&&(y[$]=null,E[$].disconnect(ee))}v=null,L=null,_.reset(),e.setRenderTarget(p),d=null,h=null,u=null,s=null,b=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,se=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?ns:Zi,se=m.stencil?ts:bi);const Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(s,t),h=u.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Ei(h.textureWidth,h.textureHeight,{format:gn,type:Vn,depthTexture:new Df(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ei(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y($){for(let ee=0;ee<$.removed.length;ee++){const le=$.removed[ee],se=y.indexOf(le);se>=0&&(y[se]=null,E[se].disconnect(le))}for(let ee=0;ee<$.added.length;ee++){const le=$.added[ee];let se=y.indexOf(le);if(se===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=y.length){y.push(le),se=Xe;break}else if(y[Xe]===null){y[Xe]=le,se=Xe;break}if(se===-1)break}const we=E[se];we&&we.connect(le)}}const W=new z,Z=new z;function H($,ee,le){W.setFromMatrixPosition(ee.matrixWorld),Z.setFromMatrixPosition(le.matrixWorld);const se=W.distanceTo(Z),we=ee.projectionMatrix.elements,Xe=le.projectionMatrix.elements,Ie=we[14]/(we[10]-1),ft=we[14]/(we[10]+1),pt=(we[9]+1)/we[5],Ye=(we[9]-1)/we[5],U=(we[8]-1)/we[0],kt=(Xe[8]+1)/Xe[0],Oe=Ie*U,qe=Ie*kt,Te=se/(-U+kt),mt=Te*-U;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(mt),$.translateZ(Te),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),we[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ae=Ie+Te,A=ft+Te,S=Oe-mt,k=qe+(se-mt),K=pt*ft/A*Ae,Q=Ye*ft/A*Ae;$.projectionMatrix.makePerspective(S,k,K,Q,Ae,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ne($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ee=$.near,le=$.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(le=_.depthFar)),M.near=D.near=C.near=ee,M.far=D.far=C.far=le,(v!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),v=M.near,L=M.far),C.layers.mask=$.layers.mask|2,D.layers.mask=$.layers.mask|4,M.layers.mask=C.layers.mask|D.layers.mask;const se=$.parent,we=M.cameras;ne(M,se);for(let Xe=0;Xe<we.length;Xe++)ne(we[Xe],se);we.length===2?H(M,C,D):M.projectionMatrix.copy(C.projectionMatrix),oe($,M,se)};function oe($,ee,le){le===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ls*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let fe=null;function Se($,ee){if(f=ee.getViewerPose(c||o),g=ee,f!==null){const le=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let se=!1;le.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let Ie=0;Ie<le.length;Ie++){const ft=le[Ie];let pt=null;if(d!==null)pt=d.getViewport(ft);else{const U=u.getViewSubImage(h,ft);pt=U.viewport,Ie===0&&(e.setRenderTargetTextures(b,U.colorTexture,h.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(b))}let Ye=T[Ie];Ye===void 0&&(Ye=new ln,Ye.layers.enable(Ie),Ye.viewport=new Mt,T[Ie]=Ye),Ye.matrix.fromArray(ft.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(ft.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(pt.x,pt.y,pt.width,pt.height),Ie===0&&(M.matrix.copy(Ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(Ye)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Ie=u.getDepthInformation(le[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,s.renderState)}}for(let le=0;le<E.length;le++){const se=y[le],we=E[le];se!==null&&we!==void 0&&we.update(se,ee,c||o)}fe&&fe($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Re=new Bf;Re.setAnimationLoop(Se),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}}const hi=new _n,Vg=new lt;function Wg(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Pf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,hi.copy(y),hi.x*=-1,hi.y*=-1,hi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(hi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xg(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){const y=E.program;i.uniformBlockBinding(b,y)}function c(b,E){let y=s[b.id];y===void 0&&(g(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",m));const I=E.program;i.updateUBOMapping(b,I);const R=e.render.frame;r[b.id]!==R&&(h(b),r[b.id]=R)}function f(b){const E=u();b.__bindingPointIndex=E;const y=n.createBuffer(),I=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const E=s[b.id],y=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let R=0,C=y.length;R<C;R++){const D=Array.isArray(y[R])?y[R]:[y[R]];for(let T=0,M=D.length;T<M;T++){const v=D[T];if(d(v,R,T,I)===!0){const L=v.__offset,O=Array.isArray(v.value)?v.value:[v.value];let X=0;for(let Y=0;Y<O.length;Y++){const W=O[Y],Z=_(W);typeof W=="number"||typeof W=="boolean"?(v.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+X,v.__data)):W.isMatrix3?(v.__data[0]=W.elements[0],v.__data[1]=W.elements[1],v.__data[2]=W.elements[2],v.__data[3]=0,v.__data[4]=W.elements[3],v.__data[5]=W.elements[4],v.__data[6]=W.elements[5],v.__data[7]=0,v.__data[8]=W.elements[6],v.__data[9]=W.elements[7],v.__data[10]=W.elements[8],v.__data[11]=0):(W.toArray(v.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,E,y,I){const R=b.value,C=E+"_"+y;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{const D=I[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return I[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(b){const E=b.uniforms;let y=0;const I=16;for(let C=0,D=E.length;C<D;C++){const T=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,v=T.length;M<v;M++){const L=T[M],O=Array.isArray(L.value)?L.value:[L.value];for(let X=0,Y=O.length;X<Y;X++){const W=O[X],Z=_(W),H=y%I,ne=H%Z.boundary,oe=H+ne;y+=ne,oe!==0&&I-oe<Z.storage&&(y+=I-oe),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Z.storage}}}const R=y%I;return R>0&&(y+=I-R),b.__size=y,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){const E=b.target;E.removeEventListener("dispose",m);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Yg{constructor(e={}){const{canvas:t=_h(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=Qn,this.toneMappingExposure=1;const y=this;let I=!1,R=0,C=0,D=null,T=-1,M=null;const v=new Mt,L=new Mt;let O=null;const X=new Ve(0);let Y=0,W=t.width,Z=t.height,H=1,ne=null,oe=null;const fe=new Mt(0,0,W,Z),Se=new Mt(0,0,W,Z);let Re=!1;const $=new pl;let ee=!1,le=!1;this.transmissionResolutionScale=1;const se=new lt,we=new lt,Xe=new z,Ie=new Mt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Ye(){return D===null?H:1}let U=i;function kt(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qa}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const B="webgl2";if(U=kt(B,w),U===null)throw kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Oe,qe,Te,mt,Ae,A,S,k,K,Q,j,Ee,de,_e,Ke,ie,ve,De,Ue,Me,je,ke,ut,N;function ue(){Oe=new n0(U),Oe.init(),ke=new zg(U,Oe),qe=new jm(U,Oe,e,ke),Te=new Bg(U,Oe),qe.reverseDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),mt=new r0(U),Ae=new bg,A=new Fg(U,Oe,Te,Ae,qe,ke,mt),S=new Km(y),k=new t0(y),K=new ud(U),ut=new qm(U,K),Q=new i0(U,K,mt,ut),j=new a0(U,Q,K,mt),Ue=new o0(U,qe,A),ie=new Zm(Ae),Ee=new Sg(y,S,k,Oe,qe,ut,ie),de=new Wg(y,Ae),_e=new wg,Ke=new Ig(Oe),De=new Ym(y,S,k,Te,j,d,l),ve=new Ug(y,j,qe),N=new Xg(U,mt,qe,Te),Me=new $m(U,Oe,mt),je=new s0(U,Oe,mt),mt.programs=Ee.programs,y.capabilities=qe,y.extensions=Oe,y.properties=Ae,y.renderLists=_e,y.shadowMap=ve,y.state=Te,y.info=mt}ue();const q=new Hg(y,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(W,Z,!1))},this.getSize=function(w){return w.set(W,Z)},this.setSize=function(w,B,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Z=B,t.width=Math.floor(w*H),t.height=Math.floor(B*H),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(W*H,Z*H).floor()},this.setDrawingBufferSize=function(w,B,G){W=w,Z=B,H=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,B,G,V){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,B,G,V),Te.viewport(v.copy(fe).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,B,G,V){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,B,G,V),Te.scissor(L.copy(Se).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(w){Te.setScissorTest(Re=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,G=!0){let V=0;if(w){let F=!1;if(D!==null){const te=D.texture.format;F=te===al||te===ol||te===rl}if(F){const te=D.texture.type,he=te===Vn||te===bi||te===Is||te===ts||te===nl||te===il,xe=De.getClearColor(),ye=De.getClearAlpha(),Ne=xe.r,Be=xe.g,Pe=xe.b;he?(g[0]=Ne,g[1]=Be,g[2]=Pe,g[3]=ye,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ne,_[1]=Be,_[2]=Pe,_[3]=ye,U.clearBufferiv(U.COLOR,0,_))}else V|=U.COLOR_BUFFER_BIT}B&&(V|=U.DEPTH_BUFFER_BIT),G&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),De.dispose(),_e.dispose(),Ke.dispose(),Ae.dispose(),S.dispose(),k.dispose(),j.dispose(),ut.dispose(),N.dispose(),Ee.dispose(),q.dispose(),q.removeEventListener("sessionstart",Rl),q.removeEventListener("sessionend",Cl),ri.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=mt.autoReset,B=ve.enabled,G=ve.autoUpdate,V=ve.needsUpdate,F=ve.type;ue(),mt.autoReset=w,ve.enabled=B,ve.autoUpdate=G,ve.needsUpdate=V,ve.type=F}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ze(w){const B=w.target;B.removeEventListener("dispose",ze),_t(B)}function _t(w){Bt(w),Ae.remove(w)}function Bt(w){const B=Ae.get(w).programs;B!==void 0&&(B.forEach(function(G){Ee.releaseProgram(G)}),w.isShaderMaterial&&Ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,V,F,te){B===null&&(B=ft);const he=F.isMesh&&F.matrixWorld.determinant()<0,xe=cu(w,B,G,V,F);Te.setMaterial(V,he);let ye=G.index,Ne=1;if(V.wireframe===!0){if(ye=Q.getWireframeAttribute(G),ye===void 0)return;Ne=2}const Be=G.drawRange,Pe=G.attributes.position;let Je=Be.start*Ne,it=(Be.start+Be.count)*Ne;te!==null&&(Je=Math.max(Je,te.start*Ne),it=Math.min(it,(te.start+te.count)*Ne)),ye!==null?(Je=Math.max(Je,0),it=Math.min(it,ye.count)):Pe!=null&&(Je=Math.max(Je,0),it=Math.min(it,Pe.count));const yt=it-Je;if(yt<0||yt===1/0)return;ut.setup(F,V,xe,G,ye);let vt,Qe=Me;if(ye!==null&&(vt=K.get(ye),Qe=je,Qe.setIndex(vt)),F.isMesh)V.wireframe===!0?(Te.setLineWidth(V.wireframeLinewidth*Ye()),Qe.setMode(U.LINES)):Qe.setMode(U.TRIANGLES);else if(F.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*Ye()),F.isLineSegments?Qe.setMode(U.LINES):F.isLineLoop?Qe.setMode(U.LINE_LOOP):Qe.setMode(U.LINE_STRIP)}else F.isPoints?Qe.setMode(U.POINTS):F.isSprite&&Qe.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Le=F._multiDrawStarts,Dt=F._multiDrawCounts,st=F._multiDrawCount,fn=ye?K.get(ye).bytesPerElement:1,Ci=Ae.get(V).currentProgram.getUniforms();for(let Jt=0;Jt<st;Jt++)Ci.setValue(U,"_gl_DrawID",Jt),Qe.render(Le[Jt]/fn,Dt[Jt])}else if(F.isInstancedMesh)Qe.renderInstances(Je,yt,F.count);else if(G.isInstancedBufferGeometry){const Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dt=Math.min(G.instanceCount,Le);Qe.renderInstances(Je,yt,Dt)}else Qe.render(Je,yt)};function rt(w,B,G){w.transparent===!0&&w.side===Lt&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,Zs(w,B,G),w.side=Hn,w.needsUpdate=!0,Zs(w,B,G),w.side=Lt):Zs(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=Ke.get(G),p.init(B),E.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==G&&w.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const te=F.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){const xe=te[he];rt(xe,G,F),V.add(xe)}else rt(te,G,F),V.add(te)}),p=E.pop(),V},this.compileAsync=function(w,B,G=null){const V=this.compile(w,B,G);return new Promise(F=>{function te(){if(V.forEach(function(he){Ae.get(he).currentProgram.isReady()&&V.delete(he)}),V.size===0){F(w);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let cn=null;function Pn(w){cn&&cn(w)}function Rl(){ri.stop()}function Cl(){ri.start()}const ri=new Bf;ri.setAnimationLoop(Pn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(w){cn=w,q.setAnimationLoop(w),w===null?ri.stop():ri.start()},q.addEventListener("sessionstart",Rl),q.addEventListener("sessionend",Cl),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,D),p=Ke.get(w,E.length),p.init(B),E.push(p),we.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(we),le=this.localClippingEnabled,ee=ie.init(this.clippingPlanes,le),m=_e.get(w,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&ro(te,B,-1/0,y.sortObjects)}ro(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ne,oe),pt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,pt&&De.addToRenderList(m,w),this.info.render.frame++,ee===!0&&ie.beginShadows();const G=p.state.shadowsArray;ve.render(G,w,B),ee===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(p.setupLights(),B.isArrayCamera){const te=B.cameras;if(F.length>0)for(let he=0,xe=te.length;he<xe;he++){const ye=te[he];Il(V,F,w,ye)}pt&&De.render(w);for(let he=0,xe=te.length;he<xe;he++){const ye=te[he];Pl(m,w,ye,ye.viewport)}}else F.length>0&&Il(V,F,w,B),pt&&De.render(w),Pl(m,w,B);D!==null&&C===0&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(y,w,B),ut.resetDefaultState(),T=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],ee===!0&&ie.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ro(w,B,G,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);const he=j.update(w),xe=w.material;xe.visible&&m.push(w,he,xe,G,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const he=j.update(w),xe=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ie.copy(he.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(xe)){const ye=he.groups;for(let Ne=0,Be=ye.length;Ne<Be;Ne++){const Pe=ye[Ne],Je=xe[Pe.materialIndex];Je&&Je.visible&&m.push(w,he,Je,G,Ie.z,Pe)}}else xe.visible&&m.push(w,he,xe,G,Ie.z,null)}}const te=w.children;for(let he=0,xe=te.length;he<xe;he++)ro(te[he],B,G,V)}function Pl(w,B,G,V){const F=w.opaque,te=w.transmissive,he=w.transparent;p.setupLightsView(G),ee===!0&&ie.setGlobalState(y.clippingPlanes,G),V&&Te.viewport(v.copy(V)),F.length>0&&js(F,B,G),te.length>0&&js(te,B,G),he.length>0&&js(he,B,G),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Il(w,B,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Ei(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Hs:Vn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const te=p.state.transmissionRenderTarget[V.id],he=V.viewport||v;te.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);const xe=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(X),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),pt&&De.render(G);const ye=y.toneMapping;y.toneMapping=Qn;const Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ee===!0&&ie.setGlobalState(y.clippingPlanes,V),js(w,G,V),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Pe=0,Je=B.length;Pe<Je;Pe++){const it=B[Pe],yt=it.object,vt=it.geometry,Qe=it.material,Le=it.group;if(Qe.side===Lt&&yt.layers.test(V.layers)){const Dt=Qe.side;Qe.side=Zt,Qe.needsUpdate=!0,Ll(yt,G,V,vt,Qe,Le),Qe.side=Dt,Qe.needsUpdate=!0,Be=!0}}Be===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}y.setRenderTarget(xe),y.setClearColor(X,Y),Ne!==void 0&&(V.viewport=Ne),y.toneMapping=ye}function js(w,B,G){const V=B.isScene===!0?B.overrideMaterial:null;for(let F=0,te=w.length;F<te;F++){const he=w[F],xe=he.object,ye=he.geometry,Ne=V===null?he.material:V,Be=he.group;xe.layers.test(G.layers)&&Ll(xe,B,G,ye,Ne,Be)}}function Ll(w,B,G,V,F,te){w.onBeforeRender(y,B,G,V,F,te),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,B,G,V,w,te),F.transparent===!0&&F.side===Lt&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,y.renderBufferDirect(G,B,V,F,w,te),F.side=Hn,F.needsUpdate=!0,y.renderBufferDirect(G,B,V,F,w,te),F.side=Lt):y.renderBufferDirect(G,B,V,F,w,te),w.onAfterRender(y,B,G,V,F,te)}function Zs(w,B,G){B.isScene!==!0&&(B=ft);const V=Ae.get(w),F=p.state.lights,te=p.state.shadowsArray,he=F.state.version,xe=Ee.getParameters(w,F.state,te,B,G),ye=Ee.getProgramCacheKey(xe);let Ne=V.programs;V.environment=w.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",ze),Ne=new Map,V.programs=Ne);let Be=Ne.get(ye);if(Be!==void 0){if(V.currentProgram===Be&&V.lightsStateVersion===he)return Ul(w,xe),Be}else xe.uniforms=Ee.getUniforms(w),w.onBeforeCompile(xe,y),Be=Ee.acquireProgram(xe,ye),Ne.set(ye,Be),V.uniforms=xe.uniforms;const Pe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),Ul(w,xe),V.needsLights=uu(w),V.lightsStateVersion=he,V.needsLights&&(Pe.ambientLightColor.value=F.state.ambient,Pe.lightProbe.value=F.state.probe,Pe.directionalLights.value=F.state.directional,Pe.directionalLightShadows.value=F.state.directionalShadow,Pe.spotLights.value=F.state.spot,Pe.spotLightShadows.value=F.state.spotShadow,Pe.rectAreaLights.value=F.state.rectArea,Pe.ltc_1.value=F.state.rectAreaLTC1,Pe.ltc_2.value=F.state.rectAreaLTC2,Pe.pointLights.value=F.state.point,Pe.pointLightShadows.value=F.state.pointShadow,Pe.hemisphereLights.value=F.state.hemi,Pe.directionalShadowMap.value=F.state.directionalShadowMap,Pe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pe.spotShadowMap.value=F.state.spotShadowMap,Pe.spotLightMatrix.value=F.state.spotLightMatrix,Pe.spotLightMap.value=F.state.spotLightMap,Pe.pointShadowMap.value=F.state.pointShadowMap,Pe.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Be,V.uniformsList=null,Be}function Dl(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Lr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ul(w,B){const G=Ae.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function cu(w,B,G,V,F){B.isScene!==!0&&(B=ft),A.resetTextureUnits();const te=B.fog,he=V.isMeshStandardMaterial?B.environment:null,xe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:is,ye=(V.isMeshStandardMaterial?k:S).get(V.envMap||he),Ne=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Be=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,it=!!G.morphAttributes.color;let yt=Qn;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(yt=y.toneMapping);const vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=vt!==void 0?vt.length:0,Le=Ae.get(V),Dt=p.state.lights;if(ee===!0&&(le===!0||w!==M)){const Gt=w===M&&V.id===T;ie.setState(V,w,Gt)}let st=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Dt.state.version||Le.outputColorSpace!==xe||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==ye||V.fog===!0&&Le.fog!==te||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==Ne||Le.vertexTangents!==Be||Le.morphTargets!==Pe||Le.morphNormals!==Je||Le.morphColors!==it||Le.toneMapping!==yt||Le.morphTargetsCount!==Qe)&&(st=!0):(st=!0,Le.__version=V.version);let fn=Le.currentProgram;st===!0&&(fn=Zs(V,B,F));let Ci=!1,Jt=!1,ms=!1;const gt=fn.getUniforms(),rn=Le.uniforms;if(Te.useProgram(fn.program)&&(Ci=!0,Jt=!0,ms=!0),V.id!==T&&(T=V.id,Jt=!0),Ci||M!==w){Te.buffers.depth.getReversed()?(se.copy(w.projectionMatrix),Mh(se),yh(se),gt.setValue(U,"projectionMatrix",se)):gt.setValue(U,"projectionMatrix",w.projectionMatrix),gt.setValue(U,"viewMatrix",w.matrixWorldInverse);const qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(U,Xe.setFromMatrixPosition(w.matrixWorld)),qe.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Jt=!0,ms=!0)}if(F.isSkinnedMesh){gt.setOptional(U,F,"bindMatrix"),gt.setOptional(U,F,"bindMatrixInverse");const Gt=F.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),gt.setValue(U,"boneTexture",Gt.boneTexture,A))}F.isBatchedMesh&&(gt.setOptional(U,F,"batchingTexture"),gt.setValue(U,"batchingTexture",F._matricesTexture,A),gt.setOptional(U,F,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",F._indirectTexture,A),gt.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",F._colorsTexture,A));const on=G.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ue.update(F,G,fn),(Jt||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,gt.setValue(U,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(rn.envMap.value=ye,rn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Jt&&(gt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&fu(rn,ms),te&&V.fog===!0&&de.refreshFogUniforms(rn,te),de.refreshMaterialUniforms(rn,V,H,Z,p.state.transmissionRenderTarget[w.id]),Lr.upload(U,Dl(Le),rn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Lr.upload(U,Dl(Le),rn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(U,"center",F.center),gt.setValue(U,"modelViewMatrix",F.modelViewMatrix),gt.setValue(U,"normalMatrix",F.normalMatrix),gt.setValue(U,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Gt=V.uniformsGroups;for(let qt=0,oo=Gt.length;qt<oo;qt++){const oi=Gt[qt];N.update(oi,fn),N.bind(oi,fn)}}return fn}function fu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function uu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,B,G){Ae.get(w.texture).__webglTexture=B,Ae.get(w.depthTexture).__webglTexture=G;const V=Ae.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const G=Ae.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};const hu=U.createFramebuffer();this.setRenderTarget=function(w,B=0,G=0){D=w,R=B,C=G;let V=!0,F=null,te=!1,he=!1;if(w){const ye=Ae.get(w);if(ye.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(ye.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(ye.__hasExternalTextures)A.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Pe=w.depthTexture;if(ye.__boundDepthTexture!==Pe){if(Pe!==null&&Ae.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(he=!0);const Be=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?F=Be[B][G]:F=Be[B],te=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[G]:F=Be,v.copy(w.viewport),L.copy(w.scissor),O=w.scissorTest}else v.copy(fe).multiplyScalar(H).floor(),L.copy(Se).multiplyScalar(H).floor(),O=Re;if(G!==0&&(F=hu),Te.bindFramebuffer(U.FRAMEBUFFER,F)&&V&&Te.drawBuffers(w,F),Te.viewport(v),Te.scissor(L),Te.setScissorTest(O),te){const ye=Ae.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,G)}else if(he){const ye=Ae.get(w.texture),Ne=B;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.__webglTexture,G,Ne)}else if(w!==null&&G!==0){const ye=Ae.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(w,B,G,V,F,te,he){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){Te.bindFramebuffer(U.FRAMEBUFFER,xe);try{const ye=w.texture,Ne=ye.format,Be=ye.type;if(!qe.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&G>=0&&G<=w.height-F&&U.readPixels(B,G,V,F,ke.convert(Ne),ke.convert(Be),te)}finally{const ye=D!==null?Ae.get(D).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,V,F,te,he){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){const ye=w.texture,Ne=ye.format,Be=ye.type;if(!qe.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-V&&G>=0&&G<=w.height-F){Te.bindFramebuffer(U.FRAMEBUFFER,xe);const Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),U.readPixels(B,G,V,F,ke.convert(Ne),ke.convert(Be),0);const Je=D!==null?Ae.get(D).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Je);const it=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vh(U,it,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(Pe),U.deleteSync(it),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&(pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-G),F=Math.floor(w.image.width*V),te=Math.floor(w.image.height*V),he=B!==null?B.x:0,xe=B!==null?B.y:0;A.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,he,xe,F,te),Te.unbindTexture()};const du=U.createFramebuffer(),pu=U.createFramebuffer();this.copyTextureToTexture=function(w,B,G=null,V=null,F=0,te=null){w.isTexture!==!0&&(pi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],B=arguments[2],te=arguments[3]||0,G=null),te===null&&(F!==0?(pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let he,xe,ye,Ne,Be,Pe,Je,it,yt;const vt=w.isCompressedTexture?w.mipmaps[te]:w.image;if(G!==null)he=G.max.x-G.min.x,xe=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,Be=G.min.y,Pe=G.isBox3?G.min.z:0;else{const on=Math.pow(2,-F);he=Math.floor(vt.width*on),xe=Math.floor(vt.height*on),w.isDataArrayTexture?ye=vt.depth:w.isData3DTexture?ye=Math.floor(vt.depth*on):ye=1,Ne=0,Be=0,Pe=0}V!==null?(Je=V.x,it=V.y,yt=V.z):(Je=0,it=0,yt=0);const Qe=ke.convert(B.format),Le=ke.convert(B.type);let Dt;B.isData3DTexture?(A.setTexture3D(B,0),Dt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Dt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const st=U.getParameter(U.UNPACK_ROW_LENGTH),fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ci=U.getParameter(U.UNPACK_SKIP_PIXELS),Jt=U.getParameter(U.UNPACK_SKIP_ROWS),ms=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pe);const gt=w.isDataArrayTexture||w.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const on=Ae.get(w),Gt=Ae.get(B),qt=Ae.get(on.__renderTarget),oo=Ae.get(Gt.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,qt.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,oo.__webglFramebuffer);for(let oi=0;oi<ye;oi++)gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,F,Pe+oi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,te,yt+oi)),U.blitFramebuffer(Ne,Be,he,xe,Je,it,he,xe,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Ae.has(w)){const on=Ae.get(w),Gt=Ae.get(B);Te.bindFramebuffer(U.READ_FRAMEBUFFER,du),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,pu);for(let qt=0;qt<ye;qt++)gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,F,Pe+qt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,F),rn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,te,yt+qt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,te),F!==0?U.blitFramebuffer(Ne,Be,he,xe,Je,it,he,xe,U.COLOR_BUFFER_BIT,U.NEAREST):rn?U.copyTexSubImage3D(Dt,te,Je,it,yt+qt,Ne,Be,he,xe):U.copyTexSubImage2D(Dt,te,Je,it,Ne,Be,he,xe);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Dt,te,Je,it,yt,he,xe,ye,Qe,Le,vt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,te,Je,it,yt,he,xe,ye,Qe,vt.data):U.texSubImage3D(Dt,te,Je,it,yt,he,xe,ye,Qe,Le,vt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,te,Je,it,he,xe,Qe,Le,vt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,te,Je,it,vt.width,vt.height,Qe,vt.data):U.texSubImage2D(U.TEXTURE_2D,te,Je,it,he,xe,Qe,Le,vt);U.pixelStorei(U.UNPACK_ROW_LENGTH,st),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ci),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ms),te===0&&B.generateMipmaps&&U.generateMipmap(Dt),Te.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,V=null,F=0){return w.isTexture!==!0&&(pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],B=arguments[3],F=arguments[4]||0),pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,V,F)},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,Te.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class qg{constructor(e=24,t=24){this.w=e,this.h=t,this.c=document.createElement("canvas"),this.c.width=e,this.c.height=t,this.ctx=this.c.getContext("2d"),this.ctx.imageSmoothingEnabled=!1}rect(e,t,i,s,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.round(e),Math.round(t),Math.round(i),Math.round(s))}circle(e,t,i,s){this.ctx.fillStyle=s;const r=i*i;for(let o=Math.floor(t-i);o<=Math.ceil(t+i);o++)for(let a=Math.floor(e-i);a<=Math.ceil(e+i);a++)(a-e)*(a-e)+(o-t)*(o-t)<=r&&this.ctx.fillRect(a,o,1,1)}outline(e="#140e1c"){const t=this.ctx.getImageData(0,0,this.w,this.h),i=t.data,s=new Uint8ClampedArray(i),r=this.w,o=this.h,a=parseInt(e.slice(1,3),16),l=parseInt(e.slice(3,5),16),c=parseInt(e.slice(5,7),16),f=(u,h)=>u>=0&&h>=0&&u<r&&h<o&&s[(h*r+u)*4+3]>20;for(let u=0;u<o;u++)for(let h=0;h<r;h++){const d=(u*r+h)*4;s[d+3]<=20&&(f(h-1,u)||f(h+1,u)||f(h,u-1)||f(h,u+1))&&(i[d]=a,i[d+1]=l,i[d+2]=c,i[d+3]=255)}this.ctx.putImageData(t,0,0)}}function Gf(n){const e=new qg(24,24);n(e),e.outline("#140e1c");const t=new $r(e.c);return t.magFilter=wt,t.minFilter=wt,t.colorSpace=Rt,t.generateMipmaps=!1,t.wrapS=Si,t.wrapT=Tn,{tex:t,count:1,rows:1,row:0}}const Hf={medkit:n=>{n.rect(5,6,14,12,"#ffffff"),n.rect(10,8,4,8,"#ef4444"),n.rect(8,10,8,4,"#ef4444")},ammo:n=>{n.rect(5,7,14,11,"#f59e0b"),n.rect(6,8,12,2,"#fde047"),n.rect(9,11,6,5,"#1e293b"),n.rect(11,12,2,3,"#facc15")},key_gold:n=>{n.circle(8,12,4,"#facc15"),n.circle(8,12,1.5,"#78350f"),n.rect(11,11,9,2,"#facc15"),n.rect(16,13,2,3,"#facc15"),n.rect(19,13,2,2,"#facc15")},key_cyan:n=>{n.circle(8,12,4,"#00f5d4"),n.circle(8,12,1.5,"#0f172a"),n.rect(11,11,9,2,"#00f5d4"),n.rect(16,13,2,3,"#00f5d4"),n.rect(19,13,2,2,"#00f5d4")},weapon_box:n=>{n.rect(4,6,16,12,"#ff006e"),n.rect(6,8,12,8,"#ffbe0b"),n.rect(10,9,4,6,"#3a86ff")}},Sn={hero:null,enemies:{},hostages:{},pickups:{},pets:{}},$g=new id;function jg(n){return n.magFilter=wt,n.minFilter=wt,n.colorSpace=Rt,n.generateMipmaps=!1,n.wrapS=Si,n.wrapT=Tn,n.needsUpdate=!0,n}function Ss(n){return new Promise((e,t)=>{$g.load(n,i=>e(jg(i)),void 0,i=>t(new Error(`Failed to load sprite atlas: ${n} (${(i==null?void 0:i.message)||i})`)))})}let vr=null,zr=!1;const Zg="8dir-water-v3";function vl(){return vr||(vr=(async()=>{var m;const n=`?v=${Zg}`,[e,t]=await Promise.all([fetch(`./sprites/manifest.json${n}`),fetch(`./sprites/pets-manifest.json${n}`)]);if(!e.ok)throw new Error(`Failed to load ./sprites/manifest.json: ${e.status}`);if(!t.ok)throw new Error(`Failed to load ./sprites/pets-manifest.json: ${t.status}`);const[i,s]=await Promise.all([e.json(),t.json()]),[r,o,a,l,c]=await Promise.all([Ss(`./sprites/${i.hero.file}${n}`),Ss(`./sprites/${i.boss.file}${n}`),Ss(`./sprites/${i.enemies.file}${n}`),Ss(`./sprites/${i.neighbors.file}${n}`),Ss(`./sprites/${s.file}${n}`)]);Sn.hero={tex:r,count:i.hero.frames,rows:i.hero.rows||1,row:((m=i.hero.keys)==null?void 0:m.side)??0,keys:i.hero.keys||{side:0}};const f=i.enemies.rows,u=i.enemies.frames;for(const[p,b]of Object.entries(i.enemies.keys))Sn.enemies[p]={tex:a,count:u,rows:f,row:b};Sn.enemies.martian_overlord={tex:o,count:i.boss.frames,rows:1,row:0};const h=i.neighbors.rows,d=i.neighbors.frames;for(const[p,b]of Object.entries(i.neighbors.keys))Sn.hostages[p]={tex:l,count:d,rows:h,row:b};const g=s.rows,_=s.frames;for(const[p,b]of Object.entries(s.keys))Sn.pets[p]={tex:c,count:_,rows:g,row:b};if(!zr){for(const[p,b]of Object.entries(Hf))Sn.pickups[p]=Gf(b);zr=!0}return Sn})(),vr)}function Kg(){if(!zr){for(const[n,e]of Object.entries(Hf))Sn.pickups[n]=Gf(e);zr=!0}return vl(),Sn}const Vf=new fs(.55,16);Vf.rotateX(-Math.PI/2);const Jg=new tt({color:591634,transparent:!0,opacity:.44,depthWrite:!1}),Qg=new ii(1,1);function Us(n,e=2.65){const t=new Xt,i=(n==null?void 0:n.count)||1,s=(n==null?void 0:n.rows)||1,r=(n==null?void 0:n.row)||0,o=n.tex.clone();o.magFilter=wt,o.minFilter=wt,o.colorSpace=Rt,o.generateMipmaps=!1,o.wrapS=Si,o.wrapT=Tn,o.needsUpdate=!0;let a=r,l=0,c=1,f=0,u=0,h=0;function d(){const E=Math.max(.15,1-f)/s,y=(s-1-a+f)/s;c>=0?(o.repeat.set(1/i,E),o.offset.set(l/i,y)):(o.repeat.set(-1/i,E),o.offset.set((l+1)/i,y))}d();const g=new tt({map:o,transparent:!0,alphaTest:.35,side:Hn}),_=new ge(Qg,g);_.scale.set(e,e,1),_.rotation.x=-.52,_.position.y=e*.44,t.add(_);const m=new ge(Vf,Jg);m.scale.setScalar(e*.46),m.position.y=.035,t.add(m);function p(){const b=Math.max(.15,1-f),E=h>0?Math.abs(Math.sin(u))*h:0,y=h>0?Math.cos(u*2)*.04:0,I=e*(1+y),R=e*b*(1-y);if(_.scale.set(I,R,1),f>.005){const D=R*.5*Math.cos(.52),T=e*.44+E,M=.14+D+E*.45,v=Math.min(1,f/.48);_.position.y=T+(M-T)*v,m.visible=f<.25,m.visible&&m.scale.setScalar(e*.46*Math.max(.1,1-f*3))}else _.position.y=e*.44+E,m.visible=!0,m.scale.setScalar(e*.46)}return{group:t,mesh:_,mat:g,tex:o,shadow:m,count:i,baseSize:e,setFrame(b){l=((b|0)%i+i)%i,d()},setRow(b){const E=Math.max(0,Math.min(s-1,b|0));E!==a&&(a=E,d())},setFlipX(b){const E=b?-1:1;E!==c&&(c=E,d())},setFacing(b){const E=b<-.05?-1:b>.05?1:c;E!==c&&(c=E,d())},setSubmerge(b){const E=Math.max(0,Math.min(.75,Number(b)||0));Math.abs(E-f)>5e-4&&(f=E,d(),p())},getSpriteState(){return{row:a,frame:l,flipX:c<0,submerge:f}},setFlash(b,E=16777215){b?(g.color.setHex(E),g.color.multiplyScalar(2.4)):g.color.setHex(16777215)},setHop(b,E=.14){u=b,h=E,p()},dispose(){o.dispose(),g.dispose()}}}function Ga(n,e="#ff006e",t="#ffffff"){const i=document.createElement("canvas");i.width=96,i.height=36;const s=i.getContext("2d");s.fillStyle="#140e1c",s.fillRect(2,2,92,32),s.fillStyle=e,s.fillRect(5,5,86,26),s.fillStyle=t,s.font="bold 20px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(n,48,19);const r=new $r(i);r.magFilter=wt,r.colorSpace=Rt;const o=new tt({map:r,transparent:!0,depthTest:!1}),a=new ge(new ii(1.45,.54),o);return a.rotation.x=-.52,a.renderOrder=20,a}const Ot=[{id:"soaker",key:"1",name:"水枪 Super Soaker",shortName:"水枪",icon:"🔫",color:"#00e5ff",infinite:!0,startAmmo:999,maxAmmo:999,ammoPickup:0,cooldown:.14,damage:18,speed:26,range:19,count:1,spreadDeg:3,knockback:3.2,kind:"bolt",desc:"无限连发直线水柱"},{id:"soda",key:"2",name:"摇晃汽水罐 Soda Can",shortName:"汽水罐",icon:"🥫",color:"#ff3b5c",infinite:!1,startAmmo:24,maxAmmo:60,ammoPickup:14,cooldown:.52,damage:64,speed:15.5,range:16,aoeRadius:4.1,breaksHedge:!0,knockback:9,kind:"lob",desc:"高抛物线爆炸·破树篱"},{id:"banana",key:"3",name:"回旋香蕉 Boomerang",shortName:"香蕉",icon:"🍌",color:"#ffe135",infinite:!1,startAmmo:28,maxAmmo:70,ammoPickup:16,cooldown:.36,damage:34,speed:21,range:15,stun:.85,knockback:4.5,kind:"boomerang",desc:"曲线回旋穿透·滑倒眩晕"},{id:"bat",key:"4",name:"铝制棒球棍 Bat",shortName:"棒球棍",icon:"🏏",color:"#ff9f1c",infinite:!1,startAmmo:45,maxAmmo:99,ammoPickup:22,cooldown:.34,damage:56,range:3.8,arcDeg:130,stun:1.1,knockback:14.5,deflects:!0,kind:"melee",desc:"130°重击击飞·反弹敌弹"},{id:"vacuum",key:"5",name:"强力吸尘器 Vacuum",shortName:"吸尘器",icon:"🌪️",color:"#c084fc",infinite:!1,startAmmo:80,maxAmmo:160,ammoPickup:45,cooldown:.1,damage:15,smallBonus:2.6,range:8.8,arcDeg:52,pullForce:15.5,kind:"suction",desc:"52°强力吸风·绞杀小怪"},{id:"frisbee",key:"6",name:"三连发飞盘 Frisbee",shortName:"三连飞盘",icon:"🥏",color:"#39ff14",infinite:!1,startAmmo:30,maxAmmo:75,ammoPickup:18,cooldown:.34,damage:26,speed:23,range:24,count:3,spreadDeg:34,bounces:3,knockback:3.5,kind:"ricochet",desc:"3发34°扇形·碰墙3次反弹"},{id:"candle",key:"7",name:"罗马焰火筒 Candle",shortName:"罗马焰火",icon:"🎇",color:"#ff6d00",infinite:!1,startAmmo:22,maxAmmo:60,ammoPickup:14,cooldown:.44,damage:24,burnDamage:16,speed:20,range:14.5,count:5,spreadDeg:48,knockback:4,kind:"fireburst",desc:"5发48°火焰散射·灼烧"},{id:"mower",key:"8",name:"割草机飞刃 Mower",shortName:"割草飞刃",icon:"⚙️",color:"#94a3b8",infinite:!1,startAmmo:16,maxAmmo:45,ammoPickup:10,cooldown:.56,damage:62,speed:17.5,range:22,radius:1.15,breaksHedge:!0,pierce:!0,knockback:7.5,kind:"blade",desc:"宽幅穿透钢刃·粉碎树篱"},{id:"toaster",key:"9",name:"烤面包机炮 Toaster",shortName:"吐司双炮",icon:"🍞",color:"#f59e0b",infinite:!1,startAmmo:32,maxAmmo:80,ammoPickup:18,cooldown:.3,damage:44,speed:30,range:21,count:2,parallelGap:.62,knockback:6.5,kind:"dual_parallel",desc:"双发平行高速焦脆吐司"},{id:"boombox",key:"0",name:"大收录机 Boombox",shortName:"大收录机",icon:"📻",color:"#ff0099",infinite:!1,startAmmo:12,maxAmmo:30,ammoPickup:7,cooldown:.78,damage:88,radius:7.6,stun:1.2,knockback:16,kind:"radial",desc:"360°全屏低音震荡波"}],ex=Object.fromEntries(Ot.map(n=>[n.id,n])),Wf={lawn_zombie:{name:"草坪僵尸",hp:42,speed:3.3,size:1.65,dmg:12,score:100,ai:"shamble"},punk_zombie:{name:"朋克僵尸",hp:38,speed:5.5,size:1.65,dmg:14,score:140,ai:"rush"},mud_crawler:{name:"泥地爬行尸",hp:30,speed:4.9,size:1.35,dmg:10,score:120,ai:"rush",small:!0},killer_doll:{name:"红发鬼娃娃",hp:34,speed:6.2,size:1.25,dmg:15,score:180,ai:"lunge",small:!0},chainsaw_maniac:{name:"电锯狂魔",hp:165,speed:4,size:2.15,dmg:24,score:380,ai:"chainsaw",breaksHedge:!0},killer_clown:{name:"小丑炸弹客",hp:62,speed:3.6,size:1.75,dmg:14,score:220,ai:"lobber",projCol:16708551,fireRate:2.3},pumpkin_head:{name:"无头南瓜人",hp:78,speed:3.8,size:1.85,dmg:16,score:250,ai:"lobber",projCol:16739584,fireRate:2},giant_ant:{name:"巨型红蚁",hp:28,speed:5.8,size:1.3,dmg:10,score:110,ai:"rush",small:!0},gill_man:{name:"黑湖鱼人",hp:82,speed:4.3,size:1.9,dmg:16,score:260,ai:"shooter",projCol:62932,fireRate:1.9},swamp_blob:{name:"沼泽黏液怪",hp:65,speed:3.1,size:1.75,dmg:14,score:200,ai:"splitter",splitsInto:"swamp_blob_mini"},swamp_blob_mini:{name:"小黏液怪",hp:24,speed:4.8,size:1.15,dmg:9,score:75,ai:"rush",small:!0},venus_flytrap:{name:"食人魔花",hp:92,speed:0,size:1.95,dmg:18,score:240,ai:"turret",projCol:8449433,fireRate:1.7},skeleton_pirate:{name:"海盗骷髅",hp:58,speed:4.4,size:1.7,dmg:15,score:210,ai:"shooter",projCol:16317180,fireRate:2.1},toxic_frog:{name:"剧毒巨蛙",hp:64,speed:4.6,size:1.65,dmg:16,score:230,ai:"leaper"},swamp_ghoul:{name:"提灯沼泽鬼",hp:70,speed:3.9,size:1.75,dmg:15,score:220,ai:"shamble"},dracula_vamp:{name:"德古拉伯爵",hp:145,speed:4.4,size:2,dmg:20,score:420,ai:"teleport",projCol:16711765,fireRate:1.65},vamp_bat:{name:"吸血魔蝠",hp:24,speed:6.8,size:1.25,dmg:10,score:110,ai:"rush",small:!0,flying:!0},frankenstein:{name:"科学怪人",hp:210,speed:3,size:2.35,dmg:26,score:460,ai:"stomp"},werewolf:{name:"嗜血狼人",hp:98,speed:6.1,size:1.95,dmg:20,score:310,ai:"lunge"},haunted_armor:{name:"幽灵盔甲",hp:135,speed:3.5,size:2,dmg:19,score:320,ai:"shield",projCol:12616956,fireRate:2.2},mad_scientist:{name:"疯狂科学家",hp:68,speed:4.1,size:1.75,dmg:15,score:240,ai:"lobber",projCol:3800852,fireRate:1.95},bedsheet_ghost:{name:"穿墙白床单鬼",hp:52,speed:4.2,size:1.7,dmg:14,score:230,ai:"ghost",flying:!0},mummy:{name:"诅咒木乃伊",hp:120,speed:3.1,size:1.9,dmg:18,score:280,ai:"mummy"},anubis_guard:{name:"阿努比斯卫士",hp:125,speed:4.2,size:2.05,dmg:18,score:350,ai:"twinbeam",projCol:62932,fireRate:1.85},giant_scorpion:{name:"沙漠巨蝎",hp:74,speed:5.2,size:1.7,dmg:16,score:250,ai:"flank",projCol:4906624,fireRate:2.1},scarab_beetle:{name:"圣甲虫战车",hp:80,speed:5.8,size:1.5,dmg:16,score:240,ai:"charger"},pharaoh_mage:{name:"法老咒术师",hp:135,speed:3.6,size:2,dmg:20,score:390,ai:"shooter",projCol:16436245,fireRate:1.5,burst:3},martian_grunt:{name:"火星射线兵",hp:72,speed:4.7,size:1.75,dmg:16,score:260,ai:"shooter",projCol:16711833,fireRate:1.65},ufo_saucer:{name:"飞碟巡逻舰",hp:115,speed:5.4,size:2.05,dmg:18,score:360,ai:"strafe",projCol:62932,fireRate:1.4,flying:!0},brain_bot:{name:"缸中大脑机甲",hp:96,speed:4.3,size:1.85,dmg:18,score:330,ai:"homing",projCol:16020150,fireRate:2},martian_overlord:{name:"火星母舰霸主 (BOSS)",hp:1150,speed:3.6,size:3.6,dmg:24,score:3e3,ai:"boss",projCol:16711833,fireRate:1.25,boss:!0,flying:!0}},Ha=[{id:"bbq_dad",name:"烤肉老爸 BBQ Dad",bonus:500},{id:"cheerleader",name:"啦啦队长 Cheerleader",bonus:550},{id:"tricycle_baby",name:"三轮车宝宝 Trike Baby",bonus:700},{id:"granny",name:"日光浴奶奶 Granny",bonus:600},{id:"nerd_kid",name:"漫画书呆子 Nerd Kid",bonus:500},{id:"dog_walker",name:"遛狗邻居 Dog Walker",bonus:550},{id:"mailman",name:"邮递员 Mailman",bonus:500},{id:"lifeguard",name:"泳池救生员 Lifeguard",bonus:600},{id:"pizza_guy",name:"披萨小哥 Pizza Guy",bonus:650},{id:"tourist",name:"夏威夷游客 Tourist",bonus:600}],nt=46;function be(n,e,t,i,s="wall",r=!1,o=null){return{x:n,z:e,w:t,d:i,style:s,destructible:r,gateColor:o}}function P(n,e,t,i=0,s=1){return{x:n,z:e,kind:t,rotY:i,scale:s}}const xn=[{id:0,code:"TAPE 01",title:"鬼影郊区 · SUBURBAN NIGHTMARE",subtitle:"午夜草坪大逃亡 · 拯救10位邻居",biome:"suburb",skyColor:1713732,fogColor:2109778,sunColor:16773332,ambientColor:8099528,groundPrimary:"#4ea844",groundRoad:"#434a59",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["lawn_zombie","punk_zombie","mud_crawler","killer_doll","chainsaw_maniac","killer_clown","pumpkin_head","giant_ant"],waveInterval:6.2,maxActiveEnemies:26,roads:[{x:0,z:0,w:8.4,d:88},{x:0,z:10,w:86,d:10},{x:0,z:-18,w:86,d:10}],waterZones:[{x:26,z:-32,w:14,d:10,color:54527,toxic:!1,label:"pool"}],walls:[be(-26,26,16,2.2,"fence"),be(-36,19,2.2,14,"fence"),be(-16,20,2.2,10,"hedge",!0),be(-26,36,12,2.4,"hedge",!0),be(26,26,16,2.2,"house_wall"),be(36,19,2.2,14,"fence"),be(16,28,2.2,10,"gate",!1,"gold"),be(-26,-4,18,2.4,"hedge",!0),be(-14,-10,2.4,12,"hedge",!0),be(-32,-28,16,2.2,"house_wall"),be(-18,-32,2.2,12,"gate",!1,"cyan"),be(14,-4,16,2.2,"fence"),be(38,-28,2.4,16,"hedge",!0),be(22,-4,2.4,10,"hedge",!0),be(-9,26,2.2,8,"hedge",!0),be(9,-6,2.2,8,"hedge",!0)],props:[P(-10.2,33,"suburb_house",0,1.15),P(10.2,33,"suburb_house_mint",Math.PI,1.15),P(-7.8,24,"station_wagon",Math.PI*.5,1.08),P(7.8,26,"station_wagon_red",-Math.PI*.5,1.08),P(-5.6,31,"street_lamp"),P(5.6,31,"street_lamp"),P(-5.6,20,"street_lamp"),P(5.6,20,"street_lamp"),P(-7.5,36.5,"mailbox"),P(7.5,36.5,"fire_hydrant"),P(-10.5,29,"jack_o_lantern"),P(10.5,29.5,"jack_o_lantern"),P(-11.5,20,"suburb_house_coral",0,1.12),P(-9.2,14,"suburb_tree",0,1.15),P(11.5,20,"suburb_house",Math.PI,1.12),P(9.2,14,"suburb_tree",1.2,1.15),P(-9.5,39,"lawn_flamingo"),P(9.5,39,"lawn_flamingo"),P(-11,17,"bbq_grill"),P(11,17,"wood_crate"),P(-28,30,"suburb_house_coral",0,1.1),P(28,30,"suburb_house",Math.PI,1.1),P(-28,17,"suburb_tree",.4,1.15),P(28,17,"station_wagon_green",0,1),P(-22,34,"bbq_grill"),P(22,34,"umbrella_chair"),P(-19,25,"jack_o_lantern"),P(19,25,"mailbox"),P(-38,28,"suburb_tree",1.1,1.1),P(38,28,"suburb_tree",2,1.1),P(-26,-2,"suburb_house_mint",0,1.12),P(26,-2,"suburb_house_coral",Math.PI,1.12),P(-12,2,"station_wagon_red",0,1),P(12,2,"station_wagon",Math.PI,1),P(-7.2,3,"street_lamp"),P(7.2,3,"street_lamp"),P(-7.2,-10,"street_lamp"),P(7.2,-10,"street_lamp"),P(-7.2,-26,"street_lamp"),P(7.2,-26,"street_lamp"),P(-16,-6,"suburb_tree",.6,1.1),P(16,-6,"suburb_tree",1.9,1.1),P(-36,-4,"suburb_house",Math.PI*.5,1.05),P(36,-4,"suburb_house_mint",-Math.PI*.5,1.05),P(18,-32,"umbrella_chair",.3),P(35,-32,"umbrella_chair",-.5),P(26,-24,"bbq_grill"),P(20,-25,"lawn_flamingo"),P(32,-25,"lawn_flamingo"),P(-26,-32,"suburb_house_coral",0,1.12),P(-16,-30,"station_wagon_green",Math.PI*.5),P(-35,-28,"suburb_tree",.8,1.15),P(-12,-32,"jack_o_lantern"),P(12,-32,"jack_o_lantern"),P(-8.5,-36,"fire_hydrant"),P(8.5,-36,"mailbox"),P(-18,-14,"wood_crate"),P(18,-14,"wood_crate")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:-32,z:10},{type:"tricycle_baby",x:18,z:10},{type:"granny",x:26,z:-24},{type:"nerd_kid",x:-26,z:-10},{type:"dog_walker",x:34,z:34},{type:"mailman",x:9,z:25},{type:"lifeguard",x:26,z:-39},{type:"pizza_guy",x:-34,z:-38},{type:"tourist",x:36,z:-12}],pickups:[{kind:"key_gold",x:-34,z:34},{kind:"key_cyan",x:34,z:10},{kind:"weapon_box",weaponId:"soda",x:-10,z:24},{kind:"weapon_box",weaponId:"bat",x:12,z:20},{kind:"weapon_box",weaponId:"frisbee",x:-24,z:0},{kind:"weapon_box",weaponId:"mower",x:28,z:32},{kind:"weapon_box",weaponId:"boombox",x:-28,z:-34},{kind:"medkit",x:0,z:2},{kind:"medkit",x:-36,z:-20},{kind:"medkit",x:36,z:-24},{kind:"ammo",x:-16,z:32},{kind:"ammo",x:24,z:20},{kind:"ammo",x:-16,z:-24},{kind:"ammo",x:16,z:-32}]},{id:1,code:"TAPE 02",title:"鱼人沼泽 · GILL-MAN'S BAYOU",subtitle:"酸绿毒水与木栈道迷宫",biome:"swamp",skyColor:861728,fogColor:1258281,sunColor:12779422,ambientColor:5217658,groundPrimary:"#3c5a32",groundRoad:"#7a5430",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["gill_man","swamp_blob","venus_flytrap","skeleton_pirate","toxic_frog","swamp_ghoul","lawn_zombie","giant_ant"],waveInterval:5.8,maxActiveEnemies:28,roads:[{x:0,z:0,w:10,d:86},{x:0,z:22,w:80,d:8},{x:0,z:-4,w:80,d:8},{x:0,z:-28,w:80,d:8},{x:-30,z:0,w:8,d:68},{x:30,z:0,w:8,d:68}],waterZones:[{x:-15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:-15,z:-16,w:16,d:14,color:4652859,toxic:!0},{x:15,z:-16,w:16,d:14,color:4652859,toxic:!0}],walls:[be(-36,32,12,2.2,"wood_rail"),be(36,32,12,2.2,"wood_rail"),be(-30,14,2.2,10,"hedge",!0),be(30,14,2.2,10,"gate",!1,"gold"),be(-30,-16,2.2,10,"gate",!1,"cyan"),be(30,-16,2.2,10,"hedge",!0),be(-16,32,10,2.2,"hedge",!0),be(16,32,10,2.2,"hedge",!0),be(-14,-36,12,2.2,"wood_rail"),be(14,-36,12,2.2,"wood_rail")],props:[P(-10.2,32,"swamp_shack",.15,1.12),P(10,31,"cypress_tree",0,1.22),P(-9.2,21,"cypress_tree",1.1,1.2),P(10.2,20,"swamp_shack",-Math.PI*.85,1.12),P(-6.2,33,"lantern_post"),P(6.2,33,"lantern_post"),P(-6.2,23,"lantern_post"),P(6.2,23,"lantern_post"),P(-8.5,37,"toxic_barrel"),P(8.5,36.5,"wood_crate"),P(-9.5,27,"sunken_boat",.4),P(9.5,27,"toxic_barrel"),P(-14,15,"cypress_tree",2,1.1),P(14,15,"cypress_tree",.7,1.15),P(-28,30,"cypress_tree",.5,1.2),P(28,30,"cypress_tree",1.7,1.2),P(-34,18,"swamp_shack",Math.PI*.4,1.05),P(34,18,"swamp_shack",-Math.PI*.4,1.05),P(-22,24,"sunken_boat",-.3),P(22,24,"sunken_boat",.6),P(-20,12,"toxic_barrel"),P(20,12,"toxic_barrel"),P(-36,6,"cypress_tree",1.2,1.15),P(36,6,"cypress_tree",2.4,1.15),P(-6.2,8,"lantern_post"),P(6.2,8,"lantern_post"),P(-6.2,-6,"lantern_post"),P(6.2,-6,"lantern_post"),P(-6.2,-22,"lantern_post"),P(6.2,-22,"lantern_post"),P(-15,-2,"cypress_tree",.9,1.2),P(15,-2,"cypress_tree",2.2,1.2),P(-28,-8,"swamp_shack",.2,1.08),P(28,-8,"swamp_shack",-.2,1.08),P(-18,-16,"sunken_boat",.2),P(18,-16,"sunken_boat",-.5),P(-11,-14,"toxic_barrel"),P(11,-14,"toxic_barrel"),P(-34,-24,"cypress_tree",1.4,1.2),P(34,-24,"cypress_tree",.3,1.2),P(-20,-30,"cypress_tree",2.1,1.15),P(20,-30,"cypress_tree",.8,1.15),P(-11,-34,"lantern_post"),P(11,-34,"lantern_post"),P(-14,-36,"wood_crate"),P(14,-36,"toxic_barrel"),P(-30,-36,"swamp_shack",0,1),P(30,-36,"swamp_shack",Math.PI,1)],hostages:[{type:"bbq_dad",x:-9,z:28},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-30,z:22},{type:"granny",x:30,z:22},{type:"nerd_kid",x:-38,z:-4},{type:"dog_walker",x:38,z:-4},{type:"mailman",x:0,z:-4},{type:"lifeguard",x:-34,z:-28},{type:"pizza_guy",x:34,z:-28},{type:"tourist",x:0,z:-28}],pickups:[{kind:"key_gold",x:-38,z:10},{kind:"key_cyan",x:38,z:-16},{kind:"weapon_box",weaponId:"vacuum",x:-8,z:22},{kind:"weapon_box",weaponId:"banana",x:12,z:22},{kind:"weapon_box",weaponId:"candle",x:-30,z:-4},{kind:"weapon_box",weaponId:"toaster",x:30,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-18},{kind:"medkit",x:-20,z:22},{kind:"medkit",x:20,z:-4},{kind:"medkit",x:-20,z:-28},{kind:"ammo",x:0,z:14},{kind:"ammo",x:-30,z:8},{kind:"ammo",x:30,z:-28}]},{id:2,code:"TAPE 03",title:"德古拉古堡 · DRACULA'S CASTLE",subtitle:"红毯大殿·吸血鬼与科学怪人之夜",biome:"castle",skyColor:1445158,fogColor:2101816,sunColor:14202110,ambientColor:8149160,groundPrimary:"#363147",groundRoad:"#8f1d38",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["dracula_vamp","vamp_bat","frankenstein","werewolf","haunted_armor","mad_scientist","bedsheet_ghost","chainsaw_maniac"],waveInterval:5.5,maxActiveEnemies:30,roads:[{x:0,z:0,w:11,d:86},{x:0,z:16,w:82,d:9},{x:0,z:-14,w:82,d:9}],waterZones:[],walls:[be(-14,24,2.4,12,"castle_wall"),be(14,24,2.4,12,"castle_wall"),be(-28,28,16,2.4,"castle_wall"),be(28,28,16,2.4,"castle_wall"),be(-14,0,2.4,16,"castle_wall"),be(14,0,2.4,16,"castle_wall"),be(-28,2,16,2.4,"hedge",!0),be(28,2,16,2.4,"gate",!1,"gold"),be(-28,-26,16,2.4,"gate",!1,"cyan"),be(28,-26,16,2.4,"castle_wall"),be(-14,-28,2.4,12,"castle_wall"),be(14,-28,2.4,12,"castle_wall")],props:[P(-9.5,32,"gothic_arch",Math.PI*.5,1.16),P(9.5,32,"gothic_arch",-Math.PI*.5,1.16),P(-7.2,34,"candelabra",0,1.1),P(7.2,34,"candelabra",0,1.1),P(-7.2,24,"candelabra",0,1.1),P(7.2,24,"candelabra",0,1.1),P(-9.8,24,"bookshelf",Math.PI*.5,1.15),P(9.8,24,"bookshelf",-Math.PI*.5,1.15),P(-9.5,18,"coffin",.25,1.05),P(9.5,18,"alchemy_table",-.2,1.05),P(-12,38,"coffin",0,1),P(12,38,"alchemy_table",0,1),P(-26,30,"bookshelf",0,1.1),P(-34,30,"bookshelf",0,1.1),P(-28,22,"candelabra"),P(26,30,"coffin",.3,1.1),P(34,30,"coffin",-.2,1.1),P(28,22,"candelabra"),P(-22,10,"gothic_arch",0,1.1),P(22,10,"gothic_arch",0,1.1),P(-36,12,"alchemy_table",Math.PI*.5),P(36,12,"alchemy_table",-Math.PI*.5),P(-7.2,12,"candelabra",0,1.1),P(7.2,12,"candelabra",0,1.1),P(-7.2,0,"candelabra",0,1.1),P(7.2,0,"candelabra",0,1.1),P(-7.2,-14,"candelabra",0,1.1),P(7.2,-14,"candelabra",0,1.1),P(-12,4,"gothic_arch",Math.PI*.5,1.08),P(12,4,"gothic_arch",-Math.PI*.5,1.08),P(-12,-10,"gothic_arch",Math.PI*.5,1.08),P(12,-10,"gothic_arch",-Math.PI*.5,1.08),P(-26,-4,"bookshelf",0,1.1),P(26,-4,"coffin",0,1.1),P(-36,-10,"candelabra"),P(36,-10,"candelabra"),P(-24,-26,"gothic_arch",0,1.1),P(24,-26,"gothic_arch",0,1.1),P(-16,-24,"alchemy_table"),P(16,-24,"alchemy_table"),P(-32,-32,"coffin",.4),P(32,-32,"coffin",-.4),P(-10,-32,"candelabra",0,1.15),P(10,-32,"candelabra",0,1.15),P(-15,-36,"bookshelf",0),P(15,-36,"bookshelf",0)],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:25},{type:"tricycle_baby",x:-28,z:16},{type:"granny",x:28,z:16},{type:"nerd_kid",x:-34,z:-4},{type:"dog_walker",x:34,z:-4},{type:"mailman",x:0,z:2},{type:"lifeguard",x:-34,z:-36},{type:"pizza_guy",x:34,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:8},{kind:"key_cyan",x:36,z:-8},{kind:"weapon_box",weaponId:"frisbee",x:-8,z:22},{kind:"weapon_box",weaponId:"candle",x:8,z:22},{kind:"weapon_box",weaponId:"bat",x:-24,z:-4},{kind:"weapon_box",weaponId:"toaster",x:24,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-14},{kind:"medkit",x:-20,z:28},{kind:"medkit",x:20,z:28},{kind:"medkit",x:0,z:-10},{kind:"ammo",x:-34,z:16},{kind:"ammo",x:34,z:16},{kind:"ammo",x:-24,z:-34}]},{id:3,code:"TAPE 04",title:"木乃伊金字塔 · CURSE OF THE PYRAMID",subtitle:"黄金砂岩迷宫·圣甲虫与法老诅咒",biome:"pyramid",skyColor:2824978,fogColor:3876376,sunColor:16765312,ambientColor:13211227,groundPrimary:"#c9974c",groundRoad:"#e3ba76",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["mummy","anubis_guard","giant_scorpion","scarab_beetle","pharaoh_mage","skeleton_pirate","bedsheet_ghost","killer_doll"],waveInterval:5.2,maxActiveEnemies:32,roads:[{x:0,z:0,w:10,d:86},{x:0,z:24,w:80,d:8},{x:0,z:0,w:80,d:8},{x:0,z:-24,w:80,d:8}],waterZones:[],walls:[be(-16,12,16,2.6,"sandstone"),be(16,12,16,2.6,"sandstone"),be(-16,-12,16,2.6,"sandstone"),be(16,-12,16,2.6,"sandstone"),be(-32,12,2.6,14,"hedge",!0),be(32,12,2.6,14,"gate",!1,"gold"),be(-32,-12,2.6,14,"gate",!1,"cyan"),be(32,-12,2.6,14,"hedge",!0),be(-22,34,14,2.6,"sandstone"),be(22,34,14,2.6,"sandstone"),be(-22,-34,14,2.6,"sandstone"),be(22,-34,14,2.6,"sandstone")],props:[P(-9.2,32,"anubis_statue",Math.PI*.5,1.22),P(9.2,32,"anubis_statue",-Math.PI*.5,1.22),P(-7.2,35,"fire_brazier",0,1.1),P(7.2,35,"fire_brazier",0,1.1),P(-7.2,23,"fire_brazier",0,1.1),P(7.2,23,"fire_brazier",0,1.1),P(-9.8,22,"obelisk",0,1.18),P(9.8,22,"obelisk",0,1.18),P(-9.5,17,"treasure_chest",.4,1.05),P(9.5,17,"sarcophagus",-.2,1.05),P(0,26,"scarab_plate",0,1.05),P(-11,39,"treasure_chest",.2),P(11,39,"treasure_chest",-.3),P(-28,30,"sarcophagus",0,1.1),P(28,30,"sarcophagus",0,1.1),P(-22,24,"fire_brazier"),P(22,24,"fire_brazier"),P(-35,22,"anubis_statue",Math.PI*.5,1.1),P(35,22,"anubis_statue",-Math.PI*.5,1.1),P(-28,12,"scarab_plate"),P(28,12,"scarab_plate"),P(-36,4,"obelisk",0,1.1),P(36,4,"obelisk",0,1.1),P(-7.2,10,"fire_brazier",0,1.1),P(7.2,10,"fire_brazier",0,1.1),P(-7.2,-4,"fire_brazier",0,1.1),P(7.2,-4,"fire_brazier",0,1.1),P(-7.2,-18,"fire_brazier",0,1.1),P(7.2,-18,"fire_brazier",0,1.1),P(-12,2,"anubis_statue",Math.PI*.5,1.1),P(12,2,"anubis_statue",-Math.PI*.5,1.1),P(0,-10,"scarab_plate",0,1.1),P(-24,-8,"treasure_chest",.3),P(24,-8,"treasure_chest",-.4),P(-34,-14,"sarcophagus",Math.PI*.5),P(34,-14,"sarcophagus",Math.PI*.5),P(-16,-26,"obelisk",0,1.12),P(16,-26,"obelisk",0,1.12),P(-28,-28,"anubis_statue",0,1.15),P(28,-28,"anubis_statue",0,1.15),P(-10,-33,"fire_brazier",0,1.15),P(10,-33,"fire_brazier",0,1.15),P(-20,-35,"treasure_chest",.5),P(20,-35,"treasure_chest",-.5),P(-34,-34,"sarcophagus",0),P(34,-34,"sarcophagus",0)],hostages:[{type:"bbq_dad",x:-9,z:30},{type:"cheerleader",x:9,z:26},{type:"tricycle_baby",x:-36,z:12},{type:"granny",x:36,z:12},{type:"nerd_kid",x:-18,z:0},{type:"dog_walker",x:18,z:0},{type:"mailman",x:0,z:24},{type:"lifeguard",x:-36,z:-36},{type:"pizza_guy",x:36,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:0},{kind:"key_cyan",x:36,z:0},{kind:"weapon_box",weaponId:"mower",x:-10,z:24},{kind:"weapon_box",weaponId:"vacuum",x:10,z:24},{kind:"weapon_box",weaponId:"soda",x:-24,z:24},{kind:"weapon_box",weaponId:"toaster",x:24,z:-24},{kind:"weapon_box",weaponId:"boombox",x:0,z:0},{kind:"medkit",x:-16,z:24},{kind:"medkit",x:16,z:-24},{kind:"medkit",x:0,z:-8},{kind:"ammo",x:-24,z:-24},{kind:"ammo",x:24,z:24}]},{id:4,code:"TAPE 05",title:"51区露天影院 · AREA 51 FINALE",subtitle:"外星飞碟坠毁·最终火星霸主决战！",biome:"area51",skyColor:724772,fogColor:1317690,sunColor:8454122,ambientColor:6124216,groundPrimary:"#2a3045",groundRoad:"#1b2030",spawn:{x:0,z:37},portal:{x:0,z:-38},hasBoss:!0,bossSpawn:{x:0,z:-16},roster:["martian_grunt","ufo_saucer","brain_bot","mad_scientist","chainsaw_maniac","dracula_vamp","anubis_guard","frankenstein"],waveInterval:5,maxActiveEnemies:32,roads:[{x:0,z:0,w:14,d:86},{x:0,z:16,w:84,d:10},{x:0,z:-16,w:84,d:16}],waterZones:[],walls:[be(-24,28,16,2.4,"lab_wall"),be(24,28,16,2.4,"lab_wall"),be(-34,10,2.4,14,"gate",!1,"gold"),be(34,10,2.4,14,"gate",!1,"cyan"),be(-22,4,14,2.4,"hedge",!0),be(22,4,14,2.4,"hedge",!0),be(-34,-28,12,2.4,"lab_wall"),be(34,-28,12,2.4,"lab_wall")],props:[P(-9.4,32,"retro_car",.15,1.12),P(9.4,32,"retro_car_cyan",-.15,1.12),P(-9.6,22,"crashed_ufo",.25,.92),P(9.6,22,"retro_car_yellow",-.1,1.12),P(-7.5,35,"tesla_coil",0,1),P(7.5,35,"tesla_coil",0,1),P(-7.5,25,"hazard_barrier",0,1),P(7.5,25,"hazard_barrier",0,1),P(-13,39,"snack_booth",.2,1),P(13,39,"snack_booth",-.2,1),P(-9,14,"tesla_coil",0,1.15),P(9,14,"tesla_coil",0,1.15),P(-26,28,"crashed_ufo",.4,1.05),P(26,28,"crashed_ufo",-.4,1.05),P(-28,16,"retro_car_cyan",0,1.05),P(-20,16,"retro_car_yellow",0,1.05),P(20,16,"retro_car",0,1.05),P(28,16,"retro_car_cyan",0,1.05),P(-36,24,"tesla_coil"),P(36,24,"tesla_coil"),P(-26,-2,"drive_in_screen",.2,1.05),P(26,-2,"drive_in_screen",-.2,1.05),P(-10,2,"hazard_barrier"),P(10,2,"hazard_barrier"),P(-16,-10,"retro_car_yellow",Math.PI*.1),P(16,-10,"retro_car",-Math.PI*.1),P(-34,-14,"tesla_coil",0,1.1),P(34,-14,"tesla_coil",0,1.1),P(0,-26,"drive_in_screen",0,1.18),P(-18,-26,"crashed_ufo",.2,1.05),P(18,-26,"crashed_ufo",-.3,1.05),P(-10,-34,"tesla_coil",0,1.12),P(10,-34,"tesla_coil",0,1.12),P(-28,-34,"snack_booth",0),P(28,-34,"snack_booth",0),P(-36,-26,"retro_car_cyan",.4),P(36,-26,"retro_car_yellow",-.4),P(-12,-18,"hazard_barrier"),P(12,-18,"hazard_barrier")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-38,z:16},{type:"granny",x:38,z:16},{type:"nerd_kid",x:-20,z:14},{type:"dog_walker",x:20,z:14},{type:"mailman",x:-38,z:-18},{type:"lifeguard",x:38,z:-18},{type:"pizza_guy",x:-26,z:-36},{type:"tourist",x:26,z:-36}],pickups:[{kind:"key_gold",x:-16,z:32},{kind:"key_cyan",x:16,z:32},{kind:"weapon_box",weaponId:"toaster",x:-10,z:26},{kind:"weapon_box",weaponId:"candle",x:10,z:26},{kind:"weapon_box",weaponId:"mower",x:-28,z:0},{kind:"weapon_box",weaponId:"frisbee",x:28,z:0},{kind:"weapon_box",weaponId:"boombox",x:0,z:4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-28},{kind:"medkit",x:-18,z:-16},{kind:"medkit",x:18,z:-16},{kind:"medkit",x:0,z:20},{kind:"ammo",x:-14,z:-2},{kind:"ammo",x:14,z:-2}]}],vn=0,pn=1,re=2,ae=3,Zr=new On({vertexColors:!0}),Kr=new Kh({vertexColors:!0,specular:10132122,shininess:70}),Jr=new tt({vertexColors:!0,toneMapped:!1}),tx=[1,.8,.62,.44],nx=[{dir:[1,0,0],shade:.93,corners:[{p:[1,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[1,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[1,1,0],u1:[0,1,0],u2:[0,0,-1]},{p:[1,1,1],u1:[0,1,0],u2:[0,0,1]}]},{dir:[-1,0,0],shade:.81,corners:[{p:[0,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[0,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[0,1,1],u1:[0,1,0],u2:[0,0,1]},{p:[0,1,0],u1:[0,1,0],u2:[0,0,-1]}]},{dir:[0,1,0],shade:1.07,corners:[{p:[0,1,1],u1:[-1,0,0],u2:[0,0,1]},{p:[1,1,1],u1:[1,0,0],u2:[0,0,1]},{p:[1,1,0],u1:[1,0,0],u2:[0,0,-1]},{p:[0,1,0],u1:[-1,0,0],u2:[0,0,-1]}]},{dir:[0,-1,0],shade:.56,corners:[{p:[0,0,0],u1:[-1,0,0],u2:[0,0,-1]},{p:[1,0,0],u1:[1,0,0],u2:[0,0,-1]},{p:[1,0,1],u1:[1,0,0],u2:[0,0,1]},{p:[0,0,1],u1:[-1,0,0],u2:[0,0,1]}]},{dir:[0,0,1],shade:.96,corners:[{p:[0,0,1],u1:[-1,0,0],u2:[0,-1,0]},{p:[1,0,1],u1:[1,0,0],u2:[0,-1,0]},{p:[1,1,1],u1:[1,0,0],u2:[0,1,0]},{p:[0,1,1],u1:[-1,0,0],u2:[0,1,0]}]},{dir:[0,0,-1],shade:.75,corners:[{p:[1,0,0],u1:[1,0,0],u2:[0,-1,0]},{p:[0,0,0],u1:[-1,0,0],u2:[0,-1,0]},{p:[0,1,0],u1:[-1,0,0],u2:[0,1,0]},{p:[1,1,0],u1:[1,0,0],u2:[0,1,0]}]}];function Fo(n,e,t,i=0){let s=n*374761393+e*668265263+t*2147483647+i*1597334677|0;return s=(s^s>>>13)*1274126177,s=s^s>>>16,(s>>>0)/4294967295}class Ce{constructor(e,t,i,s=.08){this.nx=e|0,this.ny=t|0,this.nz=i|0,this.voxelSize=s,this.strideY=this.nx,this.strideZ=this.nx*this.ny;const r=this.nx*this.ny*this.nz;this.colors=new Uint32Array(r),this.mats=new Uint8Array(r)}_idx(e,t,i){return e+t*this.strideY+i*this.strideZ}inBounds(e,t,i){return e>=0&&e<this.nx&&t>=0&&t<this.ny&&i>=0&&i<this.nz}set(e,t,i,s,r=pn){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const o=e+t*this.strideY+i*this.strideZ;this.colors[o]=s>>>0,this.mats[o]=r}fillSphere(e,t,i,s,r,o=pn){const a=s*s,l=Math.floor(e-s),c=Math.ceil(e+s),f=Math.floor(t-s),u=Math.ceil(t+s),h=Math.floor(i-s),d=Math.ceil(i+s);for(let g=h;g<=d;g++)for(let _=f;_<=u;_++)for(let m=l;m<=c;m++){const p=m-e,b=_-t,E=g-i;p*p+b*b+E*E<=a&&this.set(m,_,g,r,o)}}fillCylinderY(e,t,i,s,r,o,a=pn){const l=i*i,c=Math.floor(e-i),f=Math.ceil(e+i),u=Math.floor(t-i),h=Math.ceil(t+i),d=Math.round(Math.min(s,r)),g=Math.round(Math.max(s,r));for(let _=u;_<=h;_++)for(let m=c;m<=f;m++){const p=m-e,b=_-t;if(p*p+b*b<=l)for(let E=d;E<=g;E++)this.set(m,E,_,o,a)}}clear(e,t,i){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const s=e+t*this.strideY+i*this.strideZ;this.mats[s]=vn}getMat(e,t,i){return e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz?vn:this.mats[e+t*this.strideY+i*this.strideZ]}fillBox(e,t,i,s,r,o,a,l=pn){const c=Math.max(0,Math.floor(Math.min(e,s))),f=Math.min(this.nx-1,Math.floor(Math.max(e,s))),u=Math.max(0,Math.floor(Math.min(t,r))),h=Math.min(this.ny-1,Math.floor(Math.max(t,r))),d=Math.max(0,Math.floor(Math.min(i,o))),g=Math.min(this.nz-1,Math.floor(Math.max(i,o))),_=a>>>0;for(let m=d;m<=g;m++){const p=m*this.strideZ;for(let b=u;b<=h;b++){const E=p+b*this.strideY;for(let y=c;y<=f;y++)this.colors[E+y]=_,this.mats[E+y]=l}}}carveBox(e,t,i,s,r,o){const a=Math.max(0,Math.floor(Math.min(e,s))),l=Math.min(this.nx-1,Math.floor(Math.max(e,s))),c=Math.max(0,Math.floor(Math.min(t,r))),f=Math.min(this.ny-1,Math.floor(Math.max(t,r))),u=Math.max(0,Math.floor(Math.min(i,o))),h=Math.min(this.nz-1,Math.floor(Math.max(i,o)));for(let d=u;d<=h;d++){const g=d*this.strideZ;for(let _=c;_<=f;_++){const m=g+_*this.strideY;for(let p=a;p<=l;p++)this.mats[m+p]=vn}}}fillEllipsoid(e,t,i,s,r,o,a,l=pn){const c=Math.max(0,Math.floor(e-s)),f=Math.min(this.nx-1,Math.ceil(e+s)),u=Math.max(0,Math.floor(t-r)),h=Math.min(this.ny-1,Math.ceil(t+r)),d=Math.max(0,Math.floor(i-o)),g=Math.min(this.nz-1,Math.ceil(i+o)),_=1/Math.max(.001,s),m=1/Math.max(.001,r),p=1/Math.max(.001,o),b=a>>>0;for(let E=d;E<=g;E++){const y=(E-i)*p,I=y*y,R=E*this.strideZ;for(let C=u;C<=h;C++){const D=(C-t)*m,T=D*D+I;if(T>1)continue;const M=R+C*this.strideY;for(let v=c;v<=f;v++){const L=(v-e)*_;L*L+T<=1&&(this.colors[M+v]=b,this.mats[M+v]=l)}}}}fillCylinder(e,t,i,s,r,o,a,l=pn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(0,Math.floor(e-r)),h=Math.min(this.nx-1,Math.ceil(e+r)),d=Math.max(0,Math.floor(s-o)),g=Math.min(this.nz-1,Math.ceil(s+o)),_=1/Math.max(.001,r),m=1/Math.max(.001,o),p=a>>>0;for(let b=d;b<=g;b++){const E=(b-s)*m,y=E*E;if(y>1)continue;const I=b*this.strideZ;for(let R=u;R<=h;R++){const C=(R-e)*_;if(C*C+y<=1)for(let D=c;D<=f;D++){const T=I+D*this.strideY+R;this.colors[T]=p,this.mats[T]=l}}}}fillCone(e,t,i,s,r,o,a,l=pn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(1,f-c),h=a>>>0;for(let d=c;d<=f;d++){const g=(d-c)/u,_=r+(o-r)*g;if(_<=.1)continue;const m=_*_,p=Math.max(0,Math.floor(e-_)),b=Math.min(this.nx-1,Math.ceil(e+_)),E=Math.max(0,Math.floor(s-_)),y=Math.min(this.nz-1,Math.ceil(s+_));for(let I=E;I<=y;I++){const R=I-s,C=I*this.strideZ+d*this.strideY;for(let D=p;D<=b;D++){const T=D-e;T*T+R*R<=m&&(this.colors[C+D]=h,this.mats[C+D]=l)}}}}fillLine(e,t,i,s,r,o,a,l,c=pn){const f=Math.hypot(s-e,r-t,o-i),u=Math.max(1,Math.ceil(f*2));for(let h=0;h<=u;h++){const d=h/u,g=e+(s-e)*d,_=t+(r-t)*d,m=i+(o-i)*d;a<=.6?this.set(g,_,m,l,c):this.fillEllipsoid(g,_,m,a,a,a,l,c)}}mirrorX(){const e=Math.floor(this.nx/2);for(let t=0;t<this.nz;t++){const i=t*this.strideZ;for(let s=0;s<this.ny;s++){const r=i+s*this.strideY;for(let o=0;o<e;o++){const a=this.nx-1-o;this.colors[r+a]=this.colors[r+o],this.mats[r+a]=this.mats[r+o]}}}}paintStrata(e,t=3,i=1.6,s=17){const r=e.length;for(let o=0;o<this.nz;o++){const a=o*this.strideZ;for(let l=0;l<this.ny;l++){const c=a+l*this.strideY;for(let f=0;f<this.nx;f++){const u=c+f;if(this.mats[u]!==pn)continue;const h=Math.sin(f*.24+s)*i+Math.cos(o*.29-s*.7)*i*.8,d=(Fo(f,l,o,s)-.5)*.65,_=(Math.floor((l+h+d)/t)%r+r)%r;this.colors[u]=e[_]>>>0}}}}bevelEdges(e=.75,t=99,i=1){const s=[];for(let r=0;r<this.nz;r++)for(let o=i;o<this.ny;o++)for(let a=0;a<this.nx;a++){if(this.getMat(a,o,r)===vn)continue;let l=0;this.getMat(a+1,o,r)||l++,this.getMat(a-1,o,r)||l++,this.getMat(a,o+1,r)||l++,this.getMat(a,o-1,r)||l++,this.getMat(a,o,r+1)||l++,this.getMat(a,o,r-1)||l++,l>=3&&Fo(a,o,r,t)<e&&s.push(this._idx(a,o,r))}for(let r=0;r<s.length;r++)this.mats[s[r]]=vn}compileGeometries(e={}){const{pivot:t=[this.nx*.5,0,this.nz*.5],emissiveBoost:i=1.68,jitterAmp:s=.045,aoStrength:r=1}=e,o={[pn]:{pos:[],nrm:[],col:[],idx:[],v:0},[re]:{pos:[],nrm:[],col:[],idx:[],v:0},[ae]:{pos:[],nrm:[],col:[],idx:[],v:0}},a=this.voxelSize,l=t[0],c=t[1],f=t[2],u=new Ve,h=[1,1,1,1];for(let g=0;g<this.nz;g++){const _=g*this.strideZ;for(let m=0;m<this.ny;m++){const p=_+m*this.strideY;for(let b=0;b<this.nx;b++){const E=p+b,y=this.mats[E];if(y===vn)continue;const I=o[y],R=y===ae;u.setHex(this.colors[E]);const C=u.r,D=u.g,T=u.b,M=R?1:1-s+Fo(b,m,g,41)*s*2;for(let v=0;v<6;v++){const L=nx[v],O=L.dir[0],X=L.dir[1],Y=L.dir[2],W=b+O,Z=m+X,H=g+Y;if(this.getMat(W,Z,H)!==vn)continue;const ne=R?i:L.shade*M,oe=L.corners;for(let Se=0;Se<4;Se++){const Re=oe[Se];let $=1;if(!R&&r>0){const le=Re.u1,se=Re.u2,we=this.getMat(W+le[0],Z+le[1],H+le[2])!==vn?1:0,Xe=this.getMat(W+se[0],Z+se[1],H+se[2])!==vn?1:0,Ie=this.getMat(W+le[0]+se[0],Z+le[1]+se[1],H+le[2]+se[2])!==vn?1:0,ft=we&&Xe?3:we+Xe+Ie;$=1-(1-tx[ft])*r}h[Se]=$,I.pos.push((b+Re.p[0]-l)*a,(m+Re.p[1]-c)*a,(g+Re.p[2]-f)*a),I.nrm.push(O,X,Y);const ee=ne*$;I.col.push(C*ee,D*ee,T*ee)}const fe=I.v;h[0]+h[2]>h[1]+h[3]?I.idx.push(fe,fe+1,fe+2,fe,fe+2,fe+3):I.idx.push(fe+1,fe+2,fe+3,fe+1,fe+3,fe),I.v+=4}}}}const d=g=>{if(g.v===0)return null;const _=new Yt;return _.setAttribute("position",new ct(g.pos,3)),_.setAttribute("normal",new ct(g.nrm,3)),_.setAttribute("color",new ct(g.col,3)),_.setIndex(g.idx),_.computeBoundingSphere(),_};return{matte:d(o[pn]),metal:d(o[re]),emissive:d(o[ae])}}compileGroup(e={}){const t=this.compileGeometries(e);return ix(t,e)}}function ix(n,e={}){const{castShadow:t=!0,receiveShadow:i=!0}=e,s=new Xt;let r=null;if(n.matte){const o=new ge(n.matte,Zr);o.castShadow=t,o.receiveShadow=i,s.add(o),r=o}if(n.metal){const o=new ge(n.metal,Kr);o.castShadow=t,o.receiveShadow=i,s.add(o),r||(r=o)}if(n.emissive){const o=new ge(n.emissive,Jr);o.castShadow=!1,o.receiveShadow=!1,s.add(o)}return s.userData.solidMesh=r,s}const zo=new Map,Oo=new Map;function Ze(n,e={}){const t=n.compileGeometries({centerXZ:!0,minYZero:!0,...e}),i=new Xt;if(t.matte){const s=new ge(t.matte,Zr);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.metal){const s=new ge(t.metal,Kr);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.emissive){const s=new ge(t.emissive,Jr);i.add(s)}return i}function sx(n,e){return zo.has(n)||zo.set(n,e()),zo.get(n).clone()}function ko(n,e,t,i,s,r){const o=new Ce(30,26,24,.22);o.fillBox(1,0,2,28,1,21,6583435),o.fillBox(2,2,3,27,2,20,9741240);for(let l=3;l<=14;l++){const c=l%2===0?n:e;o.fillBox(2,l,3,27,l,20,c)}for(const[l,c]of[[2,3],[27,3],[2,20],[27,20]])o.fillBox(l,3,c,l,14,c,16777215);o.fillBox(8,0,21,18,1,23,7893356),o.fillBox(11,0,23,15,0,23,14078929),o.fillBox(8,2,23,8,8,23,16777215),o.fillBox(18,2,23,18,8,23,16777215),o.fillBox(8,4,21,10,4,23,16777215),o.fillBox(16,4,21,18,4,23,16777215);for(let l=7;l<=19;l++){const c=l%2===0?r:16777215;o.fillBox(l,9,21,l,9,22,c),o.fillBox(l,8,23,l,8,23,c)}o.fillBox(11,2,20,15,8,20,16777215),o.fillBox(12,2,20,14,7,20,r),o.set(14,5,21,16436245,re),o.set(16,7,21,16769333,ae),o.fillBox(20,2,20,26,8,20,14870768);for(let l=3;l<=7;l+=2)o.fillBox(20,l,20,26,l,20,9741240);o.fillBox(21,7,20,25,7,20,16707722,ae);const a=(l,c,f)=>{o.fillBox(l-1,c,f,l-1,c+3,f,s),o.fillBox(l+4,c,f,l+4,c+3,f,s),o.fillBox(l,c,f,l+3,c+3,f,16777215),o.fillBox(l,c+1,f,l+3,c+2,f,16772984,ae),o.fillBox(l+1,c,f,l+2,c+3,f,16772984,ae),o.set(l+1,c+1,f,16777215),o.fillBox(l-1,c-1,f+1,l+4,c-1,f+1,16777215)};a(4,4,20),a(4,10,20),a(12,10,20),a(21,10,20);for(const l of[7,14])o.fillBox(2,5,l,2,8,l+3,16772984,ae),o.fillBox(27,5,l,27,8,l+3,16772984,ae);for(let l=0;l<=9;l++){const c=14+l,f=1+l,u=22-l;if(f>u)break;const h=l%2===0?t:i;o.fillBox(1,c,f,28,c,u,h),l>0&&l<9&&(o.fillBox(2,c,f+1,2,c,u-1,n),o.fillBox(27,c,f+1,27,c,u-1,n))}return o.fillBox(1,23,11,28,23,12,16317180),o.fillBox(22,16,6,25,25,9,10033947),o.fillBox(21,25,5,26,25,10,8330525),o.clear(23,25,7),o.clear(24,25,8),Ze(o)}function Go(n,e){const t=new Ce(24,12,12,.18);for(const[i,s]of[[4,1],[4,10],[18,1],[18,10]])t.fillBox(i-1,0,s,i+1,2,s,1579035),t.set(i,1,s,14870768,re);return t.fillBox(1,2,1,22,2,10,3359061,re),t.fillBox(0,2,1,1,3,10,14870768,re),t.fillBox(22,2,1,23,3,10,14870768,re),t.fillBox(1,3,1,22,6,10,n),t.fillBox(4,3,1,20,5,1,9584654),t.fillBox(4,3,10,20,5,10,9584654),t.fillBox(4,5,1,20,5,1,14251782),t.fillBox(4,5,10,20,5,10,14251782),t.fillBox(7,7,2,20,10,9,959977,re),t.fillBox(7,7,2,7,10,2,n),t.fillBox(7,7,9,7,10,9,n),t.fillBox(13,7,2,13,10,2,n),t.fillBox(13,7,9,13,10,9,n),t.fillBox(20,7,2,20,10,9,n),t.fillBox(6,10,2,20,10,9,e),t.fillBox(9,11,3,18,11,3,13358561,re),t.fillBox(9,11,8,18,11,8,13358561,re),t.fillBox(1,4,2,1,5,3,16707722,ae),t.fillBox(1,4,8,1,5,9,16707722,ae),t.fillBox(22,4,2,22,5,3,16711748,ae),t.fillBox(22,4,8,22,5,9,16711748,ae),Ze(t)}function rx(){const n=new Ce(10,28,10,.16);return n.fillBox(3,0,3,6,2,6,1976635,re),n.fillBox(4,3,4,5,22,5,988970,re),n.fillBox(2,22,2,7,22,7,1976635,re),n.fillBox(3,23,3,6,25,6,16774064,ae),n.fillBox(2,26,2,7,26,7,988970,re),n.fillBox(4,27,4,5,27,5,16436245,re),Ze(n)}function ox(){const n=new Ce(18,24,18,.18);return n.fillBox(7,0,7,10,1,10,6044193),n.fillBox(8,2,8,9,10,9,7029795),n.fillBox(6,8,8,11,9,9,7029795),n.fillSphere(9,14,9,6.2,2980395),n.fillSphere(6,13,8,4.2,3710004),n.fillSphere(12,13,10,4.2,2451748),n.fillSphere(9,18,9,4.6,5030981),n.fillSphere(8,20,8,2.8,7528549),Ze(n)}function ax(){const n=new Ce(12,12,12,.14);return n.fillBox(3,0,3,3,5,3,9741240,re),n.fillBox(8,0,3,8,5,3,9741240,re),n.fillBox(5,0,8,6,5,8,9741240,re),n.fillCylinderY(5.5,5.5,4.2,5,8,14427686,re),n.fillCylinderY(5.5,5.5,3.2,8,8,16733440,ae),n.fillBox(4,9,5,7,9,6,8138002),Ze(n)}function lx(){const n=new Ce(16,18,16,.16);n.fillBox(2,1,8,13,2,13,16777215),n.fillBox(2,2,9,13,2,12,3718648),n.fillBox(2,3,8,4,6,13,959977),n.fillBox(7,0,6,8,14,7,14870768,re);for(let e=1;e<=14;e++)for(let t=1;t<=14;t++){const i=Math.hypot(e-7.5,t-6.5);if(i<=6.5){const s=15-Math.floor(i*.45),r=Math.atan2(t-6.5,e-7.5),o=Math.floor((r+Math.PI)/(Math.PI/4))%2===0;n.set(e,s,t,o?16711790:16777215)}}return Ze(n)}function cx(){const n=new Ce(9,9,9,.14);return n.fillSphere(4,4,4,3.6,16739584),n.fillBox(4,7,4,4,8,4,2278750),n.set(2,5,7,16769333,ae),n.set(6,5,7,16769333,ae),n.fillBox(2,2,7,6,3,7,16769333,ae),n.set(4,3,7,16739584),Ze(n)}function fx(){const n=new Ce(8,11,8,.13);return n.fillBox(2,0,2,5,1,5,10033947,re),n.fillBox(2,2,2,5,7,5,15680580,re),n.fillBox(1,5,3,6,6,4,16436245,re),n.fillBox(2,8,2,5,9,5,14427686,re),n.fillBox(3,10,3,4,10,4,16436245,re),Ze(n)}function ux(){const n=new Ce(8,13,10,.13);return n.fillBox(3,0,4,4,8,5,7877903),n.fillBox(2,9,2,5,12,8,2450411,re),n.fillBox(6,10,5,6,12,6,15680580),Ze(n)}function hx(){const n=new Ce(8,12,8,.12);return n.fillBox(4,0,4,4,5,4,13358561,re),n.fillBox(2,5,3,6,7,5,16731558),n.fillBox(5,8,4,6,11,4,16731558),n.set(7,10,4,1120295),Ze(n)}function zc(){const n=new Ce(10,10,10,.16);n.fillBox(0,0,0,9,9,9,10576391),n.fillBox(1,1,0,8,8,9,13273604),n.fillBox(0,1,1,9,8,8,13273604);for(let e=1;e<=8;e++)n.set(e,e,0,7877903),n.set(e,e,9,7877903),n.set(0,e,e,7877903),n.set(9,e,e,7877903);return Ze(n)}function dx(){const n=new Ce(20,32,20,.19);n.fillCylinderY(10,10,5.2,0,2,4140574),n.fillCylinderY(10,10,3.6,3,6,5126436),n.fillBox(5,0,9,14,2,10,3811352),n.fillBox(9,0,5,10,2,14,3811352);for(let e=6;e<=20;e++){const t=Math.round(Math.sin(e*.35)*1.4),i=Math.round(Math.cos(e*.3)*1.2);n.fillBox(9+t,e,9+i,11+t,e,11+i,e%2===0?5389350:4337437)}n.fillBox(4,18,9,15,19,10,4337437),n.fillBox(9,19,4,10,20,15,4337437),n.fillSphere(10,24,10,6.8,1985835),n.fillSphere(6,22,8,4.6,2778680),n.fillSphere(14,22,12,4.6,2184238),n.fillSphere(10,27,10,4.5,3833156);for(const[e,t,i]of[[4,8,9],[15,9,10],[8,4,8],[11,15,11],[6,13,7],[13,6,8]])for(let s=0;s<i;s++)n.set(e,20-s,t,s%2===0?8694156:5405039);return Ze(n)}function px(){const n=new Ce(26,22,20,.22);for(const[e,t]of[[2,2],[23,2],[2,17],[23,17],[12,17]])n.fillBox(e,0,t,e+1,3,t+1,3876373);n.fillBox(1,3,1,24,3,18,7031339);for(let e=4;e<=13;e++)n.fillBox(3,e,2,22,e,13,e%2===0?6045736:5059615);n.fillBox(5,7,13,8,10,13,16758531,ae),n.fillBox(17,7,13,20,10,13,16758531,ae),n.fillBox(11,4,13,14,10,13,3350545),n.set(16,10,15,16769333,ae);for(let e=1;e<=17;e++){const t=14+Math.floor((17-e)*.35);for(let i=1;i<=24;i++){const s=i%2===0?6583435:4674921;n.fillBox(i,t,e,i,t+1,e,s,re)}}return n.fillBox(6,17,6,10,18,9,10105874),n.fillBox(16,16,10,19,17,13,8138002),Ze(n)}function mx(){const n=new Ce(10,22,10,.16);return n.fillBox(4,0,4,5,19,5,4862750),n.fillBox(4,18,4,8,19,5,4862750),n.fillBox(7,14,4,8,17,5,16760331,ae),n.fillBox(7,17,4,8,17,5,1976635,re),n.fillBox(7,13,4,8,13,5,1976635,re),Ze(n)}function gx(){const n=new Ce(20,7,10,.16);return n.fillBox(2,0,2,17,1,7,6044193),n.fillBox(1,1,1,18,4,2,7883818),n.fillBox(1,1,7,18,4,8,7883818),n.fillBox(1,1,2,2,4,7,7029795),n.fillBox(17,1,2,18,4,7,7029795),n.fillBox(7,2,2,8,2,7,9198130),n.fillBox(12,2,2,13,2,7,9198130),Ze(n)}function xx(){const n=new Ce(10,14,10,.15);return n.fillCylinderY(4.5,4.5,3.8,0,11,1976635,re),n.fillCylinderY(4.5,4.5,4.1,3,4,16436245,re),n.fillCylinderY(4.5,4.5,4.1,8,9,16436245,re),n.fillCylinderY(4.5,4.5,3.2,12,12,3800852,ae),n.fillBox(4,5,8,5,11,8,3800852,ae),Ze(n)}function _x(){const n=new Ce(22,30,12,.2);n.fillBox(1,0,2,6,20,9,3879765),n.fillBox(15,0,2,20,20,9,3879765),n.fillBox(0,0,1,7,2,10,5392499),n.fillBox(14,0,1,21,2,10,5392499),n.fillBox(0,18,1,7,19,10,6576522),n.fillBox(14,18,1,21,19,10,6576522);for(let e=0;e<=7;e++){const t=20+e;n.fillBox(1,t,2,6+e,t,9,4734822),n.fillBox(15-e,t,2,20,t,9,4734822)}n.fillBox(1,27,2,20,29,9,3353418);for(const e of[2,18])n.fillBox(e,28,8,e+2,29,11,6583435),n.set(e+1,29,11,16711748,ae);for(const e of[3,17])n.fillBox(e,7,10,e+1,17,10,10033947),n.fillBox(e,15,10,e+1,16,10,16436245,re);return Ze(n)}function vx(){const n=new Ce(13,24,13,.15);n.fillBox(4,0,4,8,1,8,3359061,re),n.fillBox(6,2,6,6,18,6,4674921,re),n.fillBox(2,16,6,10,16,6,4674921,re),n.fillBox(6,16,2,6,16,10,4674921,re);for(const[e,t,i]of[[2,6,19],[10,6,19],[6,2,19],[6,10,19],[6,6,21]])n.fillBox(e,17,t,e,i,t,16708551),n.set(e,i+1,t,16752128,ae),n.set(e,i+2,t,16769333,ae);return Ze(n)}function Mx(){const n=new Ce(12,9,22,.16);return n.fillBox(3,0,1,8,5,20,4528643),n.fillBox(1,0,5,10,5,14,4528643),n.fillBox(2,5,5,9,5,14,10033947),n.fillBox(4,6,2,10,7,19,7421714),n.fillBox(6,8,6,7,8,15,16436245,re),n.fillBox(5,8,9,8,8,10,16436245,re),Ze(n)}function yx(){const n=new Ce(18,22,8,.17);n.fillBox(0,0,0,17,21,7,4528643);const e=[14427686,2450411,1483594,9647082,14251782,561586];for(const t of[2,7,12,17]){n.fillBox(1,t,1,16,t+3,7,1841431);for(let i=1;i<=16;i++){const s=e[(i*7+t)%e.length],r=2+(i+t)%2;n.fillBox(i,t,3,i,t+r,7,s)}}return Ze(n)}function Sx(){const n=new Ce(16,14,10,.16);return n.fillBox(1,0,1,2,6,2,4528643),n.fillBox(13,0,1,14,6,2,4528643),n.fillBox(1,0,7,2,6,8,4528643),n.fillBox(13,0,7,14,6,8,4528643),n.fillBox(0,6,0,15,7,9,7421714),n.fillBox(3,8,3,5,10,5,3800852,ae),n.fillBox(4,11,4,4,12,4,14870768,re),n.fillBox(9,8,4,11,11,6,16711833,ae),n.fillBox(12,8,2,13,10,3,62932,ae),Ze(n)}function bx(){const n=new Ce(16,30,16,.19);return n.fillBox(1,0,1,14,3,14,12749636),n.fillBox(2,4,2,13,6,13,14263385),n.fillBox(2,5,2,13,5,13,959908),n.fillBox(4,7,5,11,20,10,1579035,re),n.fillBox(4,7,5,11,11,11,16436245,re),n.fillBox(3,18,4,12,20,11,16436245,re),n.fillBox(5,19,11,10,19,11,62932,ae),n.fillBox(5,21,5,10,25,11,1579035,re),n.fillBox(6,21,11,9,23,14,1579035,re),n.fillBox(5,26,6,6,29,7,1579035,re),n.fillBox(9,26,6,10,29,7,1579035,re),n.set(6,23,11,62932,ae),n.set(9,23,11,62932,ae),n.fillBox(12,7,10,13,24,11,16436245,re),Ze(n)}function Ex(){const n=new Ce(12,30,12,.18);n.fillBox(1,0,1,10,3,10,12091452),n.fillBox(2,4,2,9,14,9,13935449),n.fillBox(3,15,3,8,24,8,14463080);for(let e=7;e<=21;e+=4)n.fillBox(5,e,2,6,e+1,9,62932,ae);return n.fillBox(3,25,3,8,26,8,16436245,re),n.fillBox(4,27,4,7,28,7,16436245,re),n.fillBox(5,29,5,6,29,6,16769333,ae),Ze(n)}function wx(){const n=new Ce(12,16,12,.16);return n.fillBox(3,0,3,8,2,8,9584654,re),n.fillBox(4,3,4,7,8,7,11817737,re),n.fillBox(2,9,2,9,11,9,14251782,re),n.fillBox(3,11,3,8,12,8,16733440,ae),n.fillBox(4,13,4,7,14,7,16758531,ae),n.fillBox(5,15,5,6,15,6,16774064,ae),Ze(n)}function Tx(){const n=new Ce(14,11,10,.15);return n.fillBox(1,0,1,12,5,8,7877903),n.fillBox(1,0,1,2,5,8,16436245,re),n.fillBox(11,0,1,12,5,8,16436245,re),n.fillBox(2,5,2,11,7,7,16436245,re),n.fillBox(4,7,3,9,8,6,16769333,ae),n.set(3,7,4,62932,ae),n.set(10,7,5,16711790,ae),n.fillBox(1,6,1,12,10,2,9584654),Ze(n)}function Ax(){const n=new Ce(12,10,22,.16);return n.fillBox(2,0,1,9,5,20,12749636),n.fillBox(2,6,2,9,8,19,16436245,re),n.fillBox(3,8,4,8,9,17,959908),n.fillBox(4,9,5,7,9,8,16436245,re),n.set(5,9,6,62932,ae),n.set(6,9,6,62932,ae),Ze(n)}function Rx(){const n=new Ce(14,3,14,.18);return n.fillBox(1,0,1,12,0,12,12091452),n.fillBox(2,1,2,11,1,11,1013358),n.fillBox(5,1,4,8,2,9,62932,ae),n.fillBox(3,1,6,10,1,7,16436245,re),Ze(n)}function Cx(){const n=new Ce(44,28,10,.22);for(const e of[4,15,28,39])n.fillBox(e,0,2,e+1,24,3,6583435,re),n.fillBox(e,0,6,e+1,9,7,4674921,re);return n.fillBox(1,7,4,42,26,6,1976635,re),n.fillBox(2,26,5,41,27,6,16711833,ae),n.fillBox(3,9,6,40,24,6,988970,ae),n.fillBox(14,19,6,29,22,6,62932,ae),n.fillBox(18,10,6,25,18,6,3800852,ae),n.fillBox(8,10,6,13,16,6,16711790,ae),n.fillBox(30,11,6,36,15,6,16769333,ae),Ze(n)}function Px(){const n=new Ce(32,14,32,.2);n.fillCylinderY(16,16,15.2,0,1,2565930),n.fillCylinderY(16,16,13.5,2,4,9741240,re),n.fillCylinderY(16,16,11.2,5,6,13358561,re),n.fillSphere(16,6,16,6.2,62932,ae);for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=Math.round(16+Math.cos(t)*12.6),s=Math.round(16+Math.sin(t)*12.6);n.fillBox(i,3,s,i,4,s,e%2===0?16711833:3800852,ae)}return Ze(n)}function Ho(n){const e=new Ce(22,10,11,.18);for(const[t,i]of[[4,1],[4,9],[17,1],[17,9]])e.fillBox(t-1,0,i,t+1,2,i,1579035),e.set(t,1,i,16317180,re);return e.fillBox(0,2,1,21,3,9,14870768,re),e.fillBox(1,3,1,20,5,9,n),e.fillBox(15,6,1,20,7,1,n),e.fillBox(15,6,9,20,7,9,n),e.fillBox(8,5,2,14,5,8,16708551),e.fillBox(7,6,2,7,8,8,3718648,re),e.fillBox(1,4,2,1,4,3,16707722,ae),e.fillBox(1,4,7,1,4,8,16707722,ae),e.fillBox(20,5,1,20,6,1,16711748,ae),e.fillBox(20,5,9,20,6,9,16711748,ae),Ze(e)}function Ix(){const n=new Ce(12,28,12,.17);n.fillBox(2,0,2,9,3,9,3359061,re),n.fillBox(4,4,4,7,21,7,6583435,re);for(let e=6;e<=20;e+=3)n.fillCylinderY(5.5,5.5,4.2,e,e+1,14251782,re);return n.fillSphere(5.5,24,5.5,3,62932,ae),Ze(n)}function Lx(){const n=new Ce(22,18,14,.2);return n.fillBox(1,0,1,20,12,12,14870768),n.fillBox(1,0,1,20,3,12,959977),n.fillBox(4,5,12,17,10,12,16774064,ae),n.fillBox(3,4,13,18,4,13,9741240,re),n.fillBox(0,12,0,21,14,13,1976635,re),n.fillBox(3,15,11,18,17,12,16711833,ae),Ze(n)}function Dx(){const n=new Ce(16,8,6,.16);for(let e=0;e<16;e++){const t=(e>>1)%2===0?16436245:1579035;n.fillBox(e,0,1,e,6,4,t)}return n.fillBox(2,7,2,3,7,3,16711748,ae),n.fillBox(12,7,2,13,7,3,16711748,ae),Ze(n)}function Ux(n){return sx(n,()=>{switch(n){case"suburb_house":return ko(16707722,16638023,12730636,10105874,1013358,14427686);case"suburb_house_mint":return ko(10090212,6220500,3359061,1976635,12456508,16096779);case"suburb_house_coral":return ko(16698835,16622767,4674921,3359061,1920728,366185);case"station_wagon":return Go(2450411,16317180);case"station_wagon_red":return Go(14427686,16708551);case"station_wagon_green":return Go(1483594,16317180);case"street_lamp":return rx();case"suburb_tree":return ox();case"bbq_grill":return ax();case"umbrella_chair":return lx();case"jack_o_lantern":return cx();case"fire_hydrant":return fx();case"mailbox":return ux();case"lawn_flamingo":return hx();case"wood_crate":return zc();case"cypress_tree":return dx();case"swamp_shack":return px();case"lantern_post":return mx();case"sunken_boat":return gx();case"toxic_barrel":return xx();case"gothic_arch":return _x();case"candelabra":return vx();case"coffin":return Mx();case"bookshelf":return yx();case"alchemy_table":return Sx();case"anubis_statue":return bx();case"obelisk":return Ex();case"fire_brazier":return wx();case"treasure_chest":return Tx();case"sarcophagus":return Ax();case"scarab_plate":return Rx();case"drive_in_screen":return Cx();case"crashed_ufo":return Px();case"retro_car":return Ho(16020150);case"retro_car_cyan":return Ho(3718648);case"retro_car_yellow":return Ho(16436245);case"tesla_coil":return Ix();case"snack_booth":return Lx();case"hazard_barrier":return Dx();default:return zc()}})}function Nx(n,e){const t=n+"_"+(e||"");if(Oo.has(t))return Oo.get(t);let i;if(n==="hedge"){i=new Ce(10,11,10,.2),i.fillBox(1,0,1,8,1,8,3876373),i.fillBox(0,1,0,9,9,9,2059044),i.fillBox(0,3,0,9,8,9,2853424),i.fillBox(1,9,1,8,10,8,4040252);for(let r=0;r<18;r++){const o=r*7%10,a=3+r*5%7,l=r*3%10;i.set(o,a,l,r%3===0?5424203:r%3===1?1462810:16731533)}i.set(3,10,4,16769333),i.set(7,10,6,16731533)}else if(n==="fence"){i=new Ce(10,10,6,.2),i.fillBox(0,2,2,9,3,3,14870768),i.fillBox(0,6,2,9,7,3,14870768);for(let r=0;r<=9;r+=2)i.fillBox(r,0,2,r,8,3,16777215),i.set(r,9,2,16777215)}else if(n==="wood_rail")i=new Ce(10,9,6,.2),i.fillBox(0,0,2,1,8,3,4862750),i.fillBox(8,0,2,9,8,3,4862750),i.fillBox(0,3,2,9,4,3,7031339),i.fillBox(0,6,2,9,7,3,8149044);else if(n==="castle_wall"){i=new Ce(10,15,10,.2);for(let r=0;r<13;r++){const o=r%3===0?2958914:r%3===1?4274270:5129328;i.fillBox(0,r,0,9,r,9,o)}i.fillBox(0,13,0,3,14,9,5984384),i.fillBox(6,13,0,9,14,9,5984384)}else if(n==="sandstone")i=new Ce(10,14,10,.2),i.fillBox(0,0,0,9,13,9,13144646),i.fillBox(0,0,0,9,2,9,11040050),i.fillBox(0,7,0,9,8,9,959908),i.fillBox(0,9,0,9,9,9,16436245,re),i.fillBox(1,13,1,8,13,8,14725739);else if(n==="lab_wall"){i=new Ce(10,13,10,.2),i.fillBox(0,0,0,9,12,9,4674921,re);for(let r=0;r<10;r++){const o=r%2===0?16436245:1579035;i.fillBox(r,2,0,r,3,9,o)}i.fillBox(0,11,0,9,11,9,62932,ae)}else if(n==="gate"||e){const r=e==="gold"?16436245:62932;i=new Ce(10,13,6,.2),i.fillBox(0,0,1,1,12,4,1976635,re),i.fillBox(8,0,1,9,12,4,1976635,re),i.fillBox(0,11,1,9,12,4,r,ae);for(let o=2;o<=7;o+=2)i.fillBox(o,0,2,o,11,3,r,ae);i.fillBox(4,5,1,5,7,4,r,ae)}else{i=new Ce(10,13,10,.2);for(let r=0;r<12;r++)i.fillBox(0,r,0,9,r,9,r%2===0?11817737:10105874);i.fillBox(0,12,0,9,12,9,14870768)}const s=i.compileGeometries({centerXZ:!0,minYZero:!0});return Oo.set(t,s),s}function Oc(n,e,t="wall",i=null){const s=Nx(t,i),r=new Xt,o=2,a=n>=e,l=a?n:e,c=a?e:n,f=Math.max(1,Math.round(l/o)),u=l/f,h=u/o,d=Math.max(.5,c/o),g=new Tt,_=[];for(let m=0;m<f;m++){const p=-l/2+u*(m+.5);a?(g.position.set(p,0,0),g.rotation.set(0,0,0)):(g.position.set(0,0,p),g.rotation.set(0,Math.PI/2,0)),g.scale.set(h,1,d),g.updateMatrix(),_.push(g.matrix.clone())}for(const[m,p]of[["matte",Zr],["metal",Kr],["emissive",Jr]]){const b=s[m];if(!b)continue;const E=new dl(b,p,_.length);for(let y=0;y<_.length;y++)E.setMatrixAt(y,_[y]);E.instanceMatrix.needsUpdate=!0,E.castShadow=m!=="emissive",E.receiveShadow=m!=="emissive",r.add(E)}return r}function Bx(){const n=new Xt,e=new Ce(24,24,10,.22);e.fillBox(1,0,1,22,1,8,3359061,re),e.fillBox(3,2,2,20,2,7,4674921,re),e.fillBox(2,2,3,5,22,6,1976635,re),e.fillBox(18,2,3,21,22,6,1976635,re),e.fillBox(2,22,2,21,23,7,3359061,re);for(let l=5;l<=19;l+=3)e.fillBox(3,l,6,4,l+1,6,62932,ae),e.fillBox(19,l,6,20,l+1,6,16711833,ae);n.add(Ze(e));const t=new tt({color:62932}),i=new ge(new Fr(2.1,.18,8,24),t);i.position.y=2.6,n.add(i);const s=new tt({color:16711833}),r=new ge(new Fr(1.5,.14,8,20),s);r.position.y=2.6,n.add(r);const o=new tt({color:3800852,transparent:!0,opacity:.2,side:Lt}),a=new ge(new fs(1.65,20),o);return a.position.y=2.6,n.add(a),{group:n,ring1:i,ring2:r,core:a,coreMat:o,ring1Mat:t,ring2Mat:s,setActive(l,c=.016){this.setOpen(l),this.update(c,l)},setOpen(l){o.opacity=l?.78:.16,t.color.setHex(l?3800852:4674921),s.color.setHex(l?16711833:3359061)},update(l,c){const f=c?2.8:.45;if(i.rotation.z+=l*f,r.rotation.z-=l*f*1.4,r.rotation.x=Math.sin(performance.now()*.003)*(c?.45:.1),c){const u=1+Math.sin(performance.now()*.008)*.1;a.scale.setScalar(u)}}}}const ti=new Map,Vo=new Map;function Qr(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ns(n=1024){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");return{c:e,ctx:t}}function Bs(n,e,t,i=!0){const s=new $r(n);return s.wrapS=s.wrapT=Si,s.repeat.set(e,t),s.anisotropy=8,i&&(s.colorSpace=Rt),s}function Fx(n){const e="ground_"+n.biome;if(ti.has(e))return ti.get(e);const t=1024,{c:i,ctx:s}=Ns(t),{c:r,ctx:o}=Ns(t),a=Qr(n.id*9973+1337);if(o.fillStyle="#808080",o.fillRect(0,0,t,t),n.biome==="suburb"){for(let u=0;u<t;u+=128){const h=u/128%2===0;s.fillStyle=h?"#469e3d":"#3d8f36",s.fillRect(u,0,128,t),o.fillStyle=h?"#888888":"#7a7a7a",o.fillRect(u,0,128,t)}for(let u=0;u<18e3;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t),g=2+Math.floor(a()*4),_=3+Math.floor(a()*6),m=a();s.fillStyle=m<.35?"#58b84c":m<.7?"#337a2d":m<.92?"#64c756":"#8bc34a",s.fillRect(h,d,g,_),o.fillStyle=m<.5?"#9c9c9c":"#686868",o.fillRect(h,d,g,_)}for(let u=0;u<240;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"#fef08a":"#ffffff",s.fillRect(h,d,4,4),o.fillStyle="#c8c8c8",o.fillRect(h,d,4,4)}}else if(n.biome==="swamp"){s.fillStyle="#253528",s.fillRect(0,0,t,t);for(let f=0;f<420;f++){const u=a()*t,h=a()*t,d=16+a()*58,g=s.createRadialGradient(u,h,2,u,h,d),_=a();_<.4?(g.addColorStop(0,"rgba(54, 92, 48, 0.55)"),g.addColorStop(1,"rgba(54, 92, 48, 0)")):_<.75?(g.addColorStop(0,"rgba(22, 32, 24, 0.65)"),g.addColorStop(1,"rgba(22, 32, 24, 0)")):(g.addColorStop(0,"rgba(72, 180, 90, 0.35)"),g.addColorStop(1,"rgba(72, 180, 90, 0)")),s.fillStyle=g,s.beginPath(),s.arc(u,h,d,0,Math.PI*2),s.fill()}for(let f=0;f<12e3;f++){const u=Math.floor(a()*t),h=Math.floor(a()*t),d=2+Math.floor(a()*5);s.fillStyle=a()<.4?"#385436":a()<.8?"#1b261c":"#588157",s.fillRect(u,h,d,d),o.fillStyle=a()<.5?"#a0a0a0":"#585858",o.fillRect(u,h,d,d)}}else if(n.biome==="castle"){for(let u=0;u<t;u+=128)for(let h=0;h<t;h+=128){const d=(h/128+u/128)%2===0,g=d?"#2d2642":"#41385e";s.fillStyle=g,s.fillRect(h+3,u+3,122,122),s.fillStyle=d?"#372f50":"#4f4470",s.fillRect(h+4,u+4,120,5),s.fillRect(h+4,u+4,5,120),s.fillStyle="#181326",s.fillRect(h,u,128,3),s.fillRect(h,u,3,128),o.fillStyle="#9c9c9c",o.fillRect(h+3,u+3,122,122),o.fillStyle="#303030",o.fillRect(h,u,128,4),o.fillRect(h,u,4,128)}for(let u=0;u<6e3;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.12)",s.fillRect(h,d,3+Math.floor(a()*8),2+Math.floor(a()*4))}}else if(n.biome==="pyramid"){for(let h=0;h<t/64;h++){const d=h%2*64;for(let g=-1;g<=t/128;g++){const _=g*128+d,m=h*64,p=Math.floor((a()-.5)*20),b=Math.min(255,Math.max(0,214+p)),E=Math.min(255,Math.max(0,166+p)),y=Math.min(255,Math.max(0,92+p));s.fillStyle=`rgb(${b},${E},${y})`,s.fillRect(_+2,m+2,124,60),s.fillStyle="#9c6e35",s.fillRect(_,m,128,3),s.fillRect(_,m,3,64),o.fillStyle="#9e9e9e",o.fillRect(_+3,m+3,122,58),o.fillStyle="#383838",o.fillRect(_,m,128,4),o.fillRect(_,m,4,64)}}for(let h=0;h<1e4;h++){const d=Math.floor(a()*t),g=Math.floor(a()*t);s.fillStyle=a()<.5?"#e6be7a":"#b88542",s.fillRect(d,g,3+Math.floor(a()*6),2),o.fillStyle=a()<.5?"#b4b4b4":"#646464",o.fillRect(d,g,3,2)}}else{s.fillStyle="#3b374a",s.fillRect(0,0,t,t);for(let f=0;f<350;f++){const u=a()*t,h=a()*t,d=14+a()*50,g=s.createRadialGradient(u,h,2,u,h,d);g.addColorStop(0,a()<.5?"rgba(84, 72, 98, 0.45)":"rgba(32, 28, 44, 0.55)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.beginPath(),s.arc(u,h,d,0,Math.PI*2),s.fill()}for(let f=0;f<14e3;f++){const u=Math.floor(a()*t),h=Math.floor(a()*t);s.fillStyle=a()<.45?"#544e68":a()<.85?"#2b2738":"#7b6f94",s.fillRect(u,h,2+Math.floor(a()*4),2+Math.floor(a()*4)),o.fillStyle=a()<.5?"#a8a8a8":"#585858",o.fillRect(u,h,3,3)}}const l=9,c=new On({map:Bs(i,l,l,!0),bumpMap:Bs(r,l,l,!1),bumpScale:.14});return ti.set(e,c),c}function zx(n,e){const t=`road_${n}_${e?"h":"v"}`;if(ti.has(t))return ti.get(t);const i=512,{c:s,ctx:r}=Ns(i),{c:o,ctx:a}=Ns(i),l=Qr(n.length*421+(e?17:89));if(a.fillStyle="#808080",a.fillRect(0,0,i,i),n==="suburb"||n==="area51"){r.fillStyle=n==="suburb"?"#363c48":"#262936",r.fillRect(0,0,i,i);for(let f=0;f<9e3;f++){const u=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"#464e5e":"#272c36",r.fillRect(u,h,2,2),a.fillStyle=l()<.5?"#969696":"#686868",a.fillRect(u,h,2,2)}r.strokeStyle="rgba(15,18,24,0.65)",r.lineWidth=2;for(let f=0;f<12;f++){r.beginPath();let u=l()*i,h=l()*i;r.moveTo(u,h);for(let d=0;d<5;d++)u+=(l()-.5)*48,h+=(l()-.5)*48,r.lineTo(u,h);r.stroke()}r.fillStyle=n==="suburb"?"rgba(226, 232, 240, 0.55)":"rgba(57, 255, 20, 0.45)",e?(r.fillRect(0,18,i,8),r.fillRect(0,i-26,i,8)):(r.fillRect(18,0,8,i),r.fillRect(i-26,0,8,i))}else if(n==="swamp"){const u=i/16;for(let h=0;h<16;h++){const d=Math.floor((l()-.5)*28),g=112+d,_=78+Math.floor(d*.7),m=46+Math.floor(d*.5);r.fillStyle=`rgb(${g},${_},${m})`,e?(r.fillRect(h*u+2,0,u-4,i),r.fillStyle="#24180d",r.fillRect(h*u,0,3,i),a.fillStyle="#a4a4a4",a.fillRect(h*u+3,0,u-6,i),a.fillStyle="#282828",a.fillRect(h*u,0,3,i)):(r.fillRect(0,h*u+2,i,u-4),r.fillStyle="#24180d",r.fillRect(0,h*u,i,3),a.fillStyle="#a4a4a4",a.fillRect(0,h*u+3,i,u-6),a.fillStyle="#282828",a.fillRect(0,h*u,i,3)),r.fillStyle="#1e293b",e?(r.fillRect(h*u+u*.45,24,5,5),r.fillRect(h*u+u*.45,i-29,5,5)):(r.fillRect(24,h*u+u*.45,5,5),r.fillRect(i-29,h*u+u*.45,5,5))}for(let h=0;h<2400;h++){const d=Math.floor(l()*i),g=Math.floor(l()*i);r.fillStyle=l()<.5?"rgba(255,230,190,0.08)":"rgba(20,10,0,0.14)",e?r.fillRect(d,g,2,18):r.fillRect(d,g,18,2)}}else if(n==="castle"){r.fillStyle="#7f1d1d",r.fillRect(0,0,i,i),r.fillStyle="#eab308",e?(r.fillRect(0,14,i,16),r.fillRect(0,i-30,i,16),r.fillStyle="#450a0a",r.fillRect(0,34,i,8),r.fillRect(0,i-42,i,8)):(r.fillRect(14,0,16,i),r.fillRect(i-30,0,16,i),r.fillStyle="#450a0a",r.fillRect(34,0,8,i),r.fillRect(i-42,0,8,i)),r.fillStyle="#991b1b";for(let f=48;f<i-48;f+=48)for(let u=48;u<i-48;u+=48)r.beginPath(),r.moveTo(u,f-14),r.lineTo(u+14,f),r.lineTo(u,f+14),r.lineTo(u-14,f),r.closePath(),r.fill()}else{r.fillStyle="#b47b3a",r.fillRect(0,0,i,i),r.fillStyle="#0ea5a4",e?(r.fillRect(0,14,i,14),r.fillRect(0,i-28,i,14),r.fillStyle="#facc15",r.fillRect(0,32,i,6),r.fillRect(0,i-38,i,6)):(r.fillRect(14,0,14,i),r.fillRect(i-28,0,14,i),r.fillStyle="#facc15",r.fillRect(32,0,6,i),r.fillRect(i-38,0,6,i));for(let f=0;f<4e3;f++){const u=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"#c99352":"#96632b",r.fillRect(u,h,4,4)}}const c=new On({map:Bs(s,1,1,!0),bumpMap:Bs(o,1,1,!1),bumpScale:.1});return ti.set(t,c),c}function Ox(n,e){const t=new Xt,i=n.w>n.d,s=i?n.w:n.d,r=i?n.d:n.w,o=zx(e,i),a=Math.max(1,Math.round(s/10)),l=i?[a,1]:[1,a],c=e==="swamp"?.24:.1,f=new ge(new at(n.w,c,n.d),o);if(f.position.set(n.x,c*.5,n.z),f.receiveShadow=!0,f.userData.uvRepeat=l,t.add(f),e==="suburb"){const u=new On({color:13358561}),h=new On({color:12102042}),d=new tt({color:16436245});for(const g of[-1,1]){const _=g*(r/2+.55),m=new ge(new at(i?n.w:1.1,.2,i?1.1:n.d),u);m.position.set(i?n.x:n.x+_,.1,i?n.z+_:n.z),m.receiveShadow=!0,m.castShadow=!1,t.add(m);const p=g*(r/2+1.55),b=new ge(new at(i?n.w:.95,.14,i?.95:n.d),h);b.position.set(i?n.x:n.x+p,.07,i?n.z+p:n.z),b.receiveShadow=!0,t.add(b)}for(let g=-s/2+3.5;g<s/2-3.5;g+=5.5){const _=new ge(new at(i?2.4:.28,.12,i?.28:2.4),d);_.position.set(i?n.x+g:n.x,.06,i?n.z:n.z+g),t.add(_)}}else if(e==="swamp"){const u=new On({color:4862750}),h=new On({color:10254924});for(const d of[-1,1]){const g=d*(r/2+.18);for(let m=-s/2+2;m<=s/2-2;m+=6){const p=new ge(new at(.45,.95,.45),u);p.position.set(i?n.x+m:n.x+g,.47,i?n.z+g:n.z+m),p.castShadow=!1,p.receiveShadow=!0,t.add(p)}const _=new ge(new at(i?n.w:.24,.3,i?.24:n.d),h);_.position.set(i?n.x:n.x+g,.16,i?n.z+g:n.z),t.add(_)}}else if(e==="area51"){const u=new tt({color:16436245}),h=new tt({color:62932});for(let d=-s/2+3;d<s/2-3;d+=6){const g=new ge(new at(i?2.6:.26,.12,i?.26:2.6),u);g.position.set(i?n.x+d:n.x,.06,i?n.z:n.z+d),t.add(g);for(const _ of[-1,1]){const m=_*(r/2-.35),p=new ge(new at(.26,.16,.26),h);p.position.set(i?n.x+d:n.x+m,.08,i?n.z+m:n.z+d),t.add(p)}}}return t}function kx(n,e){const t=`water_${n.toxic?"toxic":"pool"}`;let i=ti.get(t);if(!i){const{c:u,ctx:h}=Ns(256),d=Qr(n.toxic?777:333);h.fillStyle=n.toxic?"#16a34a":"#06b6d4",h.fillRect(0,0,256,256);for(let g=0;g<60;g++){const _=d()*256,m=d()*256,p=8+d()*26;h.strokeStyle=n.toxic?"rgba(134, 239, 172, 0.45)":"rgba(224, 242, 254, 0.52)",h.lineWidth=2.5,h.beginPath(),h.arc(_,m,p,0,Math.PI*2),h.stroke()}i=Bs(u,3,3,!0),ti.set(t,i)}const s=new Xt,r=new On({color:n.color,map:i,emissive:n.color,emissiveIntensity:n.toxic?.52:.26,transparent:!0,opacity:.88}),o=new ge(new at(n.w,.18,n.d),r);o.position.set(n.x,.06,n.z),s.add(o);const a=new On({color:n.toxic?3878430:14870768}),l=.75,c=.28;for(const[f,u,h,d]of[[n.x,n.z-n.d/2-l/2,n.w+l*2,l],[n.x,n.z+n.d/2+l/2,n.w+l*2,l],[n.x-n.w/2-l/2,n.z,l,n.d],[n.x+n.w/2+l/2,n.z,l,n.d]]){const g=new ge(new at(h,c,d),a);g.position.set(f,c/2,u),g.castShadow=!1,g.receiveShadow=!0,s.add(g)}return{group:s,waterMesh:o}}function tn(n,e){if(!Vo.has(n)){const t=e();Vo.set(n,t.compileGeometries({centerXZ:!0,minYZero:!0}))}return Vo.get(n)}function kc(){const n=new Ce(7,6,7,.14);return n.fillBox(2,0,2,4,1,4,2980395),n.set(1,0,3,3906613),n.set(1,1,3,5030981),n.set(1,2,3,7004252),n.set(5,0,2,3906613),n.set(5,1,2,5030981),n.set(5,2,2,7004252),n.set(3,1,1,5030981),n.set(3,2,1,7004252),n.set(3,3,1,9368184),n.set(3,1,5,3906613),n.set(3,2,5,5424203),n.set(3,2,3,5952594),n.set(3,3,3,9368184),n}function Gx(){const n=new Ce(7,6,7,.14);return n.fillBox(1,0,1,5,0,5,3114288),n.set(2,1,2,4434496),n.set(2,2,2,16731533),n.set(2,3,2,16769333),n.set(4,1,4,4434496),n.set(4,2,4,3718648),n.set(4,3,4,16777215),n.set(5,1,2,4434496),n.set(5,2,2,16436245),n.set(1,1,4,4434496),n.set(1,2,4,16020150),n}function Hx(){const n=new Ce(8,3,8,.16);return n.fillBox(1,0,2,6,0,5,9741240),n.fillBox(2,0,1,5,0,6,9741240),n.fillBox(2,1,2,5,1,5,13358561),n}function Vx(){const n=new Ce(9,4,9,.15);return n.fillCylinderY(4,4,3.6,0,0,2278750),n.clear(4,0,7),n.clear(4,0,6),n.fillBox(3,1,3,5,1,5,16020150),n.set(4,2,4,16707722,ae),n}function Wx(){const n=new Ce(7,11,7,.14);for(const[e,t,i]of[[2,2,9],[4,3,10],[3,5,8],[5,2,7]]){for(let s=0;s<i;s++)n.set(e,s,t,s<3?2972199:5078079);i>=9&&(n.set(e,i-2,t,6044193),n.set(e,i-1,t,6044193))}return n}function Gc(){const n=new Ce(8,5,8,.15);return n.fillBox(1,0,1,4,2,4,4674921),n.fillBox(4,0,3,6,1,6,3359061),n.fillBox(2,2,2,3,3,3,6583435),n.set(5,1,2,9741240),n}function Xx(){const n=new Ce(7,8,7,.13);return n.fillBox(1,0,1,5,0,5,3359061,re),n.fillBox(2,1,2,2,4,2,16708551),n.set(2,5,2,16752128,ae),n.fillBox(4,1,3,4,5,3,16708551),n.set(4,6,3,16769333,ae),n.fillBox(3,1,4,3,3,4,16708551),n.set(3,4,4,16739584,ae),n}function Yx(){const n=new Ce(10,4,8,.16);return n.fillBox(1,0,1,8,0,6,14264411),n.fillBox(2,1,2,7,1,5,15253112),n.fillBox(3,2,3,5,2,4,15979675),n}function qx(){const n=new Ce(7,5,7,.14);return n.fillBox(1,0,1,5,0,5,14251782,re),n.fillBox(2,1,2,4,1,4,16436245,re),n.set(3,2,3,62932,ae),n.set(2,1,4,16711790,ae),n}function $x(){const n=new Ce(9,2,9,.16);for(let e=1;e<=7;e++)n.set(e,0,1,3800852,ae),n.set(e,0,7,3800852,ae),n.set(1,0,e,3800852,ae),n.set(7,0,e,3800852,ae);return n.fillBox(3,0,3,5,0,5,62932,ae),n}function jx(){const n=new Ce(8,5,8,.15);return n.fillBox(1,0,1,6,1,6,5721192),n.fillBox(2,2,2,5,2,5,7299714),n.fillBox(3,3,3,4,3,4,9075616),n}function nn(n,e,t){if(t.length)for(const[i,s]of[["matte",Zr],["metal",Kr],["emissive",Jr]]){const r=e[i];if(!r)continue;const o=new dl(r,s,t.length);for(let a=0;a<t.length;a++)o.setMatrixAt(a,t[a]);o.instanceMatrix.needsUpdate=!0,o.receiveShadow=i!=="emissive",o.castShadow=!1,o.receiveShadow=i!=="emissive",n.add(o)}}function Zx(n,e){const t=new Xt,i=Qr(n.id*31337+42);function s(f,u,h=1.6){for(const d of n.roads)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}function r(f,u,h=1.5){for(const d of n.walls)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}function o(f,u,h=.6){for(const d of n.waterZones)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}const a=new Tt;function l(f,u,h=.85,d=1.35){const g=[];let _=0;for(;g.length<f&&_<f*8;){_++;const m=(i()*2-1)*(e-3),p=(i()*2-1)*(e-3);if(!u(m,p))continue;a.position.set(m,0,p),a.rotation.set(0,Math.floor(i()*4)*(Math.PI/2)+(i()-.5)*.4,0);const b=h+i()*(d-h);a.scale.set(b,b,b),a.updateMatrix(),g.push(a.matrix.clone())}return g}const c=(f,u)=>!s(f,u)&&!r(f,u)&&!o(f,u);if(n.biome==="suburb")nn(t,tn("grass",kc),l(190,c,.85,1.4)),nn(t,tn("flower",Gx),l(85,c,.9,1.3)),nn(t,tn("step",Hx),l(45,c,.9,1.2));else if(n.biome==="swamp"){nn(t,tn("reeds",Wx),l(150,c,.9,1.45)),nn(t,tn("grass",kc),l(90,c,.85,1.35));const f=[];for(const u of n.waterZones)for(let h=0;h<14;h++){const d=u.x+(i()-.5)*(u.w-2.2),g=u.z+(i()-.5)*(u.d-2.2);a.position.set(d,.14,g),a.rotation.set(0,i()*Math.PI*2,0);const _=.8+i()*.5;a.scale.set(_,_,_),a.updateMatrix(),f.push(a.matrix.clone())}nn(t,tn("lily",Vx),f)}else n.biome==="castle"?(nn(t,tn("rubble",Gc),l(110,c,.8,1.35)),nn(t,tn("candles",Xx),l(55,c,.95,1.3))):n.biome==="pyramid"?(nn(t,tn("sand",Yx),l(135,c,.9,1.6)),nn(t,tn("gold",qx),l(45,c,.9,1.3)),nn(t,tn("rubble",Gc),l(55,c,.8,1.25))):(nn(t,tn("drock",jx),l(120,c,.85,1.5)),nn(t,tn("rune",$x),l(38,c,1,1.5)));return t}const di=[{id:"title",file:"./audio/bgm-title.mp3",tape:"TAPE 00",title:"FRISBEAT · VHS LOUNGE SURF",artist:"Blue Wave Theory"},{id:"stage1",file:"./audio/bgm-stage1.mp3",tape:"TAPE 01",title:"SKYHAWK BEACH · SURF-PUNK",artist:"Blue Wave Theory"},{id:"stage2",file:"./audio/bgm-stage2.mp3",tape:"TAPE 02",title:"ZOM-'BAE' KILLER · BAYOU ROCK",artist:"Hitctrl"},{id:"stage3",file:"./audio/bgm-stage3.mp3",tape:"TAPE 03",title:"GHOST LAND · GOTHIC ORGAN",artist:"HydroGene"},{id:"stage4",file:"./audio/bgm-stage4.mp3",tape:"TAPE 04",title:"SHIFTING SANDS · DESERT METAL",artist:"Hitctrl"},{id:"stage5",file:"./audio/bgm-stage5.mp3",tape:"TAPE 05",title:"SYNTHDESTROYER · AREA 51",artist:"Bogart VGM"},{id:"boss",file:"./audio/bgm-boss.mp3",tape:"BOSS",title:"FIGHT THEM UNTIL WE CAN'T",artist:"Zander Noriega"},{id:"bonus1",file:"./audio/bgm-bonus1.mp3",tape:"MIX-A",title:"DRAGGED THROUGH HELLFIRE",artist:"Zander Noriega"},{id:"bonus2",file:"./audio/bgm-bonus2.mp3",tape:"MIX-B",title:"HEAT CHASE · 165 BPM SHRED",artist:"MintoDog"}];class Kx{constructor(){this.ctx=null,this.muted=!1,this.bgmAudio=null,this.fadingAudio=null,this.fadeTimer=null,this.currentTrackIdx=0,this.currentTrackId=null,this.bgmVolume=.44,this.sfxGain=null,this.manualOverride=!1,this.onTrackChange=null,this.petSfxBuffers={},this.petSfxLoading={}}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.muted?0:.36,this.sfxGain.connect(this.ctx.destination))}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgmAudio&&this.bgmAudio.paused&&!this.muted&&this.bgmAudio.play().catch(()=>{})}getCurrentTrack(){return di[this.currentTrackIdx]||di[0]}isPlayingBgm(){return!!(this.bgmAudio&&!this.bgmAudio.paused&&!this.muted)}playTrackById(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=di.findIndex(r=>r.id===e);return s<0?this.getCurrentTrack():this.playTrackByIndex(s,{manual:t,crossfadeMs:i})}playTrackByIndex(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=(e%di.length+di.length)%di.length,r=di[s];if(this.manualOverride=t,this.currentTrackId===r.id&&this.bgmAudio)return!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{}),this.onTrackChange&&this.onTrackChange(r),r;if(this.fadeTimer&&(clearInterval(this.fadeTimer),this.fadeTimer=null),this.fadingAudio){try{this.fadingAudio.pause()}catch{}this.fadingAudio=null}const o=this.bgmAudio;this.currentTrackIdx=s,this.currentTrackId=r.id;const a=new Audio(r.file);if(a.loop=!0,a.preload="auto",a.volume=this.muted?0:o&&i>0?.02:this.bgmVolume,this.bgmAudio=a,this.muted||a.play().catch(()=>{}),o&&i>0){this.fadingAudio=o;const l=o.volume,c=12;let f=0;const u=Math.max(16,Math.floor(i/c));this.fadeTimer=setInterval(()=>{f++;const h=Math.min(1,f/c);try{o.volume=Math.max(0,l*(1-h)),!this.muted&&this.bgmAudio===a&&(a.volume=this.bgmVolume*h)}catch{}if(f>=c){clearInterval(this.fadeTimer),this.fadeTimer=null;try{o.pause()}catch{}this.fadingAudio===o&&(this.fadingAudio=null)}},u)}else if(o)try{o.pause()}catch{}return this.onTrackChange&&this.onTrackChange(r),r}playTitleMusic(){return this.manualOverride=!1,this.playTrackById("title",{manual:!1,crossfadeMs:420})}playStageMusic(e){const t=Math.max(1,Math.min(5,(e|0)+1));return this.manualOverride=!1,this.playTrackById(`stage${t}`,{manual:!1,crossfadeMs:360})}playBossMusic(){return this.manualOverride||this.currentTrackId==="boss"?this.getCurrentTrack():this.playTrackById("boss",{manual:!1,crossfadeMs:450})}nextTrack(){return this.sfxTapeClick(),this.playTrackByIndex(this.currentTrackIdx+1,{manual:!0,crossfadeMs:280})}toggleMute(){return this.muted=!this.muted,this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:.36),this.bgmAudio&&(this.bgmAudio.volume=this.muted?0:this.bgmVolume,!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{})),this.onTrackChange&&this.onTrackChange(this.getCurrentTrack()),this.muted}_osc(e,t,i,s,r=.25,o=0){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,a),i!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+s),c.gain.setValueAtTime(r,a),c.gain.exponentialRampToValueAtTime(.001,a+s),l.connect(c),c.connect(this.sfxGain),l.start(a),l.stop(a+s+.02)}_noise(e,t=.22,i=1800,s=0){if(!this.ctx||this.muted)return;const r=this.ctx.currentTime+s,o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let h=0;h<o;h++)l[h]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=a;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(i,r);const u=this.ctx.createGain();u.gain.setValueAtTime(t,r),u.gain.exponentialRampToValueAtTime(.001,r+e),c.connect(f),f.connect(u),u.connect(this.sfxGain),c.start(r),c.stop(r+e+.02)}sfxTapeClick(){this._noise(.035,.26,2200),this._osc("square",170,95,.035,.14),this._noise(.05,.12,4200,.035)}sfxWeapon(e){switch(e){case"soaker":this._noise(.07,.22,2600),this._osc("sine",680,320,.06,.14);break;case"soda":this._osc("triangle",260,520,.11,.22),this._noise(.08,.15,3400,.03);break;case"banana":this._osc("sine",420,740,.12,.2),this._osc("sine",740,380,.12,.15,.08);break;case"bat":this._noise(.09,.35,1100),this._osc("triangle",480,140,.1,.32);break;case"vacuum":this._noise(.09,.24,650),this._osc("sawtooth",140,180,.08,.12);break;case"frisbee":this._osc("sine",900,460,.09,.18),this._noise(.06,.14,3200);break;case"candle":this._noise(.14,.3,2800),this._osc("sawtooth",540,160,.12,.2);break;case"mower":this._osc("sawtooth",110,82,.16,.26),this._noise(.14,.25,900);break;case"toaster":this._osc("sine",1320,1320,.16,.22),this._osc("triangle",320,140,.1,.24);break;case"boombox":this._osc("sine",150,38,.32,.42),this._osc("sawtooth",220,55,.25,.24),this._noise(.18,.26,600);break}}sfxExplosion(){this._osc("sine",140,32,.28,.38),this._noise(.24,.36,750)}sfxHit(){this._osc("square",220,110,.05,.14)}sfxKill(){this._osc("sawtooth",320,75,.12,.2),this._noise(.08,.18,1600)}sfxRescue(){[523,659,784,1046].forEach((e,t)=>this._osc("triangle",e,e*1.02,.14,.24,t*.06))}sfxPortalOpen(){[330,440,554,659,880,1108].forEach((e,t)=>this._osc("sawtooth",e,e*1.08,.22,.18,t*.07))}sfxPickup(){this._osc("sine",580,920,.09,.22),this._osc("sine",880,1240,.1,.2,.06)}sfxHurt(){this._osc("sawtooth",190,70,.18,.32),this._noise(.12,.24,900)}_playSample(e,t,i=.65){if(this.muted||!this.ctx||!this.sfxGain)return;const s=this.petSfxBuffers[e];if(s){try{const r=this.ctx.createBufferSource();r.buffer=s;const o=this.ctx.createGain();o.gain.value=i,r.connect(o),o.connect(this.sfxGain),r.start()}catch{}return}this.petSfxLoading[e]||(this.petSfxLoading[e]=!0,fetch(t).then(r=>r.ok?r.arrayBuffer():null).then(r=>r&&this.ctx?this.ctx.decodeAudioData(r):null).then(r=>{r&&(this.petSfxBuffers[e]=r)}).catch(()=>{}))}sfxSplash(e=!1){e?(this._noise(.14,.22,1800),this._osc("sine",240,520,.12,.16),this._osc("triangle",380,640,.08,.1,.04)):(this._noise(.24,.34,1250),this._osc("sine",420,140,.18,.22),this._osc("sine",310,190,.14,.15,.06),this._osc("triangle",540,260,.1,.12,.11))}sfxPetSummon(){[523,659,784,1046,1318].forEach((e,t)=>this._osc("triangle",e,e*1.03,.13,.22,t*.045)),this._playSample("ko","./audio/pet-ko.mp3",.55)}sfxPetSpecial(e){switch(e){case"laowu":this._osc("sine",135,28,.42,.52),this._osc("sawtooth",190,42,.32,.28),this._noise(.28,.38,650),this._playSample("punch","./audio/pet-punch.mp3",.78);break;case"maodie":this._noise(.14,.34,1400),this._osc("triangle",420,95,.16,.32),this._playSample("hiss","./audio/pet-hiss.mp3",.72);break;case"oiia":this._osc("sawtooth",260,620,.18,.2),this._osc("sine",520,240,.18,.18,.1),this._playSample("chew","./audio/pet-chew.mp3",.65);break;case"popcat":[0,.09,.18].forEach(t=>this._osc("sine",340,880,.07,.26,t));break;case"huhcat":this._osc("triangle",260,660,.24,.24),this._playSample("glare","./audio/pet-glare.mp3",.68);break;case"smudge":this._osc("sine",820,360,.14,.22),this._noise(.08,.18,2800),this._playSample("hiss","./audio/pet-hiss.mp3",.55);break;case"polite":this._osc("sawtooth",1180,420,.1,.2),this._osc("sawtooth",1360,520,.1,.18,.08),this._playSample("glare","./audio/pet-glare.mp3",.6);break;case"crying":[440,554,659].forEach((t,i)=>this._osc("sine",t,t*1.02,.18,.2,i*.04)),this._playSample("ko","./audio/pet-ko.mp3",.5);break}}}const He=new Kx;function Jx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Yt;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(const f in r){const u=Hc(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const g=Hc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function Hc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Kt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<t;g++){const _=f.getComponent(h,g);a.setComponent(h+u,g,_)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const Vc=new lt,Wc=new lt;new Fe;const Wo=new z;function Qx(n,e,t,i){let s=n.index?n.toNonIndexed():n.clone();for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&r!=="uv"&&s.deleteAttribute(r);if(t&&t.map&&s.attributes.uv){const r=t.map.repeat.x,o=t.map.repeat.y,a=t.map.offset.x,l=t.map.offset.y;if(i){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*i[0],c.getY(f)*i[1])}else if(r!==1||o!==1||a!==0||l!==0){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*r+a,c.getY(f)*o+l)}}if(s.attributes.normal||s.computeVertexNormals(),s.applyMatrix4(e),e.determinant()<0)for(const r of["position","normal","color","uv"]){const o=s.attributes[r];if(!o)continue;const a=o.itemSize;for(let l=0;l<o.count;l+=3)for(let c=0;c<a;c++){const f=o.array[(l+1)*a+c];o.array[(l+1)*a+c]=o.array[(l+2)*a+c],o.array[(l+2)*a+c]=f}}return s}function e_(n){if(n.attributes.color)return;const e=n.attributes.position.count,t=new Float32Array(e*3).fill(1);n.setAttribute("color",new Kt(t,3))}function t_(n){if(n.attributes.uv)return;const e=n.attributes.position.count;n.setAttribute("uv",new Kt(new Float32Array(e*2),2))}function n_(n,e,t={}){const i=t.chunks??3,s=t.extent??60,r=new Map;let o=0,a=0;for(const c of n)c.updateMatrixWorld(!0),c.traverse(f=>{if(!f.isMesh||Array.isArray(f.material))return;let u=!0;for(let m=f;m&&m!==c.parent;m=m.parent)m.visible||(u=!1);if(!u)return;o++;const h=f.material,d=h.uuid+"|"+(f.castShadow?1:0)+(f.receiveShadow?1:0);r.has(d)||r.set(d,{material:h,cast:f.castShadow,receive:f.receiveShadow,lists:new Map});const g=r.get(d),_=m=>{Wo.setFromMatrixPosition(m);const p=za.clamp(Math.floor((Wo.x+s)/(s*2)*i),0,i-1),b=za.clamp(Math.floor((Wo.z+s)/(s*2)*i),0,i-1),E=p+b*i;g.lists.has(E)||g.lists.set(E,[]),g.lists.get(E).push(Qx(f.geometry,m,h,f.userData.uvRepeat))};if(f.isInstancedMesh){a+=1;for(let m=0;m<f.count;m++)f.getMatrixAt(m,Wc),Vc.multiplyMatrices(f.matrixWorld,Wc),_(Vc)}else a+=1,_(f.matrixWorld)});let l=0;for(const c of r.values())for(const f of c.lists.values()){const u=!!c.material.map,h=!!c.material.vertexColors;for(const _ of f)u?t_(_):_.deleteAttribute("uv"),h?e_(_):_.deleteAttribute("color");const d=f.length===1?f[0]:Jx(f,!1);if(!d)continue;d.computeBoundingSphere(),d.computeBoundingBox();const g=new ge(d,c.material);if(g.castShadow=c.cast,g.receiveShadow=c.receive,g.matrixAutoUpdate=!1,g.userData.batchedStatic=!0,e.add(g),l++,f.length>1)for(const _ of f)_.dispose()}return{srcMeshes:o,srcDraws:a,mergedMeshes:l}}const Va=.01,Xc=8,As=5,Yc=.38,Mn=[{id:"laowu",name:"老吴哈基米",moveName:"老吴撼地掌",tag:"老吴!",colorHex:"#ffa82d",colorInt:16754733,cooldown:3.4,range:11.5,windupDur:.42,attackDur:.62,scale:2.85},{id:"maodie",name:"圆头耄耋",moveName:"耄耋大比兜",tag:"大比兜!",colorHex:"#ff6e30",colorInt:16739888,cooldown:3.1,range:11,windupDur:.32,attackDur:.52,scale:2.75},{id:"oiia",name:"旋转猫 OIIA",moveName:"OIIA 永动陀螺",tag:"OIIA!",colorHex:"#55efc4",colorInt:5631940,cooldown:3.8,range:10.5,windupDur:.28,attackDur:1.25,scale:2.65},{id:"popcat",name:"啵啵猫",moveName:"无限啵啵机",tag:"POP!",colorHex:"#ffd646",colorInt:16766534,cooldown:2.7,range:15,windupDur:.24,attackDur:.68,scale:2.68},{id:"huhcat",name:"啊？猫",moveName:"疑惑冲击波",tag:"HUH?!",colorHex:"#ac8aff",colorInt:11307775,cooldown:3.6,range:11,windupDur:.34,attackDur:.55,scale:2.65},{id:"smudge",name:"餐桌白猫",moveName:"餐桌否定斩",tag:"不同意!",colorHex:"#6ee0f0",colorInt:7266544,cooldown:2.9,range:14.5,windupDur:.28,attackDur:.48,scale:2.68},{id:"polite",name:"礼貌猫",moveName:"微笑刺客斩",tag:"您好～",colorHex:"#f88ac2",colorInt:16288450,cooldown:3.5,range:12.5,windupDur:.26,attackDur:.56,scale:2.68},{id:"crying",name:"哭哭赞猫",moveName:"含泪点赞波",tag:"点赞!",colorHex:"#6cb9ff",colorInt:7125503,cooldown:4,range:10.5,windupDur:.34,attackDur:.55,scale:2.68}],Xo=Object.fromEntries(Mn.map(n=>[n.id,n])),Xf=new ei(.68,1,28);Xf.rotateX(-Math.PI/2);const Yf=new fs(1,24);Yf.rotateX(-Math.PI/2);const i_=new bn(.75,1.15,7.5,14,1,!0),s_=new at(.26,.08,1),r_=new at(.24,.14,1),o_=new gl(.32,8,8),a_=new bn(.55,.52,.12,12),l_=new tt({color:16768853}),c_=new tt({color:9171967});class f_{constructor(e){this.hooks=e,this.pets=[],this.projectiles=[],this.vfx=[],this.carriedIds=[]}resetCampaign(){this.clearStageMeshes(),this.carriedIds=[]}clearStageMeshes(){const e=this.hooks.getWorldGroup();this.pets.length>0&&(this.carriedIds=this.pets.filter(t=>!t.exhausted&&t.state!=="despawn").map(t=>t.def.id));for(const t of this.pets)e&&e.remove(t.spr.group),t.spr.dispose();for(const t of this.projectiles)e&&e.remove(t.mesh);for(const t of this.vfx)e&&e.remove(t.mesh),t.mat&&t.mat.dispose();this.pets=[],this.projectiles=[],this.vfx=[]}respawnCarriedPets(e,t){if(!this.carriedIds.length)return;const i=[...this.carriedIds];this.carriedIds=[];for(let s=0;s<i.length;s++){const r=s/Math.max(1,i.length)*Math.PI*2;this.spawnPet(i[s],e+Math.cos(r)*2.8,t+Math.sin(r)*2.8,!0)}}rollEnemyKillDrop(e,t){if(Math.random()>=Va||this.pets.length>=Xc)return null;const i=new Set(this.pets.map(o=>o.def.id)),s=Mn.filter(o=>!i.has(o.id));let r;return this.pets.length===0&&Math.random()<.35?r=Xo.laowu:s.length>0?r=s[Math.floor(Math.random()*s.length)]:r=Mn[Math.floor(Math.random()*Mn.length)],this.spawnPet(r.id,e,t,!1)}spawnPet(e,t,i,s=!1){var u;const r=this.hooks.getWorldGroup();if(!r)return null;let o;typeof e=="number"?o=Mn[((e|0)%Mn.length+Mn.length)%Mn.length]:typeof e=="string"&&Xo[e]?o=Xo[e]:o=Mn[0];const a=(u=Sn.pets)==null?void 0:u[o.id];if(!a)return null;if(this.pets.length>=Xc){const h=this.pets.shift();r.remove(h.spr.group),h.spr.dispose(),this.carriedIds.shift()}const l=Us(a,o.scale);l.group.position.set(t,0,i),r.add(l.group);let c=null;s||(c=Ga(o.tag,o.colorHex,"#140e1c"),c.position.set(0,3.35,0),l.group.add(c));const f={def:o,spr:l,badge:c,badgeTimer:s?0:2.6,state:"follow",stateTimer:0,cooldown:.75+Math.random()*.5,animPhase:Math.random()*Math.PI*2,targetPos:new z(t,0,i),startPos:new z(t,0,i),spinTick:0,popShotsLeft:0,popShotTimer:0,attackExecuted:!1,specialCount:0};return this.pets.push(f),this.carriedIds.push(o.id),s||(this._spawnSummonPillar(t,i,o.colorInt),this.hooks.spawnBurst(t,1,i,o.colorInt,18,9.5),this.hooks.sound.sfxPetSummon(),this.hooks.showToast(`🐱 召唤梗图猫：${o.name} · ${o.moveName}！`,3)),f}triggerPetSpecial(e=0){const t=this.pets[e];if(!t||t.exhausted||t.state==="despawn")return!1;const i=this.hooks.getPlayerPos(),s=this._findNearestEnemy(t.spr.group.position,28)||this._findNearestEnemy(i,28);return s?t.targetPos.copy(s.spr.group.position):t.targetPos.set(t.spr.group.position.x+2.5,0,t.spr.group.position.z-2.5),this._beginWindup(t),!0}getPetsSummary(){return this.pets.map((e,t)=>({idx:t,id:e.def.id,name:e.def.name,moveName:e.def.moveName,state:e.state,specialCount:e.specialCount,attacksLeft:Math.max(0,As-e.specialCount),exhausted:!!e.exhausted,x:Number(e.spr.group.position.x.toFixed(2)),z:Number(e.spr.group.position.z.toFixed(2))}))}_beginDespawn(e){const t=e.spr.group.position;e.state="despawn",e.stateTimer=Yc,e.exhausted=!0,e.spr.mesh.rotation.y=0,e.spr.setFrame(0),e.badge&&(e.spr.group.remove(e.badge),e.badge=null),this._spawnRing(t.x,t.z,e.def.colorInt,3.2,.42,.9),this._spawnRing(t.x,t.z,16777215,2,.3,.8),this.hooks.spawnBurst(t.x,1.2,t.z,e.def.colorInt,22,8.5),this.hooks.spawnBurst(t.x,1.4,t.z,16777215,10,6),this.hooks.showToast(`🐱 ${e.def.name} 出招 ${As} 次，功成退场！位置留给下一只猫～`,2.4)}_removePetAt(e){const t=this.hooks.getWorldGroup(),i=this.pets[e];if(i)if(t&&t.remove(i.spr.group),i.spr.dispose(),this.pets.splice(e,1),this.carriedIds.length>e&&this.carriedIds[e]===i.def.id)this.carriedIds.splice(e,1);else{const s=this.carriedIds.indexOf(i.def.id);s>=0&&this.carriedIds.splice(s,1)}}_findNearestEnemy(e,t){const i=this.hooks.getEnemies();let s=null,r=t;for(const o of i){if(o.dead)continue;const a=Math.hypot(o.spr.group.position.x-e.x,o.spr.group.position.z-e.z);a<r&&(r=a,s=o)}return s}_beginWindup(e){e.state="windup",e.stateTimer=e.def.windupDur,e.attackExecuted=!1,e.startPos.copy(e.spr.group.position),e.spr.setFrame(2),e.spr.setFacing(e.targetPos.x-e.spr.group.position.x),this._spawnRing(e.spr.group.position.x,e.spr.group.position.z,e.def.colorInt,2.2,e.def.windupDur+.08,.55)}_executeSpecial(e){const t=e.spr.group.position,i=e.def;e.attackExecuted=!0,e.specialCount++,e.specialCount>=As&&(e.exhausted=!0),e.spr.setFrame(3),this.hooks.sound.sfxPetSpecial(i.id),e.badge||(e.badge=Ga(i.tag,i.colorHex,"#140e1c"),e.badge.position.set(0,3.45,0),e.spr.group.add(e.badge)),e.badgeTimer=1.1;const s=this.hooks.getEnemies();if(i.id==="laowu"){this._spawnRing(t.x,t.z,16765503,8.4,.58,.96),this._spawnRing(t.x,t.z,16743194,8.4*.72,.45,.88),this._spawnDiscFlash(t.x,t.z,16762936,8.4*.88,.34,.45),this._spawnSeismicCracks(t.x,t.z,8.4*.92,16758832,8,.65),this._spawnSummonPillar(t.x,t.z,16765503,.38),this.hooks.spawnBurst(t.x,.8,t.z,16761910,26,13.5),this.hooks.spawnBurst(t.x,.6,t.z,9136970,14,10),this.hooks.addShake(.38);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);if(c<8.4){const f=a/(c||1),u=l/(c||1),h=1-c/8.4*.32;this.hooks.damageEnemy(o,Math.round(78*h),f*19,u*19,.65)}}return}if(i.id==="maodie"){const r=e.targetPos.x-t.x,o=e.targetPos.z-t.z,a=Math.hypot(r,o);if(a>1.2){const c=Math.min(a-.8,5.2),f=t.x+r/a*c,u=t.z+o/a*c;this.hooks.pointHitsWall(f,u,.65)||(t.x=f,t.z=u)}const l=4.8;this._spawnRing(t.x,t.z,16739888,l,.42,.92),this._spawnDiscFlash(t.x,t.z,16754224,l*.78,.28,.42),this.hooks.spawnBurst(t.x,1,t.z,16743208,18,11.5),this.hooks.addShake(.24);for(const c of s){if(c.dead)continue;const f=c.spr.group.position.x-t.x,u=c.spr.group.position.z-t.z,h=Math.hypot(f,u);h<l&&this.hooks.damageEnemy(c,86,f/(h||1)*22,u/(h||1)*22,.5)}return}if(i.id==="oiia"){e.spinTick=0,this._spawnRing(t.x,t.z,5631940,4.8,.55,.88),this.hooks.spawnBurst(t.x,.8,t.z,5631940,14,9);return}if(i.id==="popcat"){e.popShotsLeft=5,e.popShotTimer=0;return}if(i.id==="huhcat"){this._spawnRing(t.x,t.z,11307775,7.2,.55,.92),this._spawnRing(t.x,t.z,16748016,7.2*.62,.42,.8),this._spawnDiscFlash(t.x,t.z,10185727,7.2*.8,.3,.35),this.hooks.spawnBurst(t.x,1,t.z,12819455,18,10);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);c<7.2&&this.hooks.damageEnemy(o,48,a/(c||1)*11,l/(c||1)*11,1.45)}return}if(i.id==="smudge"){const r=Math.atan2(e.targetPos.z-t.z,e.targetPos.x-t.x);for(const o of[-.28,0,.28]){const a=r+o;this._spawnProjectile("plate",t.x+Math.cos(a)*.9,t.z+Math.sin(a)*.9,Math.cos(a)*20,Math.sin(a)*20,44,!0,.9)}this.hooks.spawnBurst(t.x,.9,t.z,7266544,10,8);return}if(i.id==="polite"){const r=s.filter(l=>!l.dead&&Math.hypot(l.spr.group.position.x-t.x,l.spr.group.position.z-t.z)<12.5).sort((l,c)=>Math.hypot(l.spr.group.position.x-t.x,l.spr.group.position.z-t.z)-Math.hypot(c.spr.group.position.x-t.x,c.spr.group.position.z-t.z)).slice(0,3);let o=t.x,a=t.z;for(const l of r){const c=l.spr.group.position.x,f=l.spr.group.position.z;this._spawnSlashBeam(o,a,c,f,16739253,.42),this.hooks.spawnBurst(c,1,f,16748232,10,9),this.hooks.damageEnemy(l,64,(c-o)*1.4,(f-a)*1.4,.35),o=c,a=f}r.length>0&&!this.hooks.pointHitsWall(o,a,.65)&&(t.x=o,t.z=a),this._spawnRing(t.x,t.z,16288450,3.4,.35,.85);return}if(i.id==="crying"){this._spawnRing(t.x,t.z,7125503,6.2,.5,.9),this._spawnRing(t.x,t.z,16769109,6.2*.68,.4,.85),this.hooks.spawnBurst(t.x,1,t.z,8111615,16,9.5),this.hooks.healPlayer(8);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);c<6.2&&this.hooks.damageEnemy(o,46,a/(c||1)*16,l/(c||1)*16,.45)}}}_spawnProjectile(e,t,i,s,r,o,a,l){const c=this.hooks.getWorldGroup();if(!c)return;const f=new ge(e==="plate"?a_:o_,e==="plate"?c_:l_);f.position.set(t,.85,i),c.add(f),this.projectiles.push({kind:e,mesh:f,vx:s,vz:r,dmg:o,piercing:a,life:l,hitSet:new Set})}_spawnRing(e,t,i,s,r,o=.88){const a=this.hooks.getWorldGroup();if(!a)return;const l=new tt({color:i,transparent:!0,opacity:o,side:Lt,depthWrite:!1}),c=new ge(Xf,l);c.position.set(e,.14,t),c.scale.setScalar(.5),a.add(c),this.vfx.push({kind:"ring",mesh:c,mat:l,life:r,maxLife:r,maxRadius:s,startOpacity:o})}_spawnDiscFlash(e,t,i,s,r,o=.45){const a=this.hooks.getWorldGroup();if(!a)return;const l=new tt({color:i,transparent:!0,opacity:o,depthWrite:!1}),c=new ge(Yf,l);c.position.set(e,.09,t),c.scale.setScalar(s),a.add(c),this.vfx.push({kind:"fade",mesh:c,mat:l,life:r,maxLife:r,startOpacity:o})}_spawnSummonPillar(e,t,i,s=.58){const r=this.hooks.getWorldGroup();if(!r)return;const o=new tt({color:i,transparent:!0,opacity:.72,side:Lt,depthWrite:!1}),a=new ge(i_,o);a.position.set(e,3.75,t),r.add(a),this.vfx.push({kind:"pillar",mesh:a,mat:o,life:s,maxLife:s,startOpacity:.72})}_spawnSeismicCracks(e,t,i,s,r=8,o=.65){const a=this.hooks.getWorldGroup();if(a)for(let l=0;l<r;l++){const c=l/r*Math.PI*2+(Math.random()-.5)*.25,f=i*(.68+Math.random()*.3),u=new tt({color:l%2===0?s:16773280,transparent:!0,opacity:.92,depthWrite:!1}),h=new ge(s_,u);h.scale.set(1,1,f),h.position.set(e+Math.cos(c)*(f*.5),.11,t+Math.sin(c)*(f*.5)),h.rotation.y=-c+Math.PI/2,a.add(h),this.vfx.push({kind:"fade",mesh:h,mat:u,life:o,maxLife:o,startOpacity:.92})}}_spawnSlashBeam(e,t,i,s,r,o=.38){const a=this.hooks.getWorldGroup();if(!a)return;const l=i-e,c=s-t,f=Math.max(.5,Math.hypot(l,c)),u=new tt({color:r,transparent:!0,opacity:.95,depthWrite:!1}),h=new ge(r_,u);h.scale.set(1,1,f),h.position.set((e+i)*.5,1,(t+s)*.5),h.rotation.y=-Math.atan2(c,l)+Math.PI/2,a.add(h),this.vfx.push({kind:"fade",mesh:h,mat:u,life:o,maxLife:o,startOpacity:.95})}update(e,t){const i=this.hooks.getPlayerPos();if(!i)return;const s=this.hooks.getEnemies(),r=this.hooks.getWorldGroup(),o=this.pets.length;for(let a=0;a<o;a++){const l=this.pets[a],c=l.spr.group.position;if(l.animPhase+=e*11,l.cooldown>0&&(l.cooldown-=e),l.badge&&l.badgeTimer>0&&(l.badgeTimer-=e,l.badge.position.y=Math.max(3.35,l.spr.mesh.position.y+1.95)+Math.sin(t*7+a)*.12,l.badgeTimer<=0&&(l.spr.group.remove(l.badge),l.badge=null)),l.state==="despawn"){l.stateTimer-=e;const f=Math.min(1,1-Math.max(0,l.stateTimer/Yc)),u=f<.3?1+Math.sin(f/.3*Math.PI)*.28:1,h=f<.3?u:Math.max(.02,1-(f-.3)/.7);l.spr.mesh.scale.set(l.def.scale*h,l.def.scale*h*(f<.3?1:1+(f-.3)*.5),1),l.spr.mesh.position.y=l.def.scale*.44+f*1.9,l.spr.group.children.forEach(d=>{d!==l.spr.mesh&&(d.visible=f<.25)}),l.stateTimer<=0&&(l.removeMe=!0);continue}if(l.state==="follow"){const f=a/Math.max(1,o)*Math.PI*2+t*.45,u=2.8+a%2*.85,h=i.x+Math.cos(f)*u,d=i.z+Math.sin(f)*u,g=l.cooldown<=0?this._findNearestEnemy(c,l.def.range):null;if(g){l.targetPos.copy(g.spr.group.position),this._beginWindup(l);continue}const _=h-c.x,m=d-c.z,p=Math.hypot(_,m);if(p>.35){const b=Math.min(13.5,Math.max(7.2,p*3.2)),E=c.x+_/p*b*e,y=c.z+m/p*b*e;(!this.hooks.pointHitsWall(E,y,.55)||p>10)&&(c.x=E,c.z=y),l.spr.setFacing(_),l.spr.setFrame((l.animPhase*.55|0)%2),l.spr.setHop(l.animPhase,.2)}else l.spr.setFrame(0),l.spr.setHop(l.animPhase*.4,.06);l.spr.mesh.rotation.y=0;continue}if(l.state==="windup"){l.stateTimer-=e;const f=1-Math.max(0,l.stateTimer/l.def.windupDur);if(l.spr.setFrame(2),l.def.id==="laowu"){const u=Math.sin(f*Math.PI*.65)*2.35;l.spr.mesh.position.y=l.def.scale*.44+u;const h=l.def.scale*(1+f*.22);l.spr.mesh.scale.set(h,h,1);const d=l.targetPos.x-c.x,g=l.targetPos.z-c.z,_=Math.hypot(d,g);if(_>1.8){const m=Math.min(_-1.5,9.5*e),p=c.x+d/_*m,b=c.z+g/_*m;this.hooks.pointHitsWall(p,b,.6)||(c.x=p,c.z=b)}}else{const u=1+Math.sin(f*Math.PI)*.16;l.spr.mesh.scale.set(l.def.scale*u,l.def.scale*u,1)}l.stateTimer<=0&&(l.state="attack",l.stateTimer=l.def.attackDur,this._executeSpecial(l));continue}if(l.state==="attack"){l.stateTimer-=e;const f=1-Math.max(0,l.stateTimer/l.def.attackDur);if(l.def.id==="laowu"){const u=f<.25?1-f*4:0;l.spr.mesh.position.y=l.def.scale*.42+u*.35;const h=l.def.scale*(1.28-f*.28),d=l.def.scale*(.82+f*.18);l.spr.mesh.scale.set(h,d,1)}else if(l.def.id==="oiia"){l.spr.mesh.rotation.y+=e*26;const u=1+Math.sin(t*38)*.14;l.spr.mesh.scale.set(l.def.scale*u,l.def.scale*1.04,1);const h=this._findNearestEnemy(c,9);if(h){const d=h.spr.group.position.x-c.x,g=h.spr.group.position.z-c.z,_=Math.hypot(d,g)||1,m=c.x+d/_*10.5*e,p=c.z+g/_*10.5*e;this.hooks.pointHitsWall(m,p,.6)||(c.x=m,c.z=p)}if(l.spinTick-=e,l.spinTick<=0){l.spinTick=.22,this._spawnRing(c.x,c.z,5631940,4.4,.24,.72);for(const d of s){if(d.dead)continue;const g=d.spr.group.position.x-c.x,_=d.spr.group.position.z-c.z,m=Math.hypot(g,_);m<4.5&&this.hooks.damageEnemy(d,24,g/(m||1)*7,_/(m||1)*7,.12)}}}else if(l.def.id==="popcat"&&(l.popShotTimer-=e,l.popShotsLeft>0&&l.popShotTimer<=0)){l.popShotsLeft--,l.popShotTimer=.11,l.spr.setFrame(l.popShotsLeft%2===0?3:2);const u=this._findNearestEnemy(c,18),h=u?u.spr.group.position.x:l.targetPos.x,d=u?u.spr.group.position.z:l.targetPos.z,g=Math.atan2(d-c.z,h-c.x)+(Math.random()-.5)*.16;l.spr.setFacing(Math.cos(g)),this._spawnProjectile("pop",c.x+Math.cos(g)*.8,c.z+Math.sin(g)*.8,Math.cos(g)*24,Math.sin(g)*24,34,!1,.85),this.hooks.spawnBurst(c.x+Math.cos(g)*.8,.9,c.z+Math.sin(g)*.8,16768853,4,5)}if(l.stateTimer<=0){if(l.exhausted||l.specialCount>=As){this._beginDespawn(l);continue}l.state="follow",l.cooldown=l.def.cooldown*(.9+Math.random()*.2),l.spr.mesh.rotation.y=0,l.spr.mesh.scale.set(l.def.scale,l.def.scale,1),l.spr.mesh.position.y=l.def.scale*.44,l.spr.setFrame(0)}}}for(let a=this.pets.length-1;a>=0;a--)this.pets[a].removeMe&&this._removePetAt(a);for(let a=this.projectiles.length-1;a>=0;a--){const l=this.projectiles[a];l.life-=e;const c=l.mesh.position;c.x+=l.vx*e,c.z+=l.vz*e,l.kind==="plate"&&(l.mesh.rotation.y+=e*16);let f=l.life<=0||this.hooks.pointHitsWall(c.x,c.z,.25);if(!f)for(const u of s){if(u.dead||l.hitSet.has(u))continue;const h=u.def.boss?2.4:1.15;if(Math.hypot(u.spr.group.position.x-c.x,u.spr.group.position.z-c.z)<h){l.hitSet.add(u);const d=Math.hypot(l.vx,l.vz)||1;if(this.hooks.damageEnemy(u,l.dmg,l.vx/d*10,l.vz/d*10,.15),this.hooks.spawnBurst(c.x,.9,c.z,l.kind==="plate"?7266544:16768853,6,6.5),!l.piercing){f=!0;break}}}f&&(r&&r.remove(l.mesh),this.projectiles.splice(a,1))}for(let a=this.vfx.length-1;a>=0;a--){const l=this.vfx[a];l.life-=e;const c=1-Math.max(0,l.life/l.maxLife);l.kind==="ring"?(l.mesh.scale.setScalar(.5+c*l.maxRadius),l.mat.opacity=(1-c)*l.startOpacity):(l.kind==="pillar"&&l.mesh.scale.set(1+c*.65,1,1+c*.65),l.mat.opacity=(1-c)*l.startOpacity),l.life<=0&&(r&&r.remove(l.mesh),l.mat.dispose(),this.vfx.splice(a,1))}}}const rs=document.getElementById("arcade-stage"),qf=document.getElementById("game-canvas"),Wt=new Yg({canvas:qf,antialias:!1,powerPreference:"high-performance"});Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));const At={portrait:!0,height:36,zOffset:18,lookShiftZ:3.4};function os(){const n=Math.max(240,rs.clientWidth||window.innerWidth),e=Math.max(320,rs.clientHeight||window.innerHeight);return{w:n,h:e}}Wt.setSize(os().w,os().h,!1);Wt.shadowMap.enabled=!0;Wt.shadowMap.type=el;Wt.outputColorSpace=Rt;Wt.toneMapping=hf;Wt.toneMappingExposure=1.08;const Cn=new Yh,bt=new ln(56,os().w/os().h,.5,240);function eo(){const{w:n,h:e}=os(),t=n/e;if(bt.aspect=t,At.portrait=t<.85,At.portrait){const i=za.clamp((.62-t)/.18,0,1);bt.fov=56+2*i,At.height=37+3.5*i,At.zOffset=22+2*i,At.lookShiftZ=3.2+.6*i}else bt.fov=45,At.height=25.5,At.zOffset=13.2,At.lookShiftZ=0;bt.updateProjectionMatrix(),Wt.setSize(n,e,!1),Sl()}const $f=new sd(12375295,2892344,1.2);Cn.add($f);const Nt=new ad(16773590,1.85);Nt.position.set(28,52,26);Nt.castShadow=!0;Nt.shadow.mapSize.set(1024,1024);Nt.shadow.camera.near=10;Nt.shadow.camera.far=140;const Xs=26;Nt.shadow.camera.left=-Xs;Nt.shadow.camera.right=Xs;Nt.shadow.camera.top=Xs;Nt.shadow.camera.bottom=-Xs;Nt.shadow.bias=-6e-4;Nt.shadow.normalBias=0;Cn.add(Nt);Cn.add(Nt.target);const Dr=new z(28,52,26),Mr=Xs*2/1024,u_=new z,h_=new z(0,1,0),jf=Dr.clone().normalize(),Rs=new z().crossVectors(h_,jf).normalize(),yr=new z().crossVectors(jf,Rs).normalize();function d_(){const n=x.player?x.player.group.position:u_.set(0,0,0);let e=n.x,t=n.z;const i=e*Rs.x+t*Rs.z,s=e*yr.x+t*yr.z,r=Math.round(i/Mr)*Mr-i,o=Math.round(s/Mr)*Mr-s;e+=r*Rs.x+o*yr.x,t+=r*Rs.z+o*yr.z,Nt.target.position.set(e,0,t),Nt.position.set(e+Dr.x,Dr.y,t+Dr.z),Nt.target.updateMatrixWorld()}const Fs=Kg(),to=document.getElementById("hud"),Ys=document.getElementById("title-screen"),Wa=document.getElementById("tape-grid"),Xa=document.getElementById("weapon-strip"),p_=document.getElementById("hp-hearts"),m_=document.getElementById("score-val"),Sr=document.getElementById("active-weapon-icon"),g_=document.getElementById("active-weapon-name"),x_=document.getElementById("active-weapon-ammo"),__=document.getElementById("key-gold"),v_=document.getElementById("key-cyan"),M_=document.getElementById("enemy-count"),Yo=document.getElementById("pet-count"),y_=document.getElementById("tape-tag"),S_=document.getElementById("stage-name"),b_=document.getElementById("saved-counter"),qc=document.getElementById("portal-status"),Ya=document.getElementById("toast-banner"),Ml=document.getElementById("boss-bar-wrap"),Zf=document.getElementById("boss-bar-fill"),qa=document.getElementById("radar-canvas"),xt=qa.getContext("2d"),$a=document.getElementById("overlay-modal"),E_=document.getElementById("modal-title"),w_=document.getElementById("modal-body"),$c=document.getElementById("modal-btns"),yl=document.getElementById("dual-stick-controls"),Or=document.getElementById("btn-layout"),kr=document.getElementById("btn-layout-deck"),jc=document.getElementById("btn-next-bgm"),Zc=document.getElementById("btn-title-bgm"),Kc=document.getElementById("title-bgm-name"),Jc=document.getElementById("hero-cassette"),Xi=document.getElementById("hero-cassette-img"),Qc=document.getElementById("hero-tape-cat"),ef=document.getElementById("hero-tape-name"),tf=document.getElementById("hero-tape-meta"),nf=document.getElementById("active-weapon-wrap");let zs=0;const sf=document.getElementById("vcr-counter"),rf=document.getElementById("vcr-channel"),bs=document.getElementById("vhs-tracking-glitch"),of=document.getElementById("modal-osd-mode");let qo=null;function si(){bs&&(bs.classList.remove("active"),bs.offsetWidth,bs.classList.add("active"),qo&&clearTimeout(qo),qo=setTimeout(()=>bs.classList.remove("active"),210))}function qs(n){const e=n||He.getCurrentTrack();Kc&&e&&(Kc.textContent=`${e.tape} · ${e.title.split("·")[0].trim()}`),Jc&&Jc.classList.toggle("reels-paused",He.muted)}He.onTrackChange=qs;function $s(){He.unlock();const n=He.nextTrack();return si(),qs(n),jt(`⏭ ${n.tape} · ${n.title} (${n.artist})`,2.6),n}function Kf(){document.body.classList.toggle("widescreen-mode"),si(),eo()}function Sl(){const n=x.mode==="playing"&&(At.portrait||"ontouchstart"in window||navigator.maxTouchPoints>0);yl.style.display=n?"block":"none";const e=document.body.classList.contains("widescreen-mode");Or&&(Or.textContent=e?"TV 9:16":"WIDE"),kr&&(kr.textContent=e?"TV 9:16":"TV 9:16 / WIDE")}const Gr=30,$o=4.6,jo=3.1,x={mode:"title",stageIdx:0,score:0,time:0,stageTime:0,shake:0,toastTimer:0,toastUntil:0,fireCount:0,player:null,hp:100,maxHp:100,invuln:0,slowTimer:0,weaponIdx:0,fireCd:0,ammo:{},keys:{gold:!1,cyan:!1},aimAngle:0,heroDir:"right",inWater:!1,waterZone:null,waterDepth:0,waterRippleCd:0,waterCollar:null,moveSpeedMult:1,animTime:0,worldGroup:null,walls:[],waterZones:[],waterMeshes:[],enemies:[],hostages:[],pickups:[],projectiles:[],enemyProjectiles:[],vfx:[],particles:[],portalObj:null,portalPos:new z,portalOpen:!1,savedCount:0,lostCount:0,waveTimer:0,bossRef:null};function Jf(){x.ammo={};for(const n of Ot)x.ammo[n.id]=n.startAmmo;x.weaponIdx=0,x.hp=x.maxHp}const yn=new Set,Hr=new We(0,0);let Vr=!1;const br=new cd,af=new Zn(new z(0,1,0),0),Yi=new z,ht={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1},dt={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1};let bl=-999;window.addEventListener("keydown",n=>{const e=n.key.toLowerCase();if(yn.add(e),x.mode!=="playing"){e==="escape"&&x.mode==="paused"&&El();return}e>="1"&&e<="9"?kn(parseInt(e,10)-1):e==="0"?kn(9):e==="q"?kn((x.weaponIdx+Ot.length-1)%Ot.length):e==="e"?kn((x.weaponIdx+1)%Ot.length):e==="m"?nu():e==="n"?$s():(e==="p"||e==="escape")&&io()});window.addEventListener("keyup",n=>yn.delete(n.key.toLowerCase()));const wi=document.getElementById("stick-move"),hs=document.getElementById("knob-move"),Ti=document.getElementById("stick-aim"),ds=document.getElementById("knob-aim"),Er=44;function Wr(n,e,t){t.active=!1,t.id=null,t.mouseDrag=!1,t.dx=0,t.dy=0,n.classList.remove("active","firing"),n.style.left="",n.style.right="",n.style.top="",n.style.bottom="",e.style.transform="translate(0px, 0px)"}function lf(n,e,t,i,s){const r=rs.getBoundingClientRect(),o=i-r.left,a=s-r.top,l=r.width*.5,c=62,f=n==="left"?Math.max(c,Math.min(l-16,o)):Math.max(l+16,Math.min(r.width-c,o)),u=Math.max(r.height*.36,Math.min(r.height-142,a));t.ox=r.left+f,t.oy=r.top+u,e.style.left=`${f-58}px`,e.style.top=`${u-58}px`,e.style.right="auto",e.style.bottom="auto",e.classList.add("active")}function Ai(n,e,t,i,s,r){let o=i-t.ox,a=s-t.oy;const l=Math.hypot(o,a),c=l>Er?Er:l,f=l>.001?o/l*c:0,u=l>.001?a/l*c:0;e.style.transform=`translate(${f}px, ${u}px)`,t.dx=f/Er,t.dy=u/Er,r&&n.classList.toggle("firing",Math.hypot(t.dx,t.dy)>.18)}rs.addEventListener("touchstart",n=>{if(He.unlock(),x.mode!=="playing")return;const e=rs.getBoundingClientRect();for(const t of n.changedTouches){const i=document.elementFromPoint(t.clientX,t.clientY)||n.target;if(i&&i.closest&&i.closest(".hud-panel, #weapon-strip, .hud-btns, .overlay-modal, button"))continue;n.preventDefault(),t.clientX-e.left<e.width*.5?ht.id===null&&(ht.active=!0,ht.id=t.identifier,lf("left",wi,ht,t.clientX,t.clientY),Ai(wi,hs,ht,t.clientX,t.clientY,!1)):dt.id===null&&(dt.active=!0,dt.id=t.identifier,lf("right",Ti,dt,t.clientX,t.clientY),Ai(Ti,ds,dt,t.clientX,t.clientY,!0))}},{passive:!1});window.addEventListener("touchmove",n=>{if(ht.id===null&&dt.id===null)return;let e=!1;for(const t of n.changedTouches)t.identifier===ht.id?(Ai(wi,hs,ht,t.clientX,t.clientY,!1),e=!0):t.identifier===dt.id&&(Ai(Ti,ds,dt,t.clientX,t.clientY,!0),e=!0);e&&n.preventDefault()},{passive:!1});function Qf(n){for(const e of n.changedTouches)e.identifier===ht.id&&Wr(wi,hs,ht),e.identifier===dt.id&&Wr(Ti,ds,dt)}window.addEventListener("touchend",Qf,{passive:!0});window.addEventListener("touchcancel",Qf,{passive:!0});function eu(n,e,t,i){n.addEventListener("mousedown",s=>{if(s.button!==0||x.mode!=="playing")return;s.stopPropagation(),He.unlock();const r=n.getBoundingClientRect();t.active=!0,t.mouseDrag=!0,t.ox=r.left+r.width*.5,t.oy=r.top+r.height*.5,n.classList.add("active"),Ai(n,e,t,s.clientX,s.clientY,i)})}eu(wi,hs,ht,!1);eu(Ti,ds,dt,!0);window.addEventListener("mousemove",n=>{if(ht.mouseDrag){Ai(wi,hs,ht,n.clientX,n.clientY,!1);return}if(dt.mouseDrag){Ai(Ti,ds,dt,n.clientX,n.clientY,!0);return}const e=qf.getBoundingClientRect();e.width>0&&e.height>0&&(Hr.x=(n.clientX-e.left)/e.width*2-1,Hr.y=-((n.clientY-e.top)/e.height)*2+1,bl=performance.now())});window.addEventListener("mousedown",n=>{He.unlock(),x.mode==="playing"&&(n.target.closest(".hud-panel, #weapon-strip, .hud-btns, #dual-stick-controls, .overlay-modal")||n.button===0&&(Vr=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(Vr=!1),ht.mouseDrag&&Wr(wi,hs,ht),dt.mouseDrag&&Wr(Ti,ds,dt)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("wheel",n=>{if(x.mode!=="playing")return;const e=n.deltaY>0?1:-1;kn((x.weaponIdx+e+Ot.length)%Ot.length)},{passive:!0});const Os=[{color:"#d93829",cat:"VHS-01",rating:"R",runtime:"94 MIN",en:"SUBURBAN NIGHTMARE",hero:"./ui/tape-hero-0.webp",spine:"./ui/spine-0.webp"},{color:"#1f7a73",cat:"VHS-02",rating:"PG-13",runtime:"88 MIN",en:"GILL-MAN'S BAYOU",hero:"./ui/tape-hero-1.webp",spine:"./ui/spine-1.webp"},{color:"#7c2348",cat:"VHS-03",rating:"R",runtime:"102 MIN",en:"DRACULA'S CASTLE",hero:"./ui/tape-hero-2.webp",spine:"./ui/spine-2.webp"},{color:"#d98a1c",cat:"VHS-04",rating:"PG-13",runtime:"96 MIN",en:"CURSE OF PYRAMID",hero:"./ui/tape-hero-3.webp",spine:"./ui/spine-3.webp"},{color:"#2454a3",cat:"VHS-05",rating:"R",runtime:"110 MIN",en:"AREA 51 DRIVE-IN",hero:"./ui/tape-hero-4.webp",spine:"./ui/spine-4.webp"}];Os.forEach(n=>{const e=new Image;e.src=n.hero});function ja(n,e=!0){const t=Math.max(0,Math.min(xn.length-1,n));zs=t;const i=xn[t],s=Os[t]||Os[0],r=i.title.split("·")[0].trim();Xi&&(Xi.src=s.hero,Xi.alt=`${s.cat} ${r}`,e&&(Xi.classList.remove("cassette-swap"),Xi.offsetWidth,Xi.classList.add("cassette-swap"))),Qc&&(Qc.textContent=s.cat),ef&&(ef.textContent=`${r} · ${s.en}`),tf&&(tf.textContent=`${s.rating} · ${s.runtime}`),Wa.querySelectorAll(".tape-card").forEach((a,l)=>a.classList.toggle("selected",l===t)),e&&(He.unlock(),He.sfxTapeClick(),si(),x.mode==="title"&&(He.playStageMusic(t),qs()))}function T_(){Wa.innerHTML="",xn.forEach((n,e)=>{const t=Os[e]||Os[0],i=n.title.split("·")[0].trim(),s=document.createElement("button");s.type="button",s.className="tape-card"+(e===zs?" selected":""),s.dataset.stageIdx=String(e),s.style.backgroundImage=`url('${t.spine}')`,s.innerHTML=`
      <div class="tape-catalog">
        <span class="tape-num">${t.cat}</span>
        <span class="tape-rating">${t.rating}</span>
      </div>
      <div class="tape-body">
        <div class="tape-title-row">
          <span class="tape-title">${i}</span>
          <span class="tape-selected-pill">▶ 已选</span>
        </div>
        <div class="tape-desc">${n.subtitle} · ${t.runtime}</div>
      </div>
    `,s.addEventListener("click",()=>{ja(e,!0)}),Wa.appendChild(s)}),ja(zs,!1)}function tu(){Xa.innerHTML="",Ot.forEach((n,e)=>{const t=document.createElement("div");t.className="w-slot"+(e===x.weaponIdx?" active":""),t.dataset.idx=e,t.title=`${n.name} — ${n.desc}`;const i=String(e+1).padStart(2,"0");t.innerHTML=`
      <span class="w-key">${i}</span>
      <img class="w-ico-img" src="./ui/weapon-${e}.png" alt="${n.shortName}" />
      <span class="w-amt" id="w-amt-${n.id}">${n.infinite?"∞":x.ammo[n.id]??0}</span>
    `,t.addEventListener("click",()=>{He.unlock(),kn(e)}),Xa.appendChild(t)})}function kn(n){x.weaponIdx=Math.max(0,Math.min(Ot.length-1,n)),no()}function no(){const n=Ot[x.weaponIdx];Sr&&Sr.tagName==="IMG"&&(Sr.src=`./ui/weapon-${x.weaponIdx}.png`,Sr.alt=n.shortName),g_.textContent=n.shortName||n.name,nf&&(nf.style.borderLeftColor=n.color||"#d93829"),x_.textContent=n.infinite?"∞":String(x.ammo[n.id]??0),Xa.querySelectorAll(".w-slot").forEach((t,i)=>{const s=Ot[i],r=x.ammo[s.id]??0;t.classList.toggle("active",i===x.weaponIdx),t.classList.toggle("empty",!s.infinite&&r<=0);const o=document.getElementById("w-amt-"+s.id);o&&(o.textContent=s.infinite?"∞":String(r))})}function jt(n,e=2){Ya.textContent=n,Ya.classList.add("show"),x.toastTimer=e,x.toastUntil=performance.now()+e*1e3}function nu(){const n=He.toggleMute();document.getElementById("btn-mute").textContent=n?"MUTE":"VOL",qs()}document.getElementById("btn-start-campaign").addEventListener("click",()=>{He.unlock(),He.sfxTapeClick(),Tl(zs,!0)});document.getElementById("btn-mute").addEventListener("click",nu);jc&&jc.addEventListener("click",$s);Zc&&Zc.addEventListener("click",n=>{n.stopPropagation(),$s()});Or&&Or.addEventListener("click",Kf);kr&&kr.addEventListener("click",Kf);Ys.addEventListener("pointerdown",()=>{He.unlock(),x.mode==="title"&&!He.currentTrackId&&He.playTitleMusic()},{passive:!0});document.getElementById("btn-pause").addEventListener("click",()=>{He.unlock(),He.sfxTapeClick(),x.mode==="playing"?io():x.mode==="paused"&&El()});function ks(n,e,t,i="VCR OSD"){of&&(of.textContent=i),E_.textContent=n,w_.innerHTML=e,$c.innerHTML="";for(const s of t){const r=document.createElement("button");r.className=s.primary?"btn-primary":"btn-secondary",r.textContent=s.label,r.addEventListener("click",()=>{He.sfxTapeClick(),s.keepOpen||$a.classList.remove("open"),s.onClick()}),$c.appendChild(r)}$a.classList.add("open")}function io(){x.mode="paused";const n=He.getCurrentTrack();ks("❚❚ PAUSE",`当前录像带：<b>${xn[x.stageIdx].code} · ${xn[x.stageIdx].title.split("·")[0].trim()}</b><br/>当前原声：<b>${n.tape} · ${n.title}</b> (${n.artist})`,[{label:"▶ RESUME TAPE · 继续战斗",primary:!0,onClick:El},{label:"⏭ NEXT TAPE BGM · 切换下一首BGM",primary:!1,keepOpen:!0,onClick:()=>{$s(),io()}},{label:"◀◀ RESTART TAPE · 重玩本关",primary:!1,onClick:()=>ps(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:so}],"STILL / PAUSE")}function El(){$a.classList.remove("open"),x.mode="playing"}function so(){x.mode="title",to.style.display="none",yl.style.display="none",Ys.style.display="flex",si(),He.playTitleMusic()}function cf(n,e,t=!1){const i=nt-1.2-e;if(n.x<-i&&(n.x=-i),n.x>i&&(n.x=i),n.z<-i&&(n.z=-i),n.z>i&&(n.z=i),!t)for(const s of x.walls){if(s.destroyed)continue;const r=s.w*.5+e,o=s.d*.5+e,a=n.x-s.x,l=n.z-s.z;if(Math.abs(a)<r&&Math.abs(l)<o){if(s.gateColor&&n===x.player.group.position&&(s.gateColor==="gold"&&x.keys.gold||s.gateColor==="cyan"&&x.keys.cyan)){s.destroyed=!0,s.mesh.visible=!1,He.sfxPickup(),jt(s.gateColor==="gold"?"🔑 金钥匙大门已开启！":"🔑 青钥匙大门已开启！"),Et(s.x,1.2,s.z,s.gateColor==="gold"?16436245:62932,18);continue}const c=r-Math.abs(a),f=o-Math.abs(l);c<f?n.x+=a>=0?c:-c:n.z+=l>=0?f:-f}}}function vi(n,e,t=.25){if(Math.abs(n)>nt-.8||Math.abs(e)>nt-.8)return{boundary:!0};for(const i of x.walls)if(!i.destroyed&&Math.abs(n-i.x)<i.w*.5+t&&Math.abs(e-i.z)<i.d*.5+t)return i;return null}function Za(n,e,t){for(const i of x.walls){if(i.destroyed||!i.destructible)continue;const s=Math.max(0,Math.abs(n-i.x)-i.w*.5),r=Math.max(0,Math.abs(e-i.z)-i.d*.5);Math.hypot(s,r)<=t&&(i.destroyed=!0,i.mesh.visible=!1,Et(i.x,1.1,i.z,5420936,16),Math.random()<.45&&wl(Math.random()<.35?"medkit":"ammo",i.x,i.z))}}const A_=new at(.24,.24,.24),iu=420,sn=new dl(A_,new tt({color:16777215}),iu);sn.instanceMatrix.setUsage(th);sn.frustumCulled=!1;sn.count=0;sn.castShadow=!1;sn.receiveShadow=!1;const Es=new Tt,R_=new Ve;let ws=null;function C_(){if(ws)return ws;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.62)"),t.addColorStop(.55,"rgba(255,255,255,0.24)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ws=new $r(n),ws.colorSpace=Rt,ws}const su=new ii(1,1);su.rotateX(-Math.PI/2);function P_(n,e,t,i=11.5){const s=new tt({map:C_(),color:t,transparent:!0,opacity:.22,blending:Qo,depthWrite:!1,toneMapped:!1}),r=new ge(su,s);return r.scale.set(i*2,1,i*2),r.position.set(n,.3,e),r.renderOrder=-1,r.castShadow=!1,r.receiveShadow=!1,r}function Et(n,e,t,i,s=10,r=7){for(let o=0;o<s&&!(x.particles.length>=iu);o++){const a=Math.random()*Math.PI*2,l=r*(.35+Math.random()*.85);x.particles.push({x:n,y:e,z:t,color:i,scale:1,vx:Math.cos(a)*l,vy:3.5+Math.random()*5,vz:Math.sin(a)*l,life:.35+Math.random()*.3,maxLife:.65})}}const I_=.56,Zo=.48,ru=new ei(.38,.54,24);ru.rotateX(-Math.PI/2);function L_(n,e){for(const t of x.waterZones)if(t.r!=null){if(Math.hypot(n-t.x,e-t.z)<t.r)return t}else if(Math.abs(n-t.x)<t.w*.5&&Math.abs(e-t.z)<t.d*.5)return t;return null}function D_(n,e){return n!=null&&n.toxic||e==="swamp"?8843180:e==="castle"?6333946:e==="pyramid"?3003583:14743551}function wr(n,e,t=14743551,i=2.1,s=.58){const r=new tt({color:t,transparent:!0,opacity:.82,side:Lt,depthWrite:!1}),o=new ge(ru,r);o.position.set(n,.165,e),o.renderOrder=3,x.worldGroup.add(o),x.vfx.push({kind:"water_ripple",mesh:o,life:s,maxLife:s,maxRadius:i})}function Xr(n,e,t,i,s=.32){const r=new ei(.2,.85,24);r.rotateX(-Math.PI/2);const o=new tt({color:i,transparent:!0,opacity:.85,side:Lt}),a=new ge(r,o);a.position.set(n,.14,e),x.worldGroup.add(a),x.vfx.push({kind:"ring",mesh:a,life:s,maxLife:s,maxRadius:t})}function ff(n,e,t,i,s,r,o=.18){const a=new fs(i,16,-s*.5,s);a.rotateX(-Math.PI/2);const l=new tt({color:r,transparent:!0,opacity:.42,side:Lt}),c=new ge(a,l);c.position.set(n,.25,e),c.rotation.y=-t,x.worldGroup.add(c),x.vfx.push({kind:"cone",mesh:c,life:o,maxLife:o})}function U_(){const n=x.particles.length;for(let e=0;e<n;e++){const t=x.particles[e];Es.position.set(t.x,t.y,t.z),Es.scale.setScalar(t.scale),Es.rotation.set(0,0,0),Es.updateMatrix(),sn.setMatrixAt(e,Es.matrix),sn.setColorAt(e,R_.setHex(t.color))}sn.count=n,n>0&&(sn.instanceMatrix.needsUpdate=!0,sn.instanceColor&&(sn.instanceColor.needsUpdate=!0))}const wn=new f_({getWorldGroup:()=>x.worldGroup,getPlayerPos:()=>{var n;return((n=x.player)==null?void 0:n.group.position)||null},getEnemies:()=>x.enemies,damageEnemy:(n,e,t,i,s)=>yi(n,e,t,i,s),spawnBurst:(n,e,t,i,s,r)=>Et(n,e,t,i,s,r),addShake:n=>{x.shake=Math.max(x.shake,n)},healPlayer:n=>{x.hp=Math.min(x.maxHp,x.hp+n),Gs()},showToast:(n,e)=>jt(n,e),sound:He,pointHitsWall:(n,e,t)=>vi(n,e,t)});function N_(){wn.clearStageMeshes(),x.worldGroup&&(Cn.remove(x.worldGroup),x.worldGroup.traverse(n=>{n.userData&&n.userData.batchedStatic&&n.geometry&&n.geometry.dispose()}),x.worldGroup=null),x.particles=[],sn.count=0,x.walls=[],x.waterZones=[],x.waterMeshes=[],x.enemies=[],x.hostages=[],x.pickups=[],x.projectiles=[],x.enemyProjectiles=[],x.vfx=[],x.particles=[],x.bossRef=null,Ml.style.display="none"}function wl(n,e,t,i=null){const s=Us(Fs.pickups[n],1.6);s.group.position.set(e,0,t),x.worldGroup.add(s.group),x.pickups.push({kind:n,weaponId:i,x:e,z:t,spr:s,taken:!1,phase:Math.random()*6})}function Mi(n,e,t){const i=Wf[n];if(!i)return null;const s=i.sprite||n,r=i.boss?5.4:Math.max(2.65,i.size*1.62),o=Us(Fs.enemies[s],r);o.group.position.set(e,0,t),x.worldGroup.add(o.group);const a={typeId:n,def:i,spr:o,hp:i.hp,maxHp:i.hp,vx:0,vz:0,flash:0,stun:0,burn:0,burnTick:0,fireCd:(i.fireRate||2)*(.5+Math.random()*.7),specialCd:2+Math.random()*2,animPhase:Math.random()*6,dead:!1};return x.enemies.push(a),i.boss&&(x.bossRef=a,Ml.style.display="block",Zf.style.width="100%"),a}function ps(n){N_(),x.stageIdx=n;const e=xn[n];x.worldGroup=new Xt,Cn.add(x.worldGroup),x.worldGroup.add(sn),Cn.background=new Ve(e.skyColor),Cn.fog=new hl(e.fogColor,62,148),Nt.color.setHex(e.sunColor),$f.color.setHex(e.ambientColor);const t=Fx(e),i=new ge(new ii(nt*2+28,nt*2+28),t);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,x.worldGroup.add(i);const s=[];for(const y of e.roads)s.push(Ox(y,e.biome));for(const y of e.waterZones){const{group:I,waterMesh:R}=kx(y,e.biome);x.worldGroup.add(R);for(const C of[...I.children])C!==R&&s.push(C);x.waterMeshes.push(R),x.waterZones.push(y)}x.worldGroup.add(Zx(e,nt));const r=e.biome==="suburb"?16765286:e.biome==="swamp"?16760331:e.biome==="castle"?16743168:e.biome==="pyramid"?16752128:62932;for(const[y,I]of[[-7,31],[7,31],[-7,16],[7,16],[0,-2],[0,-34]])x.worldGroup.add(P_(y,I,r));const o=e.biome==="castle"?"castle_wall":e.biome==="pyramid"?"sandstone":e.biome==="area51"?"lab_wall":e.biome==="swamp"?"wood_rail":"fence";for(const[y,I,R,C]of[[0,-nt,nt*2+2,2],[0,nt,nt*2+2,2],[-nt,0,2,nt*2],[nt,0,2,nt*2]]){const D=Oc(R,C,o);D.position.set(y,0,I),s.push(D)}for(const y of e.walls){const I=Oc(y.w,y.d,y.style,y.gateColor);I.position.set(y.x,0,y.z),y.destructible||y.gateColor?x.worldGroup.add(I):s.push(I),x.walls.push({...y,mesh:I,destroyed:!1})}for(const y of e.props){const I=Ux(y.kind);I.position.set(y.x,0,y.z),I.rotation.y=y.rotY||0,y.scale&&y.scale!==1&&I.scale.setScalar(y.scale),s.push(I)}const a=n_(s,x.worldGroup,{chunks:3,extent:nt+8});x.batchStats=a,x.portalObj=Bx(),x.portalPos.set(e.portal.x,0,e.portal.z),x.portalObj.group.position.copy(x.portalPos),x.worldGroup.add(x.portalObj.group),x.portalOpen=!1,x.player=Us(Fs.hero,2.95),x.player.group.position.set(e.spawn.x,0,e.spawn.z);const l=new Xt,c=new ei(.58,.92,24);c.rotateX(-Math.PI/2);const f=new tt({color:3718648,transparent:!0,opacity:.65,side:Lt,depthWrite:!1}),u=new ge(c,f);u.renderOrder=4;const h=new ei(.46,.62,24);h.rotateX(-Math.PI/2);const d=new tt({color:16777215,transparent:!0,opacity:.85,side:Lt,depthWrite:!1}),g=new ge(h,d);g.position.y=.01,g.renderOrder=5,l.add(u,g),l.position.y=.165,l.visible=!1,x.player.group.add(l),x.waterCollar={group:l,outerMat:f,innerMat:d},x.inWater=!1,x.waterZone=null,x.waterDepth=0,x.waterRippleCd=0,x.moveSpeedMult=1,x.worldGroup.add(x.player.group),x.heroDir="right",Al(x.heroDir),x.hp=x.maxHp,x.invuln=1,x.stageTime=0,x.fireCd=0,x.keys={gold:!1,cyan:!1},x.savedCount=0,x.lostCount=0,x.waveTimer=3.5;const _=new ei(1.15,1.48,24);_.rotateX(-Math.PI/2);for(const y of e.hostages){const I=Ha.find(M=>M.id===y.type)||Ha[0],R=Us(Fs.hostages[y.type],2.75);R.group.position.set(y.x,0,y.z);const C=Ga("HELP!","#ff006e","#ffffff");C.position.set(0,3.15,0),R.group.add(C);const D=new tt({color:3800852,transparent:!0,opacity:.42,side:Lt,depthWrite:!1}),T=new ge(_,D);T.position.y=.06,R.group.add(T),x.worldGroup.add(R.group),x.hostages.push({id:y.type,name:I.name,bonus:I.bonus,spr:R,badge:C,safeRing:T,safeRingMat:D,hp:85,maxHp:85,saved:!1,dead:!1,threatened:!1,animPhase:Math.random()*6})}for(const y of e.pickups)wl(y.kind,y.x,y.z,y.weaponId||null);const m=[[-8.5,-10.5],[8.5,-11],[-4,-14.5],[4.5,-15.5],[-10.5,-5.5],[10.5,-6],[0,-18]];for(let y=0;y<m.length;y++){const I=e.roster[y%e.roster.length],R=e.spawn.x+m[y][0],C=e.spawn.z+m[y][1];vi(R,C,1.1)||Mi(I,R,C)}const p=14+n*2;for(let y=0;y<p;y++){const I=e.roster[(y+2)%e.roster.length];let R=0,C=0;for(let D=0;D<24;D++){R=(Math.random()-.5)*(nt*1.75),C=(Math.random()-.5)*(nt*1.75);const T=Math.hypot(R-e.spawn.x,C-e.spawn.z)>17,M=e.hostages.every(v=>Math.hypot(R-v.x,C-v.z)>6.5);if(T&&M&&!vi(R,C,1.1))break}Mi(I,R,C)}wn.respawnCarriedPets(e.spawn.x,e.spawn.z),e.hasBoss&&e.bossSpawn&&Mi("martian_overlord",e.bossSpawn.x,e.bossSpawn.z);const b=Math.min(e.spawn.z+At.lookShiftZ,nt-12);bt.position.set(e.spawn.x,At.height,b-At.lookShiftZ+At.zOffset),bt.lookAt(e.spawn.x,.5,b);const E=String(n+1).padStart(2,"0");y_.textContent=`VHS-${E}`,rf&&(rf.textContent=`CH-${E}`),S_.textContent=e.title.split("·")[0].trim(),x.bossMusicTriggered=!1,no(),Gs(),x.mode!=="title"&&(He.playStageMusic(n),si(),jt(`▶ VHS-${E} · ${e.title}`,2.2)),x.mode="playing",Sl()}async function Tl(n,e=!1){await vl(),e&&(x.score=0,Jf()),Ys.style.display="none",to.style.display="block",tu(),ps(n),Sl()}function Fn(n,e=.42,t=.42,i=.42,s="box"){const r=new Xt,o=new tt({color:n,toneMapped:!1}),a=new tt({color:16777215,toneMapped:!1});if(s==="water"){const l=new ge(new at(.36,.3,.88),o),c=new ge(new at(.2,.18,.45),a);c.position.set(0,.08,.1),r.add(l,c)}else if(s==="soda"){const l=new ge(new bn(.28,.28,.68,10),o),c=new ge(new bn(.29,.29,.1,10),a);c.position.y=.3;const f=new ge(new bn(.3,.3,.14,10),a);r.add(l,c,f)}else if(s==="banana"){const l=new ge(new at(.62,.22,.28),o);l.rotation.y=.35,l.position.x=-.18;const c=new ge(new at(.62,.22,.28),o);c.rotation.y=-.35,c.position.x=.18;const f=new ge(new at(.18,.24,.2),new tt({color:3875604}));f.position.set(-.46,0,-.1),r.add(l,c,f)}else if(s==="frisbee"){const l=new ge(new bn(.46,.46,.14,14),o),c=new ge(new bn(.24,.24,.16,12),a);r.add(l,c)}else if(s==="blade"){const l=new ge(new at(1.7,.18,.36),o),c=new ge(new at(.36,.18,1.7),o),f=new ge(new bn(.26,.26,.24,10),new tt({color:16711790}));r.add(l,c,f)}else if(s==="toast"){const l=new ge(new at(.54,.2,.56),o),c=new ge(new at(.6,.14,.62),new tt({color:8142608}));r.add(c,l)}else if(s==="fire"){const l=new ge(new Br(.32,0),o),c=new ge(new Br(.16,0),a);r.add(l,c)}else r.add(new ge(new at(e,t,i),o));return x.worldGroup.add(r),r}function yi(n,e,t=0,i=0,s=0,r=0){if(n.dead)return;let o=e;if(n.def.ai==="shield"&&(o*=.75),n.hp-=o,n.flash=.12,n.vx+=t,n.vz+=i,s>0&&(n.stun=Math.max(n.stun,s)),r>0&&(n.burn=Math.max(n.burn,3)),He.sfxHit(),n.def.boss&&(Zf.style.width=`${Math.max(0,n.hp/n.maxHp*100)}%`),n.hp<=0){n.dead=!0;const a=n.spr.group.position;Et(a.x,.9,a.z,3800852,n.def.boss?36:12,n.def.boss?13:8),x.worldGroup.remove(n.spr.group),n.spr.dispose(),x.score+=n.def.score,He.sfxKill(),n.def.splitsInto&&(Mi(n.def.splitsInto,a.x-.8,a.z),Mi(n.def.splitsInto,a.x+.8,a.z)),n.def.boss&&(x.bossRef=null,Ml.style.display="none",jt("🛸 火星母舰霸主已击毁！+3000分！",3.5),x.shake=.8),wn.rollEnemyKillDrop(a.x,a.z),Math.random()<.18&&wl(Math.random()<.25?"medkit":"ammo",a.x,a.z)}}const ou=["right","downRight","down","downLeft","left","upLeft","up","upRight"],Ka={right:0,downRight:Math.PI*.25,down:Math.PI*.5,downLeft:Math.PI*.75,left:Math.PI,upLeft:-Math.PI*.75,up:-Math.PI*.5,upRight:-Math.PI*.25},B_=6*Math.PI/180;function F_(n,e,t){if(Math.hypot(n,e)<.01)return t||"right";const i=Math.atan2(e,n);if(t&&Ka[t]!==void 0){let r=i-Ka[t];for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;if(Math.abs(r)<=Math.PI/8+B_)return t}const s=(Math.round(i/(Math.PI/4))%8+8)%8;return ou[s]}function Al(n){var t;if(!x.player)return;x.heroDir=n;const e=((t=Fs.hero)==null?void 0:t.keys)||{side:0,down:1,up:2,downRight:3,upRight:4};switch(n){case"up":x.player.setRow(e.up??2),x.player.setFlipX(!1);break;case"down":x.player.setRow(e.down??1),x.player.setFlipX(!1);break;case"left":x.player.setRow(e.side??0),x.player.setFlipX(!0);break;case"downRight":x.player.setRow(e.downRight??3),x.player.setFlipX(!1);break;case"downLeft":x.player.setRow(e.downRight??3),x.player.setFlipX(!0);break;case"upRight":x.player.setRow(e.upRight??4),x.player.setFlipX(!1);break;case"upLeft":x.player.setRow(e.upRight??4),x.player.setFlipX(!0);break;default:x.player.setRow(e.side??0),x.player.setFlipX(!1);break}}function au(){const n=Ot[x.weaponIdx];if(!n.infinite&&(x.ammo[n.id]??0)<=0){kn(0);return}x.fireCd=n.cooldown,x.fireCount++,n.infinite||(x.ammo[n.id]=Math.max(0,x.ammo[n.id]-1),no()),He.sfxWeapon(n.id);const e=x.player.group.position,t=x.aimAngle,i=parseInt(n.color.slice(1),16);if(x.player.setFrame(3),n.kind==="bolt"){const s=t+(Math.random()-.5)*(n.spreadDeg*Math.PI/180),r=Fn(i,.34,.24,.65,"water");r.position.set(e.x+Math.cos(s)*.9,.8,e.z+Math.sin(s)*.9),r.rotation.y=-s+Math.PI/2,x.projectiles.push({kind:"bolt",w:n,mesh:r,vx:Math.cos(s)*n.speed,vz:Math.sin(s)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="lob"){const s=Fn(i,.42,.56,.42,"soda");s.position.set(e.x+Math.cos(t)*.8,1,e.z+Math.sin(t)*.8);const r=.72;x.projectiles.push({kind:"lob",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,vy:11.5,life:r,maxLife:r})}else if(n.kind==="boomerang"){const s=Fn(i,.65,.22,.34,"banana");s.position.set(e.x+Math.cos(t)*.9,.9,e.z+Math.sin(t)*.9),x.projectiles.push({kind:"boomerang",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:1.35,maxLife:1.35,returning:!1,hitSet:new Set})}else if(n.kind==="melee"){const s=n.arcDeg*Math.PI/180;ff(e.x,e.z,t,n.range,s,i,.16),x.shake=Math.max(x.shake,.22);for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c<=n.range+r.def.size*.35){const f=Math.atan2(Math.sin(Math.atan2(l,a)-t),Math.cos(Math.atan2(l,a)-t));if(Math.abs(f)<=s*.58){const u=a/(c||1),h=l/(c||1);yi(r,n.damage,u*n.knockback,h*n.knockback,n.stun),Et(o.x,1,o.z,16769333,8,8)}}}for(let r=x.enemyProjectiles.length-1;r>=0;r--){const o=x.enemyProjectiles[r],a=o.mesh.position.x-e.x,l=o.mesh.position.z-e.z;if(Math.hypot(a,l)<=n.range+.8){const c=Fn(16769333,.45,.45,.45);c.position.copy(o.mesh.position),x.projectiles.push({kind:"bolt",w:{...n,damage:48,knockback:6},mesh:c,vx:Math.cos(t)*28,vz:Math.sin(t)*28,life:.9,hitSet:new Set}),x.worldGroup.remove(o.mesh),x.enemyProjectiles.splice(r,1),Et(c.position.x,.9,c.position.z,16777215,6,6)}}}else if(n.kind==="suction"){const s=n.arcDeg*Math.PI/180;ff(e.x,e.z,t,n.range,s,i,.11);for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c<=n.range){const f=Math.atan2(Math.sin(Math.atan2(l,a)-t),Math.cos(Math.atan2(l,a)-t));if(Math.abs(f)<=s*.56){const u=a/(c||1),h=l/(c||1),d=r.def.small?n.damage*n.smallBonus:n.damage;yi(r,d,-u*n.pullForce*.28,-h*n.pullForce*.28,.1)}}}}else if(n.kind==="ricochet"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=Fn(i,.62,.14,.62,"frisbee");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),x.projectiles.push({kind:"ricochet",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,bounces:n.bounces,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="fireburst"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=Fn(r%2?16730112:16769333,.36,.36,.36,"fire");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),x.projectiles.push({kind:"fireburst",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="blade"){const s=Fn(14870768,1.5,.18,1.5,"blade");s.position.set(e.x+Math.cos(t)*1.1,.48,e.z+Math.sin(t)*1.1),x.projectiles.push({kind:"blade",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="dual_parallel"){const s=-Math.sin(t)*n.parallelGap,r=Math.cos(t)*n.parallelGap;for(const o of[-1,1]){const a=Fn(i,.46,.22,.46,"toast");a.position.set(e.x+Math.cos(t)*.9+s*o,.9,e.z+Math.sin(t)*.9+r*o),x.projectiles.push({kind:"bolt",w:n,mesh:a,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="radial"){Xr(e.x,e.z,n.radius,i,.36),Xr(e.x,e.z,n.radius*.72,62932,.28),x.shake=Math.max(x.shake,.55);for(const s of x.enemies){if(s.dead)continue;const r=s.spr.group.position,o=r.x-e.x,a=r.z-e.z,l=Math.hypot(o,a);if(l<=n.radius){const c=o/(l||1),f=a/(l||1);yi(s,n.damage,c*n.knockback,f*n.knockback,n.stun)}}for(let s=x.enemyProjectiles.length-1;s>=0;s--){const r=x.enemyProjectiles[s];Math.hypot(r.mesh.position.x-e.x,r.mesh.position.z-e.z)<=n.radius&&(x.worldGroup.remove(r.mesh),x.enemyProjectiles.splice(s,1))}}}function z_(n,e,t){He.sfxExplosion(),x.shake=Math.max(x.shake,.38),Xr(n,e,t.aoeRadius,16726876,.32),Et(n,.8,e,16726876,18,10),Et(n,.8,e,16777215,10,8),Za(n,e,t.aoeRadius*.85);for(const i of x.enemies){if(i.dead)continue;const s=i.spr.group.position,r=s.x-n,o=s.z-e,a=Math.hypot(r,o);if(a<=t.aoeRadius){const l=r/(a||1),c=o/(a||1);yi(i,t.damage,l*t.knockback,c*t.knockback,.35)}}}function Ja(){if(x.hostages.filter(e=>!e.saved&&!e.dead).length===0){if(x.savedCount===0){x.mode="gameover",ks("■ STOP — TAPE EATEN","所有邻居都被B级片怪物吃掉了……<br/><b>BE KIND, PLEASE REWIND</b>",[{label:"◀◀ REWIND & RETRY · 重玩本关",primary:!0,onClick:()=>ps(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:so}],"TAPE JAM");return}x.portalOpen||(x.portalOpen=!0,He.sfxPortalOpen(),si(),x.stageIdx===xn.length-1&&!x.bossMusicTriggered&&(x.bossMusicTriggered=!0,He.playBossMusic()),jt("▶▶ PORTAL OPEN! 快冲向北侧出口传送门！",4.5))}}const $t={};function Tr(n,e,t){$t[e]!==t&&($t[e]=t,n.textContent=t)}function Gs(){const n=Math.max(0,Math.min(5,Math.ceil(x.hp/20)));if($t.hpSegs!==n){$t.hpSegs=n;const i=n<=1?"crit":n<=2?"warn":"";let s="";for(let r=0;r<5;r++)s+=`<span class="hp-seg ${r<n?i:"empty"}"></span>`;p_.innerHTML=s}const e=Math.floor(x.time);if(sf&&$t.sec!==e){$t.sec=e;const i=String(Math.floor(e/3600)).padStart(2,"0"),s=String(Math.floor(e%3600/60)).padStart(2,"0"),r=String(e%60).padStart(2,"0");sf.textContent=`SP ${i}:${s}:${r}`}Tr(m_,"score",String(x.score).padStart(6,"0")),$t.kg!==x.keys.gold&&($t.kg=x.keys.gold,__.classList.toggle("has-gold",x.keys.gold)),$t.kc!==x.keys.cyan&&($t.kc=x.keys.cyan,v_.classList.toggle("has-cyan",x.keys.cyan));let t=0;for(const i of x.enemies)i.dead||t++;if(Tr(M_,"enemies",`HOSTILES ${String(t).padStart(2,"0")}`),Tr(b_,"saved",`救出 ${x.savedCount}/${x.hostages.length}`),Tr(qc,"portal",x.portalOpen?"▶ PORTAL OPEN!":"PORTAL LOCKED"),Yo){const i=wn.pets.length;$t.pc!==i&&($t.pc=i,Yo.textContent=`CATS ${i}`,Yo.classList.toggle("active",i>0))}if($t.po!==x.portalOpen&&($t.po=x.portalOpen,qc.classList.toggle("open",x.portalOpen)),x.bossRef&&!x.bossRef.dead&&!x.bossMusicTriggered&&x.player){const i=x.bossRef.spr.group.position,s=x.player.group.position;if(Math.hypot(i.x-s.x,i.z-s.z)<34){x.bossMusicTriggered=!0;const r=He.playBossMusic();si(),jt(`📼 BOSS TAPE · ${r.title}`,3)}}}function O_(){const n=qa.width,e=qa.height;xt.fillStyle="#06140b",xt.fillRect(0,0,n,e),xt.strokeStyle="rgba(124, 255, 122, 0.2)",xt.lineWidth=1,xt.beginPath(),xt.moveTo(n/2,0),xt.lineTo(n/2,e),xt.moveTo(0,e/2),xt.lineTo(n,e/2),xt.stroke();const t=r=>(r+nt)/(nt*2)*n;xt.fillStyle="rgba(148, 163, 184, 0.35)";for(const r of x.walls){if(r.destroyed)continue;const o=t(r.x-r.w*.5),a=t(r.z-r.d*.5);xt.fillRect(o,a,Math.max(2,r.w/(nt*2)*n),Math.max(2,r.d/(nt*2)*e))}const i=t(x.portalPos.x),s=t(x.portalPos.z);xt.fillStyle=x.portalOpen?"#00f5d4":"#64748b",xt.beginPath(),xt.arc(i,s,x.portalOpen?5:3,0,Math.PI*2),xt.fill(),xt.fillStyle="#ff2a55";for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position;xt.fillRect(t(o.x)-1.5,t(o.z)-1.5,r.def.boss?5:3,r.def.boss?5:3)}for(const r of x.hostages){if(r.saved||r.dead)continue;const o=r.spr.group.position;xt.fillStyle=r.threatened&&Math.floor(x.time*8)%2?"#ffe135":"#39ff14",xt.beginPath(),xt.arc(t(o.x),t(o.z),3.2,0,Math.PI*2),xt.fill()}if(x.player){const r=x.player.group.position;xt.fillStyle="#ffffff",xt.fillRect(t(r.x)-2.5,t(r.z)-2.5,5,5)}}let uf=performance.now(),Ko=1;function k_(n){if(x.time+=n,x.toastUntil>0&&performance.now()>=x.toastUntil&&(x.toastUntil=0,x.toastTimer=0,Ya.classList.remove("show")),x.mode!=="playing"||!x.player)return;x.stageTime+=n;const e=x.stageTime<Gr,t=xn[x.stageIdx],i=x.player.group.position;let s=0,r=0;(yn.has("w")||yn.has("arrowup"))&&(r-=1),(yn.has("s")||yn.has("arrowdown"))&&(r+=1),(yn.has("a")||yn.has("arrowleft"))&&(s-=1),(yn.has("d")||yn.has("arrowright"))&&(s+=1),ht.active&&(s=ht.dx,r=ht.dy);const o=Math.hypot(s,r);o>.01&&(s/=Math.max(1,o),r/=Math.max(1,o)),x.slowTimer>0&&(x.slowTimer-=n),x.invuln>0&&(x.invuln-=n);const a=x.waterZone,l=L_(i.x,i.z),c=!!l,u=D_(l||a,t.biome);c!==x.inWater?(x.inWater=c,x.waterZone=l,x.waterRippleCd=.16,He.sfxSplash(!c),Et(i.x,.25,i.z,u,c?14:9,c?5.6:4.2),Et(i.x,.25,i.z,16777215,c?8:5,4),wr(i.x,i.z,u,2,.52),wr(i.x,i.z,16777215,2.85,.72)):x.waterZone=l;const h=c?Zo:0,d=Zo/.18*n;if(x.waterDepth<h?x.waterDepth=Math.min(h,x.waterDepth+d):x.waterDepth>h&&(x.waterDepth=Math.max(h,x.waterDepth-d)),x.player.setSubmerge(x.waterDepth),x.waterCollar){const M=x.waterDepth>.05;if(x.waterCollar.group.visible=M,M){const v=(.72+x.waterDepth/Zo*.34)*(1+Math.sin(x.time*8)*.06);x.waterCollar.group.scale.setScalar(v),x.waterCollar.outerMat.color.setHex(u),x.waterCollar.outerMat.opacity=.55+Math.sin(x.time*6)*.12,x.waterCollar.innerMat.opacity=.78+Math.cos(x.time*9)*.12}}const g=c?I_:1,_=x.slowTimer>0?.62:1;x.moveSpeedMult=Math.min(g,_);const m=10.6*x.moveSpeedMult;i.x+=s*m*n,i.z+=r*m*n,cf(i,.72,!1),c&&(x.waterRippleCd-=n,o>.1&&x.waterRippleCd<=0?(x.waterRippleCd=.22,wr(i.x,i.z,u,2.25,.6),Math.random()<.7&&Et(i.x,.2,i.z,u,3,3.2)):o<=.1&&x.waterRippleCd<=0&&(x.waterRippleCd=.65,wr(i.x,i.z,u,1.75,.65)));const p=performance.now()-bl<350;dt.active&&Math.hypot(dt.dx,dt.dy)>.16?x.aimAngle=Math.atan2(dt.dy,dt.dx):Vr?(br.setFromCamera(Hr,bt),br.ray.intersectPlane(af,Yi)&&(x.aimAngle=Math.atan2(Yi.z-i.z,Yi.x-i.x))):ht.active&&Math.hypot(ht.dx,ht.dy)>.16?x.aimAngle=Math.atan2(ht.dy,ht.dx):o>.1?x.aimAngle=Math.atan2(r,s):p&&(br.setFromCamera(Hr,bt),br.ray.intersectPlane(af,Yi)&&(x.aimAngle=Math.atan2(Yi.z-i.z,Yi.x-i.x)));const b=F_(Math.cos(x.aimAngle),Math.sin(x.aimAngle),x.heroDir);Al(b),x.player.setFlash(x.invuln>0&&Math.floor(x.time*18)%2===0,16731501),o>.1?(x.animTime+=n*(c?7.5:11),x.fireCd<=.05&&x.player.setFrame(1+Math.floor(x.animTime)%2),x.player.setHop(x.animTime,c?.08:.14)):(x.fireCd<=.05&&x.player.setFrame(0),x.player.setHop(c?x.time*3.5:0,c?.045:0)),x.fireCd>0&&(x.fireCd-=n),(Vr||dt.active&&Math.hypot(dt.dx,dt.dy)>.18)&&x.fireCd<=0&&au();for(const M of x.pickups)if(!M.taken&&(M.phase+=n*4,M.spr.mesh.position.y=.65+Math.sin(M.phase)*.14,Math.hypot(M.x-i.x,M.z-i.z)<1.55)){if(M.taken=!0,M.spr.group.visible=!1,He.sfxPickup(),M.kind==="medkit")x.hp=Math.min(x.maxHp,x.hp+40),jt("🍔 急救汉堡 +40 HP！",1.6);else if(M.kind==="ammo"){for(const v of Ot)v.infinite||(x.ammo[v.id]=Math.min(v.maxAmmo,(x.ammo[v.id]||0)+Math.ceil(v.ammoPickup*.55)));jt("📦 全武器弹药补给！",1.6),no()}else if(M.kind==="key_gold")x.keys.gold=!0,jt("🔑 获得金钥匙！可开启金色大门！",2.4);else if(M.kind==="key_cyan")x.keys.cyan=!0,jt("🔑 获得青钥匙！可开启青色大门！",2.4);else if(M.kind==="weapon_box"&&M.weaponId){const v=ex[M.weaponId];if(v){x.ammo[v.id]=Math.min(v.maxAmmo,(x.ammo[v.id]||0)+v.ammoPickup);const L=Ot.findIndex(O=>O.id===v.id);L>=0&&kn(L),jt(`${v.icon} 拾取 ${v.name}！`,2.2)}}}const y=Math.max(0,Gr-x.stageTime),I=y>3?1:y/3;for(const M of x.hostages){if(M.saved||M.dead)continue;if(M.animPhase+=n*7,M.spr.setFrame(Math.floor(M.animPhase)%2),M.spr.setHop(M.animPhase,.08),M.badge.position.y=2.3+Math.sin(M.animPhase*1.3)*.14,M.threatened=!1,M.safeRing&&(M.safeRing.visible=e,e)){const L=.92+Math.sin(x.time*4+M.animPhase*.3)*.1;M.safeRing.scale.setScalar(L),M.safeRingMat.opacity=(.34+Math.sin(x.time*4)*.1)*I}const v=M.spr.group.position;Math.hypot(v.x-i.x,v.z-i.z)<2&&(M.saved=!0,x.savedCount++,x.score+=M.bonus,x.worldGroup.remove(M.spr.group),M.spr.dispose(),He.sfxRescue(),Et(v.x,1,v.z,3800852,16,8),jt(`🎉 救出 ${M.name}！+${M.bonus}分 (${x.savedCount}/${x.hostages.length})`,2.2),Ja())}if(x.portalObj.setActive(x.portalOpen,x.time),x.portalOpen&&Math.hypot(i.x-x.portalPos.x,i.z-x.portalPos.z)<2.6){if(x.stageIdx<xn.length-1){x.mode="stageclear",He.sfxPortalOpen();const M=xn[x.stageIdx+1];ks(`▶▶ FAST FORWARD · VHS-0${x.stageIdx+1} CLEAR!`,`本盘录像带救出 <b>${x.savedCount}/${x.hostages.length}</b> 位邻居！<br/>累计得分：<b>${x.score}</b><br/>下一盘录像带：<b>${M.title}</b>`,[{label:"▶▶ LOAD NEXT TAPE · 播放下一关",primary:!0,onClick:()=>ps(x.stageIdx+1)}],"FFWD >>")}else x.mode="victory",He.sfxPortalOpen(),ks("★ ALL 5 TAPES CLEARED! ★",`你一路从鬼影郊区杀穿51区外星母舰，拯救了整条街区的邻居！<br/>最终高分：<b>${x.score}</b><br/><b>THANK YOU FOR RENTING!</b>`,[{label:"◀◀ REWIND CAMPAIGN · 再刷一遍",primary:!0,onClick:()=>Tl(0,!0)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:so}],"END OF TAPE");return}x.waveTimer-=n;const R=x.enemies.filter(M=>!M.dead).length;if(x.waveTimer<=0&&R<t.maxActiveEnemies){x.waveTimer=t.waveInterval;for(let M=0;M<3;M++){const v=t.roster[Math.floor(Math.random()*t.roster.length)],L=Math.random()*Math.PI*2,O=18+Math.random()*14,X=Math.max(-nt+3,Math.min(nt-3,i.x+Math.cos(L)*O)),Y=Math.max(-nt+3,Math.min(nt-3,i.z+Math.sin(L)*O));vi(X,Y,1)||Mi(v,X,Y)}}for(let M=x.enemies.length-1;M>=0;M--){const v=x.enemies[M];if(v.dead){x.enemies.splice(M,1);continue}const L=v.spr.group.position;if(v.flash>0&&(v.flash-=n),v.spr.setFlash(v.flash>0,16777215),v.burn>0&&(v.burn-=n,v.burnTick-=n,v.burnTick<=0&&(v.burnTick=.45,yi(v,8),Et(L.x,1,L.z,16739584,3,4),v.dead)))continue;let O=i.x,X=i.z,Y=null;const W=Math.hypot(i.x-L.x,i.z-L.z);if(!e&&!v.def.boss&&W>9.5)for(const Se of x.hostages){if(Se.saved||Se.dead)continue;const Re=Se.spr.group.position;if(Math.hypot(Re.x-L.x,Re.z-L.z)<8.5){O=Re.x,X=Re.z,Y=Se,Se.threatened=!0;break}}const Z=O-L.x,H=X-L.z,ne=Math.hypot(Z,H)||1,oe=Z/ne,fe=H/ne;if(v.stun>0)v.stun-=n;else{let Se=v.def.speed;if(v.specialCd-=n,v.def.ai==="lunge"||v.def.ai==="leaper"||v.def.ai==="charger")v.specialCd<=0&&ne<14&&(v.vx+=oe*13,v.vz+=fe*13,v.specialCd=2.4);else if(v.def.ai==="chainsaw")v.specialCd<=0&&ne<15&&(v.vx+=oe*14,v.vz+=fe*14,v.specialCd=3),Za(L.x,L.z,1.4);else if(v.def.ai==="teleport"&&v.specialCd<=0&&ne<20){Et(L.x,1,L.z,9647082,10,6);const Re=Math.random()*Math.PI*2;L.x=Math.max(-nt+3,Math.min(nt-3,i.x+Math.cos(Re)*9)),L.z=Math.max(-nt+3,Math.min(nt-3,i.z+Math.sin(Re)*9)),Et(L.x,1,L.z,16711765,10,6),v.specialCd=4.2}else v.def.ai==="stomp"&&v.specialCd<=0&&ne<9&&(Xr(L.x,L.z,5.2,6660877,.35),W<5.2&&Jo(v.def.dmg),v.specialCd=3.4);if(v.def.ai==="strafe"||v.def.ai==="flank"?(L.x+=(oe*.5-fe*.85)*Se*n,L.z+=(fe*.5+oe*.85)*Se*n):v.def.ai!=="turret"&&(L.x+=oe*Se*n,L.z+=fe*Se*n),v.def.projCol&&ne<22&&(v.fireCd-=n,v.fireCd<=0)){v.fireCd=v.def.fireRate||2,v.spr.setFrame(2);const Re=Math.atan2(i.z-L.z,i.x-L.x),$=v.def.boss?8:v.def.burst||(v.def.ai==="twinbeam"?2:1);for(let ee=0;ee<$;ee++){const le=v.def.boss?Re+ee/$*Math.PI*2:Re+($>1?(ee/($-1)-.5)*.42:0),se=Fn(v.def.projCol,.38,.38,.38);se.position.set(L.x,.9,L.z),x.enemyProjectiles.push({mesh:se,vx:Math.cos(le)*(v.def.boss?12:13.5),vz:Math.sin(le)*(v.def.boss?12:13.5),dmg:v.def.dmg,homing:v.def.ai==="homing",life:2.8})}}}if(L.x+=v.vx*n,L.z+=v.vz*n,v.vx*=Math.pow(.05,n),v.vz*=Math.pow(.05,n),e)for(const Se of x.hostages){if(Se.saved||Se.dead)continue;const Re=Se.spr.group.position,$=L.x-Re.x,ee=L.z-Re.z,le=Math.hypot($,ee);if(le<$o){const se=le>.001?$/le:1,we=le>.001?ee/le:0,Xe=-we,Ie=se,ft=Xe*oe+Ie*fe>=0?1:-1,pt=Xe*ft,Ye=Ie*ft,U=($o-le)/$o,kt=Math.max(v.def.speed,5.5)*(1.15+U*1.65);L.x+=(se*(.95+U*1.15)+pt*1.15)*kt*n,L.z+=(we*(.95+U*1.15)+Ye*1.15)*kt*n;const Oe=Math.hypot(L.x-Re.x,L.z-Re.z);if(Oe<jo){const qe=Oe>.001?(L.x-Re.x)/Oe:se,Te=Oe>.001?(L.z-Re.z)/Oe:we;L.x=Re.x+qe*jo,L.z=Re.z+Te*jo}}}if(cf(L,v.def.size*.36,!!v.def.flying),v.animPhase+=n*(5+v.def.speed*.9),W<38?(v.spr.setFacing(oe),v.spr.setFrame(Math.floor(v.animPhase)%2),v.spr.setHop(v.animPhase,v.def.flying?.22:.1),v.spr.group.visible===!1&&(v.spr.group.visible=!0)):W>46&&v.spr.group.visible&&(v.spr.group.visible=!1),W<v.def.size*.45+.55&&(Jo(v.def.dmg),v.def.ai==="mummy"&&(x.slowTimer=1.6)),!e&&Y&&ne<1.35&&(Y.hp-=v.def.dmg*n*1.1,Y.hp<=0)){Y.dead=!0,x.lostCount++;const Se=Y.spr.group.position;Et(Se.x,.9,Se.z,16722517,14,7),x.worldGroup.remove(Y.spr.group),Y.spr.dispose(),jt(`😱 ${Y.name} 被怪物吃掉了！`,2.4),Ja()}}for(let M=x.projectiles.length-1;M>=0;M--){const v=x.projectiles[M];v.life-=n;const L=v.mesh.position;if(v.kind==="lob"){v.vy-=30*n,L.x+=v.vx*n,L.z+=v.vz*n,L.y=Math.max(.2,L.y+v.vy*n),v.mesh.rotation.x+=12*n,(v.life<=0||L.y<=.25)&&(z_(L.x,L.z,v.w),x.worldGroup.remove(v.mesh),x.projectiles.splice(M,1));continue}if(v.kind==="boomerang"){if(v.mesh.rotation.y+=18*n,v.life<v.maxLife*.52&&(v.returning=!0),v.returning){const H=i.x-L.x,ne=i.z-L.z,oe=Math.hypot(H,ne)||1;v.vx=H/oe*v.w.speed*1.15,v.vz=ne/oe*v.w.speed*1.15,oe<1.3&&(v.life=0)}}else(v.kind==="ricochet"||v.kind==="blade")&&(v.mesh.rotation.y+=16*n);const O=L.x+v.vx*n,X=L.z+v.vz*n,Y=vi(O,X,v.kind==="blade"?.65:.22);if(Y){if(v.kind==="blade"&&Y.destructible)Za(O,X,1.8);else if(v.kind==="ricochet"&&v.bounces>0)v.bounces--,vi(O,L.z,.22)?v.vx=-v.vx:v.vz=-v.vz,Et(L.x,.8,L.z,3800852,5,5);else if(v.kind!=="boomerang"){Et(L.x,.8,L.z,16777215,4,4),x.worldGroup.remove(v.mesh),x.projectiles.splice(M,1);continue}}else L.x=O,L.z=X;let W=v.life<=0;const Z=v.kind==="blade"?1.25:.65;for(const H of x.enemies){if(H.dead||v.hitSet.has(H))continue;const ne=H.spr.group.position;if(Math.hypot(ne.x-L.x,ne.z-L.z)<H.def.size*.45+Z){v.hitSet.add(H);const oe=Math.hypot(v.vx,v.vz)||1;if(yi(H,v.w.damage,v.vx/oe*(v.w.knockback||4),v.vz/oe*(v.w.knockback||4),v.w.stun||0,v.w.burnDamage||0),Et(L.x,.9,L.z,parseInt(v.w.color.slice(1),16),5,6),v.kind!=="boomerang"&&v.kind!=="blade"){W=!0;break}}}W&&(x.worldGroup.remove(v.mesh),x.projectiles.splice(M,1))}for(let M=x.enemyProjectiles.length-1;M>=0;M--){const v=x.enemyProjectiles[M];v.life-=n;const L=v.mesh.position;if(v.homing){const O=i.x-L.x,X=i.z-L.z,Y=Math.hypot(O,X)||1;v.vx+=O/Y*14*n,v.vz+=X/Y*14*n;const W=Math.hypot(v.vx,v.vz);W>11&&(v.vx=v.vx/W*11,v.vz=v.vz/W*11)}if(L.x+=v.vx*n,L.z+=v.vz*n,v.life<=0||vi(L.x,L.z,.2)){x.worldGroup.remove(v.mesh),x.enemyProjectiles.splice(M,1);continue}Math.hypot(L.x-i.x,L.z-i.z)<.9&&(Jo(v.dmg),x.worldGroup.remove(v.mesh),x.enemyProjectiles.splice(M,1))}wn.update(n,x.time);for(let M=x.particles.length-1;M>=0;M--){const v=x.particles[M];v.life-=n,v.vy-=18*n,v.x+=v.vx*n,v.y=Math.max(.1,v.y+v.vy*n),v.z+=v.vz*n,v.scale=Math.max(.01,v.life/v.maxLife),v.life<=0&&x.particles.splice(M,1)}U_();for(let M=x.vfx.length-1;M>=0;M--){const v=x.vfx[M];v.life-=n;const L=1-Math.max(0,v.life/v.maxLife);v.kind==="water_ripple"?(v.mesh.scale.setScalar(.55+L*v.maxRadius),v.mesh.material.opacity=(1-L)*.78):v.kind==="ring"?(v.mesh.scale.setScalar(.5+L*v.maxRadius),v.mesh.material.opacity=(1-L)*.85):v.mesh.material.opacity=(1-L)*.45,v.life<=0&&(x.worldGroup.remove(v.mesh),x.vfx.splice(M,1))}for(const M of x.waterMeshes)M.position.y=.04+Math.sin(x.time*2.8)*.03;const C=Math.min(i.z+At.lookShiftZ,nt-12),D=i.x,T=C-At.lookShiftZ+At.zOffset;bt.position.x+=(D-bt.position.x)*Math.min(1,n*8),bt.position.z+=(T-bt.position.z)*Math.min(1,n*8),bt.position.y+=(At.height-bt.position.y)*Math.min(1,n*8),x.shake>0&&(x.shake=Math.max(0,x.shake-n*2.4),bt.position.x+=(Math.random()-.5)*x.shake*1.4,bt.position.z+=(Math.random()-.5)*x.shake*1.4),bt.lookAt(i.x,.5,C),Gs(),Ko+=n,Ko>=.07&&(Ko=0,O_())}function Jo(n){if(x.invuln>0||x.mode!=="playing")return;x.hp=Math.max(0,x.hp-n),x.invuln=.85,x.shake=Math.max(x.shake,.35),He.sfxHurt(),si();const e=x.player.group.position;Et(e.x,.9,e.z,16722517,10,7),x.hp<=0&&(x.mode="gameover",ks("■ STOP — TAPE EATEN",`磁带被僵尸咬断了！最终得分：<b>${x.score}</b><br/><b>BE KIND, PLEASE REWIND</b>`,[{label:"◀◀ REWIND & RETRY · 倒带重来",primary:!0,onClick:()=>ps(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:so}],"STOP ■"))}function lu(n){requestAnimationFrame(lu);const e=Math.min(.05,(n-uf)/1e3);uf=n,k_(e),d_(),Wt.render(Cn,bt)}window.addEventListener("resize",eo);typeof ResizeObserver<"u"&&new ResizeObserver(()=>eo()).observe(rs);eo();Jf();T_();tu();x.mode="title";to.style.display="none";Ys.style.display="flex";qs();vl().then(()=>{x.mode==="title"&&!x.player&&(ps(0),x.mode="title",to.style.display="none",yl.style.display="none",Ys.style.display="flex")});requestAnimationFrame(lu);window.__GAME__={__batch:()=>x.batchStats,__perf:()=>({calls:Wt.info.render.calls,triangles:Wt.info.render.triangles,geometries:Wt.info.memory.geometries,textures:Wt.info.memory.textures,programs:Wt.info.programs.length,dpr:Wt.getPixelRatio(),lights:(()=>{let n=0,e=0;return Cn.traverse(t=>{t.isPointLight&&n++,t.isDirectionalLight&&e++}),{point:n,dir:e}})(),objects:(()=>{let n=0,e=0;return Cn.traverse(t=>{n++,t.isMesh&&e++}),{n,meshes:e}})()}),startStage:n=>Tl(n,!1),getSelectedStage:()=>zs,selectTitleTape:n=>ja(n,!0),nextBgm:()=>$s(),getBgm:()=>He.getCurrentTrack(),pause:()=>io(),selectWeapon:n=>kn(n),fireOnce:()=>{x.fireCd=0,au()},setHeroFacing:n=>{const e=String(n||"").trim(),t=ou.find(i=>i.toLowerCase()===e.toLowerCase());return t?(x.aimAngle=Ka[t],bl=-999,Al(t),window.__GAME__.getHeroState()):null},getHeroState:()=>{var t,i,s,r;const n=((i=(t=x.player)==null?void 0:t.getSpriteState)==null?void 0:i.call(t))||{row:0,frame:0,flipX:!1,submerge:0},e=(r=(s=x.player)==null?void 0:s.group)==null?void 0:r.position;return{dir:x.heroDir,row:n.row,frame:n.frame,flipX:n.flipX,submerge:n.submerge??0,inWater:x.inWater,waterDepth:x.waterDepth,moveSpeedMult:x.moveSpeedMult,pos:e?{x:e.x,z:e.z}:null}},getWaterZones:()=>x.waterZones.map(n=>({...n})),teleportToPool:(n=0,e=0)=>{const t=x.waterZones[0];return!t||!x.player?null:(x.player.group.position.set(t.x+n,0,t.z+e),bt.position.x=t.x+n,bt.position.z=t.z+e+At.zOffset,window.__GAME__.getHeroState())},rescueAllHostages:()=>{for(const n of x.hostages)!n.saved&&!n.dead&&(n.saved=!0,x.savedCount++,x.score+=n.bonus,x.worldGroup.remove(n.spr.group));Ja(),Gs()},getStickState:()=>({move:{active:ht.active,dx:ht.dx,dy:ht.dy},aim:{active:dt.active,dx:dt.dx,dy:dt.dy},playerPos:x.player?{x:x.player.group.position.x,z:x.player.group.position.z}:null,projectiles:x.projectiles.length,fireCount:x.fireCount,portrait:At.portrait,stageSize:os()}),HOSTAGE_GRACE_SECONDS:Gr,PET_DROP_CHANCE:Va,PET_MAX_ATTACKS:As,MEME_CAT_ROSTER:Mn.map(n=>({id:n.id,name:n.name,moveName:n.moveName})),getHostages:()=>x.hostages.map(n=>({id:n.id,name:n.name,x:n.spr.group.position.x,z:n.spr.group.position.z,hp:n.hp,saved:n.saved,dead:n.dead,threatened:n.threatened})),spawnEnemyAt:(n,e,t)=>(Mi(n||"zombie",e,t),x.enemies.length),getEnemies:()=>x.enemies.filter(n=>!n.dead).map(n=>({id:n.def.id,x:n.spr.group.position.x,z:n.spr.group.position.z})),spawnPet:(n="laowu")=>{var s;const e=(s=x.player)==null?void 0:s.group.position;if(!e)return null;const t=wn.pets.length*.9+.4,i=wn.spawnPet(n,e.x+Math.cos(t)*2.4,e.z+Math.sin(t)*2.4,!1);return Gs(),i?{id:i.def.id,name:i.def.name,moveName:i.def.moveName}:null},triggerPetSpecial:(n=0)=>wn.triggerPetSpecial(n),getPets:()=>wn.getPetsSummary(),getState:()=>({mode:x.mode,stageIdx:x.stageIdx,stageTime:x.stageTime,hostageGraceActive:x.stageTime<Gr,weaponId:Ot[x.weaponIdx].id,enemyCount:x.enemies.filter(n=>!n.dead).length,savedCount:x.savedCount,aliveHostages:x.hostages.filter(n=>!n.dead).length,lostCount:x.lostCount,totalHostages:x.hostages.length,portalOpen:x.portalOpen,score:x.score,hp:x.hp,enemyTypesTotal:Object.keys(Wf).length,hostageTypesTotal:Ha.length,weaponTypesTotal:Ot.length,levelCount:xn.length,petCount:wn.pets.length,petDropChance:Va})};
