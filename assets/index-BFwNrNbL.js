(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Aa="174",Af=0,al=1,Rf=2,Ra=1,Cf=2,Ln=3,Fn=0,Yt=1,an=2,Zn=0,Oi=1,Co=2,ll=3,cl=4,Pf=5,fi=100,Lf=101,If=102,Df=103,Uf=104,Nf=200,Bf=201,Ff=202,zf=203,Po=204,Lo=205,Of=206,kf=207,Gf=208,Hf=209,Vf=210,Wf=211,Xf=212,Yf=213,qf=214,Io=0,Do=1,Uo=2,Xi=3,No=4,Bo=5,Fo=6,zo=7,Er=0,jf=1,Zf=2,$n=0,$f=1,Kf=2,Jf=3,wc=4,Qf=5,eu=6,tu=7,Tc=300,Yi=301,qi=302,Oo=303,ko=304,wr=306,di=1e3,Sn=1001,Go=1002,bt=1003,nu=1004,Ns=1005,yn=1006,Gr=1007,hi=1008,zn=1009,Ac=1010,Rc=1011,Ss=1012,Ca=1013,pi=1014,bn=1015,Rs=1016,Pa=1017,La=1018,ji=1020,Cc=35902,Pc=1021,Lc=1022,gn=1023,Ic=1024,Dc=1025,ki=1026,Zi=1027,Ia=1028,Da=1029,Uc=1030,Ua=1031,Na=1033,lr=33776,cr=33777,fr=33778,ur=33779,Ho=35840,Vo=35841,Wo=35842,Xo=35843,Yo=36196,qo=37492,jo=37496,Zo=37808,$o=37809,Ko=37810,Jo=37811,Qo=37812,ea=37813,ta=37814,na=37815,ia=37816,sa=37817,ra=37818,oa=37819,aa=37820,la=37821,hr=36492,ca=36494,fa=36495,Nc=36283,ua=36284,ha=36285,da=36286,iu=3200,su=3201,Ba=0,ru=1,jn="",wt="srgb",$i="srgb-linear",mr="linear",rt="srgb",Si=7680,fl=519,ou=512,au=513,lu=514,Bc=515,cu=516,fu=517,uu=518,hu=519,ul=35044,du=35048,hl="300 es",Dn=2e3,gr=2001;class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const vs=Math.PI/180,ys=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Fa(n,e){return(n%e+e)%e}function pu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mu(n,e,t){return n!==e?(t-n)/(e-n):0}function Ms(n,e,t){return(1-t)*n+t*e}function gu(n,e,t,i){return Ms(n,e,1-Math.exp(-t*i))}function xu(n,e=1){return e-Math.abs(Fa(n,e*2)-e)}function _u(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Su(n,e){return n+Math.random()*(e-n)}function yu(n){return n*(.5-Math.random())}function bu(n){n!==void 0&&(dl=n);let e=dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eu(n){return n*vs}function wu(n){return n*ys}function Tu(n){return(n&n-1)===0&&n!==0}function Au(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ru(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cu(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),p=o((e-i)/2),d=r((i-e)/2),h=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*h,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*h,a*c);break;case"ZYZ":n.set(l*h,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const pa={DEG2RAD:vs,RAD2DEG:ys,generateUUID:ts,clamp:He,euclideanModulo:Fa,mapLinear:pu,inverseLerp:mu,lerp:Ms,damp:gu,pingpong:xu,smoothstep:_u,smootherstep:vu,randInt:Mu,randFloat:Su,randFloatSpread:yu,seededRandom:bu,degToRad:Eu,radToDeg:wu,isPowerOfTwo:Tu,ceilPowerOfTwo:Au,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:Cu,normalize:Gt,denormalize:Bi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,i,s,r,o,a,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],d=i[5],h=i[8],x=s[0],g=s[3],m=s[6],E=s[1],w=s[4],S=s[7],L=s[2],C=s[5],A=s[8];return r[0]=o*x+a*E+l*L,r[3]=o*g+a*w+l*C,r[6]=o*m+a*S+l*A,r[1]=c*x+u*E+f*L,r[4]=c*g+u*w+f*C,r[7]=c*m+u*S+f*A,r[2]=p*x+d*E+h*L,r[5]=p*g+d*w+h*C,r[8]=p*m+d*S+h*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*r,d=c*r-o*l,h=t*f+i*p+s*d;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/h;return e[0]=f*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=p*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new Be;function Fc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pu(){const n=bs("canvas");return n.style.display="block",n}const pl={};function li(n){n in pl||(pl[n]=!0,console.warn(n))}function Lu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Iu(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Du(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ml=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){const n={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$i]:{primaries:e,whitePoint:i,transfer:mr,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}const Qe=Uu();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yi;class Nu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=bs("canvas")),yi.width=e.width,yi.height=e.height;const i=yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=yi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=bs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bn(t[i]/255)*255):t[i]=Bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bu=0;class za{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vr(s[o].image)):r.push(Vr(s[o]))}else r=Vr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Vr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fu=0;class Ut extends es{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Sn,s=Sn,r=yn,o=hi,a=gn,l=zn,c=Ut.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ts(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Tc;Ut.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],h=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(h+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(d+1)/2,L=(m+1)/2,C=(u+p)/4,A=(f+x)/4,I=(h+g)/4;return w>S&&w>L?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=C/i,r=A/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=I/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=A/r,s=I/r),this.set(i,s,r,t),this}let E=Math.sqrt((g-h)*(g-h)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(E)<.001&&(E=1),this.x=(g-h)/E,this.y=(f-x)/E,this.z=(p-u)/E,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zu extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ut(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new za(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends zu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zc extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ou extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const p=r[o+0],d=r[o+1],h=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=h,e[t+3]=x;return}if(f!==x||l!==p||c!==d||u!==h){let g=1-a;const m=l*p+c*d+u*h+f*x,E=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const L=Math.sqrt(w),C=Math.atan2(L,m*E);g=Math.sin(g*C)/L,a=Math.sin(a*C)/L}const S=a*E;if(l=l*g+p*S,c=c*g+d*S,u=u*g+h*S,f=f*g+x*S,g===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=L,c*=L,u*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],p=r[o+1],d=r[o+2],h=r[o+3];return e[t]=a*h+u*f+l*d-c*p,e[t+1]=l*h+u*p+c*f-a*d,e[t+2]=c*h+u*d+a*p-l*f,e[t+3]=u*h-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),p=l(i/2),d=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*h,this._y=c*d*f-p*u*h,this._z=c*u*h+p*d*f,this._w=c*u*f-p*d*h;break;case"YXZ":this._x=p*u*f+c*d*h,this._y=c*d*f-p*u*h,this._z=c*u*h-p*d*f,this._w=c*u*f+p*d*h;break;case"ZXY":this._x=p*u*f-c*d*h,this._y=c*d*f+p*u*h,this._z=c*u*h+p*d*f,this._w=c*u*f-p*d*h;break;case"ZYX":this._x=p*u*f-c*d*h,this._y=c*d*f+p*u*h,this._z=c*u*h-p*d*f,this._w=c*u*f+p*d*h;break;case"YZX":this._x=p*u*f+c*d*h,this._y=c*d*f+p*u*h,this._z=c*u*h-p*d*f,this._w=c*u*f-p*d*h;break;case"XZY":this._x=p*u*f-c*d*h,this._y=c*d*f-p*u*h,this._z=c*u*h+p*d*f,this._w=c*u*f+p*d*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=i+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wr.copy(this).projectOnVector(e),this.sub(Wr)}reflect(e){return this.sub(Wr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new F,xl=new Cs;class vi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Fs.subVectors(this.max,ls),bi.subVectors(e.a,ls),Ei.subVectors(e.b,ls),wi.subVectors(e.c,ls),On.subVectors(Ei,bi),kn.subVectors(wi,Ei),ni.subVectors(bi,wi);let t=[0,-On.z,On.y,0,-kn.z,kn.y,0,-ni.z,ni.y,On.z,0,-On.x,kn.z,0,-kn.x,ni.z,0,-ni.x,-On.y,On.x,0,-kn.y,kn.x,0,-ni.y,ni.x,0];return!Xr(t,bi,Ei,wi,Fs)||(t=[1,0,0,0,1,0,0,0,1],!Xr(t,bi,Ei,wi,Fs))?!1:(zs.crossVectors(On,kn),t=[zs.x,zs.y,zs.z],Xr(t,bi,Ei,wi,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new F,new F,new F,new F,new F,new F,new F,new F],fn=new F,Bs=new vi,bi=new F,Ei=new F,wi=new F,On=new F,kn=new F,ni=new F,ls=new F,Fs=new F,zs=new F,ii=new F;function Xr(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ii.fromArray(n,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),u=i.dot(ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ku=new vi,cs=new F,Yr=new F;class Ps{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ku.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Yr)),this.expandByPoint(cs.copy(e.center).sub(Yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new F,qr=new F,Os=new F,Gn=new F,jr=new F,ks=new F,Zr=new F;class Oc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qr.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(qr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Os),a=Gn.dot(this.direction),l=-Gn.dot(Os),c=Gn.lengthSq(),u=Math.abs(1-o*o);let f,p,d,h;if(u>0)if(f=o*l-a,p=o*a-l,h=r*u,f>=0)if(p>=-h)if(p<=h){const x=1/u;f*=x,p*=x,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-h?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=h?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qr).addScaledVector(Os,p),d}intersectSphere(e,t){An.subVectors(e.center,this.origin);const i=An.dot(this.direction),s=An.dot(An)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,i,s,r){jr.subVectors(t,e),ks.subVectors(i,e),Zr.crossVectors(jr,ks);let o=this.direction.dot(Zr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=a*this.direction.dot(ks.crossVectors(Gn,ks));if(l<0)return null;const c=a*this.direction.dot(jr.cross(Gn));if(c<0||l+c>o)return null;const u=-a*Gn.dot(Zr);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,s,r,o,a,l,c,u,f,p,d,h,x,g){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,p,d,h,x,g)}set(e,t,i,s,r,o,a,l,c,u,f,p,d,h,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=p,m[3]=d,m[7]=h,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=o*u,d=o*f,h=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+h*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=h+d*c,t[10]=o*l}else if(e.order==="YXZ"){const p=l*u,d=l*f,h=c*u,x=c*f;t[0]=p+x*a,t[4]=h*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-h,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){const p=l*u,d=l*f,h=c*u,x=c*f;t[0]=p-x*a,t[4]=-o*f,t[8]=h+d*a,t[1]=d+h*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const p=o*u,d=o*f,h=a*u,x=a*f;t[0]=l*u,t[4]=h*c-d,t[8]=p*c+x,t[1]=l*f,t[5]=x*c+p,t[9]=d*c-h,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,d=o*c,h=a*l,x=a*c;t[0]=l*u,t[4]=x-p*f,t[8]=h*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+h,t[10]=p-x*f}else if(e.order==="XZY"){const p=o*l,d=o*c,h=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+x,t[5]=o*u,t[9]=d*f-h,t[2]=h*f-d,t[6]=a*u,t[10]=x*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gu,e,Hu)}lookAt(e,t,i){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Hn.crossVectors(i,$t),Hn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Hn.crossVectors(i,$t)),Hn.normalize(),Gs.crossVectors($t,Hn),s[0]=Hn.x,s[4]=Gs.x,s[8]=$t.x,s[1]=Hn.y,s[5]=Gs.y,s[9]=$t.y,s[2]=Hn.z,s[6]=Gs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],d=i[13],h=i[2],x=i[6],g=i[10],m=i[14],E=i[3],w=i[7],S=i[11],L=i[15],C=s[0],A=s[4],I=s[8],b=s[12],_=s[1],P=s[5],z=s[9],k=s[13],Y=s[2],Z=s[6],X=s[10],J=s[14],V=s[3],ae=s[7],de=s[11],pe=s[15];return r[0]=o*C+a*_+l*Y+c*V,r[4]=o*A+a*P+l*Z+c*ae,r[8]=o*I+a*z+l*X+c*de,r[12]=o*b+a*k+l*J+c*pe,r[1]=u*C+f*_+p*Y+d*V,r[5]=u*A+f*P+p*Z+d*ae,r[9]=u*I+f*z+p*X+d*de,r[13]=u*b+f*k+p*J+d*pe,r[2]=h*C+x*_+g*Y+m*V,r[6]=h*A+x*P+g*Z+m*ae,r[10]=h*I+x*z+g*X+m*de,r[14]=h*b+x*k+g*J+m*pe,r[3]=E*C+w*_+S*Y+L*V,r[7]=E*A+w*P+S*Z+L*ae,r[11]=E*I+w*z+S*X+L*de,r[15]=E*b+w*k+S*J+L*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],h=e[3],x=e[7],g=e[11],m=e[15];return h*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*d-i*l*d)+x*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*u-r*l*u)+g*(+t*c*f-t*a*d-r*o*f+i*o*d+r*a*u-i*c*u)+m*(-s*a*u-t*l*f+t*a*p+s*o*f-i*o*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],h=e[12],x=e[13],g=e[14],m=e[15],E=f*g*c-x*p*c+x*l*d-a*g*d-f*l*m+a*p*m,w=h*p*c-u*g*c-h*l*d+o*g*d+u*l*m-o*p*m,S=u*x*c-h*f*c+h*a*d-o*x*d-u*a*m+o*f*m,L=h*f*l-u*x*l-h*a*p+o*x*p+u*a*g-o*f*g,C=t*E+i*w+s*S+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=E*A,e[1]=(x*p*r-f*g*r-x*s*d+i*g*d+f*s*m-i*p*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*A,e[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*d-i*l*d)*A,e[4]=w*A,e[5]=(u*g*r-h*p*r+h*s*d-t*g*d-u*s*m+t*p*m)*A,e[6]=(h*l*r-o*g*r-h*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*p*r-u*l*r+u*s*c-t*p*c-o*s*d+t*l*d)*A,e[8]=S*A,e[9]=(h*f*r-u*x*r-h*i*d+t*x*d+u*i*m-t*f*m)*A,e[10]=(o*x*r-h*a*r+h*i*c-t*x*c-o*i*m+t*a*m)*A,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*d-t*a*d)*A,e[12]=L*A,e[13]=(u*x*s-h*f*s+h*i*p-t*x*p-u*i*g+t*f*g)*A,e[14]=(h*a*s-o*x*s-h*i*l+t*x*l+o*i*g-t*a*g)*A,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*p+t*a*p)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,h=r*f,x=o*u,g=o*f,m=a*f,E=l*c,w=l*u,S=l*f,L=i.x,C=i.y,A=i.z;return s[0]=(1-(x+m))*L,s[1]=(d+S)*L,s[2]=(h-w)*L,s[3]=0,s[4]=(d-S)*C,s[5]=(1-(p+m))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(h+w)*A,s[9]=(g-E)*A,s[10]=(1-(p+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);const c=1/r,u=1/o,f=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,t.setFromRotationMatrix(un),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Dn){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let d,h;if(a===Dn)d=-(o+r)/(o-r),h=-2*o*r/(o-r);else if(a===gr)d=-o/(o-r),h=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Dn){const l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(o-r),p=(t+e)*c,d=(i+s)*u;let h,x;if(a===Dn)h=(o+r)*f,x=-2*f;else if(a===gr)h=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ti=new F,un=new ot,Gu=new F(0,0,0),Hu=new F(1,1,1),Hn=new F,Gs=new F,$t=new F,_l=new ot,vl=new Cs;class xn{constructor(e=0,t=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _l.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_l,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vl.setFromEuler(this),this.setFromQuaternion(vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Oa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vu=0;const Ml=new F,Ai=new Cs,Rn=new ot,Hs=new F,fs=new F,Wu=new F,Xu=new Cs,Sl=new F(1,0,0),yl=new F(0,1,0),bl=new F(0,0,1),El={type:"added"},Yu={type:"removed"},Ri={type:"childadded",child:null},$r={type:"childremoved",child:null};class Et extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new F,t=new xn,i=new Cs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Be}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hs.copy(e):Hs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(fs,Hs,this.up):Rn.lookAt(Hs,fs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yu),$r.child=e,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),h=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new F,Cn=new F,Kr=new F,Pn=new F,Ci=new F,Pi=new F,wl=new F,Jr=new F,Qr=new F,eo=new F,to=new _t,no=new _t,io=new _t;class mn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hn.subVectors(s,t),Cn.subVectors(i,t),Kr.subVectors(e,t);const o=hn.dot(hn),a=hn.dot(Cn),l=hn.dot(Kr),c=Cn.dot(Cn),u=Cn.dot(Kr),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(c*l-a*u)*p,h=(o*u-a*l)*p;return r.set(1-d-h,h,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(o,Pn.y),l.addScaledVector(a,Pn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,i),io.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(to,r.x),o.addScaledVector(no,r.y),o.addScaledVector(io,r.z),o}static isFrontFacing(e,t,i,s){return hn.subVectors(i,t),Cn.subVectors(e,t),hn.cross(Cn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),hn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ci.subVectors(s,i),Pi.subVectors(r,i),Jr.subVectors(e,i);const l=Ci.dot(Jr),c=Pi.dot(Jr);if(l<=0&&c<=0)return t.copy(i);Qr.subVectors(e,s);const u=Ci.dot(Qr),f=Pi.dot(Qr);if(u>=0&&f<=u)return t.copy(s);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ci,o);eo.subVectors(e,r);const d=Ci.dot(eo),h=Pi.dot(eo);if(h>=0&&d<=h)return t.copy(r);const x=d*c-l*h;if(x<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Pi,a);const g=u*h-d*f;if(g<=0&&f-u>=0&&d-h>=0)return wl.subVectors(r,s),a=(f-u)/(f-u+(d-h)),t.copy(s).addScaledVector(wl,a);const m=1/(g+x+p);return o=x*m,a=p*m,t.copy(i).addScaledVector(Ci,o).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function so(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Fa(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=so(o,r,e+1/3),this.g=so(o,r,e),this.b=so(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const i=kc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Qe.fromWorkingColorSpace(zt.copy(this),e),Math.round(He(zt.r*255,0,255))*65536+Math.round(He(zt.g*255,0,255))*256+Math.round(He(zt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=wt){Qe.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Vs);const i=Ms(Vn.h,Vs.h,t),s=Ms(Vn.s,Vs.s,t),r=Ms(Vn.l,Vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new ke;ke.NAMES=kc;let qu=0;class ns extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Oi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Po&&(i.blendSrc=this.blendSrc),this.blendDst!==Lo&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vt extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new F,Ws=new Ge;let ju=0;class qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ju++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ul,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}}class Gc extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hc extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zu=0;const rn=new ot,ro=new Et,Li=new F,Kt=new vi,us=new vi,Rt=new F;class jt extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Hc:Gc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(Kt.min,us.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,us.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(us.min),Kt.expandByPoint(us.max))}Kt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rt.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(e,c),Rt.add(Li)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;const c=new F,u=new F,f=new F,p=new Ge,d=new Ge,h=new Ge,x=new F,g=new F;function m(I,b,_){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,_),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),h.fromBufferAttribute(r,_),u.sub(c),f.sub(c),d.sub(p),h.sub(p);const P=1/(d.x*h.y-h.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(h.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-h.x).multiplyScalar(P),a[I].add(x),a[b].add(x),a[_].add(x),l[I].add(g),l[b].add(g),l[_].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,b=E.length;I<b;++I){const _=E[I],P=_.start,z=_.count;for(let k=P,Y=P+z;k<Y;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const w=new F,S=new F,L=new F,C=new F;function A(I){L.fromBufferAttribute(s,I),C.copy(L);const b=a[I];w.copy(b),w.sub(L.multiplyScalar(L.dot(b))).normalize(),S.crossVectors(C,b);const P=S.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,P)}for(let I=0,b=E.length;I<b;++I){const _=E[I],P=_.start,z=_.count;for(let k=P,Y=P+z;k<Y;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let p=0,d=e.count;p<d;p+=3){const h=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u);let d=0,h=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)p[h++]=c[d++]}return new qt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const p=c[u],d=e(p,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new ot,si=new Oc,Xs=new Ps,Al=new F,Ys=new F,qs=new F,js=new F,oo=new F,Zs=new F,Rl=new F,$s=new F;class be extends Et{constructor(e=new jt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(oo.fromBufferAttribute(f,e),o?Zs.addScaledVector(oo,u):Zs.addScaledVector(oo.sub(t),u))}t.add(Zs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(Xs.containsPoint(si.origin)===!1&&(si.intersectSphere(Xs,Al)===null||si.origin.distanceToSquared(Al)>(e.far-e.near)**2))&&(Tl.copy(r).invert(),si.copy(e.ray).applyMatrix4(Tl),!(i.boundingBox!==null&&si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,x=p.length;h<x;h++){const g=p[h],m=o[g.materialIndex],E=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=E,L=w;S<L;S+=3){const C=a.getX(S),A=a.getX(S+1),I=a.getX(S+2);s=Ks(this,m,e,i,c,u,f,C,A,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const h=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=h,m=x;g<m;g+=3){const E=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=Ks(this,o,e,i,c,u,f,E,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,x=p.length;h<x;h++){const g=p[h],m=o[g.materialIndex],E=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=E,L=w;S<L;S+=3){const C=S,A=S+1,I=S+2;s=Ks(this,m,e,i,c,u,f,C,A,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const h=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=h,m=x;g<m;g+=3){const E=g,w=g+1,S=g+2;s=Ks(this,o,e,i,c,u,f,E,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function $u(n,e,t,i,s,r,o,a){let l;if(e.side===Yt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Fn,a),l===null)return null;$s.copy(a),$s.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo($s);return c<t.near||c>t.far?null:{distance:c,point:$s.clone(),object:n}}function Ks(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ys),n.getVertexPosition(l,qs),n.getVertexPosition(c,js);const u=$u(n,e,t,i,Ys,qs,js,Rl);if(u){const f=new F;mn.getBarycoord(Rl,Ys,qs,js,f),s&&(u.uv=mn.getInterpolatedAttribute(s,a,l,c,f,new Ge)),r&&(u.uv1=mn.getInterpolatedAttribute(r,a,l,c,f,new Ge)),o&&(u.normal=mn.getInterpolatedAttribute(o,a,l,c,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new F,materialIndex:0};mn.getNormal(Ys,qs,js,p.normal),u.face=p,u.barycoord=f}return u}class lt extends jt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let p=0,d=0;h("z","y","x",-1,-1,i,t,e,o,r,0),h("z","y","x",1,-1,i,t,-e,o,r,1),h("x","z","y",1,1,e,i,t,s,o,2),h("x","z","y",1,-1,e,i,-t,s,o,3),h("x","y","z",1,-1,e,t,i,s,r,4),h("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function h(x,g,m,E,w,S,L,C,A,I,b){const _=S/A,P=L/I,z=S/2,k=L/2,Y=C/2,Z=A+1,X=I+1;let J=0,V=0;const ae=new F;for(let de=0;de<X;de++){const pe=de*P-k;for(let Ne=0;Ne<Z;Ne++){const Ze=Ne*_-z;ae[x]=Ze*E,ae[g]=pe*w,ae[m]=Y,c.push(ae.x,ae.y,ae.z),ae[x]=0,ae[g]=0,ae[m]=C>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Ne/A),f.push(1-de/I),J+=1}}for(let de=0;de<I;de++)for(let pe=0;pe<A;pe++){const Ne=p+pe+Z*de,Ze=p+pe+Z*(de+1),q=p+(pe+1)+Z*(de+1),ie=p+(pe+1)+Z*de;l.push(Ne,Ze,ie),l.push(Ze,q,ie),V+=6}a.addGroup(d,V,b),d+=V,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ht(n){const e={};for(let t=0;t<n.length;t++){const i=Ki(n[t]);for(const s in i)e[s]=i[s]}return e}function Ku(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Ju={clone:Ki,merge:Ht};var Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Wc extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new F,Cl=new Ge,Pl=new Ge;class on extends Wc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ii=-90,Di=1;class th extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ii,Di,e,t);s.layers=this.layers,this.add(s);const r=new on(Ii,Di,e,t);r.layers=this.layers,this.add(r);const o=new on(Ii,Di,e,t);o.layers=this.layers,this.add(o);const a=new on(Ii,Di,e,t);a.layers=this.layers,this.add(a);const l=new on(Ii,Di,e,t);l.layers=this.layers,this.add(l);const c=new on(Ii,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}}class Xc extends Ut{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nh extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Zn});r.uniforms.tEquirect.value=t;const o=new be(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=yn),new th(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Xt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ih={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,h=.005;c.inputState.pinching&&p>d+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ih)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ka{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sh extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rh extends Ut{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bt,u=bt,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new ot,Il=new ot,Js=[],Dl=new vi,oh=new ot,hs=new be,ds=new Ps;class Ga extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,oh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),Dl.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Dl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),ds.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),e.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),Il.multiplyMatrices(i,Ui),hs.matrixWorld=Il,hs.raycast(e,Js);for(let o=0,a=Js.length;o<a;o++){const l=Js[o];l.instanceId=r,l.object=this,t.push(l)}Js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rh(new Float32Array(s*this.count),s,this.count,Ia,bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lo=new F,ah=new F,lh=new Be;class Xn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=lo.subVectors(i,t).cross(ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(lo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lh.getNormalMatrix(e),s=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ps,Qs=new F;class Ha{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],d=s[8],h=s[9],x=s[10],g=s[11],m=s[12],E=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,p-c,g-d,S-m).normalize(),i[1].setComponents(l+r,p+c,g+d,S+m).normalize(),i[2].setComponents(l+o,p+u,g+h,S+E).normalize(),i[3].setComponents(l-o,p-u,g-h,S-E).normalize(),i[4].setComponents(l-a,p-f,g-x,S-w).normalize(),t===Dn)i[5].setComponents(l+a,p+f,g+x,S+w).normalize();else if(t===gr)i[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tr extends Ut{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yc extends Ut{constructor(e,t,i,s,r,o,a,l,c,u=ki){if(u!==ki&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ki&&(i=pi),i===void 0&&u===Zi&&(i=ji),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ls extends jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new F,u=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yn extends jt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],d=[];let h=0;const x=[],g=i/2;let m=0;E(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(p,3)),this.setAttribute("uv",new ut(d,2));function E(){const S=new F,L=new F;let C=0;const A=(t-e)/i;for(let I=0;I<=r;I++){const b=[],_=I/r,P=_*(t-e)+e;for(let z=0;z<=s;z++){const k=z/s,Y=k*l+a,Z=Math.sin(Y),X=Math.cos(Y);L.x=P*Z,L.y=-_*i+g,L.z=P*X,f.push(L.x,L.y,L.z),S.set(Z,A,X).normalize(),p.push(S.x,S.y,S.z),d.push(k,1-_),b.push(h++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const _=x[b][I],P=x[b+1][I],z=x[b+1][I+1],k=x[b][I+1];(e>0||b!==0)&&(u.push(_,P,k),C+=3),(t>0||b!==r-1)&&(u.push(P,z,k),C+=3)}c.addGroup(m,C,0),m+=C}function w(S){const L=h,C=new Ge,A=new F;let I=0;const b=S===!0?e:t,_=S===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*_,0),p.push(0,_,0),d.push(.5,.5),h++;const P=h;for(let z=0;z<=s;z++){const Y=z/s*l+a,Z=Math.cos(Y),X=Math.sin(Y);A.x=b*X,A.y=g*_,A.z=b*Z,f.push(A.x,A.y,A.z),p.push(0,_,0),C.x=Z*.5+.5,C.y=X*.5*_+.5,d.push(C.x,C.y),h++}for(let z=0;z<s;z++){const k=L+z,Y=P+z;S===!0?u.push(Y,Y+1,k):u.push(Y+1,Y,k),I+=3}c.addGroup(m,I,S===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Va extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const w=new F,S=new F,L=new F;for(let C=0;C<t.length;C+=3)d(t[C+0],w),d(t[C+1],S),d(t[C+2],L),l(w,S,L,E)}function l(E,w,S,L){const C=L+1,A=[];for(let I=0;I<=C;I++){A[I]=[];const b=E.clone().lerp(S,I/C),_=w.clone().lerp(S,I/C),P=C-I;for(let z=0;z<=P;z++)z===0&&I===C?A[I][z]=b:A[I][z]=b.clone().lerp(_,z/P)}for(let I=0;I<C;I++)for(let b=0;b<2*(C-I)-1;b++){const _=Math.floor(b/2);b%2===0?(p(A[I][_+1]),p(A[I+1][_]),p(A[I][_])):(p(A[I][_+1]),p(A[I+1][_+1]),p(A[I+1][_]))}}function c(E){const w=new F;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(E),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){const E=new F;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];const S=g(E)/2/Math.PI+.5,L=m(E)/Math.PI+.5;o.push(S,1-L)}h(),f()}function f(){for(let E=0;E<o.length;E+=6){const w=o[E+0],S=o[E+2],L=o[E+4],C=Math.max(w,S,L),A=Math.min(w,S,L);C>.9&&A<.1&&(w<.2&&(o[E+0]+=1),S<.2&&(o[E+2]+=1),L<.2&&(o[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function d(E,w){const S=E*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function h(){const E=new F,w=new F,S=new F,L=new F,C=new Ge,A=new Ge,I=new Ge;for(let b=0,_=0;b<r.length;b+=9,_+=6){E.set(r[b+0],r[b+1],r[b+2]),w.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),C.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),I.set(o[_+4],o[_+5]),L.copy(E).add(w).add(S).divideScalar(3);const P=g(L);x(C,_+0,E,P),x(A,_+2,w,P),x(I,_+4,S,P)}}function x(E,w,S,L){L<0&&E.x===1&&(o[w]=E.x-1),S.x===0&&S.z===0&&(o[w]=L/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.vertices,e.indices,e.radius,e.details)}}class xr extends Va{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xr(e.radius,e.detail)}}class Qn extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,p=t/l,d=[],h=[],x=[],g=[];for(let m=0;m<u;m++){const E=m*p-o;for(let w=0;w<c;w++){const S=w*f-r;h.push(S,-E,0),x.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){const w=E+c*m,S=E+c*(m+1),L=E+1+c*(m+1),C=E+1+c*m;d.push(w,S,C),d.push(S,L,C)}this.setIndex(d),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wa extends jt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=e;const p=(t-e)/s,d=new F,h=new Ge;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=r+g/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),h.x=(d.x/t+1)/2,h.y=(d.y/t+1)/2,u.push(h.x,h.y)}f+=p}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const E=m+g,w=E,S=E+i+1,L=E+i+2,C=E+1;a.push(w,S,C),a.push(S,L,C)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _r extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new F,f=new F,p=new F;for(let d=0;d<=i;d++)for(let h=0;h<=s;h++){const x=h/s*r,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(h/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let h=1;h<=s;h++){const x=(s+1)*d+h-1,g=(s+1)*(d-1)+h-1,m=(s+1)*(d-1)+h,E=(s+1)*d+h;o.push(x,g,E),o.push(g,m,E)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ch extends ns{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fh extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uh extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ul={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class hh{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){const d=c[f],h=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return h}return null}}}const dh=new hh;class Xa{constructor(e){this.manager=e!==void 0?e:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";class ph extends Xa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ul.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=bs("img");function l(){u(),Ul.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class mh extends Xa{constructor(e){super(e)}load(e,t,i,s){const r=new Ut,o=new ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class qc extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gh extends qc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const co=new ot,Nl=new F,Bl=new F;class xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nl),Bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bl),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jc extends Wc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _h extends xh{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vh extends qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mh extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Fl=new ot;class Sh{constructor(e,t,i=0,s=1/0){this.ray=new Oc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,i=[]){return ma(e,this,i,t),i.sort(zl),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ma(e[s],this,i,t);return i.sort(zl),i}}function zl(n,e){return n.distance-e.distance}function ma(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)ma(r[o],e,t,!0)}}function Ol(n,e,t,i){const s=yh(i);switch(t){case Pc:return n*e;case Ic:return n*e;case Dc:return n*e*2;case Ia:return n*e/s.components*s.byteLength;case Da:return n*e/s.components*s.byteLength;case Uc:return n*e*2/s.components*s.byteLength;case Ua:return n*e*2/s.components*s.byteLength;case Lc:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case Na:return n*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fr:case ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Xo:return Math.max(n,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(n,8)*Math.max(e,8)/2;case Yo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ea:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ta:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case na:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ia:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hr:case ca:case fa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nc:case ua:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ha:case da:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yh(n){switch(n){case zn:case Ac:return{byteLength:1,components:1};case Ss:case Rc:case Rs:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case pi:case Ca:case bn:return{byteLength:4,components:1};case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zc(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bh(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,h)=>d.start-h.start);let p=0;for(let d=1;d<f.length;d++){const h=f[p],x=f[d];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++p,f[p]=x)}f.length=p+1;for(let d=0,h=f.length;d<h;d++){const x=f[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wh=`#ifdef USE_ALPHAHASH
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
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,Lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ih=`#ifdef USE_BATCHING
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
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fh=`#ifdef USE_IRIDESCENCE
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
#endif`,zh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qh=`#define PI 3.141592653589793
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
} // validated`,jh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zh=`vec3 transformedNormal = objectNormal;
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
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ud=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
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
#endif`,yd=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Ip=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,$p=`#define TOON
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
}`,Kp=`uniform float size;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Eh,alphahash_pars_fragment:wh,alphamap_fragment:Th,alphamap_pars_fragment:Ah,alphatest_fragment:Rh,alphatest_pars_fragment:Ch,aomap_fragment:Ph,aomap_pars_fragment:Lh,batching_pars_vertex:Ih,batching_vertex:Dh,begin_vertex:Uh,beginnormal_vertex:Nh,bsdfs:Bh,iridescence_fragment:Fh,bumpmap_pars_fragment:zh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:kh,clipping_planes_pars_vertex:Gh,clipping_planes_vertex:Hh,color_fragment:Vh,color_pars_fragment:Wh,color_pars_vertex:Xh,color_vertex:Yh,common:qh,cube_uv_reflection_fragment:jh,defaultnormal_vertex:Zh,displacementmap_pars_vertex:$h,displacementmap_vertex:Kh,emissivemap_fragment:Jh,emissivemap_pars_fragment:Qh,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:sd,envmap_pars_vertex:rd,envmap_physical_pars_fragment:gd,envmap_vertex:od,fog_vertex:ad,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:fd,gradientmap_pars_fragment:ud,lightmap_pars_fragment:hd,lights_lambert_fragment:dd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:xd,lights_toon_pars_fragment:_d,lights_phong_fragment:vd,lights_phong_pars_fragment:Md,lights_physical_fragment:Sd,lights_physical_pars_fragment:yd,lights_fragment_begin:bd,lights_fragment_maps:Ed,lights_fragment_end:wd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Id,map_particle_pars_fragment:Dd,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Nd,morphinstance_vertex:Bd,morphcolor_vertex:Fd,morphnormal_vertex:zd,morphtarget_pars_vertex:Od,morphtarget_vertex:kd,normal_fragment_begin:Gd,normal_fragment_maps:Hd,normal_pars_fragment:Vd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:$d,opaque_fragment:Kd,packing:Jd,premultiplied_alpha_fragment:Qd,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:op,shadowmap_vertex:ap,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:fp,skinning_vertex:up,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:xp,transmission_pars_fragment:_p,uv_pars_fragment:vp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:yp,background_vert:bp,background_frag:Ep,backgroundCube_vert:wp,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:Rp,depth_vert:Cp,depth_frag:Pp,distanceRGBA_vert:Lp,distanceRGBA_frag:Ip,equirect_vert:Dp,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Bp,meshbasic_vert:Fp,meshbasic_frag:zp,meshlambert_vert:Op,meshlambert_frag:kp,meshmatcap_vert:Gp,meshmatcap_frag:Hp,meshnormal_vert:Vp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:Yp,meshphysical_vert:qp,meshphysical_frag:jp,meshtoon_vert:Zp,meshtoon_frag:$p,points_vert:Kp,points_frag:Jp,shadow_vert:Qp,shadow_frag:em,sprite_vert:tm,sprite_frag:nm},oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},vn={basic:{uniforms:Ht([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ht([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ht([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ht([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ht([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ht([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ht([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ht([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ht([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ht([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ht([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ht([oe.common,oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ht([oe.lights,oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};vn.physical={uniforms:Ht([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const er={r:0,b:0,g:0},oi=new xn,im=new ot;function sm(n,e,t,i,s,r,o){const a=new ke(0);let l=r===!0?0:1,c,u,f=null,p=0,d=null;function h(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function x(w){let S=!1;const L=h(w);L===null?m(a,l):L&&L.isColor&&(m(L,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){const L=h(S);L&&(L.isCubeTexture||L.mapping===wr)?(u===void 0&&(u=new be(new lt(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ki(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),oi.copy(S.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(oi)),u.material.toneMapped=Qe.getTransfer(L.colorSpace)!==rt,(f!==L||p!==L.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=L,p=L.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new be(new Qn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ki(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(L.colorSpace)!==rt,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=L,p=L.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,S){w.getRGB(er,Vc(n)),i.buffers.color.setClear(er.r,er.g,er.b,S,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:g,dispose:E}}function rm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function a(_,P,z,k,Y){let Z=!1;const X=f(k,z,P);r!==X&&(r=X,c(r.object)),Z=d(_,k,z,Y),Z&&h(_,k,z,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(_,P,z,k),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function f(_,P,z){const k=z.wireframe===!0;let Y=i[_.id];Y===void 0&&(Y={},i[_.id]=Y);let Z=Y[P.id];Z===void 0&&(Z={},Y[P.id]=Z);let X=Z[k];return X===void 0&&(X=p(l()),Z[k]=X),X}function p(_){const P=[],z=[],k=[];for(let Y=0;Y<t;Y++)P[Y]=0,z[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:k,object:_,attributes:{},index:null}}function d(_,P,z,k){const Y=r.attributes,Z=P.attributes;let X=0;const J=z.getAttributes();for(const V in J)if(J[V].location>=0){const de=Y[V];let pe=Z[V];if(pe===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function h(_,P,z,k){const Y={},Z=P.attributes;let X=0;const J=z.getAttributes();for(const V in J)if(J[V].location>=0){let de=Z[V];de===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));const pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),Y[V]=pe,X++}r.attributes=Y,r.attributesNum=X,r.index=k}function x(){const _=r.newAttributes;for(let P=0,z=_.length;P<z;P++)_[P]=0}function g(_){m(_,0)}function m(_,P){const z=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;z[_]=1,k[_]===0&&(n.enableVertexAttribArray(_),k[_]=1),Y[_]!==P&&(n.vertexAttribDivisor(_,P),Y[_]=P)}function E(){const _=r.newAttributes,P=r.enabledAttributes;for(let z=0,k=P.length;z<k;z++)P[z]!==_[z]&&(n.disableVertexAttribArray(z),P[z]=0)}function w(_,P,z,k,Y,Z,X){X===!0?n.vertexAttribIPointer(_,P,z,Y,Z):n.vertexAttribPointer(_,P,z,k,Y,Z)}function S(_,P,z,k){x();const Y=k.attributes,Z=z.getAttributes(),X=P.defaultAttributeValues;for(const J in Z){const V=Z[J];if(V.location>=0){let ae=Y[J];if(ae===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){const de=ae.normalized,pe=ae.itemSize,Ne=e.get(ae);if(Ne===void 0)continue;const Ze=Ne.buffer,q=Ne.type,ie=Ne.bytesPerElement,me=q===n.INT||q===n.UNSIGNED_INT||ae.gpuType===Ca;if(ae.isInterleavedBufferAttribute){const se=ae.data,Re=se.stride,Ve=ae.offset;if(se.isInstancedInterleavedBuffer){for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe,se.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)g(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Pe=0;Pe<V.locationSize;Pe++)w(V.location+Pe,pe/V.locationSize,q,de,Re*ie,(Ve+pe/V.locationSize*Pe)*ie,me)}else{if(ae.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)m(V.location+se,ae.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let se=0;se<V.locationSize;se++)w(V.location+se,pe/V.locationSize,q,de,pe*ie,pe/V.locationSize*se*ie,me)}}else if(X!==void 0){const de=X[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(V.location,de);break;case 3:n.vertexAttrib3fv(V.location,de);break;case 4:n.vertexAttrib4fv(V.location,de);break;default:n.vertexAttrib1fv(V.location,de)}}}}E()}function L(){I();for(const _ in i){const P=i[_];for(const z in P){const k=P[z];for(const Y in k)u(k[Y].object),delete k[Y];delete P[z]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;const P=i[_.id];for(const z in P){const k=P[z];for(const Y in k)u(k[Y].object),delete k[Y];delete P[z]}delete i[_.id]}function A(_){for(const P in i){const z=i[P];if(z[_.id]===void 0)continue;const k=z[_.id];for(const Y in k)u(k[Y].object),delete k[Y];delete z[_.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function om(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];t.update(d,i,1)}function l(c,u,f,p){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<c.length;h++)o(c[h],u[h],p[h]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let h=0;for(let x=0;x<f;x++)h+=u[x]*p[x];t.update(h,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function am(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==gn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bn&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=h>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:L,maxSamples:C}}function lm(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Xn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||i!==0||s;return s=p,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){const h=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||h===null||h.length===0||r&&!g)r?u(null):c();else{const E=r?0:i,w=E*4;let S=m.clippingState||null;l.value=S,S=u(h,p,w,d);for(let L=0;L!==w;++L)S[L]=t[L];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,d,h){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,h!==!0||g===null){const m=d+x*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=d;w!==x;++w,S+=4)o.copy(f[w]).applyMatrix4(E,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function cm(n){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=Yi:a===ko&&(o.mapping=qi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oo||a===ko)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new nh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Fi=4,kl=[.125,.215,.35,.446,.526,.582],ui=20,fo=new jc,Gl=new ke;let uo=null,ho=0,po=0,mo=!1;const ci=(1+Math.sqrt(5))/2,Ni=1/ci,Hl=[new F(-ci,Ni,0),new F(ci,Ni,0),new F(-Ni,0,ci),new F(Ni,0,ci),new F(0,ci,-Ni),new F(0,ci,Ni),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],fm=new F;class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=fm}=r;uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uo,ho,po),this._renderer.xr.enabled=mo,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Rs,format:gn,colorSpace:$i,depthBuffer:!1},s=Wl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=hm(r,e,t)}return s}_compileMaterial(e){const t=new be(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,i,s,r){const l=new on(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Gl),f.toneMapping=$n,f.autoClear=!1;const h=new vt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),x=new be(new lt,h);let g=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,g=!0):(h.color.copy(Gl),g=!0);for(let E=0;E<6;E++){const w=E%3;w===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):w===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));const S=this._cubeSize;tr(s,w*S,E>2?S:0,S,S),f.setRenderTarget(s),g&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Yi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;tr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hl[(s-r-1)%Hl.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new be(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,h=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ui-1),x=r/h,g=isFinite(r)?1+Math.floor(u*x):ui;g>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ui}`);const m=[];let E=0;for(let A=0;A<ui;++A){const I=A/x,b=Math.exp(-I*I/2);m.push(b),A===0?E+=b:A<g&&(E+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/E;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:w}=this;p.dTheta.value=h,p.mipInt.value=w-i;const S=this._sizeLods[s],L=3*S*(s>w-Fi?s-w+Fi:0),C=4*(this._cubeSize-S);tr(t,L,C,3*S,2*S),l.setRenderTarget(t),l.render(f,fo)}}function um(n){const e=[],t=[],i=[];let s=n;const r=n-Fi+1+kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Fi?l=kl[o-n+Fi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,h=6,x=3,g=2,m=1,E=new Float32Array(x*h*d),w=new Float32Array(g*h*d),S=new Float32Array(m*h*d);for(let C=0;C<d;C++){const A=C%3*2/3-1,I=C>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];E.set(b,x*h*C),w.set(p,g*h*C);const _=[C,C,C,C,C,C];S.set(_,m*h*C)}const L=new jt;L.setAttribute("position",new qt(E,x)),L.setAttribute("uv",new qt(w,g)),L.setAttribute("faceIndex",new qt(S,m)),e.push(L),s>Fi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wl(n,e,t){const i=new mi(n,e,t);return i.texture.mapping=wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function hm(n,e,t){const i=new Float32Array(ui),s=new F(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Xl(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Yl(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function dm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oo||l===ko,u=l===Yi||l===qi;if(c||u){let f=e.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Vl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Vl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function pm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&li("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mm(n,e,t,i){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const h in p.attributes)e.remove(p.attributes[h]);p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)e.update(p[d],n.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,h=f.attributes.position;let x=0;if(d!==null){const E=d.array;x=d.version;for(let w=0,S=E.length;w<S;w+=3){const L=E[w+0],C=E[w+1],A=E[w+2];p.push(L,C,C,A,A,L)}}else if(h!==void 0){const E=h.array;x=h.version;for(let w=0,S=E.length/3-1;w<S;w+=3){const L=w+0,C=w+1,A=w+2;p.push(L,C,C,A,A,L)}}else return;const g=new(Fc(p)?Hc:Gc)(p,1);g.version=x;const m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function gm(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function c(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*o,h),t.update(d,i,h))}function u(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let g=0;for(let m=0;m<h;m++)g+=d[m];t.update(g,i,1)}function f(p,d,h,x){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,x,0,h);let m=0;for(let E=0;E<h;E++)m+=d[E]*x[E];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function xm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _m(n,e,t){const i=new WeakMap,s=new _t;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let _=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let L=a.attributes.position.count*S,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const A=new Float32Array(L*C*4*f),I=new zc(A,L,C,f);I.type=bn,I.needsUpdate=!0;const b=S*4;for(let P=0;P<f;P++){const z=m[P],k=E[P],Y=w[P],Z=L*C*4*P;for(let X=0;X<z.count;X++){const J=X*b;h===!0&&(s.fromBufferAttribute(z,X),A[Z+J+0]=s.x,A[Z+J+1]=s.y,A[Z+J+2]=s.z,A[Z+J+3]=0),x===!0&&(s.fromBufferAttribute(k,X),A[Z+J+4]=s.x,A[Z+J+5]=s.y,A[Z+J+6]=s.z,A[Z+J+7]=0),g===!0&&(s.fromBufferAttribute(Y,X),A[Z+J+8]=s.x,A[Z+J+9]=s.y,A[Z+J+10]=s.z,A[Z+J+11]=Y.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new Ge(L,C)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const x=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function vm(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const $c=new Ut,ql=new Yc(1,1),Kc=new zc,Jc=new Ou,Qc=new Xc,jl=[],Zl=[],$l=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ar(n,e){let t=Zl[e];t===void 0&&(t=new Int32Array(e),Zl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function Em(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;Jl.set(i),n.uniformMatrix2fv(this.addr,!1,Jl),At(t,i)}}function wm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;Kl.set(i),n.uniformMatrix3fv(this.addr,!1,Kl),At(t,i)}}function Tm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),At(t,i)}}function Am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function Cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function Pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Lm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function Um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Nm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ql.compareFunction=Bc,r=ql):r=$c,t.setTexture2D(e||r,s)}function Bm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jc,s)}function Fm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qc,s)}function zm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kc,s)}function Om(n){switch(n){case 5126:return Mm;case 35664:return Sm;case 35665:return ym;case 35666:return bm;case 35674:return Em;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Im;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return zm}}function km(n,e){n.uniform1fv(this.addr,e)}function Gm(n,e){const t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Hm(n,e){const t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Vm(n,e){const t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Wm(n,e){const t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xm(n,e){const t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ym(n,e){const t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qm(n,e){n.uniform1iv(this.addr,e)}function jm(n,e){n.uniform2iv(this.addr,e)}function Zm(n,e){n.uniform3iv(this.addr,e)}function $m(n,e){n.uniform4iv(this.addr,e)}function Km(n,e){n.uniform1uiv(this.addr,e)}function Jm(n,e){n.uniform2uiv(this.addr,e)}function Qm(n,e){n.uniform3uiv(this.addr,e)}function e0(n,e){n.uniform4uiv(this.addr,e)}function t0(n,e,t){const i=this.cache,s=e.length,r=Ar(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$c,r[o])}function n0(n,e,t){const i=this.cache,s=e.length,r=Ar(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jc,r[o])}function i0(n,e,t){const i=this.cache,s=e.length,r=Ar(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qc,r[o])}function s0(n,e,t){const i=this.cache,s=e.length,r=Ar(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kc,r[o])}function r0(n){switch(n){case 5126:return km;case 35664:return Gm;case 35665:return Hm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return Ym;case 5124:case 35670:return qm;case 35667:case 35671:return jm;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Km;case 36294:return Jm;case 36295:return Qm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}class o0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class a0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r0(t.type)}}class l0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const go=/(\w+)(\])?(\[|\.)?/g;function Ql(n,e){n.seq.push(e),n.map[e.id]=e}function c0(n,e,t){const i=n.name,s=i.length;for(go.lastIndex=0;;){const r=go.exec(i),o=go.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ql(t,c===void 0?new o0(a,n,e):new a0(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new l0(a),Ql(t,f)),t=f}}}class dr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);c0(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ec(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const f0=37297;let u0=0;function h0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const tc=new Be;function d0(n){Qe._getMatrix(tc,Qe.workingColorSpace,n);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case mr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h0(n.getShaderSource(e),o)}else return s}function p0(n,e){const t=d0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m0(n,e){let t;switch(e){case $f:t="Linear";break;case Kf:t="Reinhard";break;case Jf:t="Cineon";break;case wc:t="ACESFilmic";break;case eu:t="AgX";break;case tu:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new F;function g0(){Qe.getLuminanceCoefficients(nr);const n=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function _0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function v0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xs(n){return n!==""}function ic(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(n){return n.replace(M0,y0)}const S0=new Map;function y0(n,e){let t=Oe[e];if(t===void 0){const i=S0.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ga(t)}const b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(n){return n.replace(b0,E0)}function E0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function w0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function T0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yi:case qi:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function R0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Er:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Zf:e="ENVMAP_BLENDING_ADD";break}return e}function C0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function P0(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=w0(t),c=T0(t),u=A0(t),f=R0(t),p=C0(t),d=x0(t),h=_0(r),x=s.createProgram();let g,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(xs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(xs).join(`
`),m.length>0&&(m+=`
`)):(g=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),m=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Oe.tonemapping_pars_fragment:"",t.toneMapping!==$n?m0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,p0("linearToOutputTexel",t.outputColorSpace),g0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=ga(o),o=ic(o,t),o=sc(o,t),a=ga(a),a=ic(a,t),a=sc(a,t),o=rc(o),a=rc(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=E+g+o,S=E+m+a,L=ec(s,s.VERTEX_SHADER,w),C=ec(s,s.FRAGMENT_SHADER,S);s.attachShader(x,L),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(L).trim(),Y=s.getShaderInfoLog(C).trim();let Z=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,L,C);else{const J=nc(s,L,"vertex"),V=nc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+J+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||Y==="")&&(X=!1);X&&(P.diagnostics={runnable:Z,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(L),s.deleteShader(C),I=new dr(s,x),b=v0(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,f0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=C,this}let L0=0;class I0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new D0(e),t.set(e,i)),i}}class D0{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}}function U0(n,e,t,i,s,r,o){const a=new Oa,l=new I0,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,P,z,k){const Y=z.fog,Z=k.geometry,X=b.isMeshStandardMaterial?z.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),V=J&&J.mapping===wr?J.image.height:null,ae=h[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=de!==void 0?de.length:0;let Ne=0;Z.morphAttributes.position!==void 0&&(Ne=1),Z.morphAttributes.normal!==void 0&&(Ne=2),Z.morphAttributes.color!==void 0&&(Ne=3);let Ze,q,ie,me;if(ae){const it=vn[ae];Ze=it.vertexShader,q=it.fragmentShader}else Ze=b.vertexShader,q=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),me=l.getFragmentShaderID(b);const se=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Ve=k.isInstancedMesh===!0,Pe=k.isBatchedMesh===!0,pt=!!b.map,mt=!!b.matcap,We=!!J,D=!!b.aoMap,tn=!!b.lightMap,Xe=!!b.bumpMap,Ye=!!b.normalMap,we=!!b.displacementMap,ft=!!b.emissiveMap,Ee=!!b.metalnessMap,T=!!b.roughnessMap,v=b.anisotropy>0,O=b.clearcoat>0,$=b.dispersion>0,Q=b.iridescence>0,j=b.sheen>0,ye=b.transmission>0,fe=v&&!!b.anisotropyMap,xe=O&&!!b.clearcoatMap,$e=O&&!!b.clearcoatNormalMap,te=O&&!!b.clearcoatRoughnessMap,_e=Q&&!!b.iridescenceMap,Le=Q&&!!b.iridescenceThicknessMap,Ie=j&&!!b.sheenColorMap,ve=j&&!!b.sheenRoughnessMap,qe=!!b.specularMap,ze=!!b.specularColorMap,at=!!b.specularIntensityMap,U=ye&&!!b.transmissionMap,le=ye&&!!b.thicknessMap,W=!!b.gradientMap,K=!!b.alphaMap,he=b.alphaTest>0,ue=!!b.alphaHash,Fe=!!b.extensions;let gt=$n;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(gt=n.toneMapping);const Bt={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Ze,fragmentShader:q,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&k._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&k.instanceColor!==null,instancingMorph:Ve&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:$i,alphaToCoverage:!!b.alphaToCoverage,map:pt,matcap:mt,envMap:We,envMapMode:We&&J.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:tn,bumpMap:Xe,normalMap:Ye,displacementMap:p&&we,emissiveMap:ft,normalMapObjectSpace:Ye&&b.normalMapType===ru,normalMapTangentSpace:Ye&&b.normalMapType===Ba,metalnessMap:Ee,roughnessMap:T,anisotropy:v,anisotropyMap:fe,clearcoat:O,clearcoatMap:xe,clearcoatNormalMap:$e,clearcoatRoughnessMap:te,dispersion:$,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Le,sheen:j,sheenColorMap:Ie,sheenRoughnessMap:ve,specularMap:qe,specularColorMap:ze,specularIntensityMap:at,transmission:ye,transmissionMap:U,thicknessMap:le,gradientMap:W,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:he,alphaHash:ue,combine:b.combine,mapUv:pt&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:tn&&x(b.lightMap.channel),bumpMapUv:Xe&&x(b.bumpMap.channel),normalMapUv:Ye&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:ft&&x(b.emissiveMap.channel),metalnessMapUv:Ee&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:fe&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:$e&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(b.sheenRoughnessMap.channel),specularMapUv:qe&&x(b.specularMap.channel),specularColorMapUv:ze&&x(b.specularColorMap.channel),specularIntensityMapUv:at&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ye||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(pt||K),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:pt&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:ft&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===an,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Fe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&b.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function m(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)_.push(P),_.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(E(_,b),w(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function E(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function w(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function S(b){const _=h[b.type];let P;if(_){const z=vn[_];P=Ju.clone(z.uniforms)}else P=b.uniforms;return P}function L(b,_){let P;for(let z=0,k=u.length;z<k;z++){const Y=u[z];if(Y.cacheKey===_){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new P0(n,_,b,r),u.push(P)),P}function C(b){if(--b.usedTimes===0){const _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:L,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:I}}function N0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function B0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ac(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,p,d,h,x,g){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:d,groupOrder:h,renderOrder:f.renderOrder,z:x,group:g},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=d,m.groupOrder=h,m.renderOrder=f.renderOrder,m.z=x,m.group=g),e++,m}function a(f,p,d,h,x,g){const m=o(f,p,d,h,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,p,d,h,x,g){const m=o(f,p,d,h,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,p){t.length>1&&t.sort(f||B0),i.length>1&&i.sort(p||ac),s.length>1&&s.sort(p||ac)}function u(){for(let f=e,p=n.length;f<p;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function F0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new lc,n.set(i,[o])):s>=r.length?(o=new lc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function z0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function O0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k0=0;function G0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function H0(n){const e=new z0,t=O0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new ot,o=new ot;function a(c){let u=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,h=0,x=0,g=0,m=0,E=0,w=0,S=0,L=0,C=0,A=0;c.sort(G0);for(let b=0,_=c.length;b<_;b++){const P=c[b],z=P.color,k=P.intensity,Y=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=z.r*k,f+=z.g*k,p+=z.b*k;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],k);A++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=P.shadow.matrix,E++}i.directional[d]=X,d++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(k),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;const J=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,J.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=Z,S++}x++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(z).multiplyScalar(k),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=X,g++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[h]=V,i.pointShadowMap[h]=Z,i.pointShadowMatrix[h]=P.shadow.matrix,w++}i.point[h]=X,h++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(k),X.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[m]=X,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==d||I.pointLength!==h||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==L||I.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=h,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,I.directionalLength=d,I.pointLength=h,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=L,I.numLightProbes=A,i.version=k0++)}function l(c,u){let f=0,p=0,d=0,h=0,x=0;const g=u.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){const w=c[m];if(w.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(w.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const S=i.rectArea[h];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),h++}else if(w.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function cc(n){const e=new H0(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V0(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new cc(n),e.set(s,[a])):r>=o.length?(a=new cc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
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
}`;function Y0(n,e,t){let i=new Ha;const s=new Ge,r=new Ge,o=new _t,a=new fh({depthPacking:su}),l=new uh,c={},u=t.maxTextureSize,f={[Fn]:Yt,[Yt]:Fn,[an]:an},p=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:W0,fragmentShader:X0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const h=new jt;h.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new be(h,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let m=this.type;this.render=function(C,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Zn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=m!==Ln&&this.type===Ln,Y=m===Ln&&this.type!==Ln;for(let Z=0,X=C.length;Z<X;Z++){const J=C[Z],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ae=V.getFrameExtents();if(s.multiply(ae),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,V.mapSize.y=r.y)),V.map===null||k===!0||Y===!0){const pe=this.type!==Ln?{minFilter:bt,magFilter:bt}:{};V.map!==null&&V.map.dispose(),V.map=new mi(s.x,s.y,pe),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const de=V.getViewportCount();for(let pe=0;pe<de;pe++){const Ne=V.getViewport(pe);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),z.viewport(o),V.updateMatrices(J,pe),i=V.getFrustum(),S(A,I,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Ln&&E(V,I),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,_,P)};function E(C,A){const I=e.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new mi(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,I,p,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,I,d,x,null)}function w(C,A,I,b){let _=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)_=P;else if(_=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=_.uuid,k=A.uuid;let Y=c[z];Y===void 0&&(Y={},c[z]=Y);let Z=Y[k];Z===void 0&&(Z=_.clone(),Y[k]=Z,A.addEventListener("dispose",L)),_=Z}if(_.visible=A.visible,_.wireframe=A.wireframe,b===Ln?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=n.properties.get(_);z.light=I}return _}function S(C,A,I,b,_){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Ln)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const k=e.update(C),Y=C.material;if(Array.isArray(Y)){const Z=k.groups;for(let X=0,J=Z.length;X<J;X++){const V=Z[X],ae=Y[V.materialIndex];if(ae&&ae.visible){const de=w(C,ae,b,_);C.onBeforeShadow(n,C,A,I,k,de,V),n.renderBufferDirect(I,null,k,de,C,V),C.onAfterShadow(n,C,A,I,k,de,V)}}}else if(Y.visible){const Z=w(C,Y,b,_);C.onBeforeShadow(n,C,A,I,k,Z,null),n.renderBufferDirect(I,null,k,Z,C,null),C.onAfterShadow(n,C,A,I,k,Z,null)}}const z=C.children;for(let k=0,Y=z.length;k<Y;k++)S(z[k],A,I,b,_)}function L(C){C.target.removeEventListener("dispose",L);for(const I in c){const b=c[I],_=C.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const q0={[Io]:Do,[Uo]:Fo,[No]:zo,[Xi]:Bo,[Do]:Io,[Fo]:Uo,[zo]:No,[Bo]:Xi};function j0(n,e){function t(){let U=!1;const le=new _t;let W=null;const K=new _t(0,0,0,0);return{setMask:function(he){W!==he&&!U&&(n.colorMask(he,he,he,he),W=he)},setLocked:function(he){U=he},setClear:function(he,ue,Fe,gt,Bt){Bt===!0&&(he*=gt,ue*=gt,Fe*=gt),le.set(he,ue,Fe,gt),K.equals(le)===!1&&(n.clearColor(he,ue,Fe,gt),K.copy(le))},reset:function(){U=!1,W=null,K.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,W=null,K=null,he=null;return{setReversed:function(ue){if(le!==ue){const Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const gt=he;he=null,this.setClear(gt)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?se(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(ue){W!==ue&&!U&&(n.depthMask(ue),W=ue)},setFunc:function(ue){if(le&&(ue=q0[ue]),K!==ue){switch(ue){case Io:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case Xi:n.depthFunc(n.LEQUAL);break;case No:n.depthFunc(n.EQUAL);break;case Bo:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ue}},setLocked:function(ue){U=ue},setClear:function(ue){he!==ue&&(le&&(ue=1-ue),n.clearDepth(ue),he=ue)},reset:function(){U=!1,W=null,K=null,he=null,le=!1}}}function s(){let U=!1,le=null,W=null,K=null,he=null,ue=null,Fe=null,gt=null,Bt=null;return{setTest:function(it){U||(it?se(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(it){le!==it&&!U&&(n.stencilMask(it),le=it)},setFunc:function(it,ln,wn){(W!==it||K!==ln||he!==wn)&&(n.stencilFunc(it,ln,wn),W=it,K=ln,he=wn)},setOp:function(it,ln,wn){(ue!==it||Fe!==ln||gt!==wn)&&(n.stencilOp(it,ln,wn),ue=it,Fe=ln,gt=wn)},setLocked:function(it){U=it},setClear:function(it){Bt!==it&&(n.clearStencil(it),Bt=it)},reset:function(){U=!1,le=null,W=null,K=null,he=null,ue=null,Fe=null,gt=null,Bt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,d=[],h=null,x=!1,g=null,m=null,E=null,w=null,S=null,L=null,C=null,A=new ke(0,0,0),I=0,b=!1,_=null,P=null,z=null,k=null,Y=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=J>=2);let ae=null,de={};const pe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Ze=new _t().fromArray(pe),q=new _t().fromArray(Ne);function ie(U,le,W,K){const he=new Uint8Array(4),ue=n.createTexture();n.bindTexture(U,ue),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<W;Fe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(le+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return ue}const me={};me[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Xi),Xe(!1),Ye(al),se(n.CULL_FACE),D(Zn);function se(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Re(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ve(U,le){return f[U]!==le?(n.bindFramebuffer(U,le),f[U]=le,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Pe(U,le){let W=d,K=!1;if(U){W=p.get(le),W===void 0&&(W=[],p.set(le,W));const he=U.textures;if(W.length!==he.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Fe=he.length;ue<Fe;ue++)W[ue]=n.COLOR_ATTACHMENT0+ue;W.length=he.length,K=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,K=!0);K&&n.drawBuffers(W)}function pt(U){return h!==U?(n.useProgram(U),h=U,!0):!1}const mt={[fi]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};mt[Df]=n.MIN,mt[Uf]=n.MAX;const We={[Nf]:n.ZERO,[Bf]:n.ONE,[Ff]:n.SRC_COLOR,[Po]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[Of]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[Lo]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,le,W,K,he,ue,Fe,gt,Bt,it){if(U===Zn){x===!0&&(Re(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),U!==Pf){if(U!==g||it!==b){if((m!==fi||S!==fi)&&(n.blendEquation(n.FUNC_ADD),m=fi,S=fi),it)switch(U){case Oi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.ONE,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,w=null,L=null,C=null,A.set(0,0,0),I=0,g=U,b=it}return}he=he||le,ue=ue||W,Fe=Fe||K,(le!==m||he!==S)&&(n.blendEquationSeparate(mt[le],mt[he]),m=le,S=he),(W!==E||K!==w||ue!==L||Fe!==C)&&(n.blendFuncSeparate(We[W],We[K],We[ue],We[Fe]),E=W,w=K,L=ue,C=Fe),(gt.equals(A)===!1||Bt!==I)&&(n.blendColor(gt.r,gt.g,gt.b,Bt),A.copy(gt),I=Bt),g=U,b=!1}function tn(U,le){U.side===an?Re(n.CULL_FACE):se(n.CULL_FACE);let W=U.side===Yt;le&&(W=!W),Xe(W),U.blending===Oi&&U.transparent===!1?D(Zn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Ye(U){U!==Af?(se(n.CULL_FACE),U!==P&&(U===al?n.cullFace(n.BACK):U===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),P=U}function we(U){U!==z&&(X&&n.lineWidth(U),z=U)}function ft(U,le,W){U?(se(n.POLYGON_OFFSET_FILL),(k!==le||Y!==W)&&(n.polygonOffset(le,W),k=le,Y=W)):Re(n.POLYGON_OFFSET_FILL)}function Ee(U){U?se(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function T(U){U===void 0&&(U=n.TEXTURE0+Z-1),ae!==U&&(n.activeTexture(U),ae=U)}function v(U,le,W){W===void 0&&(ae===null?W=n.TEXTURE0+Z-1:W=ae);let K=de[W];K===void 0&&(K={type:void 0,texture:void 0},de[W]=K),(K.type!==U||K.texture!==le)&&(ae!==W&&(n.activeTexture(W),ae=W),n.bindTexture(U,le||me[U]),K.type=U,K.texture=le)}function O(){const U=de[ae];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $e(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){Ze.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ze.copy(U))}function ve(U){q.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function qe(U,le){let W=c.get(le);W===void 0&&(W=new WeakMap,c.set(le,W));let K=W.get(U);K===void 0&&(K=n.getUniformBlockIndex(le,U.name),W.set(U,K))}function ze(U,le){const K=c.get(le).get(U);l.get(le)!==K&&(n.uniformBlockBinding(le,K,U.__bindingPointIndex),l.set(le,K))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ae=null,de={},f={},p=new WeakMap,d=[],h=null,x=!1,g=null,m=null,E=null,w=null,S=null,L=null,C=null,A=new ke(0,0,0),I=0,b=!1,_=null,P=null,z=null,k=null,Y=null,Ze.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Re,bindFramebuffer:Ve,drawBuffers:Pe,useProgram:pt,setBlending:D,setMaterial:tn,setFlipSided:Xe,setCullFace:Ye,setLineWidth:we,setPolygonOffset:ft,setScissorTest:Ee,activeTexture:T,bindTexture:v,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Le,updateUBOMapping:qe,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:te,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Ie,viewport:ve,reset:at}}function Z0(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,v){return d?new OffscreenCanvas(T,v):bs("canvas")}function x(T,v,O){let $=1;const Q=Ee(T);if((Q.width>O||Q.height>O)&&($=O/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor($*Q.width),ye=Math.floor($*Q.height);f===void 0&&(f=h(j,ye));const fe=v?h(j,ye):f;return fe.width=j,fe.height=ye,fe.getContext("2d").drawImage(T,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+ye+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(T,v,O,$,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=v;if(v===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),v===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),v===n.RGBA){const ye=Q?mr:Qe.getTransfer($);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=ye===rt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function S(T,v){let O;return T?v===null||v===pi||v===ji?O=n.DEPTH24_STENCIL8:v===bn?O=n.DEPTH32F_STENCIL8:v===Ss&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===ji?O=n.DEPTH_COMPONENT24:v===bn?O=n.DEPTH_COMPONENT32F:v===Ss&&(O=n.DEPTH_COMPONENT16),O}function L(T,v){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==bt&&T.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){const v=T.target;v.removeEventListener("dispose",C),I(v),v.isVideoTexture&&u.delete(v)}function A(T){const v=T.target;v.removeEventListener("dispose",A),_(v)}function I(T){const v=i.get(T);if(v.__webglInit===void 0)return;const O=T.source,$=p.get(O);if($){const Q=$[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys($).length===0&&p.delete(O)}i.remove(T)}function b(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const O=T.source,$=p.get(O);delete $[v.__cacheKey],o.memory.textures--}function _(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let Q=0;Q<v.__webglFramebuffer[$].length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[$][Q]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=T.textures;for(let $=0,Q=O.length;$<Q;$++){const j=i.get(O[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(O[$])}i.remove(T)}let P=0;function z(){P=0}function k(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function Y(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Z(T,v){const O=i.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,v);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function X(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function J(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function V(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){ie(O,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const ae={[di]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},de={[bt]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[Ns]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Gr]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},pe={[ou]:n.NEVER,[hu]:n.ALWAYS,[au]:n.LESS,[Bc]:n.LEQUAL,[lu]:n.EQUAL,[uu]:n.GEQUAL,[cu]:n.GREATER,[fu]:n.NOTEQUAL};function Ne(T,v){if(v.type===bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===yn||v.magFilter===Gr||v.magFilter===Ns||v.magFilter===hi||v.minFilter===yn||v.minFilter===Gr||v.minFilter===Ns||v.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ae[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ae[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ae[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===bt||v.minFilter!==Ns&&v.minFilter!==hi||v.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ze(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",C));const $=v.source;let Q=p.get($);Q===void 0&&(Q={},p.set($,Q));const j=Y(v);if(j!==T.__cacheKey){Q[j]===void 0&&(Q[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[j].usedTimes++;const ye=Q[T.__cacheKey];ye!==void 0&&(Q[T.__cacheKey].usedTimes--,ye.usedTimes===0&&b(v)),T.__cacheKey=j,T.__webglTexture=Q[j].texture}return O}function q(T,v,O){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);const Q=Ze(T,v),j=v.source;t.bindTexture($,T.__webglTexture,n.TEXTURE0+O);const ye=i.get(j);if(j.version!==ye.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);const fe=Qe.getPrimaries(Qe.workingColorSpace),xe=v.colorSpace===jn?null:Qe.getPrimaries(v.colorSpace),$e=v.colorSpace===jn||fe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let te=x(v.image,!1,s.maxTextureSize);te=ft(v,te);const _e=r.convert(v.format,v.colorSpace),Le=r.convert(v.type);let Ie=w(v.internalFormat,_e,Le,v.colorSpace,v.isVideoTexture);Ne($,v);let ve;const qe=v.mipmaps,ze=v.isVideoTexture!==!0,at=ye.__version===void 0||Q===!0,U=j.dataReady,le=L(v,te);if(v.isDepthTexture)Ie=S(v.format===Zi,v.type),at&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Ie,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,_e,Le,null));else if(v.isDataTexture)if(qe.length>0){ze&&at&&t.texStorage2D(n.TEXTURE_2D,le,Ie,qe[0].width,qe[0].height);for(let W=0,K=qe.length;W<K;W++)ve=qe[W],ze?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Le,ve.data):t.texImage2D(n.TEXTURE_2D,W,Ie,ve.width,ve.height,0,_e,Le,ve.data);v.generateMipmaps=!1}else ze?(at&&t.texStorage2D(n.TEXTURE_2D,le,Ie,te.width,te.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,_e,Le,te.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,_e,Le,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ze&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Ie,qe[0].width,qe[0].height,te.depth);for(let W=0,K=qe.length;W<K;W++)if(ve=qe[W],v.format!==gn)if(_e!==null)if(ze){if(U)if(v.layerUpdates.size>0){const he=Ol(ve.width,ve.height,v.format,v.type);for(const ue of v.layerUpdates){const Fe=ve.data.subarray(ue*he/ve.data.BYTES_PER_ELEMENT,(ue+1)*he/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ue,ve.width,ve.height,1,_e,Fe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,_e,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Ie,ve.width,ve.height,te.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,_e,Le,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,Ie,ve.width,ve.height,te.depth,0,_e,Le,ve.data)}else{ze&&at&&t.texStorage2D(n.TEXTURE_2D,le,Ie,qe[0].width,qe[0].height);for(let W=0,K=qe.length;W<K;W++)ve=qe[W],v.format!==gn?_e!==null?ze?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,W,Ie,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Le,ve.data):t.texImage2D(n.TEXTURE_2D,W,Ie,ve.width,ve.height,0,_e,Le,ve.data)}else if(v.isDataArrayTexture)if(ze){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Ie,te.width,te.height,te.depth),U)if(v.layerUpdates.size>0){const W=Ol(te.width,te.height,v.format,v.type);for(const K of v.layerUpdates){const he=te.data.subarray(K*W/te.data.BYTES_PER_ELEMENT,(K+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,_e,Le,he)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,te.width,te.height,te.depth,0,_e,Le,te.data);else if(v.isData3DTexture)ze?(at&&t.texStorage3D(n.TEXTURE_3D,le,Ie,te.width,te.height,te.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Le,te.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,te.width,te.height,te.depth,0,_e,Le,te.data);else if(v.isFramebufferTexture){if(at)if(ze)t.texStorage2D(n.TEXTURE_2D,le,Ie,te.width,te.height);else{let W=te.width,K=te.height;for(let he=0;he<le;he++)t.texImage2D(n.TEXTURE_2D,he,Ie,W,K,0,_e,Le,null),W>>=1,K>>=1}}else if(qe.length>0){if(ze&&at){const W=Ee(qe[0]);t.texStorage2D(n.TEXTURE_2D,le,Ie,W.width,W.height)}for(let W=0,K=qe.length;W<K;W++)ve=qe[W],ze?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,_e,Le,ve):t.texImage2D(n.TEXTURE_2D,W,Ie,_e,Le,ve);v.generateMipmaps=!1}else if(ze){if(at){const W=Ee(te);t.texStorage2D(n.TEXTURE_2D,le,Ie,W.width,W.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Le,te)}else t.texImage2D(n.TEXTURE_2D,0,Ie,_e,Le,te);g(v)&&m($),ye.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ie(T,v,O){if(v.image.length!==6)return;const $=Ze(T,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);const j=i.get(Q);if(Q.version!==j.__version||$===!0){t.activeTexture(n.TEXTURE0+O);const ye=Qe.getPrimaries(Qe.workingColorSpace),fe=v.colorSpace===jn?null:Qe.getPrimaries(v.colorSpace),xe=v.colorSpace===jn||ye===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const $e=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let K=0;K<6;K++)!$e&&!te?_e[K]=x(v.image[K],!0,s.maxCubemapSize):_e[K]=te?v.image[K].image:v.image[K],_e[K]=ft(v,_e[K]);const Le=_e[0],Ie=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),qe=w(v.internalFormat,Ie,ve,v.colorSpace),ze=v.isVideoTexture!==!0,at=j.__version===void 0||$===!0,U=Q.dataReady;let le=L(v,Le);Ne(n.TEXTURE_CUBE_MAP,v);let W;if($e){ze&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,qe,Le.width,Le.height);for(let K=0;K<6;K++){W=_e[K].mipmaps;for(let he=0;he<W.length;he++){const ue=W[he];v.format!==gn?Ie!==null?ze?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,ue.width,ue.height,Ie,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,qe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,ue.width,ue.height,Ie,ve,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,qe,ue.width,ue.height,0,Ie,ve,ue.data)}}}else{if(W=v.mipmaps,ze&&at){W.length>0&&le++;const K=Ee(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,qe,K.width,K.height)}for(let K=0;K<6;K++)if(te){ze?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_e[K].width,_e[K].height,Ie,ve,_e[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,_e[K].width,_e[K].height,0,Ie,ve,_e[K].data);for(let he=0;he<W.length;he++){const Fe=W[he].image[K].image;ze?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Fe.width,Fe.height,Ie,ve,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,qe,Fe.width,Fe.height,0,Ie,ve,Fe.data)}}else{ze?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ie,ve,_e[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,Ie,ve,_e[K]);for(let he=0;he<W.length;he++){const ue=W[he];ze?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Ie,ve,ue.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,qe,Ie,ve,ue.image[K])}}}g(v)&&m(n.TEXTURE_CUBE_MAP),j.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function me(T,v,O,$,Q,j){const ye=r.convert(O.format,O.colorSpace),fe=r.convert(O.type),xe=w(O.internalFormat,ye,fe,O.colorSpace),$e=i.get(v),te=i.get(O);if(te.__renderTarget=v,!$e.__hasExternalTextures){const _e=Math.max(1,v.width>>j),Le=Math.max(1,v.height>>j);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,xe,_e,Le,v.depth,0,ye,fe,null):t.texImage2D(Q,j,xe,_e,Le,0,ye,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Q,te.__webglTexture,0,Xe(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Q,te.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(T,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const $=v.depthTexture,Q=$&&$.isDepthTexture?$.type:null,j=S(v.stencilBuffer,Q),ye=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Xe(v);Ye(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,j,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,T)}else{const $=v.textures;for(let Q=0;Q<$.length;Q++){const j=$[Q],ye=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),xe=w(j.internalFormat,ye,fe,j.colorSpace),$e=Xe(v);O&&Ye(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,xe,v.width,v.height):Ye(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,xe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,xe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const Q=$.__webglTexture,j=Xe(v);if(v.depthTexture.format===ki)Ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Zi)Ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ve(T){const v=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=$}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(v.__webglFramebuffer,T)}else if(O){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),se(v.__webglDepthbuffer[$],T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),se(v.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(T,v,O){const $=i.get(T);v!==void 0&&me($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ve(T)}function pt(T){const v=T.texture,O=i.get(T),$=i.get(v);T.addEventListener("dispose",A);const Q=T.textures,j=T.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let xe=0;xe<v.mipmaps.length;xe++)O.__webglFramebuffer[fe][xe]=n.createFramebuffer()}else O.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<v.mipmaps.length;fe++)O.__webglFramebuffer[fe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ye)for(let fe=0,xe=Q.length;fe<xe;fe++){const $e=i.get(Q[fe]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ye(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<Q.length;fe++){const xe=Q[fe];O.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const $e=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),_e=w(xe.internalFormat,$e,te,xe.colorSpace,T.isXRRenderTarget===!0),Le=Xe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),se(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,v);for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)me(O.__webglFramebuffer[fe][xe],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else me(O.__webglFramebuffer[fe],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(v)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let fe=0,xe=Q.length;fe<xe;fe++){const $e=Q[fe],te=i.get($e);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),Ne(n.TEXTURE_2D,$e),me(O.__webglFramebuffer,T,$e,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),g($e)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,$.__webglTexture),Ne(fe,v),v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)me(O.__webglFramebuffer[xe],T,v,n.COLOR_ATTACHMENT0,fe,xe);else me(O.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,fe,0);g(v)&&m(fe),t.unbindTexture()}T.depthBuffer&&Ve(T)}function mt(T){const v=T.textures;for(let O=0,$=v.length;O<$;O++){const Q=v[O];if(g(Q)){const j=E(T),ye=i.get(Q).__webglTexture;t.bindTexture(j,ye),m(j),t.unbindTexture()}}}const We=[],D=[];function tn(T){if(T.samples>0){if(Ye(T)===!1){const v=T.textures,O=T.width,$=T.height;let Q=n.COLOR_BUFFER_BIT;const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(T),fe=v.length>1;if(fe)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const $e=i.get(v[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,Q,n.NEAREST),l===!0&&(We.length=0,D.length=0,We.push(n.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(We.push(j),D.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const $e=i.get(v[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Xe(T){return Math.min(s.maxSamples,T.samples)}function Ye(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function we(T){const v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function ft(T,v){const O=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==$i&&O!==jn&&(Qe.getTransfer(O)===rt?($!==gn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Pe,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ye}function $0(n,e){function t(i,s=jn){let r;const o=Qe.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===La)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ac)return n.BYTE;if(i===Rc)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===Ca)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Lc)return n.RGB;if(i===gn)return n.RGBA;if(i===Ic)return n.LUMINANCE;if(i===Dc)return n.LUMINANCE_ALPHA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===Ia)return n.RED;if(i===Da)return n.RED_INTEGER;if(i===Uc)return n.RG;if(i===Ua)return n.RG_INTEGER;if(i===Na)return n.RGBA_INTEGER;if(i===lr||i===cr||i===fr||i===ur)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Wo||i===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===qo||i===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===qo)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zo||i===$o||i===Ko||i===Jo||i===Qo||i===ea||i===ta||i===na||i===ia||i===sa||i===ra||i===oa||i===aa||i===la)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ea)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ta)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===na)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ia)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===la)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hr||i===ca||i===fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hr)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===ua||i===ha||i===da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J0=`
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

}`;class Q0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jn({vertexShader:K0,fragmentShader:J0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eg extends es{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,h=null;const x=new Q0,g=t.getContextAttributes();let m=null,E=null;const w=[],S=[],L=new Ge;let C=null;const A=new on;A.viewport=new _t;const I=new on;I.viewport=new _t;const b=[A,I],_=new Mh;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=w[q];return ie===void 0&&(ie=new ao,w[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=w[q];return ie===void 0&&(ie=new ao,w[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=w[q];return ie===void 0&&(ie=new ao,w[q]=ie),ie.getHandSpace()};function k(q){const ie=S.indexOf(q.inputSource);if(ie===-1)return;const me=w[ie];me!==void 0&&(me.update(q.inputSource,q.frame,c||o),me.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<w.length;q++){const ie=S[q];ie!==null&&(S[q]=null,w[q].disconnect(ie))}P=null,z=null,x.reset(),e.setRenderTarget(m),d=null,p=null,f=null,s=null,E=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,se=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?Zi:ki,se=g.stencil?ji:pi);const Ve={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(Ve),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new mi(p.textureWidth,p.textureHeight,{format:gn,type:zn,depthTexture:new Yc(p.textureWidth,p.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new mi(d.framebufferWidth,d.framebufferHeight,{format:gn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(q){for(let ie=0;ie<q.removed.length;ie++){const me=q.removed[ie],se=S.indexOf(me);se>=0&&(S[se]=null,w[se].disconnect(me))}for(let ie=0;ie<q.added.length;ie++){const me=q.added[ie];let se=S.indexOf(me);if(se===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=S.length){S.push(me),se=Ve;break}else if(S[Ve]===null){S[Ve]=me,se=Ve;break}if(se===-1)break}const Re=w[se];Re&&Re.connect(me)}}const X=new F,J=new F;function V(q,ie,me){X.setFromMatrixPosition(ie.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);const se=X.distanceTo(J),Re=ie.projectionMatrix.elements,Ve=me.projectionMatrix.elements,Pe=Re[14]/(Re[10]-1),pt=Re[14]/(Re[10]+1),mt=(Re[9]+1)/Re[5],We=(Re[9]-1)/Re[5],D=(Re[8]-1)/Re[0],tn=(Ve[8]+1)/Ve[0],Xe=Pe*D,Ye=Pe*tn,we=se/(-D+tn),ft=we*-D;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ft),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ee=Pe+we,T=pt+we,v=Xe-ft,O=Ye+(se-ft),$=mt*pt/T*Ee,Q=We*pt/T*Ee;q.projectionMatrix.makePerspective(v,O,$,Q,Ee,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,me=q.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(me=x.depthFar)),_.near=I.near=A.near=ie,_.far=I.far=A.far=me,(P!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,z=_.far),A.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,_.layers.mask=A.layers.mask|I.layers.mask;const se=q.parent,Re=_.cameras;ae(_,se);for(let Ve=0;Ve<Re.length;Ve++)ae(Re[Ve],se);Re.length===2?V(_,A,I):_.projectionMatrix.copy(A.projectionMatrix),de(q,_,se)};function de(q,ie,me){me===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ys*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let pe=null;function Ne(q,ie){if(u=ie.getViewerPose(c||o),h=ie,u!==null){const me=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let se=!1;me.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let Pe=0;Pe<me.length;Pe++){const pt=me[Pe];let mt=null;if(d!==null)mt=d.getViewport(pt);else{const D=f.getViewSubImage(p,pt);mt=D.viewport,Pe===0&&(e.setRenderTargetTextures(E,D.colorTexture,p.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(E))}let We=b[Pe];We===void 0&&(We=new on,We.layers.enable(Pe),We.viewport=new _t,b[Pe]=We),We.matrix.fromArray(pt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(pt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(mt.x,mt.y,mt.width,mt.height),Pe===0&&(_.matrix.copy(We.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push(We)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const Pe=f.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(e,Pe,s.renderState)}}for(let me=0;me<w.length;me++){const se=S[me],Re=w[me];se!==null&&Re!==void 0&&Re.update(se,ie,c||o)}pe&&pe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),h=null}const Ze=new Zc;Ze.setAnimationLoop(Ne),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}}const ai=new xn,tg=new ot;function ng(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Vc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),h(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=e.get(m),w=E.envMap,S=E.envMapRotation;w&&(g.envMap.value=w,ai.copy(S),ai.x*=-1,ai.y*=-1,ai.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(ai)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const E=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ig(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){const S=w.program;i.uniformBlockBinding(E,S)}function c(E,w){let S=s[E.id];S===void 0&&(h(E),S=u(E),s[E.id]=S,E.addEventListener("dispose",g));const L=w.program;i.updateUBOMapping(E,L);const C=e.render.frame;r[E.id]!==C&&(p(E),r[E.id]=C)}function u(E){const w=f();E.__bindingPointIndex=w;const S=n.createBuffer(),L=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const w=s[E.id],S=E.uniforms,L=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,A=S.length;C<A;C++){const I=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,_=I.length;b<_;b++){const P=I[b];if(d(P,C,b,L)===!0){const z=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let Z=0;Z<k.length;Z++){const X=k[Z],J=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,z+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,w,S,L){const C=E.value,A=w+"_"+S;if(L[A]===void 0)return typeof C=="number"||typeof C=="boolean"?L[A]=C:L[A]=C.clone(),!0;{const I=L[A];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return L[A]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function h(E){const w=E.uniforms;let S=0;const L=16;for(let A=0,I=w.length;A<I;A++){const b=Array.isArray(w[A])?w[A]:[w[A]];for(let _=0,P=b.length;_<P;_++){const z=b[_],k=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,Z=k.length;Y<Z;Y++){const X=k[Y],J=x(X),V=S%L,ae=V%J.boundary,de=V+ae;S+=ae,de!==0&&L-de<J.storage&&(S+=L-de),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=J.storage}}}const C=S%L;return C>0&&(S+=L-C),E.__size=S,E.__cache={},this}function x(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function g(E){const w=E.target;w.removeEventListener("dispose",g);const S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class sg{constructor(e={}){const{canvas:t=Pu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const h=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=$n,this.toneMappingExposure=1;const S=this;let L=!1,C=0,A=0,I=null,b=-1,_=null;const P=new _t,z=new _t;let k=null;const Y=new ke(0);let Z=0,X=t.width,J=t.height,V=1,ae=null,de=null;const pe=new _t(0,0,X,J),Ne=new _t(0,0,X,J);let Ze=!1;const q=new Ha;let ie=!1,me=!1;this.transmissionResolutionScale=1;const se=new ot,Re=new ot,Ve=new F,Pe=new _t,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function We(){return I===null?V:1}let D=i;function tn(y,N){return t.getContext(y,N)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const N="webgl2";if(D=tn(N,y),D===null)throw tn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Xe,Ye,we,ft,Ee,T,v,O,$,Q,j,ye,fe,xe,$e,te,_e,Le,Ie,ve,qe,ze,at,U;function le(){Xe=new pm(D),Xe.init(),ze=new $0(D,Xe),Ye=new am(D,Xe,e,ze),we=new j0(D,Xe),Ye.reverseDepthBuffer&&p&&we.buffers.depth.setReversed(!0),ft=new xm(D),Ee=new N0,T=new Z0(D,Xe,we,Ee,Ye,ze,ft),v=new cm(S),O=new dm(S),$=new bh(D),at=new rm(D,$),Q=new mm(D,$,ft,at),j=new vm(D,Q,$,ft),Ie=new _m(D,Ye,T),te=new lm(Ee),ye=new U0(S,v,O,Xe,Ye,at,te),fe=new ng(S,Ee),xe=new F0,$e=new V0(Xe),Le=new sm(S,v,O,we,j,d,l),_e=new Y0(S,j,Ye),U=new ig(D,ft,Ye,we),ve=new om(D,Xe,ft),qe=new gm(D,Xe,ft),ft.programs=ye.programs,S.capabilities=Ye,S.extensions=Xe,S.properties=Ee,S.renderLists=xe,S.shadowMap=_e,S.state=we,S.info=ft}le();const W=new eg(S,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(X,J,!1))},this.getSize=function(y){return y.set(X,J)},this.setSize=function(y,N,G=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,J=N,t.width=Math.floor(y*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(X*V,J*V).floor()},this.setDrawingBufferSize=function(y,N,G){X=y,J=N,V=G,t.width=Math.floor(y*G),t.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(pe)},this.setViewport=function(y,N,G,H){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,N,G,H),we.viewport(P.copy(pe).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,N,G,H){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,N,G,H),we.scissor(z.copy(Ne).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){we.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){ae=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,G=!0){let H=0;if(y){let B=!1;if(I!==null){const ee=I.texture.format;B=ee===Na||ee===Ua||ee===Da}if(B){const ee=I.texture.type,ce=ee===zn||ee===pi||ee===Ss||ee===ji||ee===Pa||ee===La,ge=Le.getClearColor(),Me=Le.getClearAlpha(),De=ge.r,Ue=ge.g,Ae=ge.b;ce?(h[0]=De,h[1]=Ue,h[2]=Ae,h[3]=Me,D.clearBufferuiv(D.COLOR,0,h)):(x[0]=De,x[1]=Ue,x[2]=Ae,x[3]=Me,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),G&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Le.dispose(),xe.dispose(),$e.dispose(),Ee.dispose(),v.dispose(),O.dispose(),j.dispose(),at.dispose(),U.dispose(),ye.dispose(),W.dispose(),W.removeEventListener("sessionstart",el),W.removeEventListener("sessionend",tl),ei.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const y=ft.autoReset,N=_e.enabled,G=_e.autoUpdate,H=_e.needsUpdate,B=_e.type;le(),ft.autoReset=y,_e.enabled=N,_e.autoUpdate=G,_e.needsUpdate=H,_e.type=B}function ue(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Fe(y){const N=y.target;N.removeEventListener("dispose",Fe),gt(N)}function gt(y){Bt(y),Ee.remove(y)}function Bt(y){const N=Ee.get(y).programs;N!==void 0&&(N.forEach(function(G){ye.releaseProgram(G)}),y.isShaderMaterial&&ye.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,H,B,ee){N===null&&(N=pt);const ce=B.isMesh&&B.matrixWorld.determinant()<0,ge=Sf(y,N,G,H,B);we.setMaterial(H,ce);let Me=G.index,De=1;if(H.wireframe===!0){if(Me=Q.getWireframeAttribute(G),Me===void 0)return;De=2}const Ue=G.drawRange,Ae=G.attributes.position;let Ke=Ue.start*De,tt=(Ue.start+Ue.count)*De;ee!==null&&(Ke=Math.max(Ke,ee.start*De),tt=Math.min(tt,(ee.start+ee.count)*De)),Me!==null?(Ke=Math.max(Ke,0),tt=Math.min(tt,Me.count)):Ae!=null&&(Ke=Math.max(Ke,0),tt=Math.min(tt,Ae.count));const St=tt-Ke;if(St<0||St===1/0)return;at.setup(B,H,ge,G,Me);let xt,Je=ve;if(Me!==null&&(xt=$.get(Me),Je=qe,Je.setIndex(xt)),B.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*We()),Je.setMode(D.LINES)):Je.setMode(D.TRIANGLES);else if(B.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),we.setLineWidth(Ce*We()),B.isLineSegments?Je.setMode(D.LINES):B.isLineLoop?Je.setMode(D.LINE_LOOP):Je.setMode(D.LINE_STRIP)}else B.isPoints?Je.setMode(D.POINTS):B.isSprite&&Je.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Je.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ce=B._multiDrawStarts,Lt=B._multiDrawCounts,nt=B._multiDrawCount,cn=Me?$.get(Me).bytesPerElement:1,Mi=Ee.get(H).currentProgram.getUniforms();for(let Zt=0;Zt<nt;Zt++)Mi.setValue(D,"_gl_DrawID",Zt),Je.render(Ce[Zt]/cn,Lt[Zt])}else if(B.isInstancedMesh)Je.renderInstances(Ke,St,B.count);else if(G.isInstancedBufferGeometry){const Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Lt=Math.min(G.instanceCount,Ce);Je.renderInstances(Ke,St,Lt)}else Je.render(Ke,St)};function it(y,N,G){y.transparent===!0&&y.side===an&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,Us(y,N,G),y.side=Fn,y.needsUpdate=!0,Us(y,N,G),y.side=an):Us(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),m=$e.get(G),m.init(N),w.push(m),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),y!==G&&y.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const H=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ee=B.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const ge=ee[ce];it(ge,G,B),H.add(ge)}else it(ee,G,B),H.add(ee)}),m=w.pop(),H},this.compileAsync=function(y,N,G=null){const H=this.compile(y,N,G);return new Promise(B=>{function ee(){if(H.forEach(function(ce){Ee.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){B(y);return}setTimeout(ee,10)}Xe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ln=null;function wn(y){ln&&ln(y)}function el(){ei.stop()}function tl(){ei.start()}const ei=new Zc;ei.setAnimationLoop(wn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(y){ln=y,W.setAnimationLoop(y),y===null?ei.stop():ei.start()},W.addEventListener("sessionstart",el),W.addEventListener("sessionend",tl),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,N,I),m=$e.get(y,w.length),m.init(N),w.push(m),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Re),me=this.localClippingEnabled,ie=te.init(this.clippingPlanes,me),g=xe.get(y,E.length),g.init(),E.push(g),W.enabled===!0&&W.isPresenting===!0){const ee=S.xr.getDepthSensingMesh();ee!==null&&Or(ee,N,-1/0,S.sortObjects)}Or(y,N,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(ae,de),mt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,mt&&Le.addToRenderList(g,y),this.info.render.frame++,ie===!0&&te.beginShadows();const G=m.state.shadowsArray;_e.render(G,y,N),ie===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,B=g.transmissive;if(m.setupLights(),N.isArrayCamera){const ee=N.cameras;if(B.length>0)for(let ce=0,ge=ee.length;ce<ge;ce++){const Me=ee[ce];il(H,B,y,Me)}mt&&Le.render(y);for(let ce=0,ge=ee.length;ce<ge;ce++){const Me=ee[ce];nl(g,y,Me,Me.viewport)}}else B.length>0&&il(H,B,y,N),mt&&Le.render(y),nl(g,y,N);I!==null&&A===0&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),y.isScene===!0&&y.onAfterRender(S,y,N),at.resetDefaultState(),b=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],ie===!0&&te.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Or(y,N,G,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){H&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Re);const ce=j.update(y),ge=y.material;ge.visible&&g.push(y,ce,ge,G,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const ce=j.update(y),ge=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Pe.copy(ce.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(Re)),Array.isArray(ge)){const Me=ce.groups;for(let De=0,Ue=Me.length;De<Ue;De++){const Ae=Me[De],Ke=ge[Ae.materialIndex];Ke&&Ke.visible&&g.push(y,ce,Ke,G,Pe.z,Ae)}}else ge.visible&&g.push(y,ce,ge,G,Pe.z,null)}}const ee=y.children;for(let ce=0,ge=ee.length;ce<ge;ce++)Or(ee[ce],N,G,H)}function nl(y,N,G,H){const B=y.opaque,ee=y.transmissive,ce=y.transparent;m.setupLightsView(G),ie===!0&&te.setGlobalState(S.clippingPlanes,G),H&&we.viewport(P.copy(H)),B.length>0&&Ds(B,N,G),ee.length>0&&Ds(ee,N,G),ce.length>0&&Ds(ce,N,G),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function il(y,N,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new mi(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Rs:zn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ee=m.state.transmissionRenderTarget[H.id],ce=H.viewport||P;ee.setSize(ce.z*S.transmissionResolutionScale,ce.w*S.transmissionResolutionScale);const ge=S.getRenderTarget();S.setRenderTarget(ee),S.getClearColor(Y),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),mt&&Le.render(G);const Me=S.toneMapping;S.toneMapping=$n;const De=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ie===!0&&te.setGlobalState(S.clippingPlanes,H),Ds(y,G,H),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ae=0,Ke=N.length;Ae<Ke;Ae++){const tt=N[Ae],St=tt.object,xt=tt.geometry,Je=tt.material,Ce=tt.group;if(Je.side===an&&St.layers.test(H.layers)){const Lt=Je.side;Je.side=Yt,Je.needsUpdate=!0,sl(St,G,H,xt,Je,Ce),Je.side=Lt,Je.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}S.setRenderTarget(ge),S.setClearColor(Y,Z),De!==void 0&&(H.viewport=De),S.toneMapping=Me}function Ds(y,N,G){const H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ee=y.length;B<ee;B++){const ce=y[B],ge=ce.object,Me=ce.geometry,De=H===null?ce.material:H,Ue=ce.group;ge.layers.test(G.layers)&&sl(ge,N,G,Me,De,Ue)}}function sl(y,N,G,H,B,ee){y.onBeforeRender(S,N,G,H,B,ee),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(S,N,G,H,y,ee),B.transparent===!0&&B.side===an&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,S.renderBufferDirect(G,N,H,B,y,ee),B.side=Fn,B.needsUpdate=!0,S.renderBufferDirect(G,N,H,B,y,ee),B.side=an):S.renderBufferDirect(G,N,H,B,y,ee),y.onAfterRender(S,N,G,H,B,ee)}function Us(y,N,G){N.isScene!==!0&&(N=pt);const H=Ee.get(y),B=m.state.lights,ee=m.state.shadowsArray,ce=B.state.version,ge=ye.getParameters(y,B.state,ee,N,G),Me=ye.getProgramCacheKey(ge);let De=H.programs;H.environment=y.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(y.isMeshStandardMaterial?O:v).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Fe),De=new Map,H.programs=De);let Ue=De.get(Me);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===ce)return ol(y,ge),Ue}else ge.uniforms=ye.getUniforms(y),y.onBeforeCompile(ge,S),Ue=ye.acquireProgram(ge,Me),De.set(Me,Ue),H.uniforms=ge.uniforms;const Ae=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ae.clippingPlanes=te.uniform),ol(y,ge),H.needsLights=bf(y),H.lightsStateVersion=ce,H.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function rl(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=dr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function ol(y,N){const G=Ee.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Sf(y,N,G,H,B){N.isScene!==!0&&(N=pt),T.resetTextureUnits();const ee=N.fog,ce=H.isMeshStandardMaterial?N.environment:null,ge=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$i,Me=(H.isMeshStandardMaterial?O:v).get(H.envMap||ce),De=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,tt=!!G.morphAttributes.color;let St=$n;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(St=S.toneMapping);const xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=xt!==void 0?xt.length:0,Ce=Ee.get(H),Lt=m.state.lights;if(ie===!0&&(me===!0||y!==_)){const kt=y===_&&H.id===b;te.setState(H,y,kt)}let nt=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Lt.state.version||Ce.outputColorSpace!==ge||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Me||H.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==De||Ce.vertexTangents!==Ue||Ce.morphTargets!==Ae||Ce.morphNormals!==Ke||Ce.morphColors!==tt||Ce.toneMapping!==St||Ce.morphTargetsCount!==Je)&&(nt=!0):(nt=!0,Ce.__version=H.version);let cn=Ce.currentProgram;nt===!0&&(cn=Us(H,N,B));let Mi=!1,Zt=!1,as=!1;const ht=cn.getUniforms(),nn=Ce.uniforms;if(we.useProgram(cn.program)&&(Mi=!0,Zt=!0,as=!0),H.id!==b&&(b=H.id,Zt=!0),Mi||_!==y){we.buffers.depth.getReversed()?(se.copy(y.projectionMatrix),Iu(se),Du(se),ht.setValue(D,"projectionMatrix",se)):ht.setValue(D,"projectionMatrix",y.projectionMatrix),ht.setValue(D,"viewMatrix",y.matrixWorldInverse);const Wt=ht.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,Ve.setFromMatrixPosition(y.matrixWorld)),Ye.logarithmicDepthBuffer&&ht.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),_!==y&&(_=y,Zt=!0,as=!0)}if(B.isSkinnedMesh){ht.setOptional(D,B,"bindMatrix"),ht.setOptional(D,B,"bindMatrixInverse");const kt=B.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ht.setValue(D,"boneTexture",kt.boneTexture,T))}B.isBatchedMesh&&(ht.setOptional(D,B,"batchingTexture"),ht.setValue(D,"batchingTexture",B._matricesTexture,T),ht.setOptional(D,B,"batchingIdTexture"),ht.setValue(D,"batchingIdTexture",B._indirectTexture,T),ht.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(D,"batchingColorTexture",B._colorsTexture,T));const sn=G.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Ie.update(B,G,cn),(Zt||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,ht.setValue(D,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(nn.envMap.value=Me,nn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),Zt&&(ht.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&yf(nn,as),ee&&H.fog===!0&&fe.refreshFogUniforms(nn,ee),fe.refreshMaterialUniforms(nn,H,V,J,m.state.transmissionRenderTarget[y.id]),dr.upload(D,rl(Ce),nn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(dr.upload(D,rl(Ce),nn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(D,"center",B.center),ht.setValue(D,"modelViewMatrix",B.modelViewMatrix),ht.setValue(D,"normalMatrix",B.normalMatrix),ht.setValue(D,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kt=H.uniformsGroups;for(let Wt=0,kr=kt.length;Wt<kr;Wt++){const ti=kt[Wt];U.update(ti,cn),U.bind(ti,cn)}}return cn}function yf(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function bf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,N,G){Ee.get(y.texture).__webglTexture=N,Ee.get(y.depthTexture).__webglTexture=G;const H=Ee.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const G=Ee.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const Ef=D.createFramebuffer();this.setRenderTarget=function(y,N=0,G=0){I=y,C=N,A=G;let H=!0,B=null,ee=!1,ce=!1;if(y){const Me=Ee.get(y);if(Me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(Me.__hasExternalTextures)T.rebindTextures(y,Ee.get(y.texture).__webglTexture,Ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ae=y.depthTexture;if(Me.__boundDepthTexture!==Ae){if(Ae!==null&&Ee.has(Ae)&&(y.width!==Ae.image.width||y.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ce=!0);const Ue=Ee.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?B=Ue[N][G]:B=Ue[N],ee=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=Ee.get(y).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[G]:B=Ue,P.copy(y.viewport),z.copy(y.scissor),k=y.scissorTest}else P.copy(pe).multiplyScalar(V).floor(),z.copy(Ne).multiplyScalar(V).floor(),k=Ze;if(G!==0&&(B=Ef),we.bindFramebuffer(D.FRAMEBUFFER,B)&&H&&we.drawBuffers(y,B),we.viewport(P),we.scissor(z),we.setScissorTest(k),ee){const Me=Ee.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,G)}else if(ce){const Me=Ee.get(y.texture),De=N;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,G,De)}else if(y!==null&&G!==0){const Me=Ee.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(y,N,G,H,B,ee,ce){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){we.bindFramebuffer(D.FRAMEBUFFER,ge);try{const Me=y.texture,De=Me.format,Ue=Me.type;if(!Ye.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&G>=0&&G<=y.height-B&&D.readPixels(N,G,H,B,ze.convert(De),ze.convert(Ue),ee)}finally{const Me=I!==null?Ee.get(I).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(y,N,G,H,B,ee,ce){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){const Me=y.texture,De=Me.format,Ue=Me.type;if(!Ye.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-H&&G>=0&&G<=y.height-B){we.bindFramebuffer(D.FRAMEBUFFER,ge);const Ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.bufferData(D.PIXEL_PACK_BUFFER,ee.byteLength,D.STREAM_READ),D.readPixels(N,G,H,B,ze.convert(De),ze.convert(Ue),0);const Ke=I!==null?Ee.get(I).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Ke);const tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lu(D,tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ee),D.deleteBuffer(Ae),D.deleteSync(tt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,G=0){y.isTexture!==!0&&(li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const H=Math.pow(2,-G),B=Math.floor(y.image.width*H),ee=Math.floor(y.image.height*H),ce=N!==null?N.x:0,ge=N!==null?N.y:0;T.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ce,ge,B,ee),we.unbindTexture()};const wf=D.createFramebuffer(),Tf=D.createFramebuffer();this.copyTextureToTexture=function(y,N,G=null,H=null,B=0,ee=null){y.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],N=arguments[2],ee=arguments[3]||0,G=null),ee===null&&(B!==0?(li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=B,B=0):ee=0);let ce,ge,Me,De,Ue,Ae,Ke,tt,St;const xt=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(G!==null)ce=G.max.x-G.min.x,ge=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Ue=G.min.y,Ae=G.isBox3?G.min.z:0;else{const sn=Math.pow(2,-B);ce=Math.floor(xt.width*sn),ge=Math.floor(xt.height*sn),y.isDataArrayTexture?Me=xt.depth:y.isData3DTexture?Me=Math.floor(xt.depth*sn):Me=1,De=0,Ue=0,Ae=0}H!==null?(Ke=H.x,tt=H.y,St=H.z):(Ke=0,tt=0,St=0);const Je=ze.convert(N.format),Ce=ze.convert(N.type);let Lt;N.isData3DTexture?(T.setTexture3D(N,0),Lt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Lt=D.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Mi=D.getParameter(D.UNPACK_SKIP_PIXELS),Zt=D.getParameter(D.UNPACK_SKIP_ROWS),as=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae);const ht=y.isDataArrayTexture||y.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const sn=Ee.get(y),kt=Ee.get(N),Wt=Ee.get(sn.__renderTarget),kr=Ee.get(kt.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,Wt.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let ti=0;ti<Me;ti++)ht&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(y).__webglTexture,B,Ae+ti),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,ee,St+ti)),D.blitFramebuffer(De,Ue,ce,ge,Ke,tt,ce,ge,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||Ee.has(y)){const sn=Ee.get(y),kt=Ee.get(N);we.bindFramebuffer(D.READ_FRAMEBUFFER,wf),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tf);for(let Wt=0;Wt<Me;Wt++)ht?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,B,Ae+Wt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,B),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,ee,St+Wt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,ee),B!==0?D.blitFramebuffer(De,Ue,ce,ge,Ke,tt,ce,ge,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(Lt,ee,Ke,tt,St+Wt,De,Ue,ce,ge):D.copyTexSubImage2D(Lt,ee,Ke,tt,De,Ue,ce,ge);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Lt,ee,Ke,tt,St,ce,ge,Me,Je,Ce,xt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,ee,Ke,tt,St,ce,ge,Me,Je,xt.data):D.texSubImage3D(Lt,ee,Ke,tt,St,ce,ge,Me,Je,Ce,xt):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ee,Ke,tt,ce,ge,Je,Ce,xt.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ee,Ke,tt,xt.width,xt.height,Je,xt.data):D.texSubImage2D(D.TEXTURE_2D,ee,Ke,tt,ce,ge,Je,Ce,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Mi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,as),ee===0&&N.generateMipmaps&&D.generateMipmap(Lt),we.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G=null,H=null,B=0){return y.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,y=arguments[2],N=arguments[3],B=arguments[4]||0),li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,G,H,B)},this.initRenderTarget=function(y){Ee.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),we.unbindTexture()},this.resetState=function(){C=0,A=0,I=null,we.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class rg{constructor(e=24,t=24){this.w=e,this.h=t,this.c=document.createElement("canvas"),this.c.width=e,this.c.height=t,this.ctx=this.c.getContext("2d"),this.ctx.imageSmoothingEnabled=!1}rect(e,t,i,s,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.round(e),Math.round(t),Math.round(i),Math.round(s))}circle(e,t,i,s){this.ctx.fillStyle=s;const r=i*i;for(let o=Math.floor(t-i);o<=Math.ceil(t+i);o++)for(let a=Math.floor(e-i);a<=Math.ceil(e+i);a++)(a-e)*(a-e)+(o-t)*(o-t)<=r&&this.ctx.fillRect(a,o,1,1)}outline(e="#140e1c"){const t=this.ctx.getImageData(0,0,this.w,this.h),i=t.data,s=new Uint8ClampedArray(i),r=this.w,o=this.h,a=parseInt(e.slice(1,3),16),l=parseInt(e.slice(3,5),16),c=parseInt(e.slice(5,7),16),u=(f,p)=>f>=0&&p>=0&&f<r&&p<o&&s[(p*r+f)*4+3]>20;for(let f=0;f<o;f++)for(let p=0;p<r;p++){const d=(f*r+p)*4;s[d+3]<=20&&(u(p-1,f)||u(p+1,f)||u(p,f-1)||u(p,f+1))&&(i[d]=a,i[d+1]=l,i[d+2]=c,i[d+3]=255)}this.ctx.putImageData(t,0,0)}}function ef(n){const e=new rg(24,24);n(e),e.outline("#140e1c");const t=new Tr(e.c);return t.magFilter=bt,t.minFilter=bt,t.colorSpace=wt,t.generateMipmaps=!1,t.wrapS=di,t.wrapT=Sn,{tex:t,count:1,rows:1,row:0}}const tf={medkit:n=>{n.rect(5,6,14,12,"#ffffff"),n.rect(10,8,4,8,"#ef4444"),n.rect(8,10,8,4,"#ef4444")},ammo:n=>{n.rect(5,7,14,11,"#f59e0b"),n.rect(6,8,12,2,"#fde047"),n.rect(9,11,6,5,"#1e293b"),n.rect(11,12,2,3,"#facc15")},key_gold:n=>{n.circle(8,12,4,"#facc15"),n.circle(8,12,1.5,"#78350f"),n.rect(11,11,9,2,"#facc15"),n.rect(16,13,2,3,"#facc15"),n.rect(19,13,2,2,"#facc15")},key_cyan:n=>{n.circle(8,12,4,"#00f5d4"),n.circle(8,12,1.5,"#0f172a"),n.rect(11,11,9,2,"#00f5d4"),n.rect(16,13,2,3,"#00f5d4"),n.rect(19,13,2,2,"#00f5d4")},weapon_box:n=>{n.rect(4,6,16,12,"#ff006e"),n.rect(6,8,12,8,"#ffbe0b"),n.rect(10,9,4,6,"#3a86ff")}},qn={hero:null,enemies:{},hostages:{},pickups:{}},og=new mh;function ag(n){return n.magFilter=bt,n.minFilter=bt,n.colorSpace=wt,n.generateMipmaps=!1,n.wrapS=di,n.wrapT=Sn,n.needsUpdate=!0,n}function ir(n){return new Promise((e,t)=>{og.load(n,i=>e(ag(i)),void 0,i=>t(new Error(`Failed to load sprite atlas: ${n} (${(i==null?void 0:i.message)||i})`)))})}let sr=null,vr=!1;function qa(){return sr||(sr=(async()=>{const n=await fetch("./sprites/manifest.json");if(!n.ok)throw new Error(`Failed to load ./sprites/manifest.json: ${n.status}`);const e=await n.json(),[t,i,s,r]=await Promise.all([ir(`./sprites/${e.hero.file}`),ir(`./sprites/${e.boss.file}`),ir(`./sprites/${e.enemies.file}`),ir(`./sprites/${e.neighbors.file}`)]);qn.hero={tex:t,count:e.hero.frames,rows:1,row:0};const o=e.enemies.rows,a=e.enemies.frames;for(const[u,f]of Object.entries(e.enemies.keys))qn.enemies[u]={tex:s,count:a,rows:o,row:f};qn.enemies.martian_overlord={tex:i,count:e.boss.frames,rows:1,row:0};const l=e.neighbors.rows,c=e.neighbors.frames;for(const[u,f]of Object.entries(e.neighbors.keys))qn.hostages[u]={tex:r,count:c,rows:l,row:f};if(!vr){for(const[u,f]of Object.entries(tf))qn.pickups[u]=ef(f);vr=!0}return qn})(),sr)}function lg(){if(!vr){for(const[n,e]of Object.entries(tf))qn.pickups[n]=ef(e);vr=!0}return qa(),qn}const nf=new Ls(.55,16);nf.rotateX(-Math.PI/2);const cg=new vt({color:591634,transparent:!0,opacity:.44,depthWrite:!1}),fg=new Qn(1,1);function Mr(n,e=2.65){const t=new Xt,i=(n==null?void 0:n.count)||1,s=(n==null?void 0:n.rows)||1,r=(n==null?void 0:n.row)||0,o=n.tex.clone();o.magFilter=bt,o.minFilter=bt,o.colorSpace=wt,o.generateMipmaps=!1,o.wrapS=di,o.wrapT=Sn,o.needsUpdate=!0;const a=1/s,l=(s-1-r)/s;o.repeat.set(1/i,a),o.offset.set(0,l);const c=new vt({map:o,transparent:!0,alphaTest:.35,side:Fn}),u=new be(fg,c);u.scale.set(e,e,1),u.rotation.x=-.52,u.position.y=e*.44,t.add(u);const f=new be(nf,cg);f.scale.setScalar(e*.46),f.position.y=.035,t.add(f);let p=0,d=1;return{group:t,mesh:u,mat:c,tex:o,shadow:f,count:i,baseSize:e,setFrame(h){const x=((h|0)%i+i)%i;p=x,d>=0?(o.repeat.set(1/i,a),o.offset.set(x/i,l)):(o.repeat.set(-1/i,a),o.offset.set((x+1)/i,l))},setFacing(h){const x=h<-.05?-1:h>.05?1:d;x!==d&&(d=x,this.setFrame(p))},setFlash(h,x=16777215){h?(c.color.setHex(x),c.color.multiplyScalar(2.4)):c.color.setHex(16777215)},setHop(h,x=.14){const g=Math.abs(Math.sin(h))*x;u.position.y=e*.44+g;const m=e*(1+Math.cos(h*2)*.04),E=e*(1-Math.cos(h*2)*.04);u.scale.set(m,E,1)},dispose(){o.dispose(),c.dispose()}}}function ug(n,e="#ff006e",t="#ffffff"){const i=document.createElement("canvas");i.width=96,i.height=36;const s=i.getContext("2d");s.fillStyle="#140e1c",s.fillRect(2,2,92,32),s.fillStyle=e,s.fillRect(5,5,86,26),s.fillStyle=t,s.font="bold 20px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(n,48,19);const r=new Tr(i);r.magFilter=bt,r.colorSpace=wt;const o=new vt({map:r,transparent:!0,depthTest:!1}),a=new be(new Qn(1.45,.54),o);return a.rotation.x=-.52,a.renderOrder=20,a}const Ot=[{id:"soaker",key:"1",name:"水枪 Super Soaker",shortName:"水枪",icon:"🔫",color:"#00e5ff",infinite:!0,startAmmo:999,maxAmmo:999,ammoPickup:0,cooldown:.14,damage:18,speed:26,range:19,count:1,spreadDeg:3,knockback:3.2,kind:"bolt",desc:"无限连发直线水柱"},{id:"soda",key:"2",name:"摇晃汽水罐 Soda Can",shortName:"汽水罐",icon:"🥫",color:"#ff3b5c",infinite:!1,startAmmo:24,maxAmmo:60,ammoPickup:14,cooldown:.52,damage:64,speed:15.5,range:16,aoeRadius:4.1,breaksHedge:!0,knockback:9,kind:"lob",desc:"高抛物线爆炸·破树篱"},{id:"banana",key:"3",name:"回旋香蕉 Boomerang",shortName:"香蕉",icon:"🍌",color:"#ffe135",infinite:!1,startAmmo:28,maxAmmo:70,ammoPickup:16,cooldown:.36,damage:34,speed:21,range:15,stun:.85,knockback:4.5,kind:"boomerang",desc:"曲线回旋穿透·滑倒眩晕"},{id:"bat",key:"4",name:"铝制棒球棍 Bat",shortName:"棒球棍",icon:"🏏",color:"#ff9f1c",infinite:!1,startAmmo:45,maxAmmo:99,ammoPickup:22,cooldown:.34,damage:56,range:3.8,arcDeg:130,stun:1.1,knockback:14.5,deflects:!0,kind:"melee",desc:"130°重击击飞·反弹敌弹"},{id:"vacuum",key:"5",name:"强力吸尘器 Vacuum",shortName:"吸尘器",icon:"🌪️",color:"#c084fc",infinite:!1,startAmmo:80,maxAmmo:160,ammoPickup:45,cooldown:.1,damage:15,smallBonus:2.6,range:8.8,arcDeg:52,pullForce:15.5,kind:"suction",desc:"52°强力吸风·绞杀小怪"},{id:"frisbee",key:"6",name:"三连发飞盘 Frisbee",shortName:"三连飞盘",icon:"🥏",color:"#39ff14",infinite:!1,startAmmo:30,maxAmmo:75,ammoPickup:18,cooldown:.34,damage:26,speed:23,range:24,count:3,spreadDeg:34,bounces:3,knockback:3.5,kind:"ricochet",desc:"3发34°扇形·碰墙3次反弹"},{id:"candle",key:"7",name:"罗马焰火筒 Candle",shortName:"罗马焰火",icon:"🎇",color:"#ff6d00",infinite:!1,startAmmo:22,maxAmmo:60,ammoPickup:14,cooldown:.44,damage:24,burnDamage:16,speed:20,range:14.5,count:5,spreadDeg:48,knockback:4,kind:"fireburst",desc:"5发48°火焰散射·灼烧"},{id:"mower",key:"8",name:"割草机飞刃 Mower",shortName:"割草飞刃",icon:"⚙️",color:"#94a3b8",infinite:!1,startAmmo:16,maxAmmo:45,ammoPickup:10,cooldown:.56,damage:62,speed:17.5,range:22,radius:1.15,breaksHedge:!0,pierce:!0,knockback:7.5,kind:"blade",desc:"宽幅穿透钢刃·粉碎树篱"},{id:"toaster",key:"9",name:"烤面包机炮 Toaster",shortName:"吐司双炮",icon:"🍞",color:"#f59e0b",infinite:!1,startAmmo:32,maxAmmo:80,ammoPickup:18,cooldown:.3,damage:44,speed:30,range:21,count:2,parallelGap:.62,knockback:6.5,kind:"dual_parallel",desc:"双发平行高速焦脆吐司"},{id:"boombox",key:"0",name:"大收录机 Boombox",shortName:"大收录机",icon:"📻",color:"#ff0099",infinite:!1,startAmmo:12,maxAmmo:30,ammoPickup:7,cooldown:.78,damage:88,radius:7.6,stun:1.2,knockback:16,kind:"radial",desc:"360°全屏低音震荡波"}],hg=Object.fromEntries(Ot.map(n=>[n.id,n])),sf={lawn_zombie:{name:"草坪僵尸",hp:42,speed:3.3,size:1.65,dmg:12,score:100,ai:"shamble"},punk_zombie:{name:"朋克僵尸",hp:38,speed:5.5,size:1.65,dmg:14,score:140,ai:"rush"},mud_crawler:{name:"泥地爬行尸",hp:30,speed:4.9,size:1.35,dmg:10,score:120,ai:"rush",small:!0},killer_doll:{name:"红发鬼娃娃",hp:34,speed:6.2,size:1.25,dmg:15,score:180,ai:"lunge",small:!0},chainsaw_maniac:{name:"电锯狂魔",hp:165,speed:4,size:2.15,dmg:24,score:380,ai:"chainsaw",breaksHedge:!0},killer_clown:{name:"小丑炸弹客",hp:62,speed:3.6,size:1.75,dmg:14,score:220,ai:"lobber",projCol:16708551,fireRate:2.3},pumpkin_head:{name:"无头南瓜人",hp:78,speed:3.8,size:1.85,dmg:16,score:250,ai:"lobber",projCol:16739584,fireRate:2},giant_ant:{name:"巨型红蚁",hp:28,speed:5.8,size:1.3,dmg:10,score:110,ai:"rush",small:!0},gill_man:{name:"黑湖鱼人",hp:82,speed:4.3,size:1.9,dmg:16,score:260,ai:"shooter",projCol:62932,fireRate:1.9},swamp_blob:{name:"沼泽黏液怪",hp:65,speed:3.1,size:1.75,dmg:14,score:200,ai:"splitter",splitsInto:"swamp_blob_mini"},swamp_blob_mini:{name:"小黏液怪",hp:24,speed:4.8,size:1.15,dmg:9,score:75,ai:"rush",small:!0},venus_flytrap:{name:"食人魔花",hp:92,speed:0,size:1.95,dmg:18,score:240,ai:"turret",projCol:8449433,fireRate:1.7},skeleton_pirate:{name:"海盗骷髅",hp:58,speed:4.4,size:1.7,dmg:15,score:210,ai:"shooter",projCol:16317180,fireRate:2.1},toxic_frog:{name:"剧毒巨蛙",hp:64,speed:4.6,size:1.65,dmg:16,score:230,ai:"leaper"},swamp_ghoul:{name:"提灯沼泽鬼",hp:70,speed:3.9,size:1.75,dmg:15,score:220,ai:"shamble"},dracula_vamp:{name:"德古拉伯爵",hp:145,speed:4.4,size:2,dmg:20,score:420,ai:"teleport",projCol:16711765,fireRate:1.65},vamp_bat:{name:"吸血魔蝠",hp:24,speed:6.8,size:1.25,dmg:10,score:110,ai:"rush",small:!0,flying:!0},frankenstein:{name:"科学怪人",hp:210,speed:3,size:2.35,dmg:26,score:460,ai:"stomp"},werewolf:{name:"嗜血狼人",hp:98,speed:6.1,size:1.95,dmg:20,score:310,ai:"lunge"},haunted_armor:{name:"幽灵盔甲",hp:135,speed:3.5,size:2,dmg:19,score:320,ai:"shield",projCol:12616956,fireRate:2.2},mad_scientist:{name:"疯狂科学家",hp:68,speed:4.1,size:1.75,dmg:15,score:240,ai:"lobber",projCol:3800852,fireRate:1.95},bedsheet_ghost:{name:"穿墙白床单鬼",hp:52,speed:4.2,size:1.7,dmg:14,score:230,ai:"ghost",flying:!0},mummy:{name:"诅咒木乃伊",hp:120,speed:3.1,size:1.9,dmg:18,score:280,ai:"mummy"},anubis_guard:{name:"阿努比斯卫士",hp:125,speed:4.2,size:2.05,dmg:18,score:350,ai:"twinbeam",projCol:62932,fireRate:1.85},giant_scorpion:{name:"沙漠巨蝎",hp:74,speed:5.2,size:1.7,dmg:16,score:250,ai:"flank",projCol:4906624,fireRate:2.1},scarab_beetle:{name:"圣甲虫战车",hp:80,speed:5.8,size:1.5,dmg:16,score:240,ai:"charger"},pharaoh_mage:{name:"法老咒术师",hp:135,speed:3.6,size:2,dmg:20,score:390,ai:"shooter",projCol:16436245,fireRate:1.5,burst:3},martian_grunt:{name:"火星射线兵",hp:72,speed:4.7,size:1.75,dmg:16,score:260,ai:"shooter",projCol:16711833,fireRate:1.65},ufo_saucer:{name:"飞碟巡逻舰",hp:115,speed:5.4,size:2.05,dmg:18,score:360,ai:"strafe",projCol:62932,fireRate:1.4,flying:!0},brain_bot:{name:"缸中大脑机甲",hp:96,speed:4.3,size:1.85,dmg:18,score:330,ai:"homing",projCol:16020150,fireRate:2},martian_overlord:{name:"火星母舰霸主 (BOSS)",hp:1150,speed:3.6,size:3.6,dmg:24,score:3e3,ai:"boss",projCol:16711833,fireRate:1.25,boss:!0,flying:!0}},xa=[{id:"bbq_dad",name:"烤肉老爸 BBQ Dad",bonus:500},{id:"cheerleader",name:"啦啦队长 Cheerleader",bonus:550},{id:"tricycle_baby",name:"三轮车宝宝 Trike Baby",bonus:700},{id:"granny",name:"日光浴奶奶 Granny",bonus:600},{id:"nerd_kid",name:"漫画书呆子 Nerd Kid",bonus:500},{id:"dog_walker",name:"遛狗邻居 Dog Walker",bonus:550},{id:"mailman",name:"邮递员 Mailman",bonus:500},{id:"lifeguard",name:"泳池救生员 Lifeguard",bonus:600},{id:"pizza_guy",name:"披萨小哥 Pizza Guy",bonus:650},{id:"tourist",name:"夏威夷游客 Tourist",bonus:600}],et=46;function Se(n,e,t,i,s="wall",r=!1,o=null){return{x:n,z:e,w:t,d:i,style:s,destructible:r,gateColor:o}}function R(n,e,t,i=0,s=1){return{x:n,z:e,kind:t,rotY:i,scale:s}}const Hi=[{id:0,code:"TAPE 01",title:"鬼影郊区 · SUBURBAN NIGHTMARE",subtitle:"午夜草坪大逃亡 · 拯救10位邻居",biome:"suburb",skyColor:1713732,fogColor:2109778,sunColor:16773332,ambientColor:8099528,groundPrimary:"#4ea844",groundRoad:"#434a59",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["lawn_zombie","punk_zombie","mud_crawler","killer_doll","chainsaw_maniac","killer_clown","pumpkin_head","giant_ant"],waveInterval:6.2,maxActiveEnemies:26,roads:[{x:0,z:0,w:8.4,d:88},{x:0,z:10,w:86,d:10},{x:0,z:-18,w:86,d:10}],waterZones:[{x:26,z:-32,w:14,d:10,color:54527,toxic:!1,label:"pool"}],walls:[Se(-26,26,16,2.2,"fence"),Se(-36,19,2.2,14,"fence"),Se(-16,20,2.2,10,"hedge",!0),Se(-26,36,12,2.4,"hedge",!0),Se(26,26,16,2.2,"house_wall"),Se(36,19,2.2,14,"fence"),Se(16,28,2.2,10,"gate",!1,"gold"),Se(-26,-4,18,2.4,"hedge",!0),Se(-14,-10,2.4,12,"hedge",!0),Se(-32,-28,16,2.2,"house_wall"),Se(-18,-32,2.2,12,"gate",!1,"cyan"),Se(14,-4,16,2.2,"fence"),Se(38,-28,2.4,16,"hedge",!0),Se(22,-4,2.4,10,"hedge",!0),Se(-9,26,2.2,8,"hedge",!0),Se(9,-6,2.2,8,"hedge",!0)],props:[R(-10.2,33,"suburb_house",0,1.15),R(10.2,33,"suburb_house_mint",Math.PI,1.15),R(-7.8,24,"station_wagon",Math.PI*.5,1.08),R(7.8,26,"station_wagon_red",-Math.PI*.5,1.08),R(-5.6,31,"street_lamp"),R(5.6,31,"street_lamp"),R(-5.6,20,"street_lamp"),R(5.6,20,"street_lamp"),R(-7.5,36.5,"mailbox"),R(7.5,36.5,"fire_hydrant"),R(-10.5,29,"jack_o_lantern"),R(10.5,29.5,"jack_o_lantern"),R(-11.5,20,"suburb_house_coral",0,1.12),R(-9.2,14,"suburb_tree",0,1.15),R(11.5,20,"suburb_house",Math.PI,1.12),R(9.2,14,"suburb_tree",1.2,1.15),R(-9.5,39,"lawn_flamingo"),R(9.5,39,"lawn_flamingo"),R(-11,17,"bbq_grill"),R(11,17,"wood_crate"),R(-28,30,"suburb_house_coral",0,1.1),R(28,30,"suburb_house",Math.PI,1.1),R(-28,17,"suburb_tree",.4,1.15),R(28,17,"station_wagon_green",0,1),R(-22,34,"bbq_grill"),R(22,34,"umbrella_chair"),R(-19,25,"jack_o_lantern"),R(19,25,"mailbox"),R(-38,28,"suburb_tree",1.1,1.1),R(38,28,"suburb_tree",2,1.1),R(-26,-2,"suburb_house_mint",0,1.12),R(26,-2,"suburb_house_coral",Math.PI,1.12),R(-12,2,"station_wagon_red",0,1),R(12,2,"station_wagon",Math.PI,1),R(-7.2,3,"street_lamp"),R(7.2,3,"street_lamp"),R(-7.2,-10,"street_lamp"),R(7.2,-10,"street_lamp"),R(-7.2,-26,"street_lamp"),R(7.2,-26,"street_lamp"),R(-16,-6,"suburb_tree",.6,1.1),R(16,-6,"suburb_tree",1.9,1.1),R(-36,-4,"suburb_house",Math.PI*.5,1.05),R(36,-4,"suburb_house_mint",-Math.PI*.5,1.05),R(18,-32,"umbrella_chair",.3),R(35,-32,"umbrella_chair",-.5),R(26,-24,"bbq_grill"),R(20,-25,"lawn_flamingo"),R(32,-25,"lawn_flamingo"),R(-26,-32,"suburb_house_coral",0,1.12),R(-16,-30,"station_wagon_green",Math.PI*.5),R(-35,-28,"suburb_tree",.8,1.15),R(-12,-32,"jack_o_lantern"),R(12,-32,"jack_o_lantern"),R(-8.5,-36,"fire_hydrant"),R(8.5,-36,"mailbox"),R(-18,-14,"wood_crate"),R(18,-14,"wood_crate")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:-32,z:10},{type:"tricycle_baby",x:18,z:10},{type:"granny",x:26,z:-24},{type:"nerd_kid",x:-26,z:-10},{type:"dog_walker",x:34,z:34},{type:"mailman",x:9,z:25},{type:"lifeguard",x:26,z:-39},{type:"pizza_guy",x:-34,z:-38},{type:"tourist",x:36,z:-12}],pickups:[{kind:"key_gold",x:-34,z:34},{kind:"key_cyan",x:34,z:10},{kind:"weapon_box",weaponId:"soda",x:-10,z:24},{kind:"weapon_box",weaponId:"bat",x:12,z:20},{kind:"weapon_box",weaponId:"frisbee",x:-24,z:0},{kind:"weapon_box",weaponId:"mower",x:28,z:32},{kind:"weapon_box",weaponId:"boombox",x:-28,z:-34},{kind:"medkit",x:0,z:2},{kind:"medkit",x:-36,z:-20},{kind:"medkit",x:36,z:-24},{kind:"ammo",x:-16,z:32},{kind:"ammo",x:24,z:20},{kind:"ammo",x:-16,z:-24},{kind:"ammo",x:16,z:-32}]},{id:1,code:"TAPE 02",title:"鱼人沼泽 · GILL-MAN'S BAYOU",subtitle:"酸绿毒水与木栈道迷宫",biome:"swamp",skyColor:861728,fogColor:1258281,sunColor:12779422,ambientColor:5217658,groundPrimary:"#3c5a32",groundRoad:"#7a5430",spawn:{x:0,z:36},portal:{x:0,z:-38},roster:["gill_man","swamp_blob","venus_flytrap","skeleton_pirate","toxic_frog","swamp_ghoul","lawn_zombie","giant_ant"],waveInterval:5.8,maxActiveEnemies:28,roads:[{x:0,z:0,w:10,d:86},{x:0,z:22,w:80,d:8},{x:0,z:-4,w:80,d:8},{x:0,z:-28,w:80,d:8},{x:-30,z:0,w:8,d:68},{x:30,z:0,w:8,d:68}],waterZones:[{x:-15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:15,z:9,w:16,d:14,color:4652859,toxic:!0},{x:-15,z:-16,w:16,d:14,color:4652859,toxic:!0},{x:15,z:-16,w:16,d:14,color:4652859,toxic:!0}],walls:[Se(-36,32,12,2.2,"wood_rail"),Se(36,32,12,2.2,"wood_rail"),Se(-30,14,2.2,10,"hedge",!0),Se(30,14,2.2,10,"gate",!1,"gold"),Se(-30,-16,2.2,10,"gate",!1,"cyan"),Se(30,-16,2.2,10,"hedge",!0),Se(-16,32,10,2.2,"hedge",!0),Se(16,32,10,2.2,"hedge",!0),Se(-14,-36,12,2.2,"wood_rail"),Se(14,-36,12,2.2,"wood_rail")],props:[R(-10.2,32,"swamp_shack",.15,1.12),R(10,31,"cypress_tree",0,1.22),R(-9.2,21,"cypress_tree",1.1,1.2),R(10.2,20,"swamp_shack",-Math.PI*.85,1.12),R(-6.2,33,"lantern_post"),R(6.2,33,"lantern_post"),R(-6.2,23,"lantern_post"),R(6.2,23,"lantern_post"),R(-8.5,37,"toxic_barrel"),R(8.5,36.5,"wood_crate"),R(-9.5,27,"sunken_boat",.4),R(9.5,27,"toxic_barrel"),R(-14,15,"cypress_tree",2,1.1),R(14,15,"cypress_tree",.7,1.15),R(-28,30,"cypress_tree",.5,1.2),R(28,30,"cypress_tree",1.7,1.2),R(-34,18,"swamp_shack",Math.PI*.4,1.05),R(34,18,"swamp_shack",-Math.PI*.4,1.05),R(-22,24,"sunken_boat",-.3),R(22,24,"sunken_boat",.6),R(-20,12,"toxic_barrel"),R(20,12,"toxic_barrel"),R(-36,6,"cypress_tree",1.2,1.15),R(36,6,"cypress_tree",2.4,1.15),R(-6.2,8,"lantern_post"),R(6.2,8,"lantern_post"),R(-6.2,-6,"lantern_post"),R(6.2,-6,"lantern_post"),R(-6.2,-22,"lantern_post"),R(6.2,-22,"lantern_post"),R(-15,-2,"cypress_tree",.9,1.2),R(15,-2,"cypress_tree",2.2,1.2),R(-28,-8,"swamp_shack",.2,1.08),R(28,-8,"swamp_shack",-.2,1.08),R(-18,-16,"sunken_boat",.2),R(18,-16,"sunken_boat",-.5),R(-11,-14,"toxic_barrel"),R(11,-14,"toxic_barrel"),R(-34,-24,"cypress_tree",1.4,1.2),R(34,-24,"cypress_tree",.3,1.2),R(-20,-30,"cypress_tree",2.1,1.15),R(20,-30,"cypress_tree",.8,1.15),R(-11,-34,"lantern_post"),R(11,-34,"lantern_post"),R(-14,-36,"wood_crate"),R(14,-36,"toxic_barrel"),R(-30,-36,"swamp_shack",0,1),R(30,-36,"swamp_shack",Math.PI,1)],hostages:[{type:"bbq_dad",x:-9,z:28},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-30,z:22},{type:"granny",x:30,z:22},{type:"nerd_kid",x:-38,z:-4},{type:"dog_walker",x:38,z:-4},{type:"mailman",x:0,z:-4},{type:"lifeguard",x:-34,z:-28},{type:"pizza_guy",x:34,z:-28},{type:"tourist",x:0,z:-28}],pickups:[{kind:"key_gold",x:-38,z:10},{kind:"key_cyan",x:38,z:-16},{kind:"weapon_box",weaponId:"vacuum",x:-8,z:22},{kind:"weapon_box",weaponId:"banana",x:12,z:22},{kind:"weapon_box",weaponId:"candle",x:-30,z:-4},{kind:"weapon_box",weaponId:"toaster",x:30,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-18},{kind:"medkit",x:-20,z:22},{kind:"medkit",x:20,z:-4},{kind:"medkit",x:-20,z:-28},{kind:"ammo",x:0,z:14},{kind:"ammo",x:-30,z:8},{kind:"ammo",x:30,z:-28}]},{id:2,code:"TAPE 03",title:"德古拉古堡 · DRACULA'S CASTLE",subtitle:"红毯大殿·吸血鬼与科学怪人之夜",biome:"castle",skyColor:1445158,fogColor:2101816,sunColor:14202110,ambientColor:8149160,groundPrimary:"#363147",groundRoad:"#8f1d38",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["dracula_vamp","vamp_bat","frankenstein","werewolf","haunted_armor","mad_scientist","bedsheet_ghost","chainsaw_maniac"],waveInterval:5.5,maxActiveEnemies:30,roads:[{x:0,z:0,w:11,d:86},{x:0,z:16,w:82,d:9},{x:0,z:-14,w:82,d:9}],waterZones:[],walls:[Se(-14,24,2.4,12,"castle_wall"),Se(14,24,2.4,12,"castle_wall"),Se(-28,28,16,2.4,"castle_wall"),Se(28,28,16,2.4,"castle_wall"),Se(-14,0,2.4,16,"castle_wall"),Se(14,0,2.4,16,"castle_wall"),Se(-28,2,16,2.4,"hedge",!0),Se(28,2,16,2.4,"gate",!1,"gold"),Se(-28,-26,16,2.4,"gate",!1,"cyan"),Se(28,-26,16,2.4,"castle_wall"),Se(-14,-28,2.4,12,"castle_wall"),Se(14,-28,2.4,12,"castle_wall")],props:[R(-9.5,32,"gothic_arch",Math.PI*.5,1.16),R(9.5,32,"gothic_arch",-Math.PI*.5,1.16),R(-7.2,34,"candelabra",0,1.1),R(7.2,34,"candelabra",0,1.1),R(-7.2,24,"candelabra",0,1.1),R(7.2,24,"candelabra",0,1.1),R(-9.8,24,"bookshelf",Math.PI*.5,1.15),R(9.8,24,"bookshelf",-Math.PI*.5,1.15),R(-9.5,18,"coffin",.25,1.05),R(9.5,18,"alchemy_table",-.2,1.05),R(-12,38,"coffin",0,1),R(12,38,"alchemy_table",0,1),R(-26,30,"bookshelf",0,1.1),R(-34,30,"bookshelf",0,1.1),R(-28,22,"candelabra"),R(26,30,"coffin",.3,1.1),R(34,30,"coffin",-.2,1.1),R(28,22,"candelabra"),R(-22,10,"gothic_arch",0,1.1),R(22,10,"gothic_arch",0,1.1),R(-36,12,"alchemy_table",Math.PI*.5),R(36,12,"alchemy_table",-Math.PI*.5),R(-7.2,12,"candelabra",0,1.1),R(7.2,12,"candelabra",0,1.1),R(-7.2,0,"candelabra",0,1.1),R(7.2,0,"candelabra",0,1.1),R(-7.2,-14,"candelabra",0,1.1),R(7.2,-14,"candelabra",0,1.1),R(-12,4,"gothic_arch",Math.PI*.5,1.08),R(12,4,"gothic_arch",-Math.PI*.5,1.08),R(-12,-10,"gothic_arch",Math.PI*.5,1.08),R(12,-10,"gothic_arch",-Math.PI*.5,1.08),R(-26,-4,"bookshelf",0,1.1),R(26,-4,"coffin",0,1.1),R(-36,-10,"candelabra"),R(36,-10,"candelabra"),R(-24,-26,"gothic_arch",0,1.1),R(24,-26,"gothic_arch",0,1.1),R(-16,-24,"alchemy_table"),R(16,-24,"alchemy_table"),R(-32,-32,"coffin",.4),R(32,-32,"coffin",-.4),R(-10,-32,"candelabra",0,1.15),R(10,-32,"candelabra",0,1.15),R(-15,-36,"bookshelf",0),R(15,-36,"bookshelf",0)],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:25},{type:"tricycle_baby",x:-28,z:16},{type:"granny",x:28,z:16},{type:"nerd_kid",x:-34,z:-4},{type:"dog_walker",x:34,z:-4},{type:"mailman",x:0,z:2},{type:"lifeguard",x:-34,z:-36},{type:"pizza_guy",x:34,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:8},{kind:"key_cyan",x:36,z:-8},{kind:"weapon_box",weaponId:"frisbee",x:-8,z:22},{kind:"weapon_box",weaponId:"candle",x:8,z:22},{kind:"weapon_box",weaponId:"bat",x:-24,z:-4},{kind:"weapon_box",weaponId:"toaster",x:24,z:-4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-14},{kind:"medkit",x:-20,z:28},{kind:"medkit",x:20,z:28},{kind:"medkit",x:0,z:-10},{kind:"ammo",x:-34,z:16},{kind:"ammo",x:34,z:16},{kind:"ammo",x:-24,z:-34}]},{id:3,code:"TAPE 04",title:"木乃伊金字塔 · CURSE OF THE PYRAMID",subtitle:"黄金砂岩迷宫·圣甲虫与法老诅咒",biome:"pyramid",skyColor:2824978,fogColor:3876376,sunColor:16765312,ambientColor:13211227,groundPrimary:"#c9974c",groundRoad:"#e3ba76",spawn:{x:0,z:37},portal:{x:0,z:-38},roster:["mummy","anubis_guard","giant_scorpion","scarab_beetle","pharaoh_mage","skeleton_pirate","bedsheet_ghost","killer_doll"],waveInterval:5.2,maxActiveEnemies:32,roads:[{x:0,z:0,w:10,d:86},{x:0,z:24,w:80,d:8},{x:0,z:0,w:80,d:8},{x:0,z:-24,w:80,d:8}],waterZones:[],walls:[Se(-16,12,16,2.6,"sandstone"),Se(16,12,16,2.6,"sandstone"),Se(-16,-12,16,2.6,"sandstone"),Se(16,-12,16,2.6,"sandstone"),Se(-32,12,2.6,14,"hedge",!0),Se(32,12,2.6,14,"gate",!1,"gold"),Se(-32,-12,2.6,14,"gate",!1,"cyan"),Se(32,-12,2.6,14,"hedge",!0),Se(-22,34,14,2.6,"sandstone"),Se(22,34,14,2.6,"sandstone"),Se(-22,-34,14,2.6,"sandstone"),Se(22,-34,14,2.6,"sandstone")],props:[R(-9.2,32,"anubis_statue",Math.PI*.5,1.22),R(9.2,32,"anubis_statue",-Math.PI*.5,1.22),R(-7.2,35,"fire_brazier",0,1.1),R(7.2,35,"fire_brazier",0,1.1),R(-7.2,23,"fire_brazier",0,1.1),R(7.2,23,"fire_brazier",0,1.1),R(-9.8,22,"obelisk",0,1.18),R(9.8,22,"obelisk",0,1.18),R(-9.5,17,"treasure_chest",.4,1.05),R(9.5,17,"sarcophagus",-.2,1.05),R(0,26,"scarab_plate",0,1.05),R(-11,39,"treasure_chest",.2),R(11,39,"treasure_chest",-.3),R(-28,30,"sarcophagus",0,1.1),R(28,30,"sarcophagus",0,1.1),R(-22,24,"fire_brazier"),R(22,24,"fire_brazier"),R(-35,22,"anubis_statue",Math.PI*.5,1.1),R(35,22,"anubis_statue",-Math.PI*.5,1.1),R(-28,12,"scarab_plate"),R(28,12,"scarab_plate"),R(-36,4,"obelisk",0,1.1),R(36,4,"obelisk",0,1.1),R(-7.2,10,"fire_brazier",0,1.1),R(7.2,10,"fire_brazier",0,1.1),R(-7.2,-4,"fire_brazier",0,1.1),R(7.2,-4,"fire_brazier",0,1.1),R(-7.2,-18,"fire_brazier",0,1.1),R(7.2,-18,"fire_brazier",0,1.1),R(-12,2,"anubis_statue",Math.PI*.5,1.1),R(12,2,"anubis_statue",-Math.PI*.5,1.1),R(0,-10,"scarab_plate",0,1.1),R(-24,-8,"treasure_chest",.3),R(24,-8,"treasure_chest",-.4),R(-34,-14,"sarcophagus",Math.PI*.5),R(34,-14,"sarcophagus",Math.PI*.5),R(-16,-26,"obelisk",0,1.12),R(16,-26,"obelisk",0,1.12),R(-28,-28,"anubis_statue",0,1.15),R(28,-28,"anubis_statue",0,1.15),R(-10,-33,"fire_brazier",0,1.15),R(10,-33,"fire_brazier",0,1.15),R(-20,-35,"treasure_chest",.5),R(20,-35,"treasure_chest",-.5),R(-34,-34,"sarcophagus",0),R(34,-34,"sarcophagus",0)],hostages:[{type:"bbq_dad",x:-9,z:30},{type:"cheerleader",x:9,z:26},{type:"tricycle_baby",x:-36,z:12},{type:"granny",x:36,z:12},{type:"nerd_kid",x:-18,z:0},{type:"dog_walker",x:18,z:0},{type:"mailman",x:0,z:24},{type:"lifeguard",x:-36,z:-36},{type:"pizza_guy",x:36,z:-36},{type:"tourist",x:0,z:-24}],pickups:[{kind:"key_gold",x:-36,z:0},{kind:"key_cyan",x:36,z:0},{kind:"weapon_box",weaponId:"mower",x:-10,z:24},{kind:"weapon_box",weaponId:"vacuum",x:10,z:24},{kind:"weapon_box",weaponId:"soda",x:-24,z:24},{kind:"weapon_box",weaponId:"toaster",x:24,z:-24},{kind:"weapon_box",weaponId:"boombox",x:0,z:0},{kind:"medkit",x:-16,z:24},{kind:"medkit",x:16,z:-24},{kind:"medkit",x:0,z:-8},{kind:"ammo",x:-24,z:-24},{kind:"ammo",x:24,z:24}]},{id:4,code:"TAPE 05",title:"51区露天影院 · AREA 51 FINALE",subtitle:"外星飞碟坠毁·最终火星霸主决战！",biome:"area51",skyColor:724772,fogColor:1317690,sunColor:8454122,ambientColor:6124216,groundPrimary:"#2a3045",groundRoad:"#1b2030",spawn:{x:0,z:37},portal:{x:0,z:-38},hasBoss:!0,bossSpawn:{x:0,z:-16},roster:["martian_grunt","ufo_saucer","brain_bot","mad_scientist","chainsaw_maniac","dracula_vamp","anubis_guard","frankenstein"],waveInterval:5,maxActiveEnemies:32,roads:[{x:0,z:0,w:14,d:86},{x:0,z:16,w:84,d:10},{x:0,z:-16,w:84,d:16}],waterZones:[],walls:[Se(-24,28,16,2.4,"lab_wall"),Se(24,28,16,2.4,"lab_wall"),Se(-34,10,2.4,14,"gate",!1,"gold"),Se(34,10,2.4,14,"gate",!1,"cyan"),Se(-22,4,14,2.4,"hedge",!0),Se(22,4,14,2.4,"hedge",!0),Se(-34,-28,12,2.4,"lab_wall"),Se(34,-28,12,2.4,"lab_wall")],props:[R(-9.4,32,"retro_car",.15,1.12),R(9.4,32,"retro_car_cyan",-.15,1.12),R(-9.6,22,"crashed_ufo",.25,.92),R(9.6,22,"retro_car_yellow",-.1,1.12),R(-7.5,35,"tesla_coil",0,1),R(7.5,35,"tesla_coil",0,1),R(-7.5,25,"hazard_barrier",0,1),R(7.5,25,"hazard_barrier",0,1),R(-13,39,"snack_booth",.2,1),R(13,39,"snack_booth",-.2,1),R(-9,14,"tesla_coil",0,1.15),R(9,14,"tesla_coil",0,1.15),R(-26,28,"crashed_ufo",.4,1.05),R(26,28,"crashed_ufo",-.4,1.05),R(-28,16,"retro_car_cyan",0,1.05),R(-20,16,"retro_car_yellow",0,1.05),R(20,16,"retro_car",0,1.05),R(28,16,"retro_car_cyan",0,1.05),R(-36,24,"tesla_coil"),R(36,24,"tesla_coil"),R(-26,-2,"drive_in_screen",.2,1.05),R(26,-2,"drive_in_screen",-.2,1.05),R(-10,2,"hazard_barrier"),R(10,2,"hazard_barrier"),R(-16,-10,"retro_car_yellow",Math.PI*.1),R(16,-10,"retro_car",-Math.PI*.1),R(-34,-14,"tesla_coil",0,1.1),R(34,-14,"tesla_coil",0,1.1),R(0,-26,"drive_in_screen",0,1.18),R(-18,-26,"crashed_ufo",.2,1.05),R(18,-26,"crashed_ufo",-.3,1.05),R(-10,-34,"tesla_coil",0,1.12),R(10,-34,"tesla_coil",0,1.12),R(-28,-34,"snack_booth",0),R(28,-34,"snack_booth",0),R(-36,-26,"retro_car_cyan",.4),R(36,-26,"retro_car_yellow",-.4),R(-12,-18,"hazard_barrier"),R(12,-18,"hazard_barrier")],hostages:[{type:"bbq_dad",x:-9,z:29},{type:"cheerleader",x:9,z:24},{type:"tricycle_baby",x:-38,z:16},{type:"granny",x:38,z:16},{type:"nerd_kid",x:-20,z:14},{type:"dog_walker",x:20,z:14},{type:"mailman",x:-38,z:-18},{type:"lifeguard",x:38,z:-18},{type:"pizza_guy",x:-26,z:-36},{type:"tourist",x:26,z:-36}],pickups:[{kind:"key_gold",x:-16,z:32},{kind:"key_cyan",x:16,z:32},{kind:"weapon_box",weaponId:"toaster",x:-10,z:26},{kind:"weapon_box",weaponId:"candle",x:10,z:26},{kind:"weapon_box",weaponId:"mower",x:-28,z:0},{kind:"weapon_box",weaponId:"frisbee",x:28,z:0},{kind:"weapon_box",weaponId:"boombox",x:0,z:4},{kind:"weapon_box",weaponId:"boombox",x:0,z:-28},{kind:"medkit",x:-18,z:-16},{kind:"medkit",x:18,z:-16},{kind:"medkit",x:0,z:20},{kind:"ammo",x:-14,z:-2},{kind:"ammo",x:14,z:-2}]}],_n=0,dn=1,ne=2,re=3,Rr=new Un({vertexColors:!0}),Cr=new ch({vertexColors:!0,specular:10132122,shininess:70}),Pr=new vt({vertexColors:!0,toneMapped:!1}),dg=[1,.8,.62,.44],pg=[{dir:[1,0,0],shade:.93,corners:[{p:[1,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[1,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[1,1,0],u1:[0,1,0],u2:[0,0,-1]},{p:[1,1,1],u1:[0,1,0],u2:[0,0,1]}]},{dir:[-1,0,0],shade:.81,corners:[{p:[0,0,0],u1:[0,-1,0],u2:[0,0,-1]},{p:[0,0,1],u1:[0,-1,0],u2:[0,0,1]},{p:[0,1,1],u1:[0,1,0],u2:[0,0,1]},{p:[0,1,0],u1:[0,1,0],u2:[0,0,-1]}]},{dir:[0,1,0],shade:1.07,corners:[{p:[0,1,1],u1:[-1,0,0],u2:[0,0,1]},{p:[1,1,1],u1:[1,0,0],u2:[0,0,1]},{p:[1,1,0],u1:[1,0,0],u2:[0,0,-1]},{p:[0,1,0],u1:[-1,0,0],u2:[0,0,-1]}]},{dir:[0,-1,0],shade:.56,corners:[{p:[0,0,0],u1:[-1,0,0],u2:[0,0,-1]},{p:[1,0,0],u1:[1,0,0],u2:[0,0,-1]},{p:[1,0,1],u1:[1,0,0],u2:[0,0,1]},{p:[0,0,1],u1:[-1,0,0],u2:[0,0,1]}]},{dir:[0,0,1],shade:.96,corners:[{p:[0,0,1],u1:[-1,0,0],u2:[0,-1,0]},{p:[1,0,1],u1:[1,0,0],u2:[0,-1,0]},{p:[1,1,1],u1:[1,0,0],u2:[0,1,0]},{p:[0,1,1],u1:[-1,0,0],u2:[0,1,0]}]},{dir:[0,0,-1],shade:.75,corners:[{p:[1,0,0],u1:[1,0,0],u2:[0,-1,0]},{p:[0,0,0],u1:[-1,0,0],u2:[0,-1,0]},{p:[0,1,0],u1:[-1,0,0],u2:[0,1,0]},{p:[1,1,0],u1:[1,0,0],u2:[0,1,0]}]}];function xo(n,e,t,i=0){let s=n*374761393+e*668265263+t*2147483647+i*1597334677|0;return s=(s^s>>>13)*1274126177,s=s^s>>>16,(s>>>0)/4294967295}class Te{constructor(e,t,i,s=.08){this.nx=e|0,this.ny=t|0,this.nz=i|0,this.voxelSize=s,this.strideY=this.nx,this.strideZ=this.nx*this.ny;const r=this.nx*this.ny*this.nz;this.colors=new Uint32Array(r),this.mats=new Uint8Array(r)}_idx(e,t,i){return e+t*this.strideY+i*this.strideZ}inBounds(e,t,i){return e>=0&&e<this.nx&&t>=0&&t<this.ny&&i>=0&&i<this.nz}set(e,t,i,s,r=dn){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const o=e+t*this.strideY+i*this.strideZ;this.colors[o]=s>>>0,this.mats[o]=r}fillSphere(e,t,i,s,r,o=dn){const a=s*s,l=Math.floor(e-s),c=Math.ceil(e+s),u=Math.floor(t-s),f=Math.ceil(t+s),p=Math.floor(i-s),d=Math.ceil(i+s);for(let h=p;h<=d;h++)for(let x=u;x<=f;x++)for(let g=l;g<=c;g++){const m=g-e,E=x-t,w=h-i;m*m+E*E+w*w<=a&&this.set(g,x,h,r,o)}}fillCylinderY(e,t,i,s,r,o,a=dn){const l=i*i,c=Math.floor(e-i),u=Math.ceil(e+i),f=Math.floor(t-i),p=Math.ceil(t+i),d=Math.round(Math.min(s,r)),h=Math.round(Math.max(s,r));for(let x=f;x<=p;x++)for(let g=c;g<=u;g++){const m=g-e,E=x-t;if(m*m+E*E<=l)for(let w=d;w<=h;w++)this.set(g,w,x,o,a)}}clear(e,t,i){if(e=Math.round(e),t=Math.round(t),i=Math.round(i),e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz)return;const s=e+t*this.strideY+i*this.strideZ;this.mats[s]=_n}getMat(e,t,i){return e<0||e>=this.nx||t<0||t>=this.ny||i<0||i>=this.nz?_n:this.mats[e+t*this.strideY+i*this.strideZ]}fillBox(e,t,i,s,r,o,a,l=dn){const c=Math.max(0,Math.floor(Math.min(e,s))),u=Math.min(this.nx-1,Math.floor(Math.max(e,s))),f=Math.max(0,Math.floor(Math.min(t,r))),p=Math.min(this.ny-1,Math.floor(Math.max(t,r))),d=Math.max(0,Math.floor(Math.min(i,o))),h=Math.min(this.nz-1,Math.floor(Math.max(i,o))),x=a>>>0;for(let g=d;g<=h;g++){const m=g*this.strideZ;for(let E=f;E<=p;E++){const w=m+E*this.strideY;for(let S=c;S<=u;S++)this.colors[w+S]=x,this.mats[w+S]=l}}}carveBox(e,t,i,s,r,o){const a=Math.max(0,Math.floor(Math.min(e,s))),l=Math.min(this.nx-1,Math.floor(Math.max(e,s))),c=Math.max(0,Math.floor(Math.min(t,r))),u=Math.min(this.ny-1,Math.floor(Math.max(t,r))),f=Math.max(0,Math.floor(Math.min(i,o))),p=Math.min(this.nz-1,Math.floor(Math.max(i,o)));for(let d=f;d<=p;d++){const h=d*this.strideZ;for(let x=c;x<=u;x++){const g=h+x*this.strideY;for(let m=a;m<=l;m++)this.mats[g+m]=_n}}}fillEllipsoid(e,t,i,s,r,o,a,l=dn){const c=Math.max(0,Math.floor(e-s)),u=Math.min(this.nx-1,Math.ceil(e+s)),f=Math.max(0,Math.floor(t-r)),p=Math.min(this.ny-1,Math.ceil(t+r)),d=Math.max(0,Math.floor(i-o)),h=Math.min(this.nz-1,Math.ceil(i+o)),x=1/Math.max(.001,s),g=1/Math.max(.001,r),m=1/Math.max(.001,o),E=a>>>0;for(let w=d;w<=h;w++){const S=(w-i)*m,L=S*S,C=w*this.strideZ;for(let A=f;A<=p;A++){const I=(A-t)*g,b=I*I+L;if(b>1)continue;const _=C+A*this.strideY;for(let P=c;P<=u;P++){const z=(P-e)*x;z*z+b<=1&&(this.colors[_+P]=E,this.mats[_+P]=l)}}}}fillCylinder(e,t,i,s,r,o,a,l=dn){const c=Math.max(0,Math.floor(Math.min(t,i))),u=Math.min(this.ny-1,Math.floor(Math.max(t,i))),f=Math.max(0,Math.floor(e-r)),p=Math.min(this.nx-1,Math.ceil(e+r)),d=Math.max(0,Math.floor(s-o)),h=Math.min(this.nz-1,Math.ceil(s+o)),x=1/Math.max(.001,r),g=1/Math.max(.001,o),m=a>>>0;for(let E=d;E<=h;E++){const w=(E-s)*g,S=w*w;if(S>1)continue;const L=E*this.strideZ;for(let C=f;C<=p;C++){const A=(C-e)*x;if(A*A+S<=1)for(let I=c;I<=u;I++){const b=L+I*this.strideY+C;this.colors[b]=m,this.mats[b]=l}}}}fillCone(e,t,i,s,r,o,a,l=dn){const c=Math.max(0,Math.floor(Math.min(t,i))),u=Math.min(this.ny-1,Math.floor(Math.max(t,i))),f=Math.max(1,u-c),p=a>>>0;for(let d=c;d<=u;d++){const h=(d-c)/f,x=r+(o-r)*h;if(x<=.1)continue;const g=x*x,m=Math.max(0,Math.floor(e-x)),E=Math.min(this.nx-1,Math.ceil(e+x)),w=Math.max(0,Math.floor(s-x)),S=Math.min(this.nz-1,Math.ceil(s+x));for(let L=w;L<=S;L++){const C=L-s,A=L*this.strideZ+d*this.strideY;for(let I=m;I<=E;I++){const b=I-e;b*b+C*C<=g&&(this.colors[A+I]=p,this.mats[A+I]=l)}}}}fillLine(e,t,i,s,r,o,a,l,c=dn){const u=Math.hypot(s-e,r-t,o-i),f=Math.max(1,Math.ceil(u*2));for(let p=0;p<=f;p++){const d=p/f,h=e+(s-e)*d,x=t+(r-t)*d,g=i+(o-i)*d;a<=.6?this.set(h,x,g,l,c):this.fillEllipsoid(h,x,g,a,a,a,l,c)}}mirrorX(){const e=Math.floor(this.nx/2);for(let t=0;t<this.nz;t++){const i=t*this.strideZ;for(let s=0;s<this.ny;s++){const r=i+s*this.strideY;for(let o=0;o<e;o++){const a=this.nx-1-o;this.colors[r+a]=this.colors[r+o],this.mats[r+a]=this.mats[r+o]}}}}paintStrata(e,t=3,i=1.6,s=17){const r=e.length;for(let o=0;o<this.nz;o++){const a=o*this.strideZ;for(let l=0;l<this.ny;l++){const c=a+l*this.strideY;for(let u=0;u<this.nx;u++){const f=c+u;if(this.mats[f]!==dn)continue;const p=Math.sin(u*.24+s)*i+Math.cos(o*.29-s*.7)*i*.8,d=(xo(u,l,o,s)-.5)*.65,x=(Math.floor((l+p+d)/t)%r+r)%r;this.colors[f]=e[x]>>>0}}}}bevelEdges(e=.75,t=99,i=1){const s=[];for(let r=0;r<this.nz;r++)for(let o=i;o<this.ny;o++)for(let a=0;a<this.nx;a++){if(this.getMat(a,o,r)===_n)continue;let l=0;this.getMat(a+1,o,r)||l++,this.getMat(a-1,o,r)||l++,this.getMat(a,o+1,r)||l++,this.getMat(a,o-1,r)||l++,this.getMat(a,o,r+1)||l++,this.getMat(a,o,r-1)||l++,l>=3&&xo(a,o,r,t)<e&&s.push(this._idx(a,o,r))}for(let r=0;r<s.length;r++)this.mats[s[r]]=_n}compileGeometries(e={}){const{pivot:t=[this.nx*.5,0,this.nz*.5],emissiveBoost:i=1.68,jitterAmp:s=.045,aoStrength:r=1}=e,o={[dn]:{pos:[],nrm:[],col:[],idx:[],v:0},[ne]:{pos:[],nrm:[],col:[],idx:[],v:0},[re]:{pos:[],nrm:[],col:[],idx:[],v:0}},a=this.voxelSize,l=t[0],c=t[1],u=t[2],f=new ke,p=[1,1,1,1];for(let h=0;h<this.nz;h++){const x=h*this.strideZ;for(let g=0;g<this.ny;g++){const m=x+g*this.strideY;for(let E=0;E<this.nx;E++){const w=m+E,S=this.mats[w];if(S===_n)continue;const L=o[S],C=S===re;f.setHex(this.colors[w]);const A=f.r,I=f.g,b=f.b,_=C?1:1-s+xo(E,g,h,41)*s*2;for(let P=0;P<6;P++){const z=pg[P],k=z.dir[0],Y=z.dir[1],Z=z.dir[2],X=E+k,J=g+Y,V=h+Z;if(this.getMat(X,J,V)!==_n)continue;const ae=C?i:z.shade*_,de=z.corners;for(let Ne=0;Ne<4;Ne++){const Ze=de[Ne];let q=1;if(!C&&r>0){const me=Ze.u1,se=Ze.u2,Re=this.getMat(X+me[0],J+me[1],V+me[2])!==_n?1:0,Ve=this.getMat(X+se[0],J+se[1],V+se[2])!==_n?1:0,Pe=this.getMat(X+me[0]+se[0],J+me[1]+se[1],V+me[2]+se[2])!==_n?1:0,pt=Re&&Ve?3:Re+Ve+Pe;q=1-(1-dg[pt])*r}p[Ne]=q,L.pos.push((E+Ze.p[0]-l)*a,(g+Ze.p[1]-c)*a,(h+Ze.p[2]-u)*a),L.nrm.push(k,Y,Z);const ie=ae*q;L.col.push(A*ie,I*ie,b*ie)}const pe=L.v;p[0]+p[2]>p[1]+p[3]?L.idx.push(pe,pe+1,pe+2,pe,pe+2,pe+3):L.idx.push(pe+1,pe+2,pe+3,pe+1,pe+3,pe),L.v+=4}}}}const d=h=>{if(h.v===0)return null;const x=new jt;return x.setAttribute("position",new ut(h.pos,3)),x.setAttribute("normal",new ut(h.nrm,3)),x.setAttribute("color",new ut(h.col,3)),x.setIndex(h.idx),x.computeBoundingSphere(),x};return{matte:d(o[dn]),metal:d(o[ne]),emissive:d(o[re])}}compileGroup(e={}){const t=this.compileGeometries(e);return mg(t,e)}}function mg(n,e={}){const{castShadow:t=!0,receiveShadow:i=!0}=e,s=new Xt;let r=null;if(n.matte){const o=new be(n.matte,Rr);o.castShadow=t,o.receiveShadow=i,s.add(o),r=o}if(n.metal){const o=new be(n.metal,Cr);o.castShadow=t,o.receiveShadow=i,s.add(o),r||(r=o)}if(n.emissive){const o=new be(n.emissive,Pr);o.castShadow=!1,o.receiveShadow=!1,s.add(o)}return s.userData.solidMesh=r,s}const _o=new Map,vo=new Map;function je(n,e={}){const t=n.compileGeometries({centerXZ:!0,minYZero:!0,...e}),i=new Xt;if(t.matte){const s=new be(t.matte,Rr);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.metal){const s=new be(t.metal,Cr);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}if(t.emissive){const s=new be(t.emissive,Pr);i.add(s)}return i}function gg(n,e){return _o.has(n)||_o.set(n,e()),_o.get(n).clone()}function Mo(n,e,t,i,s,r){const o=new Te(30,26,24,.22);o.fillBox(1,0,2,28,1,21,6583435),o.fillBox(2,2,3,27,2,20,9741240);for(let l=3;l<=14;l++){const c=l%2===0?n:e;o.fillBox(2,l,3,27,l,20,c)}for(const[l,c]of[[2,3],[27,3],[2,20],[27,20]])o.fillBox(l,3,c,l,14,c,16777215);o.fillBox(8,0,21,18,1,23,7893356),o.fillBox(11,0,23,15,0,23,14078929),o.fillBox(8,2,23,8,8,23,16777215),o.fillBox(18,2,23,18,8,23,16777215),o.fillBox(8,4,21,10,4,23,16777215),o.fillBox(16,4,21,18,4,23,16777215);for(let l=7;l<=19;l++){const c=l%2===0?r:16777215;o.fillBox(l,9,21,l,9,22,c),o.fillBox(l,8,23,l,8,23,c)}o.fillBox(11,2,20,15,8,20,16777215),o.fillBox(12,2,20,14,7,20,r),o.set(14,5,21,16436245,ne),o.set(16,7,21,16769333,re),o.fillBox(20,2,20,26,8,20,14870768);for(let l=3;l<=7;l+=2)o.fillBox(20,l,20,26,l,20,9741240);o.fillBox(21,7,20,25,7,20,16707722,re);const a=(l,c,u)=>{o.fillBox(l-1,c,u,l-1,c+3,u,s),o.fillBox(l+4,c,u,l+4,c+3,u,s),o.fillBox(l,c,u,l+3,c+3,u,16777215),o.fillBox(l,c+1,u,l+3,c+2,u,16772984,re),o.fillBox(l+1,c,u,l+2,c+3,u,16772984,re),o.set(l+1,c+1,u,16777215),o.fillBox(l-1,c-1,u+1,l+4,c-1,u+1,16777215)};a(4,4,20),a(4,10,20),a(12,10,20),a(21,10,20);for(const l of[7,14])o.fillBox(2,5,l,2,8,l+3,16772984,re),o.fillBox(27,5,l,27,8,l+3,16772984,re);for(let l=0;l<=9;l++){const c=14+l,u=1+l,f=22-l;if(u>f)break;const p=l%2===0?t:i;o.fillBox(1,c,u,28,c,f,p),l>0&&l<9&&(o.fillBox(2,c,u+1,2,c,f-1,n),o.fillBox(27,c,u+1,27,c,f-1,n))}return o.fillBox(1,23,11,28,23,12,16317180),o.fillBox(22,16,6,25,25,9,10033947),o.fillBox(21,25,5,26,25,10,8330525),o.clear(23,25,7),o.clear(24,25,8),je(o)}function So(n,e){const t=new Te(24,12,12,.18);for(const[i,s]of[[4,1],[4,10],[18,1],[18,10]])t.fillBox(i-1,0,s,i+1,2,s,1579035),t.set(i,1,s,14870768,ne);return t.fillBox(1,2,1,22,2,10,3359061,ne),t.fillBox(0,2,1,1,3,10,14870768,ne),t.fillBox(22,2,1,23,3,10,14870768,ne),t.fillBox(1,3,1,22,6,10,n),t.fillBox(4,3,1,20,5,1,9584654),t.fillBox(4,3,10,20,5,10,9584654),t.fillBox(4,5,1,20,5,1,14251782),t.fillBox(4,5,10,20,5,10,14251782),t.fillBox(7,7,2,20,10,9,959977,ne),t.fillBox(7,7,2,7,10,2,n),t.fillBox(7,7,9,7,10,9,n),t.fillBox(13,7,2,13,10,2,n),t.fillBox(13,7,9,13,10,9,n),t.fillBox(20,7,2,20,10,9,n),t.fillBox(6,10,2,20,10,9,e),t.fillBox(9,11,3,18,11,3,13358561,ne),t.fillBox(9,11,8,18,11,8,13358561,ne),t.fillBox(1,4,2,1,5,3,16707722,re),t.fillBox(1,4,8,1,5,9,16707722,re),t.fillBox(22,4,2,22,5,3,16711748,re),t.fillBox(22,4,8,22,5,9,16711748,re),je(t)}function xg(){const n=new Te(10,28,10,.16);return n.fillBox(3,0,3,6,2,6,1976635,ne),n.fillBox(4,3,4,5,22,5,988970,ne),n.fillBox(2,22,2,7,22,7,1976635,ne),n.fillBox(3,23,3,6,25,6,16774064,re),n.fillBox(2,26,2,7,26,7,988970,ne),n.fillBox(4,27,4,5,27,5,16436245,ne),je(n)}function _g(){const n=new Te(18,24,18,.18);return n.fillBox(7,0,7,10,1,10,6044193),n.fillBox(8,2,8,9,10,9,7029795),n.fillBox(6,8,8,11,9,9,7029795),n.fillSphere(9,14,9,6.2,2980395),n.fillSphere(6,13,8,4.2,3710004),n.fillSphere(12,13,10,4.2,2451748),n.fillSphere(9,18,9,4.6,5030981),n.fillSphere(8,20,8,2.8,7528549),je(n)}function vg(){const n=new Te(12,12,12,.14);return n.fillBox(3,0,3,3,5,3,9741240,ne),n.fillBox(8,0,3,8,5,3,9741240,ne),n.fillBox(5,0,8,6,5,8,9741240,ne),n.fillCylinderY(5.5,5.5,4.2,5,8,14427686,ne),n.fillCylinderY(5.5,5.5,3.2,8,8,16733440,re),n.fillBox(4,9,5,7,9,6,8138002),je(n)}function Mg(){const n=new Te(16,18,16,.16);n.fillBox(2,1,8,13,2,13,16777215),n.fillBox(2,2,9,13,2,12,3718648),n.fillBox(2,3,8,4,6,13,959977),n.fillBox(7,0,6,8,14,7,14870768,ne);for(let e=1;e<=14;e++)for(let t=1;t<=14;t++){const i=Math.hypot(e-7.5,t-6.5);if(i<=6.5){const s=15-Math.floor(i*.45),r=Math.atan2(t-6.5,e-7.5),o=Math.floor((r+Math.PI)/(Math.PI/4))%2===0;n.set(e,s,t,o?16711790:16777215)}}return je(n)}function Sg(){const n=new Te(9,9,9,.14);return n.fillSphere(4,4,4,3.6,16739584),n.fillBox(4,7,4,4,8,4,2278750),n.set(2,5,7,16769333,re),n.set(6,5,7,16769333,re),n.fillBox(2,2,7,6,3,7,16769333,re),n.set(4,3,7,16739584),je(n)}function yg(){const n=new Te(8,11,8,.13);return n.fillBox(2,0,2,5,1,5,10033947,ne),n.fillBox(2,2,2,5,7,5,15680580,ne),n.fillBox(1,5,3,6,6,4,16436245,ne),n.fillBox(2,8,2,5,9,5,14427686,ne),n.fillBox(3,10,3,4,10,4,16436245,ne),je(n)}function bg(){const n=new Te(8,13,10,.13);return n.fillBox(3,0,4,4,8,5,7877903),n.fillBox(2,9,2,5,12,8,2450411,ne),n.fillBox(6,10,5,6,12,6,15680580),je(n)}function Eg(){const n=new Te(8,12,8,.12);return n.fillBox(4,0,4,4,5,4,13358561,ne),n.fillBox(2,5,3,6,7,5,16731558),n.fillBox(5,8,4,6,11,4,16731558),n.set(7,10,4,1120295),je(n)}function fc(){const n=new Te(10,10,10,.16);n.fillBox(0,0,0,9,9,9,10576391),n.fillBox(1,1,0,8,8,9,13273604),n.fillBox(0,1,1,9,8,8,13273604);for(let e=1;e<=8;e++)n.set(e,e,0,7877903),n.set(e,e,9,7877903),n.set(0,e,e,7877903),n.set(9,e,e,7877903);return je(n)}function wg(){const n=new Te(20,32,20,.19);n.fillCylinderY(10,10,5.2,0,2,4140574),n.fillCylinderY(10,10,3.6,3,6,5126436),n.fillBox(5,0,9,14,2,10,3811352),n.fillBox(9,0,5,10,2,14,3811352);for(let e=6;e<=20;e++){const t=Math.round(Math.sin(e*.35)*1.4),i=Math.round(Math.cos(e*.3)*1.2);n.fillBox(9+t,e,9+i,11+t,e,11+i,e%2===0?5389350:4337437)}n.fillBox(4,18,9,15,19,10,4337437),n.fillBox(9,19,4,10,20,15,4337437),n.fillSphere(10,24,10,6.8,1985835),n.fillSphere(6,22,8,4.6,2778680),n.fillSphere(14,22,12,4.6,2184238),n.fillSphere(10,27,10,4.5,3833156);for(const[e,t,i]of[[4,8,9],[15,9,10],[8,4,8],[11,15,11],[6,13,7],[13,6,8]])for(let s=0;s<i;s++)n.set(e,20-s,t,s%2===0?8694156:5405039);return je(n)}function Tg(){const n=new Te(26,22,20,.22);for(const[e,t]of[[2,2],[23,2],[2,17],[23,17],[12,17]])n.fillBox(e,0,t,e+1,3,t+1,3876373);n.fillBox(1,3,1,24,3,18,7031339);for(let e=4;e<=13;e++)n.fillBox(3,e,2,22,e,13,e%2===0?6045736:5059615);n.fillBox(5,7,13,8,10,13,16758531,re),n.fillBox(17,7,13,20,10,13,16758531,re),n.fillBox(11,4,13,14,10,13,3350545),n.set(16,10,15,16769333,re);for(let e=1;e<=17;e++){const t=14+Math.floor((17-e)*.35);for(let i=1;i<=24;i++){const s=i%2===0?6583435:4674921;n.fillBox(i,t,e,i,t+1,e,s,ne)}}return n.fillBox(6,17,6,10,18,9,10105874),n.fillBox(16,16,10,19,17,13,8138002),je(n)}function Ag(){const n=new Te(10,22,10,.16);return n.fillBox(4,0,4,5,19,5,4862750),n.fillBox(4,18,4,8,19,5,4862750),n.fillBox(7,14,4,8,17,5,16760331,re),n.fillBox(7,17,4,8,17,5,1976635,ne),n.fillBox(7,13,4,8,13,5,1976635,ne),je(n)}function Rg(){const n=new Te(20,7,10,.16);return n.fillBox(2,0,2,17,1,7,6044193),n.fillBox(1,1,1,18,4,2,7883818),n.fillBox(1,1,7,18,4,8,7883818),n.fillBox(1,1,2,2,4,7,7029795),n.fillBox(17,1,2,18,4,7,7029795),n.fillBox(7,2,2,8,2,7,9198130),n.fillBox(12,2,2,13,2,7,9198130),je(n)}function Cg(){const n=new Te(10,14,10,.15);return n.fillCylinderY(4.5,4.5,3.8,0,11,1976635,ne),n.fillCylinderY(4.5,4.5,4.1,3,4,16436245,ne),n.fillCylinderY(4.5,4.5,4.1,8,9,16436245,ne),n.fillCylinderY(4.5,4.5,3.2,12,12,3800852,re),n.fillBox(4,5,8,5,11,8,3800852,re),je(n)}function Pg(){const n=new Te(22,30,12,.2);n.fillBox(1,0,2,6,20,9,3879765),n.fillBox(15,0,2,20,20,9,3879765),n.fillBox(0,0,1,7,2,10,5392499),n.fillBox(14,0,1,21,2,10,5392499),n.fillBox(0,18,1,7,19,10,6576522),n.fillBox(14,18,1,21,19,10,6576522);for(let e=0;e<=7;e++){const t=20+e;n.fillBox(1,t,2,6+e,t,9,4734822),n.fillBox(15-e,t,2,20,t,9,4734822)}n.fillBox(1,27,2,20,29,9,3353418);for(const e of[2,18])n.fillBox(e,28,8,e+2,29,11,6583435),n.set(e+1,29,11,16711748,re);for(const e of[3,17])n.fillBox(e,7,10,e+1,17,10,10033947),n.fillBox(e,15,10,e+1,16,10,16436245,ne);return je(n)}function Lg(){const n=new Te(13,24,13,.15);n.fillBox(4,0,4,8,1,8,3359061,ne),n.fillBox(6,2,6,6,18,6,4674921,ne),n.fillBox(2,16,6,10,16,6,4674921,ne),n.fillBox(6,16,2,6,16,10,4674921,ne);for(const[e,t,i]of[[2,6,19],[10,6,19],[6,2,19],[6,10,19],[6,6,21]])n.fillBox(e,17,t,e,i,t,16708551),n.set(e,i+1,t,16752128,re),n.set(e,i+2,t,16769333,re);return je(n)}function Ig(){const n=new Te(12,9,22,.16);return n.fillBox(3,0,1,8,5,20,4528643),n.fillBox(1,0,5,10,5,14,4528643),n.fillBox(2,5,5,9,5,14,10033947),n.fillBox(4,6,2,10,7,19,7421714),n.fillBox(6,8,6,7,8,15,16436245,ne),n.fillBox(5,8,9,8,8,10,16436245,ne),je(n)}function Dg(){const n=new Te(18,22,8,.17);n.fillBox(0,0,0,17,21,7,4528643);const e=[14427686,2450411,1483594,9647082,14251782,561586];for(const t of[2,7,12,17]){n.fillBox(1,t,1,16,t+3,7,1841431);for(let i=1;i<=16;i++){const s=e[(i*7+t)%e.length],r=2+(i+t)%2;n.fillBox(i,t,3,i,t+r,7,s)}}return je(n)}function Ug(){const n=new Te(16,14,10,.16);return n.fillBox(1,0,1,2,6,2,4528643),n.fillBox(13,0,1,14,6,2,4528643),n.fillBox(1,0,7,2,6,8,4528643),n.fillBox(13,0,7,14,6,8,4528643),n.fillBox(0,6,0,15,7,9,7421714),n.fillBox(3,8,3,5,10,5,3800852,re),n.fillBox(4,11,4,4,12,4,14870768,ne),n.fillBox(9,8,4,11,11,6,16711833,re),n.fillBox(12,8,2,13,10,3,62932,re),je(n)}function Ng(){const n=new Te(16,30,16,.19);return n.fillBox(1,0,1,14,3,14,12749636),n.fillBox(2,4,2,13,6,13,14263385),n.fillBox(2,5,2,13,5,13,959908),n.fillBox(4,7,5,11,20,10,1579035,ne),n.fillBox(4,7,5,11,11,11,16436245,ne),n.fillBox(3,18,4,12,20,11,16436245,ne),n.fillBox(5,19,11,10,19,11,62932,re),n.fillBox(5,21,5,10,25,11,1579035,ne),n.fillBox(6,21,11,9,23,14,1579035,ne),n.fillBox(5,26,6,6,29,7,1579035,ne),n.fillBox(9,26,6,10,29,7,1579035,ne),n.set(6,23,11,62932,re),n.set(9,23,11,62932,re),n.fillBox(12,7,10,13,24,11,16436245,ne),je(n)}function Bg(){const n=new Te(12,30,12,.18);n.fillBox(1,0,1,10,3,10,12091452),n.fillBox(2,4,2,9,14,9,13935449),n.fillBox(3,15,3,8,24,8,14463080);for(let e=7;e<=21;e+=4)n.fillBox(5,e,2,6,e+1,9,62932,re);return n.fillBox(3,25,3,8,26,8,16436245,ne),n.fillBox(4,27,4,7,28,7,16436245,ne),n.fillBox(5,29,5,6,29,6,16769333,re),je(n)}function Fg(){const n=new Te(12,16,12,.16);return n.fillBox(3,0,3,8,2,8,9584654,ne),n.fillBox(4,3,4,7,8,7,11817737,ne),n.fillBox(2,9,2,9,11,9,14251782,ne),n.fillBox(3,11,3,8,12,8,16733440,re),n.fillBox(4,13,4,7,14,7,16758531,re),n.fillBox(5,15,5,6,15,6,16774064,re),je(n)}function zg(){const n=new Te(14,11,10,.15);return n.fillBox(1,0,1,12,5,8,7877903),n.fillBox(1,0,1,2,5,8,16436245,ne),n.fillBox(11,0,1,12,5,8,16436245,ne),n.fillBox(2,5,2,11,7,7,16436245,ne),n.fillBox(4,7,3,9,8,6,16769333,re),n.set(3,7,4,62932,re),n.set(10,7,5,16711790,re),n.fillBox(1,6,1,12,10,2,9584654),je(n)}function Og(){const n=new Te(12,10,22,.16);return n.fillBox(2,0,1,9,5,20,12749636),n.fillBox(2,6,2,9,8,19,16436245,ne),n.fillBox(3,8,4,8,9,17,959908),n.fillBox(4,9,5,7,9,8,16436245,ne),n.set(5,9,6,62932,re),n.set(6,9,6,62932,re),je(n)}function kg(){const n=new Te(14,3,14,.18);return n.fillBox(1,0,1,12,0,12,12091452),n.fillBox(2,1,2,11,1,11,1013358),n.fillBox(5,1,4,8,2,9,62932,re),n.fillBox(3,1,6,10,1,7,16436245,ne),je(n)}function Gg(){const n=new Te(44,28,10,.22);for(const e of[4,15,28,39])n.fillBox(e,0,2,e+1,24,3,6583435,ne),n.fillBox(e,0,6,e+1,9,7,4674921,ne);return n.fillBox(1,7,4,42,26,6,1976635,ne),n.fillBox(2,26,5,41,27,6,16711833,re),n.fillBox(3,9,6,40,24,6,988970,re),n.fillBox(14,19,6,29,22,6,62932,re),n.fillBox(18,10,6,25,18,6,3800852,re),n.fillBox(8,10,6,13,16,6,16711790,re),n.fillBox(30,11,6,36,15,6,16769333,re),je(n)}function Hg(){const n=new Te(32,14,32,.2);n.fillCylinderY(16,16,15.2,0,1,2565930),n.fillCylinderY(16,16,13.5,2,4,9741240,ne),n.fillCylinderY(16,16,11.2,5,6,13358561,ne),n.fillSphere(16,6,16,6.2,62932,re);for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=Math.round(16+Math.cos(t)*12.6),s=Math.round(16+Math.sin(t)*12.6);n.fillBox(i,3,s,i,4,s,e%2===0?16711833:3800852,re)}return je(n)}function yo(n){const e=new Te(22,10,11,.18);for(const[t,i]of[[4,1],[4,9],[17,1],[17,9]])e.fillBox(t-1,0,i,t+1,2,i,1579035),e.set(t,1,i,16317180,ne);return e.fillBox(0,2,1,21,3,9,14870768,ne),e.fillBox(1,3,1,20,5,9,n),e.fillBox(15,6,1,20,7,1,n),e.fillBox(15,6,9,20,7,9,n),e.fillBox(8,5,2,14,5,8,16708551),e.fillBox(7,6,2,7,8,8,3718648,ne),e.fillBox(1,4,2,1,4,3,16707722,re),e.fillBox(1,4,7,1,4,8,16707722,re),e.fillBox(20,5,1,20,6,1,16711748,re),e.fillBox(20,5,9,20,6,9,16711748,re),je(e)}function Vg(){const n=new Te(12,28,12,.17);n.fillBox(2,0,2,9,3,9,3359061,ne),n.fillBox(4,4,4,7,21,7,6583435,ne);for(let e=6;e<=20;e+=3)n.fillCylinderY(5.5,5.5,4.2,e,e+1,14251782,ne);return n.fillSphere(5.5,24,5.5,3,62932,re),je(n)}function Wg(){const n=new Te(22,18,14,.2);return n.fillBox(1,0,1,20,12,12,14870768),n.fillBox(1,0,1,20,3,12,959977),n.fillBox(4,5,12,17,10,12,16774064,re),n.fillBox(3,4,13,18,4,13,9741240,ne),n.fillBox(0,12,0,21,14,13,1976635,ne),n.fillBox(3,15,11,18,17,12,16711833,re),je(n)}function Xg(){const n=new Te(16,8,6,.16);for(let e=0;e<16;e++){const t=(e>>1)%2===0?16436245:1579035;n.fillBox(e,0,1,e,6,4,t)}return n.fillBox(2,7,2,3,7,3,16711748,re),n.fillBox(12,7,2,13,7,3,16711748,re),je(n)}function Yg(n){return gg(n,()=>{switch(n){case"suburb_house":return Mo(16707722,16638023,12730636,10105874,1013358,14427686);case"suburb_house_mint":return Mo(10090212,6220500,3359061,1976635,12456508,16096779);case"suburb_house_coral":return Mo(16698835,16622767,4674921,3359061,1920728,366185);case"station_wagon":return So(2450411,16317180);case"station_wagon_red":return So(14427686,16708551);case"station_wagon_green":return So(1483594,16317180);case"street_lamp":return xg();case"suburb_tree":return _g();case"bbq_grill":return vg();case"umbrella_chair":return Mg();case"jack_o_lantern":return Sg();case"fire_hydrant":return yg();case"mailbox":return bg();case"lawn_flamingo":return Eg();case"wood_crate":return fc();case"cypress_tree":return wg();case"swamp_shack":return Tg();case"lantern_post":return Ag();case"sunken_boat":return Rg();case"toxic_barrel":return Cg();case"gothic_arch":return Pg();case"candelabra":return Lg();case"coffin":return Ig();case"bookshelf":return Dg();case"alchemy_table":return Ug();case"anubis_statue":return Ng();case"obelisk":return Bg();case"fire_brazier":return Fg();case"treasure_chest":return zg();case"sarcophagus":return Og();case"scarab_plate":return kg();case"drive_in_screen":return Gg();case"crashed_ufo":return Hg();case"retro_car":return yo(16020150);case"retro_car_cyan":return yo(3718648);case"retro_car_yellow":return yo(16436245);case"tesla_coil":return Vg();case"snack_booth":return Wg();case"hazard_barrier":return Xg();default:return fc()}})}function qg(n,e){const t=n+"_"+(e||"");if(vo.has(t))return vo.get(t);let i;if(n==="hedge"){i=new Te(10,11,10,.2),i.fillBox(1,0,1,8,1,8,3876373),i.fillBox(0,1,0,9,9,9,2059044),i.fillBox(0,3,0,9,8,9,2853424),i.fillBox(1,9,1,8,10,8,4040252);for(let r=0;r<18;r++){const o=r*7%10,a=3+r*5%7,l=r*3%10;i.set(o,a,l,r%3===0?5424203:r%3===1?1462810:16731533)}i.set(3,10,4,16769333),i.set(7,10,6,16731533)}else if(n==="fence"){i=new Te(10,10,6,.2),i.fillBox(0,2,2,9,3,3,14870768),i.fillBox(0,6,2,9,7,3,14870768);for(let r=0;r<=9;r+=2)i.fillBox(r,0,2,r,8,3,16777215),i.set(r,9,2,16777215)}else if(n==="wood_rail")i=new Te(10,9,6,.2),i.fillBox(0,0,2,1,8,3,4862750),i.fillBox(8,0,2,9,8,3,4862750),i.fillBox(0,3,2,9,4,3,7031339),i.fillBox(0,6,2,9,7,3,8149044);else if(n==="castle_wall"){i=new Te(10,15,10,.2);for(let r=0;r<13;r++){const o=r%3===0?2958914:r%3===1?4274270:5129328;i.fillBox(0,r,0,9,r,9,o)}i.fillBox(0,13,0,3,14,9,5984384),i.fillBox(6,13,0,9,14,9,5984384)}else if(n==="sandstone")i=new Te(10,14,10,.2),i.fillBox(0,0,0,9,13,9,13144646),i.fillBox(0,0,0,9,2,9,11040050),i.fillBox(0,7,0,9,8,9,959908),i.fillBox(0,9,0,9,9,9,16436245,ne),i.fillBox(1,13,1,8,13,8,14725739);else if(n==="lab_wall"){i=new Te(10,13,10,.2),i.fillBox(0,0,0,9,12,9,4674921,ne);for(let r=0;r<10;r++){const o=r%2===0?16436245:1579035;i.fillBox(r,2,0,r,3,9,o)}i.fillBox(0,11,0,9,11,9,62932,re)}else if(n==="gate"||e){const r=e==="gold"?16436245:62932;i=new Te(10,13,6,.2),i.fillBox(0,0,1,1,12,4,1976635,ne),i.fillBox(8,0,1,9,12,4,1976635,ne),i.fillBox(0,11,1,9,12,4,r,re);for(let o=2;o<=7;o+=2)i.fillBox(o,0,2,o,11,3,r,re);i.fillBox(4,5,1,5,7,4,r,re)}else{i=new Te(10,13,10,.2);for(let r=0;r<12;r++)i.fillBox(0,r,0,9,r,9,r%2===0?11817737:10105874);i.fillBox(0,12,0,9,12,9,14870768)}const s=i.compileGeometries({centerXZ:!0,minYZero:!0});return vo.set(t,s),s}function uc(n,e,t="wall",i=null){const s=qg(t,i),r=new Xt,o=2,a=n>=e,l=a?n:e,c=a?e:n,u=Math.max(1,Math.round(l/o)),f=l/u,p=f/o,d=Math.max(.5,c/o),h=new Et,x=[];for(let g=0;g<u;g++){const m=-l/2+f*(g+.5);a?(h.position.set(m,0,0),h.rotation.set(0,0,0)):(h.position.set(0,0,m),h.rotation.set(0,Math.PI/2,0)),h.scale.set(p,1,d),h.updateMatrix(),x.push(h.matrix.clone())}for(const[g,m]of[["matte",Rr],["metal",Cr],["emissive",Pr]]){const E=s[g];if(!E)continue;const w=new Ga(E,m,x.length);for(let S=0;S<x.length;S++)w.setMatrixAt(S,x[S]);w.instanceMatrix.needsUpdate=!0,w.castShadow=g!=="emissive",w.receiveShadow=g!=="emissive",r.add(w)}return r}function jg(){const n=new Xt,e=new Te(24,24,10,.22);e.fillBox(1,0,1,22,1,8,3359061,ne),e.fillBox(3,2,2,20,2,7,4674921,ne),e.fillBox(2,2,3,5,22,6,1976635,ne),e.fillBox(18,2,3,21,22,6,1976635,ne),e.fillBox(2,22,2,21,23,7,3359061,ne);for(let l=5;l<=19;l+=3)e.fillBox(3,l,6,4,l+1,6,62932,re),e.fillBox(19,l,6,20,l+1,6,16711833,re);n.add(je(e));const t=new vt({color:62932}),i=new be(new _r(2.1,.18,8,24),t);i.position.y=2.6,n.add(i);const s=new vt({color:16711833}),r=new be(new _r(1.5,.14,8,20),s);r.position.y=2.6,n.add(r);const o=new vt({color:3800852,transparent:!0,opacity:.2,side:an}),a=new be(new Ls(1.65,20),o);return a.position.y=2.6,n.add(a),{group:n,ring1:i,ring2:r,core:a,coreMat:o,ring1Mat:t,ring2Mat:s,setActive(l,c=.016){this.setOpen(l),this.update(c,l)},setOpen(l){o.opacity=l?.78:.16,t.color.setHex(l?3800852:4674921),s.color.setHex(l?16711833:3359061)},update(l,c){const u=c?2.8:.45;if(i.rotation.z+=l*u,r.rotation.z-=l*u*1.4,r.rotation.x=Math.sin(performance.now()*.003)*(c?.45:.1),c){const f=1+Math.sin(performance.now()*.008)*.1;a.scale.setScalar(f)}}}}const Kn=new Map,bo=new Map;function Lr(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Es(n=1024){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");return{c:e,ctx:t}}function ws(n,e,t,i=!0){const s=new Tr(n);return s.wrapS=s.wrapT=di,s.repeat.set(e,t),s.anisotropy=8,i&&(s.colorSpace=wt),s}function Zg(n){const e="ground_"+n.biome;if(Kn.has(e))return Kn.get(e);const t=1024,{c:i,ctx:s}=Es(t),{c:r,ctx:o}=Es(t),a=Lr(n.id*9973+1337);if(o.fillStyle="#808080",o.fillRect(0,0,t,t),n.biome==="suburb"){for(let f=0;f<t;f+=128){const p=f/128%2===0;s.fillStyle=p?"#469e3d":"#3d8f36",s.fillRect(f,0,128,t),o.fillStyle=p?"#888888":"#7a7a7a",o.fillRect(f,0,128,t)}for(let f=0;f<18e3;f++){const p=Math.floor(a()*t),d=Math.floor(a()*t),h=2+Math.floor(a()*4),x=3+Math.floor(a()*6),g=a();s.fillStyle=g<.35?"#58b84c":g<.7?"#337a2d":g<.92?"#64c756":"#8bc34a",s.fillRect(p,d,h,x),o.fillStyle=g<.5?"#9c9c9c":"#686868",o.fillRect(p,d,h,x)}for(let f=0;f<240;f++){const p=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"#fef08a":"#ffffff",s.fillRect(p,d,4,4),o.fillStyle="#c8c8c8",o.fillRect(p,d,4,4)}}else if(n.biome==="swamp"){s.fillStyle="#253528",s.fillRect(0,0,t,t);for(let u=0;u<420;u++){const f=a()*t,p=a()*t,d=16+a()*58,h=s.createRadialGradient(f,p,2,f,p,d),x=a();x<.4?(h.addColorStop(0,"rgba(54, 92, 48, 0.55)"),h.addColorStop(1,"rgba(54, 92, 48, 0)")):x<.75?(h.addColorStop(0,"rgba(22, 32, 24, 0.65)"),h.addColorStop(1,"rgba(22, 32, 24, 0)")):(h.addColorStop(0,"rgba(72, 180, 90, 0.35)"),h.addColorStop(1,"rgba(72, 180, 90, 0)")),s.fillStyle=h,s.beginPath(),s.arc(f,p,d,0,Math.PI*2),s.fill()}for(let u=0;u<12e3;u++){const f=Math.floor(a()*t),p=Math.floor(a()*t),d=2+Math.floor(a()*5);s.fillStyle=a()<.4?"#385436":a()<.8?"#1b261c":"#588157",s.fillRect(f,p,d,d),o.fillStyle=a()<.5?"#a0a0a0":"#585858",o.fillRect(f,p,d,d)}}else if(n.biome==="castle"){for(let f=0;f<t;f+=128)for(let p=0;p<t;p+=128){const d=(p/128+f/128)%2===0,h=d?"#2d2642":"#41385e";s.fillStyle=h,s.fillRect(p+3,f+3,122,122),s.fillStyle=d?"#372f50":"#4f4470",s.fillRect(p+4,f+4,120,5),s.fillRect(p+4,f+4,5,120),s.fillStyle="#181326",s.fillRect(p,f,128,3),s.fillRect(p,f,3,128),o.fillStyle="#9c9c9c",o.fillRect(p+3,f+3,122,122),o.fillStyle="#303030",o.fillRect(p,f,128,4),o.fillRect(p,f,4,128)}for(let f=0;f<6e3;f++){const p=Math.floor(a()*t),d=Math.floor(a()*t);s.fillStyle=a()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.12)",s.fillRect(p,d,3+Math.floor(a()*8),2+Math.floor(a()*4))}}else if(n.biome==="pyramid"){for(let p=0;p<t/64;p++){const d=p%2*64;for(let h=-1;h<=t/128;h++){const x=h*128+d,g=p*64,m=Math.floor((a()-.5)*20),E=Math.min(255,Math.max(0,214+m)),w=Math.min(255,Math.max(0,166+m)),S=Math.min(255,Math.max(0,92+m));s.fillStyle=`rgb(${E},${w},${S})`,s.fillRect(x+2,g+2,124,60),s.fillStyle="#9c6e35",s.fillRect(x,g,128,3),s.fillRect(x,g,3,64),o.fillStyle="#9e9e9e",o.fillRect(x+3,g+3,122,58),o.fillStyle="#383838",o.fillRect(x,g,128,4),o.fillRect(x,g,4,64)}}for(let p=0;p<1e4;p++){const d=Math.floor(a()*t),h=Math.floor(a()*t);s.fillStyle=a()<.5?"#e6be7a":"#b88542",s.fillRect(d,h,3+Math.floor(a()*6),2),o.fillStyle=a()<.5?"#b4b4b4":"#646464",o.fillRect(d,h,3,2)}}else{s.fillStyle="#3b374a",s.fillRect(0,0,t,t);for(let u=0;u<350;u++){const f=a()*t,p=a()*t,d=14+a()*50,h=s.createRadialGradient(f,p,2,f,p,d);h.addColorStop(0,a()<.5?"rgba(84, 72, 98, 0.45)":"rgba(32, 28, 44, 0.55)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(f,p,d,0,Math.PI*2),s.fill()}for(let u=0;u<14e3;u++){const f=Math.floor(a()*t),p=Math.floor(a()*t);s.fillStyle=a()<.45?"#544e68":a()<.85?"#2b2738":"#7b6f94",s.fillRect(f,p,2+Math.floor(a()*4),2+Math.floor(a()*4)),o.fillStyle=a()<.5?"#a8a8a8":"#585858",o.fillRect(f,p,3,3)}}const l=9,c=new Un({map:ws(i,l,l,!0),bumpMap:ws(r,l,l,!1),bumpScale:.14});return Kn.set(e,c),c}function $g(n,e){const t=`road_${n}_${e?"h":"v"}`;if(Kn.has(t))return Kn.get(t);const i=512,{c:s,ctx:r}=Es(i),{c:o,ctx:a}=Es(i),l=Lr(n.length*421+(e?17:89));if(a.fillStyle="#808080",a.fillRect(0,0,i,i),n==="suburb"||n==="area51"){r.fillStyle=n==="suburb"?"#363c48":"#262936",r.fillRect(0,0,i,i);for(let u=0;u<9e3;u++){const f=Math.floor(l()*i),p=Math.floor(l()*i);r.fillStyle=l()<.5?"#464e5e":"#272c36",r.fillRect(f,p,2,2),a.fillStyle=l()<.5?"#969696":"#686868",a.fillRect(f,p,2,2)}r.strokeStyle="rgba(15,18,24,0.65)",r.lineWidth=2;for(let u=0;u<12;u++){r.beginPath();let f=l()*i,p=l()*i;r.moveTo(f,p);for(let d=0;d<5;d++)f+=(l()-.5)*48,p+=(l()-.5)*48,r.lineTo(f,p);r.stroke()}r.fillStyle=n==="suburb"?"rgba(226, 232, 240, 0.55)":"rgba(57, 255, 20, 0.45)",e?(r.fillRect(0,18,i,8),r.fillRect(0,i-26,i,8)):(r.fillRect(18,0,8,i),r.fillRect(i-26,0,8,i))}else if(n==="swamp"){const f=i/16;for(let p=0;p<16;p++){const d=Math.floor((l()-.5)*28),h=112+d,x=78+Math.floor(d*.7),g=46+Math.floor(d*.5);r.fillStyle=`rgb(${h},${x},${g})`,e?(r.fillRect(p*f+2,0,f-4,i),r.fillStyle="#24180d",r.fillRect(p*f,0,3,i),a.fillStyle="#a4a4a4",a.fillRect(p*f+3,0,f-6,i),a.fillStyle="#282828",a.fillRect(p*f,0,3,i)):(r.fillRect(0,p*f+2,i,f-4),r.fillStyle="#24180d",r.fillRect(0,p*f,i,3),a.fillStyle="#a4a4a4",a.fillRect(0,p*f+3,i,f-6),a.fillStyle="#282828",a.fillRect(0,p*f,i,3)),r.fillStyle="#1e293b",e?(r.fillRect(p*f+f*.45,24,5,5),r.fillRect(p*f+f*.45,i-29,5,5)):(r.fillRect(24,p*f+f*.45,5,5),r.fillRect(i-29,p*f+f*.45,5,5))}for(let p=0;p<2400;p++){const d=Math.floor(l()*i),h=Math.floor(l()*i);r.fillStyle=l()<.5?"rgba(255,230,190,0.08)":"rgba(20,10,0,0.14)",e?r.fillRect(d,h,2,18):r.fillRect(d,h,18,2)}}else if(n==="castle"){r.fillStyle="#7f1d1d",r.fillRect(0,0,i,i),r.fillStyle="#eab308",e?(r.fillRect(0,14,i,16),r.fillRect(0,i-30,i,16),r.fillStyle="#450a0a",r.fillRect(0,34,i,8),r.fillRect(0,i-42,i,8)):(r.fillRect(14,0,16,i),r.fillRect(i-30,0,16,i),r.fillStyle="#450a0a",r.fillRect(34,0,8,i),r.fillRect(i-42,0,8,i)),r.fillStyle="#991b1b";for(let u=48;u<i-48;u+=48)for(let f=48;f<i-48;f+=48)r.beginPath(),r.moveTo(f,u-14),r.lineTo(f+14,u),r.lineTo(f,u+14),r.lineTo(f-14,u),r.closePath(),r.fill()}else{r.fillStyle="#b47b3a",r.fillRect(0,0,i,i),r.fillStyle="#0ea5a4",e?(r.fillRect(0,14,i,14),r.fillRect(0,i-28,i,14),r.fillStyle="#facc15",r.fillRect(0,32,i,6),r.fillRect(0,i-38,i,6)):(r.fillRect(14,0,14,i),r.fillRect(i-28,0,14,i),r.fillStyle="#facc15",r.fillRect(32,0,6,i),r.fillRect(i-38,0,6,i));for(let u=0;u<4e3;u++){const f=Math.floor(l()*i),p=Math.floor(l()*i);r.fillStyle=l()<.5?"#c99352":"#96632b",r.fillRect(f,p,4,4)}}const c=new Un({map:ws(s,1,1,!0),bumpMap:ws(o,1,1,!1),bumpScale:.1});return Kn.set(t,c),c}function Kg(n,e){const t=new Xt,i=n.w>n.d,s=i?n.w:n.d,r=i?n.d:n.w,o=$g(e,i),a=Math.max(1,Math.round(s/10)),l=i?[a,1]:[1,a],c=e==="swamp"?.24:.1,u=new be(new lt(n.w,c,n.d),o);if(u.position.set(n.x,c*.5,n.z),u.receiveShadow=!0,u.userData.uvRepeat=l,t.add(u),e==="suburb"){const f=new Un({color:13358561}),p=new Un({color:12102042}),d=new vt({color:16436245});for(const h of[-1,1]){const x=h*(r/2+.55),g=new be(new lt(i?n.w:1.1,.2,i?1.1:n.d),f);g.position.set(i?n.x:n.x+x,.1,i?n.z+x:n.z),g.receiveShadow=!0,g.castShadow=!1,t.add(g);const m=h*(r/2+1.55),E=new be(new lt(i?n.w:.95,.14,i?.95:n.d),p);E.position.set(i?n.x:n.x+m,.07,i?n.z+m:n.z),E.receiveShadow=!0,t.add(E)}for(let h=-s/2+3.5;h<s/2-3.5;h+=5.5){const x=new be(new lt(i?2.4:.28,.12,i?.28:2.4),d);x.position.set(i?n.x+h:n.x,.06,i?n.z:n.z+h),t.add(x)}}else if(e==="swamp"){const f=new Un({color:4862750}),p=new Un({color:10254924});for(const d of[-1,1]){const h=d*(r/2+.18);for(let g=-s/2+2;g<=s/2-2;g+=6){const m=new be(new lt(.45,.95,.45),f);m.position.set(i?n.x+g:n.x+h,.47,i?n.z+h:n.z+g),m.castShadow=!1,m.receiveShadow=!0,t.add(m)}const x=new be(new lt(i?n.w:.24,.3,i?.24:n.d),p);x.position.set(i?n.x:n.x+h,.16,i?n.z+h:n.z),t.add(x)}}else if(e==="area51"){const f=new vt({color:16436245}),p=new vt({color:62932});for(let d=-s/2+3;d<s/2-3;d+=6){const h=new be(new lt(i?2.6:.26,.12,i?.26:2.6),f);h.position.set(i?n.x+d:n.x,.06,i?n.z:n.z+d),t.add(h);for(const x of[-1,1]){const g=x*(r/2-.35),m=new be(new lt(.26,.16,.26),p);m.position.set(i?n.x+d:n.x+g,.08,i?n.z+g:n.z+d),t.add(m)}}}return t}function Jg(n,e){const t=`water_${n.toxic?"toxic":"pool"}`;let i=Kn.get(t);if(!i){const{c:f,ctx:p}=Es(256),d=Lr(n.toxic?777:333);p.fillStyle=n.toxic?"#16a34a":"#06b6d4",p.fillRect(0,0,256,256);for(let h=0;h<60;h++){const x=d()*256,g=d()*256,m=8+d()*26;p.strokeStyle=n.toxic?"rgba(134, 239, 172, 0.45)":"rgba(224, 242, 254, 0.52)",p.lineWidth=2.5,p.beginPath(),p.arc(x,g,m,0,Math.PI*2),p.stroke()}i=ws(f,3,3,!0),Kn.set(t,i)}const s=new Xt,r=new Un({color:n.color,map:i,emissive:n.color,emissiveIntensity:n.toxic?.52:.26,transparent:!0,opacity:.88}),o=new be(new lt(n.w,.18,n.d),r);o.position.set(n.x,.06,n.z),s.add(o);const a=new Un({color:n.toxic?3878430:14870768}),l=.75,c=.28;for(const[u,f,p,d]of[[n.x,n.z-n.d/2-l/2,n.w+l*2,l],[n.x,n.z+n.d/2+l/2,n.w+l*2,l],[n.x-n.w/2-l/2,n.z,l,n.d],[n.x+n.w/2+l/2,n.z,l,n.d]]){const h=new be(new lt(p,c,d),a);h.position.set(u,c/2,f),h.castShadow=!1,h.receiveShadow=!0,s.add(h)}return{group:s,waterMesh:o}}function Jt(n,e){if(!bo.has(n)){const t=e();bo.set(n,t.compileGeometries({centerXZ:!0,minYZero:!0}))}return bo.get(n)}function hc(){const n=new Te(7,6,7,.14);return n.fillBox(2,0,2,4,1,4,2980395),n.set(1,0,3,3906613),n.set(1,1,3,5030981),n.set(1,2,3,7004252),n.set(5,0,2,3906613),n.set(5,1,2,5030981),n.set(5,2,2,7004252),n.set(3,1,1,5030981),n.set(3,2,1,7004252),n.set(3,3,1,9368184),n.set(3,1,5,3906613),n.set(3,2,5,5424203),n.set(3,2,3,5952594),n.set(3,3,3,9368184),n}function Qg(){const n=new Te(7,6,7,.14);return n.fillBox(1,0,1,5,0,5,3114288),n.set(2,1,2,4434496),n.set(2,2,2,16731533),n.set(2,3,2,16769333),n.set(4,1,4,4434496),n.set(4,2,4,3718648),n.set(4,3,4,16777215),n.set(5,1,2,4434496),n.set(5,2,2,16436245),n.set(1,1,4,4434496),n.set(1,2,4,16020150),n}function ex(){const n=new Te(8,3,8,.16);return n.fillBox(1,0,2,6,0,5,9741240),n.fillBox(2,0,1,5,0,6,9741240),n.fillBox(2,1,2,5,1,5,13358561),n}function tx(){const n=new Te(9,4,9,.15);return n.fillCylinderY(4,4,3.6,0,0,2278750),n.clear(4,0,7),n.clear(4,0,6),n.fillBox(3,1,3,5,1,5,16020150),n.set(4,2,4,16707722,re),n}function nx(){const n=new Te(7,11,7,.14);for(const[e,t,i]of[[2,2,9],[4,3,10],[3,5,8],[5,2,7]]){for(let s=0;s<i;s++)n.set(e,s,t,s<3?2972199:5078079);i>=9&&(n.set(e,i-2,t,6044193),n.set(e,i-1,t,6044193))}return n}function dc(){const n=new Te(8,5,8,.15);return n.fillBox(1,0,1,4,2,4,4674921),n.fillBox(4,0,3,6,1,6,3359061),n.fillBox(2,2,2,3,3,3,6583435),n.set(5,1,2,9741240),n}function ix(){const n=new Te(7,8,7,.13);return n.fillBox(1,0,1,5,0,5,3359061,ne),n.fillBox(2,1,2,2,4,2,16708551),n.set(2,5,2,16752128,re),n.fillBox(4,1,3,4,5,3,16708551),n.set(4,6,3,16769333,re),n.fillBox(3,1,4,3,3,4,16708551),n.set(3,4,4,16739584,re),n}function sx(){const n=new Te(10,4,8,.16);return n.fillBox(1,0,1,8,0,6,14264411),n.fillBox(2,1,2,7,1,5,15253112),n.fillBox(3,2,3,5,2,4,15979675),n}function rx(){const n=new Te(7,5,7,.14);return n.fillBox(1,0,1,5,0,5,14251782,ne),n.fillBox(2,1,2,4,1,4,16436245,ne),n.set(3,2,3,62932,re),n.set(2,1,4,16711790,re),n}function ox(){const n=new Te(9,2,9,.16);for(let e=1;e<=7;e++)n.set(e,0,1,3800852,re),n.set(e,0,7,3800852,re),n.set(1,0,e,3800852,re),n.set(7,0,e,3800852,re);return n.fillBox(3,0,3,5,0,5,62932,re),n}function ax(){const n=new Te(8,5,8,.15);return n.fillBox(1,0,1,6,1,6,5721192),n.fillBox(2,2,2,5,2,5,7299714),n.fillBox(3,3,3,4,3,4,9075616),n}function Qt(n,e,t){if(t.length)for(const[i,s]of[["matte",Rr],["metal",Cr],["emissive",Pr]]){const r=e[i];if(!r)continue;const o=new Ga(r,s,t.length);for(let a=0;a<t.length;a++)o.setMatrixAt(a,t[a]);o.instanceMatrix.needsUpdate=!0,o.receiveShadow=i!=="emissive",o.castShadow=!1,o.receiveShadow=i!=="emissive",n.add(o)}}function lx(n,e){const t=new Xt,i=Lr(n.id*31337+42);function s(u,f,p=1.6){for(const d of n.roads)if(Math.abs(u-d.x)<d.w/2+p&&Math.abs(f-d.z)<d.d/2+p)return!0;return!1}function r(u,f,p=1.5){for(const d of n.walls)if(Math.abs(u-d.x)<d.w/2+p&&Math.abs(f-d.z)<d.d/2+p)return!0;return!1}function o(u,f,p=.6){for(const d of n.waterZones)if(Math.abs(u-d.x)<d.w/2+p&&Math.abs(f-d.z)<d.d/2+p)return!0;return!1}const a=new Et;function l(u,f,p=.85,d=1.35){const h=[];let x=0;for(;h.length<u&&x<u*8;){x++;const g=(i()*2-1)*(e-3),m=(i()*2-1)*(e-3);if(!f(g,m))continue;a.position.set(g,0,m),a.rotation.set(0,Math.floor(i()*4)*(Math.PI/2)+(i()-.5)*.4,0);const E=p+i()*(d-p);a.scale.set(E,E,E),a.updateMatrix(),h.push(a.matrix.clone())}return h}const c=(u,f)=>!s(u,f)&&!r(u,f)&&!o(u,f);if(n.biome==="suburb")Qt(t,Jt("grass",hc),l(190,c,.85,1.4)),Qt(t,Jt("flower",Qg),l(85,c,.9,1.3)),Qt(t,Jt("step",ex),l(45,c,.9,1.2));else if(n.biome==="swamp"){Qt(t,Jt("reeds",nx),l(150,c,.9,1.45)),Qt(t,Jt("grass",hc),l(90,c,.85,1.35));const u=[];for(const f of n.waterZones)for(let p=0;p<14;p++){const d=f.x+(i()-.5)*(f.w-2.2),h=f.z+(i()-.5)*(f.d-2.2);a.position.set(d,.14,h),a.rotation.set(0,i()*Math.PI*2,0);const x=.8+i()*.5;a.scale.set(x,x,x),a.updateMatrix(),u.push(a.matrix.clone())}Qt(t,Jt("lily",tx),u)}else n.biome==="castle"?(Qt(t,Jt("rubble",dc),l(110,c,.8,1.35)),Qt(t,Jt("candles",ix),l(55,c,.95,1.3))):n.biome==="pyramid"?(Qt(t,Jt("sand",sx),l(135,c,.9,1.6)),Qt(t,Jt("gold",rx),l(45,c,.9,1.3)),Qt(t,Jt("rubble",dc),l(55,c,.8,1.25))):(Qt(t,Jt("drock",ax),l(120,c,.85,1.5)),Qt(t,Jt("rune",ox),l(38,c,1,1.5)));return t}class cx{constructor(){this.ctx=null,this.muted=!1,this.bgmAudio=null,this.currentStage=-1,this.bgmVolume=.42,this.sfxGain=null}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.muted?0:.36,this.sfxGain.connect(this.ctx.destination))}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgmAudio&&this.bgmAudio.paused&&!this.muted&&this.bgmAudio.play().catch(()=>{})}playStageMusic(e){const t=Math.max(1,Math.min(5,(e|0)+1));if(this.currentStage===t&&this.bgmAudio){!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{});return}if(this.currentStage=t,this.bgmAudio){try{this.bgmAudio.pause()}catch{}this.bgmAudio=null}const i=new Audio(`./audio/bgm-stage${t}.mp3`);i.loop=!0,i.volume=this.muted?0:this.bgmVolume,i.preload="auto",this.bgmAudio=i,this.muted||i.play().catch(()=>{})}toggleMute(){return this.muted=!this.muted,this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:.36),this.bgmAudio&&(this.bgmAudio.volume=this.muted?0:this.bgmVolume,!this.muted&&this.bgmAudio.paused&&this.bgmAudio.play().catch(()=>{})),this.muted}_osc(e,t,i,s,r=.25,o=0){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,a),i!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+s),c.gain.setValueAtTime(r,a),c.gain.exponentialRampToValueAtTime(.001,a+s),l.connect(c),c.connect(this.sfxGain),l.start(a),l.stop(a+s+.02)}_noise(e,t=.22,i=1800,s=0){if(!this.ctx||this.muted)return;const r=this.ctx.currentTime+s,o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let p=0;p<o;p++)l[p]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=a;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(i,r);const f=this.ctx.createGain();f.gain.setValueAtTime(t,r),f.gain.exponentialRampToValueAtTime(.001,r+e),c.connect(u),u.connect(f),f.connect(this.sfxGain),c.start(r),c.stop(r+e+.02)}sfxWeapon(e){switch(e){case"soaker":this._noise(.07,.22,2600),this._osc("sine",680,320,.06,.14);break;case"soda":this._osc("triangle",260,520,.11,.22),this._noise(.08,.15,3400,.03);break;case"banana":this._osc("sine",420,740,.12,.2),this._osc("sine",740,380,.12,.15,.08);break;case"bat":this._noise(.09,.35,1100),this._osc("triangle",480,140,.1,.32);break;case"vacuum":this._noise(.09,.24,650),this._osc("sawtooth",140,180,.08,.12);break;case"frisbee":this._osc("sine",900,460,.09,.18),this._noise(.06,.14,3200);break;case"candle":this._noise(.14,.3,2800),this._osc("sawtooth",540,160,.12,.2);break;case"mower":this._osc("sawtooth",110,82,.16,.26),this._noise(.14,.25,900);break;case"toaster":this._osc("sine",1320,1320,.16,.22),this._osc("triangle",320,140,.1,.24);break;case"boombox":this._osc("sine",150,38,.32,.42),this._osc("sawtooth",220,55,.25,.24),this._noise(.18,.26,600);break}}sfxExplosion(){this._osc("sine",140,32,.28,.38),this._noise(.24,.36,750)}sfxHit(){this._osc("square",220,110,.05,.14)}sfxKill(){this._osc("sawtooth",320,75,.12,.2),this._noise(.08,.18,1600)}sfxRescue(){[523,659,784,1046].forEach((e,t)=>this._osc("triangle",e,e*1.02,.14,.24,t*.06))}sfxPortalOpen(){[330,440,554,659,880,1108].forEach((e,t)=>this._osc("sawtooth",e,e*1.08,.22,.18,t*.07))}sfxPickup(){this._osc("sine",580,920,.09,.22),this._osc("sine",880,1240,.1,.2,.06)}sfxHurt(){this._osc("sawtooth",190,70,.18,.32),this._noise(.12,.24,900)}sfxDash(){this._noise(.09,.2,2200),this._osc("sine",340,620,.08,.14)}}const Mt=new cx;function fx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new jt;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let p=0;p<n.length;++p){const d=n[p].index;for(let h=0;h<d.count;++h)f.push(d.getX(h)+u);u+=n[p].attributes.position.count}l.setIndex(f)}for(const u in r){const f=pc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][p]);const h=pc(d);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}return l}function pc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new qt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let p=0,d=u.count;p<d;p++)for(let h=0;h<t;h++){const x=u.getComponent(p,h);a.setComponent(p+f,h,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}const mc=new ot,gc=new ot;new Be;const Eo=new F;function ux(n,e,t,i){let s=n.index?n.toNonIndexed():n.clone();for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&r!=="uv"&&s.deleteAttribute(r);if(t&&t.map&&s.attributes.uv){const r=t.map.repeat.x,o=t.map.repeat.y,a=t.map.offset.x,l=t.map.offset.y;if(i){const c=s.attributes.uv;for(let u=0;u<c.count;u++)c.setXY(u,c.getX(u)*i[0],c.getY(u)*i[1])}else if(r!==1||o!==1||a!==0||l!==0){const c=s.attributes.uv;for(let u=0;u<c.count;u++)c.setXY(u,c.getX(u)*r+a,c.getY(u)*o+l)}}if(s.attributes.normal||s.computeVertexNormals(),s.applyMatrix4(e),e.determinant()<0)for(const r of["position","normal","color","uv"]){const o=s.attributes[r];if(!o)continue;const a=o.itemSize;for(let l=0;l<o.count;l+=3)for(let c=0;c<a;c++){const u=o.array[(l+1)*a+c];o.array[(l+1)*a+c]=o.array[(l+2)*a+c],o.array[(l+2)*a+c]=u}}return s}function hx(n){if(n.attributes.color)return;const e=n.attributes.position.count,t=new Float32Array(e*3).fill(1);n.setAttribute("color",new qt(t,3))}function dx(n){if(n.attributes.uv)return;const e=n.attributes.position.count;n.setAttribute("uv",new qt(new Float32Array(e*2),2))}function px(n,e,t={}){const i=t.chunks??3,s=t.extent??60,r=new Map;let o=0,a=0;for(const c of n)c.updateMatrixWorld(!0),c.traverse(u=>{if(!u.isMesh||Array.isArray(u.material))return;let f=!0;for(let g=u;g&&g!==c.parent;g=g.parent)g.visible||(f=!1);if(!f)return;o++;const p=u.material,d=p.uuid+"|"+(u.castShadow?1:0)+(u.receiveShadow?1:0);r.has(d)||r.set(d,{material:p,cast:u.castShadow,receive:u.receiveShadow,lists:new Map});const h=r.get(d),x=g=>{Eo.setFromMatrixPosition(g);const m=pa.clamp(Math.floor((Eo.x+s)/(s*2)*i),0,i-1),E=pa.clamp(Math.floor((Eo.z+s)/(s*2)*i),0,i-1),w=m+E*i;h.lists.has(w)||h.lists.set(w,[]),h.lists.get(w).push(ux(u.geometry,g,p,u.userData.uvRepeat))};if(u.isInstancedMesh){a+=1;for(let g=0;g<u.count;g++)u.getMatrixAt(g,gc),mc.multiplyMatrices(u.matrixWorld,gc),x(mc)}else a+=1,x(u.matrixWorld)});let l=0;for(const c of r.values())for(const u of c.lists.values()){const f=!!c.material.map,p=!!c.material.vertexColors;for(const x of u)f?dx(x):x.deleteAttribute("uv"),p?hx(x):x.deleteAttribute("color");const d=u.length===1?u[0]:fx(u,!1);if(!d)continue;d.computeBoundingSphere(),d.computeBoundingBox();const h=new be(d,c.material);if(h.castShadow=c.cast,h.receiveShadow=c.receive,h.matrixAutoUpdate=!1,h.userData.batchedStatic=!0,e.add(h),l++,u.length>1)for(const x of u)x.dispose()}return{srcMeshes:o,srcDraws:a,mergedMeshes:l}}const Ji=document.getElementById("arcade-stage"),rf=document.getElementById("game-canvas"),Vt=new sg({canvas:rf,antialias:!1,powerPreference:"high-performance"});Vt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));const Ct={portrait:!0,height:36,zOffset:18,lookShiftZ:3.4};function Qi(){const n=Math.max(240,Ji.clientWidth||window.innerWidth),e=Math.max(320,Ji.clientHeight||window.innerHeight);return{w:n,h:e}}Vt.setSize(Qi().w,Qi().h,!1);Vt.shadowMap.enabled=!0;Vt.shadowMap.type=Ra;Vt.outputColorSpace=wt;Vt.toneMapping=wc;Vt.toneMappingExposure=1.08;const En=new sh,It=new on(56,Qi().w/Qi().h,.5,240);function Ir(){const{w:n,h:e}=Qi(),t=n/e;if(It.aspect=t,Ct.portrait=t<.85,Ct.portrait){const i=pa.clamp((.62-t)/.18,0,1);It.fov=56+2*i,Ct.height=37+3.5*i,Ct.zOffset=22+2*i,Ct.lookShiftZ=3.2+.6*i}else It.fov=45,Ct.height=25.5,Ct.zOffset=13.2,Ct.lookShiftZ=0;It.updateProjectionMatrix(),Vt.setSize(n,e,!1),Za()}const of=new gh(12375295,2892344,1.2);En.add(of);const Nt=new vh(16773590,1.85);Nt.position.set(28,52,26);Nt.castShadow=!0;Nt.shadow.mapSize.set(1024,1024);Nt.shadow.camera.near=10;Nt.shadow.camera.far=140;const Is=26;Nt.shadow.camera.left=-Is;Nt.shadow.camera.right=Is;Nt.shadow.camera.top=Is;Nt.shadow.camera.bottom=-Is;Nt.shadow.bias=-6e-4;Nt.shadow.normalBias=0;En.add(Nt);En.add(Nt.target);const pr=new F(28,52,26),rr=Is*2/1024,mx=new F,gx=new F(0,1,0),af=pr.clone().normalize(),_s=new F().crossVectors(gx,af).normalize(),or=new F().crossVectors(af,_s).normalize();function xx(){const n=M.player?M.player.group.position:mx.set(0,0,0);let e=n.x,t=n.z;const i=e*_s.x+t*_s.z,s=e*or.x+t*or.z,r=Math.round(i/rr)*rr-i,o=Math.round(s/rr)*rr-s;e+=r*_s.x+o*or.x,t+=r*_s.z+o*or.z,Nt.target.position.set(e,0,t),Nt.position.set(e+pr.x,pr.y,t+pr.z),Nt.target.updateMatrixWorld()}const Sr=lg(),Dr=document.getElementById("hud"),Ur=document.getElementById("title-screen"),xc=document.getElementById("tape-grid"),_a=document.getElementById("weapon-strip"),_x=document.getElementById("hp-hearts"),vx=document.getElementById("score-val"),Mx=document.getElementById("active-weapon-icon"),wo=document.getElementById("active-weapon-name"),Sx=document.getElementById("active-weapon-ammo"),yx=document.getElementById("key-gold"),bx=document.getElementById("key-cyan"),Ex=document.getElementById("enemy-count"),wx=document.getElementById("tape-tag"),Tx=document.getElementById("stage-name"),Ax=document.getElementById("saved-counter"),_c=document.getElementById("portal-status"),va=document.getElementById("toast-banner"),ja=document.getElementById("boss-bar-wrap"),lf=document.getElementById("boss-bar-fill"),Ma=document.getElementById("radar-canvas"),dt=Ma.getContext("2d"),Sa=document.getElementById("overlay-modal"),Rx=document.getElementById("modal-title"),Cx=document.getElementById("modal-body"),vc=document.getElementById("modal-btns"),cf=document.getElementById("dual-stick-controls"),Ts=document.getElementById("btn-dash-mobile"),ya=document.getElementById("btn-layout");function Za(){const n=M.mode==="playing"&&(Ct.portrait||"ontouchstart"in window||navigator.maxTouchPoints>0);if(cf.style.display=n?"block":"none",ya){const e=document.body.classList.contains("widescreen-mode");ya.textContent=e?"📱竖屏":"🖥宽屏"}}const M={mode:"title",stageIdx:0,score:0,time:0,shake:0,toastTimer:0,toastUntil:0,fireCount:0,player:null,hp:100,maxHp:100,invuln:0,dashCd:0,dashTimer:0,dashDir:new Ge(0,0),slowTimer:0,weaponIdx:0,fireCd:0,ammo:{},keys:{gold:!1,cyan:!1},aimAngle:0,animTime:0,worldGroup:null,walls:[],waterZones:[],waterMeshes:[],enemies:[],hostages:[],pickups:[],projectiles:[],enemyProjectiles:[],vfx:[],particles:[],portalObj:null,portalPos:new F,portalOpen:!1,savedCount:0,lostCount:0,waveTimer:0,bossRef:null};function ff(){M.ammo={};for(const n of Ot)M.ammo[n.id]=n.startAmmo;M.weaponIdx=0,M.hp=M.maxHp}const Pt=new Set,ba=new Ge(0,0);let $a=!1;const Mc=new Sh,Px=new Xn(new F(0,1,0),0),To=new F,st={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1},ct={active:!1,id:null,dx:0,dy:0,ox:0,oy:0,mouseDrag:!1};let Ea=null,uf=!1;window.addEventListener("keydown",n=>{const e=n.key.toLowerCase();if(Pt.add(e),M.mode!=="playing"){e==="escape"&&M.mode==="paused"&&Ka();return}e>="1"&&e<="9"?Nn(parseInt(e,10)-1):e==="0"?Nn(9):e==="q"?Nn((M.weaponIdx+Ot.length-1)%Ot.length):e==="e"?Nn((M.weaponIdx+1)%Ot.length):e===" "?(n.preventDefault(),zr()):e==="m"?mf():(e==="p"||e==="escape")&&gf()});window.addEventListener("keyup",n=>Pt.delete(n.key.toLowerCase()));const gi=document.getElementById("stick-move"),ss=document.getElementById("knob-move"),xi=document.getElementById("stick-aim"),rs=document.getElementById("knob-aim"),ar=44;function yr(n,e,t){t.active=!1,t.id=null,t.mouseDrag=!1,t.dx=0,t.dy=0,n.classList.remove("active","firing"),n.style.left="",n.style.right="",n.style.top="",n.style.bottom="",e.style.transform="translate(0px, 0px)"}function Sc(n,e,t,i,s){const r=Ji.getBoundingClientRect(),o=i-r.left,a=s-r.top,l=r.width*.5,c=62,u=n==="left"?Math.max(c,Math.min(l-16,o)):Math.max(l+16,Math.min(r.width-c,o)),f=Math.max(r.height*.36,Math.min(r.height-142,a));t.ox=r.left+u,t.oy=r.top+f,e.style.left=`${u-58}px`,e.style.top=`${f-58}px`,e.style.right="auto",e.style.bottom="auto",e.classList.add("active")}function _i(n,e,t,i,s,r){let o=i-t.ox,a=s-t.oy;const l=Math.hypot(o,a),c=l>ar?ar:l,u=l>.001?o/l*c:0,f=l>.001?a/l*c:0;e.style.transform=`translate(${u}px, ${f}px)`,t.dx=u/ar,t.dy=f/ar,r&&n.classList.toggle("firing",Math.hypot(t.dx,t.dy)>.18)}Ji.addEventListener("touchstart",n=>{if(Mt.unlock(),M.mode!=="playing")return;const e=Ji.getBoundingClientRect();for(const t of n.changedTouches){const i=document.elementFromPoint(t.clientX,t.clientY)||n.target;if(i&&i.closest&&i.closest("#btn-dash-mobile")){n.preventDefault(),Ea=t.identifier,Ts.classList.add("pressed"),zr();continue}if(i&&i.closest&&i.closest(".hud-panel, #weapon-strip, .hud-btns, .overlay-modal, button"))continue;n.preventDefault(),t.clientX-e.left<e.width*.5?st.id===null&&(st.active=!0,st.id=t.identifier,Sc("left",gi,st,t.clientX,t.clientY),_i(gi,ss,st,t.clientX,t.clientY,!1)):ct.id===null&&(ct.active=!0,ct.id=t.identifier,Sc("right",xi,ct,t.clientX,t.clientY),_i(xi,rs,ct,t.clientX,t.clientY,!0))}},{passive:!1});window.addEventListener("touchmove",n=>{if(st.id===null&&ct.id===null)return;let e=!1;for(const t of n.changedTouches)t.identifier===st.id?(_i(gi,ss,st,t.clientX,t.clientY,!1),e=!0):t.identifier===ct.id&&(_i(xi,rs,ct,t.clientX,t.clientY,!0),e=!0);e&&n.preventDefault()},{passive:!1});function hf(n){for(const e of n.changedTouches)e.identifier===st.id&&yr(gi,ss,st),e.identifier===ct.id&&yr(xi,rs,ct),e.identifier===Ea&&(Ea=null,Ts.classList.remove("pressed"))}window.addEventListener("touchend",hf,{passive:!0});window.addEventListener("touchcancel",hf,{passive:!0});function df(n,e,t,i){n.addEventListener("mousedown",s=>{if(s.button!==0||M.mode!=="playing")return;s.stopPropagation(),Mt.unlock();const r=n.getBoundingClientRect();t.active=!0,t.mouseDrag=!0,t.ox=r.left+r.width*.5,t.oy=r.top+r.height*.5,n.classList.add("active"),_i(n,e,t,s.clientX,s.clientY,i)})}df(gi,ss,st,!1);df(xi,rs,ct,!0);Ts.addEventListener("click",n=>{n.stopPropagation(),Mt.unlock(),zr()});window.addEventListener("mousemove",n=>{if(st.mouseDrag){_i(gi,ss,st,n.clientX,n.clientY,!1);return}if(ct.mouseDrag){_i(xi,rs,ct,n.clientX,n.clientY,!0);return}const e=rf.getBoundingClientRect();e.width>0&&e.height>0&&(ba.x=(n.clientX-e.left)/e.width*2-1,ba.y=-((n.clientY-e.top)/e.height)*2+1,uf=!0)});window.addEventListener("mousedown",n=>{Mt.unlock(),M.mode==="playing"&&(n.target.closest(".hud-panel, #weapon-strip, .hud-btns, #dual-stick-controls, .overlay-modal")||(n.button===0&&($a=!0),n.button===2&&zr()))});window.addEventListener("mouseup",n=>{n.button===0&&($a=!1),st.mouseDrag&&yr(gi,ss,st),ct.mouseDrag&&yr(xi,rs,ct)});window.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("wheel",n=>{if(M.mode!=="playing")return;const e=n.deltaY>0?1:-1;Nn((M.weaponIdx+e+Ot.length)%Ot.length)},{passive:!0});function Lx(){xc.innerHTML="",Hi.forEach((n,e)=>{const t=document.createElement("button");t.className="tape-card",t.innerHTML=`
      <div class="tape-num">📼 ${n.code}</div>
      <div class="tape-title">${n.title.split("·")[0].trim()}</div>
      <div class="tape-desc">${n.subtitle}</div>
    `,t.addEventListener("click",()=>{Mt.unlock(),Fr(e,!0)}),xc.appendChild(t)})}function pf(){_a.innerHTML="",Ot.forEach((n,e)=>{const t=document.createElement("div");t.className="w-slot"+(e===M.weaponIdx?" active":""),t.dataset.idx=e,t.title=`${n.name} — ${n.desc}`,t.innerHTML=`
      <span class="w-key">${n.key}</span>
      <span class="w-ico">${n.icon}</span>
      <span class="w-amt" id="w-amt-${n.id}">${n.infinite?"∞":M.ammo[n.id]??0}</span>
    `,t.addEventListener("click",()=>{Mt.unlock(),Nn(e)}),_a.appendChild(t)})}function Nn(n){M.weaponIdx=Math.max(0,Math.min(Ot.length-1,n)),Nr()}function Nr(){const n=Ot[M.weaponIdx];Mx.textContent=n.icon,wo.textContent=n.name,wo.style.background=n.color,wo.style.color="#140e1c",Sx.textContent=n.infinite?"∞":String(M.ammo[n.id]??0),_a.querySelectorAll(".w-slot").forEach((t,i)=>{const s=Ot[i],r=M.ammo[s.id]??0;t.classList.toggle("active",i===M.weaponIdx),t.classList.toggle("empty",!s.infinite&&r<=0);const o=document.getElementById("w-amt-"+s.id);o&&(o.textContent=s.infinite?"∞":String(r))})}function pn(n,e=2){va.textContent=n,va.classList.add("show"),M.toastTimer=e,M.toastUntil=performance.now()+e*1e3}function mf(){const n=Mt.toggleMute();document.getElementById("btn-mute").textContent=n?"🔇":"🔊"}document.getElementById("btn-start-campaign").addEventListener("click",()=>{Mt.unlock(),Fr(0,!0)});document.getElementById("btn-mute").addEventListener("click",mf);ya.addEventListener("click",()=>{document.body.classList.toggle("widescreen-mode"),Ir()});document.getElementById("btn-pause").addEventListener("click",()=>{M.mode==="playing"?gf():M.mode==="paused"&&Ka()});function As(n,e,t){Rx.textContent=n,Cx.innerHTML=e,vc.innerHTML="";for(const i of t){const s=document.createElement("button");s.className=i.primary?"btn-primary":"btn-secondary",s.textContent=i.label,s.addEventListener("click",()=>{Sa.classList.remove("open"),i.onClick()}),vc.appendChild(s)}Sa.classList.add("open")}function gf(){M.mode="paused",As("⏸ 暂停 PAUSED","准备好继续拯救邻居了吗？",[{label:"继续战斗",primary:!0,onClick:Ka},{label:"重玩本关",primary:!1,onClick:()=>os(M.stageIdx)},{label:"返回录像带主菜单",primary:!1,onClick:Br}])}function Ka(){Sa.classList.remove("open"),M.mode="playing"}function Br(){M.mode="title",Dr.style.display="none",cf.style.display="none",Ur.style.display="flex"}function yc(n,e,t=!1){const i=et-1.2-e;if(n.x<-i&&(n.x=-i),n.x>i&&(n.x=i),n.z<-i&&(n.z=-i),n.z>i&&(n.z=i),!t)for(const s of M.walls){if(s.destroyed)continue;const r=s.w*.5+e,o=s.d*.5+e,a=n.x-s.x,l=n.z-s.z;if(Math.abs(a)<r&&Math.abs(l)<o){if(s.gateColor&&n===M.player.group.position&&(s.gateColor==="gold"&&M.keys.gold||s.gateColor==="cyan"&&M.keys.cyan)){s.destroyed=!0,s.mesh.visible=!1,Mt.sfxPickup(),pn(s.gateColor==="gold"?"🔑 金钥匙大门已开启！":"🔑 青钥匙大门已开启！"),Dt(s.x,1.2,s.z,s.gateColor==="gold"?16436245:62932,18);continue}const c=r-Math.abs(a),u=o-Math.abs(l);c<u?n.x+=a>=0?c:-c:n.z+=l>=0?u:-u}}}function zi(n,e,t=.25){if(Math.abs(n)>et-.8||Math.abs(e)>et-.8)return{boundary:!0};for(const i of M.walls)if(!i.destroyed&&Math.abs(n-i.x)<i.w*.5+t&&Math.abs(e-i.z)<i.d*.5+t)return i;return null}function wa(n,e,t){for(const i of M.walls){if(i.destroyed||!i.destructible)continue;const s=Math.max(0,Math.abs(n-i.x)-i.w*.5),r=Math.max(0,Math.abs(e-i.z)-i.d*.5);Math.hypot(s,r)<=t&&(i.destroyed=!0,i.mesh.visible=!1,Dt(i.x,1.1,i.z,5420936,16),Math.random()<.45&&Ja(Math.random()<.35?"medkit":"ammo",i.x,i.z))}}const Ix=new lt(.24,.24,.24),xf=420,en=new Ga(Ix,new vt({color:16777215}),xf);en.instanceMatrix.setUsage(du);en.frustumCulled=!1;en.count=0;en.castShadow=!1;en.receiveShadow=!1;const ps=new Et,Dx=new ke;let ms=null;function Ux(){if(ms)return ms;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.62)"),t.addColorStop(.55,"rgba(255,255,255,0.24)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ms=new Tr(n),ms.colorSpace=wt,ms}const _f=new Qn(1,1);_f.rotateX(-Math.PI/2);function Nx(n,e,t,i=11.5){const s=new vt({map:Ux(),color:t,transparent:!0,opacity:.22,blending:Co,depthWrite:!1,toneMapped:!1}),r=new be(_f,s);return r.scale.set(i*2,1,i*2),r.position.set(n,.3,e),r.renderOrder=-1,r.castShadow=!1,r.receiveShadow=!1,r}function Dt(n,e,t,i,s=10,r=7){for(let o=0;o<s&&!(M.particles.length>=xf);o++){const a=Math.random()*Math.PI*2,l=r*(.35+Math.random()*.85);M.particles.push({x:n,y:e,z:t,color:i,scale:1,vx:Math.cos(a)*l,vy:3.5+Math.random()*5,vz:Math.sin(a)*l,life:.35+Math.random()*.3,maxLife:.65})}}function br(n,e,t,i,s=.32){const r=new Wa(.2,.85,24);r.rotateX(-Math.PI/2);const o=new vt({color:i,transparent:!0,opacity:.85,side:an}),a=new be(r,o);a.position.set(n,.14,e),M.worldGroup.add(a),M.vfx.push({kind:"ring",mesh:a,life:s,maxLife:s,maxRadius:t})}function bc(n,e,t,i,s,r,o=.18){const a=new Ls(i,16,-s*.5,s);a.rotateX(-Math.PI/2);const l=new vt({color:r,transparent:!0,opacity:.42,side:an}),c=new be(a,l);c.position.set(n,.25,e),c.rotation.y=-t,M.worldGroup.add(c),M.vfx.push({kind:"cone",mesh:c,life:o,maxLife:o})}function Bx(){const n=M.particles.length;for(let e=0;e<n;e++){const t=M.particles[e];ps.position.set(t.x,t.y,t.z),ps.scale.setScalar(t.scale),ps.rotation.set(0,0,0),ps.updateMatrix(),en.setMatrixAt(e,ps.matrix),en.setColorAt(e,Dx.setHex(t.color))}en.count=n,n>0&&(en.instanceMatrix.needsUpdate=!0,en.instanceColor&&(en.instanceColor.needsUpdate=!0))}function Fx(){M.worldGroup&&(En.remove(M.worldGroup),M.worldGroup.traverse(n=>{n.userData&&n.userData.batchedStatic&&n.geometry&&n.geometry.dispose()}),M.worldGroup=null),M.particles=[],en.count=0,M.walls=[],M.waterZones=[],M.waterMeshes=[],M.enemies=[],M.hostages=[],M.pickups=[],M.projectiles=[],M.enemyProjectiles=[],M.vfx=[],M.particles=[],M.bossRef=null,ja.style.display="none"}function Ja(n,e,t,i=null){const s=Mr(Sr.pickups[n],1.6);s.group.position.set(e,0,t),M.worldGroup.add(s.group),M.pickups.push({kind:n,weaponId:i,x:e,z:t,spr:s,taken:!1,phase:Math.random()*6})}function Vi(n,e,t){const i=sf[n];if(!i)return null;const s=i.sprite||n,r=i.boss?5.4:Math.max(2.65,i.size*1.62),o=Mr(Sr.enemies[s],r);o.group.position.set(e,0,t),M.worldGroup.add(o.group);const a={typeId:n,def:i,spr:o,hp:i.hp,maxHp:i.hp,vx:0,vz:0,flash:0,stun:0,burn:0,burnTick:0,fireCd:(i.fireRate||2)*(.5+Math.random()*.7),specialCd:2+Math.random()*2,animPhase:Math.random()*6,dead:!1};return M.enemies.push(a),i.boss&&(M.bossRef=a,ja.style.display="block",lf.style.width="100%"),a}function os(n){Fx(),M.stageIdx=n;const e=Hi[n];M.worldGroup=new Xt,En.add(M.worldGroup),M.worldGroup.add(en),En.background=new ke(e.skyColor),En.fog=new ka(e.fogColor,62,148),Nt.color.setHex(e.sunColor),of.color.setHex(e.ambientColor);const t=Zg(e),i=new be(new Qn(et*2+28,et*2+28),t);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,M.worldGroup.add(i);const s=[];for(const f of e.roads)s.push(Kg(f,e.biome));for(const f of e.waterZones){const{group:p,waterMesh:d}=Jg(f,e.biome);M.worldGroup.add(d);for(const h of[...p.children])h!==d&&s.push(h);M.waterMeshes.push(d),M.waterZones.push(f)}M.worldGroup.add(lx(e,et));const r=e.biome==="suburb"?16765286:e.biome==="swamp"?16760331:e.biome==="castle"?16743168:e.biome==="pyramid"?16752128:62932;for(const[f,p]of[[-7,31],[7,31],[-7,16],[7,16],[0,-2],[0,-34]])M.worldGroup.add(Nx(f,p,r));const o=e.biome==="castle"?"castle_wall":e.biome==="pyramid"?"sandstone":e.biome==="area51"?"lab_wall":e.biome==="swamp"?"wood_rail":"fence";for(const[f,p,d,h]of[[0,-et,et*2+2,2],[0,et,et*2+2,2],[-et,0,2,et*2],[et,0,2,et*2]]){const x=uc(d,h,o);x.position.set(f,0,p),s.push(x)}for(const f of e.walls){const p=uc(f.w,f.d,f.style,f.gateColor);p.position.set(f.x,0,f.z),f.destructible||f.gateColor?M.worldGroup.add(p):s.push(p),M.walls.push({...f,mesh:p,destroyed:!1})}for(const f of e.props){const p=Yg(f.kind);p.position.set(f.x,0,f.z),p.rotation.y=f.rotY||0,f.scale&&f.scale!==1&&p.scale.setScalar(f.scale),s.push(p)}const a=px(s,M.worldGroup,{chunks:3,extent:et+8});M.batchStats=a,M.portalObj=jg(),M.portalPos.set(e.portal.x,0,e.portal.z),M.portalObj.group.position.copy(M.portalPos),M.worldGroup.add(M.portalObj.group),M.portalOpen=!1,M.player=Mr(Sr.hero,2.95),M.player.group.position.set(e.spawn.x,0,e.spawn.z),M.worldGroup.add(M.player.group),M.hp=M.maxHp,M.invuln=1,M.fireCd=0,M.dashCd=0,M.keys={gold:!1,cyan:!1},M.savedCount=0,M.lostCount=0,M.waveTimer=3.5;for(const f of e.hostages){const p=xa.find(x=>x.id===f.type)||xa[0],d=Mr(Sr.hostages[f.type],2.75);d.group.position.set(f.x,0,f.z);const h=ug("HELP!","#ff006e","#ffffff");h.position.set(0,3.15,0),d.group.add(h),M.worldGroup.add(d.group),M.hostages.push({id:f.type,name:p.name,bonus:p.bonus,spr:d,badge:h,hp:85,maxHp:85,saved:!1,dead:!1,threatened:!1,animPhase:Math.random()*6})}for(const f of e.pickups)Ja(f.kind,f.x,f.z,f.weaponId||null);const l=[[-8.5,-10.5],[8.5,-11],[-4,-14.5],[4.5,-15.5],[-10.5,-5.5],[10.5,-6],[0,-18]];for(let f=0;f<l.length;f++){const p=e.roster[f%e.roster.length],d=e.spawn.x+l[f][0],h=e.spawn.z+l[f][1];zi(d,h,1.1)||Vi(p,d,h)}const c=14+n*2;for(let f=0;f<c;f++){const p=e.roster[(f+2)%e.roster.length];let d=0,h=0;for(let x=0;x<20&&(d=(Math.random()-.5)*(et*1.75),h=(Math.random()-.5)*(et*1.75),!(Math.hypot(d-e.spawn.x,h-e.spawn.z)>17&&!zi(d,h,1.1)));x++);Vi(p,d,h)}e.hasBoss&&e.bossSpawn&&Vi("martian_overlord",e.bossSpawn.x,e.bossSpawn.z);const u=Math.min(e.spawn.z+Ct.lookShiftZ,et-12);It.position.set(e.spawn.x,Ct.height,u-Ct.lookShiftZ+Ct.zOffset),It.lookAt(e.spawn.x,.5,u),wx.textContent=e.code,Tx.textContent=e.title.split("·")[0].trim(),Nr(),Qa(),Mt.playStageMusic(n),pn(`📼 ${e.code}: ${e.title}`,2),M.mode="playing",Za()}async function Fr(n,e=!1){await qa(),e&&(M.score=0,ff()),Ur.style.display="none",Dr.style.display="block",pf(),os(n),Za()}function zr(){if(M.dashCd>0||M.mode!=="playing")return;let n=0,e=0;(Pt.has("w")||Pt.has("arrowup"))&&(e-=1),(Pt.has("s")||Pt.has("arrowdown"))&&(e+=1),(Pt.has("a")||Pt.has("arrowleft"))&&(n-=1),(Pt.has("d")||Pt.has("arrowright"))&&(n+=1),st.active&&(n=st.dx,e=st.dy),Math.hypot(n,e)<.1&&(n=Math.cos(M.aimAngle),e=Math.sin(M.aimAngle));const t=Math.hypot(n,e)||1;M.dashDir.set(n/t,e/t),M.dashTimer=.16,M.dashCd=.72,M.invuln=Math.max(M.invuln,.28),Mt.sfxDash();const i=M.player.group.position;Dt(i.x,.6,i.z,62932,8,5)}function In(n,e=.42,t=.42,i=.42,s="box"){const r=new Xt,o=new vt({color:n,toneMapped:!1}),a=new vt({color:16777215,toneMapped:!1});if(s==="water"){const l=new be(new lt(.36,.3,.88),o),c=new be(new lt(.2,.18,.45),a);c.position.set(0,.08,.1),r.add(l,c)}else if(s==="soda"){const l=new be(new Yn(.28,.28,.68,10),o),c=new be(new Yn(.29,.29,.1,10),a);c.position.y=.3;const u=new be(new Yn(.3,.3,.14,10),a);r.add(l,c,u)}else if(s==="banana"){const l=new be(new lt(.62,.22,.28),o);l.rotation.y=.35,l.position.x=-.18;const c=new be(new lt(.62,.22,.28),o);c.rotation.y=-.35,c.position.x=.18;const u=new be(new lt(.18,.24,.2),new vt({color:3875604}));u.position.set(-.46,0,-.1),r.add(l,c,u)}else if(s==="frisbee"){const l=new be(new Yn(.46,.46,.14,14),o),c=new be(new Yn(.24,.24,.16,12),a);r.add(l,c)}else if(s==="blade"){const l=new be(new lt(1.7,.18,.36),o),c=new be(new lt(.36,.18,1.7),o),u=new be(new Yn(.26,.26,.24,10),new vt({color:16711790}));r.add(l,c,u)}else if(s==="toast"){const l=new be(new lt(.54,.2,.56),o),c=new be(new lt(.6,.14,.62),new vt({color:8142608}));r.add(c,l)}else if(s==="fire"){const l=new be(new xr(.32,0),o),c=new be(new xr(.16,0),a);r.add(l,c)}else r.add(new be(new lt(e,t,i),o));return M.worldGroup.add(r),r}function Wi(n,e,t=0,i=0,s=0,r=0){if(n.dead)return;let o=e;if(n.def.ai==="shield"&&(o*=.75),n.hp-=o,n.flash=.12,n.vx+=t,n.vz+=i,s>0&&(n.stun=Math.max(n.stun,s)),r>0&&(n.burn=Math.max(n.burn,3)),Mt.sfxHit(),n.def.boss&&(lf.style.width=`${Math.max(0,n.hp/n.maxHp*100)}%`),n.hp<=0){n.dead=!0;const a=n.spr.group.position;Dt(a.x,.9,a.z,3800852,n.def.boss?36:12,n.def.boss?13:8),M.worldGroup.remove(n.spr.group),n.spr.dispose(),M.score+=n.def.score,Mt.sfxKill(),n.def.splitsInto&&(Vi(n.def.splitsInto,a.x-.8,a.z),Vi(n.def.splitsInto,a.x+.8,a.z)),n.def.boss&&(M.bossRef=null,ja.style.display="none",pn("🛸 火星母舰霸主已击毁！+3000分！",3.5),M.shake=.8),Math.random()<.18&&Ja(Math.random()<.25?"medkit":"ammo",a.x,a.z)}}function vf(){const n=Ot[M.weaponIdx];if(!n.infinite&&(M.ammo[n.id]??0)<=0){Nn(0);return}M.fireCd=n.cooldown,M.fireCount++,n.infinite||(M.ammo[n.id]=Math.max(0,M.ammo[n.id]-1),Nr()),Mt.sfxWeapon(n.id);const e=M.player.group.position,t=M.aimAngle,i=parseInt(n.color.slice(1),16);if(M.player.setFrame(3),n.kind==="bolt"){const s=t+(Math.random()-.5)*(n.spreadDeg*Math.PI/180),r=In(i,.34,.24,.65,"water");r.position.set(e.x+Math.cos(s)*.9,.8,e.z+Math.sin(s)*.9),r.rotation.y=-s+Math.PI/2,M.projectiles.push({kind:"bolt",w:n,mesh:r,vx:Math.cos(s)*n.speed,vz:Math.sin(s)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="lob"){const s=In(i,.42,.56,.42,"soda");s.position.set(e.x+Math.cos(t)*.8,1,e.z+Math.sin(t)*.8);const r=.72;M.projectiles.push({kind:"lob",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,vy:11.5,life:r,maxLife:r})}else if(n.kind==="boomerang"){const s=In(i,.65,.22,.34,"banana");s.position.set(e.x+Math.cos(t)*.9,.9,e.z+Math.sin(t)*.9),M.projectiles.push({kind:"boomerang",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:1.35,maxLife:1.35,returning:!1,hitSet:new Set})}else if(n.kind==="melee"){const s=n.arcDeg*Math.PI/180;bc(e.x,e.z,t,n.range,s,i,.16),M.shake=Math.max(M.shake,.22);for(const r of M.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c<=n.range+r.def.size*.35){const u=Math.atan2(Math.sin(Math.atan2(l,a)-t),Math.cos(Math.atan2(l,a)-t));if(Math.abs(u)<=s*.58){const f=a/(c||1),p=l/(c||1);Wi(r,n.damage,f*n.knockback,p*n.knockback,n.stun),Dt(o.x,1,o.z,16769333,8,8)}}}for(let r=M.enemyProjectiles.length-1;r>=0;r--){const o=M.enemyProjectiles[r],a=o.mesh.position.x-e.x,l=o.mesh.position.z-e.z;if(Math.hypot(a,l)<=n.range+.8){const c=In(16769333,.45,.45,.45);c.position.copy(o.mesh.position),M.projectiles.push({kind:"bolt",w:{...n,damage:48,knockback:6},mesh:c,vx:Math.cos(t)*28,vz:Math.sin(t)*28,life:.9,hitSet:new Set}),M.worldGroup.remove(o.mesh),M.enemyProjectiles.splice(r,1),Dt(c.position.x,.9,c.position.z,16777215,6,6)}}}else if(n.kind==="suction"){const s=n.arcDeg*Math.PI/180;bc(e.x,e.z,t,n.range,s,i,.11);for(const r of M.enemies){if(r.dead)continue;const o=r.spr.group.position,a=o.x-e.x,l=o.z-e.z,c=Math.hypot(a,l);if(c<=n.range){const u=Math.atan2(Math.sin(Math.atan2(l,a)-t),Math.cos(Math.atan2(l,a)-t));if(Math.abs(u)<=s*.56){const f=a/(c||1),p=l/(c||1),d=r.def.small?n.damage*n.smallBonus:n.damage;Wi(r,d,-f*n.pullForce*.28,-p*n.pullForce*.28,.1)}}}}else if(n.kind==="ricochet"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=In(i,.62,.14,.62,"frisbee");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),M.projectiles.push({kind:"ricochet",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,bounces:n.bounces,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="fireburst"){const s=n.spreadDeg*Math.PI/180;for(let r=0;r<n.count;r++){const o=t+(r/(n.count-1)-.5)*s,a=In(r%2?16730112:16769333,.36,.36,.36,"fire");a.position.set(e.x+Math.cos(o)*.9,.85,e.z+Math.sin(o)*.9),M.projectiles.push({kind:"fireburst",w:n,mesh:a,vx:Math.cos(o)*n.speed,vz:Math.sin(o)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="blade"){const s=In(14870768,1.5,.18,1.5,"blade");s.position.set(e.x+Math.cos(t)*1.1,.48,e.z+Math.sin(t)*1.1),M.projectiles.push({kind:"blade",w:n,mesh:s,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}else if(n.kind==="dual_parallel"){const s=-Math.sin(t)*n.parallelGap,r=Math.cos(t)*n.parallelGap;for(const o of[-1,1]){const a=In(i,.46,.22,.46,"toast");a.position.set(e.x+Math.cos(t)*.9+s*o,.9,e.z+Math.sin(t)*.9+r*o),M.projectiles.push({kind:"bolt",w:n,mesh:a,vx:Math.cos(t)*n.speed,vz:Math.sin(t)*n.speed,life:n.range/n.speed,hitSet:new Set})}}else if(n.kind==="radial"){br(e.x,e.z,n.radius,i,.36),br(e.x,e.z,n.radius*.72,62932,.28),M.shake=Math.max(M.shake,.55);for(const s of M.enemies){if(s.dead)continue;const r=s.spr.group.position,o=r.x-e.x,a=r.z-e.z,l=Math.hypot(o,a);if(l<=n.radius){const c=o/(l||1),u=a/(l||1);Wi(s,n.damage,c*n.knockback,u*n.knockback,n.stun)}}for(let s=M.enemyProjectiles.length-1;s>=0;s--){const r=M.enemyProjectiles[s];Math.hypot(r.mesh.position.x-e.x,r.mesh.position.z-e.z)<=n.radius&&(M.worldGroup.remove(r.mesh),M.enemyProjectiles.splice(s,1))}}}function zx(n,e,t){Mt.sfxExplosion(),M.shake=Math.max(M.shake,.38),br(n,e,t.aoeRadius,16726876,.32),Dt(n,.8,e,16726876,18,10),Dt(n,.8,e,16777215,10,8),wa(n,e,t.aoeRadius*.85);for(const i of M.enemies){if(i.dead)continue;const s=i.spr.group.position,r=s.x-n,o=s.z-e,a=Math.hypot(r,o);if(a<=t.aoeRadius){const l=r/(a||1),c=o/(a||1);Wi(i,t.damage,l*t.knockback,c*t.knockback,.35)}}}function Ta(){if(M.hostages.filter(e=>!e.saved&&!e.dead).length===0){if(M.savedCount===0){M.mode="gameover",As("💀 邻居全军覆没！","所有邻居都被B级片怪物吃掉了……再试一次吧！",[{label:"重玩本关",primary:!0,onClick:()=>os(M.stageIdx)},{label:"返回主菜单",primary:!1,onClick:Br}]);return}M.portalOpen||(M.portalOpen=!0,Mt.sfxPortalOpen(),pn("🌀 出口传送门已开启！快前往北侧传送门！",4.5))}}const Mn={};function gs(n,e,t){Mn[e]!==t&&(Mn[e]=t,n.textContent=t)}function Qa(){const n=Math.max(0,Math.ceil(M.hp/20));gs(_x,"hp","❤️".repeat(n)+"🖤".repeat(Math.max(0,5-n))),gs(vx,"score",String(M.score).padStart(6,"0")),Mn.kg!==M.keys.gold&&(Mn.kg=M.keys.gold,yx.classList.toggle("has-gold",M.keys.gold)),Mn.kc!==M.keys.cyan&&(Mn.kc=M.keys.cyan,bx.classList.toggle("has-cyan",M.keys.cyan));let e=0;for(const t of M.enemies)t.dead||e++;gs(Ex,"enemies",`👾 ${e}`),gs(Ax,"saved",`救出 ${M.savedCount}/${M.hostages.length}`),gs(_c,"portal",M.portalOpen?"🌀 传送门已开启！":"传送门未开启"),Mn.po!==M.portalOpen&&(Mn.po=M.portalOpen,_c.classList.toggle("open",M.portalOpen))}function Ox(){const n=Ma.width,e=Ma.height;dt.fillStyle="#091318",dt.fillRect(0,0,n,e),dt.strokeStyle="rgba(0, 245, 212, 0.14)",dt.lineWidth=1,dt.beginPath(),dt.moveTo(n/2,0),dt.lineTo(n/2,e),dt.moveTo(0,e/2),dt.lineTo(n,e/2),dt.stroke();const t=r=>(r+et)/(et*2)*n;dt.fillStyle="rgba(148, 163, 184, 0.35)";for(const r of M.walls){if(r.destroyed)continue;const o=t(r.x-r.w*.5),a=t(r.z-r.d*.5);dt.fillRect(o,a,Math.max(2,r.w/(et*2)*n),Math.max(2,r.d/(et*2)*e))}const i=t(M.portalPos.x),s=t(M.portalPos.z);dt.fillStyle=M.portalOpen?"#00f5d4":"#64748b",dt.beginPath(),dt.arc(i,s,M.portalOpen?5:3,0,Math.PI*2),dt.fill(),dt.fillStyle="#ff2a55";for(const r of M.enemies){if(r.dead)continue;const o=r.spr.group.position;dt.fillRect(t(o.x)-1.5,t(o.z)-1.5,r.def.boss?5:3,r.def.boss?5:3)}for(const r of M.hostages){if(r.saved||r.dead)continue;const o=r.spr.group.position;dt.fillStyle=r.threatened&&Math.floor(M.time*8)%2?"#ffe135":"#39ff14",dt.beginPath(),dt.arc(t(o.x),t(o.z),3.2,0,Math.PI*2),dt.fill()}if(M.player){const r=M.player.group.position;dt.fillStyle="#ffffff",dt.fillRect(t(r.x)-2.5,t(r.z)-2.5,5,5)}}let Ec=performance.now(),Ao=1;function kx(n){if(M.time+=n,M.toastUntil>0&&performance.now()>=M.toastUntil&&(M.toastUntil=0,M.toastTimer=0,va.classList.remove("show")),M.mode!=="playing"||!M.player)return;const e=Hi[M.stageIdx],t=M.player.group.position;let i=0,s=0;(Pt.has("w")||Pt.has("arrowup"))&&(s-=1),(Pt.has("s")||Pt.has("arrowdown"))&&(s+=1),(Pt.has("a")||Pt.has("arrowleft"))&&(i-=1),(Pt.has("d")||Pt.has("arrowright"))&&(i+=1),st.active&&(i=st.dx,s=st.dy);const r=Math.hypot(i,s);r>.01&&(i/=Math.max(1,r),s/=Math.max(1,r)),M.slowTimer>0&&(M.slowTimer-=n),M.invuln>0&&(M.invuln-=n),M.dashCd>0&&(M.dashCd-=n);let o=!1;for(const d of M.waterZones)d.toxic&&Math.abs(t.x-d.x)<d.w*.5&&Math.abs(t.z-d.z)<d.d*.5&&(o=!0);const a=M.slowTimer>0||o?6.6:10.6;if(M.dashTimer>0?(M.dashTimer-=n,t.x+=M.dashDir.x*24*n,t.z+=M.dashDir.y*24*n):(t.x+=i*a*n,t.z+=s*a*n),yc(t,.72,!1),ct.active&&Math.hypot(ct.dx,ct.dy)>.16?M.aimAngle=Math.atan2(ct.dy,ct.dx):uf?(Mc.setFromCamera(ba,It),Mc.ray.intersectPlane(Px,To)&&(M.aimAngle=Math.atan2(To.z-t.z,To.x-t.x))):st.active&&Math.hypot(st.dx,st.dy)>.2&&(M.aimAngle=Math.atan2(st.dy,st.dx)),Ts){const d=M.dashCd>0;Mn.dashCd!==d&&(Mn.dashCd=d,Ts.classList.toggle("cooldown",d))}M.player.setFacing(Math.cos(M.aimAngle)),M.player.setFlash(M.invuln>0&&Math.floor(M.time*18)%2===0,16731501),r>.1?(M.animTime+=n*11,M.fireCd<=.05&&M.player.setFrame(1+Math.floor(M.animTime)%2),M.player.setHop(M.animTime,.14)):(M.fireCd<=.05&&M.player.setFrame(0),M.player.setHop(0,0)),M.fireCd>0&&(M.fireCd-=n),($a||ct.active&&Math.hypot(ct.dx,ct.dy)>.18)&&M.fireCd<=0&&vf();for(const d of M.pickups)if(!d.taken&&(d.phase+=n*4,d.spr.mesh.position.y=.65+Math.sin(d.phase)*.14,Math.hypot(d.x-t.x,d.z-t.z)<1.55)){if(d.taken=!0,d.spr.group.visible=!1,Mt.sfxPickup(),d.kind==="medkit")M.hp=Math.min(M.maxHp,M.hp+40),pn("🍔 急救汉堡 +40 HP！",1.6);else if(d.kind==="ammo"){for(const h of Ot)h.infinite||(M.ammo[h.id]=Math.min(h.maxAmmo,(M.ammo[h.id]||0)+Math.ceil(h.ammoPickup*.55)));pn("📦 全武器弹药补给！",1.6),Nr()}else if(d.kind==="key_gold")M.keys.gold=!0,pn("🔑 获得金钥匙！可开启金色大门！",2.4);else if(d.kind==="key_cyan")M.keys.cyan=!0,pn("🔑 获得青钥匙！可开启青色大门！",2.4);else if(d.kind==="weapon_box"&&d.weaponId){const h=hg[d.weaponId];if(h){M.ammo[h.id]=Math.min(h.maxAmmo,(M.ammo[h.id]||0)+h.ammoPickup);const x=Ot.findIndex(g=>g.id===h.id);x>=0&&Nn(x),pn(`${h.icon} 拾取 ${h.name}！`,2.2)}}}for(const d of M.hostages){if(d.saved||d.dead)continue;d.animPhase+=n*7,d.spr.setFrame(Math.floor(d.animPhase)%2),d.spr.setHop(d.animPhase,.08),d.badge.position.y=2.3+Math.sin(d.animPhase*1.3)*.14,d.threatened=!1;const h=d.spr.group.position;Math.hypot(h.x-t.x,h.z-t.z)<2&&(d.saved=!0,M.savedCount++,M.score+=d.bonus,M.worldGroup.remove(d.spr.group),d.spr.dispose(),Mt.sfxRescue(),Dt(h.x,1,h.z,3800852,16,8),pn(`🎉 救出 ${d.name}！+${d.bonus}分 (${M.savedCount}/${M.hostages.length})`,2.2),Ta())}if(M.portalObj.setActive(M.portalOpen,M.time),M.portalOpen&&Math.hypot(t.x-M.portalPos.x,t.z-M.portalPos.z)<2.6){if(M.stageIdx<Hi.length-1){M.mode="stageclear",Mt.sfxPortalOpen();const d=Hi[M.stageIdx+1];As(`📼 ${e.code} 通关！`,`本关救出 <b>${M.savedCount}/${M.hostages.length}</b> 位邻居！<br/>当前总分：<b>${M.score}</b><br/>下一站：<b>${d.title}</b>`,[{label:"▶ 传送到下一关！",primary:!0,onClick:()=>os(M.stageIdx+1)}])}else M.mode="victory",Mt.sfxPortalOpen(),As("🏆 街区大英雄！ALL 5 STAGES CLEAR!",`你一路从鬼影郊区杀穿51区外星母舰，拯救了整条街区的邻居！<br/>最终高分：<b>${M.score}</b>`,[{label:"再刷一遍战役",primary:!0,onClick:()=>Fr(0,!0)},{label:"返回录像带菜单",primary:!1,onClick:Br}]);return}M.waveTimer-=n;const c=M.enemies.filter(d=>!d.dead).length;if(M.waveTimer<=0&&c<e.maxActiveEnemies){M.waveTimer=e.waveInterval;for(let d=0;d<3;d++){const h=e.roster[Math.floor(Math.random()*e.roster.length)],x=Math.random()*Math.PI*2,g=18+Math.random()*14,m=Math.max(-et+3,Math.min(et-3,t.x+Math.cos(x)*g)),E=Math.max(-et+3,Math.min(et-3,t.z+Math.sin(x)*g));zi(m,E,1)||Vi(h,m,E)}}for(let d=M.enemies.length-1;d>=0;d--){const h=M.enemies[d];if(h.dead){M.enemies.splice(d,1);continue}const x=h.spr.group.position;if(h.flash>0&&(h.flash-=n),h.spr.setFlash(h.flash>0,16777215),h.burn>0&&(h.burn-=n,h.burnTick-=n,h.burnTick<=0&&(h.burnTick=.45,Wi(h,8),Dt(x.x,1,x.z,16739584,3,4),h.dead)))continue;let g=t.x,m=t.z,E=null;const w=Math.hypot(t.x-x.x,t.z-x.z);if(!h.def.boss&&w>9.5)for(const b of M.hostages){if(b.saved||b.dead)continue;const _=b.spr.group.position;if(Math.hypot(_.x-x.x,_.z-x.z)<8.5){g=_.x,m=_.z,E=b,b.threatened=!0;break}}const S=g-x.x,L=m-x.z,C=Math.hypot(S,L)||1,A=S/C,I=L/C;if(h.stun>0)h.stun-=n;else{let b=h.def.speed;if(h.specialCd-=n,h.def.ai==="lunge"||h.def.ai==="leaper"||h.def.ai==="charger")h.specialCd<=0&&C<14&&(h.vx+=A*13,h.vz+=I*13,h.specialCd=2.4);else if(h.def.ai==="chainsaw")h.specialCd<=0&&C<15&&(h.vx+=A*14,h.vz+=I*14,h.specialCd=3),wa(x.x,x.z,1.4);else if(h.def.ai==="teleport"&&h.specialCd<=0&&C<20){Dt(x.x,1,x.z,9647082,10,6);const _=Math.random()*Math.PI*2;x.x=Math.max(-et+3,Math.min(et-3,t.x+Math.cos(_)*9)),x.z=Math.max(-et+3,Math.min(et-3,t.z+Math.sin(_)*9)),Dt(x.x,1,x.z,16711765,10,6),h.specialCd=4.2}else h.def.ai==="stomp"&&h.specialCd<=0&&C<9&&(br(x.x,x.z,5.2,6660877,.35),w<5.2&&Ro(h.def.dmg),h.specialCd=3.4);if(h.def.ai==="strafe"||h.def.ai==="flank"?(x.x+=(A*.5-I*.85)*b*n,x.z+=(I*.5+A*.85)*b*n):h.def.ai!=="turret"&&(x.x+=A*b*n,x.z+=I*b*n),h.def.projCol&&C<22&&(h.fireCd-=n,h.fireCd<=0)){h.fireCd=h.def.fireRate||2,h.spr.setFrame(2);const _=Math.atan2(t.z-x.z,t.x-x.x),P=h.def.boss?8:h.def.burst||(h.def.ai==="twinbeam"?2:1);for(let z=0;z<P;z++){const k=h.def.boss?_+z/P*Math.PI*2:_+(P>1?(z/(P-1)-.5)*.42:0),Y=In(h.def.projCol,.38,.38,.38);Y.position.set(x.x,.9,x.z),M.enemyProjectiles.push({mesh:Y,vx:Math.cos(k)*(h.def.boss?12:13.5),vz:Math.sin(k)*(h.def.boss?12:13.5),dmg:h.def.dmg,homing:h.def.ai==="homing",life:2.8})}}}if(x.x+=h.vx*n,x.z+=h.vz*n,h.vx*=Math.pow(.05,n),h.vz*=Math.pow(.05,n),yc(x,h.def.size*.36,!!h.def.flying),h.animPhase+=n*(5+h.def.speed*.9),w<38?(h.spr.setFacing(A),h.spr.setFrame(Math.floor(h.animPhase)%2),h.spr.setHop(h.animPhase,h.def.flying?.22:.1),h.spr.group.visible===!1&&(h.spr.group.visible=!0)):w>46&&h.spr.group.visible&&(h.spr.group.visible=!1),w<h.def.size*.45+.55&&(Ro(h.def.dmg),h.def.ai==="mummy"&&(M.slowTimer=1.6)),E&&C<1.35&&(E.hp-=h.def.dmg*n*1.1,E.hp<=0)){E.dead=!0,M.lostCount++;const b=E.spr.group.position;Dt(b.x,.9,b.z,16722517,14,7),M.worldGroup.remove(E.spr.group),E.spr.dispose(),pn(`😱 ${E.name} 被怪物吃掉了！`,2.4),Ta()}}for(let d=M.projectiles.length-1;d>=0;d--){const h=M.projectiles[d];h.life-=n;const x=h.mesh.position;if(h.kind==="lob"){h.vy-=30*n,x.x+=h.vx*n,x.z+=h.vz*n,x.y=Math.max(.2,x.y+h.vy*n),h.mesh.rotation.x+=12*n,(h.life<=0||x.y<=.25)&&(zx(x.x,x.z,h.w),M.worldGroup.remove(h.mesh),M.projectiles.splice(d,1));continue}if(h.kind==="boomerang"){if(h.mesh.rotation.y+=18*n,h.life<h.maxLife*.52&&(h.returning=!0),h.returning){const L=t.x-x.x,C=t.z-x.z,A=Math.hypot(L,C)||1;h.vx=L/A*h.w.speed*1.15,h.vz=C/A*h.w.speed*1.15,A<1.3&&(h.life=0)}}else(h.kind==="ricochet"||h.kind==="blade")&&(h.mesh.rotation.y+=16*n);const g=x.x+h.vx*n,m=x.z+h.vz*n,E=zi(g,m,h.kind==="blade"?.65:.22);if(E){if(h.kind==="blade"&&E.destructible)wa(g,m,1.8);else if(h.kind==="ricochet"&&h.bounces>0)h.bounces--,zi(g,x.z,.22)?h.vx=-h.vx:h.vz=-h.vz,Dt(x.x,.8,x.z,3800852,5,5);else if(h.kind!=="boomerang"){Dt(x.x,.8,x.z,16777215,4,4),M.worldGroup.remove(h.mesh),M.projectiles.splice(d,1);continue}}else x.x=g,x.z=m;let w=h.life<=0;const S=h.kind==="blade"?1.25:.65;for(const L of M.enemies){if(L.dead||h.hitSet.has(L))continue;const C=L.spr.group.position;if(Math.hypot(C.x-x.x,C.z-x.z)<L.def.size*.45+S){h.hitSet.add(L);const A=Math.hypot(h.vx,h.vz)||1;if(Wi(L,h.w.damage,h.vx/A*(h.w.knockback||4),h.vz/A*(h.w.knockback||4),h.w.stun||0,h.w.burnDamage||0),Dt(x.x,.9,x.z,parseInt(h.w.color.slice(1),16),5,6),h.kind!=="boomerang"&&h.kind!=="blade"){w=!0;break}}}w&&(M.worldGroup.remove(h.mesh),M.projectiles.splice(d,1))}for(let d=M.enemyProjectiles.length-1;d>=0;d--){const h=M.enemyProjectiles[d];h.life-=n;const x=h.mesh.position;if(h.homing){const g=t.x-x.x,m=t.z-x.z,E=Math.hypot(g,m)||1;h.vx+=g/E*14*n,h.vz+=m/E*14*n;const w=Math.hypot(h.vx,h.vz);w>11&&(h.vx=h.vx/w*11,h.vz=h.vz/w*11)}if(x.x+=h.vx*n,x.z+=h.vz*n,h.life<=0||zi(x.x,x.z,.2)){M.worldGroup.remove(h.mesh),M.enemyProjectiles.splice(d,1);continue}Math.hypot(x.x-t.x,x.z-t.z)<.9&&(Ro(h.dmg),M.worldGroup.remove(h.mesh),M.enemyProjectiles.splice(d,1))}for(let d=M.particles.length-1;d>=0;d--){const h=M.particles[d];h.life-=n,h.vy-=18*n,h.x+=h.vx*n,h.y=Math.max(.1,h.y+h.vy*n),h.z+=h.vz*n,h.scale=Math.max(.01,h.life/h.maxLife),h.life<=0&&M.particles.splice(d,1)}Bx();for(let d=M.vfx.length-1;d>=0;d--){const h=M.vfx[d];h.life-=n;const x=1-Math.max(0,h.life/h.maxLife);h.kind==="ring"?(h.mesh.scale.setScalar(.5+x*h.maxRadius),h.mesh.material.opacity=(1-x)*.85):h.mesh.material.opacity=(1-x)*.45,h.life<=0&&(M.worldGroup.remove(h.mesh),M.vfx.splice(d,1))}for(const d of M.waterMeshes)d.position.y=.04+Math.sin(M.time*2.8)*.03;const u=Math.min(t.z+Ct.lookShiftZ,et-12),f=t.x,p=u-Ct.lookShiftZ+Ct.zOffset;It.position.x+=(f-It.position.x)*Math.min(1,n*8),It.position.z+=(p-It.position.z)*Math.min(1,n*8),It.position.y+=(Ct.height-It.position.y)*Math.min(1,n*8),M.shake>0&&(M.shake=Math.max(0,M.shake-n*2.4),It.position.x+=(Math.random()-.5)*M.shake*1.4,It.position.z+=(Math.random()-.5)*M.shake*1.4),It.lookAt(t.x,.5,u),Qa(),Ao+=n,Ao>=.07&&(Ao=0,Ox())}function Ro(n){if(M.invuln>0||M.mode!=="playing")return;M.hp=Math.max(0,M.hp-n),M.invuln=.85,M.shake=Math.max(M.shake,.35),Mt.sfxHurt();const e=M.player.group.position;Dt(e.x,.9,e.z,16722517,10,7),M.hp<=0&&(M.mode="gameover",As("💀 被僵尸放倒了！GAME OVER",`你的最终得分：<b>${M.score}</b><br/>别放弃，邻居还在等你！`,[{label:"重玩本关",primary:!0,onClick:()=>os(M.stageIdx)},{label:"返回录像带菜单",primary:!1,onClick:Br}]))}function Mf(n){requestAnimationFrame(Mf);const e=Math.min(.05,(n-Ec)/1e3);Ec=n,kx(e),xx(),Vt.render(En,It)}window.addEventListener("resize",Ir);typeof ResizeObserver<"u"&&new ResizeObserver(()=>Ir()).observe(Ji);Ir();ff();Lx();pf();M.mode="title";Dr.style.display="none";Ur.style.display="flex";qa().then(()=>{M.mode==="title"&&!M.player&&(os(0),M.mode="title",Dr.style.display="none",Ur.style.display="flex")});requestAnimationFrame(Mf);window.__GAME__={__batch:()=>M.batchStats,__perf:()=>({calls:Vt.info.render.calls,triangles:Vt.info.render.triangles,geometries:Vt.info.memory.geometries,textures:Vt.info.memory.textures,programs:Vt.info.programs.length,dpr:Vt.getPixelRatio(),lights:(()=>{let n=0,e=0;return En.traverse(t=>{t.isPointLight&&n++,t.isDirectionalLight&&e++}),{point:n,dir:e}})(),objects:(()=>{let n=0,e=0;return En.traverse(t=>{n++,t.isMesh&&e++}),{n,meshes:e}})()}),startStage:n=>Fr(n,!1),selectWeapon:n=>Nn(n),fireOnce:()=>{M.fireCd=0,vf()},rescueAllHostages:()=>{for(const n of M.hostages)!n.saved&&!n.dead&&(n.saved=!0,M.savedCount++,M.score+=n.bonus,M.worldGroup.remove(n.spr.group));Ta(),Qa()},getStickState:()=>({move:{active:st.active,dx:st.dx,dy:st.dy},aim:{active:ct.active,dx:ct.dx,dy:ct.dy},playerPos:M.player?{x:M.player.group.position.x,z:M.player.group.position.z}:null,projectiles:M.projectiles.length,fireCount:M.fireCount,portrait:Ct.portrait,stageSize:Qi()}),getState:()=>({mode:M.mode,stageIdx:M.stageIdx,weaponId:Ot[M.weaponIdx].id,enemyCount:M.enemies.filter(n=>!n.dead).length,savedCount:M.savedCount,totalHostages:M.hostages.length,portalOpen:M.portalOpen,score:M.score,hp:M.hp,enemyTypesTotal:Object.keys(sf).length,hostageTypesTotal:xa.length,weaponTypesTotal:Ot.length,levelCount:Hi.length})};
