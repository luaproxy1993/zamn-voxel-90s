(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uo="174",Vf=0,ml=1,Wf=2,No=1,Xf=2,In=3,On=0,qt=1,cn=2,Zn=0,Hi=1,Ba=2,gl=3,xl=4,Yf=5,hi=100,qf=101,jf=102,$f=103,Zf=104,Kf=200,Jf=201,Qf=202,eu=203,Fa=204,Oa=205,tu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,za=0,ka=1,Ga=2,qi=3,Ha=4,Va=5,Wa=6,Xa=7,Ir=0,fu=1,uu=2,Kn=0,hu=1,du=2,pu=3,Hc=4,mu=5,gu=6,xu=7,Vc=300,ji=301,$i=302,Ya=303,qa=304,Lr=306,mi=1e3,Sn=1001,ja=1002,bt=1003,_u=1004,zs=1005,yn=1006,$r=1007,pi=1008,zn=1009,Wc=1010,Xc=1011,bs=1012,Bo=1013,gi=1014,bn=1015,Ps=1016,Fo=1017,Oo=1018,Zi=1020,Yc=35902,qc=1021,jc=1022,xn=1023,$c=1024,Zc=1025,Vi=1026,Ki=1027,zo=1028,ko=1029,Kc=1030,Go=1031,Ho=1033,dr=33776,pr=33777,mr=33778,gr=33779,$a=35840,Za=35841,Ka=35842,Ja=35843,Qa=36196,eo=37492,to=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,fo=37816,uo=37817,ho=37818,po=37819,mo=37820,go=37821,xr=36492,xo=36494,_o=36495,Jc=36283,vo=36284,Mo=36285,So=36286,vu=3200,Mu=3201,Vo=0,Su=1,$n="",wt="srgb",Ji="srgb-linear",Mr="linear",at="srgb",Ei=7680,_l=519,yu=512,bu=513,Eu=514,Qc=515,wu=516,Tu=517,Au=518,Ru=519,vl=35044,Cu=35048,Ml="300 es",Dn=2e3,Sr=2001;class ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const Ss=Math.PI/180,Es=180/Math.PI;function is(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Ve(n,e,t){return Math.max(e,Math.min(t,n))}function Wo(n,e){return(n%e+e)%e}function Pu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Iu(n,e,t){return n!==e?(t-n)/(e-n):0}function ys(n,e,t){return(1-t)*n+t*e}function Lu(n,e,t,i){return ys(n,e,1-Math.exp(-t*i))}function Du(n,e=1){return e-Math.abs(Wo(n,e*2)-e)}function Uu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Nu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fu(n,e){return n+Math.random()*(e-n)}function Ou(n){return n*(.5-Math.random())}function zu(n){n!==void 0&&(Sl=n);let e=Sl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ku(n){return n*Ss}function Gu(n){return n*Es}function Hu(n){return(n&n-1)===0&&n!==0}function Vu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xu(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),h=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*h,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*h,o*c);break;case"ZYZ":n.set(l*h,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const yo={DEG2RAD:Ss,RAD2DEG:Es,generateUUID:is,clamp:Ve,euclideanModulo:Wo,mapLinear:Pu,inverseLerp:Iu,lerp:ys,damp:Lu,pingpong:Du,smoothstep:Uu,smootherstep:Nu,randInt:Bu,randFloat:Fu,randFloatSpread:Ou,seededRandom:zu,degToRad:ku,radToDeg:Gu,isPowerOfTwo:Hu,ceilPowerOfTwo:Vu,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Xu,normalize:Gt,denormalize:zi};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,i,s,r,a,o,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],p=i[5],h=i[8],x=s[0],g=s[3],m=s[6],E=s[1],w=s[4],S=s[7],I=s[2],C=s[5],A=s[8];return r[0]=a*x+o*E+l*I,r[3]=a*g+o*w+l*C,r[6]=a*m+o*S+l*A,r[1]=c*x+f*E+u*I,r[4]=c*g+f*w+u*C,r[7]=c*m+f*S+u*A,r[2]=d*x+p*E+h*I,r[5]=d*g+p*w+h*C,r[8]=d*m+p*S+h*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*r,p=c*r-a*l,h=t*u+i*d+s*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/h;return e[0]=u*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zr.makeScale(e,t)),this}rotate(e){return this.premultiply(Zr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zr=new Be;function ef(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yu(){const n=ws("canvas");return n.style.display="block",n}const yl={};function fi(n){n in yl||(yl[n]=!0,console.warn(n))}function qu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ju(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $u(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const bl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){const n={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ji]:{primaries:e,whitePoint:i,transfer:Mr,toXYZ:bl,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:bl,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}const et=Zu();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let wi;class Ku{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=ws("canvas")),wi.width=e.width,wi.height=e.height;const i=wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ws("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bn(t[i]/255)*255):t[i]=Bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ju=0;class Xo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kr(s[a].image)):r.push(Kr(s[a]))}else r=Kr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Kr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ku.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qu=0;class Ut extends ns{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Sn,s=Sn,r=yn,a=pi,o=xn,l=zn,c=Ut.DEFAULT_ANISOTROPY,f=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=is(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Vc;Ut.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,i=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],h=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(h-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(h+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(p+1)/2,I=(m+1)/2,C=(f+d)/4,A=(u+x)/4,L=(h+g)/4;return w>S&&w>I?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=C/i,r=A/i):S>I?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=L/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=L/r),this.set(i,s,r,t),this}let E=Math.sqrt((g-h)*(g-h)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(E)<.001&&(E=1),this.x=(g-h)/E,this.y=(u-x)/E,this.z=(d-f)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eh extends ns{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ut(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class tf extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class th extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],h=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=h,e[t+3]=x;return}if(u!==x||l!==d||c!==p||f!==h){let g=1-o;const m=l*d+c*p+f*h+u*x,E=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const I=Math.sqrt(w),C=Math.atan2(I,m*E);g=Math.sin(g*C)/I,o=Math.sin(o*C)/I}const S=o*E;if(l=l*g+d*S,c=c*g+p*S,f=f*g+h*S,u=u*g+x*S,g===1-o){const I=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=I,c*=I,f*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],d=r[a+1],p=r[a+2],h=r[a+3];return e[t]=o*h+f*u+l*p-c*d,e[t+1]=l*h+f*d+c*u-o*p,e[t+2]=c*h+f*p+o*d-l*u,e[t+3]=f*h-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=d*f*u+c*p*h,this._y=c*p*u-d*f*h,this._z=c*f*h+d*p*u,this._w=c*f*u-d*p*h;break;case"YXZ":this._x=d*f*u+c*p*h,this._y=c*p*u-d*f*h,this._z=c*f*h-d*p*u,this._w=c*f*u+d*p*h;break;case"ZXY":this._x=d*f*u-c*p*h,this._y=c*p*u+d*f*h,this._z=c*f*h+d*p*u,this._w=c*f*u-d*p*h;break;case"ZYX":this._x=d*f*u-c*p*h,this._y=c*p*u+d*f*h,this._z=c*f*h-d*p*u,this._w=c*f*u+d*p*h;break;case"YZX":this._x=d*f*u+c*p*h,this._y=c*p*u+d*f*h,this._z=c*f*h-d*p*u,this._w=c*f*u-d*p*h;break;case"XZY":this._x=d*f*u-c*p*h,this._y=c*p*u-d*f*h,this._z=c*f*h+d*p*u,this._w=c*f*u+d*p*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new F,wl=new Is;class Si{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ks.copy(i.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),Gs.subVectors(this.max,fs),Ti.subVectors(e.a,fs),Ai.subVectors(e.b,fs),Ri.subVectors(e.c,fs),kn.subVectors(Ai,Ti),Gn.subVectors(Ri,Ai),ii.subVectors(Ti,Ri);let t=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-ii.z,ii.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,ii.z,0,-ii.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-ii.y,ii.x,0];return!Qr(t,Ti,Ai,Ri,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,Ti,Ai,Ri,Gs))?!1:(Hs.crossVectors(kn,Gn),t=[Hs.x,Hs.y,Hs.z],Qr(t,Ti,Ai,Ri,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new F,new F,new F,new F,new F,new F,new F,new F],hn=new F,ks=new Si,Ti=new F,Ai=new F,Ri=new F,kn=new F,Gn=new F,ii=new F,fs=new F,Gs=new F,Hs=new F,si=new F;function Qr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){si.fromArray(n,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),f=i.dot(si);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const nh=new Si,us=new F,ea=new F;class Ls{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);const t=us.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(us,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(ea)),this.expandByPoint(us.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new F,ta=new F,Vs=new F,Hn=new F,na=new F,Ws=new F,ia=new F;class nf{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ta.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Vs),o=Hn.dot(this.direction),l=-Hn.dot(Vs),c=Hn.lengthSq(),f=Math.abs(1-a*a);let u,d,p,h;if(f>0)if(u=a*l-o,d=a*o-l,h=r*f,u>=0)if(d>=-h)if(d<=h){const x=1/f;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-h?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=h?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ta).addScaledVector(Vs,d),p}intersectSphere(e,t){An.subVectors(e.center,this.origin);const i=An.dot(this.direction),s=An.dot(An)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,i,s,r){na.subVectors(t,e),Ws.subVectors(i,e),ia.crossVectors(na,Ws);let a=this.direction.dot(ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,e);const l=o*this.direction.dot(Ws.crossVectors(Hn,Ws));if(l<0)return null;const c=o*this.direction.dot(na.cross(Hn));if(c<0||l+c>a)return null;const f=-o*Hn.dot(ia);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,s,r,a,o,l,c,f,u,d,p,h,x,g){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,u,d,p,h,x,g)}set(e,t,i,s,r,a,o,l,c,f,u,d,p,h,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=h,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*f,p=a*u,h=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+h*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=h+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*f,p=l*u,h=c*f,x=c*u;t[0]=d+x*o,t[4]=h*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-h,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*f,p=l*u,h=c*f,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=h+p*o,t[1]=p+h*o,t[5]=a*f,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*f,p=a*u,h=o*f,x=o*u;t[0]=l*f,t[4]=h*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-h,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,h=o*l,x=o*c;t[0]=l*f,t[4]=x-d*u,t[8]=h*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+h,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,p=a*c,h=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=a*f,t[9]=p*u-h,t[2]=h*u-p,t[6]=o*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ih,e,sh)}lookAt(e,t,i){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Vn.crossVectors(i,Kt),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Vn.crossVectors(i,Kt)),Vn.normalize(),Xs.crossVectors(Kt,Vn),s[0]=Vn.x,s[4]=Xs.x,s[8]=Kt.x,s[1]=Vn.y,s[5]=Xs.y,s[9]=Kt.y,s[2]=Vn.z,s[6]=Xs.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],p=i[13],h=i[2],x=i[6],g=i[10],m=i[14],E=i[3],w=i[7],S=i[11],I=i[15],C=s[0],A=s[4],L=s[8],b=s[12],v=s[1],P=s[5],O=s[9],k=s[13],Y=s[2],$=s[6],X=s[10],J=s[14],V=s[3],oe=s[7],de=s[11],pe=s[15];return r[0]=a*C+o*v+l*Y+c*V,r[4]=a*A+o*P+l*$+c*oe,r[8]=a*L+o*O+l*X+c*de,r[12]=a*b+o*k+l*J+c*pe,r[1]=f*C+u*v+d*Y+p*V,r[5]=f*A+u*P+d*$+p*oe,r[9]=f*L+u*O+d*X+p*de,r[13]=f*b+u*k+d*J+p*pe,r[2]=h*C+x*v+g*Y+m*V,r[6]=h*A+x*P+g*$+m*oe,r[10]=h*L+x*O+g*X+m*de,r[14]=h*b+x*k+g*J+m*pe,r[3]=E*C+w*v+S*Y+I*V,r[7]=E*A+w*P+S*$+I*oe,r[11]=E*L+w*O+S*X+I*de,r[15]=E*b+w*k+S*J+I*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],p=e[14],h=e[3],x=e[7],g=e[11],m=e[15];return h*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*f-r*l*f)+g*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*f-i*c*f)+m*(-s*o*f-t*l*u+t*o*d+s*a*u-i*a*d+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],p=e[11],h=e[12],x=e[13],g=e[14],m=e[15],E=u*g*c-x*d*c+x*l*p-o*g*p-u*l*m+o*d*m,w=h*d*c-f*g*c-h*l*p+a*g*p+f*l*m-a*d*m,S=f*x*c-h*u*c+h*o*p-a*x*p-f*o*m+a*u*m,I=h*u*l-f*x*l-h*o*d+a*x*d+f*o*g-a*u*g,C=t*E+i*w+s*S+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=E*A,e[1]=(x*d*r-u*g*r-x*s*p+i*g*p+u*s*m-i*d*m)*A,e[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*m+i*l*m)*A,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*A,e[4]=w*A,e[5]=(f*g*r-h*d*r+h*s*p-t*g*p-f*s*m+t*d*m)*A,e[6]=(h*l*r-a*g*r-h*s*c+t*g*c+a*s*m-t*l*m)*A,e[7]=(a*d*r-f*l*r+f*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=S*A,e[9]=(h*u*r-f*x*r-h*i*p+t*x*p+f*i*m-t*u*m)*A,e[10]=(a*x*r-h*o*r+h*i*c-t*x*c-a*i*m+t*o*m)*A,e[11]=(f*o*r-a*u*r-f*i*c+t*u*c+a*i*p-t*o*p)*A,e[12]=I*A,e[13]=(f*x*s-h*u*s+h*i*d-t*x*d-f*i*g+t*u*g)*A,e[14]=(h*o*s-a*x*s-h*i*l+t*x*l+a*i*g-t*o*g)*A,e[15]=(a*u*s-f*o*s+f*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,d=r*c,p=r*f,h=r*u,x=a*f,g=a*u,m=o*u,E=l*c,w=l*f,S=l*u,I=i.x,C=i.y,A=i.z;return s[0]=(1-(x+m))*I,s[1]=(p+S)*I,s[2]=(h-w)*I,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(d+m))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(h+w)*A,s[9]=(g-E)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ci.set(s[0],s[1],s[2]).length();const a=Ci.set(s[4],s[5],s[6]).length(),o=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const c=1/r,f=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=f,dn.elements[5]*=f,dn.elements[6]*=f,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Dn){const l=this.elements,c=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let p,h;if(o===Dn)p=-(a+r)/(a-r),h=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),h=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Dn){const l=this.elements,c=1/(t-e),f=1/(i-s),u=1/(a-r),d=(t+e)*c,p=(i+s)*f;let h,x;if(o===Dn)h=(a+r)*u,x=-2*u;else if(o===Sr)h=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ci=new F,dn=new ot,ih=new F(0,0,0),sh=new F(1,1,1),Vn=new F,Xs=new F,Kt=new F,Tl=new ot,Al=new Is;class _n{constructor(e=0,t=0,i=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Yo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rh=0;const Rl=new F,Pi=new Is,Rn=new ot,Ys=new F,hs=new F,ah=new F,oh=new Is,Cl=new F(1,0,0),Pl=new F(0,1,0),Il=new F(0,0,1),Ll={type:"added"},lh={type:"removed"},Ii={type:"childadded",child:null},sa={type:"childremoved",child:null};class Et extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new F,t=new _n,i=new Is,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Be}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(Cl,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Il,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cl,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Il,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ys.copy(e):Ys.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(hs,Ys,this.up):Rn.lookAt(Ys,hs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lh),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,ah),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,oh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),h=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=s,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new F,Cn=new F,ra=new F,Pn=new F,Li=new F,Di=new F,Dl=new F,aa=new F,oa=new F,la=new F,ca=new vt,fa=new vt,ua=new vt;class gn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),Cn.subVectors(i,t),ra.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Cn),l=pn.dot(ra),c=Cn.dot(Cn),f=Cn.dot(ra),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*f)*d,h=(a*f-o*l)*d;return r.set(1-p-h,h,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ca.setScalar(0),fa.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,i),ua.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ca,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),Cn.subVectors(e,t),pn.cross(Cn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),pn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Li.subVectors(s,i),Di.subVectors(r,i),aa.subVectors(e,i);const l=Li.dot(aa),c=Di.dot(aa);if(l<=0&&c<=0)return t.copy(i);oa.subVectors(e,s);const f=Li.dot(oa),u=Di.dot(oa);if(f>=0&&u<=f)return t.copy(s);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Li,a);la.subVectors(e,r);const p=Li.dot(la),h=Di.dot(la);if(h>=0&&p<=h)return t.copy(r);const x=p*c-l*h;if(x<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Di,o);const g=f*h-p*u;if(g<=0&&u-f>=0&&p-h>=0)return Dl.subVectors(r,s),o=(u-f)/(u-f+(p-h)),t.copy(s).addScaledVector(Dl,o);const m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(Li,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Wo(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ha(a,r,e+1/3),this.g=ha(a,r,e),this.b=ha(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const i=sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return et.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ve(Ot.r*255,0,255))*65536+Math.round(Ve(Ot.g*255,0,255))*256+Math.round(Ve(Ot.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=wt){et.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(qs);const i=ys(Wn.h,qs.h,t),s=ys(Wn.s,qs.s,t),r=ys(Wn.l,qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new ke;ke.NAMES=sf;let ch=0;class ss extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Hi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mt extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new F,js=new He;let fh=0;class jt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}}class rf extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class af extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let uh=0;const on=new ot,da=new Et,Ui=new F,Jt=new Si,ds=new Si,Rt=new F;class $t extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ef(e)?af:rf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,i){return on.makeTranslation(e,t,i),this.applyMatrix4(on),this}scale(e,t,i){return on.makeScale(e,t,i),this.applyMatrix4(on),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Jt.min,ds.min),Jt.expandByPoint(Rt),Rt.addVectors(Jt.max,ds.max),Jt.expandByPoint(Rt)):(Jt.expandByPoint(ds.min),Jt.expandByPoint(ds.max))}Jt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Rt.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(e,c),Rt.add(Ui)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;const c=new F,f=new F,u=new F,d=new He,p=new He,h=new He,x=new F,g=new F;function m(L,b,v){c.fromBufferAttribute(i,L),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),h.fromBufferAttribute(r,v),f.sub(c),u.sub(c),p.sub(d),h.sub(d);const P=1/(p.x*h.y-h.x*p.y);isFinite(P)&&(x.copy(f).multiplyScalar(h.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-h.x).multiplyScalar(P),o[L].add(x),o[b].add(x),o[v].add(x),l[L].add(g),l[b].add(g),l[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,b=E.length;L<b;++L){const v=E[L],P=v.start,O=v.count;for(let k=P,Y=P+O;k<Y;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const w=new F,S=new F,I=new F,C=new F;function A(L){I.fromBufferAttribute(s,L),C.copy(I);const b=o[L];w.copy(b),w.sub(I.multiplyScalar(I.dot(b))).normalize(),S.crossVectors(C,b);const P=S.dot(l[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,P)}for(let L=0,b=E.length;L<b;++L){const v=E[L],P=v.start,O=v.count;for(let k=P,Y=P+O;k<Y;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,f=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){const h=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let p=0,h=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let m=0;m<f;m++)d[h++]=c[p++]}return new jt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new ot,ri=new nf,$s=new Ls,Nl=new F,Zs=new F,Ks=new F,Js=new F,pa=new F,Qs=new F,Bl=new F,er=new F;class be extends Et{constructor(e=new $t,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=o[l],u=r[l];f!==0&&(pa.fromBufferAttribute(u,e),a?Qs.addScaledVector(pa,f):Qs.addScaledVector(pa.sub(t),f))}t.add(Qs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!($s.containsPoint(ri.origin)===!1&&(ri.intersectSphere($s,Nl)===null||ri.origin.distanceToSquared(Nl)>(e.far-e.near)**2))&&(Ul.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Ul),!(i.boundingBox!==null&&ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,x=d.length;h<x;h++){const g=d[h],m=a[g.materialIndex],E=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=E,I=w;S<I;S+=3){const C=o.getX(S),A=o.getX(S+1),L=o.getX(S+2);s=tr(this,m,e,i,c,f,u,C,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const h=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=h,m=x;g<m;g+=3){const E=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);s=tr(this,a,e,i,c,f,u,E,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,x=d.length;h<x;h++){const g=d[h],m=a[g.materialIndex],E=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=E,I=w;S<I;S+=3){const C=S,A=S+1,L=S+2;s=tr(this,m,e,i,c,f,u,C,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const h=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=h,m=x;g<m;g+=3){const E=g,w=g+1,S=g+2;s=tr(this,a,e,i,c,f,u,E,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function hh(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===On,o),l===null)return null;er.copy(o),er.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(er);return c<t.near||c>t.far?null:{distance:c,point:er.clone(),object:n}}function tr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Zs),n.getVertexPosition(l,Ks),n.getVertexPosition(c,Js);const f=hh(n,e,t,i,Zs,Ks,Js,Bl);if(f){const u=new F;gn.getBarycoord(Bl,Zs,Ks,Js,u),s&&(f.uv=gn.getInterpolatedAttribute(s,o,l,c,u,new He)),r&&(f.uv1=gn.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(f.normal=gn.getInterpolatedAttribute(a,o,l,c,u,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};gn.getNormal(Zs,Ks,Js,d.normal),f.face=d,f.barycoord=u}return f}class ct extends $t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,p=0;h("z","y","x",-1,-1,i,t,e,a,r,0),h("z","y","x",1,-1,i,t,-e,a,r,1),h("x","z","y",1,1,e,i,t,s,a,2),h("x","z","y",1,-1,e,i,-t,s,a,3),h("x","y","z",1,-1,e,t,i,s,r,4),h("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(u,2));function h(x,g,m,E,w,S,I,C,A,L,b){const v=S/A,P=I/L,O=S/2,k=I/2,Y=C/2,$=A+1,X=L+1;let J=0,V=0;const oe=new F;for(let de=0;de<X;de++){const pe=de*P-k;for(let Ne=0;Ne<$;Ne++){const Ze=Ne*v-O;oe[x]=Ze*E,oe[g]=pe*w,oe[m]=Y,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[g]=0,oe[m]=C>0?1:-1,f.push(oe.x,oe.y,oe.z),u.push(Ne/A),u.push(1-de/L),J+=1}}for(let de=0;de<L;de++)for(let pe=0;pe<A;pe++){const Ne=d+pe+$*de,Ze=d+pe+$*(de+1),q=d+(pe+1)+$*(de+1),ie=d+(pe+1)+$*de;l.push(Ne,Ze,ie),l.push(Ze,q,ie),V+=6}o.addGroup(p,V,b),p+=V,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ht(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const s in i)e[s]=i[s]}return e}function dh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function of(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const ph={clone:Qi,merge:Ht};var mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lf extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new F,Fl=new He,Ol=new He;class ln extends lf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Fl,Ol),t.subVectors(Ol,Fl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Bi=1;class xh extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Ni,Bi,e,t);s.layers=this.layers,this.add(s);const r=new ln(Ni,Bi,e,t);r.layers=this.layers,this.add(r);const a=new ln(Ni,Bi,e,t);a.layers=this.layers,this.add(a);const o=new ln(Ni,Bi,e,t);o.layers=this.layers,this.add(o);const l=new ln(Ni,Bi,e,t);l.layers=this.layers,this.add(l);const c=new ln(Ni,Bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}}class cf extends Ut{constructor(e,t,i,s,r,a,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:ji,super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _h extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Zn});r.uniforms.tEquirect.value=t;const a=new be(s,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=yn),new xh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Yt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vh={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,h=.005;c.inputState.pinching&&d>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class qo{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new qo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mh extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sh extends Ut{constructor(e=null,t=1,i=1,s,r,a,o,l,c=bt,f=bt,u,d){super(null,a,o,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new ot,kl=new ot,nr=[],Gl=new Si,yh=new ot,ps=new be,ms=new Ls;class jo extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fi),Gl.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Gl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fi),ms.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(i),e.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fi),kl.multiplyMatrices(i,Fi),ps.matrixWorld=kl,ps.raycast(e,nr);for(let a=0,o=nr.length;a<o;a++){const l=nr[a];l.instanceId=r,l.object=this,t.push(l)}nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sh(new Float32Array(s*this.count),s,this.count,zo,bn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ga=new F,bh=new F,Eh=new Be;class Yn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ga.subVectors(i,t).cross(bh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Eh.getNormalMatrix(e),s=this.coplanarPoint(ga).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Ls,ir=new F;class $o{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],u=s[6],d=s[7],p=s[8],h=s[9],x=s[10],g=s[11],m=s[12],E=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,g-p,S-m).normalize(),i[1].setComponents(l+r,d+c,g+p,S+m).normalize(),i[2].setComponents(l+a,d+f,g+h,S+E).normalize(),i[3].setComponents(l-a,d-f,g-h,S-E).normalize(),i[4].setComponents(l-o,d-u,g-x,S-w).normalize(),t===Dn)i[5].setComponents(l+o,d+u,g+x,S+w).normalize();else if(t===Sr)i[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ir.x=s.normal.x>0?e.max.x:e.min.x,ir.y=s.normal.y>0?e.max.y:e.min.y,ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dr extends Ut{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ff extends Ut{constructor(e,t,i,s,r,a,o,l,c,f=Vi){if(f!==Vi&&f!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Vi&&(i=gi),i===void 0&&f===Ki&&(i=Zi),super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ds extends $t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,f=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qn extends $t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],d=[],p=[];let h=0;const x=[],g=i/2;let m=0;E(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function E(){const S=new F,I=new F;let C=0;const A=(t-e)/i;for(let L=0;L<=r;L++){const b=[],v=L/r,P=v*(t-e)+e;for(let O=0;O<=s;O++){const k=O/s,Y=k*l+o,$=Math.sin(Y),X=Math.cos(Y);I.x=P*$,I.y=-v*i+g,I.z=P*X,u.push(I.x,I.y,I.z),S.set($,A,X).normalize(),d.push(S.x,S.y,S.z),p.push(k,1-v),b.push(h++)}x.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const v=x[b][L],P=x[b+1][L],O=x[b+1][L+1],k=x[b][L+1];(e>0||b!==0)&&(f.push(v,P,k),C+=3),(t>0||b!==r-1)&&(f.push(P,O,k),C+=3)}c.addGroup(m,C,0),m+=C}function w(S){const I=h,C=new He,A=new F;let L=0;const b=S===!0?e:t,v=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*v,0),d.push(0,v,0),p.push(.5,.5),h++;const P=h;for(let O=0;O<=s;O++){const Y=O/s*l+o,$=Math.cos(Y),X=Math.sin(Y);A.x=b*X,A.y=g*v,A.z=b*$,u.push(A.x,A.y,A.z),d.push(0,v,0),C.x=$*.5+.5,C.y=X*.5*v+.5,p.push(C.x,C.y),h++}for(let O=0;O<s;O++){const k=I+O,Y=P+O;S===!0?f.push(Y,Y+1,k):f.push(Y+1,Y,k),L+=3}c.addGroup(m,L,S===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zo extends $t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const w=new F,S=new F,I=new F;for(let C=0;C<t.length;C+=3)p(t[C+0],w),p(t[C+1],S),p(t[C+2],I),l(w,S,I,E)}function l(E,w,S,I){const C=I+1,A=[];for(let L=0;L<=C;L++){A[L]=[];const b=E.clone().lerp(S,L/C),v=w.clone().lerp(S,L/C),P=C-L;for(let O=0;O<=P;O++)O===0&&L===C?A[L][O]=b:A[L][O]=b.clone().lerp(v,O/P)}for(let L=0;L<C;L++)for(let b=0;b<2*(C-L)-1;b++){const v=Math.floor(b/2);b%2===0?(d(A[L][v+1]),d(A[L+1][v]),d(A[L][v])):(d(A[L][v+1]),d(A[L+1][v+1]),d(A[L+1][v]))}}function c(E){const w=new F;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(E),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function f(){const E=new F;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];const S=g(E)/2/Math.PI+.5,I=m(E)/Math.PI+.5;a.push(S,1-I)}h(),u()}function u(){for(let E=0;E<a.length;E+=6){const w=a[E+0],S=a[E+2],I=a[E+4],C=Math.max(w,S,I),A=Math.min(w,S,I);C>.9&&A<.1&&(w<.2&&(a[E+0]+=1),S<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,w){const S=E*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function h(){const E=new F,w=new F,S=new F,I=new F,C=new He,A=new He,L=new He;for(let b=0,v=0;b<r.length;b+=9,v+=6){E.set(r[b+0],r[b+1],r[b+2]),w.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),C.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),I.copy(E).add(w).add(S).divideScalar(3);const P=g(I);x(C,v+0,E,P),x(A,v+2,w,P),x(L,v+4,S,P)}}function x(E,w,S,I){I<0&&E.x===1&&(a[w]=E.x-1),S.x===0&&S.z===0&&(a[w]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.vertices,e.indices,e.radius,e.details)}}class yr extends Zo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yr(e.radius,e.detail)}}class ei extends $t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=e/o,d=t/l,p=[],h=[],x=[],g=[];for(let m=0;m<f;m++){const E=m*d-a;for(let w=0;w<c;w++){const S=w*u-r;h.push(S,-E,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){const w=E+c*m,S=E+c*(m+1),I=E+1+c*(m+1),C=E+1+c*m;p.push(w,S,C),p.push(S,I,C)}this.setIndex(p),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ko extends $t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],f=[];let u=e;const d=(t-e)/s,p=new F,h=new He;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=r+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),h.x=(p.x/t+1)/2,h.y=(p.y/t+1)/2,f.push(h.x,h.y)}u+=d}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const E=m+g,w=E,S=E+i+1,I=E+i+2,C=E+1;o.push(w,S,C),o.push(S,I,C)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class br extends $t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],f=new F,u=new F,d=new F;for(let p=0;p<=i;p++)for(let h=0;h<=s;h++){const x=h/s*r,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),c.push(h/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let h=1;h<=s;h++){const x=(s+1)*p+h-1,g=(s+1)*(p-1)+h-1,m=(s+1)*(p-1)+h,E=(s+1)*p+h;a.push(x,g,E),a.push(g,m,E)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wh extends ss{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Th extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ah extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Rh{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],h=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return h}return null}}}const Ch=new Rh;class Jo{constructor(e){this.manager=e!==void 0?e:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ph extends Jo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Hl.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ws("img");function l(){f(),Hl.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Ih extends Jo{constructor(e){super(e)}load(e,t,i,s){const r=new Ut,a=new Ph(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class uf extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Lh extends uf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xa=new ot,Vl=new F,Wl=new F;class Dh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hf extends lf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uh extends Dh{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nh extends uf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bh extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Xl=new ot;class Fh{constructor(e,t,i=0,s=1/0){this.ray=new nf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xl),this}intersectObject(e,t=!0,i=[]){return bo(e,this,i,t),i.sort(Yl),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bo(e[s],this,i,t);return i.sort(Yl),i}}function Yl(n,e){return n.distance-e.distance}function bo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)bo(r[a],e,t,!0)}}function ql(n,e,t,i){const s=Oh(i);switch(t){case qc:return n*e;case $c:return n*e;case Zc:return n*e*2;case zo:return n*e/s.components*s.byteLength;case ko:return n*e/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case Go:return n*e*2/s.components*s.byteLength;case jc:return n*e*3/s.components*s.byteLength;case xn:return n*e*4/s.components*s.byteLength;case Ho:return n*e*4/s.components*s.byteLength;case dr:case pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ja:return Math.max(n,16)*Math.max(e,8)/4;case $a:case Ka:return Math.max(n,8)*Math.max(e,8)/2;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xr:case xo:case _o:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jc:case vo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oh(n){switch(n){case zn:case Wc:return{byteLength:1,components:1};case bs:case Xc:case Ps:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case gi:case Bo:case bn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function df(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zh(n){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,f);else{u.sort((p,h)=>p.start-h.start);let d=0;for(let p=1;p<u.length;p++){const h=u[d],x=u[p];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,h=u.length;p<h;p++){const x=u[p];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gh=`#ifdef USE_ALPHAHASH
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
#endif`,Hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
#endif`,$h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cd=`#define PI 3.141592653589793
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,zd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$d=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,hm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:kh,alphahash_pars_fragment:Gh,alphamap_fragment:Hh,alphamap_pars_fragment:Vh,alphatest_fragment:Wh,alphatest_pars_fragment:Xh,aomap_fragment:Yh,aomap_pars_fragment:qh,batching_pars_vertex:jh,batching_vertex:$h,begin_vertex:Zh,beginnormal_vertex:Kh,bsdfs:Jh,iridescence_fragment:Qh,bumpmap_pars_fragment:ed,clipping_planes_fragment:td,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:ld,common:cd,cube_uv_reflection_fragment:fd,defaultnormal_vertex:ud,displacementmap_pars_vertex:hd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:xd,envmap_fragment:_d,envmap_common_pars_fragment:vd,envmap_pars_fragment:Md,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Ld,envmap_vertex:yd,fog_vertex:bd,fog_pars_vertex:Ed,fog_fragment:wd,fog_pars_fragment:Td,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Id,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Nd,lights_phong_pars_fragment:Bd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:zd,lights_fragment_maps:kd,lights_fragment_end:Gd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:Yd,map_pars_fragment:qd,map_particle_fragment:jd,map_particle_pars_fragment:$d,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:Kd,morphinstance_vertex:Jd,morphcolor_vertex:Qd,morphnormal_vertex:ep,morphtarget_pars_vertex:tp,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:up,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:xp,dithering_pars_fragment:_p,roughnessmap_fragment:vp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:yp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:wp,skinning_pars_vertex:Tp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Bp,uv_vertex:Fp,worldpos_vertex:Op,background_vert:zp,background_frag:kp,backgroundCube_vert:Gp,backgroundCube_frag:Hp,cube_vert:Vp,cube_frag:Wp,depth_vert:Xp,depth_frag:Yp,distanceRGBA_vert:qp,distanceRGBA_frag:jp,equirect_vert:$p,equirect_frag:Zp,linedashed_vert:Kp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:em,meshlambert_vert:tm,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:fm,meshtoon_vert:um,meshtoon_frag:hm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:_m},ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Mn={basic:{uniforms:Ht([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ht([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ht([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ht([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ht([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ht([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ht([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ht([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ht([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ht([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ht([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ht([ae.common,ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ht([ae.lights,ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Mn.physical={uniforms:Ht([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const sr={r:0,b:0,g:0},oi=new _n,vm=new ot;function Mm(n,e,t,i,s,r,a){const o=new ke(0);let l=r===!0?0:1,c,f,u=null,d=0,p=null;function h(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function x(w){let S=!1;const I=h(w);I===null?m(o,l):I&&I.isColor&&(m(I,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){const I=h(S);I&&(I.isCubeTexture||I.mapping===Lr)?(f===void 0&&(f=new be(new ct(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Qi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),oi.copy(S.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(oi)),f.material.toneMapped=et.getTransfer(I.colorSpace)!==at,(u!==I||d!==I.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=I,d=I.version,p=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new be(new ei(2,2),new Qn({name:"BackgroundMaterial",uniforms:Qi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=et.getTransfer(I.colorSpace)!==at,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=I,d=I.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,S){w.getRGB(sr,of(n)),i.buffers.color.setClear(sr.r,sr.g,sr.b,S,a)}function E(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:x,addToRenderList:g,dispose:E}}function Sm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(v,P,O,k,Y){let $=!1;const X=u(k,O,P);r!==X&&(r=X,c(r.object)),$=p(v,k,O,Y),$&&h(v,k,O,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(v,P,O,k),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function f(v){return n.deleteVertexArray(v)}function u(v,P,O){const k=O.wireframe===!0;let Y=i[v.id];Y===void 0&&(Y={},i[v.id]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let X=$[k];return X===void 0&&(X=d(l()),$[k]=X),X}function d(v){const P=[],O=[],k=[];for(let Y=0;Y<t;Y++)P[Y]=0,O[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,P,O,k){const Y=r.attributes,$=P.attributes;let X=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){const de=Y[V];let pe=$[V];if(pe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function h(v,P,O,k){const Y={},$=P.attributes;let X=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){let de=$[V];de===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));const pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),Y[V]=pe,X++}r.attributes=Y,r.attributesNum=X,r.index=k}function x(){const v=r.newAttributes;for(let P=0,O=v.length;P<O;P++)v[P]=0}function g(v){m(v,0)}function m(v,P){const O=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;O[v]=1,k[v]===0&&(n.enableVertexAttribArray(v),k[v]=1),Y[v]!==P&&(n.vertexAttribDivisor(v,P),Y[v]=P)}function E(){const v=r.newAttributes,P=r.enabledAttributes;for(let O=0,k=P.length;O<k;O++)P[O]!==v[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function w(v,P,O,k,Y,$,X){X===!0?n.vertexAttribIPointer(v,P,O,Y,$):n.vertexAttribPointer(v,P,O,k,Y,$)}function S(v,P,O,k){x();const Y=k.attributes,$=O.getAttributes(),X=P.defaultAttributeValues;for(const J in $){const V=$[J];if(V.location>=0){let oe=Y[J];if(oe===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),oe!==void 0){const de=oe.normalized,pe=oe.itemSize,Ne=e.get(oe);if(Ne===void 0)continue;const Ze=Ne.buffer,q=Ne.type,ie=Ne.bytesPerElement,me=q===n.INT||q===n.UNSIGNED_INT||oe.gpuType===Bo;if(oe.isInterleavedBufferAttribute){const se=oe.data,Re=se.stride,We=oe.offset;if(se.isInstancedInterleavedBuffer){for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe,se.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)g(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Pe=0;Pe<V.locationSize;Pe++)w(V.location+Pe,pe/V.locationSize,q,de,Re*ie,(We+pe/V.locationSize*Pe)*ie,me)}else{if(oe.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)m(V.location+se,oe.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let se=0;se<V.locationSize;se++)w(V.location+se,pe/V.locationSize,q,de,pe*ie,pe/V.locationSize*se*ie,me)}}else if(X!==void 0){const de=X[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(V.location,de);break;case 3:n.vertexAttrib3fv(V.location,de);break;case 4:n.vertexAttrib4fv(V.location,de);break;default:n.vertexAttrib1fv(V.location,de)}}}}E()}function I(){L();for(const v in i){const P=i[v];for(const O in P){const k=P[O];for(const Y in k)f(k[Y].object),delete k[Y];delete P[O]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const O in P){const k=P[O];for(const Y in k)f(k[Y].object),delete k[Y];delete P[O]}delete i[v.id]}function A(v){for(const P in i){const O=i[P];if(O[v.id]===void 0)continue;const k=O[v.id];for(const Y in k)f(k[Y].object),delete k[Y];delete O[v.id]}}function L(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function ym(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let p=0;for(let h=0;h<u;h++)p+=f[h];t.update(p,i,1)}function l(c,f,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<c.length;h++)a(c[h],f[h],d[h]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let h=0;for(let x=0;x<u;x++)h+=f[x]*d[x];t.update(h,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bn&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=h>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:I,maxSamples:C}}function Em(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Yn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const h=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||h===null||h.length===0||r&&!g)r?f(null):c();else{const E=r?0:i,w=E*4;let S=m.clippingState||null;l.value=S,S=f(h,d,w,p);for(let I=0;I!==w;++I)S[I]=t[I];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,h){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,h!==!0||g===null){const m=p+x*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=p;w!==x;++w,S+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function wm(n){let e=new WeakMap;function t(a,o){return o===Ya?a.mapping=ji:o===qa&&(a.mapping=$i),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ya||o===qa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new _h(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ki=4,jl=[.125,.215,.35,.446,.526,.582],di=20,_a=new hf,$l=new ke;let va=null,Ma=0,Sa=0,ya=!1;const ui=(1+Math.sqrt(5))/2,Oi=1/ui,Zl=[new F(-ui,Oi,0),new F(ui,Oi,0),new F(-Oi,0,ui),new F(Oi,0,ui),new F(0,ui,-Oi),new F(0,ui,Oi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Tm=new F;class Kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Tm}=r;va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(va,Ma,Sa),this._renderer.xr.enabled=ya,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ps,format:xn,colorSpace:Ji,depthBuffer:!1},s=Jl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Rm(r,e,t)}return s}_compileMaterial(e){const t=new be(this._lodPlanes[0],e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,i,s,r){const l=new ln(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor($l),u.toneMapping=Kn,u.autoClear=!1;const h=new Mt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),x=new be(new ct,h);let g=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,g=!0):(h.color.copy($l),g=!0);for(let E=0;E<6;E++){const w=E%3;w===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[E],r.y,r.z)):w===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[E]));const S=this._cubeSize;rr(s,w*S,E>2?S:0,S,S),u.setRenderTarget(s),g&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ji||e.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;rr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,_a)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zl[(s-r-1)%Zl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new be(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,h=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),x=r/h,g=isFinite(r)?1+Math.floor(f*x):di;g>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);const m=[];let E=0;for(let A=0;A<di;++A){const L=A/x,b=Math.exp(-L*L/2);m.push(b),A===0?E+=b:A<g&&(E+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=h,d.mipInt.value=w-i;const S=this._sizeLods[s],I=3*S*(s>w-ki?s-w+ki:0),C=4*(this._cubeSize-S);rr(t,I,C,3*S,2*S),l.setRenderTarget(t),l.render(u,_a)}}function Am(n){const e=[],t=[],i=[];let s=n;const r=n-ki+1+jl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ki?l=jl[a-n+ki-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,h=6,x=3,g=2,m=1,E=new Float32Array(x*h*p),w=new Float32Array(g*h*p),S=new Float32Array(m*h*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,L=C>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];E.set(b,x*h*C),w.set(d,g*h*C);const v=[C,C,C,C,C,C];S.set(v,m*h*C)}const I=new $t;I.setAttribute("position",new jt(E,x)),I.setAttribute("uv",new jt(w,g)),I.setAttribute("faceIndex",new jt(S,m)),e.push(I),s>ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jl(n,e,t){const i=new xi(n,e,t);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Rm(n,e,t){const i=new Float32Array(di),s=new F(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ql(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ec(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function Cm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ya||l===qa,f=l===ji||l===$i;if(c||f){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Kl(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new Kl(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Pm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&fi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Im(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const h in d.attributes)e.remove(d.attributes[h]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,h=u.attributes.position;let x=0;if(p!==null){const E=p.array;x=p.version;for(let w=0,S=E.length;w<S;w+=3){const I=E[w+0],C=E[w+1],A=E[w+2];d.push(I,C,C,A,A,I)}}else if(h!==void 0){const E=h.array;x=h.version;for(let w=0,S=E.length/3-1;w<S;w+=3){const I=w+0,C=w+1,A=w+2;d.push(I,C,C,A,A,I)}}else return;const g=new(ef(d)?af:rf)(d,1);g.version=x;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function f(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function Lm(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,h){h!==0&&(n.drawElementsInstanced(i,p,r,d*a,h),t.update(p,i,h))}function f(d,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,h);let g=0;for(let m=0;m<h;m++)g+=p[m];t.update(g,i,1)}function u(d,p,h,x){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,h);let m=0;for(let E=0;E<h;E++)m+=p[E]*x[E];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Dm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Um(n,e,t){const i=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let I=o.attributes.position.count*S,C=1;I>e.maxTextureSize&&(C=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*C*4*u),L=new tf(A,I,C,u);L.type=bn,L.needsUpdate=!0;const b=S*4;for(let P=0;P<u;P++){const O=m[P],k=E[P],Y=w[P],$=I*C*4*P;for(let X=0;X<O.count;X++){const J=X*b;h===!0&&(s.fromBufferAttribute(O,X),A[$+J+0]=s.x,A[$+J+1]=s.y,A[$+J+2]=s.z,A[$+J+3]=0),x===!0&&(s.fromBufferAttribute(k,X),A[$+J+4]=s.x,A[$+J+5]=s.y,A[$+J+6]=s.z,A[$+J+7]=0),g===!0&&(s.fromBufferAttribute(Y,X),A[$+J+8]=s.x,A[$+J+9]=s.y,A[$+J+10]=s.z,A[$+J+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new He(I,C)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Nm(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const pf=new Ut,tc=new ff(1,1),mf=new tf,gf=new th,xf=new cf,nc=[],ic=[],sc=new Float32Array(16),rc=new Float32Array(9),ac=new Float32Array(4);function rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=nc[s];if(r===void 0&&(r=new Float32Array(s),nc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ur(n,e){let t=ic[e];t===void 0&&(t=new Int32Array(e),ic[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function Om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function km(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;ac.set(i),n.uniformMatrix2fv(this.addr,!1,ac),At(t,i)}}function Gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;rc.set(i),n.uniformMatrix3fv(this.addr,!1,rc),At(t,i)}}function Hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;sc.set(i),n.uniformMatrix4fv(this.addr,!1,sc),At(t,i)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function qm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Km(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tc.compareFunction=Qc,r=tc):r=pf,t.setTexture2D(e||r,s)}function Jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gf,s)}function Qm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xf,s)}function e0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mf,s)}function t0(n){switch(n){case 5126:return Bm;case 35664:return Fm;case 35665:return Om;case 35666:return zm;case 35674:return km;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return Ym;case 5125:return qm;case 36294:return jm;case 36295:return $m;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return e0}}function n0(n,e){n.uniform1fv(this.addr,e)}function i0(n,e){const t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function s0(n,e){const t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function r0(n,e){const t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function a0(n,e){const t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o0(n,e){const t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l0(n,e){const t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c0(n,e){n.uniform1iv(this.addr,e)}function f0(n,e){n.uniform2iv(this.addr,e)}function u0(n,e){n.uniform3iv(this.addr,e)}function h0(n,e){n.uniform4iv(this.addr,e)}function d0(n,e){n.uniform1uiv(this.addr,e)}function p0(n,e){n.uniform2uiv(this.addr,e)}function m0(n,e){n.uniform3uiv(this.addr,e)}function g0(n,e){n.uniform4uiv(this.addr,e)}function x0(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pf,r[a])}function _0(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gf,r[a])}function v0(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xf,r[a])}function M0(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mf,r[a])}function S0(n){switch(n){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return f0;case 35668:case 35672:return u0;case 35669:case 35673:return h0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return M0}}class y0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t0(t.type)}}class b0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}}class E0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function oc(n,e){n.seq.push(e),n.map[e.id]=e}function w0(n,e,t){const i=n.name,s=i.length;for(ba.lastIndex=0;;){const r=ba.exec(i),a=ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){oc(t,c===void 0?new y0(o,n,e):new b0(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new E0(o),oc(t,u)),t=u}}}class _r{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);w0(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function lc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const T0=37297;let A0=0;function R0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const cc=new Be;function C0(n){et._getMatrix(cc,et.workingColorSpace,n);const e=`mat3( ${cc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Mr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+R0(n.getShaderSource(e),a)}else return s}function P0(n,e){const t=C0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I0(n,e){let t;switch(e){case hu:t="Linear";break;case du:t="Reinhard";break;case pu:t="Cineon";break;case Hc:t="ACESFilmic";break;case gu:t="AgX";break;case xu:t="Neutral";break;case mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ar=new F;function L0(){et.getLuminanceCoefficients(ar);const n=ar.x.toFixed(4),e=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function U0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function N0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vs(n){return n!==""}function uc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(n){return n.replace(B0,O0)}const F0=new Map;function O0(n,e){let t=ze[e];if(t===void 0){const i=F0.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eo(t)}const z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(n){return n.replace(z0,k0)}function k0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function G0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===No?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function H0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ji:case $i:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function W0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ir:e="ENVMAP_BLENDING_MULTIPLY";break;case fu:e="ENVMAP_BLENDING_MIX";break;case uu:e="ENVMAP_BLENDING_ADD";break}return e}function X0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Y0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=G0(t),c=H0(t),f=V0(t),u=W0(t),d=X0(t),p=D0(t),h=U0(r),x=s.createProgram();let g,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vs).join(`
`),m.length>0&&(m+=`
`)):(g=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),m=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Kn?I0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,P0("linearToOutputTexel",t.outputColorSpace),L0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Eo(a),a=uc(a,t),a=hc(a,t),o=Eo(o),o=uc(o,t),o=hc(o,t),a=dc(a),o=dc(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=E+g+a,S=E+m+o,I=lc(s,s.VERTEX_SHADER,w),C=lc(s,s.FRAGMENT_SHADER,S);s.attachShader(x,I),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(I).trim(),Y=s.getShaderInfoLog(C).trim();let $=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,C);else{const J=fc(s,I,"vertex"),V=fc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+J+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||Y==="")&&(X=!1);X&&(P.diagnostics={runnable:$,programLog:O,vertexShader:{log:k,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(I),s.deleteShader(C),L=new _r(s,x),b=N0(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,T0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}let q0=0;class j0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $0(e),t.set(e,i)),i}}class $0{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}}function Z0(n,e,t,i,s,r,a){const o=new Yo,l=new j0,c=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,v,P,O,k){const Y=O.fog,$=k.geometry,X=b.isMeshStandardMaterial?O.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),V=J&&J.mapping===Lr?J.image.height:null,oe=h[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const de=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pe=de!==void 0?de.length:0;let Ne=0;$.morphAttributes.position!==void 0&&(Ne=1),$.morphAttributes.normal!==void 0&&(Ne=2),$.morphAttributes.color!==void 0&&(Ne=3);let Ze,q,ie,me;if(oe){const st=Mn[oe];Ze=st.vertexShader,q=st.fragmentShader}else Ze=b.vertexShader,q=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),me=l.getFragmentShaderID(b);const se=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,Pe=k.isBatchedMesh===!0,mt=!!b.map,gt=!!b.matcap,Xe=!!J,D=!!b.aoMap,sn=!!b.lightMap,Ye=!!b.bumpMap,qe=!!b.normalMap,we=!!b.displacementMap,ut=!!b.emissiveMap,Ee=!!b.metalnessMap,T=!!b.roughnessMap,M=b.anisotropy>0,z=b.clearcoat>0,Z=b.dispersion>0,Q=b.iridescence>0,j=b.sheen>0,ye=b.transmission>0,fe=M&&!!b.anisotropyMap,xe=z&&!!b.clearcoatMap,Ke=z&&!!b.clearcoatNormalMap,te=z&&!!b.clearcoatRoughnessMap,_e=Q&&!!b.iridescenceMap,Ie=Q&&!!b.iridescenceThicknessMap,Le=j&&!!b.sheenColorMap,ve=j&&!!b.sheenRoughnessMap,je=!!b.specularMap,Oe=!!b.specularColorMap,lt=!!b.specularIntensityMap,U=ye&&!!b.transmissionMap,le=ye&&!!b.thicknessMap,W=!!b.gradientMap,K=!!b.alphaMap,he=b.alphaTest>0,ue=!!b.alphaHash,Fe=!!b.extensions;let xt=Kn;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xt=n.toneMapping);const Bt={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Ze,fragmentShader:q,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:gt,envMap:Xe,envMapMode:Xe&&J.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:sn,bumpMap:Ye,normalMap:qe,displacementMap:d&&we,emissiveMap:ut,normalMapObjectSpace:qe&&b.normalMapType===Su,normalMapTangentSpace:qe&&b.normalMapType===Vo,metalnessMap:Ee,roughnessMap:T,anisotropy:M,anisotropyMap:fe,clearcoat:z,clearcoatMap:xe,clearcoatNormalMap:Ke,clearcoatRoughnessMap:te,dispersion:Z,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:j,sheenColorMap:Le,sheenRoughnessMap:ve,specularMap:je,specularColorMap:Oe,specularIntensityMap:lt,transmission:ye,transmissionMap:U,thicknessMap:le,gradientMap:W,opaque:b.transparent===!1&&b.blending===Hi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:he,alphaHash:ue,combine:b.combine,mapUv:mt&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:sn&&x(b.lightMap.channel),bumpMapUv:Ye&&x(b.bumpMap.channel),normalMapUv:qe&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:ut&&x(b.emissiveMap.channel),metalnessMapUv:Ee&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:fe&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(b.sheenRoughnessMap.channel),specularMapUv:je&&x(b.specularMap.channel),specularColorMapUv:Oe&&x(b.specularColorMap.channel),specularIntensityMapUv:lt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(qe||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(mt||K),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:ut&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Fe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&b.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function m(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)v.push(P),v.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(E(v,b),w(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function w(b,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const v=h[b.type];let P;if(v){const O=Mn[v];P=ph.clone(O.uniforms)}else P=b.uniforms;return P}function I(b,v){let P;for(let O=0,k=f.length;O<k;O++){const Y=f[O];if(Y.cacheKey===v){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Y0(n,v,b,r),f.push(P)),P}function C(b){if(--b.usedTimes===0){const v=f.indexOf(b);f[v]=f[f.length-1],f.pop(),b.destroy()}}function A(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:I,releaseProgram:C,releaseShaderCache:A,programs:f,dispose:L}}function K0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function J0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,h,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:h,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=h,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function o(u,d,p,h,x,g){const m=a(u,d,p,h,x,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,h,x,g){const m=a(u,d,p,h,x,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||J0),i.length>1&&i.sort(d||mc),s.length>1&&s.sort(d||mc)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Q0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new gc,n.set(i,[a])):s>=r.length?(a=new gc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function eg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function tg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ng=0;function ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sg(n){const e=new eg,t=tg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new ot,a=new ot;function o(c){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,h=0,x=0,g=0,m=0,E=0,w=0,S=0,I=0,C=0,A=0;c.sort(ig);for(let b=0,v=c.length;b<v;b++){const P=c[b],O=P.color,k=P.intensity,Y=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=O.r*k,u+=O.g*k,d+=O.b*k;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],k);A++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=X,p++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(O).multiplyScalar(k),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;const J=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,J.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=$,S++}x++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=X,g++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[h]=V,i.pointShadowMap[h]=$,i.pointShadowMatrix[h]=P.shadow.matrix,w++}i.point[h]=X,h++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(k),X.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[m]=X,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==p||L.pointLength!==h||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==S||L.numSpotMaps!==I||L.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=h,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.directionalLength=p,L.pointLength=h,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=S,L.numSpotMaps=I,L.numLightProbes=A,i.version=ng++)}function l(c,f){let u=0,d=0,p=0,h=0,x=0;const g=f.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){const w=c[m];if(w.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(w.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(w.isRectAreaLight){const S=i.rectArea[h];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),h++}else if(w.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function xc(n){const e=new sg(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xc(n),e.set(s,[o])):r>=a.length?(o=new xc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function lg(n,e,t){let i=new $o;const s=new He,r=new He,a=new vt,o=new Th({depthPacking:Mu}),l=new Ah,c={},f=t.maxTextureSize,u={[On]:qt,[qt]:On,[cn]:cn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:ag,fragmentShader:og}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const h=new $t;h.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new be(h,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;this.render=function(C,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const k=m!==In&&this.type===In,Y=m===In&&this.type!==In;for(let $=0,X=C.length;$<X;$++){const J=C[$],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||k===!0||Y===!0){const pe=this.type!==In?{minFilter:bt,magFilter:bt}:{};V.map!==null&&V.map.dispose(),V.map=new xi(s.x,s.y,pe),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const de=V.getViewportCount();for(let pe=0;pe<de;pe++){const Ne=V.getViewport(pe);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),O.viewport(a),V.updateMatrices(J,pe),i=V.getFrustum(),S(A,L,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===In&&E(V,L),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,v,P)};function E(C,A){const L=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,L,p,x,null)}function w(C,A,L,b){let v=null;const P=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)v=P;else if(v=L.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=v.uuid,k=A.uuid;let Y=c[O];Y===void 0&&(Y={},c[O]=Y);let $=Y[k];$===void 0&&($=v.clone(),Y[k]=$,A.addEventListener("dispose",I)),v=$}if(v.visible=A.visible,v.wireframe=A.wireframe,b===In?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=n.properties.get(v);O.light=L}return v}function S(C,A,L,b,v){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===In)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const k=e.update(C),Y=C.material;if(Array.isArray(Y)){const $=k.groups;for(let X=0,J=$.length;X<J;X++){const V=$[X],oe=Y[V.materialIndex];if(oe&&oe.visible){const de=w(C,oe,b,v);C.onBeforeShadow(n,C,A,L,k,de,V),n.renderBufferDirect(L,null,k,de,C,V),C.onAfterShadow(n,C,A,L,k,de,V)}}}else if(Y.visible){const $=w(C,Y,b,v);C.onBeforeShadow(n,C,A,L,k,$,null),n.renderBufferDirect(L,null,k,$,C,null),C.onAfterShadow(n,C,A,L,k,$,null)}}const O=C.children;for(let k=0,Y=O.length;k<Y;k++)S(O[k],A,L,b,v)}function I(C){C.target.removeEventListener("dispose",I);for(const L in c){const b=c[L],v=C.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}const cg={[za]:ka,[Ga]:Wa,[Ha]:Xa,[qi]:Va,[ka]:za,[Wa]:Ga,[Xa]:Ha,[Va]:qi};function fg(n,e){function t(){let U=!1;const le=new vt;let W=null;const K=new vt(0,0,0,0);return{setMask:function(he){W!==he&&!U&&(n.colorMask(he,he,he,he),W=he)},setLocked:function(he){U=he},setClear:function(he,ue,Fe,xt,Bt){Bt===!0&&(he*=xt,ue*=xt,Fe*=xt),le.set(he,ue,Fe,xt),K.equals(le)===!1&&(n.clearColor(he,ue,Fe,xt),K.copy(le))},reset:function(){U=!1,W=null,K.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,W=null,K=null,he=null;return{setReversed:function(ue){if(le!==ue){const Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const xt=he;he=null,this.setClear(xt)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?se(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(ue){W!==ue&&!U&&(n.depthMask(ue),W=ue)},setFunc:function(ue){if(le&&(ue=cg[ue]),K!==ue){switch(ue){case za:n.depthFunc(n.NEVER);break;case ka:n.depthFunc(n.ALWAYS);break;case Ga:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Wa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ue}},setLocked:function(ue){U=ue},setClear:function(ue){he!==ue&&(le&&(ue=1-ue),n.clearDepth(ue),he=ue)},reset:function(){U=!1,W=null,K=null,he=null,le=!1}}}function s(){let U=!1,le=null,W=null,K=null,he=null,ue=null,Fe=null,xt=null,Bt=null;return{setTest:function(st){U||(st?se(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(st){le!==st&&!U&&(n.stencilMask(st),le=st)},setFunc:function(st,fn,wn){(W!==st||K!==fn||he!==wn)&&(n.stencilFunc(st,fn,wn),W=st,K=fn,he=wn)},setOp:function(st,fn,wn){(ue!==st||Fe!==fn||xt!==wn)&&(n.stencilOp(st,fn,wn),ue=st,Fe=fn,xt=wn)},setLocked:function(st){U=st},setClear:function(st){Bt!==st&&(n.clearStencil(st),Bt=st)},reset:function(){U=!1,le=null,W=null,K=null,he=null,ue=null,Fe=null,xt=null,Bt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let f={},u={},d=new WeakMap,p=[],h=null,x=!1,g=null,m=null,E=null,w=null,S=null,I=null,C=null,A=new ke(0,0,0),L=0,b=!1,v=null,P=null,O=null,k=null,Y=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=J>=2);let oe=null,de={};const pe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Ze=new vt().fromArray(pe),q=new vt().fromArray(Ne);function ie(U,le,W,K){const he=new Uint8Array(4),ue=n.createTexture();n.bindTexture(U,ue),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<W;Fe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(le+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return ue}const me={};me[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(qi),Ye(!1),qe(ml),se(n.CULL_FACE),D(Zn);function se(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function Re(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function We(U,le){return u[U]!==le?(n.bindFramebuffer(U,le),u[U]=le,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Pe(U,le){let W=p,K=!1;if(U){W=d.get(le),W===void 0&&(W=[],d.set(le,W));const he=U.textures;if(W.length!==he.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Fe=he.length;ue<Fe;ue++)W[ue]=n.COLOR_ATTACHMENT0+ue;W.length=he.length,K=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,K=!0);K&&n.drawBuffers(W)}function mt(U){return h!==U?(n.useProgram(U),h=U,!0):!1}const gt={[hi]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[jf]:n.FUNC_REVERSE_SUBTRACT};gt[$f]=n.MIN,gt[Zf]=n.MAX;const Xe={[Kf]:n.ZERO,[Jf]:n.ONE,[Qf]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[ru]:n.SRC_ALPHA_SATURATE,[iu]:n.DST_COLOR,[tu]:n.DST_ALPHA,[eu]:n.ONE_MINUS_SRC_COLOR,[Oa]:n.ONE_MINUS_SRC_ALPHA,[su]:n.ONE_MINUS_DST_COLOR,[nu]:n.ONE_MINUS_DST_ALPHA,[au]:n.CONSTANT_COLOR,[ou]:n.ONE_MINUS_CONSTANT_COLOR,[lu]:n.CONSTANT_ALPHA,[cu]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,le,W,K,he,ue,Fe,xt,Bt,st){if(U===Zn){x===!0&&(Re(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),U!==Yf){if(U!==g||st!==b){if((m!==hi||S!==hi)&&(n.blendEquation(n.FUNC_ADD),m=hi,S=hi),st)switch(U){case Hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ba:n.blendFunc(n.ONE,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ba:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,w=null,I=null,C=null,A.set(0,0,0),L=0,g=U,b=st}return}he=he||le,ue=ue||W,Fe=Fe||K,(le!==m||he!==S)&&(n.blendEquationSeparate(gt[le],gt[he]),m=le,S=he),(W!==E||K!==w||ue!==I||Fe!==C)&&(n.blendFuncSeparate(Xe[W],Xe[K],Xe[ue],Xe[Fe]),E=W,w=K,I=ue,C=Fe),(xt.equals(A)===!1||Bt!==L)&&(n.blendColor(xt.r,xt.g,xt.b,Bt),A.copy(xt),L=Bt),g=U,b=!1}function sn(U,le){U.side===cn?Re(n.CULL_FACE):se(n.CULL_FACE);let W=U.side===qt;le&&(W=!W),Ye(W),U.blending===Hi&&U.transparent===!1?D(Zn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;o.setTest(K),K&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function qe(U){U!==Vf?(se(n.CULL_FACE),U!==P&&(U===ml?n.cullFace(n.BACK):U===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),P=U}function we(U){U!==O&&(X&&n.lineWidth(U),O=U)}function ut(U,le,W){U?(se(n.POLYGON_OFFSET_FILL),(k!==le||Y!==W)&&(n.polygonOffset(le,W),k=le,Y=W)):Re(n.POLYGON_OFFSET_FILL)}function Ee(U){U?se(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function T(U){U===void 0&&(U=n.TEXTURE0+$-1),oe!==U&&(n.activeTexture(U),oe=U)}function M(U,le,W){W===void 0&&(oe===null?W=n.TEXTURE0+$-1:W=oe);let K=de[W];K===void 0&&(K={type:void 0,texture:void 0},de[W]=K),(K.type!==U||K.texture!==le)&&(oe!==W&&(n.activeTexture(W),oe=W),n.bindTexture(U,le||me[U]),K.type=U,K.texture=le)}function z(){const U=de[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){Ze.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ze.copy(U))}function ve(U){q.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function je(U,le){let W=c.get(le);W===void 0&&(W=new WeakMap,c.set(le,W));let K=W.get(U);K===void 0&&(K=n.getUniformBlockIndex(le,U.name),W.set(U,K))}function Oe(U,le){const K=c.get(le).get(U);l.get(le)!==K&&(n.uniformBlockBinding(le,K,U.__bindingPointIndex),l.set(le,K))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},oe=null,de={},u={},d=new WeakMap,p=[],h=null,x=!1,g=null,m=null,E=null,w=null,S=null,I=null,C=null,A=new ke(0,0,0),L=0,b=!1,v=null,P=null,O=null,k=null,Y=null,Ze.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Re,bindFramebuffer:We,drawBuffers:Pe,useProgram:mt,setBlending:D,setMaterial:sn,setFlipSided:Ye,setCullFace:qe,setLineWidth:we,setPolygonOffset:ut,setScissorTest:Ee,activeTexture:T,bindTexture:M,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Ie,updateUBOMapping:je,uniformBlockBinding:Oe,texStorage2D:Ke,texStorage3D:te,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Le,viewport:ve,reset:lt}}function ug(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,M){return p?new OffscreenCanvas(T,M):ws("canvas")}function x(T,M,z){let Z=1;const Q=Ee(T);if((Q.width>z||Q.height>z)&&(Z=z/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);u===void 0&&(u=h(j,ye));const fe=M?h(j,ye):u;return fe.width=j,fe.height=ye,fe.getContext("2d").drawImage(T,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+ye+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(T,M,z,Z,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=M;if(M===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),M===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),M===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){const ye=Q?Mr:et.getTransfer(Z);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=ye===at?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function S(T,M){let z;return T?M===null||M===gi||M===Zi?z=n.DEPTH24_STENCIL8:M===bn?z=n.DEPTH32F_STENCIL8:M===bs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gi||M===Zi?z=n.DEPTH_COMPONENT24:M===bn?z=n.DEPTH_COMPONENT32F:M===bs&&(z=n.DEPTH_COMPONENT16),z}function I(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==bt&&T.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){const M=T.target;M.removeEventListener("dispose",C),L(M),M.isVideoTexture&&f.delete(M)}function A(T){const M=T.target;M.removeEventListener("dispose",A),v(M)}function L(T){const M=i.get(T);if(M.__webglInit===void 0)return;const z=T.source,Z=d.get(z);if(Z){const Q=Z[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys(Z).length===0&&d.delete(z)}i.remove(T)}function b(T){const M=i.get(T);n.deleteTexture(M.__webglTexture);const z=T.source,Z=d.get(z);delete Z[M.__cacheKey],a.memory.textures--}function v(T){const M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let Q=0;Q<M.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=T.textures;for(let Z=0,Q=z.length;Z<Q;Z++){const j=i.get(z[Z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(z[Z])}i.remove(T)}let P=0;function O(){P=0}function k(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function Y(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function $(T,M){const z=i.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,T,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function X(T,M){const z=i.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function J(T,M){const z=i.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function V(T,M){const z=i.get(T);if(T.version>0&&z.__version!==T.version){ie(z,T,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}const oe={[mi]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},de={[bt]:n.NEAREST,[_u]:n.NEAREST_MIPMAP_NEAREST,[zs]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[$r]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},pe={[yu]:n.NEVER,[Ru]:n.ALWAYS,[bu]:n.LESS,[Qc]:n.LEQUAL,[Eu]:n.EQUAL,[Au]:n.GEQUAL,[wu]:n.GREATER,[Tu]:n.NOTEQUAL};function Ne(T,M){if(M.type===bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===$r||M.magFilter===zs||M.magFilter===pi||M.minFilter===yn||M.minFilter===$r||M.minFilter===zs||M.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,oe[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,oe[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,oe[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==zs&&M.minFilter!==pi||M.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ze(T,M){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",C));const Z=M.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const j=Y(M);if(j!==T.__cacheKey){Q[j]===void 0&&(Q[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[j].usedTimes++;const ye=Q[T.__cacheKey];ye!==void 0&&(Q[T.__cacheKey].usedTimes--,ye.usedTimes===0&&b(M)),T.__cacheKey=j,T.__webglTexture=Q[j].texture}return z}function q(T,M,z){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);const Q=Ze(T,M),j=M.source;t.bindTexture(Z,T.__webglTexture,n.TEXTURE0+z);const ye=i.get(j);if(j.version!==ye.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);const fe=et.getPrimaries(et.workingColorSpace),xe=M.colorSpace===$n?null:et.getPrimaries(M.colorSpace),Ke=M.colorSpace===$n||fe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let te=x(M.image,!1,s.maxTextureSize);te=ut(M,te);const _e=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type);let Le=w(M.internalFormat,_e,Ie,M.colorSpace,M.isVideoTexture);Ne(Z,M);let ve;const je=M.mipmaps,Oe=M.isVideoTexture!==!0,lt=ye.__version===void 0||Q===!0,U=j.dataReady,le=I(M,te);if(M.isDepthTexture)Le=S(M.format===Ki,M.type),lt&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,Le,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Le,te.width,te.height,0,_e,Ie,null));else if(M.isDataTexture)if(je.length>0){Oe&&lt&&t.texStorage2D(n.TEXTURE_2D,le,Le,je[0].width,je[0].height);for(let W=0,K=je.length;W<K;W++)ve=je[W],Oe?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Ie,ve.data):t.texImage2D(n.TEXTURE_2D,W,Le,ve.width,ve.height,0,_e,Ie,ve.data);M.generateMipmaps=!1}else Oe?(lt&&t.texStorage2D(n.TEXTURE_2D,le,Le,te.width,te.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,_e,Ie,te.data)):t.texImage2D(n.TEXTURE_2D,0,Le,te.width,te.height,0,_e,Ie,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Oe&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Le,je[0].width,je[0].height,te.depth);for(let W=0,K=je.length;W<K;W++)if(ve=je[W],M.format!==xn)if(_e!==null)if(Oe){if(U)if(M.layerUpdates.size>0){const he=ql(ve.width,ve.height,M.format,M.type);for(const ue of M.layerUpdates){const Fe=ve.data.subarray(ue*he/ve.data.BYTES_PER_ELEMENT,(ue+1)*he/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ue,ve.width,ve.height,1,_e,Fe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,_e,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Le,ve.width,ve.height,te.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,_e,Ie,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,Le,ve.width,ve.height,te.depth,0,_e,Ie,ve.data)}else{Oe&&lt&&t.texStorage2D(n.TEXTURE_2D,le,Le,je[0].width,je[0].height);for(let W=0,K=je.length;W<K;W++)ve=je[W],M.format!==xn?_e!==null?Oe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,W,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Ie,ve.data):t.texImage2D(n.TEXTURE_2D,W,Le,ve.width,ve.height,0,_e,Ie,ve.data)}else if(M.isDataArrayTexture)if(Oe){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Le,te.width,te.height,te.depth),U)if(M.layerUpdates.size>0){const W=ql(te.width,te.height,M.format,M.type);for(const K of M.layerUpdates){const he=te.data.subarray(K*W/te.data.BYTES_PER_ELEMENT,(K+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,_e,Ie,he)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ie,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,te.width,te.height,te.depth,0,_e,Ie,te.data);else if(M.isData3DTexture)Oe?(lt&&t.texStorage3D(n.TEXTURE_3D,le,Le,te.width,te.height,te.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ie,te.data)):t.texImage3D(n.TEXTURE_3D,0,Le,te.width,te.height,te.depth,0,_e,Ie,te.data);else if(M.isFramebufferTexture){if(lt)if(Oe)t.texStorage2D(n.TEXTURE_2D,le,Le,te.width,te.height);else{let W=te.width,K=te.height;for(let he=0;he<le;he++)t.texImage2D(n.TEXTURE_2D,he,Le,W,K,0,_e,Ie,null),W>>=1,K>>=1}}else if(je.length>0){if(Oe&&lt){const W=Ee(je[0]);t.texStorage2D(n.TEXTURE_2D,le,Le,W.width,W.height)}for(let W=0,K=je.length;W<K;W++)ve=je[W],Oe?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,_e,Ie,ve):t.texImage2D(n.TEXTURE_2D,W,Le,_e,Ie,ve);M.generateMipmaps=!1}else if(Oe){if(lt){const W=Ee(te);t.texStorage2D(n.TEXTURE_2D,le,Le,W.width,W.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ie,te)}else t.texImage2D(n.TEXTURE_2D,0,Le,_e,Ie,te);g(M)&&m(Z),ye.__version=j.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ie(T,M,z){if(M.image.length!==6)return;const Z=Ze(T,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const j=i.get(Q);if(Q.version!==j.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);const ye=et.getPrimaries(et.workingColorSpace),fe=M.colorSpace===$n?null:et.getPrimaries(M.colorSpace),xe=M.colorSpace===$n||ye===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ke=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,_e=[];for(let K=0;K<6;K++)!Ke&&!te?_e[K]=x(M.image[K],!0,s.maxCubemapSize):_e[K]=te?M.image[K].image:M.image[K],_e[K]=ut(M,_e[K]);const Ie=_e[0],Le=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),je=w(M.internalFormat,Le,ve,M.colorSpace),Oe=M.isVideoTexture!==!0,lt=j.__version===void 0||Z===!0,U=Q.dataReady;let le=I(M,Ie);Ne(n.TEXTURE_CUBE_MAP,M);let W;if(Ke){Oe&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,je,Ie.width,Ie.height);for(let K=0;K<6;K++){W=_e[K].mipmaps;for(let he=0;he<W.length;he++){const ue=W[he];M.format!==xn?Le!==null?Oe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,je,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,ue.width,ue.height,Le,ve,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,je,ue.width,ue.height,0,Le,ve,ue.data)}}}else{if(W=M.mipmaps,Oe&&lt){W.length>0&&le++;const K=Ee(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,je,K.width,K.height)}for(let K=0;K<6;K++)if(te){Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_e[K].width,_e[K].height,Le,ve,_e[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,_e[K].width,_e[K].height,0,Le,ve,_e[K].data);for(let he=0;he<W.length;he++){const Fe=W[he].image[K].image;Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Fe.width,Fe.height,Le,ve,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,je,Fe.width,Fe.height,0,Le,ve,Fe.data)}}else{Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,ve,_e[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,Le,ve,_e[K]);for(let he=0;he<W.length;he++){const ue=W[he];Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Le,ve,ue.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,je,Le,ve,ue.image[K])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),j.__version=Q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function me(T,M,z,Z,Q,j){const ye=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),xe=w(z.internalFormat,ye,fe,z.colorSpace),Ke=i.get(M),te=i.get(z);if(te.__renderTarget=M,!Ke.__hasExternalTextures){const _e=Math.max(1,M.width>>j),Ie=Math.max(1,M.height>>j);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,xe,_e,Ie,M.depth,0,ye,fe,null):t.texImage2D(Q,j,xe,_e,Ie,0,ye,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),qe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,te.__webglTexture,0,Ye(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,te.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(T,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){const Z=M.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,j=S(M.stencilBuffer,Q),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Ye(M);qe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,j,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,T)}else{const Z=M.textures;for(let Q=0;Q<Z.length;Q++){const j=Z[Q],ye=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),xe=w(j.internalFormat,ye,fe,j.colorSpace),Ke=Ye(M);z&&qe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,xe,M.width,M.height):qe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,xe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const Q=Z.__webglTexture,j=Ye(M);if(M.depthTexture.format===Vi)qe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(M.depthTexture.format===Ki)qe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function We(T){const M=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=Z}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Re(M.__webglFramebuffer,T)}else if(z){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),se(M.__webglDepthbuffer[Z],T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),se(M.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(T,M,z){const Z=i.get(T);M!==void 0&&me(Z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&We(T)}function mt(T){const M=T.texture,z=i.get(T),Z=i.get(M);T.addEventListener("dispose",A);const Q=T.textures,j=T.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)z.__webglFramebuffer[fe][xe]=n.createFramebuffer()}else z.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)z.__webglFramebuffer[fe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ye)for(let fe=0,xe=Q.length;fe<xe;fe++){const Ke=i.get(Q[fe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&qe(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<Q.length;fe++){const xe=Q[fe];z.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);const Ke=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),_e=w(xe.internalFormat,Ke,te,xe.colorSpace,T.isXRRenderTarget===!0),Ie=Ye(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),se(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)me(z.__webglFramebuffer[fe][xe],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else me(z.__webglFramebuffer[fe],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let fe=0,xe=Q.length;fe<xe;fe++){const Ke=Q[fe],te=i.get(Ke);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),Ne(n.TEXTURE_2D,Ke),me(z.__webglFramebuffer,T,Ke,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),g(Ke)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Ne(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)me(z.__webglFramebuffer[xe],T,M,n.COLOR_ATTACHMENT0,fe,xe);else me(z.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,fe,0);g(M)&&m(fe),t.unbindTexture()}T.depthBuffer&&We(T)}function gt(T){const M=T.textures;for(let z=0,Z=M.length;z<Z;z++){const Q=M[z];if(g(Q)){const j=E(T),ye=i.get(Q).__webglTexture;t.bindTexture(j,ye),m(j),t.unbindTexture()}}}const Xe=[],D=[];function sn(T){if(T.samples>0){if(qe(T)===!1){const M=T.textures,z=T.width,Z=T.height;let Q=n.COLOR_BUFFER_BIT;const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(T),fe=M.length>1;if(fe)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const Ke=i.get(M[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,Q,n.NEAREST),l===!0&&(Xe.length=0,D.length=0,Xe.push(n.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Xe.push(j),D.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const Ke=i.get(M[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ye(T){return Math.min(s.maxSamples,T.samples)}function qe(T){const M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(T){const M=a.render.frame;f.get(T)!==M&&(f.set(T,M),T.update())}function ut(T,M){const z=T.colorSpace,Z=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Ji&&z!==$n&&(et.getTransfer(z)===at?(Z!==xn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Pe,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=me,this.useMultisampledRTT=qe}function hg(n,e){function t(i,s=$n){let r;const a=et.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Fo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return n.BYTE;if(i===Xc)return n.SHORT;if(i===bs)return n.UNSIGNED_SHORT;if(i===Bo)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===Ps)return n.HALF_FLOAT;if(i===qc)return n.ALPHA;if(i===jc)return n.RGB;if(i===xn)return n.RGBA;if(i===$c)return n.LUMINANCE;if(i===Zc)return n.LUMINANCE_ALPHA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===zo)return n.RED;if(i===ko)return n.RED_INTEGER;if(i===Kc)return n.RG;if(i===Go)return n.RG_INTEGER;if(i===Ho)return n.RGBA_INTEGER;if(i===dr||i===pr||i===mr||i===gr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Za||i===Ka||i===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===eo||i===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===eo)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===to)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===fo||i===uo||i===ho||i===po||i===mo||i===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===no)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===so)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===co)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===go)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xr||i===xo||i===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xr)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===vo||i===Mo||i===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`;class mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qn({vertexShader:dg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gg extends ns{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,h=null;const x=new mg,g=t.getContextAttributes();let m=null,E=null;const w=[],S=[],I=new He;let C=null;const A=new ln;A.viewport=new vt;const L=new ln;L.viewport=new vt;const b=[A,L],v=new Bh;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=w[q];return ie===void 0&&(ie=new ma,w[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=w[q];return ie===void 0&&(ie=new ma,w[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=w[q];return ie===void 0&&(ie=new ma,w[q]=ie),ie.getHandSpace()};function k(q){const ie=S.indexOf(q.inputSource);if(ie===-1)return;const me=w[ie];me!==void 0&&(me.update(q.inputSource,q.frame,c||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let q=0;q<w.length;q++){const ie=S[q];ie!==null&&(S[q]=null,w[q].disconnect(ie))}P=null,O=null,x.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,E=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,se=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?Ki:Vi,se=g.stencil?Zi:gi);const We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new xi(d.textureWidth,d.textureHeight,{format:xn,type:zn,depthTexture:new ff(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new xi(p.framebufferWidth,p.framebufferHeight,{format:xn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(q){for(let ie=0;ie<q.removed.length;ie++){const me=q.removed[ie],se=S.indexOf(me);se>=0&&(S[se]=null,w[se].disconnect(me))}for(let ie=0;ie<q.added.length;ie++){const me=q.added[ie];let se=S.indexOf(me);if(se===-1){for(let We=0;We<w.length;We++)if(We>=S.length){S.push(me),se=We;break}else if(S[We]===null){S[We]=me,se=We;break}if(se===-1)break}const Re=w[se];Re&&Re.connect(me)}}const X=new F,J=new F;function V(q,ie,me){X.setFromMatrixPosition(ie.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);const se=X.distanceTo(J),Re=ie.projectionMatrix.elements,We=me.projectionMatrix.elements,Pe=Re[14]/(Re[10]-1),mt=Re[14]/(Re[10]+1),gt=(Re[9]+1)/Re[5],Xe=(Re[9]-1)/Re[5],D=(Re[8]-1)/Re[0],sn=(We[8]+1)/We[0],Ye=Pe*D,qe=Pe*sn,we=se/(-D+sn),ut=we*-D;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ee=Pe+we,T=mt+we,M=Ye-ut,z=qe+(se-ut),Z=gt*mt/T*Ee,Q=Xe*mt/T*Ee;q.projectionMatrix.makePerspective(M,z,Z,Q,Ee,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,me=q.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(me=x.depthFar)),v.near=L.near=A.near=ie,v.far=L.far=A.far=me,(P!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,O=v.far),A.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,v.layers.mask=A.layers.mask|L.layers.mask;const se=q.parent,Re=v.cameras;oe(v,se);for(let We=0;We<Re.length;We++)oe(Re[We],se);Re.length===2?V(v,A,L):v.projectionMatrix.copy(A.projectionMatrix),de(q,v,se)};function de(q,ie,me){me===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Es*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let pe=null;function Ne(q,ie){if(f=ie.getViewerPose(c||a),h=ie,f!==null){const me=f.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let se=!1;me.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Pe=0;Pe<me.length;Pe++){const mt=me[Pe];let gt=null;if(p!==null)gt=p.getViewport(mt);else{const D=u.getViewSubImage(d,mt);gt=D.viewport,Pe===0&&(e.setRenderTargetTextures(E,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(E))}let Xe=b[Pe];Xe===void 0&&(Xe=new ln,Xe.layers.enable(Pe),Xe.viewport=new vt,b[Pe]=Xe),Xe.matrix.fromArray(mt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(mt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(gt.x,gt.y,gt.width,gt.height),Pe===0&&(v.matrix.copy(Xe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(Xe)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Pe=u.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(e,Pe,s.renderState)}}for(let me=0;me<w.length;me++){const se=S[me],Re=w[me];se!==null&&Re!==void 0&&Re.update(se,ie,c||a)}pe&&pe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),h=null}const Ze=new df;Ze.setAnimationLoop(Ne),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}}const li=new _n,xg=new ot;function _g(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,of(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),h(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,E,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=e.get(m),w=E.envMap,S=E.envMapRotation;w&&(g.envMap.value=w,li.copy(S),li.x*=-1,li.y*=-1,li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),g.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(li)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const E=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vg(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){const S=w.program;i.uniformBlockBinding(E,S)}function c(E,w){let S=s[E.id];S===void 0&&(h(E),S=f(E),s[E.id]=S,E.addEventListener("dispose",g));const I=w.program;i.updateUBOMapping(E,I);const C=e.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function f(E){const w=u();E.__bindingPointIndex=w;const S=n.createBuffer(),I=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const w=s[E.id],S=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,A=S.length;C<A;C++){const L=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,v=L.length;b<v;b++){const P=L[b];if(p(P,C,b,I)===!0){const O=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let $=0;$<k.length;$++){const X=k[$],J=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,w,S,I){const C=E.value,A=w+"_"+S;if(I[A]===void 0)return typeof C=="number"||typeof C=="boolean"?I[A]=C:I[A]=C.clone(),!0;{const L=I[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[A]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function h(E){const w=E.uniforms;let S=0;const I=16;for(let A=0,L=w.length;A<L;A++){const b=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,P=b.length;v<P;v++){const O=b[v],k=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,$=k.length;Y<$;Y++){const X=k[Y],J=x(X),V=S%I,oe=V%J.boundary,de=V+oe;S+=oe,de!==0&&I-de<J.storage&&(S+=I-de),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=J.storage}}}const C=S%I;return C>0&&(S+=I-C),E.__size=S,E.__cache={},this}function x(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function g(E){const w=E.target;w.removeEventListener("dispose",g);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Mg{constructor(e={}){const{canvas:t=Yu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const h=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=Kn,this.toneMappingExposure=1;const S=this;let I=!1,C=0,A=0,L=null,b=-1,v=null;const P=new vt,O=new vt;let k=null;const Y=new ke(0);let $=0,X=t.width,J=t.height,V=1,oe=null,de=null;const pe=new vt(0,0,X,J),Ne=new vt(0,0,X,J);let Ze=!1;const q=new $o;let ie=!1,me=!1;this.transmissionResolutionScale=1;const se=new ot,Re=new ot,We=new F,Pe=new vt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Xe(){return L===null?V:1}let D=i;function sn(y,N){return t.getContext(y,N)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uo}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const N="webgl2";if(D=sn(N,y),D===null)throw sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ye,qe,we,ut,Ee,T,M,z,Z,Q,j,ye,fe,xe,Ke,te,_e,Ie,Le,ve,je,Oe,lt,U;function le(){Ye=new Pm(D),Ye.init(),Oe=new hg(D,Ye),qe=new bm(D,Ye,e,Oe),we=new fg(D,Ye),qe.reverseDepthBuffer&&d&&we.buffers.depth.setReversed(!0),ut=new Dm(D),Ee=new K0,T=new ug(D,Ye,we,Ee,qe,Oe,ut),M=new wm(S),z=new Cm(S),Z=new zh(D),lt=new Sm(D,Z),Q=new Im(D,Z,ut,lt),j=new Nm(D,Q,Z,ut),Le=new Um(D,qe,T),te=new Em(Ee),ye=new Z0(S,M,z,Ye,qe,lt,te),fe=new _g(S,Ee),xe=new Q0,Ke=new rg(Ye),Ie=new Mm(S,M,z,we,j,p,l),_e=new lg(S,j,qe),U=new vg(D,ut,qe,we),ve=new ym(D,Ye,ut),je=new Lm(D,Ye,ut),ut.programs=ye.programs,S.capabilities=qe,S.extensions=Ye,S.properties=Ee,S.renderLists=xe,S.shadowMap=_e,S.state=we,S.info=ut}le();const W=new gg(S,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(X,J,!1))},this.getSize=function(y){return y.set(X,J)},this.setSize=function(y,N,G=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,J=N,t.width=Math.floor(y*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(X*V,J*V).floor()},this.setDrawingBufferSize=function(y,N,G){X=y,J=N,V=G,t.width=Math.floor(y*G),t.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(pe)},this.setViewport=function(y,N,G,H){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,N,G,H),we.viewport(P.copy(pe).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,N,G,H){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,N,G,H),we.scissor(O.copy(Ne).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){we.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){oe=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,G=!0){let H=0;if(y){let B=!1;if(L!==null){const ee=L.texture.format;B=ee===Ho||ee===Go||ee===ko}if(B){const ee=L.texture.type,ce=ee===zn||ee===gi||ee===bs||ee===Zi||ee===Fo||ee===Oo,ge=Ie.getClearColor(),Me=Ie.getClearAlpha(),De=ge.r,Ue=ge.g,Ae=ge.b;ce?(h[0]=De,h[1]=Ue,h[2]=Ae,h[3]=Me,D.clearBufferuiv(D.COLOR,0,h)):(x[0]=De,x[1]=Ue,x[2]=Ae,x[3]=Me,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),G&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ie.dispose(),xe.dispose(),Ke.dispose(),Ee.dispose(),M.dispose(),z.dispose(),j.dispose(),lt.dispose(),U.dispose(),ye.dispose(),W.dispose(),W.removeEventListener("sessionstart",ll),W.removeEventListener("sessionend",cl),ti.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const y=ut.autoReset,N=_e.enabled,G=_e.autoUpdate,H=_e.needsUpdate,B=_e.type;le(),ut.autoReset=y,_e.enabled=N,_e.autoUpdate=G,_e.needsUpdate=H,_e.type=B}function ue(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Fe(y){const N=y.target;N.removeEventListener("dispose",Fe),xt(N)}function xt(y){Bt(y),Ee.remove(y)}function Bt(y){const N=Ee.get(y).programs;N!==void 0&&(N.forEach(function(G){ye.releaseProgram(G)}),y.isShaderMaterial&&ye.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,H,B,ee){N===null&&(N=mt);const ce=B.isMesh&&B.matrixWorld.determinant()<0,ge=Ff(y,N,G,H,B);we.setMaterial(H,ce);let Me=G.index,De=1;if(H.wireframe===!0){if(Me=Q.getWireframeAttribute(G),Me===void 0)return;De=2}const Ue=G.drawRange,Ae=G.attributes.position;let Je=Ue.start*De,nt=(Ue.start+Ue.count)*De;ee!==null&&(Je=Math.max(Je,ee.start*De),nt=Math.min(nt,(ee.start+ee.count)*De)),Me!==null?(Je=Math.max(Je,0),nt=Math.min(nt,Me.count)):Ae!=null&&(Je=Math.max(Je,0),nt=Math.min(nt,Ae.count));const St=nt-Je;if(St<0||St===1/0)return;lt.setup(B,H,ge,G,Me);let _t,Qe=ve;if(Me!==null&&(_t=Z.get(Me),Qe=je,Qe.setIndex(_t)),B.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*Xe()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(B.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),we.setLineWidth(Ce*Xe()),B.isLineSegments?Qe.setMode(D.LINES):B.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else B.isPoints?Qe.setMode(D.POINTS):B.isSprite&&Qe.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Qe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ce=B._multiDrawStarts,It=B._multiDrawCounts,it=B._multiDrawCount,un=Me?Z.get(Me).bytesPerElement:1,bi=Ee.get(H).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)bi.setValue(D,"_gl_DrawID",Zt),Qe.render(Ce[Zt]/un,It[Zt])}else if(B.isInstancedMesh)Qe.renderInstances(Je,St,B.count);else if(G.isInstancedBufferGeometry){const Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,It=Math.min(G.instanceCount,Ce);Qe.renderInstances(Je,St,It)}else Qe.render(Je,St)};function st(y,N,G){y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,Os(y,N,G),y.side=On,y.needsUpdate=!0,Os(y,N,G),y.side=cn):Os(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),m=Ke.get(G),m.init(N),w.push(m),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),y!==G&&y.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const H=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ee=B.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const ge=ee[ce];st(ge,G,B),H.add(ge)}else st(ee,G,B),H.add(ee)}),m=w.pop(),H},this.compileAsync=function(y,N,G=null){const H=this.compile(y,N,G);return new Promise(B=>{function ee(){if(H.forEach(function(ce){Ee.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){B(y);return}setTimeout(ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let fn=null;function wn(y){fn&&fn(y)}function ll(){ti.stop()}function cl(){ti.start()}const ti=new df;ti.setAnimationLoop(wn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){fn=y,W.setAnimationLoop(y),y===null?ti.stop():ti.start()},W.addEventListener("sessionstart",ll),W.addEventListener("sessionend",cl),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,N,L),m=Ke.get(y,w.length),m.init(N),w.push(m),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Re),me=this.localClippingEnabled,ie=te.init(this.clippingPlanes,me),g=xe.get(y,E.length),g.init(),E.push(g),W.enabled===!0&&W.isPresenting===!0){const ee=S.xr.getDepthSensingMesh();ee!==null&&qr(ee,N,-1/0,S.sortObjects)}qr(y,N,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(oe,de),gt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,gt&&Ie.addToRenderList(g,y),this.info.render.frame++,ie===!0&&te.beginShadows();const G=m.state.shadowsArray;_e.render(G,y,N),ie===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,B=g.transmissive;if(m.setupLights(),N.isArrayCamera){const ee=N.cameras;if(B.length>0)for(let ce=0,ge=ee.length;ce<ge;ce++){const Me=ee[ce];ul(H,B,y,Me)}gt&&Ie.render(y);for(let ce=0,ge=ee.length;ce<ge;ce++){const Me=ee[ce];fl(g,y,Me,Me.viewport)}}else B.length>0&&ul(H,B,y,N),gt&&Ie.render(y),fl(g,y,N);L!==null&&A===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(S,y,N),lt.resetDefaultState(),b=-1,v=null,w.pop(),w.length>0?(m=w[w.length-1],ie===!0&&te.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function qr(y,N,G,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){H&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Re);const ce=j.update(y),ge=y.material;ge.visible&&g.push(y,ce,ge,G,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const ce=j.update(y),ge=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Pe.copy(ce.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(Re)),Array.isArray(ge)){const Me=ce.groups;for(let De=0,Ue=Me.length;De<Ue;De++){const Ae=Me[De],Je=ge[Ae.materialIndex];Je&&Je.visible&&g.push(y,ce,Je,G,Pe.z,Ae)}}else ge.visible&&g.push(y,ce,ge,G,Pe.z,null)}}const ee=y.children;for(let ce=0,ge=ee.length;ce<ge;ce++)qr(ee[ce],N,G,H)}function fl(y,N,G,H){const B=y.opaque,ee=y.transmissive,ce=y.transparent;m.setupLightsView(G),ie===!0&&te.setGlobalState(S.clippingPlanes,G),H&&we.viewport(P.copy(H)),B.length>0&&Fs(B,N,G),ee.length>0&&Fs(ee,N,G),ce.length>0&&Fs(ce,N,G),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ul(y,N,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new xi(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Ps:zn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ee=m.state.transmissionRenderTarget[H.id],ce=H.viewport||P;ee.setSize(ce.z*S.transmissionResolutionScale,ce.w*S.transmissionResolutionScale);const ge=S.getRenderTarget();S.setRenderTarget(ee),S.getClearColor(Y),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),gt&&Ie.render(G);const Me=S.toneMapping;S.toneMapping=Kn;const De=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ie===!0&&te.setGlobalState(S.clippingPlanes,H),Fs(y,G,H),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ae=0,Je=N.length;Ae<Je;Ae++){const nt=N[Ae],St=nt.object,_t=nt.geometry,Qe=nt.material,Ce=nt.group;if(Qe.side===cn&&St.layers.test(H.layers)){const It=Qe.side;Qe.side=qt,Qe.needsUpdate=!0,hl(St,G,H,_t,Qe,Ce),Qe.side=It,Qe.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}S.setRenderTarget(ge),S.setClearColor(Y,$),De!==void 0&&(H.viewport=De),S.toneMapping=Me}function Fs(y,N,G){const H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ee=y.length;B<ee;B++){const ce=y[B],ge=ce.object,Me=ce.geometry,De=H===null?ce.material:H,Ue=ce.group;ge.layers.test(G.layers)&&hl(ge,N,G,Me,De,Ue)}}function hl(y,N,G,H,B,ee){y.onBeforeRender(S,N,G,H,B,ee),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(S,N,G,H,y,ee),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=qt,B.needsUpdate=!0,S.renderBufferDirect(G,N,H,B,y,ee),B.side=On,B.needsUpdate=!0,S.renderBufferDirect(G,N,H,B,y,ee),B.side=cn):S.renderBufferDirect(G,N,H,B,y,ee),y.onAfterRender(S,N,G,H,B,ee)}function Os(y,N,G){N.isScene!==!0&&(N=mt);const H=Ee.get(y),B=m.state.lights,ee=m.state.shadowsArray,ce=B.state.version,ge=ye.getParameters(y,B.state,ee,N,G),Me=ye.getProgramCacheKey(ge);let De=H.programs;H.environment=y.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(y.isMeshStandardMaterial?z:M).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Fe),De=new Map,H.programs=De);let Ue=De.get(Me);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===ce)return pl(y,ge),Ue}else ge.uniforms=ye.getUniforms(y),y.onBeforeCompile(ge,S),Ue=ye.acquireProgram(ge,Me),De.set(Me,Ue),H.uniforms=ge.uniforms;const Ae=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ae.clippingPlanes=te.uniform),pl(y,ge),H.needsLights=zf(y),H.lightsStateVersion=ce,H.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function dl(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=_r.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function pl(y,N){const G=Ee.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Ff(y,N,G,H,B){N.isScene!==!0&&(N=mt),T.resetTextureUnits();const ee=N.fog,ce=H.isMeshStandardMaterial?N.environment:null,ge=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ji,Me=(H.isMeshStandardMaterial?z:M).get(H.envMap||ce),De=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,nt=!!G.morphAttributes.color;let St=Kn;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(St=S.toneMapping);const _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=_t!==void 0?_t.length:0,Ce=Ee.get(H),It=m.state.lights;if(ie===!0&&(me===!0||y!==v)){const kt=y===v&&H.id===b;te.setState(H,y,kt)}let it=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==It.state.version||Ce.outputColorSpace!==ge||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Me||H.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==De||Ce.vertexTangents!==Ue||Ce.morphTargets!==Ae||Ce.morphNormals!==Je||Ce.morphColors!==nt||Ce.toneMapping!==St||Ce.morphTargetsCount!==Qe)&&(it=!0):(it=!0,Ce.__version=H.version);let un=Ce.currentProgram;it===!0&&(un=Os(H,N,B));let bi=!1,Zt=!1,cs=!1;const dt=un.getUniforms(),rn=Ce.uniforms;if(we.useProgram(un.program)&&(bi=!0,Zt=!0,cs=!0),H.id!==b&&(b=H.id,Zt=!0),bi||v!==y){we.buffers.depth.getReversed()?(se.copy(y.projectionMatrix),ju(se),$u(se),dt.setValue(D,"projectionMatrix",se)):dt.setValue(D,"projectionMatrix",y.projectionMatrix),dt.setValue(D,"viewMatrix",y.matrixWorldInverse);const Wt=dt.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,We.setFromMatrixPosition(y.matrixWorld)),qe.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&dt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Zt=!0,cs=!0)}if(B.isSkinnedMesh){dt.setOptional(D,B,"bindMatrix"),dt.setOptional(D,B,"bindMatrixInverse");const kt=B.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),dt.setValue(D,"boneTexture",kt.boneTexture,T))}B.isBatchedMesh&&(dt.setOptional(D,B,"batchingTexture"),dt.setValue(D,"batchingTexture",B._matricesTexture,T),dt.setOptional(D,B,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",B._indirectTexture,T),dt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",B._colorsTexture,T));const an=G.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Le.update(B,G,un),(Zt||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,dt.setValue(D,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(rn.envMap.value=Me,rn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),Zt&&(dt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&Of(rn,cs),ee&&H.fog===!0&&fe.refreshFogUniforms(rn,ee),fe.refreshMaterialUniforms(rn,H,V,J,m.state.transmissionRenderTarget[y.id]),_r.upload(D,dl(Ce),rn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(D,dl(Ce),rn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&dt.setValue(D,"center",B.center),dt.setValue(D,"modelViewMatrix",B.modelViewMatrix),dt.setValue(D,"normalMatrix",B.normalMatrix),dt.setValue(D,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kt=H.uniformsGroups;for(let Wt=0,jr=kt.length;Wt<jr;Wt++){const ni=kt[Wt];U.update(ni,un),U.bind(ni,un)}}return un}function Of(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function zf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,N,G){Ee.get(y.texture).__webglTexture=N,Ee.get(y.depthTexture).__webglTexture=G;const H=Ee.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const G=Ee.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const kf=D.createFramebuffer();this.setRenderTarget=function(y,N=0,G=0){L=y,C=N,A=G;let H=!0,B=null,ee=!1,ce=!1;if(y){const Me=Ee.get(y);if(Me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(Me.__hasExternalTextures)T.rebindTextures(y,Ee.get(y.texture).__webglTexture,Ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ae=y.depthTexture;if(Me.__boundDepthTexture!==Ae){if(Ae!==null&&Ee.has(Ae)&&(y.width!==Ae.image.width||y.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ce=!0);const Ue=Ee.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?B=Ue[N][G]:B=Ue[N],ee=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=Ee.get(y).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[G]:B=Ue,P.copy(y.viewport),O.copy(y.scissor),k=y.scissorTest}else P.copy(pe).multiplyScalar(V).floor(),O.copy(Ne).multiplyScalar(V).floor(),k=Ze;if(G!==0&&(B=kf),we.bindFramebuffer(D.FRAMEBUFFER,B)&&H&&we.drawBuffers(y,B),we.viewport(P),we.scissor(O),we.setScissorTest(k),ee){const Me=Ee.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,G)}else if(ce){const Me=Ee.get(y.texture),De=N;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,G,De)}else if(y!==null&&G!==0){const Me=Ee.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(y,N,G,H,B,ee,ce){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){we.bindFramebuffer(D.FRAMEBUFFER,ge);try{const Me=y.texture,De=Me.format,Ue=Me.type;if(!qe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&G>=0&&G<=y.height-B&&D.readPixels(N,G,H,B,Oe.convert(De),Oe.convert(Ue),ee)}finally{const Me=L!==null?Ee.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(y,N,G,H,B,ee,ce){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){const Me=y.texture,De=Me.format,Ue=Me.type;if(!qe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-H&&G>=0&&G<=y.height-B){we.bindFramebuffer(D.FRAMEBUFFER,ge);const Ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.bufferData(D.PIXEL_PACK_BUFFER,ee.byteLength,D.STREAM_READ),D.readPixels(N,G,H,B,Oe.convert(De),Oe.convert(Ue),0);const Je=L!==null?Ee.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Je);const nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qu(D,nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ee),D.deleteBuffer(Ae),D.deleteSync(nt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,G=0){y.isTexture!==!0&&(fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const H=Math.pow(2,-G),B=Math.floor(y.image.width*H),ee=Math.floor(y.image.height*H),ce=N!==null?N.x:0,ge=N!==null?N.y:0;T.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ce,ge,B,ee),we.unbindTexture()};const Gf=D.createFramebuffer(),Hf=D.createFramebuffer();this.copyTextureToTexture=function(y,N,G=null,H=null,B=0,ee=null){y.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],N=arguments[2],ee=arguments[3]||0,G=null),ee===null&&(B!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=B,B=0):ee=0);let ce,ge,Me,De,Ue,Ae,Je,nt,St;const _t=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(G!==null)ce=G.max.x-G.min.x,ge=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Ue=G.min.y,Ae=G.isBox3?G.min.z:0;else{const an=Math.pow(2,-B);ce=Math.floor(_t.width*an),ge=Math.floor(_t.height*an),y.isDataArrayTexture?Me=_t.depth:y.isData3DTexture?Me=Math.floor(_t.depth*an):Me=1,De=0,Ue=0,Ae=0}H!==null?(Je=H.x,nt=H.y,St=H.z):(Je=0,nt=0,St=0);const Qe=Oe.convert(N.format),Ce=Oe.convert(N.type);let It;N.isData3DTexture?(T.setTexture3D(N,0),It=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),It=D.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const it=D.getParameter(D.UNPACK_ROW_LENGTH),un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bi=D.getParameter(D.UNPACK_SKIP_PIXELS),Zt=D.getParameter(D.UNPACK_SKIP_ROWS),cs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae);const dt=y.isDataArrayTexture||y.isData3DTexture,rn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const an=Ee.get(y),kt=Ee.get(N),Wt=Ee.get(an.__renderTarget),jr=Ee.get(kt.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,Wt.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let ni=0;ni<Me;ni++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(y).__webglTexture,B,Ae+ni),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,ee,St+ni)),D.blitFramebuffer(De,Ue,ce,ge,Je,nt,ce,ge,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||Ee.has(y)){const an=Ee.get(y),kt=Ee.get(N);we.bindFramebuffer(D.READ_FRAMEBUFFER,Gf),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hf);for(let Wt=0;Wt<Me;Wt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,B,Ae+Wt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,B),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,ee,St+Wt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,ee),B!==0?D.blitFramebuffer(De,Ue,ce,ge,Je,nt,ce,ge,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(It,ee,Je,nt,St+Wt,De,Ue,ce,ge):D.copyTexSubImage2D(It,ee,Je,nt,De,Ue,ce,ge);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(It,ee,Je,nt,St,ce,ge,Me,Qe,Ce,_t.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(It,ee,Je,nt,St,ce,ge,Me,Qe,_t.data):D.texSubImage3D(It,ee,Je,nt,St,ce,ge,Me,Qe,Ce,_t):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ee,Je,nt,ce,ge,Qe,Ce,_t.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ee,Je,nt,_t.width,_t.height,Qe,_t.data):D.texSubImage2D(D.TEXTURE_2D,ee,Je,nt,ce,ge,Qe,Ce,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,it),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,cs),ee===0&&N.generateMipmaps&&D.generateMipmap(It),we.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G=null,H=null,B=0){return y.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,y=arguments[2],N=arguments[3],B=arguments[4]||0),fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,G,H,B)},this.initRenderTarget=function(y){Ee.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),we.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,we.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Sg{constructor(e=24,t=24){this.w=e,this.h=t,this.c=document.createElement("canvas"),this.c.width=e,this.c.height=t,this.ctx=this.c.getContext("2d"),this.ctx.imageSmoothingEnabled=!1}rect(e,t,i,s,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.round(e),Math.round(t),Math.round(i),Math.round(s))}circle(e,t,i,s){this.ctx.fillStyle=s;const r=i*i;for(let a=Math.floor(t-i);a<=Math.ceil(t+i);a++)for(let o=Math.floor(e-i);o<=Math.ceil(e+i);o++)(o-e)*(o-e)+(a-t)*(a-t)<=r&&this.ctx.fillRect(o,a,1,1)}outline(e="#140e1c"){const t=this.ctx.getImageData(0,0,this.w,this.h),i=t.data,s=new Uint8ClampedArray(i),r=this.w,a=this.h,o=parseInt(e.slice(1,3),16),l=parseInt(e.slice(3,5),16),c=parseInt(e.slice(5,7),16),f=(u,d)=>u>=0&&d>=0&&u<r&&d<a&&s[(d*r+u)*4+3]>20;for(let u=0;u<a;u++)for(let d=0;d<r;d++){const p=(u*r+d)*4;s[p+3]<=20&&(f(d-1,u)||f(d+1,u)||f(d,u-1)||f(d,u+1))&&(i[p]=o,i[p+1]=l,i[p+2]=c,i[p+3]=255)}this.ctx.putImageData(t,0,0)}}function _f(n){const e=new Sg(24,24);n(e),e.outline("#140e1c");const t=new Dr(e.c);return t.magFilter=bt,t.minFilter=bt,t.colorSpace=wt,t.generateMipmaps=!1,t.wrapS=mi,t.wrapT=Sn,{tex:t,count:1,rows:1,row:0}}const vf={medkit:n=>{n.rect(5,6,14,12,"#ffffff"),n.rect(10,8,4,8,"#ef4444"),n.rect(8,10,8,4,"#ef4444")},ammo:n=>{n.rect(5,7,14,11,"#f59e0b"),n.rect(6,8,12,2,"#fde047"),n.rect(9,11,6,5,"#1e293b"),n.rect(11,12,2,3,"#facc15")},key_gold:n=>{n.circle(8,12,4,"#facc15"),n.circle(8,12,1.5,"#78350f"),n.rect(11,11,9,2,"#facc15"),n.rect(16,13,2,3,"#facc15"),n.rect(19,13,2,2,"#facc15")},key_cyan:n=>{n.circle(8,12,4,"#00f5d4"),n.circle(8,12,1.5,"#0f172a"),n.rect(11,11,9,2,"#00f5d4"),n.rect(16,13,2,3,"#00f5d4"),n.rect(19,13,2,2,"#00f5d4")},weapon_box:n=>{n.rect(4,6,16,12,"#ff006e"),n.rect(6,8,12,8,"#ffbe0b"),n.rect(10,9,4,6,"#3a86ff")}},jn={hero:null,enemies:{},hostages:{},pickups:{}},yg=new Ih;function bg(n){return n.magFilter=bt,n.minFilter=bt,n.colorSpace=wt,n.generateMipmaps=!1,n.wrapS=mi,n.wrapT=Sn,n.needsUpdate=!0,n}function or(n){return new Promise((e,t)=>{yg.load(n,i=>e(bg(i)),void 0,i=>t(new Error(`Failed to load sprite atlas: ${n} (${(i==null?void 0:i.message)||i})`)))})}let lr=null,Er=!1;function el(){return lr||(lr=(async()=>{const n=await fetch("./sprites/manifest.json");if(!n.ok)throw new Error(`Failed to load ./sprites/manifest.json: ${n.status}`);const e=await n.json(),[t,i,s,r]=await Promise.all([or(`./sprites/${e.hero.file}`),or(`./sprites/${e.boss.file}`),or(`./sprites/${e.enemies.file}`),or(`./sprites/${e.neighbors.file}`)]);jn.hero={tex:t,count:e.hero.frames,rows:1,row:0};const a=e.enemies.rows,o=e.enemies.frames;for(const[f,u]of Object.entries(e.enemies.keys))jn.enemies[f]={tex:s,count:o,rows:a,row:u};jn.enemies.martian_overlord={tex:i,count:e.boss.frames,rows:1,row:0};const l=e.neighbors.rows,c=e.neighbors.frames;for(const[f,u]of Object.entries(e.neighbors.keys))jn.hostages[f]={tex:r,count:c,rows:l,row:u};if(!Er){for(const[f,u]of Object.entries(vf))jn.pickups[f]=_f(u);Er=!0}return jn})(),lr)}function Eg(){if(!Er){for(const[n,e]of Object.entries(vf))jn.pickups[n]=_f(e);Er=!0}return el(),jn}const Mf=new Ds(.55,16);Mf.rotateX(-Math.PI/2);const wg=new Mt({color:591634,transparent:!0,opacity:.44,depthWrite:!1}),Tg=new ei(1,1);function wr(n,e=2.65){const t=new Yt,i=(n==null?void 0:n.count)||1,s=(n==null?void 0:n.rows)||1,r=(n==null?void 0:n.row)||0,a=n.tex.clone();a.magFilter=bt,a.minFilter=bt,a.colorSpace=wt,a.generateMipmaps=!1,a.wrapS=mi,a.wrapT=Sn,a.needsUpdate=!0;const o=1/s,l=(s-1-r)/s;a.repeat.set(1/i,o),a.offset.set(0,l);const c=new Mt({map:a,transparent:!0,alphaTest:.35,side:On}),f=new be(Tg,c);f.scale.set(e,e,1),f.rotation.x=-.52,f.position.y=e*.44,t.add(f);const u=new be(Mf,wg);u.scale.setScalar(e*.46),u.position.y=.035,t.add(u);let d=0,p=1;return{group:t,mesh:f,mat:c,tex:a,shadow:u,count:i,baseSize:e,setFrame(h){const x=((h|0)%i+i)%i;d=x,p>=0?(a.repeat.set(1/i,o),a.offset.set(x/i,l)):(a.repeat.set(-1/i,o),a.offset.set((x+1)/i,l))},setFacing(h){const x=h<-.05?-1:h>.05?1:p;x!==p&&(p=x,this.setFrame(d))},setFlash(h,x=16777215){h?(c.color.setHex(x),c.color.multiplyScalar(2.4)):c.color.setHex(16777215)},setHop(h,x=.14){const g=Math.abs(Math.sin(h))*x;f.position.y=e*.44+g;const m=e*(1+Math.cos(h*2)*.04),E=e*(1-Math.cos(h*2)*.04);f.scale.set(m,E,1)},dispose(){a.dispose(),c.dispose()}}}function Ag(n,e="#ff006e",t="#ffffff"){const i=document.createElement("canvas");i.width=96,i.height=36;const s=i.getContext("2d");s.fillStyle="#140e1c",s.fillRect(2,2,92,32),s.fillStyle=e,s.fillRect(5,5,86,26),s.fillStyle=t,s.font="bold 20px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(n,48,19);const r=new Dr(i);r.magFilter=bt,r.colorSpace=wt;const a=new Mt({map:r,transparent:!0,depthTest:!1}),o=new be(new ei(1.45,.54),a);return o.rotation.x=-.52,o.renderOrder=20,o}const zt=[{id:"soaker",key:"1",name:"水枪 Super Soaker",shortName:"水枪",icon:"🔫",color:"#00e5ff",infinite:!0,startAmmo:999,maxAmmo:999,ammoPickup:0,cooldown:.14,damage:18,speed:26,range:19,count:1,spreadDeg:3,knockback:3.2,kind:"bolt",desc:"无限连发直线水柱"},{id:"soda",key:"2",name:"摇晃汽水罐 Soda Can",shortName:"汽水罐",icon:"🥫",color:"#ff3b5c",infinite:!1,startAmmo:24,maxAmmo:60,ammoPickup:14,cooldown:.52,damage:64,speed:15.5,range:16,aoeRadius:4.1,breaksHedge:!0,knockback:9,kind:"lob",desc:"高抛物线爆炸·破树篱"},{id:"banana",key:"3",name:"回旋香蕉 Boomerang",shortName:"香蕉",icon:"🍌",color:"#ffe135",infinite:!1,startAmmo:28,maxAmmo:70,ammoPickup:16,cooldown:.36,damage:34,speed:21,range:15,stun:.85,knockback:4.5,kind:"boomerang",desc:"曲线回旋穿透·滑倒眩晕"},{id:"bat",key:"4",name:"铝制棒球棍 Bat",shortName:"棒球棍",icon:"🏏",color:"#ff9f1c",infinite:!1,startAmmo:45,maxAmmo:99,ammoPickup:22,cooldown:.34,damage:56,range:3.8,arcDeg:130,stun:1.1,knockback:14.5,deflects:!0,kind:"melee",desc:"130°重击击飞·反弹敌弹"},{id:"vacuum",key:"5",name:"强力吸尘器 Vacuum",shortName:"吸尘器",icon:"🌪️",color:"#c084fc",infinite:!1,startAmmo:80,maxAmmo:160,ammoPickup:45,cooldown:.1,damage:15,smallBonus:2.6,range:8.8,arcDeg:52,pullForce:15.5,kind:"suction",desc:"52°强力吸风·绞杀小怪"},{id:"frisbee",key:"6",name:"三连发飞盘 Frisbee",shortName:"三连飞盘",icon:"🥏",color:"#39ff14",infinite:!1,startAmmo:30,maxAmmo:75,ammoPickup:18,cooldown:.34,damage:26,speed:23,range:24,count:3,spreadDeg:34,bounces:3,knockback:3.5,kind:"ricochet",desc:"3发34°扇形·碰墙3次反弹"},{id:"candle",key:"7",name:"罗马焰火筒 Candle",shortName:"罗马焰火",icon:"🎇",color:"#ff6d00",infinite:!1,startAmmo:22,maxAmmo:60,ammoPickup:14,cooldown:.44,damage:24,burnDamage:16,speed:20,range:14.5,count:5,spreadDeg:48,knockback:4,kind:"fireburst",desc:"5发48°火焰散射·灼烧"},{id:"mower",key:"8",name:"割草机飞刃 Mower",shortName:"割草飞刃",icon:"⚙️",color:"#94a3b8",infinite:!1,startAmmo:16,maxAmmo:45,ammoPickup:10,cooldown:.56,damage:62,speed:17.5,range:22,radius:1.15,breaksHedge:!0,pierce:!0,knockback:7.5,kind:"blade",desc:"宽幅穿透钢刃·粉碎树篱"},{id:"toaster",key:"9",name:"烤面包机炮 Toaster",shortName:"吐司双炮",icon:"🍞",color:"#f59e0b",infinite:!1,startAmmo:32,maxAmmo:80,ammoPickup:18,cooldown:.3,damage:44,speed:30,range:21,count:2,parallelGap:.62,knockback:6.5,kind:"dual_parallel",desc:"双发平行高速焦脆吐司"},{id:"boombox",key:"0",name:"大收录机 Boombox",shortName:"大收录机",icon:"📻",color:"#ff0099",infinite:!1,startAmmo:12,maxAmmo:30,ammoPickup:7,cooldown:.78,damage:88,radius:7.6,stun:1.2,knockback:16,kind:"radial",desc:"360°全屏低音震荡波"}],Rg=Object.fromEntries(zt.map(n=>[n.id,n])),Sf={lawn_zombie:{name:"草坪僵尸",hp:42,speed:3.3,size:1.65,dmg:12,score:100,ai:"shamble"},punk_zombie:{name:"朋克僵尸",hp:38,speed:5.5,size:1.65,dmg:14,score:140,ai:"rush"},mud_crawler:{name:"泥地爬行尸",hp:30,speed:4.9,size:1.35,dmg:10,score:120,ai:"rush",small:!0},killer_doll:{name:"红发鬼娃娃",hp:34,speed:6.2,size:1.25,dmg:15,score:180,ai:"lunge",small:!0},chainsaw_maniac:{name:"电锯狂魔",hp:165,speed:4,size:2.15,dmg:24,score:380,ai:"chainsaw",breaksHedge:!0},killer_clown:{name:"小丑炸弹客",hp:62,speed:3.6,size:1.75,dmg:14,score:220,ai:"lobber",projCol:16708551,fireRate:2.3},pumpkin_head:{name:"无头南瓜人",hp:78,speed:3.8,size:1.85,dmg:16,score:250,ai:"lobber",projCol:16739584,fireRate:2},giant_ant:{name:"巨型红蚁",hp:28,speed:5.8,size:1.3,dmg:10,score:110,ai:"rush",small:!0},gill_man:{name:"黑湖鱼人",hp:82,speed:4.3,size:1.9,dmg:16,score:260,ai:"shooter",projCol:62932,fireRate:1.9},swamp_blob:{name:"沼泽黏液怪",hp:65,speed:3.1,size:1.75,dmg:14,score:200,ai:"splitter",splitsInto:"swamp_blob_mini"},swamp_blob_mini:{name:"小黏液怪",hp:24,speed:4.8,size:1.15,dmg:9,score:75,ai:"rush",small:!0},venus_flytrap:{name:"食人魔花",hp:92,speed:0,size:1.95,dmg:18,score:240,ai:"turret",projCol:8449433,fireRate:1.7},skeleton_pirate:{name:"海盗骷髅",hp:58,speed:4.4,size:1.7,dmg:15,score:210,ai:"shooter",projCol:16317180,fireRate:2.1},toxic_frog:{name:"剧毒巨蛙",hp:64,speed:4.6,size:1.65,dmg:16,score:230,ai:"leaper"},swamp_ghoul:{name:"提灯沼泽鬼",hp:70,speed:3.9,size:1.75,dmg:15,score:220,ai:"shamble"},dracula_vamp:{name:"德古拉伯爵",hp:145,speed:4.4,size:2,dmg:20,score:420,ai:"teleport",projCol:16711765,fireRate:1.65},vamp_bat:{name:"吸血魔蝠",hp:24,speed:6.8,size:1.25,dmg:10,score:110,ai:"rush",small:!0,flying:!0},frankenstein:{name:"科学怪人",hp:210,speed:3,size:2.35,dmg:26,score:460,ai:"stomp"},werewolf:{name:"嗜血狼人",hp:98,speed:6.1,size:1.95,dmg:20,score:310,ai:"lunge"},haunted_armor:{name:"幽灵盔甲",hp:135,speed:3.5,size:2,dmg:19,score:320,ai:"shield",projCol:12616956,fireRate:2.2},mad_scientist:{name:"疯狂科学家",hp:68,speed:4.1,size:1.75,dmg:15,score:240,ai:"lobber",projCol:3800852,fireRate:1.95},bedsheet_ghost:{name:"穿墙白床单鬼",hp:52,speed:4.2,size:1.7,dmg:14,score:230,ai:"ghost",flying:!0},mummy:{name:"诅咒木乃伊",hp:120,speed:3.1,size:1.9,dmg:18,score:280,ai:"mummy"},anubis_guard:{name:"阿努比斯卫士",hp:125,speed:4.2,size:2.05,dmg:18,score:350,ai:"twinbeam",projCol:62932,fireRate:1.85},giant_scorpion:{name:"沙漠巨蝎",hp:74,speed:5.2,size:1.7,dmg:16,score:250,ai:"flank",projCol:4906624,fireRate:2.1},scarab_beetle:{name:"圣甲虫战车",hp:80,speed:5.8,size:1.5,dmg:16,score:240,ai:"charger"},pharaoh_mage:{name:"法老咒术师",hp:135,speed:3.6,size:2,dmg:20,score:390,ai:"shooter",projCol:16436245,fireRate:1.5,burst:3},martian_grunt:{name:"火星射线兵",hp:72,speed:4.7,size:1.75,dmg:16,score:260,ai:"shooter",projCol:16711833,fireRate:1.65},ufo_saucer:{name:"飞碟巡逻舰",hp:115,speed:5.4,size:2.05,dmg:18,score:360,ai:"strafe",projCol:62932,fireRate:1.4,flying:!0},brain_bot:{name:"缸中大脑机甲",hp:96,speed:4.3,size:1.85,dmg:18,score:330,ai:"homing",projCol:16020150,fireRate:2},martian_overlord:{name:"火星母舰霸主 (BOSS)",hp:1150,speed:3.6,size:3.6,dmg:24,score:3e3,ai:"boss",projCol:16711833,fireRate:1.25,boss:!0,flying:!0}},wo=[{id:"bbq_dad",name:"烤肉老爸 BBQ Dad",bonus:500},{id:"cheerleader",name:"啦啦队长 Cheerleader",bonus:550},{id:"tricycle_baby",name:"三轮车宝宝 Trike Baby",bonus:700},{id:"granny",name:"日光浴奶奶 Granny",bonus:600},{id:"nerd_kid",name:"漫画书呆子 Nerd Kid",bonus:500},{id:"dog_walker",name:"遛狗邻居 Dog Walker",bonus:550},{id:"mailman",name:"邮递员 Mailman",bonus:500},{id:"lifeguard",name:"泳池救生员 Lifeguard",bonus:600},{id:"pizza_guy",name:"披萨小哥 Pizza Guy",bonus:650},{id:"tourist",name:"夏威夷游客 Tourist",bonus:600}],tt=46;function Se(n,e,t,i,s="wall",r=!1,a=null){return{x:n,z:e,w:t,d:i,style:s,destructible:r,gateColor:a}}function R(n,e,t,i=0,s=1){return{x:n,z:e,kind:t,rotY:i,scale:s}}const Fn=[{id:0,code:"TAPE 01",title:"鬼影郊区 · SUBURBAN NIGHTMARE",subtitle:"午夜草坪大逃亡 · 拯救10位邻居",biome:"suburb",skyColor:1713732,fogColor:2109778,sunColor:16773332,ambientColor:8099528,groundPrimary:"#4ea844",groundRoad:"#434a59",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["lawn_zombie","punk_zombie","mud_crawler","killer_doll","chainsaw_maniac","killer_clown","pumpkin_head","giant_ant"],waveInterval:6.2,maxActiveEnemies:26,roads:[{x:0,z:0,w:8.4,d:88},{x:0,z:10,w:86,d:10},{x:0,z:-18,w:86,d:10}],waterZones:[{x:26,z:-32,w:14,d:10,color:54527,toxic:!1,label:"pool"}],walls:[Se(-26,26,16,2.2,"fence"),Se(-36,19,2.2,14,"fence"),Se(-16,20,2.2,10,"hedge",!0),Se(-26,36,12,2.4,"hedge",!0),Se(26,26,16,2.2,"house_wall"),Se(36,19,2.2,14,"fence"),Se(16,28,2.2,10,"gate",!1,"gold"),Se(-26,-4,18,2.4,"hedge",!0),Se(-14,-10,2.4,12,"hedge",!0),Se(-32,-28,16,2.2,"house_wall"),Se(-18,-32,2.2,12,"gate",!1,"cyan"),Se(14,-4,16,2.2,"fence"),Se(38,-28,2.4,16,"hedge",!0),Se(22,-4,2.4,10,"hedge",!0),Se(-9,26,2.2,8,"hedge",!0),Se(9,-6,2.2,8,"hedge",!0)],props:[R(-10.2,33,"suburb_house",0,1.15),R(10.2,33,"suburb_house_mint",Math.PI,1.15),R(-7.8,24,"station_wagon",Math.PI*.5,1.08),R(7.8,26,"station_wagon_red",-Math.PI*.5,1.08),R(-5.6,31,"street_lamp"),R(5.6,31,"street_lamp"),R(-5.6,20,"street_lamp"),R(5.6,20,"street_lamp"),R(-7.5,36.5,"mailbox"),R(7.5,36.5,"fire_hydrant"),R(-10.5,29,"jack_o_lantern"),R(10.5,29.5,"jack_o_lantern"),R(-11.5,20,"suburb_house_coral",0,1.12),R(-9.2,14,"suburb_tree",0,1.15),R(11.5,20,"suburb_house",Math.PI,1.12),R(9.2,14,"suburb_tree",1.2,1.15),R(-9.5,39,"lawn_flamingo"),R(9.5,39,"lawn_flamingo"),R(-11,17,"bbq_grill"),R(11,17,"wood_crate"),R(-28,30,"suburb_house_coral",0,1.1),R(28,30,"suburb_house",Math.PI,1.1),R(-28,17,"suburb_tree",.4,1.15),R(28,17,"station_wagon_green",0,1),R(-22,34,"bbq_grill"),R(22,34,"umbrella_chair"),R(-19,25,"jack_o_lantern"),R(19,25,"mailbox"),R(-38,28,"suburb_tree",1.1,1.1),R(38,28,"suburb_tree",2,1.1),R(-26,-2,"suburb_house_mint",0,1.12),R(26,-2,"suburb_house_coral",Math.PI,1.12),R(-12,2,"station_wagon_red",0,1),R(12,2,"station_wagon",Math.PI,1),R(-7.2,3,"street_lamp"),R(7.2,3,"street_lamp"),R(-7.2,-10,"street_lamp"),R(7.2,-10,"street_lamp"),R(-7.2,-26,"street_lamp"),R(7.2,-26,"street_lamp"),R(-16,-6,"suburb_tree",.6,1.1),R(16,-6,"suburb_tree",1.9,1.1),R(-36,-4,"suburb_house",Math.PI*.5,1.05),R(36,-4,"suburb_house_mint",-Math.PI*.5,1.05),R(18,-32,"umbrella_chair",.3),R(35,-32,"umbrella_chair",-.5),R(26,-24,"bbq_grill"),R(20,-25,"lawn_flamingo"),R(32,-25,"lawn_flamingo"),R(-26,-32,"suburb_house_coral",0,1.12),R(-16,-30,"station_wagon_green",Math.PI*.5),R(-35,-28,"suburb_tree",.8,1.15),R(-12,-32,"jack_o_lantern"),R(12,-32,"jack_o_lantern"),R(-8.5,-36,"fire_hydrant"),R(8.5,-36,"mailbox"),R(-18,-14,"wood_crate"),R(18,-14,"wood_crate")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:-32,z:10},{type:"tricycle_baby",x:18,z:10},{type:"granny",x:26,z:-24},{type:"nerd_kid",x:-26,z:-10},{type:"dog_walker",x:34,z:34},{type:"mailman",x:9,z:25},{type:"lifeguard",x:26,z:-39},{type:"pizza_guy",x:-34,z:-38},{type:"tourist",x:36,z:-12}],pickups:[{kind:"key_gold",x:-34,z:34},{kind:"key_cyan",x:34,z:10},{kind:"weapon_box",weaponId:"soda",x:-10,z:24},{kind:"weapon_box",weaponId:"bat",x:12,z:20},{kind:"weapon_box",weaponId:"frisbee",x:-24,z:0},{kind:"weapon_box",weaponId:"mower",x:28,z:32},{kind:"weapon_box",weaponId:"boombox",x:-28,z:-34},{kind:"medkit",x:0,z:2},{kind:"medkit",x:-36,z:-20},{kind:"medkit",x:36,z:-24},{kind:"ammo",x:-16,z:32},{kind:"ammo",x:24,z:20},{kind:"ammo",x:-16,z:-24},{kind:"ammo",x:16,z:-32}]},{id:1,code:"TAPE 02",title:"鱼人沼泽 · GILL-MAN'S BAYOU",subtitle:"酸绿毒水与木栈道迷宫",biome:"swamp",skyColor:861728,fogColor:1258281,sunColor:12779422,ambientColor:5217658,groundPrimary:"#3c5a32",groundRoad:"#7a5430",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["gill_man","swamp_blob","venus_flytrap","skeleton_pirate","toxic_frog","swamp_ghoul","lawn_zombie","giant_ant"],waveInterval:5.8,maxActiveEnemies:28,roads:[{x:0,z:0,w:10,d:86},{x:0,z:22,w:80,d:8},{x:0,z:-4,w:80,d:8},{x:0,z:-28,w:80,d:8},{x:-30,z:0,w:8,d:68},{x:30,z:0,w:8,d:68}],waterZones:[{x:-15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:-15,z:-16,w:16,d:14,color:4652859,toxic:!0},{x:15,z:-16,w:16,d:14,color:4652859,toxic:!0}],walls:[Se(-36,32,12,2.2,"wood_rail"),Se(36,32,12,2.2,"wood_rail"),Se(-30,14,2.2,10,"hedge",!0),Se(30,14,2.2,10,"gate",!1,"gold"),Se(-30,-16,2.2,10,"gate",!1,"cyan"),Se(30,-16,2.2,10,"hedge",!0),Se(-16,32,10,2.2,"hedge",!0),Se(16,32,10,2.2,"hedge",!0),Se(-14,-36,12,2.2,"wood_rail"),Se(14,-36,12,2.2,"wood_rail")],props:[R(-10.2,32,"swamp_shack",.15,1.12),R(10,31,"cypress_tree",0,1.22),R(-9.2,21,"cypress_tree",1.1,1.2),R(10.2,20,"swamp_shack",-Math.PI*.85,1.12),R(-6.2,33,"lantern_post"),R(6.2,33,"lantern_post"),R(-6.2,23,"lantern_post"),R(6.2,23,"lantern_post"),R(-8.5,37,"toxic_barrel"),R(8.5,36.5,"wood_crate"),R(-9.5,27,"sunken_boat",.4),R(9.5,27,"toxic_barrel"),R(-14,15,"cypress_tree",2,1.1),R(14,15,"cypress_tree",.7,1.15),R(-28,30,"cypress_tree",.5,1.2),R(28,30,"cypress_tree",1.7,1.2),R(-34,18,"swamp_shack",Math.PI*.4,1.05),R(34,18,"swamp_shack",-Math.PI*.4,1.05),R(-22,24,"sunken_boat",-.3),R(22,24,"sunken_boat",.6),R(-20,12,"toxic_barrel"),R(20,12,"toxic_barrel"),R(-36,6,"cypress_tree",1.2,1.15),R(36,6,"cypress_tree",2.4,1.15),R(-6.2,8,"lantern_post"),R(6.2,8,"lantern_post"),R(-6.2,-6,"lantern_post"),R(6.2,-6,"lantern_post"),R(-6.2,-22,"lantern_post"),R(6.2,-22,"lantern_post"),R(-15,-2,"cypress_tree",.9,1.2),R(15,-2,"cypress_tree",2.2,1.2),R(-28,-8,"swamp_shack",.2,1.08),R(28,-8,"swamp_shack",-.2,1.08),R(-18,-16,"sunken_boat",.2),R(18,-16,"sunken_boat",-.5),R(-11,-14,"toxic_barrel"),R(11,-14,"toxic_barrel"),R(-34,-24,"cypress_tree",1.4,1.2),R(34,-24,"cypress_tree",.3,1.2),R(-20,-30,"cypress_tree",2.1,1.15),R(20,-30,"cypress_tree",.8,1.15),R(-11,-34,"lantern_post"),R(11,-34,"lantern_post"),R(-14,-36,"wood_crate"),R(14,-36,"toxic_barrel"),R(-30,-36,"swamp_shack",0,1),R(30,-36,"swamp_shack",Math.PI,1)],hostages:[{type:"bbq_dad",x:-9,z:28},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-30,z:22},{type:"granny",x:30,z:22},{type:"nerd_kid",x:-38,z:-4},{type:"dog_walker",x:38,z:-4},{type:"mailman",x:0,z:-4},{type:"lifeguard",x:-34,z:-28},{type:"pizza_guy",x:34,z:-28},{type:"tourist",x:0,z:-28}],pickups:[{kind:"key_gold",x:-38,z:10},{kind:"key_cyan",x:38,z:-16},{kind:"weapon_box",weaponId:"vacuum",x:-8,z:22},{kind:"weapon_box",weaponId:"banana",x:12,z:22},{kind:"weapon_box",weaponId:"candle",x:-30,z:-4},{kind:"weapon_box",weaponId:"toaster",x:30,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-18},{kind:"medkit",x:-20,z:22},{kind:"medkit",x:20,z:-4},{kind:"medkit",x:-20,z:-28},{kind:"ammo",x:0,z:14},{kind:"ammo",x:-30,z:8},{kind:"ammo",x:30,z:-28}]},{id:2,code:"TAPE 03",title:"德古拉古堡 · DRACULA'S CASTLE",subtitle:"红毯大殿·吸血鬼与科学怪人之夜",biome:"castle",skyColor:1445158,fogColor:2101816,sunColor:14202110,ambientColor:8149160,groundPrimary:"#363147",groundRoad:"#8f1d38",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["dracula_vamp","vamp_bat","frankenstein","werewolf","haunted_armor","mad_scientist","bedsheet_ghost","chainsaw_maniac"],waveInterval:5.5,maxActiveEnemies:30,roads:[{x:0,z:0,w:11,d:86},{x:0,z:16,w:82,d:9},{x:0,z:-14,w:82,d:9}],waterZones:[],walls:[Se(-14,24,2.4,12,"castle_wall"),Se(14,24,2.4,12,"castle_wall"),Se(-28,28,16,2.4,"castle_wall"),Se(28,28,16,2.4,"castle_wall"),Se(-14,0,2.4,16,"castle_wall"),Se(14,0,2.4,16,"castle_wall"),Se(-28,2,16,2.4,"hedge",!0),Se(28,2,16,2.4,"gate",!1,"gold"),Se(-28,-26,16,2.4,"gate",!1,"cyan"),Se(28,-26,16,2.4,"castle_wall"),Se(-14,-28,2.4,12,"castle_wall"),Se(14,-28,2.4,12,"castle_wall")],props:[R(-9.5,32,"gothic_arch",Math.PI*.5,1.16),R(9.5,32,"gothic_arch",-Math.PI*.5,1.16),R(-7.2,34,"candelabra",0,1.1),R(7.2,34,"candelabra",0,1.1),R(-7.2,24,"candelabra",0,1.1),R(7.2,24,"candelabra",0,1.1),R(-9.8,24,"bookshelf",Math.PI*.5,1.15),R(9.8,24,"bookshelf",-Math.PI*.5,1.15),R(-9.5,18,"coffin",.25,1.05),R(9.5,18,"alchemy_table",-.2,1.05),R(-12,38,"coffin",0,1),R(12,38,"alchemy_table",0,1),R(-26,30,"bookshelf",0,1.1),R(-34,30,"bookshelf",0,1.1),R(-28,22,"candelabra"),R(26,30,"coffin",.3,1.1),R(34,30,"coffin",-.2,1.1),R(28,22,"candelabra"),R(-22,10,"gothic_arch",0,1.1),R(22,10,"gothic_arch",0,1.1),R(-36,12,"alchemy_table",Math.PI*.5),R(36,12,"alchemy_table",-Math.PI*.5),R(-7.2,12,"candelabra",0,1.1),R(7.2,12,"candelabra",0,1.1),R(-7.2,0,"candelabra",0,1.1),R(7.2,0,"candelabra",0,1.1),R(-7.2,-14,"candelabra",0,1.1),R(7.2,-14,"candelabra",0,1.1),R(-12,4,"gothic_arch",Math.PI*.5,1.08),R(12,4,"gothic_arch",-Math.PI*.5,1.08),R(-12,-10,"gothic_arch",Math.PI*.5,1.08),R(12,-10,"gothic_arch",-Math.PI*.5,1.08),R(-26,-4,"bookshelf",0,1.1),R(26,-4,"coffin",0,1.1),R(-36,-10,"candelabra"),R(36,-10,"candelabra"),R(-24,-26,"gothic_arch",0,1.1),R(24,-26,"gothic_arch",0,1.1),R(-16,-24,"alchemy_table"),R(16,-24,"alchemy_table"),R(-32,-32,"coffin",.4),R(32,-32,"coffin",-.4),R(-10,-32,"candelabra",0,1.15),R(10,-32,"candelabra",0,1.15),R(-15,-36,"bookshelf",0),R(15,-36,"bookshelf",0)],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:25},{type:"tricycle_baby",x:-28,z:16},{type:"granny",x:28,z:16},{type:"nerd_kid",x:-34,z:-4},{type:"dog_walker",x:34,z:-4},{type:"mailman",x:0,z:2},{type:"lifeguard",x:-34,z:-36},{type:"pizza_guy",x:34,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:8},{kind:"key_cyan",x:36,z:-8},{kind:"weapon_box",weaponId:"frisbee",x:-8,z:22},{kind:"weapon_box",weaponId:"candle",x:8,z:22},{kind:"weapon_box",weaponId:"bat",x:-24,z:-4},{kind:"weapon_box",weaponId:"toaster",x:24,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-14},{kind:"medkit",x:-20,z:28},{kind:"medkit",x:20,z:28},{kind:"medkit",x:0,z:-10},{kind:"ammo",x:-34,z:16},{kind:"ammo",x:34,z:16},{kind:"ammo",x:-24,z:-34}]},{id:3,code:"TAPE 04",title:"木乃伊金字塔 · CURSE OF THE PYRAMID",subtitle:"黄金砂岩迷宫·圣甲虫与法老诅咒",biome:"pyramid",skyColor:2824978,fogColor:3876376,sunColor:16765312,ambientColor:13211227,groundPrimary:"#c9974c",groundRoad:"#e3ba76",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["mummy","anubis_guard","giant_scorpion","scarab_beetle","pharaoh_mage","skeleton_pirate","bedsheet_ghost","killer_doll"],waveInterval:5.2,maxActiveEnemies:32,roads:[{x:0,z:0,w:10,d:86},{x:0,z:24,w:80,d:8},{x:0,z:0,w:80,d:8},{x:0,z:-24,w:80,d:8}],waterZones:[],walls:[Se(-16,12,16,2.6,"sandstone"),Se(16,12,16,2.6,"sandstone"),Se(-16,-12,16,2.6,"sandstone"),Se(16,-12,16,2.6,"sandstone"),Se(-32,12,2.6,14,"hedge",!0),Se(32,12,2.6,14,"gate",!1,"gold"),Se(-32,-12,2.6,14,"gate",!1,"cyan"),Se(32,-12,2.6,14,"hedge",!0),Se(-22,34,14,2.6,"sandstone"),Se(22,34,14,2.6,"sandstone"),Se(-22,-34,14,2.6,"sandstone"),Se(22,-34,14,2.6,"sandstone")],props:[R(-9.2,32,"anubis_statue",Math.PI*.5,1.22),R(9.2,32,"anubis_statue",-Math.PI*.5,1.22),R(-7.2,35,"fire_brazier",0,1.1),R(7.2,35,"fire_brazier",0,1.1),R(-7.2,23,"fire_brazier",0,1.1),R(7.2,23,"fire_brazier",0,1.1),R(-9.8,22,"obelisk",0,1.18),R(9.8,22,"obelisk",0,1.18),R(-9.5,17,"treasure_chest",.4,1.05),R(9.5,17,"sarcophagus",-.2,1.05),R(0,26,"scarab_plate",0,1.05),R(-11,39,"treasure_chest",.2),R(11,39,"treasure_chest",-.3),R(-28,30,"sarcophagus",0,1.1),R(28,30,"sarcophagus",0,1.1),R(-22,24,"fire_brazier"),R(22,24,"fire_brazier"),R(-35,22,"anubis_statue",Math.PI*.5,1.1),R(35,22,"anubis_statue",-Math.PI*.5,1.1),R(-28,12,"scarab_plate"),R(28,12,"scarab_plate"),R(-36,4,"obelisk",0,1.1),R(36,4,"obelisk",0,1.1),R(-7.2,10,"fire_brazier",0,1.1),R(7.2,10,"fire_brazier",0,1.1),R(-7.2,-4,"fire_brazier",0,1.1),R(7.2,-4,"fire_brazier",0,1.1),R(-7.2,-18,"fire_brazier",0,1.1),R(7.2,-18,"fire_brazier",0,1.1),R(-12,2,"anubis_statue",Math.PI*.5,1.1),R(12,2,"anubis_statue",-Math.PI*.5,1.1),R(0,-10,"scarab_plate",0,1.1),R(-24,-8,"treasure_chest",.3),R(24,-8,"treasure_chest",-.4),R(-34,-14,"sarcophagus",Math.PI*.5),R(34,-14,"sarcophagus",Math.PI*.5),R(-16,-26,"obelisk",0,1.12),R(16,-26,"obelisk",0,1.12),R(-28,-28,"anubis_statue",0,1.15),R(28,-28,"anubis_statue",0,1.15),R(-10,-33,"fire_brazier",0,1.15),R(10,-33,"fire_brazier",0,1.15),R(-20,-35,"treasure_chest",.5),R(20,-35,"treasure_chest",-.5),R(-34,-34,"sarcophagus",0),R(34,-34,"sarcophagus",0)],hostages:[{type:"bbq_dad",x:-9,z:30},{type:"cheerleader",x:9,z:26},{type:"tricycle_baby",x:-36,z:12},{type:"granny",x:36,z:12},{type:"nerd_kid",x:-18,z:0},{type:"dog_walker",x:18,z:0},{type:"mailman",x:0,z:24},{type:"lifeguard",x:-36,z:-36},{type:"pizza_guy",x:36,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:0},{kind:"key_cyan",x:36,z:0},{kind:"weapon_box",weaponId:"mower",x:-10,z:24},{kind:"weapon_box",weaponId:"vacuum",x:10,z:24},{kind:"weapon_box",weaponId:"soda",x:-24,z:24},{kind:"weapon_box",weaponId:"toaster",x:24,z:-24},{kind:"weapon_box",weaponId:"boombox",x:0,z:0},{kind:"medkit",x:-16,z:24},{kind:"medkit",x:16,z:-24},{kind:"medkit",x:0,z:-8},{kind:"ammo",x:-24,z:-24},{kind:"ammo",x:24,z:24}]},{id:4,code:"TAPE 05",title:"51区露天影院 · AREA 51 FINALE",subtitle:"外星飞碟坠毁·最终火星霸主决战！",biome:"area51",skyColor:724772,fogColor:1317690,sunColor:8454122,ambientColor:6124216,groundPrimary:"#2a3045",groundRoad:"#1b2030",spawn:{x:0,z:37},portal:{x:0,z:-38},hasBoss:!0,bossSpawn:{x:0,z:-16},roster:["martian_grunt","ufo_saucer","brain_bot","mad_scientist","chainsaw_maniac","dracula_vamp","anubis_guard","frankenstein"],waveInterval:5,maxActiveEnemies:32,roads:[{x:0,z:0,w:14,d:86},{x:0,z:16,w:84,d:10},{x:0,z:-16,w:84,d:16}],waterZones:[],walls:[Se(-24,28,16,2.4,"lab_wall"),Se(24,28,16,2.4,"lab_wall"),Se(-34,10,2.4,14,"gate",!1,"gold"),Se(34,10,2.4,14,"gate",!1,"cyan"),Se(-22,4,14,2.4,"hedge",!0),Se(22,4,14,2.4,"hedge",!0),Se(-34,-28,12,2.4,"lab_wall"),Se(34,-28,12,2.4,"lab_wall")],props:[R(-9.4,32,"retro_car",.15,1.12),R(9.4,32,"retro_car_cyan",-.15,1.12),R(-9.6,22,"crashed_ufo",.25,.92),R(9.6,22,"retro_car_yellow",-.1,1.12),R(-7.5,35,"tesla_coil",0,1),R(7.5,35,"tesla_coil",0,1),R(-7.5,25,"hazard_barrier",0,1),R(7.5,25,"hazard_barrier",0,1),R(-13,39,"snack_booth",.2,1),R(13,39,"snack_booth",-.2,1),R(-9,14,"tesla_coil",0,1.15),R(9,14,"tesla_coil",0,1.15),R(-26,28,"crashed_ufo",.4,1.05),R(26,28,"crashed_ufo",-.4,1.05),R(-28,16,"retro_car_cyan",0,1.05),R(-20,16,"retro_car_yellow",0,1.05),R(20,16,"retro_car",0,1.05),R(28,16,"retro_car_cyan",0,1.05),R(-36,24,"tesla_coil"),R(36,24,"tesla_coil"),R(-26,-2,"drive_in_screen",.2,1.05),R(26,-2,"drive_in_screen",-.2,1.05),R(-10,2,"hazard_barrier"),R(10,2,"hazard_barrier"),R(-16,-10,"retro_car_yellow",Math.PI*.1),R(16,-10,"retro_car",-Math.PI*.1),R(-34,-14,"tesla_coil",0,1.1),R(34,-14,"tesla_coil",0,1.1),R(0,-26,"drive_in_screen",0,1.18),R(-18,-26,"crashed_ufo",.2,1.05),R(18,-26,"crashed_ufo",-.3,1.05),R(-10,-34,"tesla_coil",0,1.12),R(10,-34,"tesla_coil",0,1.12),R(-28,-34,"snack_booth",0),R(28,-34,"snack_booth",0),R(-36,-26,"retro_car_cyan",.4),R(36,-26,"retro_car_yellow",-.4),R(-12,-18,"hazard_barrier"),R(12,-18,"hazard_barrier")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-38,z:16},{type:"granny",x:38,z:16},{type:"nerd_kid",x:-20,z:14},{type:"dog_walker",x:20,z:14},{type:"mailman",x:-38,z:-18},{type:"lifeguard",x:38,z:-18},{type:"pizza_guy",x:-26,z:-36},{type:"tourist",x:26,z:-36}],pickups:[{kind:"key_gold",x:-16,z:32},{kind:"key_cyan",x:16,z:32},{kind:"weapon_box",weaponId:"toaster",x:-10,z:26},{kind:"weapon_box",weaponId:"candle",x:10,z:26},{kind:"weapon_box",weaponId:"mower",x:-28,z:0},{kind:"weapon_box",weaponId:"frisbee",x:28,z:0},{kind:"weapon_box",weaponId:"boombox",x:0,z:4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-28},{kind:"medkit",x:-18,z:-16},{kind:"medkit",x:18,z:-16},{kind:"medkit",x:0,z:20},{kind:"ammo",x:-14,z:-2},{kind:"ammo",x:14,z:-2}]}],vn=0,mn=1,ne=2,re=3,Nr=new Un({vertexColors:!0}),Br=new wh({vertexColors:!0,specular:10132122,shininess:70}),Fr=new Mt({vertexColors:!0,toneMapped:!1}),Cg=[1,.8,.62,.44],Pg=[{dir:[1,0,0],shade:.93,corners:[{p:[1,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[1,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[1,1,0],u1:[0,1,0],u2:[0,0,-1]},{p:[1,1,1],u1:[0,1,0],u2:[0,0,1]}]},{dir:[-1,0,0],shade:.81,corners:[{p:[0,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[0,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[0,1,1],u1:[0,1,0],u2:[0,0,1]},{p:[0,1,0],u1:[0,1,0],u2:[0,0,-1]}]},{dir:[0,1,0],shade:1.07,corners:[{p:[0,1,1],u1:[-1,0,0],u2:[0,0,1]},{p:[1,1,1],u1:[1,0,0],u2:[0,0,1]},{p:[1,1,0],u1:[1,0,0],u2:[0,0,-1]},{p:[0,1,0],u1:[-1,0,0],u2:[0,0,-1]}]},{dir:[0,-1,0],shade:.56,corners:[{p:[0,0,0],u1:[-1,0,0],u2:[0,0,-1]},{p:[1,0,0],u1:[1,0,0],u2:[0,0,-1]},{p:[1,0,1],u1:[1,0,0],u2:[0,0,1]},{p:[0,0,1],u1:[-1,0,0],u2:[0,0,1]}]},{dir:[0,0,1],shade:.96,corners:[{p:[0,0,1],u1:[-1,0,0],u2:[0,-1,0]},{p:[1,0,1],u1:[1,0,0],u2:[0,-1,0]},{p:[1,1,1],u1:[1,0,0],u2:[0,1,0]},{p:[0,1,1],u1:[-1,0,0],u2:[0,1,0]}]},{dir:[0,0,-1],shade:.75,corners:[{p:[1,0,0],u1:[1,0,0],u2:[0,-1,0]},{p:[0,0,0],u1:[-1,0,0],u2:[0,-1,0]},{p:[0,1,0],u1:[-1,0,0],u2:[0,1,0]},{p:[1,1,0],u1:[1,0,0],u2:[0,1,0]}]}];function Ea(n,e,t,i=0){let s=n*374761393+e*668265263+t*2147483647+i*1597334677|0;return s=(s^s>>>13)*1274126177,s=s^s>>>16,(s>>>0)/4294967295}class Te{constructor(e,t,i,s=.08){this.nx=e|0,this.ny=t|0,this.nz=i|0,this.voxelSize=s,this.strideY=this.nx,this.strideZ=this.nx*this.ny;const r=this.nx*this.ny*this.nz;this.colors=new Uint32Array(r),this.mats=new Uint8Array(r)}_idx(e,t,i){return e+t*this.strideY+i*this.strideZ}inBounds(e,t,i){return e>=0&&e<this.nx&&t>=0&&t<this.ny&&i>=0&&i<this.nz}set(e,t,i,s,r=mn){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const a=e+t*this.strideY+i*this.strideZ;this.colors[a]=s>>>0,this.mats[a]=r}fillSphere(e,t,i,s,r,a=mn){const o=s*s,l=Math.floor(e-s),c=Math.ceil(e+s),f=Math.floor(t-s),u=Math.ceil(t+s),d=Math.floor(i-s),p=Math.ceil(i+s);for(let h=d;h<=p;h++)for(let x=f;x<=u;x++)for(let g=l;g<=c;g++){const m=g-e,E=x-t,w=h-i;m*m+E*E+w*w<=o&&this.set(g,x,h,r,a)}}fillCylinderY(e,t,i,s,r,a,o=mn){const l=i*i,c=Math.floor(e-i),f=Math.ceil(e+i),u=Math.floor(t-i),d=Math.ceil(t+i),p=Math.round(Math.min(s,r)),h=Math.round(Math.max(s,r));for(let x=u;x<=d;x++)for(let g=c;g<=f;g++){const m=g-e,E=x-t;if(m*m+E*E<=l)for(let w=p;w<=h;w++)this.set(g,w,x,a,o)}}clear(e,t,i){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const s=e+t*this.strideY+i*this.strideZ;this.mats[s]=vn}getMat(e,t,i){return e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz?vn:this.mats[e+t*this.strideY+i*this.strideZ]}fillBox(e,t,i,s,r,a,o,l=mn){const c=Math.max(0,Math.floor(Math.min(e,s))),f=Math.min(this.nx-1,Math.floor(Math.max(e,s))),u=Math.max(0,Math.floor(Math.min(t,r))),d=Math.min(this.ny-1,Math.floor(Math.max(t,r))),p=Math.max(0,Math.floor(Math.min(i,a))),h=Math.min(this.nz-1,Math.floor(Math.max(i,a))),x=o>>>0;for(let g=p;g<=h;g++){const m=g*this.strideZ;for(let E=u;E<=d;E++){const w=m+E*this.strideY;for(let S=c;S<=f;S++)this.colors[w+S]=x,this.mats[w+S]=l}}}carveBox(e,t,i,s,r,a){const o=Math.max(0,Math.floor(Math.min(e,s))),l=Math.min(this.nx-1,Math.floor(Math.max(e,s))),c=Math.max(0,Math.floor(Math.min(t,r))),f=Math.min(this.ny-1,Math.floor(Math.max(t,r))),u=Math.max(0,Math.floor(Math.min(i,a))),d=Math.min(this.nz-1,Math.floor(Math.max(i,a)));for(let p=u;p<=d;p++){const h=p*this.strideZ;for(let x=c;x<=f;x++){const g=h+x*this.strideY;for(let m=o;m<=l;m++)this.mats[g+m]=vn}}}fillEllipsoid(e,t,i,s,r,a,o,l=mn){const c=Math.max(0,Math.floor(e-s)),f=Math.min(this.nx-1,Math.ceil(e+s)),u=Math.max(0,Math.floor(t-r)),d=Math.min(this.ny-1,Math.ceil(t+r)),p=Math.max(0,Math.floor(i-a)),h=Math.min(this.nz-1,Math.ceil(i+a)),x=1/Math.max(.001,s),g=1/Math.max(.001,r),m=1/Math.max(.001,a),E=o>>>0;for(let w=p;w<=h;w++){const S=(w-i)*m,I=S*S,C=w*this.strideZ;for(let A=u;A<=d;A++){const L=(A-t)*g,b=L*L+I;if(b>1)continue;const v=C+A*this.strideY;for(let P=c;P<=f;P++){const O=(P-e)*x;O*O+b<=1&&(this.colors[v+P]=E,this.mats[v+P]=l)}}}}fillCylinder(e,t,i,s,r,a,o,l=mn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(0,Math.floor(e-r)),d=Math.min(this.nx-1,Math.ceil(e+r)),p=Math.max(0,Math.floor(s-a)),h=Math.min(this.nz-1,Math.ceil(s+a)),x=1/Math.max(.001,r),g=1/Math.max(.001,a),m=o>>>0;for(let E=p;E<=h;E++){const w=(E-s)*g,S=w*w;if(S>1)continue;const I=E*this.strideZ;for(let C=u;C<=d;C++){const A=(C-e)*x;if(A*A+S<=1)for(let L=c;L<=f;L++){const b=I+L*this.strideY+C;this.colors[b]=m,this.mats[b]=l}}}}fillCone(e,t,i,s,r,a,o,l=mn){const c=Math.max(0,Math.floor(Math.min(t,i))),f=Math.min(this.ny-1,Math.floor(Math.max(t,i))),u=Math.max(1,f-c),d=o>>>0;for(let p=c;p<=f;p++){const h=(p-c)/u,x=r+(a-r)*h;if(x<=.1)continue;const g=x*x,m=Math.max(0,Math.floor(e-x)),E=Math.min(this.nx-1,Math.ceil(e+x)),w=Math.max(0,Math.floor(s-x)),S=Math.min(this.nz-1,Math.ceil(s+x));for(let I=w;I<=S;I++){const C=I-s,A=I*this.strideZ+p*this.strideY;for(let L=m;L<=E;L++){const b=L-e;b*b+C*C<=g&&(this.colors[A+L]=d,this.mats[A+L]=l)}}}}fillLine(e,t,i,s,r,a,o,l,c=mn){const f=Math.hypot(s-e,r-t,a-i),u=Math.max(1,Math.ceil(f*2));for(let d=0;d<=u;d++){const p=d/u,h=e+(s-e)*p,x=t+(r-t)*p,g=i+(a-i)*p;o<=.6?this.set(h,x,g,l,c):this.fillEllipsoid(h,x,g,o,o,o,l,c)}}mirrorX(){const e=Math.floor(this.nx/2);for(let t=0;t<this.nz;t++){const i=t*this.strideZ;for(let s=0;s<this.ny;s++){const r=i+s*this.strideY;for(let a=0;a<e;a++){const o=this.nx-1-a;this.colors[r+o]=this.colors[r+a],this.mats[r+o]=this.mats[r+a]}}}}paintStrata(e,t=3,i=1.6,s=17){const r=e.length;for(let a=0;a<this.nz;a++){const o=a*this.strideZ;for(let l=0;l<this.ny;l++){const c=o+l*this.strideY;for(let f=0;f<this.nx;f++){const u=c+f;if(this.mats[u]!==mn)continue;const d=Math.sin(f*.24+s)*i+Math.cos(a*.29-s*.7)*i*.8,p=(Ea(f,l,a,s)-.5)*.65,x=(Math.floor((l+d+p)/t)%r+r)%r;this.colors[u]=e[x]>>>0}}}}bevelEdges(e=.75,t=99,i=1){const s=[];for(let r=0;r<this.nz;r++)for(let a=i;a<this.ny;a++)for(let o=0;o<this.nx;o++){if(this.getMat(o,a,r)===vn)continue;let l=0;this.getMat(o+1,a,r)||l++,this.getMat(o-1,a,r)||l++,this.getMat(o,a+1,r)||l++,this.getMat(o,a-1,r)||l++,this.getMat(o,a,r+1)||l++,this.getMat(o,a,r-1)||l++,l>=3&&Ea(o,a,r,t)<e&&s.push(this._idx(o,a,r))}for(let r=0;r<s.length;r++)this.mats[s[r]]=vn}compileGeometries(e={}){const{pivot:t=[this.nx*.5,0,this.nz*.5],emissiveBoost:i=1.68,jitterAmp:s=.045,aoStrength:r=1}=e,a={[mn]:{pos:[],nrm:[],col:[],idx:[],v:0},[ne]:{pos:[],nrm:[],col:[],idx:[],v:0},[re]:{pos:[],nrm:[],col:[],idx:[],v:0}},o=this.voxelSize,l=t[0],c=t[1],f=t[2],u=new ke,d=[1,1,1,1];for(let h=0;h<this.nz;h++){const x=h*this.strideZ;for(let g=0;g<this.ny;g++){const m=x+g*this.strideY;for(let E=0;E<this.nx;E++){const w=m+E,S=this.mats[w];if(S===vn)continue;const I=a[S],C=S===re;u.setHex(this.colors[w]);const A=u.r,L=u.g,b=u.b,v=C?1:1-s+Ea(E,g,h,41)*s*2;for(let P=0;P<6;P++){const O=Pg[P],k=O.dir[0],Y=O.dir[1],$=O.dir[2],X=E+k,J=g+Y,V=h+$;if(this.getMat(X,J,V)!==vn)continue;const oe=C?i:O.shade*v,de=O.corners;for(let Ne=0;Ne<4;Ne++){const Ze=de[Ne];let q=1;if(!C&&r>0){const me=Ze.u1,se=Ze.u2,Re=this.getMat(X+me[0],J+me[1],V+me[2])!==vn?1:0,We=this.getMat(X+se[0],J+se[1],V+se[2])!==vn?1:0,Pe=this.getMat(X+me[0]+se[0],J+me[1]+se[1],V+me[2]+se[2])!==vn?1:0,mt=Re&&We?3:Re+We+Pe;q=1-(1-Cg[mt])*r}d[Ne]=q,I.pos.push((E+Ze.p[0]-l)*o,(g+Ze.p[1]-c)*o,(h+Ze.p[2]-f)*o),I.nrm.push(k,Y,$);const ie=oe*q;I.col.push(A*ie,L*ie,b*ie)}const pe=I.v;d[0]+d[2]>d[1]+d[3]?I.idx.push(pe,pe+1,pe+2,pe,pe+2,pe+3):I.idx.push(pe+1,pe+2,pe+3,pe+1,pe+3,pe),I.v+=4}}}}const p=h=>{if(h.v===0)return null;const x=new $t;return x.setAttribute("position",new ht(h.pos,3)),x.setAttribute("normal",new ht(h.nrm,3)),x.setAttribute("color",new ht(h.col,3)),x.setIndex(h.idx),x.computeBoundingSphere(),x};return{matte:p(a[mn]),metal:p(a[ne]),emissive:p(a[re])}}compileGroup(e={}){const t=this.compileGeometries(e);return Ig(t,e)}}function Ig(n,e={}){const{castShadow:t=!0,receiveShadow:i=!0}=e,s=new Yt;let r=null;if(n.matte){const a=new be(n.matte,Nr);a.castShadow=t,a.receiveShadow=i,s.add(a),r=a}if(n.metal){const a=new be(n.metal,Br);a.castShadow=t,a.receiveShadow=i,s.add(a),r||(r=a)}if(n.emissive){const a=new be(n.emissive,Fr);a.castShadow=!1,a.receiveShadow=!1,s.add(a)}return s.userData.solidMesh=r,s}const wa=new Map,Ta=new Map;function $e(n,e={}){const t=n.compileGeometries({centerXZ:!0,minYZero:!0,...e}),i=new Yt;if(t.matte){const s=new be(t.matte,Nr);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.metal){const s=new be(t.metal,Br);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.emissive){const s=new be(t.emissive,Fr);i.add(s)}return i}function Lg(n,e){return wa.has(n)||wa.set(n,e()),wa.get(n).clone()}function Aa(n,e,t,i,s,r){const a=new Te(30,26,24,.22);a.fillBox(1,0,2,28,1,21,6583435),a.fillBox(2,2,3,27,2,20,9741240);for(let l=3;l<=14;l++){const c=l%2===0?n:e;a.fillBox(2,l,3,27,l,20,c)}for(const[l,c]of[[2,3],[27,3],[2,20],[27,20]])a.fillBox(l,3,c,l,14,c,16777215);a.fillBox(8,0,21,18,1,23,7893356),a.fillBox(11,0,23,15,0,23,14078929),a.fillBox(8,2,23,8,8,23,16777215),a.fillBox(18,2,23,18,8,23,16777215),a.fillBox(8,4,21,10,4,23,16777215),a.fillBox(16,4,21,18,4,23,16777215);for(let l=7;l<=19;l++){const c=l%2===0?r:16777215;a.fillBox(l,9,21,l,9,22,c),a.fillBox(l,8,23,l,8,23,c)}a.fillBox(11,2,20,15,8,20,16777215),a.fillBox(12,2,20,14,7,20,r),a.set(14,5,21,16436245,ne),a.set(16,7,21,16769333,re),a.fillBox(20,2,20,26,8,20,14870768);for(let l=3;l<=7;l+=2)a.fillBox(20,l,20,26,l,20,9741240);a.fillBox(21,7,20,25,7,20,16707722,re);const o=(l,c,f)=>{a.fillBox(l-1,c,f,l-1,c+3,f,s),a.fillBox(l+4,c,f,l+4,c+3,f,s),a.fillBox(l,c,f,l+3,c+3,f,16777215),a.fillBox(l,c+1,f,l+3,c+2,f,16772984,re),a.fillBox(l+1,c,f,l+2,c+3,f,16772984,re),a.set(l+1,c+1,f,16777215),a.fillBox(l-1,c-1,f+1,l+4,c-1,f+1,16777215)};o(4,4,20),o(4,10,20),o(12,10,20),o(21,10,20);for(const l of[7,14])a.fillBox(2,5,l,2,8,l+3,16772984,re),a.fillBox(27,5,l,27,8,l+3,16772984,re);for(let l=0;l<=9;l++){const c=14+l,f=1+l,u=22-l;if(f>u)break;const d=l%2===0?t:i;a.fillBox(1,c,f,28,c,u,d),l>0&&l<9&&(a.fillBox(2,c,f+1,2,c,u-1,n),a.fillBox(27,c,f+1,27,c,u-1,n))}return a.fillBox(1,23,11,28,23,12,16317180),a.fillBox(22,16,6,25,25,9,10033947),a.fillBox(21,25,5,26,25,10,8330525),a.clear(23,25,7),a.clear(24,25,8),$e(a)}function Ra(n,e){const t=new Te(24,12,12,.18);for(const[i,s]of[[4,1],[4,10],[18,1],[18,10]])t.fillBox(i-1,0,s,i+1,2,s,1579035),t.set(i,1,s,14870768,ne);return t.fillBox(1,2,1,22,2,10,3359061,ne),t.fillBox(0,2,1,1,3,10,14870768,ne),t.fillBox(22,2,1,23,3,10,14870768,ne),t.fillBox(1,3,1,22,6,10,n),t.fillBox(4,3,1,20,5,1,9584654),t.fillBox(4,3,10,20,5,10,9584654),t.fillBox(4,5,1,20,5,1,14251782),t.fillBox(4,5,10,20,5,10,14251782),t.fillBox(7,7,2,20,10,9,959977,ne),t.fillBox(7,7,2,7,10,2,n),t.fillBox(7,7,9,7,10,9,n),t.fillBox(13,7,2,13,10,2,n),t.fillBox(13,7,9,13,10,9,n),t.fillBox(20,7,2,20,10,9,n),t.fillBox(6,10,2,20,10,9,e),t.fillBox(9,11,3,18,11,3,13358561,ne),t.fillBox(9,11,8,18,11,8,13358561,ne),t.fillBox(1,4,2,1,5,3,16707722,re),t.fillBox(1,4,8,1,5,9,16707722,re),t.fillBox(22,4,2,22,5,3,16711748,re),t.fillBox(22,4,8,22,5,9,16711748,re),$e(t)}function Dg(){const n=new Te(10,28,10,.16);return n.fillBox(3,0,3,6,2,6,1976635,ne),n.fillBox(4,3,4,5,22,5,988970,ne),n.fillBox(2,22,2,7,22,7,1976635,ne),n.fillBox(3,23,3,6,25,6,16774064,re),n.fillBox(2,26,2,7,26,7,988970,ne),n.fillBox(4,27,4,5,27,5,16436245,ne),$e(n)}function Ug(){const n=new Te(18,24,18,.18);return n.fillBox(7,0,7,10,1,10,6044193),n.fillBox(8,2,8,9,10,9,7029795),n.fillBox(6,8,8,11,9,9,7029795),n.fillSphere(9,14,9,6.2,2980395),n.fillSphere(6,13,8,4.2,3710004),n.fillSphere(12,13,10,4.2,2451748),n.fillSphere(9,18,9,4.6,5030981),n.fillSphere(8,20,8,2.8,7528549),$e(n)}function Ng(){const n=new Te(12,12,12,.14);return n.fillBox(3,0,3,3,5,3,9741240,ne),n.fillBox(8,0,3,8,5,3,9741240,ne),n.fillBox(5,0,8,6,5,8,9741240,ne),n.fillCylinderY(5.5,5.5,4.2,5,8,14427686,ne),n.fillCylinderY(5.5,5.5,3.2,8,8,16733440,re),n.fillBox(4,9,5,7,9,6,8138002),$e(n)}function Bg(){const n=new Te(16,18,16,.16);n.fillBox(2,1,8,13,2,13,16777215),n.fillBox(2,2,9,13,2,12,3718648),n.fillBox(2,3,8,4,6,13,959977),n.fillBox(7,0,6,8,14,7,14870768,ne);for(let e=1;e<=14;e++)for(let t=1;t<=14;t++){const i=Math.hypot(e-7.5,t-6.5);if(i<=6.5){const s=15-Math.floor(i*.45),r=Math.atan2(t-6.5,e-7.5),a=Math.floor((r+Math.PI)/(Math.PI/4))%2===0;n.set(e,s,t,a?16711790:16777215)}}return $e(n)}function Fg(){const n=new Te(9,9,9,.14);return n.fillSphere(4,4,4,3.6,16739584),n.fillBox(4,7,4,4,8,4,2278750),n.set(2,5,7,16769333,re),n.set(6,5,7,16769333,re),n.fillBox(2,2,7,6,3,7,16769333,re),n.set(4,3,7,16739584),$e(n)}function Og(){const n=new Te(8,11,8,.13);return n.fillBox(2,0,2,5,1,5,10033947,ne),n.fillBox(2,2,2,5,7,5,15680580,ne),n.fillBox(1,5,3,6,6,4,16436245,ne),n.fillBox(2,8,2,5,9,5,14427686,ne),n.fillBox(3,10,3,4,10,4,16436245,ne),$e(n)}function zg(){const n=new Te(8,13,10,.13);return n.fillBox(3,0,4,4,8,5,7877903),n.fillBox(2,9,2,5,12,8,2450411,ne),n.fillBox(6,10,5,6,12,6,15680580),$e(n)}function kg(){const n=new Te(8,12,8,.12);return n.fillBox(4,0,4,4,5,4,13358561,ne),n.fillBox(2,5,3,6,7,5,16731558),n.fillBox(5,8,4,6,11,4,16731558),n.set(7,10,4,1120295),$e(n)}function _c(){const n=new Te(10,10,10,.16);n.fillBox(0,0,0,9,9,9,10576391),n.fillBox(1,1,0,8,8,9,13273604),n.fillBox(0,1,1,9,8,8,13273604);for(let e=1;e<=8;e++)n.set(e,e,0,7877903),n.set(e,e,9,7877903),n.set(0,e,e,7877903),n.set(9,e,e,7877903);return $e(n)}function Gg(){const n=new Te(20,32,20,.19);n.fillCylinderY(10,10,5.2,0,2,4140574),n.fillCylinderY(10,10,3.6,3,6,5126436),n.fillBox(5,0,9,14,2,10,3811352),n.fillBox(9,0,5,10,2,14,3811352);for(let e=6;e<=20;e++){const t=Math.round(Math.sin(e*.35)*1.4),i=Math.round(Math.cos(e*.3)*1.2);n.fillBox(9+t,e,9+i,11+t,e,11+i,e%2===0?5389350:4337437)}n.fillBox(4,18,9,15,19,10,4337437),n.fillBox(9,19,4,10,20,15,4337437),n.fillSphere(10,24,10,6.8,1985835),n.fillSphere(6,22,8,4.6,2778680),n.fillSphere(14,22,12,4.6,2184238),n.fillSphere(10,27,10,4.5,3833156);for(const[e,t,i]of[[4,8,9],[15,9,10],[8,4,8],[11,15,11],[6,13,7],[13,6,8]])for(let s=0;s<i;s++)n.set(e,20-s,t,s%2===0?8694156:5405039);return $e(n)}function Hg(){const n=new Te(26,22,20,.22);for(const[e,t]of[[2,2],[23,2],[2,17],[23,17],[12,17]])n.fillBox(e,0,t,e+1,3,t+1,3876373);n.fillBox(1,3,1,24,3,18,7031339);for(let e=4;e<=13;e++)n.fillBox(3,e,2,22,e,13,e%2===0?6045736:5059615);n.fillBox(5,7,13,8,10,13,16758531,re),n.fillBox(17,7,13,20,10,13,16758531,re),n.fillBox(11,4,13,14,10,13,3350545),n.set(16,10,15,16769333,re);for(let e=1;e<=17;e++){const t=14+Math.floor((17-e)*.35);for(let i=1;i<=24;i++){const s=i%2===0?6583435:4674921;n.fillBox(i,t,e,i,t+1,e,s,ne)}}return n.fillBox(6,17,6,10,18,9,10105874),n.fillBox(16,16,10,19,17,13,8138002),$e(n)}function Vg(){const n=new Te(10,22,10,.16);return n.fillBox(4,0,4,5,19,5,4862750),n.fillBox(4,18,4,8,19,5,4862750),n.fillBox(7,14,4,8,17,5,16760331,re),n.fillBox(7,17,4,8,17,5,1976635,ne),n.fillBox(7,13,4,8,13,5,1976635,ne),$e(n)}function Wg(){const n=new Te(20,7,10,.16);return n.fillBox(2,0,2,17,1,7,6044193),n.fillBox(1,1,1,18,4,2,7883818),n.fillBox(1,1,7,18,4,8,7883818),n.fillBox(1,1,2,2,4,7,7029795),n.fillBox(17,1,2,18,4,7,7029795),n.fillBox(7,2,2,8,2,7,9198130),n.fillBox(12,2,2,13,2,7,9198130),$e(n)}function Xg(){const n=new Te(10,14,10,.15);return n.fillCylinderY(4.5,4.5,3.8,0,11,1976635,ne),n.fillCylinderY(4.5,4.5,4.1,3,4,16436245,ne),n.fillCylinderY(4.5,4.5,4.1,8,9,16436245,ne),n.fillCylinderY(4.5,4.5,3.2,12,12,3800852,re),n.fillBox(4,5,8,5,11,8,3800852,re),$e(n)}function Yg(){const n=new Te(22,30,12,.2);n.fillBox(1,0,2,6,20,9,3879765),n.fillBox(15,0,2,20,20,9,3879765),n.fillBox(0,0,1,7,2,10,5392499),n.fillBox(14,0,1,21,2,10,5392499),n.fillBox(0,18,1,7,19,10,6576522),n.fillBox(14,18,1,21,19,10,6576522);for(let e=0;e<=7;e++){const t=20+e;n.fillBox(1,t,2,6+e,t,9,4734822),n.fillBox(15-e,t,2,20,t,9,4734822)}n.fillBox(1,27,2,20,29,9,3353418);for(const e of[2,18])n.fillBox(e,28,8,e+2,29,11,6583435),n.set(e+1,29,11,16711748,re);for(const e of[3,17])n.fillBox(e,7,10,e+1,17,10,10033947),n.fillBox(e,15,10,e+1,16,10,16436245,ne);return $e(n)}function qg(){const n=new Te(13,24,13,.15);n.fillBox(4,0,4,8,1,8,3359061,ne),n.fillBox(6,2,6,6,18,6,4674921,ne),n.fillBox(2,16,6,10,16,6,4674921,ne),n.fillBox(6,16,2,6,16,10,4674921,ne);for(const[e,t,i]of[[2,6,19],[10,6,19],[6,2,19],[6,10,19],[6,6,21]])n.fillBox(e,17,t,e,i,t,16708551),n.set(e,i+1,t,16752128,re),n.set(e,i+2,t,16769333,re);return $e(n)}function jg(){const n=new Te(12,9,22,.16);return n.fillBox(3,0,1,8,5,20,4528643),n.fillBox(1,0,5,10,5,14,4528643),n.fillBox(2,5,5,9,5,14,10033947),n.fillBox(4,6,2,10,7,19,7421714),n.fillBox(6,8,6,7,8,15,16436245,ne),n.fillBox(5,8,9,8,8,10,16436245,ne),$e(n)}function $g(){const n=new Te(18,22,8,.17);n.fillBox(0,0,0,17,21,7,4528643);const e=[14427686,2450411,1483594,9647082,14251782,561586];for(const t of[2,7,12,17]){n.fillBox(1,t,1,16,t+3,7,1841431);for(let i=1;i<=16;i++){const s=e[(i*7+t)%e.length],r=2+(i+t)%2;n.fillBox(i,t,3,i,t+r,7,s)}}return $e(n)}function Zg(){const n=new Te(16,14,10,.16);return n.fillBox(1,0,1,2,6,2,4528643),n.fillBox(13,0,1,14,6,2,4528643),n.fillBox(1,0,7,2,6,8,4528643),n.fillBox(13,0,7,14,6,8,4528643),n.fillBox(0,6,0,15,7,9,7421714),n.fillBox(3,8,3,5,10,5,3800852,re),n.fillBox(4,11,4,4,12,4,14870768,ne),n.fillBox(9,8,4,11,11,6,16711833,re),n.fillBox(12,8,2,13,10,3,62932,re),$e(n)}function Kg(){const n=new Te(16,30,16,.19);return n.fillBox(1,0,1,14,3,14,12749636),n.fillBox(2,4,2,13,6,13,14263385),n.fillBox(2,5,2,13,5,13,959908),n.fillBox(4,7,5,11,20,10,1579035,ne),n.fillBox(4,7,5,11,11,11,16436245,ne),n.fillBox(3,18,4,12,20,11,16436245,ne),n.fillBox(5,19,11,10,19,11,62932,re),n.fillBox(5,21,5,10,25,11,1579035,ne),n.fillBox(6,21,11,9,23,14,1579035,ne),n.fillBox(5,26,6,6,29,7,1579035,ne),n.fillBox(9,26,6,10,29,7,1579035,ne),n.set(6,23,11,62932,re),n.set(9,23,11,62932,re),n.fillBox(12,7,10,13,24,11,16436245,ne),$e(n)}function Jg(){const n=new Te(12,30,12,.18);n.fillBox(1,0,1,10,3,10,12091452),n.fillBox(2,4,2,9,14,9,13935449),n.fillBox(3,15,3,8,24,8,14463080);for(let e=7;e<=21;e+=4)n.fillBox(5,e,2,6,e+1,9,62932,re);return n.fillBox(3,25,3,8,26,8,16436245,ne),n.fillBox(4,27,4,7,28,7,16436245,ne),n.fillBox(5,29,5,6,29,6,16769333,re),$e(n)}function Qg(){const n=new Te(12,16,12,.16);return n.fillBox(3,0,3,8,2,8,9584654,ne),n.fillBox(4,3,4,7,8,7,11817737,ne),n.fillBox(2,9,2,9,11,9,14251782,ne),n.fillBox(3,11,3,8,12,8,16733440,re),n.fillBox(4,13,4,7,14,7,16758531,re),n.fillBox(5,15,5,6,15,6,16774064,re),$e(n)}function ex(){const n=new Te(14,11,10,.15);return n.fillBox(1,0,1,12,5,8,7877903),n.fillBox(1,0,1,2,5,8,16436245,ne),n.fillBox(11,0,1,12,5,8,16436245,ne),n.fillBox(2,5,2,11,7,7,16436245,ne),n.fillBox(4,7,3,9,8,6,16769333,re),n.set(3,7,4,62932,re),n.set(10,7,5,16711790,re),n.fillBox(1,6,1,12,10,2,9584654),$e(n)}function tx(){const n=new Te(12,10,22,.16);return n.fillBox(2,0,1,9,5,20,12749636),n.fillBox(2,6,2,9,8,19,16436245,ne),n.fillBox(3,8,4,8,9,17,959908),n.fillBox(4,9,5,7,9,8,16436245,ne),n.set(5,9,6,62932,re),n.set(6,9,6,62932,re),$e(n)}function nx(){const n=new Te(14,3,14,.18);return n.fillBox(1,0,1,12,0,12,12091452),n.fillBox(2,1,2,11,1,11,1013358),n.fillBox(5,1,4,8,2,9,62932,re),n.fillBox(3,1,6,10,1,7,16436245,ne),$e(n)}function ix(){const n=new Te(44,28,10,.22);for(const e of[4,15,28,39])n.fillBox(e,0,2,e+1,24,3,6583435,ne),n.fillBox(e,0,6,e+1,9,7,4674921,ne);return n.fillBox(1,7,4,42,26,6,1976635,ne),n.fillBox(2,26,5,41,27,6,16711833,re),n.fillBox(3,9,6,40,24,6,988970,re),n.fillBox(14,19,6,29,22,6,62932,re),n.fillBox(18,10,6,25,18,6,3800852,re),n.fillBox(8,10,6,13,16,6,16711790,re),n.fillBox(30,11,6,36,15,6,16769333,re),$e(n)}function sx(){const n=new Te(32,14,32,.2);n.fillCylinderY(16,16,15.2,0,1,2565930),n.fillCylinderY(16,16,13.5,2,4,9741240,ne),n.fillCylinderY(16,16,11.2,5,6,13358561,ne),n.fillSphere(16,6,16,6.2,62932,re);for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=Math.round(16+Math.cos(t)*12.6),s=Math.round(16+Math.sin(t)*12.6);n.fillBox(i,3,s,i,4,s,e%2===0?16711833:3800852,re)}return $e(n)}function Ca(n){const e=new Te(22,10,11,.18);for(const[t,i]of[[4,1],[4,9],[17,1],[17,9]])e.fillBox(t-1,0,i,t+1,2,i,1579035),e.set(t,1,i,16317180,ne);return e.fillBox(0,2,1,21,3,9,14870768,ne),e.fillBox(1,3,1,20,5,9,n),e.fillBox(15,6,1,20,7,1,n),e.fillBox(15,6,9,20,7,9,n),e.fillBox(8,5,2,14,5,8,16708551),e.fillBox(7,6,2,7,8,8,3718648,ne),e.fillBox(1,4,2,1,4,3,16707722,re),e.fillBox(1,4,7,1,4,8,16707722,re),e.fillBox(20,5,1,20,6,1,16711748,re),e.fillBox(20,5,9,20,6,9,16711748,re),$e(e)}function rx(){const n=new Te(12,28,12,.17);n.fillBox(2,0,2,9,3,9,3359061,ne),n.fillBox(4,4,4,7,21,7,6583435,ne);for(let e=6;e<=20;e+=3)n.fillCylinderY(5.5,5.5,4.2,e,e+1,14251782,ne);return n.fillSphere(5.5,24,5.5,3,62932,re),$e(n)}function ax(){const n=new Te(22,18,14,.2);return n.fillBox(1,0,1,20,12,12,14870768),n.fillBox(1,0,1,20,3,12,959977),n.fillBox(4,5,12,17,10,12,16774064,re),n.fillBox(3,4,13,18,4,13,9741240,ne),n.fillBox(0,12,0,21,14,13,1976635,ne),n.fillBox(3,15,11,18,17,12,16711833,re),$e(n)}function ox(){const n=new Te(16,8,6,.16);for(let e=0;e<16;e++){const t=(e>>1)%2===0?16436245:1579035;n.fillBox(e,0,1,e,6,4,t)}return n.fillBox(2,7,2,3,7,3,16711748,re),n.fillBox(12,7,2,13,7,3,16711748,re),$e(n)}function lx(n){return Lg(n,()=>{switch(n){case"suburb_house":return Aa(16707722,16638023,12730636,10105874,1013358,14427686);case"suburb_house_mint":return Aa(10090212,6220500,3359061,1976635,12456508,16096779);case"suburb_house_coral":return Aa(16698835,16622767,4674921,3359061,1920728,366185);case"station_wagon":return Ra(2450411,16317180);case"station_wagon_red":return Ra(14427686,16708551);case"station_wagon_green":return Ra(1483594,16317180);case"street_lamp":return Dg();case"suburb_tree":return Ug();case"bbq_grill":return Ng();case"umbrella_chair":return Bg();case"jack_o_lantern":return Fg();case"fire_hydrant":return Og();case"mailbox":return zg();case"lawn_flamingo":return kg();case"wood_crate":return _c();case"cypress_tree":return Gg();case"swamp_shack":return Hg();case"lantern_post":return Vg();case"sunken_boat":return Wg();case"toxic_barrel":return Xg();case"gothic_arch":return Yg();case"candelabra":return qg();case"coffin":return jg();case"bookshelf":return $g();case"alchemy_table":return Zg();case"anubis_statue":return Kg();case"obelisk":return Jg();case"fire_brazier":return Qg();case"treasure_chest":return ex();case"sarcophagus":return tx();case"scarab_plate":return nx();case"drive_in_screen":return ix();case"crashed_ufo":return sx();case"retro_car":return Ca(16020150);case"retro_car_cyan":return Ca(3718648);case"retro_car_yellow":return Ca(16436245);case"tesla_coil":return rx();case"snack_booth":return ax();case"hazard_barrier":return ox();default:return _c()}})}function cx(n,e){const t=n+"_"+(e||"");if(Ta.has(t))return Ta.get(t);let i;if(n==="hedge"){i=new Te(10,11,10,.2),i.fillBox(1,0,1,8,1,8,3876373),i.fillBox(0,1,0,9,9,9,2059044),i.fillBox(0,3,0,9,8,9,2853424),i.fillBox(1,9,1,8,10,8,4040252);for(let r=0;r<18;r++){const a=r*7%10,o=3+r*5%7,l=r*3%10;i.set(a,o,l,r%3===0?5424203:r%3===1?1462810:16731533)}i.set(3,10,4,16769333),i.set(7,10,6,16731533)}else if(n==="fence"){i=new Te(10,10,6,.2),i.fillBox(0,2,2,9,3,3,14870768),i.fillBox(0,6,2,9,7,3,14870768);for(let r=0;r<=9;r+=2)i.fillBox(r,0,2,r,8,3,16777215),i.set(r,9,2,16777215)}else if(n==="wood_rail")i=new Te(10,9,6,.2),i.fillBox(0,0,2,1,8,3,4862750),i.fillBox(8,0,2,9,8,3,4862750),i.fillBox(0,3,2,9,4,3,7031339),i.fillBox(0,6,2,9,7,3,8149044);else if(n==="castle_wall"){i=new Te(10,15,10,.2);for(let r=0;r<13;r++){const a=r%3===0?2958914:r%3===1?4274270:5129328;i.fillBox(0,r,0,9,r,9,a)}i.fillBox(0,13,0,3,14,9,5984384),i.fillBox(6,13,0,9,14,9,5984384)}else if(n==="sandstone")i=new Te(10,14,10,.2),i.fillBox(0,0,0,9,13,9,13144646),i.fillBox(0,0,0,9,2,9,11040050),i.fillBox(0,7,0,9,8,9,959908),i.fillBox(0,9,0,9,9,9,16436245,ne),i.fillBox(1,13,1,8,13,8,14725739);else if(n==="lab_wall"){i=new Te(10,13,10,.2),i.fillBox(0,0,0,9,12,9,4674921,ne);for(let r=0;r<10;r++){const a=r%2===0?16436245:1579035;i.fillBox(r,2,0,r,3,9,a)}i.fillBox(0,11,0,9,11,9,62932,re)}else if(n==="gate"||e){const r=e==="gold"?16436245:62932;i=new Te(10,13,6,.2),i.fillBox(0,0,1,1,12,4,1976635,ne),i.fillBox(8,0,1,9,12,4,1976635,ne),i.fillBox(0,11,1,9,12,4,r,re);for(let a=2;a<=7;a+=2)i.fillBox(a,0,2,a,11,3,r,re);i.fillBox(4,5,1,5,7,4,r,re)}else{i=new Te(10,13,10,.2);for(let r=0;r<12;r++)i.fillBox(0,r,0,9,r,9,r%2===0?11817737:10105874);i.fillBox(0,12,0,9,12,9,14870768)}const s=i.compileGeometries({centerXZ:!0,minYZero:!0});return Ta.set(t,s),s}function vc(n,e,t="wall",i=null){const s=cx(t,i),r=new Yt,a=2,o=n>=e,l=o?n:e,c=o?e:n,f=Math.max(1,Math.round(l/a)),u=l/f,d=u/a,p=Math.max(.5,c/a),h=new Et,x=[];for(let g=0;g<f;g++){const m=-l/2+u*(g+.5);o?(h.position.set(m,0,0),h.rotation.set(0,0,0)):(h.position.set(0,0,m),h.rotation.set(0,Math.PI/2,0)),h.scale.set(d,1,p),h.updateMatrix(),x.push(h.matrix.clone())}for(const[g,m]of[["matte",Nr],["metal",Br],["emissive",Fr]]){const E=s[g];if(!E)continue;const w=new jo(E,m,x.length);for(let S=0;S<x.length;S++)w.setMatrixAt(S,x[S]);w.instanceMatrix.needsUpdate=!0,w.castShadow=g!=="emissive",w.receiveShadow=g!=="emissive",r.add(w)}return r}function fx(){const n=new Yt,e=new Te(24,24,10,.22);e.fillBox(1,0,1,22,1,8,3359061,ne),e.fillBox(3,2,2,20,2,7,4674921,ne),e.fillBox(2,2,3,5,22,6,1976635,ne),e.fillBox(18,2,3,21,22,6,1976635,ne),e.fillBox(2,22,2,21,23,7,3359061,ne);for(let l=5;l<=19;l+=3)e.fillBox(3,l,6,4,l+1,6,62932,re),e.fillBox(19,l,6,20,l+1,6,16711833,re);n.add($e(e));const t=new Mt({color:62932}),i=new be(new br(2.1,.18,8,24),t);i.position.y=2.6,n.add(i);const s=new Mt({color:16711833}),r=new be(new br(1.5,.14,8,20),s);r.position.y=2.6,n.add(r);const a=new Mt({color:3800852,transparent:!0,opacity:.2,side:cn}),o=new be(new Ds(1.65,20),a);return o.position.y=2.6,n.add(o),{group:n,ring1:i,ring2:r,core:o,coreMat:a,ring1Mat:t,ring2Mat:s,setActive(l,c=.016){this.setOpen(l),this.update(c,l)},setOpen(l){a.opacity=l?.78:.16,t.color.setHex(l?3800852:4674921),s.color.setHex(l?16711833:3359061)},update(l,c){const f=c?2.8:.45;if(i.rotation.z+=l*f,r.rotation.z-=l*f*1.4,r.rotation.x=Math.sin(performance.now()*.003)*(c?.45:.1),c){const u=1+Math.sin(performance.now()*.008)*.1;o.scale.setScalar(u)}}}}const Jn=new Map,Pa=new Map;function Or(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ts(n=1024){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");return{c:e,ctx:t}}function As(n,e,t,i=!0){const s=new Dr(n);return s.wrapS=s.wrapT=mi,s.repeat.set(e,t),s.anisotropy=8,i&&(s.colorSpace=wt),s}function ux(n){const e="ground_"+n.biome;if(Jn.has(e))return Jn.get(e);const t=1024,{c:i,ctx:s}=Ts(t),{c:r,ctx:a}=Ts(t),o=Or(n.id*9973+1337);if(a.fillStyle="#808080",a.fillRect(0,0,t,t),n.biome==="suburb"){for(let u=0;u<t;u+=128){const d=u/128%2===0;s.fillStyle=d?"#469e3d":"#3d8f36",s.fillRect(u,0,128,t),a.fillStyle=d?"#888888":"#7a7a7a",a.fillRect(u,0,128,t)}for(let u=0;u<18e3;u++){const d=Math.floor(o()*t),p=Math.floor(o()*t),h=2+Math.floor(o()*4),x=3+Math.floor(o()*6),g=o();s.fillStyle=g<.35?"#58b84c":g<.7?"#337a2d":g<.92?"#64c756":"#8bc34a",s.fillRect(d,p,h,x),a.fillStyle=g<.5?"#9c9c9c":"#686868",a.fillRect(d,p,h,x)}for(let u=0;u<240;u++){const d=Math.floor(o()*t),p=Math.floor(o()*t);s.fillStyle=o()<.5?"#fef08a":"#ffffff",s.fillRect(d,p,4,4),a.fillStyle="#c8c8c8",a.fillRect(d,p,4,4)}}else if(n.biome==="swamp"){s.fillStyle="#253528",s.fillRect(0,0,t,t);for(let f=0;f<420;f++){const u=o()*t,d=o()*t,p=16+o()*58,h=s.createRadialGradient(u,d,2,u,d,p),x=o();x<.4?(h.addColorStop(0,"rgba(54, 92, 48, 0.55)"),h.addColorStop(1,"rgba(54, 92, 48, 0)")):x<.75?(h.addColorStop(0,"rgba(22, 32, 24, 0.65)"),h.addColorStop(1,"rgba(22, 32, 24, 0)")):(h.addColorStop(0,"rgba(72, 180, 90, 0.35)"),h.addColorStop(1,"rgba(72, 180, 90, 0)")),s.fillStyle=h,s.beginPath(),s.arc(u,d,p,0,Math.PI*2),s.fill()}for(let f=0;f<12e3;f++){const u=Math.floor(o()*t),d=Math.floor(o()*t),p=2+Math.floor(o()*5);s.fillStyle=o()<.4?"#385436":o()<.8?"#1b261c":"#588157",s.fillRect(u,d,p,p),a.fillStyle=o()<.5?"#a0a0a0":"#585858",a.fillRect(u,d,p,p)}}else if(n.biome==="castle"){for(let u=0;u<t;u+=128)for(let d=0;d<t;d+=128){const p=(d/128+u/128)%2===0,h=p?"#2d2642":"#41385e";s.fillStyle=h,s.fillRect(d+3,u+3,122,122),s.fillStyle=p?"#372f50":"#4f4470",s.fillRect(d+4,u+4,120,5),s.fillRect(d+4,u+4,5,120),s.fillStyle="#181326",s.fillRect(d,u,128,3),s.fillRect(d,u,3,128),a.fillStyle="#9c9c9c",a.fillRect(d+3,u+3,122,122),a.fillStyle="#303030",a.fillRect(d,u,128,4),a.fillRect(d,u,4,128)}for(let u=0;u<6e3;u++){const d=Math.floor(o()*t),p=Math.floor(o()*t);s.fillStyle=o()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.12)",s.fillRect(d,p,3+Math.floor(o()*8),2+Math.floor(o()*4))}}else if(n.biome==="pyramid"){for(let d=0;d<t/64;d++){const p=d%2*64;for(let h=-1;h<=t/128;h++){const x=h*128+p,g=d*64,m=Math.floor((o()-.5)*20),E=Math.min(255,Math.max(0,214+m)),w=Math.min(255,Math.max(0,166+m)),S=Math.min(255,Math.max(0,92+m));s.fillStyle=`rgb(${E},${w},${S})`,s.fillRect(x+2,g+2,124,60),s.fillStyle="#9c6e35",s.fillRect(x,g,128,3),s.fillRect(x,g,3,64),a.fillStyle="#9e9e9e",a.fillRect(x+3,g+3,122,58),a.fillStyle="#383838",a.fillRect(x,g,128,4),a.fillRect(x,g,4,64)}}for(let d=0;d<1e4;d++){const p=Math.floor(o()*t),h=Math.floor(o()*t);s.fillStyle=o()<.5?"#e6be7a":"#b88542",s.fillRect(p,h,3+Math.floor(o()*6),2),a.fillStyle=o()<.5?"#b4b4b4":"#646464",a.fillRect(p,h,3,2)}}else{s.fillStyle="#3b374a",s.fillRect(0,0,t,t);for(let f=0;f<350;f++){const u=o()*t,d=o()*t,p=14+o()*50,h=s.createRadialGradient(u,d,2,u,d,p);h.addColorStop(0,o()<.5?"rgba(84, 72, 98, 0.45)":"rgba(32, 28, 44, 0.55)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(u,d,p,0,Math.PI*2),s.fill()}for(let f=0;f<14e3;f++){const u=Math.floor(o()*t),d=Math.floor(o()*t);s.fillStyle=o()<.45?"#544e68":o()<.85?"#2b2738":"#7b6f94",s.fillRect(u,d,2+Math.floor(o()*4),2+Math.floor(o()*4)),a.fillStyle=o()<.5?"#a8a8a8":"#585858",a.fillRect(u,d,3,3)}}const l=9,c=new Un({map:As(i,l,l,!0),bumpMap:As(r,l,l,!1),bumpScale:.14});return Jn.set(e,c),c}function hx(n,e){const t=`road_${n}_${e?"h":"v"}`;if(Jn.has(t))return Jn.get(t);const i=512,{c:s,ctx:r}=Ts(i),{c:a,ctx:o}=Ts(i),l=Or(n.length*421+(e?17:89));if(o.fillStyle="#808080",o.fillRect(0,0,i,i),n==="suburb"||n==="area51"){r.fillStyle=n==="suburb"?"#363c48":"#262936",r.fillRect(0,0,i,i);for(let f=0;f<9e3;f++){const u=Math.floor(l()*i),d=Math.floor(l()*i);r.fillStyle=l()<.5?"#464e5e":"#272c36",r.fillRect(u,d,2,2),o.fillStyle=l()<.5?"#969696":"#686868",o.fillRect(u,d,2,2)}r.strokeStyle="rgba(15,18,24,0.65)",r.lineWidth=2;for(let f=0;f<12;f++){r.beginPath();let u=l()*i,d=l()*i;r.moveTo(u,d);for(let p=0;p<5;p++)u+=(l()-.5)*48,d+=(l()-.5)*48,r.lineTo(u,d);r.stroke()}r.fillStyle=n==="suburb"?"rgba(226, 232, 240, 0.55)":"rgba(57, 255, 20, 0.45)",e?(r.fillRect(0,18,i,8),r.fillRect(0,i-26,i,8)):(r.fillRect(18,0,8,i),r.fillRect(i-26,0,8,i))}else if(n==="swamp"){const u=i/16;for(let d=0;d<16;d++){const p=Math.floor((l()-.5)*28),h=112+p,x=78+Math.floor(p*.7),g=46+Math.floor(p*.5);r.fillStyle=`rgb(${h},${x},${g})`,e?(r.fillRect(d*u+2,0,u-4,i),r.fillStyle="#24180d",r.fillRect(d*u,0,3,i),o.fillStyle="#a4a4a4",o.fillRect(d*u+3,0,u-6,i),o.fillStyle="#282828",o.fillRect(d*u,0,3,i)):(r.fillRect(0,d*u+2,i,u-4),r.fillStyle="#24180d",r.fillRect(0,d*u,i,3),o.fillStyle="#a4a4a4",o.fillRect(0,d*u+3,i,u-6),o.fillStyle="#282828",o.fillRect(0,d*u,i,3)),r.fillStyle="#1e293b",e?(r.fillRect(d*u+u*.45,24,5,5),r.fillRect(d*u+u*.45,i-29,5,5)):(r.fillRect(24,d*u+u*.45,5,5),r.fillRect(i-29,d*u+u*.45,5,5))}for(let d=0;d<2400;d++){const p=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"rgba(255,230,190,0.08)":"rgba(20,10,0,0.14)",e?r.fillRect(p,h,2,18):r.fillRect(p,h,18,2)}}else if(n==="castle"){r.fillStyle="#7f1d1d",r.fillRect(0,0,i,i),r.fillStyle="#eab308",e?(r.fillRect(0,14,i,16),r.fillRect(0,i-30,i,16),r.fillStyle="#450a0a",r.fillRect(0,34,i,8),r.fillRect(0,i-42,i,8)):(r.fillRect(14,0,16,i),r.fillRect(i-30,0,16,i),r.fillStyle="#450a0a",r.fillRect(34,0,8,i),r.fillRect(i-42,0,8,i)),r.fillStyle="#991b1b";for(let f=48;f<i-48;f+=48)for(let u=48;u<i-48;u+=48)r.beginPath(),r.moveTo(u,f-14),r.lineTo(u+14,f),r.lineTo(u,f+14),r.lineTo(u-14,f),r.closePath(),r.fill()}else{r.fillStyle="#b47b3a",r.fillRect(0,0,i,i),r.fillStyle="#0ea5a4",e?(r.fillRect(0,14,i,14),r.fillRect(0,i-28,i,14),r.fillStyle="#facc15",r.fillRect(0,32,i,6),r.fillRect(0,i-38,i,6)):(r.fillRect(14,0,14,i),r.fillRect(i-28,0,14,i),r.fillStyle="#facc15",r.fillRect(32,0,6,i),r.fillRect(i-38,0,6,i));for(let f=0;f<4e3;f++){const u=Math.floor(l()*i),d=Math.floor(l()*i);r.fillStyle=l()<.5?"#c99352":"#96632b",r.fillRect(u,d,4,4)}}const c=new Un({map:As(s,1,1,!0),bumpMap:As(a,1,1,!1),bumpScale:.1});return Jn.set(t,c),c}function dx(n,e){const t=new Yt,i=n.w>n.d,s=i?n.w:n.d,r=i?n.d:n.w,a=hx(e,i),o=Math.max(1,Math.round(s/10)),l=i?[o,1]:[1,o],c=e==="swamp"?.24:.1,f=new be(new ct(n.w,c,n.d),a);if(f.position.set(n.x,c*.5,n.z),f.receiveShadow=!0,f.userData.uvRepeat=l,t.add(f),e==="suburb"){const u=new Un({color:13358561}),d=new Un({color:12102042}),p=new Mt({color:16436245});for(const h of[-1,1]){const x=h*(r/2+.55),g=new be(new ct(i?n.w:1.1,.2,i?1.1:n.d),u);g.position.set(i?n.x:n.x+x,.1,i?n.z+x:n.z),g.receiveShadow=!0,g.castShadow=!1,t.add(g);const m=h*(r/2+1.55),E=new be(new ct(i?n.w:.95,.14,i?.95:n.d),d);E.position.set(i?n.x:n.x+m,.07,i?n.z+m:n.z),E.receiveShadow=!0,t.add(E)}for(let h=-s/2+3.5;h<s/2-3.5;h+=5.5){const x=new be(new ct(i?2.4:.28,.12,i?.28:2.4),p);x.position.set(i?n.x+h:n.x,.06,i?n.z:n.z+h),t.add(x)}}else if(e==="swamp"){const u=new Un({color:4862750}),d=new Un({color:10254924});for(const p of[-1,1]){const h=p*(r/2+.18);for(let g=-s/2+2;g<=s/2-2;g+=6){const m=new be(new ct(.45,.95,.45),u);m.position.set(i?n.x+g:n.x+h,.47,i?n.z+h:n.z+g),m.castShadow=!1,m.receiveShadow=!0,t.add(m)}const x=new be(new ct(i?n.w:.24,.3,i?.24:n.d),d);x.position.set(i?n.x:n.x+h,.16,i?n.z+h:n.z),t.add(x)}}else if(e==="area51"){const u=new Mt({color:16436245}),d=new Mt({color:62932});for(let p=-s/2+3;p<s/2-3;p+=6){const h=new be(new ct(i?2.6:.26,.12,i?.26:2.6),u);h.position.set(i?n.x+p:n.x,.06,i?n.z:n.z+p),t.add(h);for(const x of[-1,1]){const g=x*(r/2-.35),m=new be(new ct(.26,.16,.26),d);m.position.set(i?n.x+p:n.x+g,.08,i?n.z+g:n.z+p),t.add(m)}}}return t}function px(n,e){const t=`water_${n.toxic?"toxic":"pool"}`;let i=Jn.get(t);if(!i){const{c:u,ctx:d}=Ts(256),p=Or(n.toxic?777:333);d.fillStyle=n.toxic?"#16a34a":"#06b6d4",d.fillRect(0,0,256,256);for(let h=0;h<60;h++){const x=p()*256,g=p()*256,m=8+p()*26;d.strokeStyle=n.toxic?"rgba(134, 239, 172, 0.45)":"rgba(224, 242, 254, 0.52)",d.lineWidth=2.5,d.beginPath(),d.arc(x,g,m,0,Math.PI*2),d.stroke()}i=As(u,3,3,!0),Jn.set(t,i)}const s=new Yt,r=new Un({color:n.color,map:i,emissive:n.color,emissiveIntensity:n.toxic?.52:.26,transparent:!0,opacity:.88}),a=new be(new ct(n.w,.18,n.d),r);a.position.set(n.x,.06,n.z),s.add(a);const o=new Un({color:n.toxic?3878430:14870768}),l=.75,c=.28;for(const[f,u,d,p]of[[n.x,n.z-n.d/2-l/2,n.w+l*2,l],[n.x,n.z+n.d/2+l/2,n.w+l*2,l],[n.x-n.w/2-l/2,n.z,l,n.d],[n.x+n.w/2+l/2,n.z,l,n.d]]){const h=new be(new ct(d,c,p),o);h.position.set(f,c/2,u),h.castShadow=!1,h.receiveShadow=!0,s.add(h)}return{group:s,waterMesh:a}}function Qt(n,e){if(!Pa.has(n)){const t=e();Pa.set(n,t.compileGeometries({centerXZ:!0,minYZero:!0}))}return Pa.get(n)}function Mc(){const n=new Te(7,6,7,.14);return n.fillBox(2,0,2,4,1,4,2980395),n.set(1,0,3,3906613),n.set(1,1,3,5030981),n.set(1,2,3,7004252),n.set(5,0,2,3906613),n.set(5,1,2,5030981),n.set(5,2,2,7004252),n.set(3,1,1,5030981),n.set(3,2,1,7004252),n.set(3,3,1,9368184),n.set(3,1,5,3906613),n.set(3,2,5,5424203),n.set(3,2,3,5952594),n.set(3,3,3,9368184),n}function mx(){const n=new Te(7,6,7,.14);return n.fillBox(1,0,1,5,0,5,3114288),n.set(2,1,2,4434496),n.set(2,2,2,16731533),n.set(2,3,2,16769333),n.set(4,1,4,4434496),n.set(4,2,4,3718648),n.set(4,3,4,16777215),n.set(5,1,2,4434496),n.set(5,2,2,16436245),n.set(1,1,4,4434496),n.set(1,2,4,16020150),n}function gx(){const n=new Te(8,3,8,.16);return n.fillBox(1,0,2,6,0,5,9741240),n.fillBox(2,0,1,5,0,6,9741240),n.fillBox(2,1,2,5,1,5,13358561),n}function xx(){const n=new Te(9,4,9,.15);return n.fillCylinderY(4,4,3.6,0,0,2278750),n.clear(4,0,7),n.clear(4,0,6),n.fillBox(3,1,3,5,1,5,16020150),n.set(4,2,4,16707722,re),n}function _x(){const n=new Te(7,11,7,.14);for(const[e,t,i]of[[2,2,9],[4,3,10],[3,5,8],[5,2,7]]){for(let s=0;s<i;s++)n.set(e,s,t,s<3?2972199:5078079);i>=9&&(n.set(e,i-2,t,6044193),n.set(e,i-1,t,6044193))}return n}function Sc(){const n=new Te(8,5,8,.15);return n.fillBox(1,0,1,4,2,4,4674921),n.fillBox(4,0,3,6,1,6,3359061),n.fillBox(2,2,2,3,3,3,6583435),n.set(5,1,2,9741240),n}function vx(){const n=new Te(7,8,7,.13);return n.fillBox(1,0,1,5,0,5,3359061,ne),n.fillBox(2,1,2,2,4,2,16708551),n.set(2,5,2,16752128,re),n.fillBox(4,1,3,4,5,3,16708551),n.set(4,6,3,16769333,re),n.fillBox(3,1,4,3,3,4,16708551),n.set(3,4,4,16739584,re),n}function Mx(){const n=new Te(10,4,8,.16);return n.fillBox(1,0,1,8,0,6,14264411),n.fillBox(2,1,2,7,1,5,15253112),n.fillBox(3,2,3,5,2,4,15979675),n}function Sx(){const n=new Te(7,5,7,.14);return n.fillBox(1,0,1,5,0,5,14251782,ne),n.fillBox(2,1,2,4,1,4,16436245,ne),n.set(3,2,3,62932,re),n.set(2,1,4,16711790,re),n}function yx(){const n=new Te(9,2,9,.16);for(let e=1;e<=7;e++)n.set(e,0,1,3800852,re),n.set(e,0,7,3800852,re),n.set(1,0,e,3800852,re),n.set(7,0,e,3800852,re);return n.fillBox(3,0,3,5,0,5,62932,re),n}function bx(){const n=new Te(8,5,8,.15);return n.fillBox(1,0,1,6,1,6,5721192),n.fillBox(2,2,2,5,2,5,7299714),n.fillBox(3,3,3,4,3,4,9075616),n}function en(n,e,t){if(t.length)for(const[i,s]of[["matte",Nr],["metal",Br],["emissive",Fr]]){const r=e[i];if(!r)continue;const a=new jo(r,s,t.length);for(let o=0;o<t.length;o++)a.setMatrixAt(o,t[o]);a.instanceMatrix.needsUpdate=!0,a.receiveShadow=i!=="emissive",a.castShadow=!1,a.receiveShadow=i!=="emissive",n.add(a)}}function Ex(n,e){const t=new Yt,i=Or(n.id*31337+42);function s(f,u,d=1.6){for(const p of n.roads)if(Math.abs(f-p.x)<p.w/2+d&&Math.abs(u-p.z)<p.d/2+d)return!0;return!1}function r(f,u,d=1.5){for(const p of n.walls)if(Math.abs(f-p.x)<p.w/2+d&&Math.abs(u-p.z)<p.d/2+d)return!0;return!1}function a(f,u,d=.6){for(const p of n.waterZones)if(Math.abs(f-p.x)<p.w/2+d&&Math.abs(u-p.z)<p.d/2+d)return!0;return!1}const o=new Et;function l(f,u,d=.85,p=1.35){const h=[];let x=0;for(;h.length<f&&x<f*8;){x++;const g=(i()*2-1)*(e-3),m=(i()*2-1)*(e-3);if(!u(g,m))continue;o.position.set(g,0,m),o.rotation.set(0,Math.floor(i()*4)*(Math.PI/2)+(i()-.5)*.4,0);const E=d+i()*(p-d);o.scale.set(E,E,E),o.updateMatrix(),h.push(o.matrix.clone())}return h}const c=(f,u)=>!s(f,u)&&!r(f,u)&&!a(f,u);if(n.biome==="suburb")en(t,Qt("grass",Mc),l(190,c,.85,1.4)),en(t,Qt("flower",mx),l(85,c,.9,1.3)),en(t,Qt("step",gx),l(45,c,.9,1.2));else if(n.biome==="swamp"){en(t,Qt("reeds",_x),l(150,c,.9,1.45)),en(t,Qt("grass",Mc),l(90,c,.85,1.35));const f=[];for(const u of n.waterZones)for(let d=0;d<14;d++){const p=u.x+(i()-.5)*(u.w-2.2),h=u.z+(i()-.5)*(u.d-2.2);o.position.set(p,.14,h),o.rotation.set(0,i()*Math.PI*2,0);const x=.8+i()*.5;o.scale.set(x,x,x),o.updateMatrix(),f.push(o.matrix.clone())}en(t,Qt("lily",xx),f)}else n.biome==="castle"?(en(t,Qt("rubble",Sc),l(110,c,.8,1.35)),en(t,Qt("candles",vx),l(55,c,.95,1.3))):n.biome==="pyramid"?(en(t,Qt("sand",Mx),l(135,c,.9,1.6)),en(t,Qt("gold",Sx),l(45,c,.9,1.3)),en(t,Qt("rubble",Sc),l(55,c,.8,1.25))):(en(t,Qt("drock",bx),l(120,c,.85,1.5)),en(t,Qt("rune",yx),l(38,c,1,1.5)));return t}const ci=[{id:"title",file:"./audio/bgm-title.mp3",tape:"TAPE 00",title:"FRISBEAT · VHS LOUNGE SURF",artist:"Blue Wave Theory"},{id:"stage1",file:"./audio/bgm-stage1.mp3",tape:"TAPE 01",title:"SKYHAWK BEACH · SURF-PUNK",artist:"Blue Wave Theory"},{id:"stage2",file:"./audio/bgm-stage2.mp3",tape:"TAPE 02",title:"ZOM-'BAE' KILLER · BAYOU ROCK",artist:"Hitctrl"},{id:"stage3",file:"./audio/bgm-stage3.mp3",tape:"TAPE 03",title:"GHOST LAND · GOTHIC ORGAN",artist:"HydroGene"},{id:"stage4",file:"./audio/bgm-stage4.mp3",tape:"TAPE 04",title:"SHIFTING SANDS · DESERT METAL",artist:"Hitctrl"},{id:"stage5",file:"./audio/bgm-stage5.mp3",tape:"TAPE 05",title:"SYNTHDESTROYER · AREA 51",artist:"Bogart VGM"},{id:"boss",file:"./audio/bgm-boss.mp3",tape:"BOSS",title:"FIGHT THEM UNTIL WE CAN'T",artist:"Zander Noriega"},{id:"bonus1",file:"./audio/bgm-bonus1.mp3",tape:"MIX-A",title:"DRAGGED THROUGH HELLFIRE",artist:"Zander Noriega"},{id:"bonus2",file:"./audio/bgm-bonus2.mp3",tape:"MIX-B",title:"HEAT CHASE · 165 BPM SHRED",artist:"MintoDog"}];class wx{constructor(){this.ctx=null,this.muted=!1,this.bgmAudio=null,this.fadingAudio=null,this.fadeTimer=null,this.currentTrackIdx=0,this.currentTrackId=null,this.bgmVolume=.44,this.sfxGain=null,this.manualOverride=!1,this.onTrackChange=null}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.muted?0:.36,this.sfxGain.connect(this.ctx.destination))}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgmAudio&&this.bgmAudio.paused&&!this.muted&&this.bgmAudio.play().catch(()=>{})}getCurrentTrack(){return ci[this.currentTrackIdx]||ci[0]}isPlayingBgm(){return!!(this.bgmAudio&&!this.bgmAudio.paused&&!this.muted)}playTrackById(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=ci.findIndex(r=>r.id===e);return s<0?this.getCurrentTrack():this.playTrackByIndex(s,{manual:t,crossfadeMs:i})}playTrackByIndex(e,{manual:t=!1,crossfadeMs:i=360}={}){const s=(e%ci.length+ci.length)%ci.length,r=ci[s];if(this.manualOverride=t,this.currentTrackId===r.id&&this.bgmAudio)return!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{}),this.onTrackChange&&this.onTrackChange(r),r;if(this.fadeTimer&&(clearInterval(this.fadeTimer),this.fadeTimer=null),this.fadingAudio){try{this.fadingAudio.pause()}catch{}this.fadingAudio=null}const a=this.bgmAudio;this.currentTrackIdx=s,this.currentTrackId=r.id;const o=new Audio(r.file);if(o.loop=!0,o.preload="auto",o.volume=this.muted?0:a&&i>0?.02:this.bgmVolume,this.bgmAudio=o,this.muted||o.play().catch(()=>{}),a&&i>0){this.fadingAudio=a;const l=a.volume,c=12;let f=0;const u=Math.max(16,Math.floor(i/c));this.fadeTimer=setInterval(()=>{f++;const d=Math.min(1,f/c);try{a.volume=Math.max(0,l*(1-d)),!this.muted&&this.bgmAudio===o&&(o.volume=this.bgmVolume*d)}catch{}if(f>=c){clearInterval(this.fadeTimer),this.fadeTimer=null;try{a.pause()}catch{}this.fadingAudio===a&&(this.fadingAudio=null)}},u)}else if(a)try{a.pause()}catch{}return this.onTrackChange&&this.onTrackChange(r),r}playTitleMusic(){return this.manualOverride=!1,this.playTrackById("title",{manual:!1,crossfadeMs:420})}playStageMusic(e){const t=Math.max(1,Math.min(5,(e|0)+1));return this.manualOverride=!1,this.playTrackById(`stage${t}`,{manual:!1,crossfadeMs:360})}playBossMusic(){return this.manualOverride||this.currentTrackId==="boss"?this.getCurrentTrack():this.playTrackById("boss",{manual:!1,crossfadeMs:450})}nextTrack(){return this.sfxTapeClick(),this.playTrackByIndex(this.currentTrackIdx+1,{manual:!0,crossfadeMs:280})}toggleMute(){return this.muted=!this.muted,this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:.36),this.bgmAudio&&(this.bgmAudio.volume=this.muted?0:this.bgmVolume,!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{})),this.onTrackChange&&this.onTrackChange(this.getCurrentTrack()),this.muted}_osc(e,t,i,s,r=.25,a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,o),i!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+s),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(.001,o+s),l.connect(c),c.connect(this.sfxGain),l.start(o),l.stop(o+s+.02)}_noise(e,t=.22,i=1800,s=0){if(!this.ctx||this.muted)return;const r=this.ctx.currentTime+s,a=Math.max(1,Math.floor(this.ctx.sampleRate*e)),o=this.ctx.createBuffer(1,a,this.ctx.sampleRate),l=o.getChannelData(0);for(let d=0;d<a;d++)l[d]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=o;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(i,r);const u=this.ctx.createGain();u.gain.setValueAtTime(t,r),u.gain.exponentialRampToValueAtTime(.001,r+e),c.connect(f),f.connect(u),u.connect(this.sfxGain),c.start(r),c.stop(r+e+.02)}sfxTapeClick(){this._noise(.035,.26,2200),this._osc("square",170,95,.035,.14),this._noise(.05,.12,4200,.035)}sfxWeapon(e){switch(e){case"soaker":this._noise(.07,.22,2600),this._osc("sine",680,320,.06,.14);break;case"soda":this._osc("triangle",260,520,.11,.22),this._noise(.08,.15,3400,.03);break;case"banana":this._osc("sine",420,740,.12,.2),this._osc("sine",740,380,.12,.15,.08);break;case"bat":this._noise(.09,.35,1100),this._osc("triangle",480,140,.1,.32);break;case"vacuum":this._noise(.09,.24,650),this._osc("sawtooth",140,180,.08,.12);break;case"frisbee":this._osc("sine",900,460,.09,.18),this._noise(.06,.14,3200);break;case"candle":this._noise(.14,.3,2800),this._osc("sawtooth",540,160,.12,.2);break;case"mower":this._osc("sawtooth",110,82,.16,.26),this._noise(.14,.25,900);break;case"toaster":this._osc("sine",1320,1320,.16,.22),this._osc("triangle",320,140,.1,.24);break;case"boombox":this._osc("sine",150,38,.32,.42),this._osc("sawtooth",220,55,.25,.24),this._noise(.18,.26,600);break}}sfxExplosion(){this._osc("sine",140,32,.28,.38),this._noise(.24,.36,750)}sfxHit(){this._osc("square",220,110,.05,.14)}sfxKill(){this._osc("sawtooth",320,75,.12,.2),this._noise(.08,.18,1600)}sfxRescue(){[523,659,784,1046].forEach((e,t)=>this._osc("triangle",e,e*1.02,.14,.24,t*.06))}sfxPortalOpen(){[330,440,554,659,880,1108].forEach((e,t)=>this._osc("sawtooth",e,e*1.08,.22,.18,t*.07))}sfxPickup(){this._osc("sine",580,920,.09,.22),this._osc("sine",880,1240,.1,.2,.06)}sfxHurt(){this._osc("sawtooth",190,70,.18,.32),this._noise(.12,.24,900)}sfxDash(){this._noise(.09,.2,2200),this._osc("sine",340,620,.08,.14)}}const Ge=new wx;function Tx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new $t;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let h=0;h<p.count;++h)u.push(p.getX(h)+f);f+=n[d].attributes.position.count}l.setIndex(u)}for(const f in r){const u=yc(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){const p=[];for(let x=0;x<a[f].length;++x)p.push(a[f][x][d]);const h=yc(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(h)}}return l}function yc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),o=new jt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let d=0,p=f.count;d<p;d++)for(let h=0;h<t;h++){const x=f.getComponent(d,h);o.setComponent(d+u,h,x)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}const bc=new ot,Ec=new ot;new Be;const Ia=new F;function Ax(n,e,t,i){let s=n.index?n.toNonIndexed():n.clone();for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&r!=="uv"&&s.deleteAttribute(r);if(t&&t.map&&s.attributes.uv){const r=t.map.repeat.x,a=t.map.repeat.y,o=t.map.offset.x,l=t.map.offset.y;if(i){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*i[0],c.getY(f)*i[1])}else if(r!==1||a!==1||o!==0||l!==0){const c=s.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*r+o,c.getY(f)*a+l)}}if(s.attributes.normal||s.computeVertexNormals(),s.applyMatrix4(e),e.determinant()<0)for(const r of["position","normal","color","uv"]){const a=s.attributes[r];if(!a)continue;const o=a.itemSize;for(let l=0;l<a.count;l+=3)for(let c=0;c<o;c++){const f=a.array[(l+1)*o+c];a.array[(l+1)*o+c]=a.array[(l+2)*o+c],a.array[(l+2)*o+c]=f}}return s}function Rx(n){if(n.attributes.color)return;const e=n.attributes.position.count,t=new Float32Array(e*3).fill(1);n.setAttribute("color",new jt(t,3))}function Cx(n){if(n.attributes.uv)return;const e=n.attributes.position.count;n.setAttribute("uv",new jt(new Float32Array(e*2),2))}function Px(n,e,t={}){const i=t.chunks??3,s=t.extent??60,r=new Map;let a=0,o=0;for(const c of n)c.updateMatrixWorld(!0),c.traverse(f=>{if(!f.isMesh||Array.isArray(f.material))return;let u=!0;for(let g=f;g&&g!==c.parent;g=g.parent)g.visible||(u=!1);if(!u)return;a++;const d=f.material,p=d.uuid+"|"+(f.castShadow?1:0)+(f.receiveShadow?1:0);r.has(p)||r.set(p,{material:d,cast:f.castShadow,receive:f.receiveShadow,lists:new Map});const h=r.get(p),x=g=>{Ia.setFromMatrixPosition(g);const m=yo.clamp(Math.floor((Ia.x+s)/(s*2)*i),0,i-1),E=yo.clamp(Math.floor((Ia.z+s)/(s*2)*i),0,i-1),w=m+E*i;h.lists.has(w)||h.lists.set(w,[]),h.lists.get(w).push(Ax(f.geometry,g,d,f.userData.uvRepeat))};if(f.isInstancedMesh){o+=1;for(let g=0;g<f.count;g++)f.getMatrixAt(g,Ec),bc.multiplyMatrices(f.matrixWorld,Ec),x(bc)}else o+=1,x(f.matrixWorld)});let l=0;for(const c of r.values())for(const f of c.lists.values()){const u=!!c.material.map,d=!!c.material.vertexColors;for(const x of f)u?Cx(x):x.deleteAttribute("uv"),d?Rx(x):x.deleteAttribute("color");const p=f.length===1?f[0]:Tx(f,!1);if(!p)continue;p.computeBoundingSphere(),p.computeBoundingBox();const h=new be(p,c.material);if(h.castShadow=c.cast,h.receiveShadow=c.receive,h.matrixAutoUpdate=!1,h.userData.batchedStatic=!0,e.add(h),l++,f.length>1)for(const x of f)x.dispose()}return{srcMeshes:a,srcDraws:o,mergedMeshes:l}}const es=document.getElementById("arcade-stage"),yf=document.getElementById("game-canvas"),Vt=new Mg({canvas:yf,antialias:!1,powerPreference:"high-performance"});Vt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));const Ct={portrait:!0,height:36,zOffset:18,lookShiftZ:3.4};function ts(){const n=Math.max(240,es.clientWidth||window.innerWidth),e=Math.max(320,es.clientHeight||window.innerHeight);return{w:n,h:e}}Vt.setSize(ts().w,ts().h,!1);Vt.shadowMap.enabled=!0;Vt.shadowMap.type=No;Vt.outputColorSpace=wt;Vt.toneMapping=Hc;Vt.toneMappingExposure=1.08;const En=new Mh,Lt=new ln(56,ts().w/ts().h,.5,240);function zr(){const{w:n,h:e}=ts(),t=n/e;if(Lt.aspect=t,Ct.portrait=t<.85,Ct.portrait){const i=yo.clamp((.62-t)/.18,0,1);Lt.fov=56+2*i,Ct.height=37+3.5*i,Ct.zOffset=22+2*i,Ct.lookShiftZ=3.2+.6*i}else Lt.fov=45,Ct.height=25.5,Ct.zOffset=13.2,Ct.lookShiftZ=0;Lt.updateProjectionMatrix(),Vt.setSize(n,e,!1),il()}const bf=new Lh(12375295,2892344,1.2);En.add(bf);const Nt=new Nh(16773590,1.85);Nt.position.set(28,52,26);Nt.castShadow=!0;Nt.shadow.mapSize.set(1024,1024);Nt.shadow.camera.near=10;Nt.shadow.camera.far=140;const Us=26;Nt.shadow.camera.left=-Us;Nt.shadow.camera.right=Us;Nt.shadow.camera.top=Us;Nt.shadow.camera.bottom=-Us;Nt.shadow.bias=-6e-4;Nt.shadow.normalBias=0;En.add(Nt);En.add(Nt.target);const vr=new F(28,52,26),cr=Us*2/1024,Ix=new F,Lx=new F(0,1,0),Ef=vr.clone().normalize(),Ms=new F().crossVectors(Lx,Ef).normalize(),fr=new F().crossVectors(Ef,Ms).normalize();function Dx(){const n=_.player?_.player.group.position:Ix.set(0,0,0);let e=n.x,t=n.z;const i=e*Ms.x+t*Ms.z,s=e*fr.x+t*fr.z,r=Math.round(i/cr)*cr-i,a=Math.round(s/cr)*cr-s;e+=r*Ms.x+a*fr.x,t+=r*Ms.z+a*fr.z,Nt.target.position.set(e,0,t),Nt.position.set(e+vr.x,vr.y,t+vr.z),Nt.target.updateMatrixWorld()}const Tr=Eg(),kr=document.getElementById("hud"),Ns=document.getElementById("title-screen"),wc=document.getElementById("tape-grid"),To=document.getElementById("weapon-strip"),Ux=document.getElementById("hp-hearts"),Nx=document.getElementById("score-val"),Bx=document.getElementById("active-weapon-icon"),Tc=document.getElementById("active-weapon-name"),Fx=document.getElementById("active-weapon-ammo"),Ox=document.getElementById("key-gold"),zx=document.getElementById("key-cyan"),kx=document.getElementById("enemy-count"),Gx=document.getElementById("tape-tag"),Hx=document.getElementById("stage-name"),Vx=document.getElementById("saved-counter"),Ac=document.getElementById("portal-status"),Ao=document.getElementById("toast-banner"),tl=document.getElementById("boss-bar-wrap"),wf=document.getElementById("boss-bar-fill"),Ro=document.getElementById("radar-canvas"),pt=Ro.getContext("2d"),Co=document.getElementById("overlay-modal"),Wx=document.getElementById("modal-title"),Xx=document.getElementById("modal-body"),Rc=document.getElementById("modal-btns"),nl=document.getElementById("dual-stick-controls"),Rs=document.getElementById("btn-dash-mobile"),Ar=document.getElementById("btn-layout"),Rr=document.getElementById("btn-layout-deck"),Cc=document.getElementById("btn-next-bgm"),Pc=document.getElementById("btn-title-bgm"),Ic=document.getElementById("title-bgm-name"),Lc=document.getElementById("hero-cassette"),Dc=document.getElementById("vcr-counter"),Uc=document.getElementById("vcr-channel"),gs=document.getElementById("vhs-tracking-glitch"),Nc=document.getElementById("modal-osd-mode");let La=null;function yi(){gs&&(gs.classList.remove("active"),gs.offsetWidth,gs.classList.add("active"),La&&clearTimeout(La),La=setTimeout(()=>gs.classList.remove("active"),210))}function Gr(n){const e=n||Ge.getCurrentTrack();Ic&&e&&(Ic.textContent=`${e.tape} · ${e.title.split("·")[0].trim()}`),Lc&&Lc.classList.toggle("reels-paused",Ge.muted)}Ge.onTrackChange=Gr;function Bs(){Ge.unlock();const n=Ge.nextTrack();return yi(),Gr(n),tn(`⏭ ${n.tape} · ${n.title} (${n.artist})`,2.6),n}function Tf(){document.body.classList.toggle("widescreen-mode"),yi(),zr()}function il(){const n=_.mode==="playing"&&(Ct.portrait||"ontouchstart"in window||navigator.maxTouchPoints>0);nl.style.display=n?"block":"none";const e=document.body.classList.contains("widescreen-mode");Ar&&(Ar.textContent=e?"TV 9:16":"WIDE"),Rr&&(Rr.textContent=e?"TV 9:16":"TV 9:16 / WIDE")}const _={mode:"title",stageIdx:0,score:0,time:0,shake:0,toastTimer:0,toastUntil:0,fireCount:0,player:null,hp:100,maxHp:100,invuln:0,dashCd:0,dashTimer:0,dashDir:new He(0,0),slowTimer:0,weaponIdx:0,fireCd:0,ammo:{},keys:{gold:!1,cyan:!1},aimAngle:0,animTime:0,worldGroup:null,walls:[],waterZones:[],waterMeshes:[],enemies:[],hostages:[],pickups:[],projectiles:[],enemyProjectiles:[],vfx:[],particles:[],portalObj:null,portalPos:new F,portalOpen:!1,savedCount:0,lostCount:0,waveTimer:0,bossRef:null};function Af(){_.ammo={};for(const n of zt)_.ammo[n.id]=n.startAmmo;_.weaponIdx=0,_.hp=_.maxHp}const Pt=new Set,Po=new He(0,0);let sl=!1;const Bc=new Fh,Yx=new Yn(new F(0,1,0),0),Da=new F,rt={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1},ft={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1};let Io=null,Rf=!1;window.addEventListener("keydown",n=>{const e=n.key.toLowerCase();if(Pt.add(e),_.mode!=="playing"){e==="escape"&&_.mode==="paused"&&rl();return}e>="1"&&e<="9"?Nn(parseInt(e,10)-1):e==="0"?Nn(9):e==="q"?Nn((_.weaponIdx+zt.length-1)%zt.length):e==="e"?Nn((_.weaponIdx+1)%zt.length):e===" "?(n.preventDefault(),Yr()):e==="m"?Lf():e==="n"?Bs():(e==="p"||e==="escape")&&Vr()});window.addEventListener("keyup",n=>Pt.delete(n.key.toLowerCase()));const _i=document.getElementById("stick-move"),as=document.getElementById("knob-move"),vi=document.getElementById("stick-aim"),os=document.getElementById("knob-aim"),ur=44;function Cr(n,e,t){t.active=!1,t.id=null,t.mouseDrag=!1,t.dx=0,t.dy=0,n.classList.remove("active","firing"),n.style.left="",n.style.right="",n.style.top="",n.style.bottom="",e.style.transform="translate(0px, 0px)"}function Fc(n,e,t,i,s){const r=es.getBoundingClientRect(),a=i-r.left,o=s-r.top,l=r.width*.5,c=62,f=n==="left"?Math.max(c,Math.min(l-16,a)):Math.max(l+16,Math.min(r.width-c,a)),u=Math.max(r.height*.36,Math.min(r.height-142,o));t.ox=r.left+f,t.oy=r.top+u,e.style.left=`${f-58}px`,e.style.top=`${u-58}px`,e.style.right="auto",e.style.bottom="auto",e.classList.add("active")}function Mi(n,e,t,i,s,r){let a=i-t.ox,o=s-t.oy;const l=Math.hypot(a,o),c=l>ur?ur:l,f=l>.001?a/l*c:0,u=l>.001?o/l*c:0;e.style.transform=`translate(${f}px, ${u}px)`,t.dx=f/ur,t.dy=u/ur,r&&n.classList.toggle("firing",Math.hypot(t.dx,t.dy)>.18)}es.addEventListener("touchstart",n=>{if(Ge.unlock(),_.mode!=="playing")return;const e=es.getBoundingClientRect();for(const t of n.changedTouches){const i=document.elementFromPoint(t.clientX,t.clientY)||n.target;if(i&&i.closest&&i.closest("#btn-dash-mobile")){n.preventDefault(),Io=t.identifier,Rs.classList.add("pressed"),Yr();continue}if(i&&i.closest&&i.closest(".hud-panel, #weapon-strip, .hud-btns, .overlay-modal, button"))continue;n.preventDefault(),t.clientX-e.left<e.width*.5?rt.id===null&&(rt.active=!0,rt.id=t.identifier,Fc("left",_i,rt,t.clientX,t.clientY),Mi(_i,as,rt,t.clientX,t.clientY,!1)):ft.id===null&&(ft.active=!0,ft.id=t.identifier,Fc("right",vi,ft,t.clientX,t.clientY),Mi(vi,os,ft,t.clientX,t.clientY,!0))}},{passive:!1});window.addEventListener("touchmove",n=>{if(rt.id===null&&ft.id===null)return;let e=!1;for(const t of n.changedTouches)t.identifier===rt.id?(Mi(_i,as,rt,t.clientX,t.clientY,!1),e=!0):t.identifier===ft.id&&(Mi(vi,os,ft,t.clientX,t.clientY,!0),e=!0);e&&n.preventDefault()},{passive:!1});function Cf(n){for(const e of n.changedTouches)e.identifier===rt.id&&Cr(_i,as,rt),e.identifier===ft.id&&Cr(vi,os,ft),e.identifier===Io&&(Io=null,Rs.classList.remove("pressed"))}window.addEventListener("touchend",Cf,{passive:!0});window.addEventListener("touchcancel",Cf,{passive:!0});function Pf(n,e,t,i){n.addEventListener("mousedown",s=>{if(s.button!==0||_.mode!=="playing")return;s.stopPropagation(),Ge.unlock();const r=n.getBoundingClientRect();t.active=!0,t.mouseDrag=!0,t.ox=r.left+r.width*.5,t.oy=r.top+r.height*.5,n.classList.add("active"),Mi(n,e,t,s.clientX,s.clientY,i)})}Pf(_i,as,rt,!1);Pf(vi,os,ft,!0);Rs.addEventListener("click",n=>{n.stopPropagation(),Ge.unlock(),Yr()});window.addEventListener("mousemove",n=>{if(rt.mouseDrag){Mi(_i,as,rt,n.clientX,n.clientY,!1);return}if(ft.mouseDrag){Mi(vi,os,ft,n.clientX,n.clientY,!0);return}const e=yf.getBoundingClientRect();e.width>0&&e.height>0&&(Po.x=(n.clientX-e.left)/e.width*2-1,Po.y=-((n.clientY-e.top)/e.height)*2+1,Rf=!0)});window.addEventListener("mousedown",n=>{Ge.unlock(),_.mode==="playing"&&(n.target.closest(".hud-panel, #weapon-strip, .hud-btns, #dual-stick-controls, .overlay-modal")||(n.button===0&&(sl=!0),n.button===2&&Yr()))});window.addEventListener("mouseup",n=>{n.button===0&&(sl=!1),rt.mouseDrag&&Cr(_i,as,rt),ft.mouseDrag&&Cr(vi,os,ft)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("wheel",n=>{if(_.mode!=="playing")return;const e=n.deltaY>0?1:-1;Nn((_.weaponIdx+e+zt.length)%zt.length)},{passive:!0});const Oc=[{color:"#d93829",cat:"VHS-01",rating:"R",runtime:"94 MIN"},{color:"#1f7a73",cat:"VHS-02",rating:"PG-13",runtime:"88 MIN"},{color:"#7c2348",cat:"VHS-03",rating:"R",runtime:"102 MIN"},{color:"#d98a1c",cat:"VHS-04",rating:"PG-13",runtime:"96 MIN"},{color:"#2454a3",cat:"VHS-05",rating:"R",runtime:"110 MIN"}];function qx(){wc.innerHTML="",Fn.forEach((n,e)=>{const t=Oc[e]||Oc[0],i=document.createElement("button");i.className="tape-card",i.innerHTML=`
      <div class="tape-spine-stripe" style="background:${t.color}"></div>
      <div class="tape-catalog">
        <span class="tape-num">${t.cat}</span>
        <span class="tape-rating">${t.rating}</span>
      </div>
      <div class="tape-body">
        <div class="tape-title">${n.title.split("·")[0].trim()}</div>
        <div class="tape-desc">${n.subtitle}</div>
      </div>
      <div class="tape-runtime">
        <span>${t.runtime}</span>
        <span class="tape-play-arrow">▶ LOAD</span>
      </div>
    `,i.addEventListener("click",()=>{Ge.unlock(),Ge.sfxTapeClick(),Xr(e,!0)}),wc.appendChild(i)})}function If(){To.innerHTML="",zt.forEach((n,e)=>{const t=document.createElement("div");t.className="w-slot"+(e===_.weaponIdx?" active":""),t.dataset.idx=e,t.title=`${n.name} — ${n.desc}`;const i=String(e+1).padStart(2,"0");t.innerHTML=`
      <span class="w-key">${i}</span>
      <span class="w-ico">${n.icon}</span>
      <span class="w-amt" id="w-amt-${n.id}">${n.infinite?"∞":_.ammo[n.id]??0}</span>
    `,t.addEventListener("click",()=>{Ge.unlock(),Nn(e)}),To.appendChild(t)})}function Nn(n){_.weaponIdx=Math.max(0,Math.min(zt.length-1,n)),Hr()}function Hr(){const n=zt[_.weaponIdx];Bx.textContent=n.icon,Tc.textContent=n.name,Tc.style.borderLeftColor=n.color||"#d93829",Fx.textContent=n.infinite?"∞":String(_.ammo[n.id]??0),To.querySelectorAll(".w-slot").forEach((t,i)=>{const s=zt[i],r=_.ammo[s.id]??0;t.classList.toggle("active",i===_.weaponIdx),t.classList.toggle("empty",!s.infinite&&r<=0);const a=document.getElementById("w-amt-"+s.id);a&&(a.textContent=s.infinite?"∞":String(r))})}function tn(n,e=2){Ao.textContent=n,Ao.classList.add("show"),_.toastTimer=e,_.toastUntil=performance.now()+e*1e3}function Lf(){const n=Ge.toggleMute();document.getElementById("btn-mute").textContent=n?"🔇":"🔊",Gr()}document.getElementById("btn-start-campaign").addEventListener("click",()=>{Ge.unlock(),Ge.sfxTapeClick(),Xr(0,!0)});document.getElementById("btn-mute").addEventListener("click",Lf);Cc&&Cc.addEventListener("click",Bs);Pc&&Pc.addEventListener("click",n=>{n.stopPropagation(),Bs()});Ar&&Ar.addEventListener("click",Tf);Rr&&Rr.addEventListener("click",Tf);Ns.addEventListener("pointerdown",()=>{Ge.unlock(),_.mode==="title"&&!Ge.currentTrackId&&Ge.playTitleMusic()},{passive:!0});document.getElementById("btn-pause").addEventListener("click",()=>{Ge.unlock(),Ge.sfxTapeClick(),_.mode==="playing"?Vr():_.mode==="paused"&&rl()});function Cs(n,e,t,i="VCR OSD"){Nc&&(Nc.textContent=i),Wx.textContent=n,Xx.innerHTML=e,Rc.innerHTML="";for(const s of t){const r=document.createElement("button");r.className=s.primary?"btn-primary":"btn-secondary",r.textContent=s.label,r.addEventListener("click",()=>{Ge.sfxTapeClick(),s.keepOpen||Co.classList.remove("open"),s.onClick()}),Rc.appendChild(r)}Co.classList.add("open")}function Vr(){_.mode="paused";const n=Ge.getCurrentTrack();Cs("❚❚ PAUSE",`当前录像带：<b>${Fn[_.stageIdx].code} · ${Fn[_.stageIdx].title.split("·")[0].trim()}</b><br/>当前原声：<b>${n.tape} · ${n.title}</b> (${n.artist})`,[{label:"▶ RESUME TAPE · 继续战斗",primary:!0,onClick:rl},{label:"⏭ NEXT TAPE BGM · 切换下一首BGM",primary:!1,keepOpen:!0,onClick:()=>{Bs(),Vr()}},{label:"◀◀ RESTART TAPE · 重玩本关",primary:!1,onClick:()=>ls(_.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:Wr}],"STILL / PAUSE")}function rl(){Co.classList.remove("open"),_.mode="playing"}function Wr(){_.mode="title",kr.style.display="none",nl.style.display="none",Ns.style.display="flex",yi(),Ge.playTitleMusic()}function zc(n,e,t=!1){const i=tt-1.2-e;if(n.x<-i&&(n.x=-i),n.x>i&&(n.x=i),n.z<-i&&(n.z=-i),n.z>i&&(n.z=i),!t)for(const s of _.walls){if(s.destroyed)continue;const r=s.w*.5+e,a=s.d*.5+e,o=n.x-s.x,l=n.z-s.z;if(Math.abs(o)<r&&Math.abs(l)<a){if(s.gateColor&&n===_.player.group.position&&(s.gateColor==="gold"&&_.keys.gold||s.gateColor==="cyan"&&_.keys.cyan)){s.destroyed=!0,s.mesh.visible=!1,Ge.sfxPickup(),tn(s.gateColor==="gold"?"🔑 金钥匙大门已开启！":"🔑 青钥匙大门已开启！"),Dt(s.x,1.2,s.z,s.gateColor==="gold"?16436245:62932,18);continue}const c=r-Math.abs(o),f=a-Math.abs(l);c<f?n.x+=o>=0?c:-c:n.z+=l>=0?f:-f}}}function Gi(n,e,t=.25){if(Math.abs(n)>tt-.8||Math.abs(e)>tt-.8)return{boundary:!0};for(const i of _.walls)if(!i.destroyed&&Math.abs(n-i.x)<i.w*.5+t&&Math.abs(e-i.z)<i.d*.5+t)return i;return null}function Lo(n,e,t){for(const i of _.walls){if(i.destroyed||!i.destructible)continue;const s=Math.max(0,Math.abs(n-i.x)-i.w*.5),r=Math.max(0,Math.abs(e-i.z)-i.d*.5);Math.hypot(s,r)<=t&&(i.destroyed=!0,i.mesh.visible=!1,Dt(i.x,1.1,i.z,5420936,16),Math.random()<.45&&al(Math.random()<.35?"medkit":"ammo",i.x,i.z))}}const jx=new ct(.24,.24,.24),Df=420,nn=new jo(jx,new Mt({color:16777215}),Df);nn.instanceMatrix.setUsage(Cu);nn.frustumCulled=!1;nn.count=0;nn.castShadow=!1;nn.receiveShadow=!1;const xs=new Et,$x=new ke;let _s=null;function Zx(){if(_s)return _s;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.62)"),t.addColorStop(.55,"rgba(255,255,255,0.24)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),_s=new Dr(n),_s.colorSpace=wt,_s}const Uf=new ei(1,1);Uf.rotateX(-Math.PI/2);function Kx(n,e,t,i=11.5){const s=new Mt({map:Zx(),color:t,transparent:!0,opacity:.22,blending:Ba,depthWrite:!1,toneMapped:!1}),r=new be(Uf,s);return r.scale.set(i*2,1,i*2),r.position.set(n,.3,e),r.renderOrder=-1,r.castShadow=!1,r.receiveShadow=!1,r}function Dt(n,e,t,i,s=10,r=7){for(let a=0;a<s&&!(_.particles.length>=Df);a++){const o=Math.random()*Math.PI*2,l=r*(.35+Math.random()*.85);_.particles.push({x:n,y:e,z:t,color:i,scale:1,vx:Math.cos(o)*l,vy:3.5+Math.random()*5,vz:Math.sin(o)*l,life:.35+Math.random()*.3,maxLife:.65})}}function Pr(n,e,t,i,s=.32){const r=new Ko(.2,.85,24);r.rotateX(-Math.PI/2);const a=new Mt({color:i,transparent:!0,opacity:.85,side:cn}),o=new be(r,a);o.position.set(n,.14,e),_.worldGroup.add(o),_.vfx.push({kind:"ring",mesh:o,life:s,maxLife:s,maxRadius:t})}function kc(n,e,t,i,s,r,a=.18){const o=new Ds(i,16,-s*.5,s);o.rotateX(-Math.PI/2);const l=new Mt({color:r,transparent:!0,opacity:.42,side:cn}),c=new be(o,l);c.position.set(n,.25,e),c.rotation.y=-t,_.worldGroup.add(c),_.vfx.push({kind:"cone",mesh:c,life:a,maxLife:a})}function Jx(){const n=_.particles.length;for(let e=0;e<n;e++){const t=_.particles[e];xs.position.set(t.x,t.y,t.z),xs.scale.setScalar(t.scale),xs.rotation.set(0,0,0),xs.updateMatrix(),nn.setMatrixAt(e,xs.matrix),nn.setColorAt(e,$x.setHex(t.color))}nn.count=n,n>0&&(nn.instanceMatrix.needsUpdate=!0,nn.instanceColor&&(nn.instanceColor.needsUpdate=!0))}function Qx(){_.worldGroup&&(En.remove(_.worldGroup),_.worldGroup.traverse(n=>{n.userData&&n.userData.batchedStatic&&n.geometry&&n.geometry.dispose()}),_.worldGroup=null),_.particles=[],nn.count=0,_.walls=[],_.waterZones=[],_.waterMeshes=[],_.enemies=[],_.hostages=[],_.pickups=[],_.projectiles=[],_.enemyProjectiles=[],_.vfx=[],_.particles=[],_.bossRef=null,tl.style.display="none"}function al(n,e,t,i=null){const s=wr(Tr.pickups[n],1.6);s.group.position.set(e,0,t),_.worldGroup.add(s.group),_.pickups.push({kind:n,weaponId:i,x:e,z:t,spr:s,taken:!1,phase:Math.random()*6})}function Xi(n,e,t){const i=Sf[n];if(!i)return null;const s=i.sprite||n,r=i.boss?5.4:Math.max(2.65,i.size*1.62),a=wr(Tr.enemies[s],r);a.group.position.set(e,0,t),_.worldGroup.add(a.group);const o={typeId:n,def:i,spr:a,hp:i.hp,maxHp:i.hp,vx:0,vz:0,flash:0,stun:0,burn:0,burnTick:0,fireCd:(i.fireRate||2)*(.5+Math.random()*.7),specialCd:2+Math.random()*2,animPhase:Math.random()*6,dead:!1};return _.enemies.push(o),i.boss&&(_.bossRef=o,tl.style.display="block",wf.style.width="100%"),o}function ls(n){Qx(),_.stageIdx=n;const e=Fn[n];_.worldGroup=new Yt,En.add(_.worldGroup),_.worldGroup.add(nn),En.background=new ke(e.skyColor),En.fog=new qo(e.fogColor,62,148),Nt.color.setHex(e.sunColor),bf.color.setHex(e.ambientColor);const t=ux(e),i=new be(new ei(tt*2+28,tt*2+28),t);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,_.worldGroup.add(i);const s=[];for(const d of e.roads)s.push(dx(d,e.biome));for(const d of e.waterZones){const{group:p,waterMesh:h}=px(d,e.biome);_.worldGroup.add(h);for(const x of[...p.children])x!==h&&s.push(x);_.waterMeshes.push(h),_.waterZones.push(d)}_.worldGroup.add(Ex(e,tt));const r=e.biome==="suburb"?16765286:e.biome==="swamp"?16760331:e.biome==="castle"?16743168:e.biome==="pyramid"?16752128:62932;for(const[d,p]of[[-7,31],[7,31],[-7,16],[7,16],[0,-2],[0,-34]])_.worldGroup.add(Kx(d,p,r));const a=e.biome==="castle"?"castle_wall":e.biome==="pyramid"?"sandstone":e.biome==="area51"?"lab_wall":e.biome==="swamp"?"wood_rail":"fence";for(const[d,p,h,x]of[[0,-tt,tt*2+2,2],[0,tt,tt*2+2,2],[-tt,0,2,tt*2],[tt,0,2,tt*2]]){const g=vc(h,x,a);g.position.set(d,0,p),s.push(g)}for(const d of e.walls){const p=vc(d.w,d.d,d.style,d.gateColor);p.position.set(d.x,0,d.z),d.destructible||d.gateColor?_.worldGroup.add(p):s.push(p),_.walls.push({...d,mesh:p,destroyed:!1})}for(const d of e.props){const p=lx(d.kind);p.position.set(d.x,0,d.z),p.rotation.y=d.rotY||0,d.scale&&d.scale!==1&&p.scale.setScalar(d.scale),s.push(p)}const o=Px(s,_.worldGroup,{chunks:3,extent:tt+8});_.batchStats=o,_.portalObj=fx(),_.portalPos.set(e.portal.x,0,e.portal.z),_.portalObj.group.position.copy(_.portalPos),_.worldGroup.add(_.portalObj.group),_.portalOpen=!1,_.player=wr(Tr.hero,2.95),_.player.group.position.set(e.spawn.x,0,e.spawn.z),_.worldGroup.add(_.player.group),_.hp=_.maxHp,_.invuln=1,_.fireCd=0,_.dashCd=0,_.keys={gold:!1,cyan:!1},_.savedCount=0,_.lostCount=0,_.waveTimer=3.5;for(const d of e.hostages){const p=wo.find(g=>g.id===d.type)||wo[0],h=wr(Tr.hostages[d.type],2.75);h.group.position.set(d.x,0,d.z);const x=Ag("HELP!","#ff006e","#ffffff");x.position.set(0,3.15,0),h.group.add(x),_.worldGroup.add(h.group),_.hostages.push({id:d.type,name:p.name,bonus:p.bonus,spr:h,badge:x,hp:85,maxHp:85,saved:!1,dead:!1,threatened:!1,animPhase:Math.random()*6})}for(const d of e.pickups)al(d.kind,d.x,d.z,d.weaponId||null);const l=[[-8.5,-10.5],[8.5,-11],[-4,-14.5],[4.5,-15.5],[-10.5,-5.5],[10.5,-6],[0,-18]];for(let d=0;d<l.length;d++){const p=e.roster[d%e.roster.length],h=e.spawn.x+l[d][0],x=e.spawn.z+l[d][1];Gi(h,x,1.1)||Xi(p,h,x)}const c=14+n*2;for(let d=0;d<c;d++){const p=e.roster[(d+2)%e.roster.length];let h=0,x=0;for(let g=0;g<20&&(h=(Math.random()-.5)*(tt*1.75),x=(Math.random()-.5)*(tt*1.75),!(Math.hypot(h-e.spawn.x,x-e.spawn.z)>17&&!Gi(h,x,1.1)));g++);Xi(p,h,x)}e.hasBoss&&e.bossSpawn&&Xi("martian_overlord",e.bossSpawn.x,e.bossSpawn.z);const f=Math.min(e.spawn.z+Ct.lookShiftZ,tt-12);Lt.position.set(e.spawn.x,Ct.height,f-Ct.lookShiftZ+Ct.zOffset),Lt.lookAt(e.spawn.x,.5,f);const u=String(n+1).padStart(2,"0");Gx.textContent=`VHS-${u}`,Uc&&(Uc.textContent=`CH-${u}`),Hx.textContent=e.title.split("·")[0].trim(),_.bossMusicTriggered=!1,Hr(),ol(),_.mode!=="title"&&(Ge.playStageMusic(n),yi(),tn(`▶ VHS-${u} · ${e.title}`,2.2)),_.mode="playing",il()}async function Xr(n,e=!1){await el(),e&&(_.score=0,Af()),Ns.style.display="none",kr.style.display="block",If(),ls(n),il()}function Yr(){if(_.dashCd>0||_.mode!=="playing")return;let n=0,e=0;(Pt.has("w")||Pt.has("arrowup"))&&(e-=1),(Pt.has("s")||Pt.has("arrowdown"))&&(e+=1),(Pt.has("a")||Pt.has("arrowleft"))&&(n-=1),(Pt.has("d")||Pt.has("arrowright"))&&(n+=1),rt.active&&(n=rt.dx,e=rt.dy),Math.hypot(n,e)<.1&&(n=Math.cos(_.aimAngle),e=Math.sin(_.aimAngle));const t=Math.hypot(n,e)||1;_.dashDir.set(n/t,e/t),_.dashTimer=.16,_.dashCd=.72,_.invuln=Math.max(_.invuln,.28),Ge.sfxDash();const i=_.player.group.position;Dt(i.x,.6,i.z,62932,8,5)}function Ln(n,e=.42,t=.42,i=.42,s="box"){const r=new Yt,a=new Mt({color:n,toneMapped:!1}),o=new Mt({color:16777215,toneMapped:!1});if(s==="water"){const l=new be(new ct(.36,.3,.88),a),c=new be(new ct(.2,.18,.45),o);c.position.set(0,.08,.1),r.add(l,c)}else if(s==="soda"){const l=new be(new qn(.28,.28,.68,10),a),c=new be(new qn(.29,.29,.1,10),o);c.position.y=.3;const f=new be(new qn(.3,.3,.14,10),o);r.add(l,c,f)}else if(s==="banana"){const l=new be(new ct(.62,.22,.28),a);l.rotation.y=.35,l.position.x=-.18;const c=new be(new ct(.62,.22,.28),a);c.rotation.y=-.35,c.position.x=.18;const f=new be(new ct(.18,.24,.2),new Mt({color:3875604}));f.position.set(-.46,0,-.1),r.add(l,c,f)}else if(s==="frisbee"){const l=new be(new qn(.46,.46,.14,14),a),c=new be(new qn(.24,.24,.16,12),o);r.add(l,c)}else if(s==="blade"){const l=new be(new ct(1.7,.18,.36),a),c=new be(new ct(.36,.18,1.7),a),f=new be(new qn(.26,.26,.24,10),new Mt({color:16711790}));r.add(l,c,f)}else if(s==="toast"){const l=new be(new ct(.54,.2,.56),a),c=new be(new ct(.6,.14,.62),new Mt({color:8142608}));r.add(c,l)}else if(s==="fire"){const l=new be(new yr(.32,0),a),c=new be(new yr(.16,0),o);r.add(l,c)}else r.add(new be(new ct(e,t,i),a));return _.worldGroup.add(r),r}function Yi(n,e,t=0,i=0,s=0,r=0){if(n.dead)return;let a=e;if(n.def.ai==="shield"&&(a*=.75),n.hp-=a,n.flash=.12,n.vx+=t,n.vz+=i,s>0&&(n.stun=Math.max(n.stun,s)),r>0&&(n.burn=Math.max(n.burn,3)),Ge.sfxHit(),n.def.boss&&(wf.style.width=`${Math.max(0,n.hp/n.maxHp*100)}%`),n.hp<=0){n.dead=!0;const o=n.spr.group.position;Dt(o.x,.9,o.z,3800852,n.def.boss?36:12,n.def.boss?13:8),_.worldGroup.remove(n.spr.group),n.spr.dispose(),_.score+=n.def.score,Ge.sfxKill(),n.def.splitsInto&&(Xi(n.def.splitsInto,o.x-.8,o.z),Xi(n.def.splitsInto,o.x+.8,o.z)),n.def.boss&&(_.bossRef=null,tl.style.display="none",tn("🛸 火星母舰霸主已击毁！+3000分！",3.5),_.shake=.8),Math.random()<.18&&al(Math.random()<.25?"medkit":"ammo",o.x,o.z)}}function Nf(){const n=zt[_.weaponIdx];if(!n.infinite&&(_.ammo[n.id]??0)<=0){Nn(0);return}_.fireCd=n.cooldown,_.fireCount++,n.infinite||(_.ammo[n.id]=Math.max(0,_.ammo[n.id]-1),Hr()),Ge.sfxWeapon(n.id);const e=_.player.group.position,t=_.aimAngle,i=parseInt(n.color.slice(1),16);if(_.player.setFrame(3),n.kind==="bolt"){const s=t+(Math.random()-.5)*(n.spreadDeg*Math.PI/180),r=Ln(i,.34,.24,.65,"water");r.position.set(e.x+Math.cos(s)*.9,.8,e.z+Math.sin(s)*.9),r.rotation.y=-s+Math.PI/2,_.projectiles.push({kind:"bolt",w:n,mesh:r,vx:Math.cos(s)*n.speed,vz:Math.sin(s)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="lob"){const s=Ln(i,.42,.56,.42,"soda");s.position.set(e.x+Math.cos(t)*.8,1,e.z+Math.sin(t)*.8);const r=.72;_.projectiles.push({kind:"lob",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,vy:11.5,life:r,maxLife:r})}else if(n.kind==="boomerang"){const s=Ln(i,.65,.22,.34,"banana");s.position.set(e.x+Math.cos(t)*.9,.9,e.z+Math.sin(t)*.9),_.projectiles.push({kind:"boomerang",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:1.35,maxLife:1.35,returning:!1,hitSet:new Set})}else if(n.kind==="melee"){const s=n.arcDeg*Math.PI/180;kc(e.x,e.z,t,n.range,s,i,.16),_.shake=Math.max(_.shake,.22);for(const r of _.enemies){if(r.dead)continue;const a=r.spr.group.position,o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<=n.range+r.def.size*.35){const f=Math.atan2(Math.sin(Math.atan2(l,o)-t),Math.cos(Math.atan2(l,o)-t));if(Math.abs(f)<=s*.58){const u=o/(c||1),d=l/(c||1);Yi(r,n.damage,u*n.knockback,d*n.knockback,n.stun),Dt(a.x,1,a.z,16769333,8,8)}}}for(let r=_.enemyProjectiles.length-1;r>=0;r--){const a=_.enemyProjectiles[r],o=a.mesh.position.x-e.x,l=a.mesh.position.z-e.z;if(Math.hypot(o,l)<=n.range+.8){const c=Ln(16769333,.45,.45,.45);c.position.copy(a.mesh.position),_.projectiles.push({kind:"bolt",w:{...n,damage:48,knockback:6},mesh:c,vx:Math.cos(t)*28,vz:Math.sin(t)*28,life:.9,hitSet:new Set}),_.worldGroup.remove(a.mesh),_.enemyProjectiles.splice(r,1),Dt(c.position.x,.9,c.position.z,16777215,6,6)}}}else if(n.kind==="suction"){const s=n.arcDeg*Math.PI/180;kc(e.x,e.z,t,n.range,s,i,.11);for(const r of _.enemies){if(r.dead)continue;const a=r.spr.group.position,o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<=n.range){const f=Math.atan2(Math.sin(Math.atan2(l,o)-t),Math.cos(Math.atan2(l,o)-t));if(Math.abs(f)<=s*.56){const u=o/(c||1),d=l/(c||1),p=r.def.small?n.damage*n.smallBonus:n.damage;Yi(r,p,-u*n.pullForce*.28,-d*n.pullForce*.28,.1)}}}}else if(n.kind==="ricochet"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const a=t+(r/(n.count-1)-.5)*s,o=Ln(i,.62,.14,.62,"frisbee");o.position.set(e.x+Math.cos(a)*.9,.85,e.z+Math.sin(a)*.9),_.projectiles.push({kind:"ricochet",w:n,mesh:o,vx:Math.cos(a)*n.speed,vz:Math.sin(a)*n.speed,bounces:n.bounces,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="fireburst"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const a=t+(r/(n.count-1)-.5)*s,o=Ln(r%2?16730112:16769333,.36,.36,.36,"fire");o.position.set(e.x+Math.cos(a)*.9,.85,e.z+Math.sin(a)*.9),_.projectiles.push({kind:"fireburst",w:n,mesh:o,vx:Math.cos(a)*n.speed,vz:Math.sin(a)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="blade"){const s=Ln(14870768,1.5,.18,1.5,"blade");s.position.set(e.x+Math.cos(t)*1.1,.48,e.z+Math.sin(t)*1.1),_.projectiles.push({kind:"blade",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="dual_parallel"){const s=-Math.sin(t)*n.parallelGap,r=Math.cos(t)*n.parallelGap;for(const a of[-1,1]){const o=Ln(i,.46,.22,.46,"toast");o.position.set(e.x+Math.cos(t)*.9+s*a,.9,e.z+Math.sin(t)*.9+r*a),_.projectiles.push({kind:"bolt",w:n,mesh:o,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="radial"){Pr(e.x,e.z,n.radius,i,.36),Pr(e.x,e.z,n.radius*.72,62932,.28),_.shake=Math.max(_.shake,.55);for(const s of _.enemies){if(s.dead)continue;const r=s.spr.group.position,a=r.x-e.x,o=r.z-e.z,l=Math.hypot(a,o);if(l<=n.radius){const c=a/(l||1),f=o/(l||1);Yi(s,n.damage,c*n.knockback,f*n.knockback,n.stun)}}for(let s=_.enemyProjectiles.length-1;s>=0;s--){const r=_.enemyProjectiles[s];Math.hypot(r.mesh.position.x-e.x,r.mesh.position.z-e.z)<=n.radius&&(_.worldGroup.remove(r.mesh),_.enemyProjectiles.splice(s,1))}}}function e_(n,e,t){Ge.sfxExplosion(),_.shake=Math.max(_.shake,.38),Pr(n,e,t.aoeRadius,16726876,.32),Dt(n,.8,e,16726876,18,10),Dt(n,.8,e,16777215,10,8),Lo(n,e,t.aoeRadius*.85);for(const i of _.enemies){if(i.dead)continue;const s=i.spr.group.position,r=s.x-n,a=s.z-e,o=Math.hypot(r,a);if(o<=t.aoeRadius){const l=r/(o||1),c=a/(o||1);Yi(i,t.damage,l*t.knockback,c*t.knockback,.35)}}}function Do(){if(_.hostages.filter(e=>!e.saved&&!e.dead).length===0){if(_.savedCount===0){_.mode="gameover",Cs("■ STOP — TAPE EATEN","所有邻居都被B级片怪物吃掉了……<br/><b>BE KIND, PLEASE REWIND</b>",[{label:"◀◀ REWIND & RETRY · 重玩本关",primary:!0,onClick:()=>ls(_.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:Wr}],"TAPE JAM");return}_.portalOpen||(_.portalOpen=!0,Ge.sfxPortalOpen(),yi(),_.stageIdx===Fn.length-1&&!_.bossMusicTriggered&&(_.bossMusicTriggered=!0,Ge.playBossMusic()),tn("▶▶ PORTAL OPEN! 快冲向北侧出口传送门！",4.5))}}const Xt={};function hr(n,e,t){Xt[e]!==t&&(Xt[e]=t,n.textContent=t)}function ol(){const n=Math.max(0,Math.min(5,Math.ceil(_.hp/20)));if(Xt.hpSegs!==n){Xt.hpSegs=n;const i=n<=1?"crit":n<=2?"warn":"";let s="";for(let r=0;r<5;r++)s+=`<span class="hp-seg ${r<n?i:"empty"}"></span>`;Ux.innerHTML=s}const e=Math.floor(_.time);if(Dc&&Xt.sec!==e){Xt.sec=e;const i=String(Math.floor(e/3600)).padStart(2,"0"),s=String(Math.floor(e%3600/60)).padStart(2,"0"),r=String(e%60).padStart(2,"0");Dc.textContent=`SP ${i}:${s}:${r}`}hr(Nx,"score",String(_.score).padStart(6,"0")),Xt.kg!==_.keys.gold&&(Xt.kg=_.keys.gold,Ox.classList.toggle("has-gold",_.keys.gold)),Xt.kc!==_.keys.cyan&&(Xt.kc=_.keys.cyan,zx.classList.toggle("has-cyan",_.keys.cyan));let t=0;for(const i of _.enemies)i.dead||t++;if(hr(kx,"enemies",`HOSTILES ${String(t).padStart(2,"0")}`),hr(Vx,"saved",`救出 ${_.savedCount}/${_.hostages.length}`),hr(Ac,"portal",_.portalOpen?"▶ PORTAL OPEN!":"PORTAL LOCKED"),Xt.po!==_.portalOpen&&(Xt.po=_.portalOpen,Ac.classList.toggle("open",_.portalOpen)),_.bossRef&&!_.bossRef.dead&&!_.bossMusicTriggered&&_.player){const i=_.bossRef.spr.group.position,s=_.player.group.position;if(Math.hypot(i.x-s.x,i.z-s.z)<34){_.bossMusicTriggered=!0;const r=Ge.playBossMusic();yi(),tn(`📼 BOSS TAPE · ${r.title}`,3)}}}function t_(){const n=Ro.width,e=Ro.height;pt.fillStyle="#06140b",pt.fillRect(0,0,n,e),pt.strokeStyle="rgba(124, 255, 122, 0.2)",pt.lineWidth=1,pt.beginPath(),pt.moveTo(n/2,0),pt.lineTo(n/2,e),pt.moveTo(0,e/2),pt.lineTo(n,e/2),pt.stroke();const t=r=>(r+tt)/(tt*2)*n;pt.fillStyle="rgba(148, 163, 184, 0.35)";for(const r of _.walls){if(r.destroyed)continue;const a=t(r.x-r.w*.5),o=t(r.z-r.d*.5);pt.fillRect(a,o,Math.max(2,r.w/(tt*2)*n),Math.max(2,r.d/(tt*2)*e))}const i=t(_.portalPos.x),s=t(_.portalPos.z);pt.fillStyle=_.portalOpen?"#00f5d4":"#64748b",pt.beginPath(),pt.arc(i,s,_.portalOpen?5:3,0,Math.PI*2),pt.fill(),pt.fillStyle="#ff2a55";for(const r of _.enemies){if(r.dead)continue;const a=r.spr.group.position;pt.fillRect(t(a.x)-1.5,t(a.z)-1.5,r.def.boss?5:3,r.def.boss?5:3)}for(const r of _.hostages){if(r.saved||r.dead)continue;const a=r.spr.group.position;pt.fillStyle=r.threatened&&Math.floor(_.time*8)%2?"#ffe135":"#39ff14",pt.beginPath(),pt.arc(t(a.x),t(a.z),3.2,0,Math.PI*2),pt.fill()}if(_.player){const r=_.player.group.position;pt.fillStyle="#ffffff",pt.fillRect(t(r.x)-2.5,t(r.z)-2.5,5,5)}}let Gc=performance.now(),Ua=1;function n_(n){if(_.time+=n,_.toastUntil>0&&performance.now()>=_.toastUntil&&(_.toastUntil=0,_.toastTimer=0,Ao.classList.remove("show")),_.mode!=="playing"||!_.player)return;const e=Fn[_.stageIdx],t=_.player.group.position;let i=0,s=0;(Pt.has("w")||Pt.has("arrowup"))&&(s-=1),(Pt.has("s")||Pt.has("arrowdown"))&&(s+=1),(Pt.has("a")||Pt.has("arrowleft"))&&(i-=1),(Pt.has("d")||Pt.has("arrowright"))&&(i+=1),rt.active&&(i=rt.dx,s=rt.dy);const r=Math.hypot(i,s);r>.01&&(i/=Math.max(1,r),s/=Math.max(1,r)),_.slowTimer>0&&(_.slowTimer-=n),_.invuln>0&&(_.invuln-=n),_.dashCd>0&&(_.dashCd-=n);let a=!1;for(const p of _.waterZones)p.toxic&&Math.abs(t.x-p.x)<p.w*.5&&Math.abs(t.z-p.z)<p.d*.5&&(a=!0);const o=_.slowTimer>0||a?6.6:10.6;if(_.dashTimer>0?(_.dashTimer-=n,t.x+=_.dashDir.x*24*n,t.z+=_.dashDir.y*24*n):(t.x+=i*o*n,t.z+=s*o*n),zc(t,.72,!1),ft.active&&Math.hypot(ft.dx,ft.dy)>.16?_.aimAngle=Math.atan2(ft.dy,ft.dx):Rf?(Bc.setFromCamera(Po,Lt),Bc.ray.intersectPlane(Yx,Da)&&(_.aimAngle=Math.atan2(Da.z-t.z,Da.x-t.x))):rt.active&&Math.hypot(rt.dx,rt.dy)>.2&&(_.aimAngle=Math.atan2(rt.dy,rt.dx)),Rs){const p=_.dashCd>0;Xt.dashCd!==p&&(Xt.dashCd=p,Rs.classList.toggle("cooldown",p))}_.player.setFacing(Math.cos(_.aimAngle)),_.player.setFlash(_.invuln>0&&Math.floor(_.time*18)%2===0,16731501),r>.1?(_.animTime+=n*11,_.fireCd<=.05&&_.player.setFrame(1+Math.floor(_.animTime)%2),_.player.setHop(_.animTime,.14)):(_.fireCd<=.05&&_.player.setFrame(0),_.player.setHop(0,0)),_.fireCd>0&&(_.fireCd-=n),(sl||ft.active&&Math.hypot(ft.dx,ft.dy)>.18)&&_.fireCd<=0&&Nf();for(const p of _.pickups)if(!p.taken&&(p.phase+=n*4,p.spr.mesh.position.y=.65+Math.sin(p.phase)*.14,Math.hypot(p.x-t.x,p.z-t.z)<1.55)){if(p.taken=!0,p.spr.group.visible=!1,Ge.sfxPickup(),p.kind==="medkit")_.hp=Math.min(_.maxHp,_.hp+40),tn("🍔 急救汉堡 +40 HP！",1.6);else if(p.kind==="ammo"){for(const h of zt)h.infinite||(_.ammo[h.id]=Math.min(h.maxAmmo,(_.ammo[h.id]||0)+Math.ceil(h.ammoPickup*.55)));tn("📦 全武器弹药补给！",1.6),Hr()}else if(p.kind==="key_gold")_.keys.gold=!0,tn("🔑 获得金钥匙！可开启金色大门！",2.4);else if(p.kind==="key_cyan")_.keys.cyan=!0,tn("🔑 获得青钥匙！可开启青色大门！",2.4);else if(p.kind==="weapon_box"&&p.weaponId){const h=Rg[p.weaponId];if(h){_.ammo[h.id]=Math.min(h.maxAmmo,(_.ammo[h.id]||0)+h.ammoPickup);const x=zt.findIndex(g=>g.id===h.id);x>=0&&Nn(x),tn(`${h.icon} 拾取 ${h.name}！`,2.2)}}}for(const p of _.hostages){if(p.saved||p.dead)continue;p.animPhase+=n*7,p.spr.setFrame(Math.floor(p.animPhase)%2),p.spr.setHop(p.animPhase,.08),p.badge.position.y=2.3+Math.sin(p.animPhase*1.3)*.14,p.threatened=!1;const h=p.spr.group.position;Math.hypot(h.x-t.x,h.z-t.z)<2&&(p.saved=!0,_.savedCount++,_.score+=p.bonus,_.worldGroup.remove(p.spr.group),p.spr.dispose(),Ge.sfxRescue(),Dt(h.x,1,h.z,3800852,16,8),tn(`🎉 救出 ${p.name}！+${p.bonus}分 (${_.savedCount}/${_.hostages.length})`,2.2),Do())}if(_.portalObj.setActive(_.portalOpen,_.time),_.portalOpen&&Math.hypot(t.x-_.portalPos.x,t.z-_.portalPos.z)<2.6){if(_.stageIdx<Fn.length-1){_.mode="stageclear",Ge.sfxPortalOpen();const p=Fn[_.stageIdx+1];Cs(`▶▶ FAST FORWARD · VHS-0${_.stageIdx+1} CLEAR!`,`本盘录像带救出 <b>${_.savedCount}/${_.hostages.length}</b> 位邻居！<br/>累计得分：<b>${_.score}</b><br/>下一盘录像带：<b>${p.title}</b>`,[{label:"▶▶ LOAD NEXT TAPE · 播放下一关",primary:!0,onClick:()=>ls(_.stageIdx+1)}],"FFWD >>")}else _.mode="victory",Ge.sfxPortalOpen(),Cs("★ ALL 5 TAPES CLEARED! ★",`你一路从鬼影郊区杀穿51区外星母舰，拯救了整条街区的邻居！<br/>最终高分：<b>${_.score}</b><br/><b>THANK YOU FOR RENTING!</b>`,[{label:"◀◀ REWIND CAMPAIGN · 再刷一遍",primary:!0,onClick:()=>Xr(0,!0)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:Wr}],"END OF TAPE");return}_.waveTimer-=n;const c=_.enemies.filter(p=>!p.dead).length;if(_.waveTimer<=0&&c<e.maxActiveEnemies){_.waveTimer=e.waveInterval;for(let p=0;p<3;p++){const h=e.roster[Math.floor(Math.random()*e.roster.length)],x=Math.random()*Math.PI*2,g=18+Math.random()*14,m=Math.max(-tt+3,Math.min(tt-3,t.x+Math.cos(x)*g)),E=Math.max(-tt+3,Math.min(tt-3,t.z+Math.sin(x)*g));Gi(m,E,1)||Xi(h,m,E)}}for(let p=_.enemies.length-1;p>=0;p--){const h=_.enemies[p];if(h.dead){_.enemies.splice(p,1);continue}const x=h.spr.group.position;if(h.flash>0&&(h.flash-=n),h.spr.setFlash(h.flash>0,16777215),h.burn>0&&(h.burn-=n,h.burnTick-=n,h.burnTick<=0&&(h.burnTick=.45,Yi(h,8),Dt(x.x,1,x.z,16739584,3,4),h.dead)))continue;let g=t.x,m=t.z,E=null;const w=Math.hypot(t.x-x.x,t.z-x.z);if(!h.def.boss&&w>9.5)for(const b of _.hostages){if(b.saved||b.dead)continue;const v=b.spr.group.position;if(Math.hypot(v.x-x.x,v.z-x.z)<8.5){g=v.x,m=v.z,E=b,b.threatened=!0;break}}const S=g-x.x,I=m-x.z,C=Math.hypot(S,I)||1,A=S/C,L=I/C;if(h.stun>0)h.stun-=n;else{let b=h.def.speed;if(h.specialCd-=n,h.def.ai==="lunge"||h.def.ai==="leaper"||h.def.ai==="charger")h.specialCd<=0&&C<14&&(h.vx+=A*13,h.vz+=L*13,h.specialCd=2.4);else if(h.def.ai==="chainsaw")h.specialCd<=0&&C<15&&(h.vx+=A*14,h.vz+=L*14,h.specialCd=3),Lo(x.x,x.z,1.4);else if(h.def.ai==="teleport"&&h.specialCd<=0&&C<20){Dt(x.x,1,x.z,9647082,10,6);const v=Math.random()*Math.PI*2;x.x=Math.max(-tt+3,Math.min(tt-3,t.x+Math.cos(v)*9)),x.z=Math.max(-tt+3,Math.min(tt-3,t.z+Math.sin(v)*9)),Dt(x.x,1,x.z,16711765,10,6),h.specialCd=4.2}else h.def.ai==="stomp"&&h.specialCd<=0&&C<9&&(Pr(x.x,x.z,5.2,6660877,.35),w<5.2&&Na(h.def.dmg),h.specialCd=3.4);if(h.def.ai==="strafe"||h.def.ai==="flank"?(x.x+=(A*.5-L*.85)*b*n,x.z+=(L*.5+A*.85)*b*n):h.def.ai!=="turret"&&(x.x+=A*b*n,x.z+=L*b*n),h.def.projCol&&C<22&&(h.fireCd-=n,h.fireCd<=0)){h.fireCd=h.def.fireRate||2,h.spr.setFrame(2);const v=Math.atan2(t.z-x.z,t.x-x.x),P=h.def.boss?8:h.def.burst||(h.def.ai==="twinbeam"?2:1);for(let O=0;O<P;O++){const k=h.def.boss?v+O/P*Math.PI*2:v+(P>1?(O/(P-1)-.5)*.42:0),Y=Ln(h.def.projCol,.38,.38,.38);Y.position.set(x.x,.9,x.z),_.enemyProjectiles.push({mesh:Y,vx:Math.cos(k)*(h.def.boss?12:13.5),vz:Math.sin(k)*(h.def.boss?12:13.5),dmg:h.def.dmg,homing:h.def.ai==="homing",life:2.8})}}}if(x.x+=h.vx*n,x.z+=h.vz*n,h.vx*=Math.pow(.05,n),h.vz*=Math.pow(.05,n),zc(x,h.def.size*.36,!!h.def.flying),h.animPhase+=n*(5+h.def.speed*.9),w<38?(h.spr.setFacing(A),h.spr.setFrame(Math.floor(h.animPhase)%2),h.spr.setHop(h.animPhase,h.def.flying?.22:.1),h.spr.group.visible===!1&&(h.spr.group.visible=!0)):w>46&&h.spr.group.visible&&(h.spr.group.visible=!1),w<h.def.size*.45+.55&&(Na(h.def.dmg),h.def.ai==="mummy"&&(_.slowTimer=1.6)),E&&C<1.35&&(E.hp-=h.def.dmg*n*1.1,E.hp<=0)){E.dead=!0,_.lostCount++;const b=E.spr.group.position;Dt(b.x,.9,b.z,16722517,14,7),_.worldGroup.remove(E.spr.group),E.spr.dispose(),tn(`😱 ${E.name} 被怪物吃掉了！`,2.4),Do()}}for(let p=_.projectiles.length-1;p>=0;p--){const h=_.projectiles[p];h.life-=n;const x=h.mesh.position;if(h.kind==="lob"){h.vy-=30*n,x.x+=h.vx*n,x.z+=h.vz*n,x.y=Math.max(.2,x.y+h.vy*n),h.mesh.rotation.x+=12*n,(h.life<=0||x.y<=.25)&&(e_(x.x,x.z,h.w),_.worldGroup.remove(h.mesh),_.projectiles.splice(p,1));continue}if(h.kind==="boomerang"){if(h.mesh.rotation.y+=18*n,h.life<h.maxLife*.52&&(h.returning=!0),h.returning){const I=t.x-x.x,C=t.z-x.z,A=Math.hypot(I,C)||1;h.vx=I/A*h.w.speed*1.15,h.vz=C/A*h.w.speed*1.15,A<1.3&&(h.life=0)}}else(h.kind==="ricochet"||h.kind==="blade")&&(h.mesh.rotation.y+=16*n);const g=x.x+h.vx*n,m=x.z+h.vz*n,E=Gi(g,m,h.kind==="blade"?.65:.22);if(E){if(h.kind==="blade"&&E.destructible)Lo(g,m,1.8);else if(h.kind==="ricochet"&&h.bounces>0)h.bounces--,Gi(g,x.z,.22)?h.vx=-h.vx:h.vz=-h.vz,Dt(x.x,.8,x.z,3800852,5,5);else if(h.kind!=="boomerang"){Dt(x.x,.8,x.z,16777215,4,4),_.worldGroup.remove(h.mesh),_.projectiles.splice(p,1);continue}}else x.x=g,x.z=m;let w=h.life<=0;const S=h.kind==="blade"?1.25:.65;for(const I of _.enemies){if(I.dead||h.hitSet.has(I))continue;const C=I.spr.group.position;if(Math.hypot(C.x-x.x,C.z-x.z)<I.def.size*.45+S){h.hitSet.add(I);const A=Math.hypot(h.vx,h.vz)||1;if(Yi(I,h.w.damage,h.vx/A*(h.w.knockback||4),h.vz/A*(h.w.knockback||4),h.w.stun||0,h.w.burnDamage||0),Dt(x.x,.9,x.z,parseInt(h.w.color.slice(1),16),5,6),h.kind!=="boomerang"&&h.kind!=="blade"){w=!0;break}}}w&&(_.worldGroup.remove(h.mesh),_.projectiles.splice(p,1))}for(let p=_.enemyProjectiles.length-1;p>=0;p--){const h=_.enemyProjectiles[p];h.life-=n;const x=h.mesh.position;if(h.homing){const g=t.x-x.x,m=t.z-x.z,E=Math.hypot(g,m)||1;h.vx+=g/E*14*n,h.vz+=m/E*14*n;const w=Math.hypot(h.vx,h.vz);w>11&&(h.vx=h.vx/w*11,h.vz=h.vz/w*11)}if(x.x+=h.vx*n,x.z+=h.vz*n,h.life<=0||Gi(x.x,x.z,.2)){_.worldGroup.remove(h.mesh),_.enemyProjectiles.splice(p,1);continue}Math.hypot(x.x-t.x,x.z-t.z)<.9&&(Na(h.dmg),_.worldGroup.remove(h.mesh),_.enemyProjectiles.splice(p,1))}for(let p=_.particles.length-1;p>=0;p--){const h=_.particles[p];h.life-=n,h.vy-=18*n,h.x+=h.vx*n,h.y=Math.max(.1,h.y+h.vy*n),h.z+=h.vz*n,h.scale=Math.max(.01,h.life/h.maxLife),h.life<=0&&_.particles.splice(p,1)}Jx();for(let p=_.vfx.length-1;p>=0;p--){const h=_.vfx[p];h.life-=n;const x=1-Math.max(0,h.life/h.maxLife);h.kind==="ring"?(h.mesh.scale.setScalar(.5+x*h.maxRadius),h.mesh.material.opacity=(1-x)*.85):h.mesh.material.opacity=(1-x)*.45,h.life<=0&&(_.worldGroup.remove(h.mesh),_.vfx.splice(p,1))}for(const p of _.waterMeshes)p.position.y=.04+Math.sin(_.time*2.8)*.03;const f=Math.min(t.z+Ct.lookShiftZ,tt-12),u=t.x,d=f-Ct.lookShiftZ+Ct.zOffset;Lt.position.x+=(u-Lt.position.x)*Math.min(1,n*8),Lt.position.z+=(d-Lt.position.z)*Math.min(1,n*8),Lt.position.y+=(Ct.height-Lt.position.y)*Math.min(1,n*8),_.shake>0&&(_.shake=Math.max(0,_.shake-n*2.4),Lt.position.x+=(Math.random()-.5)*_.shake*1.4,Lt.position.z+=(Math.random()-.5)*_.shake*1.4),Lt.lookAt(t.x,.5,f),ol(),Ua+=n,Ua>=.07&&(Ua=0,t_())}function Na(n){if(_.invuln>0||_.mode!=="playing")return;_.hp=Math.max(0,_.hp-n),_.invuln=.85,_.shake=Math.max(_.shake,.35),Ge.sfxHurt(),yi();const e=_.player.group.position;Dt(e.x,.9,e.z,16722517,10,7),_.hp<=0&&(_.mode="gameover",Cs("■ STOP — TAPE EATEN",`磁带被僵尸咬断了！最终得分：<b>${_.score}</b><br/><b>BE KIND, PLEASE REWIND</b>`,[{label:"◀◀ REWIND & RETRY · 倒带重来",primary:!0,onClick:()=>ls(_.stageIdx)},{label:"⏏ EJECT · 返回录像带货架",primary:!1,onClick:Wr}],"STOP ■"))}function Bf(n){requestAnimationFrame(Bf);const e=Math.min(.05,(n-Gc)/1e3);Gc=n,n_(e),Dx(),Vt.render(En,Lt)}window.addEventListener("resize",zr);typeof ResizeObserver<"u"&&new ResizeObserver(()=>zr()).observe(es);zr();Af();qx();If();_.mode="title";kr.style.display="none";Ns.style.display="flex";Gr();el().then(()=>{_.mode==="title"&&!_.player&&(ls(0),_.mode="title",kr.style.display="none",nl.style.display="none",Ns.style.display="flex")});requestAnimationFrame(Bf);window.__GAME__={__batch:()=>_.batchStats,__perf:()=>({calls:Vt.info.render.calls,triangles:Vt.info.render.triangles,geometries:Vt.info.memory.geometries,textures:Vt.info.memory.textures,programs:Vt.info.programs.length,dpr:Vt.getPixelRatio(),lights:(()=>{let n=0,e=0;return En.traverse(t=>{t.isPointLight&&n++,t.isDirectionalLight&&e++}),{point:n,dir:e}})(),objects:(()=>{let n=0,e=0;return En.traverse(t=>{n++,t.isMesh&&e++}),{n,meshes:e}})()}),startStage:n=>Xr(n,!1),nextBgm:()=>Bs(),getBgm:()=>Ge.getCurrentTrack(),pause:()=>Vr(),selectWeapon:n=>Nn(n),fireOnce:()=>{_.fireCd=0,Nf()},rescueAllHostages:()=>{for(const n of _.hostages)!n.saved&&!n.dead&&(n.saved=!0,_.savedCount++,_.score+=n.bonus,_.worldGroup.remove(n.spr.group));Do(),ol()},getStickState:()=>({move:{active:rt.active,dx:rt.dx,dy:rt.dy},aim:{active:ft.active,dx:ft.dx,dy:ft.dy},playerPos:_.player?{x:_.player.group.position.x,z:_.player.group.position.z}:null,projectiles:_.projectiles.length,fireCount:_.fireCount,portrait:Ct.portrait,stageSize:ts()}),getState:()=>({mode:_.mode,stageIdx:_.stageIdx,weaponId:zt[_.weaponIdx].id,enemyCount:_.enemies.filter(n=>!n.dead).length,savedCount:_.savedCount,totalHostages:_.hostages.length,portalOpen:_.portalOpen,score:_.score,hp:_.hp,enemyTypesTotal:Object.keys(Sf).length,hostageTypesTotal:wo.length,weaponTypesTotal:zt.length,levelCount:Fn.length})};
