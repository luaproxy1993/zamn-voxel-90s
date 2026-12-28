(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ml="174",zu=0,jl=1,Ou=2,gl=1,ku=2,Fn=3,Vn=0,qt=1,Pt=2,ti=0,es=1,pa=2,Zl=3,Kl=4,Gu=5,yi=100,Hu=101,Vu=102,Wu=103,Xu=104,Yu=200,qu=201,$u=202,ju=203,ma=204,ga=205,Zu=206,Ku=207,Ju=208,Qu=209,eh=210,th=211,nh=212,ih=213,sh=214,xa=0,_a=1,va=2,rs=3,Ma=4,ya=5,Sa=6,ba=7,Qr=0,rh=1,oh=2,ni=0,ah=1,lh=2,ch=3,Cf=4,fh=5,uh=6,hh=7,Pf=300,os=301,as=302,Ea=303,wa=304,eo=306,wi=1e3,An=1001,Ta=1002,Tt=1003,dh=1004,ir=1005,Rn=1006,vo=1007,bi=1008,Wn=1009,If=1010,Lf=1011,Fs=1012,xl=1013,Ti=1014,Cn=1015,$s=1016,_l=1017,vl=1018,ls=1020,Df=35902,Uf=1021,Nf=1022,_n=1023,Bf=1024,Ff=1025,ts=1026,cs=1027,Ml=1028,yl=1029,zf=1030,Sl=1031,bl=1033,Dr=33776,Ur=33777,Nr=33778,Br=33779,Aa=35840,Ra=35841,Ca=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Ua=37808,Na=37809,Ba=37810,Fa=37811,za=37812,Oa=37813,ka=37814,Ga=37815,Ha=37816,Va=37817,Wa=37818,Xa=37819,Ya=37820,qa=37821,Fr=36492,$a=36494,ja=36495,Of=36283,Za=36284,Ka=36285,Ja=36286,ph=3200,mh=3201,El=0,gh=1,Qn="",Ct="srgb",fs="srgb-linear",kr="linear",ct="srgb",Ui=7680,Jl=519,xh=512,_h=513,vh=514,kf=515,Mh=516,yh=517,Sh=518,bh=519,Ql=35044,Eh=35048,ec="300 es",On=2e3,Gr=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const Ns=Math.PI/180,zs=180/Math.PI;function gs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function wl(n,e){return(n%e+e)%e}function wh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Th(n,e,t){return n!==e?(t-n)/(e-n):0}function Bs(n,e,t){return(1-t)*n+t*e}function Ah(n,e,t,i){return Bs(n,e,1-Math.exp(-t*i))}function Rh(n,e=1){return e-Math.abs(wl(n,e*2)-e)}function Ch(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ph(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ih(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lh(n,e){return n+Math.random()*(e-n)}function Dh(n){return n*(.5-Math.random())}function Uh(n){n!==void 0&&(tc=n);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nh(n){return n*Ns}function Bh(n){return n*zs}function Fh(n){return(n&n-1)===0&&n!==0}function zh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Oh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kh(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),u=r((e-i)/2),h=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*f,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*f,a*c);break;case"XZX":n.set(a*f,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qa={DEG2RAD:Ns,RAD2DEG:zs,generateUUID:gs,clamp:je,euclideanModulo:wl,mapLinear:wh,inverseLerp:Th,lerp:Bs,damp:Ah,pingpong:Rh,smoothstep:Ch,smootherstep:Ph,randInt:Ih,randFloat:Lh,randFloatSpread:Dh,seededRandom:Uh,degToRad:Nh,radToDeg:Bh,isPowerOfTwo:Fh,ceilPowerOfTwo:zh,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:kh,normalize:Wt,denormalize:Ji};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,i,s,r,o,a,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],E=s[4],v=s[7],L=s[2],C=s[5],P=s[8];return r[0]=o*_+a*y+l*L,r[3]=o*m+a*E+l*C,r[6]=o*p+a*v+l*P,r[1]=c*_+f*y+u*L,r[4]=c*m+f*E+u*C,r[7]=c*p+f*v+u*P,r[2]=h*_+d*y+g*L,r[5]=h*m+d*E+g*C,r[8]=h*p+d*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,h=a*l-f*r,d=c*r-o*l,g=t*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-f*i)*_,e[2]=(a*i-s*o)*_,e[3]=h*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mo=new Fe;function Gf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gh(){const n=Os("canvas");return n.style.display="block",n}const nc={};function vi(n){n in nc||(nc[n]=!0,console.warn(n))}function Hh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Vh(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wh(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ic=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){const n={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fs]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}const tt=Xh();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ni;class Yh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ni===void 0&&(Ni=Os("canvas")),Ni.width=e.width,Ni.height=e.height;const i=Ni.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ni}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Os("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qh=0;class Tl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $h=0;class Bt extends ms{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=An,s=An,r=Rn,o=bi,a=_n,l=Wn,c=Bt.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=gs(),this.name="",this.source=new Tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Pf;Bt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,v=(d+1)/2,L=(p+1)/2,C=(f+h)/4,P=(u+_)/4,U=(g+m)/4;return E>v&&E>L?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=P/i):v>L?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=U/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=P/r,s=U/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(h-f)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jh extends ms{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Bt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends jh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hf extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zh extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==h||c!==d||f!==g){let m=1-a;const p=l*h+c*d+f*g+u*_,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),C=Math.atan2(L,p*y);m=Math.sin(m*C)/L,a=Math.sin(a*C)/L}const v=a*y;if(l=l*m+h*v,c=c*m+d*v,f=f*m+g*v,u=u*m+_*v,m===1-a){const L=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=L,c*=L,f*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+f*u+l*d-c*h,e[t+1]=l*g+f*h+c*u-a*d,e[t+2]=c*g+f*d+a*h-l*u,e[t+3]=f*g-a*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),u=a(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*f,this.y=i+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const So=new O,rc=new js;class Pi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),rr.subVectors(this.max,Ss),Bi.subVectors(e.a,Ss),Fi.subVectors(e.b,Ss),zi.subVectors(e.c,Ss),Xn.subVectors(Fi,Bi),Yn.subVectors(zi,Fi),hi.subVectors(Bi,zi);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return!bo(t,Bi,Fi,zi,rr)||(t=[1,0,0,0,1,0,0,0,1],!bo(t,Bi,Fi,zi,rr))?!1:(or.crossVectors(Xn,Yn),t=[or.x,or.y,or.z],bo(t,Bi,Fi,zi,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new O,new O,new O,new O,new O,new O,new O,new O],hn=new O,sr=new Pi,Bi=new O,Fi=new O,zi=new O,Xn=new O,Yn=new O,hi=new O,Ss=new O,rr=new O,or=new O,di=new O;function bo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){di.fromArray(n,r);const a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),f=i.dot(di);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Kh=new Pi,bs=new O,Eo=new O;class Zs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Kh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(bs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Eo)),this.expandByPoint(bs.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new O,wo=new O,ar=new O,qn=new O,To=new O,lr=new O,Ao=new O;class Vf{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wo.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(wo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ar),a=qn.dot(this.direction),l=-qn.dot(ar),c=qn.lengthSq(),f=Math.abs(1-o*o);let u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=r*f,u>=0)if(h>=-g)if(h<=g){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wo).addScaledVector(ar,h),d}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,s,r){To.subVectors(t,e),lr.subVectors(i,e),Ao.crossVectors(To,lr);let o=this.direction.dot(Ao),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);const l=a*this.direction.dot(lr.crossVectors(qn,lr));if(l<0)return null;const c=a*this.direction.dot(To.cross(qn));if(c<0||l+c>o)return null;const f=-a*qn.dot(Ao);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m)}set(e,t,i,s,r,o,a,l,c,f,u,h,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*f,d=l*u,g=c*f,_=c*u;t[0]=h+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*f,d=l*u,g=c*f,_=c*u;t[0]=h-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=l*f,t[4]=g*c-d,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=_-h*u,t[8]=g*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+g,t[10]=h-_*u}else if(e.order==="XZY"){const h=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+_,t[5]=o*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*f,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,Qh)}lookAt(e,t,i){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),$n.crossVectors(i,en),$n.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),$n.crossVectors(i,en)),$n.normalize(),cr.crossVectors(en,$n),s[0]=$n.x,s[4]=cr.x,s[8]=en.x,s[1]=$n.y,s[5]=cr.y,s[9]=en.y,s[2]=$n.z,s[6]=cr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],E=i[7],v=i[11],L=i[15],C=s[0],P=s[4],U=s[8],T=s[12],b=s[1],A=s[5],M=s[9],D=s[13],Y=s[2],$=s[6],W=s[10],j=s[14],X=s[3],ne=s[7],se=s[11],re=s[15];return r[0]=o*C+a*b+l*Y+c*X,r[4]=o*P+a*A+l*$+c*ne,r[8]=o*U+a*M+l*W+c*se,r[12]=o*T+a*D+l*j+c*re,r[1]=f*C+u*b+h*Y+d*X,r[5]=f*P+u*A+h*$+d*ne,r[9]=f*U+u*M+h*W+d*se,r[13]=f*T+u*D+h*j+d*re,r[2]=g*C+_*b+m*Y+p*X,r[6]=g*P+_*A+m*$+p*ne,r[10]=g*U+_*M+m*W+p*se,r[14]=g*T+_*D+m*j+p*re,r[3]=y*C+E*b+v*Y+L*X,r[7]=y*P+E*A+v*$+L*ne,r[11]=y*U+E*M+v*W+L*se,r[15]=y*T+E*D+v*j+L*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*h+i*c*h+s*a*d-i*l*d)+_*(+t*l*d-t*c*h+r*o*h-s*o*d+s*c*f-r*l*f)+m*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*f-i*c*f)+p*(-s*a*f-t*l*u+t*a*h+s*o*u-i*o*h+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*h*c+_*l*d-a*m*d-u*l*p+a*h*p,E=g*h*c-f*m*c-g*l*d+o*m*d+f*l*p-o*h*p,v=f*_*c-g*u*c+g*a*d-o*_*d-f*a*p+o*u*p,L=g*u*l-f*_*l-g*a*h+o*_*h+f*a*m-o*u*m,C=t*y+i*E+s*v+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=y*P,e[1]=(_*h*r-u*m*r-_*s*d+i*m*d+u*s*p-i*h*p)*P,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*P,e[3]=(u*l*r-a*h*r-u*s*c+i*h*c+a*s*d-i*l*d)*P,e[4]=E*P,e[5]=(f*m*r-g*h*r+g*s*d-t*m*d-f*s*p+t*h*p)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*h*r-f*l*r+f*s*c-t*h*c-o*s*d+t*l*d)*P,e[8]=v*P,e[9]=(g*u*r-f*_*r-g*i*d+t*_*d+f*i*p-t*u*p)*P,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*P,e[11]=(f*a*r-o*u*r-f*i*c+t*u*c+o*i*d-t*a*d)*P,e[12]=L*P,e[13]=(f*_*s-g*u*s+g*i*h-t*_*h-f*i*m+t*u*m)*P,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*P,e[15]=(o*u*s-f*a*s+f*i*l-t*u*l-o*i*h+t*a*h)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,h=r*c,d=r*f,g=r*u,_=o*f,m=o*u,p=a*u,y=l*c,E=l*f,v=l*u,L=i.x,C=i.y,P=i.z;return s[0]=(1-(_+p))*L,s[1]=(d+v)*L,s[2]=(g-E)*L,s[3]=0,s[4]=(d-v)*C,s[5]=(1-(h+p))*C,s[6]=(m+y)*C,s[7]=0,s[8]=(g+E)*P,s[9]=(m-y)*P,s[10]=(1-(h+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const c=1/r,f=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=f,dn.elements[5]*=f,dn.elements[6]*=f,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=On){const l=this.elements,c=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let d,g;if(a===On)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Gr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=On){const l=this.elements,c=1/(t-e),f=1/(i-s),u=1/(o-r),h=(t+e)*c,d=(i+s)*f;let g,_;if(a===On)g=(o+r)*u,_=-2*u;else if(a===Gr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Oi=new O,dn=new ft,Jh=new O(0,0,0),Qh=new O(1,1,1),$n=new O,cr=new O,en=new O,oc=new ft,ac=new js;class Mn{constructor(e=0,t=0,i=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ed=0;const lc=new O,ki=new js,Un=new ft,fr=new O,Es=new O,td=new O,nd=new js,cc=new O(1,0,0),fc=new O(0,1,0),uc=new O(0,0,1),hc={type:"added"},id={type:"removed"},Gi={type:"childadded",child:null},Ro={type:"childremoved",child:null};class At extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new O,t=new Mn,i=new js,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Fe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(fc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(fc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fr.copy(e):fr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Es,fr,this.up):Un.lookAt(fr,Es,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Un),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(id),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}At.DEFAULT_UP=new O(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new O,Nn=new O,Co=new O,Bn=new O,Hi=new O,Vi=new O,dc=new O,Po=new O,Io=new O,Lo=new O,Do=new St,Uo=new St,No=new St;class xn{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),Nn.subVectors(i,t),Co.subVectors(e,t);const o=pn.dot(pn),a=pn.dot(Nn),l=pn.dot(Co),c=Nn.dot(Nn),f=Nn.dot(Co),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Do.setScalar(0),Uo.setScalar(0),No.setScalar(0),Do.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,i),No.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Do,r.x),o.addScaledVector(Uo,r.y),o.addScaledVector(No,r.z),o}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),Nn.subVectors(e,t),pn.cross(Nn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),pn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,i),Vi.subVectors(r,i),Po.subVectors(e,i);const l=Hi.dot(Po),c=Vi.dot(Po);if(l<=0&&c<=0)return t.copy(i);Io.subVectors(e,s);const f=Hi.dot(Io),u=Vi.dot(Io);if(f>=0&&u<=f)return t.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Hi,o);Lo.subVectors(e,r);const d=Hi.dot(Lo),g=Vi.dot(Lo);if(g>=0&&d<=g)return t.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Vi,a);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return dc.subVectors(r,s),a=(u-f)/(u-f+(d-g)),t.copy(s).addScaledVector(dc,a);const p=1/(m+_+h);return o=_*p,a=h*p,t.copy(i).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=wl(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Bo(o,r,e+1/3),this.g=Bo(o,r,e),this.b=Bo(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const i=Wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return tt.fromWorkingColorSpace(Gt.copy(this),e),Math.round(je(Gt.r*255,0,255))*65536+Math.round(je(Gt.g*255,0,255))*256+Math.round(je(Gt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Gt.copy(this),t);const i=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ct){tt.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,i=Gt.g,s=Gt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ur);const i=Bs(jn.h,ur.h,t),s=Bs(jn.s,ur.s,t),r=Bs(jn.l,ur.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ye;Ye.NAMES=Wf;let sd=0;class xs extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=es,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ma&&(i.blendSrc=this.blendSrc),this.blendDst!==ga&&(i.blendDst=this.blendDst),this.blendEquation!==yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ze extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new O,hr=new $e;let rd=0;class $t{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ql,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}}class Xf extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yf extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}}let od=0;const ln=new ft,Fo=new At,Wi=new O,tn=new Pi,ws=new Pi,Dt=new O;class Ht extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?Yf:Xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(tn.min,ws.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,ws.max),tn.expandByPoint(Dt)):(tn.expandByPoint(ws.min),tn.expandByPoint(ws.max))}tn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Dt.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(e,c),Dt.add(Wi)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new O,l[U]=new O;const c=new O,f=new O,u=new O,h=new $e,d=new $e,g=new $e,_=new O,m=new O;function p(U,T,b){c.fromBufferAttribute(i,U),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),h.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),f.sub(c),u.sub(c),d.sub(h),g.sub(h);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(A),a[U].add(_),a[T].add(_),a[b].add(_),l[U].add(m),l[T].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,T=y.length;U<T;++U){const b=y[U],A=b.start,M=b.count;for(let D=A,Y=A+M;D<Y;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const E=new O,v=new O,L=new O,C=new O;function P(U){L.fromBufferAttribute(s,U),C.copy(L);const T=a[U];E.copy(T),E.sub(L.multiplyScalar(L.dot(T))).normalize(),v.crossVectors(C,T);const A=v.dot(l[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,A)}for(let U=0,T=y.length;U<T;++U){const b=y[U],A=b.start,M=b.count;for(let D=A,Y=A+M;D<Y;D+=3)P(e.getX(D+0)),P(e.getX(D+1)),P(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,f=new O,u=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new $t(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new ft,pi=new Vf,dr=new Zs,mc=new O,pr=new O,mr=new O,gr=new O,zo=new O,xr=new O,gc=new O,_r=new O;class de extends At{constructor(e=new Ht,t=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],u=r[l];f!==0&&(zo.fromBufferAttribute(u,e),o?xr.addScaledVector(zo,f):xr.addScaledVector(zo.sub(t),f))}t.add(xr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere),dr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(dr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(dr,mc)===null||pi.origin.distanceToSquared(mc)>(e.far-e.near)**2))&&(pc.copy(r).invert(),pi.copy(e.ray).applyMatrix4(pc),!(i.boundingBox!==null&&pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,L=E;v<L;v+=3){const C=a.getX(v),P=a.getX(v+1),U=a.getX(v+2);s=vr(this,p,e,i,c,f,u,C,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);s=vr(this,o,e,i,c,f,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,L=E;v<L;v+=3){const C=v,P=v+1,U=v+2;s=vr(this,p,e,i,c,f,u,C,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=m,E=m+1,v=m+2;s=vr(this,o,e,i,c,f,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ad(n,e,t,i,s,r,o,a){let l;if(e.side===qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_r);return c<t.near||c>t.far?null:{distance:c,point:_r.clone(),object:n}}function vr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,pr),n.getVertexPosition(l,mr),n.getVertexPosition(c,gr);const f=ad(n,e,t,i,pr,mr,gr,gc);if(f){const u=new O;xn.getBarycoord(gc,pr,mr,gr,u),s&&(f.uv=xn.getInterpolatedAttribute(s,a,l,c,u,new $e)),r&&(f.uv1=xn.getInterpolatedAttribute(r,a,l,c,u,new $e)),o&&(f.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new O,materialIndex:0};xn.getNormal(pr,mr,gr,h.normal),f.face=h,f.barycoord=u}return f}class at extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(u,2));function g(_,m,p,y,E,v,L,C,P,U,T){const b=v/P,A=L/U,M=v/2,D=L/2,Y=C/2,$=P+1,W=U+1;let j=0,X=0;const ne=new O;for(let se=0;se<W;se++){const re=se*A-D;for(let Te=0;Te<$;Te++){const be=Te*b-M;ne[_]=be*y,ne[m]=re*E,ne[p]=Y,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=C>0?1:-1,f.push(ne.x,ne.y,ne.z),u.push(Te/P),u.push(1-se/U),j+=1}}for(let se=0;se<U;se++)for(let re=0;re<P;re++){const Te=h+re+$*se,be=h+re+$*(se+1),V=h+(re+1)+$*(se+1),ee=h+(re+1)+$*se;l.push(Te,be,ee),l.push(be,V,ee),X+=6}a.addGroup(d,X,T),d+=X,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=us(n[t]);for(const s in i)e[s]=i[s]}return e}function ld(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const cd={clone:us,merge:Xt};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class $f extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new O,xc=new $e,_c=new $e;class cn extends $f{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,xc,_c),t.subVectors(_c,xc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,Yi=1;class hd extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Xi,Yi,e,t);s.layers=this.layers,this.add(s);const r=new cn(Xi,Yi,e,t);r.layers=this.layers,this.add(r);const o=new cn(Xi,Yi,e,t);o.layers=this.layers,this.add(o);const a=new cn(Xi,Yi,e,t);a.layers=this.layers,this.add(a);const l=new cn(Xi,Yi,e,t);l.layers=this.layers,this.add(l);const c=new cn(Xi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class jf extends Bt{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dd extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ti});r.uniforms.tEquirect.value=t;const o=new de(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Rn),new hd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Ut extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pd={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Rl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new Rl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class md extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gd extends Bt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Tt,f=Tt,u,h){super(null,o,a,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new ft,Mc=new ft,Mr=[],yc=new Pi,xd=new ft,Ts=new de,As=new Zs;class Cl extends de{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),yc.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(yc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),As.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(i),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),Mc.multiplyMatrices(i,qi),Ts.matrixWorld=Mc,Ts.raycast(e,Mr);for(let o=0,a=Mr.length;o<a;o++){const l=Mr[o];l.instanceId=r,l.object=this,t.push(l)}Mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gd(new Float32Array(s*this.count),s,this.count,Ml,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ko=new O,_d=new O,vd=new Fe;class Kn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ko.subVectors(i,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vd.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new Zs,yr=new O;class Pl{constructor(e=new Kn,t=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],E=s[14],v=s[15];if(i[0].setComponents(l-r,h-c,m-d,v-p).normalize(),i[1].setComponents(l+r,h+c,m+d,v+p).normalize(),i[2].setComponents(l+o,h+f,m+g,v+y).normalize(),i[3].setComponents(l-o,h-f,m-g,v-y).normalize(),i[4].setComponents(l-a,h-u,m-_,v-E).normalize(),t===On)i[5].setComponents(l+a,h+u,m+_,v+E).normalize();else if(t===Gr)i[5].setComponents(a,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class to extends Bt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zf extends Bt{constructor(e,t,i,s,r,o,a,l,c,f=ts){if(f!==ts&&f!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ts&&(i=Ti),i===void 0&&f===cs&&(i=ls),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tt,this.minFilter=l!==void 0?l:Tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _s extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new O,f=new $e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let g=0;const _=[],m=i/2;let p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function y(){const v=new O,L=new O;let C=0;const P=(t-e)/i;for(let U=0;U<=r;U++){const T=[],b=U/r,A=b*(t-e)+e;for(let M=0;M<=s;M++){const D=M/s,Y=D*l+a,$=Math.sin(Y),W=Math.cos(Y);L.x=A*$,L.y=-b*i+m,L.z=A*W,u.push(L.x,L.y,L.z),v.set($,P,W).normalize(),h.push(v.x,v.y,v.z),d.push(D,1-b),T.push(g++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const b=_[T][U],A=_[T+1][U],M=_[T+1][U+1],D=_[T][U+1];(e>0||T!==0)&&(f.push(b,A,D),C+=3),(t>0||T!==r-1)&&(f.push(A,M,D),C+=3)}c.addGroup(p,C,0),p+=C}function E(v){const L=g,C=new $e,P=new O;let U=0;const T=v===!0?e:t,b=v===!0?1:-1;for(let M=1;M<=s;M++)u.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),g++;const A=g;for(let M=0;M<=s;M++){const Y=M/s*l+a,$=Math.cos(Y),W=Math.sin(Y);P.x=T*W,P.y=m*b,P.z=T*$,u.push(P.x,P.y,P.z),h.push(0,b,0),C.x=$*.5+.5,C.y=W*.5*b+.5,d.push(C.x,C.y),g++}for(let M=0;M<s;M++){const D=L+M,Y=A+M;v===!0?f.push(Y,Y+1,D):f.push(Y+1,Y,D),U+=3}c.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Il extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const E=new O,v=new O,L=new O;for(let C=0;C<t.length;C+=3)d(t[C+0],E),d(t[C+1],v),d(t[C+2],L),l(E,v,L,y)}function l(y,E,v,L){const C=L+1,P=[];for(let U=0;U<=C;U++){P[U]=[];const T=y.clone().lerp(v,U/C),b=E.clone().lerp(v,U/C),A=C-U;for(let M=0;M<=A;M++)M===0&&U===C?P[U][M]=T:P[U][M]=T.clone().lerp(b,M/A)}for(let U=0;U<C;U++)for(let T=0;T<2*(C-U)-1;T++){const b=Math.floor(T/2);T%2===0?(h(P[U][b+1]),h(P[U+1][b]),h(P[U][b])):(h(P[U][b+1]),h(P[U+1][b+1]),h(P[U+1][b]))}}function c(y){const E=new O;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function f(){const y=new O;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const v=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;o.push(v,1-L)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const E=o[y+0],v=o[y+2],L=o[y+4],C=Math.max(E,v,L),P=Math.min(E,v,L);C>.9&&P<.1&&(E<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,E){const v=y*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){const y=new O,E=new O,v=new O,L=new O,C=new $e,P=new $e,U=new $e;for(let T=0,b=0;T<r.length;T+=9,b+=6){y.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),C.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),L.copy(y).add(E).add(v).divideScalar(3);const A=m(L);_(C,b+0,y,A),_(P,b+2,E,A),_(U,b+4,v,A)}}function _(y,E,v,L){L<0&&y.x===1&&(o[E]=y.x-1),v.x===0&&v.z===0&&(o[E]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.vertices,e.indices,e.radius,e.details)}}class Hr extends Il{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hr(e.radius,e.detail)}}class li extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,u=e/a,h=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const y=p*h-o;for(let E=0;E<c;E++){const v=E*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const E=y+c*p,v=y+c*(p+1),L=y+1+c*(p+1),C=y+1+c*p;d.push(E,v,C),d.push(v,L,C)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}class ii extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let u=e;const h=(t-e)/s,d=new O,g=new $e;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}u+=h}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const y=p+m,E=y,v=y+i+1,L=y+i+2,C=y+1;a.push(E,v,C),a.push(v,L,C)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class no extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new O,h=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const y=[],E=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const C=L/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(C+v,1-E),y.push(c++)}f.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const E=f[p][y+1],v=f[p][y],L=f[p+1][y],C=f[p+1][y+1];(p!==0||o>0)&&d.push(E,v,C),(p!==i-1||l<Math.PI)&&d.push(v,L,C)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vr extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new O,u=new O,h=new O;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),h.subVectors(u,f).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Md extends xs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends xs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yd extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sd extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Sc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class bd{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}}const Ed=new bd;class Ll{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";class wd extends Ll{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Sc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Os("img");function l(){f(),Sc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Td extends Ll{constructor(e){super(e)}load(e,t,i,s){const r=new Bt,o=new wd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Kf extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ad extends Kf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Go=new ft,bc=new O,Ec=new O;class Rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Jf extends $f{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cd extends Rd{constructor(){super(new Jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pd extends Kf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Id extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const wc=new ft;class Ld{constructor(e,t,i=0,s=1/0){this.ray=new Vf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wc),this}intersectObject(e,t=!0,i=[]){return el(e,this,i,t),i.sort(Tc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)el(e[s],this,i,t);return i.sort(Tc),i}}function Tc(n,e){return n.distance-e.distance}function el(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)el(r[o],e,t,!0)}}function Ac(n,e,t,i){const s=Dd(i);switch(t){case Uf:return n*e;case Bf:return n*e;case Ff:return n*e*2;case Ml:return n*e/s.components*s.byteLength;case yl:return n*e/s.components*s.byteLength;case zf:return n*e*2/s.components*s.byteLength;case Sl:return n*e*2/s.components*s.byteLength;case Nf:return n*e*3/s.components*s.byteLength;case _n:return n*e*4/s.components*s.byteLength;case bl:return n*e*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Pa:return Math.max(n,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(n,8)*Math.max(e,8)/2;case Ia:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fr:case $a:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Of:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ka:case Ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dd(n){switch(n){case Wn:case If:return{byteLength:1,components:1};case Fs:case Lf:case $s:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case Ti:case xl:case Cn:return{byteLength:4,components:1};case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ud(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,a0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Nd,alphahash_pars_fragment:Bd,alphamap_fragment:Fd,alphamap_pars_fragment:zd,alphatest_fragment:Od,alphatest_pars_fragment:kd,aomap_fragment:Gd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:Yd,bsdfs:qd,iridescence_fragment:$d,bumpmap_pars_fragment:jd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Qd,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,cube_uv_reflection_fragment:rp,defaultnormal_vertex:op,displacementmap_pars_vertex:ap,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:fp,colorspace_fragment:up,colorspace_pars_fragment:hp,envmap_fragment:dp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:xp,fog_vertex:_p,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:yp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Up,lights_fragment_maps:Np,lights_fragment_end:Bp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:kp,map_fragment:Gp,map_pars_fragment:Hp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:qp,morphcolor_vertex:$p,morphnormal_vertex:jp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Kp,normal_fragment_begin:Jp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:fm,project_vertex:um,dithering_fragment:hm,dithering_pars_fragment:dm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:Mm,skinning_pars_vertex:ym,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Em,specularmap_pars_fragment:wm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Um,background_frag:Nm,backgroundCube_vert:Bm,backgroundCube_frag:Fm,cube_vert:zm,cube_frag:Om,depth_vert:km,depth_frag:Gm,distanceRGBA_vert:Hm,distanceRGBA_frag:Vm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:Ym,linedashed_frag:qm,meshbasic_vert:$m,meshbasic_frag:jm,meshlambert_vert:Zm,meshlambert_frag:Km,meshmatcap_vert:Jm,meshmatcap_frag:Qm,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:f0,shadow_frag:u0,sprite_vert:h0,sprite_frag:d0},fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},wn={basic:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Xt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Xt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Xt([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Xt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Xt([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Xt([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Xt([fe.common,fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Xt([fe.lights,fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};wn.physical={uniforms:Xt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Sr={r:0,b:0,g:0},gi=new Mn,p0=new ft;function m0(n,e,t,i,s,r,o){const a=new Ye(0);let l=r===!0?0:1,c,f,u=null,h=0,d=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function _(E){let v=!1;const L=g(E);L===null?p(a,l):L&&L.isColor&&(p(L,1),v=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,v){const L=g(v);L&&(L.isCubeTexture||L.mapping===eo)?(f===void 0&&(f=new de(new at(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:us(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(gi)),f.material.toneMapped=tt.getTransfer(L.colorSpace)!==ct,(u!==L||h!==L.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=L,h=L.version,d=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new de(new li(2,2),new ri({name:"BackgroundMaterial",uniforms:us(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(L.colorSpace)!==ct,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||h!==L.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=L,h=L.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(Sr,qf(n)),i.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m,dispose:y}}function g0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(b,A,M,D,Y){let $=!1;const W=u(D,M,A);r!==W&&(r=W,c(r.object)),$=d(b,D,M,Y),$&&g(b,D,M,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(b,A,M,D),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function u(b,A,M){const D=M.wireframe===!0;let Y=i[b.id];Y===void 0&&(Y={},i[b.id]=Y);let $=Y[A.id];$===void 0&&($={},Y[A.id]=$);let W=$[D];return W===void 0&&(W=h(l()),$[D]=W),W}function h(b){const A=[],M=[],D=[];for(let Y=0;Y<t;Y++)A[Y]=0,M[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:M,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,A,M,D){const Y=r.attributes,$=A.attributes;let W=0;const j=M.getAttributes();for(const X in j)if(j[X].location>=0){const se=Y[X];let re=$[X];if(re===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),se===void 0||se.attribute!==re||re&&se.data!==re.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(b,A,M,D){const Y={},$=A.attributes;let W=0;const j=M.getAttributes();for(const X in j)if(j[X].location>=0){let se=$[X];se===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));const re={};re.attribute=se,se&&se.data&&(re.data=se.data),Y[X]=re,W++}r.attributes=Y,r.attributesNum=W,r.index=D}function _(){const b=r.newAttributes;for(let A=0,M=b.length;A<M;A++)b[A]=0}function m(b){p(b,0)}function p(b,A){const M=r.newAttributes,D=r.enabledAttributes,Y=r.attributeDivisors;M[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),Y[b]!==A&&(n.vertexAttribDivisor(b,A),Y[b]=A)}function y(){const b=r.newAttributes,A=r.enabledAttributes;for(let M=0,D=A.length;M<D;M++)A[M]!==b[M]&&(n.disableVertexAttribArray(M),A[M]=0)}function E(b,A,M,D,Y,$,W){W===!0?n.vertexAttribIPointer(b,A,M,Y,$):n.vertexAttribPointer(b,A,M,D,Y,$)}function v(b,A,M,D){_();const Y=D.attributes,$=M.getAttributes(),W=A.defaultAttributeValues;for(const j in $){const X=$[j];if(X.location>=0){let ne=Y[j];if(ne===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){const se=ne.normalized,re=ne.itemSize,Te=e.get(ne);if(Te===void 0)continue;const be=Te.buffer,V=Te.type,ee=Te.bytesPerElement,ce=V===n.INT||V===n.UNSIGNED_INT||ne.gpuType===xl;if(ne.isInterleavedBufferAttribute){const te=ne.data,ve=te.stride,ke=ne.offset;if(te.isInstancedInterleavedBuffer){for(let Ae=0;Ae<X.locationSize;Ae++)p(X.location+Ae,te.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ae=0;Ae<X.locationSize;Ae++)m(X.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Ae=0;Ae<X.locationSize;Ae++)E(X.location+Ae,re/X.locationSize,V,se,ve*ee,(ke+re/X.locationSize*Ae)*ee,ce)}else{if(ne.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)p(X.location+te,ne.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let te=0;te<X.locationSize;te++)m(X.location+te);n.bindBuffer(n.ARRAY_BUFFER,be);for(let te=0;te<X.locationSize;te++)E(X.location+te,re/X.locationSize,V,se,re*ee,re/X.locationSize*te*ee,ce)}}else if(W!==void 0){const se=W[j];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(X.location,se);break;case 3:n.vertexAttrib3fv(X.location,se);break;case 4:n.vertexAttrib4fv(X.location,se);break;default:n.vertexAttrib1fv(X.location,se)}}}}y()}function L(){U();for(const b in i){const A=i[b];for(const M in A){const D=A[M];for(const Y in D)f(D[Y].object),delete D[Y];delete A[M]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const A=i[b.id];for(const M in A){const D=A[M];for(const Y in D)f(D[Y].object),delete D[Y];delete A[M]}delete i[b.id]}function P(b){for(const A in i){const M=i[A];if(M[b.id]===void 0)continue;const D=M[b.id];for(const Y in D)f(D[Y].object),delete D[Y];delete M[b.id]}}function U(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function x0(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function a(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,i,1)}function l(c,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*h[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==_n&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const U=P===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Wn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Cn&&!U)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:L,maxSamples:C}}function v0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Kn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{const y=r?0:i,E=y*4;let v=p.clippingState||null;l.value=v,v=f(g,h,E,d);for(let L=0;L!==E;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=d;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function M0(n){let e=new WeakMap;function t(o,a){return a===Ea?o.mapping=os:a===wa&&(o.mapping=as),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ea||a===wa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Qi=4,Rc=[.125,.215,.35,.446,.526,.582],Si=20,Ho=new Jf,Cc=new Ye;let Vo=null,Wo=0,Xo=0,Yo=!1;const Mi=(1+Math.sqrt(5))/2,$i=1/Mi,Pc=[new O(-Mi,$i,0),new O(Mi,$i,0),new O(-$i,0,Mi),new O($i,0,Mi),new O(0,Mi,-$i),new O(0,Mi,$i),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],y0=new O;class Ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=y0}=r;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vo,Wo,Xo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:$s,format:_n,colorSpace:fs,depthBuffer:!1},s=Lc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S0(r)),this._blurMaterial=b0(r,e,t)}return s}_compileMaterial(e){const t=new de(this._lodPlanes[0],e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,i,s,r){const l=new cn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Cc),u.toneMapping=ni,u.autoClear=!1;const g=new ze({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),_=new de(new at,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Cc),m=!0);for(let y=0;y<6;y++){const E=y%3;E===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[y],r.y,r.z)):E===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[y]));const v=this._cubeSize;br(s,E*v,y>2?v:0,v,v),u.setRenderTarget(s),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===os||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;br(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ho)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pc[(s-r-1)%Pc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new de(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):Si;m>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Si}`);const p=[];let y=0;for(let P=0;P<Si;++P){const U=P/_,T=Math.exp(-U*U/2);p.push(T),P===0?y+=T:P<m&&(y+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const v=this._sizeLods[s],L=3*v*(s>E-Qi?s-E+Qi:0),C=4*(this._cubeSize-v);br(t,L,C,3*v,2*v),l.setRenderTarget(t),l.render(u,Ho)}}function S0(n){const e=[],t=[],i=[];let s=n;const r=n-Qi+1+Rc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Qi?l=Rc[o-n+Qi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),E=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let C=0;C<d;C++){const P=C%3*2/3-1,U=C>2?0:-1,T=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];y.set(T,_*g*C),E.set(h,m*g*C);const b=[C,C,C,C,C,C];v.set(b,p*g*C)}const L=new Ht;L.setAttribute("position",new $t(y,_)),L.setAttribute("uv",new $t(E,m)),L.setAttribute("faceIndex",new $t(v,p)),e.push(L),s>Qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lc(n,e,t){const i=new Ai(n,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function b0(n,e,t){const i=new Float32Array(Si),s=new O(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Dc(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Uc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function E0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ea||l===wa,f=l===os||l===as;if(c||f){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ic(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Ic(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function w0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&vi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function T0(n,e,t,i){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER)}function c(u){const h=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let E=0,v=y.length;E<v;E+=3){const L=y[E+0],C=y[E+1],P=y[E+2];h.push(L,C,C,P,P,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let E=0,v=y.length/3-1;E<v;E+=3){const L=E+0,C=E+1,P=E+2;h.push(L,C,C,P,P,L)}}else return;const m=new(Gf(h)?Yf:Xf)(h,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function A0(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*o,g),t.update(d,i,g))}function f(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(h,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function R0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function C0(n,e,t){const i=new WeakMap,s=new St;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==u){let b=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let L=a.attributes.position.count*v,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const P=new Float32Array(L*C*4*u),U=new Hf(P,L,C,u);U.type=Cn,U.needsUpdate=!0;const T=v*4;for(let A=0;A<u;A++){const M=p[A],D=y[A],Y=E[A],$=L*C*4*A;for(let W=0;W<M.count;W++){const j=W*T;g===!0&&(s.fromBufferAttribute(M,W),P[$+j+0]=s.x,P[$+j+1]=s.y,P[$+j+2]=s.z,P[$+j+3]=0),_===!0&&(s.fromBufferAttribute(D,W),P[$+j+4]=s.x,P[$+j+5]=s.y,P[$+j+6]=s.z,P[$+j+7]=0),m===!0&&(s.fromBufferAttribute(Y,W),P[$+j+8]=s.x,P[$+j+9]=s.y,P[$+j+10]=s.z,P[$+j+11]=Y.itemSize===4?s.w:1)}}h={count:u,texture:U,size:new $e(L,C)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function P0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const eu=new Bt,Nc=new Zf(1,1),tu=new Hf,nu=new Zh,iu=new jf,Bc=[],Fc=[],zc=new Float32Array(16),Oc=new Float32Array(9),kc=new Float32Array(4);function vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function io(n,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function I0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function D0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function N0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;kc.set(i),n.uniformMatrix2fv(this.addr,!1,kc),Lt(t,i)}}function B0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Oc.set(i),n.uniformMatrix3fv(this.addr,!1,Oc),Lt(t,i)}}function F0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;zc.set(i),n.uniformMatrix4fv(this.addr,!1,zc),Lt(t,i)}}function z0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function H0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function X0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Y0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nc.compareFunction=kf,r=Nc):r=eu,t.setTexture2D(e||r,s)}function q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nu,s)}function $0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||iu,s)}function j0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tu,s)}function Z0(n){switch(n){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return B0;case 35676:return F0;case 5124:case 35670:return z0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return j0}}function K0(n,e){n.uniform1fv(this.addr,e)}function J0(n,e){const t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function Q0(n,e){const t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function eg(n,e){const t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function tg(n,e){const t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ng(n,e){const t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ig(n,e){const t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sg(n,e){n.uniform1iv(this.addr,e)}function rg(n,e){n.uniform2iv(this.addr,e)}function og(n,e){n.uniform3iv(this.addr,e)}function ag(n,e){n.uniform4iv(this.addr,e)}function lg(n,e){n.uniform1uiv(this.addr,e)}function cg(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function ug(n,e){n.uniform4uiv(this.addr,e)}function hg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eu,r[o])}function dg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nu,r[o])}function pg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||iu,r[o])}function mg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tu,r[o])}function gg(n){switch(n){case 5126:return K0;case 35664:return J0;case 35665:return Q0;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return fg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}class xg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class _g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}}class vg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Gc(n,e){n.seq.push(e),n.map[e.id]=e}function Mg(n,e,t){const i=n.name,s=i.length;for(qo.lastIndex=0;;){const r=qo.exec(i),o=qo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gc(t,c===void 0?new xg(a,n,e):new _g(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new vg(a),Gc(t,u)),t=u}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Mg(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Hc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const yg=37297;let Sg=0;function bg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Vc=new Fe;function Eg(n){tt._getMatrix(Vc,tt.workingColorSpace,n);const e=`mat3( ${Vc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bg(n.getShaderSource(e),o)}else return s}function wg(n,e){const t=Eg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(n,e){let t;switch(e){case ah:t="Linear";break;case lh:t="Reinhard";break;case ch:t="Cineon";break;case Cf:t="ACESFilmic";break;case uh:t="AgX";break;case hh:t="Neutral";break;case fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new O;function Ag(){tt.getLuminanceCoefficients(Er);const n=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Cg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ls(n){return n!==""}function Xc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(n){return n.replace(Ig,Dg)}const Lg=new Map;function Dg(n,e){let t=We[e];if(t===void 0){const i=Lg.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tl(t)}const Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(n){return n.replace(Ug,Ng)}function Ng(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $c(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Bg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function Og(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qr:e="ENVMAP_BLENDING_MULTIPLY";break;case rh:e="ENVMAP_BLENDING_MIX";break;case oh:e="ENVMAP_BLENDING_ADD";break}return e}function kg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gg(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Bg(t),c=Fg(t),f=zg(t),u=Og(t),h=kg(t),d=Rg(t),g=Cg(r),_=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?We.tonemapping_pars_fragment:"",t.toneMapping!==ni?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=tl(o),o=Xc(o,t),o=Yc(o,t),a=tl(a),a=Xc(a,t),a=Yc(a,t),o=qc(o),a=qc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+o,v=y+p+a,L=Hc(s,s.VERTEX_SHADER,E),C=Hc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(A){if(n.debug.checkShaderErrors){const M=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(L).trim(),Y=s.getShaderInfoLog(C).trim();let $=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,C);else{const j=Wc(s,L,"vertex"),X=Wc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+M+`
`+j+`
`+X)}else M!==""?console.warn("THREE.WebGLProgram: Program Info Log:",M):(D===""||Y==="")&&(W=!1);W&&(A.diagnostics={runnable:$,programLog:M,vertexShader:{log:D,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(L),s.deleteShader(C),U=new zr(s,_),T=Pg(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,yg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=C,this}let Hg=0;class Vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wg(e),t.set(e,i)),i}}class Wg{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}}function Xg(n,e,t,i,s,r,o){const a=new Al,l=new Vg,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,A,M,D){const Y=M.fog,$=D.geometry,W=T.isMeshStandardMaterial?M.environment:null,j=(T.isMeshStandardMaterial?t:e).get(T.envMap||W),X=j&&j.mapping===eo?j.image.height:null,ne=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,re=se!==void 0?se.length:0;let Te=0;$.morphAttributes.position!==void 0&&(Te=1),$.morphAttributes.normal!==void 0&&(Te=2),$.morphAttributes.color!==void 0&&(Te=3);let be,V,ee,ce;if(ne){const lt=wn[ne];be=lt.vertexShader,V=lt.fragmentShader}else be=T.vertexShader,V=T.fragmentShader,l.update(T),ee=l.getVertexShaderID(T),ce=l.getFragmentShaderID(T);const te=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,Ae=D.isBatchedMesh===!0,st=!!T.map,nt=!!T.matcap,qe=!!j,N=!!T.aoMap,Rt=!!T.lightMap,Ge=!!T.bumpMap,He=!!T.normalMap,Re=!!T.displacementMap,ht=!!T.emissiveMap,Ce=!!T.metalnessMap,R=!!T.roughnessMap,S=T.anisotropy>0,k=T.clearcoat>0,K=T.dispersion>0,Q=T.iridescence>0,Z=T.sheen>0,we=T.transmission>0,pe=S&&!!T.anisotropyMap,_e=k&&!!T.clearcoatMap,Je=k&&!!T.clearcoatNormalMap,oe=k&&!!T.clearcoatRoughnessMap,Me=Q&&!!T.iridescenceMap,De=Q&&!!T.iridescenceThicknessMap,Ue=Z&&!!T.sheenColorMap,ye=Z&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,Ve=!!T.specularColorMap,mt=!!T.specularIntensityMap,B=we&&!!T.transmissionMap,ue=we&&!!T.thicknessMap,q=!!T.gradientMap,J=!!T.alphaMap,ge=T.alphaTest>0,me=!!T.alphaHash,Oe=!!T.extensions;let _t=ni;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(_t=n.toneMapping);const Ot={shaderID:ne,shaderType:T.type,shaderName:T.name,vertexShader:be,fragmentShader:V,defines:T.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:fs,alphaToCoverage:!!T.alphaToCoverage,map:st,matcap:nt,envMap:qe,envMapMode:qe&&j.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:Rt,bumpMap:Ge,normalMap:He,displacementMap:h&&Re,emissiveMap:ht,normalMapObjectSpace:He&&T.normalMapType===gh,normalMapTangentSpace:He&&T.normalMapType===El,metalnessMap:Ce,roughnessMap:R,anisotropy:S,anisotropyMap:pe,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:Je,clearcoatRoughnessMap:oe,dispersion:K,iridescence:Q,iridescenceMap:Me,iridescenceThicknessMap:De,sheen:Z,sheenColorMap:Ue,sheenRoughnessMap:ye,specularMap:Ze,specularColorMap:Ve,specularIntensityMap:mt,transmission:we,transmissionMap:B,thicknessMap:ue,gradientMap:q,opaque:T.transparent===!1&&T.blending===es&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:me,combine:T.combine,mapUv:st&&_(T.map.channel),aoMapUv:N&&_(T.aoMap.channel),lightMapUv:Rt&&_(T.lightMap.channel),bumpMapUv:Ge&&_(T.bumpMap.channel),normalMapUv:He&&_(T.normalMap.channel),displacementMapUv:Re&&_(T.displacementMap.channel),emissiveMapUv:ht&&_(T.emissiveMap.channel),metalnessMapUv:Ce&&_(T.metalnessMap.channel),roughnessMapUv:R&&_(T.roughnessMap.channel),anisotropyMapUv:pe&&_(T.anisotropyMap.channel),clearcoatMapUv:_e&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(T.sheenRoughnessMap.channel),specularMapUv:Ze&&_(T.specularMap.channel),specularColorMapUv:Ve&&_(T.specularColorMap.channel),specularIntensityMapUv:mt&&_(T.specularIntensityMap.channel),transmissionMapUv:B&&_(T.transmissionMap.channel),thicknessMapUv:ue&&_(T.thicknessMap.channel),alphaMapUv:J&&_(T.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(He||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(st||J),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:st&&T.map.isVideoTexture===!0&&tt.getTransfer(T.map.colorSpace)===ct,decodeVideoTextureEmissive:ht&&T.emissiveMap.isVideoTexture===!0&&tt.getTransfer(T.emissiveMap.colorSpace)===ct,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pt,flipSided:T.side===qt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const A in T.defines)b.push(A),b.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(y(b,T),E(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function E(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const b=g[T.type];let A;if(b){const M=wn[b];A=cd.clone(M.uniforms)}else A=T.uniforms;return A}function L(T,b){let A;for(let M=0,D=f.length;M<D;M++){const Y=f[M];if(Y.cacheKey===b){A=Y,++A.usedTimes;break}}return A===void 0&&(A=new Gg(n,b,T,r),f.push(A)),A}function C(T){if(--T.usedTimes===0){const b=f.indexOf(T);f[b]=f[f.length-1],f.pop(),T.destroy()}}function P(T){l.remove(T)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:f,dispose:U}}function Yg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,h,d,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||qg),i.length>1&&i.sort(h||jc),s.length>1&&s.sort(h||jc)}function f(){for(let u=e,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function $g(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Zc,n.set(i,[o])):s>=r.length?(o=new Zc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ye};break;case"SpotLight":t={position:new O,direction:new O,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Zg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Kg=0;function Jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qg(n){const e=new jg,t=Zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,r=new ft,o=new ft;function a(c){let f=0,u=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,E=0,v=0,L=0,C=0,P=0;c.sort(Jg);for(let T=0,b=c.length;T<b;T++){const A=c[T],M=A.color,D=A.intensity,Y=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=M.r*D,u+=M.g*D,h+=M.b*D;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],D);P++}else if(A.isDirectionalLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,X=t.get(A);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=A.shadow.matrix,y++}i.directional[d]=W,d++}else if(A.isSpotLight){const W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(M).multiplyScalar(D),W.distance=Y,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;const j=A.shadow;if(A.map&&(i.spotLightMap[L]=A.map,L++,j.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[_]=j.matrix,A.castShadow){const X=t.get(A);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=$,v++}_++}else if(A.isRectAreaLight){const W=e.get(A);W.color.copy(M).multiplyScalar(D),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=W,m++}else if(A.isPointLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){const j=A.shadow,X=t.get(A);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=A.shadow.matrix,E++}i.point[g]=W,g++}else if(A.isHemisphereLight){const W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(D),W.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const U=i.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==E||U.numSpotShadows!==v||U.numSpotMaps!==L||U.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,U.directionalLength=d,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=E,U.numSpotShadows=v,U.numSpotMaps=L,U.numLightProbes=P,i.version=Kg++)}function l(c,f){let u=0,h=0,d=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const E=c[p];if(E.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(E.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Kc(n){const e=new Qg(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ex(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Kc(n),e.set(s,[a])):r>=o.length?(a=new Kc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(n,e,t){let i=new Pl;const s=new $e,r=new $e,o=new St,a=new yd({depthPacking:mh}),l=new Sd,c={},f=t.maxTextureSize,u={[Vn]:qt,[qt]:Vn,[Pt]:Pt},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ht;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new de(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(C,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),M=n.state;M.setBlending(ti),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);const D=p!==Fn&&this.type===Fn,Y=p===Fn&&this.type!==Fn;for(let $=0,W=C.length;$<W;$++){const j=C[$],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ne=X.getFrameExtents();if(s.multiply(ne),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y)),X.map===null||D===!0||Y===!0){const re=this.type!==Fn?{minFilter:Tt,magFilter:Tt}:{};X.map!==null&&X.map.dispose(),X.map=new Ai(s.x,s.y,re),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const se=X.getViewportCount();for(let re=0;re<se;re++){const Te=X.getViewport(re);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),M.viewport(o),X.updateMatrices(j,re),i=X.getFrustum(),v(P,U,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Fn&&y(X,U),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,b,A)};function y(C,P){const U=e.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ai(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,U,h,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,U,d,_,null)}function E(C,P,U,T){let b=null;const A=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)b=A;else if(b=U.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const M=b.uuid,D=P.uuid;let Y=c[M];Y===void 0&&(Y={},c[M]=Y);let $=Y[D];$===void 0&&($=b.clone(),Y[D]=$,P.addEventListener("dispose",L)),b=$}if(b.visible=P.visible,b.wireframe=P.wireframe,T===Fn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const M=n.properties.get(b);M.light=U}return b}function v(C,P,U,T,b){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Fn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const D=e.update(C),Y=C.material;if(Array.isArray(Y)){const $=D.groups;for(let W=0,j=$.length;W<j;W++){const X=$[W],ne=Y[X.materialIndex];if(ne&&ne.visible){const se=E(C,ne,T,b);C.onBeforeShadow(n,C,P,U,D,se,X),n.renderBufferDirect(U,null,D,se,C,X),C.onAfterShadow(n,C,P,U,D,se,X)}}}else if(Y.visible){const $=E(C,Y,T,b);C.onBeforeShadow(n,C,P,U,D,$,null),n.renderBufferDirect(U,null,D,$,C,null),C.onAfterShadow(n,C,P,U,D,$,null)}}const M=C.children;for(let D=0,Y=M.length;D<Y;D++)v(M[D],P,U,T,b)}function L(C){C.target.removeEventListener("dispose",L);for(const U in c){const T=c[U],b=C.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const sx={[xa]:_a,[va]:Sa,[Ma]:ba,[rs]:ya,[_a]:xa,[Sa]:va,[ba]:Ma,[ya]:rs};function rx(n,e){function t(){let B=!1;const ue=new St;let q=null;const J=new St(0,0,0,0);return{setMask:function(ge){q!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){B=ge},setClear:function(ge,me,Oe,_t,Ot){Ot===!0&&(ge*=_t,me*=_t,Oe*=_t),ue.set(ge,me,Oe,_t),J.equals(ue)===!1&&(n.clearColor(ge,me,Oe,_t),J.copy(ue))},reset:function(){B=!1,q=null,J.set(-1,0,0,0)}}}function i(){let B=!1,ue=!1,q=null,J=null,ge=null;return{setReversed:function(me){if(ue!==me){const Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const _t=ge;ge=null,this.setClear(_t)}ue=me},getReversed:function(){return ue},setTest:function(me){me?te(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(me){q!==me&&!B&&(n.depthMask(me),q=me)},setFunc:function(me){if(ue&&(me=sx[me]),J!==me){switch(me){case xa:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case Ma:n.depthFunc(n.EQUAL);break;case ya:n.depthFunc(n.GEQUAL);break;case Sa:n.depthFunc(n.GREATER);break;case ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=me}},setLocked:function(me){B=me},setClear:function(me){ge!==me&&(ue&&(me=1-me),n.clearDepth(me),ge=me)},reset:function(){B=!1,q=null,J=null,ge=null,ue=!1}}}function s(){let B=!1,ue=null,q=null,J=null,ge=null,me=null,Oe=null,_t=null,Ot=null;return{setTest:function(lt){B||(lt?te(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(lt){ue!==lt&&!B&&(n.stencilMask(lt),ue=lt)},setFunc:function(lt,fn,In){(q!==lt||J!==fn||ge!==In)&&(n.stencilFunc(lt,fn,In),q=lt,J=fn,ge=In)},setOp:function(lt,fn,In){(me!==lt||Oe!==fn||_t!==In)&&(n.stencilOp(lt,fn,In),me=lt,Oe=fn,_t=In)},setLocked:function(lt){B=lt},setClear:function(lt){Ot!==lt&&(n.clearStencil(lt),Ot=lt)},reset:function(){B=!1,ue=null,q=null,J=null,ge=null,me=null,Oe=null,_t=null,Ot=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,E=null,v=null,L=null,C=null,P=new Ye(0,0,0),U=0,T=!1,b=null,A=null,M=null,D=null,Y=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=j>=2);let ne=null,se={};const re=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),be=new St().fromArray(re),V=new St().fromArray(Te);function ee(B,ue,q,J){const ge=new Uint8Array(4),me=n.createTexture();n.bindTexture(B,me),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<q;Oe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ue+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return me}const ce={};ce[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(rs),Ge(!1),He(jl),te(n.CULL_FACE),N(ti);function te(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function ve(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function ke(B,ue){return u[B]!==ue?(n.bindFramebuffer(B,ue),u[B]=ue,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ae(B,ue){let q=d,J=!1;if(B){q=h.get(ue),q===void 0&&(q=[],h.set(ue,q));const ge=B.textures;if(q.length!==ge.length||q[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Oe=ge.length;me<Oe;me++)q[me]=n.COLOR_ATTACHMENT0+me;q.length=ge.length,J=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,J=!0);J&&n.drawBuffers(q)}function st(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const nt={[yi]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Vu]:n.FUNC_REVERSE_SUBTRACT};nt[Wu]=n.MIN,nt[Xu]=n.MAX;const qe={[Yu]:n.ZERO,[qu]:n.ONE,[$u]:n.SRC_COLOR,[ma]:n.SRC_ALPHA,[eh]:n.SRC_ALPHA_SATURATE,[Ju]:n.DST_COLOR,[Zu]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[ga]:n.ONE_MINUS_SRC_ALPHA,[Qu]:n.ONE_MINUS_DST_COLOR,[Ku]:n.ONE_MINUS_DST_ALPHA,[th]:n.CONSTANT_COLOR,[nh]:n.ONE_MINUS_CONSTANT_COLOR,[ih]:n.CONSTANT_ALPHA,[sh]:n.ONE_MINUS_CONSTANT_ALPHA};function N(B,ue,q,J,ge,me,Oe,_t,Ot,lt){if(B===ti){_===!0&&(ve(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),B!==Gu){if(B!==m||lt!==T){if((p!==yi||v!==yi)&&(n.blendEquation(n.FUNC_ADD),p=yi,v=yi),lt)switch(B){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,E=null,L=null,C=null,P.set(0,0,0),U=0,m=B,T=lt}return}ge=ge||ue,me=me||q,Oe=Oe||J,(ue!==p||ge!==v)&&(n.blendEquationSeparate(nt[ue],nt[ge]),p=ue,v=ge),(q!==y||J!==E||me!==L||Oe!==C)&&(n.blendFuncSeparate(qe[q],qe[J],qe[me],qe[Oe]),y=q,E=J,L=me,C=Oe),(_t.equals(P)===!1||Ot!==U)&&(n.blendColor(_t.r,_t.g,_t.b,Ot),P.copy(_t),U=Ot),m=B,T=!1}function Rt(B,ue){B.side===Pt?ve(n.CULL_FACE):te(n.CULL_FACE);let q=B.side===qt;ue&&(q=!q),Ge(q),B.blending===es&&B.transparent===!1?N(ti):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const J=B.stencilWrite;a.setTest(J),J&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function He(B){B!==zu?(te(n.CULL_FACE),B!==A&&(B===jl?n.cullFace(n.BACK):B===Ou?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),A=B}function Re(B){B!==M&&(W&&n.lineWidth(B),M=B)}function ht(B,ue,q){B?(te(n.POLYGON_OFFSET_FILL),(D!==ue||Y!==q)&&(n.polygonOffset(ue,q),D=ue,Y=q)):ve(n.POLYGON_OFFSET_FILL)}function Ce(B){B?te(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function R(B){B===void 0&&(B=n.TEXTURE0+$-1),ne!==B&&(n.activeTexture(B),ne=B)}function S(B,ue,q){q===void 0&&(ne===null?q=n.TEXTURE0+$-1:q=ne);let J=se[q];J===void 0&&(J={type:void 0,texture:void 0},se[q]=J),(J.type!==B||J.texture!==ue)&&(ne!==q&&(n.activeTexture(q),ne=q),n.bindTexture(B,ue||ce[B]),J.type=B,J.texture=ue)}function k(){const B=se[ne];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(B){be.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),be.copy(B))}function ye(B){V.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function Ze(B,ue){let q=c.get(ue);q===void 0&&(q=new WeakMap,c.set(ue,q));let J=q.get(B);J===void 0&&(J=n.getUniformBlockIndex(ue,B.name),q.set(B,J))}function Ve(B,ue){const J=c.get(ue).get(B);l.get(ue)!==J&&(n.uniformBlockBinding(ue,J,B.__bindingPointIndex),l.set(ue,J))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ne=null,se={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,E=null,v=null,L=null,C=null,P=new Ye(0,0,0),U=0,T=!1,b=null,A=null,M=null,D=null,Y=null,be.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ve,bindFramebuffer:ke,drawBuffers:Ae,useProgram:st,setBlending:N,setMaterial:Rt,setFlipSided:Ge,setCullFace:He,setLineWidth:Re,setPolygonOffset:ht,setScissorTest:Ce,activeTexture:R,bindTexture:S,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:Me,texImage3D:De,updateUBOMapping:Ze,uniformBlockBinding:Ve,texStorage2D:Je,texStorage3D:oe,texSubImage2D:Z,texSubImage3D:we,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:Ue,viewport:ye,reset:mt}}function ox(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Os("canvas")}function _(R,S,k){let K=1;const Q=Ce(R);if((Q.width>k||Q.height>k)&&(K=k/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(K*Q.width),we=Math.floor(K*Q.height);u===void 0&&(u=g(Z,we));const pe=S?g(Z,we):u;return pe.width=Z,pe.height=we,pe.getContext("2d").drawImage(R,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+we+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,k,K,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){const we=Q?kr:tt.getTransfer(K);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=we===ct?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,S){let k;return R?S===null||S===Ti||S===ls?k=n.DEPTH24_STENCIL8:S===Cn?k=n.DEPTH32F_STENCIL8:S===Fs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===ls?k=n.DEPTH_COMPONENT24:S===Cn?k=n.DEPTH_COMPONENT32F:S===Fs&&(k=n.DEPTH_COMPONENT16),k}function L(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){const S=R.target;S.removeEventListener("dispose",C),U(S),S.isVideoTexture&&f.delete(S)}function P(R){const S=R.target;S.removeEventListener("dispose",P),b(S)}function U(R){const S=i.get(R);if(S.__webglInit===void 0)return;const k=R.source,K=h.get(k);if(K){const Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(R),Object.keys(K).length===0&&h.delete(k)}i.remove(R)}function T(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const k=R.source,K=h.get(k);delete K[S.__cacheKey],o.memory.textures--}function b(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=R.textures;for(let K=0,Q=k.length;K<Q;K++){const Z=i.get(k[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[K])}i.remove(R)}let A=0;function M(){A=0}function D(){const R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function Y(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function $(R,S){const k=i.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,R,S);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function W(R,S){const k=i.get(R);if(R.version>0&&k.__version!==R.version){V(k,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function j(R,S){const k=i.get(R);if(R.version>0&&k.__version!==R.version){V(k,R,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function X(R,S){const k=i.get(R);if(R.version>0&&k.__version!==R.version){ee(k,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const ne={[wi]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},se={[Tt]:n.NEAREST,[dh]:n.NEAREST_MIPMAP_NEAREST,[ir]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[vo]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},re={[xh]:n.NEVER,[bh]:n.ALWAYS,[_h]:n.LESS,[kf]:n.LEQUAL,[vh]:n.EQUAL,[Sh]:n.GEQUAL,[Mh]:n.GREATER,[yh]:n.NOTEQUAL};function Te(R,S){if(S.type===Cn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===vo||S.magFilter===ir||S.magFilter===bi||S.minFilter===Rn||S.minFilter===vo||S.minFilter===ir||S.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ne[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,se[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tt||S.minFilter!==ir&&S.minFilter!==bi||S.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function be(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));const K=S.source;let Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));const Z=Y(S);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[Z].usedTimes++;const we=Q[R.__cacheKey];we!==void 0&&(Q[R.__cacheKey].usedTimes--,we.usedTimes===0&&T(S)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return k}function V(R,S,k){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);const Q=be(R,S),Z=S.source;t.bindTexture(K,R.__webglTexture,n.TEXTURE0+k);const we=i.get(Z);if(Z.version!==we.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const pe=tt.getPrimaries(tt.workingColorSpace),_e=S.colorSpace===Qn?null:tt.getPrimaries(S.colorSpace),Je=S.colorSpace===Qn||pe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let oe=_(S.image,!1,s.maxTextureSize);oe=ht(S,oe);const Me=r.convert(S.format,S.colorSpace),De=r.convert(S.type);let Ue=E(S.internalFormat,Me,De,S.colorSpace,S.isVideoTexture);Te(K,S);let ye;const Ze=S.mipmaps,Ve=S.isVideoTexture!==!0,mt=we.__version===void 0||Q===!0,B=Z.dataReady,ue=L(S,oe);if(S.isDepthTexture)Ue=v(S.format===cs,S.type),mt&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,De,null));else if(S.isDataTexture)if(Ze.length>0){Ve&&mt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,Ze[0].width,Ze[0].height);for(let q=0,J=Ze.length;q<J;q++)ye=Ze[q],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,Me,De,ye.data):t.texImage2D(n.TEXTURE_2D,q,Ue,ye.width,ye.height,0,Me,De,ye.data);S.generateMipmaps=!1}else Ve?(mt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,oe.width,oe.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,De,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,De,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ve&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,Ze[0].width,Ze[0].height,oe.depth);for(let q=0,J=Ze.length;q<J;q++)if(ye=Ze[q],S.format!==_n)if(Me!==null)if(Ve){if(B)if(S.layerUpdates.size>0){const ge=Ac(ye.width,ye.height,S.format,S.type);for(const me of S.layerUpdates){const Oe=ye.data.subarray(me*ge/ye.data.BYTES_PER_ELEMENT,(me+1)*ge/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,me,ye.width,ye.height,1,Me,Oe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,oe.depth,Me,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ue,ye.width,ye.height,oe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,oe.depth,Me,De,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ue,ye.width,ye.height,oe.depth,0,Me,De,ye.data)}else{Ve&&mt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,Ze[0].width,Ze[0].height);for(let q=0,J=Ze.length;q<J;q++)ye=Ze[q],S.format!==_n?Me!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,Me,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,Me,De,ye.data):t.texImage2D(n.TEXTURE_2D,q,Ue,ye.width,ye.height,0,Me,De,ye.data)}else if(S.isDataArrayTexture)if(Ve){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,oe.width,oe.height,oe.depth),B)if(S.layerUpdates.size>0){const q=Ac(oe.width,oe.height,S.format,S.type);for(const J of S.layerUpdates){const ge=oe.data.subarray(J*q/oe.data.BYTES_PER_ELEMENT,(J+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,oe.width,oe.height,1,Me,De,ge)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,De,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,Me,De,oe.data);else if(S.isData3DTexture)Ve?(mt&&t.texStorage3D(n.TEXTURE_3D,ue,Ue,oe.width,oe.height,oe.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,De,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,Me,De,oe.data);else if(S.isFramebufferTexture){if(mt)if(Ve)t.texStorage2D(n.TEXTURE_2D,ue,Ue,oe.width,oe.height);else{let q=oe.width,J=oe.height;for(let ge=0;ge<ue;ge++)t.texImage2D(n.TEXTURE_2D,ge,Ue,q,J,0,Me,De,null),q>>=1,J>>=1}}else if(Ze.length>0){if(Ve&&mt){const q=Ce(Ze[0]);t.texStorage2D(n.TEXTURE_2D,ue,Ue,q.width,q.height)}for(let q=0,J=Ze.length;q<J;q++)ye=Ze[q],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Me,De,ye):t.texImage2D(n.TEXTURE_2D,q,Ue,Me,De,ye);S.generateMipmaps=!1}else if(Ve){if(mt){const q=Ce(oe);t.texStorage2D(n.TEXTURE_2D,ue,Ue,q.width,q.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,De,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Me,De,oe);m(S)&&p(K),we.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ee(R,S,k){if(S.image.length!==6)return;const K=be(R,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);const Z=i.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const we=tt.getPrimaries(tt.workingColorSpace),pe=S.colorSpace===Qn?null:tt.getPrimaries(S.colorSpace),_e=S.colorSpace===Qn||we===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Je=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let J=0;J<6;J++)!Je&&!oe?Me[J]=_(S.image[J],!0,s.maxCubemapSize):Me[J]=oe?S.image[J].image:S.image[J],Me[J]=ht(S,Me[J]);const De=Me[0],Ue=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Ze=E(S.internalFormat,Ue,ye,S.colorSpace),Ve=S.isVideoTexture!==!0,mt=Z.__version===void 0||K===!0,B=Q.dataReady;let ue=L(S,De);Te(n.TEXTURE_CUBE_MAP,S);let q;if(Je){Ve&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Ze,De.width,De.height);for(let J=0;J<6;J++){q=Me[J].mipmaps;for(let ge=0;ge<q.length;ge++){const me=q[ge];S.format!==_n?Ue!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ze,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,me.width,me.height,Ue,ye,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ze,me.width,me.height,0,Ue,ye,me.data)}}}else{if(q=S.mipmaps,Ve&&mt){q.length>0&&ue++;const J=Ce(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Ze,J.width,J.height)}for(let J=0;J<6;J++)if(oe){Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me[J].width,Me[J].height,Ue,ye,Me[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,Me[J].width,Me[J].height,0,Ue,ye,Me[J].data);for(let ge=0;ge<q.length;ge++){const Oe=q[ge].image[J].image;Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Oe.width,Oe.height,Ue,ye,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ze,Oe.width,Oe.height,0,Ue,ye,Oe.data)}}else{Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,ye,Me[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,Ue,ye,Me[J]);for(let ge=0;ge<q.length;ge++){const me=q[ge];Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Ue,ye,me.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ze,Ue,ye,me.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ce(R,S,k,K,Q,Z){const we=r.convert(k.format,k.colorSpace),pe=r.convert(k.type),_e=E(k.internalFormat,we,pe,k.colorSpace),Je=i.get(S),oe=i.get(k);if(oe.__renderTarget=S,!Je.__hasExternalTextures){const Me=Math.max(1,S.width>>Z),De=Math.max(1,S.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,_e,Me,De,S.depth,0,we,pe,null):t.texImage2D(Q,Z,_e,Me,De,0,we,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),He(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,oe.__webglTexture,0,Ge(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,oe.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(R,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=v(S.stencilBuffer,Q),we=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Ge(S);He(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Z,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,R)}else{const K=S.textures;for(let Q=0;Q<K.length;Q++){const Z=K[Q],we=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),_e=E(Z.internalFormat,we,pe,Z.colorSpace),Je=Ge(S);k&&He(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,_e,S.width,S.height):He(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);const Q=K.__webglTexture,Z=Ge(S);if(S.depthTexture.format===ts)He(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===cs)He(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(R){const S=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ve(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),te(S.__webglDepthbuffer[K],R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),te(S.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(R,S,k){const K=i.get(R);S!==void 0&&ce(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ke(R)}function st(R){const S=R.texture,k=i.get(R),K=i.get(S);R.addEventListener("dispose",P);const Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let _e=0;_e<S.mipmaps.length;_e++)k.__webglFramebuffer[pe][_e]=n.createFramebuffer()}else k.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)k.__webglFramebuffer[pe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(we)for(let pe=0,_e=Q.length;pe<_e;pe++){const Je=i.get(Q[pe]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&He(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){const _e=Q[pe];k.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);const Je=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),Me=E(_e.internalFormat,Je,oe,_e.colorSpace,R.isXRRenderTarget===!0),De=Ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),te(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Te(n.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)ce(k.__webglFramebuffer[pe][_e],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else ce(k.__webglFramebuffer[pe],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let pe=0,_e=Q.length;pe<_e;pe++){const Je=Q[pe],oe=i.get(Je);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),Te(n.TEXTURE_2D,Je),ce(k.__webglFramebuffer,R,Je,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(Je)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),Te(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)ce(k.__webglFramebuffer[_e],R,S,n.COLOR_ATTACHMENT0,pe,_e);else ce(k.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,pe,0);m(S)&&p(pe),t.unbindTexture()}R.depthBuffer&&ke(R)}function nt(R){const S=R.textures;for(let k=0,K=S.length;k<K;k++){const Q=S[k];if(m(Q)){const Z=y(R),we=i.get(Q).__webglTexture;t.bindTexture(Z,we),p(Z),t.unbindTexture()}}}const qe=[],N=[];function Rt(R){if(R.samples>0){if(He(R)===!1){const S=R.textures,k=R.width,K=R.height;let Q=n.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(R),pe=S.length>1;if(pe)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);const Je=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Q,n.NEAREST),l===!0&&(qe.length=0,N.length=0,qe.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(qe.push(Z),N.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);const Je=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ge(R){return Math.min(s.maxSamples,R.samples)}function He(R){const S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(R){const S=o.render.frame;f.get(R)!==S&&(f.set(R,S),R.update())}function ht(R,S){const k=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==fs&&k!==Qn&&(tt.getTransfer(k)===ct?(K!==_n||Q!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=M,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Ae,this.setupRenderTarget=st,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=He}function ax(n,e){function t(i,s=Qn){let r;const o=tt.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Df)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return n.BYTE;if(i===Lf)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===xl)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===$s)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===Nf)return n.RGB;if(i===_n)return n.RGBA;if(i===Bf)return n.LUMINANCE;if(i===Ff)return n.LUMINANCE_ALPHA;if(i===ts)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===zf)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Dr||i===Ur||i===Nr||i===Br)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Aa||i===Ra||i===Ca||i===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ia||i===La||i===Da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ia||i===La)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ua||i===Na||i===Ba||i===Fa||i===za||i===Oa||i===ka||i===Ga||i===Ha||i===Va||i===Wa||i===Xa||i===Ya||i===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ya)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fr||i===$a||i===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fr)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Of||i===Za||i===Ka||i===Ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Bt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ux extends ms{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null;const _=new fx,m=t.getContextAttributes();let p=null,y=null;const E=[],v=[],L=new $e;let C=null;const P=new cn;P.viewport=new St;const U=new cn;U.viewport=new St;const T=[P,U],b=new Id;let A=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ee=E[V];return ee===void 0&&(ee=new Oo,E[V]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(V){let ee=E[V];return ee===void 0&&(ee=new Oo,E[V]=ee),ee.getGripSpace()},this.getHand=function(V){let ee=E[V];return ee===void 0&&(ee=new Oo,E[V]=ee),ee.getHandSpace()};function D(V){const ee=v.indexOf(V.inputSource);if(ee===-1)return;const ce=E[ee];ce!==void 0&&(ce.update(V.inputSource,V.frame,c||o),ce.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let V=0;V<E.length;V++){const ee=v[V];ee!==null&&(v[V]=null,E[V].disconnect(ee))}A=null,M=null,_.reset(),e.setRenderTarget(p),d=null,h=null,u=null,s=null,y=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,te=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?cs:ts,te=m.stencil?ls:Ti);const ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=new XRWebGLBinding(s,t),h=u.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ai(h.textureWidth,h.textureHeight,{format:_n,type:Wn,depthTexture:new Zf(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ai(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(V){for(let ee=0;ee<V.removed.length;ee++){const ce=V.removed[ee],te=v.indexOf(ce);te>=0&&(v[te]=null,E[te].disconnect(ce))}for(let ee=0;ee<V.added.length;ee++){const ce=V.added[ee];let te=v.indexOf(ce);if(te===-1){for(let ke=0;ke<E.length;ke++)if(ke>=v.length){v.push(ce),te=ke;break}else if(v[ke]===null){v[ke]=ce,te=ke;break}if(te===-1)break}const ve=E[te];ve&&ve.connect(ce)}}const W=new O,j=new O;function X(V,ee,ce){W.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(ce.matrixWorld);const te=W.distanceTo(j),ve=ee.projectionMatrix.elements,ke=ce.projectionMatrix.elements,Ae=ve[14]/(ve[10]-1),st=ve[14]/(ve[10]+1),nt=(ve[9]+1)/ve[5],qe=(ve[9]-1)/ve[5],N=(ve[8]-1)/ve[0],Rt=(ke[8]+1)/ke[0],Ge=Ae*N,He=Ae*Rt,Re=te/(-N+Rt),ht=Re*-N;if(ee.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ht),V.translateZ(Re),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ve[10]===-1)V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ce=Ae+Re,R=st+Re,S=Ge-ht,k=He+(te-ht),K=nt*st/R*Ce,Q=qe*st/R*Ce;V.projectionMatrix.makePerspective(S,k,K,Q,Ce,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ne(V,ee){ee===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ee.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ee=V.near,ce=V.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),b.near=U.near=P.near=ee,b.far=U.far=P.far=ce,(A!==b.near||M!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,M=b.far),P.layers.mask=V.layers.mask|2,U.layers.mask=V.layers.mask|4,b.layers.mask=P.layers.mask|U.layers.mask;const te=V.parent,ve=b.cameras;ne(b,te);for(let ke=0;ke<ve.length;ke++)ne(ve[ke],te);ve.length===2?X(b,P,U):b.projectionMatrix.copy(P.projectionMatrix),se(V,b,te)};function se(V,ee,ce){ce===null?V.matrix.copy(ee.matrixWorld):(V.matrix.copy(ce.matrixWorld),V.matrix.invert(),V.matrix.multiply(ee.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=zs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let re=null;function Te(V,ee){if(f=ee.getViewerPose(c||o),g=ee,f!==null){const ce=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let te=!1;ce.length!==b.cameras.length&&(b.cameras.length=0,te=!0);for(let Ae=0;Ae<ce.length;Ae++){const st=ce[Ae];let nt=null;if(d!==null)nt=d.getViewport(st);else{const N=u.getViewSubImage(h,st);nt=N.viewport,Ae===0&&(e.setRenderTargetTextures(y,N.colorTexture,h.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(y))}let qe=T[Ae];qe===void 0&&(qe=new cn,qe.layers.enable(Ae),qe.viewport=new St,T[Ae]=qe),qe.matrix.fromArray(st.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(st.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(nt.x,nt.y,nt.width,nt.height),Ae===0&&(b.matrix.copy(qe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),te===!0&&b.cameras.push(qe)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Ae=u.getDepthInformation(ce[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,s.renderState)}}for(let ce=0;ce<E.length;ce++){const te=v[ce],ve=E[ce];te!==null&&ve!==void 0&&ve.update(te,ee,c||o)}re&&re(V,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const be=new Qf;be.setAnimationLoop(Te),this.setAnimationLoop=function(V){re=V},this.dispose=function(){}}}const xi=new Mn,hx=new ft;function dx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,v=y.envMapRotation;E&&(m.envMap.value=E,xi.copy(v),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(xi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function px(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const v=E.program;i.uniformBlockBinding(y,v)}function c(y,E){let v=s[y.id];v===void 0&&(g(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",m));const L=E.program;i.updateUBOMapping(y,L);const C=e.render.frame;r[y.id]!==C&&(h(y),r[y.id]=C)}function f(y){const E=u();y.__bindingPointIndex=E;const v=n.createBuffer(),L=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const E=s[y.id],v=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,P=v.length;C<P;C++){const U=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,b=U.length;T<b;T++){const A=U[T];if(d(A,C,T,L)===!0){const M=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let $=0;$<D.length;$++){const W=D[$],j=_(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,M+Y,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,Y),Y+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,M,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,E,v,L){const C=y.value,P=E+"_"+v;if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:L[P]=C.clone(),!0;{const U=L[P];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return L[P]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(y){const E=y.uniforms;let v=0;const L=16;for(let P=0,U=E.length;P<U;P++){const T=Array.isArray(E[P])?E[P]:[E[P]];for(let b=0,A=T.length;b<A;b++){const M=T[b],D=Array.isArray(M.value)?M.value:[M.value];for(let Y=0,$=D.length;Y<$;Y++){const W=D[Y],j=_(W),X=v%L,ne=X%j.boundary,se=X+ne;v+=ne,se!==0&&L-se<j.storage&&(v+=L-se),M.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=v,v+=j.storage}}}const C=v%L;return C>0&&(v+=L-C),y.__size=v,y.__cache={},this}function _(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class mx{constructor(e={}){const{canvas:t=Gh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let L=!1,C=0,P=0,U=null,T=-1,b=null;const A=new St,M=new St;let D=null;const Y=new Ye(0);let $=0,W=t.width,j=t.height,X=1,ne=null,se=null;const re=new St(0,0,W,j),Te=new St(0,0,W,j);let be=!1;const V=new Pl;let ee=!1,ce=!1;this.transmissionResolutionScale=1;const te=new ft,ve=new ft,ke=new O,Ae=new St,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function qe(){return U===null?X:1}let N=i;function Rt(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ml}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){const F="webgl2";if(N=Rt(F,w),N===null)throw Rt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,He,Re,ht,Ce,R,S,k,K,Q,Z,we,pe,_e,Je,oe,Me,De,Ue,ye,Ze,Ve,mt,B;function ue(){Ge=new w0(N),Ge.init(),Ve=new ax(N,Ge),He=new _0(N,Ge,e,Ve),Re=new rx(N,Ge),He.reverseDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),ht=new R0(N),Ce=new Yg,R=new ox(N,Ge,Re,Ce,He,Ve,ht),S=new M0(v),k=new E0(v),K=new Ud(N),mt=new g0(N,K),Q=new T0(N,K,ht,mt),Z=new P0(N,Q,K,ht),Ue=new C0(N,He,R),oe=new v0(Ce),we=new Xg(v,S,k,Ge,He,mt,oe),pe=new dx(v,Ce),_e=new $g,Je=new ex(Ge),De=new m0(v,S,k,Re,Z,d,l),Me=new ix(v,Z,He),B=new px(N,ht,He,Re),ye=new x0(N,Ge,ht),Ze=new A0(N,Ge,ht),ht.programs=we.programs,v.capabilities=He,v.extensions=Ge,v.properties=Ce,v.renderLists=_e,v.shadowMap=Me,v.state=Re,v.info=ht}ue();const q=new ux(v,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(W,j,!1))},this.getSize=function(w){return w.set(W,j)},this.setSize=function(w,F,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,j=F,t.width=Math.floor(w*X),t.height=Math.floor(F*X),G===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(W*X,j*X).floor()},this.setDrawingBufferSize=function(w,F,G){W=w,j=F,X=G,t.width=Math.floor(w*G),t.height=Math.floor(F*G),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,F,G,H){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,F,G,H),Re.viewport(A.copy(re).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Te)},this.setScissor=function(w,F,G,H){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,F,G,H),Re.scissor(M.copy(Te).multiplyScalar(X).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(w){Re.setScissorTest(be=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,G=!0){let H=0;if(w){let z=!1;if(U!==null){const ie=U.texture.format;z=ie===bl||ie===Sl||ie===yl}if(z){const ie=U.texture.type,he=ie===Wn||ie===Ti||ie===Fs||ie===ls||ie===_l||ie===vl,xe=De.getClearColor(),Se=De.getClearAlpha(),Ne=xe.r,Be=xe.g,Ie=xe.b;he?(g[0]=Ne,g[1]=Be,g[2]=Ie,g[3]=Se,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ne,_[1]=Be,_[2]=Ie,_[3]=Se,N.clearBufferiv(N.COLOR,0,_))}else H|=N.COLOR_BUFFER_BIT}F&&(H|=N.DEPTH_BUFFER_BIT),G&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De.dispose(),_e.dispose(),Je.dispose(),Ce.dispose(),S.dispose(),k.dispose(),Z.dispose(),mt.dispose(),B.dispose(),we.dispose(),q.dispose(),q.removeEventListener("sessionstart",Hl),q.removeEventListener("sessionend",Vl),fi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=ht.autoReset,F=Me.enabled,G=Me.autoUpdate,H=Me.needsUpdate,z=Me.type;ue(),ht.autoReset=w,Me.enabled=F,Me.autoUpdate=G,Me.needsUpdate=H,Me.type=z}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){const F=w.target;F.removeEventListener("dispose",Oe),_t(F)}function _t(w){Ot(w),Ce.remove(w)}function Ot(w){const F=Ce.get(w).programs;F!==void 0&&(F.forEach(function(G){we.releaseProgram(G)}),w.isShaderMaterial&&we.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,G,H,z,ie){F===null&&(F=st);const he=z.isMesh&&z.matrixWorld.determinant()<0,xe=Lu(w,F,G,H,z);Re.setMaterial(H,he);let Se=G.index,Ne=1;if(H.wireframe===!0){if(Se=Q.getWireframeAttribute(G),Se===void 0)return;Ne=2}const Be=G.drawRange,Ie=G.attributes.position;let Qe=Be.start*Ne,rt=(Be.start+Be.count)*Ne;ie!==null&&(Qe=Math.max(Qe,ie.start*Ne),rt=Math.min(rt,(ie.start+ie.count)*Ne)),Se!==null?(Qe=Math.max(Qe,0),rt=Math.min(rt,Se.count)):Ie!=null&&(Qe=Math.max(Qe,0),rt=Math.min(rt,Ie.count));const bt=rt-Qe;if(bt<0||bt===1/0)return;mt.setup(z,H,xe,G,Se);let vt,et=ye;if(Se!==null&&(vt=K.get(Se),et=Ze,et.setIndex(vt)),z.isMesh)H.wireframe===!0?(Re.setLineWidth(H.wireframeLinewidth*qe()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(z.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),Re.setLineWidth(Le*qe()),z.isLineSegments?et.setMode(N.LINES):z.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else z.isPoints?et.setMode(N.POINTS):z.isSprite&&et.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Nt=z._multiDrawCounts,ot=z._multiDrawCount,un=Se?K.get(Se).bytesPerElement:1,Di=Ce.get(H).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)Di.setValue(N,"_gl_DrawID",Qt),et.render(Le[Qt]/un,Nt[Qt])}else if(z.isInstancedMesh)et.renderInstances(Qe,bt,z.count);else if(G.isInstancedBufferGeometry){const Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nt=Math.min(G.instanceCount,Le);et.renderInstances(Qe,bt,Nt)}else et.render(Qe,bt)};function lt(w,F,G){w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,nr(w,F,G),w.side=Vn,w.needsUpdate=!0,nr(w,F,G),w.side=Pt):nr(w,F,G)}this.compile=function(w,F,G=null){G===null&&(G=w),p=Je.get(G),p.init(F),E.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const H=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ie=z.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const xe=ie[he];lt(xe,G,z),H.add(xe)}else lt(ie,G,z),H.add(ie)}),p=E.pop(),H},this.compileAsync=function(w,F,G=null){const H=this.compile(w,F,G);return new Promise(z=>{function ie(){if(H.forEach(function(he){Ce.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){z(w);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let fn=null;function In(w){fn&&fn(w)}function Hl(){fi.stop()}function Vl(){fi.start()}const fi=new Qf;fi.setAnimationLoop(In),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){fn=w,q.setAnimationLoop(w),w===null?fi.stop():fi.start()},q.addEventListener("sessionstart",Hl),q.addEventListener("sessionend",Vl),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,U),p=Je.get(w,E.length),p.init(F),E.push(p),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(ve),ce=this.localClippingEnabled,ee=oe.init(this.clippingPlanes,ce),m=_e.get(w,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&xo(ie,F,-1/0,v.sortObjects)}xo(w,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ne,se),nt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,nt&&De.addToRenderList(m,w),this.info.render.frame++,ee===!0&&oe.beginShadows();const G=p.state.shadowsArray;Me.render(G,w,F),ee===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ie=F.cameras;if(z.length>0)for(let he=0,xe=ie.length;he<xe;he++){const Se=ie[he];Xl(H,z,w,Se)}nt&&De.render(w);for(let he=0,xe=ie.length;he<xe;he++){const Se=ie[he];Wl(m,w,Se,Se.viewport)}}else z.length>0&&Xl(H,z,w,F),nt&&De.render(w),Wl(m,w,F);U!==null&&P===0&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(v,w,F),mt.resetDefaultState(),T=-1,b=null,E.pop(),E.length>0?(p=E[E.length-1],ee===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xo(w,F,G,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){H&&Ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);const he=Z.update(w),xe=w.material;xe.visible&&m.push(w,he,xe,G,Ae.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){const he=Z.update(w),xe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ae.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ae.copy(he.boundingSphere.center)),Ae.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(xe)){const Se=he.groups;for(let Ne=0,Be=Se.length;Ne<Be;Ne++){const Ie=Se[Ne],Qe=xe[Ie.materialIndex];Qe&&Qe.visible&&m.push(w,he,Qe,G,Ae.z,Ie)}}else xe.visible&&m.push(w,he,xe,G,Ae.z,null)}}const ie=w.children;for(let he=0,xe=ie.length;he<xe;he++)xo(ie[he],F,G,H)}function Wl(w,F,G,H){const z=w.opaque,ie=w.transmissive,he=w.transparent;p.setupLightsView(G),ee===!0&&oe.setGlobalState(v.clippingPlanes,G),H&&Re.viewport(A.copy(H)),z.length>0&&tr(z,F,G),ie.length>0&&tr(ie,F,G),he.length>0&&tr(he,F,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Xl(w,F,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ai(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?$s:Wn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ie=p.state.transmissionRenderTarget[H.id],he=H.viewport||A;ie.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);const xe=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(Y),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),nt&&De.render(G);const Se=v.toneMapping;v.toneMapping=ni;const Ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ee===!0&&oe.setGlobalState(v.clippingPlanes,H),tr(w,G,H),R.updateMultisampleRenderTarget(ie),R.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ie=0,Qe=F.length;Ie<Qe;Ie++){const rt=F[Ie],bt=rt.object,vt=rt.geometry,et=rt.material,Le=rt.group;if(et.side===Pt&&bt.layers.test(H.layers)){const Nt=et.side;et.side=qt,et.needsUpdate=!0,Yl(bt,G,H,vt,et,Le),et.side=Nt,et.needsUpdate=!0,Be=!0}}Be===!0&&(R.updateMultisampleRenderTarget(ie),R.updateRenderTargetMipmap(ie))}v.setRenderTarget(xe),v.setClearColor(Y,$),Ne!==void 0&&(H.viewport=Ne),v.toneMapping=Se}function tr(w,F,G){const H=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ie=w.length;z<ie;z++){const he=w[z],xe=he.object,Se=he.geometry,Ne=H===null?he.material:H,Be=he.group;xe.layers.test(G.layers)&&Yl(xe,F,G,Se,Ne,Be)}}function Yl(w,F,G,H,z,ie){w.onBeforeRender(v,F,G,H,z,ie),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,F,G,H,w,ie),z.transparent===!0&&z.side===Pt&&z.forceSinglePass===!1?(z.side=qt,z.needsUpdate=!0,v.renderBufferDirect(G,F,H,z,w,ie),z.side=Vn,z.needsUpdate=!0,v.renderBufferDirect(G,F,H,z,w,ie),z.side=Pt):v.renderBufferDirect(G,F,H,z,w,ie),w.onAfterRender(v,F,G,H,z,ie)}function nr(w,F,G){F.isScene!==!0&&(F=st);const H=Ce.get(w),z=p.state.lights,ie=p.state.shadowsArray,he=z.state.version,xe=we.getParameters(w,z.state,ie,F,G),Se=we.getProgramCacheKey(xe);let Ne=H.programs;H.environment=w.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",Oe),Ne=new Map,H.programs=Ne);let Be=Ne.get(Se);if(Be!==void 0){if(H.currentProgram===Be&&H.lightsStateVersion===he)return $l(w,xe),Be}else xe.uniforms=we.getUniforms(w),w.onBeforeCompile(xe,v),Be=we.acquireProgram(xe,Se),Ne.set(Se,Be),H.uniforms=xe.uniforms;const Ie=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=oe.uniform),$l(w,xe),H.needsLights=Uu(w),H.lightsStateVersion=he,H.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMap.value=z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotShadowMap.value=z.state.spotShadowMap,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMap.value=z.state.pointShadowMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Be,H.uniformsList=null,Be}function ql(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function $l(w,F){const G=Ce.get(w);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Lu(w,F,G,H,z){F.isScene!==!0&&(F=st),R.resetTextureUnits();const ie=F.fog,he=H.isMeshStandardMaterial?F.environment:null,xe=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:fs,Se=(H.isMeshStandardMaterial?k:S).get(H.envMap||he),Ne=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Be=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color;let bt=ni;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=v.toneMapping);const vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=vt!==void 0?vt.length:0,Le=Ce.get(H),Nt=p.state.lights;if(ee===!0&&(ce===!0||w!==b)){const Vt=w===b&&H.id===T;oe.setState(H,w,Vt)}let ot=!1;H.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Nt.state.version||Le.outputColorSpace!==xe||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Se||H.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ne||Le.vertexTangents!==Be||Le.morphTargets!==Ie||Le.morphNormals!==Qe||Le.morphColors!==rt||Le.toneMapping!==bt||Le.morphTargetsCount!==et)&&(ot=!0):(ot=!0,Le.__version=H.version);let un=Le.currentProgram;ot===!0&&(un=nr(H,F,z));let Di=!1,Qt=!1,ys=!1;const gt=un.getUniforms(),on=Le.uniforms;if(Re.useProgram(un.program)&&(Di=!0,Qt=!0,ys=!0),H.id!==T&&(T=H.id,Qt=!0),Di||b!==w){Re.buffers.depth.getReversed()?(te.copy(w.projectionMatrix),Vh(te),Wh(te),gt.setValue(N,"projectionMatrix",te)):gt.setValue(N,"projectionMatrix",w.projectionMatrix),gt.setValue(N,"viewMatrix",w.matrixWorldInverse);const Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ke.setFromMatrixPosition(w.matrixWorld)),He.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Qt=!0,ys=!0)}if(z.isSkinnedMesh){gt.setOptional(N,z,"bindMatrix"),gt.setOptional(N,z,"bindMatrixInverse");const Vt=z.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),gt.setValue(N,"boneTexture",Vt.boneTexture,R))}z.isBatchedMesh&&(gt.setOptional(N,z,"batchingTexture"),gt.setValue(N,"batchingTexture",z._matricesTexture,R),gt.setOptional(N,z,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",z._indirectTexture,R),gt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",z._colorsTexture,R));const an=G.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Ue.update(z,G,un),(Qt||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,gt.setValue(N,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(on.envMap.value=Se,on.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(on.envMapIntensity.value=F.environmentIntensity),Qt&&(gt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&Du(on,ys),ie&&H.fog===!0&&pe.refreshFogUniforms(on,ie),pe.refreshMaterialUniforms(on,H,X,j,p.state.transmissionRenderTarget[w.id]),zr.upload(N,ql(Le),on,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zr.upload(N,ql(Le),on,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(N,"center",z.center),gt.setValue(N,"modelViewMatrix",z.modelViewMatrix),gt.setValue(N,"normalMatrix",z.normalMatrix),gt.setValue(N,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Vt=H.uniformsGroups;for(let Zt=0,_o=Vt.length;Zt<_o;Zt++){const ui=Vt[Zt];B.update(ui,un),B.bind(ui,un)}}return un}function Du(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Uu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,F,G){Ce.get(w.texture).__webglTexture=F,Ce.get(w.depthTexture).__webglTexture=G;const H=Ce.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const G=Ce.get(w);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Nu=N.createFramebuffer();this.setRenderTarget=function(w,F=0,G=0){U=w,C=F,P=G;let H=!0,z=null,ie=!1,he=!1;if(w){const Se=Ce.get(w);if(Se.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(Se.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Se.__hasExternalTextures)R.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Se.__boundDepthTexture!==Ie){if(Ie!==null&&Ce.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(he=!0);const Be=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?z=Be[F][G]:z=Be[F],ie=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?z=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[G]:z=Be,A.copy(w.viewport),M.copy(w.scissor),D=w.scissorTest}else A.copy(re).multiplyScalar(X).floor(),M.copy(Te).multiplyScalar(X).floor(),D=be;if(G!==0&&(z=Nu),Re.bindFramebuffer(N.FRAMEBUFFER,z)&&H&&Re.drawBuffers(w,z),Re.viewport(A),Re.scissor(M),Re.setScissorTest(D),ie){const Se=Ce.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,G)}else if(he){const Se=Ce.get(w.texture),Ne=F;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.__webglTexture,G,Ne)}else if(w!==null&&G!==0){const Se=Ce.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Se.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(w,F,G,H,z,ie,he){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){Re.bindFramebuffer(N.FRAMEBUFFER,xe);try{const Se=w.texture,Ne=Se.format,Be=Se.type;if(!He.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&G>=0&&G<=w.height-z&&N.readPixels(F,G,H,z,Ve.convert(Ne),Ve.convert(Be),ie)}finally{const Se=U!==null?Ce.get(U).__webglFramebuffer:null;Re.bindFramebuffer(N.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,F,G,H,z,ie,he){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){const Se=w.texture,Ne=Se.format,Be=Se.type;if(!He.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-H&&G>=0&&G<=w.height-z){Re.bindFramebuffer(N.FRAMEBUFFER,xe);const Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(F,G,H,z,Ve.convert(Ne),Ve.convert(Be),0);const Qe=U!==null?Ce.get(U).__webglFramebuffer:null;Re.bindFramebuffer(N.FRAMEBUFFER,Qe);const rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Hh(N,rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Ie),N.deleteSync(rt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,G=0){w.isTexture!==!0&&(vi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-G),z=Math.floor(w.image.width*H),ie=Math.floor(w.image.height*H),he=F!==null?F.x:0,xe=F!==null?F.y:0;R.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,he,xe,z,ie),Re.unbindTexture()};const Bu=N.createFramebuffer(),Fu=N.createFramebuffer();this.copyTextureToTexture=function(w,F,G=null,H=null,z=0,ie=null){w.isTexture!==!0&&(vi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],F=arguments[2],ie=arguments[3]||0,G=null),ie===null&&(z!==0?(vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let he,xe,Se,Ne,Be,Ie,Qe,rt,bt;const vt=w.isCompressedTexture?w.mipmaps[ie]:w.image;if(G!==null)he=G.max.x-G.min.x,xe=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,Be=G.min.y,Ie=G.isBox3?G.min.z:0;else{const an=Math.pow(2,-z);he=Math.floor(vt.width*an),xe=Math.floor(vt.height*an),w.isDataArrayTexture?Se=vt.depth:w.isData3DTexture?Se=Math.floor(vt.depth*an):Se=1,Ne=0,Be=0,Ie=0}H!==null?(Qe=H.x,rt=H.y,bt=H.z):(Qe=0,rt=0,bt=0);const et=Ve.convert(F.format),Le=Ve.convert(F.type);let Nt;F.isData3DTexture?(R.setTexture3D(F,0),Nt=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Nt=N.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const ot=N.getParameter(N.UNPACK_ROW_LENGTH),un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Di=N.getParameter(N.UNPACK_SKIP_PIXELS),Qt=N.getParameter(N.UNPACK_SKIP_ROWS),ys=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie);const gt=w.isDataArrayTexture||w.isData3DTexture,on=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const an=Ce.get(w),Vt=Ce.get(F),Zt=Ce.get(an.__renderTarget),_o=Ce.get(Vt.__renderTarget);Re.bindFramebuffer(N.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let ui=0;ui<Se;ui++)gt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,z,Ie+ui),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(F).__webglTexture,ie,bt+ui)),N.blitFramebuffer(Ne,Be,he,xe,Qe,rt,he,xe,N.DEPTH_BUFFER_BIT,N.NEAREST);Re.bindFramebuffer(N.READ_FRAMEBUFFER,null),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Ce.has(w)){const an=Ce.get(w),Vt=Ce.get(F);Re.bindFramebuffer(N.READ_FRAMEBUFFER,Bu),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fu);for(let Zt=0;Zt<Se;Zt++)gt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,z,Ie+Zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,z),on?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,ie,bt+Zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,ie),z!==0?N.blitFramebuffer(Ne,Be,he,xe,Qe,rt,he,xe,N.COLOR_BUFFER_BIT,N.NEAREST):on?N.copyTexSubImage3D(Nt,ie,Qe,rt,bt+Zt,Ne,Be,he,xe):N.copyTexSubImage2D(Nt,ie,Qe,rt,Ne,Be,he,xe);Re.bindFramebuffer(N.READ_FRAMEBUFFER,null),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else on?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Nt,ie,Qe,rt,bt,he,xe,Se,et,Le,vt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,ie,Qe,rt,bt,he,xe,Se,et,vt.data):N.texSubImage3D(Nt,ie,Qe,rt,bt,he,xe,Se,et,Le,vt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,Qe,rt,he,xe,et,Le,vt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,Qe,rt,vt.width,vt.height,et,vt.data):N.texSubImage2D(N.TEXTURE_2D,ie,Qe,rt,he,xe,et,Le,vt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Di),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ys),ie===0&&F.generateMipmaps&&N.generateMipmap(Nt),Re.unbindTexture()},this.copyTextureToTexture3D=function(w,F,G=null,H=null,z=0){return w.isTexture!==!0&&(vi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,w=arguments[2],F=arguments[3],z=arguments[4]||0),vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,G,H,z)},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Re.unbindTexture()},this.resetState=function(){C=0,P=0,U=null,Re.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class gx{constructor(e=24,t=24){this.w=e,this.h=t,this.c=document.createElement("canvas"),this.c.width=e,this.c.height=t,this.ctx=this.c.getContext("2d"),this.ctx.imageSmoothingEnabled=!1}rect(e,t,i,s,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.round(e),Math.round(t),Math.round(i),Math.round(s))}circle(e,t,i,s){this.ctx.fillStyle=s;const r=i*i;for(let o=Math.floor(t-i);o<=Math.ceil(t+i);o++)for(let a=Math.floor(e-i);a<=Math.ceil(e+i);a++)(a-e)*(a-e)+(o-t)*(o-t)<=r&&this.ctx.fillRect(a,o,1,1)}outline(e="#140e1c"){const t=this.ctx.getImageData(0,0,this.w,this.h),i=t.data,s=new Uint8ClampedArray(i),r=this.w,o=this.h,a=parseInt(e.slice(1,3),16),l=parseInt(e.slice(3,5),16),c=parseInt(e.slice(5,7),16),f=(u,h)=>u>=0&&h>=0&&u<r&&h<o&&s[(h*r+u)*4+3]>20;for(let u=0;u<o;u++)for(let h=0;h<r;h++){const d=(u*r+h)*4;s[d+3]<=20&&(f(h-1,u)||f(h+1,u)||f(h,u-1)||f(h,u+1))&&(i[d]=a,i[d+1]=l,i[d+2]=c,i[d+3]=255)}this.ctx.putImageData(t,0,0)}}function su(n){const e=new gx(24,24);n(e),e.outline("#140e1c");const t=new to(e.c);return t.magFilter=Tt,t.minFilter=Tt,t.colorSpace=Ct,t.generateMipmaps=!1,t.wrapS=wi,t.wrapT=An,{tex:t,count:1,rows:1,row:0}}const ru={medkit:n=>{n.rect(5,6,14,12,"#ffffff"),n.rect(10,8,4,8,"#ef4444"),n.rect(8,10,8,4,"#ef4444")},ammo:n=>{n.rect(5,7,14,11,"#f59e0b"),n.rect(6,8,12,2,"#fde047"),n.rect(9,11,6,5,"#1e293b"),n.rect(11,12,2,3,"#facc15")},key_gold:n=>{n.circle(8,12,4,"#facc15"),n.circle(8,12,1.5,"#78350f"),n.rect(11,11,9,2,"#facc15"),n.rect(16,13,2,3,"#facc15"),n.rect(19,13,2,2,"#facc15")},key_cyan:n=>{n.circle(8,12,4,"#00f5d4"),n.circle(8,12,1.5,"#0f172a"),n.rect(11,11,9,2,"#00f5d4"),n.rect(16,13,2,3,"#00f5d4"),n.rect(19,13,2,2,"#00f5d4")},weapon_box:n=>{n.rect(4,6,16,12,"#ff006e"),n.rect(6,8,12,8,"#ffbe0b"),n.rect(10,9,4,6,"#3a86ff")}},En={hero:null,enemies:{},hostages:{},pickups:{},pets:{}},xx=new Td;function _x(n){return n.magFilter=Tt,n.minFilter=Tt,n.colorSpace=Ct,n.generateMipmaps=!1,n.wrapS=wi,n.wrapT=An,n.needsUpdate=!0,n}function Rs(n){return new Promise((e,t)=>{xx.load(n,i=>e(_x(i)),void 0,i=>t(new Error(`Failed to load sprite atlas: ${n} (${(i==null?void 0:i.message)||i})`)))})}let wr=null,Wr=!1;const vx="8dir-water-v3";function Ul(){return wr||(wr=(async()=>{var m;const n=`?v=${vx}`,[e,t]=await Promise.all([fetch(`./sprites/manifest.json${n}`),fetch(`./sprites/pets-manifest.json${n}`)]);if(!e.ok)throw new Error(`Failed to load ./sprites/manifest.json: ${e.status}`);if(!t.ok)throw new Error(`Failed to load ./sprites/pets-manifest.json: ${t.status}`);const[i,s]=await Promise.all([e.json(),t.json()]),[r,o,a,l,c]=await Promise.all([Rs(`./sprites/${i.hero.file}${n}`),Rs(`./sprites/${i.boss.file}${n}`),Rs(`./sprites/${i.enemies.file}${n}`),Rs(`./sprites/${i.neighbors.file}${n}`),Rs(`./sprites/${s.file}${n}`)]);En.hero={tex:r,count:i.hero.frames,rows:i.hero.rows||1,row:((m=i.hero.keys)==null?void 0:m.side)??0,keys:i.hero.keys||{side:0}};const f=i.enemies.rows,u=i.enemies.frames;for(const[p,y]of Object.entries(i.enemies.keys))En.enemies[p]={tex:a,count:u,rows:f,row:y};En.enemies.martian_overlord={tex:o,count:i.boss.frames,rows:1,row:0};const h=i.neighbors.rows,d=i.neighbors.frames;for(const[p,y]of Object.entries(i.neighbors.keys))En.hostages[p]={tex:l,count:d,rows:h,row:y};const g=s.rows,_=s.frames;for(const[p,y]of Object.entries(s.keys))En.pets[p]={tex:c,count:_,rows:g,row:y};if(!Wr){for(const[p,y]of Object.entries(ru))En.pickups[p]=su(y);Wr=!0}return En})(),wr)}function Mx(){if(!Wr){for(const[n,e]of Object.entries(ru))En.pickups[n]=su(e);Wr=!0}return Ul(),En}const ou=new _s(.55,16);ou.rotateX(-Math.PI/2);const yx=new ze({color:591634,transparent:!0,opacity:.44,depthWrite:!1}),Sx=new li(1,1);function ks(n,e=2.65){const t=new Ut,i=(n==null?void 0:n.count)||1,s=(n==null?void 0:n.rows)||1,r=(n==null?void 0:n.row)||0,o=n.tex.clone();o.magFilter=Tt,o.minFilter=Tt,o.colorSpace=Ct,o.generateMipmaps=!1,o.wrapS=wi,o.wrapT=An,o.needsUpdate=!0;let a=r,l=0,c=1,f=0,u=0,h=0;function d(){const E=Math.max(.15,1-f)/s,v=(s-1-a+f)/s;c>=0?(o.repeat.set(1/i,E),o.offset.set(l/i,v)):(o.repeat.set(-1/i,E),o.offset.set((l+1)/i,v))}d();const g=new ze({map:o,transparent:!0,alphaTest:.35,side:Vn}),_=new de(Sx,g);_.scale.set(e,e,1),_.rotation.x=-.52,_.position.y=e*.44,t.add(_);const m=new de(ou,yx);m.scale.setScalar(e*.46),m.position.y=.035,t.add(m);function p(){const y=Math.max(.15,1-f),E=h>0?Math.abs(Math.sin(u))*h:0,v=h>0?Math.cos(u*2)*.04:0,L=e*(1+v),C=e*y*(1-v);if(_.scale.set(L,C,1),f>.005){const U=C*.5*Math.cos(.52),T=e*.44+E,b=.14+U+E*.45,A=Math.min(1,f/.48);_.position.y=T+(b-T)*A,m.visible=f<.25,m.visible&&m.scale.setScalar(e*.46*Math.max(.1,1-f*3))}else _.position.y=e*.44+E,m.visible=!0,m.scale.setScalar(e*.46)}return{group:t,mesh:_,mat:g,tex:o,shadow:m,count:i,baseSize:e,setFrame(y){l=((y|0)%i+i)%i,d()},setRow(y){const E=Math.max(0,Math.min(s-1,y|0));E!==a&&(a=E,d())},setFlipX(y){const E=y?-1:1;E!==c&&(c=E,d())},setFacing(y){const E=y<-.05?-1:y>.05?1:c;E!==c&&(c=E,d())},setSubmerge(y){const E=Math.max(0,Math.min(.75,Number(y)||0));Math.abs(E-f)>5e-4&&(f=E,d(),p())},getSpriteState(){return{row:a,frame:l,flipX:c<0,submerge:f}},setFlash(y,E=16777215){y?(g.color.setHex(E),g.color.multiplyScalar(2.4)):g.color.setHex(16777215)},setHop(y,E=.14){u=y,h=E,p()},dispose(){o.dispose(),g.dispose()}}}function nl(n,e="#ff006e",t="#ffffff"){const i=document.createElement("canvas");i.width=96,i.height=36;const s=i.getContext("2d");s.fillStyle="#140e1c",s.fillRect(2,2,92,32),s.fillStyle=e,s.fillRect(5,5,86,26),s.fillStyle=t,s.font="bold 20px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(n,48,19);const r=new to(i);r.magFilter=Tt,r.colorSpace=Ct;const o=new ze({map:r,transparent:!0,depthTest:!1}),a=new de(new li(1.45,.54),o);return a.rotation.x=-.52,a.renderOrder=20,a}const Ft=[{id:"soaker",key:"1",name:"水枪 Super Soaker",shortName:"水枪",icon:"🔫",color:"#00e5ff",infinite:!0,startAmmo:999,maxAmmo:999,ammoPickup:0,cooldown:.14,damage:18,speed:26,range:19,count:1,spreadDeg:3,knockback:3.2,kind:"bolt",desc:"无限连发直线水柱"},{id:"soda",key:"2",name:"摇晃汽水罐 Soda Can",shortName:"汽水罐",icon:"🥫",color:"#ff3b5c",infinite:!1,startAmmo:24,maxAmmo:60,ammoPickup:14,cooldown:.52,damage:64,speed:20.5,range:16,aoeRadius:4.8,breaksHedge:!0,knockback:9,kind:"lob",desc:"直线投掷·碰敌即爆AOE·破树篱"},{id:"banana",key:"3",name:"回旋香蕉 Boomerang",shortName:"香蕉",icon:"🍌",color:"#ffe135",infinite:!1,startAmmo:28,maxAmmo:70,ammoPickup:16,cooldown:.36,damage:34,speed:21,range:15,stun:.85,knockback:4.5,kind:"boomerang",desc:"曲线回旋穿透·滑倒眩晕"},{id:"bat",key:"4",name:"木质棒球棍 Bat",shortName:"棒球棍",icon:"🏏",color:"#ff9f1c",infinite:!1,startAmmo:45,maxAmmo:99,ammoPickup:22,cooldown:.34,damage:56,range:3.8,arcDeg:130,stun:1.1,knockback:14.5,deflects:!0,kind:"melee",desc:"130°重击击飞·反弹敌弹"},{id:"vacuum",key:"5",name:"强力吸尘器 Vacuum",shortName:"吸尘器",icon:"🌪️",color:"#c084fc",infinite:!1,startAmmo:80,maxAmmo:160,ammoPickup:45,cooldown:.1,damage:15,smallBonus:2.6,range:8.8,arcDeg:52,pullForce:15.5,kind:"suction",desc:"52°强力吸风·绞杀小怪"},{id:"frisbee",key:"6",name:"三连发飞盘 Frisbee",shortName:"三连飞盘",icon:"🥏",color:"#39ff14",infinite:!1,startAmmo:30,maxAmmo:75,ammoPickup:18,cooldown:.34,damage:26,speed:23,range:24,count:3,spreadDeg:34,bounces:3,knockback:3.5,kind:"ricochet",desc:"3发34°扇形·碰墙3次反弹"},{id:"candle",key:"7",name:"罗马焰火筒 Candle",shortName:"罗马焰火",icon:"🎇",color:"#ff6d00",infinite:!1,startAmmo:22,maxAmmo:60,ammoPickup:14,cooldown:.44,damage:24,burnDamage:16,speed:20,range:14.5,count:5,spreadDeg:48,knockback:4,kind:"fireburst",desc:"5发48°火焰散射·灼烧"},{id:"mower",key:"8",name:"割草机飞刃 Mower",shortName:"割草飞刃",icon:"⚙️",color:"#94a3b8",infinite:!1,startAmmo:16,maxAmmo:45,ammoPickup:10,cooldown:.56,damage:62,speed:17.5,range:22,radius:1.15,breaksHedge:!0,pierce:!0,knockback:7.5,kind:"blade",desc:"宽幅穿透钢刃·粉碎树篱"},{id:"toaster",key:"9",name:"烤面包机炮 Toaster",shortName:"吐司双炮",icon:"🍞",color:"#f59e0b",infinite:!1,startAmmo:32,maxAmmo:80,ammoPickup:18,cooldown:.3,damage:44,speed:30,range:21,count:2,parallelGap:.62,knockback:6.5,kind:"dual_parallel",desc:"双发平行高速焦脆吐司"},{id:"boombox",key:"0",name:"大收录机 Boombox",shortName:"大收录机",icon:"📻",color:"#ff0099",infinite:!1,startAmmo:12,maxAmmo:30,ammoPickup:7,cooldown:.78,damage:88,radius:7.6,stun:1.2,knockback:16,kind:"radial",desc:"360°全屏低音震荡波"}],bx=Object.fromEntries(Ft.map(n=>[n.id,n])),au={lawn_zombie:{name:"草坪僵尸",hp:42,speed:3.3,size:1.65,dmg:12,score:100,ai:"shamble"},punk_zombie:{name:"朋克僵尸",hp:38,speed:5.5,size:1.65,dmg:14,score:140,ai:"rush"},mud_crawler:{name:"泥地爬行尸",hp:30,speed:4.9,size:1.35,dmg:10,score:120,ai:"rush",small:!0},killer_doll:{name:"红发鬼娃娃",hp:34,speed:6.2,size:1.25,dmg:15,score:180,ai:"lunge",small:!0},chainsaw_maniac:{name:"电锯狂魔",hp:165,speed:4,size:2.15,dmg:24,score:380,ai:"chainsaw",breaksHedge:!0},killer_clown:{name:"小丑炸弹客",hp:62,speed:3.6,size:1.75,dmg:14,score:220,ai:"lobber",projCol:16708551,fireRate:2.3},pumpkin_head:{name:"无头南瓜人",hp:78,speed:3.8,size:1.85,dmg:16,score:250,ai:"lobber",projCol:16739584,fireRate:2},giant_ant:{name:"巨型红蚁",hp:28,speed:5.8,size:1.3,dmg:10,score:110,ai:"rush",small:!0},gill_man:{name:"黑湖鱼人",hp:82,speed:4.3,size:1.9,dmg:16,score:260,ai:"shooter",projCol:62932,fireRate:1.9},swamp_blob:{name:"沼泽黏液怪",hp:65,speed:3.1,size:1.75,dmg:14,score:200,ai:"splitter",splitsInto:"swamp_blob_mini"},swamp_blob_mini:{name:"小黏液怪",hp:24,speed:4.8,size:1.15,dmg:9,score:75,ai:"rush",small:!0},venus_flytrap:{name:"食人魔花",hp:92,speed:0,size:1.95,dmg:18,score:240,ai:"turret",projCol:8449433,fireRate:1.7},skeleton_pirate:{name:"海盗骷髅",hp:58,speed:4.4,size:1.7,dmg:15,score:210,ai:"shooter",projCol:16317180,fireRate:2.1},toxic_frog:{name:"剧毒巨蛙",hp:64,speed:4.6,size:1.65,dmg:16,score:230,ai:"leaper"},swamp_ghoul:{name:"提灯沼泽鬼",hp:70,speed:3.9,size:1.75,dmg:15,score:220,ai:"shamble"},dracula_vamp:{name:"德古拉伯爵",hp:145,speed:4.4,size:2,dmg:20,score:420,ai:"teleport",projCol:16711765,fireRate:1.65},vamp_bat:{name:"吸血魔蝠",hp:24,speed:6.8,size:1.25,dmg:10,score:110,ai:"rush",small:!0,flying:!0},frankenstein:{name:"科学怪人",hp:210,speed:3,size:2.35,dmg:26,score:460,ai:"stomp"},werewolf:{name:"嗜血狼人",hp:98,speed:6.1,size:1.95,dmg:20,score:310,ai:"lunge"},haunted_armor:{name:"幽灵盔甲",hp:135,speed:3.5,size:2,dmg:19,score:320,ai:"shield",projCol:12616956,fireRate:2.2},mad_scientist:{name:"疯狂科学家",hp:68,speed:4.1,size:1.75,dmg:15,score:240,ai:"lobber",projCol:3800852,fireRate:1.95},bedsheet_ghost:{name:"穿墙白床单鬼",hp:52,speed:4.2,size:1.7,dmg:14,score:230,ai:"ghost",flying:!0},mummy:{name:"诅咒木乃伊",hp:120,speed:3.1,size:1.9,dmg:18,score:280,ai:"mummy"},anubis_guard:{name:"阿努比斯卫士",hp:125,speed:4.2,size:2.05,dmg:18,score:350,ai:"twinbeam",projCol:62932,fireRate:1.85},giant_scorpion:{name:"沙漠巨蝎",hp:74,speed:5.2,size:1.7,dmg:16,score:250,ai:"flank",projCol:4906624,fireRate:2.1},scarab_beetle:{name:"圣甲虫战车",hp:80,speed:5.8,size:1.5,dmg:16,score:240,ai:"charger"},pharaoh_mage:{name:"法老咒术师",hp:135,speed:3.6,size:2,dmg:20,score:390,ai:"shooter",projCol:16436245,fireRate:1.5,burst:3},martian_grunt:{name:"火星射线兵",hp:72,speed:4.7,size:1.75,dmg:16,score:260,ai:"shooter",projCol:16711833,fireRate:1.65},ufo_saucer:{name:"飞碟巡逻舰",hp:115,speed:5.4,size:2.05,dmg:18,score:360,ai:"strafe",projCol:62932,fireRate:1.4,flying:!0},brain_bot:{name:"缸中大脑机甲",hp:96,speed:4.3,size:1.85,dmg:18,score:330,ai:"homing",projCol:16020150,fireRate:2},martian_overlord:{name:"火星母舰霸主 (BOSS)",hp:1150,speed:3.6,size:3.6,dmg:24,score:3e3,ai:"boss",projCol:16711833,fireRate:1.25,boss:!0,flying:!0}},il=[{id:"bbq_dad",name:"烤肉老爸 BBQ Dad",bonus:500},{id:"cheerleader",name:"啦啦队长 Cheerleader",bonus:550},{id:"tricycle_baby",name:"三轮车宝宝 Trike Baby",bonus:700},{id:"granny",name:"日光浴奶奶 Granny",bonus:600},{id:"nerd_kid",name:"漫画书呆子 Nerd Kid",bonus:500},{id:"dog_walker",name:"遛狗邻居 Dog Walker",bonus:550},{id:"mailman",name:"邮递员 Mailman",bonus:500},{id:"lifeguard",name:"泳池救生员 Lifeguard",bonus:600},{id:"pizza_guy",name:"披萨小哥 Pizza Guy",bonus:650},{id:"tourist",name:"夏威夷游客 Tourist",bonus:600}],it=46;function Ee(n,e,t,i,s="wall",r=!1,o=null){return{x:n,z:e,w:t,d:i,style:s,destructible:r,gateColor:o}}function I(n,e,t,i=0,s=1){return{x:n,z:e,kind:t,rotY:i,scale:s}}const vn=[{id:0,code:"TAPE 01",title:"鬼影郊区 · SUBURBAN NIGHTMARE",subtitle:"午夜草坪大逃亡 · 拯救10位邻居",biome:"suburb",skyColor:1713732,fogColor:2109778,sunColor:16773332,ambientColor:8099528,groundPrimary:"#4ea844",groundRoad:"#434a59",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["lawn_zombie","punk_zombie","mud_crawler","killer_doll","chainsaw_maniac","killer_clown","pumpkin_head","giant_ant"],waveInterval:6.2,maxActiveEnemies:26,roads:[{x:0,z:0,w:8.4,d:88},{x:0,z:10,w:86,d:10},{x:0,z:-18,w:86,d:10}],waterZones:[{x:26,z:-32,w:14,d:10,color:54527,toxic:!1,label:"pool"}],walls:[Ee(-26,26,16,2.2,"fence"),Ee(-36,19,2.2,14,"fence"),Ee(-16,20,2.2,10,"hedge",!0),Ee(-26,36,12,2.4,"hedge",!0),Ee(26,26,16,2.2,"house_wall"),Ee(36,19,2.2,14,"fence"),Ee(16,28,2.2,10,"gate",!1,"gold"),Ee(-26,-4,18,2.4,"hedge",!0),Ee(-14,-10,2.4,12,"hedge",!0),Ee(-32,-28,16,2.2,"house_wall"),Ee(-18,-32,2.2,12,"gate",!1,"cyan"),Ee(14,-4,16,2.2,"fence"),Ee(38,-28,2.4,16,"hedge",!0),Ee(22,-4,2.4,10,"hedge",!0),Ee(-9,26,2.2,8,"hedge",!0),Ee(9,-6,2.2,8,"hedge",!0)],props:[I(-10.2,33,"suburb_house",0,1.15),I(10.2,33,"suburb_house_mint",Math.PI,1.15),I(-7.8,24,"station_wagon",Math.PI*.5,1.08),I(7.8,26,"station_wagon_red",-Math.PI*.5,1.08),I(-5.6,31,"street_lamp"),I(5.6,31,"street_lamp"),I(-5.6,20,"street_lamp"),I(5.6,20,"street_lamp"),I(-7.5,36.5,"mailbox"),I(7.5,36.5,"fire_hydrant"),I(-10.5,29,"jack_o_lantern"),I(10.5,29.5,"jack_o_lantern"),I(-11.5,20,"suburb_house_coral",0,1.12),I(-9.2,14,"suburb_tree",0,1.15),I(11.5,20,"suburb_house",Math.PI,1.12),I(9.2,14,"suburb_tree",1.2,1.15),I(-9.5,39,"lawn_flamingo"),I(9.5,39,"lawn_flamingo"),I(-11,17,"bbq_grill"),I(11,17,"wood_crate"),I(-28,30,"suburb_house_coral",0,1.1),I(28,30,"suburb_house",Math.PI,1.1),I(-28,17,"suburb_tree",.4,1.15),I(28,17,"station_wagon_green",0,1),I(-22,34,"bbq_grill"),I(22,34,"umbrella_chair"),I(-19,25,"jack_o_lantern"),I(19,25,"mailbox"),I(-38,28,"suburb_tree",1.1,1.1),I(38,28,"suburb_tree",2,1.1),I(-26,-2,"suburb_house_mint",0,1.12),I(26,-2,"suburb_house_coral",Math.PI,1.12),I(-12,2,"station_wagon_red",0,1),I(12,2,"station_wagon",Math.PI,1),I(-7.2,3,"street_lamp"),I(7.2,3,"street_lamp"),I(-7.2,-10,"street_lamp"),I(7.2,-10,"street_lamp"),I(-7.2,-26,"street_lamp"),I(7.2,-26,"street_lamp"),I(-16,-6,"suburb_tree",.6,1.1),I(16,-6,"suburb_tree",1.9,1.1),I(-36,-4,"suburb_house",Math.PI*.5,1.05),I(36,-4,"suburb_house_mint",-Math.PI*.5,1.05),I(18,-32,"umbrella_chair",.3),I(35,-32,"umbrella_chair",-.5),I(26,-24,"bbq_grill"),I(20,-25,"lawn_flamingo"),I(32,-25,"lawn_flamingo"),I(-26,-32,"suburb_house_coral",0,1.12),I(-16,-30,"station_wagon_green",Math.PI*.5),I(-35,-28,"suburb_tree",.8,1.15),I(-12,-32,"jack_o_lantern"),I(12,-32,"jack_o_lantern"),I(-8.5,-36,"fire_hydrant"),I(8.5,-36,"mailbox"),I(-18,-14,"wood_crate"),I(18,-14,"wood_crate")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:-32,z:10},{type:"tricycle_baby",x:18,z:10},{type:"granny",x:26,z:-24},{type:"nerd_kid",x:-26,z:-10},{type:"dog_walker",x:34,z:34},{type:"mailman",x:9,z:25},{type:"lifeguard",x:26,z:-39},{type:"pizza_guy",x:-34,z:-38},{type:"tourist",x:36,z:-12}],pickups:[{kind:"key_gold",x:-34,z:34},{kind:"key_cyan",x:34,z:10},{kind:"weapon_box",weaponId:"soda",x:-10,z:24},{kind:"weapon_box",weaponId:"bat",x:12,z:20},{kind:"weapon_box",weaponId:"frisbee",x:-24,z:0},{kind:"weapon_box",weaponId:"mower",x:28,z:32},{kind:"weapon_box",weaponId:"boombox",x:-28,z:-34},{kind:"medkit",x:0,z:2},{kind:"medkit",x:-36,z:-20},{kind:"medkit",x:36,z:-24},{kind:"ammo",x:-16,z:32},{kind:"ammo",x:24,z:20},{kind:"ammo",x:-16,z:-24},{kind:"ammo",x:16,z:-32}]},{id:1,code:"TAPE 02",title:"鱼人沼泽 · GILL-MAN'S BAYOU",subtitle:"酸绿毒水与木栈道迷宫",biome:"swamp",skyColor:861728,fogColor:1258281,sunColor:12779422,ambientColor:5217658,groundPrimary:"#3c5a32",groundRoad:"#7a5430",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["gill_man","swamp_blob","venus_flytrap","skeleton_pirate","toxic_frog","swamp_ghoul","lawn_zombie","giant_ant"],waveInterval:5.8,maxActiveEnemies:28,roads:[{x:0,z:0,w:10,d:86},{x:0,z:22,w:80,d:8},{x:0,z:-4,w:80,d:8},{x:0,z:-28,w:80,d:8},{x:-30,z:0,w:8,d:68},{x:30,z:0,w:8,d:68}],waterZones:[{x:-15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:-15,z:-16,w:16,d:14,color:4652859,toxic:!0},{x:15,z:-16,w:16,d:14,color:4652859,toxic:!0}],walls:[Ee(-36,32,12,2.2,"wood_rail"),Ee(36,32,12,2.2,"wood_rail"),Ee(-30,14,2.2,10,"hedge",!0),Ee(30,14,2.2,10,"gate",!1,"gold"),Ee(-30,-16,2.2,10,"gate",!1,"cyan"),Ee(30,-16,2.2,10,"hedge",!0),Ee(-16,32,10,2.2,"hedge",!0),Ee(16,32,10,2.2,"hedge",!0),Ee(-14,-36,12,2.2,"wood_rail"),Ee(14,-36,12,2.2,"wood_rail")],props:[I(-10.2,32,"swamp_shack",.15,1.12),I(10,31,"cypress_tree",0,1.22),I(-9.2,21,"cypress_tree",1.1,1.2),I(10.2,20,"swamp_shack",-Math.PI*.85,1.12),I(-6.2,33,"lantern_post"),I(6.2,33,"lantern_post"),I(-6.2,23,"lantern_post"),I(6.2,23,"lantern_post"),I(-8.5,37,"toxic_barrel"),I(8.5,36.5,"wood_crate"),I(-9.5,27,"sunken_boat",.4),I(9.5,27,"toxic_barrel"),I(-14,15,"cypress_tree",2,1.1),I(14,15,"cypress_tree",.7,1.15),I(-28,30,"cypress_tree",.5,1.2),I(28,30,"cypress_tree",1.7,1.2),I(-34,18,"swamp_shack",Math.PI*.4,1.05),I(34,18,"swamp_shack",-Math.PI*.4,1.05),I(-22,24,"sunken_boat",-.3),I(22,24,"sunken_boat",.6),I(-20,12,"toxic_barrel"),I(20,12,"toxic_barrel"),I(-36,6,"cypress_tree",1.2,1.15),I(36,6,"cypress_tree",2.4,1.15),I(-6.2,8,"lantern_post"),I(6.2,8,"lantern_post"),I(-6.2,-6,"lantern_post"),I(6.2,-6,"lantern_post"),I(-6.2,-22,"lantern_post"),I(6.2,-22,"lantern_post"),I(-15,-2,"cypress_tree",.9,1.2),I(15,-2,"cypress_tree",2.2,1.2),I(-28,-8,"swamp_shack",.2,1.08),I(28,-8,"swamp_shack",-.2,1.08),I(-18,-16,"sunken_boat",.2),I(18,-16,"sunken_boat",-.5),I(-11,-14,"toxic_barrel"),I(11,-14,"toxic_barrel"),I(-34,-24,"cypress_tree",1.4,1.2),I(34,-24,"cypress_tree",.3,1.2),I(-20,-30,"cypress_tree",2.1,1.15),I(20,-30,"cypress_tree",.8,1.15),I(-11,-34,"lantern_post"),I(11,-34,"lantern_post"),I(-14,-36,"wood_crate"),I(14,-36,"toxic_barrel"),I(-30,-36,"swamp_shack",0,1),I(30,-36,"swamp_shack",Math.PI,1)],hostages:[{type:"bbq_dad",x:-9,z:28},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-30,z:22},{type:"granny",x:30,z:22},{type:"nerd_kid",x:-38,z:-4},{type:"dog_walker",x:38,z:-4},{type:"mailman",x:0,z:-4},{type:"lifeguard",x:-34,z:-28},{type:"pizza_guy",x:34,z:-28},{type:"tourist",x:0,z:-28}],pickups:[{kind:"key_gold",x:-38,z:10},{kind:"key_cyan",x:38,z:-16},{kind:"weapon_box",weaponId:"vacuum",x:-8,z:22},{kind:"weapon_box",weaponId:"banana",x:12,z:22},{kind:"weapon_box",weaponId:"candle",x:-30,z:-4},{kind:"weapon_box",weaponId:"toaster",x:30,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-18},{kind:"medkit",x:-20,z:22},{kind:"medkit",x:20,z:-4},{kind:"medkit",x:-20,z:-28},{kind:"ammo",x:0,z:14},{kind:"ammo",x:-30,z:8},{kind:"ammo",x:30,z:-28}]},{id:2,code:"TAPE 03",title:"德古拉古堡 · DRACULA'S CASTLE",subtitle:"红毯大殿·吸血鬼与科学怪人之夜",biome:"castle",skyColor:1445158,fogColor:2101816,sunColor:14202110,ambientColor:8149160,groundPrimary:"#363147",groundRoad:"#8f1d38",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["dracula_vamp","vamp_bat","frankenstein","werewolf","haunted_armor","mad_scientist","bedsheet_ghost","chainsaw_maniac"],waveInterval:5.5,maxActiveEnemies:30,roads:[{x:0,z:0,w:11,d:86},{x:0,z:16,w:82,d:9},{x:0,z:-14,w:82,d:9}],waterZones:[],walls:[Ee(-14,24,2.4,12,"castle_wall"),Ee(14,24,2.4,12,"castle_wall"),Ee(-28,28,16,2.4,"castle_wall"),Ee(28,28,16,2.4,"castle_wall"),Ee(-14,0,2.4,16,"castle_wall"),Ee(14,0,2.4,16,"castle_wall"),Ee(-28,2,16,2.4,"hedge",!0),Ee(28,2,16,2.4,"gate",!1,"gold"),Ee(-28,-26,16,2.4,"gate",!1,"cyan"),Ee(28,-26,16,2.4,"castle_wall"),Ee(-14,-28,2.4,12,"castle_wall"),Ee(14,-28,2.4,12,"castle_wall")],props:[I(-9.5,32,"gothic_arch",Math.PI*.5,1.16),I(9.5,32,"gothic_arch",-Math.PI*.5,1.16),I(-7.2,34,"candelabra",0,1.1),I(7.2,34,"candelabra",0,1.1),I(-7.2,24,"candelabra",0,1.1),I(7.2,24,"candelabra",0,1.1),I(-9.8,24,"bookshelf",Math.PI*.5,1.15),I(9.8,24,"bookshelf",-Math.PI*.5,1.15),I(-9.5,18,"coffin",.25,1.05),I(9.5,18,"alchemy_table",-.2,1.05),I(-12,38,"coffin",0,1),I(12,38,"alchemy_table",0,1),I(-26,30,"bookshelf",0,1.1),I(-34,30,"bookshelf",0,1.1),I(-28,22,"candelabra"),I(26,30,"coffin",.3,1.1),I(34,30,"coffin",-.2,1.1),I(28,22,"candelabra"),I(-22,10,"gothic_arch",0,1.1),I(22,10,"gothic_arch",0,1.1),I(-36,12,"alchemy_table",Math.PI*.5),I(36,12,"alchemy_table",-Math.PI*.5),I(-7.2,12,"candelabra",0,1.1),I(7.2,12,"candelabra",0,1.1),I(-7.2,0,"candelabra",0,1.1),I(7.2,0,"candelabra",0,1.1),I(-7.2,-14,"candelabra",0,1.1),I(7.2,-14,"candelabra",0,1.1),I(-12,4,"gothic_arch",Math.PI*.5,1.08),I(12,4,"gothic_arch",-Math.PI*.5,1.08),I(-12,-10,"gothic_arch",Math.PI*.5,1.08),I(12,-10,"gothic_arch",-Math.PI*.5,1.08),I(-26,-4,"bookshelf",0,1.1),I(26,-4,"coffin",0,1.1),I(-36,-10,"candelabra"),I(36,-10,"candelabra"),I(-24,-26,"gothic_arch",0,1.1),I(24,-26,"gothic_arch",0,1.1),I(-16,-24,"alchemy_table"),I(16,-24,"alchemy_table"),I(-32,-32,"coffin",.4),I(32,-32,"coffin",-.4),I(-10,-32,"candelabra",0,1.15),I(10,-32,"candelabra",0,1.15),I(-15,-36,"bookshelf",0),I(15,-36,"bookshelf",0)],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:25},{type:"tricycle_baby",x:-28,z:16},{type:"granny",x:28,z:16},{type:"nerd_kid",x:-34,z:-4},{type:"dog_walker",x:34,z:-4},{type:"mailman",x:0,z:2},{type:"lifeguard",x:-34,z:-36},{type:"pizza_guy",x:34,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:8},{kind:"key_cyan",x:36,z:-8},{kind:"weapon_box",weaponId:"frisbee",x:-8,z:22},{kind:"weapon_box",weaponId:"candle",x:8,z:22},{kind:"weapon_box",weaponId:"bat",x:-24,z:-4},{kind:"weapon_box",weaponId:"toaster",x:24,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-14},{kind:"medkit",x:-20,z:28},{kind:"medkit",x:20,z:28},{kind:"medkit",x:0,z:-10},{kind:"ammo",x:-34,z:16},{kind:"ammo",x:34,z:16},{kind:"ammo",x:-24,z:-34}]},{id:3,code:"TAPE 04",title:"木乃伊金字塔 · CURSE OF THE PYRAMID",subtitle:"黄金砂岩迷宫·圣甲虫与法老诅咒",biome:"pyramid",skyColor:2824978,fogColor:3876376,sunColor:16765312,ambientColor:13211227,groundPrimary:"#c9974c",groundRoad:"#e3ba76",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["mummy","anubis_guard","giant_scorpion","scarab_beetle","pharaoh_mage","skeleton_pirate","bedsheet_ghost","killer_doll"],waveInterval:5.2,maxActiveEnemies:32,roads:[{x:0,z:0,w:10,d:86},{x:0,z:24,w:80,d:8},{x:0,z:0,w:80,d:8},{x:0,z:-24,w:80,d:8}],waterZones:[],walls:[Ee(-16,12,16,2.6,"sandstone"),Ee(16,12,16,2.6,"sandstone"),Ee(-16,-12,16,2.6,"sandstone"),Ee(16,-12,16,2.6,"sandstone"),Ee(-32,12,2.6,14,"hedge",!0),Ee(32,12,2.6,14,"gate",!1,"gold"),Ee(-32,-12,2.6,14,"gate",!1,"cyan"),Ee(32,-12,2.6,14,"hedge",!0),Ee(-22,34,14,2.6,"sandstone"),Ee(22,34,14,2.6,"sandstone"),Ee(-22,-34,14,2.6,"sandstone"),Ee(22,-34,14,2.6,"sandstone")],props:[I(-9.2,32,"anubis_statue",Math.PI*.5,1.22),I(9.2,32,"anubis_statue",-Math.PI*.5,1.22),I(-7.2,35,"fire_brazier",0,1.1),I(7.2,35,"fire_brazier",0,1.1),I(-7.2,23,"fire_brazier",0,1.1),I(7.2,23,"fire_brazier",0,1.1),I(-9.8,22,"obelisk",0,1.18),I(9.8,22,"obelisk",0,1.18),I(-9.5,17,"treasure_chest",.4,1.05),I(9.5,17,"sarcophagus",-.2,1.05),I(0,26,"scarab_plate",0,1.05),I(-11,39,"treasure_chest",.2),I(11,39,"treasure_chest",-.3),I(-28,30,"sarcophagus",0,1.1),I(28,30,"sarcophagus",0,1.1),I(-22,24,"fire_brazier"),I(22,24,"fire_brazier"),I(-35,22,"anubis_statue",Math.PI*.5,1.1),I(35,22,"anubis_statue",-Math.PI*.5,1.1),I(-28,12,"scarab_plate"),I(28,12,"scarab_plate"),I(-36,4,"obelisk",0,1.1),I(36,4,"obelisk",0,1.1),I(-7.2,10,"fire_brazier",0,1.1),I(7.2,10,"fire_brazier",0,1.1),I(-7.2,-4,"fire_brazier",0,1.1),I(7.2,-4,"fire_brazier",0,1.1),I(-7.2,-18,"fire_brazier",0,1.1),I(7.2,-18,"fire_brazier",0,1.1),I(-12,2,"anubis_statue",Math.PI*.5,1.1),I(12,2,"anubis_statue",-Math.PI*.5,1.1),I(0,-10,"scarab_plate",0,1.1),I(-24,-8,"treasure_chest",.3),I(24,-8,"treasure_chest",-.4),I(-34,-14,"sarcophagus",Math.PI*.5),I(34,-14,"sarcophagus",Math.PI*.5),I(-16,-26,"obelisk",0,1.12),I(16,-26,"obelisk",0,1.12),I(-28,-28,"anubis_statue",0,1.15),I(28,-28,"anubis_statue",0,1.15),I(-10,-33,"fire_brazier",0,1.15),I(10,-33,"fire_brazier",0,1.15),I(-20,-35,"treasure_chest",.5),I(20,-35,"treasure_chest",-.5),I(-34,-34,"sarcophagus",0),I(34,-34,"sarcophagus",0)],hostages:[{type:"bbq_dad",x:-9,z:30},{type:"cheerleader",x:9,z:26},{type:"tricycle_baby",x:-36,z:12},{type:"granny",x:36,z:12},{type:"nerd_kid",x:-18,z:0},{type:"dog_walker",x:18,z:0},{type:"mailman",x:0,z:24},{type:"lifeguard",x:-36,z:-36},{type:"pizza_guy",x:36,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:0},{kind:"key_cyan",x:36,z:0},{kind:"weapon_box",weaponId:"mower",x:-10,z:24},{kind:"weapon_box",weaponId:"vacuum",x:10,z:24},{kind:"weapon_box",weaponId:"soda",x:-24,z:24},{kind:"weapon_box",weaponId:"toaster",x:24,z:-24},{kind:"weapon_box",weaponId:"boombox",x:0,z:0},{kind:"medkit",x:-16,z:24},{kind:"medkit",x:16,z:-24},{kind:"medkit",x:0,z:-8},{kind:"ammo",x:-24,z:-24},{kind:"ammo",x:24,z:24}]},{id:4,code:"TAPE 05",title:"51区露天影院 · AREA 51 FINALE",subtitle:"外星飞碟坠毁·最终火星霸主决战！",biome:"area51",skyColor:724772,fogColor:1317690,sunColor:8454122,ambientColor:6124216,groundPrimary:"#2a3045",groundRoad:"#1b2030",spawn:{x:0,z:37},portal:{x:0,z:-38},hasBoss:!0,bossSpawn:{x:0,z:-16},roster:["martian_grunt","ufo_saucer","brain_bot","mad_scientist","chainsaw_maniac","dracula_vamp","anubis_guard","frankenstein"],waveInterval:5,maxActiveEnemies:32,roads:[{x:0,z:0,w:14,d:86},{x:0,z:16,w:84,d:10},{x:0,z:-16,w:84,d:16}],waterZones:[],walls:[Ee(-24,28,16,2.4,"lab_wall"),Ee(24,28,16,2.4,"lab_wall"),Ee(-34,10,2.4,14,"gate",!1,"gold"),Ee(34,10,2.4,14,"gate",!1,"cyan"),Ee(-22,4,14,2.4,"hedge",!0),Ee(22,4,14,2.4,"hedge",!0),Ee(-34,-28,12,2.4,"lab_wall"),Ee(34,-28,12,2.4,"lab_wall")],props:[I(-9.4,32,"retro_car",.15,1.12),I(9.4,32,"retro_car_cyan",-.15,1.12),I(-9.6,22,"crashed_ufo",.25,.92),I(9.6,22,"retro_car_yellow",-.1,1.12),I(-7.5,35,"tesla_coil",0,1),I(7.5,35,"tesla_coil",0,1),I(-7.5,25,"hazard_barrier",0,1),I(7.5,25,"hazard_barrier",0,1),I(-13,39,"snack_booth",.2,1),I(13,39,"snack_booth",-.2,1),I(-9,14,"tesla_coil",0,1.15),I(9,14,"tesla_coil",0,1.15),I(-26,28,"crashed_ufo",.4,1.05),I(26,28,"crashed_ufo",-.4,1.05),I(-28,16,"retro_car_cyan",0,1.05),I(-20,16,"retro_car_yellow",0,1.05),I(20,16,"retro_car",0,1.05),I(28,16,"retro_car_cyan",0,1.05),I(-36,24,"tesla_coil"),I(36,24,"tesla_coil"),I(-26,-2,"drive_in_screen",.2,1.05),I(26,-2,"drive_in_screen",-.2,1.05),I(-10,2,"hazard_barrier"),I(10,2,"hazard_barrier"),I(-16,-10,"retro_car_yellow",Math.PI*.1),I(16,-10,"retro_car",-Math.PI*.1),I(-34,-14,"tesla_coil",0,1.1),I(34,-14,"tesla_coil",0,1.1),I(0,-26,"drive_in_screen",0,1.18),I(-18,-26,"crashed_ufo",.2,1.05),I(18,-26,"crashed_ufo",-.3,1.05),I(-10,-34,"tesla_coil",0,1.12),I(10,-34,"tesla_coil",0,1.12),I(-28,-34,"snack_booth",0),I(28,-34,"snack_booth",0),I(-36,-26,"retro_car_cyan",.4),I(36,-26,"retro_car_yellow",-.4),I(-12,-18,"hazard_barrier"),I(12,-18,"hazard_barrier")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-38,z:16},{type:"granny",x:38,z:16},{type:"nerd_kid",x:-20,z:14},{type:"dog_walker",x:20,z:14},{type:"mailman",x:-38,z:-18},{type:"lifeguard",x:38,z:-18},{type:"pizza_guy",x:-26,z:-36},{type:"tourist",x:26,z:-36}],pickups:[{kind:"key_gold",x:-16,z:32},{kind:"key_cyan",x:16,z:32},{kind:"weapon_box",weaponId:"toaster",x:-10,z:26},{kind:"weapon_box",weaponId:"candle",x:10,z:26},{kind:"weapon_box",weaponId:"mower",x:-28,z:0},{kind:"weapon_box",weaponId:"frisbee",x:28,z:0},{kind:"weapon_box",weaponId:"boombox",x:0,z:4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-28},{kind:"medkit",x:-18,z:-16},{kind:"medkit",x:18,z:-16},{kind:"medkit",x:0,z:20},{kind:"ammo",x:-14,z:-2},{kind:"ammo",x:14,z:-2}]}],yn=0,mn=1,ae=2,le=3,so=new kn({vertexColors:!0}),ro=new Md({vertexColors:!0,specular:10132122,shininess:70}),oo=new ze({vertexColors:!0,toneMapped:!1}),Ex=[1,.8,.62,.44],wx=[{dir:[1,0,0],shade:.93,corners:[{p:[1,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[1,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[1,1,0],u1:[0,1,0],u2:[0,0,-1]},{p:[1,1,1],u1:[0,1,0],u2:[0,0,1]}]},{dir:[-1,0,0],shade:.81,corners:[{p:[0,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[0,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[0,1,1],u1:[0,1,0],u2:[0,0,1]},{p:[0,1,0],u1:[0,1,0],u2:[0,0,-1]}]},{dir:[0,1,0],shade:1.07,corners:[{p:[0,1,1],u1:[-1,0,0],u2:[0,0,1]},{p:[1,1,1],u1:[1,0,0],u2:[0,0,1]},{p:[1,1,0],u1:[1,0,0],u2:[0,0,-1]},{p:[0,1,0],u1:[-1,0,0],u2:[0,0,-1]}]},{dir:[0,-1,0],shade:.56,corners:[{p:[0,0,0],u1:[-1,0,0],u2:[0,0,-1]},{p:[1,0,0],u1:[1,0,0],u2:[0,0,-1]},{p:[1,0,1],u1:[1,0,0],u2:[0,0,1]},{p:[0,0,1],u1:[-1,0,0],u2:[0,0,1]}]},{dir:[0,0,1],shade:.96,corners:[{p:[0,0,1],u1:[-1,0,0],u2:[0,-1,0]},{p:[1,0,1],u1:[1,0,0],u2:[0,-1,0]},{p:[1,1,1],u1:[1,0,0],u2:[0,1,0]},{p:[0,1,1],u1:[-1,0,0],u2:[0,1,0]}]},{dir:[0,0,-1],shade:.75,corners:[{p:[1,0,0],u1:[1,0,0],u2:[0,-1,0]},{p:[0,0,0],u1:[-1,0,0],u2:[0,-1,0]},{p:[0,1,0],u1:[-1,0,0],u2:[0,1,0]},{p:[1,1,0],u1:[1,0,0],u2:[0,1,0]}]}];function $o(n,e,t,i=0){let s=n*374761393+e*668265263+t*2147483647+i*1597334677|0;return s=(s^s>>>13)*1274126177,s=s^s>>>16,(s>>>0)/4294967295}class Pe{constructor(e,t,i,s=.08){this.nx=e|0,this.ny=t|0,this.nz=i|0,this.voxelSize=s,this.strideY=this.nx,this.strideZ=this.nx*this.ny;const r=this.nx*this.ny*this.nz;this.colors=new Uint32Array(r),this.mats=new Uint8Array(r)}_idx(e,t,i){return e+t*this.strideY+i*this.strideZ}inBounds(e,t,i){return e>=0&&e<this.nx&&t>=0&&t<this.ny&&i>=0&&i<this.nz}set(e,t,i,s,r=mn){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const o=e+t*this.strideY+i*this.strideZ;this.colors[o]=s>>>0,this.mats[o]=r}fillSphere(e,t,i,s,r,o=mn){const a=s*s,l=Math.floor(e-s),c=Math.ceil(e+s),f=Math.floor(t-s),u=Math.ceil(t+s),h=Math.floor(i-s),d=Math.ceil(i+s);for(let g=h;g<=d;g++)for(let _=f;_<=u;_++)for(let m=l;m<=c;m++){const p=m-e,y=_-t,E=g-i;p*p+y*y+E*E<=a&&this.set(m,_,g,r,o)}}fillCylinderY(e,t,i,s,r,o,a=mn){const l=i*i,c=Math.floor(e-i),f=Math.ceil(e+i),u=Math.floor(t-i),h=Math.ceil(t+i),d=Math.round(Math.min(s,r)),g=Math.round(Math.max(s,r));for(let _=u;_<=h;_++)for(let m=c;m<=f;m++){const p=m-e,y=_-t;if(p*p+y*y<=l)for(let E=d;E<=g;E++)this.set(m,E,_,o,a)}}clear(e,t,i){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const s=e+t*this.strideY+i*this.strideZ;this.mats[s]=yn}getMat(e,t,i){return e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz?yn:this.mats[e+t*this.strideY+i*this.strideZ]}fillBox(e,t,i,s,r,o,a,l=mn){const c=Math.max(0,Math.floor(Math.min(e,s))),f=Math.min(this.nx-1,Math.floor(Math.max(e,s))),u=Math.max(0,Math.floor(Math.min(t,r))),h=Math.min(this.ny-1,Math.floor(Math.max(t,r))),d=Math.max(0,Math.floor(Math.min(i,o))),g=Math.min(this.nz-1,Math.floor(Math.max(i,o))),_=a>>>0;for(let m=d;m<=g;m++){const p=m*this.strideZ;for(let y=u;y<=h;y++){const E=p+y*this.strideY;for(let v=c;v<=f;v++)this.colors[E+v]=_,this.mats[E+v]=l}}}carveBox(e,t,i,s,r,o){const a=Math.max(0,Math.floor(Math.min(e,s))),l=Math.min(this.nx-1,Math.floor(Math.max(e,s))),c=Math.max(0,Math.floor(Math.min(t,r))),f=Math.min(this.ny-1,Math.floor(Math.max(t,r))),u=Math.max(0,Math.floor(Math.min(i,o))),h=Math.min(this.nz-1,Math.floor(Math.max(i,o)));for(let d=u;d<=h;d++){const g=d*this.strideZ;for(let _=c;_<=f;_++){const m=g+_*this.strideY;for(let p=a;p<=l;p++)this.mats[m+p]=yn}}}fillEllipsoid(e,t,i,s,r,o,a,l=mn){const c=Math.max(0,Math.floor(e-s)),f=Math.min(this.nx-1,Math.ceil(e+s)),u=Math.max(0,Math.floor(t-r)),h=Math.min(this.ny-1,Math.ceil(t+r)),d=Math.max(0,Math.floor(i-o)),g=Math.min(this.nz-1,Math.ceil(i+o)),_=1/Math.max(.001,s),m=1/Math.max(.001,r),p=1/Math.max(.001,o),y=a>>>0;for(let E=d;E<=g;E++){const v=(E-i)*p,L=v*v,C=E*this.strideZ;for(let P=u;P<=h;P++){const U=(P-t)*m,T=U*U+L;if(T>1)continue;const b=C+P*this.strideY;for(let A=c;A<=f;A++){const M=(A-e)*_;M*M+T<=1&&(this.colors[b+A]=y,this.mats[b+A]=l)}}}}fillCylinder(e,t,i,s,r,o,a,l=mn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(0,Math.floor(e-r)),h=Math.min(this.nx-1,Math.ceil(e+r)),d=Math.max(0,Math.floor(s-o)),g=Math.min(this.nz-1,Math.ceil(s+o)),_=1/Math.max(.001,r),m=1/Math.max(.001,o),p=a>>>0;for(let y=d;y<=g;y++){const E=(y-s)*m,v=E*E;if(v>1)continue;const L=y*this.strideZ;for(let C=u;C<=h;C++){const P=(C-e)*_;if(P*P+v<=1)for(let U=c;U<=f;U++){const T=L+U*this.strideY+C;this.colors[T]=p,this.mats[T]=l}}}}fillCone(e,t,i,s,r,o,a,l=mn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(1,f-c),h=a>>>0;for(let d=c;d<=f;d++){const g=(d-c)/u,_=r+(o-r)*g;if(_<=.1)continue;const m=_*_,p=Math.max(0,Math.floor(e-_)),y=Math.min(this.nx-1,Math.ceil(e+_)),E=Math.max(0,Math.floor(s-_)),v=Math.min(this.nz-1,Math.ceil(s+_));for(let L=E;L<=v;L++){const C=L-s,P=L*this.strideZ+d*this.strideY;for(let U=p;U<=y;U++){const T=U-e;T*T+C*C<=m&&(this.colors[P+U]=h,this.mats[P+U]=l)}}}}fillLine(e,t,i,s,r,o,a,l,c=mn){const f=Math.hypot(s-e,r-t,o-i),u=Math.max(1,Math.ceil(f*2));for(let h=0;h<=u;h++){const d=h/u,g=e+(s-e)*d,_=t+(r-t)*d,m=i+(o-i)*d;a<=.6?this.set(g,_,m,l,c):this.fillEllipsoid(g,_,m,a,a,a,l,c)}}mirrorX(){const e=Math.floor(this.nx/2);for(let t=0;t<this.nz;t++){const i=t*this.strideZ;for(let s=0;s<this.ny;s++){const r=i+s*this.strideY;for(let o=0;o<e;o++){const a=this.nx-1-o;this.colors[r+a]=this.colors[r+o],this.mats[r+a]=this.mats[r+o]}}}}paintStrata(e,t=3,i=1.6,s=17){const r=e.length;for(let o=0;o<this.nz;o++){const a=o*this.strideZ;for(let l=0;l<this.ny;l++){const c=a+l*this.strideY;for(let f=0;f<this.nx;f++){const u=c+f;if(this.mats[u]!==mn)continue;const h=Math.sin(f*.24+s)*i+Math.cos(o*.29-s*.7)*i*.8,d=($o(f,l,o,s)-.5)*.65,_=(Math.floor((l+h+d)/t)%r+r)%r;this.colors[u]=e[_]>>>0}}}}bevelEdges(e=.75,t=99,i=1){const s=[];for(let r=0;r<this.nz;r++)for(let o=i;o<this.ny;o++)for(let a=0;a<this.nx;a++){if(this.getMat(a,o,r)===yn)continue;let l=0;this.getMat(a+1,o,r)||l++,this.getMat(a-1,o,r)||l++,this.getMat(a,o+1,r)||l++,this.getMat(a,o-1,r)||l++,this.getMat(a,o,r+1)||l++,this.getMat(a,o,r-1)||l++,l>=3&&$o(a,o,r,t)<e&&s.push(this._idx(a,o,r))}for(let r=0;r<s.length;r++)this.mats[s[r]]=yn}compileGeometries(e={}){const{pivot:t=[this.nx*.5,0,this.nz*.5],emissiveBoost:i=1.68,jitterAmp:s=.045,aoStrength:r=1}=e,o={[mn]:{pos:[],nrm:[],col:[],idx:[],v:0},[ae]:{pos:[],nrm:[],col:[],idx:[],v:0},[le]:{pos:[],nrm:[],col:[],idx:[],v:0}},a=this.voxelSize,l=t[0],c=t[1],f=t[2],u=new Ye,h=[1,1,1,1];for(let g=0;g<this.nz;g++){const _=g*this.strideZ;for(let m=0;m<this.ny;m++){const p=_+m*this.strideY;for(let y=0;y<this.nx;y++){const E=p+y,v=this.mats[E];if(v===yn)continue;const L=o[v],C=v===le;u.setHex(this.colors[E]);const P=u.r,U=u.g,T=u.b,b=C?1:1-s+$o(y,m,g,41)*s*2;for(let A=0;A<6;A++){const M=wx[A],D=M.dir[0],Y=M.dir[1],$=M.dir[2],W=y+D,j=m+Y,X=g+$;if(this.getMat(W,j,X)!==yn)continue;const ne=C?i:M.shade*b,se=M.corners;for(let Te=0;Te<4;Te++){const be=se[Te];let V=1;if(!C&&r>0){const ce=be.u1,te=be.u2,ve=this.getMat(W+ce[0],j+ce[1],X+ce[2])!==yn?1:0,ke=this.getMat(W+te[0],j+te[1],X+te[2])!==yn?1:0,Ae=this.getMat(W+ce[0]+te[0],j+ce[1]+te[1],X+ce[2]+te[2])!==yn?1:0,st=ve&&ke?3:ve+ke+Ae;V=1-(1-Ex[st])*r}h[Te]=V,L.pos.push((y+be.p[0]-l)*a,(m+be.p[1]-c)*a,(g+be.p[2]-f)*a),L.nrm.push(D,Y,$);const ee=ne*V;L.col.push(P*ee,U*ee,T*ee)}const re=L.v;h[0]+h[2]>h[1]+h[3]?L.idx.push(re,re+1,re+2,re,re+2,re+3):L.idx.push(re+1,re+2,re+3,re+1,re+3,re),L.v+=4}}}}const d=g=>{if(g.v===0)return null;const _=new Ht;return _.setAttribute("position",new ut(g.pos,3)),_.setAttribute("normal",new ut(g.nrm,3)),_.setAttribute("color",new ut(g.col,3)),_.setIndex(g.idx),_.computeBoundingSphere(),_};return{matte:d(o[mn]),metal:d(o[ae]),emissive:d(o[le])}}compileGroup(e={}){const t=this.compileGeometries(e);return Tx(t,e)}}function Tx(n,e={}){const{castShadow:t=!0,receiveShadow:i=!0}=e,s=new Ut;let r=null;if(n.matte){const o=new de(n.matte,so);o.castShadow=t,o.receiveShadow=i,s.add(o),r=o}if(n.metal){const o=new de(n.metal,ro);o.castShadow=t,o.receiveShadow=i,s.add(o),r||(r=o)}if(n.emissive){const o=new de(n.emissive,oo);o.castShadow=!1,o.receiveShadow=!1,s.add(o)}return s.userData.solidMesh=r,s}const jo=new Map,Zo=new Map;function Ke(n,e={}){const t=n.compileGeometries({centerXZ:!0,minYZero:!0,...e}),i=new Ut;if(t.matte){const s=new de(t.matte,so);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.metal){const s=new de(t.metal,ro);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.emissive){const s=new de(t.emissive,oo);i.add(s)}return i}function Ax(n,e){return jo.has(n)||jo.set(n,e()),jo.get(n).clone()}function Ko(n,e,t,i,s,r){const o=new Pe(30,26,24,.22);o.fillBox(1,0,2,28,1,21,6583435),o.fillBox(2,2,3,27,2,20,9741240);for(let l=3;l<=14;l++){const c=l%2===0?n:e;o.fillBox(2,l,3,27,l,20,c)}for(const[l,c]of[[2,3],[27,3],[2,20],[27,20]])o.fillBox(l,3,c,l,14,c,16777215);o.fillBox(8,0,21,18,1,23,7893356),o.fillBox(11,0,23,15,0,23,14078929),o.fillBox(8,2,23,8,8,23,16777215),o.fillBox(18,2,23,18,8,23,16777215),o.fillBox(8,4,21,10,4,23,16777215),o.fillBox(16,4,21,18,4,23,16777215);for(let l=7;l<=19;l++){const c=l%2===0?r:16777215;o.fillBox(l,9,21,l,9,22,c),o.fillBox(l,8,23,l,8,23,c)}o.fillBox(11,2,20,15,8,20,16777215),o.fillBox(12,2,20,14,7,20,r),o.set(14,5,21,16436245,ae),o.set(16,7,21,16769333,le),o.fillBox(20,2,20,26,8,20,14870768);for(let l=3;l<=7;l+=2)o.fillBox(20,l,20,26,l,20,9741240);o.fillBox(21,7,20,25,7,20,16707722,le);const a=(l,c,f)=>{o.fillBox(l-1,c,f,l-1,c+3,f,s),o.fillBox(l+4,c,f,l+4,c+3,f,s),o.fillBox(l,c,f,l+3,c+3,f,16777215),o.fillBox(l,c+1,f,l+3,c+2,f,16772984,le),o.fillBox(l+1,c,f,l+2,c+3,f,16772984,le),o.set(l+1,c+1,f,16777215),o.fillBox(l-1,c-1,f+1,l+4,c-1,f+1,16777215)};a(4,4,20),a(4,10,20),a(12,10,20),a(21,10,20);for(const l of[7,14])o.fillBox(2,5,l,2,8,l+3,16772984,le),o.fillBox(27,5,l,27,8,l+3,16772984,le);for(let l=0;l<=9;l++){const c=14+l,f=1+l,u=22-l;if(f>u)break;const h=l%2===0?t:i;o.fillBox(1,c,f,28,c,u,h),l>0&&l<9&&(o.fillBox(2,c,f+1,2,c,u-1,n),o.fillBox(27,c,f+1,27,c,u-1,n))}return o.fillBox(1,23,11,28,23,12,16317180),o.fillBox(22,16,6,25,25,9,10033947),o.fillBox(21,25,5,26,25,10,8330525),o.clear(23,25,7),o.clear(24,25,8),Ke(o)}function Jo(n,e){const t=new Pe(24,12,12,.18);for(const[i,s]of[[4,1],[4,10],[18,1],[18,10]])t.fillBox(i-1,0,s,i+1,2,s,1579035),t.set(i,1,s,14870768,ae);return t.fillBox(1,2,1,22,2,10,3359061,ae),t.fillBox(0,2,1,1,3,10,14870768,ae),t.fillBox(22,2,1,23,3,10,14870768,ae),t.fillBox(1,3,1,22,6,10,n),t.fillBox(4,3,1,20,5,1,9584654),t.fillBox(4,3,10,20,5,10,9584654),t.fillBox(4,5,1,20,5,1,14251782),t.fillBox(4,5,10,20,5,10,14251782),t.fillBox(7,7,2,20,10,9,959977,ae),t.fillBox(7,7,2,7,10,2,n),t.fillBox(7,7,9,7,10,9,n),t.fillBox(13,7,2,13,10,2,n),t.fillBox(13,7,9,13,10,9,n),t.fillBox(20,7,2,20,10,9,n),t.fillBox(6,10,2,20,10,9,e),t.fillBox(9,11,3,18,11,3,13358561,ae),t.fillBox(9,11,8,18,11,8,13358561,ae),t.fillBox(1,4,2,1,5,3,16707722,le),t.fillBox(1,4,8,1,5,9,16707722,le),t.fillBox(22,4,2,22,5,3,16711748,le),t.fillBox(22,4,8,22,5,9,16711748,le),Ke(t)}function Rx(){const n=new Pe(10,28,10,.16);return n.fillBox(3,0,3,6,2,6,1976635,ae),n.fillBox(4,3,4,5,22,5,988970,ae),n.fillBox(2,22,2,7,22,7,1976635,ae),n.fillBox(3,23,3,6,25,6,16774064,le),n.fillBox(2,26,2,7,26,7,988970,ae),n.fillBox(4,27,4,5,27,5,16436245,ae),Ke(n)}function Cx(){const n=new Pe(18,24,18,.18);return n.fillBox(7,0,7,10,1,10,6044193),n.fillBox(8,2,8,9,10,9,7029795),n.fillBox(6,8,8,11,9,9,7029795),n.fillSphere(9,14,9,6.2,2980395),n.fillSphere(6,13,8,4.2,3710004),n.fillSphere(12,13,10,4.2,2451748),n.fillSphere(9,18,9,4.6,5030981),n.fillSphere(8,20,8,2.8,7528549),Ke(n)}function Px(){const n=new Pe(12,12,12,.14);return n.fillBox(3,0,3,3,5,3,9741240,ae),n.fillBox(8,0,3,8,5,3,9741240,ae),n.fillBox(5,0,8,6,5,8,9741240,ae),n.fillCylinderY(5.5,5.5,4.2,5,8,14427686,ae),n.fillCylinderY(5.5,5.5,3.2,8,8,16733440,le),n.fillBox(4,9,5,7,9,6,8138002),Ke(n)}function Ix(){const n=new Pe(16,18,16,.16);n.fillBox(2,1,8,13,2,13,16777215),n.fillBox(2,2,9,13,2,12,3718648),n.fillBox(2,3,8,4,6,13,959977),n.fillBox(7,0,6,8,14,7,14870768,ae);for(let e=1;e<=14;e++)for(let t=1;t<=14;t++){const i=Math.hypot(e-7.5,t-6.5);if(i<=6.5){const s=15-Math.floor(i*.45),r=Math.atan2(t-6.5,e-7.5),o=Math.floor((r+Math.PI)/(Math.PI/4))%2===0;n.set(e,s,t,o?16711790:16777215)}}return Ke(n)}function Lx(){const n=new Pe(9,9,9,.14);return n.fillSphere(4,4,4,3.6,16739584),n.fillBox(4,7,4,4,8,4,2278750),n.set(2,5,7,16769333,le),n.set(6,5,7,16769333,le),n.fillBox(2,2,7,6,3,7,16769333,le),n.set(4,3,7,16739584),Ke(n)}function Dx(){const n=new Pe(8,11,8,.13);return n.fillBox(2,0,2,5,1,5,10033947,ae),n.fillBox(2,2,2,5,7,5,15680580,ae),n.fillBox(1,5,3,6,6,4,16436245,ae),n.fillBox(2,8,2,5,9,5,14427686,ae),n.fillBox(3,10,3,4,10,4,16436245,ae),Ke(n)}function Ux(){const n=new Pe(8,13,10,.13);return n.fillBox(3,0,4,4,8,5,7877903),n.fillBox(2,9,2,5,12,8,2450411,ae),n.fillBox(6,10,5,6,12,6,15680580),Ke(n)}function Nx(){const n=new Pe(8,12,8,.12);return n.fillBox(4,0,4,4,5,4,13358561,ae),n.fillBox(2,5,3,6,7,5,16731558),n.fillBox(5,8,4,6,11,4,16731558),n.set(7,10,4,1120295),Ke(n)}function Jc(){const n=new Pe(10,10,10,.16);n.fillBox(0,0,0,9,9,9,10576391),n.fillBox(1,1,0,8,8,9,13273604),n.fillBox(0,1,1,9,8,8,13273604);for(let e=1;e<=8;e++)n.set(e,e,0,7877903),n.set(e,e,9,7877903),n.set(0,e,e,7877903),n.set(9,e,e,7877903);return Ke(n)}function Bx(){const n=new Pe(20,32,20,.19);n.fillCylinderY(10,10,5.2,0,2,4140574),n.fillCylinderY(10,10,3.6,3,6,5126436),n.fillBox(5,0,9,14,2,10,3811352),n.fillBox(9,0,5,10,2,14,3811352);for(let e=6;e<=20;e++){const t=Math.round(Math.sin(e*.35)*1.4),i=Math.round(Math.cos(e*.3)*1.2);n.fillBox(9+t,e,9+i,11+t,e,11+i,e%2===0?5389350:4337437)}n.fillBox(4,18,9,15,19,10,4337437),n.fillBox(9,19,4,10,20,15,4337437),n.fillSphere(10,24,10,6.8,1985835),n.fillSphere(6,22,8,4.6,2778680),n.fillSphere(14,22,12,4.6,2184238),n.fillSphere(10,27,10,4.5,3833156);for(const[e,t,i]of[[4,8,9],[15,9,10],[8,4,8],[11,15,11],[6,13,7],[13,6,8]])for(let s=0;s<i;s++)n.set(e,20-s,t,s%2===0?8694156:5405039);return Ke(n)}function Fx(){const n=new Pe(26,22,20,.22);for(const[e,t]of[[2,2],[23,2],[2,17],[23,17],[12,17]])n.fillBox(e,0,t,e+1,3,t+1,3876373);n.fillBox(1,3,1,24,3,18,7031339);for(let e=4;e<=13;e++)n.fillBox(3,e,2,22,e,13,e%2===0?6045736:5059615);n.fillBox(5,7,13,8,10,13,16758531,le),n.fillBox(17,7,13,20,10,13,16758531,le),n.fillBox(11,4,13,14,10,13,3350545),n.set(16,10,15,16769333,le);for(let e=1;e<=17;e++){const t=14+Math.floor((17-e)*.35);for(let i=1;i<=24;i++){const s=i%2===0?6583435:4674921;n.fillBox(i,t,e,i,t+1,e,s,ae)}}return n.fillBox(6,17,6,10,18,9,10105874),n.fillBox(16,16,10,19,17,13,8138002),Ke(n)}function zx(){const n=new Pe(10,22,10,.16);return n.fillBox(4,0,4,5,19,5,4862750),n.fillBox(4,18,4,8,19,5,4862750),n.fillBox(7,14,4,8,17,5,16760331,le),n.fillBox(7,17,4,8,17,5,1976635,ae),n.fillBox(7,13,4,8,13,5,1976635,ae),Ke(n)}function Ox(){const n=new Pe(20,7,10,.16);return n.fillBox(2,0,2,17,1,7,6044193),n.fillBox(1,1,1,18,4,2,7883818),n.fillBox(1,1,7,18,4,8,7883818),n.fillBox(1,1,2,2,4,7,7029795),n.fillBox(17,1,2,18,4,7,7029795),n.fillBox(7,2,2,8,2,7,9198130),n.fillBox(12,2,2,13,2,7,9198130),Ke(n)}function kx(){const n=new Pe(10,14,10,.15);return n.fillCylinderY(4.5,4.5,3.8,0,11,1976635,ae),n.fillCylinderY(4.5,4.5,4.1,3,4,16436245,ae),n.fillCylinderY(4.5,4.5,4.1,8,9,16436245,ae),n.fillCylinderY(4.5,4.5,3.2,12,12,3800852,le),n.fillBox(4,5,8,5,11,8,3800852,le),Ke(n)}function Gx(){const n=new Pe(22,30,12,.2);n.fillBox(1,0,2,6,20,9,3879765),n.fillBox(15,0,2,20,20,9,3879765),n.fillBox(0,0,1,7,2,10,5392499),n.fillBox(14,0,1,21,2,10,5392499),n.fillBox(0,18,1,7,19,10,6576522),n.fillBox(14,18,1,21,19,10,6576522);for(let e=0;e<=7;e++){const t=20+e;n.fillBox(1,t,2,6+e,t,9,4734822),n.fillBox(15-e,t,2,20,t,9,4734822)}n.fillBox(1,27,2,20,29,9,3353418);for(const e of[2,18])n.fillBox(e,28,8,e+2,29,11,6583435),n.set(e+1,29,11,16711748,le);for(const e of[3,17])n.fillBox(e,7,10,e+1,17,10,10033947),n.fillBox(e,15,10,e+1,16,10,16436245,ae);return Ke(n)}function Hx(){const n=new Pe(13,24,13,.15);n.fillBox(4,0,4,8,1,8,3359061,ae),n.fillBox(6,2,6,6,18,6,4674921,ae),n.fillBox(2,16,6,10,16,6,4674921,ae),n.fillBox(6,16,2,6,16,10,4674921,ae);for(const[e,t,i]of[[2,6,19],[10,6,19],[6,2,19],[6,10,19],[6,6,21]])n.fillBox(e,17,t,e,i,t,16708551),n.set(e,i+1,t,16752128,le),n.set(e,i+2,t,16769333,le);return Ke(n)}function Vx(){const n=new Pe(12,9,22,.16);return n.fillBox(3,0,1,8,5,20,4528643),n.fillBox(1,0,5,10,5,14,4528643),n.fillBox(2,5,5,9,5,14,10033947),n.fillBox(4,6,2,10,7,19,7421714),n.fillBox(6,8,6,7,8,15,16436245,ae),n.fillBox(5,8,9,8,8,10,16436245,ae),Ke(n)}function Wx(){const n=new Pe(18,22,8,.17);n.fillBox(0,0,0,17,21,7,4528643);const e=[14427686,2450411,1483594,9647082,14251782,561586];for(const t of[2,7,12,17]){n.fillBox(1,t,1,16,t+3,7,1841431);for(let i=1;i<=16;i++){const s=e[(i*7+t)%e.length],r=2+(i+t)%2;n.fillBox(i,t,3,i,t+r,7,s)}}return Ke(n)}function Xx(){const n=new Pe(16,14,10,.16);return n.fillBox(1,0,1,2,6,2,4528643),n.fillBox(13,0,1,14,6,2,4528643),n.fillBox(1,0,7,2,6,8,4528643),n.fillBox(13,0,7,14,6,8,4528643),n.fillBox(0,6,0,15,7,9,7421714),n.fillBox(3,8,3,5,10,5,3800852,le),n.fillBox(4,11,4,4,12,4,14870768,ae),n.fillBox(9,8,4,11,11,6,16711833,le),n.fillBox(12,8,2,13,10,3,62932,le),Ke(n)}function Yx(){const n=new Pe(16,30,16,.19);return n.fillBox(1,0,1,14,3,14,12749636),n.fillBox(2,4,2,13,6,13,14263385),n.fillBox(2,5,2,13,5,13,959908),n.fillBox(4,7,5,11,20,10,1579035,ae),n.fillBox(4,7,5,11,11,11,16436245,ae),n.fillBox(3,18,4,12,20,11,16436245,ae),n.fillBox(5,19,11,10,19,11,62932,le),n.fillBox(5,21,5,10,25,11,1579035,ae),n.fillBox(6,21,11,9,23,14,1579035,ae),n.fillBox(5,26,6,6,29,7,1579035,ae),n.fillBox(9,26,6,10,29,7,1579035,ae),n.set(6,23,11,62932,le),n.set(9,23,11,62932,le),n.fillBox(12,7,10,13,24,11,16436245,ae),Ke(n)}function qx(){const n=new Pe(12,30,12,.18);n.fillBox(1,0,1,10,3,10,12091452),n.fillBox(2,4,2,9,14,9,13935449),n.fillBox(3,15,3,8,24,8,14463080);for(let e=7;e<=21;e+=4)n.fillBox(5,e,2,6,e+1,9,62932,le);return n.fillBox(3,25,3,8,26,8,16436245,ae),n.fillBox(4,27,4,7,28,7,16436245,ae),n.fillBox(5,29,5,6,29,6,16769333,le),Ke(n)}function $x(){const n=new Pe(12,16,12,.16);return n.fillBox(3,0,3,8,2,8,9584654,ae),n.fillBox(4,3,4,7,8,7,11817737,ae),n.fillBox(2,9,2,9,11,9,14251782,ae),n.fillBox(3,11,3,8,12,8,16733440,le),n.fillBox(4,13,4,7,14,7,16758531,le),n.fillBox(5,15,5,6,15,6,16774064,le),Ke(n)}function jx(){const n=new Pe(14,11,10,.15);return n.fillBox(1,0,1,12,5,8,7877903),n.fillBox(1,0,1,2,5,8,16436245,ae),n.fillBox(11,0,1,12,5,8,16436245,ae),n.fillBox(2,5,2,11,7,7,16436245,ae),n.fillBox(4,7,3,9,8,6,16769333,le),n.set(3,7,4,62932,le),n.set(10,7,5,16711790,le),n.fillBox(1,6,1,12,10,2,9584654),Ke(n)}function Zx(){const n=new Pe(12,10,22,.16);return n.fillBox(2,0,1,9,5,20,12749636),n.fillBox(2,6,2,9,8,19,16436245,ae),n.fillBox(3,8,4,8,9,17,959908),n.fillBox(4,9,5,7,9,8,16436245,ae),n.set(5,9,6,62932,le),n.set(6,9,6,62932,le),Ke(n)}function Kx(){const n=new Pe(14,3,14,.18);return n.fillBox(1,0,1,12,0,12,12091452),n.fillBox(2,1,2,11,1,11,1013358),n.fillBox(5,1,4,8,2,9,62932,le),n.fillBox(3,1,6,10,1,7,16436245,ae),Ke(n)}function Jx(){const n=new Pe(44,28,10,.22);for(const e of[4,15,28,39])n.fillBox(e,0,2,e+1,24,3,6583435,ae),n.fillBox(e,0,6,e+1,9,7,4674921,ae);return n.fillBox(1,7,4,42,26,6,1976635,ae),n.fillBox(2,26,5,41,27,6,16711833,le),n.fillBox(3,9,6,40,24,6,988970,le),n.fillBox(14,19,6,29,22,6,62932,le),n.fillBox(18,10,6,25,18,6,3800852,le),n.fillBox(8,10,6,13,16,6,16711790,le),n.fillBox(30,11,6,36,15,6,16769333,le),Ke(n)}function Qx(){const n=new Pe(32,14,32,.2);n.fillCylinderY(16,16,15.2,0,1,2565930),n.fillCylinderY(16,16,13.5,2,4,9741240,ae),n.fillCylinderY(16,16,11.2,5,6,13358561,ae),n.fillSphere(16,6,16,6.2,62932,le);for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=Math.round(16+Math.cos(t)*12.6),s=Math.round(16+Math.sin(t)*12.6);n.fillBox(i,3,s,i,4,s,e%2===0?16711833:3800852,le)}return Ke(n)}function Qo(n){const e=new Pe(22,10,11,.18);for(const[t,i]of[[4,1],[4,9],[17,1],[17,9]])e.fillBox(t-1,0,i,t+1,2,i,1579035),e.set(t,1,i,16317180,ae);return e.fillBox(0,2,1,21,3,9,14870768,ae),e.fillBox(1,3,1,20,5,9,n),e.fillBox(15,6,1,20,7,1,n),e.fillBox(15,6,9,20,7,9,n),e.fillBox(8,5,2,14,5,8,16708551),e.fillBox(7,6,2,7,8,8,3718648,ae),e.fillBox(1,4,2,1,4,3,16707722,le),e.fillBox(1,4,7,1,4,8,16707722,le),e.fillBox(20,5,1,20,6,1,16711748,le),e.fillBox(20,5,9,20,6,9,16711748,le),Ke(e)}function e_(){const n=new Pe(12,28,12,.17);n.fillBox(2,0,2,9,3,9,3359061,ae),n.fillBox(4,4,4,7,21,7,6583435,ae);for(let e=6;e<=20;e+=3)n.fillCylinderY(5.5,5.5,4.2,e,e+1,14251782,ae);return n.fillSphere(5.5,24,5.5,3,62932,le),Ke(n)}function t_(){const n=new Pe(22,18,14,.2);return n.fillBox(1,0,1,20,12,12,14870768),n.fillBox(1,0,1,20,3,12,959977),n.fillBox(4,5,12,17,10,12,16774064,le),n.fillBox(3,4,13,18,4,13,9741240,ae),n.fillBox(0,12,0,21,14,13,1976635,ae),n.fillBox(3,15,11,18,17,12,16711833,le),Ke(n)}function n_(){const n=new Pe(16,8,6,.16);for(let e=0;e<16;e++){const t=(e>>1)%2===0?16436245:1579035;n.fillBox(e,0,1,e,6,4,t)}return n.fillBox(2,7,2,3,7,3,16711748,le),n.fillBox(12,7,2,13,7,3,16711748,le),Ke(n)}function i_(n){return Ax(n,()=>{switch(n){case"suburb_house":return Ko(16707722,16638023,12730636,10105874,1013358,14427686);case"suburb_house_mint":return Ko(10090212,6220500,3359061,1976635,12456508,16096779);case"suburb_house_coral":return Ko(16698835,16622767,4674921,3359061,1920728,366185);case"station_wagon":return Jo(2450411,16317180);case"station_wagon_red":return Jo(14427686,16708551);case"station_wagon_green":return Jo(1483594,16317180);case"street_lamp":return Rx();case"suburb_tree":return Cx();case"bbq_grill":return Px();case"umbrella_chair":return Ix();case"jack_o_lantern":return Lx();case"fire_hydrant":return Dx();case"mailbox":return Ux();case"lawn_flamingo":return Nx();case"wood_crate":return Jc();case"cypress_tree":return Bx();case"swamp_shack":return Fx();case"lantern_post":return zx();case"sunken_boat":return Ox();case"toxic_barrel":return kx();case"gothic_arch":return Gx();case"candelabra":return Hx();case"coffin":return Vx();case"bookshelf":return Wx();case"alchemy_table":return Xx();case"anubis_statue":return Yx();case"obelisk":return qx();case"fire_brazier":return $x();case"treasure_chest":return jx();case"sarcophagus":return Zx();case"scarab_plate":return Kx();case"drive_in_screen":return Jx();case"crashed_ufo":return Qx();case"retro_car":return Qo(16020150);case"retro_car_cyan":return Qo(3718648);case"retro_car_yellow":return Qo(16436245);case"tesla_coil":return e_();case"snack_booth":return t_();case"hazard_barrier":return n_();default:return Jc()}})}function s_(n,e){const t=n+"_"+(e||"");if(Zo.has(t))return Zo.get(t);let i;if(n==="hedge"){i=new Pe(10,11,10,.2),i.fillBox(1,0,1,8,1,8,3876373),i.fillBox(0,1,0,9,9,9,2059044),i.fillBox(0,3,0,9,8,9,2853424),i.fillBox(1,9,1,8,10,8,4040252);for(let r=0;r<18;r++){const o=r*7%10,a=3+r*5%7,l=r*3%10;i.set(o,a,l,r%3===0?5424203:r%3===1?1462810:16731533)}i.set(3,10,4,16769333),i.set(7,10,6,16731533)}else if(n==="fence"){i=new Pe(10,10,6,.2),i.fillBox(0,2,2,9,3,3,14870768),i.fillBox(0,6,2,9,7,3,14870768);for(let r=0;r<=9;r+=2)i.fillBox(r,0,2,r,8,3,16777215),i.set(r,9,2,16777215)}else if(n==="wood_rail")i=new Pe(10,9,6,.2),i.fillBox(0,0,2,1,8,3,4862750),i.fillBox(8,0,2,9,8,3,4862750),i.fillBox(0,3,2,9,4,3,7031339),i.fillBox(0,6,2,9,7,3,8149044);else if(n==="castle_wall"){i=new Pe(10,15,10,.2);for(let r=0;r<13;r++){const o=r%3===0?2958914:r%3===1?4274270:5129328;i.fillBox(0,r,0,9,r,9,o)}i.fillBox(0,13,0,3,14,9,5984384),i.fillBox(6,13,0,9,14,9,5984384)}else if(n==="sandstone")i=new Pe(10,14,10,.2),i.fillBox(0,0,0,9,13,9,13144646),i.fillBox(0,0,0,9,2,9,11040050),i.fillBox(0,7,0,9,8,9,959908),i.fillBox(0,9,0,9,9,9,16436245,ae),i.fillBox(1,13,1,8,13,8,14725739);else if(n==="lab_wall"){i=new Pe(10,13,10,.2),i.fillBox(0,0,0,9,12,9,4674921,ae);for(let r=0;r<10;r++){const o=r%2===0?16436245:1579035;i.fillBox(r,2,0,r,3,9,o)}i.fillBox(0,11,0,9,11,9,62932,le)}else if(n==="gate"||e){const r=e==="gold"?16436245:62932;i=new Pe(10,13,6,.2),i.fillBox(0,0,1,1,12,4,1976635,ae),i.fillBox(8,0,1,9,12,4,1976635,ae),i.fillBox(0,11,1,9,12,4,r,le);for(let o=2;o<=7;o+=2)i.fillBox(o,0,2,o,11,3,r,le);i.fillBox(4,5,1,5,7,4,r,le)}else{i=new Pe(10,13,10,.2);for(let r=0;r<12;r++)i.fillBox(0,r,0,9,r,9,r%2===0?11817737:10105874);i.fillBox(0,12,0,9,12,9,14870768)}const s=i.compileGeometries({centerXZ:!0,minYZero:!0});return Zo.set(t,s),s}function Qc(n,e,t="wall",i=null){const s=s_(t,i),r=new Ut,o=2,a=n>=e,l=a?n:e,c=a?e:n,f=Math.max(1,Math.round(l/o)),u=l/f,h=u/o,d=Math.max(.5,c/o),g=new At,_=[];for(let m=0;m<f;m++){const p=-l/2+u*(m+.5);a?(g.position.set(p,0,0),g.rotation.set(0,0,0)):(g.position.set(0,0,p),g.rotation.set(0,Math.PI/2,0)),g.scale.set(h,1,d),g.updateMatrix(),_.push(g.matrix.clone())}for(const[m,p]of[["matte",so],["metal",ro],["emissive",oo]]){const y=s[m];if(!y)continue;const E=new Cl(y,p,_.length);for(let v=0;v<_.length;v++)E.setMatrixAt(v,_[v]);E.instanceMatrix.needsUpdate=!0,E.castShadow=m!=="emissive",E.receiveShadow=m!=="emissive",r.add(E)}return r}function r_(){const n=new Ut,e=new Pe(24,24,10,.22);e.fillBox(1,0,1,22,1,8,3359061,ae),e.fillBox(3,2,2,20,2,7,4674921,ae),e.fillBox(2,2,3,5,22,6,1976635,ae),e.fillBox(18,2,3,21,22,6,1976635,ae),e.fillBox(2,22,2,21,23,7,3359061,ae);for(let l=5;l<=19;l+=3)e.fillBox(3,l,6,4,l+1,6,62932,le),e.fillBox(19,l,6,20,l+1,6,16711833,le);n.add(Ke(e));const t=new ze({color:62932}),i=new de(new Vr(2.1,.18,8,24),t);i.position.y=2.6,n.add(i);const s=new ze({color:16711833}),r=new de(new Vr(1.5,.14,8,20),s);r.position.y=2.6,n.add(r);const o=new ze({color:3800852,transparent:!0,opacity:.2,side:Pt}),a=new de(new _s(1.65,20),o);return a.position.y=2.6,n.add(a),{group:n,ring1:i,ring2:r,core:a,coreMat:o,ring1Mat:t,ring2Mat:s,setActive(l,c=.016){this.setOpen(l),this.update(c,l)},setOpen(l){o.opacity=l?.78:.16,t.color.setHex(l?3800852:4674921),s.color.setHex(l?16711833:3359061)},update(l,c){const f=c?2.8:.45;if(i.rotation.z+=l*f,r.rotation.z-=l*f*1.4,r.rotation.x=Math.sin(performance.now()*.003)*(c?.45:.1),c){const u=1+Math.sin(performance.now()*.008)*.1;a.scale.setScalar(u)}}}}const si=new Map,ea=new Map;function ao(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Gs(n=1024){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");return{c:e,ctx:t}}function Hs(n,e,t,i=!0){const s=new to(n);return s.wrapS=s.wrapT=wi,s.repeat.set(e,t),s.anisotropy=8,i&&(s.colorSpace=Ct),s}function o_(n){const e="ground_"+n.biome;if(si.has(e))return si.get(e);const t=1024,{c:i,ctx:s}=Gs(t),{c:r,ctx:o}=Gs(t),a=ao(n.id*9973+1337);if(o.fillStyle="#808080",o.fillRect(0,0,t,t),n.biome==="suburb"){for(let u=0;u<t;u+=128){const h=u/128%2===0;s.fillStyle=h?"#469e3d":"#3d8f36",s.fillRect(u,0,128,t),o.fillStyle=h?"#888888":"#7a7a7a",o.fillRect(u,0,128,t)}for(let u=0;u<18e3;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t),g=2+Math.floor(a()*4),_=3+Math.floor(a()*6),m=a();s.fillStyle=m<.35?"#58b84c":m<.7?"#337a2d":m<.92?"#64c756":"#8bc34a",s.fillRect(h,d,g,_),o.fillStyle=m<.5?"#9c9c9c":"#686868",o.fillRect(h,d,g,_)}for(let u=0;u<240;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"#fef08a":"#ffffff",s.fillRect(h,d,4,4),o.fillStyle="#c8c8c8",o.fillRect(h,d,4,4)}}else if(n.biome==="swamp"){s.fillStyle="#253528",s.fillRect(0,0,t,t);for(let f=0;f<420;f++){const u=a()*t,h=a()*t,d=16+a()*58,g=s.createRadialGradient(u,h,2,u,h,d),_=a();_<.4?(g.addColorStop(0,"rgba(54, 92, 48, 0.55)"),g.addColorStop(1,"rgba(54, 92, 48, 0)")):_<.75?(g.addColorStop(0,"rgba(22, 32, 24, 0.65)"),g.addColorStop(1,"rgba(22, 32, 24, 0)")):(g.addColorStop(0,"rgba(72, 180, 90, 0.35)"),g.addColorStop(1,"rgba(72, 180, 90, 0)")),s.fillStyle=g,s.beginPath(),s.arc(u,h,d,0,Math.PI*2),s.fill()}for(let f=0;f<12e3;f++){const u=Math.floor(a()*t),h=Math.floor(a()*t),d=2+Math.floor(a()*5);s.fillStyle=a()<.4?"#385436":a()<.8?"#1b261c":"#588157",s.fillRect(u,h,d,d),o.fillStyle=a()<.5?"#a0a0a0":"#585858",o.fillRect(u,h,d,d)}}else if(n.biome==="castle"){for(let u=0;u<t;u+=128)for(let h=0;h<t;h+=128){const d=(h/128+u/128)%2===0,g=d?"#2d2642":"#41385e";s.fillStyle=g,s.fillRect(h+3,u+3,122,122),s.fillStyle=d?"#372f50":"#4f4470",s.fillRect(h+4,u+4,120,5),s.fillRect(h+4,u+4,5,120),s.fillStyle="#181326",s.fillRect(h,u,128,3),s.fillRect(h,u,3,128),o.fillStyle="#9c9c9c",o.fillRect(h+3,u+3,122,122),o.fillStyle="#303030",o.fillRect(h,u,128,4),o.fillRect(h,u,4,128)}for(let u=0;u<6e3;u++){const h=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.12)",s.fillRect(h,d,3+Math.floor(a()*8),2+Math.floor(a()*4))}}else if(n.biome==="pyramid"){for(let h=0;h<t/64;h++){const d=h%2*64;for(let g=-1;g<=t/128;g++){const _=g*128+d,m=h*64,p=Math.floor((a()-.5)*20),y=Math.min(255,Math.max(0,214+p)),E=Math.min(255,Math.max(0,166+p)),v=Math.min(255,Math.max(0,92+p));s.fillStyle=`rgb(${y},${E},${v})`,s.fillRect(_+2,m+2,124,60),s.fillStyle="#9c6e35",s.fillRect(_,m,128,3),s.fillRect(_,m,3,64),o.fillStyle="#9e9e9e",o.fillRect(_+3,m+3,122,58),o.fillStyle="#383838",o.fillRect(_,m,128,4),o.fillRect(_,m,4,64)}}for(let h=0;h<1e4;h++){const d=Math.floor(a()*t),g=Math.floor(a()*t);s.fillStyle=a()<.5?"#e6be7a":"#b88542",s.fillRect(d,g,3+Math.floor(a()*6),2),o.fillStyle=a()<.5?"#b4b4b4":"#646464",o.fillRect(d,g,3,2)}}else{s.fillStyle="#3b374a",s.fillRect(0,0,t,t);for(let f=0;f<350;f++){const u=a()*t,h=a()*t,d=14+a()*50,g=s.createRadialGradient(u,h,2,u,h,d);g.addColorStop(0,a()<.5?"rgba(84, 72, 98, 0.45)":"rgba(32, 28, 44, 0.55)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.beginPath(),s.arc(u,h,d,0,Math.PI*2),s.fill()}for(let f=0;f<14e3;f++){const u=Math.floor(a()*t),h=Math.floor(a()*t);s.fillStyle=a()<.45?"#544e68":a()<.85?"#2b2738":"#7b6f94",s.fillRect(u,h,2+Math.floor(a()*4),2+Math.floor(a()*4)),o.fillStyle=a()<.5?"#a8a8a8":"#585858",o.fillRect(u,h,3,3)}}const l=9,c=new kn({map:Hs(i,l,l,!0),bumpMap:Hs(r,l,l,!1),bumpScale:.14});return si.set(e,c),c}function a_(n,e){const t=`road_${n}_${e?"h":"v"}`;if(si.has(t))return si.get(t);const i=512,{c:s,ctx:r}=Gs(i),{c:o,ctx:a}=Gs(i),l=ao(n.length*421+(e?17:89));if(a.fillStyle="#808080",a.fillRect(0,0,i,i),n==="suburb"||n==="area51"){r.fillStyle=n==="suburb"?"#363c48":"#262936",r.fillRect(0,0,i,i);for(let f=0;f<9e3;f++){const u=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"#464e5e":"#272c36",r.fillRect(u,h,2,2),a.fillStyle=l()<.5?"#969696":"#686868",a.fillRect(u,h,2,2)}r.strokeStyle="rgba(15,18,24,0.65)",r.lineWidth=2;for(let f=0;f<12;f++){r.beginPath();let u=l()*i,h=l()*i;r.moveTo(u,h);for(let d=0;d<5;d++)u+=(l()-.5)*48,h+=(l()-.5)*48,r.lineTo(u,h);r.stroke()}r.fillStyle=n==="suburb"?"rgba(226, 232, 240, 0.55)":"rgba(57, 255, 20, 0.45)",e?(r.fillRect(0,18,i,8),r.fillRect(0,i-26,i,8)):(r.fillRect(18,0,8,i),r.fillRect(i-26,0,8,i))}else if(n==="swamp"){const u=i/16;for(let h=0;h<16;h++){const d=Math.floor((l()-.5)*28),g=112+d,_=78+Math.floor(d*.7),m=46+Math.floor(d*.5);r.fillStyle=`rgb(${g},${_},${m})`,e?(r.fillRect(h*u+2,0,u-4,i),r.fillStyle="#24180d",r.fillRect(h*u,0,3,i),a.fillStyle="#a4a4a4",a.fillRect(h*u+3,0,u-6,i),a.fillStyle="#282828",a.fillRect(h*u,0,3,i)):(r.fillRect(0,h*u+2,i,u-4),r.fillStyle="#24180d",r.fillRect(0,h*u,i,3),a.fillStyle="#a4a4a4",a.fillRect(0,h*u+3,i,u-6),a.fillStyle="#282828",a.fillRect(0,h*u,i,3)),r.fillStyle="#1e293b",e?(r.fillRect(h*u+u*.45,24,5,5),r.fillRect(h*u+u*.45,i-29,5,5)):(r.fillRect(24,h*u+u*.45,5,5),r.fillRect(i-29,h*u+u*.45,5,5))}for(let h=0;h<2400;h++){const d=Math.floor(l()*i),g=Math.floor(l()*i);r.fillStyle=l()<.5?"rgba(255,230,190,0.08)":"rgba(20,10,0,0.14)",e?r.fillRect(d,g,2,18):r.fillRect(d,g,18,2)}}else if(n==="castle"){r.fillStyle="#7f1d1d",r.fillRect(0,0,i,i),r.fillStyle="#eab308",e?(r.fillRect(0,14,i,16),r.fillRect(0,i-30,i,16),r.fillStyle="#450a0a",r.fillRect(0,34,i,8),r.fillRect(0,i-42,i,8)):(r.fillRect(14,0,16,i),r.fillRect(i-30,0,16,i),r.fillStyle="#450a0a",r.fillRect(34,0,8,i),r.fillRect(i-42,0,8,i)),r.fillStyle="#991b1b";for(let f=48;f<i-48;f+=48)for(let u=48;u<i-48;u+=48)r.beginPath(),r.moveTo(u,f-14),r.lineTo(u+14,f),r.lineTo(u,f+14),r.lineTo(u-14,f),r.closePath(),r.fill()}else{r.fillStyle="#b47b3a",r.fillRect(0,0,i,i),r.fillStyle="#0ea5a4",e?(r.fillRect(0,14,i,14),r.fillRect(0,i-28,i,14),r.fillStyle="#facc15",r.fillRect(0,32,i,6),r.fillRect(0,i-38,i,6)):(r.fillRect(14,0,14,i),r.fillRect(i-28,0,14,i),r.fillStyle="#facc15",r.fillRect(32,0,6,i),r.fillRect(i-38,0,6,i));for(let f=0;f<4e3;f++){const u=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"#c99352":"#96632b",r.fillRect(u,h,4,4)}}const c=new kn({map:Hs(s,1,1,!0),bumpMap:Hs(o,1,1,!1),bumpScale:.1});return si.set(t,c),c}function l_(n,e){const t=new Ut,i=n.w>n.d,s=i?n.w:n.d,r=i?n.d:n.w,o=a_(e,i),a=Math.max(1,Math.round(s/10)),l=i?[a,1]:[1,a],c=e==="swamp"?.24:.1,f=new de(new at(n.w,c,n.d),o);if(f.position.set(n.x,c*.5,n.z),f.receiveShadow=!0,f.userData.uvRepeat=l,t.add(f),e==="suburb"){const u=new kn({color:13358561}),h=new kn({color:12102042}),d=new ze({color:16436245});for(const g of[-1,1]){const _=g*(r/2+.55),m=new de(new at(i?n.w:1.1,.2,i?1.1:n.d),u);m.position.set(i?n.x:n.x+_,.1,i?n.z+_:n.z),m.receiveShadow=!0,m.castShadow=!1,t.add(m);const p=g*(r/2+1.55),y=new de(new at(i?n.w:.95,.14,i?.95:n.d),h);y.position.set(i?n.x:n.x+p,.07,i?n.z+p:n.z),y.receiveShadow=!0,t.add(y)}for(let g=-s/2+3.5;g<s/2-3.5;g+=5.5){const _=new de(new at(i?2.4:.28,.12,i?.28:2.4),d);_.position.set(i?n.x+g:n.x,.06,i?n.z:n.z+g),t.add(_)}}else if(e==="swamp"){const u=new kn({color:4862750}),h=new kn({color:10254924});for(const d of[-1,1]){const g=d*(r/2+.18);for(let m=-s/2+2;m<=s/2-2;m+=6){const p=new de(new at(.45,.95,.45),u);p.position.set(i?n.x+m:n.x+g,.47,i?n.z+g:n.z+m),p.castShadow=!1,p.receiveShadow=!0,t.add(p)}const _=new de(new at(i?n.w:.24,.3,i?.24:n.d),h);_.position.set(i?n.x:n.x+g,.16,i?n.z+g:n.z),t.add(_)}}else if(e==="area51"){const u=new ze({color:16436245}),h=new ze({color:62932});for(let d=-s/2+3;d<s/2-3;d+=6){const g=new de(new at(i?2.6:.26,.12,i?.26:2.6),u);g.position.set(i?n.x+d:n.x,.06,i?n.z:n.z+d),t.add(g);for(const _ of[-1,1]){const m=_*(r/2-.35),p=new de(new at(.26,.16,.26),h);p.position.set(i?n.x+d:n.x+m,.08,i?n.z+m:n.z+d),t.add(p)}}}return t}function c_(n,e){const t=`water_${n.toxic?"toxic":"pool"}`;let i=si.get(t);if(!i){const{c:u,ctx:h}=Gs(256),d=ao(n.toxic?777:333);h.fillStyle=n.toxic?"#16a34a":"#06b6d4",h.fillRect(0,0,256,256);for(let g=0;g<60;g++){const _=d()*256,m=d()*256,p=8+d()*26;h.strokeStyle=n.toxic?"rgba(134, 239, 172, 0.45)":"rgba(224, 242, 254, 0.52)",h.lineWidth=2.5,h.beginPath(),h.arc(_,m,p,0,Math.PI*2),h.stroke()}i=Hs(u,3,3,!0),si.set(t,i)}const s=new Ut,r=new kn({color:n.color,map:i,emissive:n.color,emissiveIntensity:n.toxic?.52:.26,transparent:!0,opacity:.88}),o=new de(new at(n.w,.18,n.d),r);o.position.set(n.x,.06,n.z),s.add(o);const a=new kn({color:n.toxic?3878430:14870768}),l=.75,c=.28;for(const[f,u,h,d]of[[n.x,n.z-n.d/2-l/2,n.w+l*2,l],[n.x,n.z+n.d/2+l/2,n.w+l*2,l],[n.x-n.w/2-l/2,n.z,l,n.d],[n.x+n.w/2+l/2,n.z,l,n.d]]){const g=new de(new at(h,c,d),a);g.position.set(f,c/2,u),g.castShadow=!1,g.receiveShadow=!0,s.add(g)}return{group:s,waterMesh:o}}function nn(n,e){if(!ea.has(n)){const t=e();ea.set(n,t.compileGeometries({centerXZ:!0,minYZero:!0}))}return ea.get(n)}function ef(){const n=new Pe(7,6,7,.14);return n.fillBox(2,0,2,4,1,4,2980395),n.set(1,0,3,3906613),n.set(1,1,3,5030981),n.set(1,2,3,7004252),n.set(5,0,2,3906613),n.set(5,1,2,5030981),n.set(5,2,2,7004252),n.set(3,1,1,5030981),n.set(3,2,1,7004252),n.set(3,3,1,9368184),n.set(3,1,5,3906613),n.set(3,2,5,5424203),n.set(3,2,3,5952594),n.set(3,3,3,9368184),n}function f_(){const n=new Pe(7,6,7,.14);return n.fillBox(1,0,1,5,0,5,3114288),n.set(2,1,2,4434496),n.set(2,2,2,16731533),n.set(2,3,2,16769333),n.set(4,1,4,4434496),n.set(4,2,4,3718648),n.set(4,3,4,16777215),n.set(5,1,2,4434496),n.set(5,2,2,16436245),n.set(1,1,4,4434496),n.set(1,2,4,16020150),n}function u_(){const n=new Pe(8,3,8,.16);return n.fillBox(1,0,2,6,0,5,9741240),n.fillBox(2,0,1,5,0,6,9741240),n.fillBox(2,1,2,5,1,5,13358561),n}function h_(){const n=new Pe(9,4,9,.15);return n.fillCylinderY(4,4,3.6,0,0,2278750),n.clear(4,0,7),n.clear(4,0,6),n.fillBox(3,1,3,5,1,5,16020150),n.set(4,2,4,16707722,le),n}function d_(){const n=new Pe(7,11,7,.14);for(const[e,t,i]of[[2,2,9],[4,3,10],[3,5,8],[5,2,7]]){for(let s=0;s<i;s++)n.set(e,s,t,s<3?2972199:5078079);i>=9&&(n.set(e,i-2,t,6044193),n.set(e,i-1,t,6044193))}return n}function tf(){const n=new Pe(8,5,8,.15);return n.fillBox(1,0,1,4,2,4,4674921),n.fillBox(4,0,3,6,1,6,3359061),n.fillBox(2,2,2,3,3,3,6583435),n.set(5,1,2,9741240),n}function p_(){const n=new Pe(7,8,7,.13);return n.fillBox(1,0,1,5,0,5,3359061,ae),n.fillBox(2,1,2,2,4,2,16708551),n.set(2,5,2,16752128,le),n.fillBox(4,1,3,4,5,3,16708551),n.set(4,6,3,16769333,le),n.fillBox(3,1,4,3,3,4,16708551),n.set(3,4,4,16739584,le),n}function m_(){const n=new Pe(10,4,8,.16);return n.fillBox(1,0,1,8,0,6,14264411),n.fillBox(2,1,2,7,1,5,15253112),n.fillBox(3,2,3,5,2,4,15979675),n}function g_(){const n=new Pe(7,5,7,.14);return n.fillBox(1,0,1,5,0,5,14251782,ae),n.fillBox(2,1,2,4,1,4,16436245,ae),n.set(3,2,3,62932,le),n.set(2,1,4,16711790,le),n}function x_(){const n=new Pe(9,2,9,.16);for(let e=1;e<=7;e++)n.set(e,0,1,3800852,le),n.set(e,0,7,3800852,le),n.set(1,0,e,3800852,le),n.set(7,0,e,3800852,le);return n.fillBox(3,0,3,5,0,5,62932,le),n}function __(){const n=new Pe(8,5,8,.15);return n.fillBox(1,0,1,6,1,6,5721192),n.fillBox(2,2,2,5,2,5,7299714),n.fillBox(3,3,3,4,3,4,9075616),n}function sn(n,e,t){if(t.length)for(const[i,s]of[["matte",so],["metal",ro],["emissive",oo]]){const r=e[i];if(!r)continue;const o=new Cl(r,s,t.length);for(let a=0;a<t.length;a++)o.setMatrixAt(a,t[a]);o.instanceMatrix.needsUpdate=!0,o.receiveShadow=i!=="emissive",o.castShadow=!1,o.receiveShadow=i!=="emissive",n.add(o)}}function v_(n,e){const t=new Ut,i=ao(n.id*31337+42);function s(f,u,h=1.6){for(const d of n.roads)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}function r(f,u,h=1.5){for(const d of n.walls)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}function o(f,u,h=.6){for(const d of n.waterZones)if(Math.abs(f-d.x)<d.w/2+h&&Math.abs(u-d.z)<d.d/2+h)return!0;return!1}const a=new At;function l(f,u,h=.85,d=1.35){const g=[];let _=0;for(;g.length<f&&_<f*8;){_++;const m=(i()*2-1)*(e-3),p=(i()*2-1)*(e-3);if(!u(m,p))continue;a.position.set(m,0,p),a.rotation.set(0,Math.floor(i()*4)*(Math.PI/2)+(i()-.5)*.4,0);const y=h+i()*(d-h);a.scale.set(y,y,y),a.updateMatrix(),g.push(a.matrix.clone())}return g}const c=(f,u)=>!s(f,u)&&!r(f,u)&&!o(f,u);if(n.biome==="suburb")sn(t,nn("grass",ef),l(190,c,.85,1.4)),sn(t,nn("flower",f_),l(85,c,.9,1.3)),sn(t,nn("step",u_),l(45,c,.9,1.2));else if(n.biome==="swamp"){sn(t,nn("reeds",d_),l(150,c,.9,1.45)),sn(t,nn("grass",ef),l(90,c,.85,1.35));const f=[];for(const u of n.waterZones)for(let h=0;h<14;h++){const d=u.x+(i()-.5)*(u.w-2.2),g=u.z+(i()-.5)*(u.d-2.2);a.position.set(d,.14,g),a.rotation.set(0,i()*Math.PI*2,0);const _=.8+i()*.5;a.scale.set(_,_,_),a.updateMatrix(),f.push(a.matrix.clone())}sn(t,nn("lily",h_),f)}else n.biome==="castle"?(sn(t,nn("rubble",tf),l(110,c,.8,1.35)),sn(t,nn("candles",p_),l(55,c,.95,1.3))):n.biome==="pyramid"?(sn(t,nn("sand",m_),l(135,c,.9,1.6)),sn(t,nn("gold",g_),l(45,c,.9,1.3)),sn(t,nn("rubble",tf),l(55,c,.8,1.25))):(sn(t,nn("drock",__),l(120,c,.85,1.5)),sn(t,nn("rune",x_),l(38,c,1,1.5)));return t}const _i=[{id:"title",file:"./audio/bgm-title.mp3",tape:"TAPE 00",title:"FRISBEAT · VHS LOUNGE SURF",artist:"Blue Wave Theory"},{id:"stage1",file:"./audio/bgm-stage1.mp3",tape:"TAPE 01",title:"SKYHAWK BEACH · SURF-PUNK",artist:"Blue Wave Theory"},{id:"stage2",file:"./audio/bgm-stage2.mp3",tape:"TAPE 02",title:"ZOM-'BAE' KILLER · BAYOU ROCK",artist:"Hitctrl"},{id:"stage3",file:"./audio/bgm-stage3.mp3",tape:"TAPE 03",title:"GHOST LAND · GOTHIC ORGAN",artist:"HydroGene"},{id:"stage4",file:"./audio/bgm-stage4.mp3",tape:"TAPE 04",title:"SHIFTING SANDS · DESERT METAL",artist:"Hitctrl"},{id:"stage5",file:"./audio/bgm-stage5.mp3",tape:"TAPE 05",title:"SYNTHDESTROYER · AREA 51",artist:"Bogart VGM"},{id:"boss",file:"./audio/bgm-boss.mp3",tape:"BOSS",title:"FIGHT THEM UNTIL WE CAN'T",artist:"Zander Noriega"},{id:"bonus1",file:"./audio/bgm-bonus1.mp3",tape:"MIX-A",title:"DRAGGED THROUGH HELLFIRE",artist:"Zander Noriega"},{id:"bonus2",file:"./audio/bgm-bonus2.mp3",tape:"MIX-B",title:"HEAT CHASE · 165 BPM SHRED",artist:"MintoDog"}];class M_{constructor(){this.ctx=null,this.muted=!1,this.bgmAudio=null,this.fadingAudio=null,this.fadeTimer=null,this.currentTrackIdx=0,this.currentTrackId=null,this.bgmVolume=.44,this.sfxGain=null,this.manualOverride=!1,this.onTrackChange=null,this.petSfxBuffers={},this.petSfxLoading={}}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.muted?0:.36,this.sfxGain.connect(this.ctx.destination))}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgmAudio&&this.bgmAudio.paused&&!this.muted&&this.bgmAudio.play().catch(()=>{})}getCurrentTrack(){return _i[this.currentTrackIdx]||_i[0]}isPlayingBgm(){return!!(this.bgmAudio&&!this.bgmAudio.paused&&!this.muted)}playTrackById(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=_i.findIndex(r=>r.id===e);return s<0?this.getCurrentTrack():this.playTrackByIndex(s,{manual:t,crossfadeMs:i})}playTrackByIndex(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=(e%_i.length+_i.length)%_i.length,r=_i[s];if(this.manualOverride=t,this.currentTrackId===r.id&&this.bgmAudio)return!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{}),this.onTrackChange&&this.onTrackChange(r),r;if(this.fadeTimer&&(clearInterval(this.fadeTimer),this.fadeTimer=null),this.fadingAudio){try{this.fadingAudio.pause()}catch{}this.fadingAudio=null}const o=this.bgmAudio;this.currentTrackIdx=s,this.currentTrackId=r.id;const a=new Audio(r.file);if(a.loop=!0,a.preload="auto",a.volume=this.muted?0:o&&i>0?.02:this.bgmVolume,this.bgmAudio=a,this.muted||a.play().catch(()=>{}),o&&i>0){this.fadingAudio=o;const l=o.volume,c=12;let f=0;const u=Math.max(16,Math.floor(i/c));this.fadeTimer=setInterval(()=>{f++;const h=Math.min(1,f/c);try{o.volume=Math.max(0,l*(1-h)),!this.muted&&this.bgmAudio===a&&(a.volume=this.bgmVolume*h)}catch{}if(f>=c){clearInterval(this.fadeTimer),this.fadeTimer=null;try{o.pause()}catch{}this.fadingAudio===o&&(this.fadingAudio=null)}},u)}else if(o)try{o.pause()}catch{}return this.onTrackChange&&this.onTrackChange(r),r}playTitleMusic(){return this.manualOverride=!1,this.playTrackById("title",{manual:!1,crossfadeMs:420})}playStageMusic(e){const t=Math.max(1,Math.min(5,(e|0)+1));return this.manualOverride=!1,this.playTrackById(`stage${t}`,{manual:!1,crossfadeMs:360})}playBossMusic(){return this.manualOverride||this.currentTrackId==="boss"?this.getCurrentTrack():this.playTrackById("boss",{manual:!1,crossfadeMs:450})}nextTrack(){return this.sfxTapeClick(),this.playTrackByIndex(this.currentTrackIdx+1,{manual:!0,crossfadeMs:280})}toggleMute(){return this.muted=!this.muted,this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:.36),this.bgmAudio&&(this.bgmAudio.volume=this.muted?0:this.bgmVolume,!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{})),this.onTrackChange&&this.onTrackChange(this.getCurrentTrack()),this.muted}_osc(e,t,i,s,r=.25,o=0){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,a),i!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+s),c.gain.setValueAtTime(r,a),c.gain.exponentialRampToValueAtTime(.001,a+s),l.connect(c),c.connect(this.sfxGain),l.start(a),l.stop(a+s+.02)}_noise(e,t=.22,i=1800,s=0){if(!this.ctx||this.muted)return;const r=this.ctx.currentTime+s,o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let h=0;h<o;h++)l[h]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=a;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(i,r);const u=this.ctx.createGain();u.gain.setValueAtTime(t,r),u.gain.exponentialRampToValueAtTime(.001,r+e),c.connect(f),f.connect(u),u.connect(this.sfxGain),c.start(r),c.stop(r+e+.02)}sfxTapeClick(){this._noise(.035,.26,2200),this._osc("square",170,95,.035,.14),this._noise(.05,.12,4200,.035)}sfxWeapon(e){switch(e){case"soaker":this._noise(.07,.22,2600),this._osc("sine",680,320,.06,.14);break;case"soda":this._osc("triangle",260,520,.11,.22),this._noise(.08,.15,3400,.03);break;case"banana":this._osc("sine",420,740,.12,.2),this._osc("sine",740,380,.12,.15,.08);break;case"bat":this._noise(.09,.35,1100),this._osc("triangle",480,140,.1,.32);break;case"vacuum":this._noise(.09,.24,650),this._osc("sawtooth",140,180,.08,.12);break;case"frisbee":this._osc("sine",900,460,.09,.18),this._noise(.06,.14,3200);break;case"candle":this._noise(.14,.3,2800),this._osc("sawtooth",540,160,.12,.2);break;case"mower":this._osc("sawtooth",110,82,.16,.26),this._noise(.14,.25,900);break;case"toaster":this._osc("sine",1320,1320,.16,.22),this._osc("triangle",320,140,.1,.24);break;case"boombox":this._osc("sine",150,38,.32,.42),this._osc("sawtooth",220,55,.25,.24),this._noise(.18,.26,600);break}}sfxExplosion(){this._osc("sine",140,32,.28,.38),this._noise(.24,.36,750)}sfxHit(){this._osc("square",220,110,.05,.14)}sfxKill(){this._osc("sawtooth",320,75,.12,.2),this._noise(.08,.18,1600)}sfxRescue(){[523,659,784,1046].forEach((e,t)=>this._osc("triangle",e,e*1.02,.14,.24,t*.06))}sfxPortalOpen(){[330,440,554,659,880,1108].forEach((e,t)=>this._osc("sawtooth",e,e*1.08,.22,.18,t*.07))}sfxPickup(){this._osc("sine",580,920,.09,.22),this._osc("sine",880,1240,.1,.2,.06)}sfxHurt(){this._osc("sawtooth",190,70,.18,.32),this._noise(.12,.24,900)}_playSample(e,t,i=.65){if(this.muted||!this.ctx||!this.sfxGain)return;const s=this.petSfxBuffers[e];if(s){try{const r=this.ctx.createBufferSource();r.buffer=s;const o=this.ctx.createGain();o.gain.value=i,r.connect(o),o.connect(this.sfxGain),r.start()}catch{}return}this.petSfxLoading[e]||(this.petSfxLoading[e]=!0,fetch(t).then(r=>r.ok?r.arrayBuffer():null).then(r=>r&&this.ctx?this.ctx.decodeAudioData(r):null).then(r=>{r&&(this.petSfxBuffers[e]=r)}).catch(()=>{}))}sfxSplash(e=!1){e?(this._noise(.14,.22,1800),this._osc("sine",240,520,.12,.16),this._osc("triangle",380,640,.08,.1,.04)):(this._noise(.24,.34,1250),this._osc("sine",420,140,.18,.22),this._osc("sine",310,190,.14,.15,.06),this._osc("triangle",540,260,.1,.12,.11))}sfxPetSummon(){[523,659,784,1046,1318].forEach((e,t)=>this._osc("triangle",e,e*1.03,.13,.22,t*.045)),this._playSample("ko","./audio/pet-ko.mp3",.55)}sfxPetSpecial(e){switch(e){case"laowu":this._osc("sine",135,28,.42,.52),this._osc("sawtooth",190,42,.32,.28),this._noise(.28,.38,650),this._playSample("punch","./audio/pet-punch.mp3",.78);break;case"maodie":this._noise(.14,.34,1400),this._osc("triangle",420,95,.16,.32),this._playSample("hiss","./audio/pet-hiss.mp3",.72);break;case"oiia":this._osc("sawtooth",260,620,.18,.2),this._osc("sine",520,240,.18,.18,.1),this._playSample("chew","./audio/pet-chew.mp3",.65);break;case"popcat":[0,.09,.18].forEach(t=>this._osc("sine",340,880,.07,.26,t));break;case"huhcat":this._osc("triangle",260,660,.24,.24),this._playSample("glare","./audio/pet-glare.mp3",.68);break;case"smudge":this._osc("sine",820,360,.14,.22),this._noise(.08,.18,2800),this._playSample("hiss","./audio/pet-hiss.mp3",.55);break;case"polite":this._osc("sawtooth",1180,420,.1,.2),this._osc("sawtooth",1360,520,.1,.18,.08),this._playSample("glare","./audio/pet-glare.mp3",.6);break;case"crying":[440,554,659].forEach((t,i)=>this._osc("sine",t,t*1.02,.18,.2,i*.04)),this._playSample("ko","./audio/pet-ko.mp3",.5);break}}}const Xe=new M_;function y_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ht;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(const f in r){const u=nf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const g=nf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function nf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new $t(o,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<t;g++){const _=f.getComponent(h,g);a.setComponent(h+u,g,_)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const sf=new ft,rf=new ft;new Fe;const ta=new O;function S_(n,e,t,i){let s=n.index?n.toNonIndexed():n.clone();for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&r!=="uv"&&s.deleteAttribute(r);if(t&&t.map&&s.attributes.uv){const r=t.map.repeat.x,o=t.map.repeat.y,a=t.map.offset.x,l=t.map.offset.y;if(i){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*i[0],c.getY(f)*i[1])}else if(r!==1||o!==1||a!==0||l!==0){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*r+a,c.getY(f)*o+l)}}if(s.attributes.normal||s.computeVertexNormals(),s.applyMatrix4(e),e.determinant()<0)for(const r of["position","normal","color","uv"]){const o=s.attributes[r];if(!o)continue;const a=o.itemSize;for(let l=0;l<o.count;l+=3)for(let c=0;c<a;c++){const f=o.array[(l+1)*a+c];o.array[(l+1)*a+c]=o.array[(l+2)*a+c],o.array[(l+2)*a+c]=f}}return s}function b_(n){if(n.attributes.color)return;const e=n.attributes.position.count,t=new Float32Array(e*3).fill(1);n.setAttribute("color",new $t(t,3))}function E_(n){if(n.attributes.uv)return;const e=n.attributes.position.count;n.setAttribute("uv",new $t(new Float32Array(e*2),2))}function w_(n,e,t={}){const i=t.chunks??3,s=t.extent??60,r=new Map;let o=0,a=0;for(const c of n)c.updateMatrixWorld(!0),c.traverse(f=>{if(!f.isMesh||Array.isArray(f.material))return;let u=!0;for(let m=f;m&&m!==c.parent;m=m.parent)m.visible||(u=!1);if(!u)return;o++;const h=f.material,d=h.uuid+"|"+(f.castShadow?1:0)+(f.receiveShadow?1:0);r.has(d)||r.set(d,{material:h,cast:f.castShadow,receive:f.receiveShadow,lists:new Map});const g=r.get(d),_=m=>{ta.setFromMatrixPosition(m);const p=Qa.clamp(Math.floor((ta.x+s)/(s*2)*i),0,i-1),y=Qa.clamp(Math.floor((ta.z+s)/(s*2)*i),0,i-1),E=p+y*i;g.lists.has(E)||g.lists.set(E,[]),g.lists.get(E).push(S_(f.geometry,m,h,f.userData.uvRepeat))};if(f.isInstancedMesh){a+=1;for(let m=0;m<f.count;m++)f.getMatrixAt(m,rf),sf.multiplyMatrices(f.matrixWorld,rf),_(sf)}else a+=1,_(f.matrixWorld)});let l=0;for(const c of r.values())for(const f of c.lists.values()){const u=!!c.material.map,h=!!c.material.vertexColors;for(const _ of f)u?E_(_):_.deleteAttribute("uv"),h?b_(_):_.deleteAttribute("color");const d=f.length===1?f[0]:y_(f,!1);if(!d)continue;d.computeBoundingSphere(),d.computeBoundingBox();const g=new de(d,c.material);if(g.castShadow=c.cast,g.receiveShadow=c.receive,g.matrixAutoUpdate=!1,g.userData.batchedStatic=!0,e.add(g),l++,f.length>1)for(const _ of f)_.dispose()}return{srcMeshes:o,srcDraws:a,mergedMeshes:l}}const sl=.01,of=8,Ds=5,af=.38,Sn=[{id:"laowu",name:"老吴哈基米",moveName:"老吴撼地掌",tag:"老吴!",colorHex:"#ffa82d",colorInt:16754733,cooldown:3.4,range:11.5,windupDur:.42,attackDur:.62,scale:2.85},{id:"maodie",name:"圆头耄耋",moveName:"耄耋大比兜",tag:"大比兜!",colorHex:"#ff6e30",colorInt:16739888,cooldown:3.1,range:11,windupDur:.32,attackDur:.52,scale:2.75},{id:"oiia",name:"旋转猫 OIIA",moveName:"OIIA 永动陀螺",tag:"OIIA!",colorHex:"#55efc4",colorInt:5631940,cooldown:3.8,range:10.5,windupDur:.28,attackDur:1.25,scale:2.65},{id:"popcat",name:"啵啵猫",moveName:"无限啵啵机",tag:"POP!",colorHex:"#ffd646",colorInt:16766534,cooldown:2.7,range:15,windupDur:.24,attackDur:.68,scale:2.68},{id:"huhcat",name:"啊？猫",moveName:"疑惑冲击波",tag:"HUH?!",colorHex:"#ac8aff",colorInt:11307775,cooldown:3.6,range:11,windupDur:.34,attackDur:.55,scale:2.65},{id:"smudge",name:"餐桌白猫",moveName:"餐桌否定斩",tag:"不同意!",colorHex:"#6ee0f0",colorInt:7266544,cooldown:2.9,range:14.5,windupDur:.28,attackDur:.48,scale:2.68},{id:"polite",name:"礼貌猫",moveName:"微笑刺客斩",tag:"您好～",colorHex:"#f88ac2",colorInt:16288450,cooldown:3.5,range:12.5,windupDur:.26,attackDur:.56,scale:2.68},{id:"crying",name:"哭哭赞猫",moveName:"含泪点赞波",tag:"点赞!",colorHex:"#6cb9ff",colorInt:7125503,cooldown:4,range:10.5,windupDur:.34,attackDur:.55,scale:2.68}],na=Object.fromEntries(Sn.map(n=>[n.id,n])),lu=new ii(.68,1,28);lu.rotateX(-Math.PI/2);const cu=new _s(1,24);cu.rotateX(-Math.PI/2);const T_=new jt(.75,1.15,7.5,14,1,!0),A_=new at(.26,.08,1),R_=new at(.24,.14,1),C_=new no(.32,8,8),P_=new jt(.55,.52,.12,12),I_=new ze({color:16768853}),L_=new ze({color:9171967});class D_{constructor(e){this.hooks=e,this.pets=[],this.projectiles=[],this.vfx=[],this.carriedIds=[]}resetCampaign(){this.clearStageMeshes(),this.carriedIds=[]}clearStageMeshes(){const e=this.hooks.getWorldGroup();this.pets.length>0&&(this.carriedIds=this.pets.filter(t=>!t.exhausted&&t.state!=="despawn").map(t=>t.def.id));for(const t of this.pets)e&&e.remove(t.spr.group),t.spr.dispose();for(const t of this.projectiles)e&&e.remove(t.mesh);for(const t of this.vfx)e&&e.remove(t.mesh),t.mat&&t.mat.dispose();this.pets=[],this.projectiles=[],this.vfx=[]}respawnCarriedPets(e,t){if(!this.carriedIds.length)return;const i=[...this.carriedIds];this.carriedIds=[];for(let s=0;s<i.length;s++){const r=s/Math.max(1,i.length)*Math.PI*2;this.spawnPet(i[s],e+Math.cos(r)*2.8,t+Math.sin(r)*2.8,!0)}}rollEnemyKillDrop(e,t){if(Math.random()>=sl||this.pets.length>=of)return null;const i=new Set(this.pets.map(o=>o.def.id)),s=Sn.filter(o=>!i.has(o.id));let r;return this.pets.length===0&&Math.random()<.35?r=na.laowu:s.length>0?r=s[Math.floor(Math.random()*s.length)]:r=Sn[Math.floor(Math.random()*Sn.length)],this.spawnPet(r.id,e,t,!1)}spawnPet(e,t,i,s=!1){var u;const r=this.hooks.getWorldGroup();if(!r)return null;let o;typeof e=="number"?o=Sn[((e|0)%Sn.length+Sn.length)%Sn.length]:typeof e=="string"&&na[e]?o=na[e]:o=Sn[0];const a=(u=En.pets)==null?void 0:u[o.id];if(!a)return null;if(this.pets.length>=of){const h=this.pets.shift();r.remove(h.spr.group),h.spr.dispose(),this.carriedIds.shift()}const l=ks(a,o.scale);l.group.position.set(t,0,i),r.add(l.group);let c=null;s||(c=nl(o.tag,o.colorHex,"#140e1c"),c.position.set(0,3.35,0),l.group.add(c));const f={def:o,spr:l,badge:c,badgeTimer:s?0:2.6,state:"follow",stateTimer:0,cooldown:.75+Math.random()*.5,animPhase:Math.random()*Math.PI*2,targetPos:new O(t,0,i),startPos:new O(t,0,i),spinTick:0,popShotsLeft:0,popShotTimer:0,attackExecuted:!1,specialCount:0};return this.pets.push(f),this.carriedIds.push(o.id),s||(this._spawnSummonPillar(t,i,o.colorInt),this.hooks.spawnBurst(t,1,i,o.colorInt,18,9.5),this.hooks.sound.sfxPetSummon(),this.hooks.showToast(`🐱 召唤梗图猫：${o.name} · ${o.moveName}！`,3)),f}triggerPetSpecial(e=0){const t=this.pets[e];if(!t||t.exhausted||t.state==="despawn")return!1;const i=this.hooks.getPlayerPos(),s=this._findNearestEnemy(t.spr.group.position,28)||this._findNearestEnemy(i,28);return s?t.targetPos.copy(s.spr.group.position):t.targetPos.set(t.spr.group.position.x+2.5,0,t.spr.group.position.z-2.5),this._beginWindup(t),!0}getPetsSummary(){return this.pets.map((e,t)=>({idx:t,id:e.def.id,name:e.def.name,moveName:e.def.moveName,state:e.state,specialCount:e.specialCount,attacksLeft:Math.max(0,Ds-e.specialCount),exhausted:!!e.exhausted,x:Number(e.spr.group.position.x.toFixed(2)),z:Number(e.spr.group.position.z.toFixed(2))}))}_beginDespawn(e){const t=e.spr.group.position;e.state="despawn",e.stateTimer=af,e.exhausted=!0,e.spr.mesh.rotation.y=0,e.spr.setFrame(0),e.badge&&(e.spr.group.remove(e.badge),e.badge=null),this._spawnRing(t.x,t.z,e.def.colorInt,3.2,.42,.9),this._spawnRing(t.x,t.z,16777215,2,.3,.8),this.hooks.spawnBurst(t.x,1.2,t.z,e.def.colorInt,22,8.5),this.hooks.spawnBurst(t.x,1.4,t.z,16777215,10,6),this.hooks.showToast(`🐱 ${e.def.name} 出招 ${Ds} 次，功成退场！位置留给下一只猫～`,2.4)}_removePetAt(e){const t=this.hooks.getWorldGroup(),i=this.pets[e];if(i)if(t&&t.remove(i.spr.group),i.spr.dispose(),this.pets.splice(e,1),this.carriedIds.length>e&&this.carriedIds[e]===i.def.id)this.carriedIds.splice(e,1);else{const s=this.carriedIds.indexOf(i.def.id);s>=0&&this.carriedIds.splice(s,1)}}_findNearestEnemy(e,t){const i=this.hooks.getEnemies();let s=null,r=t;for(const o of i){if(o.dead)continue;const a=Math.hypot(o.spr.group.position.x-e.x,o.spr.group.position.z-e.z);a<r&&(r=a,s=o)}return s}_beginWindup(e){e.state="windup",e.stateTimer=e.def.windupDur,e.attackExecuted=!1,e.startPos.copy(e.spr.group.position),e.spr.setFrame(2),e.spr.setFacing(e.targetPos.x-e.spr.group.position.x),this._spawnRing(e.spr.group.position.x,e.spr.group.position.z,e.def.colorInt,2.2,e.def.windupDur+.08,.55)}_executeSpecial(e){const t=e.spr.group.position,i=e.def;e.attackExecuted=!0,e.specialCount++,e.specialCount>=Ds&&(e.exhausted=!0),e.spr.setFrame(3),this.hooks.sound.sfxPetSpecial(i.id),e.badge||(e.badge=nl(i.tag,i.colorHex,"#140e1c"),e.badge.position.set(0,3.45,0),e.spr.group.add(e.badge)),e.badgeTimer=1.1;const s=this.hooks.getEnemies();if(i.id==="laowu"){this._spawnRing(t.x,t.z,16765503,8.4,.58,.96),this._spawnRing(t.x,t.z,16743194,8.4*.72,.45,.88),this._spawnDiscFlash(t.x,t.z,16762936,8.4*.88,.34,.45),this._spawnSeismicCracks(t.x,t.z,8.4*.92,16758832,8,.65),this._spawnSummonPillar(t.x,t.z,16765503,.38),this.hooks.spawnBurst(t.x,.8,t.z,16761910,26,13.5),this.hooks.spawnBurst(t.x,.6,t.z,9136970,14,10),this.hooks.addShake(.38);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);if(c<8.4){const f=a/(c||1),u=l/(c||1),h=1-c/8.4*.32;this.hooks.damageEnemy(o,Math.round(78*h),f*19,u*19,.65)}}return}if(i.id==="maodie"){const r=e.targetPos.x-t.x,o=e.targetPos.z-t.z,a=Math.hypot(r,o);if(a>1.2){const c=Math.min(a-.8,5.2),f=t.x+r/a*c,u=t.z+o/a*c;this.hooks.pointHitsWall(f,u,.65)||(t.x=f,t.z=u)}const l=4.8;this._spawnRing(t.x,t.z,16739888,l,.42,.92),this._spawnDiscFlash(t.x,t.z,16754224,l*.78,.28,.42),this.hooks.spawnBurst(t.x,1,t.z,16743208,18,11.5),this.hooks.addShake(.24);for(const c of s){if(c.dead)continue;const f=c.spr.group.position.x-t.x,u=c.spr.group.position.z-t.z,h=Math.hypot(f,u);h<l&&this.hooks.damageEnemy(c,86,f/(h||1)*22,u/(h||1)*22,.5)}return}if(i.id==="oiia"){e.spinTick=0,this._spawnRing(t.x,t.z,5631940,4.8,.55,.88),this.hooks.spawnBurst(t.x,.8,t.z,5631940,14,9);return}if(i.id==="popcat"){e.popShotsLeft=5,e.popShotTimer=0;return}if(i.id==="huhcat"){this._spawnRing(t.x,t.z,11307775,7.2,.55,.92),this._spawnRing(t.x,t.z,16748016,7.2*.62,.42,.8),this._spawnDiscFlash(t.x,t.z,10185727,7.2*.8,.3,.35),this.hooks.spawnBurst(t.x,1,t.z,12819455,18,10);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);c<7.2&&this.hooks.damageEnemy(o,48,a/(c||1)*11,l/(c||1)*11,1.45)}return}if(i.id==="smudge"){const r=Math.atan2(e.targetPos.z-t.z,e.targetPos.x-t.x);for(const o of[-.28,0,.28]){const a=r+o;this._spawnProjectile("plate",t.x+Math.cos(a)*.9,t.z+Math.sin(a)*.9,Math.cos(a)*20,Math.sin(a)*20,44,!0,.9)}this.hooks.spawnBurst(t.x,.9,t.z,7266544,10,8);return}if(i.id==="polite"){const r=s.filter(l=>!l.dead&&Math.hypot(l.spr.group.position.x-t.x,l.spr.group.position.z-t.z)<12.5).sort((l,c)=>Math.hypot(l.spr.group.position.x-t.x,l.spr.group.position.z-t.z)-Math.hypot(c.spr.group.position.x-t.x,c.spr.group.position.z-t.z)).slice(0,3);let o=t.x,a=t.z;for(const l of r){const c=l.spr.group.position.x,f=l.spr.group.position.z;this._spawnSlashBeam(o,a,c,f,16739253,.42),this.hooks.spawnBurst(c,1,f,16748232,10,9),this.hooks.damageEnemy(l,64,(c-o)*1.4,(f-a)*1.4,.35),o=c,a=f}r.length>0&&!this.hooks.pointHitsWall(o,a,.65)&&(t.x=o,t.z=a),this._spawnRing(t.x,t.z,16288450,3.4,.35,.85);return}if(i.id==="crying"){this._spawnRing(t.x,t.z,7125503,6.2,.5,.9),this._spawnRing(t.x,t.z,16769109,6.2*.68,.4,.85),this.hooks.spawnBurst(t.x,1,t.z,8111615,16,9.5),this.hooks.healPlayer(8);for(const o of s){if(o.dead)continue;const a=o.spr.group.position.x-t.x,l=o.spr.group.position.z-t.z,c=Math.hypot(a,l);c<6.2&&this.hooks.damageEnemy(o,46,a/(c||1)*16,l/(c||1)*16,.45)}}}_spawnProjectile(e,t,i,s,r,o,a,l){const c=this.hooks.getWorldGroup();if(!c)return;const f=new de(e==="plate"?P_:C_,e==="plate"?L_:I_);f.position.set(t,.85,i),c.add(f),this.projectiles.push({kind:e,mesh:f,vx:s,vz:r,dmg:o,piercing:a,life:l,hitSet:new Set})}_spawnRing(e,t,i,s,r,o=.88){const a=this.hooks.getWorldGroup();if(!a)return;const l=new ze({color:i,transparent:!0,opacity:o,side:Pt,depthWrite:!1}),c=new de(lu,l);c.position.set(e,.14,t),c.scale.setScalar(.5),a.add(c),this.vfx.push({kind:"ring",mesh:c,mat:l,life:r,maxLife:r,maxRadius:s,startOpacity:o})}_spawnDiscFlash(e,t,i,s,r,o=.45){const a=this.hooks.getWorldGroup();if(!a)return;const l=new ze({color:i,transparent:!0,opacity:o,depthWrite:!1}),c=new de(cu,l);c.position.set(e,.09,t),c.scale.setScalar(s),a.add(c),this.vfx.push({kind:"fade",mesh:c,mat:l,life:r,maxLife:r,startOpacity:o})}_spawnSummonPillar(e,t,i,s=.58){const r=this.hooks.getWorldGroup();if(!r)return;const o=new ze({color:i,transparent:!0,opacity:.72,side:Pt,depthWrite:!1}),a=new de(T_,o);a.position.set(e,3.75,t),r.add(a),this.vfx.push({kind:"pillar",mesh:a,mat:o,life:s,maxLife:s,startOpacity:.72})}_spawnSeismicCracks(e,t,i,s,r=8,o=.65){const a=this.hooks.getWorldGroup();if(a)for(let l=0;l<r;l++){const c=l/r*Math.PI*2+(Math.random()-.5)*.25,f=i*(.68+Math.random()*.3),u=new ze({color:l%2===0?s:16773280,transparent:!0,opacity:.92,depthWrite:!1}),h=new de(A_,u);h.scale.set(1,1,f),h.position.set(e+Math.cos(c)*(f*.5),.11,t+Math.sin(c)*(f*.5)),h.rotation.y=-c+Math.PI/2,a.add(h),this.vfx.push({kind:"fade",mesh:h,mat:u,life:o,maxLife:o,startOpacity:.92})}}_spawnSlashBeam(e,t,i,s,r,o=.38){const a=this.hooks.getWorldGroup();if(!a)return;const l=i-e,c=s-t,f=Math.max(.5,Math.hypot(l,c)),u=new ze({color:r,transparent:!0,opacity:.95,depthWrite:!1}),h=new de(R_,u);h.scale.set(1,1,f),h.position.set((e+i)*.5,1,(t+s)*.5),h.rotation.y=-Math.atan2(c,l)+Math.PI/2,a.add(h),this.vfx.push({kind:"fade",mesh:h,mat:u,life:o,maxLife:o,startOpacity:.95})}update(e,t){const i=this.hooks.getPlayerPos();if(!i)return;const s=this.hooks.getEnemies(),r=this.hooks.getWorldGroup(),o=this.pets.length;for(let a=0;a<o;a++){const l=this.pets[a],c=l.spr.group.position;if(l.animPhase+=e*11,l.cooldown>0&&(l.cooldown-=e),l.badge&&l.badgeTimer>0&&(l.badgeTimer-=e,l.badge.position.y=Math.max(3.35,l.spr.mesh.position.y+1.95)+Math.sin(t*7+a)*.12,l.badgeTimer<=0&&(l.spr.group.remove(l.badge),l.badge=null)),l.state==="despawn"){l.stateTimer-=e;const f=Math.min(1,1-Math.max(0,l.stateTimer/af)),u=f<.3?1+Math.sin(f/.3*Math.PI)*.28:1,h=f<.3?u:Math.max(.02,1-(f-.3)/.7);l.spr.mesh.scale.set(l.def.scale*h,l.def.scale*h*(f<.3?1:1+(f-.3)*.5),1),l.spr.mesh.position.y=l.def.scale*.44+f*1.9,l.spr.group.children.forEach(d=>{d!==l.spr.mesh&&(d.visible=f<.25)}),l.stateTimer<=0&&(l.removeMe=!0);continue}if(l.state==="follow"){const f=a/Math.max(1,o)*Math.PI*2+t*.45,u=2.8+a%2*.85,h=i.x+Math.cos(f)*u,d=i.z+Math.sin(f)*u,g=l.cooldown<=0?this._findNearestEnemy(c,l.def.range):null;if(g){l.targetPos.copy(g.spr.group.position),this._beginWindup(l);continue}const _=h-c.x,m=d-c.z,p=Math.hypot(_,m);if(p>.35){const y=Math.min(13.5,Math.max(7.2,p*3.2)),E=c.x+_/p*y*e,v=c.z+m/p*y*e;(!this.hooks.pointHitsWall(E,v,.55)||p>10)&&(c.x=E,c.z=v),l.spr.setFacing(_),l.spr.setFrame((l.animPhase*.55|0)%2),l.spr.setHop(l.animPhase,.2)}else l.spr.setFrame(0),l.spr.setHop(l.animPhase*.4,.06);l.spr.mesh.rotation.y=0;continue}if(l.state==="windup"){l.stateTimer-=e;const f=1-Math.max(0,l.stateTimer/l.def.windupDur);if(l.spr.setFrame(2),l.def.id==="laowu"){const u=Math.sin(f*Math.PI*.65)*2.35;l.spr.mesh.position.y=l.def.scale*.44+u;const h=l.def.scale*(1+f*.22);l.spr.mesh.scale.set(h,h,1);const d=l.targetPos.x-c.x,g=l.targetPos.z-c.z,_=Math.hypot(d,g);if(_>1.8){const m=Math.min(_-1.5,9.5*e),p=c.x+d/_*m,y=c.z+g/_*m;this.hooks.pointHitsWall(p,y,.6)||(c.x=p,c.z=y)}}else{const u=1+Math.sin(f*Math.PI)*.16;l.spr.mesh.scale.set(l.def.scale*u,l.def.scale*u,1)}l.stateTimer<=0&&(l.state="attack",l.stateTimer=l.def.attackDur,this._executeSpecial(l));continue}if(l.state==="attack"){l.stateTimer-=e;const f=1-Math.max(0,l.stateTimer/l.def.attackDur);if(l.def.id==="laowu"){const u=f<.25?1-f*4:0;l.spr.mesh.position.y=l.def.scale*.42+u*.35;const h=l.def.scale*(1.28-f*.28),d=l.def.scale*(.82+f*.18);l.spr.mesh.scale.set(h,d,1)}else if(l.def.id==="oiia"){l.spr.mesh.rotation.y+=e*26;const u=1+Math.sin(t*38)*.14;l.spr.mesh.scale.set(l.def.scale*u,l.def.scale*1.04,1);const h=this._findNearestEnemy(c,9);if(h){const d=h.spr.group.position.x-c.x,g=h.spr.group.position.z-c.z,_=Math.hypot(d,g)||1,m=c.x+d/_*10.5*e,p=c.z+g/_*10.5*e;this.hooks.pointHitsWall(m,p,.6)||(c.x=m,c.z=p)}if(l.spinTick-=e,l.spinTick<=0){l.spinTick=.22,this._spawnRing(c.x,c.z,5631940,4.4,.24,.72);for(const d of s){if(d.dead)continue;const g=d.spr.group.position.x-c.x,_=d.spr.group.position.z-c.z,m=Math.hypot(g,_);m<4.5&&this.hooks.damageEnemy(d,24,g/(m||1)*7,_/(m||1)*7,.12)}}}else if(l.def.id==="popcat"&&(l.popShotTimer-=e,l.popShotsLeft>0&&l.popShotTimer<=0)){l.popShotsLeft--,l.popShotTimer=.11,l.spr.setFrame(l.popShotsLeft%2===0?3:2);const u=this._findNearestEnemy(c,18),h=u?u.spr.group.position.x:l.targetPos.x,d=u?u.spr.group.position.z:l.targetPos.z,g=Math.atan2(d-c.z,h-c.x)+(Math.random()-.5)*.16;l.spr.setFacing(Math.cos(g)),this._spawnProjectile("pop",c.x+Math.cos(g)*.8,c.z+Math.sin(g)*.8,Math.cos(g)*24,Math.sin(g)*24,34,!1,.85),this.hooks.spawnBurst(c.x+Math.cos(g)*.8,.9,c.z+Math.sin(g)*.8,16768853,4,5)}if(l.stateTimer<=0){if(l.exhausted||l.specialCount>=Ds){this._beginDespawn(l);continue}l.state="follow",l.cooldown=l.def.cooldown*(.9+Math.random()*.2),l.spr.mesh.rotation.y=0,l.spr.mesh.scale.set(l.def.scale,l.def.scale,1),l.spr.mesh.position.y=l.def.scale*.44,l.spr.setFrame(0)}}}for(let a=this.pets.length-1;a>=0;a--)this.pets[a].removeMe&&this._removePetAt(a);for(let a=this.projectiles.length-1;a>=0;a--){const l=this.projectiles[a];l.life-=e;const c=l.mesh.position;c.x+=l.vx*e,c.z+=l.vz*e,l.kind==="plate"&&(l.mesh.rotation.y+=e*16);let f=l.life<=0||this.hooks.pointHitsWall(c.x,c.z,.25);if(!f)for(const u of s){if(u.dead||l.hitSet.has(u))continue;const h=u.def.boss?2.4:1.15;if(Math.hypot(u.spr.group.position.x-c.x,u.spr.group.position.z-c.z)<h){l.hitSet.add(u);const d=Math.hypot(l.vx,l.vz)||1;if(this.hooks.damageEnemy(u,l.dmg,l.vx/d*10,l.vz/d*10,.15),this.hooks.spawnBurst(c.x,.9,c.z,l.kind==="plate"?7266544:16768853,6,6.5),!l.piercing){f=!0;break}}}f&&(r&&r.remove(l.mesh),this.projectiles.splice(a,1))}for(let a=this.vfx.length-1;a>=0;a--){const l=this.vfx[a];l.life-=e;const c=1-Math.max(0,l.life/l.maxLife);l.kind==="ring"?(l.mesh.scale.setScalar(.5+c*l.maxRadius),l.mat.opacity=(1-c)*l.startOpacity):(l.kind==="pillar"&&l.mesh.scale.set(1+c*.65,1,1+c*.65),l.mat.opacity=(1-c)*l.startOpacity),l.life<=0&&(r&&r.remove(l.mesh),l.mat.dispose(),this.vfx.splice(a,1))}}}const hs=document.getElementById("arcade-stage"),fu=document.getElementById("game-canvas"),Yt=new mx({canvas:fu,antialias:!1,powerPreference:"high-performance"});Yt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));const wt={portrait:!0,height:36,zOffset:18,lookShiftZ:3.4};function ds(){const n=Math.max(240,hs.clientWidth||window.innerWidth),e=Math.max(320,hs.clientHeight||window.innerHeight);return{w:n,h:e}}Yt.setSize(ds().w,ds().h,!1);Yt.shadowMap.enabled=!0;Yt.shadowMap.type=gl;Yt.outputColorSpace=Ct;Yt.toneMapping=Cf;Yt.toneMappingExposure=1.08;const Pn=new md,Mt=new cn(56,ds().w/ds().h,.5,240);function lo(){const{w:n,h:e}=ds(),t=n/e;if(Mt.aspect=t,wt.portrait=t<.85,wt.portrait){const i=Qa.clamp((.62-t)/.18,0,1);Mt.fov=56+2*i,wt.height=37+3.5*i,wt.zOffset=22+2*i,wt.lookShiftZ=3.2+.6*i}else Mt.fov=45,wt.height=25.5,wt.zOffset=13.2,wt.lookShiftZ=0;Mt.updateProjectionMatrix(),Yt.setSize(n,e,!1),fo()}const uu=new Ad(12375295,2892344,1.2);Pn.add(uu);const zt=new Pd(16773590,1.85);zt.position.set(28,52,26);zt.castShadow=!0;zt.shadow.mapSize.set(1024,1024);zt.shadow.camera.near=10;zt.shadow.camera.far=140;const Ks=26;zt.shadow.camera.left=-Ks;zt.shadow.camera.right=Ks;zt.shadow.camera.top=Ks;zt.shadow.camera.bottom=-Ks;zt.shadow.bias=-6e-4;zt.shadow.normalBias=0;Pn.add(zt);Pn.add(zt.target);const Or=new O(28,52,26),Tr=Ks*2/1024,U_=new O,N_=new O(0,1,0),hu=Or.clone().normalize(),Us=new O().crossVectors(N_,hu).normalize(),Ar=new O().crossVectors(hu,Us).normalize();function B_(){const n=x.player?x.player.group.position:U_.set(0,0,0);let e=n.x,t=n.z;const i=e*Us.x+t*Us.z,s=e*Ar.x+t*Ar.z,r=Math.round(i/Tr)*Tr-i,o=Math.round(s/Tr)*Tr-s;e+=r*Us.x+o*Ar.x,t+=r*Us.z+o*Ar.z,zt.target.position.set(e,0,t),zt.position.set(e+Or.x,Or.y,t+Or.z),zt.target.updateMatrixWorld()}const Vs=Mx(),co=document.getElementById("hud"),Js=document.getElementById("title-screen"),rl=document.getElementById("tape-grid"),ol=document.getElementById("weapon-strip"),F_=document.getElementById("hp-hearts"),z_=document.getElementById("score-val"),Rr=document.getElementById("active-weapon-icon"),O_=document.getElementById("active-weapon-name"),k_=document.getElementById("active-weapon-ammo"),G_=document.getElementById("key-gold"),H_=document.getElementById("key-cyan"),V_=document.getElementById("enemy-count"),ia=document.getElementById("pet-count"),W_=document.getElementById("tape-tag"),X_=document.getElementById("stage-name"),Y_=document.getElementById("saved-counter"),lf=document.getElementById("portal-status"),al=document.getElementById("toast-banner"),Nl=document.getElementById("boss-bar-wrap"),du=document.getElementById("boss-bar-fill"),ll=document.getElementById("radar-canvas"),xt=ll.getContext("2d"),cl=document.getElementById("overlay-modal"),q_=document.getElementById("modal-title"),$_=document.getElementById("modal-body"),cf=document.getElementById("modal-btns"),Bl=document.getElementById("dual-stick-controls"),Xr=document.getElementById("btn-layout"),Yr=document.getElementById("btn-layout-deck"),ff=document.getElementById("btn-next-bgm"),uf=document.getElementById("btn-title-bgm"),hf=document.getElementById("title-bgm-name"),df=document.getElementById("hero-cassette"),ji=document.getElementById("hero-cassette-img"),pf=document.getElementById("hero-tape-cat"),mf=document.getElementById("hero-tape-name"),gf=document.getElementById("hero-tape-meta"),xf=document.getElementById("active-weapon-wrap");let Ws=0;const _f=document.getElementById("vcr-counter"),vf=document.getElementById("vcr-channel"),Cs=document.getElementById("vhs-tracking-glitch"),Mf=document.getElementById("modal-osd-mode");let sa=null;function ci(){Cs&&(Cs.classList.remove("active"),Cs.offsetWidth,Cs.classList.add("active"),sa&&clearTimeout(sa),sa=setTimeout(()=>Cs.classList.remove("active"),210))}function Qs(n){const e=n||Xe.getCurrentTrack();hf&&e&&(hf.textContent=`${e.tape} · ${e.title.split("·")[0].trim()}`),df&&df.classList.toggle("reels-paused",Xe.muted)}Xe.onTrackChange=Qs;function er(){Xe.unlock();const n=Xe.nextTrack();return ci(),Qs(n),Jt(`⏭ ${n.tape} · ${n.title} (${n.artist})`,2.6),n}function pu(){document.body.classList.toggle("widescreen-mode"),ci(),Gl(),lo()}function fo(){const n=wt.portrait||window.innerWidth<=900||window.innerHeight>window.innerWidth,e="ontouchstart"in window||navigator.maxTouchPoints>0,t=typeof window.xhs<"u",i=x.mode==="playing"&&(n||e||t);Bl.style.display=i?"block":"none";const s=document.body.classList.contains("widescreen-mode");Xr&&(Xr.textContent=s?"TV 9:16":"WIDE"),Yr&&(Yr.textContent=s?"TV 9:16":"TV 9:16 / WIDE")}const qr=30,ra=4.6,oa=3.1,x={mode:"title",stageIdx:0,score:0,time:0,stageTime:0,shake:0,toastTimer:0,toastUntil:0,fireCount:0,player:null,hp:100,maxHp:100,invuln:0,slowTimer:0,weaponIdx:0,fireCd:0,ammo:{},keys:{gold:!1,cyan:!1},aimAngle:0,heroDir:"right",inWater:!1,waterZone:null,waterDepth:0,waterRippleCd:0,waterCollar:null,moveSpeedMult:1,animTime:0,batSwings:[],batSwingCount:0,sodaDetonations:[],simFrozen:!1,worldGroup:null,walls:[],waterZones:[],waterMeshes:[],enemies:[],hostages:[],pickups:[],projectiles:[],enemyProjectiles:[],vfx:[],particles:[],portalObj:null,portalPos:new O,portalOpen:!1,savedCount:0,lostCount:0,waveTimer:0,bossRef:null};function mu(){x.ammo={};for(const n of Ft)x.ammo[n.id]=n.startAmmo;x.weaponIdx=0,x.hp=x.maxHp}const bn=new Set,$r=new $e(0,0);let jr=!1;const Cr=new Ld,yf=new Kn(new O(0,1,0),0),Zi=new O,dt={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1},pt={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1};let Zr=-999;window.addEventListener("keydown",n=>{const e=n.key.toLowerCase();if(bn.add(e),x.mode!=="playing"){e==="escape"&&x.mode==="paused"&&Fl();return}e>="1"&&e<="9"?Gn(parseInt(e,10)-1):e==="0"?Gn(9):e==="q"?Gn((x.weaponIdx+Ft.length-1)%Ft.length):e==="e"?Gn((x.weaponIdx+1)%Ft.length):e==="m"?vu():e==="n"?er():(e==="p"||e==="escape")&&po()});window.addEventListener("keyup",n=>bn.delete(n.key.toLowerCase()));const oi=document.getElementById("stick-move"),Ii=document.getElementById("knob-move"),ai=document.getElementById("stick-aim"),Li=document.getElementById("knob-aim"),Pr=44;function ps(n,e,t){t.active=!1,t.id=null,t.mouseDrag=!1,t.dx=0,t.dy=0,n.classList.remove("active","firing"),n.style.left="",n.style.right="",n.style.top="",n.style.bottom="",e.style.transform="translate(0px, 0px)"}function Sf(n,e,t,i,s){const r=hs.getBoundingClientRect(),o=i-r.left,a=s-r.top,l=r.width*.5,c=53,f=60,u=n==="left"?Math.max(f,Math.min(l-16,o)):Math.max(l+16,Math.min(r.width-f,o)),h=document.getElementById("weapon-strip"),d=h?h.getBoundingClientRect().height:104,g=Math.max(150,r.height*.34),_=Math.max(g,r.height-d-c-16),m=Math.max(g,Math.min(_,a));t.ox=r.left+u,t.oy=r.top+m,e.style.left=`${Math.round(u-c)}px`,e.style.top=`${Math.round(m-c)}px`,e.style.right="auto",e.style.bottom="auto",e.classList.add("active")}function uo(){ps(oi,Ii,dt),ps(ai,Li,pt)}function Ri(n,e,t,i,s,r){let o=i-t.ox,a=s-t.oy;const l=Math.hypot(o,a),c=l>Pr?Pr:l,f=l>.001?o/l*c:0,u=l>.001?a/l*c:0;e.style.transform=`translate(${f}px, ${u}px)`,t.dx=f/Pr,t.dy=u/Pr,r&&n.classList.toggle("firing",Math.hypot(t.dx,t.dy)>.18)}hs.addEventListener("touchstart",n=>{if(Xe.unlock(),x.mode!=="playing")return;const e=hs.getBoundingClientRect();for(const t of n.changedTouches){const i=document.elementFromPoint(t.clientX,t.clientY)||n.target;if(i&&i.closest&&i.closest(".hud-panel, #weapon-strip, .hud-btns, .overlay-modal, button"))continue;n.preventDefault(),t.clientX-e.left<e.width*.5?dt.id===null&&(dt.active=!0,dt.id=t.identifier,Sf("left",oi,dt,t.clientX,t.clientY),Ri(oi,Ii,dt,t.clientX,t.clientY,!1)):pt.id===null&&(pt.active=!0,pt.id=t.identifier,Sf("right",ai,pt,t.clientX,t.clientY),Ri(ai,Li,pt,t.clientX,t.clientY,!0))}},{passive:!1});window.addEventListener("touchmove",n=>{if(dt.id===null&&pt.id===null)return;let e=!1;for(const t of n.changedTouches)t.identifier===dt.id?(Ri(oi,Ii,dt,t.clientX,t.clientY,!1),e=!0):t.identifier===pt.id&&(Ri(ai,Li,pt,t.clientX,t.clientY,!0),e=!0);e&&n.preventDefault()},{passive:!1});function gu(n){for(const e of n.changedTouches)e.identifier===dt.id&&ps(oi,Ii,dt),e.identifier===pt.id&&ps(ai,Li,pt)}window.addEventListener("touchend",gu,{passive:!0});window.addEventListener("touchcancel",gu,{passive:!0});function xu(n,e,t,i){n.addEventListener("mousedown",s=>{if(s.button!==0||x.mode!=="playing")return;s.stopPropagation(),Xe.unlock();const r=n.getBoundingClientRect();t.active=!0,t.mouseDrag=!0,t.ox=r.left+r.width*.5,t.oy=r.top+r.height*.5,n.classList.add("active"),Ri(n,e,t,s.clientX,s.clientY,i)})}xu(oi,Ii,dt,!1);xu(ai,Li,pt,!0);window.addEventListener("mousemove",n=>{if(dt.mouseDrag){Ri(oi,Ii,dt,n.clientX,n.clientY,!1);return}if(pt.mouseDrag){Ri(ai,Li,pt,n.clientX,n.clientY,!0);return}const e=fu.getBoundingClientRect();e.width>0&&e.height>0&&($r.x=(n.clientX-e.left)/e.width*2-1,$r.y=-((n.clientY-e.top)/e.height)*2+1,Zr=performance.now())});window.addEventListener("mousedown",n=>{Xe.unlock(),x.mode==="playing"&&(n.target.closest(".hud-panel, #weapon-strip, .hud-btns, #dual-stick-controls, .overlay-modal")||n.button===0&&(jr=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(jr=!1),dt.mouseDrag&&ps(oi,Ii,dt),pt.mouseDrag&&ps(ai,Li,pt)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("wheel",n=>{if(x.mode!=="playing")return;const e=n.deltaY>0?1:-1;Gn((x.weaponIdx+e+Ft.length)%Ft.length)},{passive:!0});const Xs=[{color:"#d93829",cat:"VHS-01",rating:"R",runtime:"94 MIN",en:"SUBURBAN NIGHTMARE",hero:"./ui/tape-hero-0.webp",spine:"./ui/spine-0.webp"},{color:"#1f7a73",cat:"VHS-02",rating:"PG-13",runtime:"88 MIN",en:"GILL-MAN'S BAYOU",hero:"./ui/tape-hero-1.webp",spine:"./ui/spine-1.webp"},{color:"#7c2348",cat:"VHS-03",rating:"R",runtime:"102 MIN",en:"DRACULA'S CASTLE",hero:"./ui/tape-hero-2.webp",spine:"./ui/spine-2.webp"},{color:"#d98a1c",cat:"VHS-04",rating:"PG-13",runtime:"96 MIN",en:"CURSE OF PYRAMID",hero:"./ui/tape-hero-3.webp",spine:"./ui/spine-3.webp"},{color:"#2454a3",cat:"VHS-05",rating:"R",runtime:"110 MIN",en:"AREA 51 DRIVE-IN",hero:"./ui/tape-hero-4.webp",spine:"./ui/spine-4.webp"}];Xs.forEach(n=>{const e=new Image;e.src=n.hero});function fl(n,e=!0){const t=Math.max(0,Math.min(vn.length-1,n));Ws=t;const i=vn[t],s=Xs[t]||Xs[0],r=i.title.split("·")[0].trim();ji&&(ji.src=s.hero,ji.alt=`${s.cat} ${r}`,e&&(ji.classList.remove("cassette-swap"),ji.offsetWidth,ji.classList.add("cassette-swap"))),pf&&(pf.textContent=s.cat),mf&&(mf.textContent=`${r} · ${s.en}`),gf&&(gf.textContent=`${s.rating} · ${s.runtime}`),rl.querySelectorAll(".tape-card").forEach((a,l)=>a.classList.toggle("selected",l===t)),e&&(Xe.unlock(),Xe.sfxTapeClick(),ci(),x.mode==="title"&&(Xe.playStageMusic(t),Qs()))}function j_(){rl.innerHTML="",vn.forEach((n,e)=>{const t=Xs[e]||Xs[0],i=n.title.split("·")[0].trim(),s=document.createElement("button");s.type="button",s.className="tape-card"+(e===Ws?" selected":""),s.dataset.stageIdx=String(e),s.style.backgroundImage=`url('${t.spine}')`,s.innerHTML=`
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
    `,s.addEventListener("click",()=>{fl(e,!0)}),rl.appendChild(s)}),fl(Ws,!1)}function _u(){ol.innerHTML="",Ft.forEach((n,e)=>{const t=document.createElement("div");t.className="w-slot"+(e===x.weaponIdx?" active":""),t.dataset.idx=e,t.title=`${n.name} — ${n.desc}`;const i=String(e+1).padStart(2,"0");t.innerHTML=`
      <span class="w-key">${i}</span>
      <img class="w-ico-img" src="./ui/weapon-${e}.png" alt="${n.shortName}" />
      <span class="w-amt" id="w-amt-${n.id}">${n.infinite?"∞":x.ammo[n.id]??0}</span>
    `,t.addEventListener("click",()=>{Xe.unlock(),Gn(e)}),ol.appendChild(t)})}function Gn(n){x.weaponIdx=Math.max(0,Math.min(Ft.length-1,n)),ho()}function ho(){const n=Ft[x.weaponIdx];Rr&&Rr.tagName==="IMG"&&(Rr.src=`./ui/weapon-${x.weaponIdx}.png`,Rr.alt=n.shortName),O_.textContent=n.shortName||n.name,xf&&(xf.style.borderLeftColor=n.color||"#d93829"),k_.textContent=n.infinite?"∞":String(x.ammo[n.id]??0),ol.querySelectorAll(".w-slot").forEach((t,i)=>{const s=Ft[i],r=x.ammo[s.id]??0;t.classList.toggle("active",i===x.weaponIdx),t.classList.toggle("empty",!s.infinite&&r<=0);const o=document.getElementById("w-amt-"+s.id);o&&(o.textContent=s.infinite?"∞":String(r))})}function Jt(n,e=2){al.textContent=n,al.classList.add("show"),x.toastTimer=e,x.toastUntil=performance.now()+e*1e3}function vu(){const n=Xe.toggleMute();document.getElementById("btn-mute").textContent=n?"MUTE":"VOL",Qs()}document.getElementById("btn-start-campaign").addEventListener("click",()=>{Xe.unlock(),Xe.sfxTapeClick(),Ol(Ws,!0)});document.getElementById("btn-mute").addEventListener("click",vu);ff&&ff.addEventListener("click",er);uf&&uf.addEventListener("click",n=>{n.stopPropagation(),er()});Xr&&Xr.addEventListener("click",pu);Yr&&Yr.addEventListener("click",pu);Js.addEventListener("pointerdown",()=>{Xe.unlock(),x.mode==="title"&&!Xe.currentTrackId&&Xe.playTitleMusic()},{passive:!0});document.getElementById("btn-pause").addEventListener("click",()=>{Xe.unlock(),Xe.sfxTapeClick(),x.mode==="playing"?po():x.mode==="paused"&&Fl()});function Ys(n,e,t,i="VCR OSD"){Mf&&(Mf.textContent=i),q_.textContent=n,$_.innerHTML=e,cf.innerHTML="";for(const s of t){const r=document.createElement("button");r.className=s.primary?"btn-primary":"btn-secondary",r.textContent=s.label,r.addEventListener("click",()=>{Xe.sfxTapeClick(),s.keepOpen||cl.classList.remove("open"),s.onClick()}),cf.appendChild(r)}cl.classList.add("open")}function po(){x.mode="paused",uo();const n=Xe.getCurrentTrack();Ys("❚❚ PAUSE",`当前录像带：<b>${vn[x.stageIdx].code} · ${vn[x.stageIdx].title.split("·")[0].trim()}</b><br/>当前原声：<b>${n.tape} · ${n.title}</b> (${n.artist})`,[{label:"▶ RESUME TAPE · 继续战斗",primary:!0,onClick:Fl},{label:"⏭ NEXT TAPE BGM · 切换下一首BGM",primary:!1,keepOpen:!0,onClick:()=>{er(),po()}},{label:"◀◀ RESTART TAPE · 重玩本关",primary:!1,onClick:()=>Ms(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:mo}],"STILL / PAUSE")}function Fl(){cl.classList.remove("open"),x.mode="playing",uo(),fo()}function mo(){x.mode="title",uo(),co.style.display="none",Bl.style.display="none",Js.style.display="flex",ci(),Xe.playTitleMusic()}function bf(n,e,t=!1){const i=it-1.2-e;if(n.x<-i&&(n.x=-i),n.x>i&&(n.x=i),n.z<-i&&(n.z=-i),n.z>i&&(n.z=i),!t)for(const s of x.walls){if(s.destroyed)continue;const r=s.w*.5+e,o=s.d*.5+e,a=n.x-s.x,l=n.z-s.z;if(Math.abs(a)<r&&Math.abs(l)<o){if(s.gateColor&&n===x.player.group.position&&(s.gateColor==="gold"&&x.keys.gold||s.gateColor==="cyan"&&x.keys.cyan)){s.destroyed=!0,s.mesh.visible=!1,Xe.sfxPickup(),Jt(s.gateColor==="gold"?"🔑 金钥匙大门已开启！":"🔑 青钥匙大门已开启！"),yt(s.x,1.2,s.z,s.gateColor==="gold"?16436245:62932,18);continue}const c=r-Math.abs(a),f=o-Math.abs(l);c<f?n.x+=a>=0?c:-c:n.z+=l>=0?f:-f}}}function ei(n,e,t=.25){if(Math.abs(n)>it-.8||Math.abs(e)>it-.8)return{boundary:!0};for(const i of x.walls)if(!i.destroyed&&Math.abs(n-i.x)<i.w*.5+t&&Math.abs(e-i.z)<i.d*.5+t)return i;return null}function ul(n,e,t){for(const i of x.walls){if(i.destroyed||!i.destructible)continue;const s=Math.max(0,Math.abs(n-i.x)-i.w*.5),r=Math.max(0,Math.abs(e-i.z)-i.d*.5);Math.hypot(s,r)<=t&&(i.destroyed=!0,i.mesh.visible=!1,yt(i.x,1.1,i.z,5420936,16),Math.random()<.45&&zl(Math.random()<.35?"medkit":"ammo",i.x,i.z))}}const Z_=new at(.24,.24,.24),go=420,rn=new Cl(Z_,new ze({color:16777215}),go);rn.instanceMatrix.setUsage(Eh);rn.frustumCulled=!1;rn.count=0;rn.castShadow=!1;rn.receiveShadow=!1;const Ps=new At,K_=new Ye;let Is=null;function J_(){if(Is)return Is;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.62)"),t.addColorStop(.55,"rgba(255,255,255,0.24)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Is=new to(n),Is.colorSpace=Ct,Is}const Mu=new li(1,1);Mu.rotateX(-Math.PI/2);function Q_(n,e,t,i=11.5){const s=new ze({map:J_(),color:t,transparent:!0,opacity:.22,blending:pa,depthWrite:!1,toneMapped:!1}),r=new de(Mu,s);return r.scale.set(i*2,1,i*2),r.position.set(n,.3,e),r.renderOrder=-1,r.castShadow=!1,r.receiveShadow=!1,r}function yt(n,e,t,i,s=10,r=7){for(let o=0;o<s&&!(x.particles.length>=go);o++){const a=Math.random()*Math.PI*2,l=r*(.35+Math.random()*.85);x.particles.push({x:n,y:e,z:t,color:i,scale:1,vx:Math.cos(a)*l,vy:3.5+Math.random()*5,vz:Math.sin(a)*l,life:.35+Math.random()*.3,maxLife:.65})}}const e1=.56,aa=.48,yu=new ii(.38,.54,24);yu.rotateX(-Math.PI/2);function t1(n,e){for(const t of x.waterZones)if(t.r!=null){if(Math.hypot(n-t.x,e-t.z)<t.r)return t}else if(Math.abs(n-t.x)<t.w*.5&&Math.abs(e-t.z)<t.d*.5)return t;return null}function n1(n,e){return n!=null&&n.toxic||e==="swamp"?8843180:e==="castle"?6333946:e==="pyramid"?3003583:14743551}function Ir(n,e,t=14743551,i=2.1,s=.58){const r=new ze({color:t,transparent:!0,opacity:.82,side:Pt,depthWrite:!1}),o=new de(yu,r);o.position.set(n,.165,e),o.renderOrder=3,x.worldGroup.add(o),x.vfx.push({kind:"water_ripple",mesh:o,life:s,maxLife:s,maxRadius:i})}function is(n,e,t,i,s=.32){const r=new ii(.2,.85,24);r.rotateX(-Math.PI/2);const o=new ze({color:i,transparent:!0,opacity:.85,side:Pt}),a=new de(r,o);a.position.set(n,.14,e),x.worldGroup.add(a),x.vfx.push({kind:"ring",mesh:a,life:s,maxLife:s,maxRadius:t})}function i1(n,e,t,i,s,r,o=.18){const a=new _s(i,16,-s*.5,s);a.rotateX(-Math.PI/2);const l=new ze({color:r,transparent:!0,opacity:.42,side:Pt}),c=new de(a,l);c.position.set(n,.25,e),c.rotation.y=-t,x.worldGroup.add(c),x.vfx.push({kind:"cone",mesh:c,life:o,maxLife:o})}function s1(){const n=x.particles.length;for(let e=0;e<n;e++){const t=x.particles[e];Ps.position.set(t.x,t.y,t.z),Ps.scale.setScalar(t.scale),Ps.rotation.set(0,0,0),Ps.updateMatrix(),rn.setMatrixAt(e,Ps.matrix),rn.setColorAt(e,K_.setHex(t.color))}rn.count=n,n>0&&(rn.instanceMatrix.needsUpdate=!0,rn.instanceColor&&(rn.instanceColor.needsUpdate=!0))}const Tn=new D_({getWorldGroup:()=>x.worldGroup,getPlayerPos:()=>{var n;return((n=x.player)==null?void 0:n.group.position)||null},getEnemies:()=>x.enemies,damageEnemy:(n,e,t,i,s)=>Ci(n,e,t,i,s),spawnBurst:(n,e,t,i,s,r)=>yt(n,e,t,i,s,r),addShake:n=>{x.shake=Math.max(x.shake,n)},healPlayer:n=>{x.hp=Math.min(x.maxHp,x.hp+n),qs()},showToast:(n,e)=>Jt(n,e),sound:Xe,pointHitsWall:(n,e,t)=>ei(n,e,t)});function r1(){Tn.clearStageMeshes(),x.worldGroup&&(Pn.remove(x.worldGroup),x.worldGroup.traverse(n=>{n.userData&&n.userData.batchedStatic&&n.geometry&&n.geometry.dispose()}),x.worldGroup=null),x.particles=[],rn.count=0,x.walls=[],x.waterZones=[],x.waterMeshes=[],x.enemies=[],x.hostages=[],x.pickups=[],x.projectiles=[],x.enemyProjectiles=[],x.vfx=[],x.batSwings=[],dl.length=0,x.particles=[],x.bossRef=null,Nl.style.display="none"}function zl(n,e,t,i=null){const s=ks(Vs.pickups[n],1.6);s.group.position.set(e,0,t),x.worldGroup.add(s.group),x.pickups.push({kind:n,weaponId:i,x:e,z:t,spr:s,taken:!1,phase:Math.random()*6})}function Ei(n,e,t){const i=au[n];if(!i)return null;const s=i.sprite||n,r=i.boss?5.4:Math.max(2.65,i.size*1.62),o=ks(Vs.enemies[s],r);o.group.position.set(e,0,t),x.worldGroup.add(o.group);const a={typeId:n,def:i,spr:o,hp:i.hp,maxHp:i.hp,vx:0,vz:0,flash:0,stun:0,burn:0,burnTick:0,fireCd:(i.fireRate||2)*(.5+Math.random()*.7),specialCd:2+Math.random()*2,animPhase:Math.random()*6,dead:!1};return x.enemies.push(a),i.boss&&(x.bossRef=a,Nl.style.display="block",du.style.width="100%"),a}function Ms(n){uo(),r1(),x.stageIdx=n;const e=vn[n];x.worldGroup=new Ut,Pn.add(x.worldGroup),x.worldGroup.add(rn),Pn.background=new Ye(e.skyColor),Pn.fog=new Rl(e.fogColor,62,148),zt.color.setHex(e.sunColor),uu.color.setHex(e.ambientColor);const t=o_(e),i=new de(new li(it*2+28,it*2+28),t);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,x.worldGroup.add(i);const s=[];for(const v of e.roads)s.push(l_(v,e.biome));for(const v of e.waterZones){const{group:L,waterMesh:C}=c_(v,e.biome);x.worldGroup.add(C);for(const P of[...L.children])P!==C&&s.push(P);x.waterMeshes.push(C),x.waterZones.push(v)}x.worldGroup.add(v_(e,it));const r=e.biome==="suburb"?16765286:e.biome==="swamp"?16760331:e.biome==="castle"?16743168:e.biome==="pyramid"?16752128:62932;for(const[v,L]of[[-7,31],[7,31],[-7,16],[7,16],[0,-2],[0,-34]])x.worldGroup.add(Q_(v,L,r));const o=e.biome==="castle"?"castle_wall":e.biome==="pyramid"?"sandstone":e.biome==="area51"?"lab_wall":e.biome==="swamp"?"wood_rail":"fence";for(const[v,L,C,P]of[[0,-it,it*2+2,2],[0,it,it*2+2,2],[-it,0,2,it*2],[it,0,2,it*2]]){const U=Qc(C,P,o);U.position.set(v,0,L),s.push(U)}for(const v of e.walls){const L=Qc(v.w,v.d,v.style,v.gateColor);L.position.set(v.x,0,v.z),v.destructible||v.gateColor?x.worldGroup.add(L):s.push(L),x.walls.push({...v,mesh:L,destroyed:!1})}for(const v of e.props){const L=i_(v.kind);L.position.set(v.x,0,v.z),L.rotation.y=v.rotY||0,v.scale&&v.scale!==1&&L.scale.setScalar(v.scale),s.push(L)}const a=w_(s,x.worldGroup,{chunks:3,extent:it+8});x.batchStats=a,x.portalObj=r_(),x.portalPos.set(e.portal.x,0,e.portal.z),x.portalObj.group.position.copy(x.portalPos),x.worldGroup.add(x.portalObj.group),x.portalOpen=!1,x.player=ks(Vs.hero,2.95),x.player.group.position.set(e.spawn.x,0,e.spawn.z);const l=new Ut,c=new ii(.58,.92,24);c.rotateX(-Math.PI/2);const f=new ze({color:3718648,transparent:!0,opacity:.65,side:Pt,depthWrite:!1}),u=new de(c,f);u.renderOrder=4;const h=new ii(.46,.62,24);h.rotateX(-Math.PI/2);const d=new ze({color:16777215,transparent:!0,opacity:.85,side:Pt,depthWrite:!1}),g=new de(h,d);g.position.y=.01,g.renderOrder=5,l.add(u,g),l.position.y=.165,l.visible=!1,x.player.group.add(l),x.waterCollar={group:l,outerMat:f,innerMat:d},x.inWater=!1,x.waterZone=null,x.waterDepth=0,x.waterRippleCd=0,x.moveSpeedMult=1,x.worldGroup.add(x.player.group),x.heroDir="right",kl(x.heroDir),x.hp=x.maxHp,x.invuln=1,x.stageTime=0,x.fireCd=0,x.keys={gold:!1,cyan:!1},x.savedCount=0,x.lostCount=0,x.waveTimer=3.5;const _=new ii(1.15,1.48,24);_.rotateX(-Math.PI/2);for(const v of e.hostages){const L=il.find(b=>b.id===v.type)||il[0],C=ks(Vs.hostages[v.type],2.75);C.group.position.set(v.x,0,v.z);const P=nl("HELP!","#ff006e","#ffffff");P.position.set(0,3.15,0),C.group.add(P);const U=new ze({color:3800852,transparent:!0,opacity:.42,side:Pt,depthWrite:!1}),T=new de(_,U);T.position.y=.06,C.group.add(T),x.worldGroup.add(C.group),x.hostages.push({id:v.type,name:L.name,bonus:L.bonus,spr:C,badge:P,safeRing:T,safeRingMat:U,hp:85,maxHp:85,saved:!1,dead:!1,threatened:!1,animPhase:Math.random()*6})}for(const v of e.pickups)zl(v.kind,v.x,v.z,v.weaponId||null);const m=[[-8.5,-10.5],[8.5,-11],[-4,-14.5],[4.5,-15.5],[-10.5,-5.5],[10.5,-6],[0,-18]];for(let v=0;v<m.length;v++){const L=e.roster[v%e.roster.length],C=e.spawn.x+m[v][0],P=e.spawn.z+m[v][1];ei(C,P,1.1)||Ei(L,C,P)}const p=14+n*2;for(let v=0;v<p;v++){const L=e.roster[(v+2)%e.roster.length];let C=0,P=0;for(let U=0;U<24;U++){C=(Math.random()-.5)*(it*1.75),P=(Math.random()-.5)*(it*1.75);const T=Math.hypot(C-e.spawn.x,P-e.spawn.z)>17,b=e.hostages.every(A=>Math.hypot(C-A.x,P-A.z)>6.5);if(T&&b&&!ei(C,P,1.1))break}Ei(L,C,P)}Tn.respawnCarriedPets(e.spawn.x,e.spawn.z),e.hasBoss&&e.bossSpawn&&Ei("martian_overlord",e.bossSpawn.x,e.bossSpawn.z);const y=Math.min(e.spawn.z+wt.lookShiftZ,it-12);Mt.position.set(e.spawn.x,wt.height,y-wt.lookShiftZ+wt.zOffset),Mt.lookAt(e.spawn.x,.5,y);const E=String(n+1).padStart(2,"0");W_.textContent=`VHS-${E}`,vf&&(vf.textContent=`CH-${E}`),X_.textContent=e.title.split("·")[0].trim(),x.bossMusicTriggered=!1,ho(),qs(),x.mode!=="title"&&(Xe.playStageMusic(n),ci(),Jt(`▶ VHS-${E} · ${e.title}`,2.2)),x.mode="playing",fo()}async function Ol(n,e=!1){await Ul(),e&&(x.score=0,mu()),Js.style.display="none",co.style.display="block",_u(),Ms(n),fo()}const o1=new jt(.33,.33,.66,14),Ef=new jt(.345,.345,.1,14),a1=new jt(.342,.342,.2,14),l1=new at(.2,.03,.1),c1=new ze({color:15208495,toneMapped:!1}),wf=new ze({color:15133682,toneMapped:!1}),f1=new ze({color:16777215,toneMapped:!1}),u1=new ze({color:9081763,toneMapped:!1}),la=20.5;function zn(n,e=.42,t=.42,i=.42,s="box"){const r=new Ut,o=new ze({color:n,toneMapped:!1}),a=new ze({color:16777215,toneMapped:!1});if(s==="water"){const l=new de(new at(.36,.3,.88),o),c=new de(new at(.2,.18,.45),a);c.position.set(0,.08,.1),r.add(l,c)}else if(s==="soda"){const l=new Ut,c=new de(o1,c1),f=new de(Ef,wf);f.position.y=.35;const u=new de(Ef,wf);u.position.y=-.35;const h=new de(a1,f1);h.position.y=-.02;const d=new de(l1,u1);d.position.set(.06,.41,0),l.add(c,f,u,h,d),l.scale.setScalar(1.15),r.add(l),r.userData.tumble=l}else if(s==="banana"){const l=new de(new at(.62,.22,.28),o);l.rotation.y=.35,l.position.x=-.18;const c=new de(new at(.62,.22,.28),o);c.rotation.y=-.35,c.position.x=.18;const f=new de(new at(.18,.24,.2),new ze({color:3875604}));f.position.set(-.46,0,-.1),r.add(l,c,f)}else if(s==="frisbee"){const l=new de(new jt(.46,.46,.14,14),o),c=new de(new jt(.24,.24,.16,12),a);r.add(l,c)}else if(s==="blade"){const l=new de(new at(1.7,.18,.36),o),c=new de(new at(.36,.18,1.7),o),f=new de(new jt(.26,.26,.24,10),new ze({color:16711790}));r.add(l,c,f)}else if(s==="toast"){const l=new de(new at(.54,.2,.56),o),c=new de(new at(.6,.14,.62),new ze({color:8142608}));r.add(c,l)}else if(s==="fire"){const l=new de(new Hr(.32,0),o),c=new de(new Hr(.16,0),a);r.add(l,c)}else r.add(new de(new at(e,t,i),o));return x.worldGroup.add(r),r}function Ci(n,e,t=0,i=0,s=0,r=0){if(n.dead)return;let o=e;if(n.def.ai==="shield"&&(o*=.75),n.hp-=o,n.flash=.12,n.vx+=t,n.vz+=i,s>0&&(n.stun=Math.max(n.stun,s)),r>0&&(n.burn=Math.max(n.burn,3)),Xe.sfxHit(),n.def.boss&&(du.style.width=`${Math.max(0,n.hp/n.maxHp*100)}%`),n.hp<=0){n.dead=!0;const a=n.spr.group.position;yt(a.x,.9,a.z,3800852,n.def.boss?36:12,n.def.boss?13:8),x.worldGroup.remove(n.spr.group),n.spr.dispose(),x.score+=n.def.score,Xe.sfxKill(),n.def.splitsInto&&(Ei(n.def.splitsInto,a.x-.8,a.z),Ei(n.def.splitsInto,a.x+.8,a.z)),n.def.boss&&(x.bossRef=null,Nl.style.display="none",Jt("🛸 火星母舰霸主已击毁！+3000分！",3.5),x.shake=.8),Tn.rollEnemyKillDrop(a.x,a.z),Math.random()<.18&&zl(Math.random()<.25?"medkit":"ammo",a.x,a.z)}}const Su=["right","downRight","down","downLeft","left","upLeft","up","upRight"],hl={right:0,downRight:Math.PI*.25,down:Math.PI*.5,downLeft:Math.PI*.75,left:Math.PI,upLeft:-Math.PI*.75,up:-Math.PI*.5,upRight:-Math.PI*.25},h1=6*Math.PI/180;function d1(n,e,t){if(Math.hypot(n,e)<.01)return t||"right";const i=Math.atan2(e,n);if(t&&hl[t]!==void 0){let r=i-hl[t];for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;if(Math.abs(r)<=Math.PI/8+h1)return t}const s=(Math.round(i/(Math.PI/4))%8+8)%8;return Su[s]}function kl(n){var t;if(!x.player)return;x.heroDir=n;const e=((t=Vs.hero)==null?void 0:t.keys)||{side:0,down:1,up:2,downRight:3,upRight:4};switch(n){case"up":x.player.setRow(e.up??2),x.player.setFlipX(!1);break;case"down":x.player.setRow(e.down??1),x.player.setFlipX(!1);break;case"left":x.player.setRow(e.side??0),x.player.setFlipX(!0);break;case"downRight":x.player.setRow(e.downRight??3),x.player.setFlipX(!1);break;case"downLeft":x.player.setRow(e.downRight??3),x.player.setFlipX(!0);break;case"upRight":x.player.setRow(e.upRight??4),x.player.setFlipX(!1);break;case"upLeft":x.player.setRow(e.upRight??4),x.player.setFlipX(!0);break;default:x.player.setRow(e.side??0),x.player.setFlipX(!1);break}}function bu(){const n=Ft[x.weaponIdx];if(!n.infinite&&(x.ammo[n.id]??0)<=0){Gn(0);return}x.fireCd=n.cooldown,x.fireCount++,n.infinite||(x.ammo[n.id]=Math.max(0,x.ammo[n.id]-1),ho()),Xe.sfxWeapon(n.id);const e=x.player.group.position,t=x.aimAngle,i=parseInt(n.color.slice(1),16);if(x.player.setFrame(3),n.kind==="bolt"){const s=t+(Math.random()-.5)*(n.spreadDeg*Math.PI/180),r=zn(i,.34,.24,.65,"water");r.position.set(e.x+Math.cos(s)*.9,.8,e.z+Math.sin(s)*.9),r.rotation.y=-s+Math.PI/2,x.projectiles.push({kind:"bolt",w:n,mesh:r,vx:Math.cos(s)*n.speed,vz:Math.sin(s)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="lob"){const s=zn(i,.42,.56,.42,"soda");s.position.set(e.x+Math.cos(t)*.9,.95,e.z+Math.sin(t)*.9),s.rotation.y=-t;const r=n.range/la;x.projectiles.push({kind:"soda_throw",w:n,mesh:s,vx:Math.cos(t)*la,vz:Math.sin(t)*la,life:r,maxLife:r,spin:0,trailCd:0})}else if(n.kind==="boomerang"){const s=zn(i,.65,.22,.34,"banana");s.position.set(e.x+Math.cos(t)*.9,.9,e.z+Math.sin(t)*.9),x.projectiles.push({kind:"boomerang",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:1.35,maxLife:1.35,returning:!1,hitSet:new Set})}else if(n.kind==="melee")w1(n,t);else if(n.kind==="suction"){const s=n.arcDeg*Math.PI/180;i1(e.x,e.z,t,n.range,s,i,.11);for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c<=n.range){const f=Math.atan2(Math.sin(Math.atan2(l,a)-t),Math.cos(Math.atan2(l,a)-t));if(Math.abs(f)<=s*.56){const u=a/(c||1),h=l/(c||1),d=r.def.small?n.damage*n.smallBonus:n.damage;Ci(r,d,-u*n.pullForce*.28,-h*n.pullForce*.28,.1)}}}}else if(n.kind==="ricochet"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=zn(i,.62,.14,.62,"frisbee");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),x.projectiles.push({kind:"ricochet",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,bounces:n.bounces,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="fireburst"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=zn(r%2?16730112:16769333,.36,.36,.36,"fire");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),x.projectiles.push({kind:"fireburst",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="blade"){const s=zn(14870768,1.5,.18,1.5,"blade");s.position.set(e.x+Math.cos(t)*1.1,.48,e.z+Math.sin(t)*1.1),x.projectiles.push({kind:"blade",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="dual_parallel"){const s=-Math.sin(t)*n.parallelGap,r=Math.cos(t)*n.parallelGap;for(const o of[-1,1]){const a=zn(i,.46,.22,.46,"toast");a.position.set(e.x+Math.cos(t)*.9+s*o,.9,e.z+Math.sin(t)*.9+r*o),x.projectiles.push({kind:"bolt",w:n,mesh:a,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="radial"){is(e.x,e.z,n.radius,i,.36),is(e.x,e.z,n.radius*.72,62932,.28),x.shake=Math.max(x.shake,.55);for(const s of x.enemies){if(s.dead)continue;const r=s.spr.group.position,o=r.x-e.x,a=r.z-e.z,l=Math.hypot(o,a);if(l<=n.radius){const c=o/(l||1),f=a/(l||1);Ci(s,n.damage,c*n.knockback,f*n.knockback,n.stun)}}for(let s=x.enemyProjectiles.length-1;s>=0;s--){const r=x.enemyProjectiles[s];Math.hypot(r.mesh.position.x-e.x,r.mesh.position.z-e.z)<=n.radius&&(x.worldGroup.remove(r.mesh),x.enemyProjectiles.splice(s,1))}}}function p1(n,e,t,i="range"){Xe.sfxExplosion(),x.shake=Math.max(x.shake,.34),is(n,e,t.aoeRadius,16719687,.46),is(n,e,t.aoeRadius*.78,16777215,.4),is(n,e,t.aoeRadius*.5,16757575,.32),g1(n,e,t.aoeRadius),yt(n,.8,e,16722509,22,11),yt(n,.9,e,16757575,10,9),yt(n,1,e,16777215,20,8);let s=0;ul(n,e,t.aoeRadius*.85);for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-n,l=o.z-e,c=Math.hypot(a,l);if(c<=t.aoeRadius+r.def.size*.3){const f=a/(c||1),u=l/(c||1);Ci(r,t.damage,f*t.knockback,u*t.knockback,.35),s++}}x.sodaDetonations.push({x:n,z:e,cause:i,hitCount:s,radius:t.aoeRadius,t:x.time}),x.sodaDetonations.length>20&&x.sodaDetonations.shift()}function m1(n,e,t){for(let i=0;i<2&&!(x.particles.length>=go);i++)x.particles.push({x:n+(Math.random()-.5)*.3,y:e+(Math.random()-.5)*.2,z:t+(Math.random()-.5)*.3,color:i===0?16777215:16731501,scale:.7,vx:(Math.random()-.5)*1.2,vy:1.2+Math.random()*1.2,vz:(Math.random()-.5)*1.2,life:.22+Math.random()*.12,maxLife:.34})}function g1(n,e,t){for(let s=0;s<16&&!(x.particles.length>=go);s++){const r=s/16*Math.PI*2+Math.random()*.3,o=t*(1.3+Math.random()*.9);x.particles.push({x:n,y:.45,z:e,color:s%3===0?16766686:16777215,scale:2.2,vx:Math.cos(r)*o,vy:2+Math.random()*2.5,vz:Math.sin(r)*o,life:.42+Math.random()*.18,maxLife:.6})}}const Eu=.24,gn=.18,Jn=.68,ss=-82*Math.PI/180,Kr=83*Math.PI/180,Jr=22,wu=new jt(.27,.15,1.75,10);wu.rotateZ(-Math.PI/2);const x1=new no(.27,10,8),Tu=new jt(.2,.185,.16,10);Tu.rotateZ(-Math.PI/2);const Au=new jt(.15,.085,.7,10);Au.rotateZ(-Math.PI/2);const Ru=new jt(.085,.08,.95,8);Ru.rotateZ(-Math.PI/2);const Cu=new jt(.17,.17,.12,10);Cu.rotateZ(-Math.PI/2);const _1=new at(1.5,.05,.07),ca=new ze({color:14854236,toneMapped:!1}),v1=new ze({color:9064226,toneMapped:!1}),Tf=new ze({color:1447452,toneMapped:!1}),M1=new ze({color:16773577,toneMapped:!1}),y1=new ze({color:2758152,toneMapped:!1,side:qt}),dl=[];function Ki(n,e,t,i=1.16){const s=new de(n,e);if(s.position.x=t,i){const r=new de(n,y1);r.scale.set(1.02,i,i),s.add(r)}return s}function fa(n,e,t,i){const s=new Ht,r=new Float32Array((Jr+1)*2*3),o=[];for(let c=0;c<Jr;c++){const f=c*2,u=f+1,h=f+2,d=f+3;o.push(f,u,h,u,d,h)}s.setAttribute("position",new $t(r,3)),s.setIndex(o);const a=new ze({color:n,transparent:!0,opacity:e,side:Pt,depthWrite:!1,toneMapped:!1}),l=new de(s,a);return l.position.y=t,l.renderOrder=i,l.frustumCulled=!1,l}function ua(n,e,t,i,s){const r=n.geometry.attributes.position.array;for(let o=0;o<=Jr;o++){const a=o/Jr,l=e+(t-e)*a,c=.25+.75*a,f=s-(s-i)*c,u=Math.cos(l),h=Math.sin(l),d=o*6;r[d]=u*f,r[d+1]=0,r[d+2]=h*f,r[d+3]=u*s,r[d+4]=0,r[d+5]=h*s}n.geometry.attributes.position.needsUpdate=!0}function S1(){const n=new Ut,e=fa(16756768,.55,.62,4),t=fa(16769162,.7,.66,5),i=fa(16777215,.9,.7,6);n.add(e,t,i);const s=new Ut;s.add(Ki(Cu,Tf,.42)),s.add(Ki(Ru,Tf,.92)),s.add(Ki(Au,ca,1.72)),s.add(Ki(Tu,v1,2.12,1.2)),s.add(Ki(wu,ca,3.05));const r=Ki(x1,ca,3.9,1.14);s.add(r);const o=new de(_1,M1);return o.position.set(3,.2,-.08),s.add(o),s.position.y=1.05,s.traverse(a=>{a.castShadow=!1,a.receiveShadow=!1}),n.add(s),n.visible=!1,x.worldGroup.add(n),{pivot:n,bat:s,smearOuter:e,smearMid:t,smearCore:i,parent:x.worldGroup}}function b1(){for(const e of dl)if(e.parent===x.worldGroup&&!x.batSwings.some(t=>t.rig===e))return e;const n=S1();return dl.push(n),n}function E1(n){if(n<gn){const e=n/gn,t=1-(1-e)*(1-e);return ss*t*1.06}if(n<Jn){const e=(n-gn)/(Jn-gn),t=1-Math.pow(1-e,3),i=ss*1.06;return i+(Kr-i)*t}return Kr}function w1(n,e){const t=x.batSwingCount%2===0?1:-1;x.batSwingCount++;const i=b1(),s={w:n,aim:e,dir:t,t:0,rig:i,prevOff:0,hitSet:new Set,hits:0,index:x.batSwingCount};i.pivot.visible=!0,x.batSwings.push(s),Pu(s,0)}function Af(n,e,t){const i=x.player.group.position,s=n.w,r=Math.min(e,t)-.16,o=Math.max(e,t)+.16,a=n.aim+n.dir*(e+t)*.5,l=-Math.sin(a)*n.dir,c=Math.cos(a)*n.dir;for(const f of x.enemies){if(f.dead||n.hitSet.has(f))continue;const u=f.spr.group.position,h=u.x-i.x,d=u.z-i.z,g=Math.hypot(h,d);if(g>s.range+.5+f.def.size*.35)continue;let _=n.dir*Math.atan2(Math.sin(Math.atan2(d,h)-n.aim),Math.cos(Math.atan2(d,h)-n.aim));if(g<1.3){if(_<ss-.5||_>Kr+.5)continue}else if(_<r||_>o)continue;n.hitSet.add(f),n.hits++;const m=h/(g||1),p=d/(g||1);let y=l*.75+m*.45,E=c*.75+p*.45;const v=Math.hypot(y,E)||1;y/=v,E/=v,Ci(f,s.damage,y*s.knockback,E*s.knockback,Math.max(.45,s.stun*.6)),yt(u.x,1.1,u.z,16765514,9,9),yt(u.x,1.2,u.z,16777215,6,7),x.shake=Math.max(x.shake,.26)}for(let f=x.enemyProjectiles.length-1;f>=0;f--){const u=x.enemyProjectiles[f],h=u.mesh.position.x-i.x,d=u.mesh.position.z-i.z,g=Math.hypot(h,d);if(g>s.range+.8)continue;const _=n.dir*Math.atan2(Math.sin(Math.atan2(d,h)-n.aim),Math.cos(Math.atan2(d,h)-n.aim));if(g>=1&&(_<r||_>o))continue;const m=zn(16769333,.45,.45,.45);m.position.copy(u.mesh.position),x.projectiles.push({kind:"bolt",w:{...s,damage:48,knockback:6},mesh:m,vx:Math.cos(n.aim)*28,vz:Math.sin(n.aim)*28,life:.9,hitSet:new Set}),x.worldGroup.remove(u.mesh),x.enemyProjectiles.splice(f,1),yt(m.position.x,.9,m.position.z,16777215,6,6)}}function Pu(n,e){const t=n.rig,i=x.player.group.position;n.t+=e;const s=Math.min(1,n.t/Eu),r=E1(s);t.pivot.position.set(i.x,0,i.z);const o=n.aim+n.dir*r;if(t.bat.rotation.y=-o,s<gn){const c=s/gn;t.bat.scale.set(1-.12*c,1+.1*c,1+.1*c)}else s<Jn?t.bat.scale.set(1.12,.94,.94):t.bat.scale.set(1,1,1);let a=0;if(s>=gn){const c=n.aim+n.dir*r;let f;if(s<Jn){const g=(s-gn)/(Jn-gn);f=Math.max(ss,r-1.75*Math.min(1,g*2.2+.25)),a=1}else{const g=(s-Jn)/(1-Jn);f=ss+(Kr-ss)*Math.min(1,g*1.15),a=Math.max(0,1-g)}const u=n.aim+n.dir*f,h=Math.min(u,c),d=Math.max(u,c);d-h>.03&&(ua(t.smearOuter,h,d,1,4.15),ua(t.smearMid,h+(d-h)*.18,d,2.2,4),ua(t.smearCore,h+(d-h)*.45,d,3.25,3.9))}t.smearOuter.material.opacity=.55*a,t.smearMid.material.opacity=.72*a,t.smearCore.material.opacity=.92*a,t.smearOuter.visible=t.smearMid.visible=t.smearCore.visible=a>.01;let l=1;s>.84&&(l=Math.max(.001,1-(s-.84)/.16)),t.bat.scale.multiplyScalar(l),t.bat.visible=l>.01,s>=gn&&n.prevU!==void 0&&n.prevU<=Jn+.05?Af(n,n.prevOff,r):s>=gn&&n.prevU===void 0&&Af(n,r,r),n.prevOff=r,n.prevU=s,n.u=s,n.worldAng=o}function T1(n){if(x.player)for(let e=x.batSwings.length-1;e>=0;e--){const t=x.batSwings[e];if(t.rig.parent!==x.worldGroup){x.batSwings.splice(e,1);continue}Pu(t,n),t.t>=Eu&&(t.rig.pivot.visible=!1,x.batSwings.splice(e,1))}}function pl(){if(x.hostages.filter(e=>!e.saved&&!e.dead).length===0){if(x.savedCount===0){x.mode="gameover",Ys("■ STOP — TAPE EATEN","所有邻居都被B级片怪物吃掉了……<br/><b>BE KIND, PLEASE REWIND</b>",[{label:"◀◀ REWIND & RETRY · 重玩本关",primary:!0,onClick:()=>Ms(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:mo}],"TAPE JAM");return}x.portalOpen||(x.portalOpen=!0,Xe.sfxPortalOpen(),ci(),x.stageIdx===vn.length-1&&!x.bossMusicTriggered&&(x.bossMusicTriggered=!0,Xe.playBossMusic()),Jt("▶▶ PORTAL OPEN! 快冲向北侧出口传送门！",4.5))}}const Kt={};function Lr(n,e,t){Kt[e]!==t&&(Kt[e]=t,n.textContent=t)}function qs(){const n=Math.max(0,Math.min(5,Math.ceil(x.hp/20)));if(Kt.hpSegs!==n){Kt.hpSegs=n;const i=n<=1?"crit":n<=2?"warn":"";let s="";for(let r=0;r<5;r++)s+=`<span class="hp-seg ${r<n?i:"empty"}"></span>`;F_.innerHTML=s}const e=Math.floor(x.time);if(_f&&Kt.sec!==e){Kt.sec=e;const i=String(Math.floor(e/3600)).padStart(2,"0"),s=String(Math.floor(e%3600/60)).padStart(2,"0"),r=String(e%60).padStart(2,"0");_f.textContent=`SP ${i}:${s}:${r}`}Lr(z_,"score",String(x.score).padStart(6,"0")),Kt.kg!==x.keys.gold&&(Kt.kg=x.keys.gold,G_.classList.toggle("has-gold",x.keys.gold)),Kt.kc!==x.keys.cyan&&(Kt.kc=x.keys.cyan,H_.classList.toggle("has-cyan",x.keys.cyan));let t=0;for(const i of x.enemies)i.dead||t++;if(Lr(V_,"enemies",`HOSTILES ${String(t).padStart(2,"0")}`),Lr(Y_,"saved",`救出 ${x.savedCount}/${x.hostages.length}`),Lr(lf,"portal",x.portalOpen?"▶ PORTAL OPEN!":"PORTAL LOCKED"),ia){const i=Tn.pets.length;Kt.pc!==i&&(Kt.pc=i,ia.textContent=`CATS ${i}`,ia.classList.toggle("active",i>0))}if(Kt.po!==x.portalOpen&&(Kt.po=x.portalOpen,lf.classList.toggle("open",x.portalOpen)),x.bossRef&&!x.bossRef.dead&&!x.bossMusicTriggered&&x.player){const i=x.bossRef.spr.group.position,s=x.player.group.position;if(Math.hypot(i.x-s.x,i.z-s.z)<34){x.bossMusicTriggered=!0;const r=Xe.playBossMusic();ci(),Jt(`📼 BOSS TAPE · ${r.title}`,3)}}}function A1(){const n=ll.width,e=ll.height;xt.fillStyle="#06140b",xt.fillRect(0,0,n,e),xt.strokeStyle="rgba(124, 255, 122, 0.2)",xt.lineWidth=1,xt.beginPath(),xt.moveTo(n/2,0),xt.lineTo(n/2,e),xt.moveTo(0,e/2),xt.lineTo(n,e/2),xt.stroke();const t=r=>(r+it)/(it*2)*n;xt.fillStyle="rgba(148, 163, 184, 0.35)";for(const r of x.walls){if(r.destroyed)continue;const o=t(r.x-r.w*.5),a=t(r.z-r.d*.5);xt.fillRect(o,a,Math.max(2,r.w/(it*2)*n),Math.max(2,r.d/(it*2)*e))}const i=t(x.portalPos.x),s=t(x.portalPos.z);xt.fillStyle=x.portalOpen?"#00f5d4":"#64748b",xt.beginPath(),xt.arc(i,s,x.portalOpen?5:3,0,Math.PI*2),xt.fill(),xt.fillStyle="#ff2a55";for(const r of x.enemies){if(r.dead)continue;const o=r.spr.group.position;xt.fillRect(t(o.x)-1.5,t(o.z)-1.5,r.def.boss?5:3,r.def.boss?5:3)}for(const r of x.hostages){if(r.saved||r.dead)continue;const o=r.spr.group.position;xt.fillStyle=r.threatened&&Math.floor(x.time*8)%2?"#ffe135":"#39ff14",xt.beginPath(),xt.arc(t(o.x),t(o.z),3.2,0,Math.PI*2),xt.fill()}if(x.player){const r=x.player.group.position;xt.fillStyle="#ffffff",xt.fillRect(t(r.x)-2.5,t(r.z)-2.5,5,5)}}let Rf=performance.now(),ha=1;function R1(n){if(x.time+=n,x.toastUntil>0&&performance.now()>=x.toastUntil&&(x.toastUntil=0,x.toastTimer=0,al.classList.remove("show")),x.mode!=="playing"||!x.player)return;x.stageTime+=n;const e=x.stageTime<qr,t=vn[x.stageIdx],i=x.player.group.position;let s=0,r=0;(bn.has("w")||bn.has("arrowup"))&&(r-=1),(bn.has("s")||bn.has("arrowdown"))&&(r+=1),(bn.has("a")||bn.has("arrowleft"))&&(s-=1),(bn.has("d")||bn.has("arrowright"))&&(s+=1),dt.active&&(s=dt.dx,r=dt.dy);const o=Math.hypot(s,r);o>.01&&(s/=Math.max(1,o),r/=Math.max(1,o)),x.slowTimer>0&&(x.slowTimer-=n),x.invuln>0&&(x.invuln-=n);const a=x.waterZone,l=t1(i.x,i.z),c=!!l,u=n1(l||a,t.biome);c!==x.inWater?(x.inWater=c,x.waterZone=l,x.waterRippleCd=.16,Xe.sfxSplash(!c),yt(i.x,.25,i.z,u,c?14:9,c?5.6:4.2),yt(i.x,.25,i.z,16777215,c?8:5,4),Ir(i.x,i.z,u,2,.52),Ir(i.x,i.z,16777215,2.85,.72)):x.waterZone=l;const h=c?aa:0,d=aa/.18*n;if(x.waterDepth<h?x.waterDepth=Math.min(h,x.waterDepth+d):x.waterDepth>h&&(x.waterDepth=Math.max(h,x.waterDepth-d)),x.player.setSubmerge(x.waterDepth),x.waterCollar){const A=x.waterDepth>.05;if(x.waterCollar.group.visible=A,A){const M=(.72+x.waterDepth/aa*.34)*(1+Math.sin(x.time*8)*.06);x.waterCollar.group.scale.setScalar(M),x.waterCollar.outerMat.color.setHex(u),x.waterCollar.outerMat.opacity=.55+Math.sin(x.time*6)*.12,x.waterCollar.innerMat.opacity=.78+Math.cos(x.time*9)*.12}}const g=c?e1:1,_=x.slowTimer>0?.62:1;x.moveSpeedMult=Math.min(g,_);const m=10.6*x.moveSpeedMult;i.x+=s*m*n,i.z+=r*m*n,bf(i,.72,!1),c&&(x.waterRippleCd-=n,o>.1&&x.waterRippleCd<=0?(x.waterRippleCd=.22,Ir(i.x,i.z,u,2.25,.6),Math.random()<.7&&yt(i.x,.2,i.z,u,3,3.2)):o<=.1&&x.waterRippleCd<=0&&(x.waterRippleCd=.65,Ir(i.x,i.z,u,1.75,.65)));const p=performance.now()-Zr<350;pt.active&&Math.hypot(pt.dx,pt.dy)>.16?x.aimAngle=Math.atan2(pt.dy,pt.dx):jr?(Cr.setFromCamera($r,Mt),Cr.ray.intersectPlane(yf,Zi)&&(x.aimAngle=Math.atan2(Zi.z-i.z,Zi.x-i.x))):dt.active&&Math.hypot(dt.dx,dt.dy)>.16?x.aimAngle=Math.atan2(dt.dy,dt.dx):o>.1?x.aimAngle=Math.atan2(r,s):p&&(Cr.setFromCamera($r,Mt),Cr.ray.intersectPlane(yf,Zi)&&(x.aimAngle=Math.atan2(Zi.z-i.z,Zi.x-i.x)));const y=d1(Math.cos(x.aimAngle),Math.sin(x.aimAngle),x.heroDir);kl(y),x.player.setFlash(x.invuln>0&&Math.floor(x.time*18)%2===0,16731501);const E=x.batSwings.length>0;o>.1?(x.animTime+=n*(c?7.5:11),E?x.player.setFrame(3):x.fireCd<=.05&&x.player.setFrame(1+Math.floor(x.animTime)%2),x.player.setHop(x.animTime,c?.08:.14)):(E?x.player.setFrame(3):x.fireCd<=.05&&x.player.setFrame(0),x.player.setHop(c?x.time*3.5:0,c?.045:0)),x.fireCd>0&&(x.fireCd-=n),(jr||pt.active&&Math.hypot(pt.dx,pt.dy)>.18)&&x.fireCd<=0&&bu();for(const A of x.pickups)if(!A.taken&&(A.phase+=n*4,A.spr.mesh.position.y=.65+Math.sin(A.phase)*.14,Math.hypot(A.x-i.x,A.z-i.z)<1.55)){if(A.taken=!0,A.spr.group.visible=!1,Xe.sfxPickup(),A.kind==="medkit")x.hp=Math.min(x.maxHp,x.hp+40),Jt("🍔 急救汉堡 +40 HP！",1.6);else if(A.kind==="ammo"){for(const M of Ft)M.infinite||(x.ammo[M.id]=Math.min(M.maxAmmo,(x.ammo[M.id]||0)+Math.ceil(M.ammoPickup*.55)));Jt("📦 全武器弹药补给！",1.6),ho()}else if(A.kind==="key_gold")x.keys.gold=!0,Jt("🔑 获得金钥匙！可开启金色大门！",2.4);else if(A.kind==="key_cyan")x.keys.cyan=!0,Jt("🔑 获得青钥匙！可开启青色大门！",2.4);else if(A.kind==="weapon_box"&&A.weaponId){const M=bx[A.weaponId];if(M){x.ammo[M.id]=Math.min(M.maxAmmo,(x.ammo[M.id]||0)+M.ammoPickup);const D=Ft.findIndex(Y=>Y.id===M.id);D>=0&&Gn(D),Jt(`${M.icon} 拾取 ${M.name}！`,2.2)}}}const L=Math.max(0,qr-x.stageTime),C=L>3?1:L/3;for(const A of x.hostages){if(A.saved||A.dead)continue;if(A.animPhase+=n*7,A.spr.setFrame(Math.floor(A.animPhase)%2),A.spr.setHop(A.animPhase,.08),A.badge.position.y=2.3+Math.sin(A.animPhase*1.3)*.14,A.threatened=!1,A.safeRing&&(A.safeRing.visible=e,e)){const D=.92+Math.sin(x.time*4+A.animPhase*.3)*.1;A.safeRing.scale.setScalar(D),A.safeRingMat.opacity=(.34+Math.sin(x.time*4)*.1)*C}const M=A.spr.group.position;Math.hypot(M.x-i.x,M.z-i.z)<2&&(A.saved=!0,x.savedCount++,x.score+=A.bonus,x.worldGroup.remove(A.spr.group),A.spr.dispose(),Xe.sfxRescue(),yt(M.x,1,M.z,3800852,16,8),Jt(`🎉 救出 ${A.name}！+${A.bonus}分 (${x.savedCount}/${x.hostages.length})`,2.2),pl())}if(x.portalObj.setActive(x.portalOpen,x.time),x.portalOpen&&Math.hypot(i.x-x.portalPos.x,i.z-x.portalPos.z)<2.6){if(x.stageIdx<vn.length-1){x.mode="stageclear",Xe.sfxPortalOpen();const A=vn[x.stageIdx+1];Ys(`▶▶ FAST FORWARD · VHS-0${x.stageIdx+1} CLEAR!`,`本盘录像带救出 <b>${x.savedCount}/${x.hostages.length}</b> 位邻居！<br/>累计得分：<b>${x.score}</b><br/>下一盘录像带：<b>${A.title}</b>`,[{label:"▶▶ LOAD NEXT TAPE · 播放下一关",primary:!0,onClick:()=>Ms(x.stageIdx+1)}],"FFWD >>")}else x.mode="victory",Xe.sfxPortalOpen(),Ys("★ ALL 5 TAPES CLEARED! ★",`你一路从鬼影郊区杀穿51区外星母舰，拯救了整条街区的邻居！<br/>最终高分：<b>${x.score}</b><br/><b>THANK YOU FOR RENTING!</b>`,[{label:"◀◀ REWIND CAMPAIGN · 再刷一遍",primary:!0,onClick:()=>Ol(0,!0)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:mo}],"END OF TAPE");return}x.waveTimer-=n;const P=x.enemies.filter(A=>!A.dead).length;if(x.waveTimer<=0&&P<t.maxActiveEnemies){x.waveTimer=t.waveInterval;for(let A=0;A<3;A++){const M=t.roster[Math.floor(Math.random()*t.roster.length)],D=Math.random()*Math.PI*2,Y=18+Math.random()*14,$=Math.max(-it+3,Math.min(it-3,i.x+Math.cos(D)*Y)),W=Math.max(-it+3,Math.min(it-3,i.z+Math.sin(D)*Y));ei($,W,1)||Ei(M,$,W)}}for(let A=x.enemies.length-1;A>=0;A--){const M=x.enemies[A];if(M.dead){x.enemies.splice(A,1);continue}const D=M.spr.group.position;if(M.flash>0&&(M.flash-=n),M.spr.setFlash(M.flash>0,16777215),M.burn>0&&(M.burn-=n,M.burnTick-=n,M.burnTick<=0&&(M.burnTick=.45,Ci(M,8),yt(D.x,1,D.z,16739584,3,4),M.dead)))continue;let Y=i.x,$=i.z,W=null;const j=Math.hypot(i.x-D.x,i.z-D.z);if(!e&&!M.def.boss&&j>9.5)for(const be of x.hostages){if(be.saved||be.dead)continue;const V=be.spr.group.position;if(Math.hypot(V.x-D.x,V.z-D.z)<8.5){Y=V.x,$=V.z,W=be,be.threatened=!0;break}}const X=Y-D.x,ne=$-D.z,se=Math.hypot(X,ne)||1,re=X/se,Te=ne/se;if(M.stun>0)M.stun-=n;else{let be=M.def.speed;if(M.specialCd-=n,M.def.ai==="lunge"||M.def.ai==="leaper"||M.def.ai==="charger")M.specialCd<=0&&se<14&&(M.vx+=re*13,M.vz+=Te*13,M.specialCd=2.4);else if(M.def.ai==="chainsaw")M.specialCd<=0&&se<15&&(M.vx+=re*14,M.vz+=Te*14,M.specialCd=3),ul(D.x,D.z,1.4);else if(M.def.ai==="teleport"&&M.specialCd<=0&&se<20){yt(D.x,1,D.z,9647082,10,6);const V=Math.random()*Math.PI*2;D.x=Math.max(-it+3,Math.min(it-3,i.x+Math.cos(V)*9)),D.z=Math.max(-it+3,Math.min(it-3,i.z+Math.sin(V)*9)),yt(D.x,1,D.z,16711765,10,6),M.specialCd=4.2}else M.def.ai==="stomp"&&M.specialCd<=0&&se<9&&(is(D.x,D.z,5.2,6660877,.35),j<5.2&&da(M.def.dmg),M.specialCd=3.4);if(M.def.ai==="strafe"||M.def.ai==="flank"?(D.x+=(re*.5-Te*.85)*be*n,D.z+=(Te*.5+re*.85)*be*n):M.def.ai!=="turret"&&(D.x+=re*be*n,D.z+=Te*be*n),M.def.projCol&&se<22&&(M.fireCd-=n,M.fireCd<=0)){M.fireCd=M.def.fireRate||2,M.spr.setFrame(2);const V=Math.atan2(i.z-D.z,i.x-D.x),ee=M.def.boss?8:M.def.burst||(M.def.ai==="twinbeam"?2:1);for(let ce=0;ce<ee;ce++){const te=M.def.boss?V+ce/ee*Math.PI*2:V+(ee>1?(ce/(ee-1)-.5)*.42:0),ve=zn(M.def.projCol,.38,.38,.38);ve.position.set(D.x,.9,D.z),x.enemyProjectiles.push({mesh:ve,vx:Math.cos(te)*(M.def.boss?12:13.5),vz:Math.sin(te)*(M.def.boss?12:13.5),dmg:M.def.dmg,homing:M.def.ai==="homing",life:2.8})}}}if(D.x+=M.vx*n,D.z+=M.vz*n,M.vx*=Math.pow(.05,n),M.vz*=Math.pow(.05,n),e)for(const be of x.hostages){if(be.saved||be.dead)continue;const V=be.spr.group.position,ee=D.x-V.x,ce=D.z-V.z,te=Math.hypot(ee,ce);if(te<ra){const ve=te>.001?ee/te:1,ke=te>.001?ce/te:0,Ae=-ke,st=ve,nt=Ae*re+st*Te>=0?1:-1,qe=Ae*nt,N=st*nt,Rt=(ra-te)/ra,Ge=Math.max(M.def.speed,5.5)*(1.15+Rt*1.65);D.x+=(ve*(.95+Rt*1.15)+qe*1.15)*Ge*n,D.z+=(ke*(.95+Rt*1.15)+N*1.15)*Ge*n;const He=Math.hypot(D.x-V.x,D.z-V.z);if(He<oa){const Re=He>.001?(D.x-V.x)/He:ve,ht=He>.001?(D.z-V.z)/He:ke;D.x=V.x+Re*oa,D.z=V.z+ht*oa}}}if(bf(D,M.def.size*.36,!!M.def.flying),M.animPhase+=n*(5+M.def.speed*.9),j<38?(M.spr.setFacing(re),M.spr.setFrame(Math.floor(M.animPhase)%2),M.spr.setHop(M.animPhase,M.def.flying?.22:.1),M.spr.group.visible===!1&&(M.spr.group.visible=!0)):j>46&&M.spr.group.visible&&(M.spr.group.visible=!1),j<M.def.size*.45+.55&&(da(M.def.dmg),M.def.ai==="mummy"&&(x.slowTimer=1.6)),!e&&W&&se<1.35&&(W.hp-=M.def.dmg*n*1.1,W.hp<=0)){W.dead=!0,x.lostCount++;const be=W.spr.group.position;yt(be.x,.9,be.z,16722517,14,7),x.worldGroup.remove(W.spr.group),W.spr.dispose(),Jt(`😱 ${W.name} 被怪物吃掉了！`,2.4),pl()}}for(let A=x.projectiles.length-1;A>=0;A--){const M=x.projectiles[A];M.life-=n;const D=M.mesh.position;if(M.kind==="soda_throw"||M.kind==="lob"){const ne=D.x,se=D.z,re=ne+M.vx*n,Te=se+M.vz*n;M.spin=(M.spin||0)+19*n,M.mesh.userData.tumble&&(M.mesh.userData.tumble.rotation.z=-M.spin),D.y=.95+Math.sin(M.spin*.5)*.08;let be=null,V=re,ee=Te;const ce=ei(re,Te,.3);{const te=re-ne,ve=Te-se,ke=te*te+ve*ve||1e-6;let Ae=1/0;for(const st of x.enemies){if(st.dead)continue;const nt=st.spr.group.position,qe=st.def.size*.48+.72;let N=((nt.x-ne)*te+(nt.z-se)*ve)/ke;N=Math.max(0,Math.min(1,N));const Rt=ne+te*N,Ge=se+ve*N;Math.hypot(nt.x-Rt,nt.z-Ge)<qe&&N<Ae&&(Ae=N,V=Rt,ee=Ge)}Ae<1/0&&(be="enemy")}if(!be&&ce&&(be="wall",V=ne,ee=se),!be&&M.life<=0&&(be="range",V=re,ee=Te),be){p1(V,ee,M.w,be),x.worldGroup.remove(M.mesh),x.projectiles.splice(A,1);continue}D.x=re,D.z=Te,M.trailCd-=n,M.trailCd<=0&&(M.trailCd=.035,m1(D.x,D.y,D.z));continue}if(M.kind==="boomerang"){if(M.mesh.rotation.y+=18*n,M.life<M.maxLife*.52&&(M.returning=!0),M.returning){const ne=i.x-D.x,se=i.z-D.z,re=Math.hypot(ne,se)||1;M.vx=ne/re*M.w.speed*1.15,M.vz=se/re*M.w.speed*1.15,re<1.3&&(M.life=0)}}else(M.kind==="ricochet"||M.kind==="blade")&&(M.mesh.rotation.y+=16*n);const Y=D.x+M.vx*n,$=D.z+M.vz*n,W=ei(Y,$,M.kind==="blade"?.65:.22);if(W){if(M.kind==="blade"&&W.destructible)ul(Y,$,1.8);else if(M.kind==="ricochet"&&M.bounces>0)M.bounces--,ei(Y,D.z,.22)?M.vx=-M.vx:M.vz=-M.vz,yt(D.x,.8,D.z,3800852,5,5);else if(M.kind!=="boomerang"){yt(D.x,.8,D.z,16777215,4,4),x.worldGroup.remove(M.mesh),x.projectiles.splice(A,1);continue}}else D.x=Y,D.z=$;let j=M.life<=0;const X=M.kind==="blade"?1.25:.65;for(const ne of x.enemies){if(ne.dead||M.hitSet.has(ne))continue;const se=ne.spr.group.position;if(Math.hypot(se.x-D.x,se.z-D.z)<ne.def.size*.45+X){M.hitSet.add(ne);const re=Math.hypot(M.vx,M.vz)||1;if(Ci(ne,M.w.damage,M.vx/re*(M.w.knockback||4),M.vz/re*(M.w.knockback||4),M.w.stun||0,M.w.burnDamage||0),yt(D.x,.9,D.z,parseInt(M.w.color.slice(1),16),5,6),M.kind!=="boomerang"&&M.kind!=="blade"){j=!0;break}}}j&&(x.worldGroup.remove(M.mesh),x.projectiles.splice(A,1))}for(let A=x.enemyProjectiles.length-1;A>=0;A--){const M=x.enemyProjectiles[A];M.life-=n;const D=M.mesh.position;if(M.homing){const Y=i.x-D.x,$=i.z-D.z,W=Math.hypot(Y,$)||1;M.vx+=Y/W*14*n,M.vz+=$/W*14*n;const j=Math.hypot(M.vx,M.vz);j>11&&(M.vx=M.vx/j*11,M.vz=M.vz/j*11)}if(D.x+=M.vx*n,D.z+=M.vz*n,M.life<=0||ei(D.x,D.z,.2)){x.worldGroup.remove(M.mesh),x.enemyProjectiles.splice(A,1);continue}Math.hypot(D.x-i.x,D.z-i.z)<.9&&(da(M.dmg),x.worldGroup.remove(M.mesh),x.enemyProjectiles.splice(A,1))}Tn.update(n,x.time),T1(n);for(let A=x.particles.length-1;A>=0;A--){const M=x.particles[A];M.life-=n,M.vy-=18*n,M.x+=M.vx*n,M.y=Math.max(.1,M.y+M.vy*n),M.z+=M.vz*n,M.scale=Math.max(.01,M.life/M.maxLife),M.life<=0&&x.particles.splice(A,1)}s1();for(let A=x.vfx.length-1;A>=0;A--){const M=x.vfx[A];M.life-=n;const D=1-Math.max(0,M.life/M.maxLife);M.kind==="water_ripple"?(M.mesh.scale.setScalar(.55+D*M.maxRadius),M.mesh.material.opacity=(1-D)*.78):M.kind==="ring"?(M.mesh.scale.setScalar(.5+D*M.maxRadius),M.mesh.material.opacity=(1-D)*.85):M.mesh.material.opacity=(1-D)*.45,M.life<=0&&(x.worldGroup.remove(M.mesh),x.vfx.splice(A,1))}for(const A of x.waterMeshes)A.position.y=.04+Math.sin(x.time*2.8)*.03;const U=Math.min(i.z+wt.lookShiftZ,it-12),T=i.x,b=U-wt.lookShiftZ+wt.zOffset;Mt.position.x+=(T-Mt.position.x)*Math.min(1,n*8),Mt.position.z+=(b-Mt.position.z)*Math.min(1,n*8),Mt.position.y+=(wt.height-Mt.position.y)*Math.min(1,n*8),x.shake>0&&(x.shake=Math.max(0,x.shake-n*2.4),Mt.position.x+=(Math.random()-.5)*x.shake*1.4,Mt.position.z+=(Math.random()-.5)*x.shake*1.4),Mt.lookAt(i.x,.5,U),qs(),ha+=n,ha>=.07&&(ha=0,A1())}function da(n){if(x.invuln>0||x.mode!=="playing")return;x.hp=Math.max(0,x.hp-n),x.invuln=.85,x.shake=Math.max(x.shake,.35),Xe.sfxHurt(),ci();const e=x.player.group.position;yt(e.x,.9,e.z,16722517,10,7),x.hp<=0&&(x.mode="gameover",Ys("■ STOP — TAPE EATEN",`磁带被僵尸咬断了！最终得分：<b>${x.score}</b><br/><b>BE KIND, PLEASE REWIND</b>`,[{label:"◀◀ REWIND & RETRY · 倒带重来",primary:!0,onClick:()=>Ms(x.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:mo}],"STOP ■"))}function Iu(n){requestAnimationFrame(Iu);const e=Math.min(.05,(n-Rf)/1e3);Rf=n,x.simFrozen||R1(e),B_(),Yt.render(Pn,Mt)}function Gl(){try{const n=typeof window.xhs<"u",e=typeof navigator<"u"&&/xhs|discover/i.test(navigator.userAgent||"");if(!n&&!e)return;const t=o=>{const a=Math.max(48,Math.min(118,Math.ceil(o)));document.documentElement.style.setProperty("--xhs-top-offset",a+"px")};document.documentElement.style.setProperty("--xhs-top-offset","calc(var(--safe-area-inset-top, env(safe-area-inset-top, 32px)) + 48px)");const i=window.xhs&&window.xhs.miniTool;if(!i||typeof i.getWindowInfo!="function")return;const s=o=>{const a=o&&o.data?o.data:o;if(!a||typeof a!="object")return;const l=a.menuButton&&Number(a.menuButton.bottom)||a.capsuleRect&&Number(a.capsuleRect.bottom)||a.capsule&&Number(a.capsule.bottom)||0;if(l>0){t(l+6);return}const c=Number(a.statusBarHeight)||a.safeArea&&Number(a.safeArea.top)||0;c>0&&t(c+46)},r=i.getWindowInfo({success:o=>s(o),fail:()=>{}});r&&typeof r.then=="function"&&r.then(s).catch(()=>{})}catch{}}Gl();window.addEventListener("resize",Gl);window.addEventListener("resize",lo);typeof ResizeObserver<"u"&&new ResizeObserver(()=>lo()).observe(hs);lo();mu();j_();_u();x.mode="title";co.style.display="none";Js.style.display="flex";Qs();Ul().then(()=>{x.mode==="title"&&!x.player&&(Ms(0),x.mode="title",co.style.display="none",Bl.style.display="none",Js.style.display="flex")});requestAnimationFrame(Iu);window.__GAME__={__batch:()=>x.batchStats,__perf:()=>({calls:Yt.info.render.calls,triangles:Yt.info.render.triangles,geometries:Yt.info.memory.geometries,textures:Yt.info.memory.textures,programs:Yt.info.programs.length,dpr:Yt.getPixelRatio(),lights:(()=>{let n=0,e=0;return Pn.traverse(t=>{t.isPointLight&&n++,t.isDirectionalLight&&e++}),{point:n,dir:e}})(),objects:(()=>{let n=0,e=0;return Pn.traverse(t=>{n++,t.isMesh&&e++}),{n,meshes:e}})()}),startStage:n=>Ol(n,!1),getSelectedStage:()=>Ws,selectTitleTape:n=>fl(n,!0),nextBgm:()=>er(),getBgm:()=>Xe.getCurrentTrack(),pause:()=>po(),selectWeapon:n=>Gn(n),fireOnce:()=>{x.fireCd=0,bu()},setHeroFacing:n=>{const e=String(n||"").trim(),t=Su.find(i=>i.toLowerCase()===e.toLowerCase());return t?(x.aimAngle=hl[t],Zr=-999,kl(t),window.__GAME__.getHeroState()):null},getHeroState:()=>{var t,i,s,r;const n=((i=(t=x.player)==null?void 0:t.getSpriteState)==null?void 0:i.call(t))||{row:0,frame:0,flipX:!1,submerge:0},e=(r=(s=x.player)==null?void 0:s.group)==null?void 0:r.position;return{dir:x.heroDir,row:n.row,frame:n.frame,flipX:n.flipX,submerge:n.submerge??0,inWater:x.inWater,waterDepth:x.waterDepth,moveSpeedMult:x.moveSpeedMult,pos:e?{x:e.x,z:e.z}:null}},getWaterZones:()=>x.waterZones.map(n=>({...n})),teleportToPool:(n=0,e=0)=>{const t=x.waterZones[0];return!t||!x.player?null:(x.player.group.position.set(t.x+n,0,t.z+e),Mt.position.x=t.x+n,Mt.position.z=t.z+e+wt.zOffset,window.__GAME__.getHeroState())},rescueAllHostages:()=>{for(const n of x.hostages)!n.saved&&!n.dead&&(n.saved=!0,x.savedCount++,x.score+=n.bonus,x.worldGroup.remove(n.spr.group));pl(),qs()},getStickState:()=>({move:{active:dt.active,dx:dt.dx,dy:dt.dy},aim:{active:pt.active,dx:pt.dx,dy:pt.dy},playerPos:x.player?{x:x.player.group.position.x,z:x.player.group.position.z}:null,projectiles:x.projectiles.length,fireCount:x.fireCount,portrait:wt.portrait,stageSize:ds()}),HOSTAGE_GRACE_SECONDS:qr,PET_DROP_CHANCE:sl,PET_MAX_ATTACKS:Ds,MEME_CAT_ROSTER:Sn.map(n=>({id:n.id,name:n.name,moveName:n.moveName})),getHostages:()=>x.hostages.map(n=>({id:n.id,name:n.name,x:n.spr.group.position.x,z:n.spr.group.position.z,hp:n.hp,saved:n.saved,dead:n.dead,threatened:n.threatened})),setAim:n=>(x.aimAngle=n,Zr=-999,x.aimAngle),setFrozen:n=>(x.simFrozen=!!n,x.simFrozen),getWeaponDebug:()=>({weaponId:Ft[x.weaponIdx].id,aimAngle:x.aimAngle,batSwingCount:x.batSwingCount,batSwings:x.batSwings.map(n=>({dir:n.dir,side:n.dir>0?"forehand":"backhand",u:n.u,hits:n.hits,t:n.t,index:n.index})),sodaDetonations:x.sodaDetonations.map(n=>({...n})),sodaInFlight:x.projectiles.filter(n=>n.kind==="soda_throw").map(n=>({x:n.mesh.position.x,z:n.mesh.position.z})),enemies:x.enemies.map(n=>({id:n.def.id,x:n.spr.group.position.x,z:n.spr.group.position.z,hp:n.hp,dead:n.dead,vx:n.vx,vz:n.vz,stun:n.stun}))}),clearEnemies:()=>{for(const n of x.enemies)n.dead||(n.dead=!0,x.worldGroup.remove(n.spr.group));x.enemies=[]},teleportPlayer:(n,e)=>{x.player.group.position.set(n,0,e),Mt.position.x=n,Mt.position.z=e+wt.zOffset},spawnEnemyAt:(n,e,t)=>(Ei(n||"zombie",e,t),x.enemies.length),getEnemies:()=>x.enemies.filter(n=>!n.dead).map(n=>({id:n.def.id,x:n.spr.group.position.x,z:n.spr.group.position.z})),spawnPet:(n="laowu")=>{var s;const e=(s=x.player)==null?void 0:s.group.position;if(!e)return null;const t=Tn.pets.length*.9+.4,i=Tn.spawnPet(n,e.x+Math.cos(t)*2.4,e.z+Math.sin(t)*2.4,!1);return qs(),i?{id:i.def.id,name:i.def.name,moveName:i.def.moveName}:null},triggerPetSpecial:(n=0)=>Tn.triggerPetSpecial(n),getPets:()=>Tn.getPetsSummary(),getState:()=>({mode:x.mode,stageIdx:x.stageIdx,stageTime:x.stageTime,hostageGraceActive:x.stageTime<qr,weaponId:Ft[x.weaponIdx].id,enemyCount:x.enemies.filter(n=>!n.dead).length,savedCount:x.savedCount,aliveHostages:x.hostages.filter(n=>!n.dead).length,lostCount:x.lostCount,totalHostages:x.hostages.length,portalOpen:x.portalOpen,score:x.score,hp:x.hp,enemyTypesTotal:Object.keys(au).length,hostageTypesTotal:il.length,weaponTypesTotal:Ft.length,levelCount:vn.length,petCount:Tn.pets.length,petDropChance:sl})};
