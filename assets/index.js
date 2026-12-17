var Cc=Object.defineProperty,_m=(e,t)=>{let a=Object.setPrototypeOf({},null);for(var r in e)Cc(a,r,{get:e[r],enumerable:!0});return t&1||Cc(a,Symbol.toStringTag,{value:"Module"}),t&2?a:Object.preventExtensions(a)};(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(let i of r)if(i.type==="childList")for(let n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(r){let i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),i.credentials=r.crossOrigin==="use-credentials"?"include":r.crossOrigin==="anonymous"?"omit":"same-origin",i}function a(r){if(r.ep)return;r.ep=!0;let i=t(r);fetch(r.href,i)}})();var bm={sun:{direction:[-.56,.72,-.41],color:"#fff3d8",intensity:2.35},ambient:{sky:"#dcecff",ground:"#c9d3b0",intensity:2},sky:{top:"#45a3dc",middle:"#8bcfec",haze:"#c9e7e8",warm:"#c9e7e8",glow:"#a09671",clouds:"#ffffff",cloudShade:"#bad5e9",ridges:["#a9d3e2","#9ccfcb"],disc:{direction:null,color:"#ffffff",size:0},streaks:0,stars:0,shafts:0},fog:{near:32,far:290},vista:{far:900,mistLit:"#ffffff",mistShade:"#cfe2ec"},tint:{sun:"#ffffff",shade:"#ffffff"},wind:1,rain:0,fluff:1,fauna:{birds:!0,butterflies:!0}},Mm={clear:{},morning:{sun:{direction:[-.6,.64,-.36],color:"#ffe9c8",intensity:2.35},ambient:{sky:"#e6e2ff",ground:"#d8cdb8",intensity:2},sky:{top:"#6eaee6",middle:"#b4daf2",haze:"#f9e0d2",warm:"#ffdcc2",glow:"#b08468",clouds:"#fffaf2",cloudShade:"#d6c6e4",ridges:["#c4bfe2","#b3cbd6"]},fog:{near:40,far:330,color:"#dbe6ea"},tint:{sun:"#fff4e4",shade:"#f2ecff"}},sunset:{sun:{direction:[-.8,.36,-.47],color:"#ffc58a",intensity:2.5},ambient:{sky:"#d9c6ea",ground:"#c9a98f",intensity:1.7},sky:{top:"#5f79b8",middle:"#eeb7a0",haze:"#f7cfa6",warm:"#f7cfa6",glow:"#ffb070",clouds:"#ffd9c2",cloudShade:"#d7b3c0",ridges:["#d9a9ac","#c79a98"]},fog:{near:26,far:250},tint:{sun:"#ffd9b0",shade:"#d8bde0"},wind:.7},dusk:{sun:{direction:[-.8,.3,-.52],color:"#f7ac70",intensity:2.2},ambient:{sky:"#8c9fd8",ground:"#75708a",intensity:1.5},sky:{top:"#1d3160",middle:"#53699d",haze:"#7886b0",warm:"#f7ab68",glow:"#2c1e18",clouds:"#f3bd8e",cloudShade:"#5d6d98",ridges:["#93a1c4","#8494ba"],disc:{direction:[-.282,.078,-.955],color:"#ffdca0",size:.034},streaks:.65,stars:1,shafts:.62},fog:{near:70,far:900,color:"#7a86ae"},vista:{far:1700,mistLit:"#f0bd8c",mistShade:"#5e70a0"},tint:{sun:"#f2b988",shade:"#8393c4"},wind:.9,fauna:{butterflies:!1}},rain:{sun:{color:"#dfe8ea",intensity:1.25},ambient:{sky:"#c9d8e2",ground:"#a9b8a6",intensity:1.9},sky:{top:"#7f98a8",middle:"#a6bac2",haze:"#b9cacc",warm:"#b9cacc",glow:"#000000",clouds:"#c3cfd6",cloudShade:"#93a7b3",ridges:["#9db3ba","#8fa9a8"]},fog:{near:18,far:170},vista:{far:330,mistLit:"#c9d6d8",mistShade:"#a3b6bf"},tint:{sun:"#b9c8c6",shade:"#c3d0dc"},wind:1.7,rain:1,fluff:0,fauna:{birds:!1,butterflies:!1}}},Pc=(e,t)=>{let a={...e};for(let[r,i]of Object.entries(t))a[r]=i&&typeof i=="object"&&!Array.isArray(i)?Pc(e[r],i):i;return a},Lc=Object.fromEntries(Object.entries(Mm).map(([e,t])=>[e,Pc(bm,t)])),Dc={high:{pixelRatio:1.5,shadowMap:4096,nearGrass:78,farGrass:9.2,sprigs:1.9,reflection:1024,chart:1536},medium:{pixelRatio:1.15,shadowMap:3072,nearGrass:56,farGrass:8,sprigs:1.5,reflection:768,chart:1280},phone:{pixelRatio:1.7,shadowMap:2048,nearGrass:40,farGrass:6.5,sprigs:1.1,reflection:512,chart:1024},low:{pixelRatio:.9,shadowMap:2048,nearGrass:34,farGrass:6.5,sprigs:1,reflection:512,chart:1024}},cn=1e3,Ai=1001,a0=1002,Ya=1003,wm=1004,Sm=1005,Ua=1006,Tm=1007,so=1008,lo=1009,Em=1010,Am=1011,Rm=1012,Cm=1013,ls=1014,hs=1015,Lr=1016,Pm=1017,Lm=1018,Ic=1020,Dm=35902,Im=1021,zm=1022,ho=1023,Um=1024,Nm=1025,zc=1026,Uc=1027,cs=1028,Fm=1029,Om=1030,km=1031,Bm=1033,Vm=33776,Gm=33777,Hm=33778,Wm=33779,Xm=35840,jm=35841,qm=35842,Ym=35843,$m=36196,Zm=37492,Km=37496,Jm=37808,Qm=37809,e1=37810,t1=37811,a1=37812,r1=37813,i1=37814,n1=37815,o1=37816,s1=37817,l1=37818,h1=37819,c1=37820,d1=37821,u1=36492,f1=36494,p1=36495,m1=36283,g1=36284,v1=36285,x1=36286,ds=2300,r0=2301,i0=2302,Nc=2400,Fc=2401,Oc=2402,y1=3200,kc=3201,ba="srgb",co="srgb-linear",us="linear",fs="srgb",n0=7680,_1=35044,b1=35048,uo=2e3,dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let a=this._listeners;return a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let a=t.slice(0);for(let r=0,i=a.length;r<i;r++)a[r].call(this,e);e.target=null}}},ma="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Bc=1234567,fo=Math.PI/180,po=180/Math.PI;function Ri(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ma[e&255]+ma[e>>8&255]+ma[e>>16&255]+ma[e>>24&255]+"-"+ma[t&255]+ma[t>>8&255]+"-"+ma[t>>16&15|64]+ma[t>>24&255]+"-"+ma[a&63|128]+ma[a>>8&255]+"-"+ma[a>>16&255]+ma[a>>24&255]+ma[r&255]+ma[r>>8&255]+ma[r>>16&255]+ma[r>>24&255]).toLowerCase()}function rt(e,t,a){return Math.max(t,Math.min(a,e))}function o0(e,t){return(e%t+t)%t}function M1(e,t,a,r,i){return r+(e-t)*(i-r)/(a-t)}function w1(e,t,a){return e===t?0:(a-e)/(t-e)}function mo(e,t,a){return(1-a)*e+a*t}function S1(e,t,a,r){return mo(e,t,1-Math.exp(-a*r))}function T1(e,t=1){return t-Math.abs(o0(e,t*2)-t)}function E1(e,t,a){return e<=t?0:e>=a?1:(e=(e-t)/(a-t),e*e*(3-2*e))}function A1(e,t,a){return e<=t?0:e>=a?1:(e=(e-t)/(a-t),e*e*e*(e*(e*6-15)+10))}function R1(e,t){return e+Math.floor(Math.random()*(t-e+1))}function C1(e,t){return e+Math.random()*(t-e)}function P1(e){return e*(.5-Math.random())}function L1(e){e!==void 0&&(Bc=e);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D1(e){return e*fo}function I1(e){return e*po}function z1(e){return!(e&e-1)&&e!==0}function U1(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function N1(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function F1(e,t,a,r,i){let n=Math.cos,o=Math.sin,s=n(a/2),l=o(a/2),h=n((t+r)/2),c=o((t+r)/2),d=n((t-r)/2),u=o((t-r)/2),f=n((r-t)/2),m=o((r-t)/2);switch(i){case"XYX":e.set(s*c,l*d,l*u,s*h);break;case"YZY":e.set(l*u,s*c,l*d,s*h);break;case"ZXZ":e.set(l*d,l*u,s*c,s*h);break;case"XZX":e.set(s*c,l*m,l*f,s*h);break;case"YXY":e.set(l*f,s*c,l*m,s*h);break;case"ZYZ":e.set(l*m,l*f,s*c,s*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function un(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ma(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Ca={DEG2RAD:fo,RAD2DEG:po,generateUUID:Ri,clamp:rt,euclideanModulo:o0,mapLinear:M1,inverseLerp:w1,lerp:mo,damp:S1,pingpong:T1,smoothstep:E1,smootherstep:A1,randInt:R1,randFloat:C1,randFloatSpread:P1,seededRandom:L1,degToRad:D1,radToDeg:I1,isPowerOfTwo:z1,ceilPowerOfTwo:U1,floorPowerOfTwo:N1,setQuaternionFromProperEuler:F1,normalize:Ma,denormalize:un},le=class Wp{constructor(t=0,a=0){Wp.prototype.isVector2=!0,this.x=t,this.y=a}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,a){return this.x=t,this.y=a,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let a=this.x,r=this.y,i=t.elements;return this.x=i[0]*a+i[3]*r+i[6],this.y=i[1]*a+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,a){return this.x=rt(this.x,t.x,a.x),this.y=rt(this.y,t.y,a.y),this}clampScalar(t,a){return this.x=rt(this.x,t,a),this.y=rt(this.y,t,a),this}clampLength(t,a){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let r=this.dot(t)/a;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,r=this.y-t.y;return a*a+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this}rotateAround(t,a){let r=Math.cos(a),i=Math.sin(a),n=this.x-t.x,o=this.y-t.y;return this.x=n*r-o*i+t.x,this.y=n*i+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class Xp{constructor(t,a,r,i,n,o,s,l,h){Xp.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,a,r,i,n,o,s,l,h)}set(t,a,r,i,n,o,s,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=s,c[3]=a,c[4]=n,c[5]=l,c[6]=r,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let a=this.elements,r=t.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],this}extractBasis(t,a,r){return t.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let a=t.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let r=t.elements,i=a.elements,n=this.elements,o=r[0],s=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],f=r[5],m=r[8],x=i[0],v=i[3],p=i[6],y=i[1],g=i[4],_=i[7],S=i[2],b=i[5],T=i[8];return n[0]=o*x+s*y+l*S,n[3]=o*v+s*g+l*b,n[6]=o*p+s*_+l*T,n[1]=h*x+c*y+d*S,n[4]=h*v+c*g+d*b,n[7]=h*p+c*_+d*T,n[2]=u*x+f*y+m*S,n[5]=u*v+f*g+m*b,n[8]=u*p+f*_+m*T,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[3]*=t,a[6]*=t,a[1]*=t,a[4]*=t,a[7]*=t,a[2]*=t,a[5]*=t,a[8]*=t,this}determinant(){let t=this.elements,a=t[0],r=t[1],i=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8];return a*o*c-a*s*h-r*n*c+r*s*l+i*n*h-i*o*l}invert(){let t=this.elements,a=t[0],r=t[1],i=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],d=c*o-s*h,u=s*l-c*n,f=h*n-o*l,m=a*d+r*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*h-c*r)*x,t[2]=(s*r-i*o)*x,t[3]=u*x,t[4]=(c*a-i*l)*x,t[5]=(i*n-s*a)*x,t[6]=f*x,t[7]=(r*l-h*a)*x,t[8]=(o*a-r*n)*x,this}transpose(){let t,a=this.elements;return t=a[1],a[1]=a[3],a[3]=t,t=a[2],a[2]=a[6],a[6]=t,t=a[5],a[5]=a[7],a[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let a=this.elements;return t[0]=a[0],t[1]=a[3],t[2]=a[6],t[3]=a[1],t[4]=a[4],t[5]=a[7],t[6]=a[2],t[7]=a[5],t[8]=a[8],this}setUvTransform(t,a,r,i,n,o,s){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*o+h*s)+o+t,-i*h,i*l,-i*(-h*o+l*s)+s+a,0,0,1),this}scale(t,a){return this.premultiply(s0.makeScale(t,a)),this}rotate(t){return this.premultiply(s0.makeRotation(-t)),this}translate(t,a){return this.premultiply(s0.makeTranslation(t,a)),this}makeTranslation(t,a){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,a,0,0,1),this}makeRotation(t){let a=Math.cos(t),r=Math.sin(t);return this.set(a,-r,0,r,a,0,0,0,1),this}makeScale(t,a){return this.set(t,0,0,0,a,0,0,0,1),this}equals(t){let a=this.elements,r=t.elements;for(let i=0;i<9;i++)if(a[i]!==r[i])return!1;return!0}fromArray(t,a=0){for(let r=0;r<9;r++)this.elements[r]=t[r+a];return this}toArray(t=[],a=0){let r=this.elements;return t[a]=r[0],t[a+1]=r[1],t[a+2]=r[2],t[a+3]=r[3],t[a+4]=r[4],t[a+5]=r[5],t[a+6]=r[6],t[a+7]=r[7],t[a+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},s0=new lt;function Vc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ps(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function O1(){let e=ps("canvas");return e.style.display="block",e}var Gc={};function fn(e){e in Gc||(Gc[e]=!0,console.warn(e))}function k1(e,t,a){return new Promise(function(r,i){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(n,a);break;default:r()}}setTimeout(n,a)})}function B1(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function V1(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Hc=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G1(){let e={enabled:!0,workingColorSpace:co,spaces:{},convert:function(i,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer==="srgb"&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b))),i},fromWorkingColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},toWorkingColorSpace:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?us:this.spaces[i].transfer},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,o){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[co]:{primaries:t,whitePoint:r,transfer:us,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ba},outputColorSpaceConfig:{drawingBufferColorSpace:ba}},[ba]:{primaries:t,whitePoint:r,transfer:fs,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ba}}}),e}var Mt=G1();function Dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,H1=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mn===void 0&&(mn=ps("canvas")),mn.width=e.width,mn.height=e.height;let a=mn.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),t=mn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ps("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let r=a.getImageData(0,0,e.width,e.height),i=r.data;for(let n=0;n<i.length;n++)i[n]=Dr(i[n]/255)*255;return a.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(Dr(t[a]/255)*255):t[a]=Dr(t[a]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W1=0,Xc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let i;if(Array.isArray(r)){i=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?i.push(l0(r[n].image)):i.push(l0(r[n]))}else i=l0(r);a.url=i}return t||(e.images[this.uuid]=a),a}};function l0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?H1.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X1=0,$a=class Jl extends dn{constructor(t=Jl.DEFAULT_IMAGE,a=Jl.DEFAULT_MAPPING,r=Ai,i=Ai,n=Ua,o=so,s=ho,l=lo,h=Jl.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Ri(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=n,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let a=t===void 0||typeof t=="string";if(!a&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cn:t.x-=Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case a0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case cn:t.y-=Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case a0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$a.DEFAULT_IMAGE=null,$a.DEFAULT_MAPPING=300,$a.DEFAULT_ANISOTROPY=1;var Ft=class jp{constructor(t=0,a=0,r=0,i=1){jp.prototype.isVector4=!0,this.x=t,this.y=a,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,a,r,i){return this.x=t,this.y=a,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this.w=t.w+a.w,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this.w+=t.w*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this.w=t.w-a.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let a=this.x,r=this.y,i=this.z,n=this.w,o=t.elements;return this.x=o[0]*a+o[4]*r+o[8]*i+o[12]*n,this.y=o[1]*a+o[5]*r+o[9]*i+o[13]*n,this.z=o[2]*a+o[6]*r+o[10]*i+o[14]*n,this.w=o[3]*a+o[7]*r+o[11]*i+o[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let a=Math.sqrt(1-t.w*t.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let a,r,i,n,o=.01,s=.1,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],v=l[6],p=l[10];if(Math.abs(c-u)<o&&Math.abs(d-x)<o&&Math.abs(m-v)<o){if(Math.abs(c+u)<s&&Math.abs(d+x)<s&&Math.abs(m+v)<s&&Math.abs(h+f+p-3)<s)return this.set(1,0,0,0),this;a=Math.PI;let g=(h+1)/2,_=(f+1)/2,S=(p+1)/2,b=(c+u)/4,T=(d+x)/4,A=(m+v)/4;return g>_&&g>S?g<o?(r=0,i=.707106781,n=.707106781):(r=Math.sqrt(g),i=b/r,n=T/r):_>S?_<o?(r=.707106781,i=0,n=.707106781):(i=Math.sqrt(_),r=b/i,n=A/i):S<o?(r=.707106781,i=.707106781,n=0):(n=Math.sqrt(S),r=T/n,i=A/n),this.set(r,i,n,a),this}let y=Math.sqrt((v-m)*(v-m)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(v-m)/y,this.y=(d-x)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,a){return this.x=rt(this.x,t.x,a.x),this.y=rt(this.y,t.y,a.y),this.z=rt(this.z,t.z,a.z),this.w=rt(this.w,t.w,a.w),this}clampScalar(t,a){return this.x=rt(this.x,t,a),this.y=rt(this.y,t,a),this.z=rt(this.z,t,a),this.w=rt(this.w,t,a),this}clampLength(t,a){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this.w+=(t.w-this.w)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this.z=t.z+(a.z-t.z)*r,this.w=t.w+(a.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this.w=t[a+3],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t[a+3]=this.w,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this.w=t.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},j1=class extends dn{constructor(e=1,t=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ua,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);let i=new $a(r,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);i.flipY=!1,i.generateMipmaps=a.generateMipmaps,i.internalFormat=a.internalFormat,this.textures=[];let n=a.count;for(let o=0;o<n;o++)this.textures[o]=i.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=a;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,r=e.textures.length;a<r;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Xc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Na=class extends j1{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}},jc=class extends $a{constructor(e=null,t=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Ya,this.minFilter=Ya,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},q1=class extends $a{constructor(e=null,t=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Ya,this.minFilter=Ya,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ta=class{constructor(e=0,t=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=r}static slerpFlat(e,t,a,r,i,n,o){let s=a[r+0],l=a[r+1],h=a[r+2],c=a[r+3],d=i[n+0],u=i[n+1],f=i[n+2],m=i[n+3];if(o===0)e[t+0]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c;else if(o===1)e[t+0]=d,e[t+1]=u,e[t+2]=f,e[t+3]=m;else{if(c!==m||s!==d||l!==u||h!==f){let x=1-o,v=s*d+l*u+h*f+c*m,p=v>=0?1:-1,y=1-v*v;if(y>2**-52){let _=Math.sqrt(y),S=Math.atan2(_,v*p);x=Math.sin(x*S)/_,o=Math.sin(o*S)/_}let g=o*p;if(s=s*x+d*g,l=l*x+u*g,h=h*x+f*g,c=c*x+m*g,x===1-o){let _=1/Math.sqrt(s*s+l*l+h*h+c*c);s*=_,l*=_,h*=_,c*=_}}e[t]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c}}static multiplyQuaternionsFlat(e,t,a,r,i,n){let o=a[r],s=a[r+1],l=a[r+2],h=a[r+3],c=i[n],d=i[n+1],u=i[n+2],f=i[n+3];return e[t]=o*f+h*c+s*u-l*d,e[t+1]=s*f+h*d+l*c-o*u,e[t+2]=l*f+h*u+o*d-s*c,e[t+3]=h*f-o*c-s*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,r){return this._x=e,this._y=t,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,r=e._y,i=e._z,n=e._order,o=Math.cos,s=Math.sin,l=o(a/2),h=o(r/2),c=o(i/2),d=s(a/2),u=s(r/2),f=s(i/2);switch(n){case"XYZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"YXZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"ZXY":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"ZYX":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"YZX":this._x=d*h*c+l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c-d*u*f;break;case"XZY":this._x=d*h*c-l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c+d*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],r=t[4],i=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10],d=a+o+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-s)*u,this._y=(i-l)*u,this._z=(n-r)*u}else if(a>o&&a>c){let u=2*Math.sqrt(1+a-o-c);this._w=(h-s)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(i+l)/u}else if(o>c){let u=2*Math.sqrt(1+o-a-c);this._w=(i-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(s+h)/u}else{let u=2*Math.sqrt(1+c-a-o);this._w=(n-r)/u,this._x=(i+l)/u,this._y=(s+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<2**-52?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let r=Math.min(1,t/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,r=e._y,i=e._z,n=e._w,o=t._x,s=t._y,l=t._z,h=t._w;return this._x=a*h+n*o+r*l-i*s,this._y=r*h+n*s+i*o-a*l,this._z=i*h+n*l+a*s-r*o,this._w=n*h-a*o-r*s-i*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let a=this._x,r=this._y,i=this._z,n=this._w,o=n*e._w+a*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=n,this._x=a,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let u=1-t;return this._w=u*n+t*this._w,this._x=u*a+t*this._x,this._y=u*r+t*this._y,this._z=u*i+t*this._z,this.normalize(),this}let l=Math.sqrt(s),h=Math.atan2(l,o),c=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=n*c+this._w*d,this._x=a*c+this._x*d,this._y=r*c+this._y*d,this._z=i*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class qp{constructor(t=0,a=0,r=0){qp.prototype.isVector3=!0,this.x=t,this.y=a,this.z=r}set(t,a,r){return r===void 0&&(r=this.z),this.x=t,this.y=a,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,a){return this.x=t.x*a.x,this.y=t.y*a.y,this.z=t.z*a.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,a){return this.applyQuaternion(qc.setFromAxisAngle(t,a))}applyMatrix3(t){let a=this.x,r=this.y,i=this.z,n=t.elements;return this.x=n[0]*a+n[3]*r+n[6]*i,this.y=n[1]*a+n[4]*r+n[7]*i,this.z=n[2]*a+n[5]*r+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let a=this.x,r=this.y,i=this.z,n=t.elements,o=1/(n[3]*a+n[7]*r+n[11]*i+n[15]);return this.x=(n[0]*a+n[4]*r+n[8]*i+n[12])*o,this.y=(n[1]*a+n[5]*r+n[9]*i+n[13])*o,this.z=(n[2]*a+n[6]*r+n[10]*i+n[14])*o,this}applyQuaternion(t){let a=this.x,r=this.y,i=this.z,n=t.x,o=t.y,s=t.z,l=t.w,h=2*(o*i-s*r),c=2*(s*a-n*i),d=2*(n*r-o*a);return this.x=a+l*h+o*d-s*c,this.y=r+l*c+s*h-n*d,this.z=i+l*d+n*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let a=this.x,r=this.y,i=this.z,n=t.elements;return this.x=n[0]*a+n[4]*r+n[8]*i,this.y=n[1]*a+n[5]*r+n[9]*i,this.z=n[2]*a+n[6]*r+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,a){return this.x=rt(this.x,t.x,a.x),this.y=rt(this.y,t.y,a.y),this.z=rt(this.z,t.z,a.z),this}clampScalar(t,a){return this.x=rt(this.x,t,a),this.y=rt(this.y,t,a),this.z=rt(this.z,t,a),this}clampLength(t,a){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this.z=t.z+(a.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,a){let r=t.x,i=t.y,n=t.z,o=a.x,s=a.y,l=a.z;return this.x=i*l-n*s,this.y=n*o-r*l,this.z=r*s-i*o,this}projectOnVector(t){let a=t.lengthSq();if(a===0)return this.set(0,0,0);let r=t.dot(this)/a;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return h0.copy(this).projectOnVector(t),this.sub(h0)}reflect(t){return this.sub(h0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let r=this.dot(t)/a;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return a*a+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,a,r){let i=Math.sin(a)*t;return this.x=i*Math.sin(r),this.y=Math.cos(a)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,a,r){return this.x=t*Math.sin(a),this.y=r,this.z=t*Math.cos(a),this}setFromMatrixPosition(t){let a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(t){let a=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=a,this.y=r,this.z=i,this}setFromMatrixColumn(t,a){return this.fromArray(t.elements,a*4)}setFromMatrix3Column(t,a){return this.fromArray(t.elements,a*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,a=Math.random()*2-1,r=Math.sqrt(1-a*a);return this.x=r*Math.cos(t),this.y=a,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},h0=new D,qc=new ta,Ir=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let i=a.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let n=0,o=i.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,or):or.fromBufferAttribute(i,n),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox===void 0?(a.boundingBox===null&&a.computeBoundingBox(),ms.copy(a.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let r=e.children;for(let i=0,n=r.length;i<n;i++)this.expandByObject(r[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),gs.subVectors(this.max,go),gn.subVectors(e.a,go),vn.subVectors(e.b,go),xn.subVectors(e.c,go),ri.subVectors(vn,gn),ii.subVectors(xn,vn),Ci.subVectors(gn,xn);let t=[0,-ri.z,ri.y,0,-ii.z,ii.y,0,-Ci.z,Ci.y,ri.z,0,-ri.x,ii.z,0,-ii.x,Ci.z,0,-Ci.x,-ri.y,ri.x,0,-ii.y,ii.x,0,-Ci.y,Ci.x,0];return!c0(t,gn,vn,xn,gs)||(t=[1,0,0,0,1,0,0,0,1],!c0(t,gn,vn,xn,gs))?!1:(vs.crossVectors(ri,ii),t=[vs.x,vs.y,vs.z],c0(t,gn,vn,xn,gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zr=[new D,new D,new D,new D,new D,new D,new D,new D],or=new D,ms=new Ir,gn=new D,vn=new D,xn=new D,ri=new D,ii=new D,Ci=new D,go=new D,gs=new D,vs=new D,Pi=new D;function c0(e,t,a,r,i){for(let n=0,o=e.length-3;n<=o;n+=3){Pi.fromArray(e,n);let s=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),l=t.dot(Pi),h=a.dot(Pi),c=r.dot(Pi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>s)return!1}return!0}var Y1=new Ir,vo=new D,d0=new D,Fa=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t===void 0?Y1.setFromPoints(e).getCenter(a):a.copy(t);let r=0;for(let i=0,n=e.length;i<n;i++)r=Math.max(r,a.distanceToSquared(e[i]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),r=(a-this.radius)*.5;this.center.addScaledVector(vo,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(d0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(d0)),this.expandByPoint(vo.copy(e.center).sub(d0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ur=new D,u0=new D,xs=new D,ni=new D,f0=new D,ys=new D,p0=new D,_s=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,a,r){u0.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(u0);let i=e.distanceTo(t)*.5,n=-this.direction.dot(xs),o=ni.dot(this.direction),s=-ni.dot(xs),l=ni.lengthSq(),h=Math.abs(1-n*n),c,d,u,f;if(h>0)if(c=n*s-o,d=n*o-s,f=i*h,c>=0)if(d>=-f)if(d<=f){let m=1/h;c*=m,d*=m,u=c*(c+n*d+2*o)+d*(n*c+d+2*s)+l}else d=i,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;else d=-i,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;else d<=-f?(c=Math.max(0,-(-n*i+o)),d=c>0?-i:Math.min(Math.max(-i,-s),i),u=-c*c+d*(d+2*s)+l):d<=f?(c=0,d=Math.min(Math.max(-i,-s),i),u=d*(d+2*s)+l):(c=Math.max(0,-(n*i+o)),d=c>0?i:Math.min(Math.max(-i,-s),i),u=-c*c+d*(d+2*s)+l);else d=n>0?-i:i,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;return a&&a.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(u0).addScaledVector(xs,d),u}intersectSphere(e,t){Ur.subVectors(e.center,this.origin);let a=Ur.dot(this.direction),r=Ur.dot(Ur)-a*a,i=e.radius*e.radius;if(r>i)return null;let n=Math.sqrt(i-r),o=a-n,s=a+n;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,r,i,n,o,s,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(a=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(a=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(i=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(i=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),a>n||i>r||((i>a||isNaN(a))&&(a=i),(n<r||isNaN(r))&&(r=n),c>=0?(o=(e.min.z-d.z)*c,s=(e.max.z-d.z)*c):(o=(e.max.z-d.z)*c,s=(e.min.z-d.z)*c),a>s||o>r)||((o>a||a!==a)&&(a=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(a>=0?a:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,a,r,i){f0.subVectors(t,e),ys.subVectors(a,e),p0.crossVectors(f0,ys);let n=this.direction.dot(p0),o;if(n>0){if(r)return null;o=1}else if(n<0)o=-1,n=-n;else return null;ni.subVectors(this.origin,e);let s=o*this.direction.dot(ys.crossVectors(ni,ys));if(s<0)return null;let l=o*this.direction.dot(f0.cross(ni));if(l<0||s+l>n)return null;let h=-o*ni.dot(p0);return h<0?null:this.at(h/n,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class Mc{constructor(t,a,r,i,n,o,s,l,h,c,d,u,f,m,x,v){Mc.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,a,r,i,n,o,s,l,h,c,d,u,f,m,x,v)}set(t,a,r,i,n,o,s,l,h,c,d,u,f,m,x,v){let p=this.elements;return p[0]=t,p[4]=a,p[8]=r,p[12]=i,p[1]=n,p[5]=o,p[9]=s,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mc().fromArray(this.elements)}copy(t){let a=this.elements,r=t.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(t){let a=this.elements,r=t.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(t){let a=t.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(t,a,r){return t.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,a,r){return this.set(t.x,a.x,r.x,0,t.y,a.y,r.y,0,t.z,a.z,r.z,0,0,0,0,1),this}extractRotation(t){let a=this.elements,r=t.elements,i=1/yn.setFromMatrixColumn(t,0).length(),n=1/yn.setFromMatrixColumn(t,1).length(),o=1/yn.setFromMatrixColumn(t,2).length();return a[0]=r[0]*i,a[1]=r[1]*i,a[2]=r[2]*i,a[3]=0,a[4]=r[4]*n,a[5]=r[5]*n,a[6]=r[6]*n,a[7]=0,a[8]=r[8]*o,a[9]=r[9]*o,a[10]=r[10]*o,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(t){let a=this.elements,r=t.x,i=t.y,n=t.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(i),h=Math.sin(i),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=o*c,f=o*d,m=s*c,x=s*d;a[0]=l*c,a[4]=-l*d,a[8]=h,a[1]=f+m*h,a[5]=u-x*h,a[9]=-s*l,a[2]=x-u*h,a[6]=m+f*h,a[10]=o*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,m=h*c,x=h*d;a[0]=u+x*s,a[4]=m*s-f,a[8]=o*h,a[1]=o*d,a[5]=o*c,a[9]=-s,a[2]=f*s-m,a[6]=x+u*s,a[10]=o*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,m=h*c,x=h*d;a[0]=u-x*s,a[4]=-o*d,a[8]=m+f*s,a[1]=f+m*s,a[5]=o*c,a[9]=x-u*s,a[2]=-o*h,a[6]=s,a[10]=o*l}else if(t.order==="ZYX"){let u=o*c,f=o*d,m=s*c,x=s*d;a[0]=l*c,a[4]=m*h-f,a[8]=u*h+x,a[1]=l*d,a[5]=x*h+u,a[9]=f*h-m,a[2]=-h,a[6]=s*l,a[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*h,m=s*l,x=s*h;a[0]=l*c,a[4]=x-u*d,a[8]=m*d+f,a[1]=d,a[5]=o*c,a[9]=-s*c,a[2]=-h*c,a[6]=f*d+m,a[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*h,m=s*l,x=s*h;a[0]=l*c,a[4]=-d,a[8]=h*c,a[1]=u*d+x,a[5]=o*c,a[9]=f*d-m,a[2]=m*d-f,a[6]=s*c,a[10]=x*d+u}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(t){return this.compose($1,t,Z1)}lookAt(t,a,r){let i=this.elements;return Oa.subVectors(t,a),Oa.lengthSq()===0&&(Oa.z=1),Oa.normalize(),oi.crossVectors(r,Oa),oi.lengthSq()===0&&(Math.abs(r.z)===1?Oa.x+=1e-4:Oa.z+=1e-4,Oa.normalize(),oi.crossVectors(r,Oa)),oi.normalize(),bs.crossVectors(Oa,oi),i[0]=oi.x,i[4]=bs.x,i[8]=Oa.x,i[1]=oi.y,i[5]=bs.y,i[9]=Oa.y,i[2]=oi.z,i[6]=bs.z,i[10]=Oa.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let r=t.elements,i=a.elements,n=this.elements,o=r[0],s=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],f=r[13],m=r[2],x=r[6],v=r[10],p=r[14],y=r[3],g=r[7],_=r[11],S=r[15],b=i[0],T=i[4],A=i[8],w=i[12],E=i[1],C=i[5],R=i[9],I=i[13],z=i[2],U=i[6],k=i[10],G=i[14],q=i[3],te=i[7],ne=i[11],ce=i[15];return n[0]=o*b+s*E+l*z+h*q,n[4]=o*T+s*C+l*U+h*te,n[8]=o*A+s*R+l*k+h*ne,n[12]=o*w+s*I+l*G+h*ce,n[1]=c*b+d*E+u*z+f*q,n[5]=c*T+d*C+u*U+f*te,n[9]=c*A+d*R+u*k+f*ne,n[13]=c*w+d*I+u*G+f*ce,n[2]=m*b+x*E+v*z+p*q,n[6]=m*T+x*C+v*U+p*te,n[10]=m*A+x*R+v*k+p*ne,n[14]=m*w+x*I+v*G+p*ce,n[3]=y*b+g*E+_*z+S*q,n[7]=y*T+g*C+_*U+S*te,n[11]=y*A+g*R+_*k+S*ne,n[15]=y*w+g*I+_*G+S*ce,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[4]*=t,a[8]*=t,a[12]*=t,a[1]*=t,a[5]*=t,a[9]*=t,a[13]*=t,a[2]*=t,a[6]*=t,a[10]*=t,a[14]*=t,a[3]*=t,a[7]*=t,a[11]*=t,a[15]*=t,this}determinant(){let t=this.elements,a=t[0],r=t[4],i=t[8],n=t[12],o=t[1],s=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],v=t[11],p=t[15];return m*(+n*l*d-i*h*d-n*s*u+r*h*u+i*s*f-r*l*f)+x*(+a*l*f-a*h*u+n*o*u-i*o*f+i*h*c-n*l*c)+v*(+a*h*d-a*s*f-n*o*d+r*o*f+n*s*c-r*h*c)+p*(-i*s*c-a*l*d+a*s*u+i*o*d-r*o*u+r*l*c)}transpose(){let t=this.elements,a;return a=t[1],t[1]=t[4],t[4]=a,a=t[2],t[2]=t[8],t[8]=a,a=t[6],t[6]=t[9],t[9]=a,a=t[3],t[3]=t[12],t[12]=a,a=t[7],t[7]=t[13],t[13]=a,a=t[11],t[11]=t[14],t[14]=a,this}setPosition(t,a,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=a,i[14]=r),this}invert(){let t=this.elements,a=t[0],r=t[1],i=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],v=t[14],p=t[15],y=d*v*h-x*u*h+x*l*f-s*v*f-d*l*p+s*u*p,g=m*u*h-c*v*h-m*l*f+o*v*f+c*l*p-o*u*p,_=c*x*h-m*d*h+m*s*f-o*x*f-c*s*p+o*d*p,S=m*d*l-c*x*l-m*s*u+o*x*u+c*s*v-o*d*v,b=a*y+r*g+i*_+n*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=y*T,t[1]=(x*u*n-d*v*n-x*i*f+r*v*f+d*i*p-r*u*p)*T,t[2]=(s*v*n-x*l*n+x*i*h-r*v*h-s*i*p+r*l*p)*T,t[3]=(d*l*n-s*u*n-d*i*h+r*u*h+s*i*f-r*l*f)*T,t[4]=g*T,t[5]=(c*v*n-m*u*n+m*i*f-a*v*f-c*i*p+a*u*p)*T,t[6]=(m*l*n-o*v*n-m*i*h+a*v*h+o*i*p-a*l*p)*T,t[7]=(o*u*n-c*l*n+c*i*h-a*u*h-o*i*f+a*l*f)*T,t[8]=_*T,t[9]=(m*d*n-c*x*n-m*r*f+a*x*f+c*r*p-a*d*p)*T,t[10]=(o*x*n-m*s*n+m*r*h-a*x*h-o*r*p+a*s*p)*T,t[11]=(c*s*n-o*d*n-c*r*h+a*d*h+o*r*f-a*s*f)*T,t[12]=S*T,t[13]=(c*x*i-m*d*i+m*r*u-a*x*u-c*r*v+a*d*v)*T,t[14]=(m*s*i-o*x*i-m*r*l+a*x*l+o*r*v-a*s*v)*T,t[15]=(o*d*i-c*s*i+c*r*l-a*d*l-o*r*u+a*s*u)*T,this}scale(t){let a=this.elements,r=t.x,i=t.y,n=t.z;return a[0]*=r,a[4]*=i,a[8]*=n,a[1]*=r,a[5]*=i,a[9]*=n,a[2]*=r,a[6]*=i,a[10]*=n,a[3]*=r,a[7]*=i,a[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(a,r,i))}makeTranslation(t,a,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(t){let a=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(t){let a=Math.cos(t),r=Math.sin(t);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(t){let a=Math.cos(t),r=Math.sin(t);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,a){let r=Math.cos(a),i=Math.sin(a),n=1-r,o=t.x,s=t.y,l=t.z,h=n*o,c=n*s;return this.set(h*o+r,h*s-i*l,h*l+i*s,0,h*s+i*l,c*s+r,c*l-i*o,0,h*l-i*s,c*l+i*o,n*l*l+r,0,0,0,0,1),this}makeScale(t,a,r){return this.set(t,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,a,r,i,n,o){return this.set(1,r,n,0,t,1,o,0,a,i,1,0,0,0,0,1),this}compose(t,a,r){let i=this.elements,n=a._x,o=a._y,s=a._z,l=a._w,h=n+n,c=o+o,d=s+s,u=n*h,f=n*c,m=n*d,x=o*c,v=o*d,p=s*d,y=l*h,g=l*c,_=l*d,S=r.x,b=r.y,T=r.z;return i[0]=(1-(x+p))*S,i[1]=(f+_)*S,i[2]=(m-g)*S,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(u+p))*b,i[6]=(v+y)*b,i[7]=0,i[8]=(m+g)*T,i[9]=(v-y)*T,i[10]=(1-(u+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,a,r){let i=this.elements,n=yn.set(i[0],i[1],i[2]).length(),o=yn.set(i[4],i[5],i[6]).length(),s=yn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],sr.copy(this);let l=1/n,h=1/o,c=1/s;return sr.elements[0]*=l,sr.elements[1]*=l,sr.elements[2]*=l,sr.elements[4]*=h,sr.elements[5]*=h,sr.elements[6]*=h,sr.elements[8]*=c,sr.elements[9]*=c,sr.elements[10]*=c,a.setFromRotationMatrix(sr),r.x=n,r.y=o,r.z=s,this}makePerspective(t,a,r,i,n,o,s=uo){let l=this.elements,h=2*n/(a-t),c=2*n/(r-i),d=(a+t)/(a-t),u=(r+i)/(r-i),f,m;if(s===2e3)f=-(o+n)/(o-n),m=-2*o*n/(o-n);else if(s===2001)f=-o/(o-n),m=-o*n/(o-n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,a,r,i,n,o,s=uo){let l=this.elements,h=1/(a-t),c=1/(r-i),d=1/(o-n),u=(a+t)*h,f=(r+i)*c,m,x;if(s===2e3)m=(o+n)*d,x=-2*d;else if(s===2001)m=n*d,x=-1*d;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let a=this.elements,r=t.elements;for(let i=0;i<16;i++)if(a[i]!==r[i])return!1;return!0}fromArray(t,a=0){for(let r=0;r<16;r++)this.elements[r]=t[r+a];return this}toArray(t=[],a=0){let r=this.elements;return t[a]=r[0],t[a+1]=r[1],t[a+2]=r[2],t[a+3]=r[3],t[a+4]=r[4],t[a+5]=r[5],t[a+6]=r[6],t[a+7]=r[7],t[a+8]=r[8],t[a+9]=r[9],t[a+10]=r[10],t[a+11]=r[11],t[a+12]=r[12],t[a+13]=r[13],t[a+14]=r[14],t[a+15]=r[15],t}},yn=new D,sr=new it,$1=new D(0,0,0),Z1=new D(1,1,1),oi=new D,bs=new D,Oa=new D,Yc=new it,$c=new ta,lr=class Yp{constructor(t=0,a=0,r=0,i=Yp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=a,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,a,r,i=this._order){return this._x=t,this._y=a,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,a=this._order,r=!0){let i=t.elements,n=i[0],o=i[4],s=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],f=i[10];switch(a){case"XYZ":this._y=Math.asin(rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,a,r){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,a,r)}setFromVector3(t,a=this._order){return this.set(t.x,t.y,t.z,a)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var m0=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},K1=0,Zc=new D,_n=new ta,Nr=new it,Ms=new D,xo=new D,J1=new D,Q1=new ta,Kc=new D(1,0,0),Jc=new D(0,1,0),Qc=new D(0,0,1),ed={type:"added"},eg={type:"removed"},bn={type:"childadded",child:null},g0={type:"childremoved",child:null},aa=class Ql extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ql.DEFAULT_UP.clone();let t=new D,a=new lr,r=new ta,i=new D(1,1,1);function n(){r.setFromEuler(a,!1)}function o(){a.setFromQuaternion(r,void 0,!1)}a._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new lt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Ql.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ql.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,a){this.quaternion.setFromAxisAngle(t,a)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,a){return _n.setFromAxisAngle(t,a),this.quaternion.multiply(_n),this}rotateOnWorldAxis(t,a){return _n.setFromAxisAngle(t,a),this.quaternion.premultiply(_n),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,a){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(a)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(t,a,r){t.isVector3?Ms.copy(t):Ms.set(t,a,r);let i=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(xo,Ms,this.up):Nr.lookAt(Ms,xo,this.up),this.quaternion.setFromRotationMatrix(Nr),i&&(Nr.extractRotation(i.matrixWorld),_n.setFromRotationMatrix(Nr),this.quaternion.premultiply(_n.invert()))}add(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),bn.child=t,this.dispatchEvent(bn),bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let a=this.children.indexOf(t);return a!==-1&&(t.parent=null,this.children.splice(a,1),t.dispatchEvent(eg),g0.child=t,this.dispatchEvent(g0),g0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),bn.child=t,this.dispatchEvent(bn),bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,a){if(this[t]===a)return this;for(let r=0,i=this.children.length;r<i;r++){let n=this.children[r].getObjectByProperty(t,a);if(n!==void 0)return n}}getObjectsByProperty(t,a,r=[]){this[t]===a&&r.push(this);let i=this.children;for(let n=0,o=i.length;n<o;n++)i[n].getObjectsByProperty(t,a,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,J1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Q1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return t.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(t){t(this);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].traverseVisible(t)}traverseAncestors(t){let a=this.parent;a!==null&&(t(a),a.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].updateMatrixWorld(t)}updateWorldMatrix(t,a){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let n=0,o=i.length;n<o;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){let a=t===void 0||typeof t=="string",r={};a&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(n(t.materials,this.material[l]));i.material=s}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];i.animations.push(n(t.animations,l))}}if(a){let s=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),f.length>0&&(r.animations=f),m.length>0&&(r.nodes=m)}return r.object=i,r;function o(s){let l=[];for(let h in s){let c=s[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,a=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),a===!0)for(let r=0;r<t.children.length;r++){let i=t.children[r];this.add(i.clone())}return this}};aa.DEFAULT_UP=new D(0,1,0),aa.DEFAULT_MATRIX_AUTO_UPDATE=!0,aa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=new D,Fr=new D,v0=new D,Or=new D,Mn=new D,wn=new D,td=new D,x0=new D,y0=new D,_0=new D,b0=new Ft,M0=new Ft,w0=new Ft,yo=class io{constructor(t=new D,a=new D,r=new D){this.a=t,this.b=a,this.c=r}static getNormal(t,a,r,i){i.subVectors(r,a),hr.subVectors(t,a),i.cross(hr);let n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,a,r,i,n){hr.subVectors(i,a),Fr.subVectors(r,a),v0.subVectors(t,a);let o=hr.dot(hr),s=hr.dot(Fr),l=hr.dot(v0),h=Fr.dot(Fr),c=Fr.dot(v0),d=o*h-s*s;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(h*l-s*c)*u,m=(o*c-s*l)*u;return n.set(1-f-m,m,f)}static containsPoint(t,a,r,i){return this.getBarycoord(t,a,r,i,Or)!==null&&Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(t,a,r,i,n,o,s,l){return this.getBarycoord(t,a,r,i,Or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Or.x),l.addScaledVector(o,Or.y),l.addScaledVector(s,Or.z),l)}static getInterpolatedAttribute(t,a,r,i,n,o){return b0.setScalar(0),M0.setScalar(0),w0.setScalar(0),b0.fromBufferAttribute(t,a),M0.fromBufferAttribute(t,r),w0.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(b0,n.x),o.addScaledVector(M0,n.y),o.addScaledVector(w0,n.z),o}static isFrontFacing(t,a,r,i){return hr.subVectors(r,a),Fr.subVectors(t,a),hr.cross(Fr).dot(i)<0}set(t,a,r){return this.a.copy(t),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(t,a,r,i){return this.a.copy(t[a]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,a,r,i){return this.a.fromBufferAttribute(t,a),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hr.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),hr.cross(Fr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return io.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,a){return io.getBarycoord(t,this.a,this.b,this.c,a)}getInterpolation(t,a,r,i,n){return io.getInterpolation(t,this.a,this.b,this.c,a,r,i,n)}containsPoint(t){return io.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return io.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,a){let r=this.a,i=this.b,n=this.c,o,s;Mn.subVectors(i,r),wn.subVectors(n,r),x0.subVectors(t,r);let l=Mn.dot(x0),h=wn.dot(x0);if(l<=0&&h<=0)return a.copy(r);y0.subVectors(t,i);let c=Mn.dot(y0),d=wn.dot(y0);if(c>=0&&d<=c)return a.copy(i);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),a.copy(r).addScaledVector(Mn,o);_0.subVectors(t,n);let f=Mn.dot(_0),m=wn.dot(_0);if(m>=0&&f<=m)return a.copy(n);let x=f*h-l*m;if(x<=0&&h>=0&&m<=0)return s=h/(h-m),a.copy(r).addScaledVector(wn,s);let v=c*m-f*d;if(v<=0&&d-c>=0&&f-m>=0)return td.subVectors(n,i),s=(d-c)/(d-c+(f-m)),a.copy(i).addScaledVector(td,s);let p=1/(v+x+u);return o=x*p,s=u*p,a.copy(r).addScaledVector(Mn,o).addScaledVector(wn,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ws={h:0,s:0,l:0};function S0(e,t,a){return a<0&&(a+=1),a>1&&--a,a<1/6?e+(t-e)*6*a:a<.5?t:a<2/3?e+(t-e)*6*(2/3-a):e}var Le=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ba){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,a,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=a,Mt.toWorkingColorSpace(this,r),this}setHSL(e,t,a,r=Mt.workingColorSpace){if(e=o0(e,1),t=rt(t,0,1),a=rt(a,0,1),t===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+t):a+t-a*t,n=2*a-i;this.r=S0(n,i,e+1/3),this.g=S0(n,i,e),this.b=S0(n,i,e-1/3)}return Mt.toWorkingColorSpace(this,r),this}setStyle(e,t=ba){function a(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=r[1],n=i.length;if(n===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(i,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ba){let a=ad[e.toLowerCase()];return a===void 0?console.warn("THREE.Color: Unknown color "+e):this.setHex(a,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ba){return Mt.fromWorkingColorSpace(ga.copy(this),e),Math.round(rt(ga.r*255,0,255))*65536+Math.round(rt(ga.g*255,0,255))*256+Math.round(rt(ga.b*255,0,255))}getHexString(e=ba){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(ga.copy(this),t);let a=ga.r,r=ga.g,i=ga.b,n=Math.max(a,r,i),o=Math.min(a,r,i),s,l,h=(o+n)/2;if(o===n)s=0,l=0;else{let c=n-o;switch(l=h<=.5?c/(n+o):c/(2-n-o),n){case a:s=(r-i)/c+(r<i?6:0);break;case r:s=(i-a)/c+2;break;case i:s=(a-r)/c+4}s/=6}return e.h=s,e.s=l,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(ga.copy(this),t),e.r=ga.r,e.g=ga.g,e.b=ga.b,e}getStyle(e=ba){Mt.fromWorkingColorSpace(ga.copy(this),e);let t=ga.r,a=ga.g,r=ga.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,a){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ws);let a=mo(si.h,ws.h,t),r=mo(si.s,ws.s,t),i=mo(si.l,ws.l,t);return this.setHSL(a,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*a+i[6]*r,this.g=i[1]*t+i[4]*a+i[7]*r,this.b=i[2]*t+i[5]*a+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ga=new Le;Le.NAMES=ad;var tg=0,kr=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=n0,this.stencilZFail=n0,this.stencilZPass=n0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let a=e[t];if(a===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(a):r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(a.blending=this.blending),this.side!==0&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==204&&(a.blendSrc=this.blendSrc),this.blendDst!==205&&(a.blendDst=this.blendDst),this.blendEquation!==100&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(a.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(i){let n=[];for(let o in i){let s=i[o];delete s.metadata,n.push(s)}return n}if(t){let i=r(e.textures),n=r(e.images);i.length>0&&(a.textures=i),n.length>0&&(a.images=n)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let r=t.length;a=Array(r);for(let i=0;i!==r;++i)a[i]=t[i].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gr=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Br=ag();function ag(){let e=new ArrayBuffer(4),t=new Float32Array(e),a=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,i[l]=24,i[l|256]=24):(r[l]=31744,r[l|256]=64512,i[l]=13,i[l|256]=13)}let n=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:t,uint32View:a,baseTable:r,shiftTable:i,mantissaTable:n,exponentTable:o,offsetTable:s}}function rg(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=rt(e,-65504,65504),Br.floatView[0]=e;let t=Br.uint32View[0],a=t>>23&511;return Br.baseTable[a]+((t&8388607)>>Br.shiftTable[a])}function ig(e){let t=e>>10;return Br.uint32View[0]=Br.mantissaTable[Br.offsetTable[t]+(e&1023)]+Br.exponentTable[t],Br.floatView[0]}var ng={toHalfFloat:rg,fromHalfFloat:ig},Yt=new D,Ss=new le,ht=class{constructor(e,t,a=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=a,this.usage=_1,this.updateRanges=[],this.gpuType=hs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=un(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=Ma(a,this.array)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ma(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ma(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ma(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ma(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=Ma(t,this.array),a=Ma(a,this.array)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,r){return e*=this.itemSize,this.normalized&&(t=Ma(t,this.array),a=Ma(a,this.array),r=Ma(r,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,t,a,r,i){return e*=this.itemSize,this.normalized&&(t=Ma(t,this.array),a=Ma(a,this.array),r=Ma(r,this.array),i=Ma(i,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},rd=class extends ht{constructor(e,t,a){super(new Uint16Array(e),t,a)}},id=class extends ht{constructor(e,t,a){super(new Uint32Array(e),t,a)}},Te=class extends ht{constructor(e,t,a){super(new Float32Array(e),t,a)}},og=0,Za=new it,T0=new aa,Sn=new D,ka=new Ir,_o=new Ir,ra=new D,He=class $p extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(Vc(t)?id:rd)(t,1):t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,a){return this.attributes[t]=a,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,a,r=0){this.groups.push({start:t,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,a){this.drawRange.start=t,this.drawRange.count=a}applyMatrix4(t){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(t),a.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new lt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Za.makeRotationFromQuaternion(t),this.applyMatrix4(Za),this}rotateX(t){return Za.makeRotationX(t),this.applyMatrix4(Za),this}rotateY(t){return Za.makeRotationY(t),this.applyMatrix4(Za),this}rotateZ(t){return Za.makeRotationZ(t),this.applyMatrix4(Za),this}translate(t,a,r){return Za.makeTranslation(t,a,r),this.applyMatrix4(Za),this}scale(t,a,r){return Za.makeScale(t,a,r),this.applyMatrix4(Za),this}lookAt(t){return T0.lookAt(t),T0.updateMatrix(),this.applyMatrix4(T0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sn).negate(),this.translate(Sn.x,Sn.y,Sn.z),this}setFromPoints(t){let a=this.getAttribute("position");if(a===void 0){let r=[];for(let i=0,n=t.length;i<n;i++){let o=t[i];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(r,3))}else{let r=Math.min(t.length,a.count);for(let i=0;i<r;i++){let n=t[i];a.setXYZ(i,n.x,n.y,n.z||0)}t.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ir);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),a)for(let r=0,i=a.length;r<i;r++){let n=a[r];ka.setFromBufferAttribute(n),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,ka.min),this.boundingBox.expandByPoint(ra),ra.addVectors(this.boundingBox.max,ka.max),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(ka.min),this.boundingBox.expandByPoint(ka.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);else if(t){let r=this.boundingSphere.center;if(ka.setFromBufferAttribute(t),a)for(let n=0,o=a.length;n<o;n++){let s=a[n];_o.setFromBufferAttribute(s),this.morphTargetsRelative?(ra.addVectors(ka.min,_o.min),ka.expandByPoint(ra),ra.addVectors(ka.max,_o.max),ka.expandByPoint(ra)):(ka.expandByPoint(_o.min),ka.expandByPoint(_o.max))}ka.getCenter(r);let i=0;for(let n=0,o=t.count;n<o;n++)ra.fromBufferAttribute(t,n),i=Math.max(i,r.distanceToSquared(ra));if(a)for(let n=0,o=a.length;n<o;n++){let s=a[n],l=this.morphTargetsRelative;for(let h=0,c=s.count;h<c;h++)ra.fromBufferAttribute(s,h),l&&(Sn.fromBufferAttribute(t,h),ra.add(Sn)),i=Math.max(i,r.distanceToSquared(ra))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,a=this.attributes;if(t===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=a.position,i=a.normal,n=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*r.count),4));let o=this.getAttribute("tangent"),s=[],l=[];for(let A=0;A<r.count;A++)s[A]=new D,l[A]=new D;let h=new D,c=new D,d=new D,u=new le,f=new le,m=new le,x=new D,v=new D;function p(A,w,E){h.fromBufferAttribute(r,A),c.fromBufferAttribute(r,w),d.fromBufferAttribute(r,E),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),m.fromBufferAttribute(n,E),c.sub(h),d.sub(h),f.sub(u),m.sub(u);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),v.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(C),s[A].add(x),s[w].add(x),s[E].add(x),l[A].add(v),l[w].add(v),l[E].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let E=y[A],C=E.start,R=E.count;for(let I=C,z=C+R;I<z;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let g=new D,_=new D,S=new D,b=new D;function T(A){S.fromBufferAttribute(i,A),b.copy(S);let w=s[A];g.copy(w),g.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(b,w);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,g.x,g.y,g.z,E)}for(let A=0,w=y.length;A<w;++A){let E=y[A],C=E.start,R=E.count;for(let I=C,z=C+R;I<z;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){let t=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ht(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let u=0,f=r.count;u<f;u++)r.setXYZ(u,0,0,0);let i=new D,n=new D,o=new D,s=new D,l=new D,h=new D,c=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),v=t.getX(u+2);i.fromBufferAttribute(a,m),n.fromBufferAttribute(a,x),o.fromBufferAttribute(a,v),c.subVectors(o,n),d.subVectors(i,n),c.cross(d),s.fromBufferAttribute(r,m),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,v),s.add(c),l.add(c),h.add(c),r.setXYZ(m,s.x,s.y,s.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,f=a.count;u<f;u+=3)i.fromBufferAttribute(a,u+0),n.fromBufferAttribute(a,u+1),o.fromBufferAttribute(a,u+2),c.subVectors(o,n),d.subVectors(i,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let a=0,r=t.count;a<r;a++)ra.fromBufferAttribute(t,a),ra.normalize(),t.setXYZ(a,ra.x,ra.y,ra.z)}toNonIndexed(){function t(s,l){let h=s.array,c=s.itemSize,d=s.normalized,u=new h.constructor(l.length*c),f=0,m=0;for(let x=0,v=l.length;x<v;x++){f=s.isInterleavedBufferAttribute?l[x]*s.data.stride+s.offset:l[x]*c;for(let p=0;p<c;p++)u[m++]=h[f++]}return new ht(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new $p,r=this.index.array,i=this.attributes;for(let s in i){let l=t(i[s],r);a.setAttribute(s,l)}let n=this.morphAttributes;for(let s in n){let l=[],h=n[s];for(let c=0,d=h.length;c<d;c++){let u=t(h[c],r);l.push(u)}a.morphAttributes[s]=l}a.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let h=o[s];a.addGroup(h.start,h.count,h.materialIndex)}return a}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let a=this.index;a!==null&&(t.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(a));let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(a))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(a));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new it,Li=new _s,Ts=new Fa,od=new D,Es=new D,As=new D,Rs=new D,E0=new D,Cs=new D,sd=new D,Ps=new D,We=class extends aa{constructor(e=new He,t=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=a.length;r<i;r++){let n=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let a=this.geometry,r=a.attributes.position,i=a.morphAttributes.position,n=a.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Cs.set(0,0,0);for(let s=0,l=i.length;s<l;s++){let h=o[s],c=i[s];h!==0&&(E0.fromBufferAttribute(c,e),n?Cs.addScaledVector(E0,h):Cs.addScaledVector(E0.sub(t),h))}t.add(Cs)}return t}raycast(e,t){let a=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Ts.copy(a.boundingSphere),Ts.applyMatrix4(i),Li.copy(e.ray).recast(e.near),Ts.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Ts,od)===null||Li.origin.distanceToSquared(od)>(e.far-e.near)**2)||(nd.copy(i).invert(),Li.copy(e.ray).applyMatrix4(nd),(a.boundingBox===null||Li.intersectsBox(a.boundingBox)!==!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,a){let r,i=this.geometry,n=this.material,o=i.index,s=i.attributes.position,l=i.attributes.uv,h=i.attributes.uv1,c=i.attributes.normal,d=i.groups,u=i.drawRange;if(o!==null)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let x=d[f],v=n[x.materialIndex],p=Math.max(x.start,u.start),y=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let g=p,_=y;g<_;g+=3){let S=o.getX(g),b=o.getX(g+1),T=o.getX(g+2);r=Ls(this,v,e,a,l,h,c,S,b,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=f,v=m;x<v;x+=3){let p=o.getX(x),y=o.getX(x+1),g=o.getX(x+2);r=Ls(this,n,e,a,l,h,c,p,y,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let f=0,m=d.length;f<m;f++){let x=d[f],v=n[x.materialIndex],p=Math.max(x.start,u.start),y=Math.min(s.count,Math.min(x.start+x.count,u.start+u.count));for(let g=p,_=y;g<_;g+=3){let S=g,b=g+1,T=g+2;r=Ls(this,v,e,a,l,h,c,S,b,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),m=Math.min(s.count,u.start+u.count);for(let x=f,v=m;x<v;x+=3){let p=x,y=x+1,g=x+2;r=Ls(this,n,e,a,l,h,c,p,y,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function sg(e,t,a,r,i,n,o,s){let l;if(l=t.side===1?r.intersectTriangle(o,n,i,!0,s):r.intersectTriangle(i,n,o,t.side===0,s),l===null)return null;Ps.copy(s),Ps.applyMatrix4(e.matrixWorld);let h=a.ray.origin.distanceTo(Ps);return h<a.near||h>a.far?null:{distance:h,point:Ps.clone(),object:e}}function Ls(e,t,a,r,i,n,o,s,l,h){e.getVertexPosition(s,Es),e.getVertexPosition(l,As),e.getVertexPosition(h,Rs);let c=sg(e,t,a,r,Es,As,Rs,sd);if(c){let d=new D;yo.getBarycoord(sd,Es,As,Rs,d),i&&(c.uv=yo.getInterpolatedAttribute(i,s,l,h,d,new le)),n&&(c.uv1=yo.getInterpolatedAttribute(n,s,l,h,d,new le)),o&&(c.normal=yo.getInterpolatedAttribute(o,s,l,h,d,new D),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:s,b:l,c:h,normal:new D,materialIndex:0};yo.getNormal(Es,As,Rs,u.normal),c.face=u,c.barycoord=d}return c}var ct=class Zp extends He{constructor(t=1,a=1,r=1,i=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:a,depth:r,widthSegments:i,heightSegments:n,depthSegments:o};let s=this;i=Math.floor(i),n=Math.floor(n),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,f=0;m("z","y","x",-1,-1,r,a,t,o,n,0),m("z","y","x",1,-1,r,a,-t,o,n,1),m("x","z","y",1,1,t,r,a,i,o,2),m("x","z","y",1,-1,t,r,-a,i,o,3),m("x","y","z",1,-1,t,a,r,i,n,4),m("x","y","z",-1,-1,t,a,-r,i,n,5),this.setIndex(l),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2));function m(x,v,p,y,g,_,S,b,T,A,w){let E=_/T,C=S/A,R=_/2,I=S/2,z=b/2,U=T+1,k=A+1,G=0,q=0,te=new D;for(let ne=0;ne<k;ne++){let ce=ne*C-I;for(let be=0;be<U;be++)te[x]=(be*E-R)*y,te[v]=ce*g,te[p]=z,h.push(te.x,te.y,te.z),te[x]=0,te[v]=0,te[p]=b>0?1:-1,c.push(te.x,te.y,te.z),d.push(be/T),d.push(1-ne/A),G+=1}for(let ne=0;ne<A;ne++)for(let ce=0;ce<T;ce++){let be=u+ce+U*ne,Z=u+ce+U*(ne+1),V=u+(ce+1)+U*(ne+1),K=u+(ce+1)+U*ne;l.push(be,Z,K),l.push(Z,V,K),q+=6}s.addGroup(f,q,w),f+=q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tn(e){let t={};for(let a in e){t[a]={};for(let r in e[a]){let i=e[a][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][r]=null):t[a][r]=i.clone():Array.isArray(i)?t[a][r]=i.slice():t[a][r]=i}}return t}function wa(e){let t={};for(let a=0;a<e.length;a++){let r=Tn(e[a]);for(let i in r)t[i]=r[i]}return t}function lg(e){let t=[];for(let a=0;a<e.length;a++)t.push(e[a].clone());return t}function ld(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Mt.workingColorSpace}var Ds={clone:Tn,merge:wa},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ia=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tn(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let i=this.uniforms[r].value;i&&i.isTexture?t.uniforms[r]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[r]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[r]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[r]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[r]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[r]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[r]={type:"m4",value:i.toArray()}:t.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}},hd=class extends aa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=uo}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new D,cd=new le,dd=new le,Sa=class extends hd{constructor(e=50,t=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,cd,dd),t.subVectors(dd,cd)}setViewOffset(e,t,a,r,i,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,a=2*t,r=this.aspect*a,i=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;i+=n.offsetX*r/s,t-=n.offsetY*a/l,r*=n.width/s,a*=n.height/l}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},En=-90,An=1,dg=class extends aa{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sa(En,An,e,t);r.layers=this.layers,this.add(r);let i=new Sa(En,An,e,t);i.layers=this.layers,this.add(i);let n=new Sa(En,An,e,t);n.layers=this.layers,this.add(n);let o=new Sa(En,An,e,t);o.layers=this.layers,this.add(o);let s=new Sa(En,An,e,t);s.layers=this.layers,this.add(s);let l=new Sa(En,An,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,r,i,n,o,s]=t;for(let l of t)this.remove(l);if(e===2e3)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,n,o,s,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,r),e.render(t,i),e.setRenderTarget(a,1,r),e.render(t,n),e.setRenderTarget(a,2,r),e.render(t,o),e.setRenderTarget(a,3,r),e.render(t,s),e.setRenderTarget(a,4,r),e.render(t,l),a.texture.generateMipmaps=m,e.setRenderTarget(a,5,r),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=f,a.texture.needsPMREMUpdate=!0}},ud=class extends $a{constructor(e,t,a,r,i,n,o,s,l,h){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,a,r,i,n,o,s,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ug=class extends Na{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new ud(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?Ua:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ct(5,5,5),i=new ia({name:"CubemapFromEquirect",uniforms:Tn(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let n=new We(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ua),new dg(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,a,r){let i=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,a,r);e.setRenderTarget(i)}},fg=class Kp{constructor(t,a=1,r=1e3){this.isFog=!0,this.name="",this.color=new Le(t),this.near=a,this.far=r}clone(){return new Kp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pg=class extends aa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=class extends $a{constructor(e=null,t=1,a=1,r,i,n,o,s,l=Ya,h=Ya,c,d){super(null,n,o,s,l,h,r,i,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},na=class extends ht{constructor(e,t,a,r=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rn=new it,fd=new it,Is=[],pd=new Ir,mg=new it,Mo=new We,wo=new Fa,zs=class extends We{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<a;r++)this.setMatrixAt(r,mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,Rn),pd.copy(e.boundingBox).applyMatrix4(Rn),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,Rn),wo.copy(e.boundingSphere).applyMatrix4(Rn),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let a=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(a.length+1)+1;for(let n=0;n<a.length;n++)a[n]=r[i+n]}raycast(e,t){let a=this.matrixWorld,r=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(a),e.ray.intersectsSphere(wo)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Rn),fd.multiplyMatrices(a,Rn),Mo.matrixWorld=fd,Mo.raycast(e,Is);for(let n=0,o=Is.length;n<o;n++){let s=Is[n];s.instanceId=i,s.object=this,t.push(s)}Is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let a=t.morphTargetInfluences,r=a.length+1;this.morphTexture===null&&(this.morphTexture=new bo(new Float32Array(r*this.count),r,this.count,cs,hs));let i=this.morphTexture.source.data.data,n=0;for(let l=0;l<a.length;l++)n+=a[l];let o=this.geometry.morphTargetsRelative?1:1-n,s=r*e;i[s]=o,i.set(a,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},A0=new D,gg=new D,vg=new lt,hi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,r){return this.normal.set(e,t,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let r=A0.subVectors(a,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let a=e.delta(A0),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(a,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||vg.getNormalMatrix(e),r=this.coplanarPoint(A0).applyMatrix4(e),i=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Fa,Us=new D,Ns=class{constructor(e=new hi,t=new hi,a=new hi,r=new hi,i=new hi,n=new hi){this.planes=[e,t,a,r,i,n]}set(e,t,a,r,i,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(a),o[3].copy(r),o[4].copy(i),o[5].copy(n),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=uo){let a=this.planes,r=e.elements,i=r[0],n=r[1],o=r[2],s=r[3],l=r[4],h=r[5],c=r[6],d=r[7],u=r[8],f=r[9],m=r[10],x=r[11],v=r[12],p=r[13],y=r[14],g=r[15];if(a[0].setComponents(s-i,d-l,x-u,g-v).normalize(),a[1].setComponents(s+i,d+l,x+u,g+v).normalize(),a[2].setComponents(s+n,d+h,x+f,g+p).normalize(),a[3].setComponents(s-n,d-h,x-f,g-p).normalize(),a[4].setComponents(s-o,d-c,x-m,g-y).normalize(),t===2e3)a[5].setComponents(s+o,d+c,x+m,g+y).normalize();else if(t===2001)a[5].setComponents(o,c,m,y).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,a=e.center,r=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let r=t[a];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=class extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fs=new D,Os=new D,gd=new it,So=new _s,ks=new Fa,R0=new D,vd=new D,xg=class extends aa{constructor(e=new He,t=new md){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[0];for(let r=1,i=t.count;r<i;r++)Fs.fromBufferAttribute(t,r-1),Os.fromBufferAttribute(t,r),a[r]=a[r-1],a[r]+=Fs.distanceTo(Os);e.setAttribute("lineDistance",new Te(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let a=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,n=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),ks.copy(a.boundingSphere),ks.applyMatrix4(r),ks.radius+=i,e.ray.intersectsSphere(ks)===!1)return;gd.copy(r).invert(),So.copy(e.ray).applyMatrix4(gd);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=this.isLineSegments?2:1,h=a.index,c=a.attributes.position;if(h!==null){let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let f=d,m=u-1;f<m;f+=l){let x=h.getX(f),v=h.getX(f+1),p=Bs(this,e,So,s,x,v);p&&t.push(p)}if(this.isLineLoop){let f=h.getX(u-1),m=h.getX(d),x=Bs(this,e,So,s,f,m);x&&t.push(x)}}else{let d=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let f=d,m=u-1;f<m;f+=l){let x=Bs(this,e,So,s,f,f+1);x&&t.push(x)}if(this.isLineLoop){let f=Bs(this,e,So,s,u-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=a.length;r<i;r++){let n=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Bs(e,t,a,r,i,n){let o=e.geometry.attributes.position;if(Fs.fromBufferAttribute(o,i),Os.fromBufferAttribute(o,n),a.distanceSqToSegment(Fs,Os,R0,vd)>r)return;R0.applyMatrix4(e.matrixWorld);let s=t.ray.origin.distanceTo(R0);if(!(s<t.near||s>t.far))return{distance:s,point:vd.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var yg=class extends kr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new it,C0=new _s,Vs=new Fa,Gs=new D,_g=class extends aa{constructor(e=new He,t=new yg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let a=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,n=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Vs.copy(a.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=i,e.ray.intersectsSphere(Vs)===!1)return;xd.copy(r).invert(),C0.copy(e.ray).applyMatrix4(xd);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=a.index,h=a.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=c,f=d;u<f;u++){let m=l.getX(u);Gs.fromBufferAttribute(h,m),yd(Gs,m,s,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,f=d;u<f;u++)Gs.fromBufferAttribute(h,u),yd(Gs,u,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=a.length;r<i;r++){let n=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function yd(e,t,a,r,i,n,o){let s=C0.distanceSqToPoint(e);if(s<a){let l=new D;C0.closestPointToPoint(e,l),l.applyMatrix4(r);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;n.push({distance:h,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tt=class extends aa{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hs=class extends $a{constructor(e,t,a,r,i,n,o,s,l){super(e,t,a,r,i,n,o,s,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},P0=class extends $a{constructor(e,t,a,r,i,n,o,s,l,h=zc){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&h===1026&&(a=ls),a===void 0&&h===1027&&(a=Ic),super(null,r,i,n,o,s,h,a,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?Ya:o,this.minFilter=s===void 0?Ya:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,r=this.getPoint(0),i=0;t.push(0);for(let n=1;n<=e;n++)a=this.getPoint(n/e),i+=a.distanceTo(r),t.push(i),r=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let a=this.getLengths(),r=0,i=a.length,n;n=t||e*a[i-1];let o=0,s=i-1,l;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),l=a[r]-n,l<0)o=r+1;else if(l>0)s=r-1;else{s=r;break}if(r=s,a[r]===n)return r/(i-1);let h=a[r],c=a[r+1]-h,d=(n-h)/c;return(r+d)/(i-1)}getTangent(e,t){let a=1e-4,r=e-a,i=e+a;r<0&&(r=0),i>1&&(i=1);let n=this.getPoint(r),o=this.getPoint(i),s=t||(n.isVector2?new le:new D);return s.copy(o).sub(n).normalize(),s}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t){let a=new D,r=[],i=[],n=[],o=new D,s=new it;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new D)}i[0]=new D,n[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,a.set(1,0,0)),c<=l&&(l=c,a.set(0,1,0)),d<=l&&a.set(0,0,1),o.crossVectors(r[0],a).normalize(),i[0].crossVectors(r[0],o),n[0].crossVectors(r[0],i[0]);for(let u=1;u<=e;u++){if(i[u]=i[u-1].clone(),n[u]=n[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>2**-52){o.normalize();let f=Math.acos(rt(r[u-1].dot(r[u]),-1,1));i[u].applyMatrix4(s.makeRotationAxis(o,f))}n[u].crossVectors(r[u],i[u])}if(t===!0){let u=Math.acos(rt(i[0].dot(i[e]),-1,1));u/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(u=-u);for(let f=1;f<=e;f++)i[f].applyMatrix4(s.makeRotationAxis(r[f],u*f)),n[f].crossVectors(r[f],i[f])}return{tangents:r,normals:i,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},L0=class extends vr{constructor(e=0,t=0,a=1,r=1,i=0,n=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=a,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=n,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new le){let a=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,n=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=n?0:r),this.aClockwise===!0&&!n&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=s-this.aX,u=l-this.aY;s=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return a.set(s,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bg=class extends L0{constructor(e,t,a,r,i,n){super(e,t,a,a,r,i,n),this.isArcCurve=!0,this.type="ArcCurve"}};function D0(){let e=0,t=0,a=0,r=0;function i(n,o,s,l){e=n,t=s,a=-3*n+3*o-2*s-l,r=2*n-2*o+s+l}return{initCatmullRom:function(n,o,s,l,h){i(o,s,h*(s-n),h*(l-o))},initNonuniformCatmullRom:function(n,o,s,l,h,c,d){let u=(o-n)/h-(s-n)/(h+c)+(s-o)/c,f=(s-o)/c-(l-o)/(c+d)+(l-s)/d;u*=c,f*=c,i(o,s,u,f)},calc:function(n){let o=n*n,s=o*n;return e+t*n+a*o+r*s}}}var Ws=new D,I0=new D0,z0=new D0,U0=new D0,Cn=class extends vr{constructor(e=[],t=!1,a="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=r}getPoint(e,t=new D){let a=t,r=this.points,i=r.length,n=(i-+!this.closed)*e,o=Math.floor(n),s=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let l,h;this.closed||o>0?l=r[(o-1)%i]:(Ws.subVectors(r[0],r[1]).add(r[0]),l=Ws);let c=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?h=r[(o+2)%i]:(Ws.subVectors(r[i-1],r[i-2]).add(r[i-1]),h=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=l.distanceToSquared(c)**+u,m=c.distanceToSquared(d)**+u,x=d.distanceToSquared(h)**+u;m<1e-4&&(m=1),f<1e-4&&(f=m),x<1e-4&&(x=m),I0.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,f,m,x),z0.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,f,m,x),U0.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,f,m,x)}else this.curveType==="catmullrom"&&(I0.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),z0.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),U0.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return a.set(I0.calc(s),z0.calc(s),U0.calc(s)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _d(e,t,a,r,i){let n=(r-t)*.5,o=(i-a)*.5,s=e*e,l=e*s;return(2*a-2*r+n+o)*l+(-3*a+3*r-2*n-o)*s+n*e+a}function Mg(e,t){let a=1-e;return a*a*t}function wg(e,t){return 2*(1-e)*e*t}function Sg(e,t){return e*e*t}function To(e,t,a,r){return Mg(e,t)+wg(e,a)+Sg(e,r)}function Tg(e,t){let a=1-e;return a*a*a*t}function Eg(e,t){let a=1-e;return 3*a*a*e*t}function Ag(e,t){return 3*(1-e)*e*e*t}function Rg(e,t){return e*e*e*t}function Eo(e,t,a,r,i){return Tg(e,t)+Eg(e,a)+Ag(e,r)+Rg(e,i)}var bd=class extends vr{constructor(e=new le,t=new le,a=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new le){let a=t,r=this.v0,i=this.v1,n=this.v2,o=this.v3;return a.set(Eo(e,r.x,i.x,n.x,o.x),Eo(e,r.y,i.y,n.y,o.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cg=class extends vr{constructor(e=new D,t=new D,a=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new D){let a=t,r=this.v0,i=this.v1,n=this.v2,o=this.v3;return a.set(Eo(e,r.x,i.x,n.x,o.x),Eo(e,r.y,i.y,n.y,o.y),Eo(e,r.z,i.z,n.z,o.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Md=class extends vr{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pg=class extends vr{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wd=class extends vr{constructor(e=new le,t=new le,a=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new le){let a=t,r=this.v0,i=this.v1,n=this.v2;return a.set(To(e,r.x,i.x,n.x),To(e,r.y,i.y,n.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends vr{constructor(e=new D,t=new D,a=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new D){let a=t,r=this.v0,i=this.v1,n=this.v2;return a.set(To(e,r.x,i.x,n.x),To(e,r.y,i.y,n.y),To(e,r.z,i.z,n.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Td=class extends vr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let a=t,r=this.points,i=(r.length-1)*e,n=Math.floor(i),o=i-n,s=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return a.set(_d(o,s.x,l.x,h.x,c.x),_d(o,s.y,l.y,h.y,c.y)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},Xs=Object.freeze({__proto__:null,ArcCurve:bg,CatmullRomCurve3:Cn,CubicBezierCurve:bd,CubicBezierCurve3:Cg,EllipseCurve:L0,LineCurve:Md,LineCurve3:Pg,QuadraticBezierCurve:wd,QuadraticBezierCurve3:Sd,SplineCurve:Td}),Lg=class extends vr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let a=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xs[a](t,e))}return this}getPoint(e,t){let a=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=a){let n=r[i]-a,o=this.curves[i],s=o.getLength(),l=s===0?0:1-n/s;return o.getPointAt(l,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let a=0,r=this.curves.length;a<r;a++)t+=this.curves[a].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],a;for(let r=0,i=this.curves;r<i.length;r++){let n=i[r],o=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,s=n.getPoints(o);for(let l=0;l<s.length;l++){let h=s[l];a&&a.equals(h)||(t.push(h),a=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,a=this.curves.length;t<a;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){let r=e.curves[t];this.curves.push(new Xs[r.type]().fromJSON(r))}return this}},Ao=class extends Lg{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,a=e.length;t<a;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let a=new Md(this.currentPoint.clone(),new le(e,t));return this.curves.push(a),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,a,r){let i=new wd(this.currentPoint.clone(),new le(e,t),new le(a,r));return this.curves.push(i),this.currentPoint.set(a,r),this}bezierCurveTo(e,t,a,r,i,n){let o=new bd(this.currentPoint.clone(),new le(e,t),new le(a,r),new le(i,n));return this.curves.push(o),this.currentPoint.set(i,n),this}splineThru(e){let t=new Td([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,a,r,i,n){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,a,r,i,n),this}absarc(e,t,a,r,i,n){return this.absellipse(e,t,a,a,r,i,n),this}ellipse(e,t,a,r,i,n,o,s){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,a,r,i,n,o,s),this}absellipse(e,t,a,r,i,n,o,s){let l=new L0(e,t,a,r,i,n,o,s);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},js=class Jp extends He{constructor(t=[new le(0,-.5),new le(.5,0),new le(0,.5)],a=12,r=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:a,phiStart:r,phiLength:i},a=Math.floor(a),i=rt(i,0,Math.PI*2);let n=[],o=[],s=[],l=[],h=[],c=1/a,d=new D,u=new le,f=new D,m=new D,x=new D,v=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=+p,f.y=-v,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=+p,f.y=-v,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=a;y++){let g=r+y*c*i,_=Math.sin(g),S=Math.cos(g);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*S,o.push(d.x,d.y,d.z),u.x=y/a,u.y=b/(t.length-1),s.push(u.x,u.y);let T=l[3*b+0]*_,A=l[3*b+1],w=l[3*b+0]*S;h.push(T,A,w)}}for(let y=0;y<a;y++)for(let g=0;g<t.length-1;g++){let _=g+y*t.length,S=_,b=_+t.length,T=_+t.length+1,A=_+1;n.push(S,b,A),n.push(T,A,b)}this.setIndex(n),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(s,2)),this.setAttribute("normal",new Te(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jp(t.points,t.segments,t.phiStart,t.phiLength)}},Ed=class Qp extends js{constructor(t=1,a=1,r=4,i=8){let n=new Ao;n.absarc(0,-a/2,t,Math.PI*1.5,0),n.absarc(0,a/2,t,0,Math.PI*.5),super(n.getPoints(r),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:a,capSegments:r,radialSegments:i}}static fromJSON(t){return new Qp(t.radius,t.length,t.capSegments,t.radialSegments)}},xr=class em extends He{constructor(t=1,a=32,r=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:a,thetaStart:r,thetaLength:i},a=Math.max(3,a);let n=[],o=[],s=[],l=[],h=new D,c=new le;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=a;d++,u+=3){let f=r+d/a*i;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),s.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=a;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new em(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class tm extends He{constructor(t=1,a=1,r=1,i=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:a,height:r,radialSegments:i,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let h=this;i=Math.floor(i),n=Math.floor(n);let c=[],d=[],u=[],f=[],m=0,x=[],v=r/2,p=0;y(),o===!1&&(t>0&&g(!0),a>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function y(){let _=new D,S=new D,b=0,T=(a-t)/r;for(let A=0;A<=n;A++){let w=[],E=A/n,C=E*(a-t)+t;for(let R=0;R<=i;R++){let I=R/i,z=I*l+s,U=Math.sin(z),k=Math.cos(z);S.x=C*U,S.y=-E*r+v,S.z=C*k,d.push(S.x,S.y,S.z),_.set(U,T,k).normalize(),u.push(_.x,_.y,_.z),f.push(I,1-E),w.push(m++)}x.push(w)}for(let A=0;A<i;A++)for(let w=0;w<n;w++){let E=x[w][A],C=x[w+1][A],R=x[w+1][A+1],I=x[w][A+1];(t>0||w!==0)&&(c.push(E,C,I),b+=3),(a>0||w!==n-1)&&(c.push(C,R,I),b+=3)}h.addGroup(p,b,0),p+=b}function g(_){let S=m,b=new le,T=new D,A=0,w=_===!0?t:a,E=_===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,v*E,0),u.push(0,E,0),f.push(.5,.5),m++;let C=m;for(let R=0;R<=i;R++){let I=R/i*l+s,z=Math.cos(I),U=Math.sin(I);T.x=w*U,T.y=v*E,T.z=w*z,d.push(T.x,T.y,T.z),u.push(0,E,0),b.x=z*.5+.5,b.y=U*.5*E+.5,f.push(b.x,b.y),m++}for(let R=0;R<i;R++){let I=S+R,z=C+R;_===!0?c.push(z,z+1,I):c.push(z+1,z,I),A+=3}h.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ii=class am extends De{constructor(t=1,a=1,r=32,i=1,n=!1,o=0,s=Math.PI*2){super(0,t,a,r,i,n,o,s),this.type="ConeGeometry",this.parameters={radius:t,height:a,radialSegments:r,heightSegments:i,openEnded:n,thetaStart:o,thetaLength:s}}static fromJSON(t){return new am(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dg=class rm extends He{constructor(t=[],a=[],r=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:a,radius:r,detail:i};let n=[],o=[];s(i),h(r),c(),this.setAttribute("position",new Te(n,3)),this.setAttribute("normal",new Te(n.slice(),3)),this.setAttribute("uv",new Te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function s(y){let g=new D,_=new D,S=new D;for(let b=0;b<a.length;b+=3)f(a[b+0],g),f(a[b+1],_),f(a[b+2],S),l(g,_,S,y)}function l(y,g,_,S){let b=S+1,T=[];for(let A=0;A<=b;A++){T[A]=[];let w=y.clone().lerp(_,A/b),E=g.clone().lerp(_,A/b),C=b-A;for(let R=0;R<=C;R++)R===0&&A===b?T[A][R]=w:T[A][R]=w.clone().lerp(E,R/C)}for(let A=0;A<b;A++)for(let w=0;w<2*(b-A)-1;w++){let E=Math.floor(w/2);w%2==0?(u(T[A][E+1]),u(T[A+1][E]),u(T[A][E])):(u(T[A][E+1]),u(T[A+1][E+1]),u(T[A+1][E]))}}function h(y){let g=new D;for(let _=0;_<n.length;_+=3)g.x=n[_+0],g.y=n[_+1],g.z=n[_+2],g.normalize().multiplyScalar(y),n[_+0]=g.x,n[_+1]=g.y,n[_+2]=g.z}function c(){let y=new D;for(let g=0;g<n.length;g+=3){y.x=n[g+0],y.y=n[g+1],y.z=n[g+2];let _=v(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(_,1-S)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let g=o[y+0],_=o[y+2],S=o[y+4];Math.max(g,_,S)>.9&&Math.min(g,_,S)<.1&&(g<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function u(y){n.push(y.x,y.y,y.z)}function f(y,g){let _=y*3;g.x=t[_+0],g.y=t[_+1],g.z=t[_+2]}function m(){let y=new D,g=new D,_=new D,S=new D,b=new le,T=new le,A=new le;for(let w=0,E=0;w<n.length;w+=9,E+=6){y.set(n[w+0],n[w+1],n[w+2]),g.set(n[w+3],n[w+4],n[w+5]),_.set(n[w+6],n[w+7],n[w+8]),b.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),S.copy(y).add(g).add(_).divideScalar(3);let C=v(S);x(b,E+0,y,C),x(T,E+2,g,C),x(A,E+4,_,C)}}function x(y,g,_,S){S<0&&y.x===1&&(o[g]=y.x-1),_.x===0&&_.z===0&&(o[g]=S/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rm(t.vertices,t.indices,t.radius,t.details)}},yr=class extends Ao{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let a=0,r=this.holes.length;a<r;a++)t[a]=this.holes[a].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,a=this.holes.length;t<a;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){let r=e.holes[t];this.holes.push(new Ao().fromJSON(r))}return this}},Ig={triangulate:function(e,t,a=2){let r=t&&t.length,i=r?t[0]*a:e.length,n=Ad(e,0,i,a,!0),o=[];if(!n||n.next===n.prev)return o;let s,l,h,c,d,u,f;if(r&&(n=Og(e,t,n,a)),e.length>80*a){s=h=e[0],l=c=e[1];for(let m=a;m<i;m+=a)d=e[m],u=e[m+1],d<s&&(s=d),u<l&&(l=u),d>h&&(h=d),u>c&&(c=u);f=Math.max(h-s,c-l),f=f===0?0:32767/f}return Ro(n,o,a,s,l,f,0),o}};function Ad(e,t,a,r,i){let n,o;if(i===$g(e,t,a,r)>0)for(n=t;n<a;n+=r)o=Pd(n,e[n],e[n+1],o);else for(n=a-r;n>=t;n-=r)o=Pd(n,e[n],e[n+1],o);return o&&qs(o,o.next)&&(Po(o),o=o.next),o}function zi(e,t){if(!e)return e;t||=e;let a=e,r;do if(r=!1,!a.steiner&&(qs(a,a.next)||Vt(a.prev,a,a.next)===0)){if(Po(a),a=t=a.prev,a===a.next)break;r=!0}else a=a.next;while(r||a!==t);return t}function Ro(e,t,a,r,i,n,o){if(!e)return;!o&&n&&Hg(e,r,i,n);let s=e,l,h;for(;e.prev!==e.next;)if(l=e.prev,h=e.next,n?Ug(e,r,i,n):zg(e))t.push(l.i/a|0),t.push(e.i/a|0),t.push(h.i/a|0),Po(e),e=h.next,s=h.next;else if(e=h,e===s){o?o===1?(e=Ng(zi(e),t,a),Ro(e,t,a,r,i,n,2)):o===2&&Fg(e,t,a,r,i,n):Ro(zi(e),t,a,r,i,n,1);break}}function zg(e){let t=e.prev,a=e,r=e.next;if(Vt(t,a,r)>=0)return!1;let i=t.x,n=a.x,o=r.x,s=t.y,l=a.y,h=r.y,c=i<n?i<o?i:o:n<o?n:o,d=s<l?s<h?s:h:l<h?l:h,u=i>n?i>o?i:o:n>o?n:o,f=s>l?s>h?s:h:l>h?l:h,m=r.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=d&&m.y<=f&&Pn(i,s,n,l,o,h,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ug(e,t,a,r){let i=e.prev,n=e,o=e.next;if(Vt(i,n,o)>=0)return!1;let s=i.x,l=n.x,h=o.x,c=i.y,d=n.y,u=o.y,f=s<l?s<h?s:h:l<h?l:h,m=c<d?c<u?c:u:d<u?d:u,x=s>l?s>h?s:h:l>h?l:h,v=c>d?c>u?c:u:d>u?d:u,p=N0(f,m,t,a,r),y=N0(x,v,t,a,r),g=e.prevZ,_=e.nextZ;for(;g&&g.z>=p&&_&&_.z<=y;){if(g.x>=f&&g.x<=x&&g.y>=m&&g.y<=v&&g!==i&&g!==o&&Pn(s,c,l,d,h,u,g.x,g.y)&&Vt(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=v&&_!==i&&_!==o&&Pn(s,c,l,d,h,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=x&&g.y>=m&&g.y<=v&&g!==i&&g!==o&&Pn(s,c,l,d,h,u,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=v&&_!==i&&_!==o&&Pn(s,c,l,d,h,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ng(e,t,a){let r=e;do{let i=r.prev,n=r.next.next;!qs(i,n)&&Rd(i,r,r.next,n)&&Co(i,n)&&Co(n,i)&&(t.push(i.i/a|0),t.push(r.i/a|0),t.push(n.i/a|0),Po(r),Po(r.next),r=e=n),r=r.next}while(r!==e);return zi(r)}function Fg(e,t,a,r,i,n){let o=e;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&jg(o,s)){let l=Cd(o,s);o=zi(o,o.next),l=zi(l,l.next),Ro(o,t,a,r,i,n,0),Ro(l,t,a,r,i,n,0);return}s=s.next}o=o.next}while(o!==e)}function Og(e,t,a,r){let i=[],n,o,s,l,h;for(n=0,o=t.length;n<o;n++)s=t[n]*r,l=n<o-1?t[n+1]*r:e.length,h=Ad(e,s,l,r,!1),h===h.next&&(h.steiner=!0),i.push(Xg(h));for(i.sort(kg),n=0;n<i.length;n++)a=Bg(i[n],a);return a}function kg(e,t){return e.x-t.x}function Bg(e,t){let a=Vg(e,t);if(!a)return t;let r=Cd(a,e);return zi(r,r.next),zi(a,a.next)}function Vg(e,t){let a=t,r=-1/0,i,n=e.x,o=e.y;do{if(o<=a.y&&o>=a.next.y&&a.next.y!==a.y){let u=a.x+(o-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(u<=n&&u>r&&(r=u,i=a.x<a.next.x?a:a.next,u===n))return i}a=a.next}while(a!==t);if(!i)return null;let s=i,l=i.x,h=i.y,c=1/0,d;a=i;do n>=a.x&&a.x>=l&&n!==a.x&&Pn(o<h?n:r,o,l,h,o<h?r:n,o,a.x,a.y)&&(d=Math.abs(o-a.y)/(n-a.x),Co(a,e)&&(d<c||d===c&&(a.x>i.x||a.x===i.x&&Gg(i,a)))&&(i=a,c=d)),a=a.next;while(a!==s);return i}function Gg(e,t){return Vt(e.prev,e,t.prev)<0&&Vt(t.next,e,e.next)<0}function Hg(e,t,a,r){let i=e;do i.z===0&&(i.z=N0(i.x,i.y,t,a,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Wg(i)}function Wg(e){let t,a,r,i,n,o,s,l,h=1;do{for(a=e,e=null,n=null,o=0;a;){for(o++,r=a,s=0,t=0;t<h&&(s++,r=r.nextZ,r);t++);for(l=h;s>0||l>0&&r;)s!==0&&(l===0||!r||a.z<=r.z)?(i=a,a=a.nextZ,s--):(i=r,r=r.nextZ,l--),n?n.nextZ=i:e=i,i.prevZ=n,n=i;a=r}n.nextZ=null,h*=2}while(o>1);return e}function N0(e,t,a,r,i){return e=(e-a)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Xg(e){let t=e,a=e;do(t.x<a.x||t.x===a.x&&t.y<a.y)&&(a=t),t=t.next;while(t!==e);return a}function Pn(e,t,a,r,i,n,o,s){return(i-o)*(t-s)>=(e-o)*(n-s)&&(e-o)*(r-s)>=(a-o)*(t-s)&&(a-o)*(n-s)>=(i-o)*(r-s)}function jg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!qg(e,t)&&(Co(e,t)&&Co(t,e)&&Yg(e,t)&&(Vt(e.prev,e,t.prev)||Vt(e,t.prev,t))||qs(e,t)&&Vt(e.prev,e,e.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(e,t,a){return(t.y-e.y)*(a.x-t.x)-(t.x-e.x)*(a.y-t.y)}function qs(e,t){return e.x===t.x&&e.y===t.y}function Rd(e,t,a,r){let i=$s(Vt(e,t,a)),n=$s(Vt(e,t,r)),o=$s(Vt(a,r,e)),s=$s(Vt(a,r,t));return!!(i!==n&&o!==s||i===0&&Ys(e,a,t)||n===0&&Ys(e,r,t)||o===0&&Ys(a,e,r)||s===0&&Ys(a,t,r))}function Ys(e,t,a){return t.x<=Math.max(e.x,a.x)&&t.x>=Math.min(e.x,a.x)&&t.y<=Math.max(e.y,a.y)&&t.y>=Math.min(e.y,a.y)}function $s(e){return e>0?1:e<0?-1:0}function qg(e,t){let a=e;do{if(a.i!==e.i&&a.next.i!==e.i&&a.i!==t.i&&a.next.i!==t.i&&Rd(a,a.next,e,t))return!0;a=a.next}while(a!==e);return!1}function Co(e,t){return Vt(e.prev,e,e.next)<0?Vt(e,t,e.next)>=0&&Vt(e,e.prev,t)>=0:Vt(e,t,e.prev)<0||Vt(e,e.next,t)<0}function Yg(e,t){let a=e,r=!1,i=(e.x+t.x)/2,n=(e.y+t.y)/2;do a.y>n!=a.next.y>n&&a.next.y!==a.y&&i<(a.next.x-a.x)*(n-a.y)/(a.next.y-a.y)+a.x&&(r=!r),a=a.next;while(a!==e);return r}function Cd(e,t){let a=new F0(e.i,e.x,e.y),r=new F0(t.i,t.x,t.y),i=e.next,n=t.prev;return e.next=t,t.prev=e,a.next=i,i.prev=a,r.next=a,a.prev=r,n.next=r,r.prev=n,r}function Pd(e,t,a,r){let i=new F0(e,t,a);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Po(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function F0(e,t,a){this.i=e,this.x=t,this.y=a,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $g(e,t,a,r){let i=0;for(let n=t,o=a-r;n<a;n+=r)i+=(e[o]-e[n])*(e[n+1]+e[o+1]),o=n;return i}var Ln=class im{static area(t){let a=t.length,r=0;for(let i=a-1,n=0;n<a;i=n++)r+=t[i].x*t[n].y-t[n].x*t[i].y;return r*.5}static isClockWise(t){return im.area(t)<0}static triangulateShape(t,a){let r=[],i=[],n=[];Ld(t),Dd(r,t);let o=t.length;a.forEach(Ld);for(let l=0;l<a.length;l++)i.push(o),o+=a[l].length,Dd(r,a[l]);let s=Ig.triangulate(r,i);for(let l=0;l<s.length;l+=3)n.push(s.slice(l,l+3));return n}};function Ld(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Dd(e,t){for(let a=0;a<t.length;a++)e.push(t[a].x),e.push(t[a].y)}var Ui=class nm extends He{constructor(t=new yr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),a={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:a},t=Array.isArray(t)?t:[t];let r=this,i=[],n=[];for(let s=0,l=t.length;s<l;s++)o(t[s]);this.setAttribute("position",new Te(i,3)),this.setAttribute("uv",new Te(n,2)),this.computeVertexNormals();function o(s){let l=[],h=a.curveSegments===void 0?12:a.curveSegments,c=a.steps===void 0?1:a.steps,d=a.depth===void 0?1:a.depth,u=a.bevelEnabled===void 0||a.bevelEnabled,f=a.bevelThickness===void 0?.2:a.bevelThickness,m=a.bevelSize===void 0?f-.1:a.bevelSize,x=a.bevelOffset===void 0?0:a.bevelOffset,v=a.bevelSegments===void 0?3:a.bevelSegments,p=a.extrudePath,y=a.UVGenerator===void 0?Zg:a.UVGenerator,g,_=!1,S,b,T,A;p&&(g=p.getSpacedPoints(c),_=!0,u=!1,S=p.computeFrenetFrames(c,!1),b=new D,T=new D,A=new D),u||(v=0,f=0,m=0,x=0);let w=s.extractPoints(h),E=w.shape,C=w.holes;if(!Ln.isClockWise(E)){E=E.reverse();for(let ae=0,P=C.length;ae<P;ae++){let M=C[ae];Ln.isClockWise(M)&&(C[ae]=M.reverse())}}let R=Ln.triangulateShape(E,C),I=E;for(let ae=0,P=C.length;ae<P;ae++){let M=C[ae];E=E.concat(M)}function z(ae,P,M){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(P,M)}let U=E.length,k=R.length;function G(ae,P,M){let O,B,$,F=ae.x-P.x,he=ae.y-P.y,J=M.x-ae.x,H=M.y-ae.y,ge=F*F+he*he,se=F*H-he*J;if(Math.abs(se)>2**-52){let ve=Math.sqrt(ge),Ve=Math.sqrt(J*J+H*H),Ie=P.x-he/ve,ye=P.y+F/ve,et=M.x-H/Ve,at=M.y+J/Ve,At=((et-Ie)*H-(at-ye)*J)/(F*H-he*J);O=Ie+F*At-ae.x,B=ye+he*At-ae.y;let Qe=O*O+B*B;if(Qe<=2)return new le(O,B);$=Math.sqrt(Qe/2)}else{let ve=!1;F>2**-52?J>2**-52&&(ve=!0):F<-(2**-52)?J<-(2**-52)&&(ve=!0):Math.sign(he)===Math.sign(H)&&(ve=!0),ve?(O=-he,B=F,$=Math.sqrt(ge)):(O=F,B=he,$=Math.sqrt(ge/2))}return new le(O/$,B/$)}let q=[];for(let ae=0,P=I.length,M=P-1,O=ae+1;ae<P;ae++,M++,O++)M===P&&(M=0),O===P&&(O=0),q[ae]=G(I[ae],I[M],I[O]);let te=[],ne,ce=q.concat();for(let ae=0,P=C.length;ae<P;ae++){let M=C[ae];ne=[];for(let O=0,B=M.length,$=B-1,F=O+1;O<B;O++,$++,F++)$===B&&($=0),F===B&&(F=0),ne[O]=G(M[O],M[$],M[F]);te.push(ne),ce=ce.concat(ne)}for(let ae=0;ae<v;ae++){let P=ae/v,M=f*Math.cos(P*Math.PI/2),O=m*Math.sin(P*Math.PI/2)+x;for(let B=0,$=I.length;B<$;B++){let F=z(I[B],q[B],O);ie(F.x,F.y,-M)}for(let B=0,$=C.length;B<$;B++){let F=C[B];ne=te[B];for(let he=0,J=F.length;he<J;he++){let H=z(F[he],ne[he],O);ie(H.x,H.y,-M)}}}let be=m+x;for(let ae=0;ae<U;ae++){let P=u?z(E[ae],ce[ae],be):E[ae];_?(T.copy(S.normals[0]).multiplyScalar(P.x),b.copy(S.binormals[0]).multiplyScalar(P.y),A.copy(g[0]).add(T).add(b),ie(A.x,A.y,A.z)):ie(P.x,P.y,0)}for(let ae=1;ae<=c;ae++)for(let P=0;P<U;P++){let M=u?z(E[P],ce[P],be):E[P];_?(T.copy(S.normals[ae]).multiplyScalar(M.x),b.copy(S.binormals[ae]).multiplyScalar(M.y),A.copy(g[ae]).add(T).add(b),ie(A.x,A.y,A.z)):ie(M.x,M.y,d/c*ae)}for(let ae=v-1;ae>=0;ae--){let P=ae/v,M=f*Math.cos(P*Math.PI/2),O=m*Math.sin(P*Math.PI/2)+x;for(let B=0,$=I.length;B<$;B++){let F=z(I[B],q[B],O);ie(F.x,F.y,d+M)}for(let B=0,$=C.length;B<$;B++){let F=C[B];ne=te[B];for(let he=0,J=F.length;he<J;he++){let H=z(F[he],ne[he],O);_?ie(H.x,H.y+g[c-1].y,g[c-1].x+M):ie(H.x,H.y,d+M)}}}Z(),V();function Z(){let ae=i.length/3;if(u){let P=0,M=U*P;for(let O=0;O<k;O++){let B=R[O];re(B[2]+M,B[1]+M,B[0]+M)}P=c+v*2,M=U*P;for(let O=0;O<k;O++){let B=R[O];re(B[0]+M,B[1]+M,B[2]+M)}}else{for(let P=0;P<k;P++){let M=R[P];re(M[2],M[1],M[0])}for(let P=0;P<k;P++){let M=R[P];re(M[0]+U*c,M[1]+U*c,M[2]+U*c)}}r.addGroup(ae,i.length/3-ae,0)}function V(){let ae=i.length/3,P=0;K(I,P),P+=I.length;for(let M=0,O=C.length;M<O;M++){let B=C[M];K(B,P),P+=B.length}r.addGroup(ae,i.length/3-ae,1)}function K(ae,P){let M=ae.length;for(;--M>=0;){let O=M,B=M-1;B<0&&(B=ae.length-1);for(let $=0,F=c+v*2;$<F;$++){let he=U*$,J=U*($+1);de(P+O+he,P+B+he,P+B+J,P+O+J)}}}function ie(ae,P,M){l.push(ae),l.push(P),l.push(M)}function re(ae,P,M){Ee(ae),Ee(P),Ee(M);let O=i.length/3,B=y.generateTopUV(r,i,O-3,O-2,O-1);Me(B[0]),Me(B[1]),Me(B[2])}function de(ae,P,M,O){Ee(ae),Ee(P),Ee(O),Ee(P),Ee(M),Ee(O);let B=i.length/3,$=y.generateSideWallUV(r,i,B-6,B-3,B-2,B-1);Me($[0]),Me($[1]),Me($[3]),Me($[1]),Me($[2]),Me($[3])}function Ee(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function Me(ae){n.push(ae.x),n.push(ae.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return Kg(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,a){let r=[];for(let n=0,o=t.shapes.length;n<o;n++){let s=a[t.shapes[n]];r.push(s)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xs[i.type]().fromJSON(i)),new nm(r,t.options)}},Zg={generateTopUV:function(e,t,a,r,i){let n=t[a*3],o=t[a*3+1],s=t[r*3],l=t[r*3+1],h=t[i*3],c=t[i*3+1];return[new le(n,o),new le(s,l),new le(h,c)]},generateSideWallUV:function(e,t,a,r,i,n){let o=t[a*3],s=t[a*3+1],l=t[a*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[n*3],v=t[n*3+1],p=t[n*3+2];return Math.abs(s-c)<Math.abs(o-h)?[new le(o,1-l),new le(h,1-d),new le(u,1-m),new le(x,1-p)]:[new le(s,1-l),new le(c,1-d),new le(f,1-m),new le(v,1-p)]}};function Kg(e,t,a){if(a.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let n=e[r];a.shapes.push(n.uuid)}else a.shapes.push(e.uuid);return a.options=Object.assign({},t),t.extrudePath!==void 0&&(a.options.extrudePath=t.extrudePath.toJSON()),a}var O0=class om extends Dg{constructor(t=1,a=0){let r=(1+Math.sqrt(5))/2,i=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1];super(i,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,a),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:a}}static fromJSON(t){return new om(t.radius,t.detail)}},_r=class sm extends He{constructor(t=1,a=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:a,widthSegments:r,heightSegments:i};let n=t/2,o=a/2,s=Math.floor(r),l=Math.floor(i),h=s+1,c=l+1,d=t/s,u=a/l,f=[],m=[],x=[],v=[];for(let p=0;p<c;p++){let y=p*u-o;for(let g=0;g<h;g++){let _=g*d-n;m.push(_,-y,0),x.push(0,0,1),v.push(g/s),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<s;y++){let g=y+h*p,_=y+h*(p+1),S=y+1+h*(p+1),b=y+1+h*p;f.push(g,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sm(t.width,t.height,t.widthSegments,t.heightSegments)}},Id=class lm extends He{constructor(t=.5,a=1,r=32,i=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:a,thetaSegments:r,phiSegments:i,thetaStart:n,thetaLength:o},r=Math.max(3,r),i=Math.max(1,i);let s=[],l=[],h=[],c=[],d=t,u=(a-t)/i,f=new D,m=new le;for(let x=0;x<=i;x++){for(let v=0;v<=r;v++){let p=n+v/r*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/a+1)/2,m.y=(f.y/a+1)/2,c.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){let v=x*(r+1);for(let p=0;p<r;p++){let y=p+v,g=y,_=y+r+1,S=y+r+2,b=y+1;s.push(g,_,b),s.push(_,S,b)}}this.setIndex(s),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zd=class hm extends He{constructor(t=new yr([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),a=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:a};let r=[],i=[],n=[],o=[],s=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(s,l,c),s+=l,l=0;this.setIndex(r),this.setAttribute("position",new Te(i,3)),this.setAttribute("normal",new Te(n,3)),this.setAttribute("uv",new Te(o,2));function h(c){let d=i.length/3,u=c.extractPoints(a),f=u.shape,m=u.holes;Ln.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,p=m.length;v<p;v++){let y=m[v];Ln.isClockWise(y)===!0&&(m[v]=y.reverse())}let x=Ln.triangulateShape(f,m);for(let v=0,p=m.length;v<p;v++){let y=m[v];f=f.concat(y)}for(let v=0,p=f.length;v<p;v++){let y=f[v];i.push(y.x,y.y,0),n.push(0,0,1),o.push(y.x,y.y)}for(let v=0,p=x.length;v<p;v++){let y=x[v],g=y[0]+d,_=y[1]+d,S=y[2]+d;r.push(g,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return Jg(this.parameters.shapes,t)}static fromJSON(t,a){let r=[];for(let i=0,n=t.shapes.length;i<n;i++){let o=a[t.shapes[i]];r.push(o)}return new hm(r,t.curveSegments)}};function Jg(e,t){if(t.shapes=[],Array.isArray(e))for(let a=0,r=e.length;a<r;a++){let i=e[a];t.shapes.push(i.uuid)}else t.shapes.push(e.uuid);return t}var wt=class cm extends He{constructor(t=1,a=32,r=16,i=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:a,heightSegments:r,phiStart:i,phiLength:n,thetaStart:o,thetaLength:s},a=Math.max(3,Math.floor(a)),r=Math.max(2,Math.floor(r));let l=Math.min(o+s,Math.PI),h=0,c=[],d=new D,u=new D,f=[],m=[],x=[],v=[];for(let p=0;p<=r;p++){let y=[],g=p/r,_=0;p===0&&o===0?_=.5/a:p===r&&l===Math.PI&&(_=-.5/a);for(let S=0;S<=a;S++){let b=S/a;d.x=-t*Math.cos(i+b*n)*Math.sin(o+g*s),d.y=t*Math.cos(o+g*s),d.z=t*Math.sin(i+b*n)*Math.sin(o+g*s),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),v.push(b+_,1-g),y.push(h++)}c.push(y)}for(let p=0;p<r;p++)for(let y=0;y<a;y++){let g=c[p][y+1],_=c[p][y],S=c[p+1][y],b=c[p+1][y+1];(p!==0||o>0)&&f.push(g,_,b),(p!==r-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zt=class dm extends He{constructor(t=1,a=.4,r=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:a,radialSegments:r,tubularSegments:i,arc:n},r=Math.floor(r),i=Math.floor(i);let o=[],s=[],l=[],h=[],c=new D,d=new D,u=new D;for(let f=0;f<=r;f++)for(let m=0;m<=i;m++){let x=m/i*n,v=f/r*Math.PI*2;d.x=(t+a*Math.cos(v))*Math.cos(x),d.y=(t+a*Math.cos(v))*Math.sin(x),d.z=a*Math.sin(v),s.push(d.x,d.y,d.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(m/i),h.push(f/r)}for(let f=1;f<=r;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,v=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,v,y),o.push(v,p,y)}this.setIndex(o),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ud=class um extends He{constructor(t=new Sd(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),a=64,r=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:a,radius:r,radialSegments:i,closed:n};let o=t.computeFrenetFrames(a,n);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new D,l=new D,h=new le,c=new D,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function x(){for(let g=0;g<a;g++)v(g);v(n===!1?a:0),y(),p()}function v(g){c=t.getPointAt(g/a,c);let _=o.normals[g],S=o.binormals[g];for(let b=0;b<=i;b++){let T=b/i*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*_.x+A*S.x,l.y=w*_.y+A*S.y,l.z=w*_.z+A*S.z,l.normalize(),u.push(l.x,l.y,l.z),s.x=c.x+r*l.x,s.y=c.y+r*l.y,s.z=c.z+r*l.z,d.push(s.x,s.y,s.z)}}function p(){for(let g=1;g<=a;g++)for(let _=1;_<=i;_++){let S=(i+1)*(g-1)+(_-1),b=(i+1)*g+(_-1),T=(i+1)*g+_,A=(i+1)*(g-1)+_;m.push(S,b,A),m.push(b,T,A)}}function y(){for(let g=0;g<=a;g++)for(let _=0;_<=i;_++)h.x=g/a,h.y=_/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new um(new Xs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Qg=class extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zs=class extends kr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ev=class extends kr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nd=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tv=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(e,t,a){return!e||!a&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function av(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Js=class{constructor(e,t,a,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(a):r,this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,r=t[a],i=t[a-1];a:{e:{let n;t:{r:if(!(e<r)){for(let o=a+2;;){if(r===void 0){if(e<i)break r;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===o)break;if(i=r,r=t[++a],e<r)break e}n=t.length;break t}if(!(e>=i)){let o=t[1];e<o&&(a=2,i=o);for(let s=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===s)break;if(r=i,i=t[--a-1],e>=i)break e}n=a,a=0;break t}break a}for(;a<n;){let o=a+n>>>1;e<t[o]?n=o:a=o+1}if(r=t[a],i=t[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,r)}return this.interpolate_(a,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,r=this.valueSize,i=e*r;for(let n=0;n!==r;++n)t[n]=a[i+n];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}},rv=class extends Js{constructor(e,t,a,r){super(e,t,a,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,a){let r=this.parameterPositions,i=e-2,n=e+1,o=r[i],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:i=e,o=2*t-a;break;case Oc:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=a}if(s===void 0)switch(this.getSettings_().endingEnd){case Fc:n=e,s=2*a-t;break;case Oc:n=1,s=a+r[1]-r[0];break;default:n=e-1,s=t}let l=(a-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-a),this._offsetPrev=i*h,this._offsetNext=n*h}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(a-t)/(r-t),m=f*f,x=m*f,v=-d*x+2*d*m-d*f,p=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*f+1,y=(-1-u)*x+(1.5+u)*m+.5*f,g=u*x-u*m;for(let _=0;_!==o;++_)i[_]=v*n[h+_]+p*n[l+_]+y*n[s+_]+g*n[c+_];return i}},iv=class extends Js{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=(a-t)/(r-t),c=1-h;for(let d=0;d!==o;++d)i[d]=n[l+d]*c+n[s+d]*h;return i}},nv=class extends Js{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vr=class{constructor(e,t,a,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(a,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(a.interpolation=r)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new nv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case r0:t=this.InterpolantFactoryMethodLinear;break;case i0:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return r0;case this.InterpolantFactoryMethodSmooth:return i0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,r=t.length;a!==r;++a)t[a]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,r=t.length;a!==r;++a)t[a]*=e}return this}trim(e,t){let a=this.times,r=a.length,i=0,n=r-1;for(;i!==r&&a[i]<e;)++i;for(;n!==-1&&a[n]>t;)--n;if(++n,i!==0||n!==r){i>=n&&(n=Math.max(n,1),i=n-1);let o=this.getValueSize();this.times=a.slice(i,n),this.values=this.values.slice(i*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,r=this.values,i=a.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==i;o++){let s=a[o];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(n!==null&&n>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,n),e=!1;break}n=s}if(r!==void 0&&av(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),r=this.getInterpolation()===i0,i=e.length-1,n=1;for(let o=1;o<i;++o){let s=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)s=!0;else{let h=o*a,c=h-a,d=h+a;for(let u=0;u!==a;++u){let f=t[h+u];if(f!==t[c+u]||f!==t[d+u]){s=!0;break}}}if(s){if(o!==n){e[n]=e[o];let h=o*a,c=n*a;for(let d=0;d!==a;++d)t[c+d]=t[h+d]}++n}}if(i>0){e[n]=e[i];for(let o=i*a,s=n*a,l=0;l!==a;++l)t[s+l]=t[o+l];++n}return n===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,n),this.values=t.slice(0,n*a)),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=new this.constructor(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};Vr.prototype.TimeBufferType=Float32Array,Vr.prototype.ValueBufferType=Float32Array,Vr.prototype.DefaultInterpolation=r0;var Lo=class extends Vr{constructor(e,t,a){super(e,t,a)}};Lo.prototype.ValueTypeName="bool",Lo.prototype.ValueBufferType=Array,Lo.prototype.DefaultInterpolation=ds,Lo.prototype.InterpolantFactoryMethodLinear=void 0,Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var ov=class extends Vr{};ov.prototype.ValueTypeName="color";var sv=class extends Vr{};sv.prototype.ValueTypeName="number";var lv=class extends Js{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(a-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)ta.slerpFlat(i,0,n,l-o,n,l,s);return i}},Fd=class extends Vr{InterpolantFactoryMethodLinear(e){return new lv(this.times,this.values,this.getValueSize(),e)}};Fd.prototype.ValueTypeName="quaternion",Fd.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Vr{constructor(e,t,a){super(e,t,a)}};Do.prototype.ValueTypeName="string",Do.prototype.ValueBufferType=Array,Do.prototype.DefaultInterpolation=ds,Do.prototype.InterpolantFactoryMethodLinear=void 0,Do.prototype.InterpolantFactoryMethodSmooth=void 0;var hv=class extends Vr{};hv.prototype.ValueTypeName="vector";var Od=class extends aa{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cv=class extends Od{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(aa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},k0=new it,kd=new D,Bd=new D,dv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,a=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),k0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(k0),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(k0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=class extends hd{constructor(e=-1,t=1,a=1,r=-1,i=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=r,this.near=i,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,r,i,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=a-e,n=a+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,n=i+l*this.view.width,o-=h*this.view.offsetY,s=o-h*this.view.height}this.projectionMatrix.makeOrthographic(i,n,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uv=class extends dv{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fv=class extends Od{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(aa.DEFAULT_UP),this.updateMatrix(),this.target=new aa,this.shadow=new uv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ci=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pv=class extends Sa{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mv="\\[\\]\\.:\\/",gv=RegExp("[\\[\\]\\.:\\/]","g"),B0="[^\\[\\]\\.:\\/]",vv="[^"+mv.replace("\\.","")+"]",xv="((?:WC+[\\/:])*)".replace("WC",B0),yv="(WCOD+)?".replace("WCOD",vv),_v="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",B0),bv="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",B0),Mv=RegExp("^"+xv+yv+_v+bv+"$"),wv=["material","materials","bones","map"],Sv=class{constructor(e,t,a){let r=a||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,r=this._bindings[a];r!==void 0&&r.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=a.length;r!==i;++r)a[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},Xt=class no{constructor(t,a,r){this.path=a,this.parsedPath=r||no.parseTrackName(a),this.node=no.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,a,r){return t&&t.isAnimationObjectGroup?new no.Composite(t,a,r):new no(t,a,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(t){let a=Mv.exec(t);if(a===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let n=r.nodeName.substring(i+1);wv.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,a){if(a===void 0||a===""||a==="."||a===-1||a===t.name||a===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(a);if(r!==void 0)return r}if(t.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===a||s.uuid===a)return s;let l=r(s.children);if(l)return l}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,a){t[a]=this.targetObject[this.propertyName]}_getValue_array(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)t[a++]=r[i]}_getValue_arrayElement(t,a){t[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,a){this.resolvedProperty.toArray(t,a)}_setValue_direct(t,a){this.targetObject[this.propertyName]=t[a]}_setValue_direct_setNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++]}_setValue_array_setNeedsUpdate(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,a){this.resolvedProperty[this.propertyIndex]=t[a]}_setValue_arrayElement_setNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,a){this.resolvedProperty.fromArray(t,a)}_setValue_fromArray_setNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,a){this.bind(),this.getValue(t,a)}_setValue_unbound(t,a){this.bind(),this.setValue(t,a)}bind(){let t=this.node,a=this.parsedPath,r=a.objectName,i=a.propertyName,n=a.propertyIndex;if(t||(t=no.findNode(this.rootNode,a.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=a.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Sv,Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray],Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vd=new it,Gd=class{constructor(e,t,a=0,r=1/0){this.ray=new _s(e,t),this.near=a,this.far=r,this.camera=null,this.layers=new m0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,a=[]){return V0(e,this,a,t),a.sort(Hd),a}intersectObjects(e,t=!0,a=[]){for(let r=0,i=e.length;r<i;r++)V0(e[r],this,a,t);return a.sort(Hd),a}};function Hd(e,t){return e.distance-t.distance}function V0(e,t,a,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,a)===!1&&(i=!1),i===!0&&r===!0){let n=e.children;for(let o=0,s=n.length;o<s;o++)V0(n[o],t,a,!0)}}function Wd(e,t,a,r){let i=Tv(r);switch(a){case Im:case Um:return e*t;case Nm:return e*t*2;case cs:case Fm:return e*t/i.components*i.byteLength;case Om:case km:return e*t*2/i.components*i.byteLength;case zm:return e*t*3/i.components*i.byteLength;case ho:case Bm:return e*t*4/i.components*i.byteLength;case Vm:case Gm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hm:case Wm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jm:case Ym:return Math.max(e,16)*Math.max(t,8)/4;case Xm:case qm:return Math.max(e,8)*Math.max(t,8)/2;case $m:case Zm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Km:case Jm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qm:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case e1:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case t1:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case a1:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case r1:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case i1:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case n1:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case o1:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case s1:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case l1:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case h1:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case c1:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case d1:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case u1:case f1:case p1:return Math.ceil(e/4)*Math.ceil(t/4)*16;case m1:case g1:return Math.ceil(e/4)*Math.ceil(t/4)*8;case v1:case x1:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${a} format.`)}function Tv(e){switch(e){case lo:case Em:return{byteLength:1,components:1};case Rm:case Am:case Lr:return{byteLength:2,components:1};case Pm:case Lm:return{byteLength:2,components:4};case ls:case Cm:case hs:return{byteLength:4,components:1};case Dm:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Xd(){let e=null,t=!1,a=null,r=null;function i(n,o){a(n,o),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&a!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){a=n},setContext:function(n){e=n}}}function Ev(e){let t=new WeakMap;function a(s,l){let h=s.array,c=s.usage,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),s.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)f=s.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:d}}function r(s,l,h){let c=l.array,d=l.updateRanges;if(e.bindBuffer(h,s),d.length===0)e.bufferSubData(h,0,c);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];e.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function n(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let c=t.get(s);(!c||c.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let h=t.get(s);if(h===void 0)t.set(s,a(s,l));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,s,l),h.version=s.version}}return{get:i,remove:n,update:o}}var nt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},br={basic:{uniforms:wa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:wa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:wa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:wa([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:wa([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:wa([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:wa([xe.points,xe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:wa([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:wa([xe.common,xe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:wa([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:wa([xe.sprite,xe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:wa([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:wa([xe.lights,xe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};br.physical={uniforms:wa([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Qs={r:0,b:0,g:0},Ni=new lr,Av=new it;function Rv(e,t,a,r,i,n,o){let s=new Le(0),l=n===!0?0:1,h,c,d=null,u=0,f=null;function m(g){let _=g.isScene===!0?g.background:null;return _&&_.isTexture&&(_=(g.backgroundBlurriness>0?a:t).get(_)),_}function x(g){let _=!1,S=m(g);S===null?p(s,l):S&&S.isColor&&(p(S,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(g,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===306)?(c===void 0&&(c=new We(new ct(1,1,1),new ia({name:"BackgroundCubeMaterial",uniforms:Tn(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ni.copy(_.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ni)),c.material.toneMapped=Mt.getTransfer(S.colorSpace)!==fs,(d!==S||u!==S.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,f=e.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new We(new _r(2,2),new ia({name:"BackgroundMaterial",uniforms:Tn(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Mt.getTransfer(S.colorSpace)!==fs,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=e.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function p(g,_){g.getRGB(Qs,ld(e)),r.buffers.color.setClear(Qs.r,Qs.g,Qs.b,_,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return s},setClearColor:function(g,_=1){s.set(g),l=_,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(s,l)},render:x,addToRenderList:v,dispose:y}}function Cv(e,t){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),n=i,o=!1;function s(E,C,R,I,z){let U=!1,k=d(I,R,C);n!==k&&(n=k,h(n.object)),U=f(E,I,R,z),U&&m(E,I,R,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(E,C,R,I),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function h(E){return e.bindVertexArray(E)}function c(E){return e.deleteVertexArray(E)}function d(E,C,R){let I=R.wireframe===!0,z=r[E.id];z===void 0&&(z={},r[E.id]=z);let U=z[C.id];U===void 0&&(U={},z[C.id]=U);let k=U[I];return k===void 0&&(k=u(l()),U[I]=k),k}function u(E){let C=[],R=[],I=[];for(let z=0;z<a;z++)C[z]=0,R[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:I,object:E,attributes:{},index:null}}function f(E,C,R,I){let z=n.attributes,U=C.attributes,k=0,G=R.getAttributes();for(let q in G)if(G[q].location>=0){let te=z[q],ne=U[q];if(ne===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;k++}return n.attributesNum!==k||n.index!==I}function m(E,C,R,I){let z={},U=C.attributes,k=0,G=R.getAttributes();for(let q in G)if(G[q].location>=0){let te=U[q];te===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(te=E.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),z[q]=ne,k++}n.attributes=z,n.attributesNum=k,n.index=I}function x(){let E=n.newAttributes;for(let C=0,R=E.length;C<R;C++)E[C]=0}function v(E){p(E,0)}function p(E,C){let R=n.newAttributes,I=n.enabledAttributes,z=n.attributeDivisors;R[E]=1,I[E]===0&&(e.enableVertexAttribArray(E),I[E]=1),z[E]!==C&&(e.vertexAttribDivisor(E,C),z[E]=C)}function y(){let E=n.newAttributes,C=n.enabledAttributes;for(let R=0,I=C.length;R<I;R++)C[R]!==E[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function g(E,C,R,I,z,U,k){k===!0?e.vertexAttribIPointer(E,C,R,z,U):e.vertexAttribPointer(E,C,R,I,z,U)}function _(E,C,R,I){x();let z=I.attributes,U=R.getAttributes(),k=C.defaultAttributeValues;for(let G in U){let q=U[G];if(q.location>=0){let te=z[G];if(te===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(te=E.instanceColor)),te!==void 0){let ne=te.normalized,ce=te.itemSize,be=t.get(te);if(be===void 0)continue;let Z=be.buffer,V=be.type,K=be.bytesPerElement,ie=V===e.INT||V===e.UNSIGNED_INT||te.gpuType===1013;if(te.isInterleavedBufferAttribute){let re=te.data,de=re.stride,Ee=te.offset;if(re.isInstancedInterleavedBuffer){for(let Me=0;Me<q.locationSize;Me++)p(q.location+Me,re.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<q.locationSize;Me++)v(q.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me,ce/q.locationSize,V,ne,de*K,(Ee+ce/q.locationSize*Me)*K,ie)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)p(q.location+re,te.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<q.locationSize;re++)v(q.location+re);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let re=0;re<q.locationSize;re++)g(q.location+re,ce/q.locationSize,V,ne,ce*K,ce/q.locationSize*re*K,ie)}}else if(k!==void 0){let ne=k[G];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(q.location,ne);break;case 3:e.vertexAttrib3fv(q.location,ne);break;case 4:e.vertexAttrib4fv(q.location,ne);break;default:e.vertexAttrib1fv(q.location,ne)}}}}y()}function S(){A();for(let E in r){let C=r[E];for(let R in C){let I=C[R];for(let z in I)c(I[z].object),delete I[z];delete C[R]}delete r[E]}}function b(E){if(r[E.id]===void 0)return;let C=r[E.id];for(let R in C){let I=C[R];for(let z in I)c(I[z].object),delete I[z];delete C[R]}delete r[E.id]}function T(E){for(let C in r){let R=r[C];if(R[E.id]===void 0)continue;let I=R[E.id];for(let z in I)c(I[z].object),delete I[z];delete R[E.id]}}function A(){w(),o=!0,n!==i&&(n=i,h(n.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:v,disableUnusedAttributes:y}}function Pv(e,t,a){let r;function i(n,o,s){s!==0&&(e.drawArraysInstanced(r,n,o,s),a.update(o,r,s))}this.setMode=function(n){r=n},this.render=function(n,o){e.drawArrays(r,n,o),a.update(o,r,1)},this.renderInstances=i,this.renderMultiDraw=function(n,o,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,n,0,o,0,s);let l=0;for(let h=0;h<s;h++)l+=o[h];a.update(l,r,1)},this.renderMultiDrawInstances=function(n,o,s,l){if(s===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<n.length;c++)i(n[c],o[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(r,n,0,o,0,l,0,s);let c=0;for(let d=0;d<s;d++)c+=o[d]*l[d];a.update(c,r,1)}}}function Lv(e,t,a,r){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return T===1023||r.convert(T)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(T){let A=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&r.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!A)}function l(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=a.precision===void 0?"highp":a.precision,c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=a.logarithmicDepthBuffer===!0,u=a.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:S,maxSamples:b}}function Dv(e){let t=this,a=null,r=0,i=!1,n=!1,o=new hi,s=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||r!==0||i;return i=u,r=d.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){a=c(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,p=e.get(d);if(!i||m===null||m.length===0||n&&!v)n?c(null):h();else{let y=n?0:r,g=y*4,_=p.clippingState||null;l.value=_,_=c(m,u,g,f);for(let S=0;S!==g;++S)_[S]=a[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==a&&(l.value=a,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,f,m){let x=d===null?0:d.length,v=null;if(x!==0){if(v=l.value,m!==!0||v===null){let p=f+x*4,y=u.matrixWorldInverse;s.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let g=0,_=f;g!==x;++g,_+=4)o.copy(d[g]).applyMatrix4(y,s),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,v}}function Iv(e){let t=new WeakMap;function a(o,s){return s===303?o.mapping=301:s===304&&(o.mapping=302),o}function r(o){if(o&&o.isTexture){let s=o.mapping;if(s===303||s===304){if(t.has(o))return a(t.get(o).texture,o.mapping);{let l=o.image;if(l&&l.height>0){let h=new ug(l.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",i),a(h.texture,o.mapping)}return null}}}return o}function i(o){let s=o.target;s.removeEventListener("dispose",i);let l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Dn=4,jd=[.125,.215,.35,.446,.526,.582],In=20,G0=new Io,qd=new Le,H0=null,W0=0,X0=0,j0=!1,Fi=(1+Math.sqrt(5))/2,zn=1/Fi,Yd=[new D(-Fi,zn,0),new D(Fi,zn,0),new D(-zn,0,Fi),new D(zn,0,Fi),new D(0,Fi,-zn),new D(0,Fi,zn),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$d=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,a=.1,r=100){H0=this._renderer.getRenderTarget(),W0=this._renderer.getActiveCubeFace(),X0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,a,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(H0,W0,X0),this._renderer.xr.enabled=j0,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),H0=this._renderer.getRenderTarget(),W0=this._renderer.getActiveCubeFace(),X0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=t||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:Ua,minFilter:Ua,generateMipmaps:!1,type:Lr,format:ho,colorSpace:co,depthBuffer:!1},r=Zd(e,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,a);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(i)),this._blurMaterial=Uv(i,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,G0)}_sceneToCubeUV(e,t,a,r){let i=new Sa(90,1,t,a),n=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,l=s.autoClear,h=s.toneMapping;s.getClearColor(qd),s.toneMapping=0,s.autoClear=!1;let c=new gr({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new We(new ct,c),u=!1,f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,u=!0):(c.color.copy(qd),u=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(i.up.set(0,n[m],0),i.lookAt(o[m],0,0)):x===1?(i.up.set(0,0,n[m]),i.lookAt(0,o[m],0)):(i.up.set(0,n[m],0),i.lookAt(0,0,o[m]));let v=this._cubeSize;el(r,x*v,m>2?v:0,v,v),s.setRenderTarget(r),u&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=h,s.autoClear=l,e.background=f}_textureToCubeUV(e,t){let a=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let i=r?this._cubemapMaterial:this._equirectMaterial,n=new We(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;el(t,0,0,3*s,2*s),a.setRenderTarget(t),a.render(n,G0)}_applyPMREM(e){let t=this._renderer,a=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let i=1;i<r;i++){let n=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Yd[(r-i-1)%Yd.length];this._blur(e,i-1,i,n,o)}t.autoClear=a}_blur(e,t,a,r,i){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,a,r,"latitudinal",i),this._halfBlur(n,e,a,a,r,"longitudinal",i)}_halfBlur(e,t,a,r,i,n,o){let s=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new We(this._lodPlanes[r],l),c=l.uniforms,d=this._sizeLods[a]-1,u=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,f=i/u,m=isFinite(i)?1+Math.floor(3*f):In;m>In&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${In}`);let x=[],v=0;for(let g=0;g<In;++g){let _=g/f,S=Math.exp(-_*_/2);x.push(S),g===0?v+=S:g<m&&(v+=2*S)}for(let g=0;g<x.length;g++)x[g]=x[g]/v;c.envMap.value=e.texture,c.samples.value=m,c.weights.value=x,c.latitudinal.value=n==="latitudinal",o&&(c.poleAxis.value=o);let{_lodMax:p}=this;c.dTheta.value=u,c.mipInt.value=p-a;let y=this._sizeLods[r];el(t,3*y*(r>p-Dn?r-p+Dn:0),4*(this._cubeSize-y),3*y,2*y),s.setRenderTarget(t),s.render(h,G0)}};function zv(e){let t=[],a=[],r=[],i=e,n=e-Dn+1+jd.length;for(let o=0;o<n;o++){let s=2**i;a.push(s);let l=1/s;o>e-Dn?l=jd[o-e+Dn-1]:o===0&&(l=0),r.push(l);let h=1/(s-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=new Float32Array(108),m=new Float32Array(72),x=new Float32Array(36);for(let p=0;p<6;p++){let y=p%3*2/3-1,g=p>2?0:-1,_=[y,g,0,y+2/3,g,0,y+2/3,g+1,0,y,g,0,y+2/3,g+1,0,y,g+1,0];f.set(_,18*p),m.set(u,12*p);let S=[p,p,p,p,p,p];x.set(S,6*p)}let v=new He;v.setAttribute("position",new ht(f,3)),v.setAttribute("uv",new ht(m,2)),v.setAttribute("faceIndex",new ht(x,1)),t.push(v),i>Dn&&i--}return{lodPlanes:t,sizeLods:a,sigmas:r}}function Zd(e,t,a){let r=new Na(e,t,a);return r.texture.mapping=306,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function el(e,t,a,r,i){e.viewport.set(t,a,r,i),e.scissor.set(t,a,r,i)}function Uv(e,t,a){let r=new Float32Array(In),i=new D(0,1,0);return new ia({name:"SphericalGaussianBlur",defines:{n:In,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:q0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kd(){return new ia({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:q0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jd(){return new ia({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:q0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function q0(){return`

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
	`}function Nv(e){let t=new WeakMap,a=null;function r(s){if(s&&s.isTexture){let l=s.mapping,h=l===303||l===304,c=l===301||l===302;if(h||c){let d=t.get(s),u=d===void 0?0:d.texture.pmremVersion;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return a===null&&(a=new $d(e)),d=h?a.fromEquirectangular(s,d):a.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),d.texture;if(d!==void 0)return d.texture;{let f=s.image;return h&&f&&f.height>0||c&&f&&i(f)?(a===null&&(a=new $d(e)),d=h?a.fromEquirectangular(s):a.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),s.addEventListener("dispose",n),d.texture):null}}}return s}function i(s){let l=0;for(let h=0;h<6;h++)s[h]!==void 0&&l++;return l===6}function n(s){let l=s.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:o}}function Fv(e){let t={};function a(r){if(t[r]!==void 0)return t[r];let i;switch(r){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(r)}return t[r]=i,i}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){let i=a(r);return i===null&&fn("THREE.WebGLRenderer: "+r+" extension not supported."),i}}}function Ov(e,t,a,r){let i={},n=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete i[u.id];let f=n.get(u);f&&(t.remove(f),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,a.memory.geometries--}function s(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,a.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],e.ARRAY_BUFFER)}function h(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let g=0,_=y.length;g<_;g+=3){let S=y[g+0],b=y[g+1],T=y[g+2];u.push(S,b,b,T,T,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let g=0,_=y.length/3-1;g<_;g+=3){let S=g+0,b=g+1,T=g+2;u.push(S,b,b,T,T,S)}}else return;let v=new(Vc(u)?id:rd)(u,1);v.version=x;let p=n.get(d);p&&t.remove(p),n.set(d,v)}function c(d){let u=n.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return n.get(d)}return{get:s,update:l,getWireframeAttribute:c}}function kv(e,t,a){let r,i,n;function o(s,l,h){h!==0&&(e.drawElementsInstanced(r,l,i,s*n,h),a.update(l,r,h))}this.setMode=function(s){r=s},this.setIndex=function(s){i=s.type,n=s.bytesPerElement},this.render=function(s,l){e.drawElements(r,l,i,s*n),a.update(l,r,1)},this.renderInstances=o,this.renderMultiDraw=function(s,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,l,0,i,s,0,h);let c=0;for(let d=0;d<h;d++)c+=l[d];a.update(c,r,1)},this.renderMultiDrawInstances=function(s,l,h,c){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<s.length;u++)o(s[u]/n,l[u],c[u]);else{d.multiDrawElementsInstancedWEBGL(r,l,0,i,s,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f]*c[f];a.update(u,r,1)}}}function Bv(e){let t={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(a.calls++,o){case e.TRIANGLES:a.triangles+=n/3*s;break;case e.LINES:a.lines+=n/2*s;break;case e.LINE_STRIP:a.lines+=s*(n-1);break;case e.LINE_LOOP:a.lines+=s*n;break;case e.POINTS:a.points+=s*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o)}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:t,render:a,programs:null,autoReset:!0,reset:i,update:r}}function Vv(e,t,a){let r=new WeakMap,i=new Ft;function n(o,s,l){let h=o.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=c===void 0?0:c.length,u=r.get(s);if(u===void 0||u.count!==d){let w=function(){T.dispose(),r.delete(s),s.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],y=s.morphAttributes.color||[],g=0;f===!0&&(g=1),m===!0&&(g=2),x===!0&&(g=3);let _=s.attributes.position.count*g,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*d),T=new jc(b,_,S,d);T.type=hs,T.needsUpdate=!0;let A=g*4;for(let E=0;E<d;E++){let C=v[E],R=p[E],I=y[E],z=_*S*4*E;for(let U=0;U<C.count;U++){let k=U*A;f===!0&&(i.fromBufferAttribute(C,U),b[z+k+0]=i.x,b[z+k+1]=i.y,b[z+k+2]=i.z,b[z+k+3]=0),m===!0&&(i.fromBufferAttribute(R,U),b[z+k+4]=i.x,b[z+k+5]=i.y,b[z+k+6]=i.z,b[z+k+7]=0),x===!0&&(i.fromBufferAttribute(I,U),b[z+k+8]=i.x,b[z+k+9]=i.y,b[z+k+10]=i.z,b[z+k+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:T,size:new le(_,S)},r.set(s,u),s.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,a);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let m=s.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,a),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Gv(e,t,a,r){let i=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),i.get(l)!==h&&(a.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,e.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return d}function o(){i=new WeakMap}function s(l){let h=l.target;h.removeEventListener("dispose",s),a.remove(h.instanceMatrix),h.instanceColor!==null&&a.remove(h.instanceColor)}return{update:n,dispose:o}}var Qd=new $a,eu=new P0(1,1),tu=new jc,au=new q1,ru=new ud,iu=[],nu=[],ou=new Float32Array(16),su=new Float32Array(9),lu=new Float32Array(4);function Un(e,t,a){let r=e[0];if(r<=0||r>0)return e;let i=t*a,n=iu[i];if(n===void 0&&(n=new Float32Array(i),iu[i]=n),t!==0){r.toArray(n,0);for(let o=1,s=0;o!==t;++o)s+=a,e[o].toArray(n,s)}return n}function Kt(e,t){if(e.length!==t.length)return!1;for(let a=0,r=e.length;a<r;a++)if(e[a]!==t[a])return!1;return!0}function Jt(e,t){for(let a=0,r=t.length;a<r;a++)e[a]=t[a]}function tl(e,t){let a=nu[t];a===void 0&&(a=new Int32Array(t),nu[t]=a);for(let r=0;r!==t;++r)a[r]=e.allocateTextureUnit();return a}function Hv(e,t){let a=this.cache;a[0]!==t&&(e.uniform1f(this.addr,t),a[0]=t)}function Wv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Kt(a,t))return;e.uniform2fv(this.addr,t),Jt(a,t)}}function Xv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else if(t.r!==void 0)(a[0]!==t.r||a[1]!==t.g||a[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),a[0]=t.r,a[1]=t.g,a[2]=t.b);else{if(Kt(a,t))return;e.uniform3fv(this.addr,t),Jt(a,t)}}function jv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Kt(a,t))return;e.uniform4fv(this.addr,t),Jt(a,t)}}function qv(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(Kt(a,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jt(a,t)}else{if(Kt(a,r))return;lu.set(r),e.uniformMatrix2fv(this.addr,!1,lu),Jt(a,r)}}function Yv(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(Kt(a,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jt(a,t)}else{if(Kt(a,r))return;su.set(r),e.uniformMatrix3fv(this.addr,!1,su),Jt(a,r)}}function $v(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(Kt(a,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jt(a,t)}else{if(Kt(a,r))return;ou.set(r),e.uniformMatrix4fv(this.addr,!1,ou),Jt(a,r)}}function Zv(e,t){let a=this.cache;a[0]!==t&&(e.uniform1i(this.addr,t),a[0]=t)}function Kv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Kt(a,t))return;e.uniform2iv(this.addr,t),Jt(a,t)}}function Jv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(Kt(a,t))return;e.uniform3iv(this.addr,t),Jt(a,t)}}function Qv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Kt(a,t))return;e.uniform4iv(this.addr,t),Jt(a,t)}}function e2(e,t){let a=this.cache;a[0]!==t&&(e.uniform1ui(this.addr,t),a[0]=t)}function t2(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Kt(a,t))return;e.uniform2uiv(this.addr,t),Jt(a,t)}}function a2(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(Kt(a,t))return;e.uniform3uiv(this.addr,t),Jt(a,t)}}function r2(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Kt(a,t))return;e.uniform4uiv(this.addr,t),Jt(a,t)}}function i2(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let n;this.type===e.SAMPLER_2D_SHADOW?(eu.compareFunction=515,n=eu):n=Qd,a.setTexture2D(t||n,i)}function n2(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a.setTexture3D(t||au,i)}function o2(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a.setTextureCube(t||ru,i)}function s2(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a.setTexture2DArray(t||tu,i)}function l2(e){switch(e){case 5126:return Hv;case 35664:return Wv;case 35665:return Xv;case 35666:return jv;case 35674:return qv;case 35675:return Yv;case 35676:return $v;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return e2;case 36294:return t2;case 36295:return a2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return s2}}function h2(e,t){e.uniform1fv(this.addr,t)}function c2(e,t){let a=Un(t,this.size,2);e.uniform2fv(this.addr,a)}function d2(e,t){let a=Un(t,this.size,3);e.uniform3fv(this.addr,a)}function u2(e,t){let a=Un(t,this.size,4);e.uniform4fv(this.addr,a)}function f2(e,t){let a=Un(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,a)}function p2(e,t){let a=Un(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,a)}function m2(e,t){let a=Un(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,a)}function g2(e,t){e.uniform1iv(this.addr,t)}function v2(e,t){e.uniform2iv(this.addr,t)}function x2(e,t){e.uniform3iv(this.addr,t)}function y2(e,t){e.uniform4iv(this.addr,t)}function _2(e,t){e.uniform1uiv(this.addr,t)}function b2(e,t){e.uniform2uiv(this.addr,t)}function M2(e,t){e.uniform3uiv(this.addr,t)}function w2(e,t){e.uniform4uiv(this.addr,t)}function S2(e,t,a){let r=this.cache,i=t.length,n=tl(a,i);Kt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let o=0;o!==i;++o)a.setTexture2D(t[o]||Qd,n[o])}function T2(e,t,a){let r=this.cache,i=t.length,n=tl(a,i);Kt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let o=0;o!==i;++o)a.setTexture3D(t[o]||au,n[o])}function E2(e,t,a){let r=this.cache,i=t.length,n=tl(a,i);Kt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let o=0;o!==i;++o)a.setTextureCube(t[o]||ru,n[o])}function A2(e,t,a){let r=this.cache,i=t.length,n=tl(a,i);Kt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let o=0;o!==i;++o)a.setTexture2DArray(t[o]||tu,n[o])}function R2(e){switch(e){case 5126:return h2;case 35664:return c2;case 35665:return d2;case 35666:return u2;case 35674:return f2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return v2;case 35668:case 35672:return x2;case 35669:case 35673:return y2;case 5125:return _2;case 36294:return b2;case 36295:return M2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return A2}}var C2=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=l2(t.type)}},P2=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},L2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let r=this.seq;for(let i=0,n=r.length;i!==n;++i){let o=r[i];o.setValue(e,t[o.id],a)}}},Y0=/(\w+)(\])?(\[|\.)?/g;function hu(e,t){e.seq.push(t),e.map[t.id]=t}function D2(e,t,a){let r=e.name,i=r.length;for(Y0.lastIndex=0;;){let n=Y0.exec(r),o=Y0.lastIndex,s=n[1],l=n[2]==="]",h=n[3];if(l&&(s|=0),h===void 0||h==="["&&o+2===i){hu(a,h===void 0?new C2(s,e,t):new P2(s,e,t));break}{let c=a.map[s];c===void 0&&(c=new L2(s),hu(a,c)),a=c}}}var al=class{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<a;++r){let i=e.getActiveUniform(t,r);D2(i,e.getUniformLocation(t,i.name),this)}}setValue(e,t,a,r){let i=this.map[t];i!==void 0&&i.setValue(e,a,r)}setOptional(e,t,a){let r=t[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,t,a,r){for(let i=0,n=t.length;i!==n;++i){let o=t[i],s=a[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,r)}}static seqWithValue(e,t){let a=[];for(let r=0,i=e.length;r!==i;++r){let n=e[r];n.id in t&&a.push(n)}return a}};function cu(e,t,a){let r=e.createShader(t);return e.shaderSource(r,a),e.compileShader(r),r}var I2=37297,z2=0;function U2(e,t){let a=e.split(`
`),r=[],i=Math.max(t-6,0),n=Math.min(t+6,a.length);for(let o=i;o<n;o++){let s=o+1;r.push(`${s===t?">":" "} ${s}: ${a[o]}`)}return r.join(`
`)}var du=new lt;function N2(e){Mt._getMatrix(du,Mt.workingColorSpace,e);let t=`mat3( ${du.elements.map(a=>a.toFixed(4))} )`;switch(Mt.getTransfer(e)){case us:return[t,"LinearTransferOETF"];case fs:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function uu(e,t,a){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i==="")return"";let n=/ERROR: 0:(\d+)/.exec(i);if(n){let o=parseInt(n[1]);return a.toUpperCase()+`

`+i+`

`+U2(e.getShaderSource(t),o)}return i}function F2(e,t){let a=N2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function O2(e,t){let a;switch(t){case 1:a="Linear";break;case 2:a="Reinhard";break;case 3:a="Cineon";break;case 4:a="ACESFilmic";break;case 6:a="AgX";break;case 7:a="Neutral";break;case 5:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),a="Linear"}return"vec3 "+e+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var rl=new D;function k2(){return Mt.getLuminanceCoefficients(rl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function V2(e){let t=[];for(let a in e){let r=e[a];r!==!1&&t.push("#define "+a+" "+r)}return t.join(`
`)}function G2(e,t){let a={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let n=e.getActiveAttrib(t,i),o=n.name,s=1;n.type===e.FLOAT_MAT2&&(s=2),n.type===e.FLOAT_MAT3&&(s=3),n.type===e.FLOAT_MAT4&&(s=4),a[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:s}}return a}function zo(e){return e!==""}function fu(e,t){let a=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $0(e){return e.replace(H2,X2)}var W2=new Map;function X2(e,t){let a=nt[t];if(a===void 0){let r=W2.get(t);if(r!==void 0)a=nt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw Error("Can not resolve #include <"+t+">")}return $0(a)}var j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(e){return e.replace(j2,q2)}function q2(e,t,a,r){let i="";for(let n=parseInt(t);n<parseInt(a);n++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return i}function gu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function $2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV"}return t}function Z2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===302&&(t="ENVMAP_MODE_REFRACTION"),t}function K2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD"}return t}function J2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let a=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**a,112)),texelHeight:r,maxMip:a}}function Q2(e,t,a,r){let i=e.getContext(),n=a.defines,o=a.vertexShader,s=a.fragmentShader,l=Y2(a),h=$2(a),c=Z2(a),d=K2(a),u=J2(a),f=B2(a),m=V2(n),x=i.createProgram(),v,p,y=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m].filter(zo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(v=[gu(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[gu(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+h:"",a.envMap?"#define "+c:"",a.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping===0?"":"#define TONE_MAPPING",a.toneMapping===0?"":nt.tonemapping_pars_fragment,a.toneMapping===0?"":O2("toneMapping",a.toneMapping),a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,F2("linearToOutputTexel",a.outputColorSpace),k2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(zo).join(`
`)),o=$0(o),o=fu(o,a),o=pu(o,a),s=$0(s),s=fu(s,a),s=pu(s,a),o=mu(o),s=mu(s),a.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",a.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=y+v+o,_=y+p+s,S=cu(i,i.VERTEX_SHADER,g),b=cu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,b),a.index0AttributeName===void 0?a.morphTargets===!0&&i.bindAttribLocation(x,0,"position"):i.bindAttribLocation(x,0,a.index0AttributeName),i.linkProgram(x);function T(C){if(e.debug.checkShaderErrors){let R=i.getProgramInfoLog(x).trim(),I=i.getShaderInfoLog(S).trim(),z=i.getShaderInfoLog(b).trim(),U=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,x,S,b);else{let G=uu(i,S,"vertex"),q=uu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+G+`
`+q)}else R===""?(I===""||z==="")&&(k=!1):console.warn("THREE.WebGLProgram: Program Info Log:",R);k&&(C.diagnostics={runnable:U,programLog:R,vertexShader:{log:I,prefix:v},fragmentShader:{log:z,prefix:p}})}i.deleteShader(S),i.deleteShader(b),A=new al(i,x),w=G2(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let E=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,I2)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=z2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var ex=0,tx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,a=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(a),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);return a===void 0&&(a=new ax(e),t.set(e,a)),a}},ax=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function rx(e,t,a,r,i,n,o){let s=new m0,l=new tx,h=new Set,c=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function v(w,E,C,R,I){let z=R.fog,U=I.geometry,k=w.isMeshStandardMaterial?R.environment:null,G=(w.isMeshStandardMaterial?a:t).get(w.envMap||k),q=G&&G.mapping===306?G.image.height:null,te=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=ne===void 0?0:ne.length,be=0;U.morphAttributes.position!==void 0&&(be=1),U.morphAttributes.normal!==void 0&&(be=2),U.morphAttributes.color!==void 0&&(be=3);let Z,V,K,ie;if(te){let Ct=br[te];Z=Ct.vertexShader,V=Ct.fragmentShader}else Z=w.vertexShader,V=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),ie=l.getFragmentShaderID(w);let re=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,ae=!!w.map,P=!!w.matcap,M=!!G,O=!!w.aoMap,B=!!w.lightMap,$=!!w.bumpMap,F=!!w.normalMap,he=!!w.displacementMap,J=!!w.emissiveMap,H=!!w.metalnessMap,ge=!!w.roughnessMap,se=w.anisotropy>0,ve=w.clearcoat>0,Ve=w.dispersion>0,Ie=w.iridescence>0,ye=w.sheen>0,et=w.transmission>0,at=se&&!!w.anisotropyMap,At=ve&&!!w.clearcoatMap,Qe=ve&&!!w.clearcoatNormalMap,xt=ve&&!!w.clearcoatRoughnessMap,we=Ie&&!!w.iridescenceMap,Ae=Ie&&!!w.iridescenceThicknessMap,ot=ye&&!!w.sheenColorMap,ke=ye&&!!w.sheenRoughnessMap,pa=!!w.specularMap,Xa=!!w.specularColorMap,Cr=!!w.specularIntensityMap,Y=et&&!!w.transmissionMap,Se=et&&!!w.thicknessMap,Ue=!!w.gradientMap,$e=!!w.alphaMap,st=w.alphaTest>0,Xe=!!w.alphaHash,Rt=!!w.extensions,Wt=0;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Wt=e.toneMapping);let ca={shaderID:te,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:V,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:ie,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:co,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:P,envMap:M,envMapMode:M&&G.mapping,envMapCubeUVHeight:q,aoMap:O,lightMap:B,bumpMap:$,normalMap:F,displacementMap:u&&he,emissiveMap:J,normalMapObjectSpace:F&&w.normalMapType===1,normalMapTangentSpace:F&&w.normalMapType===0,metalnessMap:H,roughnessMap:ge,anisotropy:se,anisotropyMap:at,clearcoat:ve,clearcoatMap:At,clearcoatNormalMap:Qe,clearcoatRoughnessMap:xt,dispersion:Ve,iridescence:Ie,iridescenceMap:we,iridescenceThicknessMap:Ae,sheen:ye,sheenColorMap:ot,sheenRoughnessMap:ke,specularMap:pa,specularColorMap:Xa,specularIntensityMap:Cr,transmission:et,transmissionMap:Y,thicknessMap:Se,gradientMap:Ue,opaque:w.transparent===!1&&w.blending===1&&w.alphaToCoverage===!1,alphaMap:$e,alphaTest:st,alphaHash:Xe,combine:w.combine,mapUv:ae&&x(w.map.channel),aoMapUv:O&&x(w.aoMap.channel),lightMapUv:B&&x(w.lightMap.channel),bumpMapUv:$&&x(w.bumpMap.channel),normalMapUv:F&&x(w.normalMap.channel),displacementMapUv:he&&x(w.displacementMap.channel),emissiveMapUv:J&&x(w.emissiveMap.channel),metalnessMapUv:H&&x(w.metalnessMap.channel),roughnessMapUv:ge&&x(w.roughnessMap.channel),anisotropyMapUv:at&&x(w.anisotropyMap.channel),clearcoatMapUv:At&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(w.sheenRoughnessMap.channel),specularMapUv:pa&&x(w.specularMap.channel),specularColorMapUv:Xa&&x(w.specularColorMap.channel),specularIntensityMapUv:Cr&&x(w.specularIntensityMap.channel),transmissionMapUv:Y&&x(w.transmissionMap.channel),thicknessMapUv:Se&&x(w.thicknessMap.channel),alphaMapUv:$e&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(F||se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(ae||$e),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:de,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Wt,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&Mt.getTransfer(w.map.colorSpace)==="srgb",decodeVideoTextureEmissive:J&&w.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(w.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===2,flipSided:w.side===1,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Rt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&w.extensions.multiDraw===!0||Me)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ca.vertexUv1s=h.has(1),ca.vertexUv2s=h.has(2),ca.vertexUv3s=h.has(3),h.clear(),ca}function p(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)E.push(C),E.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(E,w),g(E,w),E.push(e.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function y(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function g(w,E){s.disableAll(),E.supportsVertexTextures&&s.enable(0),E.instancing&&s.enable(1),E.instancingColor&&s.enable(2),E.instancingMorph&&s.enable(3),E.matcap&&s.enable(4),E.envMap&&s.enable(5),E.normalMapObjectSpace&&s.enable(6),E.normalMapTangentSpace&&s.enable(7),E.clearcoat&&s.enable(8),E.iridescence&&s.enable(9),E.alphaTest&&s.enable(10),E.vertexColors&&s.enable(11),E.vertexAlphas&&s.enable(12),E.vertexUv1s&&s.enable(13),E.vertexUv2s&&s.enable(14),E.vertexUv3s&&s.enable(15),E.vertexTangents&&s.enable(16),E.anisotropy&&s.enable(17),E.alphaHash&&s.enable(18),E.batching&&s.enable(19),E.dispersion&&s.enable(20),E.batchingColor&&s.enable(21),w.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reverseDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),w.push(s.mask)}function _(w){let E=m[w.type],C;if(E){let R=br[E];C=Ds.clone(R.uniforms)}else C=w.uniforms;return C}function S(w,E){let C;for(let R=0,I=c.length;R<I;R++){let z=c[R];if(z.cacheKey===E){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Q2(e,E,w,n),c.push(C)),C}function b(w){if(--w.usedTimes===0){let E=c.indexOf(w);c[E]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:A}}function ix(){let e=new WeakMap;function t(o){return e.has(o)}function a(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function r(o){e.delete(o)}function i(o,s,l){e.get(o)[s]=l}function n(){e=new WeakMap}return{has:t,get:a,remove:r,update:i,dispose:n}}function nx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(){let e=[],t=0,a=[],r=[],i=[];function n(){t=0,a.length=0,r.length=0,i.length=0}function o(d,u,f,m,x,v){let p=e[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:v},e[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=v),t++,p}function s(d,u,f,m,x,v){let p=o(d,u,f,m,x,v);f.transmission>0?r.push(p):f.transparent===!0?i.push(p):a.push(p)}function l(d,u,f,m,x,v){let p=o(d,u,f,m,x,v);f.transmission>0?r.unshift(p):f.transparent===!0?i.unshift(p):a.unshift(p)}function h(d,u){a.length>1&&a.sort(d||nx),r.length>1&&r.sort(u||vu),i.length>1&&i.sort(u||vu)}function c(){for(let d=t,u=e.length;d<u;d++){let f=e[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:a,transmissive:r,transparent:i,init:n,push:s,unshift:l,finish:c,sort:h}}function ox(){let e=new WeakMap;function t(r,i){let n=e.get(r),o;return n===void 0?(o=new xu,e.set(r,[o])):i>=n.length?(o=new xu,n.push(o)):o=n[i],o}function a(){e=new WeakMap}return{get:t,dispose:a}}function sx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"DirectionalLight":a={direction:new D,color:new Le};break;case"SpotLight":a={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":a={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":a={color:new Le,position:new D,halfWidth:new D,halfHeight:new D}}return e[t.id]=a,a}}}function lx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"DirectionalLight":case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=a,a}}}var hx=0;function cx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dx(e){let t=new sx,a=lx(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new D);let i=new D,n=new it,o=new it;function s(h){let c=0,d=0,u=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let f=0,m=0,x=0,v=0,p=0,y=0,g=0,_=0,S=0,b=0,T=0;h.sort(cx);for(let w=0,E=h.length;w<E;w++){let C=h[w],R=C.color,I=C.intensity,z=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=R.r*I,d+=R.g*I,u+=R.b*I;else if(C.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(C.sh.coefficients[k],I);T++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=a.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,r.directionalShadow[f]=q,r.directionalShadowMap[f]=U,r.directionalShadowMatrix[f]=C.shadow.matrix,y++}r.directional[f]=k,f++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(R).multiplyScalar(I),k.distance=z,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,r.spot[x]=k;let G=C.shadow;if(C.map&&(r.spotLightMap[S]=C.map,S++,G.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[x]=G.matrix,C.castShadow){let q=a.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,r.spotShadow[x]=q,r.spotShadowMap[x]=U,_++}x++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(R).multiplyScalar(I),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),r.rectArea[v]=k,v++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,q=a.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,r.pointShadow[m]=q,r.pointShadowMap[m]=U,r.pointShadowMatrix[m]=C.shadow.matrix,g++}r.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(I),k.groundColor.copy(C.groundColor).multiplyScalar(I),r.hemi[p]=k,p++}}v>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=xe.LTC_FLOAT_1,r.rectAreaLTC2=xe.LTC_FLOAT_2):(r.rectAreaLTC1=xe.LTC_HALF_1,r.rectAreaLTC2=xe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let A=r.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==g||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==T)&&(r.directional.length=f,r.spot.length=x,r.rectArea.length=v,r.point.length=m,r.hemi.length=p,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=_+S-b,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=T,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=g,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=T,r.version=hx++)}function l(h,c){let d=0,u=0,f=0,m=0,x=0,v=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let g=h[p];if(g.isDirectionalLight){let _=r.directional[d];_.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),d++}else if(g.isSpotLight){let _=r.spot[f];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(g.isRectAreaLight){let _=r.rectArea[m];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),o.identity(),n.copy(g.matrixWorld),n.premultiply(v),o.extractRotation(n),_.halfWidth.set(g.width*.5,0,0),_.halfHeight.set(0,g.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(g.isPointLight){let _=r.point[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),u++}else if(g.isHemisphereLight){let _=r.hemi[x];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(v),x++}}}return{setup:s,setupView:l,state:r}}function yu(e){let t=new dx(e),a=[],r=[];function i(c){h.camera=c,a.length=0,r.length=0}function n(c){a.push(c)}function o(c){r.push(c)}function s(){t.setup(a)}function l(c){t.setupView(a,c)}let h={lightsArray:a,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:s,setupLightsView:l,pushLight:n,pushShadow:o}}function ux(e){let t=new WeakMap;function a(i,n=0){let o=t.get(i),s;return o===void 0?(s=new yu(e),t.set(i,[s])):n>=o.length?(s=new yu(e),o.push(s)):s=o[n],s}function r(){t=new WeakMap}return{get:a,dispose:r}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(e,t,a){let r=new Ns,i=new le,n=new le,o=new Ft,s=new Nd({depthPacking:kc}),l=new tv,h={},c=a.maxTextureSize,d={0:1,1:0,2:2},u=new ia({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(b,T,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let w=e.getRenderTarget(),E=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=p!==3&&this.type===3,z=p===3&&this.type!==3;for(let U=0,k=b.length;U<k;U++){let G=b[U],q=G.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let te=q.getFrameExtents();if(i.multiply(te),n.copy(q.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(n.x=Math.floor(c/te.x),i.x=n.x*te.x,q.mapSize.x=n.x),i.y>c&&(n.y=Math.floor(c/te.y),i.y=n.y*te.y,q.mapSize.y=n.y)),q.map===null||I===!0||z===!0){let ce=this.type===3?{}:{minFilter:Ya,magFilter:Ya};q.map!==null&&q.map.dispose(),q.map=new Na(i.x,i.y,ce),q.map.texture.name=G.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let ne=q.getViewportCount();for(let ce=0;ce<ne;ce++){let be=q.getViewport(ce);o.set(n.x*be.x,n.y*be.y,n.x*be.z,n.y*be.w),R.viewport(o),q.updateMatrices(G,ce),r=q.getFrustum(),_(T,A,q.camera,G,this.type)}q.isPointLightShadow!==!0&&this.type===3&&y(q,A),q.needsUpdate=!1}p=this.type,v.needsUpdate=!1,e.setRenderTarget(w,E,C)};function y(b,T){let A=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Na(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(T,null,A,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(T,null,A,f,x,null)}function g(b,T,A,w){let E=null,C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=A.isPointLight===!0?l:s,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=E.uuid,I=T.uuid,z=h[R];z===void 0&&(z={},h[R]=z);let U=z[I];U===void 0&&(U=E.clone(),z[I]=U,T.addEventListener("dispose",S)),E=U}if(E.visible=T.visible,E.wireframe=T.wireframe,w===3?E.side=T.shadowSide===null?T.side:T.shadowSide:E.side=T.shadowSide===null?d[T.side]:T.shadowSide,E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=e.properties.get(E);R.light=A}return E}function _(b,T,A,w,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===3)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let R=t.update(b),I=b.material;if(Array.isArray(I)){let z=R.groups;for(let U=0,k=z.length;U<k;U++){let G=z[U],q=I[G.materialIndex];if(q&&q.visible){let te=g(b,q,w,E);b.onBeforeShadow(e,b,T,A,R,te,G),e.renderBufferDirect(A,null,R,te,b,G),b.onAfterShadow(e,b,T,A,R,te,G)}}}else if(I.visible){let z=g(b,I,w,E);b.onBeforeShadow(e,b,T,A,R,z,null),e.renderBufferDirect(A,null,R,z,b,null),b.onAfterShadow(e,b,T,A,R,z,null)}}let C=b.children;for(let R=0,I=C.length;R<I;R++)_(C[R],T,A,w,E)}function S(b){b.target.removeEventListener("dispose",S);for(let T in h){let A=h[T],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var gx={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function vx(e,t){function a(){let Y=!1,Se=new Ft,Ue=null,$e=new Ft(0,0,0,0);return{setMask:function(st){Ue!==st&&!Y&&(e.colorMask(st,st,st,st),Ue=st)},setLocked:function(st){Y=st},setClear:function(st,Xe,Rt,Wt,ca){ca===!0&&(st*=Wt,Xe*=Wt,Rt*=Wt),Se.set(st,Xe,Rt,Wt),$e.equals(Se)===!1&&(e.clearColor(st,Xe,Rt,Wt),$e.copy(Se))},reset:function(){Y=!1,Ue=null,$e.set(-1,0,0,0)}}}function r(){let Y=!1,Se=!1,Ue=null,$e=null,st=null;return{setReversed:function(Xe){if(Se!==Xe){let Rt=t.get("EXT_clip_control");Se?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let Wt=st;st=null,this.setClear(Wt)}Se=Xe},getReversed:function(){return Se},setTest:function(Xe){Xe?re(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(Xe){Ue!==Xe&&!Y&&(e.depthMask(Xe),Ue=Xe)},setFunc:function(Xe){if(Se&&(Xe=gx[Xe]),$e!==Xe){switch(Xe){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$e=Xe}},setLocked:function(Xe){Y=Xe},setClear:function(Xe){st!==Xe&&(Se&&(Xe=1-Xe),e.clearDepth(Xe),st=Xe)},reset:function(){Y=!1,Ue=null,$e=null,st=null,Se=!1}}}function i(){let Y=!1,Se=null,Ue=null,$e=null,st=null,Xe=null,Rt=null,Wt=null,ca=null;return{setTest:function(Ct){Y||(Ct?re(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(Ct){Se!==Ct&&!Y&&(e.stencilMask(Ct),Se=Ct)},setFunc:function(Ct,Pr,mr){(Ue!==Ct||$e!==Pr||st!==mr)&&(e.stencilFunc(Ct,Pr,mr),Ue=Ct,$e=Pr,st=mr)},setOp:function(Ct,Pr,mr){(Xe!==Ct||Rt!==Pr||Wt!==mr)&&(e.stencilOp(Ct,Pr,mr),Xe=Ct,Rt=Pr,Wt=mr)},setLocked:function(Ct){Y=Ct},setClear:function(Ct){ca!==Ct&&(e.clearStencil(Ct),ca=Ct)},reset:function(){Y=!1,Se=null,Ue=null,$e=null,st=null,Xe=null,Rt=null,Wt=null,ca=null}}}let n=new a,o=new r,s=new i,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,f=[],m=null,x=!1,v=null,p=null,y=null,g=null,_=null,S=null,b=null,T=new Le(0,0,0),A=0,w=!1,E=null,C=null,R=null,I=null,z=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")===-1?q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=G>=2):(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=G>=1);let te=null,ne={},ce=e.getParameter(e.SCISSOR_BOX),be=e.getParameter(e.VIEWPORT),Z=new Ft().fromArray(ce),V=new Ft().fromArray(be);function K(Y,Se,Ue,$e){let st=new Uint8Array(4),Xe=e.createTexture();e.bindTexture(Y,Xe),e.texParameteri(Y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(Y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Rt=0;Rt<Ue;Rt++)Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?e.texImage3D(Se,0,e.RGBA,1,1,$e,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(Se+Rt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return Xe}let ie={};ie[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),s.setClear(0),re(e.DEPTH_TEST),o.setFunc(3),$(!1),F(1),re(e.CULL_FACE),O(0);function re(Y){c[Y]!==!0&&(e.enable(Y),c[Y]=!0)}function de(Y){c[Y]!==!1&&(e.disable(Y),c[Y]=!1)}function Ee(Y,Se){return d[Y]!==Se&&(e.bindFramebuffer(Y,Se),d[Y]=Se,Y===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Se),Y===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Se),!0)}function Me(Y,Se){let Ue=f,$e=!1;if(Y){Ue=u.get(Se),Ue===void 0&&(Ue=[],u.set(Se,Ue));let st=Y.textures;if(Ue.length!==st.length||Ue[0]!==e.COLOR_ATTACHMENT0){for(let Xe=0,Rt=st.length;Xe<Rt;Xe++)Ue[Xe]=e.COLOR_ATTACHMENT0+Xe;Ue.length=st.length,$e=!0}}else Ue[0]!==e.BACK&&(Ue[0]=e.BACK,$e=!0);$e&&e.drawBuffers(Ue)}function ae(Y){return m!==Y&&(e.useProgram(Y),m=Y,!0)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let M={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function O(Y,Se,Ue,$e,st,Xe,Rt,Wt,ca,Ct){if(Y===0)x===!0&&(de(e.BLEND),x=!1);else if(x===!1&&(re(e.BLEND),x=!0),Y!==5){if(Y!==v||Ct!==w){if((p!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),p=100,_=100),Ct)switch(Y){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y)}else switch(Y){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y)}y=null,g=null,S=null,b=null,T.set(0,0,0),A=0,v=Y,w=Ct}}else st||=Se,Xe||=Ue,Rt||=$e,(Se!==p||st!==_)&&(e.blendEquationSeparate(P[Se],P[st]),p=Se,_=st),(Ue!==y||$e!==g||Xe!==S||Rt!==b)&&(e.blendFuncSeparate(M[Ue],M[$e],M[Xe],M[Rt]),y=Ue,g=$e,S=Xe,b=Rt),(Wt.equals(T)===!1||ca!==A)&&(e.blendColor(Wt.r,Wt.g,Wt.b,ca),T.copy(Wt),A=ca),v=Y,w=!1}function B(Y,Se){Y.side===2?de(e.CULL_FACE):re(e.CULL_FACE);let Ue=Y.side===1;Se&&(Ue=!Ue),$(Ue),Y.blending===1&&Y.transparent===!1?O(0):O(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),n.setMask(Y.colorWrite);let $e=Y.stencilWrite;s.setTest($e),$e&&(s.setMask(Y.stencilWriteMask),s.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),s.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),J(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function $(Y){E!==Y&&(Y?e.frontFace(e.CW):e.frontFace(e.CCW),E=Y)}function F(Y){Y===0?de(e.CULL_FACE):(re(e.CULL_FACE),Y!==C&&(Y===1?e.cullFace(e.BACK):Y===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),C=Y}function he(Y){Y!==R&&(k&&e.lineWidth(Y),R=Y)}function J(Y,Se,Ue){Y?(re(e.POLYGON_OFFSET_FILL),(I!==Se||z!==Ue)&&(e.polygonOffset(Se,Ue),I=Se,z=Ue)):de(e.POLYGON_OFFSET_FILL)}function H(Y){Y?re(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function ge(Y){Y===void 0&&(Y=e.TEXTURE0+U-1),te!==Y&&(e.activeTexture(Y),te=Y)}function se(Y,Se,Ue){Ue===void 0&&(Ue=te===null?e.TEXTURE0+U-1:te);let $e=ne[Ue];$e===void 0&&($e={type:void 0,texture:void 0},ne[Ue]=$e),($e.type!==Y||$e.texture!==Se)&&(te!==Ue&&(e.activeTexture(Ue),te=Ue),e.bindTexture(Y,Se||ie[Y]),$e.type=Y,$e.texture=Se)}function ve(){let Y=ne[te];Y!==void 0&&Y.type!==void 0&&(e.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Ve(){try{e.compressedTexImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ie(){try{e.compressedTexImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{e.texSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{e.texSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qe(){try{e.texStorage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{e.texStorage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{e.texImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{e.texImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(Y){Z.equals(Y)===!1&&(e.scissor(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function ke(Y){V.equals(Y)===!1&&(e.viewport(Y.x,Y.y,Y.z,Y.w),V.copy(Y))}function pa(Y,Se){let Ue=h.get(Se);Ue===void 0&&(Ue=new WeakMap,h.set(Se,Ue));let $e=Ue.get(Y);$e===void 0&&($e=e.getUniformBlockIndex(Se,Y.name),Ue.set(Y,$e))}function Xa(Y,Se){let Ue=h.get(Se).get(Y);l.get(Se)!==Ue&&(e.uniformBlockBinding(Se,Ue,Y.__bindingPointIndex),l.set(Se,Ue))}function Cr(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},te=null,ne={},d={},u=new WeakMap,f=[],m=null,x=!1,v=null,p=null,y=null,g=null,_=null,S=null,b=null,T=new Le(0,0,0),A=0,w=!1,E=null,C=null,R=null,I=null,z=null,Z.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),n.reset(),o.reset(),s.reset()}return{buffers:{color:n,depth:o,stencil:s},enable:re,disable:de,bindFramebuffer:Ee,drawBuffers:Me,useProgram:ae,setBlending:O,setMaterial:B,setFlipSided:$,setCullFace:F,setLineWidth:he,setPolygonOffset:J,setScissorTest:H,activeTexture:ge,bindTexture:se,unbindTexture:ve,compressedTexImage2D:Ve,compressedTexImage3D:Ie,texImage2D:we,texImage3D:Ae,updateUBOMapping:pa,uniformBlockBinding:Xa,texStorage2D:Qe,texStorage3D:xt,texSubImage2D:ye,texSubImage3D:et,compressedTexSubImage2D:at,compressedTexSubImage3D:At,scissor:ot,viewport:ke,reset:Cr}}function xx(e,t,a,r,i,n,o){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,M){return f?new OffscreenCanvas(P,M):ps("canvas")}function x(P,M,O){let B=1,$=ae(P);if(($.width>O||$.height>O)&&(B=O/Math.max($.width,$.height)),B<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let F=Math.floor(B*$.width),he=Math.floor(B*$.height);d===void 0&&(d=m(F,he));let J=M?m(F,he):d;return J.width=F,J.height=he,J.getContext("2d").drawImage(P,0,0,F,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+F+"x"+he+")."),J}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P}return P}function v(P){return P.generateMipmaps}function p(P){e.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(P,M,O,B,$=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let F=M;if(M===e.RED&&(O===e.FLOAT&&(F=e.R32F),O===e.HALF_FLOAT&&(F=e.R16F),O===e.UNSIGNED_BYTE&&(F=e.R8)),M===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(F=e.R8UI),O===e.UNSIGNED_SHORT&&(F=e.R16UI),O===e.UNSIGNED_INT&&(F=e.R32UI),O===e.BYTE&&(F=e.R8I),O===e.SHORT&&(F=e.R16I),O===e.INT&&(F=e.R32I)),M===e.RG&&(O===e.FLOAT&&(F=e.RG32F),O===e.HALF_FLOAT&&(F=e.RG16F),O===e.UNSIGNED_BYTE&&(F=e.RG8)),M===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(F=e.RG8UI),O===e.UNSIGNED_SHORT&&(F=e.RG16UI),O===e.UNSIGNED_INT&&(F=e.RG32UI),O===e.BYTE&&(F=e.RG8I),O===e.SHORT&&(F=e.RG16I),O===e.INT&&(F=e.RG32I)),M===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(F=e.RGB8UI),O===e.UNSIGNED_SHORT&&(F=e.RGB16UI),O===e.UNSIGNED_INT&&(F=e.RGB32UI),O===e.BYTE&&(F=e.RGB8I),O===e.SHORT&&(F=e.RGB16I),O===e.INT&&(F=e.RGB32I)),M===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),O===e.UNSIGNED_INT&&(F=e.RGBA32UI),O===e.BYTE&&(F=e.RGBA8I),O===e.SHORT&&(F=e.RGBA16I),O===e.INT&&(F=e.RGBA32I)),M===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),M===e.RGBA){let he=$?us:Mt.getTransfer(B);O===e.FLOAT&&(F=e.RGBA32F),O===e.HALF_FLOAT&&(F=e.RGBA16F),O===e.UNSIGNED_BYTE&&(F=he==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function _(P,M){let O;return P?M===null||M===1014||M===1020?O=e.DEPTH24_STENCIL8:M===1015?O=e.DEPTH32F_STENCIL8:M===1012&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?O=e.DEPTH_COMPONENT24:M===1015?O=e.DEPTH_COMPONENT32F:M===1012&&(O=e.DEPTH_COMPONENT16),O}function S(P,M){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function b(P){let M=P.target;M.removeEventListener("dispose",b),A(M),M.isVideoTexture&&c.delete(M)}function T(P){let M=P.target;M.removeEventListener("dispose",T),E(M)}function A(P){let M=r.get(P);if(M.__webglInit===void 0)return;let O=P.source,B=u.get(O);if(B){let $=B[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(P),Object.keys(B).length===0&&u.delete(O)}r.remove(P)}function w(P){let M=r.get(P);e.deleteTexture(M.__webglTexture);let O=P.source,B=u.get(O);delete B[M.__cacheKey],o.memory.textures--}function E(P){let M=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(M.__webglFramebuffer[B]))for(let $=0;$<M.__webglFramebuffer[B].length;$++)e.deleteFramebuffer(M.__webglFramebuffer[B][$]);else e.deleteFramebuffer(M.__webglFramebuffer[B]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[B])}else{if(Array.isArray(M.__webglFramebuffer))for(let B=0;B<M.__webglFramebuffer.length;B++)e.deleteFramebuffer(M.__webglFramebuffer[B]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let B=0;B<M.__webglColorRenderbuffer.length;B++)M.__webglColorRenderbuffer[B]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[B]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=P.textures;for(let B=0,$=O.length;B<$;B++){let F=r.get(O[B]);F.__webglTexture&&(e.deleteTexture(F.__webglTexture),o.memory.textures--),r.remove(O[B])}r.remove(P)}let C=0;function R(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function I(P,M){let O=r.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){let B=P.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(O,P,M);return}}a.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+M)}let z={[cn]:e.REPEAT,[Ai]:e.CLAMP_TO_EDGE,[a0]:e.MIRRORED_REPEAT},U={[Ya]:e.NEAREST,[wm]:e.NEAREST_MIPMAP_NEAREST,[Sm]:e.NEAREST_MIPMAP_LINEAR,[Ua]:e.LINEAR,[Tm]:e.LINEAR_MIPMAP_NEAREST,[so]:e.LINEAR_MIPMAP_LINEAR},k={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function G(P,M){if(M.type===1015&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,z[M.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,z[M.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,z[M.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,U[M.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,U[M.minFilter]),M.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,k[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function q(P,M){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",b));let B=M.source,$=u.get(B);$===void 0&&($={},u.set(B,$));let F=R(M);if(F!==P.__cacheKey){$[F]===void 0&&($[F]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[F].usedTimes++;let he=$[P.__cacheKey];he!==void 0&&($[P.__cacheKey].usedTimes--,he.usedTimes===0&&w(M)),P.__cacheKey=F,P.__webglTexture=$[F].texture}return O}function te(P,M,O){let B=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(B=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(B=e.TEXTURE_3D);let $=q(P,M),F=M.source;a.bindTexture(B,P.__webglTexture,e.TEXTURE0+O);let he=r.get(F);if(F.version!==he.__version||$===!0){a.activeTexture(e.TEXTURE0+O);let J=Mt.getPrimaries(Mt.workingColorSpace),H=M.colorSpace===""?null:Mt.getPrimaries(M.colorSpace),ge=M.colorSpace===""||J===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let se=x(M.image,!1,i.maxTextureSize);se=Me(M,se);let ve=n.convert(M.format,M.colorSpace),Ve=n.convert(M.type),Ie=g(M.internalFormat,ve,Ve,M.colorSpace,M.isVideoTexture);G(B,M);let ye,et=M.mipmaps,at=M.isVideoTexture!==!0,At=he.__version===void 0||$===!0,Qe=F.dataReady,xt=S(M,se);if(M.isDepthTexture)Ie=_(M.format===Uc,M.type),At&&(at?a.texStorage2D(e.TEXTURE_2D,1,Ie,se.width,se.height):a.texImage2D(e.TEXTURE_2D,0,Ie,se.width,se.height,0,ve,Ve,null));else if(M.isDataTexture)if(et.length>0){at&&At&&a.texStorage2D(e.TEXTURE_2D,xt,Ie,et[0].width,et[0].height);for(let we=0,Ae=et.length;we<Ae;we++)ye=et[we],at?Qe&&a.texSubImage2D(e.TEXTURE_2D,we,0,0,ye.width,ye.height,ve,Ve,ye.data):a.texImage2D(e.TEXTURE_2D,we,Ie,ye.width,ye.height,0,ve,Ve,ye.data);M.generateMipmaps=!1}else at?(At&&a.texStorage2D(e.TEXTURE_2D,xt,Ie,se.width,se.height),Qe&&a.texSubImage2D(e.TEXTURE_2D,0,0,0,se.width,se.height,ve,Ve,se.data)):a.texImage2D(e.TEXTURE_2D,0,Ie,se.width,se.height,0,ve,Ve,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&At&&a.texStorage3D(e.TEXTURE_2D_ARRAY,xt,Ie,et[0].width,et[0].height,se.depth);for(let we=0,Ae=et.length;we<Ae;we++)if(ye=et[we],M.format!==1023)if(ve!==null)if(at){if(Qe)if(M.layerUpdates.size>0){let ot=Wd(ye.width,ye.height,M.format,M.type);for(let ke of M.layerUpdates){let pa=ye.data.subarray(ke*ot/ye.data.BYTES_PER_ELEMENT,(ke+1)*ot/ye.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,ke,ye.width,ye.height,1,ve,pa)}M.clearLayerUpdates()}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,ye.width,ye.height,se.depth,ve,ye.data)}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,we,Ie,ye.width,ye.height,se.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Qe&&a.texSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,ye.width,ye.height,se.depth,ve,Ve,ye.data):a.texImage3D(e.TEXTURE_2D_ARRAY,we,Ie,ye.width,ye.height,se.depth,0,ve,Ve,ye.data)}else{at&&At&&a.texStorage2D(e.TEXTURE_2D,xt,Ie,et[0].width,et[0].height);for(let we=0,Ae=et.length;we<Ae;we++)ye=et[we],M.format===1023?at?Qe&&a.texSubImage2D(e.TEXTURE_2D,we,0,0,ye.width,ye.height,ve,Ve,ye.data):a.texImage2D(e.TEXTURE_2D,we,Ie,ye.width,ye.height,0,ve,Ve,ye.data):ve===null?console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Qe&&a.compressedTexSubImage2D(e.TEXTURE_2D,we,0,0,ye.width,ye.height,ve,ye.data):a.compressedTexImage2D(e.TEXTURE_2D,we,Ie,ye.width,ye.height,0,ye.data)}else if(M.isDataArrayTexture)if(at){if(At&&a.texStorage3D(e.TEXTURE_2D_ARRAY,xt,Ie,se.width,se.height,se.depth),Qe)if(M.layerUpdates.size>0){let we=Wd(se.width,se.height,M.format,M.type);for(let Ae of M.layerUpdates){let ot=se.data.subarray(Ae*we/se.data.BYTES_PER_ELEMENT,(Ae+1)*we/se.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ae,se.width,se.height,1,ve,Ve,ot)}M.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Ve,se.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,ve,Ve,se.data);else if(M.isData3DTexture)at?(At&&a.texStorage3D(e.TEXTURE_3D,xt,Ie,se.width,se.height,se.depth),Qe&&a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Ve,se.data)):a.texImage3D(e.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,ve,Ve,se.data);else if(M.isFramebufferTexture){if(At)if(at)a.texStorage2D(e.TEXTURE_2D,xt,Ie,se.width,se.height);else{let we=se.width,Ae=se.height;for(let ot=0;ot<xt;ot++)a.texImage2D(e.TEXTURE_2D,ot,Ie,we,Ae,0,ve,Ve,null),we>>=1,Ae>>=1}}else if(et.length>0){if(at&&At){let we=ae(et[0]);a.texStorage2D(e.TEXTURE_2D,xt,Ie,we.width,we.height)}for(let we=0,Ae=et.length;we<Ae;we++)ye=et[we],at?Qe&&a.texSubImage2D(e.TEXTURE_2D,we,0,0,ve,Ve,ye):a.texImage2D(e.TEXTURE_2D,we,Ie,ve,Ve,ye);M.generateMipmaps=!1}else if(at){if(At){let we=ae(se);a.texStorage2D(e.TEXTURE_2D,xt,Ie,we.width,we.height)}Qe&&a.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,Ve,se)}else a.texImage2D(e.TEXTURE_2D,0,Ie,ve,Ve,se);v(M)&&p(B),he.__version=F.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ne(P,M,O){if(M.image.length!==6)return;let B=q(P,M),$=M.source;a.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+O);let F=r.get($);if($.version!==F.__version||B===!0){a.activeTexture(e.TEXTURE0+O);let he=Mt.getPrimaries(Mt.workingColorSpace),J=M.colorSpace===""?null:Mt.getPrimaries(M.colorSpace),H=M.colorSpace===""||he===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let Ae=0;Ae<6;Ae++)!ge&&!se?ve[Ae]=x(M.image[Ae],!0,i.maxCubemapSize):ve[Ae]=se?M.image[Ae].image:M.image[Ae],ve[Ae]=Me(M,ve[Ae]);let Ve=ve[0],Ie=n.convert(M.format,M.colorSpace),ye=n.convert(M.type),et=g(M.internalFormat,Ie,ye,M.colorSpace),at=M.isVideoTexture!==!0,At=F.__version===void 0||B===!0,Qe=$.dataReady,xt=S(M,Ve);G(e.TEXTURE_CUBE_MAP,M);let we;if(ge){at&&At&&a.texStorage2D(e.TEXTURE_CUBE_MAP,xt,et,Ve.width,Ve.height);for(let Ae=0;Ae<6;Ae++){we=ve[Ae].mipmaps;for(let ot=0;ot<we.length;ot++){let ke=we[ot];M.format===1023?at?Qe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,ke.width,ke.height,Ie,ye,ke.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,et,ke.width,ke.height,0,Ie,ye,ke.data):Ie===null?console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?Qe&&a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,ke.width,ke.height,Ie,ke.data):a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,et,ke.width,ke.height,0,ke.data)}}}else{if(we=M.mipmaps,at&&At){we.length>0&&xt++;let Ae=ae(ve[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,xt,et,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(se){at?Qe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve[Ae].width,ve[Ae].height,Ie,ye,ve[Ae].data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,et,ve[Ae].width,ve[Ae].height,0,Ie,ye,ve[Ae].data);for(let ot=0;ot<we.length;ot++){let ke=we[ot].image[Ae].image;at?Qe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,ke.width,ke.height,Ie,ye,ke.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,et,ke.width,ke.height,0,Ie,ye,ke.data)}}else{at?Qe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ie,ye,ve[Ae]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,et,Ie,ye,ve[Ae]);for(let ot=0;ot<we.length;ot++){let ke=we[ot];at?Qe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,Ie,ye,ke.image[Ae]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,et,Ie,ye,ke.image[Ae])}}}v(M)&&p(e.TEXTURE_CUBE_MAP),F.__version=$.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ce(P,M,O,B,$,F){let he=n.convert(O.format,O.colorSpace),J=n.convert(O.type),H=g(O.internalFormat,he,J,O.colorSpace),ge=r.get(M),se=r.get(O);if(se.__renderTarget=M,!ge.__hasExternalTextures){let ve=Math.max(1,M.width>>F),Ve=Math.max(1,M.height>>F);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?a.texImage3D($,F,H,ve,Ve,M.depth,0,he,J,null):a.texImage2D($,F,H,ve,Ve,0,he,J,null)}a.bindFramebuffer(e.FRAMEBUFFER,P),de(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,B,$,se.__webglTexture,0,re(M)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,B,$,se.__webglTexture,F),a.bindFramebuffer(e.FRAMEBUFFER,null)}function be(P,M,O){if(e.bindRenderbuffer(e.RENDERBUFFER,P),M.depthBuffer){let B=M.depthTexture,$=B&&B.isDepthTexture?B.type:null,F=_(M.stencilBuffer,$),he=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=re(M);de(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,J,F,M.width,M.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,J,F,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,F,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,P)}else{let B=M.textures;for(let $=0;$<B.length;$++){let F=B[$],he=n.convert(F.format,F.colorSpace),J=n.convert(F.type),H=g(F.internalFormat,he,J,F.colorSpace),ge=re(M);O&&de(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,H,M.width,M.height):de(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,H,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,H,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Z(P,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(e.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=r.get(M.depthTexture);O.__renderTarget=M,O.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);let B=O.__webglTexture,$=re(M);if(M.depthTexture.format===1026)de(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,B,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,B,0);else if(M.depthTexture.format===1027)de(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,B,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,B,0);else throw Error("Unknown depthTexture format")}function V(P){let M=r.get(P),O=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let B=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),B){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,B.removeEventListener("dispose",$)};B.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=B}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");Z(M.__webglFramebuffer,P)}else if(O){M.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(a.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[B]),M.__webglDepthbuffer[B]===void 0)M.__webglDepthbuffer[B]=e.createRenderbuffer(),be(M.__webglDepthbuffer[B],P,!1);else{let $=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=M.__webglDepthbuffer[B];e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,F)}}else if(a.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),be(M.__webglDepthbuffer,P,!1);else{let B=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,B,e.RENDERBUFFER,$)}a.bindFramebuffer(e.FRAMEBUFFER,null)}let K=[],ie=[];function re(P){return Math.min(i.maxSamples,P.samples)}function de(P){let M=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(P){let M=o.render.frame;c.get(P)!==M&&(c.set(P,M),P.update())}function Me(P,M){let O=P.colorSpace,B=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!=="srgb-linear"&&O!==""&&(Mt.getTransfer(O)==="srgb"?(B!==1023||$!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=function(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P},this.resetTextureUnits=function(){C=0},this.setTexture2D=I,this.setTexture2DArray=function(P,M){let O=r.get(P);P.version>0&&O.__version!==P.version?te(O,P,M):a.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+M)},this.setTexture3D=function(P,M){let O=r.get(P);P.version>0&&O.__version!==P.version?te(O,P,M):a.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+M)},this.setTextureCube=function(P,M){let O=r.get(P);P.version>0&&O.__version!==P.version?ne(O,P,M):a.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+M)},this.rebindTextures=function(P,M,O){let B=r.get(P);M!==void 0&&ce(B.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&V(P)},this.setupRenderTarget=function(P){let M=P.texture,O=r.get(P),B=r.get(M);P.addEventListener("dispose",T);let $=P.textures,F=P.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(B.__webglTexture===void 0&&(B.__webglTexture=e.createTexture()),B.__version=M.version,o.memory.textures++),F){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let H=0;H<M.mipmaps.length;H++)O.__webglFramebuffer[J][H]=e.createFramebuffer()}else O.__webglFramebuffer[J]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)O.__webglFramebuffer[J]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(he)for(let J=0,H=$.length;J<H;J++){let ge=r.get($[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),o.memory.textures++)}if(P.samples>0&&de(P)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let H=$[J];O.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ge=n.convert(H.format,H.colorSpace),se=n.convert(H.type),ve=g(H.internalFormat,ge,se,H.colorSpace,P.isXRRenderTarget===!0),Ve=re(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ve,ve,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,O.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),be(O.__webglDepthRenderbuffer,P,!0)),a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(F){a.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture),G(e.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ce(O.__webglFramebuffer[J][H],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,H);else ce(O.__webglFramebuffer[J],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(M)&&p(e.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(he){for(let J=0,H=$.length;J<H;J++){let ge=$[J],se=r.get(ge);a.bindTexture(e.TEXTURE_2D,se.__webglTexture),G(e.TEXTURE_2D,ge),ce(O.__webglFramebuffer,P,ge,e.COLOR_ATTACHMENT0+J,e.TEXTURE_2D,0),v(ge)&&p(e.TEXTURE_2D)}a.unbindTexture()}else{let J=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(J,B.__webglTexture),G(J,M),M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ce(O.__webglFramebuffer[H],P,M,e.COLOR_ATTACHMENT0,J,H);else ce(O.__webglFramebuffer,P,M,e.COLOR_ATTACHMENT0,J,0);v(M)&&p(J),a.unbindTexture()}P.depthBuffer&&V(P)},this.updateRenderTargetMipmap=function(P){let M=P.textures;for(let O=0,B=M.length;O<B;O++){let $=M[O];if(v($)){let F=y(P),he=r.get($).__webglTexture;a.bindTexture(F,he),p(F),a.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(de(P)===!1){let M=P.textures,O=P.width,B=P.height,$=e.COLOR_BUFFER_BIT,F=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=r.get(P),J=M.length>1;if(J)for(let H=0;H<M.length;H++)a.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.TEXTURE_2D,null,0);a.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let H=0;H<M.length;H++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[H]);let ge=r.get(M[H]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ge,0)}e.blitFramebuffer(0,0,O,B,0,0,O,B,$,e.NEAREST),l===!0&&(K.length=0,ie.length=0,K.push(e.COLOR_ATTACHMENT0+H),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(F),ie.push(F),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ie)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,K))}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let H=0;H<M.length;H++){a.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,he.__webglColorRenderbuffer[H]);let ge=r.get(M[H]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.TEXTURE_2D,ge,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let M=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=de}function yx(e,t){function a(r,i=""){let n,o=Mt.getTransfer(i);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1024)return e.LUMINANCE;if(r===1025)return e.LUMINANCE_ALPHA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(o==="srgb")if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===33776)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===33776)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===35840)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===36196||r===37492)return o==="srgb"?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===37496)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===37808)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===36492)return o==="srgb"?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===36492)return n.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:a}}var _x={type:"move"},Z0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let r=null,i=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let u of e.hand.values()){let f=t.getJointPose(u,a),m=this._getHandJoint(l,u);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position);l.inputState.pinching&&d>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,a),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new tt;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}},bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,wx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,a){if(this.texture===null){let r=new $a,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!==a.depthNear||t.depthFar!==a.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,a=new ia({vertexShader:bx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new _r(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sx=class extends dn{constructor(e,t){super();let a=this,r=null,i=1,n=null,o="local-floor",s=1,l=null,h=null,c=null,d=null,u=null,f=null,m=new wx,x=t.getContextAttributes(),v=null,p=null,y=[],g=[],_=new le,S=null,b=new Sa;b.viewport=new Ft;let T=new Sa;T.viewport=new Ft;let A=[b,T],w=new pv,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let V=y[Z];return V===void 0&&(V=new Z0,y[Z]=V),V.getTargetRaySpace()},this.getControllerGrip=function(Z){let V=y[Z];return V===void 0&&(V=new Z0,y[Z]=V),V.getGripSpace()},this.getHand=function(Z){let V=y[Z];return V===void 0&&(V=new Z0,y[Z]=V),V.getHandSpace()};function R(Z){let V=g.indexOf(Z.inputSource);if(V===-1)return;let K=y[V];K!==void 0&&(K.update(Z.inputSource,Z.frame,l||n),K.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",z);for(let Z=0;Z<y.length;Z++){let V=g[Z];V!==null&&(g[Z]=null,y[Z].disconnect(V))}E=null,C=null,m.reset(),e.setRenderTarget(v),u=null,d=null,c=null,r=null,p=null,be.stop(),a.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){i=Z,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d===null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",I),r.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let V=null,K=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=x.stencil?Uc:zc,K=x.stencil?Ic:ls);let re={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:i};c=new XRWebGLBinding(r,t),d=c.createProjectionLayer(re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Na(d.textureWidth,d.textureHeight,{format:ho,type:lo,depthTexture:new P0(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let V={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new Na(u.framebufferWidth,u.framebufferHeight,{format:ho,type:lo,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}p.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),be.setContext(r),be.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let V=0;V<Z.removed.length;V++){let K=Z.removed[V],ie=g.indexOf(K);ie>=0&&(g[ie]=null,y[ie].disconnect(K))}for(let V=0;V<Z.added.length;V++){let K=Z.added[V],ie=g.indexOf(K);if(ie===-1){for(let de=0;de<y.length;de++)if(de>=g.length){g.push(K),ie=de;break}else if(g[de]===null){g[de]=K,ie=de;break}if(ie===-1)break}let re=y[ie];re&&re.connect(K)}}let U=new D,k=new D;function G(Z,V,K){U.setFromMatrixPosition(V.matrixWorld),k.setFromMatrixPosition(K.matrixWorld);let ie=U.distanceTo(k),re=V.projectionMatrix.elements,de=K.projectionMatrix.elements,Ee=re[14]/(re[10]-1),Me=re[14]/(re[10]+1),ae=(re[9]+1)/re[5],P=(re[9]-1)/re[5],M=(re[8]-1)/re[0],O=(de[8]+1)/de[0],B=Ee*M,$=Ee*O,F=ie/(-M+O),he=F*-M;if(V.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(he),Z.translateZ(F),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),re[10]===-1)Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let J=Ee+F,H=Me+F,ge=B-he,se=$+(ie-he),ve=ae*Me/H*J,Ve=P*Me/H*J;Z.projectionMatrix.makePerspective(ge,se,ve,Ve,J,H),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,V){V===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(V.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let V=Z.near,K=Z.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(K=m.depthFar)),w.near=T.near=b.near=V,w.far=T.far=b.far=K,(E!==w.near||C!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,C=w.far),b.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,w.layers.mask=b.layers.mask|T.layers.mask;let ie=Z.parent,re=w.cameras;q(w,ie);for(let de=0;de<re.length;de++)q(re[de],ie);re.length===2?G(w,b,T):w.projectionMatrix.copy(b.projectionMatrix),te(Z,w,ie)};function te(Z,V,K){K===null?Z.matrix.copy(V.matrixWorld):(Z.matrix.copy(K.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(V.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=po*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||u!==null)return s},this.setFoveation=function(Z){s=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)};let ne=null;function ce(Z,V){if(h=V.getViewerPose(l||n),f=V,h!==null){let K=h.views;u!==null&&(e.setRenderTargetFramebuffer(p,u.framebuffer),e.setRenderTarget(p));let ie=!1;K.length!==w.cameras.length&&(w.cameras.length=0,ie=!0);for(let de=0;de<K.length;de++){let Ee=K[de],Me=null;if(u!==null)Me=u.getViewport(Ee);else{let P=c.getViewSubImage(d,Ee);Me=P.viewport,de===0&&(e.setRenderTargetTextures(p,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(p))}let ae=A[de];ae===void 0&&(ae=new Sa,ae.layers.enable(de),ae.viewport=new Ft,A[de]=ae),ae.matrix.fromArray(Ee.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ee.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Me.x,Me.y,Me.width,Me.height),de===0&&(w.matrix.copy(ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ie===!0&&w.cameras.push(ae)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")){let de=c.getDepthInformation(K[0]);de&&de.isValid&&de.texture&&m.init(e,de,r.renderState)}}for(let K=0;K<y.length;K++){let ie=g[K],re=y[K];ie!==null&&re!==void 0&&re.update(ie,V,l||n)}ne&&ne(Z,V),V.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:V}),f=null}let be=new Xd;be.setAnimationLoop(ce),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},Oi=new lr,Tx=new it;function Ex(e,t){function a(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function r(v,p){p.color.getRGB(v.fogColor.value,ld(e)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function i(v,p,y,g,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(v,p):p.isMeshToonMaterial?(n(v,p),d(v,p)):p.isMeshPhongMaterial?(n(v,p),c(v,p)):p.isMeshStandardMaterial?(n(v,p),u(v,p),p.isMeshPhysicalMaterial&&f(v,p,_)):p.isMeshMatcapMaterial?(n(v,p),m(v,p)):p.isMeshDepthMaterial?n(v,p):p.isMeshDistanceMaterial?(n(v,p),x(v,p)):p.isMeshNormalMaterial?n(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&s(v,p)):p.isPointsMaterial?l(v,p,y,g):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,a(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,a(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,a(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===1&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,a(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===1&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,a(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,a(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,a(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let y=t.get(p),g=y.envMap,_=y.envMapRotation;g&&(v.envMap.value=g,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),v.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(Oi)),v.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,a(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,a(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,a(p.map,v.mapTransform))}function s(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,y,g){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=g*.5,p.map&&(v.map.value=p.map,a(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,a(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,a(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,a(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,a(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,a(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,y){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,a(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,a(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,a(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,a(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,a(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,a(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,a(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,a(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,a(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,a(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,a(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,a(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function x(v,p){let y=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ax(e,t,a,r){let i={},n={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){let _=g.program;r.uniformBlockBinding(y,_)}function h(y,g){let _=i[y.id];_===void 0&&(m(y),_=c(y),i[y.id]=_,y.addEventListener("dispose",v));let S=g.program;r.updateUBOMapping(y,S);let b=t.render.frame;n[y.id]!==b&&(u(y),n[y.id]=b)}function c(y){let g=d();y.__bindingPointIndex=g;let _=e.createBuffer(),S=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,S,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,g,_),_}function d(){for(let y=0;y<s;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let g=i[y.id],_=y.uniforms,S=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,g);for(let b=0,T=_.length;b<T;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,E=A.length;w<E;w++){let C=A[w];if(f(C,b,w,S)===!0){let R=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],z=0;for(let U=0;U<I.length;U++){let k=I[U],G=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,R+z,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,z),z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(y,g,_,S){let b=y.value,T=g+"_"+_;if(S[T]===void 0)return S[T]=typeof b=="number"||typeof b=="boolean"?b:b.clone(),!0;{let A=S[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(y){let g=y.uniforms,_=0;for(let b=0,T=g.length;b<T;b++){let A=Array.isArray(g[b])?g[b]:[g[b]];for(let w=0,E=A.length;w<E;w++){let C=A[w],R=Array.isArray(C.value)?C.value:[C.value];for(let I=0,z=R.length;I<z;I++){let U=x(R[I]),k=_%16,G=k%U.boundary,q=k+G;_+=G,q!==0&&16-q<U.storage&&(_+=16-q),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=U.storage}}}let S=_%16;return S>0&&(_+=16-S),y.__size=_,y.__cache={},this}function x(y){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function v(y){let g=y.target;g.removeEventListener("dispose",v);let _=o.indexOf(g.__bindingPointIndex);o.splice(_,1),e.deleteBuffer(i[g.id]),delete i[g.id],delete n[g.id]}function p(){for(let y in i)e.deleteBuffer(i[y]);o=[],i={},n={}}return{bind:l,update:h,dispose:p}}var Rx=class{constructor(e={}){let{canvas:t=O1(),context:a=null,depth:r=!0,stencil:i=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=a.getContextAttributes().alpha}else u=n;let f=new Uint32Array(4),m=new Int32Array(4),x=null,v=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ba,this.toneMapping=0,this.toneMappingExposure=1;let g=this,_=!1,S=0,b=0,T=null,A=-1,w=null,E=new Ft,C=new Ft,R=null,I=new Le(0),z=0,U=t.width,k=t.height,G=1,q=null,te=null,ne=new Ft(0,0,U,k),ce=new Ft(0,0,U,k),be=!1,Z=new Ns,V=!1,K=!1;this.transmissionResolutionScale=1;let ie=new it,re=new it,de=new D,Ee=new Ft,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function P(){return T===null?G:1}let M=a;function O(L,W){return t.getContext(L,W)}try{let L={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",st,!1),M===null){let W="webgl2";if(M=O(W,L),M===null)throw O(W)?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let B,$,F,he,J,H,ge,se,ve,Ve,Ie,ye,et,at,At,Qe,xt,we,Ae,ot,ke,pa,Xa,Cr;function Y(){B=new Fv(M),B.init(),pa=new yx(M,B),$=new Lv(M,B,e,pa),F=new vx(M,B),$.reverseDepthBuffer&&d&&F.buffers.depth.setReversed(!0),he=new Bv(M),J=new ix,H=new xx(M,B,F,J,$,pa,he),ge=new Iv(g),se=new Nv(g),ve=new Ev(M),Xa=new Cv(M,ve),Ve=new Ov(M,ve,he,Xa),Ie=new Gv(M,Ve,ve,he),Ae=new Vv(M,$,H),Qe=new Dv(J),ye=new rx(g,ge,se,B,$,Xa,Qe),et=new Ex(g,J),at=new ox,At=new ux(B),we=new Rv(g,ge,se,F,Ie,u,s),xt=new mx(g,Ie,$),Cr=new Ax(M,he,$,F),ot=new Pv(M,B,he),ke=new kv(M,B,he),he.programs=ye.programs,g.capabilities=$,g.extensions=B,g.properties=J,g.renderLists=at,g.shadowMap=xt,g.state=F,g.info=he}Y();let Se=new Sx(g,M);this.xr=Se,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let L=B.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=B.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(U,k,!1))},this.getSize=function(L){return L.set(U,k)},this.setSize=function(L,W,Q=!0){Se.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(U=L,k=W,t.width=Math.floor(L*G),t.height=Math.floor(W*G),Q===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W))},this.getDrawingBufferSize=function(L){return L.set(U*G,k*G).floor()},this.setDrawingBufferSize=function(L,W,Q){U=L,k=W,G=Q,t.width=Math.floor(L*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(ne)},this.setViewport=function(L,W,Q,ee){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,W,Q,ee),F.viewport(E.copy(ne).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(ce)},this.setScissor=function(L,W,Q,ee){L.isVector4?ce.set(L.x,L.y,L.z,L.w):ce.set(L,W,Q,ee),F.scissor(C.copy(ce).multiplyScalar(G).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(L){F.setScissorTest(be=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){te=L},this.getClearColor=function(L){return L.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(L=!0,W=!0,Q=!0){let ee=0;if(L){let X=!1;if(T!==null){let ue=T.texture.format;X=ue===1033||ue===1031||ue===1029}if(X){let ue=T.texture.type,Re=ue===1009||ue===1014||ue===1012||ue===1020||ue===1017||ue===1018,Pe=we.getClearColor(),Oe=we.getClearAlpha(),Ze=Pe.r,qe=Pe.g,Ke=Pe.b;Re?(f[0]=Ze,f[1]=qe,f[2]=Ke,f[3]=Oe,M.clearBufferuiv(M.COLOR,0,f)):(m[0]=Ze,m[1]=qe,m[2]=Ke,m[3]=Oe,M.clearBufferiv(M.COLOR,0,m))}else ee|=M.COLOR_BUFFER_BIT}W&&(ee|=M.DEPTH_BUFFER_BIT),Q&&(ee|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",st,!1),we.dispose(),at.dispose(),At.dispose(),J.dispose(),ge.dispose(),se.dispose(),Ie.dispose(),Xa.dispose(),Cr.dispose(),ye.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",mr),Se.removeEventListener("sessionend",wc),Ti.stop()};function Ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let L=he.autoReset,W=xt.enabled,Q=xt.autoUpdate,ee=xt.needsUpdate,X=xt.type;Y(),he.autoReset=L,xt.enabled=W,xt.autoUpdate=Q,xt.needsUpdate=ee,xt.type=X}function st(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xe(L){let W=L.target;W.removeEventListener("dispose",Xe),Rt(W)}function Rt(L){Wt(L),J.remove(L)}function Wt(L){let W=J.get(L).programs;W!==void 0&&(W.forEach(function(Q){ye.releaseProgram(Q)}),L.isShaderMaterial&&ye.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Q,ee,X,ue){W===null&&(W=Me);let Re=X.isMesh&&X.matrixWorld.determinant()<0,Pe=pm(L,W,Q,ee,X);F.setMaterial(ee,Re);let Oe=Q.index,Ze=1;if(ee.wireframe===!0){if(Oe=Ve.getWireframeAttribute(Q),Oe===void 0)return;Ze=2}let qe=Q.drawRange,Ke=Q.attributes.position,bt=qe.start*Ze,Dt=(qe.start+qe.count)*Ze;ue!==null&&(bt=Math.max(bt,ue.start*Ze),Dt=Math.min(Dt,(ue.start+ue.count)*Ze)),Oe===null?Ke!=null&&(bt=Math.max(bt,0),Dt=Math.min(Dt,Ke.count)):(bt=Math.max(bt,0),Dt=Math.min(Dt,Oe.count));let $t=Dt-bt;if($t<0||$t===1/0)return;Xa.setup(X,ee,Pe,Q,Oe);let It,Ut=ot;if(Oe!==null&&(It=ve.get(Oe),Ut=ke,Ut.setIndex(It)),X.isMesh)ee.wireframe===!0?(F.setLineWidth(ee.wireframeLinewidth*P()),Ut.setMode(M.LINES)):Ut.setMode(M.TRIANGLES);else if(X.isLine){let Be=ee.linewidth;Be===void 0&&(Be=1),F.setLineWidth(Be*P()),X.isLineSegments?Ut.setMode(M.LINES):X.isLineLoop?Ut.setMode(M.LINE_LOOP):Ut.setMode(M.LINE_STRIP)}else X.isPoints?Ut.setMode(M.POINTS):X.isSprite&&Ut.setMode(M.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Be=X._multiDrawStarts,_a=X._multiDrawCounts,Ia=X._multiDrawCount,ir=Oe?ve.get(Oe).bytesPerElement:1,hn=J.get(ee).currentProgram.getUniforms();for(let za=0;za<Ia;za++)hn.setValue(M,"_gl_DrawID",za),Ut.render(Be[za]/ir,_a[za])}else if(X.isInstancedMesh)Ut.renderInstances(bt,$t,X.count);else if(Q.isInstancedBufferGeometry){let Be=Q._maxInstanceCount===void 0?1/0:Q._maxInstanceCount,_a=Math.min(Q.instanceCount,Be);Ut.renderInstances(bt,$t,_a)}else Ut.render(bt,$t)};function ca(L,W,Q){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,ss(L,W,Q),L.side=0,L.needsUpdate=!0,ss(L,W,Q),L.side=2):ss(L,W,Q)}this.compile=function(L,W,Q=null){Q===null&&(Q=L),v=At.get(Q),v.init(W),y.push(v),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),L!==Q&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();let ee=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let Re=0;Re<ue.length;Re++){let Pe=ue[Re];ca(Pe,Q,X),ee.add(Pe)}else ca(ue,Q,X),ee.add(ue)}),y.pop(),v=null,ee},this.compileAsync=function(L,W,Q=null){let ee=this.compile(L,W,Q);return new Promise(X=>{function ue(){ee.forEach(function(Re){J.get(Re).currentProgram.isReady()&&ee.delete(Re)}),ee.size===0?X(L):setTimeout(ue,10)}B.get("KHR_parallel_shader_compile")===null?setTimeout(ue,10):ue()})};let Ct=null;function Pr(L){Ct&&Ct(L)}function mr(){Ti.stop()}function wc(){Ti.start()}let Ti=new Xd;Ti.setAnimationLoop(Pr),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(L){Ct=L,Se.setAnimationLoop(L),L===null?Ti.stop():Ti.start()},Se.addEventListener("sessionstart",mr),Se.addEventListener("sessionend",wc),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(W),W=Se.getCamera()),L.isScene===!0&&L.onBeforeRender(g,L,W,T),v=At.get(L,y.length),v.init(W),y.push(v),re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(re),K=this.localClippingEnabled,V=Qe.init(this.clippingPlanes,K),x=at.get(L,p.length),x.init(),p.push(x),Se.enabled===!0&&Se.isPresenting===!0){let ue=g.xr.getDepthSensingMesh();ue!==null&&e0(ue,W,-1/0,g.sortObjects)}e0(L,W,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(q,te),ae=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ae&&we.addToRenderList(x,L),this.info.render.frame++,V===!0&&Qe.beginShadows();let Q=v.state.shadowsArray;xt.render(Q,L,W),V===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=x.opaque,X=x.transmissive;if(v.setupLights(),W.isArrayCamera){let ue=W.cameras;if(X.length>0)for(let Re=0,Pe=ue.length;Re<Pe;Re++)Tc(ee,X,L,ue[Re]);ae&&we.render(L);for(let Re=0,Pe=ue.length;Re<Pe;Re++){let Oe=ue[Re];Sc(x,L,Oe,Oe.viewport)}}else X.length>0&&Tc(ee,X,L,W),ae&&we.render(L),Sc(x,L,W);T!==null&&b===0&&(H.updateMultisampleRenderTarget(T),H.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(g,L,W),Xa.resetDefaultState(),A=-1,w=null,y.pop(),y.length>0?(v=y[y.length-1],V===!0&&Qe.setGlobalState(g.clippingPlanes,v.state.camera)):v=null,p.pop(),x=p.length>0?p[p.length-1]:null};function e0(L,W,Q,ee){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Z.intersectsSprite(L)){ee&&Ee.setFromMatrixPosition(L.matrixWorld).applyMatrix4(re);let ue=Ie.update(L),Re=L.material;Re.visible&&x.push(L,ue,Re,Q,Ee.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Z.intersectsObject(L))){let ue=Ie.update(L),Re=L.material;if(ee&&(L.boundingSphere===void 0?(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ee.copy(ue.boundingSphere.center)):(L.boundingSphere===null&&L.computeBoundingSphere(),Ee.copy(L.boundingSphere.center)),Ee.applyMatrix4(L.matrixWorld).applyMatrix4(re)),Array.isArray(Re)){let Pe=ue.groups;for(let Oe=0,Ze=Pe.length;Oe<Ze;Oe++){let qe=Pe[Oe],Ke=Re[qe.materialIndex];Ke&&Ke.visible&&x.push(L,ue,Ke,Q,Ee.z,qe)}}else Re.visible&&x.push(L,ue,Re,Q,Ee.z,null)}}let X=L.children;for(let ue=0,Re=X.length;ue<Re;ue++)e0(X[ue],W,Q,ee)}function Sc(L,W,Q,ee){let X=L.opaque,ue=L.transmissive,Re=L.transparent;v.setupLightsView(Q),V===!0&&Qe.setGlobalState(g.clippingPlanes,Q),ee&&F.viewport(E.copy(ee)),X.length>0&&os(X,W,Q),ue.length>0&&os(ue,W,Q),Re.length>0&&os(Re,W,Q),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Tc(L,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ee.id]===void 0&&(v.state.transmissionRenderTarget[ee.id]=new Na(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Lr:lo,minFilter:so,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let X=v.state.transmissionRenderTarget[ee.id],ue=ee.viewport||E;X.setSize(ue.z*g.transmissionResolutionScale,ue.w*g.transmissionResolutionScale);let Re=g.getRenderTarget();g.setRenderTarget(X),g.getClearColor(I),z=g.getClearAlpha(),z<1&&g.setClearColor(16777215,.5),g.clear(),ae&&we.render(Q);let Pe=g.toneMapping;g.toneMapping=0;let Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),v.setupLightsView(ee),V===!0&&Qe.setGlobalState(g.clippingPlanes,ee),os(L,Q,ee),H.updateMultisampleRenderTarget(X),H.updateRenderTargetMipmap(X),B.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let qe=0,Ke=W.length;qe<Ke;qe++){let bt=W[qe],Dt=bt.object,$t=bt.geometry,It=bt.material,Ut=bt.group;if(It.side===2&&Dt.layers.test(ee.layers)){let Be=It.side;It.side=1,It.needsUpdate=!0,Ec(Dt,Q,ee,$t,It,Ut),It.side=Be,It.needsUpdate=!0,Ze=!0}}Ze===!0&&(H.updateMultisampleRenderTarget(X),H.updateRenderTargetMipmap(X))}g.setRenderTarget(Re),g.setClearColor(I,z),Oe!==void 0&&(ee.viewport=Oe),g.toneMapping=Pe}function os(L,W,Q){let ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ue=L.length;X<ue;X++){let Re=L[X],Pe=Re.object,Oe=Re.geometry,Ze=ee===null?Re.material:ee,qe=Re.group;Pe.layers.test(Q.layers)&&Ec(Pe,W,Q,Oe,Ze,qe)}}function Ec(L,W,Q,ee,X,ue){L.onBeforeRender(g,W,Q,ee,X,ue),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(g,W,Q,ee,L,ue),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,g.renderBufferDirect(Q,W,ee,X,L,ue),X.side=0,X.needsUpdate=!0,g.renderBufferDirect(Q,W,ee,X,L,ue),X.side=2):g.renderBufferDirect(Q,W,ee,X,L,ue),L.onAfterRender(g,W,Q,ee,X,ue)}function ss(L,W,Q){W.isScene!==!0&&(W=Me);let ee=J.get(L),X=v.state.lights,ue=v.state.shadowsArray,Re=X.state.version,Pe=ye.getParameters(L,X.state,ue,W,Q),Oe=ye.getProgramCacheKey(Pe),Ze=ee.programs;ee.environment=L.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(L.isMeshStandardMaterial?se:ge).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",Xe),Ze=new Map,ee.programs=Ze);let qe=Ze.get(Oe);if(qe!==void 0){if(ee.currentProgram===qe&&ee.lightsStateVersion===Re)return Rc(L,Pe),qe}else Pe.uniforms=ye.getUniforms(L),L.onBeforeCompile(Pe,g),qe=ye.acquireProgram(Pe,Oe),Ze.set(Oe,qe),ee.uniforms=Pe.uniforms;let Ke=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ke.clippingPlanes=Qe.uniform),Rc(L,Pe),ee.needsLights=gm(L),ee.lightsStateVersion=Re,ee.needsLights&&(Ke.ambientLightColor.value=X.state.ambient,Ke.lightProbe.value=X.state.probe,Ke.directionalLights.value=X.state.directional,Ke.directionalLightShadows.value=X.state.directionalShadow,Ke.spotLights.value=X.state.spot,Ke.spotLightShadows.value=X.state.spotShadow,Ke.rectAreaLights.value=X.state.rectArea,Ke.ltc_1.value=X.state.rectAreaLTC1,Ke.ltc_2.value=X.state.rectAreaLTC2,Ke.pointLights.value=X.state.point,Ke.pointLightShadows.value=X.state.pointShadow,Ke.hemisphereLights.value=X.state.hemi,Ke.directionalShadowMap.value=X.state.directionalShadowMap,Ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ke.spotShadowMap.value=X.state.spotShadowMap,Ke.spotLightMatrix.value=X.state.spotLightMatrix,Ke.spotLightMap.value=X.state.spotLightMap,Ke.pointShadowMap.value=X.state.pointShadowMap,Ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=qe,ee.uniformsList=null,qe}function Ac(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=al.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Rc(L,W){let Q=J.get(L);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function pm(L,W,Q,ee,X){W.isScene!==!0&&(W=Me),H.resetTextureUnits();let ue=W.fog,Re=ee.isMeshStandardMaterial?W.environment:null,Pe=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:co,Oe=(ee.isMeshStandardMaterial?se:ge).get(ee.envMap||Re),Ze=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,qe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!Q.morphAttributes.position,bt=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color,$t=0;ee.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=g.toneMapping);let It=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ut=It===void 0?0:It.length,Be=J.get(ee),_a=v.state.lights;if(V===!0&&(K===!0||L!==w)){let da=L===w&&ee.id===A;Qe.setState(ee,L,da)}let Ia=!1;ee.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==_a.state.version?Ia=!0:Be.outputColorSpace===Pe?X.isBatchedMesh&&Be.batching===!1||!X.isBatchedMesh&&Be.batching===!0||X.isBatchedMesh&&Be.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Be.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Be.instancing===!1||!X.isInstancedMesh&&Be.instancing===!0||X.isSkinnedMesh&&Be.skinning===!1||!X.isSkinnedMesh&&Be.skinning===!0||X.isInstancedMesh&&Be.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Be.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Be.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Be.instancingMorph===!1&&X.morphTexture!==null?Ia=!0:Be.envMap===Oe?ee.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Qe.numPlanes||Be.numIntersection!==Qe.numIntersection)?Ia=!0:Be.vertexAlphas===Ze&&Be.vertexTangents===qe&&Be.morphTargets===Ke&&Be.morphNormals===bt&&Be.morphColors===Dt&&Be.toneMapping===$t?Be.morphTargetsCount!==Ut&&(Ia=!0):Ia=!0:Ia=!0:Ia=!0:(Ia=!0,Be.__version=ee.version);let ir=Be.currentProgram;Ia===!0&&(ir=ss(ee,W,X));let hn=!1,za=!1,oo=!1,kt=ir.getUniforms(),ja=Be.uniforms;if(F.useProgram(ir.program)&&(hn=!0,za=!0,oo=!0),ee.id!==A&&(A=ee.id,za=!0),hn||w!==L){F.buffers.depth.getReversed()?(ie.copy(L.projectionMatrix),B1(ie),V1(ie),kt.setValue(M,"projectionMatrix",ie)):kt.setValue(M,"projectionMatrix",L.projectionMatrix),kt.setValue(M,"viewMatrix",L.matrixWorldInverse);let da=kt.map.cameraPosition;da!==void 0&&da.setValue(M,de.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&kt.setValue(M,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&kt.setValue(M,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,za=!0,oo=!0)}if(X.isSkinnedMesh){kt.setOptional(M,X,"bindMatrix"),kt.setOptional(M,X,"bindMatrixInverse");let da=X.skeleton;da&&(da.boneTexture===null&&da.computeBoneTexture(),kt.setValue(M,"boneTexture",da.boneTexture,H))}X.isBatchedMesh&&(kt.setOptional(M,X,"batchingTexture"),kt.setValue(M,"batchingTexture",X._matricesTexture,H),kt.setOptional(M,X,"batchingIdTexture"),kt.setValue(M,"batchingIdTexture",X._indirectTexture,H),kt.setOptional(M,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(M,"batchingColorTexture",X._colorsTexture,H));let qa=Q.morphAttributes;if((qa.position!==void 0||qa.normal!==void 0||qa.color!==void 0)&&Ae.update(X,Q,ir),(za||Be.receiveShadow!==X.receiveShadow)&&(Be.receiveShadow=X.receiveShadow,kt.setValue(M,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ja.envMap.value=Oe,ja.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(ja.envMapIntensity.value=W.environmentIntensity),za&&(kt.setValue(M,"toneMappingExposure",g.toneMappingExposure),Be.needsLights&&mm(ja,oo),ue&&ee.fog===!0&&et.refreshFogUniforms(ja,ue),et.refreshMaterialUniforms(ja,ee,G,k,v.state.transmissionRenderTarget[L.id]),al.upload(M,Ac(Be),ja,H)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(al.upload(M,Ac(Be),ja,H),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&kt.setValue(M,"center",X.center),kt.setValue(M,"modelViewMatrix",X.modelViewMatrix),kt.setValue(M,"normalMatrix",X.normalMatrix),kt.setValue(M,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let da=ee.uniformsGroups;for(let nr=0,t0=da.length;nr<t0;nr++){let Ei=da[nr];Cr.update(Ei,ir),Cr.bind(Ei,ir)}}return ir}function mm(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function gm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,W,Q){J.get(L.texture).__webglTexture=W,J.get(L.depthTexture).__webglTexture=Q;let ee=J.get(L);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let Q=J.get(L);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let vm=M.createFramebuffer();this.setRenderTarget=function(L,W=0,Q=0){T=L,S=W,b=Q;let ee=!0,X=null,ue=!1,Re=!1;if(L){let Pe=J.get(L);if(Pe.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(M.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)H.setupRenderTarget(L);else if(Pe.__hasExternalTextures)H.rebindTextures(L,J.get(L.texture).__webglTexture,J.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let qe=L.depthTexture;if(Pe.__boundDepthTexture!==qe){if(qe!==null&&J.has(qe)&&(L.width!==qe.image.width||L.height!==qe.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(L)}}let Oe=L.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Re=!0);let Ze=J.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(X=Array.isArray(Ze[W])?Ze[W][Q]:Ze[W],ue=!0):X=L.samples>0&&H.useMultisampledRTT(L)===!1?J.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?Ze[Q]:Ze,E.copy(L.viewport),C.copy(L.scissor),R=L.scissorTest}else E.copy(ne).multiplyScalar(G).floor(),C.copy(ce).multiplyScalar(G).floor(),R=be;if(Q!==0&&(X=vm),F.bindFramebuffer(M.FRAMEBUFFER,X)&&ee&&F.drawBuffers(L,X),F.viewport(E),F.scissor(C),F.setScissorTest(R),ue){let Pe=J.get(L.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,Q)}else if(Re){let Pe=J.get(L.texture),Oe=W;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Pe.__webglTexture,Q,Oe)}else if(L!==null&&Q!==0){let Pe=J.get(L.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Pe.__webglTexture,Q)}A=-1},this.readRenderTargetPixels=function(L,W,Q,ee,X,ue,Re){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){F.bindFramebuffer(M.FRAMEBUFFER,Pe);try{let Oe=L.texture,Ze=Oe.format,qe=Oe.type;if(!$.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-ee&&Q>=0&&Q<=L.height-X&&M.readPixels(W,Q,ee,X,pa.convert(Ze),pa.convert(qe),ue)}finally{let Oe=T===null?null:J.get(T).__webglFramebuffer;F.bindFramebuffer(M.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(L,W,Q,ee,X,ue,Re){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){let Oe=L.texture,Ze=Oe.format,qe=Oe.type;if(!$.textureFormatReadable(Ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(qe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-ee&&Q>=0&&Q<=L.height-X){F.bindFramebuffer(M.FRAMEBUFFER,Pe);let Ke=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ke),M.bufferData(M.PIXEL_PACK_BUFFER,ue.byteLength,M.STREAM_READ),M.readPixels(W,Q,ee,X,pa.convert(Ze),pa.convert(qe),0);let bt=T===null?null:J.get(T).__webglFramebuffer;F.bindFramebuffer(M.FRAMEBUFFER,bt);let Dt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await k1(M,Dt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ke),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,ue),M.deleteBuffer(Ke),M.deleteSync(Dt),ue}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,Q=0){L.isTexture!==!0&&(fn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let ee=2**-Q,X=Math.floor(L.image.width*ee),ue=Math.floor(L.image.height*ee),Re=W===null?0:W.x,Pe=W===null?0:W.y;H.setTexture2D(L,0),M.copyTexSubImage2D(M.TEXTURE_2D,Q,0,0,Re,Pe,X,ue),F.unbindTexture()};let xm=M.createFramebuffer(),ym=M.createFramebuffer();this.copyTextureToTexture=function(L,W,Q=null,ee=null,X=0,ue=null){L.isTexture!==!0&&(fn("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,L=arguments[1],W=arguments[2],ue=arguments[3]||0,Q=null),ue===null&&(X===0?ue=0:(fn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0));let Re,Pe,Oe,Ze,qe,Ke,bt,Dt,$t,It=L.isCompressedTexture?L.mipmaps[ue]:L.image;if(Q!==null)Re=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,Oe=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,qe=Q.min.y,Ke=Q.isBox3?Q.min.z:0;else{let qa=2**-X;Re=Math.floor(It.width*qa),Pe=Math.floor(It.height*qa),Oe=L.isDataArrayTexture?It.depth:L.isData3DTexture?Math.floor(It.depth*qa):1,Ze=0,qe=0,Ke=0}ee===null?(bt=0,Dt=0,$t=0):(bt=ee.x,Dt=ee.y,$t=ee.z);let Ut=pa.convert(W.format),Be=pa.convert(W.type),_a;W.isData3DTexture?(H.setTexture3D(W,0),_a=M.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(H.setTexture2DArray(W,0),_a=M.TEXTURE_2D_ARRAY):(H.setTexture2D(W,0),_a=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,W.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,W.unpackAlignment);let Ia=M.getParameter(M.UNPACK_ROW_LENGTH),ir=M.getParameter(M.UNPACK_IMAGE_HEIGHT),hn=M.getParameter(M.UNPACK_SKIP_PIXELS),za=M.getParameter(M.UNPACK_SKIP_ROWS),oo=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,It.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,It.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ze),M.pixelStorei(M.UNPACK_SKIP_ROWS,qe),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ke);let kt=L.isDataArrayTexture||L.isData3DTexture,ja=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let qa=J.get(L),da=J.get(W),nr=J.get(qa.__renderTarget),t0=J.get(da.__renderTarget);F.bindFramebuffer(M.READ_FRAMEBUFFER,nr.__webglFramebuffer),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,t0.__webglFramebuffer);for(let Ei=0;Ei<Oe;Ei++)kt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,J.get(L).__webglTexture,X,Ke+Ei),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,J.get(W).__webglTexture,ue,$t+Ei)),M.blitFramebuffer(Ze,qe,Re,Pe,bt,Dt,Re,Pe,M.DEPTH_BUFFER_BIT,M.NEAREST);F.bindFramebuffer(M.READ_FRAMEBUFFER,null),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||J.has(L)){let qa=J.get(L),da=J.get(W);F.bindFramebuffer(M.READ_FRAMEBUFFER,xm),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,ym);for(let nr=0;nr<Oe;nr++)kt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,qa.__webglTexture,X,Ke+nr):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,qa.__webglTexture,X),ja?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,da.__webglTexture,ue,$t+nr):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,da.__webglTexture,ue),X===0?ja?M.copyTexSubImage3D(_a,ue,bt,Dt,$t+nr,Ze,qe,Re,Pe):M.copyTexSubImage2D(_a,ue,bt,Dt,Ze,qe,Re,Pe):M.blitFramebuffer(Ze,qe,Re,Pe,bt,Dt,Re,Pe,M.COLOR_BUFFER_BIT,M.NEAREST);F.bindFramebuffer(M.READ_FRAMEBUFFER,null),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else ja?L.isDataTexture||L.isData3DTexture?M.texSubImage3D(_a,ue,bt,Dt,$t,Re,Pe,Oe,Ut,Be,It.data):W.isCompressedArrayTexture?M.compressedTexSubImage3D(_a,ue,bt,Dt,$t,Re,Pe,Oe,Ut,It.data):M.texSubImage3D(_a,ue,bt,Dt,$t,Re,Pe,Oe,Ut,Be,It):L.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,ue,bt,Dt,Re,Pe,Ut,Be,It.data):L.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,ue,bt,Dt,It.width,It.height,Ut,It.data):M.texSubImage2D(M.TEXTURE_2D,ue,bt,Dt,Re,Pe,Ut,Be,It);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ia),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ir),M.pixelStorei(M.UNPACK_SKIP_PIXELS,hn),M.pixelStorei(M.UNPACK_SKIP_ROWS,za),M.pixelStorei(M.UNPACK_SKIP_IMAGES,oo),ue===0&&W.generateMipmaps&&M.generateMipmap(_a),F.unbindTexture()},this.copyTextureToTexture3D=function(L,W,Q=null,ee=null,X=0){return L.isTexture!==!0&&(fn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,L=arguments[2],W=arguments[3],X=arguments[4]||0),fn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,Q,ee,X)},this.initRenderTarget=function(L){J.get(L).__webglFramebuffer===void 0&&H.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?H.setTextureCube(L,0):L.isData3DTexture?H.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?H.setTexture2DArray(L,0):H.setTexture2D(L,0),F.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,F.reset(),Xa.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function Pt(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function Uo(e,t){let a=Math.imul(e,374761393)+Math.imul(t,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967295}function Cx(e,t){let a=Math.floor(e),r=Math.floor(t),i=e-a,n=t-r,o=i*i*(3-2*i),s=n*n*(3-2*n),l=Uo(a,r),h=Uo(a+1,r),c=Uo(a,r+1),d=Uo(a+1,r+1);return l+(h-l)*o+(c-l)*s+(l-h-c+d)*o*s}function ua(e,t,a=4){let r=0,i=.5,n=1,o=0;for(let s=0;s<a;s++)r+=i*Cx(e*n,t*n),o+=i,i*=.5,n*=2.03;return r/o}var ze=(e,t,a)=>Math.min(a,Math.max(t,e)),Ce=(e,t,a)=>e+(t-e)*a,Je=(e,t,a)=>{let r=ze((a-e)/(t-e),0,1);return r*r*(3-2*r)},yt=(e,t,a,r)=>Ce(e,t,1-Math.exp(-a*r));function Gr(e,t,a,r){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*(1-Math.exp(-a*r))}function il(e,t){let a=e.length,r=e.map(s=>s[0]),i=e.map(s=>s[t]),n=i.slice(1).map((s,l)=>(s-i[l])/(r[l+1]-r[l])),o=i.map((s,l)=>{if(l===0||l===a-1||n[l-1]*n[l]<=0)return 0;let h=2*(r[l+1]-r[l])+(r[l]-r[l-1]),c=r[l+1]-r[l]+2*(r[l]-r[l-1]);return(h+c)/(h/n[l-1]+c/n[l])});return s=>{if(s<=r[0])return i[0];if(s>=r[a-1])return i[a-1];let l=0;for(;s>r[l+1];)l++;let h=r[l+1]-r[l],c=(s-r[l])/h,d=c*c,u=d*c;return(2*u-3*d+1)*i[l]+(u-2*d+c)*h*o[l]+(-2*u+3*d)*i[l+1]+(u-d)*h*o[l+1]}}function Nn(e,t){let a=Math.floor(e),r=Math.floor(t),i=e-a,n=t-r,o=(h,c)=>{let d=Uo(a+h,r+c)*Math.PI*2;return Math.cos(d)*(i-h)+Math.sin(d)*(n-c)},s=i*i*i*(i*(i*6-15)+10),l=n*n*n*(n*(n*6-15)+10);return 1.5*Ce(Ce(o(0,0),o(1,0),s),Ce(o(0,1),o(1,1),s),l)}function Px(e,t,a=5){let r=0,i=.55,n=1;for(let o=0;o<a;o++){let s=(1-Math.abs(Nn(e,t)))**2;r+=s*i*n,n=s,i*=.5,e=e*2.07+11.3,t=t*2.07+4.7}return r}var ft=4.6,pt=3.4,Gt=5.3,Qt=.2,_t=.34,Nt=3.3,va=5.85,Hr=.2,Ot={foot:1.2,head:-3,z0:-3.1999999999999997,z1:-2,steps:15},di=e=>_t+2.96*(Ot.foot-e)/(Ot.foot-Ot.head),Fn=-.25,nl=[{front:[{at:1.6,w:1.3,h:2.2,sill:0,door:!0},{at:-2.3,w:1.9,h:1.35,sill:.8,box:!0},{at:3.6,w:.9,h:1.35,sill:.8,box:!0}],back:[{at:3.5,w:1.1,h:1,sill:1.2}],left:[{at:-1.5,w:.8,h:1.2,sill:.95},{at:2.35,w:.9,h:1.3,sill:.8}],right:[{at:-1.2,w:1.1,h:1.3,sill:.85},{at:1.5,w:1.1,h:1.3,sill:.85}]},{front:[{at:.5,w:1.3,h:2.1,sill:0,door:!0},{at:-2.6,w:1.3,h:1.25,sill:.75},{at:3.1,w:1.3,h:1.25,sill:.75}],back:[{at:-1.6,w:1,h:1.1,sill:.95},{at:3.5,w:1.1,h:1.1,sill:.95}],left:[{at:-2.55,w:.8,h:1.1,sill:.95},{at:2.3,w:1.1,h:1.2,sill:.95,box:!0}],right:[{at:-1.3,w:1.1,h:1.2,sill:.85,box:!0},{at:1.4,w:1.1,h:1.2,sill:.85,box:!0}]}],K0=[{counter:[2.6,-3.2,4.4,-2.55,.92],table:[2.85,.15,4.05,1.35,.74],stoolA:[3.25,-.4,3.65,0,.46],stoolB:[3.25,1.55,3.65,1.95,.46],fireplace:[-4.4,-.45,-3.85,1.25,1.3],sofa:[-3.5,2.3,-1.3,3.15,.8],plant:[3.95,2.6,4.35,3,1.1],basket:[-4.25,-1.75,-3.45,-.95,.5]},{bed:[-4.35,-.75,-2.15,.85,.75],drawers:[-4.35,1.95,-3.7,3.1,.9],wardrobe:[.7,-3.15,2.1,-2.55,1.95],desk:[2.75,-3.15,4.4,-2.45,.76],stool:[3.35,-2.2,3.8,-1.75,.46],chest:[3.75,.5,4.35,1.75,.55],teaTable:[2.9,4.2,3.6,4.9,.6],telescope:[-3.1,4.3,-2.5,4.9,1.2]}],Mr=5.22,J0=[[[-4.52,pt,-4.52,Mr],[4.52,pt,4.52,Mr],[-4.52,Mr,.75,Mr],[2.45,Mr,4.52,Mr]],[[-4.52,pt,-4.52,Mr],[4.52,pt,4.52,Mr],[-4.52,Mr,4.52,Mr],[Ot.head,Ot.z1,Fn,Ot.z1],[Fn,Ot.z0,Fn,Ot.z1]]],ol=.2,No=[_t,Nt],sl=([e,t,a,r],i,n)=>[e-ol,t-ol,a+ol,r+ol,i,n],Lx=No.flatMap((e,t)=>{let[a,r]=t?[3.1999999999999997,9]:[-1,3.1999999999999997],i=(n,o)=>{let s=nl[t][n].filter(h=>h.door).sort((h,c)=>h.at-c.at),l=[-o,...s.flatMap(h=>[h.at-h.w/2,h.at+h.w/2]),o];return Array.from({length:l.length/2},(h,c)=>[l[c*2],l[c*2+1]])};return[...i("front",ft).map(([n,o])=>[n,3.1999999999999997,o,pt]),...i("back",ft).map(([n,o])=>[n,-3.4,o,-3.1999999999999997]),...i("left",pt).map(([n,o])=>[-4.6,n,-4.3999999999999995,o]),...i("right",pt).map(([n,o])=>[4.3999999999999995,n,ft,o])].map(n=>sl(n,a,r))}),Dx={level:[9,17],clearing:15,noGrass:[[-4.8,-3.6],[4.8,-3.6],[4.8,5.3999999999999995],[2.5,5.8999999999999995],[.7,5.8999999999999995],[-4.8,5.3999999999999995]],inside:[[-4.6,-3.4,ft,Gt]],solid:[...Lx,...J0.flatMap((e,t)=>e.map(a=>sl(a,No[t]-.2,No[t]+1))),...K0.flatMap((e,t)=>Object.values(e).map(([a,r,i,n,o])=>sl([a,r,i,n],No[t]-.1,No[t]+o))),sl([Ot.head,Ot.z1,Ot.foot-.75,Ot.z1],-1,3.1999999999999997)],floors:[{on:[.75,Gt,2.45,5.7],y:_t/2},{on:[-4.6,-3.4,ft,Gt],y:_t},{on:[-4.6,Ot.z1,ft,Gt],y:Nt},{on:[-4.6,-3.4,Ot.head,Ot.z1],y:Nt},{on:[Fn,-3.4,ft,Ot.z1],y:Nt}],welcome:{x:3.4,z:6.6,turn:.43},stairs:{box:[Ot.head,Ot.z0,Ot.foot,Ot.z1],y:di}},ea=6.4,[zt,Ta]=[-1.35,1.35],St=.98,ll=.36;1.45+Ta;var hl={bench:[-2.1,-1.15,-.3,-.65,.5],bench2:[.5,-1.15,2.3,-.65,.5],trunks:[3.4,-1.15,4.5,-.55,.8],tub:[-4.6,-1.15,-4,-.6,.6],tub2:[5.3,-1.15,5.9,-.6,.6]},Ix=[-2.7,.1,2.9],Fo=.2,Q0=([e,t,a,r],i,n)=>[e-Fo,t-Fo,a+Fo,r+Fo,i,n],zx=[-1,1].flatMap(e=>Array.from({length:2},(t,a)=>{let[r,i]=[ea+a*ll,ea+(a+1)*ll];return{on:e>0?[r,zt,i,Ta]:[-i,zt,-r,Ta],y:St*(2-a)/3}})),Ux={beside:"track",open:!0,clearing:9,noGrass:[[-7.4,zt-.1],[7.4,zt-.1],[7.4,Ta+.4],[-7.4,Ta+.4]],inside:[[-8,zt-.6,8,Ta+.6]],solid:[[-6.4,zt-Fo,ea,Ta,-2,.88],Q0([-6.4,zt,ea,zt+.05],.78,1.98),Q0([-6.4,Ta,ea,Ta],.78,1.98),...Object.values(hl).map(e=>Q0(e,.88,St+e[4]))],floors:[{on:[-6.4,zt,ea,Ta],y:St},...zx]},Bt={x:-3.5,foot:3.15,top:2.15,tall:8},xa=e=>Bt.foot+(Bt.top-Bt.foot)*(e/Bt.tall),Ba=2.9,[dt,ut]=[-1.4,7.1],Ge=2.65,vt=2.75,Oo=5.35,Tt=.2,fe=.34,Ye={at:4.8,w:1.22,h:2.1,sill:.3},Va={w:1.4,h:2.15},cr={at:2.4,y:1.72,r:.7},wr={oven:[5.2,-2.45,6.9,-1,2],table:[1.9,-1.55,4.1,-.65,.76],stoolA:[2.2,-.45,2.6,-.05,.46],stoolB:[3.4,-.45,3.8,-.05,.46],shelves:[0,-2.45,1.5,-2.08,1.75],seat:[1.5,1.9,3.3,2.45,.5],sacks:[-1.15,1.6,-.3,2.45,.7],baskets:[6.05,1.55,6.85,2.4,.8]},cl={stones:{x:Bt.x,z:0,r:.98,high:.95},flour:{x:-5.35,z:-.85,r:.5,high:.8},bin:{x:-4.25,z:2,r:.36,high:.7}},On=.2,Wr=([e,t,a,r],i)=>[e-On,t-On,a+On,r+On,-1,i],Nx={cottage:{solid:[[-3.3,-4.3,3.3,4.3]]},house:Dx,windmill:{level:[10,22],treeGap:20,noGrass:[[-6.7,-1.3],[-4.9,-3.2],[-2,-3.2],[-1.2,-2.8],[7.2,-2.8],[7.2,2.9],[-1,2.9],[-2,3.2],[-4.9,3.2],[-6.7,1.3]],inside:[[dt,-2.65,ut,Ge],{x:Bt.x,z:0,r:2.75}],solid:[Wr([dt,2.4499999999999997,Ye.at-Ye.w/2-.04,Ge],9),Wr([Ye.at+Ye.w/2+.04,2.4499999999999997,ut,Ge],9),Wr([dt,-2.65,ut,-2.4499999999999997],9),Wr([ut-Tt,-2.65,ut,Ge],9),Wr([dt,-2.65,dt+Tt,-Va.w/2],9),Wr([dt,Va.w/2,dt+Tt,Ge],9),...Object.values(wr).map(e=>Wr(e,fe+e[4])),Wr([6.1,2.9499999999999997,6.6,3.45],1.5),Wr([5.7,3.3499999999999996,6.2,3.8499999999999996],1.5)],round:[{x:Bt.x,z:0,from:2.23,to:Bt.foot+.25+On,until:dt},...Object.values(cl).map(({x:e,z:t,r:a,high:r})=>({x:e,z:t,to:a+On,high:fe+r}))],floors:[{on:{x:Ye.at,z:3.9,r:.75},y:.12},{on:{x:Ye.at,z:3.2,r:1},y:.26},{on:[dt-.2,-2.65,ut,Ge],y:fe},{on:{x:Bt.x,z:0,r:2.8},y:fe}],welcome:{x:6.5,z:5.6,turn:.78}},station:Ux},dl=18;function Fx(e,t){let a=[],r=e.length;return e.forEach((i,n)=>{let[o,s,l]=[e[(n+r-1)%r],e[(n+1)%r],e[(n+2)%r]],h=Math.max(2,Math.round(Math.hypot(s[0]-i[0],s[1]-i[1])/t));for(let c=0;c<h;c++){let d=c/h,u=f=>.5*(2*i[f]+(s[f]-o[f])*d+(2*o[f]-5*i[f]+4*s[f]-l[f])*d*d+(3*i[f]-o[f]-3*s[f]+l[f])*d**3);a.push([u(0),u(1)])}}),a}function Ox({edge:e,top:t}){let a=Fx(e,1),r=new Map;a.forEach((o,s)=>{let l=`${Math.floor(o[0]/dl)},${Math.floor(o[1]/dl)}`;r.has(l)||r.set(l,[]),r.get(l).push(s)});let i=(o,s)=>{let l=!1;for(let h=0,c=a.length-1;h<a.length;c=h++){let[d,u]=a[h],[f,m]=a[c];u>s!=m>s&&o<(f-d)*(s-u)/(m-u)+d&&(l=!l)}return l},n=(o,s)=>{let l=324,[h,c]=[Math.floor(o/dl),Math.floor(s/dl)];for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)for(let f of r.get(`${h+u},${c+d}`)??[]){let[m,x]=a[f],[v,p]=a[(f+1)%a.length],[y,g]=[v-m,p-x],_=Math.min(1,Math.max(0,((o-m)*y+(s-x)*g)/(y*y+g*g||1)));l=Math.min(l,(o-m-y*_)**2+(s-x-g*_)**2)}return Math.sqrt(l)*(i(o,s)?1:-1)};return{line:a,top:t,distance:n,height(o,s){let l=n(o,s);return l>-.9?t(o,s):Ce(t(o,s),-150,Je(.9,4.1,-l))},outline:o=>a.map(([s,l],h)=>{let[c,d]=a[(h+a.length-1)%a.length],[u,f]=a[(h+1)%a.length],m=Math.hypot(u-c,f-d)||1;return[s-(f-d)/m*o,l+(u-c)/m*o]})}}var _u=(e,t)=>3.6*Math.exp(-(((t-15)/13)**2))*(1-Je(50,110,Math.abs(e)))+1.9*Je(-12,-44,t)+(ua(e/20+2.2,t/20+7.1,2)-.5)*.8+26*Je(56,175,t)**1.3*(.6+.8*ua(e/70+4,t/70,3))+7*Je(60,150,Math.abs(e)),eh=Ox({top:_u,edge:[[-158,30],[-132,14],[-104,18],[-72,2],[-52,6],[-33,-2],[-18,-3],[-11,-20],[-7.5,-38],[-4,-47],[1,-49.5],[6,-47],[9.5,-37],[13,-19],[21,-4],[40,3],[66,-9],[98,6],[132,2],[156,24],[166,66],[158,110],[142,152],[98,172],[46,164],[0,176],[-52,166],[-104,174],[-146,146],[-164,104],[-170,62]]}),Xr={x:1,z:-46.9,width:2.7,depth:.6,height:.4},ul={x:Xr.x-.55,z:Xr.z-.16},kx={environment:"dusk",size:400,limit:170,chart:{x:0,z:28,width:150,depth:170,size:280},water:-500,far:9e3,view:{yaw:-6,pitch:4,dist:9},crisp:!0,land:eh,clouds:{level:-44},giants:{arches:[{x:-268,z:-905,span:225,height:560,thick:84}],pillars:[[590,-400,235,760],[350,-250,62,330],[-330,-215,40,205],[-455,-395,74,430],[-700,-640,118,640],[-222,-470,20,122],[155,-640,34,235],[330,-1050,84,520],[-1060,-1400,190,820],[95,-1700,120,600],[760,-1750,230,980],[-1500,-2700,240,980],[380,-2900,300,1200],[-2200,-2e3,340,1150],[520,330,150,560],[-520,250,160,620],[-260,640,130,470],[230,760,190,700]],falls:[[0,148,34],[0,168,15],[0,128,22],[0,186,26],[3,62,15],[4,40,20],[7,100,18],[1,120,9],[14,220,22],[15,330,24]],pagodas:[[2,34],[5,24],[6,30],[3,46],[7,58]]},paths:[{width:1.5,points:[[6,120],[3,92],[5,70],[2,52],[-1,36],[1,20],[0,6],[1.5,-8],[.2,-20],[1.2,-29],[1.3,-35]]}],stream:{width:2.2,points:[[-92,96],[-80,74],[-70,56],[-66,40],[-61,24],[-62,12],[-62,3.4]]},decks:[{...Xr,y:_u(Xr.x,Xr.z)+Xr.height}],lawns:[{x:Xr.x,z:Xr.z-.3,radius:2.5}],buildings:[],props:[{type:"longBench",...Xr},{type:"tent",x:-15,z:13,rotation:.95,clear:1.5},{type:"campfire",x:-10.4,z:9.4,clear:.9},{type:"milestone",x:3.4,z:29,rotation:-.35},{type:"bench",x:8.4,z:6.5,rotation:3},{type:"rocks",scattered:0,clusters:[[-6.4,-17,.7],[8.4,-24,.65],[-4.6,-36,.5],[5.6,-40,.5],[18,8,.9],[-24,10,.9],[-30,22,.7],[7,44,.8],[-8,52,.7],[34,12,1],[-44,14,.9]]}],trees:[["blossom",17.5,4.5,1.15],["sunny",-36,47,1.15],["green",26,24,1.2],["deep",-54,42,1.15],["sunny",40,20,1.1],["green",-70,38,1.2],["blossom",-25,53,1],["deep",18,47,1.1],["sunny",-14,62,1.1],["green",30,60,1.2],["conifer",47,10,.9],["conifer",51,16,1.1],["conifer",56,9,.8],["conifer",-88,34,1],["conifer",-94,42,1.2],["conifer",-100,36,.8]],scatter:[{species:[["conifer",.4],["green",.3],["deep",.3]],count:190,tries:4e3,gap:6,scale:[.95,.5],detail:"low",at:e=>[(e()-.5)*320,44+e()*128],ok:(e,t,a)=>a.pathDistance(e,t)>=16&&eh.distance(e,t)>7&&a.clearMask(e,t)<.05},{species:"bush",count:46,tries:900,scale:[.7,.7],at:e=>[(e()-.5)*130,-10+e()*90],ok:(e,t,a)=>!(e<0&&t<40)&&a.pathDistance(e,t)>=11&&eh.distance(e,t)>3&&a.clearMask(e,t)<.05}],flowers:[[-6,50,7,900,"violet cream"],[8,46,7,900,"cream daisy"],[-7,36,6,800,"pink cream"],[8,32,6,800,"violet blue"],[-6,20,6,900,"cream daisy pink"],[8,16,6,1e3,"violet violet pink"],[-18,4,7,900,"violet blue cream"],[20,6,7,800,"pink cream"],[-5,-8,5,700,"pink cream"],[6.5,-9,5,700,"violet cream"],[-4,-24,5,600,"violet blue"],[6,-27,5,600,"pink cream daisy"],[-2.4,-40,4,520,"cream pink"],[4.6,-40,4,520,"violet cream"],[-2.6,-45.5,2.2,260,"pink cream violet"],[4.8,-45.5,2.2,260,"cream violet pink"],[-36,14,10,900,"cream violet"],[40,16,10,900,"pink cream"]],wildClumps:170,fluff:"#ffe0a8",birds:{x:-120,z:-250,radius:70,height:26},hero:"child",companions:["corgi"],areas:[{id:"cliff",at:[1,-30],bloom:{shade:"rgba(52, 48, 92, .5)",flowers:["pink","violet","cream"]},contains:(e,t)=>t<14&&Math.abs(e)<40}],shots:{bench:{length:14,hold:1,settle:1.2,from:{sx:.4,sy:.6,yaw:30,pitch:-1.5,dist:4.3,fov:36,range:24,blur:8,tall:{sx:.36,sy:.66,yaw:26,dist:5.4,fov:50}},to:{sx:.5,sy:.83,yaw:-6,pitch:-4.5,dist:31,fov:51,range:150,blur:3,tall:{sx:.54,sy:.83,yaw:-13,pitch:-8,dist:27,fov:66}}}},film:{length:72,logoUntil:0,cards:[[18.2,22.6,"cliff"]],route:[[1.6,58],[1.4,46],[-.4,34],[.6,22],[.2,10],[1.2,-4],[.6,-18],[.8,-32],[.7,-42],[ul.x,ul.z]],walk:[[0,57],[1.2,56.4],[8,35],[14,17],[17,9],[20,2],[25,-12],[31,-32],[34.2,-43.4],[36.4,ul.z+.01],[72,ul.z]],sit:36.5,dog:[[0,2.1,-.8],[34,2.1,-.8],[38.2,.02,1.02],[72,.02,1.02]],camera:[[0,.5,.78,2,-9,7.5,40],[5,.47,.78,-5,-10,7.2,42],[10,.46,.8,-10,-10,7.4,44],[14,.46,.82,-12,-8,8.5,48],[18,.46,.84,-10,-6,13,52],[22,.48,.84,-4,-3,19,52],[26.5,.5,.74,28,8,36,50],[31,.44,.72,57,4,62,50],[37.5,.5,.72,8,1,14,46],[42,.52,.74,-12,-2,6.4,46],[45,.52,.74,-26,-2,7,47],[50,.5,.72,-105,3,9,50],[54.5,.5,.74,-180,2,8.5,52],[59,.5,.72,-258,3,9.5,50],[63.5,.52,.76,-358,-3,8,49],[66,.52,.8,-372,-4.5,10,51],[72,.52,.86,-374,-6,19,54]]}};function bu({x:e,z:t,r:a,level:r,waves:i,colours:n}){let o=l=>a*i.reduce((h,[c,d,u])=>h+u*Math.sin(c*l+d),1),s=(l,h)=>Math.hypot(l-e,h-t)-o(Math.atan2(h-t,l-e));return{x:e,z:t,r:a,level:r,colours:n,radius:o,distance:s,southShore:l=>{let h=t,c=t+a*3;for(let d=0;d<48;d++){let u=(h+c)/2;s(l,u)<0?h=u:c=u}return(h+c)/2}}}function Ka({x:e,z:t,rotation:a},r,i){let n=Math.cos(a),o=Math.sin(a);return[e+r*n+i*o,t-r*o+i*n]}function ki({x:e,z:t,rotation:a},r,i){let n=Math.cos(a),o=Math.sin(a);return[(r-e)*n-(i-t)*o,(r-e)*o+(i-t)*n]}function Bx(e,t){let a=new Cn(e.map(([s,l])=>new D(s,0,l)),!0,"catmullrom",.5);a.arcLengthDivisions=2e3;let r=a.getLength(),i=Math.round(r),n=Array.from({length:i},(s,l)=>a.getPointAt(l/i)),o=n.map(s=>t(s.x,s.z));for(let s=0;s<3;s++)o=o.map((l,h)=>{let c=0;for(let d=-12;d<=12;d++)c+=o[(h+d+i)%i];return c/25});return n.forEach((s,l)=>s.y=o[l]),{length:r,samples:n,at(s){let l=(s/r%1+1)%1,h=l*i,c=Math.floor(h)%i,d=a.getPointAt(l);d.y=o[c]+(o[(c+1)%i]-o[c])*(h-Math.floor(h));let u=a.getTangentAt(l);return{x:d.x,y:d.y,z:d.z,tx:u.x,tz:u.z}},distance:(s,l)=>n.reduce((h,c)=>Math.min(h,Math.hypot(c.x-s,c.z-l)),1/0),nearest(s,l){let h=0;return n.forEach((c,d)=>Math.hypot(c.x-s,c.z-l)<Math.hypot(n[h].x-s,n[h].z-l)&&(h=d)),h/i*r}}}var Mu=-.6,Bi=bu({x:5,z:-70.5,r:39,level:Mu,waves:[[2,2.5,.17],[3,.4,.1],[4,3.6,.07]],colours:["#b5dba0","#4fa78c","#1d6b69"]}),gt=Bi.southShore(0),ko={type:"windmill",x:17,z:22,rotation:-Math.PI/2},jt={x:11,z:-71,r:6.5},Bo={type:"house",x:20.5,z:80,rotation:-1.22},Vi=bu({x:-12.4,z:79.2,r:6.5,level:1.2,waves:[[2,1.2,.1],[3,2.6,.07],[5,.5,.025]],colours:["#c3e2a4","#63b795","#2a8079"]}),wu=[[-6.75,79.2,4.7,1.5],[-10.1,79.2,2.1,2.9]].map(([e,t,a,r])=>({x:e,z:t,width:a,depth:r,y:1.6199999999999999})),dr=gt-15.2,Su=[[0,gt-1.3,1.7,7.2],[2,gt-5.75,5.7,1.7],[4,gt-8.2,1.7,3.2],[2,gt-10.65,5.7,1.7],[0,dr+2.55,1.7,2.4],[0,dr-.75,4.4,4.2]].map(([e,t,a,r])=>({x:e,z:t,width:a,depth:r,y:-.09999999999999998})),Tu=[[[46,114],[30,108],[16,102],[6.5,95],[1.2,87],[.6,79],[3.4,70],[4.6,60],[2.2,50],[.6,43],[2.8,36],Ka(ko,4.8,9.6),Ka(ko,4.8,4.6)],[[.6,41.5],[10,39.5],[22,39.5],[32,33],[34,20],[27,5],[15,-1],[7,-8],[3,-19],[0,gt+7],[0,gt+2]]],th={type:"station",x:23.6,z:40.7,rotation:.366},Eu=[[1,84.6],[5,84.6],[8.6,83.2],Ka(Bo,1.6,7.6),Ka(Bo,1.6,5.6)],Au=[[.7,77.6],[-1.8,78.3],[-4.5,79.2]],ah={meadow:{environment:"morning",size:400,limit:150,chart:{x:0,z:-4,width:176,depth:250,size:320},water:Mu,lake:Bi,island:jt,decks:Su,terrace:{x:jt.x,z:jt.z,r:2.6,y:.64},ponds:[Vi],jetty:wu,hills:[{x:0,z:96,height:2.6,radius:38}],rim:{from:128,to:198,height:14,rough:14},paths:[...Tu.map(e=>({width:1.05,points:e})),{width:.95,points:Eu,quiet:!0},{width:.75,points:Au,quiet:!0}],rail:{points:[[0,47],[21,44.5],[38,35],[49,17],[54,-10],[57.5,-41],[56.5,-72],[47,-98],[27,-115],[1,-121],[-25,-115],[-44,-98],[-53,-72],[-55,-42],[-56,-10],[-53,18],[-42,37],[-22,46]]},buildings:[ko,Bo,th,{type:"cottage",x:-32,z:30,rotation:1.75},{type:"cottage",x:-26,z:-10,rotation:1.2}],props:[{type:"walkway",decks:Su},{type:"walkway",decks:wu,rails:!1},{type:"tackle",y:1.6199999999999999,pail:[-9.42,80.28],stool:[-9.4,78.12]},{type:"board",id:"pond",x:-3.5,z:77.2,rotation:.45},{type:"shoal",water:Vi,fish:7},{type:"basketBoat",x:3.7,z:dr+.4},{type:"pavilion",x:jt.x,z:jt.z,rotation:.4,clear:3.1},{type:"lotus",beds:[[-4,gt-5,5,900],[1.9,gt-8.2,2.4,380],[8.5,gt-6,5,900],[-5,gt-13,5,800],[9,gt-13,4.5,560],[-13,gt-9,7,900],[17,gt-10,7,900],[jt.x-8,jt.z+4,5,420],[jt.x+9,jt.z-2,6,520],[-14,-78,8,700],[22,-84,8,700],[0,-96,10,700]],clear:[[3.7,dr+.4,1.7],[-6.5,dr-3.5,4.4],[1,dr-6.5,4.5],[jt.x,jt.z,5]]},{type:"ducks",x:-6.5,z:dr-3.5,radius:3.2,ducklings:4},{type:"reeds",clumps:26,keepOff:[0,gt,13]},{type:"reeds",water:Vi,clumps:7,keepOff:[-6,79.2,5]},{type:"lotus",water:Vi,afloat:!0,beds:[[-16.4,82.4,2.6,170],[-15.6,75.6,2.4,130],[-10.4,84.2,1.6,60]]},{type:"railway",speed:7.5,crossing:[1.3,47],arrives:14,station:[24.6,43.3]},{type:"flagstones",paths:[...Tu,Eu,Au]},{type:"milestone",x:-1.5,z:80,rotation:.35},{type:"milestone",x:3.3,z:41.6,rotation:-.4,colour:"mint"},{type:"milestone",x:1.9,z:gt+8,rotation:.3,colour:"lilac"},{type:"kites",kites:[{shape:"sao",at:[-11,50],height:18.5,from:[-4.6,86.5],colours:["#f7a892","#ffe0a0","#b9a8e8"],size:1.9},{shape:"diamond",at:[13,60],height:17.5,from:[9,84],colours:["#9ed6e0","#fff3da","#f9b8c6"],size:1.35},{shape:"diamond",at:[1,30],height:25,from:[-17,44],colours:["#ffe0a0","#f7a892","#fff3da"],size:1.5},{shape:"sao",at:[36,34],height:20,from:[29,30],colours:["#b9a8e8","#fff3da","#f9b8c6"],size:1.7},{shape:"sao",at:[-6,-108],height:23,from:[-12,-126],colours:["#f9b8c6","#fff3da","#9ed6e0"],size:2.3}]},{type:"bench",x:10.8,z:78.2,rotation:-1.2},{type:"bench",x:-5.5,z:-33,rotation:2.6},{type:"fence",from:[24,66],to:[40,60]},{type:"fence",from:[-34,70],to:[-20,72]},{type:"windpump",x:-40,z:66,rotation:.6,clear:2.4,treeGap:5},{type:"windpump",x:42,z:71,rotation:-.9,clear:2.4,treeGap:5},{type:"haystack",x:-24,z:23,scale:1,rotation:.3,clear:2.2,treeGap:4},{type:"haystack",x:-20.5,z:26.5,scale:.8,rotation:1.4,clear:1.8,treeGap:4},{type:"haystack",x:-27,z:19,scale:.7,rotation:2.2,clear:1.6,treeGap:4},{type:"scarecrow",x:-16.5,z:19,rotation:.4},{type:"well",x:-19,z:-5,rotation:1.2,clear:1.6,treeGap:4},{type:"balloon",x:5,z:-60,height:34,radius:30,speed:.012,phase:.6},{type:"balloon",x:-10,z:30,height:44,radius:45,speed:-.009,phase:2.8,scale:.85,colours:["#7ec4a4","#ffe08a"]},{type:"rocks",scattered:46,clusters:[[-7.5,88,.8],[8.6,79,.6],[5.6,56,.6],[9.5,1.5,.6],[-3.2,-5,.7],[10,-14,.75],[-7.5,-27,.6],[6.8,-31,.5]]}],trees:[["sunny",-24,60,1.1],["green",25,60,1.15],["deep",-15,70,.95],["sunny",16,66,.9],["bamboo",35,76,.85],["green",-22,36,.9],["sunny",-18,60,1],["deep",34,93,1.2],["bamboo",-21,82,1],...[[-38,55],[-31,56.5],[-24,57],[28,51],[34.5,47.5],[40,43]].map(([e,t],a)=>["poplar",e,t,.82+a%3*.09]),["green",30,25,1.1],["bamboo",29,13,1.1],["deep",19.5,8,1.2],["bamboo",25,34,.9],["deep",-11,9,1.1],["green",36,18,1.2],["sunny",-9,-1,1.05],["green",-17,-13,1.05],["bamboo",19,-15,1],["willow",-15,gt+5,1.15],["willow",19,gt+6.5,1.2],["sunny",-27,-22,1.1],["willow",-34,gt-4,1.2],["bamboo",-24,-31,1.05],["sunny",-38,12,1.25],["green",-64,34,1.25],["sunny",44,58,1.3],["green",62,4,1.3],["deep",-62,-2,1.3],["willow",46,-46,1.2],["willow",-14,-112,1.2]],scatter:[{species:[["sunny",.36],["green",.3],["deep",.18],["poplar",.08],["bamboo",.08]],count:44,tries:900,gap:13,scale:[.78,.3],at:e=>[(e()-.5)*230,-45+e()*175],ok:(e,t,a)=>a.pathDistance(e,t)>=(t<12?13:16)&&a.buildingGap(e,t)>=0&&Bi.distance(e,t)>=8&&Vi.distance(e,t)>=5&&!(t>80&&e>-20&&e<24)},{species:[["sunny",.4],["green",.32],["deep",.2],["poplar",.08]],count:330,tries:6e3,gap:5.5,detail:"low",scale:(e,t)=>[t<-95?.8:1,.5],at:e=>{let t=e()*Math.PI*2,a=96+100*e()**.8;return[Math.cos(t)*a,Math.sin(t)*a]},ok:(e,t)=>Bi.distance(e,t)>=7,skip:(e,t)=>t<-95?.62:0},...[[-27,-129,10],[19,-130,8],[33,-126,9],[-46,-118,7],[56,-108,8]].map(([e,t,a])=>({species:"conifer",count:a,tries:80,gap:1.8,scale:[.55,.3],at:r=>[e+(r()-.5)*15,t+(r()-.5)*11],ok:(r,i)=>Bi.distance(r,i)>=3.5})),{species:"willow",fixed:[[jt.x+4.2,jt.z-1.4,.72]]},{species:"bush",fixed:[[jt.x-3.9,jt.z-1.2,.8],[jt.x+3.6,jt.z+1.4,.7],[jt.x-2.6,jt.z+2.6,.55]]},{species:"bush",fixed:[[-20.4,88.5,1.1],[18.5,90,1.1],[1.2,2.5,1.5],[-1.8,-12,1.2],[7.4,-13.5,1.1],[-5.5,-24,1],[14,42.5,1]]},{species:"bush",count:70,tries:1500,scale:[.8,.8],at:e=>[(e()-.5)*220,-55+e()*180],ok:(e,t,a)=>a.pathDistance(e,t)>=5&&!(e>-22&&e<8&&t>8&&t<46)&&a.clearMask(e,t)<=.05&&Bi.distance(e,t)>=3&&Vi.distance(e,t)>=2.5&&a.heightAt(e,t)>=-.19999999999999996}],flowers:[[-10,92,7,1500,"violet violet pink"],[-17,86,8,1500,"pink cream"],[-20,96,8,1200,"cream"],[10,92,7,1300,"cream cream pink"],[17,88,7,1100,"violet"],[6,100,5,420,"pink"],[-5,106,7,300,"cream violet"],[-10,76,6,1e3,"cream cream butter"],[-8,67,7,1300,"violet"],[12,72,7,1200,"pink pink cream"],[14,60,8,1500,"violet violet cream"],[-9,55,6,800,"pink cream"],[10,52,5,500,"cream"],[24,53,8,1200,"pink"],[-8,43,6,900,"cream daisy"],[-12,50,6,900,"pink cream"],[13,43.5,4,620,"violet cream"],[1,26,8,470,"violet violet cream"],[-3,19,8,380,"cream butter"],[7,33,4,900,"pink pink cream"],[13,34,4,620,"daisy"],[5,16,6,330,"violet cream"],[11,11,6,1500,"pink violet"],[-8,30,7,260,"cream violet"],[3,7,5,700,"cream butter"],[15,3,6,1100,"violet"],[13,-11,8,2e3,"pink pink cream"],[-8,-10,8,1500,"violet cream"],[9,-19,6,1400,"cream daisy"],[12,-25,5,900,"violet"],[-9,gt+9,7,1300,"pink cream"],[7,gt+8,5,800,"cream"],[14,gt+9,8,1500,"violet pink cream"],[-19,gt+10,7,1e3,"violet"],[-27,gt+16,10,1500,"pink cream"]],wildClumps:520,hero:"child",companions:["corgi"],lawns:[{x:-4,z:91.6,radius:2.4},{x:4.8,z:94.5,radius:1.6},{x:-2.2,z:95,radius:1.8}],residents:[{type:"reader",x:-4.4,z:90.5,yaw:.45,turns:!0},{type:"mochi",x:4.8,z:94.5,yaw:-.77},{type:"mushroom",x:-2.2,z:95,yaw:.88}],areas:[{id:"pond",at:[-25,70],bloom:{shade:"rgba(16, 92, 92, .5)",flowers:["lotus","daisy","butter"]},contains:(e,t)=>Vi.distance(e,t)<2.4},{id:"house",at:[31,69],bloom:{shade:"rgba(116, 62, 70, .5)",flowers:["pink","cream","violet"]},contains:(e,t)=>Math.hypot(e-Bo.x,t-Bo.z)<10.5},{id:"station",at:[36,47],bloom:{shade:"rgba(40, 88, 84, .5)",flowers:["daisy","butter","cream"]},contains:(e,t)=>Math.hypot(e-th.x,t-th.z)<9},{id:"home",at:[19,11],bloom:{shade:"rgba(120, 78, 24, .5)",flowers:["sunflower","cream","butter"]},contains:(e,t)=>Math.hypot(e-ko.x,t-ko.z)<19},{id:"island",bloom:{shade:"rgba(112, 66, 40, .5)",flowers:["lotus","butter","pink"]},contains:(e,t)=>Math.hypot(e-jt.x,t-jt.z)<5.4},{id:"lake",at:[3,-82],bloom:{shade:"rgba(14, 82, 74, .52)",flowers:["lotus","cream","pink"]},contains:(e,t)=>Bi.distance(e,t)<12},{id:"hill",at:[-20,104],bloom:{shade:"rgba(30, 84, 120, .5)",flowers:["daisy","violet","butter"]},contains:(e,t)=>t>66}],film:{length:60,logoUntil:2.7,cards:[[3.7,7.2,"hill"],[25.4,28.9,"home"],[45.4,49,"lake"]],route:[[1.4,98],[1.6,91],[.4,83],[-.2,72],[.6,60],[1.5,51],[1.2,46],[.9,42],[2.4,37.5],[5.2,31],[5.8,23],[5.2,15],[4,7],[4.4,-2],[4.8,-11],[2.8,-20],[.3,gt+7],[0,gt+2],[0,gt-4.2],[.9,gt-5.7],[3.1,gt-5.8],[4,gt-6.9],[4,gt-9.4],[3.1,gt-10.6],[.9,gt-10.7],[0,gt-11.9],[0,dr+1],[.2,dr-1.9]],walk:[[0,98],[2.5,97.9],[4,94.5],[8,84],[12,72.5],[16,60.5],[20,48.5],[22,43],[24,37.5],[26,32.5],[28,28.5],[30,25],[32,21.5],[34,16],[36,8.5],[38,1.5],[40,-5.5],[43.5,-20],[45.4,gt+5.6],[46.6,gt+1.6],[53.2,dr-1.88],[60,dr-1.9]],dog:[[0,.15,-1.5],[2.4,.15,-1.5],[4.4,1.5,-1.15],[24,1.5,-1.15],[26.5,2.6,.1],[35,2.6,.1],[37,1.3,-1.2],[44.6,1.3,-1.1],[46.2,1.9,0],[52.2,1.9,0],[54,.1,.95],[60,.1,.95]],camera:[[0,.33,.62,7,-2.6,13.2,32],[.9,.33,.66,7,-2.2,12.8,32],[2.2,.34,.74,8,-.6,12.4,32],[3.4,.38,.74,11,3,13.5,32],[5.2,.46,.64,20,17,17,32],[8,.49,.6,-10,27,19,32],[11.5,.5,.6,-30,25,19,32],[14.5,.5,.64,-16,17,18,32],[17.5,.48,.68,12,10,17,33],[20.5,.5,.64,30,17,17,33],[23.2,.52,.66,46,13,19,32],[26,.5,.79,62,-1.6,18.4,33],[28,.52,.82,76,-2.6,19.8,33],[30,.58,.82,88,-2.6,21,33],[32,.64,.825,90,-2.4,20.8,33],[34,.6,.79,70,-2,17,33],[36,.645,.69,27,5,15.5,33],[38,.52,.6,6,22,19,32],[40.5,.5,.6,-16,27,19,32],[43.5,.5,.62,-10,25,19,32],[46,.555,.605,13,30,20,32],[48,.515,.575,1,37,20,32],[50,.52,.56,4,44,20,32],[52,.5,.685,9,10,14.6,33],[54,.56,.71,-14,3,15,33],[56,.66,.73,-104,5,14.5,33],[58,.66,.73,-140,3.4,14.2,33],[60,.66,.73,-158,2.6,14,33]]}},cliff:kx},Ru=new URLSearchParams(location.search).get("map"),rh=Object.hasOwn(ah,Ru)?Ru:"meadow",Ne=ah[rh],Vx=_m({GRID:()=>Ho,HALF:()=>Ea,WATER_Y:()=>Ja,WORLD:()=>ur,aloft:()=>sh,areaAt:()=>fh,buildingGap:()=>$x,buildings:()=>jr,clearMask:()=>vl,cleared:()=>ku,curve:()=>kn,deckAt:()=>qr,filmRoute:()=>yl,groundAt:()=>fi,heightAt:()=>je,heightTex:()=>jo,heights:()=>Sr,houseAt:()=>ml,inBuilding:()=>dh,lanes:()=>Pu,maskTex:()=>Wi,onDeck:()=>Hi,outOfReach:()=>xl,pathDistance:()=>Yx,pathMask:()=>qo,rides:()=>oh,sandMask:()=>hh,shoreDistance:()=>Nu,standable:()=>uh,track:()=>Et,trackDistance:()=>Ou,waterDistance:()=>Fu,waterLevel:()=>Yr,waters:()=>Go,wet:()=>pi}),{lake:ui,island:Gi,land:fl}=Ne,Vo=Ne.ponds??[],Go=[ui,...Vo].filter(Boolean),ur=Ne.size,Ho=Ne.size,Ea=ur/2,Ja=Ne.water,kn=e=>{let t=new Cn(e.map(([a,r])=>new D(a,0,r)),!1,"catmullrom",.5);return t.arcLengthDivisions=600,t},ih=Ne.paths.map(e=>({width:e.width,quiet:e.quiet,curve:kn(e.points)})),Cu=kn(Ne.film.route),Pu=ih.map(({width:e,curve:t})=>({width:e,points:t.getSpacedPoints(Math.ceil(t.getLength()/2)).map(a=>[a.x,a.z])}));function Gx(e,t){let a=(ua(e/90+3.7,t/90+1.3,3)-.5)*4;a+=(ua(e/22+9.1,t/22+4.4,2)-.5)*.6;for(let i of Ne.hills)a+=i.height*Math.exp(-((e-i.x)**2+(t-i.z)**2)/(2*i.radius*i.radius));let r=Je(Ne.rim.from,Ne.rim.to,Math.hypot(e,t));return a+r*r*(Ne.rim.height+Ne.rim.rough*ua(e/60+20,t/60+20,3))}var Lu=fl?.height??Gx,jr=Ne.buildings.map(e=>({...e,spec:Nx[e.type],y:Lu(e.x,e.z)}));function Du(e,t){let a=Lu(e,t);for(let o of jr)o.spec.level&&(a=Ce(a,o.y,1-Je(...o.spec.level,Math.hypot(e-o.x,t-o.z))));for(let{level:o,distance:s}of Vo){let l=s(e,t);l<6&&(a=Ce(a,l>0?o+.22*l:Math.max(o+.4*l,o-1.5),1-Je(1.2,6,l)))}if(!ui)return a;let r=ui.distance(e,t),i=r>0?Ja+.2*r:Math.max(Ja+.25*r,Ja-3.2);a=Ce(a,i,1-Je(3,16,r));let n=Math.hypot(e-Gi.x,(t-Gi.z)*1.3)/Gi.r;return n<1.6?Math.max(a,Ja+.95*(1-n*n)):a}var fr=Ho+1,Sr=new Float32Array(fr*fr);for(let e=0;e<fr;e++)for(let t=0;t<fr;t++)Sr[e*fr+t]=Du(-Ea+t,-Ea+e);var Wo=new Float32Array(Sr.length).fill(1/0),Et=Ne.rail?Bx(Ne.rail.points,(e,t)=>Math.max(Du(e,t),Ja+.75)):null;if(Et){let e=new Float32Array(Sr.length);for(let t=0;t<Et.length;t+=.5){let a=Et.at(t);for(let r=Math.floor(a.z+Ea)-9;r<=a.z+Ea+9;r++)for(let i=Math.floor(a.x+Ea)-9;i<=a.x+Ea+9;i++){let n=Math.hypot(i-Ea-a.x,r-Ea-a.z),o=r*fr+i;n<Wo[o]&&([Wo[o],e[o]]=[n,a.y])}}for(let t=0;t<Sr.length;t++)Wo[t]<9&&(Sr[t]=Ce(e[t],Sr[t],Je(2.9,9,Wo[t])))}for(let e of jr)e.spec.beside==="track"&&(e.y=Et.at(Et.nearest(e.x,e.z)).y);function Iu(e,t,a){let r=ze(t+Ea,0,ur-.001),i=ze(a+Ea,0,ur-.001),n=Math.floor(r),o=Math.floor(i),s=r-n,l=i-o,h=o*fr+n,c=e[h],d=e[h+1],u=e[h+fr],f=e[h+fr+1];return c+(d-c)*s+(u-c)*l+(c-d-u+f)*s*l}var je=(e,t)=>Iu(Sr,e,t),nh=({x:e,z:t,r:a,width:r,depth:i,y:n},o)=>({x:e,z:t,r:a,width:r,z0:t+i/2,z1:t-i/2,y:n,open:o}),Hx=[...(Ne.decks??[]).map(e=>nh(e,!1)),...(Ne.jetty??[]).map(e=>nh(e,!0)),...Ne.terrace?[nh(Ne.terrace,!0)]:[]],qr=(e,t)=>Hx.find(a=>a.r?Math.hypot(e-a.x,t-a.z)<a.r:Math.abs(e-a.x)<a.width/2&&t<a.z0&&t>a.z1),Hi=(e,t)=>!!qr(e,t),Xo=.45,Wx=1.3,zu=jr.filter(e=>e.spec.floors),oh=[],pl=(e,t,a)=>e.r?Math.hypot(t-e.x,a-e.z)<=e.r:t>=e[0]&&t<=e[2]&&a>=e[1]&&a<=e[3],ml=(e,t)=>zu.find(a=>{let[r,i]=ki(a,e,t);return a.spec.inside.some(n=>pl(n,r,i))});function fi(e,t,a=-1/0){let r=je(e,t),i=qr(e,t),n=i?Math.max(r,i.y):Et&&Iu(Wo,e,t)<1.3?r+.22:r;for(let o of zu){let[s,l]=ki(o,e,t);if(Math.hypot(s,l)>9)continue;let{floors:h,stairs:c}=o.spec,d=h.filter(({on:u})=>pl(u,s,l)).map(({y:u})=>u);c&&pl(c.box,s,l)&&d.push(c.y(s));for(let u of d)o.y+u>n&&o.y+u<=a+Xo&&(n=o.y+u)}for(let o of oh){let s=o.surface(e,t);s!==null&&s>n&&s<=a+Xo&&(n=s)}return n}var sh=({x:e,z:t,ground:a,swimming:r})=>Hi(e,t)||!r&&a-je(e,t)>.25,jo=new bo(Uint16Array.from(Sr,ng.toHalfFloat),fr,fr,cs,Lr);jo.magFilter=jo.minFilter=Ua,jo.needsUpdate=!0;var Ga=1024,gl=document.createElement("canvas");gl.width=gl.height=Ga;function Xx(e){let t=Ga/ur,a=(s,l)=>[(s/ur+.5)*Ga,(l/ur+.5)*Ga],r=s=>{e.beginPath(),s.forEach(([l,h],c)=>c?e.lineTo(...a(l,h)):e.moveTo(...a(l,h)))},i=(s,l)=>Array.from({length:181},(h,c)=>{let d=c/180*Math.PI*2,u=s.radius(d)+l;return[s.x+Math.cos(d)*u,s.z+Math.sin(d)*u]}),n=(s,l,h)=>{e.filter=`blur(${h}px)`,e.fillStyle=l,r(s),e.closePath(),e.fill(),e.filter="none"},o=s=>{e.globalCompositeOperation="source-over",e.filter="blur(2px)",e.fillStyle="#000",e.beginPath(),e.ellipse(...a(Gi.x,Gi.z),(Gi.r-s)*t,(Gi.r-s)/1.3*t,0,0,Math.PI*2),e.fill(),e.filter="none",e.globalCompositeOperation="lighter"};e.fillStyle="#000",e.fillRect(0,0,Ga,Ga),e.globalCompositeOperation="lighter",e.lineCap=e.lineJoin="round";for(let{curve:s,width:l}of ih){let h=Math.ceil(s.getLength()),c=Array.from({length:h+1},(d,u)=>s.getPointAt(u/h)).map(d=>[d.x,d.z]);for(let[d,u]of[[1.9,.14],[1.5,.2],[1.15,.3],[.8,.45],[.45,.5]])e.strokeStyle=`rgba(255,0,0,${u})`,e.lineWidth=l*d*t,r(c),e.stroke()}ui&&(n(i(ui,.5),"rgb(0,255,0)",2),o(.7));for(let s of Vo)n(i(s,.3),"rgb(0,255,0)",1.5);for(let s of jr)s.spec.noGrass&&n(s.spec.noGrass.map(([l,h])=>Ka(s,l,h)),"rgb(0,255,0)",2);ui&&(n(i(ui,2.4),"rgb(0,0,255)",4),o(.9));for(let s of Vo)n(i(s,.75),"rgb(0,0,255)",2);for(let{x:s,z:l,radius:h}of Ne.lawns??[]){let c=e.createRadialGradient(...a(s,l),0,...a(s,l),h*t);c.addColorStop(.45,"rgb(0,82,0)"),c.addColorStop(1,"rgb(0,0,0)"),e.fillStyle=c,e.fillRect(...a(s-h,l-h),h*2*t,h*2*t)}Et&&(e.strokeStyle="rgb(0,255,0)",e.lineWidth=3.4*t,r([...Et.samples,Et.samples[0]].map(s=>[s.x,s.z])),e.stroke());for(let{x:s,z:l,clear:h}of Ne.props)h&&(e.fillStyle="rgb(0,255,0)",e.beginPath(),e.arc(...a(s,l),h*t,0,Math.PI*2),e.fill());if(Ne.stream&&(e.strokeStyle="rgb(0,255,0)",e.lineWidth=(Ne.stream.width+.5)*t,r(kn(Ne.stream.points).getSpacedPoints(120).map(s=>[s.x,s.z])),e.stroke()),fl){e.globalCompositeOperation="source-over";let s=new Path2D;s.rect(0,0,Ga,Ga);let l=new Path2D;fl.outline(-.8).forEach(([h,c],d)=>d?l.lineTo(...a(h,c)):l.moveTo(...a(h,c))),l.closePath(),s.addPath(l),e.fillStyle="rgb(0,255,0)",e.fill(s,"evenodd")}}var Uu=gl.getContext("2d",{willReadFrequently:!0});Xx(Uu);var jx=Uu.getImageData(0,0,Ga,Ga).data,Wi=new Hs(gl);Wi.flipY=!1,Wi.colorSpace="",Wi.generateMipmaps=!1,Wi.minFilter=Wi.magFilter=Ua;var lh=(e,t,a)=>{let r=ze(Math.floor((e/ur+.5)*Ga),0,1023);return jx[(ze(Math.floor((t/ur+.5)*Ga),0,1023)*Ga+r)*4+a]/255},qo=(e,t)=>lh(e,t,0),vl=(e,t)=>lh(e,t,1),hh=(e,t)=>lh(e,t,2),Nu=(e,t)=>Go.reduce((a,r)=>Math.min(a,r.distance(e,t)),1/0),Yr=(e,t)=>Go.find(a=>a.distance(e,t)<2&&je(e,t)<a.level)?.level??-1/0,pi=(e,t)=>!qr(e,t)&&Yr(e,t)-je(e,t)>.12,ch=Ne.stream?.points.at(-1),Fu=(e,t)=>Math.min(ui?.distance(e,t)??1/0,...Vo.map(a=>a.distance(e,t)+17),ch?Math.hypot(e-ch[0],t-ch[1])-14:1/0),Ou=Et?.distance??(()=>1/0),xl=(e,t)=>Math.hypot(e,t)>Ne.limit||(fl?.distance(e,t)??1)<.35,qx=[Cu,...ih.filter(e=>!e.quiet).map(e=>e.curve)].flatMap(e=>Array.from({length:81},(t,a)=>e.getPointAt(a/80)));function Yx(e,t){let a=1/0;for(let r of qx)a=Math.min(a,Math.hypot(r.x-e,r.z-t));return a}var $x=(e,t)=>Math.min(...jr.map(a=>Math.hypot(e-a.x,t-a.z)-(a.spec.treeGap??0))),ku=(e,t)=>jr.some(a=>Math.hypot(e-a.x,t-a.z)<(a.spec.clearing??0)),dh=(e,t,a)=>jr.some(r=>{let[i,n]=ki(r,e,t);if(Math.hypot(i,n)>12)return!1;let o=a===void 0?0:a-r.y,{solid:s,round:l=[],stairs:h}=r.spec;return h&&pl(h.box,i,n)&&o+Xo<h.y(i)||l.some(({x:c,z:d,from:u=0,to:f,until:m=1/0,high:x=1/0})=>{let v=Math.hypot(i-c,n-d);return v>u&&v<f&&i<m&&o+Xo<x})?!0:s.some(([c,d,u,f,m=-1/0,x=1/0])=>i>c&&i<u&&n>d&&n<f&&o+Wx>m&&o+Xo<x)}),uh=(e,t,a)=>Hi(e,t)||!(xl(e,t)||dh(e,t,a)),fh=(e,t)=>Ne.areas.find(a=>a.contains(e,t))??null,yl=Cu;function mi(e,t=!1){let a=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),n={},o={},s=e[0].morphTargetsRelative,l=new He,h=0;for(let c=0;c<e.length;++c){let d=e[c],u=0;if(a!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(d.attributes[f]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(a)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(a){let c=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+c);c+=e[u].attributes.position.count}l.setIndex(d)}for(let c in n){let d=Bu(n[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in o){let d=o[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][u]);let m=Bu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function Bu(e){let t,a,r,i=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=c.itemSize),a!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*a}let o=new t(n),s=new ht(o,a,r),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let d=l/a;for(let u=0,f=c.count;u<f;u++)for(let m=0;m<a;m++){let x=c.getComponent(u,m);s.setComponent(u+d,m,x)}}else o.set(c.array,l);l+=c.count*a}return i!==void 0&&(s.gpuType=i),s}function Zx(e,t=1e-4){t=Math.max(t,2**-52);let a={},r=e.getIndex(),i=e.getAttribute("position"),n=r?r.count:i.count,o=0,s=Object.keys(e.attributes),l={},h={},c=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let p=0,y=s.length;p<y;p++){let g=s[p],_=e.attributes[g];l[g]=new _.constructor(new _.array.constructor(_.count*_.itemSize),_.itemSize,_.normalized);let S=e.morphAttributes[g];S&&(h[g]||(h[g]=[]),S.forEach((b,T)=>{let A=new b.array.constructor(b.count*b.itemSize);h[g][T]=new b.constructor(A,b.itemSize,b.normalized)}))}let f=t*.5,m=10**Math.log10(1/t),x=f*m;for(let p=0;p<n;p++){let y=r?r.getX(p):p,g="";for(let _=0,S=s.length;_<S;_++){let b=s[_],T=e.getAttribute(b),A=T.itemSize;for(let w=0;w<A;w++)g+=`${~~(T[d[w]](y)*m+x)},`}if(g in a)c.push(a[g]);else{for(let _=0,S=s.length;_<S;_++){let b=s[_],T=e.getAttribute(b),A=e.morphAttributes[b],w=T.itemSize,E=l[b],C=h[b];for(let R=0;R<w;R++){let I=d[R],z=u[R];if(E[z](o,T[I](y)),A)for(let U=0,k=A.length;U<k;U++)C[U][z](o,A[U][I](y))}}a[g]=o,c.push(o),o++}}let v=e.clone();for(let p in e.attributes){let y=l[p];if(v.setAttribute(p,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),p in h)for(let g=0;g<h[p].length;g++){let _=h[p][g];v.morphAttributes[p][g]=new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)}}return v.setIndex(c),v}var Pa=e=>({value:new Le(e)}),Vu=(e,t,a)=>({value:new Le().setRGB(e,t,a)}),ph={index:0},Fe={uTime:{value:0},uHeightTex:{value:jo},uMaskTex:{value:Wi},uPixel:{value:2/1080},uFarCenter:{value:new D},uWake:{value:null},uLifted:{value:new Ft},uLift:{value:0},uBathers:{value:Array.from({length:6},()=>new D)},uSunDir:{value:new D(0,1,0)},uSunTint:Pa("#ffffff"),uShadeTint:Pa("#ffffff"),uDiscDir:{value:new D(0,0,-1)},uHazeCool:Pa("#c9e7e8"),uHazeWarm:Pa("#c9e7e8"),uHazeFar:{value:700},uMistLit:Pa("#ffffff"),uMistShade:Pa("#d5e6ee"),uWindDir:{value:new le(1,.45).normalize()},uWindPower:{value:1},uShadowMap:{value:null},uShadowMatrix:{value:new it},uShadowTexel:{value:1/4096},uGrassBaseA:Pa("#33885a"),uGrassBaseB:Pa("#55a24c"),uGrassTipA:Pa("#86c25a"),uGrassTipB:Pa("#cfe072"),uDirtA:Pa("#cbbc84"),uDirtB:Pa("#b5aa70"),uSandA:Pa("#ecdfb4"),uSandB:Pa("#d9c796"),uGrassShadow:Vu(.15,.42,.84),uSoftShadow:Vu(.3,.45,.62)},Yo=`
float gHash(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float gNoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x),
             mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,Gu=`
uniform float uGone;
float sieve(vec2 p){
  vec2 a = mod(floor(p), 2.0), b = mod(floor(p * 0.5), 2.0);
  return (a.x * 2.0 + a.y * 3.0 - 4.0 * a.x * a.y) * 0.25 + (b.x * 2.0 + b.y * 3.0 - 4.0 * b.x * b.y) * 0.0625 + 0.03125;
}
`,mh=`
uniform sampler2D uHeightTex, uMaskTex;
float groundHeight(vec2 wp){ return texture2D(uHeightTex, (wp + ${(Ea+.5).toFixed(1)}) / ${(ur+1).toFixed(1)}).r; }
vec4 groundMask(vec2 wp){ return texture2D(uMaskTex, wp / ${ur.toFixed(1)} + 0.5); }
`,$o=`
uniform vec2 uWindDir;
uniform float uWindPower;
float gustAt(vec2 wp){ return gNoise(wp * 0.06 - uTime * uWindDir * 0.55); }
`,_l=`
uniform sampler2D uWake;
vec2 wakeAt(vec2 wp){ return texture2D(uWake, wp / ${40 .toFixed(1)}).xy; }
`,gh=`
vec2 bendArc(float h, float t, float bend){   // returns (along, up)
  return h * vec2(1.0 - cos(bend * t), sin(bend * t)) / bend;
}
`,vh=`
float cutout(float a, vec2 texel){
  vec2 dx = dFdx(texel), dy = dFdy(texel);
  a *= 1.0 + 0.25 * max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));
  return clamp((a - 0.5) / max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0);
}
`,xh=`
uniform float uPixel;
float pixelAt(vec3 world){ return distance(world, cameraPosition) * uPixel / projectionMatrix[1][1]; }
`,bl=`
uniform vec3 uGrassBaseA, uGrassBaseB, uGrassTipA, uGrassTipB;
void grassColours(vec2 wp, float patchN, float patchN2, float vary, out vec3 base, out vec3 tip){
  base = mix(uGrassBaseA, uGrassBaseB, patchN);
  tip = mix(uGrassTipA, uGrassTipB, clamp(patchN * 0.65 + patchN2 * 0.35 + vary, 0.0, 1.0));
  vec2 w = wp + (vec2(gNoise(wp * 0.22), gNoise(wp * 0.22 + 31.0)) - 0.5) * 5.0;
  float cool = smoothstep(0.50, 0.66, gNoise(w * 0.085 + 21.0));
  float warm = smoothstep(0.47, 0.64, gNoise(w * 0.10 + 5.0)) * (1.0 - cool);
  base = mix(base, vec3(0.030, 0.225, 0.130), cool * 0.6);
  tip  = mix(tip,  vec3(0.135, 0.440, 0.190), cool * 0.62);
  base = mix(base, vec3(0.250, 0.480, 0.095), warm * 0.7);
  tip  = mix(tip,  vec3(0.720, 0.800, 0.235), warm * 0.75);
}
`,Hu=`
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform float uShadowTexel;
uniform vec3 uSunTint, uShadeTint;
float sunTexel(vec2 uv, float z){ return step(z, unpackRGBAToDepth(texture2D(uShadowMap, uv))); }
float sunBilinear(vec2 uv, float z){
  vec2 p = uv / uShadowTexel - 0.5;
  vec2 f = fract(p);
  vec2 b = (floor(p) + 0.5) * uShadowTexel;
  vec2 e = vec2(uShadowTexel, 0.0);
  return mix(mix(sunTexel(b, z), sunTexel(b + e.xy, z), f.x), mix(sunTexel(b + e.yx, z), sunTexel(b + e.xx, z), f.x), f.y);
}
bool sunCoord(vec3 world, vec3 normal, out vec3 c){
  c = (uShadowMatrix * vec4(world + normal * 0.05, 1.0)).xyz;
  c.z -= 0.0006;
  return all(greaterThan(c.xy, vec2(0.001))) && all(lessThan(c.xy, vec2(0.999))) && c.z < 1.0;
}
/** 1 in the sun, 0 in shadow. Cheap: for plants, once per vertex. */
float sunlight(vec3 world){
  vec3 c;
  return sunCoord(world, vec3(0.0, 1.0, 0.0), c) ? sunBilinear(c.xy, c.z) : 1.0;
}
/** The same with a softer edge: for surfaces, per pixel. */
float sunlightSoft(vec3 world, vec3 normal){
  vec3 c;
  if (!sunCoord(world, normal, c)) return 1.0;
  vec2 o = vec2(uShadowTexel * 0.9);
  return 0.25 * (sunBilinear(c.xy + o, c.z) + sunBilinear(c.xy - o, c.z)
               + sunBilinear(c.xy + vec2(o.x, -o.y), c.z) + sunBilinear(c.xy + vec2(-o.x, o.y), c.z));
}
/** Paint: one colour in the sun, another in the shade, both tinted by the day. */
vec3 paint(vec3 lit, vec3 shade, float sun){ return mix(shade * uShadeTint, lit * uSunTint, sun); }
`;function oa({name:e,uniforms:t={},vertexHead:a="",vertex:r,fragmentHead:i="",fragment:n,...o}){return new ia({name:e,fog:!0,...o,uniforms:{...Ds.clone(xe.fog),...Fe,...t},vertexShader:`
      #include <common>
      #include <packing>
      #include <fog_pars_vertex>
      uniform float uTime;
      ${Yo}
      ${Hu}
      ${a}
      void main(){
        vec3 world;
        ${r}
        vec4 mvPosition = viewMatrix * vec4(world, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <packing>
      #include <fog_pars_fragment>
      uniform float uTime;
      ${Yo}
      ${Hu}
      ${i}
      void main(){
        vec4 color;
        ${n}
        gl_FragColor = color;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}var Bn=new bo(new Uint8Array(16).map((e,t)=>t<8?0:t<12?140:255),16,1,cs);Bn.minFilter=Bn.magFilter=Ya,Bn.needsUpdate=!0;var Vn=new Map;function pe(e,t={}){let a=e+JSON.stringify(t);return Vn.has(a)||Vn.set(a,new Zs({color:e,gradientMap:Bn,...t})),Vn.get(a)}function La(e,t,a,r,i=0){let n=["lined",e,t,a,r,i].join();if(Vn.has(n))return Vn.get(n);let o=new Zs({color:e,gradientMap:Bn}),s=a.toFixed(3);return o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <color_fragment>",`#include <color_fragment>
      float ln = fract(vLP.${t} / ${s});
      float lw = fwidth(vLP.${t} / ${s});
      diffuseColor.rgb *= 1.0 - ${r.toFixed(2)} * smoothstep(0.16 + lw, 0.16, ln) * (1.0 - smoothstep(0.25, 0.7, lw));
      ${i?`float rn = vLP.y / ${i.toFixed(3)};
      float rw = fwidth(rn);
      float tile = fract(sin(dot(vec2(floor(rn), floor(vLP.${t} / ${s})), vec2(12.9898, 78.233))) * 43758.5453);
      diffuseColor.rgb *= 1.0 - (0.16 * smoothstep(0.2 + rw, 0.2, fract(rn)) + (tile - 0.5) * 0.14) * (1.0 - smoothstep(0.25, 0.7, rw));`:""}`)},o.customProgramCacheKey=()=>`lined-${t}-${a}-${r}-${i}`,Vn.set(n,o),o}var Kx=e=>new Zs({map:e,gradientMap:Bn});function Wu(e,t){let a=e.clone(),r=`${e.customProgramCacheKey()}-vanishing`;return a.onBeforeCompile=(i,n)=>{e.onBeforeCompile(i,n),i.uniforms.uGone=t,i.fragmentShader=`${Gu}
${i.fragmentShader.replace("void main() {",`void main() {
  if (sieve(gl_FragCoord.xy) < uGone) discard;`)}`},a.customProgramCacheKey=()=>r,a}var yh=(e,{edge:[t,a],sheen:[r,i],rim:n,grime:o=0,gone:s=null})=>oa({name:e,uniforms:s?{uGone:s}:{},side:2,vertexHead:`
    attribute vec3 aLit, aShade;
    attribute float aGlow, aOpen;
    varying vec3 vLocal, vWorld, vNrm, vLit, vShade;
    varying float vGlow, vOpen;`,vertex:`
    world = vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vNrm = mat3(modelMatrix) * normal;
    vLocal = position; vLit = aLit; vShade = aShade; vGlow = aGlow; vOpen = aOpen;`,fragmentHead:`
    varying vec3 vLocal, vWorld, vNrm, vLit, vShade;
    varying float vGlow, vOpen;
    uniform vec3 uSunDir;
    ${s?Gu:""}`,fragment:`
    ${s?"if (sieve(gl_FragCoord.xy) < uGone) discard;":""}
    vec3 n = normalize(vNrm) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 eye = normalize(cameraPosition - vWorld);
    // the edge of the shade wanders a little, like a loaded brush
    float brush = gNoise(vLocal.xy * 24.0 + vLocal.z * 17.0) - 0.5;
    float sun = smoothstep(${t.toFixed(2)}, ${a.toFixed(2)}, dot(n, uSunDir) + brush * 0.1) * sunlightSoft(vWorld, n);
    // folds and corners get less of the sky
    float open = smoothstep(0.1, 0.95, vOpen);
    float soot = ${o.toFixed(2)} * (0.55 * smoothstep(1.5, 0.2, vLocal.y) + 0.45 * smoothstep(0.35, 0.8, gNoise(vLocal.zy * vec2(1.3, 3.1) + vLocal.x)));
    vec3 lit = vLit * (1.0 - soot) * (1.0 + brush * 0.035) * mix(vec3(0.83, 0.74, 0.76), vec3(1.0), open);
    vec3 dim = vShade * (1.0 - soot * 0.7) * mix(vec3(0.66, 0.6, 0.7), vec3(1.0), open);
    // clay keeps more of its own colour in the shade than rock or grass
    vec3 own = mix(vec3(dot(uShadeTint, vec3(0.333))), vec3(1.0), 0.12) / max(uShadeTint, vec3(0.05));
    vec3 warm = mix(vec3(1.0), 1.0 / max(uSunTint, vec3(0.05)), 0.42);   // white stays whiter than the clouds behind it
    vec3 c = paint(lit * warm, dim * mix(vec3(1.0), own, 0.62) * (1.0 + max(n.y, 0.0) * 0.16), sun);   // and a little sky
    c += vec3(0.02, 0.05, 0.015) * max(-n.y, 0.0) * open;                        // green bounce off the grass
    c += lit * uSunTint * pow(max(dot(n, normalize(eye + uSunDir)), 0.0), ${r.toFixed(1)}) * ${i.toFixed(2)} * sun;
    float rim = pow(1.0 - max(dot(n, eye), 0.0), 3.0);
    c = mix(c, min(lit * uSunTint * 1.12 + 0.04, vec3(1.0)), rim * (0.14 + 0.3 * sun) * open * ${n.toFixed(2)});
    color = vec4(mix(c, vLit * 1.25, vGlow), 1.0);`}),Xu=yh("clay",{edge:[-.16,.52],sheen:[18,.1],rim:1}),Jx=yh("enamel",{edge:[-.02,.24],sheen:[34,.34],rim:.35,grime:.3}),Zo=e=>yh("masonry",{edge:[.02,.2],sheen:[20,.05],rim:.25,gone:e}),ju=e=>new Le(e).toArray();function Qx(e,[t,a],{glow:r=!1,open:i=1}={}){let n=e.getAttribute("position"),o=s=>new ht(new Float32Array(n.count*s.length).map((l,h)=>s[h%s.length]),s.length);if(e.setAttribute("aLit",o(ju(t))),e.setAttribute("aShade",o(ju(a))),e.setAttribute("aGlow",o([+!!r])),!e.hasAttribute("aOpen")){let s=typeof i=="number"?()=>i:i;e.setAttribute("aOpen",new ht(Float32Array.from({length:n.count},(l,h)=>s(n.getX(h),n.getY(h),n.getZ(h))),1))}return e}var Lt=class{parts=[];constructor(e,{material:t=Xu,...a}={}){this.palette=e,this.material=t,this.options=a}add(e,...t){let[a,r,i]=this.palette[e];for(let n of t)this.parts.push(Qx(n,[a,r],{...this.options,...i}));return this}build({cast:e=!0,receive:t=!1}={}){let a=new We(mi(this.parts),this.material);return a.castShadow=e,a.receiveShadow=t,a}};function j(e){let t=e.index?e.toNonIndexed():e;for(let a of Object.keys(t.attributes))a!=="position"&&a!=="normal"&&t.deleteAttribute(a);return t}var N=(e,t,a,r=0,i=0,n=0)=>j(new ct(e,t,a).translate(r,i,n)),oe=(e,t,a,r=0,i=0,n=0,o=10)=>j(new De(e,t,a,o).translate(r,i,n)),_e=(e,t=0,a=0,r=0,i=1,n=1,o=1,s=16)=>j(new wt(e,s,Math.round(s*.7)).scale(i,n,o).translate(t,a,r));function Aa(e,t,a){return j(new Ui(new yr(e.map(([r,i])=>new le(r,i))),{depth:a-t,bevelEnabled:!1}).translate(0,0,t))}function qu([e,t],[a,r],i,n,o){let s=new ct(Math.hypot(a-e,r-t),i,n);return s.rotateZ(Math.atan2(r-t,a-e)),s.translate((e+a)/2,(t+r)/2,o),j(s)}var qt=class{constructor(e){this.materials=e,this.parts={}}add(e,...t){return(this.parts[e]||=[]).push(...t),this}build({cast:e=!0,receive:t=!0}={}){let a=new tt;for(let[r,i]of Object.entries(this.parts)){let n=new We(mi(i),this.materials[r]);n.name=r,n.castShadow=e,n.receiveShadow=t,a.add(n)}return a}},Tr=[{id:"perch",share:20,size:[10,22],long:.92,tall:1.05,tail:"fork",marks:"bars",colours:[["#a9b86a","#66805c"],["#f6eec0","#c9b69a"],["#e9a25f","#a9655a"],["#7d8f55","#4f6650"]]},{id:"carp",share:13,size:[25,60],long:1.04,tall:1.12,tail:"fork",marks:"scales",colours:[["#dba653","#9a6a52"],["#fbe6b0","#cfae8f"],["#e58b52","#a35a52"],["#b98340","#7d5646"]]},{id:"catfish",share:9,size:[20,50],long:1.2,tall:.78,tail:"round",whiskers:!0,colours:[["#7f8aa0","#4d546f"],["#e9e4dd","#aaa3b5"],["#6a7590","#434a66"],["#5f6a84","#3d4560"]]},{id:"goldfish",share:14,size:[6,16],long:.8,tall:1.15,tail:"fan",colours:[["#ff9d4d","#c9624c"],["#ffd79a","#d99f78"],["#ffb877","#d27c5c"],["#ff9d4d","#c9624c"]]},{id:"koi",share:5,size:[30,70],long:1.1,tall:.95,tail:"fork",marks:"patches",whiskers:!0,colours:[["#fffaf2","#cdc0d2"],["#fffdf8","#d5cadb"],["#ffe7da","#d2aebb"],["#f4745c","#b84a58"]]},{id:"snakehead",share:8,size:[25,65],long:1.3,tall:.72,tail:"round",marks:"spots",colours:[["#8f7b5e","#5c4d4e"],["#f0e2c2","#baa393"],["#a08a67","#675655"],["#57493f","#3d343a"]]},{id:"gourami",share:14,size:[8,18],long:.82,tall:1.25,tail:"fan",marks:"bars",colours:[["#7cc4c6","#4a8398"],["#d8f1e6","#9cbcc0"],["#c6aff2","#8a78b8"],["#5a9fb4","#3b7089"]]},{id:"tilapia",share:11,size:[18,38],long:.96,tall:1.22,tail:"round",colours:[["#f8a59a","#bb6a7a"],["#ffe6dc","#d6b0b6"],["#f48b86","#b25a6e"],["#f8a59a","#bb6a7a"]]},{id:"moonfish",share:1.5,size:[20,40],long:.85,tall:1.35,tail:"fan",marks:"spots",glow:!0,colours:[["#fff1b8","#ffe08a"],["#fffbe2","#fff0b4"],["#bfe3ff","#93bdf0"],["#ffd777","#f0b85c"]]},{id:"boot",share:3.5},{id:"duck",share:2}],ey=Tr.filter(e=>e.size).length;function ty(e=Math.random){let t=e()*Tr.reduce((i,n)=>i+n.share,0),a=Math.max(0,Tr.findIndex(i=>(t-=i.share)<0)),{size:r}=Tr[a];return{kind:a,size:r?Math.round(r[0]+(r[1]-r[0])*e()**1.7):0}}var ay=({kind:e,size:t})=>Tr[e].size?.3+.0062*t:.56,Ml=(e,t,a,r,i,n,o,s=0)=>j(new wt(e,14,10).scale(i,n,o).rotateZ(s).translate(t,a,r));function ry(e,t,a){let r=e.getAttribute("position");["aLit","aShade"].forEach((i,n)=>{let[o,s]=[e.getAttribute(i),new Le(t[n])],l=new Le;for(let h=0;h<r.count;h++)l.fromBufferAttribute(o,h).lerp(s,Je(.016,-.016,r.getY(h)-a(r.getX(h)))).toArray(o.array,h*3)})}function iy({long:e,tall:t,tail:a,marks:r,whiskers:i,glow:n,colours:[o,s,l,h]}){let c=n?[{glow:!0}]:[],d=new Lt({back:[...o,...c],fin:[...l,...c],mark:[...h,...c],white:["#ffffff","#d9d2e6"],ink:["#3a2c36","#2a2130"],blush:["#f9a9a0","#d08490"]}),[u,f,m]=[.34*e,.2*t,.13],x=p=>Math.sqrt(Math.max(0,1-(p/u)**2));d.add("back",_e(1,0,0,0,u,f,m,40)),ry(d.parts.at(-1),s,p=>f*(-.2+.16*(p/u)**2)),d.add("back",Ml(1,-u*.86,0,0,u*.34,f*.42,m*.5));let v=-u*1.04;if(a==="fan")for(let[p,y]of[[.75,1],[.25,1.12],[-.25,1.12],[-.75,1]])d.add("fin",j(new wt(1,12,8).scale(.145*y,.062,.018).translate(-.12*y,0,0).rotateZ(-p).translate(v,0,0)));else for(let p of[-1,1])d.add("fin",j(new wt(1,12,8).scale(.12,.058,.02).translate(-.09,0,0).rotateZ(-p*(a==="fork"?.72:.34)).translate(v,0,0)));d.add("fin",Ml(1,-u*.12,f*.95,0,u*.5,f*.34,.018,-.12),Ml(1,-u*.42,-f*.86,0,u*.24,f*.28,.016,.4));for(let p of[-1,1]){d.add("fin",j(new wt(1,12,8).scale(.075,.042,.014).translate(-.06,0,0).rotateZ(.55).rotateY(p*.5).translate(u*.28,-f*.28,p*m*.88))),d.add("white",_e(.042,u*.62,f*.24,p*m*.66,1,1,.6,14)),d.add("ink",_e(.027,u*.65,f*.24,p*(m*.66+.017),1,1,.5,12)),d.add("white",_e(.009,u*.65+.009,f*.24+.012,p*(m*.66+.03),1,1,.5,8)),d.add("blush",_e(.026,u*.48,-f*.12,p*m*.83,1.2,.8,.3,10));let y=(g,_,S,b,T=0)=>{let A=m*Math.sqrt(Math.max(.02,1-(g/u)**2-(_/f)**2));d.add("mark",j(new wt(1,12,8).scale(S,b,.012).rotateZ(T).translate(g,_,p*(A-.002))))};if(r==="bars")for(let g of[.28,-.02,-.32,-.6])y(u*g,f*.28*x(u*g),.018,f*.48*x(u*g));if(r==="spots")for(let[g,_]of[[.22,.35],[-.08,.5],[-.12,.05],[-.4,.3],[-.42,-.1],[.12,-.1],[-.66,.1]])y(u*g,f*_,.026,.024);if(r==="patches")for(let[g,_,S]of[[.4,.52,.07],[-.1,.42,.095],[-.55,.12,.06]])y(u*g,f*_,S*1.2,S*.7,.15);if(r==="scales")for(let[g,_]of[[.22,.4],[0,.42],[-.22,.36],[-.44,.26],[.12,.14],[-.1,.14],[-.32,.1],[-.54,.04],[.02,-.14],[-.2,-.16]])y(u*g,f*_,.011,.026,.1);i&&d.add("mark",j(new De(.006,.003,.13,5).translate(0,-.065,0).rotateZ(.7).rotateY(p*.5).translate(u*.9,-f*.12,p*.05)))}return d.add("mark",_e(.02,u*.985,-f*.06,0,.6,.55,1.7,10)),d.build()}function ny(){let e=new Lt({rubber:["#8fbf7a","#55806a"],sole:["#f3e7cb","#b7a496"],band:["#f4c95f","#bf8a52"],dark:["#4f6b58","#3b5050"],weed:["#5fa562","#37745a"]});e.add("rubber",j(new De(.125,.115,.34,18,1,!0).translate(-.1,.12,0)),_e(.125,-.1,-.06,0,1,.85,1,18),_e(.13,.06,-.1,0,1.35,.72,.92,18)),e.add("dark",j(new De(.118,.118,.01,18).translate(-.1,.255,0))),e.add("band",j(new Zt(.125,.018,8,22).rotateX(Math.PI/2).translate(-.1,.29,0))),e.add("sole",j(new wt(1,18,10).scale(.24,.035,.13).translate(.01,-.185,0)),_e(.055,-.14,-.2,0,1.2,.5,1.3,10));for(let[t,a,r]of[[-.02,.1,.4],[-.2,.05,-.3],[-.12,-.12,.2]])e.add("weed",j(new wt(1,8,8).scale(.016,.12,.01).rotateZ(r).translate(t,.2,a)));return e.build()}function oy(){let e=new Lt({body:["#ffdc62","#d99a55"],beak:["#ff9a55","#c75f52"],ink:["#3a2c36","#2a2130"],white:["#ffffff","#e0d8ea"],blush:["#ffb08c","#d98378"]});e.add("body",_e(.2,0,-.04,0,1.15,.8,.95,22),_e(.09,-.2,.05,0,1.1,.8,.9,14),_e(.145,.11,.18,0,1,.96,.98,20)),e.add("beak",_e(.055,.255,.16,0,1.1,.42,1.15,12));for(let t of[-1,1])e.add("body",Ml(.11,-.03,-.01,t*.17,1.15,.72,.35,.25)),e.add("ink",_e(.022,.2,.215,t*.085,1,1,.7,10)),e.add("white",_e(.008,.212,.224,t*.096,1,1,.7,6)),e.add("blush",_e(.026,.165,.165,t*.12,1,.75,.4,10));return e.build()}var _h=new Map;function sy(e){let t=Tr[e];return _h.has(e)||_h.set(e,t.id==="boot"?ny():t.id==="duck"?oy():iy(t)),_h.get(e).clone()}var ly={L:[.029,-.102,.052],R:[-.029,-.102,.052]},hy=.998,bh=new ta,Yu=new ta,Gn=new D,Hn=new D,Wn=new D,Mh=new D,wh=class{body=new it;back=new it;constructor(e){this.joints=e,this.sides=Object.fromEntries(["L","R"].map(t=>{let[a,r]=[e[`Elbow${t}`].userData.rest.clone(),new D(...ly[t])];return[t,{arm:e[`Arm${t}`],elbow:e[`Elbow${t}`],shoulder:e[`Arm${t}`].userData.rest,upper:a,fist:r,a:a.length(),b:r.length()}]}))}settle(){this.body.identity();for(let e of[this.joints.Hips.parent,this.joints.Hips,this.joints.Torso])e.updateMatrix(),this.body.multiply(e.matrix);this.back.copy(this.body).invert()}chest(e){let{L:t,R:a}=this.sides;return e.addVectors(t.shoulder,a.shoulder).multiplyScalar(.5).applyMatrix4(this.body)}reach(e,t,[a,r,i],n=1){let{arm:o,elbow:s,shoulder:l,upper:h,fist:c,a:d,b:u}=this.sides[e];Gn.copy(t).applyMatrix4(this.back).sub(l);let f=ze(Gn.length(),Math.abs(d-u)+.01,(d+u)*hy);Hn.copy(Gn).normalize(),Gn.copy(Hn).multiplyScalar(f);let m=(d*d-u*u+f*f)/(2*f);Wn.set(a,r,i).transformDirection(this.back),Wn.addScaledVector(Hn,-Wn.dot(Hn)).normalize(),Mh.copy(Hn).multiplyScalar(m).addScaledVector(Wn,Math.sqrt(Math.max(0,d*d-m*m))),bh.setFromUnitVectors(Wn.copy(h).normalize(),Hn.copy(Mh).normalize()),Gn.sub(Mh).applyQuaternion(Yu.copy(bh).invert()).normalize(),o.quaternion.slerp(bh,n),s.quaternion.slerp(Yu.setFromUnitVectors(Wn.copy(c).normalize(),Gn),n)}fist(e,t){let{arm:a,elbow:r,fist:i}=this.sides[e];return t.copy(i).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(a.quaternion).add(a.position).applyMatrix4(this.body)}},Er=[.5,.95],Da=[.5,1.15],Xi=1.2,$u=.92,Sh=14,ji=.0045,cy={cork:["#e9c58f","#ad8168"],wood:["#b5774d","#75504c"],tip:["#f2dcae","#b79a84"],reel:["#f08f7c","#b35f72"],ring:["#ffd277","#b5874f"]},dy={red:["#f4745c","#b84a58"],white:["#fffaf0","#cdc0d4"],stem:["#ffd277","#b5874f"]},Th=null,Eh=null;function uy(){if(!Th){let t=new Lt(cy),a=(r,i)=>j(r.rotateX(Math.PI/2).translate(0,0,i));t.add("cork",a(new De(.024,.026,.3,10),.15)),t.add("wood",a(new De(.0085,.017,Xi*.62,8,9),.6519999999999999)),t.add("tip",a(new De(.004,.0085,Xi*.16,7,4),Xi*.92));for(let r of[.31,.62,.9,1.18])t.add("ring",a(new De(.02-r*.009,.02-r*.009,.022,9),r));t.add("reel",j(new De(.045,.045,.05,14).rotateZ(Math.PI/2).translate(0,-.06,.27))),t.add("ring",j(new De(.01,.01,.1,7).rotateZ(Math.PI/2).translate(.06,-.06,.27)),j(new wt(.017,9,7).translate(.11,-.06,.27))),Th=t.build()}let e=Th.clone();return e.geometry=e.geometry.clone(),e.frustumCulled=!1,e}function fy(){if(!Eh){let e=new Lt(dy),t=a=>j(new wt(.062,16,8,0,Math.PI*2,a,Math.PI/2));e.add("red",t(0)).add("white",t(Math.PI/2)).add("stem",oe(.011,.011,.1,0,.095,0,8),j(new wt(.02,10,8).translate(0,.15,0))),Eh=e.build()}return Eh.clone()}function py(){let e=new He;e.setAttribute("position",new ht(new Float32Array(135),3));let t=[];for(let r=0;r<Sh;r++)for(let i=0;i<3;i++){let[n,o]=[r*3+i,r*3+(i+1)%3];t.push(n,o,n+3,o,o+3,n+3)}e.setIndex(t);let a=new We(e,new gr({color:"#fffdf2",side:2}));return a.frustumCulled=!1,a.layers.set(1),a}var qi=new D,Zu=new D,my=new D,Ku=new ta,gy=new D(0,1,0);new D(1,0,0);var wl=new D(0,0,1),vy=class{held=0;shown=0;up=$u;aside=0;bend=0;tip=new D;bob=new D;constructor(e,t){Object.assign(this,{actor:e,joints:t,arms:new wh(t)})}get things(){return[this.float,this.line,this.fish].filter(Boolean)}remove(){this.rod?.removeFromParent();for(let e of this.things)e.removeFromParent();Object.assign(this,{rod:null,float:null,line:null,fish:null,held:0,shown:0})}update(e){let{actor:t,arms:a,joints:r}=this,{fishing:i}=t,n=i?.phase,o=i?.t??0,s=i&&n!=="show"&&n!=="stow";this.held=yt(this.held,+!!s,s?14:13,e),this.shown=yt(this.shown,+(n==="show"||n==="pull"&&o>Da[1]-.2),13,e);let{held:l,shown:h}=this;if(l<.02&&h<.02){this.rod&&this.remove();return}this.rod||(Object.assign(this,{rod:uy(),float:fy(),line:py()}),t.root.add(this.rod),t.root.parent.add(this.float,this.line));let c=n==="cast"?Je(0,.34,o)*(1-Je(.4,.56,o)):0,d=n==="cast"?Je(.4,.56,o)*(1-Je(.75,1.2,o)):0,u=n==="pull"?Je(0,.22,o):0,f=+(n==="bite"),m=f*Math.sin(o*34)*.05+u*Math.sin(o*40)*.035*(o<Da[0]),x=Ce(Ce(Ce($u,2.25,c),.12,d),1.5,u)-f*.22+m;if(this.up=yt(this.up,x,n==="cast"?26:12,e),this.aside=yt(this.aside,c,18,e),this.bend=yt(this.bend,f*.3+u*(o<Da[0]?.5:.1)-d*.16+c*.12+.04,16,e),r.Torso.rotation.x+=(-.2*u-.12*c+.16*d+.06*f)*l,r.Torso.rotation.y+=-.45*this.aside*l,r.Head.rotation.x+=(.1+.08*f-.12*u)*l,h>.02){let C=Math.abs(Math.sin(o*5.2))*h*(1-Je(1.2,2,o));r.Hips.position.y+=C*.05,r.Head.rotation.z+=Math.sin(o*5.2)*.09*h,r.Head.rotation.x-=.1*h}a.settle();let{rod:v}=this,p=-.62*this.aside,y=my.set(Math.sin(p)*Math.abs(Math.cos(this.up))-.35*this.aside,Math.sin(this.up),Math.cos(this.up)).normalize(),g=a.chest(Zu).add(qi.set(Ce(-.035,-.235,this.aside),Ce(-.075,.03,this.aside)+.05*u,Ce(.215,.06,this.aside)-.05*u));if(l>.02){let C=g.clone();a.reach("R",C,[-.7,-.8,-.2],l*(1-h)),a.reach("L",qi.copy(C).addScaledVector(y,-.085),[.8,-.6,-.2],l*(1-this.aside)*(1-h)),v.position.copy(a.fist("R",qi)).addScaledVector(y,-.2),v.quaternion.setFromUnitVectors(wl,y),v.scale.setScalar(Math.max(.001,l)),this.flex(v.geometry)}v.visible=l>.02,t.root.updateMatrixWorld(!0),v.localToWorld(this.tip.set(0,-this.bend*Xi,Xi*(1-this.bend*this.bend*.4)));let{float:_,line:S,bob:b,tip:T}=this,A=i?.spot,w=qi.copy(T).setY(T.y-.28),E=0;if(!A||n==="stow"||n==="show")b.lerp(w,1-Math.exp(-16*e));else if(n==="cast")if(o<Er[0])b.copy(w);else{let C=ze((o-Er[0])/(Er[1]-Er[0]),0,1);this.from||=b.clone(),b.lerpVectors(this.from,A,C),b.y+=Math.sin(C*Math.PI)*.75,E=.1*C}else if(n==="pull"){let C=Je(Da[0],Da[1],o);b.copy(A).lerp(this.hands(qi),C),b.y+=Math.sin(C*Math.PI)*1.5-(1-C)*.08}else{let C=i.dip??0;b.copy(A),b.y+=Math.sin(this.wave)*.012-C*.16,b.x+=Math.sin(o*31)*.02*C,E=.16*(1-C)}if(n!=="cast"&&(this.from=null),this.wave=(this.wave??0)+e*2.2,_.visible=S.visible=l>.12&&!(n==="pull"&&o>Da[1]-.05),_.position.copy(b),_.scale.setScalar(Math.min(1,l*1.15)),_.rotation.set(Math.sin(this.wave*.7)*.14,0,Math.cos(this.wave*.9)*.14),S.visible&&this.thread(S.geometry,T,qi.copy(b).setY(b.y+.13),E),i?.kind!==void 0&&(n==="pull"&&o>Da[0]||n==="show")&&!this.fish&&(this.fish=sy(i.kind),this.fish.scale.setScalar(ay(i)),t.root.parent.add(this.fish)),this.fish)if(n==="pull"){let C=Je(Da[0],Da[1],o);this.fish.position.copy(b),this.fish.quaternion.copy(this.across(Ku)).multiply(new ta().setFromAxisAngle(wl,(1-C)*(1.5+Math.sin(o*30)*.3)))}else this.hands(this.fish.position),this.fish.quaternion.copy(this.across(Ku)).multiply(new ta().setFromAxisAngle(wl,Math.sin(o*17)*.13*Math.max(0,1-o*.5))),n!=="show"&&(this.fish.scale.multiplyScalar(Math.exp(-14*e)),h<.05&&(this.fish=void this.fish.removeFromParent()));if(h>.02){let C=ze((this.fish?this.fish.scale.x:.3)*.27/t.size,.07,.14);for(let[R,I]of[["L",1],["R",-1]])a.reach(R,a.chest(Zu).add(qi.set(I*C,-.065,.215)),[I*.9,-.6,-.2],h)}}hands(e){return this.arms.chest(e).add(wl.clone().multiplyScalar(.285)),e.y-=.035,this.actor.root.localToWorld(e)}across(e){return e.setFromAxisAngle(gy,this.actor.root.rotation.y)}flex(e){let t=e.getAttribute("position");this.straight??=t.array.slice();for(let a=0;a<t.count;a++){let r=this.straight[a*3+2],i=ze((r-.3)/.8999999999999999,0,1.02);t.setXYZ(a,this.straight[a*3],this.straight[a*3+1]-this.bend*Xi*i*i,r-this.bend*this.bend*.4*Xi*i*i)}t.needsUpdate=!0}thread(e,t,a,r){let i=e.getAttribute("position"),n=t.distanceTo(a)*r;for(let o=0;o<=Sh;o++){let s=o/Sh,[l,h,c]=[Ce(t.x,a.x,s),Ce(t.y,a.y,s)-4*s*(1-s)*n,Ce(t.z,a.z,s)];i.setXYZ(o*3,l,h+ji,c),i.setXYZ(o*3+1,l+ji,h-ji*.6,c+ji),i.setXYZ(o*3+2,l-ji,h-ji*.6,c-ji)}i.needsUpdate=!0}},Ah={wood:["#b98355","#7a5450"],grip:["#f3b7b4","#ad7c91"],tip:["#fff3d0","#c7b49c"],string:["#fff8ea","#cfc3d0"]},xy={shaft:["#e6c69a","#a3847c"],head:["#8d93a6","#565b74"]},Xn=.47,Ko=.16,yy=.95,_y=.66,Ju=[[-.06,-.02,.27],[-.125,-.012,.325]],by=[.75,1.42],My=.45,Rh=null;function wy(){if(!Rh){let a=new Lt(Ah),r=new Cn([[0,-.47,-.035],[0,-.47*.86,-.005],[0,-.235,Ko*.72],[0,0,Ko],[0,Xn*.5,Ko*.72],[0,Xn*.86,-.005],[0,Xn,-.035]].map(i=>new D(...i)));a.add("wood",j(new Ud(r,30,.017,7))),a.add("grip",oe(.026,.026,.13,0,0,Ko,10));for(let i of[-1,1])a.add("tip",j(new wt(.026,9,7).translate(0,i*Xn,-.035)));Rh=a.build()}let e=new tt().add(Rh.clone()),t=new Lt(Ah).add("string",oe(.0045,.0045,1,0,.5,0,5)).build({cast:!1});return{bow:e,strings:[-1,1].map(a=>{let r=t.clone();return r.position.set(0,a*Xn,-.035),e.add(r),r})}}var Ch=new Map;function Qu(e){let t=e.join();if(!Ch.has(t)){let a=new Lt({...xy,feather:e});a.add("shaft",j(new De(.016,.016,.6000000000000001,7).rotateX(Math.PI/2).translate(0,0,-.36))),a.add("head",j(new Ii(.038,.1,8).rotateX(Math.PI/2).translate(0,0,-.04)));for(let r=0;r<3;r++){let i=new yr([[0,0],[.2,0],[.15,.085],[.02,.085]].map(n=>new le(...n)));a.add("feather",j(new Ui(i,{depth:.012,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(.006,.01,-.655).rotateZ(r/3*Math.PI*2)))}Ch.set(t,a.build())}return Ch.get(t).clone()}var ef=new D(0,1,0),Sy=new D(1,0,0),Jo=new D,Ph=new D,tf=new ta,Ty=class{raised=0;drawn=0;constructor(e,t){Object.assign(this,{actor:e,joints:t,arms:new wh(t)})}colour(e){this.feathers=e,this.arrow?.removeFromParent(),this.arrow=null}update(e){let{actor:t,arms:a,joints:r}=this;this.raised=yt(this.raised,+!!t.aiming,t.aiming?15:9,e),this.drawn=yt(this.drawn,t.aiming?t.draw:0,t.draw?18:40,e);let{raised:i,drawn:n}=this;if(i<.02){this.bow&&(this.bow.visible=!1);return}this.bow||(Object.assign(this,wy()),t.root.add(this.bow));let{tilt:o}=t,s=Ce(...by,n)*i,l=My*i*(1-ze(t.speed,0,1));r.Hips.rotation.y-=l,r.Torso.rotation.y-=s-l,r.Torso.rotation.x-=o*.2*i,r.Head.quaternion.premultiply(tf.setFromAxisAngle(Sy,-o*.6*i)).premultiply(tf.setFromAxisAngle(ef,s)),a.settle();let[h,c,d]=Ju[0].map((p,y)=>Ce(p,Ju[1][y],n)),[u,f]=[Math.sin(o),Math.cos(o)];a.reach("L",a.chest(Ph).add(Jo.set(h,c*f+d*u,d*f-c*u)),[.3,-1,0],i);let{bow:m,strings:x}=this;m.visible=!0,m.scale.setScalar(.35+.65*i),m.rotation.set(-o,0,yy,"YXZ"),m.position.copy(a.fist("L",Ph)).sub(Jo.set(0,0,Ko*m.scale.x).applyEuler(m.rotation));let v=-.25*n-.035;x.forEach((p,y)=>{Jo.set(0,y?-.47:Xn,v+.035),p.scale.y=Jo.length(),p.quaternion.setFromUnitVectors(ef,Jo.normalize())}),this.arrow||(this.arrow=Qu(this.feathers??Ah.grip),m.add(this.arrow)),this.arrow.visible=n>.04,this.arrow.position.set(-.02,.03,v+_y-.02),m.updateMatrix(),a.reach("R",Ph.set(0,0,v-.012).applyMatrix4(m.matrix),[-.5,.25,-1],i)}muzzle(e){return this.bow?this.bow.localToWorld(e.set(-.02,.03,.26)):e.copy(this.actor.root.position).setY(this.actor.root.position.y+.75)}},Ey={hip:[[0,32],[.15,8],[.33,-24],[.45,-14],[.65,34],[.82,48]],knee:[[0,16],[.14,40],[.33,16],[.48,82],[.63,108],[.82,62]],ankle:[[0,6],[.15,20],[.33,-30],[.5,-22],[.75,2]]},Ay={hip:[[0,25],[.15,15],[.32,0],[.5,-15],[.62,-7],[.75,14],[.88,26]],knee:[[0,4],[.12,15],[.3,6],[.5,12],[.62,42],[.73,58],[.88,22]],ankle:[[0,2],[.08,-5],[.3,7],[.48,9],[.62,-20],[.76,0]]},jn=128;function Lh(e){let t=e.length,a=n=>[e[(n%t+t)%t][0]+Math.floor(n/t),e[(n%t+t)%t][1]*Math.PI/180],r=n=>(a(n+1)[1]-a(n-1)[1])/(a(n+1)[0]-a(n-1)[0]),i=new Float32Array(jn);for(let n=0;n<jn;n++){let o=n/jn,s=t-1;for(;s>0&&a(s)[0]>o;)s--;let[l,h]=a(s),[c,d]=a(s+1),u=c-l,f=(o-l)/u;i[n]=(2*f**3-3*f**2+1)*h+(f**3-2*f**2+f)*u*r(s)+(3*f**2-2*f**3)*d+(f**3-f**2)*u*r(s+1)}return i}var af=e=>({hip:Lh(e.hip),knee:Lh(e.knee),ankle:Lh(e.ankle)}),Ry=af(Ey),Cy=af(Ay),rf=(e,t)=>{let a=(t-Math.floor(t))*jn,r=Math.floor(a)%jn;return Ce(e[r],e[(r+1)%jn],a-Math.floor(a))};function Qo(e,t=0){let a=1.5+t,r=0;return i=>{a-=i,a<0&&(r=1,a=1.6+Math.random()*3.6),r=Math.max(0,r-i*6.5),e.scale.y=1-.92*Math.sin(Math.min(1,r)*Math.PI)}}var Dh=(e,t,a)=>(r,i)=>{let{hip:n,thigh:o,shin:s,sole:l,seat:h}=e,{cadence:c=1,waddle:d=.035,bounce:u=.06,arms:f=[1,1],elbows:m=[1,1],splay:x=0}=t,v=(R,I,z)=>{let U=R-I,k=U+z;return-Math.cos(R)*o-Math.cos(U)*s+Math.min(...l.map(([G,q])=>G*Math.sin(k)+q*Math.cos(k)))},[p,y,g,_,S,b,T,A]=[0,0,0,0,0,0,0,0],w=null,E=Qo(r.Eyes),C=a(r);return(R,I,z,U)=>{let k=Math.max(R,1e-4);T=yt(T,ze((z-b)/k,-8,8)*.022,6,R),b=z,y=yt(y,ze(z/.9,0,1),10,R),g=yt(g,ze((z-1.2)/1.1,0,1),7,R);let G=1-y;z>.05&&(p=(p+R*(1.15+.4*z)*c)%1);let q=B=>["hip","knee","ankle"].map($=>Ce(rf(Cy[$],B),rf(Ry[$],B),g)*y),te=q(p),ne=q(p+.5);for(let[B,$,[F,he,J]]of[["L",1,te],["R",-1,ne]])r[`Leg${B}`].rotation.set(-F,$*.12*G,0),r[`Knee${B}`].rotation.x=he,r[`Foot${B}`].rotation.x=-J;let ce=p*2%1,be=ce>.64?Math.sin((ce-.64)/.36*Math.PI)*u*g*y:0;A=yt(A,+!!U,3.4,R);let Z=A*A*(3-2*A),V=be-(n+Math.min(v(...te),v(...ne))),K=_;_=yt(_,Ce(V,h-n,Z),38,R);let ie=(_-K)/k;r.Hips.position.y=r.Hips.userData.rest.y+_;let re=Math.cos((p-.86)*Math.PI*2)*y,de=Math.sin((p-.1)*Math.PI*2)*y,Ee=Math.sin(I*1.9),Me=w===null?0:Math.atan2(Math.sin(i.rotation.y-w),Math.cos(i.rotation.y-w))/k;w=i.rotation.y,S=yt(S,ze(-Me*z*.022,-.2,.2),6,R);let ae=.05*y+.11*g*y+ze(T,-.16,.2),P=Ce(.1,.17,g);r.Hips.rotation.set(0,-re*P*.8,de*d+S+Math.sin(I*.6)*.014*G),r.Torso.rotation.set(ae,re*P*2,-de*d*1.2-S*.3);let M=.012*Ee*G-ze(ie*.03,-.045,.045);r.Torso.scale.set(1-M*.5,1+M,1-M*.5),r.Head.rotation.set(-ae*.8+ze(ie*.035,-.05,.05)+.015*Ee*G,-re*P*1.1+Math.sin(I*.47)*.24*G,de*d*.5-S*.6+Math.sin(I*.31)*.06*G);let O=Ce(.4,.72,g);for(let[B,$,F]of[[0,"L",1],[1,"R",-1]]){let he=(-re*F*O-.1*g*y)*f[B];r[`Arm${$}`].rotation.set(-he-.03*G,-.3*F*g*y*f[B],F*(x+.1*g*y+.018*Ee*G)),r[`Elbow${$}`].rotation.set(-(.1+(Ce(.18,1.3,g)*m[B]+he*Ce(.25,.42,g))*y),0,0)}if(Z>.001){let B=($,F,he,J)=>$.rotation.set(Ce($.rotation.x,F,Z),Ce($.rotation.y,he,Z),Ce($.rotation.z,J,Z));for(let[$,F,he]of[[0,"L",1],[1,"R",-1]]){let J=Math.sin(I*1.5+he*.9)*.2;B(r[`Leg${F}`],-1.45,he*.1,0),B(r[`Knee${F}`],1.2+J,0,0),B(r[`Foot${F}`],.16-J*.4,0,0),B(r[`Arm${F}`],-.34*f[$],-.42*he*f[$],he*x),B(r[`Elbow${F}`],(-.6+.03*Ee)*m[$],0,0)}B(r.Torso,-.08+.015*Ee,0,0),B(r.Head,.02+.02*Ee,Math.sin(I*.33)*.22,Math.sin(I*.27)*.06)}E(R),C({dt:R,t:I,speed:z,move:y,gait:g,vy:ie,w:re,w2:de,tilt:ae,rest:Z,turn:Me})}};function Py(e){let[t,a,r,i]=[0,0,0,0];return({dt:n,t:o,move:s,vy:l,w:h,w2:c,turn:d,rest:u})=>{let f=Math.min(n,.033);a+=(-l*22-t*170-a*10)*f,t=ze(t+a*f,-.4,.4),e.Flicks.rotation.set(t*.5+.1*s,0,-c*.06),e.Cowlick.rotation.set(-.3*s+t*1.6+Math.sin(o*2.6)*.06,0,Math.sin(o*1.9)*.1-c*.25),i+=(-r*70-i*4+h*7+d*.6)*f,r=ze(r+i*f,-.45,.45),e.Bag.rotation.set(r,0,-.04-Math.abs(r)*.25+t*.2);let m=(1-s)*(1-u);e.Hips.position.y+=Math.abs(Math.sin(o*2.2))*.012*m,e.Hips.rotation.z+=Math.sin(o*2.2)*.03*m,e.Head.rotation.z+=Math.sin(o*2.2+.4)*.06*m}}var Ly={model:"/assets/child.bin",size:1.18,draught:.5,rig:Dh({hip:.251,thigh:.0904,shin:.0869,sole:[[-.078,-.0725],[.15,-.07]],seat:.075},{cadence:1.26,waddle:.065,bounce:.055,arms:[1.1,1.1],elbows:[1,1],splay:.03},Py),hands:!0,brush:{inner:.12,outer:.85,force:.72},petals:{every:.2,amount:1}};function Dy(e){let[t,a,r,i]=[0,0,0,0];return({dt:n,t:o,move:s,vy:l,w:h,w2:c,speed:d})=>{t=yt(t,ze(-l*.2,-.09,.2),14,n),e.Pack.rotation.set(.02+t,0,c*.05),e.Pack.position.y=e.Pack.userData.rest.y+t*.1,i+=n*(2.2+d*4.5+Math.sin(o*.7)*1.4),e.Pinwheel.rotation.z=i,e.Tail.rotation.set(0,Math.sin(o*(8+5*s))*(.5+.2*s),0);let u=Math.min(n,.033);r+=(-l*26-a*150-r*9)*u,a=ze(a+r*u,-.5,.5);let f=Math.max(0,Math.sin(o*.9)-.93)*5*Math.sin(o*38);e.EarL.rotation.set(-.16*s+a*.5,0,-a*.7-.05*s+f*(1-s)),e.EarR.rotation.set(-.16*s+a*.5,0,a*.7+.05*s-h*.03)}}var Iy={model:"/assets/corgi.bin",size:1.12,draught:.47,rig:Dh({hip:.197,thigh:.0711,shin:.0754,sole:[[-.05,-.049],[.1,-.047]],seat:.07},{cadence:1.5,waddle:.11,bounce:.05,arms:[1.1,1.1],elbows:[.7,.7],splay:-.05},Dy),brush:{inner:.08,outer:.65,force:.6},petals:{every:.3,amount:.7},follow:{behind:1.5,side:-.85,rest:1.1,eager:2.6,top:7}},zy=async e=>await globalThis.splash?.files.get(e)??(await fetch(e)).arrayBuffer(),Uy=8192;function Ny(e,t,a,r,i,n,o=!0){let s=new Float32Array(a*r);for(let l=0;l<r;l++){let h=0;for(let c=0;c<a;c++)h+=i?e[t+c]|e[t+a+c]<<8:e[t+c],h=o?i?h<<16>>16:h<<24>>24:h&255,s[c*r+l]=h/n;t+=i?a*2:a}return s}function Fy(e,t,a){let r=new Uint16Array(a),i=0;for(let n=0;n<a;n++){let o=e[t+n]|e[t+a+n]<<8;r[n]=i-o,o||i++}return r}var Oy={lid:["#f6c3a8","#cf8f86"],iris:["#b87242","#8a5038"],teeth:["#fffdf6","#d9d0e0"],lock:["#a36a48","#5f3d40"],jacket:["#f9c55f","#c98350"],jacketDeep:["#e8a94b","#b06f4a"],tee:["#fffaf0","#c9c2dc"],navy:["#6584b4","#45558c"],denim:["#97b8de","#5f7db4"],denimLight:["#c3d8ee","#86a0cb"],sneaker:["#f4987f","#b8616c"],rubber:["#fff8ea","#c9bccc"],stalk:["#fff2dc","#d8b9b4"],gill:["#fbe3c4","#c79a92"],cap:["#f6957c","#b65f7c"],spot:["#fffaf0","#d9c3d2"],bead:["#33262c","#271d27"],glint:["#ffffff","#f4f0ff"],blush:["#f9ab98","#d98590"],mouth:["#b25a50","#8c4450"],moss:["#93b97c","#587f74"],mossLight:["#bcd69c","#7c9f86"],rope:["#e2c596","#a98476"],knit:["#f8ca5c","#c98c56"],leather:["#a56e48","#6b4642"],boot:["#9a6546","#613f42"],sole:["#f0dfc0","#b49a97"],wicker:["#e2b26e","#a3754f"],wickerDark:["#bd8a56","#7d5746"],bread:["#ecae66","#b5744f"],crumb:["#fbe4b2","#cfa181"],sprout:["#93c966","#4f9163"],brass:["#e8bc66","#a77a52"],glow:["#fff0b4","#ffd98a"],fur:["#f3a35c","#b86a50"],cream:["#fff9ec","#cdbfd0"],inner:["#f8bdb0","#c98590"],nose:["#41302f","#322430"],tongue:["#f99a9a","#cf6b80"],canvas:["#8aa674","#55776b"],canvasDeep:["#6d8b5f","#44665f"],roll:["#f8ead0","#c4aba6"],stripe:["#ee9f88","#b76d78"],tin:["#c9d9e2","#7f96ac"],bandana:["#7cc0cb","#4a839f"],pin:["#fbb0c0","#cf7f9f"],pinB:["#9bd0e4","#6295bd"],mochi:["#fffaf6","#cfc6dc"],cushion:["#978da4","#625a7a"],band:["#f6a892","#bf7080"],skin:["#ffe2ca","#e3a692"],hair:["#86563f","#54373a"],hoodie:["#aad8c0","#6ba09e"],hoodieDeep:["#8dc2a9","#588c8e"],trousers:["#9aa1d4","#6a6cab"],shoe:["#f9b699","#c57d80"],beanie:["#f0b4c2","#bd7c9c"],pom:["#fff8f0","#cdc0d4"],wood:["#b28159","#74514c"],woodTop:["#efd2a0","#b5937f"],paper:["#fffcf2","#d2c8d8"],cover:["#f49a86","#b8606f"],wire:["#84604c","#5c444a"]},ky=new Set(["glow"]),Ih=new Map;async function By(e){let t=new Response(await zy(e)).body.pipeThrough(new DecompressionStream("gzip")),a=new Uint8Array(await new Response(t).arrayBuffer()),r=4+new DataView(a.buffer).getUint32(0,!0),{joints:i,meshes:n}=JSON.parse(new TextDecoder().decode(a.subarray(4,r))),o=i.map(([h,,...c])=>{let d=new aa;return d.name=h,d.position.set(...c),d}),s=new tt;i.forEach(([,h],c)=>(o[h]??s).add(o[c]));let l=r;for(let{joint:h,indices:c,spans:d}of n){let u=d.reduce((v,[,p])=>v+p,0),f=new He,m=(v,p,y,g,_)=>{f.setAttribute(v,new ht(Ny(a,l,u,p,y,g,_),p)),l+=u*p*(y?2:1)};m("position",3,!0,Uy),m("normal",3,!1,127),m("aOpen",1,!1,255,!1),f.setIndex(new ht(Fy(a,l,c),1)),l+=c*2;for(let v of["aLit","aShade"])f.setAttribute(v,new ht(new Float32Array(u*3),3));f.setAttribute("aGlow",new ht(Float32Array.from(d.flatMap(([v,p])=>Array(p).fill(+!!ky.has(v)))),1)),nf(f,d,Oy);let x=new We(f,Xu);x.castShadow=!0,x.frustumCulled=!1,x.userData.spans=d,o[h].add(x)}return s}function nf(e,t,a){let[r,i]=[e.getAttribute("aLit"),e.getAttribute("aShade")],n=0;for(let[o,s]of t){if(a[o]){let[l,h]=a[o].map(c=>new Le(c).toArray());for(let c=n;c<n+s;c++)r.array.set(l,c*3),i.array.set(h,c*3)}n+=s}r.needsUpdate=i.needsUpdate=!0}async function of(e){Ih.has(e)||Ih.set(e,By(e));let t=(await Ih.get(e)).clone(!0),a={},r=[];t.traverse(n=>{n.isMesh?r.push(n):n.name&&((a[n.name]=n).userData.rest=n.position.clone())});let i=new tt;return i.add(t),{root:i,joints:a,dye:n=>{for(let o of r){let{spans:s,own:l}=o.userData;if(s.some(([h])=>n[h])){if(!l){let h=new He().setIndex(o.geometry.index);for(let[c,d]of Object.entries(o.geometry.attributes))h.setAttribute(c,/^a(Lit|Shade)$/.test(c)?d.clone():d);o.geometry=h,o.userData.own=!0}nf(o.geometry,s,n)}}}}}function Vy(e){let[t,a,r,i,n]=[0,0,0,0,0];return({dt:o,t:s,move:l,vy:h,w:c,w2:d,tilt:u,speed:f,turn:m})=>{t=yt(t,ze(-h*.16,-.07,.16),16,o),e.Pack.rotation.x=.02+t,e.Pack.position.y=e.Pack.userData.rest.y+t*.08;let x=Math.min(o,.033);r+=(-h*9-a*190-r*11)*x,a=ze(a+r*x,-.12,.12),e.Hat.scale.set(1-a*.45,1+a,1-a*.45),e.Hat.rotation.set(-a*.3-.02*l,0,-d*.05+Math.sin(s*.8)*.012),e.Sprout.rotation.set(-.25*l+a*3+Math.sin(s*2.3)*.07,0,Math.sin(s*1.7)*.1-d*.2),n+=(-i*60-n*2.6+c*9+m*.8)*x,i=ze(i+n*x,-.5,.5),e.Lamp.rotation.set(-e.ArmR.rotation.x-e.ElbowR.rotation.x-u+i,0,-e.ArmR.rotation.z+Math.sin(s*1.3)*.05*(1-l));for(let[v,p]of[[1,"RibbonL"],[-1,"RibbonR"]]){let y=Math.min(1,f/3);e[p].rotation.set(-.12-.42*y+t*1.5+Math.sin(s*(4+5*l)+v)*(.08+.1*l),.16*v+Math.sin(s*3.1+v*2)*.14-c*.2,Math.sin(s*3.7+v)*.08)}}}var sf={model:"/assets/mushroom.bin",size:1.16,rig:Dh({hip:.255,thigh:.0885,shin:.099,sole:[[-.075,-.066],[.135,-.063]],seat:.085},{cadence:1.32,waddle:.075,bounce:.045,arms:[1,.45],elbows:[.85,.3],splay:.02},Vy),brush:{inner:.12,outer:.85,force:.72},petals:{every:.2,amount:1}},Gy={mochi:{model:"/assets/mochi.bin",size:.75,turns:!0,rig(e){let t=[Qo(e.EyesBig),Qo(e.EyesSmall,1.3)],a=Math.PI*2*84/60/2;return(r,i,n)=>{t.forEach(s=>s(r));let o=(s,l,h,c)=>{let d=Math.sin(i*a+l),u=Math.max(0,Math.sin(i*7.5+l))*n,f=h*d*(1-.5*n)+u*.1-.05*n*(1-u);s.scale.set(1-f*.55,1+f,1-f*.55),s.position.y=u*c,s.rotation.z=Math.sin(i*a*.5+l)*.055};o(e.Big,0,.035,.07),o(e.Small,.6,.06,.16),e.Sprout.rotation.set(Math.sin(i*2.1)*.12,0,Math.sin(i*a+.2)*.25),e.Player.scale.setScalar(1+.012*Math.sin(i*a*2))}}},mushroom:{model:"/assets/mushroom.bin",size:sf.size,turns:!0,rig(e){let t=Qo(e.Eyes);return(a,r,i)=>{t(a);let n=Math.sin(r*1.6),o=Math.sin(r*9)*.35;e.Torso.rotation.set(.015*n-.05*i,0,Math.sin(r*.45)*.02),e.Head.rotation.set(Math.sin(r*.9)*.03-.14*i,Math.sin(r*.33)*.14*(1-i),Math.sin(r*.6)*.04+Math.sin(r*2.2)*.08*i),e.Hat.rotation.set(Math.sin(r*1.6+.4)*.03,0,Math.sin(r*1.1)*.03),e.Sprout.rotation.set(Math.sin(r*2.3)*.12,0,Math.sin(r*1.7)*.18),e.RibbonL.rotation.set(-.12+Math.sin(r*2.1)*.08,0,Math.sin(r*1.3)*.06),e.RibbonR.rotation.set(-.12+Math.sin(r*2.1+1)*.08,0,Math.sin(r*1.3+1)*.06),e.ArmL.rotation.set(0,0,.12+Ce(0,2.5+o*.3,i)),e.ElbowL.rotation.set(0,0,Ce(0,.5+o,i)),e.ArmR.rotation.set(-.25+n*.02,0,-.1),e.ElbowR.rotation.set(-.6,0,0),e.Lamp.rotation.set(.85+Math.sin(r*1.3)*.08,0,.1+Math.sin(r*.9)*.05)}}},reader:{model:"/assets/reader.bin",size:.85,rig(e){let t=Qo(e.Eyes),a=7.5,r=new D(0,Math.cos(.62),-Math.sin(.62));return(i,n,o)=>{t(i);let s=Math.sin(n*1.5);e.Body.scale.set(1+.006*s,1+.008*s,1+.01*s),e.Body.rotation.z=Math.sin(n*.5)*.012;let l=n*.45%1,h=(l<.85?l/.85:1-(l-.85)/.15)-.5;e.Head.rotation.set(.2*(1-o)-.06*o+Math.sin(n*5)*.05*o,h*-.14*(1-o),Math.sin(n*.37)*.05);let c=Je(0,.9,n%a);e.Page.quaternion.setFromAxisAngle(r,Ce(Math.PI-.34,.34,c)),e.ArmR.rotation.x=-.05*Math.sin(Math.min(1,n%a/.9)*Math.PI),e.FootL.rotation.x=-.16*Math.max(0,Math.sin(n*3.2))}}}},Hy=class{near=0;constructor(e,t,{root:a,joints:r},i){Object.assign(this,{x:t.x,z:t.z,yaw:t.yaw??0,size:e.size,turns:t.turns??e.turns,root:a}),this.facing=this.yaw,a.position.set(t.x,i,t.z),a.rotation.y=this.yaw,this.pose=e.rig(r,a),a.traverse(n=>{n.isMesh&&(n.geometry.computeBoundingSphere(),n.geometry.boundingSphere.radius+=.3,n.frustumCulled=!0)})}update(e,t,a){let[r,i]=[a.x-this.x,a.z-this.z],n=Math.hypot(r,i);if(this.near=yt(this.near,+(n<3.6),4,e),this.turns){let o=n<7?Math.atan2(r,i):this.yaw,s=Math.atan2(Math.sin(o-this.facing),Math.cos(o-this.facing));this.facing+=ze(s,-1.6*e,1.6*e),this.root.rotation.y=this.facing}this.pose(e,t,this.near)}},Wy=1.36,Xy=.1,jy=new ta,lf=new D,qy=new D,Yy=new D(1,0,0),$y=class{much=0;lying=0;stroke=0;constructor(e,t,a){Object.assign(this,{actor:e,joints:t,arms:a?new wh(t):null}),this.neck=t.Torso.userData.rest.y+t.Head.userData.rest.y}update(e,t){let{actor:a,joints:r,arms:i}=this;this.much=yt(this.much,a.swimming&&a.fall===null?1:0,a.swimming?8:12,e);let{much:n}=this,{rest:o}=r.Hips.userData;if(r.Hips.position.z=o.z,n<.01)return;let s=ze(a.speed/1.5,0,1);this.lying=yt(this.lying,s,4.5,e),this.stroke+=e*(2.6+3.4*s+Math.max(0,a.speed-2.2)*2.6);let{lying:l,stroke:h}=this,c=(m,x,v,p)=>m.rotation.set(Ce(m.rotation.x,x,n),Ce(m.rotation.y,v,n),Ce(m.rotation.z,p,n)),d=Ce(Xy,Wy,l)*n,u=Math.sin(h)*.022*l,f=Math.sin(t*1.7)*.018*(1-l)+u;c(r.Hips,d,0,Math.sin(h*.5)*.05*l),r.Hips.position.y=Ce(r.Hips.position.y,o.y+this.neck*(1-Math.cos(d))+f,n),r.Hips.position.z=o.z-this.neck*Math.sin(d),c(r.Torso,0,Math.sin(h*.5)*.05,0),r.Head.quaternion.premultiply(jy.setFromAxisAngle(Yy,-d*.94-.1*l*n));for(let[m,x]of[["L",1],["R",-1]]){let v=Math.sin(h*1.5+(x>0?0:Math.PI)),p=Math.cos(h*1.5+(x>0?0:Math.PI));c(r[`Leg${m}`],Ce(-.5+.4*v,.16+.46*v,l),x*.1,x*Ce(.22,.05,l)),c(r[`Knee${m}`],Ce(.9+.4*p,.3+.28*p,l),0,0),c(r[`Foot${m}`],.55,0,0)}if(i){i.settle();let[m,x]=[Math.cos(h),Math.sin(h-.4)];for(let[v,p]of[["L",1],["R",-1]]){let y=Math.sin(t*2.6+p)*.05;lf.set(p*Ce(.31+y,.235+.115*x,l),Ce(-.03,0-.045*x,l),Ce(.1+y,.12+.15*m,l)),i.reach(v,i.chest(qy).add(lf),[p,-.35,-.4],n)}}else for(let[m,x]of[["L",1],["R",-1]]){let v=h*1.25+(x>0?0:Math.PI);c(r[`Arm${m}`],Ce(-.9,-1.5-d*.25,l)+Math.sin(v)*.6,x*.2,x*.15),c(r[`Elbow${m}`],-.45+Math.cos(v)*.4,0,0)}}},hf={child:Ly,mushroom:sf,corgi:Iy},cf=25,Zy=.25,Ky=120,Jy=class{x=0;z=0;yaw=Math.PI;speed=0;seated=!1;ground=null;hop=0;aiming=!1;draw=0;tilt=0;fishing=null;swimming=!1;depth=0;fall=null;plunge=0;aboard=!1;berth=null;trail=[];mark=null;constructor(e,{root:t,joints:a,dye:r}){Object.assign(this,{follow:e.follow,brush:e.brush,petals:e.petals,size:e.size??1,draught:e.draught??.5,root:t,dye:r}),t.scale.setScalar(this.size),this.joints=a,this.pose=e.rig(a,t),this.swimmer=new $y(this,a,e.hands),e.hands&&Object.assign(this,{archer:new Ty(this,a),angler:new vy(this,a)})}update(e,t,a=!1){let r=fi(this.x,this.z,this.ground??void 0),i=Yr(this.x,this.z),n=Math.max(r,i-this.draught);this.swimming=i-r>this.draught+(this.swimming?-.02:.04);let o=n-(this.ground??n);this.ground=n,!a&&o<-.5&&o>-4&&i>r?(this.hop-=o,this.fall=2.1):!a&&Math.abs(o)>.12&&Math.abs(o)<1.1&&(this.hop-=o),a?[this.hop,this.fall]=[0,null]:this.fall===null?this.hop=yt(this.hop,0,this.swimming?4.5:11,e):(this.fall-=9.8*e,this.hop+=this.fall*e,this.hop<=.1&&this.fall<0&&([this.plunge,this.hop,this.fall]=[-this.fall,-.16,null])),this.root.position.set(this.x,n+this.hop,this.z),this.depth=Math.max(0,i-this.root.position.y),this.leaveTrail(),this.root.rotation.y=a?this.yaw:Gr(this.root.rotation.y,this.yaw,9,e),this.pose(e,t,this.speed,this.seated),this.swimmer.update(e,t),this.archer?.update(e),this.angler?.update(e)}leaveTrail(){let e=this.trail.at(-1),t=e?Math.hypot(this.x-e.x,this.z-e.z):0;if(t>2)this.trail=[];else if(e&&t<Zy)return;this.trail.push({x:this.x,z:this.z,y:this.ground,s:(this.trail.at(-1)?.s??0)+t}),this.trail.length>Ky&&this.trail.shift()}retrace(e,t){let{behind:a,eager:r,top:i}=this.follow,{trail:n}=e;if(n.length<2)return;let o=p=>Math.hypot(p.x-this.x,p.z-this.z)+Math.abs(p.y-this.ground)*4;(this.mark===null||this.mark<n[0].s)&&(this.mark=n.reduce((p,y)=>o(y)<=o(p)?y:p).s);let s=n.at(-1).s+Math.hypot(e.x-n.at(-1).x,e.z-n.at(-1).z),l=s-a*.8-this.mark;if(this.speed=yt(this.speed,l>(this.speed>.3?.1:.5)?Ca.clamp(l*r,.8,i):0,9,t),this.speed<.1)return;let h=Math.max(1,n.findIndex(p=>p.s>=this.mark)),[c,d]=[n[h-1],n[h]],u=Ca.clamp((this.mark-c.s)/(d.s-c.s),0,1),[f,m]=[c.x+(d.x-c.x)*u-this.x,c.z+(d.z-c.z)*u-this.z],x=Math.hypot(f,m),v=this.speed*t;if(x<.4&&(this.mark=Math.min(this.mark+v,s)),x>.01){let p=Math.min(1,Math.max(v,x*8*t)/x);this.x+=f*p,this.z+=m*p}x>.04&&(this.yaw=Gr(this.yaw,Math.atan2(f,m),10,t))}followLeader(e,t,a){let{eager:r,top:i}=this.follow,{behind:n,side:o,rest:s}=e.aiming?{behind:0,side:1.5,rest:.4}:this.follow,l=(b,T)=>a(b,T,this.ground??void 0)||!e.depth&&!this.depth&&pi(b,T);if((ml(e.x,e.z)||ml(this.x,this.z))&&Math.hypot(e.x-this.x,e.z-this.z)<cf)return this.retrace(e,t);this.mark=null;let[h,c]=[Math.sin(e.yaw),Math.cos(e.yaw)],d=b=>[e.x-h*n+c*b,e.z-c*n-h*b],[u,f]=d(o);l(u,f)&&([u,f]=d(0)),!e.depth&&pi(u,f)&&([u,f]=[[n*.6,0],[0,o],[0,-o],[-n*.7,0]].map(([b,T])=>[e.x-h*b+c*T,e.z-c*b-h*T]).find(([b,T])=>!pi(b,T))??[e.x,e.z]);let m=this.depth>0&&!e.depth;m&&Math.hypot(u-this.x,f-this.z)<1&&([u,f]=[e.x,e.z]);let[x,v]=[u-this.x,f-this.z],p=Math.hypot(x,v);if(p>cf){Object.assign(this,{x:this.x+x,z:this.z+v,yaw:e.yaw,speed:e.speed,ground:e.ground});return}let y=p>(m?.04:this.speed>.3?.25:s)?Ca.clamp(p*r,m?1.2:0,i):0;if(this.speed=yt(this.speed,y,9,t),this.speed<.1||p<.01)return;let g=Math.min(p,this.speed*t),_=this.x+x/p*g,S=this.z+v/p*g;!l(_,S)||l(this.x,this.z)?[this.x,this.z]=[_,S]:l(_,this.z)?l(this.x,S)||(this.z=S):this.x=_,this.yaw=Gr(this.yaw,Math.atan2(x,v),10,t)}};async function zh(e){return new Jy(hf[e],await of(hf[e].model))}async function Qy(e){let t=Gy[e.type];return new Hy(t,e,await of(t.model),fi(e.x,e.z))}var Qa=60/72,df=Qa*4,e_={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11},gi=e=>{let[,t,a]=/^([A-G]#?)(\d)$/.exec(e);return 440*2**((e_[t]+12*(Number(a)+1)-69)/12)},t_={Dmaj9:["D2",["D3","A3","C#4","F#4","E4","C#4","A3","F#3"],["F#3","A3","C#4","E4"]],Bm7:["B1",["B2","F#3","A3","D4","F#4","D4","A3","F#3"],["D3","F#3","A3","B3"]],Gmaj7:["G1",["G2","D3","F#3","B3","D4","B3","F#3","D3"],["B2","D3","F#3","A3"]],A7sus:["A1",["A2","E3","G3","D4","E4","D4","G3","E3"],["D3","E3","G3","B3"]],Fsm7:["F#1",["F#2","C#3","E3","A3","C#4","A3","E3","C#3"],["C#3","E3","A3","C#4"]],Em9:["E2",["E3","B3","D4","F#4","G4","F#4","D4","B3"],["G3","B3","D4","F#4"]],A:["A1",["A2","E3","A3","C#4","E4","C#4","A3","E3"],["C#3","E3","A3","B3"]]},Uh=[["Dmaj9",[0,"F#5",1.5],[1.5,"E5",.5],[2,"D5",1],[3,"A4",1]],["Bm7",[0,"B4",1],[1,"D5",1],[2,"F#5",2]],["Gmaj7",[0,"G5",1.5],[1.5,"F#5",.5],[2,"E5",1],[3,"D5",1]],["A7sus",[0,"E5",3]],["Dmaj9",[0,"F#5",1],[1,"A5",1.5],[2.5,"G5",.5],[3,"F#5",1]],["Fsm7",[0,"E5",1],[1,"C#5",1],[2,"A4",2]],["Gmaj7",[0,"B4",1],[1,"D5",1],[2,"G5",1],[3,"F#5",1]],["A7sus",[0,"E5",2],[2.5,"D5",.5],[3,"E5",1]],["Em9",[0,"G5",1.5],[1.5,"F#5",.5],[2,"E5",1],[3,"B4",1]],["A",[0,"C#5",1],[1,"E5",1],[2,"A5",2]],["Fsm7",[0,"A5",1],[1,"E5",1],[2,"C#5",1],[3,"E5",1]],["Bm7",[0,"D5",3]],["Gmaj7",[0,"B4",.5],[.5,"D5",.5],[1,"G5",1.5],[2.5,"F#5",.5],[3,"D5",1]],["A",[0,"E5",1.5],[1.5,"F#5",.5],[2,"E5",1],[3,"C#5",1]],["Dmaj9",[0,"D5",3]],["Dmaj9",[1,"A5",.5],[1.5,"D6",.5],[2,"F#6",1.5]]],uf=7,Yi=()=>(uf=uf*16807%2147483647)/2147483647;function a_(e){let t=e.createGain(),a=e.createDynamicsCompressor();a.threshold.value=-16,a.ratio.value=2.5,a.attack.value=.02,a.release.value=.3,t.connect(a).connect(e.destination);let r=e.createGain(),i=e.createGain();i.gain.value=.34,r.connect(t);let n=Math.floor(e.sampleRate*3.2),o=e.createBuffer(2,n,e.sampleRate);for(let b=0;b<2;b++){let T=o.getChannelData(b),A=0;for(let w=0;w<n;w++){let E=w/n;A+=(Yi()*2-1-A)*(.55-.45*E),T[w]=A*(1-E)**3}}let s=e.createConvolver();s.buffer=o,i.connect(s).connect(t);let l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),h=l.getChannelData(0);for(let b=0;b<h.length;b++)h[b]=Yi()*2-1;let c=(b=0,T=1)=>{let A=e.createGain(),w=e.createStereoPanner();w.pan.value=b;let E=e.createGain();return E.gain.value=T,A.connect(w),w.connect(r),w.connect(E).connect(i),A},d=c(-.12,.9),u=c(.1,1.2),f=c(0,1),m=c(0,.15),x=c(.05,.35),v=(b,T,A,w,E)=>{let C=e.createBiquadFilter();C.type="lowpass",C.frequency.setValueAtTime(700+3e3*A,b),C.frequency.exponentialRampToValueAtTime(500,b+1.6),C.connect(E);let R=Math.max(.9,w+1.1)*(T>500?.9:1.15);[[1,1],[2.001,.32],[3.004,.12],[4.01,.05]].forEach(([I,z],U)=>{let k=e.createOscillator();k.frequency.value=T*I,k.detune.value=(Yi()-.5)*5;let G=e.createGain(),q=R/(1+U*.7);G.gain.setValueAtTime(1e-4,b),G.gain.exponentialRampToValueAtTime(A*z*.5,b+.009),G.gain.exponentialRampToValueAtTime(A*z*.17,b+.28),G.gain.exponentialRampToValueAtTime(1e-4,b+q),k.connect(G).connect(C),k.start(b),k.stop(b+q+.02)})},p=(b,T,A)=>{for(let[w,E,C]of[[1,1,2.4],[3.01,.22,.9]]){let R=e.createOscillator();R.frequency.value=T*w;let I=e.createGain();I.gain.setValueAtTime(1e-4,b),I.gain.exponentialRampToValueAtTime(A*E,b+.006),I.gain.exponentialRampToValueAtTime(1e-4,b+C),R.connect(I).connect(u),R.start(b),R.stop(b+C+.02)}},y=(b,T,A,w)=>{let E=e.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(380,b),E.frequency.linearRampToValueAtTime(820,b+A*.5),E.frequency.linearRampToValueAtTime(380,b+A+.8);let C=e.createGain();C.gain.setValueAtTime(0,b),C.gain.linearRampToValueAtTime(w,b+.9),C.gain.setValueAtTime(w,b+A-.2),C.gain.linearRampToValueAtTime(0,b+A+.9),E.connect(C).connect(f);for(let R of[-7,6]){let I=e.createOscillator();I.type="sawtooth",I.frequency.value=T,I.detune.value=R,I.connect(E),I.start(b),I.stop(b+A+1)}},g=(b,T,A,w)=>{let E=e.createOscillator();E.type="triangle",E.frequency.value=T;let C=e.createBiquadFilter();C.type="lowpass",C.frequency.value=260;let R=e.createGain();R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(w,b+.03),R.gain.exponentialRampToValueAtTime(w*.45,b+A*.8),R.gain.exponentialRampToValueAtTime(1e-4,b+A+.1),E.connect(C).connect(R).connect(m),E.start(b),E.stop(b+A+.15)},_=(b,T,A,w)=>{let E=e.createBufferSource();E.buffer=l;let C=e.createBiquadFilter();C.type="bandpass",C.frequency.value=A,C.Q.value=.7;let R=e.createGain();R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(T,b+.012),R.gain.exponentialRampToValueAtTime(1e-4,b+w),E.connect(C).connect(R).connect(x),E.start(b,Yi()*3),E.stop(b+w+.02)},S=(b,T)=>{let A=e.createOscillator();A.frequency.setValueAtTime(95,b),A.frequency.exponentialRampToValueAtTime(46,b+.11);let w=e.createGain();w.gain.setValueAtTime(T,b),w.gain.exponentialRampToValueAtTime(1e-4,b+.26),A.connect(w).connect(x),A.start(b),A.stop(b+.28)};return{out:t,noise:l,bar(b,T){let A=Math.floor(b/Uh.length),w=b%Uh.length,[E,...C]=Uh[w],[R,I,z]=t_[E],U=()=>(Yi()-.5)*.014,k=G=>G%1==.5?.06*Qa:0;if(I.forEach((G,q)=>{if(b<2&&q%2)return;let te=q/2;v(Math.max(T,T+te*Qa+k(te)+U()),gi(G),.17+(q===0?.07:0)+Yi()*.03,.8,d)}),z.forEach(G=>y(T,gi(G),df,.017)),b>=2&&(g(T,gi(R)*(gi(R)<50?2:1),Qa*1.7,.26),g(T+Qa*2.5,gi(R)*(gi(R)<50?2:1),Qa*1.2,.17)),C.forEach(([G,q,te],ne)=>{let ce=Math.max(T,T+G*Qa+k(G)+U());v(ce,gi(q),.3+Yi()*.05+(ne===0?.03:0),te*Qa,u),(A%2==1||w>=8)&&te>=1&&p(ce+.012,gi(q)*2,.03)}),b>=4&&w<15){S(T,.2),S(T+2.5*Qa+.06*Qa,.13);for(let G of[1,3])_(T+G*Qa+.012,.055,2100,.2);for(let G=0;G<8;G++)_(T+G/2*Qa+k(G/2),G%2?.02:.012,8200,.06)}}}}function r_(e,t){let a=(f,m,x,v)=>{let p=e.createBufferSource();p.buffer=t.noise,p.loop=!0;let y=e.createBiquadFilter();y.type=f,y.frequency.value=m,y.Q.value=x;let g=e.createGain();return g.gain.value=v,p.connect(y).connect(g).connect(t.out),p.start(),{f:y,g}},r=a("bandpass",420,.6,.02),i=a("highpass",3800,.3,.003),n=a("bandpass",900,.9,0),o=f=>{let m=e.createStereoPanner();m.pan.value=Math.random()*1.6-.8,m.connect(t.out);let x=2500+Math.random()*1500,v=2+Math.floor(Math.random()*4);for(let p=0;p<v;p++){let y=f+p*(.11+Math.random()*.05),g=e.createOscillator();g.frequency.setValueAtTime(x*(1+Math.random()*.12),y),g.frequency.exponentialRampToValueAtTime(x*(1.22-Math.random()*.4),y+.08);let _=e.createGain();_.gain.setValueAtTime(1e-4,y),_.gain.exponentialRampToValueAtTime(.011,y+.015),_.gain.exponentialRampToValueAtTime(1e-4,y+.1),g.connect(_).connect(m),g.start(y),g.stop(y+.12)}},s=f=>{let m=e.currentTime+.01,x=e.createBufferSource();x.buffer=t.noise;let v=e.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(900,m),v.frequency.exponentialRampToValueAtTime(260,m+.2),v.Q.value=.8;let p=e.createGain();p.gain.setValueAtTime(1e-4,m),p.gain.exponentialRampToValueAtTime(.075*f,m+.02),p.gain.exponentialRampToValueAtTime(1e-4,m+.24),x.connect(v).connect(p).connect(t.out),x.start(m,Math.random()),x.stop(m+.3)},l=f=>{for(let[m,x]of[[.02,.26],[.4,.75]])for(let[v,p]of[[587,1],[740,.7],[880,.5]]){let y=e.currentTime+m,g=e.createOscillator();g.type="triangle",g.frequency.setValueAtTime(v*.96,y),g.frequency.exponentialRampToValueAtTime(v,y+.07),g.frequency.setValueAtTime(v,y+x-.08),g.frequency.exponentialRampToValueAtTime(v*.97,y+x);let _=e.createGain();_.gain.setValueAtTime(1e-4,y),_.gain.exponentialRampToValueAtTime(.02*p*f,y+.05),_.gain.setValueAtTime(.02*p*f,y+x-.1),_.gain.exponentialRampToValueAtTime(1e-4,y+x+.12),g.connect(_).connect(t.out),g.start(y),g.stop(y+x+.15)}},h=f=>{let m=e.currentTime+.01;for(let[x,v,p,y]of[[0,340,820,1],[.07,620,1180,.55]]){let g=e.createOscillator();g.frequency.setValueAtTime(v,m+x),g.frequency.exponentialRampToValueAtTime(p,m+x+.07);let _=e.createGain();_.gain.setValueAtTime(1e-4,m+x),_.gain.exponentialRampToValueAtTime(.16*y*f,m+x+.012),_.gain.exponentialRampToValueAtTime(1e-4,m+x+.13),g.connect(_).connect(t.out),g.start(m+x),g.stop(m+x+.15)}},c=e.currentTime+2,d=f=>{let m=e.currentTime,x=.5+.5*Math.sin(m*.37)*Math.sin(m*.23+1);r.g.gain.setTargetAtTime(.012+.022*x,m,.8),r.f.frequency.setTargetAtTime(300+320*x,m,.8),i.g.gain.setTargetAtTime(.0015+.004*x,m,.8),n.g.gain.setTargetAtTime(f*(.012+.012*(.5+.5*Math.sin(m*1.4))),m,.4),m>c&&(o(m+.05),c=m+2.5+Math.random()*6)},u=(f,m,x,v,p,y=0)=>{let g=e.currentTime+.01+y,_=e.createOscillator();_.type=f,_.frequency.setValueAtTime(m,g),_.frequency.exponentialRampToValueAtTime(x,g+p*.7);let S=e.createGain();S.gain.setValueAtTime(1e-4,g),S.gain.exponentialRampToValueAtTime(v,g+.006),S.gain.exponentialRampToValueAtTime(1e-4,g+p),_.connect(S).connect(t.out),_.start(g),_.stop(g+p+.02)};return{play:d,chuff:s,whistle:l,pop:h,sound:(f,m)=>{if(f==="twang")u("triangle",330,150,.14*m,.2),s(.5*m);else if(f==="thunk")u("triangle",240,95,.2*m,.12),u("square",900,500,.018*m,.05);else if(f==="ouch")u("sine",520,900,.13*m,.13),u("sine",900,480,.11*m,.2,.1);else if(f==="cast")s(.6*m),u("sine",420,760,.03*m,.22);else if(f==="plunge"){s(2.4*m);for(let[x,v]of[[420,0],[300,.05],[520,.14],[640,.24]])u("sine",x,x*.4,.12*m,.24,v)}else if(f==="stroke")s(.42*m),u("sine",360+Math.random()*160,240,.022*m,.16,.06);else if(f==="wade")s(.3*m);else if(f==="dip")u("sine",620,330,.07*m,.12);else if(f==="bite"){u("sine",560,170,.18*m,.24);for(let x of[.05,.19])u("triangle",1050,1400,.07*m,.1,x)}else if(f==="splash"){s(1.6*m);for(let[x,v]of[[620,0],[820,.07],[520,.15]])u("sine",x,x*.35,.09*m,.18,v)}else if(f==="catch"){for(let[x,v]of[523,659,784,1047].entries())u("triangle",v,v*1.001,.1*m,.42,x*.085);u("sine",2093,2100,.03*m,.7,.36)}else u("sine",700,190,.12*m,.22)}}}var i_=.85;function n_(){let e=null,t,a,r=0,i=0,n=0,o=!1,s=()=>{if(o&&e.state==="running"){for(i<e.currentTime&&(i=e.currentTime+.1);i<e.currentTime+1.2;)t.bar(r++,i),i+=df;a.play(n)}},l=(h,c)=>{let d=t.out.gain;d.cancelScheduledValues(e.currentTime),d.setTargetAtTime(h,e.currentTime,c)};return document.addEventListener("visibilitychange",()=>{e&&o&&(document.hidden?e.suspend():e.resume())}),{get on(){return o},async play(){o=!0,e||(e=new AudioContext,t=a_(e),t.out.gain.value=0,a=r_(e,t),i=e.currentTime+.25,setInterval(s,250)),await e.resume(),l(i_,.6),s()},stop(){o=!1,l(0,.18),setTimeout(()=>!o&&e.suspend(),900)},setLake(h){n=h},chuff:h=>o&&h>.02&&a?.chuff(h),whistle:h=>o&&h>.02&&a?.whistle(h),sound:(h,c)=>o&&c>.02&&a?.sound(h,c),pop:h=>o&&h>.02&&a?.pop(h)}}function o_(e){let t=e.getExtension("EXT_disjoint_timer_query_webgl2");if(!t)return null;let a=null,r=!1;return{measure(i){if(r)return i();a??=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),r=!0},read(){return!r||!e.getQueryParameter(a,e.QUERY_RESULT_AVAILABLE)?null:(r=!1,e.getParameter(t.GPU_DISJOINT_EXT)?null:e.getQueryParameter(a,e.QUERY_RESULT)/1e6)}}}var s_="varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function l_(e){let t=e.getDrawingBufferSize(new le),a=new Na(t.x,t.y,{type:Lr,samples:4});a.depthTexture=new P0(t.x,t.y,ls);let r=()=>new Na(t.x>>2,t.y>>2,{type:Lr,depthBuffer:!1}),i=r(),n=()=>[Math.ceil(t.x/8),Math.ceil(t.y/8)],o=new Na(...n(),{type:Lr,depthBuffer:!1}),s=r(),l=new Io(-1,1,1,-1,0,1),h=new He;h.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));let c=new We(h);c.frustumCulled=!1;let d=(S,b)=>new ia({uniforms:S,vertexShader:s_,fragmentShader:b,depthTest:!1,depthWrite:!1}),u=d({tex:{value:a.texture},px:{value:new le}},`uniform sampler2D tex; uniform vec2 px; varying vec2 vUv;
    void main(){
      vec3 c = vec3(0.0);
      for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++)
        c += min(texture2D(tex, vUv + (vec2(x, y) * 2.0 - 1.0) * px).rgb, vec3(1.6));
      c *= 0.25;
      if (!(dot(c, c) < 100.0)) c = vec3(0.0);   // one bad pixel must not spread through the glow
      float l = dot(c, vec3(0.3, 0.59, 0.11));
      gl_FragColor = vec4(c * smoothstep(0.5, 1.0, l), 1.0);
    }`),f=d({tex:{value:null},dir:{value:new le}},`uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
    void main(){
      vec3 c = vec3(0.0); float w = 0.0;
      for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) / 14.0); c += texture2D(tex, vUv + dir * float(i)).rgb * k; w += k; }
      gl_FragColor = vec4(c / w, 1.0);
    }`),m={depth:{value:a.depthTexture},px:{value:new le},near:{value:.1},far:{value:1e3},focus:{value:15},range:{value:10},maxBlur:{value:5},tilt:{value:0}},x=`
    uniform sampler2D depth;
    uniform vec2 px;
    uniform float near, far, focus, range, maxBlur, tilt;
    varying vec2 vUv;
    float viewZ(vec2 uv){ float d = texture2D(depth, uv).x; return near * far / (far - d * (far - near)); }
    float coc(float z){ return clamp((abs(z - focus) / (z + 4.0) * 24.0 - range * 0.16) / 6.0, 0.0, 1.0); }
    // miniature look: the top and bottom of high shots melt away
    float edgeBlur(vec2 uv){ return tilt * smoothstep(0.17, 0.5, abs(uv.y - 0.45)); }`,v=d(m,`${x}
    void main(){
      float m = edgeBlur(vUv);
      for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) m = max(m, coc(viewZ(vUv + vec2(x, y) * px * (2.0 + maxBlur * 0.34))));
      gl_FragColor = vec4(m, 0.0, 0.0, 1.0);
    }`),p={a:r(),b:r()},y=d({tex:{value:a.texture},depth:m.depth,sun:{value:new le(.5,.5)},first:{value:1},aspect:{value:1}},`uniform sampler2D tex, depth; uniform vec2 sun; uniform float first, aspect; varying vec2 vUv;
    void main(){
      vec2 to = (sun - vUv) * (first > 0.5 ? 0.9 : 0.16) / 20.0;
      vec2 uv = vUv;
      vec3 c = vec3(0.0); float w = 0.0;
      for (int i = 0; i < 20; i++) {
        float k = 1.0 - float(i) / 24.0;
        vec3 s = texture2D(tex, uv).rgb;
        if (first > 0.5) {
          vec2 d = (uv - sun) * vec2(aspect, 1.0);
          // nothing is known of the sky beyond the picture's edge
          float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
          s = min(s, vec3(1.4)) * step(0.999999, texture2D(depth, uv).x) * (1.0 - smoothstep(0.0, 0.62, length(d))) * inside;
        }
        c += s * k; w += k;
        uv += to;
      }
      gl_FragColor = vec4(c / w, 1.0);
    }`),g=d({...m,rays:{value:p.b.texture},shafts:{value:0},tiles:{value:o.texture},tex:{value:a.texture},bloom:{value:i.texture},spin:{value:0}},`
    ${x}
    uniform sampler2D tex, bloom, tiles, rays;
    uniform float shafts, spin;   // spin turns the blur's pattern, for averaging several
    void main(){
      // a whisper of softness over everything: less grain, more paint
      vec3 col = texture2D(tex, vUv).rgb * 0.4
        + (texture2D(tex, vUv + px * vec2(0.75, 0.25)).rgb + texture2D(tex, vUv + px * vec2(-0.25, 0.75)).rgb
         + texture2D(tex, vUv + px * vec2(-0.75, -0.25)).rgb + texture2D(tex, vUv + px * vec2(0.25, -0.75)).rgb) * 0.15;
      if (texture2D(tiles, vUv).r > 0.02) {
        float z0 = viewZ(vUv);
        float edge = edgeBlur(vUv);
        float c0 = max(coc(z0), edge);
        float w = 1.0;
        for (int i = 0; i < 22; i++) {
          float f = (float(i) + 0.5) / 22.0;
          float r = sqrt(f);
          float ang = float(i) * 2.39996 + spin;
          vec2 uv = vUv + vec2(cos(ang), sin(ang)) * r * maxBlur * px;
          float z = viewZ(uv);
          float c = max(coc(z), edge);
          // things behind must not smear over something sharp in front
          if (z > z0) c = min(c, c0);
          float k = smoothstep(r - 0.22, r + 0.08, c);
          col += min(texture2D(tex, uv).rgb, vec3(1.5)) * k;
          w += k;
        }
        col /= w;
      }
      col += texture2D(bloom, vUv).rgb * 0.2;
      if (shafts > 0.0) col += texture2D(rays, vUv).rgb * shafts * (1.0 - col * 0.5);
      col = col / (1.0 + max(max(col.r, max(col.g, col.b)) - 0.9, 0.0) * 0.5);
      // warm highlights, a touch of saturation
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, 1.06);
      col *= mix(vec3(0.97, 1.0, 1.03), vec3(1.03, 1.01, 0.95), smoothstep(0.1, 0.8, l));
      vec2 v = vUv - 0.5;
      col *= 1.0 - dot(v, v) * 0.34;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
      #include <colorspace_fragment>
    }`),_=(S,b)=>{c.material=S,e.setRenderTarget(b),e.render(c,l)};return{uniforms:g.uniforms,scene:a,target:null,setSun(S,b,T){y.uniforms.sun.value.set(S,b),g.uniforms.shafts.value=T},setSize(){e.getDrawingBufferSize(t),a.setSize(t.x,t.y),i.setSize(t.x>>2,t.y>>2),s.setSize(t.x>>2,t.y>>2),o.setSize(...n());for(let S of[p.a,p.b])S.setSize(t.x>>2,t.y>>2)},render(S,b){e.setRenderTarget(a),e.render(S,b),u.uniforms.px.value.set(1/t.x,1/t.y),_(u,i);for(let A of[1,2.2])f.uniforms.tex.value=i.texture,f.uniforms.dir.value.set(4*A/t.x,0),_(f,s),f.uniforms.tex.value=s.texture,f.uniforms.dir.value.set(0,4*A/t.y),_(f,i);if(g.uniforms.shafts.value>0){let A=y.uniforms;A.aspect.value=t.x/t.y,A.tex.value=a.texture,A.first.value=1,_(y,p.a),A.tex.value=p.a.texture,A.first.value=0,_(y,p.b)}let T=m;T.px.value.set(1/t.x,1/t.y),T.near.value=b.near,T.far.value=b.far,_(v,o),_(g,this.target)}}}var h_=15,Sl=.85,ff=.2,c_=21;function d_(e,t,a=1800){let r=new Rx({canvas:e,antialias:!1,powerPreference:"high-performance"}),i=Math.min(devicePixelRatio,t.pixelRatio);r.setPixelRatio(i),r.setSize(innerWidth,innerHeight),r.shadowMap.enabled=!0,r.shadowMap.type=2;let n=new pg,o=new Sa(32,innerWidth/innerHeight,.3,a);o.layers.enable(1);let s=l_(r),l=()=>{Fe.uPixel.value=2/r.domElement.height,s.setSize()};l();let h=!1;addEventListener("resize",()=>h=!0);let c=()=>{h=!1,o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),r.setPixelRatio(i),r.setSize(innerWidth,innerHeight),l()},d=o_(r.getContext()),u={last:0,sum:0,n:-90,trial:null,over:!1},f=v=>{let p=performance.now(),y=p-u.last;if(u.last=p,u.over||!v.adaptive||y>250||u.n++<0||(u.sum+=y,u.n<100))return;let g=u.sum/u.n;Object.assign(u,{sum:0,n:-20}),u.trial&&g>u.trial.mean*.93?(v.setRatio(u.trial.ratio),u.over=!0):(u.trial=null,g<c_||i<=Sl||(u.trial={mean:g,ratio:i},v.setRatio(Math.max(Sl,i-ff))))},m=null,x=-60;return{renderer:r,scene:n,camera:o,post:s,adaptive:!0,get stats(){return{ratio:i,gpu:m&&+m.toFixed(1),height:r.domElement.height}},setRatio(v){i=v,h=!0},draw(v){if(h&&c(),!d)return v(),f(this);d.measure(v);let p=d.read();p===null||x++<0||(m=m===null?p:Ce(m,p,.04),!this.adaptive||x<120||m<h_||i<=Sl||(this.setRatio(Math.max(Sl,i-ff)),x=0,m=null))}}}var pf=new D,u_=new lr(0,0,0,"YXZ"),mf=e=>Ca.clamp((1.3-e)/.85,0,1);function Nh(e,t){let a=mf(t);return 2*Ca.RAD2DEG*Math.atan(Math.tan(e*Ca.DEG2RAD/2)*(1+.55*a))}var Fh=(e,t)=>.5+(e-.5)*(1-.85*mf(t));function Tl(e,t,{sx:a,sy:r,yaw:i,pitch:n,dist:o,fov:s}){e.fov!==s&&(e.fov=s,e.updateProjectionMatrix()),e.quaternion.setFromEuler(u_.set(-n*Ca.DEG2RAD,-i*Ca.DEG2RAD,0));let l=Math.tan(s*Ca.DEG2RAD/2),h=l*Math.min(e.aspect,16/9);pf.set((a*2-1)*h,(1-r*2)*l,-1).normalize().applyQuaternion(e.quaternion),e.position.copy(t).addScaledVector(pf,-o)}var Oh={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},kh=3.8,gf=6,vf=1.3,f_=.56,p_=.6,El={speed:3.3,seconds:.42},m_=.4,g_=32,v_=4.4,xf={dist:10,pitch:33},x_=[0,.3,.6,.9,1.15,1.35],Ar={dist:3.9,sx:.31,sy:.7,fov:40,lift:.3},y_=55,__=.4,b_=[[.24,0],[-.24,0],[0,.24],[0,-.24]];function M_({map:e,hero:t,companions:a,obstacles:r,blocks:i,canvas:n,stick:o,bow:s,fishing:l,ride:h,onMoveKey:c}){let d=new D,u=new D,f=new Set,m=document.getElementById("ui"),x=!1;addEventListener("keydown",V=>{x=V.shiftKey&&!V.target.matches?.("input"),!Oh[V.code]||m.inert||V.target.matches?.("input")||(V.preventDefault(),c(),f.add(V.code))}),addEventListener("keyup",V=>{x=V.shiftKey,f.delete(V.code)}),addEventListener("blur",()=>f.clear());let v=e.view??{yaw:0,pitch:34,dist:16},p={...v},y={...v},g=V=>p.dist=ze(p.dist*V,3.5,30),_=new Map,S=()=>{let[[V,K],[ie,re]]=_.values();return Math.hypot(V-ie,K-re)||1};s.turn=(V,K)=>{if(s.drawing){let ie=s.mouse?.11:.16;p.yaw+=V*ie,s.pitch=ze(s.pitch+K*ie*.88,-42,46)}else p.yaw+=V*.29,p.pitch=ze(p.pitch+K*.23,-4,69)};let b=new Sa,T=new D,A=V=>{let[K,ie]=[p.yaw,s.pitch],{aspect:re}=b,de=Nh(Ar.fov,re),Ee=de/2,Me=Math.atan(Math.tan(Ee*Ca.DEG2RAD)*re)*180/Math.PI;d.copy(t.root.position).y+=.7+Ar.lift;for(let ae=0;ae<24;ae++){if(Tl(b,d,{sx:Fh(Ar.sx,re),sy:Ar.sy,fov:de,yaw:K,pitch:ie,dist:Ar.dist}),b.updateMatrixWorld(),T.copy(V).applyMatrix4(b.matrixWorldInverse),T.z>-.5)return;T.applyMatrix4(b.projectionMatrix);let{x:P,y:M}=T;if(Math.abs(P)+Math.abs(M)<.004)break;if(K+=ze(P,-1,1)*Me*.8,ie-=ze(M,-1,1)*Ee*.8,Math.abs(K-p.yaw)>y_||ie<-42||ie>46)return}Object.assign(p,{yaw:K}),s.pitch=ie};s.onBegin=V=>{if(s.pitch=ze(y.pitch*.12,-4,7),E=__,!V)return;let K=s.seek(V);Math.hypot(K.x-t.x,K.z-t.z)>2.5&&A(K)};let w=0,E=0,C=0,R=V=>{w-=V,!s.target||w<=0?(s.target=s.seek(),C=s.target.distanceTo(u),w=.4):s.along(C,s.target);let{x:K,y:ie,z:re}=s.target,de=Math.hypot(K-t.x,re-t.z);return s.tilt=ze(Math.atan2(ie-t.root.position.y-.75,Math.max(de,.4)),-.9,.9),de>.5?Math.atan2(K-t.x,re-t.z):t.yaw};n.addEventListener("contextmenu",V=>V.preventDefault()),n.addEventListener("pointerdown",V=>{_.set(V.pointerId,[V.clientX,V.clientY]),n.setPointerCapture(V.pointerId),V.button===2&&V.pointerType==="mouse"&&s.begin(!0)}),n.addEventListener("pointermove",V=>{let K=_.get(V.pointerId);if(!K)return;let ie=[V.clientX,V.clientY];if(_.size>1){let re=S();_.set(V.pointerId,ie),g(re/S())}else s.drawing&&s.mouse||s.turn(ie[0]-K[0],ie[1]-K[1]),_.set(V.pointerId,ie)});for(let V of["pointerup","pointercancel"])n.addEventListener(V,K=>{_.delete(K.pointerId),K.pointerType==="mouse"&&K.button===2&&s.end(V==="pointerup")});n.addEventListener("wheel",V=>g(Math.exp(V.deltaY*.001)),{passive:!0});let I=(V,K,ie=t.ground??void 0,re=null)=>{let de=h?.allows(V,K,ie);if(de!==void 0)return!de;if(r.some(Me=>(Me.x-V)**2+(Me.z-K)**2<(Me.r+.25)**2))return!0;let Ee=qr(V,K);return Ee?ie<Ee.y-.5?!Ee.open:!re&&b_.some(([Me,ae])=>!qr(V+Me,K+ae)&&(pi(V+Me,K+ae)||xl(V+Me,K+ae))):!re&&pi(V,K)&&ie>Yr(V,K)+.3?!0:xl(V,K)||dh(V,K,ie)||i(V,K)},z=1,U=null,k=0,G=(V,K)=>{qr(t.x,t.z)?.open&&pi(t.x+V*.9,t.z+K*.9)&&(U={dx:V,dz:K,left:El.seconds},k=0)},q=V=>{if(U){Object.assign(t,{x:t.x+U.dx*El.speed*V,z:t.z+U.dz*El.speed*V,yaw:Math.atan2(U.dx,U.dz),speed:El.speed}),(U.left-=V)<0&&(U=null);return}let K=o.x,ie=o.y,re=Math.hypot(K,ie),de=(F,he)=>t.yaw=Gr(t.yaw,F,he,V);s.drawing&&de(R(V),16);let Ee=re<.7?Ce(vf,kh,re/.7):Ce(kh,gf,(re-.7)/.3),Me=l.active&&!((re||f.size)&&l.leave());!s.drawing&&!Me&&(p.yaw+=K*g_*V);for(let F of f)K+=Oh[F][0],ie+=Oh[F][1];if(Me||!K&&!ie){t.speed=yt(t.speed,0,12,V);return}let ae=Math.hypot(K,ie),P=y.yaw*Ca.DEG2RAD,M=(K*Math.cos(P)+ie*Math.sin(P))/ae,O=(K*Math.sin(P)-ie*Math.cos(P))/ae,B=t.swimming?f_:Ce(1,p_,ze(t.depth/t.draught,0,1));t.speed=yt(t.speed,(s.drawing?vf:f.size?x?gf:kh:Ee)*B,t.swimming?3.5:8,V),s.drawing||de(Math.atan2(M,O),t.swimming?5:11);let $=I(t.x,t.z);for(let F of x_)for(let he of F?[z,-z]:[0]){let[J,H]=[Math.cos(F*he),Math.sin(F*he)],ge=t.speed*V*J,[se,ve]=[t.x+(M*J-O*H)*ge,t.z+(O*J+M*H)*ge];if(!$&&I(se,ve)){if(!F&&t.speed>4.3999999999999995&&G(M,O),U)return}else{t.swimming&&qr(se,ve)&&(U={dx:M,dz:O,left:.15}),[t.x,t.z]=[se,ve],he&&(z=he),k=0;return}}t.speed=0,!t.swimming&&(k+=V)>m_&&G(M,O)},te=new D,ne=!0,ce=0,be=null,Z=0;return{name:"explore",view:p,logo:!1,enter(V=!1){Object.assign(p,v),Object.assign(y,v),ne=!0,U=null,be=V?null:fh(t.x,t.z),Z=0},update(V){q(V),h?.settle(t),a.reduce((ie,re)=>(h?.escort(re,ie,V)||re.followLeader(ie,V,(de,Ee,Me)=>I(de,Ee,Me,qr(re.x,re.z)?.open?re:null)),re),t);let K=fh(t.x,t.z);Z-=V,K&&K!==be&&(be=K,Z=v_)},frame(V,K,ie){ce=yt(ce,+!!t.aiming,9,ie),E-=ie,u.copy(V.position),b.aspect!==V.aspect&&(b.aspect=V.aspect,b.updateProjectionMatrix());let re=ml(t.x,t.z),de=re&&!re.spec.open||t.aboard,Ee=de?{...p,dist:Math.min(p.dist,xf.dist),pitch:Math.max(p.pitch,t.aboard?12:xf.pitch)}:{...p},Me=l.view;Me&&Object.assign(Ee,Me.most?{dist:Math.min(Ee.dist,Me.most)}:Me);for(let P of Object.keys(p))y[P]=yt(y[P],Ee[P],de||Me||y.dist<p.dist-.1?4:8,ie);t.aiming&&(y.yaw=yt(y.yaw,p.yaw,E>0?8:60,ie)),ne&&te.copy(K),ne=!1,te.lerp(K,1-Math.exp(-(t.aboard?30:7+14*ce)*ie));let ae=(P,M)=>Ce(P,M,ce);d.copy(te).y+=Ar.lift*ce,Tl(V,d,{sx:ae(.5,Fh(Ar.sx,V.aspect)),sy:ae(.6,Ar.sy),fov:Nh(ae(34,Ar.fov),V.aspect),yaw:y.yaw,pitch:ae(y.pitch,s.pitch),dist:ae(y.dist,Ar.dist)})},get card(){return Z>0?be:null}}}var Bh=Ne.film,Vh=yl.getLength();function Al(e){let t=ze(e/Vh,0,1),a=yl.getPointAt(t),r=yl.getTangentAt(t),i=Math.hypot(r.x,r.z)||1;return{x:a.x,z:a.z,tx:r.x/i,tz:r.z/i}}function w_(e){for(let t=0;t<=Vh;t+=.1)if(Al(t).z<=e)return t;return Vh}var es=il(Bh.walk.map(([e,t])=>[e,w_(t)]),1),[S_,T_,E_,A_,R_,C_]=[1,2,3,4,5,6].map(e=>il(Bh.camera,e)),yf=e=>({sx:S_(e),sy:T_(e),yaw:E_(e),pitch:A_(e),dist:R_(e),fov:C_(e)}),_f=new Sa(32,16/9),P_=Array.from({length:Bh.length*4+1},(e,t)=>{let a=t/4,{x:r,z:i}=Al(es(a)),n=new D(r,fi(r,i)+.7,i);Tl(_f,n,yf(a));let o=_f.position.clone();return{hero:n,eye:o,low:o.y-fi(o.x,o.z)<4.5}});function L_(e,t){let a=1/0;for(let{hero:r,eye:i,low:n}of P_){let[o,s]=[r.x-i.x,r.z-i.z],l=ze(((e-i.x)*o+(t-i.z)*s)/(o*o+s*s||1),0,.82);a=Math.min(a,Math.hypot(i.x+o*l-e,i.z+s*l-t),n?Math.hypot(i.x-e,i.z-t)-7:1/0)}return a}function D_({map:e,hero:t,companions:a}){let r=e.film,[i,n]=[il(r.dog,1),il(r.dog,2)],o=s=>{let l=Al(Math.max(0,es(s)-i(s)));return{x:l.x-l.tz*n(s),z:l.z+l.tx*n(s)}};return{name:"film",length:r.length,time:0,paused:!1,get done(){return this.time>=r.length},enter(){this.time=0},update(s){this.paused||(this.time+=s);let l=this.time,h=Al(es(l));Object.assign(t,{x:h.x,z:h.z,yaw:Math.atan2(h.tx,h.tz),speed:(es(l+.05)-es(l-.05))/.1,seated:l>=(r.sit??1/0)});let[c,...d]=a;if(!c)return;let u=o(l),f=o(l-.08),m=(u.x-f.x)/.08,x=(u.z-f.z)/.08,v=Math.hypot(m,x);Object.assign(c,u,{speed:v,seated:t.seated&&v<.2}),v>.25&&(c.yaw=Math.atan2(m,x)),d.reduce((p,y)=>(y.followLeader(p,s,()=>!1),y),c)},frame(s,l){let h=yf(this.time);Tl(s,l,{...h,sx:Fh(h.sx,s.aspect),fov:Nh(h.fov,s.aspect)})},get logo(){return this.time<r.logoUntil},get card(){let s=r.cards.find(([l,h])=>this.time>=l&&this.time<h);return s?e.areas.find(l=>l.id===s[2]):null}}}var I_={brown:["#a36a48","#5f3d40"],black:["#5b4a50","#352b3d"],fair:["#dcae70","#94694f"],auburn:["#bd6a45","#743f41"],ash:["#9c8a82","#5f5362"]},vi=(e,t,a,r)=>({jacket:e,jacketDeep:t,lock:I_[a],sneaker:r}),er=[vi(["#f9c55f","#c98350"],["#e8a94b","#b06f4a"],"brown",["#f4987f","#b8616c"]),vi(["#f29a86","#b35f73"],["#dd7f70","#984f66"],"black",["#fbe3b0","#c39a84"]),vi(["#8fd0b4","#54918f"],["#72b79c","#447a80"],"fair",["#f4b07f","#b8706a"]),vi(["#8dbce6","#5379b3"],["#6fa2d4","#44669f"],"auburn",["#fbe08f","#c4935e"]),vi(["#bcaae4","#7a69ad"],["#a08bd2","#665799"],"black",["#a5dccb","#629896"]),vi(["#fbefd8","#bda9a9"],["#e6d3b3","#a48e93"],"auburn",["#8dbce6","#5379b3"]),vi(["#a9c873","#64854f"],["#8fb05b","#536f4b"],"ash",["#f4987f","#b8616c"]),vi(["#f6b9c6","#b9758f"],["#e49bb0","#a0627f"],"fair",["#c9b8ee","#8573b5"])],z_={vi:{name:"Tiếng Việt",title:"Rong Chơi",logo:["Rong","Chơi"],tagline:"Qua đồi diều, đầm sen và vách mây",splash:{language:"Ngôn ngữ",loading:"Đang tải trò chơi",got:"Đang tải {got} / {all} MB",slow:"Mạng hơi chậm, đang thử lại…",lost:"Không tải được, bạn xem lại mạng nhé",unfit:"Trình duyệt này chưa chạy được game",again:"Thử lại",land:"Đang dựng đồi núi…",trees:"Đang trồng cây, dựng nhà…",grass:"Đang gieo cỏ và hoa…",kites:"Đang thả diều, gọi gió…",colours:"Đang pha màu…",chart:"Đang vẽ bản đồ…",door:"Đang mở cửa…",start:"Bắt đầu",go:"Đi thôi!"},maps:{meadow:"Đồng Cỏ",cliff:"Vách Mây Chiều"},going:e=>`Đang tới ${e}…`,places:{station:["Ga Đồng Cỏ","Toa cuối chở bạn đi một vòng"],house:["Nhà Trên Đồi","Lên lầu ra ban công ngắm diều"],home:["Nhà Cối Xay Gió","Cánh quạt quay theo từng cơn gió"],lake:["Đầm Sen","Lối tre quanh co giữa lá và hoa"],hill:["Đồi Thả Diều","Có đoàn tàu nhỏ chạy ngang qua"],island:["Đình Giữa Hồ","Chỉ ai biết bơi mới tới được"],pond:["Hồ Câu Cá","Thả cần, chờ phao nhúc nhích"],cliff:["Vách Mây Chiều","Nơi ngồi ngắm mặt trời đi ngủ"]},boards:{house:{title:"Mời vào!",line:"Cửa không khóa đâu"},pond:{title:"Hồ Câu Cá",line:"Cá ở đây dễ tính lắm"},station:{title:"Ga Đồng Cỏ",line:"Lên toa cuối, đi một vòng nhé",here:"Mời lên toa cuối cùng!",due:e=>`Tàu tới sau ${e} giây`}},buttons:{play:["Tự chơi"],watch:["Xem phim"],bow:["Bắn cung"],chat:["Nhắn tin"],musicOn:["Bật nhạc","Nhạc"],musicOff:["Tắt nhạc","Nhạc"],goTo:e=>[`Tới ${e}`,"Đổi cảnh"]},hints:{keys:"WASD / phím mũi tên để đi · Shift để chạy · kéo chuột để xoay · cuộn để zoom · M mở bản đồ<br>F hoặc chuột phải: giữ để giương cung, di chuột để ngắm, thả để bắn",touch:"Ngón trái gạt để đi, gạt hết cỡ để chạy<br>Ngón phải vuốt để xoay · chụm hai ngón để zoom<br>Giữ nút cung rồi rê để ngắm, thả để bắn",water:"E: câu cá khi đứng gần nước · Cứ đi xuống nước là bơi",waterTouch:"Lại gần nước để câu cá, đi xuống nước để bơi"},residents:{reader:{name:"Mọt Sách",hello:["Ồ, chào bạn nhỏ!","Suỵt… à, chào bạn 📖","Lại gặp bạn rồi!"],chat:["Sách này kể về một con cá biết bay đó.","Trên đồi gió mát, đọc sách là nhất.","Bạn thử câu cá chưa? Vui lắm đó.","Nghe nói Vách Mây Chiều đẹp lắm.","Chú cún của bạn dễ thương ghê."],bye:["Đi chơi vui nhé!","Hẹn gặp lại~","Mình đọc tiếp đây."]},mochi:{name:"Mochi",hello:["Mochi! Mochi!","Ơ, có khách! ✨","Chào cậu nha~"],chat:["Bọn mình là hai anh em mochi đó.","Bé kia cứ nhảy tưng tưng suốt.","Hoa ở đây thơm lắm, ngửi thử đi.","Cậu có thấy con diều nào rơi không?","Mềm mềm, tròn tròn, là tụi mình!"],bye:["Bái bai~","Nhớ quay lại chơi nha!","💕"]},mushroom:{name:"Nấm Đèn",hello:["Chào chào! 👋","Ồ, một bạn đồng hành mới!","Bạn đi đâu đó?"],chat:["Mình giữ đèn cho ai đi lạc buổi tối.","Cứ theo lối đá mà đi, nhiều chỗ đẹp lắm.","Chấm trên nón này mình tự tô đó.","Trời mưa là mình thích nhất!","Đầm sen dưới chân đồi đẹp lắm, ghé thử xem."],bye:["Cẩn thận dốc nha!","Lên đường vui vẻ!","Tối nhớ về sớm đó~"]}},fishing:{cast:"Câu cá",reel:"Thu cần",pull:"Giật!",again:"Câu tiếp",missed:"Ơ, hụt mất rồi…",size:e=>`${e} cm`,fresh:"lần đầu gặp!",best:"to nhất từ trước tới giờ!",met:(e,t)=>`Đã gặp ${e}/${t} loài cá`,names:{perch:"Cá Rô Đồng",carp:"Cá Chép",catfish:"Cá Trê",goldfish:"Cá Vàng",koi:"Cá Koi",snakehead:"Cá Lóc",gourami:"Cá Sặc",tilapia:"Cá Diêu Hồng",moonfish:"Cá Trăng",boot:"Chiếc Ủng Cũ",duck:"Vịt Cao Su"},lines:{boot:"Ai đánh rơi vậy ta?",duck:"Quạc!",moonfish:"Hiếm lắm mới gặp đó!"},shout:(e,t)=>t?`${e} ${t} cm! 🎣`:`${e}! 😂`},chart:{open:"Mở bản đồ",close:"Đóng bản đồ",you:"Bạn"},crowd:{offline:"đang chơi một mình",alone:"chưa có ai, rủ bạn vào nhé",many:e=>`${e} người đang rong chơi`},page:{contacts:"Liên hệ",me:"Đổi tên, đổi áo",message:"Tin nhắn",say:"Nói gì đó với mọi người…",send:"Gửi",nameAsk:"Bạn tên gì?",jackets:"Chọn màu áo",ready:"Đi chơi thôi"},jacket:e=>`Áo màu ${e}`,names:["Bé Nắng","Bé Mây","Bé Gió","Bé Sen","Bé Cỏ","Bé Diều","Bé Mưa","Bé Lúa","Bé Sao","Bé Tre"]},en:{name:"English",title:"Out & About",logo:["Out &","About"],tagline:"Over the hills, by the pond, up to the clouds",splash:{language:"Language",loading:"Loading the game",got:"Loading {got} / {all} MB",slow:"The network is a little slow, trying again…",lost:"Could not load the game. Please check your connection",unfit:"This browser cannot run the game yet",again:"Try again",land:"Raising the hills…",trees:"Planting trees, building houses…",grass:"Sowing grass and flowers…",kites:"Flying kites, calling the wind…",colours:"Mixing the colours…",chart:"Drawing the map…",door:"Opening the door…",start:"Start",go:"Off we go!"},maps:{meadow:"the Meadow",cliff:"Sunset Cliff"},going:e=>`On the way to ${e}…`,places:{station:["Meadow Station","The last car will take you round"],house:["Hillside House","Climb to the balcony, watch the kites"],home:["Windmill House","The sails turn with every gust"],lake:["Lotus Pond","Bamboo paths among leaves and blooms"],hill:["Kite Hill","A little train goes by"],island:["Lake Pavilion","Only swimmers ever get here"],pond:["Fishing Pond","Cast a line and watch the float"],cliff:["Sunset Cliff","A seat to watch the sun go to bed"]},boards:{house:{title:"Come in!",line:"The door is never locked"},pond:{title:"Fishing Pond",line:"The fish here are friendly"},station:{title:"Meadow Station",line:"Ride round in the last car",here:"All aboard the last car!",due:e=>`Next train in ${e} seconds`}},buttons:{play:["Explore"],watch:["Watch the film","Film"],bow:["Shoot","Bow"],chat:["Chat"],musicOn:["Play music","Music"],musicOff:["Stop music","Music"],goTo:e=>[`Go to ${e}`,"Places"]},hints:{keys:"WASD / arrow keys to walk · Shift to run · drag to look around · scroll to zoom · M for the map<br>F or right button: hold to draw the bow, move the mouse to aim, let go to shoot",touch:"Left thumb to walk, push all the way to run<br>Right thumb to look around · pinch to zoom<br>Hold the bow button, slide to aim, let go to shoot",water:"E: go fishing when you are near water · Walk on in to swim",waterTouch:"Walk up to water to fish, walk on in to swim"},residents:{reader:{name:"Bookworm",hello:["Oh, hello there!","Shh… oh, hi 📖","You again! Hello!"],chat:["This book is about a fish that can fly.","A breezy hill is the best place to read.","Have you tried fishing yet? It's fun.","They say Sunset Cliff is lovely.","Your little dog is so sweet."],bye:["Have a lovely day!","See you around~","Back to my book."]},mochi:{name:"Mochi",hello:["Mochi! Mochi!","Ooh, a visitor! ✨","Hi hi~"],chat:["We're two mochi siblings.","The little one never stops bouncing.","The flowers here smell so nice.","Have you seen a kite fall down?","Soft and round, that's us!"],bye:["Bye bye~","Come back and play!","💕"]},mushroom:{name:"Lamp Cap",hello:["Hello hello! 👋","Oh, a new friend!","Where are you off to?"],chat:["I keep a lamp for anyone lost at night.","Follow the stepping stones, there's lots to see.","I painted the spots on my cap myself.","Rainy days are my favourite!","The lotus pond below the hill is lovely."],bye:["Mind the slope!","Safe travels!","Be home before dark~"]}},fishing:{cast:"Fish",reel:"Reel in",pull:"Pull!",again:"Cast again",missed:"Oh, it got away…",size:e=>`${e} cm`,fresh:"first one ever!",best:"your biggest yet!",met:(e,t)=>`${e} of ${t} kinds of fish met`,names:{perch:"Perch",carp:"Carp",catfish:"Catfish",goldfish:"Goldfish",koi:"Koi",snakehead:"Snakehead",gourami:"Gourami",tilapia:"Rosy Tilapia",moonfish:"Moonfish",boot:"An Old Boot",duck:"Rubber Duck"},lines:{boot:"Now who lost this?",duck:"Quack!",moonfish:"Hardly anyone ever sees one!"},shout:(e,t)=>t?`${e}, ${t} cm! 🎣`:`${e}! 😂`},chart:{open:"Open the map",close:"Close the map",you:"You"},crowd:{offline:"playing on your own",alone:"nobody else here yet, invite a friend",many:e=>`${e} people out and about`},page:{contacts:"Contact",me:"Change name or jacket",message:"Message",say:"Say something to everyone…",send:"Send",nameAsk:"What's your name?",jackets:"Choose a jacket",ready:"Let's go out"},jacket:e=>`Jacket ${e}`,names:["Sunny","Misty","Breezy","Clover","Daisy","Skye","Robin","Poppy","Pebble","Maple"]}},bf=()=>z_[document.documentElement.lang],mt=bf(),Mf=[];function $i(e){Mf.push(e),e(mt)}addEventListener("language",()=>{mt=bf();for(let e of Mf)e(mt)});var Rl=256,Gh=65535/(Rl*2);function U_({time:e,x:t,z:a,yaw:r,speed:i,up:n=0,doing:o=0}){let s=new DataView(new ArrayBuffer(11)),l=h=>Math.min(65535,Math.max(0,Math.round((h+Rl)*Gh)));return s.setUint8(0,1),s.setUint16(1,e&65535),s.setUint16(3,l(t)),s.setUint16(5,l(a)),s.setUint8(7,Math.round(r/(Math.PI*2)*256)&255),s.setUint8(8,Math.min(255,Math.round(i*24))),s.setUint8(9,Math.min(255,Math.max(0,Math.round(n*32)))),s.setUint8(10,o),new Uint8Array(s.buffer)}var N_=(e,t)=>({time:e.getUint16(t),x:e.getUint16(t+2)/Gh-Rl,z:e.getUint16(t+4)/Gh-Rl,yaw:e.getUint8(t+6)/256*Math.PI*2,speed:e.getUint8(t+7)/24,up:e.getUint8(t+8)/32,doing:e.getUint8(t+9)}),F_=(e,t)=>[...String(e??"").slice(0,t*4).normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cs}\p{Zl}\p{Zp}]/gu,a=>a==="‍"?a:" ").replace(/\s+/g," ").trim()].slice(0,t).join("").replace(/(\p{M}{2})\p{M}+/gu,"$1").trim(),wf=e=>F_(e,16),O_=e=>Number.isInteger(e)&&e>=0&&e<8?e:0;function k_({form:e,button:t,onSay:a}){let r=e.querySelector("input");r.maxLength=120;let i=!1,n=()=>{i&&(document.body.classList.add("chatting"),e.classList.add("on"),r.focus())},o=()=>{document.body.classList.remove("chatting"),e.classList.remove("on"),r.value="",r.blur()};return e.addEventListener("submit",s=>{s.preventDefault();let l=r.value.trim();l&&a(l),o()}),r.addEventListener("keydown",s=>s.key==="Escape"&&o()),r.addEventListener("blur",()=>!r.value.trim()&&o()),addEventListener("keydown",s=>{s.key!=="Enter"||s.repeat||s.isComposing||!i||s.target!==document.body||(s.preventDefault(),n())}),t.addEventListener("click",n),{allow(s){i=s,t.hidden=!s,s||o()}}}var Hh=matchMedia("(pointer: coarse)").matches,B_=Hh&&Math.min(screen.width,screen.height)<600,Zi={on:Hh},Sf=e=>{Zi.on=e,document.body.classList.toggle("touch",e)};Sf(Hh),addEventListener("pointerdown",e=>e.pointerType==="touch"!==Zi.on&&Sf(e.pointerType==="touch"),!0);var Tf="rong-choi";function V_({card:e,onLook:t,onDone:a}){let[r]=e.getElementsByTagName("input"),i=e.querySelector(".jackets");r.maxLength=16;let n={name:"",look:0},o=!1;try{let c=JSON.parse(localStorage.getItem(Tf));n={name:wf(c.name),look:O_(c.look)},o=!!n.name}catch{}let s=er.map(({jacket:[c]},d)=>{let u=document.createElement("button");return u.type="button",u.style.setProperty("--colour",c),u.addEventListener("click",()=>l(d)),i.append(u),u});$i(()=>s.forEach((c,d)=>c.setAttribute("aria-label",mt.jacket(d+1))));let l=c=>{n={...n,look:c},s.forEach((d,u)=>d.setAttribute("aria-pressed",String(u===c))),t(c)},h=()=>{n.name=wf(r.value)||r.placeholder,o=!0;try{localStorage.setItem(Tf,JSON.stringify(n))}catch{}e.classList.remove("on"),e.inert=!0,document.activeElement?.blur(),a(n)};return e.inert=!0,e.addEventListener("submit",c=>{c.preventDefault(),h()}),e.addEventListener("keydown",c=>{c.key==="Escape"?h():c.repeat&&c.target===r&&c.key.length===1&&c.preventDefault()}),{get me(){return n},get known(){return o},open(){l(o?n.look:Math.floor(Math.random()*er.length)),r.placeholder=mt.names[Math.floor(Math.random()*mt.names.length)],r.value=n.name,e.inert=!1,e.classList.add("on"),Zi.on||(r.focus(),r.select())}}}var G_=e=>Math.min(9,Math.max(3.6,2.6+[...e].length*.075))*1e3,Ef=45,H_=/^(?:\p{Extended_Pictographic}(?:️|‍|\p{Emoji_Modifier}|\p{Extended_Pictographic})*\s*){1,4}$/u,Cl=(e,t)=>{let a=document.createElement("div");return a.className=e,t.append(a),a};function Af(e){let t=new D;function a({name:r="",tint:i="#f9c55f"}={}){let n=Cl("person",e),o=Cl("bubbles",n),s=Cl("tag",n);n.style.setProperty("--tint",i),s.textContent=r;let l=!0,h=!1,c=d=>{d.gone||(d.gone=!0,clearTimeout(d.timer),d.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"translateY(-.7em) scale(.82)"}],{duration:260,easing:"ease-in",fill:"forwards"}).onfinish=()=>d.remove())};return{set({name:d,tint:u,away:f}){s.textContent=d,n.style.setProperty("--tint",u),n.classList.toggle("away",!!f)},say(d){[...o.children].filter(f=>!f.gone).slice(0,-1).forEach(c);let u=Cl("bubble",o);u.textContent=d,u.classList.toggle("big",H_.test(d)),u.animate([{transform:"scale(0) rotate(-9deg)",easing:"cubic-bezier(.2,.7,.4,1)"},{transform:"scale(1.2,1.12) rotate(3deg)",offset:.34,easing:"ease-in-out"},{transform:"scale(.92,1.04) rotate(-1.6deg)",offset:.56,easing:"ease-in-out"},{transform:"scale(1.05,.98) rotate(.7deg)",offset:.77,easing:"ease-in-out"},{transform:"scale(1) rotate(0deg)"}],{duration:620}),u.timer=setTimeout(()=>c(u),G_(d))},hush:()=>[...o.children].forEach(c),hide:d=>h=d,follow(d,u){t.copy(u).applyMatrix4(d.matrixWorldInverse);let f=-t.z,m=!h&&f>.5&&f<Ef;if(m!==l&&(n.style.display=(l=m)?"":"none"),!m)return;t.applyMatrix4(d.projectionMatrix);let x=Math.min(1.15,Math.max(.62,13/f));n.style.transform=`translate(${((t.x*.5+.5)*innerWidth).toFixed(1)}px, ${((.5-t.y*.5)*innerHeight).toFixed(1)}px) scale(${x.toFixed(3)})`,n.style.zIndex=Math.round(2e3-f*20),n.style.setProperty("--dim",Math.min(1,(Ef-f)/10).toFixed(2))},remove(){for(let d of o.children)clearTimeout(d.timer);n.remove()}}}return{person:a}}var Rf=[1.5,6,30,180],W_=900,X_=.35,j_=6e4,q_=12e3,Cf=25e3;function Y_(e,t){let a=new Map,r=null,i="off",n={name:"",look:0},o=0,s=0,l=!1,h=0,c=0,d=0,u=[],f=(A,w)=>u.push(setTimeout(w,A)),m=()=>{u.forEach(clearTimeout),u=[]},x=A=>i==="online"&&r.send(JSON.stringify(A));function v(){m(),i="opening";let A=new URL("/room",location.href);A.protocol=A.protocol.replace("http","ws"),A.search=new URLSearchParams({map:e,...s?{r:s}:{}});let w=r=new WebSocket(A);w.binaryType="arraybuffer",w.onopen=()=>w.send(JSON.stringify({t:"hello",v:4,...n})),w.onmessage=({data:E})=>w===r&&(typeof E=="string"?b(E):T(new DataView(E))),w.onclose=({code:E})=>w===r&&p(E===4009),f(q_,()=>i==="opening"&&w.close())}function p(A){m();let w=i==="online";i="off",r=null,o=0;for(let E of a.values())t.leave(E);a.clear(),w&&performance.now()-c>j_&&(h=0),t.lost(),!l||h>=Rf.length||f((A?W_:Rf[h++])*1e3*(1+(Math.random()*2-1)*X_),v)}let y=()=>{i==="online"&&(r.send("ping"),f(Cf,y))};function g(A){let w=i!=="online";i="online",o=A.id,s=A.room,d=A.now-Date.now();let E=new Set(A.peers.map(C=>C.id));for(let C of[...a.values()])E.has(C.id)||S(C.id);for(let C of A.peers)_(C,!w);w&&(c=performance.now(),f(Cf,y),t.enter(a.get(o)))}function _(A,w){let E=a.get(A.id);E&&E.name!==A.name&&S(A.id);let C=a.get(A.id);if(C){Object.assign(C,A),t.change(C,w);return}let R={away:!1,...A,mine:A.id===o};a.set(A.id,R),t.join(R)}function S(A){let w=a.get(A);w&&(a.delete(A),t.leave(w))}function b(A){if(A==="pong")return;let w=JSON.parse(A),E=a.get(w.id);if(w.t==="welcome")g(w);else if(w.t==="join")_(w);else if(w.t==="leave")S(w.id);else if(w.t==="old")l=!1,t.old();else if(E)w.t==="say"?t.say(E,w.text):["shoot","stick","land"].includes(w.t)?t[w.t](E,w):w.t==="away"?t.change(Object.assign(E,{away:w.on})):w.t==="dress"&&t.change(Object.assign(E,{name:w.name,look:w.look}));else return}function T(A){if(A.getUint8(0)===2)for(let w=1;w+1+10<=A.byteLength;w+=11){let E=a.get(A.getUint8(w));E&&!E.mine&&t.state(E,N_(A,w+1))}}return{peers:a,get me(){return o},get online(){return i==="online"},get company(){return i==="online"&&a.size>1},now:()=>Date.now()+d,join(A){n={name:A.name,look:A.look},l||(l=!0,h=0,v())},leave(){l=!1,m();let A=r;i!=="off"&&p(!1),A?.close()},dress(A){n={name:A.name,look:A.look},x({t:"dress",...n})},say:A=>x({t:"say",text:A}),shoot:A=>x({t:"shoot",...A}),stick:A=>x({t:"stick",...A}),land:A=>x({t:"land",...A}),move:A=>i==="online"&&r.bufferedAmount<4096&&r.send(U_(A))}}var $_=190,Pf=220,Z_=.06,K_=250,J_=150,Q_=650,eb=100,tb=5e3,ab=4,rb=(e,t,a)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a,ib=class{list=[];offset=1/0;heard=0;clock=0;get empty(){return!this.list.length}clear(){this.list=[],this.offset=1/0}push(e,t){t-this.heard>tb&&this.clear(),this.heard=t;let a=this.list.at(-1);if(!a)e.time+=65536;else{let i=e.time-a.time&65535;if(i>=32768)return;e.time=a.time+i}let r=t-e.time;this.offset=r<this.offset||Math.abs(r-this.offset)>2e3?r:Ce(this.offset,r,.02),a&&e.time-a.time>(a.speed<.2?J_:Q_)&&this.list.push({...a,time:e.time-eb,speed:0}),this.list.push(e),this.list.length>40&&this.list.shift()}sample(e,t){let a=e-this.offset-$_-(this.clock+t);this.clock+=t+(Math.abs(a)>K_?a:a*Z_);let r=this.clock;for(;this.list.length>2&&this.list[1].time<=r;)this.list.shift();let[i,n]=this.list;if(!n||r<=i.time)return this.coast(i,r);if(r>=n.time)return this.coast(n,r);if(Math.hypot(n.x-i.x,n.z-i.z)>ab||(i.doing^n.doing)&2)return i;let o=(r-i.time)/Math.max(n.time-i.time,1);return{x:Ce(i.x,n.x,o),z:Ce(i.z,n.z,o),yaw:rb(i.yaw,n.yaw,o),speed:Ce(i.speed,n.speed,o),up:Ce(i.up,n.up,o),doing:i.doing}}coast(e,t){let a=ze(t-e.time,0,Pf)/1e3;return{x:e.x+Math.sin(e.yaw)*e.speed*a,z:e.z+Math.cos(e.yaw)*e.speed*a,yaw:e.yaw,speed:t-e.time>Pf?0:e.speed,up:e.up,doing:e.doing}}},Ki=e=>document.getElementById(e),nb=60,ob=.1,sb=.5,lb=2,hb=3,Lf=1.42,Df=34,cb=26,db=3.6,ub=6,fb=.6,pb=5.5,mb=3,gb="#f9c55f";function vb({residents:e,specs:t,hero:a,camera:r,music:i,speech:n}){let o=d=>d?.[Math.floor(Math.random()*d.length)],s=e.map((d,u)=>{let f=t[u],m=new Ir().setFromObject(d.root);return{actor:d,key:f.talk===!1?null:f.talk??f.type,tint:f.tint??gb,label:n.person(),top:m.max.y-d.root.position.y+.12,head:new D,near:!1,wait:0,named:0,chat:Math.floor(Math.random()*5)}}),l=d=>d.key?mt.residents?.[d.key]:null,h=(d,u)=>d.label.set({name:u?l(d)?.name??"":"",tint:d.tint}),c=(d,u)=>{u&&(d.label.say(u),i.pop(1/(1+r.position.distanceTo(d.head)/14)))};return $i(()=>s.forEach(d=>h(d,d.named>0))),{update(d,u){for(let f of s){let{actor:m,label:x}=f,v=l(f),p=Math.hypot(a.x-m.x,a.z-m.z);v&&u&&!f.near&&p<db?(f.near=!0,f.wait=fb,f.named=1/0,h(f,!0)):f.near&&(!u||p>ub)&&(f.near=!1,f.named=mb,u?c(f,o(v?.bye)):(x.hush(),f.named=0,h(f,!1))),f.near&&(f.wait-=d)<=0&&(c(f,f.said?v.chat[f.chat++%v.chat.length]:o(v.hello)),f.said=!0,f.wait=pb),f.near||(f.said=!1),f.named>0&&!f.near&&(f.named-=d)<=0&&h(f,!1),f.head.set(m.x,m.root.position.y+f.top,m.z),x.follow(r,f.head)}}}}var xb=class{shots=new ib;actor=null;pet=null;size=0;leaving=!1;head=new D;constructor(e,t){this.peer=e,this.label=t,t.set({...e,tint:er[e.look].jacket[0]})}wear(e){this.actor?.dye(er[e]),this.actor?.archer?.colour(er[e].jacket)}};function yb({map:e,scene:t,camera:a,hero:r,music:i,ride:n,hides:o,on:s}){let l=new Map,h=Af(Ki("speech")),c=h.person(),d=new Fa(new D,1.7),u=new Ns,f=new it,m=new D,x=!1,v=0,p=0,y="",g=Y_(e,{enter:()=>{y="",w()},lost:w,old(){sessionStorage.getItem("renewed")||(sessionStorage.setItem("renewed","1"),location.reload())},async join(R){if(w(),R.mine)return;let I=new xb(R,h.person());l.set(R,I),y="";let z=[...l.values()].filter(G=>G.wantsPet).length<hb;I.wantsPet=z;let[U,k]=await Promise.all([zh("child"),z?zh("corgi"):null]);if(!I.leaving){Object.assign(I,{actor:U,pet:k}),I.wear(R.look);for(let G of[U,k])G&&(G.root.visible=!1);t.add(U.root),k&&t.add(k.root)}},leave(R){w();let I=l.get(R);I&&(I.leaving=!0,I.label.remove(),(!I.actor||I.size<.01)&&S(I))},change(R,I){if(R.mine)return;let z=l.get(R);z.label.set({...R,tint:er[R.look].jacket[0]}),z.wear(R.look),I&&z.shots.clear()},state:(R,I)=>l.get(R)?.shots.push(I,performance.now()),shoot:(R,I)=>l.has(R)&&s.shoot(_(R,l.get(R).actor),I),stick:(R,I)=>l.has(R)&&s.stick(_(R,l.get(R).actor),I),land(R,I){let z=l.get(R);if(!z?.placed||!s.land(z.actor,I))return;let{names:U,shout:k}=mt.fishing;setTimeout(()=>z.label.say(k(U[Tr[I.kind].id],I.size)),1300)},say(R,I){let z=l.get(R);z&&(z.label.say(I),i.pop(1/(1+a.position.distanceTo(z.head)/14)))}}),_=({id:R,look:I},z)=>({seat:R,look:I,actor:z}),S=R=>{l.delete(R.peer),R.actor&&s.gone(R.actor);for(let I of[R.actor,R.pet])I?.root.removeFromParent()},b=({look:R,name:I})=>{r.dye(er[R]),r.archer?.colour(er[R].jacket),c.set({name:"",tint:er[R].jacket[0]}),Ki("meName").textContent=I},T=V_({card:Ki("nameCard"),onLook:R=>b({...T.me,look:R}),onDone(R){b(R),A.allow(x),g.online?g.dress(R):x&&g.join(R)}}),A=k_({form:Ki("chat"),button:Ki("chatBtn"),onSay(R){g.say(R),c.say(R),i.pop(.8)}});Ki("me").addEventListener("click",()=>T.open());function w(){let R=g.peers.size;Ki("crowd").textContent=g.online?R>1?mt.crowd.many(R):mt.crowd.alone:mt.crowd.offline}A.allow(!1),$i(w);function E(R){if(v+=R,p+=R,!g.company)return;let I=[...l.values()].some(ce=>!ce.peer.away&&(!ce.actor||Math.hypot(ce.actor.x-r.x,ce.actor.z-r.z)<nb));if(v<(I?ob:sb))return;v=0;let z=r.fishing?.phase,U=+!!r.aiming|(r.aboard?2:0)|(["cast","wait","bite"].includes(z)?4:0)|(z==="bite"?8:0),[k,G,q]=r.aboard?[r.berth[0],r.berth[1],r.yaw-n.heading]:[r.x,r.z,r.yaw],te={time:Math.round(performance.now()),doing:U,x:k,z:G,yaw:q,speed:r.speed,up:(r.ground??0)-je(r.x,r.z)},ne=[te.x.toFixed(2),te.z.toFixed(2),te.yaw.toFixed(2),te.speed.toFixed(1),te.doing].join();ne===y&&p<lb||(y=ne,p=0,g.move(te))}function C(R,I,z){let{actor:U,pet:k,shots:G}=R;if(!U)return;let q=!R.placed;if(!G.empty){let be=G.sample(performance.now(),I*1e3),{speed:Z,up:V,doing:K}=be,ie=!!(K&2&&n),[re,de]=ie?n.world(be.x,be.z):[be.x,be.z],Ee=be.yaw+(ie?n.heading:0),Me=q||Math.hypot(re-U.x,de-U.z)>4,ae=!!(K&1);Object.assign(U,{x:re,z:de,yaw:Ee,speed:Z,aiming:ae,draw:ae?Math.min(1,U.draw+I/.7):0,tilt:ae?U.tilt:0}),Object.assign(U,{aboard:ie,berth:ie?[be.x,be.z,n.heading]:null}),ie&&(U.trail=[]),s.fish(U,{on:!!(K&4),biting:!!(K&8)},I);let P=ie?n.floor:je(re,de)+V;(U.ground===null||Math.abs(U.ground-P)>.7)&&(U.ground=P),Me&&k&&Object.assign(k,{x:re-Math.sin(Ee)*1.4,z:de-Math.cos(Ee)*1.4,yaw:Ee,ground:U.ground}),R.placed=!0,U.update(I,z,Me)}if(!R.placed)return;if(R.size=yt(R.size,+!R.leaving,R.leaving?12:7,I),R.leaving&&R.size<.02)return S(R);d.center.set(U.x,U.root.position.y+.8,U.z);let te=a.position.distanceTo(d.center),ne=o(U),ce=!ne&&(te<14||te<150&&u.intersectsSphere(d));if(U.root.visible=ce,R.shady!==te<Df){R.shady=te<Df;for(let be of[U,k])be?.root.traverse(Z=>Z.castShadow=R.shady)}U.root.scale.setScalar(U.size*R.size),k&&(n?.carry(k),n?.escort(k,U,I)||k.followLeader(U,I,(be,Z,V)=>!(n?.allows(be,Z,V)??uh(be,Z,V))),k.update(I,z,q),k.root.visible=ce||!o(k)&&a.position.distanceTo(k.root.position)<14,k.root.scale.setScalar(k.size*R.size)),R.leaving||(R.label.hide(ne),R.head.copy(U.root.position).y+=Lf*R.size,R.label.follow(a,R.head))}return{get walkers(){return[...l.values()].filter(R=>R.placed&&Math.hypot(R.actor.x-r.x,R.actor.z-r.z)<cb).flatMap(R=>[R.actor,R.pet].filter(Boolean))},get bodies(){return[_({id:g.me,look:T.me.look},r),...[...l.values()].filter(R=>R.placed&&!R.leaving).map(R=>_(R.peer,R.actor))]},shoot:g.shoot,stick:g.stick,land:g.land,mutter:R=>R?c.say(R):c.hush(),get everyone(){return[...l.values()].filter(R=>R.placed).map(R=>R.actor)},get people(){return[...l.values()].filter(R=>R.placed&&!R.leaving).map(({actor:{x:R,z:I,yaw:z},peer:U})=>({x:R,z:I,yaw:z,name:U.name,colour:er[U.look].jacket[0],away:U.away}))},get colour(){return er[T.me.look].jacket[0]},clock:g.now,explore(R){R!==x&&(x=R,document.body.classList.toggle("exploring",R),R?T.known?(b(T.me),A.allow(!0),g.join(T.me)):T.open():(A.allow(!1),g.leave()))},update(R,I){x&&E(R),f.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),u.setFromProjectionMatrix(f);for(let z of[...l.values()])C(z,R,I);c.follow(a,m.copy(r.root.position).setY(r.root.position.y+Lf))}}}var Wh=[13,36],If=7,Pl=120,_b=60,bb=25,zf=.5,Mb=90,wb=7,Xh=.09,Sb=.6,jh=[["Head",.31,.25],["Torso",.2,.15]],qh=new Gd,Yh=new D,tr=new D,xi=new D,Uf=new D(0,0,1);function Nf(e,t,a,r){xi.copy(e).sub(a);let[i,n,o]=[t.lengthSq(),xi.dot(t),xi.lengthSq()-r*r];if(o<0)return 0;let s=n*n-i*o;if(s<0)return 1/0;let l=(-n-Math.sqrt(s))/i;return l>=0&&l<=1?l:1/0}function Tb({scene:e,camera:t,solid:a,people:r,send:i,onSound:n}){let o=[];for(let b of a)b.traverse(T=>T.isMesh&&!T.isInstancedMesh&&o.push(T));let s=[],l=0,h=b=>er[b].jacket;function c(b,T,A){let w=Qu(h(A));e.add(w);let E={mesh:w,seat:b,n:T,flying:!0,waiting:0,tired:!1,age:0,lasts:_b,p:new D,v:new D,on:null};return s.push(E),s.length>Mb&&d(s[0]),E}function d(b){b.mesh.removeFromParent(),s.splice(s.indexOf(b),1)}let u=(b,T)=>b.mesh.quaternion.setFromUnitVectors(Uf,xi.copy(T).normalize());function f(b,T,A){b.flying=!1,b.age=0,b.mesh.position.copy(A).addScaledVector(xi.copy(b.v).normalize(),Xh),u(b,b.v),b.mesh.updateMatrixWorld(),T.attach(b.mesh);for(let w=T;w;w=w.parent)w.userData.section&&(b.section=w.userData.section);n("thunk",A)}function m(b,T,A,w,E){let C=T.actor.joints[jh[A][0]];b.flying=!1,b.age=0,b.lasts=bb,b.on=T.actor,C.add(b.mesh),b.mesh.position.set(...w),b.mesh.quaternion.setFromUnitVectors(Uf,xi.set(...E).normalize()),b.mesh.scale.setScalar(1/T.actor.size);let R=s.filter(I=>I.on===T.actor);R.length>wb&&d(R[0]),T.actor.hop+=.13,n("ouch",T.actor.root.position)}let x=(b,T)=>s.findLast(A=>A.seat===b&&A.n===T);function v(b,T){let A=null;for(let w of r())w.seat!==b.seat&&w.actor.root.visible&&(Math.hypot(w.actor.x-b.p.x,w.actor.z-b.p.z)>4||jh.forEach(([E,C,R],I)=>{let z=w.actor.joints[E];z.getWorldPosition(tr).y+=R;let U=Nf(b.p,T,tr,C);U<(A?.t??1/0)&&(A={t:U,person:w,part:I,joint:z})}));return A}let p=new D;function y(b,T){b.v.y-=If*T,p.copy(b.v).multiplyScalar(T);let A=p.length();qh.set(b.p,Yh.copy(p).normalize()),qh.far=A;let w=qh.intersectObjects(o,!1)[0],E=b.tired?null:v(b,p);if(E&&E.t*A<(w?.distance??1/0)){if(b.p.addScaledVector(p,E.t),!b.mine){b.waiting=Sb,b.mesh.position.copy(b.p).addScaledVector(Yh,Xh);return}let R=Yh.copy(p).normalize(),I=E.joint.worldToLocal(tr.copy(b.p).addScaledVector(R,Xh*1.3)).toArray(),z=E.joint.worldToLocal(tr.copy(b.p).addScaledVector(R,1.117)).sub(xi.set(...I)).normalize().toArray();m(b,E.person,E.part,I,z),i.stick({n:b.n,on:E.person.seat,part:E.part,at:I,to:z});return}if(w)return f(b,w.object,w.point);b.p.add(p);let C=je(b.p.x,b.p.z);if(b.p.y<Yr(b.p.x,b.p.z))return n("plop",b.p),d(b);if(b.p.y<C)return b.p.y=C,f(b,e,b.p);if(b.p.y<-300||b.age>12)return d(b);b.mesh.position.copy(b.p),u(b,b.v)}let g=({object:b})=>{for(let T=b;T;T=T.parent)if(T.userData.section)return T.userData.section.gone.value<.5;return!0},_=new Gd;function S(b,T,A){_.setFromCamera({x:T[0],y:T[1]},t);let{origin:w,direction:E}=_.ray;_.near=A,_.far=Pl;let C=_.intersectObjects(o,!1).find(g)?.distance??Pl;for(let{actor:R}of r())if(R!==b&&R.root.visible)for(let[I,z,U]of jh)R.joints[I].getWorldPosition(tr).y+=U,C=Math.min(C,Nf(w,xi.copy(E).multiplyScalar(Pl).clone(),tr,z)*Pl);for(let R=1;R<C;R+=.5+R*.02)tr.copy(w).addScaledVector(E,R),tr.y<Math.max(je(tr.x,tr.z),Yr(tr.x,tr.z))&&(C=R);return w.clone().addScaledVector(E,C)}return{arrows:s,mark:S,along(b,T,A){return _.setFromCamera({x:b[0],y:b[1]},t),_.ray.at(T,A)},shoot({actor:b,seat:T,look:A},w,E){let C=b.archer.muzzle(new D),R=Wh[0]+(Wh[1]-Wh[0])*E,I=C.distanceTo(w)/R;w.y+=.5*If*I*I;let z=c(T,l=(l+1)%250,A);z.mine=!0,z.p.copy(C),z.v.copy(w).sub(C).normalize().multiplyScalar(R),i.shoot({n:z.n,p:z.p.toArray(),v:z.v.toArray()}),n("twang",C)},seen({actor:b,seat:T,look:A},{n:w,p:E,v:C}){let R=c(T,w,A);R.p.set(...E),R.v.set(...C),b&&Object.assign(b,{draw:0,tilt:Math.atan2(C[1],Math.hypot(C[0],C[2]))}),n("twang",R.p)},told({seat:b,look:T},{n:A,on:w,part:E,at:C,to:R}){let I=r().find(U=>U.seat===w);if(!I?.actor)return;let z=x(b,A)??c(b,A,T);z.waiting=0,m(z,I,E,C,R)},gone(b){for(let T of s.filter(A=>A.on===b))d(T)},update(b){for(let T of[...s])if(T.age+=b,T.waiting>0)T.waiting-=b,T.waiting<=0&&(T.tired=!0);else if(T.flying)y(T,b);else{let A=T.lasts-T.age;A<0?d(T):A<zf&&T.mesh.scale.setScalar(A/zf/(T.on?.size??1)+1e-4),T.section&&(T.mesh.visible=T.section.gone.value<.5)}}}}var Eb=[4.3,3.7,3.1,2.5,1.9],Ab=.3,Rb=2.6,Cb=[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2.1,-2.1,2.6,-2.6,Math.PI],Pb=[2.4,7.5],Lb=1.5,Db=3.8,Ff="rong-choi-fish";function Ll(e,t,a){for(let r of Eb){let[i,n]=[e+Math.sin(a)*r,t+Math.cos(a)*r],o=Yr(i,n);if(o-je(i,n)>Ab&&!Hi(i,n))return new D(i,o,n)}return null}function Ib({x:e,z:t,yaw:a,ground:r}){for(let i of Cb){let n=Ll(e,t,a+i);if(n&&Math.abs((r??0)-n.y)<Rb)return a+i}return null}function zb({hero:e,camera:t,shoal:a,ripples:r,ui:i,on:n}){let o=null,s=0,l=null,h={};try{h=JSON.parse(localStorage.getItem(Ff))??{}}catch{}let c=(g,_)=>Object.assign(g.fishing,{phase:_,t:0}),d=(g,_)=>g.fishing={phase:"cast",t:0,spot:Ll(g.x,g.z,_),yaw:_,dip:0,kind:void 0,size:0},u=g=>{g.fishing&&(a?.free(g),g.fishing.phase==="show"?g.fishing=null:g.fishing.phase!=="stow"&&c(g,"stow"))};function f(g,_){let S=g.fishing,b=S.t;S.t+=_;let T=A=>b<A&&S.t>=A;if(S.phase==="cast")T(Er[0]-.08)&&n.sound("cast",g.root.position),T(Er[1])&&S.spot&&(n.sound("plop",S.spot),r.ring(S.spot,.55),r.ring(S.spot,.8,.16),r.splash(S.spot,.4)),S.t>Er[1]+.25&&c(g,"wait");else if(S.phase==="bite")Math.floor(b/.28)!==Math.floor(S.t/.28)&&r.ring(S.spot,.6);else if(S.phase==="pull"){if(S.t<Da[0]&&Math.floor(b/.14)!==Math.floor(S.t/.14)&&(r.ring(S.spot,.7),r.splash(S.spot,.35)),T(Da[0])){n.sound("splash",S.spot),r.splash(S.spot,1.2);for(let[A,w]of[[.9,0],[1.3,.12],[1.6,.28]])r.ring(S.spot,A,w)}S.t>Da[1]+.05&&c(g,"show")}else if(S.phase==="show"&&S.t>Db||S.phase==="stow"&&S.t>.32){g.fishing=null;return}S.dip=yt(S.dip,S.phase==="bite"||S.phase==="pull"?1:S.nod>0?.5:0,22,_),S.nod=(S.nod??0)-_}let m=g=>{let _=Ce(...Pb,Math.random())*(g?.7:1);l={at:_,nibbles:[_-.75,_-1.7].filter(S=>S>.9&&Math.random()<.6)},e.fishing.spot&&a?.call(e,e.fishing.spot,_+(e.fishing.phase==="cast"?Er[1]+.25:0))},x=g=>{d(e,g),m(!Object.keys(h).length),i.caught(null)};function v(){let g=ty();Object.assign(e.fishing,g),c(e,"pull"),a?.take(e),n.say(null),n.catch(g)}function p({kind:g,size:_}){let{id:S}=Tr[g],[b,T]=[!(S in h),_>(h[S]??0)];h[S]=Math.max(_,h[S]??0);try{localStorage.setItem(Ff,JSON.stringify(h))}catch{}n.sound("catch",e.root.position),i.caught({id:S,size:_,fresh:b,best:T&&!b&&_>0,met:Tr.filter(A=>A.size&&A.id in h).length})}i.onPress=()=>{let g=e.fishing?.phase;!g||g==="stow"?o!==null&&x(o):g==="bite"?v():g==="wait"?u(e):g==="show"&&x(e.fishing.yaw)};function y(g){let _=e.fishing;_.phase==="wait"?_.t>=l.at?(c(e,"bite"),n.sound("bite",_.spot),r.splash(_.spot,.7),n.say("❗")):l.nibbles.length&&_.t>=l.nibbles.at(-1)&&(l.nibbles.pop(),_.nod=.16,a?.nibble(e),r.ring(_.spot,.4),n.sound("dip",_.spot)):_.phase==="bite"&&_.t>Lb&&(a?.free(e),n.say(null),n.say(i.words.missed),c(e,"wait"),m());let S=_.phase;f(e,g),S==="pull"&&e.fishing?.phase==="show"&&p(_),S==="show"&&!e.fishing&&i.caught(null);let b=_.phase==="pull"&&_.t>Da[0]+.15||_.phase==="show";e.yaw=Gr(e.yaw,b?Math.atan2(t.position.x-e.x,t.position.z-e.z):_.yaw,b?9:13,g)}return{get active(){return!!e.fishing&&e.fishing.phase!=="stow"},get view(){let g=e.fishing;return!g||g.phase==="stow"?null:g.phase==="show"||g.phase==="pull"&&g.t>Da[0]+.1?{dist:4.4,pitch:9}:{most:8.5}},leave(){let g=e.fishing;return g?g.phase==="pull"||g.phase==="cast"&&g.t<Er[1]?!1:(g.phase==="show"&&i.caught(null),u(e),!0):!0},update(g,_){!_&&e.fishing&&(a?.free(e),e.fishing=null,i.caught(null)),e.fishing&&y(g),s-=g,s<0&&(s=.15,o=_&&!e.fishing?Ib(e):null);let S=e.fishing?.phase;i.offer(_?S==="bite"?"pull":S==="wait"?"reel":S==="show"&&e.fishing.t>.8?"again":!S&&o!==null?"cast":null:null)},follow(g,{on:_,biting:S},b){let T=g.fishing;if(_?g.resting||T&&T.phase!=="stow"&&T.phase!=="show"||d(g,g.yaw):(g.resting=!1,T&&["cast","wait","bite"].includes(T.phase)?u(g):T?.phase==="show"&&g.speed>.6&&(g.fishing=null)),!g.fishing)return;g.fishing.phase==="cast"&&g.fishing.t<Er[0]&&(g.fishing.spot=Ll(g.x,g.z,g.yaw)??g.fishing.spot);let{phase:A}=g.fishing;if(A==="wait"&&S?(c(g,"bite"),g.fishing.spot&&r.splash(g.fishing.spot,.6)):A==="bite"&&!S&&c(g,"wait"),!g.fishing.spot&&A!=="cast")return void(g.fishing=null);f(g,b)},told(g,{kind:_,size:S}){if(!Tr[_])return!1;if(!g.fishing?.spot){let b=Ll(g.x,g.z,g.yaw);if(!b)return!0;g.fishing={spot:b,yaw:g.yaw,dip:1}}return Object.assign(g.fishing,{kind:_,size:S}),c(g,"pull"),g.resting=!0,!0},gone(g){a?.free(g),g.fishing=null,g.angler?.remove()}}}var Ub=.46,Nb=.62,Fb=4.1,Of=1.1,Ob=1.65,kb=7;function Bb(e){let{car:t}=e,a=(s,l)=>{let[h,c]=[Math.cos(t.heading),Math.sin(t.heading)],[d,u]=[s-t.x,l-t.z];return[d*h-u*c,d*c+u*h]},r=(s,l)=>{let[h,c]=[Math.cos(t.heading),Math.sin(t.heading)];return[t.x+s*h+l*c,t.z-s*c+l*h]},i=(s,l)=>Math.abs(s)<Of&&Math.abs(l)<4.3,n=(s,l,h)=>{s.aboard=!0,s.berth=[l,h,t.heading]},o={local:a,world:r,get heading(){return t.heading},get floor(){return t.floor},surface(s,l){if(Math.hypot(s-t.x,l-t.z)>6)return null;let[h,c]=a(s,l);return i(h,c)||e.halted&&h>0&&h<Ob&&Math.abs(c)<.72?t.floor:null},allows(s,l,h){if(Math.hypot(s-t.x,l-t.z)>6||h===void 0)return;let[c,d]=a(s,l),u=c>0&&Math.abs(d)<Nb;return Math.abs(h-t.floor)<.2?Math.abs(c)<Ub&&Math.abs(d)<Fb||u&&c<1?!0:c<1.8499999999999999&&Math.abs(d)<4.699999999999999&&c>-2?u&&e.halted:void 0:e.halted&&u&&c<1.8499999999999999&&h>t.floor-.5&&h<t.floor?!0:void 0},carry(s){if(!s.aboard)return;let l=t.heading-s.berth[2];[s.x,s.z]=r(s.berth[0],s.berth[1]),s.yaw+=l,s.root.rotation.y+=l,s.ground=t.floor,s.trail=[],s.berth[2]=t.heading},settle(s){let[l,h]=a(s.x,s.z);i(l,h)&&(s.aboard||(s.ground??-99)>t.floor-.5)?n(s,l,h):s.aboard=!1},escort(s,l,h){if(!l.aboard&&!s.aboard)return!1;let c=(m,x,v)=>{let[p,y]=[m-s.x,x-s.z],g=Math.hypot(p,y);s.speed=yt(s.speed,g>.12?v:0,10,h);let _=Math.min(g,s.speed*h);return g>.05&&(s.x+=p/g*_,s.z+=y/g*_,s.yaw=Gr(s.yaw,Math.atan2(p,y),10,h)),g};if(!s.aboard){let m=Math.hypot(s.x-l.x,s.z-l.z);return m>kb||!e.halted?([s.x,s.z]=r(0,ze(l.berth[1]-1,-3.6,3.6)),s.ground=t.floor,n(s,...a(s.x,s.z)),!0):(m<2.6&&(s.ground=Math.max(s.ground,t.floor-.4)),c(...r(.2,0),4.2)<.3&&n(s,.2,0),!0)}let[d,u]=s.berth;if(l.aboard){let m=l.berth[1]>0?-1:1;c(...r(ze(l.berth[0]*.5,-.3,.3),ze(l.berth[1]+m*.95,-3.7,3.7)),2.4)}else if(c(...r(Math.abs(u)>.35?0:1.95,0),3)<.2&&d>Of)return s.aboard=!1,!0;let f=a(s.x,s.z);return f[0]>1.3?s.aboard=!1:n(s,...f),!0},update(s,l){let{canopy:h}=e;h.gone.value=ze(h.gone.value+(s.aboard?l:-l)/.35,0,1),h.mesh.castShadow=h.gone.value<.5,h.mesh.visible=h.gone.value<1}};return oh.push(o),o}var kf=2.2;function Vb({ripples:e,sound:t}){let a=new WeakMap,r=new D,i=new D;return{update(n,o){let s=0;for(let l of o){a.has(l)||a.set(l,{way:0,drip:0});let h=a.get(l),c=l.root.position.y;if(r.set(l.x,c+l.depth,l.z),l.plunge){e.splash(r,1.1+l.plunge*.2,1.75);for(let[d,u]of[[.9,0],[1.4,.1],[1.9,.26]])e.ring(r,d,u);t("plunge",r),l.plunge=0}if(l.depth>.04){if(s<6&&Fe.uBathers.value[s++].set(l.x,l.z,Je(.04,.3,l.depth)),h.drip=kf,h.way+=l.speed*n,h.way<(l.swimming?.62:.5))continue;h.way=0;let d=l.swimming?.55:0,[u,f]=[Math.sin(l.yaw),Math.cos(l.yaw)];r.x-=u*d,r.z-=f*d,e.ring(r,l.swimming?.75:.5,0,.6);let m=l.speed>(l.swimming?2.4:3)?4:l.swimming?2:1;for(let x=0;x<m;x++)e.drop(r,(Math.random()-.5)*.9-u*.4,.9+Math.random()*.8,(Math.random()-.5)*.9-f*.4);t(l.swimming?"stroke":"wade",r)}else h.drip>0&&l.fall===null&&(h.drip-=n,Math.random()<n*14*(h.drip/kf)&&e.drop(i.set(l.x+(Math.random()-.5)*.36,c+.25+Math.random()*.5,l.z+(Math.random()-.5)*.36),0,0,0,c))}for(;s<6;s++)Fe.uBathers.value[s].z=0}}}var Gb=.8,Hb=320,Wb=.3,Xb=150;function jb({button:e,sight:t,surface:a,onShoot:r}){let i={drawing:!1,power:0,pitch:0,usable:!1,mouse:!1,target:null,tilt:0,seek:()=>null,turn:()=>{},begin(u=!1){return i.drawing||!i.usable||performance.now()<o||document.body.classList.contains("chatting")||document.querySelector("#nameCard.on")?!1:(i.drawing=!0,i.power=0,n=0,i.mouse=u,i.target=null,t.classList.add("on"),e.classList.add("held"),document.body.classList.toggle("aiming",u),i.onBegin?.(u&&s?[s[0]/innerWidth*2-1,1-s[1]/innerHeight*2]:null),u&&l(),!0)},end(u=!0){i.drawing&&(i.drawing=!1,t.classList.remove("on"),e.classList.remove("held"),document.body.classList.remove("aiming"),document.pointerLockElement&&document.exitPointerLock(),u&&(o=performance.now()+Hb,r(Math.max(Wb,i.power))))},update(u){if(i.drawing){if(!i.usable)return i.end(!1);n+=u,i.power=1-(1-Math.min(1,n/Gb))**2,t.style.setProperty("--power",i.power.toFixed(3))}}},n=0,o=0,s=null,l=()=>{try{a.requestPointerLock?.()?.catch?.(()=>{})}catch{}};addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(i.drawing&&i.mouse?i.turn(...[u.movementX,u.movementY].map(f=>Math.max(-150,Math.min(Xb,f)))):s=[u.clientX,u.clientY])},!0),addEventListener("pointerdown",u=>u.pointerType==="mouse"&&(s=[u.clientX,u.clientY]),!0),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?i.drawing||document.exitPointerLock():i.drawing&&i.mouse&&i.end(!1)});let h=null,c=[0,0];e.addEventListener("pointerdown",u=>{!u.button&&h===null&&i.begin()&&(u.preventDefault(),h=u.pointerId,c=[u.clientX,u.clientY],e.setPointerCapture(h))}),e.addEventListener("pointermove",u=>{u.pointerId===h&&(i.turn(u.clientX-c[0],u.clientY-c[1]),c=[u.clientX,u.clientY])});for(let[u,f]of[["pointerup",!0],["pointercancel",!1],["lostpointercapture",!1]])e.addEventListener(u,m=>{m.pointerId===h&&(h=null,i.end(f))});e.addEventListener("contextmenu",u=>u.preventDefault());let d=!1;return addEventListener("keydown",u=>{u.code!=="KeyF"||u.repeat||u.metaKey||u.ctrlKey||u.target.matches?.("input")||(d=i.begin(!0))}),addEventListener("keyup",u=>{u.code==="KeyF"&&d&&(d=!1,i.end())}),addEventListener("blur",()=>{d=!1,h=null,i.end(!1)}),i}var qb="ộậệỘẬỆ",Bf=e=>{let t=qb.indexOf(e);return t>=0?["ôâêÔÂÊ"[t],"dotted"]:[e,/[Đđ]/.test(e)?"barred":""]},Dl=e=>[...e.normalize("NFC")].map(Bf).map(([t,a])=>a?`<i class="${a}">${t}</i>`:t).join(""),Yb=84,$b=50,Vf="rgba(58, 44, 72, .55)";function Zb({small:e,big:t,photo:a,map:r}){let{chart:i,areas:n}=r,[o,s]=[e,t].map(p=>p.querySelector("canvas")),l=t.querySelector(".names");Object.assign(a.style,{width:`${i.size/i.width*100}%`,height:`${i.size/i.depth*100}%`}),t.querySelector(".ground").append(a),t.querySelector(".sheet").style.setProperty("--shape",i.width/i.depth);let h=!1,c=0,d=p=>{h=p,t.classList.toggle("on",p),t.inert=!p,e.setAttribute("aria-expanded",String(p)),c=0};t.inert=!0,e.addEventListener("click",()=>{e.blur(),d(!h)}),t.addEventListener("click",()=>d(!1)),addEventListener("keydown",p=>{!p.repeat&&p.target===document.body&&document.body.classList.contains("exploring")&&(p.code==="KeyM"?d(!h):p.key==="Escape"&&h&&d(!1))}),$i(()=>{e.setAttribute("aria-label",mt.chart.open),t.querySelector("button").setAttribute("aria-label",mt.chart.close);let p=(y,g,_)=>`${((y-g)/_+.5)*100}%`;l.innerHTML=n.filter(y=>y.at).map(({id:y,at:[g,_]})=>`<span style="left:${p(g,i.x,i.width)};top:${p(_,i.z,i.depth)}">${Dl(mt.places[y][0])}</span>`).join("")});let u=p=>{let[y,g]=[p.clientWidth,p.clientHeight],_=Math.min(devicePixelRatio,2),[S,b]=[y,g].map(A=>Math.round(A*_));(p.width!==S||p.height!==b)&&Object.assign(p,{width:S,height:b});let T=p.getContext("2d");return T.setTransform(_,0,0,_,0,0),T.clearRect(0,0,y,g),[T,y,g]},f=(p,y,g,_,S)=>{p.beginPath(),p.arc(y,g,_,0,Math.PI*2),p.fillStyle=S,p.strokeStyle="#fff",p.lineWidth=_*.5,p.shadowColor=Vf,p.shadowBlur=_*.9,p.stroke(),p.shadowBlur=0,p.fill()},m=(p,y,g,_,{yaw:S,colour:b})=>{let T=performance.now()/1600%1;p.beginPath(),p.arc(y,g,_*(1.4+T*2.6),0,Math.PI*2),p.fillStyle=`rgba(255, 244, 190, ${.6*(1-T)})`,p.fill(),p.save(),p.translate(y,g),p.rotate(Math.PI-S),p.beginPath(),p.moveTo(0,-_*2.15),p.lineTo(_*.95,-_*.75),p.lineTo(-_*.95,-_*.75),p.closePath(),p.fillStyle=p.strokeStyle="#fff",p.lineJoin="round",p.lineWidth=_*.5,p.shadowColor=Vf,p.shadowBlur=_,p.stroke(),p.fill(),p.restore(),f(p,y,g,_*1.12,b)};function x(p,y){let[g,_]=u(o);if(!_)return;let[S,b]=[_/2,_/Yb],T=(E,C)=>S-(E-C+i.size/2)*b;g.imageSmoothingQuality="high",g.drawImage(a,T(p.x,i.x),T(p.z,i.z),i.size*b,i.size*b);let A=Math.max(4.4,_*.036),w=S-A*2.1;for(let E of y){let[C,R]=[(E.x-p.x)*b,(E.z-p.z)*b],I=Math.hypot(C,R);I>w&&([C,R]=[C/I*w,R/I*w]),g.globalAlpha=E.away?.55:1,f(g,S+C,S+R,I>w?A*.78:A,E.colour)}g.globalAlpha=1,m(g,S,S,A,p)}function v(p,y){let[g,_,S]=u(s);if(!_)return;let b=(w,E,C,R)=>Math.min(R-12,Math.max(12,((w-E)/C+.5)*R)),T=Math.max(S,460)/100,A=T*1.05;g.lineJoin="round";for(let w of[...y,{...p,mine:!0}]){let[E,C]=[b(w.x,i.x,i.width,_),b(w.z,i.z,i.depth,S)];g.globalAlpha=w.away?.55:1,w.mine?m(g,E,C,A,w):f(g,E,C,A,w.colour);let R=w.mine?mt.chart.you:w.name;g.font=`800 ${Math.max(12,T*1.9)}px 'Nunito', sans-serif`,g.textAlign="center",g.textBaseline="middle",g.lineWidth=T*.62,g.strokeStyle="rgba(58, 44, 72, .72)",g.fillStyle="#fff";let I=g.measureText(R).width/2+4,z=[Math.min(_-I,Math.max(I,E)),C+(C>S*.93?-1:1)*(A*2.9+T*.6)];g.strokeText(R,...z),g.fillText(R,...z)}g.globalAlpha=1}return{update(p,y,g){p-c<$b||(c=p,x(y,g),h&&v(y,g))},close:()=>h&&d(!1)}}function Kb(e){let t=Object.assign(document.createElement("canvas"),{id:"still",width:0});e.after(t);let a=t.getContext("2d");return()=>{t.getAnimations().forEach(r=>r.cancel()),t.width=e.width,t.height=e.height,a.drawImage(e,0,0),t.animate([{opacity:1},{opacity:0}],{duration:1200,easing:"ease-in-out"}).onfinish=()=>t.width=0}}function Jb({button:e,card:t}){let a=null,r=null,i=e.querySelector("b"),n=()=>a&&(i.innerHTML=a==="pull"?Dl(mt.fishing.pull):mt.fishing[a]),o=()=>{if(!r)return;let{id:h,size:c,fresh:d,best:u,met:f}=r,{names:m,lines:x,met:v,fresh:p,best:y,size:g}=mt.fishing,_=[c?g(c):null,d?p:u?y:null].filter(Boolean);t.innerHTML=`<b>${Dl(m[h])}</b>${_.length?`<span>${_.join(" · ")}</span>`:""}<em>${x[h]??v(f,ey)}</em>`};$i(()=>{n(),o()});let s={onPress:()=>{},get words(){return mt.fishing},offer(h){h!==a&&(a=h,e.classList.toggle("on",!!h),e.classList.toggle("now",h==="pull"),n())},caught(h){r=h,t.classList.toggle("on",!!h),document.body.classList.toggle("admiring",!!h),o()}},l=()=>a&&s.onPress();return e.addEventListener("pointerdown",h=>{h.button||(h.preventDefault(),l())}),e.addEventListener("click",h=>h.detail===0&&l()),addEventListener("keydown",h=>{!(h.code==="KeyE"||h.code==="Space"&&a==="pull")||h.repeat||h.metaKey||h.ctrlKey||h.altKey||h.target.matches?.("input")||(h.preventDefault(),l())}),s}var $r=(e,t,a)=>`<ellipse cx="${e}" rx="${t}" ry="${a}"/>`,Zr=(e,t,a,r=0)=>Array.from({length:e},(i,n)=>({at:`rotate(${r+n*360/e})`,shape:t,fill:a})),Qb='<path d="M0 12 C-17 -2 -14 -28 0 -44 C14 -28 17 -2 0 12Z"/>',eM=[0,90,180,270].map(e=>`<ellipse cx="8.5" rx="8.5" ry="7.5" transform="rotate(${e+45})"/>`).join(""),Gf={daisy:{parts:Zr(11,$r(27,18,8.6),"#ffffff"),heart:[13,"#ffcf3f"]},butter:{parts:Zr(5,$r(22,20,17),"#ffd93b"),heart:[10,"#f59a23"]},cream:{parts:Zr(5,$r(22,20,16),"#fff6d6"),heart:[9,"#ffc64d"]},poppy:{parts:Zr(4,$r(20,25,24),"#f7a592"),heart:[9,"#8a5a52"]},blue:{parts:Zr(5,$r(22,20,17),"#86a8ff"),heart:[9,"#fff3b0"]},violet:{parts:Zr(6,$r(24,20,13),"#c6adff"),heart:[8,"#fff0a8"]},pink:{parts:Zr(8,$r(26,19,10.5),"#ffb3d7"),heart:[10,"#ffd84a"]},sunflower:{parts:[...Zr(13,$r(31,16,7.6),"#f7b531",14),...Zr(13,$r(29,16,7.6),"#ffd350")],heart:[19,"#8a5b36"]},hydrangea:{parts:[[0,0],...Array.from({length:7},(e,t)=>[Math.cos(t/7*6.283)*25,Math.sin(t/7*6.283)*25])].map(([e,t],a)=>({at:`translate(${e.toFixed(1)} ${t.toFixed(1)}) rotate(${a*23})`,shape:`${eM}<circle r="3" fill="#fffbe0"/>`,fill:["#b9b4ff","#8fa6ff","#c9b0ff","#a3b8ff"][a%4]}))},lotus:{parts:[[-74,"#ff9cc4"],[74,"#ff9cc4"],[-48,"#ffb4d3"],[48,"#ffb4d3"],[-23,"#ffcbe1"],[23,"#ffcbe1"],[0,"#ffe3ef"]].map(([e,t])=>({at:`translate(0 18) rotate(${e})`,shape:Qb,fill:t}))}},Hf=e=>Gf[e].parts[0].fill;function tM(e){let{parts:t,heart:a}=Gf[e],r=i=>t.map(n=>`<g transform="${n.at}"><g class="part ${i}" fill="${n.fill}">${n.shape}</g></g>`).join("");return`<svg class="blossom" viewBox="-50 -50 100 100">${r("edge")}${r("")}${a?`<g class="part heart"><circle r="${a[0]}" fill="${a[1]}"/></g>`:""}</svg>`}var aM="M0 0 C7 -13 24 -14 34 -2 C24 9 8 10 0 0Z",rM=[[0,.75,-24,0],[1.2,-.17,7,.42],[.93,.04,-3,.64],[1.04,-.015,1.5,.82],[1,0,0,1]],iM=58,Wf=matchMedia("(prefers-reduced-motion: reduce)"),Kr=(e,t,a="")=>{let r=document.createElement(e);return r.className=t,r.innerHTML=a,r},pr=(e,t)=>e+Math.random()*(t-e),Xf=e=>({tilt:[-5,3,-2,5,-3,2,4][e%7],lift:[.02,-.04,.03,-.02,.04][e%5]}),Ji=({tilt:e,lift:t},a=1,r=0,i=0)=>`translateY(${(t+r).toFixed(3)}em) rotate(${e+i}deg) scale(${a})`;function jf(e,t){let a=Kr("div",t),r=0;for(let i of e.normalize("NFC")){let[n,o]=Bf(i),s=Kr("span",i===" "?"gap":`letter ${o}`);s.textContent=i===" "?" ":n,i!==" "&&(s.style.transform=Ji(Xf(r++))),a.append(s)}return a}function nM(e,t){let a=e*100+70,r=a/2,i=`M0 40 C${a*.1} 12 ${a*.17} 66 ${a*.27} 42 S${a*.41} 14 ${r-34} 36 q18 14 22 -3 q1 -13 -11 -10`,n=Kr("div","vine",`<svg viewBox="0 0 ${a} 80" style="width:${a/100}em">${[1,-1].map(o=>`<g transform="translate(${r} 0) scale(${o} 1)"><path class="stem edge" d="${i}" pathLength="1"/><path class="stem" d="${i}" pathLength="1"/><g class="leaves"></g></g>`).join("")}</svg>`);for(let[o,s]of n.querySelectorAll(".leaves").entries()){let l=s.previousElementSibling,h=l.getTotalLength();s.innerHTML=[.16,.27,.39,.52,.65,.77].map((c,d)=>{let u=l.getPointAtLength(h*c),f=l.getPointAtLength(h*c+2),m=Math.atan2(f.y-u.y,f.x-u.x)*180/Math.PI,x=.62+(d*7+o*3)%5*.07;return`<g transform="translate(${u.x} ${u.y}) rotate(${m+((d+o)%2?48:-48)}) scale(${x})"><path class="leaf" data-at="${c}" d="${aM}"/></g>`}).join("")}for(let[o,s,l,h]of[[0,40,.92,0],[.5,46,.46,1],[-.5,46,.46,2],[.25,26,.34,2],[-.25,26,.34,1],[.8,24,.56,0],[-.8,24,.56,0]]){let c=Kr("div","flower",tM(t[h%t.length]));c.dataset.at=Math.abs(o),c.dataset.kind=t[h%t.length],c.style.cssText=`left:${(r+o*r)/100}em;top:${s/100}em;width:${l}em;height:${l}em`,n.append(c)}return n}function qf(e,t,a,{from:r,distance:i,life:n,spread:o=0}){for(let s=0;s<t;s++){let[l,h]=r(s),c=Kr("i","petal"),d=pr(.1,.2),u=pr(0,o),[f,m]=[pr(...i),pr(-.9,.5)],x=pr(260,720)*(Math.random()<.5?-1:1);c.style.cssText=`left:${l}em;top:${h}em;width:${d}em;height:${d*.72}em;background:${a[s%a.length]}`,e.append(c);let v=(p,y,g)=>({transform:`translate(${f*p}em, ${m*p+y}em) rotate(${x*p}deg) rotateX(${x*1.4*p}deg)`,opacity:g,offset:p});c.animate([v(0,0,0),v(.12,-.06,1),v(.45,-.28,1),v(.8,.12,.9),v(1,.3,0)],{duration:pr(...n),delay:u,easing:"cubic-bezier(.3,.1,.6,1)",fill:"both"}).onfinish=()=>c.remove()}}function oM(e,t){let a=e.offsetWidth/parseFloat(getComputedStyle(e).fontSize);qf(e,16,t,{from:()=>[pr(-3.5,a*.35),pr(.1,1.9)],distance:[a*.6,a+3],life:[1300,2300],spread:700});for(let i of e.querySelectorAll(".row"))i.querySelectorAll(".letter").forEach((n,o)=>{let s=Xf(o),l=160+o*iM;n.animate(rM.map(([h,c,d,u])=>({transform:Ji(s,h,c,d),opacity:+!!u,offset:u,easing:"cubic-bezier(.35,.1,.4,1)"})),{duration:820,delay:l,fill:"backwards"}),n.animate([{transform:Ji(s)},{transform:Ji(s,1,-.045,2.5)},{transform:Ji(s)},{transform:Ji(s,1,.02,-1.5)},{transform:Ji(s)}],{duration:2600,delay:l+820,iterations:1/0,easing:"ease-in-out"})});for(let i of e.querySelectorAll(".stem"))i.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1050,delay:420,easing:"cubic-bezier(.4,0,.2,1)",fill:"backwards"});let r=i=>[{transform:`scale(0) rotate(${i}deg)`},{transform:"scale(1.22) rotate(0deg)",offset:.6},{transform:"scale(1) rotate(0deg)"}];for(let i of e.querySelectorAll(".leaf"))i.animate(r(-50),{duration:460,delay:520+i.dataset.at*820,easing:"ease-out",fill:"backwards"});for(let i of e.querySelectorAll(".flower")){let n=520+i.dataset.at*760;if(i.animate([{rotate:"-70deg"},{rotate:"0deg"}],{duration:1100,delay:n,easing:"cubic-bezier(.2,.8,.3,1)",fill:"backwards"}),i.animate([{rotate:"0deg"},{rotate:"9deg"},{rotate:"0deg"},{rotate:"-7deg"},{rotate:"0deg"}],{duration:3400,delay:n+1100,iterations:1/0,easing:"ease-in-out"}),i.dataset.at>0)i.animate([{scale:0},{scale:1.2,offset:.6},{scale:1}],{duration:520,delay:n,easing:"ease-out",fill:"backwards"});else for(let o of[".part.edge",".part:not(.edge):not(.heart)",".heart"])i.querySelectorAll(o).forEach((s,l)=>s.animate(r(0),{duration:480,delay:n+l*36+(o===".heart"?240:0),easing:"ease-out",fill:"backwards"}))}e.querySelector(".sub").animate([{opacity:0},{}],{duration:700,delay:950,easing:"ease-out",fill:"backwards"})}async function sM(e){let t=[],a=(r,i,n)=>t.push(r.animate(i,{easing:"cubic-bezier(.5,0,.8,.5)",fill:"forwards",...n}).finished);for(let r of e.querySelectorAll(".row"))r.querySelectorAll(".letter").forEach((i,n)=>a(i,[{transform:`translate(${1.1+n%3*.3}em, ${-.5-n%4*.16}em) rotate(${28+n%5*9}deg) scale(.5)`,opacity:0}],{duration:560,delay:n*26}));for(let r of e.querySelectorAll(".flower")){let{left:i,top:n}=r.style,[o,s]=[parseFloat(i),parseFloat(n)];qf(r.parentElement,6,[Hf(r.dataset.kind)],{from:()=>[o+pr(-.15,.15),s+pr(-.15,.15)],distance:[1.2,3.4],life:[750,1300],spread:200}),a(r,[{scale:0,opacity:0}],{duration:260,delay:pr(0,180)})}for(let r of e.querySelectorAll(".vine > svg, .sub"))a(r,[{opacity:0,transform:"translateX(.5em)"}],{duration:420});await Promise.all(t),await new Promise(r=>setTimeout(r,900))}function lM(e){let t=null,a=async()=>{let i=t;t=null,i&&(Wf.matches?await i.animate([{opacity:0}],{duration:300,fill:"forwards"}).finished:await sM(i),i.remove())},r=({id:i,bloom:n})=>{let[o,s]=mt.places[i],l=Kr("div","place");l.style.setProperty("--shade",n.shade);let h=Kr("p","spoken");h.textContent=`${o}. ${s}`;let c=Kr("div","name");c.append(jf(o,"row shade"),jf(o,"row"));let d=Kr("div","sub");d.textContent=s,l.append(h,c,d);for(let f of[c,d])f.ariaHidden="true";e.append(l);let u=nM(c.offsetWidth/parseFloat(getComputedStyle(l).fontSize),n.flowers);u.ariaHidden="true",c.after(u),t=l,Wf.matches?l.animate([{opacity:0},{opacity:1}],{duration:400}):oM(l,n.flowers.map(Hf))};return i=>{a(),i&&r(i)}}var ar=e=>document.getElementById(e),hM=12,ts=(e,[t,a=t])=>{let r=ar(e);r.querySelector("span").textContent=t,r.dataset.short=a,r.setAttribute("aria-label",t)};function cM({page:e,logo:t,tagline:a}){for(let r of document.querySelectorAll("[data-text]"))r.textContent=e[r.dataset.text];for(let r of document.querySelectorAll("[data-words]"))for(let i of r.dataset.words.split(" ")){let[n,o]=i.split(":");r.setAttribute(n,e[o])}ar("logo").querySelectorAll(".logo-title > span").forEach((r,i)=>r.innerHTML=Dl(t[i])),ar("logo").querySelector(".logo-sub").textContent=a}function dM({music:e,onToggleMode:t}){let a=lM(ar("place")),r={card:null},i=(x,v)=>r[x]!==v&&(r[x]=v,!0),n=(x,v)=>ar(x).addEventListener("click",p=>{p.currentTarget.blur(),v()}),o=!1,s=()=>{ts("musicBtn",e.on?mt.buttons.musicOff:mt.buttons.musicOn),ar("musicBtn").classList.toggle("off",!e.on),ar("musicBtn").classList.toggle("ask",!e.on&&!o)};n("modeBtn",t);let l=Object.keys(ah),h=l[(l.indexOf(rh)+1)%l.length];n("mapBtn",()=>{globalThis.splash?.again(mt.going(mt.maps[h]));let x=new URLSearchParams(location.search);for(let v of["t","env"])x.delete(v);x.set("map",h),setTimeout(()=>location.assign(`?${x}`),450)}),n("musicBtn",()=>{o=e.on,e.on?e.stop():e.play(),s()});let c=["pointerdown","pointerup","keydown"],d=x=>{if(x.type!=="pointerdown"||x.pointerType==="mouse"){for(let v of c)removeEventListener(v,d,!0);ar("musicBtn").contains(x.target)||(e.play(),s())}};for(let x of c)addEventListener(x,d,!0);let u=()=>ts("modeBtn",r.mode==="explore"?mt.buttons.watch:mt.buttons.play);$i(()=>{cM(mt),ts("mapBtn",mt.buttons.goTo(mt.maps[h])),ts("chatBtn",mt.buttons.chat),ts("bowBtn",mt.buttons.bow),s(),u()});let f=0,m=x=>{clearTimeout(f);let{keys:v,touch:p,water:y,waterTouch:g}=mt.hints;ar("hint").innerHTML=[Zi.on?p:v,Go.length&&(Zi.on?g:y)].filter(Boolean).join("<br>"),ar("hint").classList.toggle("on",x),x&&Zi.on&&(f=setTimeout(()=>ar("hint").classList.remove("on"),hM*1e3))};return{update({name:x,logo:v,card:p}){i("mode",x)&&(u(),m(x==="explore"),x==="explore"&&globalThis.splash?.leave()),i("logo",v)&&ar("logo").classList.toggle("on",v),i("card",p??null)&&a(p)}}}var $h=44,Yf=.14;function uM(e){let t=e.querySelector(".base"),a=e.querySelector(".knob"),r={x:0,y:0},i=null,n=[0,0],o=()=>{i=null,r.x=r.y=0,e.classList.remove("held","fast"),t.style.translate=a.style.translate=""},s=l=>{let[h,c]=[l.clientX-n[0],l.clientY-n[1]],d=Math.hypot(h,c)||1,u=Math.min(1,d/$h),f=u<Yf?0:(u-Yf)/.86;r.x=h/d*f,r.y=-c/d*f,a.style.translate=`${h/d*u*$h}px ${c/d*u*$h}px`,e.classList.toggle("fast",u>=1)};e.addEventListener("pointerdown",l=>{if(i!==null)return;i=l.pointerId,e.setPointerCapture(i);let[h,c]=[t.offsetWidth/2,e.getBoundingClientRect()],d=[c.left+t.offsetLeft+h,c.top+t.offsetTop+h],u=h+8;n=[Math.max(u,l.clientX),Math.min(innerHeight-u,l.clientY)],t.style.translate=`${n[0]-d[0]}px ${n[1]-d[1]}px`,e.classList.add("held"),s(l)}),e.addEventListener("pointermove",l=>l.pointerId===i&&s(l));for(let l of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(l,h=>h.pointerId===i&&o());return addEventListener("blur",o),r}var fM=90,Il=1e6;function pM({renderer:e,scene:t,lighting:a,hide:r,lanes:i,square:{x:n,z:o,size:s},pixels:l}){let h=new Io(-s/2,s/2,s/2,-s/2,1,290);h.position.set(n,fM,o),h.up.set(0,0,-1),h.lookAt(n,0,o),h.layers.enable(1);let c=new Na(l,l,{samples:4});c.texture.colorSpace=ba;let{fog:d}=t,u={near:d.near,far:d.far,pixel:Fe.uPixel.value,centre:Fe.uFarCenter.value.clone()};Object.assign(d,{near:Il,far:Il*2}),Fe.uPixel.value=0,Fe.uFarCenter.value.set(Il,0,Il);let f=r.filter(S=>S?.visible);for(let S of f)S.visible=!1;let m=a.wide(n,o,s/2);e.setRenderTarget(c),e.render(t,h),a.link(),e.render(t,h);let x=new Uint8Array(l*l*4);e.readRenderTargetPixels(c,0,0,l,l,x),e.setRenderTarget(null),c.dispose(),m();for(let S of f)S.visible=!0;Object.assign(d,{near:u.near,far:u.far}),Fe.uPixel.value=u.pixel,Fe.uFarCenter.value.copy(u.centre);let v=document.createElement("canvas");v.width=v.height=l;let p=v.getContext("2d"),y=p.createImageData(l,l),g=l*4;for(let S=0;S<l;S++)y.data.set(x.subarray((l-1-S)*g,(l-S)*g),S*g);for(let S=3;S<x.length;S+=4)y.data[S]=255;p.putImageData(y,0,0);let _=l/s;p.lineCap=p.lineJoin="round";for(let[S,b]of[[2.1,"rgba(120, 92, 70, .28)"],[1.35,"rgba(255, 246, 222, .82)"]])for(let{width:T,points:A}of i){p.beginPath();for(let[w,E]of A)p.lineTo((w-n+s/2)*_,(E-o+s/2)*_);p.lineWidth=T*S*_,p.strokeStyle=b,p.stroke()}return v}function mM(e){let t=Pt(9),a=new Float32Array(510),r=new Float32Array(340);for(let o=0;o<170;o++)a.set([t()*44,t()*7,t()*44],o*3),r.set([t(),t()],o*2);let i=new He;i.setAttribute("position",new ht(a,3)),i.setAttribute("aRnd",new ht(r,2));let n=new _g(i,new ia({transparent:!0,depthWrite:!1,uniforms:{uTime:Fe.uTime,uFocus:{value:new D},uPx:{value:1},uAmount:{value:1},uColor:{value:new Le(e)}},vertexShader:`
      attribute vec2 aRnd;
      uniform float uTime, uPx, uAmount;
      uniform vec3 uFocus;
      varying float vA;
      void main(){
        vec3 p = position + vec3(uTime * (0.5 + aRnd.x * 0.5), sin(uTime * 0.6 + aRnd.y * 6.28) * 0.5, uTime * 0.25 + sin(uTime * 0.8 + aRnd.x * 6.28) * 0.4);
        p.xz = uFocus.xz + mod(p.xz - uFocus.xz + 22.0, 44.0) - 22.0;
        p.y += uFocus.y + 0.1;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uPx * (0.055 + 0.06 * aRnd.x) / -mv.z, 1.5, 16.0);
        vA = (0.55 + 0.45 * sin(uTime * 1.3 + aRnd.y * 6.28)) * smoothstep(1.2, 4.0, -mv.z) * uAmount;
      }`,fragmentShader:`
      varying float vA;
      uniform vec3 uColor;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.12, d) * vA * 0.9);
      }`}));return n.frustumCulled=!1,n}var zl=e=>new gr({color:e,side:2});function gM(e,t,a,r){let i=new tt,n=[1,-1].map(o=>{let s=new He;s.setAttribute("position",new Te([0,0,t/2,0,0,-t/2,o*e,0,-t*r,o*e*.85,0,t*(.6-r)],3)),s.setIndex([0,1,2,0,2,3]);let l=new We(s,a);return i.add(l),l});return i.userData.flap=o=>{n[0].rotation.z=o,n[1].rotation.z=-o},i}function vM(e){let t=new tt,a=[1,-1].map(r=>{let i=new xr(.058,12).scale(1,.78,1).rotateZ(.5*r).translate(.058*r,.03,0),n=new xr(.042,10).scale(.9,1,1).translate(.042*r,-.034,0),o=new tt;for(let s of[i,n])o.add(new We(s.rotateX(Math.PI/2),e));return t.add(o),o});return t.userData.flap=r=>{a[0].rotation.z=r,a[1].rotation.z=-r},t}function xM(e){let t=e.birds??{x:30,z:10,radius:74,height:24},a=new tt,r=mM(e.fluff??"#fffff8");a.add(r);let i=Pt(17),n=[zl("#ffffff"),zl("#fff3b8"),zl("#cfe0ff")],o=Array.from({length:12},(d,u)=>{let f=vM(n[u%3]);return f.userData.k=[i()*6.28,2+i()*5.5,.25+i()*.3,i()*6.28,.5+i()*1.1],a.add(f),f}),s=zl("#ffffff"),l=Array.from({length:7},(d,u)=>{let f=gM(1.5,.6,s,.55);return f.userData.k=[u*.055+i()*.03,t.radius+i()*8,t.height+i()*5,i()*6.28],a.add(f),f}),h=new D,c=!0;return{group:a,apply({fluff:d,fauna:u}){r.visible=d>0,r.material.uniforms.uAmount.value=d;for(let f of l)f.visible=u.birds;for(let f of o)f.visible=u.butterflies},update(d,u,f,m){r.material.uniforms.uFocus.value.copy(f),r.material.uniforms.uPx.value=m,(c||h.distanceTo(f)>30)&&h.copy(f),c=!1,h.lerp(f,1-Math.exp(-.9*d));for(let x of o){let[v,p,y,g,_]=x.userData.k,S=v+u*y,b=h.x+Math.cos(S)*p+Math.sin(u*1.3+g)*.8,T=h.z+Math.sin(S*1.3)*p+Math.cos(u*1.1+g)*.8,A=Math.max(fi(b,T),-.6)+_+Math.sin(u*2.3+g)*.25;x.rotation.y=Math.atan2(b-x.position.x,T-x.position.z),x.position.set(b,A,T),x.userData.flap(.2+Math.sin(u*17+g)*1)}for(let x of l){let[v,p,y,g]=x.userData.k,_=v+u*.045;x.position.set(t.x+Math.cos(_)*p,y+Math.sin(u*.7+g),t.z+Math.sin(_)*p),x.rotation.y=-_,x.userData.flap(.15+Math.sin(u*5+g)*.4)}}}}function yM(e){let t=new qt({wall:pe("#f3e6c4"),roof:La("#dcb56c","z",.3,.14),trim:pe("#fffaf0"),glass:pe("#5f8fb0"),brick:pe("#b9ab9b"),shutter:pe("#6fa3a0")});t.add("wall",Aa([[-3,0],[3,0],[3,3.2],[0,5.6],[-3,3.2]],-4,4).rotateY(0));for(let r of[-1,1])t.add("roof",j(new ct(4.5,.26,9).rotateZ(r*-.675).translate(r*1.62,4.45,0)));t.add("brick",N(.8,2,.8,-1.2,5.6,-2));for(let r of[-2.2,0,2.2])for(let i of[-1,1])t.add("trim",N(.1,1.5,1.1,i*3,1.8,r)),t.add("glass",N(.14,1.25,.86,i*3,1.8,r)),t.add("shutter",N(.12,1.4,.28,i*3.02,1.8,r-.72),N(.12,1.4,.28,i*3.02,1.8,r+.72));let a=t.build();return a.position.set(e.x,je(e.x,e.z)-.1,e.z),a.rotation.y=e.rotation,a}var $f=.28,_M=.88,bM=1.7,MM=3,Zf=class{group=new tt;sections=[];doors=[];storey=null;before=0;constructor(e,{storeyOf:t,solidAt:a,ivy:r=null}){Object.assign(this,{place:e,storeyOf:t,solidAt:a,ivy:r}),this.group.position.set(e.x,e.y,e.z),this.group.rotation.y=e.rotation,this.group.userData.update=(i,n)=>this.update(i,n),this.group.userData.hides=i=>this.hides(i)}add({level:e,normal:t=null},a){let r={value:0},i=new tt().add(...[a(r)].flat());this.group.add(i);let n={level:e,normal:t,gone:r,group:i,away:!1,shade:!0};return this.sections.push(n),i.userData.section=n,i}addDoor(e,{x:t,y:a,z:r,swing:i=1.75}){this.doors.push({leaf:e,x:t,y:a,z:r,swing:i,open:0})}between(e,t,a,r){let i=1/0,n=!1,o=Math.hypot(r.x-e,r.y-t,r.z-a);for(let s=1;s<=40;s++){let l=s/40,h=this.solidAt(e+(r.x-e)*l,t+(r.y-t)*l,a+(r.z-a)*l);h!==null&&(i=Math.min(i,h),n||=(1-l)*o<MM)}return{lowest:i,close:n}}update(e,{hero:t,camera:a,walkers:r}){let{place:i}=this,n=ze(e-this.before,0,.1);this.before=e;let[o,s]=ki(i,t.x,t.z),l=(t.ground??i.y)-i.y,[h,c]=ki(i,a.position.x,a.position.z);this.storey=this.storeyOf(o,l,s,this.storey);let d=this.storey!==null,u=d?null:this.between(o,l+.9,s,{x:h,y:a.position.y-i.y,z:c}),f=d?this.storey+1:u.lowest,m=Math.hypot(h-o,c-s)||1,x=0;for(let v of this.sections){let p=v.level>=f;if(d&&v.level===this.storey&&v.normal){let[_,S]=typeof v.normal=="function"?v.normal(o,s):v.normal;p=(_*(h-o)+S*(c-s))/m>(v.away?.16:.26)}v.away=p;let y=p?d||u.close?1:_M:0;v.gone.value+=ze(y-v.gone.value,-n/$f,n/$f),v.level>0&&(x=Math.max(x,v.gone.value));let g=!(d&&p);g!==v.shade&&(v.shade=g,v.group.traverse(_=>_.isMesh&&(_.castShadow=g))),v.group.visible=v.gone.value<1||g}this.liftIvy(x);for(let v of this.doors){let p=r.some(y=>{let[g,_]=ki(i,y.x,y.z);return Math.hypot(g-v.x,_-v.z)<bM&&Math.abs((y.ground??i.y)-i.y-v.y)<1});v.open+=(+!!p-v.open)*(1-Math.exp(-6*n)),v.leaf.rotation.y=v.open*v.swing}}liftIvy(e){let{ivy:t,place:a}=this;if(!t||!e&&Fe.uLifted.value.owner!==this)return;let[r,i]=[Math.cos(a.rotation),Math.sin(a.rotation)];Fe.uLifted.value.set(a.x+t.x*r+t.z*i,a.z-t.x*i+t.z*r,t.r,a.y+t.y).owner=this,Fe.uLift.value=e}hides({x:e,z:t,ground:a}){let[r,i]=ki(this.place,e,t),n=this.storeyOf(r,(a??this.place.y)-this.place.y,i,null);return n!==null&&this.sections.some(o=>!o.normal&&o.level===n&&o.gone.value>.5)}},Zh={floorA:["#dcae7c","#97716a"],floorB:["#d4a573","#8f6a65"],floorC:["#e3b887","#9d776e"],wood:["#c08a5e","#7f5a58"],woodDark:["#97684b","#644a52"],woodPale:["#e6c69a","#a3847c"],white:["#fffaf0","#c9bdca"],iron:["#5d6270","#3d4152"],copper:["#e0a07a","#9a6465"],brick:["#d9a48c","#956a70"],fire:["#ffb64d","#ffb64d",{glow:!0}],ember:["#ff8a4a","#ff8a4a",{glow:!0}],light:["#ffe9b0","#ffe9b0",{glow:!0}],shade:["#fff0c8","#e2c9a8"],blue:["#9dc3da","#6b87a9"],blueDeep:["#7aa6c6","#55709a"],rose:["#f3b7b4","#ad7c91"],mint:["#a9d3bd","#6f958f"],lilac:["#cdbfe6","#8f82b0"],butter:["#ffe3a1","#bf9d7f"],green:["#7db35f","#467a5f"],pot:["#d99a7c","#935f66"]},sa=([e,t,a,r])=>[(e+a)/2,(t+r)/2,a-e,r-t],yi=(e,t,a,r,i,n="x",o=12)=>{let s=new De(e,e,t,o);return n==="x"?s.rotateZ(Math.PI/2):s.rotateX(Math.PI/2),j(s.translate(a,r,i))},Ha=(e,t,a,r,i,n)=>{let o=new ct(e,t,a,6,3,6),s=o.getAttribute("position");for(let l=0;l<s.count;l++){let[h,c,d]=[s.getX(l)/(e/2),s.getY(l)/(t/2),s.getZ(l)/(a/2)],u=1-.1*(h**4+d**4)*Math.abs(c);s.setXYZ(l,s.getX(l)*(1-.1*c*c*h*h),s.getY(l)*u*(1-.35*Math.max(Math.abs(h),Math.abs(d))**6),s.getZ(l)*(1-.1*c*c*d*d))}return o.computeVertexNormals(),j(o.translate(r,i,n))},Kh=(e,t,a,r,i,n,[o,s,l])=>{e.add(o,j(new De(.5,.5,.02,36).scale(r,1,i).translate(t,n+.012,a))),e.add(s,j(new De(.5,.5,.02,36).scale(r*.88,1,i*.88).translate(t,n+.018,a))),e.add(l,j(new De(.5,.5,.02,36).scale(r*.5,1,i*.5).translate(t,n+.023,a)))},as=(e,[t,a,r,i,n],o,s)=>{let[l,h,c]=sa([t,a,r,i]);e.add("woodPale",oe(c/2,c/2,.05,l,o+n-.06,h,18)),e.add(s,Ha(c*.86,.09,c*.86,l,o+n,h));for(let[d,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add("wood",oe(.025,.03,n-.06,l+d*c*.3,o+(n-.06)/2,h+u*c*.3,7))},Ul=(e,t,a,r,i)=>{e.add("pot",oe(.2*i,.15*i,.34*i,t,a+.17*i,r,14),oe(.22*i,.22*i,.06*i,t,a+.33*i,r,14));for(let n=0;n<11;n++){let o=n*2.4,s=.5+n%4*.2,l=new wt(.2*i,8,5).scale(.42,.1,1).translate(0,0,.2*i).rotateX(-s).rotateY(o);e.add("green",j(l.translate(t,a+(.38+n/11*.45)*i,r)))}},wM=(e,t,a,r)=>{e.add("white",oe(.05,.07,.17,t,a+.085,r,12));for(let i=0;i<7;i++){let n=i*2.4;e.add(["rose","butter","lilac"][i%3],_e(.042,t+Math.cos(n)*.075,a+.25+i%3*.035,r+Math.sin(n)*.075,1,.9,1,7)),e.add("green",oe(.007,.007,.13,t+Math.cos(n)*.045,a+.19,r+Math.sin(n)*.045,4))}},Jh=(e,t,a,r,i)=>{e.add("copper",oe(.09,.11,.03,t,a+.015,r,14),oe(.014,.014,i,t,a+i/2,r,6)),e.add("shade",j(new De(.1,.17,.19,16,1,!0).translate(t,a+i,r))),e.add("light",_e(.065,t,a+i-.01,r,1,1,1,10))};function Qh(e,t,a,r){for(let[i,n,o,s]of a){let l=Math.max(1,Math.round((s-n)/.3)),h=(s-n)/l;for(let c=0;c<l;c++){let d=[i,...[.3,.68].map(u=>i+(o-i)*(u+(r()-.5)*.2)),o];for(let u=0;u+1<d.length;u++)e.add(["floorA","floorB","floorC"][Math.floor(r()*3)],N(d[u+1]-d[u]-.012,.05,h-.012,(d[u]+d[u+1])/2,t-.025,n+(c+.5)*h))}}}function SM(e){let t=K0[0],a=_t;{let[r,i,n,o]=sa(t.counter),s=t.counter[4];e.add("white",N(n,s-.06,o,r,a+(s-.06)/2,i)),e.add("woodPale",N(n+.05,.07,o+.06,r,a+s-.03,i+.02));for(let l of[0,1])e.add("mint",N(.5,s-.28,.03,r+.1+l*.55,a+s/2-.04,i+o/2+.01));for(let l of[0,1])e.add("copper",_e(.025,r+.28+l*.2,a+s*.6,i+o/2+.04));e.add("iron",N(.6,s-.1,.04,r-.52,a+s/2-.05,i+o/2+.01),N(.62,.03,o-.08,r-.52,a+s+.015,i)),e.add("ember",N(.36,.16,.03,r-.52,a+.36,i+o/2+.03)),e.add("copper",_e(.13,r-.64,a+s+.13,i,1,.85,1,14),oe(.03,.045,.05,r-.64,a+s+.26,i,8),yi(.02,.16,r-.5,a+s+.16,i,"x",6)),e.add("blue",oe(.12,.1,.15,r-.33,a+s+.1,i+.02,14)),e.add("white",oe(.11,.11,.03,r+.2,a+s+.03,i,16),oe(.1,.1,.03,r+.2,a+s+.06,i,16)),e.add("butter",oe(.07,.07,.2,r+.72,a+s+.1,i-.06,12),oe(.06,.06,.15,r+.55,a+s+.075,i-.1,12))}{let[r,i,n]=sa(t.table),o=t.table[4];e.add("wood",oe(.07,.09,o-.06,r,a+o/2,i,10),oe(.28,.32,.05,r,a+.03,i,18)),e.add("woodPale",oe(n/2,n/2,.06,r,a+o-.03,i,32)),e.add("white",j(new De(n*.36,n*.36,.012,28).translate(r,a+o+.007,i))),wM(e,r,a+o+.01,i);for(let s of[-1,1])e.add("blue",oe(.12,.09,.018,r,a+o+.02,i+s*.36,18)),e.add("copper",_e(.06,r-.03,a+o+.06,i+s*.36,1.15,.6,1,9)),e.add("white",oe(.045,.038,.08,r+.24,a+o+.045,i+s*.28,12));as(e,t.stoolA,a,"rose"),as(e,t.stoolB,a,"blue")}{let[r,i,n,o,s]=t.fireplace,l=(i+o)/2,h=n-r;for(let c of[-1,1])e.add("brick",N(h,s-.12,.34,(r+n)/2,a+(s-.12)/2,l+c*.68));e.add("brick",N(h,.32,1.1,(r+n)/2,a+s-.28,l),N(h+.22,.06,1.9,(r+n)/2+.1,a+.03,l)),e.add("iron",N(.06,s-.4,1.05,r+.06,a+(s-.4)/2,l)),e.add("wood",N(h+.14,.09,1.9,(r+n)/2+.04,a+s-.05,l)),e.add("brick",N(.3,1.5,1,r+.12,a+s+.7,l));for(let c of[-1,1])e.add("woodDark",yi(.06,.6,r+.27,a+.14,l+c*.1,"z",9));e.add("woodDark",yi(.055,.5,r+.27,a+.25,l,"z",9));for(let[c,d]of[[-.16,.8],[0,1.15],[.15,.9]])e.add("fire",j(new Ii(.09*d,.36*d,8).translate(r+.28,a+.32+.16*d,l+c)));e.add("ember",N(.2,.05,.7,r+.28,a+.08,l)),e.add("white",oe(.035,.035,.2,n-.2,a+s+.1,l-.7,8),oe(.035,.035,.14,n-.2,a+s+.07,l-.58,8)),e.add("light",_e(.025,n-.2,a+s+.23,l-.7,1,1.6,1,7),_e(.025,n-.2,a+s+.17,l-.58,1,1.6,1,7)),e.add("woodPale",N(.05,.3,.24,n-.22,a+s+.15,l+.05)),e.add("blue",N(.02,.23,.17,n-.19,a+s+.15,l+.05)),Ul(e,n-.2,a+s,l+.68,.45)}{let[r,i,n,o]=sa(t.sofa);e.add("woodDark",N(n-.1,.12,o-.1,r,a+.1,i)),e.add("mint",N(n,.24,o,r,a+.26,i),Ha(n,.55,.24,r,a+.62,i+o/2-.12));for(let s of[-1,1])e.add("mint",Ha(.2,.42,o,r+s*(n/2-.08),a+.48,i));for(let s of[-1,1])e.add("mint",Ha(n/2-.2,.2,o-.22,r+s*(n/4-.07),a+.46,i-.07));e.add("butter",Ha(.36,.32,.14,r-n/2+.36,a+.68,i+.1)),e.add("rose",Ha(.34,.3,.14,r+n/2-.38,a+.67,i+.1))}Ul(e,(t.plant[0]+t.plant[2])/2,a,(t.plant[1]+t.plant[3])/2,1);{let[r,i,n]=sa(t.basket);e.add("woodPale",j(new Zt(n/2-.08,.09,8,26).rotateX(Math.PI/2).scale(1,1.3,1).translate(r,a+.12,i))),e.add("rose",j(new wt(n/2-.1,18,8).scale(1,.22,1).translate(r,a+.1,i)))}Kh(e,-2.3,.75,2.5,1.9,a,["blueDeep","blue","white"]),Jh(e,-3.95,a,2.75,1.5),e.add("woodPale",N(.9,.02,.55,1.6,a+.012,pt-Qt-.4))}function TM(e){let t=K0[1],a=Nt;{let[r,i,n,o]=t.bed,[s,l,h,c]=sa([r,i,n,o]);e.add("wood",N(h,.2,c,s,a+.22,l),N(.08,.95,c+.06,r+.04,a+.5,l),N(.07,.5,c+.06,n-.03,a+.29,l));for(let d of[-1,1])e.add("woodPale",_e(.07,r+.04,a+1.02,l+c/2*d),_e(.06,n-.03,a+.58,l+c/2*d));e.add("white",Ha(h-.14,.24,c-.06,s,a+.42,l)),e.add("lilac",Ha(h*.66,.2,c+.04,s+h*.16,a+.5,l)),e.add("white",Ha(.2,.21,c+.05,s-h*.15,a+.505,l));for(let d=0;d<3;d++)for(let u=0;u<4;u++)(d+u)%2&&e.add(["rose","butter","blue"][(d+u)%3],N(.27,.012,.27,s-.02+d*.36,a+.595,l-.54+u*.36));e.add("white",Ha(.42,.18,.6,r+.34,a+.62,l-.36)),e.add("butter",Ha(.4,.17,.56,r+.34,a+.62,l+.36))}{let[r,i,n,o]=sa(t.drawers),s=t.drawers[4];e.add("white",N(n,s,o,r,a+s/2,i)),e.add("woodPale",N(n+.05,.05,o+.05,r,a+s,i));for(let l=0;l<3;l++){e.add("blue",N(.03,s*.25,o-.12,r+n/2+.005,a+.16+l*s*.3,i));for(let h of[-1,1])e.add("copper",_e(.022,r+n/2+.035,a+.16+l*s*.3,i+h*o*.22))}Jh(e,r,a+s+.02,i-.28,.36),e.add("woodPale",N(.04,.26,.2,r,a+s+.15,i+.15)),e.add("green",N(.02,.2,.14,r+.02,a+s+.15,i+.15))}{let[r,i,n,o]=sa(t.wardrobe),s=t.wardrobe[4];e.add("woodPale",N(n,s-.08,o,r,a+s/2+.04,i),N(n+.1,.08,o+.08,r,a+s,i));for(let l of[-1,1]){e.add("mint",N(n/2-.1,s-.34,.03,r+l*n*.24,a+s/2+.02,i+o/2+.01)),e.add("copper",_e(.028,r+l*.07,a+s*.5,i+o/2+.05));for(let h of[-1,1])e.add("wood",oe(.04,.03,.1,r+l*(n/2-.08),a+.04,i+h*(o/2-.08),8))}e.add("butter",N(.44,.2,.34,r-.3,a+s+.14,i)),e.add("rose",oe(.18,.18,.17,r+.32,a+s+.13,i,18))}{let[r,i,n,o]=sa(t.desk),s=t.desk[4];e.add("wood",N(n,.06,o,r,a+s-.03,i));for(let[l,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add("wood",N(.06,s-.06,.06,r+l*(n/2-.06),a+(s-.06)/2,i+h*(o/2-.06)));e.add("woodPale",N(.5,.18,o-.1,r+.5,a+s-.16,i)),e.add("white",N(.34,.012,.25,r-.1,a+s+.006,i+.08),N(.3,.012,.22,r+.22,a+s+.006,i+.1)),e.add("rose",N(.24,.05,.17,r-.55,a+s+.025,i-.1)),e.add("blueDeep",N(.22,.045,.16,r-.54,a+s+.072,i-.1)),e.add("copper",oe(.045,.04,.1,r+.5,a+s+.05,i-.16,10));for(let[l,h]of["butter","mint","rose"].entries())e.add(h,j(new De(.009,.009,.2,5).rotateZ((l-1)*.22).translate(r+.5+(l-1)*.02,a+s+.16,i-.16)));Jh(e,r+.68,a+s,i+.02,.34),as(e,t.stool,a,"lilac")}{let[r,i,n,o]=sa(t.chest),s=t.chest[4];e.add("wood",N(n,s-.12,o,r,a+(s-.12)/2,i)),e.add("woodDark",N(n+.05,.12,o+.05,r,a+s-.06,i));for(let l of[-1,1])e.add("copper",N(n+.07,s+.01,.06,r,a+s/2,i+l*o*.3));e.add("rose",_e(.15,r,a+s+.15,i-.32,1,1,1,14)),e.add("butter",_e(.085,r+.02,a+s+.08,i+.02,1,1,1,12)),e.add("blue",N(.2,.2,.2,r-.02,a+s+.1,i+.32))}Kh(e,.3,.75,2.9,2.2,a,["rose","white","rose"]);{let[r,i,n]=sa(t.teaTable),o=t.teaTable[4];e.add("white",oe(n/2,n/2,.05,r,a+o-.02,i,22),oe(.04,.05,o,r,a+o/2,i,8),oe(.2,.22,.04,r,a+.02,i,14)),e.add("blue",_e(.1,r-.05,a+o+.1,i,1.1,.9,1.1,12)),e.add("white",oe(.04,.034,.07,r+.16,a+o+.04,i+.1,10),oe(.04,.034,.07,r+.1,a+o+.04,i-.16,10))}{let[r,i]=sa(t.telescope);for(let o=0;o<3;o++){let s=o/3*Math.PI*2+.5;e.add("wood",j(new De(.02,.026,1.06,6).rotateX(.24).rotateY(-s+Math.PI/2).translate(r+Math.cos(s)*.13,a+.5,i+Math.sin(s)*.13)))}let n=(o,s,l,h,c)=>e.add(c,j(new De(o,s,l,14).rotateX(Math.PI/2).translate(0,0,h).rotateX(-.32).translate(r,a+1.08,i)));n(.075,.065,.5,.16,"copper"),n(.055,.05,.36,-.22,"white"),n(.085,.085,.05,.42,"woodDark")}Ul(e,ft-.4,a,pt+.4,.9)}var Kf=(e,t)=>[SM,TM][t](e),Jf={...Zh,plaster:["#fdf3df","#c3b3bd"],boardA:["#cfe0d6","#8ea6ae"],boardB:["#c8dbd0","#899fa9"],boardC:["#d6e5db","#94abb2"],stone:["#cfc3b2","#8f8793"],stoneB:["#bfb3a6","#857d8b"],timber:["#a5785a","#6d4f58"],trim:["#fffaf0","#c9bdca"],tileA:["#dc9d84","#9a6670"],tileB:["#d39078","#915f6a"],tileC:["#e4ab90","#a06d74"],ridge:["#c98570","#875864"],shutter:["#7fb0a8","#547a83"],door:["#6fa5a8","#4b7080"],brass:["#ffd277","#b5874f"],pink:["#f9b7c0","#b57f99"],cream:["#fff3d0","#c7b49c"],leaf:["#86b862","#4c8262"],lining:["#fff4e0","#cdbfc0"],liningUp:["#f7ebf0","#c3b4c8"],panel:["#d3e0c6","#9aa8a0"],curtain:["#fff6ea","#d5c8d2"],under:["#c9a27c","#8a6a68"]},Nl={front:{turn:0,out:pt,half:ft,along:e=>e,normal:[0,1]},back:{turn:Math.PI,out:pt,half:ft,along:e=>-e,normal:[0,-1]},right:{turn:Math.PI/2,out:ft,half:pt-Qt,along:e=>-e,normal:[1,0]},left:{turn:-Math.PI/2,out:ft,half:pt-Qt,along:e=>e,normal:[-1,0]}};function qn(e,t,a,r,i){let n=[],o=t;for(let s of[...e].sort((l,h)=>l.u-h.u)){let[l,h]=[s.u-s.w/2,s.u+s.w/2];s.low>=i||s.high<=r||(n.push([o,l,r,i]),n.push([l,h,r,s.low],[l,h,s.high,i]),o=h)}return n.push([o,a,r,i]),n.filter(([s,l,h,c])=>l-s>.001&&c-h>.001)}function EM(e,t,a,r){let{turn:i,out:n,half:o,along:s}=Nl[a],l=[_t,Nt][t],[h,c]=t?[Nt-Hr,va]:[0,Nt-Hr],d=nl[t][a].map(m=>({...m,u:s(m.at),low:l+m.sill,high:l+m.sill+m.h})),u=(m,...x)=>e.add(m,...x.map(v=>j(v.translate(0,0,n).rotateY(i)))),f=(m,[x,v,p,y],g,_)=>u(m,N(v-x,y-p,_-g,(x+v)/2,(p+y)/2,(g+_)/2));if(t){let m=(c-h)/12;for(let x=0;x<12;x++)for(let v of qn(d,-o,o,h+x*m,h+(x+1)*m)){f(["boardA","boardB","boardC"][Math.floor(r()*3)],v,-.1,0);let[p,y,g]=v;v[3]-g>m*.9&&f("boardB",[p,y,g,g+.035],0,.02)}}else{for(let m of qn(d,-o,o,h,c))f("plaster",m,-.1,0);for(let m=-o;m<o-.05;){let x=Math.min(.3+r()*.35,o-m);d.some(v=>v.door&&m+x>v.u-v.w/2&&m<v.u+v.w/2)||u(r()<.5?"stone":"stoneB",N(x-.025,.34+r()*.16,.12,m+x/2,.2,.02)),m+=x}}for(let m of qn(d,-o,o,l,c))f(t?"liningUp":"lining",m,-Qt,-.1);for(let m of qn(d,-o,o,l,l+.85))f(t?"lining":"panel",m,-Qt-.03,-Qt);for(let m of qn(d.filter(x=>x.low<l+.8),-o,o,l+.83,l+.89))f("trim",m,-Qt-.05,-Qt);for(let m of[-1,1])u("trim",N(.16,c-h,.14,m*(n===3.4?o-.06:o+.08),(h+c)/2,0));t||u("timber",N(o*2,.16,.08,0,c-.06,.03));for(let{u:m,w:x,low:v,high:p,door:y,box:g}of d){let[_,S]=[(v+p)/2,p-v];for(let b of[-1,1])u("trim",N(.1,S+.1,Qt+.1,m+b*(x/2+.02),_,-Qt/2));if(u("trim",N(x+.3,.14,Qt+.14,m,p+.05,-Qt/2)),!y){if(u("trim",N(x+.26,.07,Qt+.24,m,v-.02,-Qt/2)),u("trim",N(.045,S,.05,m,_,-.06),N(x,.045,.05,m,v+S*.62,-.06)),x>1.6&&u("trim",N(.045,S,.05,m-x/4,_,-.06),N(.045,S,.05,m+x/4,_,-.06)),x<1.7)for(let b of[-1,1]){let T=m+b*(x/2+.28);if(!(Math.abs(T)>o-.2)){u("shutter",N(.4,S+.06,.05,T,_,.05));for(let A=0;A<6;A++)u("shutter",N(.3,.05,.03,T,v+S*(A+.6)/6.2,.085))}}for(let b of[-1,1])for(let T=0;T<3;T++)u("curtain",oe(.05,.065,S+.12,m+b*(x/2-.02-T*.075),_,-Qt-.09,7));if(u("timber",j(new De(.02,.02,x+.4,6).rotateZ(Math.PI/2).translate(m,p+.1,-Qt-.1))),g){u("timber",N(x+.1,.2,.26,m,v-.16,.2));for(let b=0,T=Math.round(x/.15);b<T;b++)u(["leaf","pink","leaf","cream"][b%4],_e(.095+r()*.035,m-x/2+(b+.5)*(x/T),v+b%2*.07,.2+(r()-.5)*.12,1,.9,1,7))}}}}function Qf(e,[t,a,r,i],n,o="trim"){let s=Math.hypot(r-t,i-a),l=Math.atan2(-(i-a),r-t),h=d=>e.add(o,j(d.rotateY(l).translate((t+r)/2,n,(a+i)/2)));h(N(s+.08,.07,.11,0,.94,0)),h(N(s,.05,.06,0,.16,0));let c=Math.max(1,Math.round(s/.22));for(let d=0;d<=c;d++)h(N(d%5?.045:.085,d%5?.8:1,d%5?.045:.085,(d/c-.5)*s,d%5?.54:.5,0))}function ep(e,t){let a=[_t,Nt][t];for(let[r,{turn:i,out:n,half:o,along:s}]of Object.entries(Nl)){let l=nl[t][r].filter(h=>h.door).map(h=>({u:s(h.at),w:h.w,low:a,high:a+1}));for(let[h,c]of qn(l,-o,o,a,a+.16))e.add("trim",j(N(c-h,.16,Qt+.01,(h+c)/2,a+.08,n-Qt/2).rotateY(i)))}}function AM(e){let{foot:t,head:a,z0:r,z1:i,steps:n}=Ot,o=(t-a)/n,s=(Nt-_t)/n,[l,h]=[(r+i)/2,i-r];for(let m=0;m<n;m++){let x=t-(m+.5)*o,v=_t+(m+1)*s;e.add(m%2?"floorA":"floorC",N(o+.05,.06,h,x,v-.03,l)),e.add("trim",N(.03,s,h-.06,x+o/2-.02,v-s/2-.03,l))}e.add("panel",Aa([[t,_t],[a,_t],[a,Nt-.1],[t-o,_t+s]],i-.09,i-.05));let c=["pink","shutter","cream","tileC","boardC","brass"];for(let[m,x]of[[-2.45,4],[-1.55,3],[-.65,2]]){let v=x*.52;e.add("timber",N(.8,v+.08,.03,m,_t+.1+v/2,i-.04));for(let p=0;p<=x;p++)e.add("trim",N(.84,.04,.1,m,_t+.1+p*.52,i-.01));for(let p of[-1,1])e.add("trim",N(.04,v,.1,m+p*.41,_t+.1+v/2,i-.01));for(let p=0;p<x;p++)for(let y=0;y<8;y++){let g=.25+(y*7+p*5)%5*.035;(y+p*3)%7&&e.add(c[(y*5+p*2)%c.length],N(.075,g,.06,m-.32+y*.09,_t+.12+p*.52+g/2,i+.005))}}for(let m=1;m<n;m+=2){let x=t-(m+.5)*o;if(x<-.35)break;e.add("trim",N(.05,.85,.05,x,di(x)+.45,i-.05))}e.add("trim",N(.12,1.15,.12,t-.1,_t+.57,i-.05)),e.add("brass",_e(.085,t-.1,_t+1.2,i-.05));let[d,u]=[t-.1,Fn],f=new ct(Math.hypot(d-u,di(u)-di(d))+.05,.07,.1);e.add("timber",j(f.rotateZ(-Math.atan2(di(u)-di(d),d-u)).translate((d+u)/2,(di(d)+di(u))/2+.9,i-.05)))}function RM(e,t){let[a,r]=[pt+.65,ft+.55],i=.68,n=va+pt*i+.18,o=Math.atan(i),s=Math.hypot(a,a*i),l=(p,y,g)=>{for(let _=0;_<y;_++)for(let S=0;S<p;S++)g(_,S,["tileA","tileA","tileB","tileC"][Math.floor(t()*4)])},[h,c]=[34,14],[d,u]=[r*2/h,s/c];for(let p of[-1,1]){l(h,c,(y,g,_)=>{let S=new ct(d-.018,.07,u+.09).rotateX(.1).translate(-r+(g+.5)*d,(t()-.5)*.018,(y+.5)*u);e.add(_,j(S.rotateX(o).translate(0,n,0).rotateY(p>0?0:Math.PI)))}),e.add("under",j(new ct(r*2-.1,.08,s).translate(0,-.09,s/2).rotateX(o).translate(0,n,0).rotateY(p>0?0:Math.PI)));for(let y of[-1,1])e.add("trim",j(new ct(.1,.22,s+.1).translate(y*r,-.04,s/2).rotateX(o).translate(0,n,0).rotateY(p>0?0:Math.PI)))}for(let p=0;p<24;p++)e.add("ridge",j(new De(.13,.15,r*2/24+.04,8).rotateZ(Math.PI/2).translate(-r+(p+.5)*(r*2/24),n+.03,0)));for(let p of[-1,1]){for(let g=0;g<9;g++){let[_,S]=[g/9*pt*i,(g+1)/9*pt*i],b=T=>pt-T/i;e.add(["boardA","boardB","boardC"][g%3],Aa([[-b(_),va+_],[b(_),va+_],[b(S),va+S],[-b(S),va+S]],-.09,0).rotateY(Math.PI/2).translate(p>0?ft:-ft+.09,0,0))}let y=(g,_,S,b)=>e.add(S,j(new De(g,g,_,22).rotateZ(Math.PI/2).translate(p*(ft+b),va+.95,0)));y(.46,.08,"trim",.03),y(.36,.06,"door",.06),e.add("trim",N(.06,.72,.05,p*(ft+.09),va+.95,0),N(.06,.05,.72,p*(ft+.09),va+.95,0))}let f={x:.5,half:1.35,out:a+.35,rise:1.25,base:va-.32},m=Math.atan2(f.rise,f.half),x=1.1;e.add("boardC",Aa([[f.x-f.half+.12,f.base],[f.x+f.half-.12,f.base],[f.x,f.base+f.rise-.12]],f.out-.25,f.out-.17)),e.add("trim",j(new De(.24,.24,.07,18).rotateX(Math.PI/2).translate(f.x,f.base+.5,f.out-.15))),e.add("door",j(new De(.17,.17,.09,18).rotateX(Math.PI/2).translate(f.x,f.base+.5,f.out-.14)));let v=Math.hypot(f.half,f.rise)+.18;for(let p of[-1,1]){for(let y=0;y<5;y++)for(let g=0;g<10;g++){let _=(f.out-x)/10,S=new ct(v/5+.07,.065,_-.018).rotateZ(.12).translate(-(y+.5)*(v/5),0,x+(g+.5)*_);e.add(["tileA","tileB","tileC"][Math.floor(t()*3)],j((p>0?S.rotateZ(m):S.rotateY(Math.PI).rotateZ(-m).translate(0,0,x+f.out)).translate(f.x,f.base+f.rise+.06,0)))}e.add("trim",j(new ct(v,.17,.08).translate(-v/2,-.06,0).rotateZ(m).scale(p,1,1).translate(f.x,f.base+f.rise+.06,f.out+.02)))}}var tp=(e,t,a)=>{let[r,i]=[-ft-.28,.4];for(let n=t,o=0;n<a-.01;n+=.2,o++)e.add(o%3?"stone":"stoneB",N(.62+o%2*.03,.19,1.15+o%2*.03,r,n+.1,i));return[r,i]};function CM({w:e,h:t},a,r){let i=new Lt(Jf,{material:r}),n=e-.08;if(i.add("door",N(n,t-.04,.07,n/2,t/2,0)),a)for(let[o,s]of[[.3,.72],[.7,.72],[.3,.42],[.7,.42]])i.add("lining",N(n*.3,t*.24,.085,n*o,t*s,0));else{for(let o of[.25,.5,.75])i.add("shutter",N(.025,t-.2,.085,n*o,t/2,0));i.add("trim",j(new De(.17,.17,.1,16).rotateX(Math.PI/2).translate(n/2,t*.74,0)))}return i.add("brass",_e(.05,n-.12,t*.47,.07),_e(.05,n-.12,t*.47,-.07)),i.build()}var PM=.12;function LM(e,t){let a=Pt(58),r=o=>va+Math.max(0,(pt+.65-Math.abs(o))*.68),i=new Zf(e,{storeyOf:(o,s,l,h)=>Math.abs(o)>4.6+.1||l<-3.5||l>5.3+.1||s>5.85?null:+(s>(.34+3.3)/2+(h===1?-.12:h===0?PM:0)),solidAt:(o,s,l)=>Math.abs(o)>5.1||Math.abs(l)>(l>0?5.3:4)||s>r(l)?null:s<3.3?0:s<5.85?1:2,ivy:{x:-ft,z:pt+1,r:2,y:Nt}}),n=(o,s,l=()=>{})=>{let h;l(i.add(o,c=>{h=c;let d=new Lt(Jf,{material:Zo(c)});return s(d),d.build({receive:!0})}),h)};n({level:0},o=>{o.add("stone",N(ft*2-.1,_t-.06,pt*2-.1,0,(_t-.06)/2-.1,0)),o.add("timber",N(ft*2,.14,.1,0,_t-.1,Gt-.05),N(.1,.14,Gt-pt,-ft+.05,_t-.1,(Gt+pt)/2),N(.1,.14,Gt-pt,ft-.05,_t-.1,(Gt+pt)/2)),Qh(o,_t,[[-ft,-pt,ft,Gt]],a),o.add("stoneB",N(1.9,_t/2+.1,.46,1.6,_t/4-.05,Gt+.2));for(let s of J0[0])Qf(o,s,_t);ep(o,0),AM(o),Kf(o,0)}),n({level:1},o=>{let s=[[-ft,Ot.z1,ft,Gt],[-ft,-pt,Ot.head,Ot.z1],[Fn,-pt,ft,Ot.z1]];for(let[l,h,c,d]of s)o.add("under",N(c-l,Hr-.05,d-h,(l+c)/2,Nt-.05-(Hr-.05)/2,(h+d)/2));Qh(o,Nt,s,a),o.add("trim",N(ft*2+.1,.24,.08,0,Nt-.1,Gt),N(.08,.24,Gt-pt,-ft,Nt-.1,(Gt+pt)/2),N(.08,.24,Gt-pt,ft,Nt-.1,(Gt+pt)/2));for(let l of J0[1])Qf(o,l,Nt);for(let l of[-3.4,-1.1,2.3]){o.add("timber",N(1.3,.2,.24,l,Nt+.86,Gt+.08));for(let h=0;h<10;h++)o.add(["leaf","pink","leaf","cream","leaf"][h%5],_e(.1+a()*.04,l-.58+h*.129,Nt+1+h%2*.06,Gt+.1,1,.9,1,7))}ep(o,1),Kf(o,1)});for(let o of[0,1])for(let s of Object.keys(Nl))n({level:o,normal:Nl[s].normal},l=>{if(EM(l,o,s,a),s==="front"&&!o){for(let h of[-ft+.1,-1.6,.65,2.55,ft-.1]){l.add("trim",N(.15,Nt-Hr-_t,.15,h,(Nt-Hr+_t)/2,Gt-.1),N(.22,.12,.22,h,_t+.06,Gt-.1));for(let c of[-1,1])Math.abs(h+c*.3)<4.6&&l.add("trim",j(new ct(.5,.07,.08).rotateZ(c*.8).translate(h+c*.2,Nt-Hr-.24,Gt-.1)))}l.add("timber",N(.05,.05,.3,.55,_t+2.25,pt+.12)),l.add("brass",N(.17,.24,.17,.55,_t+2.05,pt+.26))}s==="left"&&tp(l,o?Nt-Hr:0,o?va:Nt-Hr)},(l,h)=>{for(let c of nl[o][s]){if(!c.door)continue;let d=CM(c,o===1,Zo(h)),u=[_t,Nt][o];d.position.set(c.at-c.w/2+.04,u,pt-Qt/2),l.add(d),i.addDoor(d,{x:c.at,y:u,z:pt})}});n({level:2},o=>{RM(o,a);let[s,l]=tp(o,va,va+3.1);o.add("trim",N(.82,.12,1.35,s,va+3.1,l));for(let h of[-1,1])o.add("tileB",oe(.14,.17,.36,s,va+3.32,l+h*.3,10))});for(let[o,s,l]of[[-ft,Gt,2.9],[-ft-.05,pt,5.2]])for(let h=0;h<26;h++){let c=h/26,d=t.rng()*Math.PI*2,u=Math.cos(e.rotation),f=Math.sin(e.rotation),[m,x]=[o+Math.cos(d)*.16,s+Math.sin(d)*.16];t.addCard(e.x+m*u+x*f,e.y+.2+c*l,e.z-m*f+x*u,Math.cos(d),.4,Math.sin(d),.34+t.rng()*.26,h%4?"green":"sunny")}return i.group}var ap={w:1.3,h:.78,y:1.22},rp={post:["#a5785a","#6d4f58"],frame:["#7fb0a8","#547a83"],brass:["#ffd277","#b5874f"],rope:["#e6cfa4","#a88f7c"]};function ip({w:e,h:t},a){let r=Object.assign(document.createElement("canvas"),{width:Math.round(400*e),height:Math.round(400*t)}),i=new Hs(r);i.colorSpace=ba,i.anisotropy=8;let n=(s,l,h,c,d)=>{s.fillStyle=d;for(let u=0;u<6;u++){let f=u/6*Math.PI*2;s.beginPath(),s.arc(l+Math.cos(f)*c,h+Math.sin(f)*c,c*.66,0,Math.PI*2),s.fill()}s.fillStyle="#f6b93f",s.beginPath(),s.arc(l,h,c*.62,0,Math.PI*2),s.fill()},o=()=>{let s=r.getContext("2d"),{width:l,height:h}=r;s.fillStyle="#fff6e2",s.fillRect(0,0,l,h),s.strokeStyle="#e9d6ae",s.lineWidth=5,s.beginPath(),s.roundRect(20,20,l-40,h-40,26),s.stroke();let{title:c,line:d}=a();s.textAlign="center",s.textBaseline="middle";let u=(f,m,x,v,p)=>{s.font=v(x);let y=s.measureText(f).width/(l-84);if(y>1&&(s.font=v(x/y)),s.fillStyle=p,s.fillText(f,l/2,m),!s.font.includes("Cherry"))return;let g=parseFloat(s.font.match(/([\d.]+)px/)[1]),_=l/2-s.measureText(f).width/2;[...f].forEach((S,b)=>{S==="Đ"&&(s.beginPath(),s.roundRect(_+s.measureText(f.slice(0,b)).width+.015*g,m-.02*g,.43*g,.1*g,.05*g),s.fill())})};u(c,h*.41,h*.36,f=>`400 ${f}px 'Cherry Bomb One', 'Nunito', sans-serif`,"#5b4a68"),u(d,h*.725,h*.135,f=>`800 ${f}px 'Nunito', sans-serif`,"#8a6f62"),n(s,54,54,12,"#f7a9bf"),n(s,l-54,54,12,"#c6aff2"),n(s,54,h-54,10,"#c6aff2"),n(s,l-54,h-54,10,"#f7a9bf"),i.needsUpdate=!0};return $i(()=>{o(),document.fonts?.load("112px 'Cherry Bomb One'",a().title).then(o,()=>{})}),{material:Kx(i),paint:o}}function np({w:e,h:t},a){let{material:r,paint:i}=ip({w:e,h:t},a);return{board:new tt().add(op(e,t),...sp(e,t,r)),paint:i}}var op=(e,t,a=()=>{})=>{let r=new Lt(rp);return r.add("frame",N(e+.12,.07,.085,0,t/2,0),N(e+.12,.07,.085,0,-t/2,0),N(.07,t,.085,-e/2-.025,0,0),N(.07,t,.085,e/2+.025,0,0)),a(r),r.build()},sp=(e,t,a)=>[0,1].map(r=>{let i=new We(new _r(e,t).translate(0,0,.025).rotateY(r*Math.PI),a);return i.castShadow=!r,i.receiveShadow=!0,i}),lp=null;function DM(e,t,a,r){lp??=ip(ap,()=>mt.boards.house).material;let i=new tt;i.position.set(e,t,a),i.rotation.y=r;let{w:n,h:o,y:s}=ap,l=-n/2-.16,h=s+o/2+.2,c=new Lt(rp);c.add("post",oe(.055,.07,h+.45,l,(h+.2)/2,0,9),N(n+.5,.075,.09,l+(n+.5)/2-.1,h,0)),c.add("post",j(new ct(.42,.055,.06).rotateZ(Math.PI/4).translate(l+.17,h-.17,0))),c.add("brass",j(new wt(.085,12,9).translate(l,h+.26,0))),i.add(c.build());let d=new tt;d.position.y=h;let u=s-h,f=new tt().add(op(n,o,m=>[-1,1].forEach(x=>m.add("rope",oe(.013,.013,.2,x*n*.36,o/2+.09,0,6)))),...sp(n,o,lp));return f.position.y=u,d.add(f),i.add(d),i.userData.update=m=>d.rotation.x=Math.sin(m*1.3+e)*.045+Math.sin(m*.47)*.03,i}var IM={...Zh,stone:["#cfc3b2","#8f8793"],stoneB:["#bfb3a6","#857d8b"],edge:["#fff6e4","#c9bcc4"],paveA:["#e5d5ba","#a3949a"],paveB:["#dccaae","#9b8c94"],paveC:["#ecdfc8","#aa9ca1"],post:["#fbf1e0","#c3b6c4"],trim:["#7fb0a8","#547a83"],beam:["#a5785a","#6d4f58"],tileA:["#9fc0b2","#67868c"],tileB:["#94b6a9","#5f7e86"],tileC:["#abcabc","#708f93"],leaf:["#86b862","#4c8262"]},zM={y:St+2.5,back:-1.6,front:.55,x0:-3.4,x1:3.6};function UM(e,t){for(let o=-ea;o<ea-.05;){let s=Math.min(.5+t()*.4,ea-o);for(let l of[zt+.06,Ta-.06])for(let[h,c]of[[.02,.42],[.46,.4]])e.add(t()<.5?"stone":"stoneB",N(s-.025,c,.14,o+s/2+(h>.3?.12:0),h+c/2-.15,l));o+=s}e.add("stoneB",N(ea*2-.1,St+.15,Ta-zt-.2,0,(St-.15)/2-.04,0));let[a,r]=[5,22],[i,n]=[(Ta-zt-.3)/a,ea*2/r];for(let o=0;o<a;o++)for(let s=0;s<r;s++)e.add(["paveA","paveB","paveC"][Math.floor(t()*3)],N(n-.015,.06,i-.015,-ea+(s+.5)*n,St-.03,zt+(o+.5)*i));e.add("edge",N(ea*2+.04,.09,.3,0,St-.045,Ta-.13));for(let o of[-1,1])for(let s=0;s<2;s++){let l=St*(2-s)/3;e.add(s%2?"stone":"stoneB",N(ll,l+.2,Ta-zt,o*(ea+(s+.5)*ll),l/2-.1,0))}e.add("post",N(ea*2,.07,.09,0,St+.92,zt+.05),N(ea*2,.05,.05,0,St+.2,zt+.05));for(let o=0;o<=58;o++)e.add("post",N(o%6?.04:.085,o%6?.76:1,o%6?.04:.085,-ea+o/58*ea*2,St+(o%6?.55:.5),zt+.05))}function NM(e,t){let{y:a,back:r,front:i,x0:n,x1:o}=zM;for(let u of Ix)e.add("post",oe(.07,.085,a-St,u,(a+St)/2,zt+.35,10),oe(.12,.13,.12,u,St+.06,zt+.35,10)),e.add("post",j(new ct(.07,.07,1.25).rotateX(.62).translate(u,a-.42,zt+.85))),e.add("trim",j(new Zt(.17,.02,6,18).rotateY(Math.PI/2).translate(u,a-.52,zt+.62)));let s=.16,l=(u,f)=>j(u.rotateX(-.16).translate((n+o)/2,a+.12+(f-r)*Math.tan(s),f)),h=i-r;e.add("beam",l(new ct(o-n-.1,.06,h),(r+i)/2));let[c,d]=[6,24];for(let u=0;u<c;u++)for(let f=0;f<d;f++){let m=new ct((o-n)/d-.015,.05,h/c+.05).translate(-(o-n)/2+(f+.5)*((o-n)/d),.07,0);e.add(["tileA","tileB","tileC"][Math.floor(t()*3)],l(m,r+(u+.5)*(h/c)))}for(let u=0;u<34;u++){let f=(o-n)/34,m=n+(u+.5)*f,x=a+.12+h*Math.tan(s);e.add(u%2?"post":"trim",Aa([[m-f/2+.005,x+.04],[m+f/2-.005,x+.04],[m+f/2-.005,x-.14],[m,x-.22],[m-f/2+.005,x-.14]],i-.02,i+.02))}}function FM(e){for(let t of["bench","bench2"]){let[a,r,i,n,o]=hl[t],[s,l]=[(a+i)/2,i-a];for(let h=0;h<3;h++)e.add(h%2?"wood":"woodPale",N(l,.045,.13,s,St+o-.04,r+.12+h*.155));for(let h=0;h<2;h++)e.add("wood",j(new ct(l,.12,.04).rotateX(-.2).translate(s,St+o+.18+h*.17,r+.02-h*.03)));for(let h of[-1,1])e.add("trim",N(.06,o,.42,s+h*(l/2-.16),St+o/2-.05,(r+n)/2),N(.05,.5,.05,s+h*(l/2-.16),St+o+.2,r+0))}{let[t,a]=hl.trunks,r=(i,n,o,s,l,h,c)=>{e.add(c,N(s,l,h,i,n+l/2,o));for(let d of[-1,1])e.add("woodPale",N(.05,l+.012,h+.012,i+d*s*.28,n+l/2,o));e.add("copper",N(.09,.06,.02,i,n+l*.62,o+h/2+.01))};r(t+.5,St,a+.3,.95,.42,.5,"wood"),r(t+.42,St+.42,a+.3,.62,.26,.4,"mint"),r(t+.95,St,a+.42,.3,.5,.36,"rose"),e.add("butter",yi(.1,.5,t+.42,St+.78,a+.3,"x",12))}for(let t of["tub","tub2"]){let[a,r,i,n]=hl[t],[o,s]=[(a+i)/2,(r+n)/2];e.add("wood",oe(.29,.24,.36,o,St+.18,s,14)),e.add("iron",oe(.293,.283,.04,o,St+.27,s,14));for(let l=0;l<15;l++){let h=l*2.4,c=.06+l%4*.065;e.add(["leaf","rose","leaf","white","lilac"][l%5],_e(.09,o+Math.cos(h)*c,St+.44+(.26-c)*.5,s+Math.sin(h)*c,1,.9,1,7))}}for(let t of[-1,1]){let a=t*(ea-.35);e.add("trim",oe(.035,.05,2.3,a,St+1.15,zt+.35,9),oe(.1,.12,.12,a,St+.06,zt+.35,10)),e.add("light",N(.17,.22,.17,a,St+2.42,zt+.35)),e.add("trim",oe(.02,.17,.13,a,St+2.6,zt+.35,4),N(.2,.03,.2,a,St+2.3,zt+.35))}}function OM(e){let t=Pt(91),a=new Lt(IM,{material:Zo()});UM(a,t),NM(a,t),FM(a);let r=new tt().add(a.build({receive:!0}));r.position.set(e.x,e.y,e.z),r.rotation.y=e.rotation;let i=mt.boards.station.line,n=np({w:2.3,h:.76},()=>({title:mt.boards.station.title,line:i}));return n.board.position.set(1.5,St+1.75,zt+.5),r.add(n.board),r.userData.update=(o,{train:s,hero:l})=>{if(!s||Math.hypot(l.x-e.x,l.z-e.z)>45)return;let{station:h}=mt.boards,c=s.due>0?h.due(s.due):s.leaves>0?h.here:h.line;c!==i&&(i=c,n.paint())},r}function Yn(e,t,a=7,r=9){let i=new Cn(e),n=[],o=[],s=[],l=new D,h=new D,c=new D(1,0,.3).normalize(),d=new D,u=new D;for(let m=0;m<=r;m++){let x=m/r;i.getPoint(x,l),i.getTangent(x,h),d.crossVectors(h,c).normalize(),u.crossVectors(d,h).normalize();let v=x*(t.length-1),p=Math.min(t.length-2,Math.floor(v)),y=t[p]+(t[p+1]-t[p])*(v-p);for(let g=0;g<a;g++){let _=g/a*Math.PI*2,S=Math.cos(_),b=Math.sin(_),T=u.x*S+d.x*b,A=u.y*S+d.y*b,w=u.z*S+d.z*b;n.push(l.x+T*y,l.y+A*y,l.z+w*y),o.push(T,A,w)}}for(let m=0;m<r;m++)for(let x=0;x<a;x++){let v=m*a+x,p=m*a+(x+1)%a,y=v+a,g=p+a;s.push(v,p,y,p,g,y)}let f=new He;return f.setAttribute("position",new Te(n,3)),f.setAttribute("normal",new Te(o,3)),f.setIndex(s),f}function kM(e,{x:t,z:a,scale:r=1,species:i,lowDetail:n=!1}){let o=e.rng,s=je(t,a),l=(4.6+o()*1.5)*r,h=(o()-.5)*1.6*r,c=(o()-.5)*1.6*r,d=(p,y,g)=>new D(p,y,g),u=d(t+h,s+l,a+c);e.addWood(t,a,Yn([d(t,s-.4,a),d(t+h*.2,s+l*.34,a+c*.2),d(t+h*.65,s+l*.7,a+c*.65),u],[.46*r,.3*r,.24*r,.17*r],n?5:8,n?4:9));let f=d(u.x,u.y+.9*r,u.z),m={lowDetail:n};e.addBlob(f.x,f.y+.7*r,f.z,2.3*r,f,i,m);let x=n?3:5+Math.floor(o()*2),v=o()*6.28;for(let p=0;p<x;p++){let y=v+p/x*Math.PI*2+(o()-.5)*.5,g=(1.9+o()*.6)*r,_=f.x+Math.cos(y)*g,S=f.y+(o()-.62)*1.3*r,b=f.z+Math.sin(y)*g;if(e.addBlob(_,S,b,(1.45+o()*.6)*r,f,i,m),!n&&p<2){let T=d(t+h*.5,s+l*.6,a+c*.5);e.addWood(t,a,Yn([T,d((T.x+_)/2,(T.y+S)/2-.2*r,(T.z+b)/2),d(_,S,b)],[.15*r,.11*r,.07*r],5,4))}}n||e.addBlob(f.x+(o()-.5)*r,f.y+2*r,f.z+(o()-.5)*r,1.4*r,f,i,m),e.stems.push({x:t,z:a,r:.6*r})}function BM(e,{x:t,z:a,scale:r=1,species:i}){let n=e.rng,o=je(t,a),s=(9+n()*4)*r,l=(c,d,u)=>new D(c,d,u);e.addWood(t,a,Yn([l(t,o-.3,a),l(t,o+s*.5,a),l(t,o+s*.9,a)],[.3*r,.2*r,.08*r],5,3));let h=l(t,o+s*.5,a);for(let c=0;c<4;c++){let d=c/3,u=(2.3-1.5*d)*r,f=o+s*(.3+.62*d);e.addBlob(t,f,a,u,h,i,{lowDetail:!0,density:.9,cardSize:u*1.5})}e.stems.push({x:t,z:a,r:.4*r})}function VM(e,{x:t,z:a,scale:r=1,species:i="bush",blooms:n=null}){let o=e.rng,s=je(t,a),l=2+Math.floor(o()*3),h=new D(t,s+.2*r,a);for(let c=0;c<l;c++){let d=o()*6.28,u=(c?.35+o()*.4:0)*r,f=(.55+o()*.3)*r,m=t+Math.cos(d)*u,x=a+Math.sin(d)*u,v=s+f*.55;if(e.addBlob(m,v,x,f,h,i,{lowDetail:!0,density:1.5,cardSize:f*1.35,bottom:-.2}),n){let p=12+Math.floor(o()*5);for(let y=0;y<p;y++){let g=o()*6.28,_=.1+Math.sqrt(o())*.95,S=Math.sqrt(1-_*_*.8),b=Math.cos(g)*_,T=Math.sin(g)*_;e.addCard(m+b*f*1.02,v+S*f*.98,x+T*f*1.02,b*.5,.7+S*.3,T*.5,(.42+o()*.2)*r,n[o()<.65?0:1])}}}}function GM(e,{x:t,z:a,scale:r=1,species:i,lowDetail:n=!1}){let o=e.rng,s=je(t,a),l=(10.5+o()*3)*r,[h,c]=[(o()-.5)*.7*r,(o()-.5)*.7*r],d=m=>new D(t+h*m,s+l*m,a+c*m);e.addWood(t,a,Yn([d(-.03),d(.3),d(.85)],[.3*r,.2*r,.06*r],n?5:7,4));let u=d(.55),f=n?5:7;for(let m=0;m<f;m++){let x=m/(f-1),v=(.75+.62*Math.sin(Math.PI*(.16+x*.74)))*r,p=d(.2+.74*x);e.addBlob(p.x+(o()-.5)*.4*r,p.y,p.z+(o()-.5)*.4*r,v,u,i,{lowDetail:!0,density:n?1:1.7,cardSize:v*1.15})}e.stems.push({x:t,z:a,r:.45*r})}function HM(e,{x:t,z:a,scale:r=1,species:i}){let n=e.rng,o=je(t,a),s=(3.9+n()*.7)*r,[l,h]=[(n()-.5)*1.8*r,(n()-.5)*1.8*r],c=(f,m,x)=>new D(f,m,x);e.addWood(t,a,Yn([c(t,o-.4,a),c(t+l*.1,o+s*.4,a+h*.1),c(t+l,o+s,a+h)],[.5*r,.34*r,.2*r],8,8));let d=c(t+l,o+s+.5*r,a+h);e.addBlob(d.x,d.y+.5*r,d.z,1.9*r,d,i);let u=n()*6.28;for(let f=0;f<8;f++){let m=u+f/8*Math.PI*2+(n()-.5)*.4,x=(1.8+n()*.7)*r,[v,p,y]=[d.x+Math.cos(m)*x,d.y+(n()-.1)*.7*r,d.z+Math.sin(m)*x];e.addBlob(v,p,y,(.95+n()*.3)*r,d,i,{lowDetail:!0,density:1.4});for(let g=0;g<5;g++){let _=m+(n()-.5)*.95,S=x+(.35+n()*.75)*r,b=(2+n()*1.7)*r;for(let T=0;T<6;T++){let A=T/5,w=(.95-.42*A)*r;e.addCard(d.x+Math.cos(_)*(S+.25*A*r),Math.max(o+.35,p+.2*r-b*A),d.z+Math.sin(_)*(S+.25*A*r),Math.cos(_)*.8,.55-.7*A,Math.sin(_)*.8,w,i)}}}e.stems.push({x:t,z:a,r:.65*r})}function WM(e,{x:t,z:a,scale:r=1,species:i}){let n=e.rng,o=je(t,a),s=15+Math.floor(n()*6);new D(t,o+5*r,a);for(let l=0;l<s;l++){let h=l*2.4+n(),c=+Math.sqrt(l/s)*r,d=(6.4+n()*2.8)*r,u=(.9+n()*1.6)*r*(.4+c),f=m=>new D(t+Math.cos(h)*(c+u*m*m),o-.2+d*m*(1-.08*m),a+Math.sin(h)*(c+u*m*m));e.addWood(t,a,Yn([f(0),f(.35),f(.7),f(1)],[.075*r,.07*r,.05*r,.015*r],5,7),"green");for(let m=0;m<9;m++){let x=.38+m/8*.64,v=f(x),p=h+(n()-.5)*2.6,y=(.25+n()*.5)*r;e.addCard(v.x+Math.cos(p)*y,v.y-.1*r,v.z+Math.sin(p)*y,Math.cos(p)*.6,.35+x*.4,Math.sin(p)*.6,(.95+n()*.5)*r,i)}}e.stems.push({x:t,z:a,r:1.25*r})}var hp={broadleaf:kM,conifer:BM,bush:VM,poplar:GM,willow:HM,bamboo:WM},XM={...Zh,lining:["#fff1d8","#cdbdb8"],liningMill:["#f6e6cc","#bfaeb0"],beam:["#b07f5a","#735256"],plankA:["#dfb88a","#9c7672"],plankB:["#d5ab7c","#936d6b"],sky:["#dcf0fb","#dcf0fb",{glow:!0}],grey:["#c9c2ba","#8d8792"],greyDark:["#aaa39f","#777180"],linen:["#f3e4c6","#b7a39c"],flour:["#fffdf6","#d8cfd4"],crust:["#dc9f5c","#9c6653"],crustDark:["#c98645","#8c5848"],wheat:["#efcb78","#b48f62"]},Qi=e=>new Lt(XM,{material:Zo(e)}),en=e=>e.build({receive:!0}),tn=Ge-Tt;function $n(e,t,a,r,i="lining"){e(i,N(a-t,r-fe-.82,.08,(t+a)/2,(r+fe+.78)/2,.04));let n=Math.max(1,Math.round((a-t)/.24)),o=(a-t)/n;for(let s=0;s<n;s++)e(s%2?"plankA":"plankB",N(o-.012,.8,.1,t+(s+.5)*o,fe+.4,.05));e("beam",N(a-t,.07,.15,(t+a)/2,fe+.83,.07))}function ec(e,t,a,r,i){e("sky",N(r,i,.03,t,a,.1));for(let n of[-1,1])e("white",N(.09,i+.16,.1,t+n*(r/2+.03),a,.12),N(r+.1,.09,.1,t,a+n*(i/2+.03),.12));e("white",N(.04,i,.05,t,a,.13),N(r,.04,.05,t,a+i*.1,.13)),e("beam",N(r+.36,.06,.26,t,a-i/2-.09,.16))}var Fl=(e,t,a,r,i=0,n=1)=>{e.add("crust",j(new wt(.11,12,8).scale(1.5*n,.75,.95).rotateY(i).translate(t,a+.07,r)));for(let o of[-1,0,1])e.add("flour",j(new ct(.018,.012,.13).rotateY(.5).translate(o*.075*n,.085-Math.abs(o)*.008,0).rotateY(i).translate(t,a+.07,r)))},Ol=(e,t,a,r,i=1,n=0)=>{let o=s=>j(s.rotateZ(n).scale(i,i,i).translate(t,a,r));e.add("linen",o(new wt(.28,14,10).scale(1,1.15,.9).translate(0,.29,0)),o(new De(.12,.07,.12,10).translate(0,.66,0))),e.add("crustDark",o(new Zt(.075,.018,6,14).rotateX(Math.PI/2).translate(0,.6,0)))};function jM(e){let[t,a,r,i]=wr.oven,[n,o,s,l]=sa([t,a,r,i]),h=fe+.78;e.add("brick",N(s,.72,l,n,fe+.36,o)),e.add("grey",N(s+.1,.08,l+.12,n,h,o)),e.add("lining",j(new wt(.78,26,12,0,Math.PI*2,0,Math.PI/2).scale(1.04,1.05,.9).translate(n,h+.03,o-.02))),e.add("brick",N(.62,vt-h-.5,.62,n+.05,(vt+h+.5)/2,o-.12));let c=i-.06;for(let u=0;u<=8;u++){let f=u/8*Math.PI;e.add(u%2?"brick":"crustDark",j(new ct(.14,.15,.22).translate(.4,0,0).rotateZ(f).translate(n,h+.12,c-.08)))}let d=new yr;d.moveTo(-.34,0),d.lineTo(.34,0),d.lineTo(.34,.08),d.absarc(0,.08,.34,0,Math.PI,!1),e.add("iron",j(new Ui(d,{depth:.1,bevelEnabled:!1}).translate(n,h+.04,c-.12))),e.add("ember",N(.5,.05,.05,n,h+.09,c));for(let[u,f]of[[-.14,.75],[.02,1.05],[.16,.8]])e.add("fire",j(new Ii(.075*f,.28*f,7).translate(n+u,h+.1+.14*f,c+.01)));e.add("iron",N(.8,.42,.04,n,fe+.3,i+.005));for(let[u,f]of[[-.24,0],[0,0],[.24,0],[-.12,.15],[.12,.15]])e.add("woodDark",yi(.075,.12,n+u,fe+.2+f,i+.03,"z",9));e.add("wood",j(new De(.018,.018,1.7,6).rotateX(-.12).translate(t-.12,fe+.85,a+.35)),j(new ct(.28,.36,.03).rotateX(-.12).translate(t-.12,fe+1.78,a+.24)))}function qM(e){let t=Pt(21);Qh(e,fe,[[dt+.1,-Ge+.1,ut-.1,Ge-.1]],t),jM(e);{let[a,r,i,n]=sa(wr.table),o=fe+wr.table[4];for(let s=0;s<4;s++)e.add(s%2?"woodPale":"plankA",N(i,.07,n/4-.01,a,o-.035,r-n/2+(s+.5)*(n/4)));for(let[s,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add("wood",N(.1,.7,.1,a+s*(i/2-.12),fe+.35,r+l*(n/2-.1)));e.add("wood",N(i-.3,.07,.07,a,fe+.2,r)),e.add("flour",j(new De(.34,.34,.008,20).scale(1.2,1,.8).translate(a+.05,o+.005,r+.04)),j(new wt(.16,14,8).scale(1.25,.6,1).translate(a+.02,o+.07,r))),e.add("plankB",yi(.04,.42,a+.4,o+.05,r+.2,"x",12),yi(.018,.62,a+.4,o+.05,r+.2,"x",8)),e.add("blue",oe(.17,.11,.14,a+.72,o+.07,r-.14,18)),e.add("flour",oe(.15,.15,.02,a+.72,o+.14,r-.14,18)),Fl(e,a-.84,o,r+.08,.4),Fl(e,a-.62,o,r-.2,-.3),Fl(e,a-.52,o,r+.2,.9,.8);for(let s=0;s<9;s++)e.add("wheat",j(new De(.008,.005,.44,4).rotateZ(Math.PI/2+(s-4)*.03).translate(a-.05+s%3*.01,o+.02+s%2*.012,r-.3+s*.008)));as(e,wr.stoolA,fe,"mint"),as(e,wr.stoolB,fe,"butter")}{let[a,r,i,n]=sa(wr.shelves);e.add("wood",N(i,.7,n,a,fe+.35,r));for(let o of[-1,1])e.add("plankA",N(i/2-.08,.52,.03,a+o*i*.24,fe+.36,r+n/2+.01)),e.add("copper",_e(.024,a+o*.07,fe+.42,r+n/2+.04));for(let o of[.72,1.16,1.6])e.add("woodPale",N(i+.04,.05,n-.02,a,fe+o,r));for(let o of[-1,1])e.add("wood",N(.06,1.05,n-.04,a+o*(i/2-.03),fe+1.2,r));for(let o=0;o<4;o++)Fl(e,a-.5+o*.33,fe+.745,r+.02,1.2+o*.2,.85);for(let[o,s]of["rose","butter","mint","blue","lilac"].entries())e.add(s,oe(.075,.075,.19,a-.54+o*.27,fe+1.28,r,12)),e.add("white",oe(.065,.08,.035,a-.54+o*.27,fe+1.39,r,12));Ul(e,a+.4,fe+1.62,r,.5),e.add("copper",oe(.14,.1,.2,a-.3,fe+1.73,r,16))}{let[a,r,i,n]=sa(wr.seat);e.add("wood",N(i,.36,n,a,fe+.18,r));for(let h of[-1,0,1])e.add("plankA",N(i/3-.08,.24,.03,a+h*i/3,fe+.18,r-n/2-.01));e.add("mint",Ha(i,.16,n,a,fe+.42,r)),e.add("rose",Ha(.36,.32,.13,a-i/2+.26,fe+.64,r+.14));let[o,s,l]=[a+.42,fe+.5,r-.02];e.add("crust",j(new wt(.2,18,12).scale(1.3,.72,.95).translate(o,s+.12,l)),_e(.115,o-.2,s+.15,l-.1,1.08,.92,1,14)),e.add("flour",_e(.05,o-.28,s+.12,l-.15,1,.7,1,9));for(let h of[-1,1])e.add("crust",j(new Ii(.042,.08,5).translate(o-.2+h*.06,s+.27,l-.1+h*.02)));e.add("crustDark",j(new Zt(.2,.036,8,18,2.6).rotateX(Math.PI/2).rotateY(.5).translate(o+.03,s+.05,l)));for(let h of[-.06,.04,.13])e.add("crustDark",j(new Zt(.15,.014,5,12,1.5).rotateZ(.85).rotateY(Math.PI/2).translate(o+h,s+.1,l)))}{let[a,r]=sa(wr.sacks);Ol(e,a-.14,fe,r+.12,1.05),Ol(e,a+.26,fe,r+.16,.85,-.1),Ol(e,a+.06,fe,r-.22,.8,.12)}{let[a,r,i]=sa(wr.baskets);e.add("plankB",j(new De(i*.42,i*.34,.5,18,1,!0).translate(a,fe+.25,r)),oe(i*.35,i*.34,.04,a,fe+.03,r,18));for(let n of[.12,.3,.48])e.add("woodPale",j(new Zt(i*(.35+n*.15),.022,6,24).rotateX(Math.PI/2).translate(a,fe+n,r)));for(let n=0;n<7;n++){let o=n*2.4,s=.07+n%3*.06;e.add(n%2?"crust":"crustDark",j(new Ed(.048,.56,4,9).rotateX(Math.sin(o)*.2).rotateZ(-Math.cos(o)*.2).translate(a+Math.cos(o)*s,fe+.55,r+Math.sin(o)*s)))}}Kh(e,3.5,.85,2.6,1.5,fe,["mint","white","butter"]),e.add("plankB",N(.95,.02,.5,Ye.at,fe+.012,Ge-.55))}var ya=Bt.x;function YM(e){for(let l=0;l<18;l++){let h=-2.4+(l+.5)*.26666666666666666,c=Math.min(Math.sqrt(2.62**2-h*h),2.5),[d,u]=[ya-c,Math.min(ya+c,dt+.1)];e.add(["floorA","floorB","floorC"][l*2%3],N(u-d,.05,4.8/18-.012,(d+u)/2,fe-.025,h))}e.add("floorB",oe(2.7,2.7,.05,ya,fe-.08,0,32),N(1.2,.05,4.9,dt-.45,fe-.08,0));let{r:t}=cl.stones;for(let l=0;l<20;l++){let h=l/20*Math.PI*2;e.add(l%2?"plankA":"plankB",j(new ct(t*Math.PI*2/20-.012,.62,.07).translate(0,0,t-.035).rotateY(h).translate(ya,fe+.31,0)))}for(let l of[.12,.5])e.add("iron",j(new De(t+.012,t+.012,.05,30,1,!0).translate(ya,fe+l,0)));e.add("grey",oe(t-.1,t-.1,.1,ya,fe+.55,0,30));for(let[l,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add("beam",N(.07,1.2,.07,ya+l*.55,fe+1.15,h*.55+.02));for(let l of[-1,1])e.add("beam",N(1.2,.07,.07,ya,fe+1.5,l*.55),N(.07,.07,1.2,ya+l*.55,fe+1.5,0));e.add("plankA",j(new De(.52,.16,.5,4,1,!0).rotateY(Math.PI/4).translate(ya,fe+1.62,0))),e.add("wheat",j(new De(.44,.42,.04,4).rotateY(Math.PI/4).translate(ya,fe+1.76,0)));let{x:a,z:r,r:i}=cl.bin,[n,o]=[(ya+a)/2-.1,(0+r)/2+.16];e.add("beam",j(new ct(.26,.05,.95).rotateX(.32).rotateY(Math.atan2(a-ya,r)).translate(n-.1,fe+.58,o+.12))),e.add("flour",j(new ct(.17,.03,.9).rotateX(.32).rotateY(Math.atan2(a-ya,r)).translate(n-.1,fe+.615,o+.12))),e.add("plankB",j(new De(i,i*.88,.48,16,1,!0).translate(a,fe+.24,r))),e.add("iron",j(new De(i*.97,i*.95,.045,18,1,!0).scale(1.02,1,1.02).translate(a,fe+.36,r))),e.add("flour",j(new wt(i*.93,16,8,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1).translate(a,fe+.4,r)));for(let[l,h,c]of[[-.75,.15,.5],[.35,.42,.3]])e.add("flour",j(new De(c,c,.008,18).scale(1.2,1,.8).translate(a+l*.4,fe+.006,r-.35+h)));let s=cl.flour;for(let[l,h,c,d,u]of[[-.2,.22,0,1.05,.06],[.16,-.28,0,1,-.08],[-.02,-.02,.5,.85,.3]])Ol(e,s.x+l,fe+c,s.z+h,d,u)}function $M(e){let t=Qi(e);t.add("grey",oe(.8,.8,.2,0,fe+.71,0,34)),t.add("greyDark",oe(.2,.2,.03,0,fe+.82,0,18));for(let i=0;i<10;i++)t.add("greyDark",j(new ct(.48,.012,.035).translate(.5,fe+.815,0).rotateY(i/10*Math.PI*2)));t.add("beam",oe(.075,.075,Ba-fe-.85,0,(Ba+fe+.75)/2,0,8));let a=Ba-.42;t.add("wood",j(new Zt(.72,.07,8,34).rotateX(Math.PI/2).scale(1,1.3,1).translate(0,a,0)));for(let i=0;i<4;i++)t.add("wood",j(new ct(1.4,.08,.1).rotateY(i/4*Math.PI).translate(0,a,0)));for(let i=0;i<22;i++)t.add("woodPale",j(new ct(.13,.1,.075).translate(.84,a,0).rotateY(i/22*Math.PI*2)));let r=en(t);return r.position.x=ya,r}var ZM=Math.PI/4,kl=e=>t=>{let a=Qi(t);for(let r of e){let i=(r+.5)*ZM+Math.PI,n=(l,...h)=>a.add(l,...h.map(c=>j(c.translate(0,0,-2.52).rotateY(i).translate(ya,0,0)))),[o,s]=[r===0?-1.45:-1.04,r===3?1.45:1.04];$n(n,o,s,Ba,"liningMill"),(r===4||r===6)&&ec(n,0,fe+1.6,.62,.8),n("beam",N(s-o,.1,.16,(o+s)/2,Ba-.065,.06))}return en(a)};function KM(e){let t=Qi(e),a=(s,...l)=>t.add(s,...l.map(h=>j(h.rotateY(Math.PI).translate(0,0,tn)))),[r,i]=[Ye.at-Ye.w/2-.14,Ye.at+Ye.w/2+.14];$n(a,-r,-(dt+Tt),vt),$n(a,-(ut-Tt),-i,vt);let n=Ye.sill+Ye.h+.08;a("lining",N(i-r,vt-n,.08,-(r+i)/2,(vt+n)/2,.04));for(let s of[r,i])a("beam",N(.12,n-fe,.16,-s,(n+fe)/2,.06));a("beam",N(i-r+.12,.13,.16,-(r+i)/2,n,.06),N(ut-dt-Tt*2,.12,.16,-(dt+ut)/2,vt-.075,.06));let o=(s,l,h)=>new De(s,s,l,30).rotateX(Math.PI/2).translate(-cr.at,cr.y,h);a("beam",o(cr.r+.13,.12,.08)),a("sky",o(cr.r,.1,.11)),a("white",N(cr.r*2,.05,.05,-cr.at,cr.y,.17),N(.05,cr.r*2,.05,-cr.at,cr.y,.17)),a("wood",N(.7,.08,.05,-6.2,fe+1.55,.1));for(let[s,l]of[[-6.42,"mint"],[-6,"rose"]])a(l,new De(.09,.2,.62,10).scale(1,1,.45).translate(s,fe+1.2,.17));return en(t)}function JM(e){let t=Qi(e),a=(r,...i)=>t.add(r,...i.map(n=>j(n.translate(0,0,-tn))));$n(a,dt+Tt,ut-Tt,vt),a("beam",N(ut-dt-Tt*2,.12,.16,(dt+ut)/2,vt-.075,.06)),ec(a,3,fe+1.5,1.1,.95),a("iron",yi(.014,.9,4.45,fe+1.75,.16,"x",6));for(let[r,i]of[[4.15,.13],[4.45,.105],[4.74,.085]])a("copper",new De(i,i,.05,18).rotateX(Math.PI/2).translate(r,fe+1.45,.15)),a("iron",N(.02,.22,.02,r,fe+1.65,.15));return en(t)}function QM(e){let t=Qi(e),a=(r,...i)=>t.add(r,...i.map(n=>j(n.rotateY(-Math.PI/2).translate(ut-Tt,0,0))));return $n(a,-tn,tn,vt),a("beam",N(tn*2,.12,.16,0,vt-.075,.06)),ec(a,.2,fe+1.42,1,1.05),en(t)}function ew(e){let t=Qi(e),a=dt+Tt/2,r=fe+Va.h;for(let i of[-1,1]){let n=(s,...l)=>t.add(s,...l.map(h=>j(h.rotateY(i*Math.PI/2).translate(a+i*.02,0,0)))),o=i>0?"lining":"liningMill";for(let s of[-1,1]){let[l,h]=s<0?[-tn,-Va.w/2]:[Va.w/2,tn];$n(n,l,h,vt,o)}n(o,N(Va.w,vt-r,.08,0,(vt+r)/2,.04))}for(let i of[-1,1])t.add("beam",N(.32,Va.h,.12,a,fe+Va.h/2,i*(Va.w/2-.02)),Aa([[0,0],[.4,0],[0,.4]],-.06,.06).rotateY(i>0?Math.PI/2:-Math.PI/2).rotateX(Math.PI).translate(a,r,i*(Va.w/2-.06)));t.add("beam",N(.34,.16,Va.w+.2,a,r+.06,0)),t.add("wheat",j(new Zt(.19,.05,7,20).rotateY(Math.PI/2).translate(a+.2,r+.34,0)));for(let i=0;i<5;i++)t.add(["rose","butter","white"][i%3],_e(.045,a+.25,r+.34+Math.sin(i*1.26)*.19,Math.cos(i*1.26)*.19,1,1,1,7));return en(t)}function tw(){let e=null;return{floor(t){let a=Qi(t);qM(a),YM(a);let[r,i]=[Ye.at-Ye.w/2,Ye.at+Ye.w/2];for(let[n,o]of[[dt,r],[i,ut]])a.add("beam",N(o-n,.16,Tt,(n+o)/2,fe+.08,Ge-Tt/2));a.add("beam",N(ut-dt,.16,Tt,(dt+ut)/2,fe+.08,-Ge+Tt/2),N(Tt,.16,Ge*2,ut-Tt/2,fe+.08,0));for(let n of[-1,1])a.add("beam",N(Tt,.16,Ge-Va.w/2,dt+Tt/2,fe+.08,n*(Ge+Va.w/2)/2));return e=$M(t),[en(a),e]},tower0:kl([0]),tower3:kl([3]),tower45:kl([4,5]),tower67:kl([6,7]),front:KM,back:JM,end:QM,between:ew,turn:t=>e.rotation.y=t*1.8}}var Bl={y:7.75,z:3.15},aw=.5,tc={wall:La("#fbf1db","y",.5,.035),stone:pe("#c4b8a8"),timber:pe("#93694a"),trim:pe("#fff8ea"),glass:new Qg({color:"#5f97b8",roughness:.2,metalness:.15,emissive:"#2f5d7c",emissiveIntensity:.45}),cap:La("#7398c0","y",.3,.16),thatch:La("#e0bb74","x",.16,.12),ridge:La("#cda35d","x",.16,.14),door:pe("#6fa3a0"),gold:pe("#ffd05e"),bloom:pe("#f7a592"),bloomB:pe("#fff0c2"),leaf:pe("#79ad55"),clay:pe("#cf8a63")},Vl=(e,t)=>new qt(Object.fromEntries(Object.entries(e).map(([a,r])=>[a,Wu(r,t)]))),rw=(e,t)=>j(new js(e.map(([a,r])=>new le(a,r)),t)),ac=(e,t,a=new yr)=>(a.moveTo(-e/2,0),a.lineTo(e/2,0),a.lineTo(e/2,t-e/2),a.absarc(0,t-e/2,e/2,0,Math.PI,!1),a),rc=(e,t,a,r)=>j(new Ui(ac(e,t),{depth:a,bevelEnabled:!1,curveSegments:14}).translate(0,0,r)),iw=(e,t,a,r,i)=>{let n=ac(e,t);return n.holes.push(ac(a.w,a.h,new Ao)),j(new Ui(n,{depth:r,bevelEnabled:!1,curveSegments:14}).translate(0,0,i))},an=Math.PI/4,cp=[[0],[3],[4,5],[6,7]],{x:Ra,tall:la}=Bt,rs=(e,t,a,r,i)=>j(new De(t,a,i-r,1,1,!0,e*an,an).translate(Ra,(r+i)/2,0)),nw=e=>{let[t,a]=[e.getAttribute("position"),e.getAttribute("normal")];for(let r=0;r<t.count;r+=3)for(let i of[t,a]){let n=[i.getX(r),i.getY(r),i.getZ(r)];i.setXYZ(r,i.getX(r+1),i.getY(r+1),i.getZ(r+1)),i.setXYZ(r+1,...n)}for(let r=0;r<a.count;r++)a.setXYZ(r,-a.getX(r),-a.getY(r),-a.getZ(r));return e},ic=(e,t,a,r)=>j(new Id(t,a,1,1,e*an-Math.PI/2,an).rotateX(-Math.PI/2).translate(Ra,r,0));function dp(e,t,a){let[r,i]=[Math.sin(e*an),Math.cos(e*an)],[n,o]=[new D(r*xa(t),t,i*xa(t)),new D(r*xa(a),a,i*xa(a))],s=new De(.07,.07,n.distanceTo(o),5);return s.applyQuaternion(new ta().setFromUnitVectors(new D(0,1,0),o.clone().sub(n).normalize())),j(s.translate(Ra+(n.x+o.x)/2,(t+a)/2,(n.z+o.z)/2))}var Jr=[-.225,1.125],Zn=e=>Bt.foot+.22+(xa(1.1)+.1-Bt.foot-.22)*(e-Jr[0])/(Jr[1]-Jr[0]),rn=fe+.16;function ow(e,t){for(let a of t)e.add("stone",rs(a,Zn(Jr[1]),Zn(rn),rn,Jr[1]),ic(a,xa(1.1)-.3,Zn(Jr[1]),Jr[1])),e.add("wall",rs(a,xa(Ba),xa(1.1),1.1,Ba)),e.add("timber",rs(a,xa(1.15)+.09,xa(1.15)+.11,1.05,1.25),ic(a,xa(1.15)-.1,xa(1.15)+.09,1.25)),a!==3&&e.add("timber",dp(a,1.1,Ba))}function sw(e){e.add("wall",j(new De(Bt.top,xa(Ba),la-Ba,8,1,!0).translate(Ra,(la+Ba)/2,0)));for(let r of[4.35,la-.05])e.add("timber",oe(xa(r)+.09,xa(r)+.11,.2,Ra,r,0,8));for(let r=0;r<8;r++)e.add("timber",dp(r,Ba,la));let t=Math.atan2(Bt.foot-Bt.top,la),a=(r,i,n,o)=>{let s=xa(r)*Math.cos(Math.PI/8),l=new it().makeRotationY(i).multiply(new it().makeTranslation(0,r,s)).multiply(new it().makeRotationX(-t)).premultiply(new it().makeTranslation(Ra,0,0)),h=(c,d)=>e.add(c,d.applyMatrix4(l));h("trim",rc(n+.26,o+.16,.12,-.02)),h("glass",rc(n,o,.06,.08)),h("trim",N(.06,o,.05,0,o/2,.15)),h("trim",N(n,.06,.05,0,o*.48,.15)),h("timber",N(n+.42,.11,.3,0,-.05,.1));for(let c=0;c<5;c++)h(c%2?"bloom":"bloomB",_e(.1,(c-2)*(n/4.4),.06,.2,1,.9,1,7))};a(2.15,0,.95,1.45),a(5,0,.75,1.15);for(let r of[-Math.PI/2,Math.PI*.75,Math.PI])a(4.9,r,.75,1.15);a(2.15,-Math.PI/4,.8,1.25),e.add("cap",rw([[0,la+3.35],[.22,la+3.1],[.62,la+2.45],[1.25,la+1.45],[1.95,la+.6],[2.62,la+.1],[2.72,la-.06],[2.5,la-.1],[0,la-.1]].reverse(),26).translate(Ra,0,0)),e.add("timber",oe(.04,.04,1,Ra,la+3.7,0,6)),e.add("gold",_e(.12,Ra,la+3.4,0)),e.add("bloom",Aa([[0,0],[.95,.2],[0,.42]],-.015,.015).rotateY(-.5).translate(Ra,la+3.72,0)),e.add("timber",j(new De(.2,.24,1.6,10).rotateX(Math.PI/2).translate(Ra,Bl.y,Bl.z-.75)))}var nc=(e,t,a,r=14)=>Array.from({length:r+1},(i,n)=>{let o=n/r*2-1;return[o*e,t+(a-t)*(1-Math.abs(o)**2.1)**.82]}),oc=(e,t,a)=>Aa(e,t,a).rotateY(Math.PI/2);function lw(e){let t=[[-Ge,vt],[Ge,vt],...nc(Ge,vt,Oo-.25).reverse().slice(1,-1)];e.add("wall",oc(t,dt,dt+Tt),oc(t,ut-Tt,ut));let a=(r,i,n,o,s,l,h)=>{let c=nc(r,i,n),d=nc(r-o*.75,i,n-o);e.add(h,oc([...c,...d.reverse()],s,l))};a(Ge+.72,vt-.42,Oo+.42,.5,dt-.1,ut+.6,"thatch"),a(Ge*.5,Oo-.34,Oo+.62,.4,dt-.1,ut+.72,"ridge"),e.add("stone",N(.95,3.1,.95,6.1,5.1,-.8),N(1.15,.2,1.15,6.1,6.7,-.8)),e.add("clay",oe(.2,.25,.4,6.1,6.98,-.8,10))}function hw(e){let t=new yr([[dt,fe],[ut,fe],[ut,vt],[dt,vt]].map(c=>new le(...c))),a=new Ao,[r,i,n]=[Ye.at-Ye.w/2-.02,Ye.at+Ye.w/2+.02,Ye.sill+Ye.h-Ye.w/2];a.moveTo(r,fe+.001),a.lineTo(i,fe+.001),a.lineTo(i,n),a.absarc(Ye.at,n,Ye.w/2+.02,0,Math.PI,!1),t.holes.push(a),e.add("wall",j(new Ui(t,{depth:Tt,bevelEnabled:!1,curveSegments:14}).translate(0,0,Ge-Tt)));for(let c of[-.2,1.05,3.75,5.9,6.95])e.add("timber",N(.15,vt-.4,.1,c,(vt+.4)/2,Ge+.03));e.add("timber",N(ut-dt,.16,.1,(dt+ut)/2,vt-.12,Ge+.03),qu([5.95,.5],[6.9,vt-.3],.12,.08,Ge+.03));let{at:o,y:s,r:l}=cr,h=(c,d,u)=>j(new De(c,c,d,26).rotateX(Math.PI/2).translate(o,s,Ge+u));e.add("trim",h(.86,.12,.05)),e.add("glass",h(l,.1,.09)),e.add("trim",N(1.4,.07,.05,o,s,Ge+.17),N(.07,1.4,.05,o,s,Ge+.17)),e.add("timber",N(1.7,.26,.34,o,.74,Ge+.2));for(let c=0;c<9;c++)e.add(["bloom","bloomB","leaf"][c%3],_e(.14,1.72+c*.17,.96+c%2*.06,Ge+.24,1,.9,1,8));e.add("trim",iw(1.5,2.28,{w:Ye.w+.02,h:Ye.h+.01},Tt+.14,Ge-Tt).translate(Ye.at,Ye.sill,0))}function cw(e){let t=Vl(tc,e),a=Ye.w/2;t.add("door",rc(Ye.w-.02,Ye.h-.05,.1,-.05).translate(a,.05,0));for(let r of[-.3,0,.3])for(let i of[-1,1])t.add("timber",N(.03,1.7,.03,a+r,.9,i*.06));for(let r of[-1,1])t.add("glass",j(new De(.2,.2,.05,16).rotateX(Math.PI/2).translate(a,1.52,r*.06))),t.add("gold",_e(.06,a+.4,.95,r*.1));return t.build()}function dw(e){e.add("wall",N(ut-dt,vt-fe,Tt,(dt+ut)/2,(vt+fe)/2,-Ge+Tt/2)),e.add("trim",N(1.25,1.15,.1,3,1.84,-Ge-.03)),e.add("glass",N(1.05,.95,.1,3,1.84,-Ge-.07)),e.add("trim",N(1.05,.06,.06,3,1.84,-Ge-.12),N(.06,.95,.06,3,1.84,-Ge-.12));for(let t of[-1,1])e.add("door",N(.4,1.1,.08,3+t*.82,1.84,-Ge-.06));for(let t of[-.2,1.4,4.6,6.95])e.add("timber",N(.15,vt-.4,.1,t,(vt+.4)/2,-Ge-.03))}function uw(e){e.add("wall",N(Tt,vt-fe,Ge*2,ut-Tt/2,(vt+fe)/2,0)),e.add("trim",N(.1,1.35,1.25,ut+.03,1.75,.2)),e.add("glass",N(.1,1.15,1.05,ut+.07,1.75,.2)),e.add("trim",N(.06,.06,1.05,ut+.12,1.75,.2),N(.06,1.15,.06,ut+.12,1.75,.2));for(let t of[-.62,1.02])e.add("door",N(.08,1.3,.42,ut+.06,1.75,t))}function fw(e){for(let t of[-1,1]){let a=t>0?[[dt-.1,Ye.at-Ye.w/2],[Ye.at+Ye.w/2,ut+.1]]:[[dt-.1,ut+.1]];for(let[r,i]of a)e.add("stone",N(i-r,.5,.3,(r+i)/2,.15,t*(Ge-.05)))}e.add("stone",N(.3,.5,Ge*2,ut-.05,.15,0),N(Ye.w,.42,.3,Ye.at,.11,Ge-.05));for(let t of cp.flat())e.add("stone",rs(t,Zn(rn),Zn(Jr[0]),Jr[0],rn),ic(t,2.4,Zn(rn),rn),nw(rs(t,2.41,2.41,fe-.1,rn)));e.add("stone",oe(.95,1.05,.16,Ye.at,.2,Ge+.55,14),oe(.7,.78,.12,Ye.at,.06,Ge+1.25,14)),e.add("timber",oe(.3,.27,.75,6.35,.5,Ge+.55,12));for(let t of[.3,.7])e.add("trim",oe(.315,.315,.05,6.35,t,Ge+.55,12));e.add("wall",_e(.3,5.95,.4,Ge+.95,1,1.15,.9,10))}function pw(e){let t=Vl({wood:pe("#8b6446"),lath:pe("#b58a62"),cloth:pe("#fffaf0",{side:2}),stripe:pe("#f3b8ad",{side:2}),hub:pe("#6d4c38")},e);for(let a=0;a<4;a++){let r=i=>j(i.rotateZ(a/4*Math.PI*2));t.add("wood",r(N(.17,5.15,.15,0,2.6,0)));for(let i=0;i<11;i++)t.add("lath",r(N(1.16,.05,.05,.56,1.1+i*.385,.03)));for(let i of[.6,1.12])t.add("lath",r(N(.05,3.95,.05,i,3.03,.03)));for(let[i,n,o]of[[1.1,2,"cloth"],[2,2.45,"stripe"],[2.45,3.4,"cloth"],[3.4,3.85,"stripe"],[3.85,4.95,"cloth"]]){let s=new _r(1.02,n-i,5,1),l=s.getAttribute("position");for(let h=0;h<l.count;h++)l.setZ(h,.1+.09*Math.cos(l.getX(h)/1.02*Math.PI));s.computeVertexNormals(),t.add(o,r(s.translate(.6,(i+n)/2,0)))}}return t.add("hub",j(new De(.36,.42,.42,12).rotateX(Math.PI/2)),_e(.22,0,0,.26,1,1,.8,12)),t.build()}function mw(e,t){let a=Pt(77),r=new qt({stem:pe("#6ea24a"),leaf:pe("#7fb656",{side:2}),petal:pe("#ffcf4d",{side:2}),petalB:pe("#f9b93c",{side:2}),heart:pe("#8a5b36"),seed:pe("#b27a44")});for(let[i,n,o]of t){let[s,l]=Ka(e,i+(a()-.5)*.3,n+(a()-.5)*.3),h=je(s,l),c=(1.25+a()*.55)*o,d=new it().makeRotationY(-2.3+(a()-.5)*.7).multiply(new it().makeRotationX(-.28+a()*.25)),u=m=>j(m.applyMatrix4(d).translate(s,h+c,l));r.add("stem",oe(.026,.036,c,s,h+c/2,l,6));for(let m=0;m<4;m++){let x=new xr(.2*o,7).scale(.72,1.25,1).translate(0,.2*o,0).rotateX(-.95).rotateY(m*1.7+a());r.add("leaf",j(x.translate(s,h+c*(.25+m*.15),l)))}let f=(m,x,v,p,y,g)=>{let _=Array.from({length:m},(S,b)=>new xr(v,6).scale(.42,1,1).translate(0,x,y).rotateZ((b+p)/m*Math.PI*2));r.add(g,u(mi(_)))};f(14,.21*o,.13*o,0,0,"petalB"),f(14,.19*o,.125*o,.5,.02,"petal"),r.add("heart",u(new wt(.145*o,12,8).scale(1,1,.42).translate(0,0,.02))),r.add("seed",u(new wt(.08*o,10,6).scale(1,1,.5).translate(0,0,.055)))}return r.build()}function gw(e,t){let a=m=>vt+(Oo+.6-vt)*Math.sqrt(Math.max(0,1-(m/(Ge+.75))**2)),r=new Zf(e,{storeyOf:(m,x,v)=>x<2.9&&(m>dt&&m<ut&&Math.abs(v)<2.65||Math.hypot(m-Ra,v)<2.75)?0:null,solidAt(m,x,v){return Math.hypot(m-Ra,v)<Bt.foot+.2&&x<la+3.5?x<2.9?0:1:m>dt&&m<ut+.6&&Math.abs(v)<3.4&&x<a(v)?x<2.75?0:1:null},ivy:{x:Ra,z:0,r:4.2,y:Ba}}),i=tw(),n=(m,x,v)=>r.add(m,p=>{let y=Vl(tc,p);return x(y),[y.build(),...v?[i[v](p)].flat():[]]});n({level:0},fw,"floor");for(let m of cp){let x=(m[0]+m.at(-1)+1)/2*an;n({level:0,normal:[Math.sin(x),Math.cos(x)]},v=>ow(v,m),`tower${m.join("")}`)}let o=n({level:0,normal:[0,1]},hw,"front");n({level:0,normal:[0,-1]},dw,"back"),n({level:0,normal:[1,0]},uw,"end"),n({level:0,normal:m=>[m<dt?1:-1,0]},m=>{for(let x of[-1,1])m.add("wall",N(Tt,vt-fe,.5,dt+Tt/2,(vt+fe)/2,x*(Ge-.25)))},"between"),n({level:1},lw);let s;r.add({level:1},m=>{let x=Vl(tc,m);return sw(x),s=pw(m),s.position.set(Ra,Bl.y,Bl.z),s.rotation.x=-.06,[x.build(),s]});let l=cw(r.sections.find(m=>m.group===o).gone);l.position.set(Ye.at-Ye.w/2,Ye.sill,Ge-.02),o.add(l),r.addDoor(l,{x:Ye.at,y:fe,z:Ge});let h=(m,x,v)=>{let[p,y]=Ka(e,m,x);hp.bush(t,{x:p,z:y,scale:v,species:"green"})};[[-6.9,1.4,.8],[-6.4,3,.75],[.3,3.4,.6],[3.55,3.35,.55],[7.7,2.2,.8],[8,.2,.75],[7.8,-1.9,.8]].forEach(m=>h(...m));for(let m=0;m<54;m++){let x=m/54,v=-.95+(t.rng()-.5)*.75*(1-x*.5),p=Bt.foot+(Bt.top-Bt.foot)*((.4+x*5.2)/Bt.tall)+.1,[y,g]=Ka(e,Bt.x+Math.sin(v)*p,Math.cos(v)*p),[_,S]=[y-Ka(e,Bt.x,0)[0],g-Ka(e,Bt.x,0)[1]];t.addCard(y,e.y+.4+x*5.2,g,_/p,.4,S/p,.55+t.rng()*.35,m%4?"green":"sunny")}let c=[],d=Pt(12);for(let m=0;m<15;m++)c.push([-6.6+m*.44+d()*.2,3.9+d()*1.3,.85+d()*.3]);for(let m=0;m<9;m++)c.push([.6+m*.32,3.75+d()*.9,.7+d()*.25]);for(let m=0;m<10;m++)c.push([6.9+d()*2.2,3.2+d()*1.9,.85+d()*.3]);let u=new qt({stone:pe("#d3cab7")});for(let m=0;m<5;m++){let[x,v]=Ka(e,4.8+(m%2?.2:-.16),4.7+m*.95);u.add("stone",j(new De(.44,.5,.12,9).scale(1.15,1,.85).translate(x,je(x,v)+.04,v)))}let f=new tt;return f.add(r.group,u.build({cast:!1}),mw(e,c)),f.userData.update=(m,x)=>{let v=m*aw+.12*Math.sin(m*.4);s.rotation.z=-v,i.turn(v),r.update(m,x)},f.userData.hides=m=>r.hides(m),f}var vw={windmill:gw,cottage:yM,house:LM,station:OM};function xw(e){let t=new tt;t.name="buildings";let a=[],r=[];for(let i of jr){let n=vw[i.type](i,e);t.add(n),n.userData.update&&a.push(n),n.userData.hides&&r.push(n);let{welcome:o}=i.spec;if(!o)continue;let[s,l]=Ka(i,o.x,o.z),h=DM(s,je(s,l),l,i.rotation+o.turn);t.add(h),a.push(h)}return{group:t,update:(i,n)=>a.forEach(o=>o.userData.update(i,n)),hides:i=>r.some(n=>n.userData.hides(i))}}function yw(e,t,a){let r=new Map;for(let i of e){let[n,o]=a(i),s=`${Math.floor(n/t)},${Math.floor(o/t)}`;r.has(s)||r.set(s,[]),r.get(s).push(i)}return[...r.values()]}function sc(e){let{width:t,height:a}=e,r=document.createElement("canvas");r.width=t,r.height=a;let i=r.getContext("2d",{willReadFrequently:!0});for(let l of[40,16,6,2]){i.filter=`blur(${l}px)`;for(let h=0;h<4;h++)i.drawImage(e,0,0)}let n=i.getImageData(0,0,t,a).data,{data:o}=e.getContext("2d").getImageData(0,0,t,a);for(let l=0;l<o.length;l+=4)if(!(o[l+3]>200))for(let h=0;h<3;h++)o[l+h]=n[l+h];let s=new bo(new Uint8Array(o.buffer),t,a);return s.colorSpace=ba,s.magFilter=Ua,s.minFilter=so,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Qr={daisy:{tile:0,size:1,petal:"#ffffff"},butter:{tile:1,size:.9,petal:"#ffd92e"},poppy:{tile:2,size:1.25,petal:"#f6aa98"},blue:{tile:3,size:.9,petal:"#7aa0ff"},violet:{tile:4,size:.9,petal:"#c3a9ff"},pink:{tile:5,size:.9,petal:"#ffb0d6"},cream:{tile:6,size:.9,petal:"#fff6d8"}},up=Object.values(Qr),_w=7,nn=128,bw=32;function Wa(e,t,a,r,i,n,o,s,l=0){e.fillStyle=s;for(let h=0;h<r;h++){let c=l+h/r*Math.PI*2;e.save(),e.translate(t+Math.cos(c)*i,a+Math.sin(c)*i),e.rotate(c),e.beginPath(),e.ellipse(0,0,n,o,0,0,Math.PI*2),e.fill(),e.restore()}}function ei(e,t,a,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,a,r,0,Math.PI*2),e.fill()}function Mw(){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),a=n=>[n%4*nn+nn/2,Math.floor(n/4)*nn+nn/2],[r,i]=a(Qr.daisy.tile);return Wa(t,r,i,11,30,22,9.5,"#ffffff"),Wa(t,r,i,11,24,16,8,"#f3f7ff",.28),ei(t,r,i,13,"#ffd23f"),ei(t,r-3,i-3,6,"#ffe680"),[r,i]=a(Qr.butter.tile),Wa(t,r,i,5,24,23,19,"#ffd92e"),Wa(t,r,i,5,16,12,10,"#ffe86a",.3),ei(t,r,i,10,"#f79a1c"),[r,i]=a(Qr.poppy.tile),Wa(t,r,i,4,22,27,25,"#f09c8a"),Wa(t,r,i,4,16,20,18,"#f8bcaa",.78),ei(t,r,i,9,"#8a5a52"),ei(t,r,i,4,"#f2c14a"),[r,i]=a(Qr.blue.tile),Wa(t,r,i,5,24,22,18,"#5f8dff"),Wa(t,r,i,5,16,12,9,"#8fb4ff",.2),ei(t,r,i,9,"#fff3b0"),[r,i]=a(Qr.violet.tile),Wa(t,r,i,6,25,22,14,"#b99cff"),Wa(t,r,i,6,16,12,8,"#d8c6ff",.5),ei(t,r,i,8,"#fff0a8"),[r,i]=a(Qr.pink.tile),Wa(t,r,i,8,28,22,11,"#ff9fcc"),Wa(t,r,i,8,20,13,8,"#ffc4e0",.39),ei(t,r,i,10,"#ffd84a"),[r,i]=a(Qr.cream.tile),Wa(t,r,i,5,22,21,17,"#fffbe6"),ei(t,r,i,9,"#ffcf5a"),t.fillStyle="#4c9a42",t.fillRect(384,nn,nn,nn),sc(e)}function ww(e){let t=Pt(2026),a=[],r=(i,n,o)=>{if(qo(i,n)>.22||vl(i,n)>.1||hh(i,n)>.45)return;let s=je(i,n);s<Ja+.15||a.push({x:i,y:s,z:n,kind:o,size:(.18+t()*.08)*o.size,height:.4+t()*.2,random:t()})};for(let[i,n,o,s,l]of e.flowers){let h=l.split(" ").map(c=>Qr[c]);for(let c=0;c<s;c++){let d=t()*Math.PI*2,u=o*t()**.7,f=i+Math.cos(d)*u,m=n+Math.sin(d)*u;ua(f/4.5+i,m/4.5+n,2)<.4||r(f,m,h[Math.floor(t()*h.length)])}}for(let i=0;i<e.wildClumps;i++){let n=t()*Math.PI*2,o=12+125*Math.sqrt(t()),s=Math.cos(n)*o,l=Math.sin(n)*o+10,h=up[Math.floor(t()*up.length)],c=14+Math.floor(t()*40),d=1.5+t()*3.5;for(let u=0;u<c;u++){let f=t()*Math.PI*2,m=d*Math.sqrt(t());r(s+Math.cos(f)*m,l+Math.sin(f)*m,h)}}return a}function Sw(){let e=new He;return e.setAttribute("position",new Te([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0,-.5,0,1,.5,0,1,.5,1,1,-.5,1,1],3)),e.setIndex([4,5,6,4,6,7,0,1,2,0,2,3]),e}function Tw(e){let t=ww(e),a=oa({name:"flowers",side:2,alphaToCoverage:!0,uniforms:{uAtlas:{value:Mw()}},vertexHead:`
      attribute vec3 aRoot;
      attribute vec4 aInfo;   // tile, size, height, random
      varying vec2 vUv;
      varying float vSun;
      ${$o}
      ${_l}
      ${xh}`,vertex:`
      vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 toCam = cameraPosition - aRoot;
      float dist = length(toCam);
      toCam /= dist;
      // far flowers swell so fields stay visible as bands of colour
      float swell = 1.0 + smoothstep(18.0, 90.0, dist) * 2.0;
      vec2 sway = uWindDir * uWindPower * (0.04 + 0.2 * gustAt(aRoot.xz) + 0.03 * sin(uTime * 2.2 + aInfo.w * 6.2831)) * aInfo.z;
      // stems are springier than grass: they bow further and nod on the way back
      sway += wakeAt(aRoot.xz) * (0.85 + 0.4 * aInfo.w) * aInfo.z * 0.85;
      float bow = length(sway) / aInfo.z;
      sway /= sqrt(1.0 + bow * bow * 0.6);
      vec3 head = aRoot + vec3(sway.x, aInfo.z / sqrt(1.0 + bow * bow * 0.9), sway.y);
      float tile = aInfo.x;
      vec2 uv = vec2(0.5);
      if (position.z < 0.5) {
        vec3 n = normalize(vec3(sway.x * 1.5, 0.75, sway.y * 1.5) + toCam * 0.55);
        vec3 r = normalize(camRight - n * dot(camRight, n));
        world = head + (r * position.x + cross(n, r) * position.y) * aInfo.y * swell;
        uv = vec2(position.x + 0.5, 0.5 - position.y);
      } else {
        float t = position.y;
        world = mix(aRoot, head, t) + camRight * position.x * max(0.022 * swell, pixelAt(aRoot) * 1.4);
        world.xz -= sway * (t - t * t) * 0.5;
        tile = ${_w.toFixed(1)};
      }
      vUv = (uv + vec2(mod(tile, 4.0), floor(tile / 4.0))) * vec2(0.25, 0.5);
      vSun = sunlight(aRoot + vec3(0.0, aInfo.z * 0.7, 0.0));`,fragmentHead:`varying vec2 vUv;
varying float vSun;
uniform sampler2D uAtlas;
uniform vec3 uSoftShadow;
`+vh,fragment:`
      vec4 tx = texture2D(uAtlas, vUv);
      float a = cutout(tx.a * 1.2, vUv * vec2(${512 .toFixed(1)}, ${256 .toFixed(1)}));
      if (a < 0.01) discard;
      color = vec4(paint(tx.rgb, tx.rgb * uSoftShadow, vSun), a);`}),r=Sw(),i=new tt;i.name="flowers";for(let n of yw(t,bw,o=>[o.x,o.z])){let o=new ci;o.setIndex(r.index),o.setAttribute("position",r.getAttribute("position")),o.setAttribute("aRoot",new na(new Float32Array(n.flatMap(l=>[l.x,l.y,l.z])),3)),o.setAttribute("aInfo",new na(new Float32Array(n.flatMap(l=>[l.kind.tile,l.size,l.height,l.random])),4)),o.instanceCount=n.length,o.boundingSphere=new Ir().setFromPoints(n.map(l=>new D(l.x,l.y,l.z))).expandByScalar(1).getBoundingSphere(new Fa);let s=new We(o,a);s.layers.set(1),s.matrixAutoUpdate=!1,i.add(s)}return{group:i,all:t}}function fp({cell:e,reach:t,density:a,template:r,simple:i=r,simpleFrom:n=1/0,sow:o,material:s,layer:l=1,name:h}){let c=Math.ceil(t*2/e+1),d=c*e,u=o(Math.round(a*d*d),d),{aOffset:f}=u,m=f[1].length/2,x=Array.from({length:c*c},()=>[]);for(let g=0;g<m;g++){let _=Math.min(c-1,Math.floor(f[1][g*2]/e));x[Math.min(c-1,Math.floor(f[1][g*2+1]/e))*c+_].push(g)}let v=new tt;v.name=h;let p=e*Math.SQRT1_2,y=x.map((g,_)=>{let S=[(_%c+.5)*e,(Math.floor(_/c)+.5)*e],b={};for(let[C,[R,I]]of Object.entries(u)){let z=new Float32Array(g.length*R);g.forEach((U,k)=>{for(let G=0;G<R;G++)z[k*R+G]=I[U*R+G]-(C==="aOffset"?S[G]:0)}),b[C]=new na(z,R)}let T=C=>{let R=new ci;R.setIndex(C.index);for(let[I,z]of Object.entries({...C.attributes,...b}))R.setAttribute(I,z);return R.instanceCount=g.length,R.boundingSphere=new Fa(new D(0,.5,0),p+2),R},A=T(r),w=i===r?A:T(i),E=new We(A,s);return E.layers.set(l),E.matrixAutoUpdate=!1,v.add(E),{mesh:E,home:S,full:A,light:w}});return{group:v,update([g,_],S){for(let{mesh:b,home:T,full:A,light:w}of y){let E=T[0]+d*Math.round((g-T[0])/d),C=T[1]+d*Math.round((_-T[1])/d);b.visible=Math.hypot(E-g,C-_)<t+p,b.visible&&((b.position.x!==E||b.position.z!==C)&&(b.position.set(E,je(E,C),C),b.updateMatrix(),b.matrixWorldNeedsUpdate=!0),b.geometry=S.distanceTo(b.position)-p>n?w:A)}s.uniforms.uCenter.value.set(g,_)}}}var pp=`
attribute vec2 aOffset;
uniform vec2 uCenter, uFade;
vec2 rootPosition(){ return modelMatrix[3].xz + aOffset; }
float edgeFade(vec2 wp){ return 1.0 - smoothstep(uFade.x, uFade.y, length(wp - uCenter)); }
`;function lc(e){let t=[],a=[],r=n=>.5*(.62+.38*Math.sin(Math.min(1,n/.34)*Math.PI*.5))*(1-n**2.1);for(let n=0;n<e;n++){let o=(n/e)**.92;t.push(-r(o),o,0,r(o),o,0),n&&a.push(n*2-2,n*2-1,n*2,n*2,n*2-1,n*2+1)}t.push(0,1,0),a.push(e*2-2,e*2-1,e*2);let i=new He;return i.setAttribute("position",new Te(t,3)),i.setIndex(a),i}function Ew(e,t,a,r){let i=Math.round(t/a),n=t/i,o=Array.from({length:i*i},(u,f)=>[(f%i+.1+.8*r())*n,(Math.floor(f/i)+.1+.8*r())*n,r(),r()]),s=Math.ceil(Math.sqrt(e)),l=t/s,h=new Float32Array(s*s*2),c=new Float32Array(s*s*4),d=new Float32Array(s*s*4);for(let u=0;u<s*s;u++){let f=(u%s+r())*l,m=(Math.floor(u/s)+r())*l,x=Math.floor(f/n),v=Math.floor(m/n),p=1/0;for(let y=-1;y<=1;y++)for(let g=-1;g<=1;g++){let _=o[(v+y+i)%i*i+(x+g+i)%i],S=f-_[0],b=m-_[1];S-=Math.round(S/t)*t,b-=Math.round(b/t)*t;let T=S*S+b*b;T<p&&(p=T,d[u*4]=S/n,d[u*4+1]=b/n,d[u*4+2]=_[2],d[u*4+3]=_[3])}h[u*2]=f,h[u*2+1]=m;for(let y=0;y<4;y++)c[u*4+y]=r()}return{aOffset:[2,h],aRand:[4,c],aTuft:[4,d]}}function mp({name:e,density:t,fade:a,cell:r,bladeW:i,bladeH:n,tuft:o,levels:s,seed:l}){let h=oa({name:e,side:2,uniforms:{uCenter:{value:new le},uFade:{value:new le(...a)},uBlade:{value:new le(i,n)}},vertexHead:`
      ${pp}
      attribute vec4 aRand;
      attribute vec4 aTuft;   // offset from the tuft's centre, species, variation
      uniform vec2 uBlade;
      varying vec3 vCol;
      varying vec2 vFoldSun;
      ${mh}
      ${$o}
      ${_l}
      ${gh}
      ${bl}
      ${xh}`,vertex:`
        vec2 wp = rootPosition();
        vec4 mk = groundMask(wp);
        float open = 1.0 - smoothstep(0.1, 0.5, mk.g);
        float keep = (1.0 - smoothstep(0.25, 0.85, mk.r + (aRand.w - 0.5) * 0.3)) * open;
        keep = max(keep, step(0.9, aRand.w) * 0.4 * open);     // a few tufts on the path
        keep *= 1.0 - 0.75 * smoothstep(0.25, 0.8, mk.b);       // thin out over sand

        float patchN = gNoise(wp * 0.045 + 3.1);
        float patchN2 = gNoise(wp * 0.15 + 7.7);

        // species, picked per tuft; a few strays mix into every one
        float sp = fract(aTuft.z + step(0.86, aRand.w) * aRand.z);
        float fine  = step(0.46, sp) * step(sp, 0.70);          // tall, thin, nodding
        float broad = step(0.70, sp) * step(sp, 0.88);          // short, wide, lush
        float dry   = step(0.88, sp);                           // straw-coloured, wiry
        float wMul = 1.0 - 0.52 * fine + 0.75 * broad - 0.45 * dry;
        float hMul = 1.0 + 0.42 * fine - 0.30 * broad + 0.22 * dry;

        float rim = length(aTuft.xy);
        float dome = 1.12 - 0.5 * smoothstep(0.15, 0.75, rim);  // tufts are tallest in the middle
        float hgt = uBlade.y * hMul * dome * mix(0.5, 1.12, aRand.x * 0.6 + aTuft.w * 0.4) * (0.72 + 0.56 * patchN2) * edgeFade(wp) * keep;
        if (hgt < 0.02) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }   // nothing grows here

        float t = position.y;
        float ang = aRand.y * 6.2831853;
        vec2 bdir = vec2(cos(ang), sin(ang));
        vec2 outward = aTuft.xy / max(rim, 0.05);
        float gust = gustAt(wp);
        float flutter = sin(uTime * (2.2 + 1.2 * aRand.x) + aRand.z * 6.2831 + wp.x * 0.8 + wp.y * 0.6);
        vec2 lean = bdir * (0.08 + 0.30 * aRand.w * aRand.w)
                  + outward * smoothstep(0.1, 0.8, rim) * (0.30 + 0.28 * fine)
                  + uWindDir * uWindPower * (0.06 + (0.42 + 0.22 * fine) * gust + 0.06 * flutter * (1.0 + fine));

        // whoever runs through brushes the blades aside (see wake.js)
        vec2 wk = wakeAt(wp) * (0.65 + 0.7 * aRand.z) * (1.0 - 0.35 * dry);
        lean += wk;

        // bend along an arc: the blade curls over but never gets longer
        float amount = length(lean);
        vec2 ldir = lean / max(amount, 1e-4);
        float bend = min(amount * 1.15, 1.75) + 0.02;
        vec2 arc = bendArc(hgt, t, bend);
        arc.x += hgt * t * t * 0.10 * fine;                     // thin blades nod at the tip
        vec2 face = normalize(vec2(-bdir.y, bdir.x) + vec2(-ldir.y, ldir.x) * 0.6);
        // never thinner than a pixel or so: thinner blades flicker in and out
        float px = pixelAt(vec3(wp.x, groundHeight(wp), wp.y));
        float width = max(uBlade.x * wMul * (0.7 + 0.6 * aRand.z), px * 1.6);
        world.xz = wp + face * position.x * width + ldir * arc.x;
        world.y = groundHeight(wp) + arc.y - 0.02;

        vec3 cBase, cTip;
        grassColours(wp, patchN, patchN2, (aRand.x - 0.5) * 0.3, cBase, cTip);
        // every tuft leans a little yellow, a little blue, a little dark
        float hue = aTuft.w - 0.5;
        cTip *= vec3(1.0 + 0.34 * hue, 1.0 + 0.06 * hue, 1.0 - 0.30 * hue) * (0.90 + 0.22 * fract(aTuft.z * 7.3));
        cBase *= vec3(1.0 + 0.22 * hue, 1.0, 1.0 - 0.18 * hue);
        cTip = mix(cTip, cTip * vec3(0.74, 0.93, 0.92), broad);
        cTip = mix(cTip, cTip * 1.08 + vec3(0.03, 0.04, 0.02), fine);
        cTip = mix(cTip, vec3(0.62, 0.56, 0.22), dry * 0.55);
        cBase = mix(cBase, vec3(0.22, 0.27, 0.07), dry * 0.4);
        cTip = mix(cTip, uGrassTipB * 1.08, gust * gust * 0.3);
        vCol = mix(cBase, cTip, pow(t, 1.15 - 0.3 * fine)) * (0.92 + 0.16 * aRand.z);
        vCol *= 1.0 + min(length(wk), 1.0) * (aRand.x - 0.45) * 0.22 * t;
        // from afar single blades blend into a wash, as paint would
        float blend = smoothstep(0.006, 0.016, px) * 0.55;
        vCol = mix(vCol, mix(cBase, cTip, 0.3 + 0.4 * t) * 0.99, blend);
        vFoldSun = vec2(position.x * (aRand.w > 0.5 ? 1.0 : -1.0) * (1.0 + broad), sunlight(world));`,fragmentHead:`varying vec3 vCol;
varying vec2 vFoldSun;
uniform vec3 uGrassShadow;`,fragment:`
        vec3 lit = vCol * (1.0 + clamp(vFoldSun.x * 14.0, -1.0, 1.0) * 0.045);   // one side of the midrib catches the light
        color = vec4(paint(lit, lit * uGrassShadow + vec3(0.0, 0.012, 0.04), vFoldSun.y), 1.0);`}),c=Pt(l);return fp({name:e,cell:r,reach:a[1],density:t,material:h,template:lc(s),simple:lc(3),simpleFrom:9,sow:(d,u)=>Ew(d,u,o,c)})}var hc=52,Aw=new D(0,1,0);function Rw(e,t){let a=new fv;a.castShadow=!0,a.shadow.mapSize.set(t,t),Object.assign(a.shadow.camera,{left:-52,right:hc,top:hc,bottom:-52,near:10,far:240}),a.shadow.bias=-6e-4,a.shadow.normalBias=.05;let r=new cv;e.add(a,a.target,r),e.fog=new fg("#ffffff"),Fe.uShadowMatrix.value=a.shadow.matrix,Fe.uShadowTexel.value=1/t;let i=Fe.uSunDir.value,n=new D,o=new D,s=104/t,l=new D;return{sun:a,apply(h){i.set(...h.sun.direction).normalize(),n.crossVectors(Aw,i).normalize(),o.crossVectors(i,n),a.color.set(h.sun.color),a.intensity=h.sun.intensity,r.color.set(h.ambient.sky),r.groundColor.set(h.ambient.ground),r.intensity=h.ambient.intensity,e.fog.color.set(h.fog.color??h.sky.haze),Fe.uDiscDir.value.set(...h.sky.disc.direction??h.sun.direction).normalize(),Fe.uHazeCool.value.set(h.sky.haze),Fe.uHazeWarm.value.set(h.sky.warm),Fe.uHazeFar.value=h.vista.far,Fe.uMistLit.value.set(h.vista.mistLit),Fe.uMistShade.value.set(h.vista.mistShade),e.fog.near=h.fog.near,e.fog.far=h.fog.far,Fe.uSunTint.value.set(h.tint.sun),Fe.uShadeTint.value.set(h.tint.shade),Fe.uWindPower.value=h.wind},update(h,c){l.set(h,0,c);let d=Math.round(l.dot(n)/s)*s,u=Math.round(l.dot(o)/s)*s,f=l.dot(i);a.target.position.set(0,0,0).addScaledVector(n,d).addScaledVector(o,u).addScaledVector(i,f),a.position.copy(a.target.position).addScaledVector(i,120),a.target.updateMatrixWorld()},wide(h,c,d){let u=f=>{Object.assign(a.shadow.camera,{left:-f,right:f,top:f,bottom:-f}),a.shadow.camera.updateProjectionMatrix()};return u(d*1.42),this.update(h,c),()=>u(hc)},link(){Fe.uShadowMap.value=a.shadow.map?.texture??null}}}var Cw=["#b9dc62","#8fca58","#d8e884"];function Pw(e){let t=new xr(.5,6);t.scale(.62,1,1);let a=new zs(t,new gr({side:2}),260);a.frustumCulled=!1,a.instanceMatrix.setUsage(b1);let r=new Le;for(let u=0;u<260;u++)a.setColorAt(u,r.set("#fff"));let i=(u,f)=>`${Math.floor(u)},${Math.floor(f)}`,n=new Map;for(let u of e){let f=i(u.x,u.z);n.has(f)||n.set(f,[]),n.get(f).push(u.kind.petal)}let o=Array.from({length:260},()=>({life:0,max:1,size:0,p:new D,v:new D,r:new lr,w:new D})),s=new aa,l=0,h=(u,f,m,x,v,p,y)=>{let g=o[l];r.set(p),a.setColorAt(l,r),a.instanceColor.needsUpdate=!0,l=(l+1)%260;let _=Math.random()<.5?-1:1,S=Math.hypot(x,v)||1;g.gone=!1,g.max=g.life=1.3+Math.random()*1.5,g.size=y,g.p.set(u+(Math.random()-.5)*.4,f+.22+Math.random()*.25,m+(Math.random()-.5)*.4),g.v.set(x*.35-v/S*_*(.5+Math.random()*.9),1.1+Math.random()*1.5,v*.35+x/S*_*(.5+Math.random()*.9)),g.r.set(Math.random()*6,Math.random()*6,Math.random()*6),g.w.set((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9)},c=new WeakMap,d=(u,f)=>{let{x:m,z:x,petals:v}=u,p=c.get(u)??{x:m,z:x,walked:0};c.set(u,p);let y=m-p.x,g=x-p.z,_=Math.hypot(y,g);if(p.x=m,p.z=x,!(_>1.5||f<=0))for(p.walked+=_;p.walked>v.every;p.walked-=v.every){if(sh(u)||_/f<.8)continue;let S=n.get(i(m,x)),b=je(m,x),[T,A]=[y/f,g/f];if(S&&Math.random()<Math.min(1,S.length/7)*v.amount){let w=Math.random()<.5?2:1;for(let E=0;E<w;E++)h(m,b,x,T,A,S[Math.floor(Math.random()*S.length)],.05+Math.random()*.04)}qo(m,x)<.3&&Math.random()<.3*v.amount&&h(m,b-.1,x,T,A,Cw[Math.floor(Math.random()*3)],.035+Math.random()*.03)}};return{mesh:a,update(u,f,m){for(let x of m)d(x,u);for(let x=0;x<260;x++){let v=o[x];if(v.life<=0&&v.gone)continue;if(v.life>0){v.life-=u;let y=Math.exp(-2.4*u);v.v.x=v.v.x*y+(.55+Math.sin(f*2+x)*.5)*u*1.6,v.v.z=v.v.z*y+(.25+Math.cos(f*1.7+x*2)*.5)*u*1.6,v.v.y=v.v.y*y-1.9*u,v.p.addScaledVector(v.v,u);let g=fi(v.p.x,v.p.z)+.04;v.p.y<g?v.p.y=g:(v.r.x+=v.w.x*u,v.r.y+=v.w.y*u,v.r.z+=v.w.z*u)}let p=Math.max(0,v.life/v.max);s.position.copy(v.p),s.rotation.copy(v.r),s.scale.setScalar(v.life>0?v.size*Math.min(1,p*3):0),s.updateMatrix(),a.setMatrixAt(x,s.matrix),v.gone=v.life<=0}a.instanceMatrix.needsUpdate=!0}}}var Kn={sunny:{form:"broadleaf",palette:["#237059","#55a447","#b6d65e"]},green:{form:"broadleaf",palette:["#1e6759","#3f9550","#9acb58"]},deep:{form:"broadleaf",palette:["#1a5a59","#2c805c","#6db35c"]},conifer:{form:"conifer",palette:["#1b5753","#28765a","#4c9c5c"]},bush:{form:"bush",palette:["#23705a","#489b4c","#a6cf5c"]},blossom:{form:"broadleaf",florets:!0,fine:!0,palette:["#d79bb6","#f5bccb","#ffecee"]},poplar:{form:"poplar",palette:["#22695a","#4c9a52","#a9ce5f"]},willow:{form:"willow",palette:["#357257","#79b356","#cbdc7c"]},bamboo:{form:"bamboo",palette:["#2c7356","#69ab4e","#c2d867"]}},gp=Object.fromEntries(Object.keys(Kn).map((e,t)=>[e,t])),vp=40;function Lw(){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),a=Pt(11),r=o=>`rgb(${o},${o},${o})`,i=[];for(let o=0;o<16;o++)i.push({a:o/16*Math.PI*2+(a()-.5)*.5,d:20+a()*44,len:58+a()*30,w:24+a()*12,v:120+Math.floor(a()*135)});t.fillStyle=r(150),t.beginPath(),t.arc(128,128,46,0,Math.PI*2),t.fill(),i.sort((o,s)=>o.v-s.v).forEach(o=>{t.save(),t.translate(128+Math.cos(o.a)*o.d,128+Math.sin(o.a)*o.d),t.rotate(o.a+(a()-.5)*.7),t.fillStyle=r(o.v),t.beginPath(),t.moveTo(-o.len*.45,0),t.quadraticCurveTo(0,-o.w,o.len*.55,0),t.quadraticCurveTo(0,o.w,-o.len*.45,0),t.fill(),t.restore()});for(let o=0;o<46;o++){let s=a()*Math.PI*2,l=96*Math.sqrt(a()),h=384+Math.cos(s)*l,c=128+Math.sin(s)*l;t.fillStyle=r(130+Math.floor(a()*125));let d=a()*Math.PI;for(let u=0;u<4;u++)t.beginPath(),t.arc(h+Math.cos(d+u*Math.PI/2)*9,c+Math.sin(d+u*Math.PI/2)*9,10.5,0,Math.PI*2),t.fill()}let n=new Hs(e);return n.flipY=!1,n.colorSpace="",n}var xp=`
attribute vec4 aRnd;     // rotation, size, phase, tone
attribute vec2 aCorner;
attribute float aSpecies;
uniform float uWindPower, uLift;
uniform vec4 uLifted;
float cardSway(vec3 c){ return sin(uTime * 1.1 + aRnd.z * 6.2831 + c.x * 0.21 + c.z * 0.17) * uWindPower; }
vec3 cardCentre(vec3 c){
  float sw = cardSway(c);
  float sw2 = sin(uTime * 2.3 + aRnd.z * 10.68) * uWindPower;
  return c + vec3(sw * 0.07 + sw2 * 0.02, sw2 * 0.015, sw * 0.035);
}
vec2 cardCorner(vec3 c){
  float a = aRnd.x * 6.2831 + cardSway(c) * 0.1;
  vec2 q = (aCorner - 0.5) * aRnd.y;
  q *= 1.0 - uLift * step(distance(c.xz, uLifted.xy), uLifted.z) * smoothstep(uLifted.w - 0.2, uLifted.w + 0.1, c.y);
  return vec2(cos(a) * q.x - sin(a) * q.y, sin(a) * q.x + cos(a) * q.y);
}`,Dw=22,Iw={brown:"#7a5244",green:"#a3b262"},cc=Object.keys(Kn).length,yp=`
uniform vec3 uPalette[${cc*3}];
uniform float uFlorets[${cc}];
uniform vec3 uSunDir;
/** Five painted steps from deep shade to sunlit. */
vec3 foliage(float species, float l){
  int i = int(species + 0.5) * 3;
  vec3 dark = uPalette[i], leaf = uPalette[i + 1], bright = uPalette[i + 2];
  vec3 col = mix(dark, mix(dark, leaf, 0.5), smoothstep(0.34, 0.39, l));
  col = mix(col, leaf, smoothstep(0.49, 0.54, l));
  col = mix(col, mix(leaf, bright, 0.45), smoothstep(0.66, 0.71, l));
  col = mix(col, bright, smoothstep(0.87, 0.92, l));
  return paint(col, col, smoothstep(0.4, 0.7, l));
}`,_p=e=>Zx(new O0(1,e).deleteAttribute("uv").deleteAttribute("normal")),bp={high:_p(2),low:_p(1)},zw=class{constructor(){this.rng=Pt(77),this.cards=[],this.lumps=[],this.trunks=[],this.stems=[],this.leafy=[]}shade(e,t){for(let a of this.leafy){let{center:r,radius:i}=a.geometry.boundingSphere;a.castShadow=Math.hypot(r.x-e,r.z-t)<Dw+i}}add(e,t){hp[Kn[e].form](this,{species:e,...t})}addCard(e,t,a,r,i,n,o,s){let{rng:l}=this,h=l(),c=l();this.cards.push({x:e,y:t,z:a,normal:[r,i,n],random:[h,o,c,l()],species:gp[s]})}addBlob(e,t,a,r,i,n,{density:o=1,lowDetail:s=!1,cardSize:l=0,bottom:h=-.8}={}){let{rng:c}=this;this.lumps.push({x:e,y:t,z:a,r,crown:i,lowDetail:s,seed:c()*20,species:gp[n]});let{fine:d}=Kn[n],u=Math.round((s?12+5*r:34+20*r)*o*(d?2.9:1));for(let f=0;f<u;f++){let m=1-(f+.5)/u*(1-h),x=Math.sqrt(Math.max(0,1-m*m)),v=f*2.39996+c()*.8,p=Math.cos(v)*x,y=Math.sin(v)*x,g=r*(.8+.24*c()),_=e+p*g,S=t+m*g*.92,b=a+y*g,T=(l||r*(s?1.45:.9))*(d?.68:1)*(.75+.55*c());this.addCard(_,S,b,...Mp(p,m,y,_,S,b,i),T,n)}}addWood(e,t,a,r="brown"){this.trunks.push({x:e,z:t,geometry:a,bark:r})}build(){let e={uPalette:{value:Object.values(Kn).flatMap(o=>o.palette.map(s=>new Le(s)))},uFlorets:{value:Object.values(Kn).map(o=>+!!o.florets)},uLeafTex:{value:Lw()}},t=oa({name:"leafCards",uniforms:e,side:2,alphaToCoverage:!0,vertexHead:`${xp}
attribute vec3 aNrm;
varying vec2 vUv;
varying vec3 vN;
varying vec2 vKind;`,vertex:`
        // camera-facing, nudged towards the viewer
        vec2 q = cardCorner(position);
        mat3 toWorld = transpose(mat3(viewMatrix));
        world = cardCentre(position) + toWorld * vec3(q, aRnd.y * 0.12);
        vUv = aCorner; vN = aNrm; vKind = vec2(aSpecies, aRnd.w);`,fragmentHead:`uniform sampler2D uLeafTex;
varying vec2 vUv;
varying vec3 vN;
varying vec2 vKind;
${yp}`,fragment:`
        vec4 tx = texture2D(uLeafTex, vec2((vUv.x + uFlorets[int(vKind.x + 0.5)]) * 0.5, vUv.y));
        float a = clamp((tx.a - 0.45) / max(fwidth(tx.a), 1e-4) + 0.5, 0.0, 1.0);
        if (a <= 0.01) discard;
        float l = dot(normalize(vN), uSunDir) * 0.5 + 0.5 + (vKind.y - 0.5) * 0.36 + (tx.r - 0.72) * 0.42;
        color = vec4(foliage(vKind.x, l), a);`}),a=oa({name:"leafCores",uniforms:e,vertexHead:`attribute vec3 aNrm;
attribute float aSpecies;
varying vec3 vN, vP;
varying float vSpecies;`,vertex:"world = vP = position; vN = aNrm; vSpecies = aSpecies;",fragmentHead:`varying vec3 vN, vP;
varying float vSpecies;
${yp}`,fragment:`
        float l = dot(normalize(vN), uSunDir) * 0.5 + 0.5 - 0.14 + (gNoise(vP.xy * 2.6 + vP.z * 1.9) - 0.5) * 0.16;
        color = vec4(foliage(vSpecies, l), 1.0);`}),r=new Nd({depthPacking:kc,side:2});r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{uTime:Fe.uTime,uWindPower:Fe.uWindPower,uLifted:Fe.uLifted,uLift:Fe.uLift}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
${xp}
varying vec3 vCard;`).replace("#include <begin_vertex>",`vec3 transformed = cardCentre(position);
vCard = vec3(aCorner, aSpecies);`).replace("#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
mvPosition.xy += cardCorner(position);
gl_Position = projectionMatrix * mvPosition;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLeafTex;
uniform float uFlorets[${cc}];
varying vec3 vCard;`).replace("#include <alphatest_fragment>","if (texture2D(uLeafTex, vec2((vCard.x + uFlorets[int(vCard.z + 0.5)]) * 0.5, vCard.y)).a < 0.5) discard;")};let i=new tt;i.name="foliage";let n=(o,s,l,h,c,d=vp)=>{let u=new Map;for(let f of s){let m=`${Math.floor(f.x/d)},${Math.floor(f.z/d)}`;u.has(m)||u.set(m,[]),u.get(m).push(f)}for(let f of u.values()){let m=new We(l(f),h);m.name=o,m.castShadow=!0,m.receiveShadow=o==="trunks",m.matrixAutoUpdate=!1,c&&(m.customDepthMaterial=c),o==="leafCards"&&this.leafy.push(m),i.add(m)}};for(let[o,s]of Object.entries(Iw))n("trunks",this.trunks.filter(l=>l.bark===o),l=>mi(l.map(h=>h.geometry)),pe(s));return n("leafCores",this.lumps,Nw,a),n("leafCards",this.cards,Uw,t,r,vp/2),i}};function Uw(e){let t=e.length,a=new Float32Array(t*12),r=new Float32Array(t*12),i=new Float32Array(t*16),n=new Float32Array(t*8),o=new Float32Array(t*4),s=new Uint32Array(t*6),l=0;e.forEach((c,d)=>{for(let f=0;f<4;f++)a.set([c.x,c.y,c.z],(d*4+f)*3),r.set(c.normal,(d*4+f)*3),i.set(c.random,(d*4+f)*4);n.set([0,0,1,0,1,1,0,1],d*8),o.fill(c.species,d*4,d*4+4);let u=d*4;s.set([u,u+1,u+2,u,u+2,u+3],d*6),l=Math.max(l,c.random[1])});let h=new He;return h.setAttribute("position",new ht(a,3)),h.setAttribute("aNrm",new ht(r,3)),h.setAttribute("aRnd",new ht(i,4)),h.setAttribute("aCorner",new ht(n,2)),h.setAttribute("aSpecies",new ht(o,1)),h.setIndex(new ht(s,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=l,h}function Nw(e){let t=[],a=[],r=[],i=[];for(let o of e){let s=o.lowDetail?bp.low:bp.high,l=s.getAttribute("position"),h=t.length/3;for(let c=0;c<l.count;c++){let[d,u,f]=[l.getX(c),l.getY(c),l.getZ(c)],m=.86+.13*Math.sin(d*5+o.seed)*Math.sin(u*4.3+o.seed*1.7)+.06*Math.sin(f*7+o.seed*.6),x=o.x+d*o.r*m,v=o.y+u*o.r*m*.92,p=o.z+f*o.r*m;t.push(x,v,p),a.push(...Mp(d,u,f,x,v,p,o.crown)),r.push(o.species)}for(let c=0;c<s.index.count;c++)i.push(h+s.index.getX(c))}let n=new He;return n.setAttribute("position",new Te(t,3)),n.setAttribute("aNrm",new Te(a,3)),n.setAttribute("aSpecies",new Te(r,1)),n.setIndex(i),n}function Mp(e,t,a,r,i,n,o){let s=e*.55+(r-o.x)*.18,l=t*.55+(i-o.y)*.18,h=a*.55+(n-o.z)*.18,c=Math.hypot(s,l,h)||1;return[s/c,l/c,h/c]}var Fw=e=>e==="bush"?1.5:3.6;function Ow(e,t){let a=Pt(404);for(let[r,i,n,o]of t.trees)e.add(r,{x:i,z:n,scale:o});for(let r of t.scatter)kw(e,r,a)}function kw(e,t,a){if(t.fixed){for(let[i,n,o]of t.fixed)e.add(t.species,{x:i,z:n,scale:o});return}let r=(i,n)=>!t.gap||e.stems.every(o=>Math.hypot(o.x-i,o.z-n)>t.gap);for(let i=0,n=0;i<t.tries&&n<t.count;i++){let[o,s]=t.at(a);if(!t.ok(o,s,Vx)||!r(o,s)||Ou(o,s)<5||Ne.props.some(f=>f.treeGap&&Math.hypot(f.x-o,f.z-s)<f.treeGap))continue;let l=t.skip?.(o,s)??0;if(l&&a()<l)continue;let[h,c]=typeof t.scale=="function"?t.scale(o,s):t.scale,d=h+a()*c;if(L_(o,s)<Fw(t.species)*d+1)continue;let u=Bw(t.species,a);ku(o,s)||e.add(u,{x:o,z:s,scale:d,lowDetail:t.detail==="low"}),n++}}function Bw(e,t){if(typeof e=="string")return e;let a=1;for(let[r,i]of e.slice(0,-1)){if(t()<i/a)return r;a-=i}return e.at(-1)[0]}function Vw({x:e,z:t,rotation:a}){let r=c=>pe(c,{side:2}),i=new qt({canvas:r("#f3e3bd"),band:r("#e6a98a"),inside:r("#7b5a5c"),pole:pe("#9a6b47"),rope:pe("#e9d9b4"),roll:pe("#8fb3d9"),pillow:pe("#fff6e4")}),[n,o,s]=[1.15,1.55,1.35],l=(c,d,u,f=0)=>{let m=p=>[c*n*p,o*(1-p)-.1*Math.sin(Math.PI*p)+f],x=[];for(let p=0;p<6;p++){let[y,g]=m(p/6),[_,S]=m((p+1)/6);x.push(y,g,d,_,S,d,y,g,u,_,S,d,_,S,u,y,g,u)}let v=new He;return v.setAttribute("position",new Te(c>0?x.slice():x,3)),v.computeVertexNormals(),v};for(let c of[-1,1]){i.add("canvas",l(c,-s,s)),i.add("band",l(c,s-.3,s+.02,.012),l(c,-s-.02,-s+.3,.012)),i.add("canvas",j(new zd(new yr([new le(c*n,0),new le(c*.62,0),new le(c*.5,.42),new le(c*.02,o-.03)])).translate(0,0,s))),i.add("pole",qu([c*-.07,o+.14],[c*n*.98,.02],.055,.055,s+.05));for(let d of[-1,1])i.add("rope",j(new De(.011,.011,1.25,4).rotateZ(c*1.08).translate(c*(n+.42),.26,d*(s-.25))))}i.add("inside",Aa([[-n,0],[n,0],[0,o-.04]],-s,-s+.03),N(n*1.9,.02,s*1.95,0,.02,0)),i.add("roll",j(new Ed(.28,1.5,4,12).rotateX(Math.PI/2).scale(1,.34,1).translate(-.25,.12,-.1))),i.add("pillow",_e(.24,-.25,.18,.82,1.1,.42,.75));let h=i.build();return h.position.set(e,je(e,t)-.03,t),h.rotation.y=a,h}function Gw({x:e,z:t}){let a=new qt({stone:pe("#a79aa6"),log:pe("#7c5340"),ember:new gr({color:"#ff9a4d"})});for(let o=0;o<9;o++){let s=o/9*Math.PI*2,l=.13+o%3*.018;a.add("stone",_e(l,Math.cos(s)*.52,.06,Math.sin(s)*.52,1.15,.8,1,8))}for(let o=0;o<4;o++)a.add("log",j(new De(.055,.065,.8,7).rotateX(1.02).translate(0,.16,.2).rotateY(o/4*Math.PI*2+.4)));a.add("ember",_e(.2,0,.05,0,1,.35,1,10));let r=a.build(),i=new We(((o,s)=>new _r(o,s).translate(0,s/2,0))(.95,1.25),new ia({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:Fe.uTime},vertexShader:`
        varying vec2 vUv;
        void main(){
          vUv = uv;
          vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
          gl_Position = projectionMatrix * viewMatrix * vec4(c + side * position.x + vec3(0.0, position.y + 0.06, 0.0), 1.0);
        }`,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        ${Yo}
        void main(){
          vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
          p.x += (gNoise(vec2(p.y * 3.0 - uTime * 2.6, 1.0)) - 0.5) * 0.55 * p.y;
          float body = 1.25 * sqrt(p.y + 0.02) * pow(max(1.0 - p.y, 0.0), 1.15);
          float lick = (gNoise(vec2(p.x * 3.4, p.y * 3.0 - uTime * 3.6)) - 0.5) * 0.5;
          float d = body - abs(p.x) + lick * p.y;
          // three flat tongues of colour
          vec3 c = vec3(1.0, 0.36, 0.14);
          c = mix(c, vec3(1.0, 0.66, 0.22), step(0.13, d));
          c = mix(c, vec3(1.0, 0.93, 0.62), step(0.29, d - p.y * 0.2));
          gl_FragColor = vec4(c * 1.15, smoothstep(0.0, 0.035, d));
        }`})),n=new We(new _r(7.5,7.5).rotateX(-Math.PI/2).translate(0,.42,0),new ia({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:Fe.uTime},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float flicker = 0.86 + 0.09 * sin(uTime * 9.0) + 0.05 * sin(uTime * 23.0);
          gl_FragColor = vec4(vec3(1.0, 0.52, 0.2) * pow(max(1.0 - d, 0.0), 2.2) * 0.5 * flicker, 1.0);
        }`}));return i.renderOrder=3,n.renderOrder=2,r.add(i,n),r.position.set(e,je(e,t),t),r}function Hw({y:e,pail:[t,a],stool:r}){let i=new Lt({tin:["#a9cfdb","#6a8eaa"],band:["#f3a98f","#b56d7c"],water:["#8fd3cf","#4f9aa3"],handle:["#f6ecd8","#b9a9b4"],fish:["#f5a35f","#bb6a52"],fin:["#ffd08a","#cd8c62"],seat:["#e6bd84","#a97f68"],leg:["#b98460","#7c5856"],rope:["#f0ddb5","#b39b86"]});i.add("tin",j(new De(.2,.15,.3,18,1,!0).translate(0,.15,0)),oe(.15,.15,.02,0,.01,0,18)),i.add("band",j(new Zt(.2,.014,6,20).rotateX(Math.PI/2).translate(0,.3,0)),oe(.181,.176,.035,0,.17,0,18)),i.add("water",oe(.185,.185,.01,0,.24,0,18)),i.add("handle",j(new Zt(.2,.011,6,18,Math.PI).rotateX(1.15).translate(0,.3,0)));for(let[l,h,c]of[[.4,.25,1],[2.7,-.35,.8]]){let d=u=>j(u.scale(c,c,c).rotateZ(h).rotateY(l).translate(Math.cos(l)*.06,.22,Math.sin(l)*.06));i.add("fish",d(new wt(.06,12,9).scale(1,2.2,.6).translate(0,.06,0)));for(let u of[-1,1])i.add("fin",d(new wt(.055,10,7).scale(.55,1.2,.22).rotateZ(u*-.55).translate(u*.035,.24,0)))}let[n,o]=[r[0]-t,r[1]-a];i.add("seat",oe(.2,.19,.055,n,.31,o,18)),i.add("rope",j(new Zt(.197,.014,6,20).rotateX(Math.PI/2).translate(n,.31,o)));for(let l=0;l<3;l++){let h=l*2.094+.5;i.add("leg",j(new De(.024,.02,.32,8).rotateZ(Math.cos(h)*.2).rotateX(-Math.sin(h)*.2).translate(n+Math.cos(h)*.14,.15,o+Math.sin(h)*.14)))}let s=i.build();return s.position.set(t,e,a),s.userData.solids=[{x:t,z:a,r:.2},{x:r[0],z:r[1],r:.2}],s}function Ww({id:e,x:t,z:a,rotation:r=0}){let i={w:1.5,h:.72},n=np(i,()=>mt.boards[e]).board;for(let l of n.children)l.position.y=.98;let o=new Lt({post:["#a5785a","#6d4f58"],cap:["#ffd277","#b5874f"],leaf:["#94c86e","#4f8d68"],petal:["#fff3da","#cdbcc4"],heart:["#fbd98a","#cc9c72"],float:["#f08f7c","#b35f72"],white:["#fffaf0","#c9bfd4"]});for(let l of[-1,1]){o.add("post",oe(.05,.06,1.75,l*(i.w/2+.1),.6,0,9)),o.add("cap",_e(.075,l*(i.w/2+.1),1.5,0,1,1,1,12));for(let h=0;h<5;h++){let c=h*1.9+l;o.add("leaf",_e(.085,l*(i.w/2+.1)+Math.cos(c)*.13,.05,Math.sin(c)*.13,1.2,.8,1,8)),h%2&&o.add("petal",_e(.045,l*(i.w/2+.1)+Math.cos(c)*.16,.14,Math.sin(c)*.16,1,.7,1,8))}}let s=i.w/2+.1;return o.add("post",N(.012,.2,.012,s+.11,1.28,0),N(.14,.03,.03,s+.06,1.39,0)),o.add("float",j(new wt(.06,14,10,0,Math.PI*2,0,Math.PI/2).translate(s+.11,1.13,0))),o.add("white",j(new wt(.06,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2).translate(s+.11,1.13,0))),n.add(o.build()),n.position.set(t,je(t,a),a),n.rotation.y=r,n.userData.solids=[-1,-.5,0,.5,1].map(l=>({x:t+Math.cos(r)*l*.7,z:a-Math.sin(r)*l*.7,r:.14})),n}function Xw(){let e=[[.5,0],[.44,.07],[.3,.135],[.1,.15],[-.1,.11],[-.26,.05],[-.34,.03],[-.42,.085],[-.5,.15]],t=[],a=(...r)=>r.forEach(([i,n])=>t.push(n,0,i));for(let r=0;r+1<e.length;r++){let[[i,n],[o,s]]=[e[r],e[r+1]];a([i,n],[i,-n],[o,s]),a([i,-n],[o,-s],[o,s])}for(let r of[-1,1])a([.2,r*.12],[.02,r*.3],[.04,r*.12]);return new He().setAttribute("position",new Te(t,3))}var jw=-1.25,qw=7;function Yw({water:e,fish:t}){let a=Pt(77),r=Xw(),i=new na(new Float32Array(t),1),n=new na(new Float32Array(t),1);r.setAttribute("aFade",i),r.setAttribute("aSwing",n);let o=new zs(r,oa({name:"shoal",transparent:!0,depthWrite:!1,side:2,vertexHead:`attribute float aFade, aSwing;
varying float vFade;`,vertex:`
        vec3 p = position;
        float back = 0.5 - p.z;                                   // 0 at the nose, 1 at the tail
        p.x += sin(aSwing - back * 4.2) * 0.13 * back * back;
        world = (modelMatrix * instanceMatrix * vec4(p, 1.0)).xyz;
        vFade = aFade;`,fragmentHead:"varying float vFade;",fragment:"color = vec4(0.004, 0.055, 0.085, 0.62 * vFade);"}),t);o.name="shoal",o.renderOrder=6,o.frustumCulled=!1,o.layers.set(1);let s=Array.from({length:t},(v,p)=>{let[y,g]=[a()*Math.PI*2,a()*(e.r-2)];return{x:e.x+Math.cos(y)*g,z:e.z+Math.sin(y)*g,yaw:a()*6.28,speed:.3,pace:.22+a()*.2,size:.55+a()*.4,swing:p,fade:1,who:null,gone:0,hurry:0,seed:a()*50}}),l=v=>s.find(p=>p.who===v),h=v=>{let p=l(v);p&&Object.assign(p,{who:null,hurry:1.2,yaw:p.yaw+Math.PI*(.7+Math.random()*.6)})},c=new it,d=new ta,u=new D(0,1,0),[f,m]=[new D,new D],x=null;return o.userData.update=(v,p=[])=>{let y=ze(v-(x??v),0,.05);x=v,s.forEach((g,_)=>{if(g.gone-=y,g.hurry-=y,g.gone>0&&g.gone<y*2){let T=Math.random()*6.28;Object.assign(g,{x:e.x+Math.cos(T)*2.5,z:e.z+Math.sin(T)*2.5,size:.55+Math.random()*.4})}g.fade=yt(g.fade,g.gone>0?0:1,g.gone>0?14:1.2,y);let S=g.pace,b=g.yaw+(Math.sin(v*.31+g.seed)+Math.sin(v*.83+g.seed*2))*.5*y*3;if(g.who){let[T,A]=[g.spot.x-g.x,g.spot.z-g.z],w=Math.hypot(T,A);g.left-=y;let E=g.size*.5;S=w>E+.05?ze((w-E)/Math.max(g.left-.8,.35),.12,1.7):0,g.dart=Math.max(0,(g.dart??0)-y),g.dart>0&&(S=g.dart>.12?.9:-.6),b=Gr(g.yaw,Math.atan2(T,A),3,y)}else e.distance(g.x,g.z)>jw&&(b=Gr(g.yaw,Math.atan2(e.x-g.x,e.z-g.z),1.6,y));for(let T of p)!T.depth||Math.hypot(T.x-g.x,T.z-g.z)>1.5||(b=Gr(b,Math.atan2(g.x-T.x,g.z-T.z),9,y),g.hurry=Math.max(g.hurry,.3));g.hurry>0&&(S=2.2),g.yaw=b,g.speed=yt(g.speed,S,5,y),g.x+=Math.sin(g.yaw)*g.speed*y,g.z+=Math.cos(g.yaw)*g.speed*y,g.swing+=y*(2.5+Math.abs(g.speed)*11),n.array[_]=g.swing,i.array[_]=g.fade,c.compose(f.set(g.x,e.level+.012,g.z),d.setFromAxisAngle(u,g.yaw),m.setScalar(g.size)),o.setMatrixAt(_,c)}),o.instanceMatrix.needsUpdate=i.needsUpdate=n.needsUpdate=!0},o.userData.shoal={call(v,p,y){if(e.distance(p.x,p.z)>0)return;let g=S=>Math.hypot(S.x-p.x,S.z-p.z),_=l(v)??s.filter(S=>!S.who&&S.gone<=0).sort((S,b)=>g(S)-g(b))[0];_&&Object.assign(_,{who:v,spot:p,left:y})},nibble(v){let p=l(v);p&&(p.dart=.3)},take(v){let p=l(v);p&&Object.assign(p,{who:null,gone:qw})},free:h},o}var $w=26;function wp(e,t){let a=new tt;return e.forEach((r,i)=>{let n=new zd(new yr(r.map(([s,l])=>new le(s,l))),10),o=n.getAttribute("position");for(let s=0;s<o.count;s++)o.setZ(s,.1*o.getX(s)**2-i*.02);n.computeVertexNormals(),a.add(new We(n,pe(t[i],{side:2,emissive:t[i],emissiveIntensity:.32})))}),a}var dc=(e,t,a,r,i,n=18)=>Array.from({length:n+1},(o,s)=>[e+Math.cos(r+(i-r)*s/n)*a,t+Math.sin(r+(i-r)*s/n)*a]),Zw={sao:([e,t,a])=>wp([[...dc(0,-.9,1.75,.35,Math.PI-.35),...dc(0,-1.55,1.95,Math.PI-.55,.55)],[[0,1.2],[.2,.5],[.16,-.2],[0,-.75],[-.16,-.2],[-.2,.5]],dc(0,-.95,.28,0,Math.PI*2)],[e,t,a]),diamond:([e,t,a])=>wp([[[0,1.1],[.8,.25],[0,-1.2],[-.8,.25]],[[0,1.1],[.8,.25],[0,.25]],[[0,.25],[0,-1.2],[-.8,.25]]],[e,t,a])};function Kw({kites:e}){let t=new tt,a=new md({color:"#fff8ea",transparent:!0,opacity:.4}),r=e.map(({at:n,height:o,from:s,shape:l,colours:h,size:c=1},d)=>{let u=Zw[l](h);u.scale.setScalar(c);let f=(l==="sao"?[-1,1]:[0]).map(x=>{let v=new He;v.setAttribute("position",new ht(new Float32Array(156),3)),v.setAttribute("normal",new ht(new Float32Array(156).map((y,g)=>+(g%3==1)),3)),v.setIndex(Array.from({length:25},(y,g)=>[g*2,g*2+1,g*2+2,g*2+2,g*2+1,g*2+3]).flat());let p=new We(v,pe(h[x>0?2:1],{side:2,emissive:h[x>0?2:1],emissiveIntensity:.4}));return p.frustumCulled=!1,t.add(p),{side:x,mesh:p}}),m=new xg(new He().setAttribute("position",new ht(new Float32Array(51),3)),a);return m.frustumCulled=!1,t.add(u,m),{kite:u,tails:f,line:m,at:n,height:o,from:new D(s[0],je(...s)+.5,s[1]),size:c,seed:d*2.4}}),i=new D;return t.userData.update=n=>{for(let{kite:o,tails:s,line:l,at:h,height:c,from:d,size:u,seed:f}of r){let m=n*.32+f;o.position.set(h[0]+Math.sin(m)*3.4,c+Math.sin(m*2)*1.1+Math.sin(n*1.1+f)*.25,h[1]+Math.cos(m*.7)*1.6);let x=Math.cos(m)*.3,v=Math.atan2(d.x-o.position.x,d.z-o.position.z);o.rotation.set(-.5+Math.sin(n*2.3+f)*.05,v,-x,"YXZ"),o.updateMatrixWorld();for(let{side:y,mesh:g}of s){let _=g.geometry.getAttribute("position");i.set(y*.62,y?-.3:-1.15,0).applyMatrix4(o.matrixWorld);for(let S=0;S<$w;S++){let b=S/25,T=i.x+(1.4*b+Math.sin(n*3-b*7+f+y)*.42*b)*u,A=i.y-(4.6*b-Math.sin(n*2.2-b*6+f)*.35*b)*u,w=i.z-(1.6*b+Math.cos(n*2.6-b*6+y)*.3*b)*u,E=.085*u*(1-b*.7);_.setXYZ(S*2,T-E,A,w),_.setXYZ(S*2+1,T+E,A+E*.4,w)}_.needsUpdate=!0}let p=l.geometry.getAttribute("position");for(let y=0;y<=16;y++){let g=y/16;p.setXYZ(y,Ca.lerp(d.x,o.position.x,g),Ca.lerp(d.y,o.position.y,g)-Math.sin(g*Math.PI)*2.2,Ca.lerp(d.z,o.position.z,g))}p.needsUpdate=!0}},t}var _i=e=>new Le(e).toArray();function Sp(e){let t=[],a=[],r=[],i=[];e((o,s,l,h=0)=>{for(let[c,d,u,f,m]of[o,s,l])t.push(c,d,u),a.push(...f),r.push(...m),i.push(h)});let n=new He;return n.setAttribute("position",new Te(t,3)),n.setAttribute("aLit",new Te(a,3)),n.setAttribute("aShade",new Te(r,3)),n.setAttribute("aStalk",new Te(i,1)),n.computeVertexNormals(),n}function Tp(e,t,a,r){let[i,n]=[_i(a),_i(r)];for(let o=0;o<3;o++){let[s,l]=[o/3*Math.PI*2,(o+1)/3*Math.PI*2],h=(c,d)=>[Math.cos(c)*t,d,Math.sin(c)*t,i,n];e(h(s,0),h(s,1),h(l,1),1),e(h(s,0),h(l,1),h(l,0),1)}}var Jw=()=>Sp(e=>{let t=[[0,-.16,"#c9e39a","#4b8d63"],[.14,-.14,"#a7d27c","#3c7f5c"],[.62,-.03,"#86c266","#2f7354"],[1,.05,"#9dd077","#39805a"]],a=(r,i)=>{let[n,o,s,l]=t[r],h=i/18*Math.PI*2,c=r===3?Math.sin(h*5)*.055+Math.sin(h*3+1)*.04:0,d=r&&i%2?.9:1.04;return[Math.cos(h)*n,o+c,Math.sin(h)*n,_i(s).map(u=>u*d),_i(l).map(u=>u*d)]};for(let r=0;r<18;r++){e(a(0,r),a(1,r+1),a(1,r));for(let i=1;i<3;i++)e(a(i,r),a(i,r+1),a(i+1,r+1)),e(a(i,r),a(i+1,r+1),a(i+1,r))}Tp(e,.02,"#8fbf6a","#3c7a52")}),Ep=e=>Sp(t=>{for(let[i,n,o,s,l]of e)for(let h=0;h<i;h++){let c=(h+l)/i*Math.PI*2,[d,u]=[Math.cos(c),Math.sin(c)],f=(m,x)=>{let v=s*Math.sin(Math.PI*Math.min(1,x*.86+.14))**.8*m,p=n*1.25*x**.8,y=.06+Math.sin(p)*o*x+(1-m*m)*.05-x*x*.1*(1-n),g=Math.cos(p)*o*x,_=_i(x>.7?"#ffb3cd":x>.3?"#ffdbe6":"#fff6f0"),S=_i(x>.7?"#e08fb2":"#dcabc8");return[d*y-u*v,g,u*y+d*v,_,S]};for(let[m,x]of[[0,.35],[.35,.72],[.72,1]])for(let[v,p]of[[-1,0],[0,1]])t(f(v,m),f(v,x),f(p,x)),t(f(v,m),f(p,x),f(p,m))}let[a,r]=[_i("#ffd76a"),_i("#b98a45")];for(let i=0;i<8;i++){let n=(o,s,l)=>[Math.cos(o/8*6.283)*s,l,Math.sin(o/8*6.283)*s,a,r];t([0,.27,0,a,r],n(i+1,.15,.25),n(i,.15,.25)),t(n(i,.15,.25),n(i+1,.15,.25),n(i,.07,.02))}Tp(t,.016,"#93c26c","#3c7a52")});function uc(e,t,a,r){let i=new ci;for(let[s,l]of Object.entries(t.attributes))i.setAttribute(s,l);i.setAttribute("aAt",new na(new Float32Array(a.flatMap(s=>[s.x,s.z,s.height])),3)),i.setAttribute("aLook",new na(new Float32Array(a.flatMap(s=>[s.size,s.turn,s.tilt,s.tone])),4));let n=new D;for(let s of a)n.add(new D(s.x,r,s.z));n.divideScalar(a.length||1),i.boundingSphere=new Fa(n,Math.max(0,...a.map(s=>Math.hypot(s.x-n.x,s.z-n.z)))+2);let o=new We(i,oa({name:e,side:2,uniforms:{uLevel:{value:r}},vertexHead:`
        uniform float uLevel;
        attribute vec3 aLit, aShade, aAt;   // aAt: x, z, height of the head over the water
        attribute vec4 aLook;               // size, turn, tilt, tone
        attribute float aStalk;
        varying vec3 vLit, vShade, vNrm, vWorld;
        ${$o}
        ${_l}`,vertex:`
        float c = cos(aLook.y), s = sin(aLook.y);
        mat2 turn = mat2(c, s, -s, c);
        vec2 at = aAt.xy;
        // the taller it stands, the more the wind has of it
        vec2 sway = uWindDir * uWindPower * (gustAt(at) * 0.26 + 0.035 * sin(uTime * 1.5 + aLook.w * 40.0)) * max(aAt.z - 0.05, 0.0) + wakeAt(at) * aAt.z * 0.5;
        float ride = sin(uTime * 1.1 + at.x * 0.9 + at.y * 1.3) * 0.012;
        vec3 foot = vec3(at.x, uLevel + ride, at.y);
        vec3 n = normal;
        if (aStalk > 0.5) {
          float t = position.y;
          world = foot + vec3(position.x, t * aAt.z - 0.25 * (1.0 - t), position.z) + vec3(sway.x, 0.0, sway.y) * t * t;
        } else {
          vec3 p = position * aLook.x;
          p.y *= mix(0.12, 1.0, smoothstep(0.02, 0.35, aAt.z)); // afloat, it lies flat: a dip would fill with water
          p.xz = turn * p.xz; n.xz = turn * n.xz;
          // lean the whole head over, along with the gust
          vec2 lean = vec2(cos(aLook.y * 3.0), sin(aLook.y * 3.0)) * aLook.z + sway * 1.1;
          p.y -= dot(p.xz, lean); n.xz += lean * n.y;
          world = foot + vec3(sway.x, aAt.z + 0.02, sway.y) + p;
        }
        vNrm = n; vWorld = world;
        vLit = aLit * (0.88 + 0.24 * aLook.w); vShade = aShade * (0.88 + 0.24 * aLook.w);`,fragmentHead:`varying vec3 vLit, vShade, vNrm, vWorld;
uniform vec3 uSunDir;`,fragment:`
        vec3 n = normalize(vNrm);
        float facing = dot(n, uSunDir) * (dot(n, cameraPosition - vWorld) > 0.0 ? 1.0 : -0.35);   // undersides glow a little
        float sun = smoothstep(0.02, 0.42, facing) * sunlight(vWorld);
        color = vec4(paint(vLit, vShade, sun), 1.0);`}));return o.layers.set(1),o.matrixAutoUpdate=!1,o}function Qw({water:e=Ne.lake,afloat:t=!1,beds:a,clear:r=[]}){let i=Pt(1203),n=[],o=[],s=[];for(let[h,c,d,u]of a)for(let f=0;f<u;f++){let m=i()*Math.PI*2,x=d*Math.sqrt(i()),[v,p]=[h+Math.cos(m)*x,c+Math.sin(m)*x],y=i(),g=.34+i()*.38,_=e.level-je(v,p);if(e.distance(v,p)>-.5||_<.12||ua(v/3.4+5,p/3.4+2,2)<.4||[0,1,2,3,4,5,6,7].some(b=>Hi(v+Math.cos(b*.785)*(g+.12),p+Math.sin(b*.785)*(g+.12)))||r.some(([b,T,A])=>Math.hypot(v-b,p-T)<A)||n.some(b=>Math.hypot(b.x-v,b.z-p)<(b.size+g)*.62&&Math.abs(b.height-.4)<.6))continue;let S={x:v,z:p,turn:i()*Math.PI*2,tone:i()};t?(y<.16&&o.push({...S,size:.2+i()*.07,height:.05,tilt:0}),n.push({...S,size:g*.8,height:.015,tilt:0})):(y<.1?o.push({...S,size:.34+i()*.12,height:.62+i()*.5,tilt:(i()-.5)*.3}):y<.15&&s.push({...S,size:.3+i()*.08,height:.5+i()*.6,tilt:(i()-.5)*.4}),n.push({...S,size:g,height:y>.7?.015:.2+i()*.56,tilt:y>.7?0:(i()-.5)*.36}))}let l=new tt;return l.add(uc("lotusLeaves",Jw(),n,e.level),uc("lotusFlowers",Ep([[8,.86,1.02,.3,0],[8,.56,.95,.28,.5],[6,.26,.8,.22,.2]]),o,e.level),uc("lotusBuds",Ep([[6,.1,.9,.27,0],[5,.05,.85,.2,.4]]),s,e.level)),l}function e3({x:e,z:t,rotation:a=0,colour:r="coral"}){let i=new Lt({white:["#fffaf0","#c9bfd4"],coral:["#f4a08a","#b56a7c"],mint:["#93d0bd","#5b93a0"],lilac:["#c5b3e6","#8878b4"],foot:["#d6cbbb","#978da0"],ink:["#8a6d6a","#66505e"],leaf:["#94c86e","#4f8d68"],petal:["#fbd98a","#cc9c72"]}),n=(s,l,h,c,d=0)=>{let u=new yr;return u.moveTo(-s/2,d),u.lineTo(s/2,d),u.lineTo(s/2,d+l),h?u.absellipse(0,d+l,s/2,s*.46,0,Math.PI,!1):u.lineTo(-s/2,d+l),j(new Ui(u,{depth:c,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:18}).translate(0,0,-c/2))};i.add("white",n(.5,.42,!1,.17,.1)).add(r,n(.5,.1,!0,.17,.5)).add("foot",n(.66,.12,!1,.32,-.04));for(let s of[-1,1]){let l=h=>j(h.rotateY(s<0?Math.PI:0));for(let h=0;h<5;h++)i.add(r,l(new xr(.036,12).translate(-.1+Math.cos(h*1.257+.3)*.046,.34+Math.sin(h*1.257+.3)*.046,.113)));i.add("petal",l(new xr(.026,12).translate(-.1,.34,.1145))),i.add("ink",l(new _r(.13,.03).translate(.08,.34,.113)),l(new xr(.052,3).translate(.15,.34,.113)))}for(let s=0;s<9;s++){let l=s*2.4;i.add("leaf",_e(.09,Math.cos(l)*.38,.04,Math.sin(l)*.24,1.2,.8,1,8)),s%2&&i.add("petal",_e(.045,Math.cos(l)*.4,.13,Math.sin(l)*.27,1,.7,1,8))}let o=i.build();return o.position.set(e,je(e,t),t),o.rotation.y=a,o}function t3({paths:e}){let t=Pt(88),a={a:["#e6dccb","#a79bb0"],b:["#d9cfc6","#9a90a8"],c:["#eadbc4","#ab98a6"]},r=new Map;for(let n of e){let o=kn(n),s=o.getLength();for(let l=.6;l<s-.4;l+=.62+t()*.14){let h=o.getPointAt(l/s),c=o.getTangentAt(l/s),d=t()<.62;for(let u of d?[-1,1]:[0]){let f=d?.27+t()*.09:.36+t()*.1,m=u*(.36+t()*.08)+(t()-.5)*.16,[x,v]=[h.x-c.z*m,h.z+c.x*m];if(vl(x,v)>.3||Hi(x,v)||hh(x,v)>.5)continue;let p=9+Math.floor(t()*3),[y,g]=[t()*6.28,t()*6.28],_=t()*6.28,S=[(t()-.5)*.06,(t()-.5)*.06],b=(I,z)=>Array.from({length:p},(U,k)=>{let G=k/p*Math.PI*2,q=f*(1+.12*Math.sin(G*2+y)+.07*Math.sin(G*3+g))+I,[te,ne]=[Math.cos(G+_)*q,Math.sin(G+_)*q];return[x+te,je(x,v)+z+te*S[0]+ne*S[1],v+ne]}),[T,A,w]=[b(-.045,.062),b(0,.035),b(.012,-.05)],E=[];for(let I=0;I<p;I++){let z=(I+1)%p;E.push(x,je(x,v)+.066,v,...T[z],...T[I]);for(let[U,k]of[[T,A],[A,w]])E.push(...U[I],...U[z],...k[I],...k[I],...U[z],...k[z])}let C=new He;C.setAttribute("position",new Te(E,3)),C.computeVertexNormals();let R=`${Math.floor(x/24)},${Math.floor(v/24)}`;r.has(R)||r.set(R,new Lt(a)),r.get(R).add("abc"[Math.floor(t()*3)],C)}}}let i=new tt;for(let n of r.values()){let o=n.build({cast:!1});o.layers.set(1),i.add(o)}return i}function a3({x:e,z:t,rotation:a}){let r=new qt({wood:pe("#8c5c3e"),leg:pe("#5f4234")});for(let n=0;n<3;n++)r.add("wood",N(1.7,.06,.14,0,.46,-.16+n*.17));for(let n=0;n<2;n++)r.add("wood",j(new ct(1.7,.15,.05).rotateX(-.2).translate(0,.72+n*.2,-.3-n*.04)));for(let n of[-1,1])r.add("leg",N(.09,.46,.46,n*.7,.22,0),j(new ct(.09,.62,.08).rotateX(-.2).translate(n*.7,.74,-.34)));let i=r.build();return i.position.set(e,je(e,t),t),i.rotation.y=a,i}function r3({x:e,z:t,width:a,depth:r,height:i}){let n=new qt({a:pe("#b98257"),b:pe("#a87049"),c:pe("#c69062"),log:pe("#7d5340"),ring:pe("#d3a877")}),o=r/3;["a","c","b"].forEach((l,h)=>{let c=a+[.04,-.05,.09][h];n.add(l,N(c,.075,o-.018,[.02,-.01,0][h],i-.0375,(h-1)*o)),h!==1&&n.add(l,j(new De(.0375,.0375,c,8).rotateZ(Math.PI/2).translate(0,i-.0375,(h-1)*(o*1.5-.01))))});for(let l of[-1,1]){let h=l*(a/2-.42);n.add("log",j(new De(.17,.19,r*.92,12).rotateX(Math.PI/2).scale(1,1.05,1).translate(h,i-.25,0)));for(let c of[-1,1])n.add("ring",j(new De(.125,.125,.012,12).rotateX(Math.PI/2).translate(h,i-.25,c*r*.463)))}let s=n.build();return s.position.set(e,je(e,t),t),s}function i3({from:[e,t],to:[a,r]}){let i=new qt({wood:pe("#96684a")}),n=Math.hypot(a-e,r-t),o=Math.round(n/2),s=-Math.atan2(r-t,a-e),l=null;for(let h=0;h<=o;h++){let c=e+(a-e)*h/o,d=t+(r-t)*h/o,u=je(c,d);if(i.add("wood",N(.14,1.1,.14,c,u+.45,d)),l)for(let f of[.45,.8]){let m=new ct(n/o,.1,.06);m.rotateZ(Math.atan2(u-l.y,n/o)).rotateY(s).translate((c+l.x)/2,(u+l.y)/2+f,(d+l.z)/2),i.add("wood",j(m))}l={x:c,y:u,z:d}}return i.build()}function n3({clusters:e,scattered:t}){let a=Pt(31),r=[],i=(l,h,c)=>{let d=new O0(c,2),u=d.attributes.position,f=a()*10;for(let m=0;m<u.count;m++){let x=u.getX(m)/c,v=u.getY(m)/c,p=u.getZ(m)/c,y=1+.16*Math.sin(x*3.1+f)*Math.cos(p*2.7+f)+.08*Math.sin(v*5+f*2);u.setXYZ(m,u.getX(m)*y*1.25,u.getY(m)*y*.72,u.getZ(m)*y)}d.computeVertexNormals(),d.rotateY(a()*6.28).translate(l,je(l,h)+c*.16,h),r.push(j(d))},n=(l,h,c)=>{i(l,h,c),i(l+c*1.5,h+c*.5,c*.6),i(l-c*.8,h+c*1.2,c*.45)};e.forEach(l=>n(...l));for(let l=0;l<t;l++){let h=(a()-.5)*170,c=-40+a()*150;qo(h,c)>.05||vl(h,c)>.05||Nu(h,c)<4||i(h,c,.3+a()*.6)}let o=pe("#9b96a8").clone();o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vRN = normal;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRN;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.52, 0.16), smoothstep(0.62, 0.8, normalize(vRN).y) * 0.85);`)};let s=new We(mi(r),o);return s.castShadow=s.receiveShadow=!0,s}var fc=.5,Gl=18,[Hl,Wl]=[.6,.75],Xl=.3,o3=1.36,s3=42,rr={gravel:["#c9bfb0","#8f879b"],sleeper:["#8e6b53","#5c4950"],rail:["#a9aab4","#636681"],plank:["#b8946e","#7a6160"],white:["#fbf4e8","#b9b0c8"],coral:["#c96f5c","#83485a"],iron:["#54555d","#2c2c3b"],steel:["#b4b7bf","#666a82"],wheel:["#a2594a","#5e3442"],green:["#4d7a64","#274a50"],brass:["#d9ae5e","#8d6446"],coal:["#44434b","#23222f"],cream:["#f1e3c4","#a7958f"],coach:["#4f8068","#2b5354"],coachDark:["#2c463f","#1c3036"],ivory:["#f0e0bd","#a8938c"],gilt:["#dcb668","#94704e"],roof:["#8f8781","#57506a"],wood:["#a5744e","#654541"],blind:["#e9d3a4","#a3877c"],pane:["#86aebb","#466a88"],skin:["#f9d9bf","#cf9484"],brown:["#8a5a40","#50353b"],black:["#4c4048","#2e2635"],fair:["#cfa668","#8f6a55"],bead:["#33262c","#271d27"],blush:["#f0a697","#c27f88"],coat1:["#c7785f","#7f4a58"],coat2:["#7fa8b8","#4b6c8c"],coat3:["#dcb265","#97704f"],coat4:["#8f86b5","#574f7c"],coat5:["#e9e0cc","#a69cab"],lamp:["#fff0c0","#ffdf9a",{glow:!0}],tail:["#e8705c","#e8705c",{glow:!0}]},ha=(e,t,a,r,i,n,o=22)=>j(new De(e,t,a,o).rotateX(Math.PI/2).translate(r,i,n)),bi=(e,t,a,r,i,n=18)=>j(new De(e,e,t,n).rotateZ(Math.PI/2).translate(a,r,i));function l3(){let e=new tt,t=Math.round(Et.length/s3);for(let a=0;a<t;a++){let r=new Lt(rr),[i,n]=[a/t*Et.length,(a+1)/t*Et.length],o=Math.round((n-i)/1.2),s=(c,d)=>{let u=[],f=v=>{let p=Et.at(v);return d.map(([y,g])=>[p.x-p.tz*y,p.y+g,p.z+p.tx*y])},m=f(i);for(let v=1;v<=o;v++){let p=f(i+(n-i)*v/o);for(let y=0;y+1<d.length;y++)u.push(...m[y],...m[y+1],...p[y],...p[y],...m[y+1],...p[y+1]);m=p}let x=new He;x.setAttribute("position",new Te(u,3)),x.computeVertexNormals(),r.add(c,x)};s("gravel",[[-2.3,-.14],[-1.45,.13],[1.45,.13],[2.3,-.14]]);for(let c of[-.5,fc])s("rail",[[c-.075,.215],[c-.02,.235],[c-.036,Xl],[c+.036,Xl],[c+.02,.235],[c+.075,.215]]);let l=Math.round((n-i)/.68);for(let c=0;c<l;c++){let d=Et.at(i+(c+.5)/l*(n-i)),u=Math.atan2(d.tx,d.tz),f=(m,x)=>j(m.rotateY(u).translate(d.x,d.y+x,d.z));if(r.add("sleeper",f(new ct(1.95,.13,.23),.155)),qo(d.x,d.z)>.18){r.add("plank",f(new ct(fc*2-.16,.09,.62),.245));for(let m of[-1,1])r.add("plank",f(new ct(.72,.09,.62).translate(m*.9299999999999999,0,0),.245))}}let h=r.build({cast:!1});h.layers.set(1),e.add(h)}return e}function h3(){let e=new Lt(rr,Rr);Jn(e,2.95),Jn(e,-2.95),e.add("iron",me(2.1,.2,9,0,.92,0));for(let c of[-1,1])e.add("iron",fa(c*.8,.82,1.9,c*.8,.46,.7,.022,6),fa(c*.8,.46,.7,c*.8,.46,-.7,.022,6),fa(c*.8,.46,-.7,c*.8,.82,-1.9,.022,6));for(let c=0;c<30;c++)e.add(c%2?"wood":"plank",me(2.24,.06,.29,0,1.03,-4.36+(c+.5)*.291));let t=.7,a=(c,d,u)=>{let f=Math.round((u-d)/.25),m=(u-d)/f;for(let x=0;x<f;x++)e.add("coach",me(.05,.5,m-.014,c*1.12,1.32,d+(x+.5)*m));e.add("gilt",me(.07,.03,u-d,c*1.12,1.585,(d+u)/2)).add("wood",me(.11,.06,u-d,c*1.12,1.93,(d+u)/2)),e.add("ivory",me(.44,.06,u-d-.1,c*.86,1.46,(d+u)/2)).add("wood",me(.06,.34,u-d-.1,c*.7,1.26,(d+u)/2));for(let x=d+.35;x<u-.2;x+=.72)e.add(Math.round(x*10)%2?"coat4":"coat3",j(new ct(.38,.07,.6).translate(c*.87,1.52,x)))};a(-1,-4.3,4.3),a(1,-4.3,-.7),a(1,t,4.3);let r=[-4.3,-2.2,-.7,t,2.2,4.3].flatMap(c=>[[-1.12,c],[1.12,c]]);for(let[c,d]of r)e.add("iron",oe(.035,.035,.98,c,1.49,d,9)).add("gilt",_e(.05,c,1.99,d));for(let c of[-1,1]){for(let d of[1.3,1.6,1.93])e.add(d>1.9?"wood":"iron",me(2.2,d>1.9?.06:.03,d>1.9?.1:.03,0,d,c*4.36));for(let d of[-.75,-.38,0,.38,.75])e.add("iron",oe(.016,.016,.88,d,1.49,c*4.36,6))}e.add("brass",j(new Zt(.19,.022,7,20).rotateX(Math.PI/2).translate(.7,2.02,-4.1)),oe(.02,.02,1,.7,1.52,-4.1,7),me(.36,.02,.03,.7,2.02,-4.1),me(.03,.02,.36,.7,2.02,-4.1));for(let c of[-1,1])e.add("iron",oe(.08,.08,.2,c*.95,2.2,-4.42,12)).add("tail",ha(.06,.06,.03,c*.95,2.2,-4.54,12));for(let c of[.42,.74])e.add("iron",me(.3,.04,1.1,1.05,c,0));is(e,[-4.5,4.5]);let i=e.build(),n={value:0},o=new Lt({...rr,mint:["#a9d3bd","#6f958f"]},{material:Zo(n)});for(let c=0;c<20;c++){let[d,u]=[-4.6+c/20*9.2,-4.6+(c+1)/20*9.2],f=c%2?"mint":"cream";o.add(f,jl(1.3,.36,2.92,d,u));for(let m of[-1,1])o.add(f,Aa([[d,2.96],[u,2.96],[u,2.8],[(d+u)/2,2.72],[d,2.8]],-.012,.012).rotateY(-Math.PI/2).translate(m*1.29,0,0))}for(let c of[-1,1])o.add("cream",Aa([[-1.28,2.9],[1.28,2.9],[.8,3.14],[0,3.27],[-.8,3.14]],c*4.58-.015,c*4.58+.015));for(let[c,d]of r)o.add("iron",oe(.033,.033,.98,c,2.46,d,9));let s=o.build();i.add(s);let l=new Lt(rr,Rr);for(let c=0;c<5;c++)l.add("coach",me(.05,.5,t*.4-.014,0,1.32,(c+.5)*t*.4));l.add("gilt",me(.07,.03,t*2,0,1.585,t)).add("iron",me(.04,.04,t*2,0,1.9,t)).add("iron",me(.03,.34,.03,0,1.74,.05),me(.03,.34,.03,0,1.74,t*2-.05));let h=l.build();return h.position.set(1.12,0,-.7),i.add(h),{mesh:i,gate:h,canopy:{mesh:s,gone:n}}}function c3(e,t,a){let r=Et.at(t),i=new tt,n=new Lt(rr,Rr);n.add("white",oe(.06,.07,1.5,0,.72,0,12)).add("iron",N(.34,.2,.34,0,.02,0),N(.24,.3,.22,0,1.08,0),oe(.1,.14,.06,0,1.76,0,12),oe(.04,.08,.14,0,1.5,0,12)).add("lamp",_e(.085,0,1.64,0));let o=new Lt(rr,Rr);for(let l=0;l<7;l++)o.add(l%2?"coral":"white",N(.4,.1,.035,.3+l*.4,0,0));o.add("iron",N(.5,.2,.1,-.3,0,0));let s=o.build();return s.position.y=1.08,i.add(n.build(),s),i.position.set(r.x-r.tz*2.9*a-r.tx*1.6*a,r.y-.02,r.z+r.tx*2.9*a-r.tz*1.6*a),i.rotation.y=Math.atan2(-r.tz,r.tx)+(a<0?Math.PI:0),e.add(i),l=>s.rotation.z=(1-l)*1.38}function Ap(e,t,a,r,[i,n],o,s=null){let[l,h]=[`coat${1+Math.floor(o()*5)}`,["brown","black","fair"][Math.floor(o()*3)]],c=.2+o()*.035,d=a+.2+c;e.add(l,_e(.2,t,a+.04,r,1,1.1,1,9)).add("skin",_e(c,t,d,r,1.04,.96,1.04,14)),e.add(h,_e(c*1.07,t-i*c*.2,d+c*.2,r-n*c*.2,1.04,.92,1.04,14));for(let u of[-1,1]){let f=(m,x,v,p,y)=>_e(p,t+i*c*m-n*x*u*c,d+v*c,r+n*c*m+i*x*u*c,1,y,1,7);e.add("bead",f(.97,.34,-.12,.024,1.5)).add("blush",f(.88,.56,-.38,.034,.6))}s&&e.add(s,oe(c*.95,c*1.06,.13,t,d+c*.95,r,20),j(new De(c*.62,c*.62,.03,18).translate(t+i*c*.85,d+c*.72,r+n*c*.85)))}var Rr={material:Jx},fa=(e,t,a,r,i,n,o,s=8)=>{let[l,h]=[new D(e,t,a),new D(r,i,n)],c=new De(o,o,l.distanceTo(h),s);return c.applyQuaternion(new ta().setFromUnitVectors(new D(0,1,0),h.clone().sub(l).normalize())),j(c.translate(...l.add(h).multiplyScalar(.5)))},pc=(e,t)=>j(new Ud(new Cn(e.map(a=>new D(...a))),e.length*6,t,8)),Rp=(e,t,a,r,i)=>j(new Zt(e,t,6,22).rotateY(Math.PI/2).translate(a,r,i)),me=(e,t,a,r,i,n)=>N(e,t,a,r,i,n),jl=(e,t,a,r,i)=>{let n=(o,s)=>Array.from({length:17},(l,h)=>[(h/8-1)*o,s+t*(1-(h/8-1)**2)]);return Aa([...n(e,a),...n(e-.03,a-.06).reverse()],r,i)};function mc(e,t,{spokes:a=0,y:r=0,z:i=0}={}){e.add("steel",bi(.055,fc*2,0,r,i,10));for(let n of[-1,1]){let o=n*.53;if(e.add("steel",Rp(t-.035,.045,o,r,i),bi(t-.01,.03,o-n*.055,r,i,22)),!a){e.add("iron",bi(t*.9,.05,o,r,i,18)).add("steel",bi(t*.26,.14,o+n*.02,r,i,10));continue}e.add("wheel",Rp(t-.1,.035,o,r,i),bi(t*.2,.13,o,r,i,16));for(let l=0;l<a;l++){let h=l/a*Math.PI*2;e.add("wheel",fa(o,r,i,o,r+Math.cos(h)*(t-.08),i+Math.sin(h)*(t-.08),.022,6))}let s=new De(t-.09,t-.09,.05,14,1,!1,Math.PI*.72,Math.PI*.56).rotateZ(Math.PI/2);e.add("wheel",j(s.rotateX(n>0?0:Math.PI/2).translate(o,r,i)))}}function Jn(e,t,a=.38,r=.72){for(let i of[-1,1])mc(e,a,{y:a,z:t+i*r});for(let i of[-1,1]){e.add("iron",me(.09,.16,r*2+.5,i*.68,a+.06,t),me(.12,.3,.34,i*.7,a+.02,t));for(let n of[-1,1])e.add("iron",me(.14,.26,.24,i*.7,a,t+n*r));for(let n of[-.1,.1])e.add("steel",oe(.05,.05,.24,i*.72,a+.06,t+n,6))}e.add("iron",me(1.3,.14,.4,0,a+.18,t))}var is=(e,t)=>{for(let a of t){let r=Math.sign(a);e.add("iron",me(.2,.2,.34,0,.62,a+r*.12),me(.28,.26,.1,0,.62,a+r*.3));for(let i of[-1,1])e.add("iron",ha(.06,.06,.24,i*.72,.72,a+r*.1,10),ha(.17,.17,.035,i*.72,.72,a+r*.24,18))}},Qn=.56,Cp=.2,on=[1.3,.05,-1.2];function d3(){let e=new Lt(rr,Rr);e.add("iron",me(.82,.42,7,0,.86,.1)),mc(e,.36,{y:.36,z:2.75}),e.add("iron",me(1,.14,.7,0,.5,2.75)),e.add("wheel",me(2.1,.34,.12,0,.8,3.62)).add("cream",me(2.12,.03,.13,0,.96,3.62)),is(e,[3.6]);for(let i=-4;i<=4;i++)e.add("iron",fa(i*.2,.62,3.68,i*.24,.14,3.98-Math.abs(i)*.05,.028,6));e.add("iron",fa(-1,.14,3.8,0,.14,4.02,.03),fa(1,.14,3.8,0,.14,4.02,.03));for(let i of[-1,1]){e.add("iron",ha(.29,.29,.9,i*.92,.72,2.35,24),me(.4,.34,.84,i*.86,1.05,2.35),ha(.1,.1,1.06,i*.92,1.12,2.35,12)),e.add("steel",ha(.3,.3,.05,i*.92,.72,2.81,24),ha(.3,.3,.05,i*.92,.72,1.9,24)),e.add("iron",me(.1,.06,1,i*.92,.86,1.45),me(.08,.06,1,i*.92,.58,1.45)),e.add("iron",pc([[i*.5,1.9,2.75],[i*.78,1.65,2.7],[i*.88,1.3,2.5]],.09)),e.add("iron",me(.62,.05,5.1,i*.92,1.36,.95)).add("wheel",me(.03,.12,5.1,i*1.225,1.33,.95));for(let n of[.45,.85])e.add("iron",me(.3,.04,.34,i*1.1,n,-1.95));e.add("iron",me(.04,.9,.04,i*1.22,.86,-1.8),me(.04,.9,.04,i*1.22,.86,-2.1)),e.add("steel",fa(i*.78,2.42,2.9,i*.82,2.46,-1.3,.018,6));for(let n of[2.7,1.4,.1,-1.1])e.add("steel",fa(i*.6,2.36,n,i*.8,2.43,n,.014,5));e.add("iron",pc([[i*.2,2.9,.1],[i*.6,2.6,.15],[i*.74,2,.3],[i*.66,1.35,.4]],.028),pc([[i*.68,1.75,2.4],[i*.78,1.72,.6],[i*.78,1.74,-1.4]],.04))}e.add("iron",ha(.17,.17,1.3,.96,1.1,-.3,16),oe(.15,.15,.62,-.98,1.72,1.5,14),oe(.18,.18,.08,-.98,2.05,1.5,14)),e.add("green",ha(.64,.71,4.1,0,2.06,.5,34)).add("iron",ha(.665,.665,.95,0,2.06,2.95,34));for(let[i,n]of[[2.46,.66],[1.5,.668],[.5,.684],[-.5,.7],[-1.5,.716]])e.add("brass",ha(n,n,.045,0,2.06,i,34));e.add("steel",ha(.675,.675,.05,0,2.06,3.42,34));for(let i=0;i<26;i++)e.add("iron",_e(.018,Math.cos(i/26*6.283)*.6,2.06+Math.sin(i/26*6.283)*.6,3.45,1,1,.7,6));e.add("iron",me(1.25,.5,.9,0,1.42,2.95)),e.add("iron",j(new wt(.52,28,10,0,Math.PI*2,0,Math.PI/2).scale(1,.2,1).rotateX(Math.PI/2).translate(0,2.06,3.43)));for(let i of[1.9,2.22])e.add("steel",me(.86,.045,.03,.06,i,3.52));e.add("steel",ha(.05,.05,.1,0,2.06,3.56,12),fa(0,2.06,3.62,.13,1.95,3.62,.014),fa(0,2.06,3.6,-.13,1.95,3.6,.014)),e.add("wheel",me(.46,.15,.03,0,1.7,3.5)).add("brass",me(.5,.19,.02,0,1.7,3.49));for(let i of[-.13,-.045,.045,.13])e.add("cream",me(.045,.085,.02,i,1.7,3.515));e.add("iron",ha(.19,.16,.3,0,2.86,3.3,20),me(.2,.16,.2,0,2.7,3.28)).add("brass",ha(.2,.2,.04,0,2.86,3.45,20)).add("lamp",ha(.165,.165,.02,0,2.86,3.475,20)),e.add("iron",oe(.2,.25,.75,0,2.98,2.82,22),oe(.27,.2,.1,0,3.38,2.82,22),oe(.27,.27,.05,0,3.45,2.82,22),oe(.28,.36,.12,0,2.7,2.82,22)),e.add("green",oe(.28,.31,.34,0,2.82,1.35,22),_e(.28,0,2.99,1.35,1,.5,1,18)).add("green",oe(.3,.34,.42,0,2.86,-.1,22)).add("brass",_e(.3,0,3.07,-.1,1,.62,1,20),oe(.315,.315,.04,0,3.05,-.1,22));for(let i of[-.12,.12])e.add("brass",oe(.045,.055,.3,i,2.9,-1.05,10));e.add("brass",oe(.035,.035,.26,.3,2.86,-1.35,8),oe(.055,.055,.12,.3,3.02,-1.35,10)),e.add("green",me(1.36,1.1,1.2,0,1.75,-1.35));let[t,a]=[-1.75,-3.35],r=(t+a)/2;for(let i of[-1,1]){e.add("green",me(.06,.86,t-a,i*1.12,1.6,r),me(.06,.2,t-a,i*1.12,2.92,r));for(let n of[t-.05,r,a+.05])e.add("green",me(.07,.85,.11,i*1.12,2.42,n));e.add("brass",me(.02,.025,t-a-.1,i*1.155,1.98,r),me(.02,.025,t-a-.1,i*1.155,1.28,r)).add("wood",me(.14,.05,t-a-.1,i*1.14,2.05,r)),e.add("pane",ha(.2,.2,.03,i*.78,2.6,t+.03,20)).add("brass",j(new Zt(.2,.025,8,24).translate(i*.78,2.6,t+.04)))}e.add("green",me(2.24,.5,.06,0,1.45,t),me(.62,1.3,.06,-.8,2.3,t-.02),me(.62,1.3,.06,.8,2.3,t-.02),me(2.2,.3,.06,0,2.9,t)),e.add("iron",me(2.2,.08,1.6,0,1.2,r),me(1.1,1.2,.1,0,2,t-.06));for(let[i,n]of[[-.25,2.3],[.2,2.42],[0,2.15],[.32,2.1]])e.add("brass",ha(.07,.07,.05,i,n,t-.14,12));e.add("roof",jl(1.24,.34,2.98,a-.25,t+.12),me(.6,.08,.6,0,3.34,r));for(let i of[t,a+.04])e.add("green",Aa([[-1.12,2.95],[1.12,2.95],[.7,3.16],[0,3.26],[-.7,3.16]],i-.04,i));return is(e,[-3.5]),Ap(e,.86,2.06,-2.45,[.35,.94],Pt(4),"iron"),e.build()}function u3(){let e=new tt,t=on.map(r=>{let i=new Lt(rr,Rr);mc(i,Qn,{spokes:13});let n=i.build();return n.position.set(0,Qn,r),e.add(n),n}),a=[-1,1].map(r=>{let i=r*.6799999999999999,n=new Lt(rr,Rr);n.add("steel",me(.05,.1,on[0]-on[2],i,0,(on[0]+on[2])/2));for(let l of on)n.add("steel",bi(.1,.08,i,0,l,14)).add("brass",bi(.05,.1,i+r*.01,0,l,10));let o=n.build(),s=new Lt(rr,Rr).add("steel",me(.05,.09,1.5,0,0,.75),bi(.11,.08,0,0,0,14),me(.12,.26,.2,0,0,1.5)).build();return e.add(o,s),{s:r,x:i+r*.08,coupling:o,main:s}});return{group:e,turn(r){for(let i of t)i.rotation.x=r;for(let{s:i,x:n,coupling:o,main:s}of a){let l=r+(i>0?0:Math.PI/2),[h,c]=[Math.cos(l)*Cp,Math.sin(l)*Cp];o.position.set(0,Qn+h,c),s.position.set(n,Qn+h,on[1]+c),s.rotation.x=-Math.asin((.15999999999999992-h)/1.5)}}}}function f3(){let e=new Lt(rr,Rr);Jn(e,1.15,.36,.5),Jn(e,-1.15,.36,.5),e.add("iron",me(1.9,.2,4,0,.86,0)),e.add("green",me(2.14,1.15,3.8,0,1.52,0)).add("brass",me(2.17,.03,3.83,0,1.98,0),me(2.17,.03,3.83,0,1.08,0));for(let a of[-1,1])e.add("green",j(new ct(.05,.42,3.8).rotateZ(-a*.18).translate(a*1.1,2.26,0)));e.add("green",me(2.14,.4,.06,0,2.26,-.9));for(let a=0;a<13;a++)for(let r of[-1,1])for(let i of[1.16,1.9])e.add("green",_e(.018,r*1.075,i,-1.75+a*.29,.6,1,1,5));let t=Pt(15);for(let a=0;a<74;a++){let[r,i]=[(t()-.5)*1.8,-.75+t()*2.5];e.add("coal",j(new O0(.15+t()*.13,0).rotateX(t()*6).rotateY(t()*6).translate(r,2.12+(1-(r/1.05)**2)*.42*(1-Math.abs(i-.5)/2.2)+t()*.08,i)))}e.add("iron",oe(.26,.26,.1,0,2.14,-1.4,18));for(let a of[-1,1])e.add("steel",fa(a*.9,.5,-1.97,a*.9,2.1,-1.97,.02,6));return is(e,[-2]),e.build()}function Pp(e){let t=new Lt(rr,Rr),a=Pt(e),[r,i,n]=[7.4,3.7,1.14];Jn(t,2.95),Jn(t,-2.95),t.add("iron",me(2.1,.2,9,0,.92,0));for(let o of[-1,1]){t.add("iron",fa(o*.8,.82,1.9,o*.8,.46,.7,.022,6),fa(o*.8,.46,.7,o*.8,.46,-.7,.022,6),fa(o*.8,.46,-.7,o*.8,.82,-1.9,.022,6)),t.add("iron",me(.4,.34,.9,o*.72,.66,o*.4));for(let s=0;s<30;s++)t.add("coach",me(.05,.82,r/30-.018,o*n,1.43,-i+(s+.5)*(r/30)));t.add("coachDark",me(.03,.84,r,o*(n-.03),1.43,0)).add("gilt",me(.02,.035,r,o*(n+.03),1.78,0),me(.02,.025,r,o*(n+.03),1.1,0)),t.add("wood",me(.13,.06,r,o*n,1.87,0)).add("ivory",me(.07,.34,r,o*n,2.85,0));for(let s=0;s<=8;s++)t.add("ivory",me(.075,.86,s%8?.17:.3,o*n,2.28,Math.min(i-.15,Math.max(.15-i,-i+r/8*s))));for(let s=0;s<8;s++){let l=-i+(s+.5)*(r/8),h=a()<.3?.16+a()*.2:.07;t.add("blind",me(.02,h,.76,o*(n-.03),2.7-h/2,l)).add("wood",me(.04,.03,.76,o*(n-.02),2.7-h,l)),a()<.5&&Ap(t,o*.7,1.78,l+(a()-.5)*.2,[o*.9,(a()-.5)*.8],a)}}t.add("wood",me(2.2,.06,r,0,1.05,0));for(let o=0;o<8;o++)for(let s of[-1,1])t.add("wood",me(.8,.95,.07,s*.62,1.5,-i+(o+.02)*(r/8)));for(let o of[-1,1]){let s=o*i;t.add("coach",me(.72,.84,.06,-.78,1.45,s),me(.72,.84,.06,.78,1.45,s)).add("ivory",me(.72,1.15,.06,-.78,2.44,s),me(.72,1.15,.06,.78,2.44,s),me(2.28,.34,.06,0,2.86,s)),t.add("pane",me(.4,.6,.08,-.76,2.3,s),me(.4,.6,.08,.76,2.3,s)).add("wood",me(.8,1.66,.05,0,1.86,s)).add("pane",me(.46,.62,.07,0,2.24,s)),t.add("wood",me(2.2,.06,.82,0,1.03,s+o*.42));for(let l of[-1.04,-.42,.42,1.04])t.add("iron",fa(l,1.05,s+o*.8,l,Math.abs(l)>1?2.95:1.8,s+o*.8,.028,8));for(let l of[1.42,1.8])for(let h of[-1,1])t.add("iron",fa(h*.42,l,s+o*.8,h*1.04,l,s+o*.8,.022,6));for(let l of[-1,1])for(let h of[.42,.74])t.add("iron",me(.3,.04,.5,l*1.05,h,s+o*.46))}t.add("roof",jl(1.26,.34,2.99,-4.6,4.6)).add("wood",me(.05,.1,9.2,1.22,2.93,0),me(.05,.1,9.2,-1.22,2.93,0)),t.add("ivory",me(.86,.2,6.6,0,3.36,0)).add("roof",jl(.52,.1,3.46,-3.42,3.42));for(let o of[-i,i])t.add("ivory",Aa([[-1.14,3],[1.14,3],[.7,3.2],[0,3.3],[-.7,3.2]],o-.03,o+.03));for(let o=0;o<9;o++)for(let s of[-1,1])t.add("pane",me(.02,.12,.5,s*.44,3.36,-2.96+o*.74));for(let o of[-2.2,0,2.2])t.add("iron",oe(.07,.07,.14,0,3.6,o,10),oe(.12,.14,.05,0,3.68,o,12));return is(t,[4.5,-4.5]),t.build()}function p3(){let e=new zs(mi([[0,0,0,.72],[.55,.12,.1,.5],[-.5,.05,.22,.52],[.08,.48,-.12,.5],[-.1,-.1,-.55,.48],[.2,-.22,.5,.46]].map(([i,n,o,s])=>_e(s,i,n,o,1,1,1,11))),new ev({color:"#f2f1ee",emissive:"#d3d8e0",emissiveIntensity:.6}),40);e.frustumCulled=!1,e.matrixAutoUpdate=!1;let t=Array.from({length:40},()=>({age:9,life:1,x:0,y:0,z:0,size:0,vx:0,vz:0,spin:0})),a=new aa,r=0;return{mesh:e,blow(i,n,o,s,l,h){Object.assign(t[r++%40],{age:0,life:2.6+Math.random()*1.1,x:i,y:n,z:o,size:h,vx:s,vz:l,spin:Math.random()*6})},update(i){t.forEach((n,o)=>{n.age+=i;let s=Math.min(1,n.age/n.life),l=Math.exp(-i*1.8);n.vx*=l,n.vz*=l,n.x+=(n.vx+.9)*i,n.z+=(n.vz+.35)*i,n.y+=(2.1-1.2*s)*i,a.position.set(n.x,n.y,n.z),a.rotation.set(n.spin,n.spin*2,0),a.scale.setScalar(Math.max(1e-4,n.size*(.35+1.25*Math.sqrt(s))*(1-Je(.55,1,s)))),a.updateMatrix(),e.setMatrixAt(o,a.matrix)}),e.instanceMatrix.needsUpdate=!0}}}function m3({speed:e,crossing:t,arrives:a,station:r}){let i=new tt;i.add(l3());let n=h3(),o=[[d3(),1.9,7.7],[f3(),1.15,4.5],[Pp(7),2.95,9.7],[Pp(19),2.95,9.7],[n.mesh,2.95,9.7]],s=u3();o[0][0].add(s.group),i.add(...o.map(([G])=>G));let l=p3();i.add(l.mesh);let h=Et.nearest(...t),c=[1,-1].map(G=>c3(i,h,G)),d=o.reduce((G,[,,q])=>G+q,0),u=G=>(G%Et.length+Et.length)%Et.length,f={time:e/Hl,way:e**2/(2*Hl)},m={time:e/Wl,way:e**2/(2*Wl)},x=(Et.length-f.way-m.way)/e,v=Gl+f.time+x+m.time,p=u(Et.nearest(...r)+d-4.85),y=G=>{let q=(G%v+v)%v;if(q<Gl)return{at:p,pace:0,leaves:Gl-q,due:0};let te=Math.ceil(v-q),ne=q-Gl;return ne<f.time?{at:u(p+.5*Hl*ne*ne),pace:Hl*ne,leaves:0,due:te}:(ne-=f.time,ne<x?{at:u(p+f.way+e*ne),pace:e,leaves:0,due:te}:(ne=v-q,{at:u(p-.5*Wl*ne*ne),pace:Wl*ne,leaves:0,due:te}))},g=u(h-a*e),_=e,S=null,b=0,T=0,A=!1,w=!1,E=!1,C=new D,R=[],I=G=>{let q=g;o.forEach(([ce,be,Z],V)=>{let[K,ie]=[Et.at(q-Z/2+be),Et.at(q-Z/2-be)],re=Math.sin(G*4.1+V*1.7)*.006*(_/e);ce.position.set((K.x+ie.x)/2,(K.y+ie.y)/2+Xl+Math.abs(Math.sin(G*5.3+V))*.008*(_/e),(K.z+ie.z)/2),ce.rotation.set(Math.asin(ze((ie.y-K.y)/(2*be),-1,1)),Math.atan2(K.x-ie.x,K.z-ie.z),re,"YXZ"),R[V]=[ce.position.x,ce.position.z,Z/2+.2],q-=Z}),s.turn(g/Qn);let{position:te,rotation:ne}=n.mesh;Object.assign(z,{x:te.x,z:te.z,heading:ne.y,floor:te.y-Xl+o3})},z={x:0,z:0,heading:0,floor:0},U=0,k={chuffed:!1,calling:!1,cars:o.map(([G])=>G),car:z,canopy:n.canopy,halted:!1,leaves:0,due:0,position:o[0][0].position,cue(G){g=u(h+(G-a)*e),_=e,A=!0,w=E=!1},clock:Date.now,blocks:(G,q)=>R.some(([te,ne,ce],be)=>{let Z=o[be][0].rotation.y,[V,K]=[G-te,q-ne];return Math.abs(V*Math.cos(Z)-K*Math.sin(Z))<1.4&&Math.abs(V*Math.sin(Z)+K*Math.cos(Z))<ce})};return i.userData.train=k,i.userData.update=(G,q=[])=>{let te=ze(G-(S??G),0,.1);if(S=G,k.calling=!1,A)Object.assign(k,{halted:!1,leaves:0,due:0});else{let Z=q.some(({x:ie,z:re,ground:de})=>{if(Et.distance(ie,re)>2.2)return!1;let Ee=Et.nearest(ie,re);return u(Ee-g)<17&&(de??0)-Et.at(Ee).y<.6}),V=y(k.clock()/1e3);w||(g=V.at,_=V.pace),w=!0;let K=u(V.at-g+Et.length/2)-Et.length/2;Z&&!E&&(k.calling=!0),E=Z,!Z&&Math.abs(K)<.5&&Math.abs(_-V.pace)<1.2?(g=u(g+K),_=V.pace):(_=yt(_,Z?0:ze(V.pace+K*.3,0,e*1.5),Z?2.6:1.4,te),g=u(g+_*te)),V.leaves&&V.leaves<1.6&&k.leaves>=1.6&&(k.calling=!0),Object.assign(k,{leaves:V.leaves,due:V.due,halted:V.leaves>.8&&Math.abs(K)<.4})}U=yt(U,+!!k.halted,5,te),n.gate.rotation.y=U*1.9,I(G);let ne=u(h-g),ce=ne<36||ne>Et.length-d-1;ce&&T<.02&&te>0&&(k.calling=!0),T=ze(T+(ce?te:-te)*.8,0,1),c.forEach(Z=>Z(Je(0,1,T)));let be=Math.floor(g/(Math.PI*2*Qn/4));if(k.chuffed=be!==b&&te>0&&_>.4,k.chuffed&&be%2){let[Z]=o[0];Z.updateWorldMatrix(!1,!1),C.set(0,3.6,2.82).applyMatrix4(Z.matrixWorld),l.blow(...C,Math.sin(Z.rotation.y)*_*.55,Math.cos(Z.rotation.y)*_*.55,.95+Math.random()*.4)}b=be,l.update(te),A=!1},I(0),i}function sn([e,t,a],[r,i,n],o,s=7){let[l,h]=[new D(e,t,a),new D(r,i,n)],c=new De(o,o,l.distanceTo(h),s);return c.applyQuaternion(new ta().setFromUnitVectors(new D(0,1,0),h.clone().sub(l).normalize())),j(c.translate((e+r)/2,(t+i)/2,(a+n)/2))}function g3({decks:e,rails:t=!0}){let a=Pt(5),r=new qt({a:pe("#c8b493"),b:pe("#b9a382"),c:pe("#d3c1a1"),beam:pe("#8d7558"),bamboo:pe("#c6bd6b"),joint:pe("#9c9350"),tie:pe("#e9d7ab")}),i=["a","b","c"];for(let{x:n,z:o,width:s,depth:l,y:h}of e){let c=l>s,[d,u]=c?[l,s]:[s,l],f=Math.round(d/.3);for(let x=0;x<f;x++){let v=-d/2+(x+.5)*(d/f),p=u+(a()-.5)*.1,y=d/f-.03,g=h-.045+(a()-.5)*.012;r.add(i[Math.floor(a()*3)],c?N(p,.07,y,n,g,o+v):N(y,.07,p,n+v,g,o))}for(let x of[-1,1])r.add("beam",c?N(.12,.14,l,n+x*(s/2-.2),h-.15,o):N(s,.14,.12,n,h-.15,o+x*(l/2-.2)));let m=.62;for(let[x,v]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){let p=[n+x[0]*s/2,o+x[1]*l/2],y=[n+v[0]*s/2,o+v[1]*l/2],g=Math.hypot(y[0]-p[0],y[1]-p[1]),[_,S]=[(y[0]-p[0])/g,(y[1]-p[1])/g],[b,T]=[S,-_],A=Math.max(1,Math.round(g/1.15)),w=C=>[p[0]+g*C*_/A,p[1]+g*C*S/A],E=C=>{let[R,I]=w(C+.5);return Hi(R+b*.2,I+T*.2)||je(R+b*.4,I+T*.4)>Yr(R+b*.4,I+T*.4)+.1};for(let C=0;C<A;C++){if(E(C))continue;let[R,I]=[w(C),w(C+1)];if(t){for(let z of[m,m*.52])r.add("bamboo",sn([R[0],h+z,R[1]],[I[0],h+z,I[1]],z===m?.034:.024));for(let z of[R,I]){let U=Math.max(je(z[0],z[1]),Ja-2)-.3;r.add("bamboo",sn([z[0],U,z[1]],[z[0],h+m+.1,z[1]],.045)),r.add("joint",oe(.05,.05,.025,z[0],h+.28,z[1],8)),r.add("tie",oe(.056,.056,.07,z[0],h+m,z[1],8))}}else for(let[z,U]of[[C,R],[C+1,I]]){let k=z===0||z===A,G=h+(k?.34:.03);r.add("beam",sn([U[0],je(U[0],U[1])-.3,U[1]],[U[0],G,U[1]],k?.07:.055,9)),k&&r.add("tie",oe(.083,.083,.07,U[0],G-.13,U[1],10),oe(.078,.07,.03,U[0],G,U[1],10))}}}}return r.build()}function v3({x:e,z:t}){let a=1.02,r=new qt({weave:La("#c79a5f","y",.09,.22),inside:pe("#e0bd86",{side:2}),rim:pe("#a87643"),bind:pe("#f0dcae"),seat:pe("#b98552"),oar:pe("#cfa873")}),i=(o,s)=>j(new js(s.map(([l,h])=>new le(l*o,h)),30));r.add("weave",i(a,[[0,0],[.42,.02],[.74,.11],[.93,.3],[1,.52]])),r.add("inside",i(.97,[[0,.23],[.8,.23],[.95,.34],[1,.53]])),r.add("rim",j(new Zt(a,.05,7,34).rotateX(Math.PI/2).translate(0,.53,0)));for(let o=0;o<12;o++)r.add("bind",j(new Zt(.062,.02,5,8).rotateY(-(o/12)*Math.PI*2+Math.PI/2).rotateY(Math.PI/2).translate(Math.cos(o/12*6.283)*a,.53,Math.sin(o/12*6.283)*a)));r.add("seat",N(a*1.72,.05,.26,0,.34,0)),r.add("oar",sn([-.5,.4,-.75],[.85,.72,.95],.026),j(new wt(.2,10,6).scale(.75,.16,1.5).rotateY(-.87).translate(1.02,.76,1.15)));let n=r.build();return n.position.set(e,Ja-.14,t),n.userData.solids=[{x:e,z:t,r:a}],n.userData.update=o=>{n.position.y=Ja-.14+Math.sin(o*1.1)*.02,n.rotation.set(Math.sin(o*.8)*.03,Math.sin(o*.13)*.5,Math.cos(o*.7)*.03)},n}function x3({x:e,z:t,rotation:a=0}){let r=new qt({stone:pe("#c9bfae"),floor:pe("#c9a679"),post:pe("#a5694a"),rail:pe("#b97c56"),thatch:La("#dcb56c","y",.16,.16),under:pe("#9a7346"),lantern:new Zs({color:"#ffb9a0",emissive:"#ff9a72",emissiveIntensity:.25}),cap:pe("#7c4f3c")}),i=(d,u)=>[Math.cos(u/6*Math.PI*2)*d,Math.sin(u/6*Math.PI*2)*d];r.add("stone",oe(2.75,2.95,.5,0,.05,0,6),oe(1.1,1.2,.22,2.9,0,0,8)),r.add("floor",oe(2.6,2.6,.1,0,.34,0,6));for(let d=0;d<6;d++){let[u,f]=i(2.25,d),[m,x]=i(2.25,d+1);r.add("post",oe(.09,.11,2.5,u,1.6,f,8)),d!==0&&d!==5&&(r.add("rail",sn([u,.95,f],[m,.95,x],.045),sn([u,.62,f],[m,.62,x],.03)),r.add("floor",j(new ct(2.1,.06,.36).rotateY(-Math.atan2(x-f,m-u)).translate((u+m)/2*.9,.72,(f+x)/2*.9))));let[v,p]=i(2.75,d+.5);r.add("lantern",_e(.17,v,2.45,p,1,1.15,1,10)),r.add("cap",oe(.07,.07,.04,v,2.66,p,8),oe(.07,.07,.04,v,2.25,p,8),oe(.008,.008,.25,v,2.78,p,4))}let n=(d,u,f,m,x)=>{let v=[],p=(g,_)=>{let S=g/36*Math.PI*2,b=Math.abs(Math.cos(S*3))**6,T=_/6,A=d+(u-d)*T;return[Math.cos(S)*A*(1+.07*b*(1-T)),f+(m-f)*T**1.35+.16*b*(1-T)**3,Math.sin(S)*A*(1+.07*b*(1-T))]};for(let g=0;g<36;g++)for(let _=0;_<6;_++)v.push(...p(g,_),...p(g,_+1),...p(g+1,_+1),...p(g,_),...p(g+1,_+1),...p(g+1,_));let y=new He;y.setAttribute("position",new Te(v,3)),y.computeVertexNormals(),r.add(x,y)};n(3.35,1.15,2.72,3.85,"thatch"),r.add("under",oe(3.1,3.2,.1,0,2.74,0,36),oe(1,1,.4,0,3.9,0,12)),n(1.75,.05,3.98,5.15,"thatch"),r.add("under",oe(1.6,1.65,.07,0,4,0,36)),r.add("cap",_e(.16,0,5.22,0,1,1.2,1,10));let o=r.build();o.position.set(e,je(e,t)-.05,t),o.rotation.y=a;let s=(d,u,f)=>({x:e+d*Math.cos(a)+u*Math.sin(a),z:t-d*Math.sin(a)+u*Math.cos(a),r:f});o.userData.solids=[0,1,2,3,4,5].flatMap(d=>{let[[u,f],[m,x]]=[i(2.25,d),i(2.25,d+1)],v=d!==0&&d!==5?[.2,.4,.6,.8].map(p=>s(u+(m-u)*p,f+(x-f)*p,.2)):[];return[s(u,f,.1),...v]});let l={value:0},h=o.children.filter(d=>["thatch","under","lantern","cap"].includes(d.name));for(let d of h)d.material=Wu(d.material,l);let c=0;return o.userData.update=(d,[u],f)=>{let m=u&&Math.hypot(u.x-e,u.z-t)<2.5||f&&Math.hypot(f.x-e,f.z-t)<4.6&&f.y<o.position.y+6.4;l.value=ze(l.value+(m?1:-1)*ze(d-c,0,.05)/.35,0,1),c=d;for(let x of h)[x.visible,x.castShadow]=[l.value<1,l.value<.5]},o}function y3({water:e=Ne.lake,clumps:t,keepOff:[a,r,i]}){let n=Pt(88),o=new qt({reed:pe("#6aa650",{side:2}),plume:pe("#e6d3a2")});for(let s=0;s<t;s++){let l=n()*Math.PI*2;for(let h=0;h<9;h++){let c=l+(n()-.5)*.06,d=e.radius(c)-1+n()*1.5,[u,f]=[e.x+Math.cos(c)*d,e.z+Math.sin(c)*d];if(Math.hypot(u-a,f-r)<i)continue;let m=Math.min(fi(u,f),e.level),x=1.2+n()*1,v=(n()-.5)*.3;o.add("reed",sn([u,m,f],[u+v*.5,m+x,f+v*.2],.014,4)),n()<.6&&o.add("plume",j(new wt(.07,7,6).scale(.8,3,.8).rotateZ(-.3).translate(u+v*.5+.04,m+x+.12,f+v*.2)));for(let p=0;p<3;p++)o.add("reed",j(new _r(.07,x*.85).translate(0,x*.42,0).rotateZ((n()-.5)*.8).rotateY(n()*6.28).translate(u,m,f)))}}return o.build({cast:!1})}function _3({x:e,z:t,radius:a,ducklings:r}){let i=new tt,n=(s,l,h,c)=>{let d=new qt({body:pe(l),wing:pe(h),head:pe(c),beak:pe("#f2a13c"),eye:pe("#3a2c28")});d.add("body",_e(.2,0,.1,0,.9,.72,1.35),_e(.1,0,.19,-.26,.8,.7,1.1));for(let f of[-1,1])d.add("wing",_e(.13,f*.15,.15,-.03,.4,.7,1.35,12));d.add("head",_e(.115,0,.37,.21),oe(.06,.09,.2,0,.25,.19,10)),d.add("beak",_e(.05,0,.355,.335,1.05,.45,1.3,8));for(let f of[-1,1])d.add("eye",_e(.017,f*.075,.4,.285,1,1,1,6));let u=d.build();return u.scale.setScalar(s),i.add(u),u},o=[n(1.5,"#fdf8ee","#eadfce","#fdf8ee"),...Array.from({length:r},(s,l)=>n(.72-l%2*.06,"#ffe07a","#f3c95a","#ffe48c"))];return i.userData.update=s=>{o.forEach((l,h)=>{let c=s*.16-(h?.2+h*.15:0),d=v=>[e+Math.cos(v)*a*(1+.16*Math.sin(v*3)),t+Math.sin(v)*a*.72*(1+.12*Math.cos(v*2))],[u,f]=d(c),[m,x]=d(c+.02);l.position.set(u,Ja-.03+Math.sin(s*2.4+h*1.7)*.012,f),l.rotation.set(Math.sin(s*2.4+h)*.03,Math.atan2(m-u,x-f)+Math.sin(s*1.3+h*2)*.08,Math.sin(s*3.1+h)*.04)})},i}var Ht={wood:"#93694a",darkWood:"#6e4b37",trim:"#fff8ea",red:"#e8705a",blue:"#7398c0",straw:"#e3bf72",stone:"#c4b8a8",water:"#4f86a0",metal:"#6f6a6e"};function Mi([e,t,a],[r,i,n],o,s=5){let l=new D(e,t,a),h=new D(r,i,n),c=new De(o,o,l.distanceTo(h),s);return c.applyQuaternion(new ta().setFromUnitVectors(new D(0,1,0),h.clone().sub(l).normalize())),j(c.translate((e+r)/2,(t+i)/2,(a+n)/2))}var ns=(e,t,a=0,r=Math.PI*2)=>j(new js(e.map(([i,n])=>new le(i,n)),t,a,r));function b3({x:e,z:t,rotation:a=0,height:r=8.5}){let i=new qt({wood:pe(Ht.wood),dark:pe(Ht.darkWood),stone:pe(Ht.stone),water:pe(Ht.water)}),[n,o]=[1.35,.36],s=g=>n+(o-n)*g/r,l=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[g,_]of l)i.add("wood",Mi([g*s(-.5),-.5,_*s(-.5)],[g*o,r,_*o],.075));let h=[.35,2.6,4.7,6.7];h.forEach((g,_)=>{for(let S=0;S<4;S++){let[b,T]=l[S],[A,w]=l[(S+1)%4],E=s(g);i.add("wood",Mi([b*E,g,T*E],[A*E,g,w*E],.045,4));let C=h[_+1];if(C===void 0)continue;let[R,I]=S%2?[g,C]:[C,g];i.add("dark",Mi([b*s(R),R,T*s(R)],[A*s(I),I,w*s(I)],.03,4))}}),i.add("wood",N(o*2+.5,.1,o*2+.5,0,r,0)),i.add("stone",ns([[1.05,-.3],[1.1,.75],[.95,.75],[.9,-.3]],18).translate(2.3,0,.6)),i.add("water",j(new xr(.92,18).rotateX(-Math.PI/2).translate(2.3,.62,.6))),i.add("dark",Mi([0,.55,0],[1.6,.55,.45],.05,6),Mi([1.6,.55,.45],[1.6,.95,.45],.05,6));let c=i.build(),d=new qt({box:pe(Ht.darkWood),vane:pe(Ht.blue,{side:2})});d.add("box",N(.32,.34,.95,0,0,.05),Mi([0,.05,-.3],[0,.22,-2.3],.04),Mi([0,-.08,-.3],[0,-.05,-2.3],.03)),d.add("vane",Aa([[0,-.5],[1.3,-.65],[1.4,.7],[0,.55]],-.02,.02).rotateY(Math.PI/2).translate(0,.12,-1.9));let u=d.build();u.position.set(0,r+.42,0);let f=new qt({white:pe(Ht.trim,{side:2}),red:pe(Ht.red,{side:2}),hub:pe(Ht.metal)}),m=18;for(let g=0;g<m;g++)f.add(g%3?"white":"red",j(new ct(.36,1.35,.025).rotateY(.45).translate(0,1.12,0).rotateZ(g/m*Math.PI*2)));f.add("hub",oe(.16,.16,.3,0,0,0,10).rotateX(Math.PI/2),j(new Zt(.48,.025,4,28)),j(new Zt(1.75,.03,4,40)));let x=f.build();x.position.set(0,0,.62),u.add(x);let v=new We(oe(.03,.03,r-.2,0,(r-.2)/2+.2,0,6),pe(Ht.metal));v.castShadow=!0,c.add(u,v);let p=je(e,t),y=e*.37+t*.11;return c.position.set(e,p-.05,t),c.rotation.y=a,c.userData.solids=[{x:e,z:t,r:1.5}],c.userData.update=g=>{let _=.75+.25*Math.sin(g*.21+y)+.12*Math.sin(g*.83+y*2),S=g*2.4*_;x.rotation.z=-S,u.rotation.y=Math.sin(g*.07+y)*.35,v.position.y=Math.sin(S)*.12},c}function M3({x:e,z:t,height:a=34,radius:r=30,speed:i=.012,phase:n=0,scale:o=1,colours:[s,l]=[Ht.red,Ht.trim]}){let h=new qt({a:pe(s),b:pe(l),basket:La("#a7744c","y",.14,.2),rim:pe(Ht.darkWood),rope:pe("#e9d9b4"),burner:pe(Ht.metal)}),c=[[.55,0],[1.4,1.2],[2.6,2.8],[3.3,4.4],[3.5,5.6],[3.3,6.8],[2.7,7.8],[1.7,8.5],[.6,8.85],[0,8.9]],d=12;for(let m=0;m<d;m++)h.add(m%2?"a":"b",ns(c,3,m/d*Math.PI*2,Math.PI*2/d));h.add("basket",N(1.1,.85,1.1,0,-2.25,0)),h.add("rim",N(1.2,.12,1.2,0,-1.8,0),N(1.16,.08,1.16,0,-2.66,0));for(let m of[-1,1])for(let x of[-1,1])h.add("rope",Mi([m*.52,-1.78,x*.52],[m*.4,.05,x*.4],.018,4));h.add("burner",oe(.2,.24,.3,0,-1.05,0,10));let u=h.build({receive:!1}),f=new We(j(new Ii(.16,.6,8).translate(0,.3,0)),new gr({color:"#ffb24d"}));return f.position.y=-.9,u.add(f),u.scale.setScalar(o),u.userData.update=m=>{let x=m*i+n;u.position.set(e+Math.cos(x)*r,a+Math.sin(m*.27+n*3)*1.6,t+Math.sin(x)*r*.75),u.rotation.set(Math.sin(m*.4+n)*.025,m*.04+n,Math.cos(m*.33+n)*.025);let v=Math.max(0,Math.sin(m*.9+n*5))**6;f.visible=v>.05,f.scale.set(.7+v*.5,.4+v*1.2,.7+v*.5)},u.userData.update(0),u}function w3({x:e,z:t,rotation:a=0}){let r=new qt({post:pe(Ht.darkWood),shirt:pe("#d9644f"),patch:pe(Ht.blue),straw:La(Ht.straw,"y",.09,.14),head:pe("#e9d9b4"),eye:pe("#4a3a35"),hat:La("#ead39a","y",.07,.12)}),i=s=>s*.78;r.add("post",oe(.05,.06,2.3,0,1,0,6),N(1.7,.07,.07,0,1.5,0)),r.add("shirt",N(.56,.66,.28,0,1.35,0),N(1.3,.22,.24,0,1.5,0)),r.add("patch",N(.18,.16,.02,.12,1.25,.145),N(.16,.12,.02,-.42,1.5,.125)),r.add("straw",oe(.14,.32,.42,0,.86,0,9));for(let s of[-1,1])r.add("straw",j(new Ii(.13,.26,7).rotateZ(-s*Math.PI/2).translate(i(s),1.5,0)));r.add("head",_e(.22,0,1.92,0,1,1.05,1,12));for(let s of[-1,1])r.add("eye",_e(.032,s*.08,1.96,.2,1,1,.6,6));r.add("hat",j(new Ii(.44,.3,18).translate(0,2.24,0)));let n=r.build(),o=e*.5+t;return n.position.set(e,je(e,t)-.1,t),n.rotation.y=a,n.userData.solids=[{x:e,z:t,r:.3}],n.userData.update=s=>{n.rotation.z=Math.sin(s*1.1+o)*.025,n.rotation.x=Math.sin(s*.7+o)*.015},n}function S3({x:e,z:t,scale:a=1,rotation:r=0}){let i=new qt({straw:La(Ht.straw,"y",.18,.12),top:La("#cda35d","y",.14,.14),pole:pe(Ht.darkWood)});i.add("straw",ns([[0,-.3],[1.55,-.3],[1.65,.4],[1.55,1.2],[1.2,1.95]],18)),i.add("top",ns([[1.2,1.95],[.6,2.55],[.12,2.9],[0,2.95]],18)),i.add("pole",oe(.05,.07,1.1,0,3.15,0,6));for(let o=0;o<5;o++){let s=o*1.3+.4;i.add("straw",_e(.32,Math.cos(s)*1.75,-.05,Math.sin(s)*1.75,1.2,.25,.8,7).rotateY(s*.3))}let n=i.build();return n.scale.setScalar(a),n.position.set(e,je(e,t)-.05,t),n.rotation.set(.03,r,-.02),n.userData.solids=[{x:e,z:t,r:1.6*a}],n}function T3({x:e,z:t,rotation:a=0}){let r=new qt({stone:La(Ht.stone,"y",.24,.16),water:pe(Ht.water),wood:pe(Ht.wood),roof:La("#e0bb74","x",.16,.12),rope:pe("#e9d9b4"),bucket:pe(Ht.darkWood)});r.add("stone",ns([[.72,-.3],[1,-.3],[1,.82],[.94,.9],[.78,.9],[.72,.82],[.72,-.3]],20)),r.add("water",j(new xr(.72,20).rotateX(-Math.PI/2).translate(0,.3,0)));for(let n of[-1,1])r.add("wood",N(.14,2.2,.14,n*.86,1.1,0));for(let n of[-1,1])r.add("roof",j(new ct(2.3,.08,1.05).rotateX(n*.62).translate(0,2.45,n*.42)));r.add("wood",N(2.3,.1,.1,0,2.74,0)),r.add("wood",oe(.06,.06,1.8,0,0,0,8).rotateZ(Math.PI/2).translate(0,1.75,0),N(.06,.32,.06,1,1.62,0),N(.06,.06,.2,1,1.48,.08)),r.add("rope",oe(.015,.015,.55,0,1.47,0,4)),r.add("bucket",oe(.17,.13,.24,0,1.08,0,10),N(.32,.02,.02,0,1.24,0));let i=r.build();return i.position.set(e,je(e,t)-.05,t),i.rotation.y=a,i.userData.solids=[{x:e,z:t,r:1.05}],i}var E3={walkway:g3,basketBoat:v3,pavilion:x3,lotus:Qw,reeds:y3,shoal:Yw,tackle:Hw,board:Ww,ducks:_3,milestone:e3,flagstones:t3,kites:Kw,railway:m3,bench:a3,longBench:r3,fence:i3,rocks:n3,tent:Vw,campfire:Gw,windpump:b3,balloon:M3,scarecrow:w3,haystack:S3,well:T3};function A3(e){let t=new tt;t.name="props";let a=[],r=[],i=[],n=null,o=null;for(let{type:s,...l}of e.props){let h=E3[s](l);t.add(h),h.userData.update&&a.push(h),(s==="kites"||s==="balloon")&&r.push(h),h.userData.solids&&i.push(...h.userData.solids),n??=h.userData.train,o??=h.userData.shoal}return{group:t,train:n,shoal:o,solids:i,airborne:r,update:(s,l,h)=>a.forEach(c=>c.userData.update(s,l,h))}}var Lp=2600;function R3(){let e=Pt(3),t=new ci;t.setAttribute("position",new Te([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("aSeed",new na(Float32Array.from({length:Lp*4},e),4)),t.instanceCount=0;let a=new We(t,new ia({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:Fe.uTime,uWindDir:Fe.uWindDir,uWindPower:Fe.uWindPower},vertexShader:`
        attribute vec4 aSeed;
        uniform float uTime, uWindPower;
        uniform vec2 uWindDir;
        varying float vA;
        void main(){
          const vec3 box = vec3(30.0, 18.0, 30.0);
          vec3 fall = normalize(vec3(uWindDir.x * 0.16 * uWindPower, -1.0, uWindDir.y * 0.16 * uWindPower));
          vec3 p = aSeed.xyz * box + fall * uTime * (15.0 + 5.0 * aSeed.w);
          p = cameraPosition + mod(p - cameraPosition + box * 0.5, box) - box * 0.5;
          vec3 side = normalize(cross(fall, p - cameraPosition));
          p += side * position.x * 0.012 - fall * position.y * (0.35 + 0.3 * aSeed.w);
          vA = (1.0 - position.y) * smoothstep(1.0, 4.0, distance(p, cameraPosition));
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.85, 0.93, 1.0, vA * 0.4); }"}));return a.frustumCulled=!1,a.name="rain",{mesh:a,apply({rain:r}){a.visible=r>0,t.instanceCount=Math.round(Lp*r)}}}var Dp=40,gc=90;function C3(e){let t=new Id(.86,1,40).rotateX(-Math.PI/2),a=Array.from({length:Dp},()=>{let c=new We(t,new gr({color:"#effff8",transparent:!0,depthWrite:!1}));return c.renderOrder=7,c.visible=!1,c.layers.set(1),e.add(c),{mesh:c,age:9,wait:0,size:1,strong:1}}),r=new zs(new wt(.028,7,5),new gr({color:"#e6fbf6"}),gc);r.frustumCulled=!1,r.layers.set(1),e.add(r);let i=Array.from({length:gc},()=>({age:9,level:0,big:1,p:new D,v:new D})),n=new it,o=new D,[s,l]=[0,0],h=(c,d,u,f,m=c.y,x=1)=>{let v=i[l=(l+1)%gc];Object.assign(v,{age:0,level:m,big:x}),v.p.copy(c),v.v.set(d,u,f)};return{drop:h,ring(c,d=.5,u=0,f=1){let m=a[s=(s+1)%Dp];Object.assign(m,{age:0,size:d,wait:u,strong:f}),m.mesh.position.copy(c).y+=.018},splash(c,d,u=1){for(let f=0;f<d*12;f++){let[m,x]=[Math.random()*6.28,(.3+Math.random()*.7)*u];h(o.set(c.x+Math.cos(m)*.3*(u-1),c.y,c.z+Math.sin(m)*.3*(u-1)),Math.cos(m)*x,1.2+Math.random()*1.7*d,Math.sin(m)*x,c.y,u*(.6+Math.random()*.6))}},update(c){for(let d of a){if((d.wait-=c)>0)continue;d.age+=c;let u=d.age/1.1;d.mesh.visible=u<1,u>=1||(d.mesh.scale.setScalar(d.size*(.15+.85*Math.sqrt(u))),d.mesh.material.opacity=.75*d.strong*(1-u)**1.5)}i.forEach((d,u)=>{d.age+=c,d.v.y-=7.5*c,d.p.addScaledVector(d.v,c);let f=d.age<2&&d.p.y>d.level?(1-d.age*.5)*d.big:0;r.setMatrixAt(u,n.makeScale(f,f,f).setPosition(d.p))}),r.instanceMatrix.needsUpdate=!0}}}function ql(e,t){let a=1024,r=Pt(e),i=new Float32Array(a*640).fill(-1),n=[];for(let v=0;v<150;v++){let p=r()*2-1,y=(1-Math.abs(p)**1.7)**.9*(.45+.55*ua(p*2.4+e,e*.7,3))*(t?1.25:.72),g=r()**.8,_=(20+62*r())*(1-g*.55)*(.55+y*.6);for(let[S,b]of[[.9,.9],[.78,1.05],[.64,1.15],[.48,1.25],[.3,1.35]])n.push([a/2+p*a*.37*(1-(1-S)*.1),512-g*S*y*640*.6,_*b])}for(let[v,p,y]of n){let g=Math.max(0,Math.floor(v-y)),_=Math.min(1023,Math.ceil(v+y)),S=Math.max(0,Math.floor(p-y)),b=Math.min(639,Math.ceil(p+y));for(let T=S;T<=b;T++)for(let A=g;A<=_;A++){let w=y*y-(A-v)**2-(T-p)**2;if(w<=0)continue;let E=Math.sqrt(w)+y*.25,C=T*a+A;E>i[C]&&(i[C]=E)}}let o=new Float32Array(a*640),s=(v,p,y,g)=>{for(let _=g;_<640-g;_++)for(let S=g;S<a-g;S++){let b=_*a+S;if(v[b]<0){p[b]=-1;continue}let T=0;for(let A=-g;A<=g;A++)T+=Math.max(0,v[b+A*y]);p[b]=T/(2*g+1)}};for(let v of[6,4])s(i,o,1,v),s(o,i,a,v);let l=document.createElement("canvas");l.width=a,l.height=640;let h=l.getContext("2d"),c=h.createImageData(a,640),d=[186,213,233],u=[228,241,248],f=[255,255,252];for(let v=1;v<639;v++)for(let p=1;p<1023;p++){let y=v*a+p,g=i[y];if(g<0)continue;let _=Math.max(i[y+1],0)-Math.max(i[y-1],0),S=Math.max(i[y+a],0)-Math.max(i[y-a],0),b=Math.hypot(_,S,2),T=(-_*.55-S*-.68+.96)/b;T=T*.5+.5+(ua(p/46,v/46,3)-.5)*.3+(512-v)/640*.28;let A=Je(.42,.66,T),w=Je(.62,.84,T),E=ze(g/12,0,1)*(1-Je(466,538,v+(ua(p/60,3.3,3)-.5)*60)),C=y*4;for(let R=0;R<3;R++)c.data[C+R]=Ce(Ce(d[R],u[R],A),f[R],w);c.data[C+3]=E*255}let m=document.createElement("canvas");m.width=a,m.height=640,m.getContext("2d").putImageData(c,0,0),h.filter="blur(1.6px)",h.drawImage(m,0,0);let x=new Hs(l);return x.colorSpace=ba,x}function P3(){let e=new tt;e.name="sky";let t={uTop:{value:new Le},uMid:{value:new Le},uLow:{value:new Le},uGlow:{value:new Le},uDiscColor:{value:new Le},uDiscSize:{value:0},uStreaks:{value:0},uStreakShade:{value:new Le},uStars:{value:0}},a={uLit:{value:new Le},uShade:{value:new Le}},r=new We(new wt(1700,48,24),new ia({side:1,depthWrite:!1,fog:!1,uniforms:{...t,uSunDir:Fe.uSunDir,uDiscDir:Fe.uDiscDir,uWarm:Fe.uHazeWarm,uTime:Fe.uTime},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform vec3 uTop, uMid, uLow, uGlow, uSunDir, uDiscDir, uWarm, uDiscColor, uStreakShade;
        uniform float uTime, uDiscSize, uStreaks, uStars;
        varying vec3 vD;
        ${Yo}
        void main(){
          vec3 d = normalize(vD);
          float h = max(d.y, 0.0);
          // the horizon warms towards the sun
          float west = max(dot(normalize(d.xz + 1e-5), normalize(uDiscDir.xz)), 0.0);
          west *= west * west;
          vec3 c = mix(mix(uLow, uWarm, west), uMid, smoothstep(0.0, 0.2 + 0.08 * west * step(1e-5, uDiscSize), h));
          c = mix(c, uTop, smoothstep(0.15, 0.75, h));
          c += uGlow * pow(max(dot(d, uSunDir), 0.0), 12.0) * 0.35;
          // thin wisps high up
          vec2 p = d.xz / (h + 0.25);
          float w = gNoise(p * vec2(1.6, 5.0) + uTime * 0.004) * 0.6 + gNoise(p * vec2(4.0, 11.0)) * 0.4;
          c = mix(c, vec3(1.0), smoothstep(0.62, 0.85, w) * smoothstep(0.12, 0.4, h) * 0.16);
          if (uDiscSize > 0.0) {
            float away = acos(clamp(dot(d, uDiscDir), -1.0, 1.0));
            c += uDiscColor * (exp(-away * 5.5) * 0.34 + exp(-away * 19.0) * 0.5);
            c = mix(c, uDiscColor * 1.3, smoothstep(uDiscSize, uDiscSize * 0.82, away));
          }
          if (uStreaks > 0.0) {
            // long flat clouds, lit from underneath
            float az = atan(d.x, -d.z);
            vec2 q = vec2(az * 2.1 + uTime * 0.0016, h * 17.0);
            float f = gNoise(q) * 0.5 + gNoise(q * vec2(2.3, 2.0) + 7.0) * 0.3 + gNoise(q * vec2(5.5, 3.7) + 3.0) * 0.2;
            float under = gNoise(q + vec2(0.0, 0.42)) * 0.5 + gNoise(q * vec2(2.3, 2.0) + vec2(7.0, 7.84)) * 0.3 + 0.1;
            float body = smoothstep(0.53, 0.68, f) * smoothstep(0.025, 0.09, h) * (1.0 - smoothstep(0.34, 0.62, h));
            float lit = clamp(0.45 + (f - under) * 4.0 + west * 0.5, 0.0, 1.0);
            c = mix(c, mix(uStreakShade, uWarm * 1.1, lit), body * uStreaks);
          }
          if (uStars > 0.0) {
            vec2 s = vec2(atan(d.x, -d.z) * 46.0, h * 62.0);
            vec2 id = floor(s);
            float on = step(0.955, gHash(id));
            float tw = 0.6 + 0.4 * sin(uTime * 1.7 + gHash(id + 3.0) * 40.0);
            vec2 at = fract(s) - 0.5 - (vec2(gHash(id + 7.0), gHash(id + 11.0)) - 0.5) * 0.6;
            c += vec3(1.0, 0.97, 0.9) * on * tw * smoothstep(0.13, 0.02, length(at)) * smoothstep(0.3, 0.62, h) * uStars;
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));r.renderOrder=20,r.frustumCulled=!1,e.add(r);let i=[ql(3,!0),ql(8,!1),ql(21,!0),ql(34,!1)],n=new tt,o=i.map(h=>new ia({transparent:!0,depthWrite:!1,side:2,uniforms:{map:{value:h},...a},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          uniform sampler2D map;
          uniform vec3 uLit, uShade;
          varying vec2 vUv;
          void main(){
            vec4 t = texture2D(map, vUv);
            float k = clamp((t.r - 0.491) / (1.0 - 0.491), 0.0, 1.0);   // 0.491: the texture's darkest blue, linear
            gl_FragColor = vec4(mix(uShade, uLit, k), t.a);
          }`}));[[5.03,.045,430,0,1],[4.45,.085,190,1,1],[5.86,.02,400,2,1],[.27,.05,290,1,-1],[1,.03,420,0,-1],[1.8,.04,360,3,1],[2.56,.05,250,3,-1],[3.1,.035,420,2,-1],[3.75,.05,300,1,1]].forEach(([h,c,d,u,f])=>{let m=new We(new _r(d*f,d*.625),o[u]);m.position.set(Math.cos(h)*720,720*c+d*.2,Math.sin(h)*720),m.lookAt(0,m.position.y*.6,0),m.renderOrder=-1,n.add(m)}),n.visible=!Ne.clouds,e.add(n);let s=(h,c,d,u,f)=>{let m=[],x=[];for(let y=0;y<=220;y++){let g=y/220*Math.PI*2,_=Math.cos(g),S=Math.sin(g),b=c+(d-c)*ua(_*2.6+u,S*2.6+u,4)+5*ua(_*30+u,S*30,2);m.push(_*h,-40,S*h,_*h,b,S*h),y<220&&x.push(y*2,y*2+1,y*2+2,y*2+1,y*2+3,y*2+2)}let v=new He;v.setAttribute("position",new Te(m,3)),v.setIndex(x);let p=new We(v,new gr({fog:!1,side:2,depthWrite:!1}));return p.renderOrder=f,p},l=[s(640,34,118,2.2,21),s(520,18,78,7.9,22)];return e.add(...l),e.scale.setScalar((Ne.far??1800)/1800),{group:e,apply(h){t.uTop.value.set(h.top),t.uMid.value.set(h.middle),t.uLow.value.set(h.haze),t.uGlow.value.set(h.glow),t.uDiscColor.value.set(h.disc.color),t.uDiscSize.value=h.disc.size,t.uStreaks.value=h.streaks,t.uStreakShade.value.set(h.cloudShade),t.uStars.value=h.stars,a.uLit.value.set(h.clouds),a.uShade.value.set(h.cloudShade),l.forEach((c,d)=>{c.material.color.set(h.ridges[d]),c.visible=!Ne.land})},update(h,c){e.position.set(c.position.x,0,c.position.z),n.rotation.y+=h*.0022}}}var L3=[{tile:0,height:.74,sway:1,share:1},{tile:1,height:.74,sway:1,share:2},{tile:2,height:.46,sway:.4,share:2},{tile:3,height:.46,sway:.4,share:3}],vc=4,eo=256,Yl=512;function D3(){let e=document.createElement("canvas");e.width=eo*vc,e.height=Yl;let t=e.getContext("2d"),a=Pt(61);t.lineCap="round";let r=(o,s,l,h,c,d,u)=>{t.strokeStyle=u,t.lineWidth=d,t.beginPath(),t.moveTo(o,s),t.quadraticCurveTo((o+l)/2+c,(s+h)/2,l,h),t.stroke()},i=(o,s,l,h,c,d,u)=>{t.save(),t.translate(o,s),t.rotate(l),t.fillStyle=d,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(h*.25,-c,h*.7,-c*.8,h,0),t.bezierCurveTo(h*.7,c*.8,h*.25,c,0,0),t.fill(),u&&(t.strokeStyle=u,t.lineWidth=2,t.beginPath(),t.moveTo(2,0),t.lineTo(h*.85,0),t.stroke()),t.restore()},n=(o,s)=>{t.save(),t.beginPath(),t.rect(o*eo,0,eo,Yl),t.clip(),t.translate(o*eo,0),t.scale(eo/128,Yl/256),s(),t.restore()};return n(0,()=>{for(let[o,s,l,h]of[[40,74,-12,.7],[76,34,12,.85]]){r(64,254,o,s+40,l,4.2,"#a5bb62");for(let c=0;c<260;c++){let d=c/260,u=s+62*h-d*62*h,f=8.5*h*Math.sin(Math.PI*(.12+.8*d))**.8,m=(a()-.5)*1.7-Math.PI/2;t.strokeStyle=["#dccf8c","#c9b86f","#eee3ae","#b9b765"][c%4],t.lineWidth=1.5,t.beginPath(),t.moveTo(o+(a()-.5)*f,u),t.lineTo(o+Math.cos(m)*f*1.5,u+Math.sin(m)*f*1.5),t.stroke()}}i(64,236,-2.1,86,6,"#7db053"),i(64,240,-1,74,6,"#94c25e")}),n(1,()=>{r(62,254,70,26,14,4.2,"#a9bd6a");for(let o=0;o<11;o++){let s=34+o*11,l=o%2?1:-1,h=68+Math.sin(o)*2,c=h+l*(12+o*2.1),d=s+10;r(h,s,c,d,0,2.8,"#b9bd72"),i(c,d-2,Math.PI/2-l*.25,21,6.5,o%3?"#ead79a":"#d9bf7a")}i(62,246,-2,96,5.5,"#8dba58"),i(62,250,-.95,80,5,"#a2c866")}),n(2,()=>{let o=["#3f8f55","#56a457","#6fb75c","#4b9a58"];for(let s=0;s<9;s++){let l=-Math.PI/2+(s-4)*.3+(a()-.5)*.12;i(64,250,l,108-Math.abs(s-4)*9+a()*14,15,o[s%4],"#8ecb74")}}),n(3,()=>{let o=["#57a65a","#6cb862","#489653"];for(let s=0;s<10;s++){let l=16+a()*96,h=150+a()*64;r(64+(l-64)*.35,254,l,h,(l-64)*.1,2.6,"#5b9c50");for(let c=0;c<3;c++){let d=c/3*Math.PI*2-Math.PI/2+(a()-.5)*.3;t.fillStyle=o[(s+c)%3],t.beginPath(),t.ellipse(l+Math.cos(d)*10,h+Math.sin(d)*8,10.5,9,d,0,Math.PI*2),t.fill(),t.fillStyle="rgba(214,240,180,.55)",t.beginPath(),t.ellipse(l+Math.cos(d)*10,h+Math.sin(d)*8,4.6,2,d+1.57,0,Math.PI*2),t.fill()}}}),sc(e)}function I3(e,t,a){let r=L3.flatMap(c=>Array(c.share).fill(c)),i=new Float32Array(e*2),n=new Float32Array(e*3),o=new Float32Array(e*3),s,l,h;for(let c=0,d=0;c<e;c++,d--){d<=0&&(s=a()*t,l=a()*t,h=r[Math.floor(a()*r.length)],d=4+Math.floor(a()*12));let u=a()*Math.PI*2,f=1.5*Math.sqrt(a());i.set([(s+Math.cos(u)*f+t)%t,(l+Math.sin(u)*f+t)%t],c*2),n.set([a(),a(),a()],c*3),o.set([h.tile,h.height,h.sway],c*3)}return{aOffset:[2,i],aRand:[3,n],aKind:[3,o]}}function z3(){let e=[],t=[];for(let r=0;r<=3;r++)e.push(-.5,r/3,0,.5,r/3,0),r&&t.push(r*2-2,r*2-1,r*2,r*2,r*2-1,r*2+1);let a=new He;return a.setAttribute("position",new Te(e,3)),a.setIndex(t),a}function U3({density:e,fade:t,cell:a,seed:r=5}){let i=oa({name:"sprigs",side:2,alphaToCoverage:!0,uniforms:{uCenter:{value:new le},uFade:{value:new le(...t)},uAtlas:{value:D3()}},vertexHead:`
      ${pp}
      attribute vec3 aRand;   // size, phase, tint
      attribute vec3 aKind;   // tile, height, sway
      varying vec2 vUv;
      varying vec4 vTintSun;
      ${mh}
      ${$o}
      ${_l}
      ${gh}`,vertex:`
      vec2 wp = rootPosition();
      vec4 mk = groundMask(wp);
      float grow = (1.0 - smoothstep(0.15, 0.5, mk.r)) * (1.0 - smoothstep(0.05, 0.3, mk.g)) * (1.0 - smoothstep(0.2, 0.6, mk.b)) * edgeFade(wp);
      float h = aKind.y * (0.72 + 0.5 * aRand.x) * grow;
      if (h < 0.05) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
      vec2 lean = uWindDir * uWindPower * (0.05 + 0.4 * gustAt(wp) + 0.05 * sin(uTime * 2.1 + aRand.y * 6.28)) * aKind.z + wakeAt(wp) * 0.9;
      float amount = length(lean) + 1e-4;
      vec2 arc = bendArc(h, position.y, min(amount, 1.5) + 0.02);
      vec3 camR = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
      world = vec3(wp.x, groundHeight(wp) - 0.02 + arc.y, wp.y) + camR * position.x * h * 0.5 * (aRand.y > 0.5 ? 1.0 : -1.0);
      world.xz += lean / amount * arc.x;
      vUv = vec2((position.x + 0.5 + aKind.x) / ${vc.toFixed(1)}, 1.0 - position.y);
      vTintSun = vec4(mix(vec3(0.9, 1.0, 0.9), vec3(1.1, 1.03, 0.9), aRand.z), sunlight(world));`,fragmentHead:`varying vec2 vUv;
varying vec4 vTintSun;
uniform sampler2D uAtlas;
uniform vec3 uGrassShadow;
`+vh,fragment:`
      vec4 tx = texture2D(uAtlas, vUv);
      float a = cutout(tx.a, vUv * vec2(${(eo*vc).toFixed(1)}, ${Yl.toFixed(1)}));
      if (a < 0.01) discard;
      vec3 lit = tx.rgb * vTintSun.rgb;
      color = vec4(paint(lit, lit * (uGrassShadow + 0.08), vTintSun.w), a);`}),n=Pt(r);return fp({name:"sprigs",cell:a,reach:t[1],density:e,material:i,template:z3(),sow:(o,s)=>I3(o,s,n)})}var $l=40;function N3(e,t){let a=Ho+1,r=(c,d)=>Sr[Math.min(a-1,Math.max(0,d))*a+Math.min(a-1,Math.max(0,c))],i=new Float32Array(5043),n=new Float32Array(5043),o=new D;for(let c=0;c<41;c++)for(let d=0;d<41;d++){let u=e+d,f=t+c,m=(c*41+d)*3;i.set([u-Ea,r(u,f),f-Ea],m),o.set(r(u-1,f)-r(u+1,f),2,r(u,f-1)-r(u,f+1)).normalize().toArray(n,m)}let s=new Uint16Array(9600),l=0;for(let c=0;c<$l;c++)for(let d=0;d<$l;d++){let u=c*41+d;s.set([u,u+41,u+1,u+1,u+41,u+41+1],l),l+=6}let h=new He;return h.setAttribute("position",new ht(i,3)),h.setAttribute("normal",new ht(n,3)),h.setIndex(new ht(s,1)),h}function F3(){let e=oa({name:"terrain",vertexHead:"varying vec3 vWorld, vNrm;",vertex:"world = vWorld = position; vNrm = normal;",fragmentHead:`
      varying vec3 vWorld, vNrm;
      uniform vec3 uFarCenter, uDirtA, uDirtB, uSandA, uSandB, uGrassShadow, uSoftShadow;
      ${mh}
      ${bl}`,fragment:`
      vec2 wp = vWorld.xz;
      vec4 mk = groundMask(wp + (vec2(gNoise(wp * 0.8), gNoise(wp * 0.8 + 17.3)) - 0.5) * 0.9);
      vec3 gBase, gTip;
      grassColours(wp, gNoise(wp * 0.045 + 3.1), gNoise(wp * 0.15 + 7.7), 0.0, gBase, gTip);
      // under the blades the soil is dark; past them it stands in for the whole field
      float farK = smoothstep(44.0, 64.0, distance(wp, uFarCenter.xz));
      float grain = gNoise(wp * 5.0) * 0.6 + gNoise(wp * 17.0) * 0.4;
      vec3 grass = mix(gBase, gTip, mix(0.28, 0.6, farK)) * (0.93 + 0.14 * grain);
      vec3 dirt = mix(uDirtA, uDirtB, gNoise(wp * 0.6) * 0.55 + grain * 0.45);
      float pathK = smoothstep(0.16, 0.78, mk.r + (grain - 0.5) * 0.3) * 0.92;
      float sandK = smoothstep(0.15, 0.6, mk.b);
      vec3 lit = mix(mix(grass, dirt, pathK), mix(uSandA, uSandB, grain), sandK);
      vec3 shade = mix(lit * uGrassShadow + vec3(0.0, 0.012, 0.04), lit * uSoftShadow, max(pathK, sandK));
      color = vec4(paint(lit, shade, sunlightSoft(vWorld, normalize(vNrm))), 1.0);`}),t=new tt;t.name="terrain";for(let a=0;a<Ho;a+=$l)for(let r=0;r<Ho;r+=$l){let i=new We(N3(r,a),e);i.renderOrder=10,i.matrixAutoUpdate=!1,t.add(i)}return t}var ti={uSunDir:Fe.uSunDir,uDiscDir:Fe.uDiscDir,uHazeCool:Fe.uHazeCool,uHazeWarm:Fe.uHazeWarm,uHazeFar:Fe.uHazeFar,uMistLit:Fe.uMistLit,uMistShade:Fe.uMistShade},wi=Ne.clouds?.level??-1e3,ai=`
uniform vec3 uSunDir, uDiscDir, uHazeCool, uHazeWarm, uMistLit, uMistShade;
uniform float uHazeFar;

/** 0..1: how nearly a direction points at the setting sun. */
float westward(vec3 dir){ return max(dot(normalize(dir.xz + 1e-5), normalize(uDiscDir.xz)), 0.0); }

/** The colour of far air when looking along dir: warmer towards the sun. */
vec3 hazeTowards(vec3 dir){
  float w = westward(dir);
  return mix(uHazeCool, uHazeWarm, w * w * w * w);
}

/** Put distance, and the mist that lies on the clouds, over a colour. */
vec3 throughAir(vec3 c, vec3 w){
  vec3 view = w - cameraPosition;
  float dist = length(view);
  view /= dist;
  float high = max(w.y, cameraPosition.y) - ${wi.toFixed(1)};
  float air = (1.0 - exp(-max(dist - 40.0, 0.0) / uHazeFar)) * mix(1.0, 0.58, smoothstep(0.0, 700.0, high));
  // thick near the cloud tops, so nothing meets them in a hard line
  float n = gNoise(w.xz * 0.02 + uTime * 0.05) * 0.6 + gNoise(vec2(w.x + w.z, w.y * 2.0) * 0.045 + uTime * 0.04) * 0.4;
  float reach = 14.0 + 46.0 * smoothstep(80.0, 500.0, dist);
  float veil = smoothstep(reach * (0.7 + n), 0.0, w.y - ${wi.toFixed(1)} - 8.0);
  c = mix(c, mix(uMistShade, uMistLit, 0.35 + 0.4 * n), veil * 0.92);
  return mix(c, hazeTowards(view), air);
}
`,Ip=`
/** The flat normal of the triangle being drawn, on the same side as n. */
vec3 planeOf(vec3 w, vec3 n){
  vec3 f = normalize(cross(dFdx(w), dFdy(w)));
  return dot(f, n) < 0.0 ? -f : f;
}

/**
 * Rock that splits along level beds and upright planes. Light and shade come
 * from the planes of the mesh; the painting only adds quiet detail to them.
 *
 * @param face   metres along the rock face, metres up it
 * @param size   scale of its detail, in metres
 * @param hollow 0..1, how deep in a recess
 * @param sun    0..1, light reaching this spot
 */
vec3 rock(vec3 w, vec3 n, vec2 face, float size, float hollow, float sun){
  vec2 q = face / size;
  vec3 plane = normalize(mix(n, planeOf(w, n), 0.72));
  float light = smoothstep(-0.02, 0.34, dot(plane, uSunDir)) * sun * (1.0 - hollow * 0.35);

  // beds: level layers of uneven thickness, each a slightly different stone;
  // the shadow line between two shows only here and there
  float y = q.y * 0.34 + (gNoise(vec2(q.x * 0.16, 3.0)) - 0.5) * 0.7;
  y += sin(y * 2.3) * 0.28 + sin(y * 0.9 + 1.7) * 0.4;
  float bed = floor(y);
  float seen = 1.0 - smoothstep(0.10, 0.45, fwidth(y));   // too fine to draw from afar
  float broken = smoothstep(0.50, 0.72, gNoise(vec2(q.x * 0.42 + bed * 5.7, bed * 3.1)));
  float seam = (1.0 - smoothstep(0.0, 0.05, min(fract(y), 1.0 - fract(y)))) * seen * broken;
  float streak = gNoise(vec2(q.x * 1.9, q.y * 0.07)) * 0.6 + gNoise(vec2(q.x * 5.5, q.y * 0.16)) * 0.4;   // weather runs straight down
  float grain = gNoise(q * vec2(6.0, 10.0));
  float tone = clamp(0.5 + (gHash(vec2(bed, 9.0)) - 0.5) * 0.24 * seen + (streak - 0.5) * 0.62 + (grain - 0.5) * 0.14 * seen, 0.0, 1.0);

  vec3 lit = mix(vec3(0.56, 0.43, 0.33), vec3(0.78, 0.64, 0.50), tone);
  vec3 shade = mix(vec3(0.078, 0.098, 0.178), vec3(0.158, 0.186, 0.292), tone);
  float dark = seam * 0.22 + hollow * 0.26;
  lit *= 1.0 - dark;
  shade *= 1.0 - dark * 0.8;

  // grass and moss on whatever lies flat
  float green = smoothstep(0.58, 0.82, n.y + (grain - 0.5) * 0.25);
  lit = mix(lit, mix(vec3(0.17, 0.22, 0.07), vec3(0.33, 0.36, 0.12), streak), green);
  shade = mix(shade, mix(vec3(0.022, 0.062, 0.070), vec3(0.050, 0.110, 0.105), streak), green);
  return paint(lit, shade, light);
}
`,zp=64,Up=92,xc=90,Si=[[-1.1,-.14],[-.45,.02],[.15,.04],[.65,-.04],[.98,-.3],[1.12,-.85]],yc=(e,t)=>{let a=Math.sin(e*127.1+t*311.7)*43758.5453;return a-Math.floor(a)};function O3(e,t){let a=t/6.4+Nn(e*.03,3.1)*1.1+Nn(e*.16,8.2)*.16,r=Math.floor(a),i=3.6+6*yc(r,7),n=e/i+yc(r,2)*9+Nn(e*.18,t*.16)*.3,o=Math.floor(n),s=yc(o,r),l=Math.min(a-r,1-a+r)*6.4,h=Math.min(n-o,1-n+o)*i,c=1-Je(.1,.95,Math.min(l,h)),d=5*Je(.2,.9,Px(e*.024,t*.005,3));return[s*2.5+d-c*1.1+ua(e*.45,t*.45,2)*.7,c]}function k3(e){let t=e.line.length+1,a=[...e.line,e.line[0]],r=f=>e.line[(f+e.line.length)%e.line.length],i=Si.length+Up,n=new Float32Array(t*i*3),o=new Float32Array(t*i*3),s=0;a.forEach(([f,m],x)=>{let[v,p]=r(x-2),[y,g]=r(x+2),_=Math.hypot(y-v,g-p)||1,[S,b]=[(g-p)/_,-(y-v)/_];x&&(s+=Math.hypot(f-a[x-1][0],m-a[x-1][1]));let T=e.top(f,m);for(let A=0;A<i;A++){let w,E,C=0;if(A<Si.length)[w,E]=Si[A],A>1&&(w+=(ua(s*.6,1.5,2)-.5)*.7);else{let I=.85+zp*((A-Si.length+1)/Up)**1.25,z=Je(.8,5,I),[U,k]=O3(s,I);C=k*z,w=1.12+I*.06+U*Ce(.1,1,z)+(ua(s*.6,1.5,2)-.5)*.7*(1-z),E=-I}let R=(x*i+A)*3;n.set([f+S*w,T+E,m+b*w],R),o.set([-E,C,s],x*i*3+A*3)}});let l=[];for(let f=0;f<t-1;f++)for(let m=0;m<i-1;m++){let x=f*i+m,v=x+i;l.push(x,v,x+1,v,v+1,x+1)}let h=new He;h.setAttribute("position",new ht(n,3)),h.setAttribute("aRock",new ht(o,3)),h.setIndex(l),h.computeVertexNormals();let c=oa({name:"cliff",side:2,fog:!1,uniforms:ti,vertexHead:`attribute vec3 aRock;
varying vec3 vWorld, vNrm, vRock;`,vertex:"world = vWorld = position; vNrm = normal; vRock = aRock;",fragmentHead:`varying vec3 vWorld, vNrm, vRock;
uniform vec3 uGrassShadow;
${bl}
${ai}
${Ip}`,fragment:`
      float down = vRock.x;
      vec3 n = normalize(vNrm);
      float sun = sunlightSoft(vWorld, n);
      vec3 c = rock(vWorld, n, vec2(vRock.z, -down), 3.4, smoothstep(0.3, 1.0, vRock.y), sun);
      // turf spills over the lip
      float grain = gNoise(vec2(vRock.z * 1.9, down * 2.6)) * 0.6 + gNoise(vec2(vRock.z * 5.0, down * 6.0)) * 0.4;
      float turf = 1.0 - smoothstep(0.15, 1.5, down + (grain - 0.5) * 2.2);
      vec3 gBase, gTip;
      grassColours(vWorld.xz, gNoise(vWorld.xz * 0.045 + 3.1), gNoise(vWorld.xz * 0.15 + 7.7), 0.0, gBase, gTip);
      vec3 green = mix(gBase, gTip, 0.05 + 0.45 * gNoise(vWorld.xz * 7.0 + vWorld.y * 5.0)) * 0.82;
      c = mix(c, paint(green, green * uGrassShadow + vec3(0.0, 0.012, 0.04), smoothstep(0.0, 0.3, dot(n, uSunDir)) * sun), turf);
      color = vec4(throughAir(c, vWorld), 1.0);`}),d=new tt;d.name="cliff";let u=(i-1)*6;for(let f=0;f<t-1;f+=xc){let m=new He;for(let[p,y]of Object.entries(h.attributes))m.setAttribute(p,y);m.setIndex(l.slice(f*u,(f+xc)*u));let x=a.slice(f,f+xc+1).map(([p,y])=>new D(p,-32,y));m.boundingSphere=new Fa().setFromPoints(x),m.boundingSphere.radius+=zp*.7;let v=new We(m,c);v.matrixAutoUpdate=!1,d.add(v)}return d.add(...G3(e)),d}var B3=150,V3=90;function G3(e){let t=Pt(606),{line:a}=e,r=oa({name:"rimGrass",side:2,vertexHead:`
      attribute vec3 aRoot;
      attribute vec2 aOut;    // away from the land
      attribute vec4 aRand;
      varying vec3 vCol;
      varying float vSun;
      ${$o}
      ${gh}
      ${bl}
      ${xh}`,vertex:`
      float t = position.y;
      float h = 0.34 + 0.34 * aRand.x;
      vec2 along = vec2(-aOut.y, aOut.x);
      vec2 lean = aOut * (0.35 + 1.15 * aRand.y) + along * (aRand.z - 0.5) * 0.9
                + uWindDir * uWindPower * (0.05 + 0.4 * gustAt(aRoot.xz) + 0.07 * sin(uTime * 2.6 + aRand.w * 6.28));
      float amount = length(lean);
      vec2 arc = bendArc(h, t, min(amount * 1.2, 2.1) + 0.02);
      float width = max(0.030 + 0.030 * aRand.w, pixelAt(aRoot) * 1.6);
      vec2 face = normalize(along + aOut * (aRand.x - 0.5));
      world = aRoot + vec3(lean.x / amount * arc.x, arc.y, lean.y / amount * arc.x);
      world.xz += face * position.x * width;
      vec3 base, tip;
      grassColours(aRoot.xz, gNoise(aRoot.xz * 0.045 + 3.1), gNoise(aRoot.xz * 0.15 + 7.7), (aRand.x - 0.5) * 0.3, base, tip);
      vCol = mix(base, tip, pow(t, 1.15)) * (0.88 + 0.24 * aRand.z);
      vSun = sunlight(world);`,fragmentHead:`varying vec3 vCol;
varying float vSun;
uniform vec3 uGrassShadow;`,fragment:"color = vec4(paint(vCol, vCol * uGrassShadow + vec3(0.0, 0.012, 0.04), vSun), 1.0);"}),i=lc(4),n=[];for(let o=0;o<a.length;o+=24){let s=[],l=[],h=[];for(let u=o;u<Math.min(a.length,o+24);u++){let[f,m]=a[u],[x,v]=a[(u+1)%a.length];if(Math.hypot(f,m)>V3)continue;let p=Math.hypot(x-f,v-m),[y,g]=[(v-m)/p,-(x-f)/p];for(let _=0;_<B3*p;_++){let S=t(),b=-.5+1.55*t(),T=Si.findIndex(([I])=>I>b),[A,w]=[Si[Math.max(0,T-1)],Si[T<0?Si.length-1:T]],E=Ce(A[1],w[1],Math.min(1,(b-A[0])/(w[0]-A[0]||1))),[C,R]=[f+(x-f)*S,m+(v-m)*S];s.push(C+y*b,e.top(C,R)+E-.05,R+g*b),l.push(y,g),h.push(t(),t(),t(),t())}}if(!s.length)continue;let c=new ci;c.setIndex(i.index),c.setAttribute("position",i.getAttribute("position")),c.setAttribute("aRoot",new na(new Float32Array(s),3)),c.setAttribute("aOut",new na(new Float32Array(l),2)),c.setAttribute("aRand",new na(new Float32Array(h),4)),c.boundingSphere=new Fa().setFromPoints(Array.from({length:s.length/3},(u,f)=>new D().fromArray(s,f*3))),c.boundingSphere.radius+=1;let d=new We(c,r);d.matrixAutoUpdate=!1,n.push(d)}return n}var H3=512;function W3(){let e=H3,t=Pt(88),a=new Float32Array(e*e);for(let[s,l]of[[4,.5],[9,.27],[20,.15],[44,.08]]){let h=Array.from({length:s*s},()=>[t(),t(),.72+t()*.5]),c=s/e;for(let d=0;d<e;d++)for(let u=0;u<e;u++){let[f,m]=[u*c,d*c],[x,v]=[Math.floor(f),Math.floor(m)],p=0;for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++){let[S,b,T]=h[(v+g+s)%s*s+(x+_+s)%s],A=((x+_+S-f)**2+(v+g+b-m)**2)/(T*T);A<1&&(p=Math.max(p,Math.sqrt(1-A)*T))}let y=d*e+u;a[y]+=p*l*(s===4?1:.35+1.1*a[y])}}let r=0;for(let s of a)r=Math.max(r,s);let i=(s,l)=>a[(l+e)%e*e+(s+e)%e]/r,n=new Uint8Array(e*e*4);for(let s=0;s<e;s++)for(let l=0;l<e;l++){let h=(i(l-9,s)+i(l+9,s)+i(l,s-9)+i(l,s+9)+i(l-22,s)+i(l+22,s)+i(l,s-22)+i(l,s+22))/8,c=(d,u)=>ze(.5+(d-u)*6,0,1)*255;n.set([i(l,s)*255,c(i(l+1,s),i(l-1,s)),c(i(l,s+1),i(l,s-1)),ze(.55+(i(l,s)-h)*2.4,0,1)*255],(s*e+l)*4)}let o=new bo(n,e,e);return o.wrapS=o.wrapT=cn,o.magFilter=Ua,o.minFilter=so,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Np=`
uniform sampler2D uBillow;
const vec2 BIG = vec2(1250.0, 74.0), MID = vec2(330.0, 30.0), FINE = vec2(88.0, 9.0);   // size, height
vec4 heap(vec2 p, vec2 scale, vec2 drift){ return texture2D(uBillow, p / scale.x + drift * uTime); }
float seaHeight(vec2 p, float detail){
  float h = heap(p, BIG, vec2(0.0011, 0.0004)).r * BIG.y;
  return ${wi.toFixed(1)} - 46.0 + h + heap(p, MID, vec2(-0.0021, 0.0016)).r * MID.y * detail;
}`;function X3(e){let t=Pt(5150),a=[],r=(i,n,o,s,l)=>a.push([i,wi+o,n,s,l]);for(let[i,n,o,s]of e.pillars){let l=Math.atan2(-n,-i),h=5+Math.round(o/45);for(let c=0;c<h;c++){let d=l+(t()-.5)*3.2,u=o*(.7+t()*.6)+45;r(i+Math.cos(d)*o*1.15,n+Math.sin(d)*o*1.15,6+t()*16+u*.1,u,u*.42)}for(let c=0;c<1+Math.round(s/320);c++){let d=l+(t()-.5)*2.2;r(i+Math.cos(d)*o*1.3,n+Math.sin(d)*o*1.3,s*(.22+t()*.42),o*(1.3+t())+60,o*.32+22)}}for(let{x:i,z:n,span:o,height:s}of e.arches){let l=Math.hypot(i,n),[h,c]=[-n/l,i/l];for(let d of[-1,1])for(let u=0;u<7;u++)r(i+h*d*(o+(t()-.5)*190),n+c*d*(o+(t()-.5)*190)+t()*60,12+t()*30,130+t()*120,56+t()*40);r(i+h*o*.7,n+c*o*.7,s*.62,250,62),r(i-h*o*1.2,n-c*o*1.2,s*.42,230,60)}for(let i=0;i<46;i++){let n=t()*Math.PI*2,o=130+1500*t()**1.4,s=60+o*.14*(.6+t());r(Math.cos(n)*o,Math.sin(n)*o,s*.1,s,s*.34)}return a.sort((i,n)=>Math.hypot(n[0],n[2])-Math.hypot(i[0],i[2]))}function j3(e){let t={value:W3()},a=[...e.pillars.map(([d,u,f,m])=>new Ft(d,u,f*.95,m)),...e.arches.flatMap(({x:d,z:u,span:f,height:m,thick:x})=>{let v=Math.hypot(d,u);return[-1,1].map(p=>new Ft(d-u/v*p*f,u+d/v*p*f,x,m*.8))})],r=new Float32Array(342453),i=[];for(let d=0;d<=210;d++){let u=26*315.38461538461536**(d/210);for(let f=0;f<=540;f++){let m=f/540*Math.PI*2;if(r.set([Math.cos(m)*u,0,Math.sin(m)*u],(d*541+f)*3),d<210&&f<540){let x=d*541+f;i.push(x,x+1,x+540+1,x+1,x+540+2,x+540+1)}}}let n=new He;n.setAttribute("position",new ht(r,3)),n.setIndex(i);let o=new We(n,oa({name:"cloudSea",fog:!1,uniforms:{...ti,uBillow:t,uCasters:{value:a}},vertexHead:`${Np}
varying vec3 vWorld;`,vertex:`
        float r = length(position.xz);
        // heaps too small for the mesh out there are left to the shading
        world = vec3(position.x, seaHeight(position.xz, 1.0 - smoothstep(700.0, 2200.0, r)), position.z);
        vWorld = world;`,fragmentHead:`varying vec3 vWorld;
uniform vec4 uCasters[${a.length}];
${ai}
${Np}`,fragment:`
        vec2 p = vWorld.xz;
        vec3 view = vWorld - cameraPosition;
        float dist = length(view);
        view /= dist;
        vec4 a = heap(p, BIG, vec2(0.0011, 0.0004));
        vec4 b = heap(p, MID, vec2(-0.0021, 0.0016));
        vec4 c = heap(p, FINE, vec2(0.006, -0.004));
        float close = 1.0 - smoothstep(300.0, 1500.0, dist);
        vec2 slope = (a.gb - 0.5) * BIG.y / BIG.x * 42.0 + (b.gb - 0.5) * MID.y / MID.x * 42.0 + (c.gb - 0.5) * FINE.y / FINE.x * 30.0 * close;
        vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));

        // long shadows of the giants
        vec2 to = normalize(uSunDir.xz);
        float reach = length(uSunDir.xz) / max(uSunDir.y, 0.05);
        float open = 1.0;
        for (int i = 0; i < ${a.length}; i++) {
          vec2 q = p - uCasters[i].xy;
          float behind = -dot(q, to);
          float beside = abs(q.x * to.y - q.y * to.x);
          float far = uCasters[i].w * reach * 0.42;   // shorter than true, to leave the sea some gold
          float soft = 0.12 + behind / far * 0.35;
          open = min(open, 1.0 - smoothstep(uCasters[i].z * (1.0 + soft), uCasters[i].z * (1.0 - soft), beside) * step(0.0, behind) * smoothstep(far, far * 0.45, behind) * 0.88);
        }

        float west = westward(view);
        float light = smoothstep(-0.20, 0.50, dot(n, uSunDir)) * open;
        float hollow = a.a * 0.45 + b.a * 0.35 + c.a * 0.2;
        vec3 shade = uMistShade * (0.34 + 1.02 * hollow);
        vec3 col = mix(shade, uMistLit * (0.86 + 0.28 * hollow), light);
        // thin crests glow when the sun is behind them
        float crest = smoothstep(0.45, 0.85, a.r * 0.55 + b.r * 0.45);
        col += uHazeWarm * crest * pow(west, 7.0) * 0.30 * open;
        // a path of light across the tops, leading to the sun
        col = mix(col, uMistLit * 1.12, pow(west, 60.0) * smoothstep(0.3, 0.8, hollow * 0.6 + crest * 0.5) * 0.55);
        float air = 1.0 - exp(-max(dist - 120.0, 0.0) / (uHazeFar * 1.7));
        color = vec4(mix(col, hazeTowards(view), air), 1.0);`}));o.name="cloudSea",o.frustumCulled=!1,o.renderOrder=14;let s=X3(e),l=new ci;l.setAttribute("position",new Te([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("aAt",new na(new Float32Array(s.flatMap(d=>d.slice(0,3))),3)),l.setAttribute("aSize",new na(new Float32Array(s.flatMap((d,u)=>[d[3],d[4],u*.618%1])),3));let h=new We(l,oa({name:"puffs",fog:!1,transparent:!0,depthWrite:!1,uniforms:{...ti,uBillow:t},vertexHead:`attribute vec3 aAt, aSize;
varying vec3 vWorld;
varying vec2 vUv;
varying float vSeed;`,vertex:`
        vec3 at = aAt;
        at.x += sin(uTime * 0.03 + aSize.z * 40.0) * aSize.x * 0.12;
        vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
        // lean towards the eye so it is never seen edge on
        vec3 away = normalize(at - cameraPosition);
        world = at + side * position.x * aSize.x + normalize(cross(side, away)) * position.y * aSize.y;
        vWorld = world; vUv = position.xy + 0.5; vSeed = aSize.z;`,fragmentHead:`varying vec3 vWorld;
varying vec2 vUv;
varying float vSeed;
uniform sampler2D uBillow;
${ai}`,fragment:`
        vec2 q = (vUv - 0.5) * 2.0;
        vec2 t = vUv * vec2(0.55, 0.26) + vSeed * 7.0 + vec2(uTime * 0.0035, 0.0);
        vec4 a = texture2D(uBillow, t);
        vec4 b = texture2D(uBillow, t * 2.6 + 0.3 - vec2(uTime * 0.006, 0.0));
        float lump = a.r * 0.6 + b.r * 0.4;
        // heaped on top, flatter underneath, ragged all round
        vec2 torn = q + (b.gb - 0.5) * 0.55 + (a.gb - 0.5) * 0.4;
        float body = 1.0 - length(torn * vec2(1.0, torn.y < 0.0 ? 1.7 : 1.05));
        float inside = smoothstep(0.0, 0.22, 1.0 - max(abs(q.x), abs(q.y)));
        float alpha = smoothstep(0.02, 0.62, body + (lump - 0.50) * 1.1) * inside;
        vec3 view = normalize(vWorld - cameraPosition);
        // lit from the sun's side and from above
        vec3 right = normalize(cross(view, vec3(0.0, 1.0, 0.0)));
        vec2 sunSide = normalize(vec2(dot(uSunDir, right), 0.75));
        float light = smoothstep(-0.35, 0.75, dot(q, sunSide) * 0.75 + (lump - 0.5) * 1.3 + dot((a.gb - 0.5) * 2.0, -sunSide) * 0.35);
        vec3 col = mix(uMistShade * 1.05, uMistLit, light) + uHazeWarm * pow(westward(view), 7.0) * (1.0 - alpha) * 0.4;
        float dist = distance(vWorld, cameraPosition);
        col = mix(col, hazeTowards(view), 1.0 - exp(-dist / (uHazeFar * 1.9)));
        color = vec4(col, alpha * 0.88 * smoothstep(40.0, 150.0, dist));`}));h.name="puffs",h.frustumCulled=!1,h.renderOrder=2;let c=new tt;return c.name="clouds",c.add(o,h),c}var Zl=56,_c=e=>oa({side:2,transparent:!0,depthWrite:!1,fog:!1,uniforms:ti,vertexHead:`attribute vec2 aFlow;
varying vec2 vFlow;
varying vec3 vWorld;`,vertex:"world = vWorld = position; vFlow = aFlow;",fragmentHead:`varying vec2 vFlow;
varying vec3 vWorld;
${ai}`,...e});function Fp(e){let t=[],a=[],r=[],i=e[0].points.length-1;e.forEach(({points:o,along:s},l)=>{o.forEach((h,c)=>{if(t.push(...h),a.push(c/i,s),l&&c){let d=l*(i+1)+c;r.push(d,d-1,d-i-1,d-1,d-i-2,d-i-1)}})});let n=new He;return n.setAttribute("position",new Te(t,3)),n.setAttribute("aFlow",new Te(a,2)),n.setIndex(r),n}function q3({width:e,points:t}){let a=kn(t),r=a.getLength(),i=Math.ceil(r/.8),n=Array.from({length:i+1},(g,_)=>{let S=a.getPointAt(_/i),b=a.getTangentAt(_/i),T=Math.hypot(b.x,b.z),A=[-b.z/T,b.x/T],w=je(S.x,S.z)+.05;return{along:_/i*r,points:[-.5,0,.5].map(E=>[S.x+A[0]*E*e,w,S.z+A[1]*E*e])}}),o=a.getPointAt(1),s=a.getTangentAt(1),l=Math.hypot(s.x,s.z),[h,c]=[s.x/l,s.z/l],d=je(o.x,o.z)+.05,u=Array.from({length:41},(g,_)=>{let S=_/40,b=1.2*Math.min(1,S*14)+6.6*Math.sqrt(S),T=e/2*(1+S*1.7);return{along:S*Zl,points:[-1,-.5,0,.5,1].map(A=>[o.x+h*(b+(1-A*A)*.7)-c*A*T,d-Zl*S**1.15,o.z+c*(b+(1-A*A)*.7)+h*A*T])}}),f=new tt;f.name="falls";let m=new We(Fp(n),_c({name:"stream",fragment:`
        vec3 view = normalize(vWorld - cameraPosition);
        float r = gNoise(vec2(vFlow.x * 4.0, vFlow.y * 0.9 - uTime * 1.5)) * 0.6 + gNoise(vec2(vFlow.x * 9.0, vFlow.y * 2.1 - uTime * 2.2)) * 0.4;
        vec3 c = mix(vec3(0.10, 0.30, 0.36) * uShadeTint, hazeTowards(view), 0.45);
        c = mix(c, uMistLit, smoothstep(0.56, 0.68, r) * 0.75);
        float edge = min(vFlow.x, 1.0 - vFlow.x);
        c = mix(uMistLit, c, smoothstep(0.02, 0.12, edge + (r - 0.5) * 0.06));
        color = vec4(c, smoothstep(0.0, 0.05, edge + (r - 0.5) * 0.08) * 0.94);`})),x=new We(Fp(u),_c({name:"fall",fragment:`
        float speed = 9.0 + vFlow.y * 0.12;
        float a = gNoise(vec2(vFlow.x * 11.0, vFlow.y * 0.16 - uTime * speed * 0.16));
        float b = gNoise(vec2(vFlow.x * 26.0 + 4.0, vFlow.y * 0.36 - uTime * speed * 0.36));
        float streak = a * 0.6 + b * 0.4;
        float depth = vFlow.y / ${Zl.toFixed(1)};
        vec3 c = mix(uMistShade, uMistLit * 1.06, smoothstep(0.34, 0.62, streak));
        float edge = min(vFlow.x, 1.0 - vFlow.x) * 2.0;
        float alpha = smoothstep(0.0, 0.35, edge + (streak - 0.5) * 0.7) * mix(0.96, 0.5 + streak * 0.5, depth);
        color = vec4(c, alpha * (1.0 - smoothstep(0.82, 1.0, depth + (a - 0.5) * 0.2)));`})),v=new ci;v.setAttribute("position",new Te([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),v.setIndex([0,1,2,0,2,3]);let p=Float32Array.from({length:42},(g,_)=>Math.abs(Math.sin(_*12.9898)*43758.5453)%1);v.setAttribute("aSeed",new na(p,3));let y=new We(v,_c({name:"spray",uniforms:{...ti,uFoot:{value:new D(o.x+h*8,d-Zl*.9,o.z+c*8)}},vertexHead:`attribute vec3 aSeed;
uniform vec3 uFoot;
varying vec2 vFlow;
varying float vA;`,vertex:`
        float life = fract(aSeed.x + uTime * (0.05 + 0.04 * aSeed.y));
        mat3 toWorld = transpose(mat3(viewMatrix));
        world = uFoot + vec3((aSeed.y - 0.5) * 13.0, life * 17.0, (aSeed.z - 0.5) * 9.0) + toWorld * vec3(position.xy * (7.0 + life * 15.0), 0.0);
        vFlow = position.xy + 0.5;
        vA = sin(life * 3.1416);`,fragmentHead:`varying vec2 vFlow;
varying float vA;
${ai}`,fragment:`
        float d = length(vFlow - 0.5) * 2.0;
        color = vec4(uMistLit, smoothstep(1.0, 0.15, d + gNoise(vFlow * 5.0) * 0.3) * vA * 0.34);`}));for(let g of[m,x,y])g.renderOrder=1;return y.frustumCulled=!1,f.add(m,x,y),f}function Op(e,t,a){let r=(e+1)*(t+1),i=new Float32Array(r*3),n=new Float32Array(r*3),o=[];for(let h=0;h<=t;h++)for(let c=0;c<=e;c++){let d=h*(e+1)+c,[u,f,m,x,v,p]=a(c/e,h/t);i.set([u,f,m],d*3),n.set([x,v,p],d*3),h<t&&c<e&&o.push(d,d+e+1,d+1,d+1,d+e+1,d+e+2)}let s=new He;s.setAttribute("position",new ht(i,3)),s.setAttribute("aFace",new ht(n,3)),s.setIndex(o),s.computeVertexNormals();let l=s.getAttribute("normal");for(let h=0;h<=t;h++){let[c,d]=[h*(e+1),h*(e+1)+e],u=new D(l.getX(c)+l.getX(d),l.getY(c)+l.getY(d),l.getZ(c)+l.getZ(d)).normalize();l.setXYZ(c,u.x,u.y,u.z),l.setXYZ(d,u.x,u.y,u.z)}return s}var bc=(e,t,a)=>{let r=Math.sin(e*127.1+t*311.7+a*74.7)*43758.5453;return r-Math.floor(r)};function to(e,t,a,r=1e9){let i=o=>{let s=(o%r+r)%r,l=t+bc(s,1,a)*5,h=Math.floor(l);return Ce(bc(s,h,a),bc(s,h+1,a),Je(.93,1,l-h))},n=Math.floor(e);return Ce(i(n),i(n+1),Je(.84,1,e-n))}function kp(e,t,a){let[r,i]=[a*13.7,a*5.3];return(n,o)=>{let s=ze(o/t,0,1),l=n/(Math.PI*2),[h,c]=[Math.cos(n),Math.sin(n)],d=to(l*8,o/(e*1.5+90),a,8),u=to(l*19+.4,o/(e*.6+45),a+31,19),f=to(l*47+.7,o/(e*.22+18),a+67,47);return[e*(1.04-.22*Je(0,.6,s)+.1*Je(.62,.95,s)+Nn(h*.9+r,c*.9+i+o/(t*1.4))*.14+(d-.5)*.3+(u-.5)*.13+(f-.5)*.05),Je(.6,.1,d*.6+u*.4)]}}function Y3([e,t,a,r],i){let n=kp(a,r,i);return{geo:Op(Math.round(ze(a*1.7,190,330)),Math.round(ze(r/4,70,220)),(o,s)=>{let l=o*Math.PI*2,[h,c]=[Math.cos(l),Math.sin(l)],d=Je(.93,1,s),u=Ce(-70,r,Math.min(1,s/.95))+(d>0?(ua(h*2+i,c*2,3)-.3)*a*.3*d:0),[f,m]=n(l,u),x=f*Math.sqrt(1-d*d*.9999);return[e+h*x,wi+u+a*.16*(1-(x/f)**2),t+c*x,l*a,u,m]}),size:6+a*.06,tree:ze(11+a*.07,13,30)}}function $3({x:e,z:t,span:a,height:r,thick:i},n){let o=Math.hypot(e,t),[s,l]=[-t/o,e/o],[h,c]=[e/o,t/o],d=u=>{let f=Math.PI*(1-u),m=Math.sin(f)**.62;return[Math.cos(f)*a*(1+.1*(1-m)),-70+(r-i*.9+70)*m]};return{geo:Op(170,260,(u,f)=>{let m=ze(f,5e-4,.9995),[x,v]=d(m-5e-4),[p,y]=d(m+5e-4),[g,_]=d(m),S=Math.hypot(p-x,y-v),[b,T]=[(p-x)/S,(y-v)/S],A=u*Math.PI*2,[w,E]=[Math.cos(A),Math.sin(A)],C=Math.sin(Math.PI*m),R=E>0?0:40,[I,z]=[g-T*w*i,_+b*w*i],U=to(I/62,z/150,n+R),k=to(I/27+.4,z/66,n+R+31),G=to(I/11+.7,z/28,n+R+67),q=i*(1.16-.3*C+(U-.5)*.34+(k-.5)*.18+(G-.5)*.08+Nn(g/190+w,_/190+E)*.18)*(1+.25*Je(.25,0,_/r)),te=w*q,ne=E*q*.82,ce=g-T*te,be=_+b*te;return[e+s*ce+h*ne,wi+be,t+l*ce+c*ne,ce,be,Je(.6,.1,U*.6+k*.4)]}),size:12,tree:26}}var Z3=()=>oa({name:"giants",side:2,fog:!1,uniforms:ti,vertexHead:`attribute vec3 aFace;
attribute float aSize;
varying vec3 vWorld, vNrm, vFace;
varying float vSize;`,vertex:"world = vWorld = position; vNrm = normal; vFace = aFace; vSize = aSize;",fragmentHead:`varying vec3 vWorld, vNrm, vFace;
varying float vSize;
${ai}
${Ip}`,fragment:`
      vec3 n = normalize(vNrm);
      if (!gl_FrontFacing) n = -n;
      vec3 c = rock(vWorld, n, vFace.xy, vSize, vFace.z, 1.0);
      // edges against the sunset catch its light
      vec3 view = normalize(vWorld - cameraPosition);
      float rim = pow(1.0 - abs(dot(n, view)), 3.0) * pow(westward(view), 3.0);
      c += uHazeWarm * rim * 0.55;
      color = vec4(throughAir(c, vWorld), 1.0);`}),ao=256;function K3(){let e=document.createElement("canvas");e.width=ao*4,e.height=ao;let t=e.getContext("2d"),a=Pt(23);return[[104,104,66,30],[112,96,50,34],[92,112,78,28],[116,108,58,38]].forEach(([r,i,n,o],s)=>{let l=ao*(s+.5);t.strokeStyle="rgb(58,58,58)",t.lineCap="round";for(let c of[-.42,.05,.46])t.lineWidth=c>0&&c<.1?15:9,t.beginPath(),t.moveTo(l,ao),t.quadraticCurveTo(l+c*12,204,l+c*r,i+24),t.stroke();let h=Array.from({length:o},()=>{let c=a()*Math.PI*2,d=Math.sqrt(a());return[Math.cos(c)*d,Math.sin(c)*d,.75+a()*.5]}).sort((c,d)=>d[1]-c[1]+(c[0]-d[0])*.3);for(let[c,d,u]of h){let[f,m]=[l+c*r*.8,i+d*n*.78],x=25*u,v=ze(.5-d*.42-c*.2,0,1);for(let p=0;p<4;p++){let y=Math.round(Ce(44,235,ze(v*(.45+p*.24),0,1)));t.fillStyle=`rgb(${y},${y},${y})`,t.beginPath();for(let g=0;g<=26;g++){let _=g/26*Math.PI*2,S=x*(1-p*.2)*(g%2?.86:1.06)*(.94+a()*.12);t.lineTo(f-p*x*.13+Math.cos(_)*S,m-p*x*.17+Math.sin(_)*S*.86)}t.fill()}}}),sc(e)}function J3(e){let t=Pt(404),a=[],r=[];for(let{geo:o,share:s,tree:l}of e){let h=o.getAttribute("position"),c=o.getAttribute("normal");for(let d=0;d<h.count;d++){let[u,f,m]=[h.getX(d),h.getY(d),h.getZ(d)],x=Je(.4,.58,ua(u/(l*5)+3,m/(l*5)+f/300,2)),v=Je(.5,.8,c.getY(d));if(f<wi+16||t()>s*x*v)continue;let p=l*(.65+t()*.7);a.push(u+(t()-.5)*l*.6,f-p*.14,m+(t()-.5)*l*.6),r.push(p,Math.floor(t()*4),t())}}let i=new ci;i.setAttribute("position",new Te([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aAt",new na(new Float32Array(a),3)),i.setAttribute("aLook",new na(new Float32Array(r),3));let n=new We(i,oa({name:"groves",side:2,alphaToCoverage:!0,fog:!1,uniforms:{...ti,uAtlas:{value:K3()}},vertexHead:`attribute vec3 aAt, aLook;
varying vec3 vWorld;
varying vec2 vUv;
varying float vTone;`,vertex:`
        vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
        float flip = fract(aLook.z * 7.0) > 0.8 ? -1.0 : 1.0;   // a few the other way round, for variety
        world = aAt + side * position.x * aLook.x * 1.12 + vec3(0.0, position.y * aLook.x, 0.0);
        vWorld = world; vTone = aLook.z;
        vUv = vec2((position.x * flip + 0.5 + aLook.y) * 0.25, 1.0 - position.y);`,fragmentHead:`varying vec3 vWorld;
varying vec2 vUv;
varying float vTone;
uniform sampler2D uAtlas;
${vh}
${ai}`,fragment:`
        vec4 t = texture2D(uAtlas, vUv);
        float a = cutout(t.a, vUv * vec2(${(ao*4).toFixed(1)}, ${ao.toFixed(1)}));
        if (a < 0.01) discard;
        vec3 lit = mix(vec3(0.20, 0.27, 0.085), vec3(0.45, 0.40, 0.14), vTone);
        vec3 shade = mix(vec3(0.022, 0.066, 0.072), vec3(0.050, 0.115, 0.105), vTone);
        vec3 c = paint(lit, shade, smoothstep(0.10, 0.62, t.r)) * (0.82 + 0.3 * t.r);
        color = vec4(throughAir(c, vWorld), a);`}));return n.name="groves",n.frustumCulled=!1,n}function Q3(e,t){let a=[],r=[],i=[];for(let[s,l,h]of e){let[c,d,u,f]=t[s],m=kp(u,f,s+1),x=l*Math.PI/180,[v,p]=[Math.cos(x),Math.sin(x)],y=f*.93,g=Math.max(...[-1,0,1].map(w=>m(x+w*h/u/2,y)[0])),_=y+26,S=0;for(let w=0;w<=y;w+=6)for(let E of[-1,0,1])S=Math.max(S,m(x+E*h/u/2,w)[0]+5);let[b,T]=[6,70],A=a.length/3;for(let w=0;w<=T;w++){let E=w/T,C=y-_*E,R=Ce(g*.985,S,Je(0,1,Math.sqrt(Math.min(1,E*9))))+12*E,I=h/2*(.8+.75*E);for(let z=0;z<=b;z++){let U=z/b*2-1,k=R+(1-U*U)*h*.16;if(a.push(c+v*k-p*U*I,wi+C,d+p*k+v*U*I),r.push(z/b,_*E,_,h),z&&w){let G=A+w*(b+1)+z;i.push(G,G-1,G-b-1,G-1,G-b-2,G-b-1)}}}}let n=new He;n.setAttribute("position",new Te(a,3)),n.setAttribute("aFlow",new Te(r,4)),n.setIndex(i);let o=new We(n,oa({name:"greatFalls",side:2,transparent:!0,depthWrite:!1,fog:!1,uniforms:ti,vertexHead:`attribute vec4 aFlow;
varying vec4 vFlow;
varying vec3 vWorld;`,vertex:"world = vWorld = position; vFlow = aFlow;",fragmentHead:`varying vec4 vFlow;
varying vec3 vWorld;
${ai}`,fragment:`
        // real water takes ten seconds to fall this far: the slowness is the size
        float w = vFlow.w, y = vFlow.y, v = y / vFlow.z;
        float t = uTime * 23.0;
        float x = vFlow.x * w;
        float a = gNoise(vec2(x * 0.42, (y - t) * 0.020));
        float b = gNoise(vec2(x * 1.10 + 9.0, (y - t * 1.15) * 0.048));
        float c = gNoise(vec2(x * 0.16 + 3.0, (y - t * 0.8) * 0.011));
        float body = a * 0.45 + b * 0.25 + c * 0.30;
        float edge = min(vFlow.x, 1.0 - vFlow.x) * 2.0;
        float alpha = smoothstep(0.05, 0.50, edge * 1.3 + (body - 0.5) * 1.2) * mix(1.0, smoothstep(0.30, 0.62, body), 0.25 + v * 0.55);
        alpha *= smoothstep(0.0, 0.012, v) * (1.0 - smoothstep(0.90, 1.0, v));
        vec3 view = normalize(vWorld - cameraPosition);
        vec3 col = mix(uMistShade * 1.12, uMistLit * 1.12, smoothstep(0.32, 0.66, body));
        col += uHazeWarm * pow(westward(view), 5.0) * 0.3;
        color = vec4(throughAir(col, vWorld), alpha * 0.96);`}));return o.name="greatFalls",o.frustumCulled=!1,o.renderOrder=1,o}function e5(){let e={roof:[],wall:[],light:[]},t=(n,o,s,l,h)=>n.push(...o,...s,...l,...o,...l,...h),a=(n,o,s,l)=>{let h=[[-o,-o],[o,-o],[o,o],[-o,o]];for(let c=0;c<4;c++){let[d,u]=[h[c],h[(c+1)%4]];t(n,[d[0],s,d[1]],[d[0],l,d[1]],[u[0],l,u[1]],[u[0],s,u[1]])}},r=0;a(e.wall,.3,0,.05),r=.05;for(let n=0;n<5;n++){let o=.2-n*.03,s=.125-n*.008;a(e.wall,o,r,r+s);for(let u=0;u<4;u++)for(let f of[-.6,0,.6]){let[m,x]=[[1,0],[0,1],[-1,0],[0,-1]][u],v=(p,y)=>[m*(o+.003)-x*p*o,r+y*s,x*(o+.003)+m*p*o];t(e.light,v(f-.2,.16),v(f-.2,.78),v(f+.2,.78),v(f+.2,.16))}r+=s;let[l,h,c]=[o*.62,o*1.75,.062],d=(u,f)=>{let m=Ce(h,l,f),x=Math.abs(u)**3;return[u*m*(1+.1*x*(1-f)),r-.012+c*f**.6+.05*x*(1-f)**2,m*(1+.1*x*(1-f))]};for(let u=0;u<4;u++){let[f,m]=[[1,0],[0,1],[-1,0],[0,-1]][u],x=([v,p,y])=>[v*f-y*m,p,v*m+y*f];for(let v=0;v<8;v++)for(let p=0;p<3;p++){let[y,g]=[v/8*2-1,(v+1)/8*2-1];t(e.roof,x(d(y,p/3)),x(d(y,(p+1)/3)),x(d(g,(p+1)/3)),x(d(g,p/3)))}}r+=c*.8}a(e.roof,.012,r,r+.11);let i=(n,o,s,l)=>{let h=new He;h.setAttribute("position",new Te(n,3)),h.computeVertexNormals();let c=n.length/3,d=u=>new Te(Array.from({length:c},()=>new Le(u).toArray()).flat(),3);return h.setAttribute("aLit",d(o)),h.setAttribute("aShade",d(s)),h.setAttribute("aGlow",new Te(new Float32Array(c).fill(l),1)),h};return mi([i(e.roof,"#9fb0b8","#26354f",0),i(e.wall,"#d9805c","#5c3440",0),i(e.light,"#ffd58a","#ffc66e",1)])}function t5(e,t){let a=e5(),r=new We(mi(e.map(([i,n],o)=>{let s=t[i].geo.getAttribute("position"),l=new D(0,-1/0,0);for(let h=0;h<s.count;h++)s.getY(h)>l.y&&l.fromBufferAttribute(s,h);return a.clone().scale(n,n,n).rotateY(.5+o*.7).translate(l.x,l.y-n*.035,l.z)})),oa({name:"pagodas",side:2,fog:!1,uniforms:ti,vertexHead:`attribute vec3 aLit, aShade;
attribute float aGlow;
varying vec3 vWorld, vNrm, vLit, vShade;
varying float vGlow;`,vertex:"world = vWorld = position; vNrm = normal; vLit = aLit; vShade = aShade; vGlow = aGlow;",fragmentHead:`varying vec3 vWorld, vNrm, vLit, vShade;
varying float vGlow;
${ai}`,fragment:`
        vec3 n = normalize(vNrm);
        if (dot(n, vWorld - cameraPosition) > 0.0) n = -n;
        vec3 c = paint(vLit, vShade, smoothstep(0.0, 0.25, dot(n, uSunDir)));
        vec3 far = throughAir(c, vWorld);
        color = vec4(mix(far, mix(far, vec3(1.0, 0.74, 0.36) * 1.25, 0.82), vGlow), 1.0);`}));return r.name="pagodas",r.frustumCulled=!1,r}function a5({arches:e,pillars:t,falls:a,pagodas:r}){let i=new tt;i.name="giants";let n=Z3(),o=[...t.map((s,l)=>({...Y3(s,l+1),share:s[2]>100?.3:.5})),...e.map((s,l)=>({...$3(s,50+l),share:.34}))];for(let{geo:s,size:l}of o){s.setAttribute("aSize",new Te(new Float32Array(s.getAttribute("position").count).fill(l),1));let h=new We(s,n);h.matrixAutoUpdate=!1,h.renderOrder=12,i.add(h)}return i.add(J3(o),Q3(a,t),t5(r,o)),i}var Bp=512,ln=8;function r5(){let e=()=>new Na(Bp,Bp,{type:Lr,depthBuffer:!1,wrapS:cn,wrapT:cn,magFilter:Ua,minFilter:Ua}),t=e(),a=e(),r=new ia({depthTest:!1,depthWrite:!1,uniforms:{tex:{value:null},dt:{value:0},centre:{value:new le},count:{value:0},from:{value:Array.from({length:ln},()=>new le)},to:{value:Array.from({length:ln},()=>new le)},brush:{value:Array.from({length:ln},()=>new D)}},vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tex;
      uniform float dt;
      uniform vec2 centre;
      uniform int count;
      uniform vec2 from[${ln}], to[${ln}];
      uniform vec3 brush[${ln}];   // inner radius, outer radius, force
      varying vec2 vUv;
      // shove everything within reach of the segment p0-p1 out of the way
      void shove(vec2 p, vec2 p0, vec2 p1, float inner, float outer, float force, inout vec2 x, inout vec2 v){
        vec2 d = p1 - p0;
        float len = length(d);
        float h = clamp(dot(p - p0, d) / max(dot(d, d), 1e-6), 0.0, 1.0);
        vec2 away = p - (p0 + d * h);
        float r = length(away);
        // standing still only nudges the nearest blades; running sweeps wider
        float moving = smoothstep(0.004, 0.035, len);
        float w = 1.0 - smoothstep(inner, outer * mix(0.55, 1.0, moving), r);
        if (w <= 0.0) return;
        vec2 fwd = len > 1e-4 ? d / len : vec2(0.0);
        vec2 want = (away / max(r, 0.03) + fwd * moving * 0.7) * w * force * mix(0.42, 1.0, moving);
        // only ever push further out, never pull a bent blade back upright
        float k = clamp(w * 1.6, 0.0, 1.0) * step(length(x) * 0.6, length(want));
        x = mix(x, want, k);
        v = mix(v, want * moving * 0.8, k);
      }
      void main(){
        vec2 base = vUv * ${40 .toFixed(1)};
        vec2 p = base + ${40 .toFixed(1)} * floor((centre - base) / ${40 .toFixed(1)} + 0.5);
        vec4 s = texture2D(tex, vUv);
        vec2 x = s.xy, v = s.zw;
        v += (-3.0 * x - 1.35 * v) * dt;
        x += v * dt;
        for (int i = 0; i < count; i++) shove(p, from[i], to[i], brush[i].x, brush[i].y, brush[i].z, x, v);
        // texels about to wrap round to the far side start clean
        float keep = 1.0 - smoothstep(${16 .toFixed(1)}, ${(40*.47).toFixed(1)}, length(p - centre));
        gl_FragColor = vec4(x, v) * keep;
      }`}),i=new He;i.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));let n=new We(i,r);n.frustumCulled=!1;let o=new Io(-1,1,1,-1,0,1),s=r.uniforms,l=new WeakMap;return{update(h,c,d){let u=0;for(let f of d){let m=l.get(f)??{x:f.x,z:f.z},x=Math.hypot(f.x-m.x,f.z-m.z)>1.5;u<ln&&!sh(f)&&(s.from.value[u].set(x?f.x:m.x,x?f.z:m.z),s.to.value[u].set(f.x,f.z),s.brush.value[u].set(f.brush.inner,f.brush.outer,f.brush.force),u++),l.set(f,{x:f.x,z:f.z})}s.count.value=u,s.centre.value.set(d[0].x,d[0].z),s.dt.value=Math.min(c,1/30),s.tex.value=t.texture,h.setRenderTarget(a),h.render(n,o),h.setRenderTarget(null),[t,a]=[a,t],Fe.uWake.value=t.texture}}}var Vp=class fm extends We{constructor(t,a={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Sa;let r=this,i=a.color===void 0?new Le(8355711):new Le(a.color),n=a.textureWidth||512,o=a.textureHeight||512,s=a.clipBias||0,l=a.shader||fm.ReflectorShader,h=a.multisample===void 0?4:a.multisample,c=new hi,d=new D,u=new D,f=new D,m=new it,x=new D(0,0,-1),v=new Ft,p=new D,y=new D,g=new Ft,_=new it,S=this.camera,b=new Na(n,o,{samples:h,type:Lr}),T=new ia({name:l.name===void 0?"unspecified":l.name,uniforms:Ds.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(A,w,E){if(u.setFromMatrixPosition(r.matrixWorld),f.setFromMatrixPosition(E.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),p.subVectors(u,f),p.dot(d)>0)return;p.reflect(d).negate(),p.add(u),m.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),y.subVectors(u,x),y.reflect(d).negate(),y.add(u),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(d),S.lookAt(y),S.far=E.far,S.updateMatrixWorld(),S.projectionMatrix.copy(E.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(r.matrixWorld),c.setFromNormalAndCoplanarPoint(d,u),c.applyMatrix4(S.matrixWorldInverse),v.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let C=S.projectionMatrix;g.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],g.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],g.z=-1,g.w=(1+C.elements[10])/C.elements[14],v.multiplyScalar(2/v.dot(g)),C.elements[2]=v.x,C.elements[6]=v.y,C.elements[10]=v.z+1-s,C.elements[14]=v.w,r.visible=!1;let R=A.getRenderTarget(),I=A.xr.enabled,z=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,S),A.xr.enabled=I,A.shadowMap.autoUpdate=z,A.setRenderTarget(R);let U=E.viewport;U!==void 0&&A.state.viewport(U),r.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),r.material.dispose()}}};Vp.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var i5=0;function n5(e,t){let a=i5++%2,r={name:"LakeShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uHeightTex:{value:null},uSunDir:{value:new D},uSunTint:{value:new Le},uShallow:{value:new Le(e.colours[0])},uMid:{value:new Le(e.colours[1])},uDeep:{value:new Le(e.colours[2])},uBathers:{value:null},uLevel:{value:e.level},...Ds.clone(xe.fog)},vertexShader:`
      uniform mat4 textureMatrix;
      attribute float aShore;
      varying vec4 vRefl;
      varying vec3 vW;
      varying float vShore;
      #include <common>
      #include <fog_pars_vertex>
      void main(){
        vRefl = textureMatrix * vec4(position, 1.0);
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vShore = aShore;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform sampler2D uHeightTex;
      uniform float uTime, uLevel;
      uniform vec3 uBathers[6];
      uniform vec3 uSunDir, uSunTint, uShallow, uMid, uDeep;
      varying vec4 vRefl;
      varying vec3 vW;
      varying float vShore;   // metres outside the lake
      ${Yo}
      #include <common>
      #include <fog_pars_fragment>
      float waves(vec2 p){
        float t = uTime;
        return gNoise(p * 0.55 + vec2(t * 0.22, t * 0.1)) * 0.6
             + gNoise(p * 1.5 - vec2(t * 0.3, -t * 0.16)) * 0.28
             + gNoise(p * 3.6 + vec2(-t * 0.35, t * 0.42)) * 0.12;
      }
      void main(){
        vec2 p = vW.xz;
        float bed = texture2D(uHeightTex, (p + ${Ea.toFixed(1)} + 0.5) / 401.0).r;
        float depth = uLevel - bed;
        if (depth < -0.02 || vShore > 5.0) discard;   // a hollow elsewhere is no pond

        vec2 q = p * vec2(0.7, 1.5);            // ripples stretched along x
        float e = 0.12;
        float w0 = waves(q);
        vec2 slope = vec2(waves(q + vec2(e, 0.0)) - w0, waves(q + vec2(0.0, e)) - w0) / e;
        // whoever is in it: foam round them, and rings going out
        float stir = 0.0;
        for (int i = 0; i < 6; i++) {
          vec2 d = p - uBathers[i].xy;
          float r = length(d);
          if (uBathers[i].z <= 0.0 || r > 2.6) continue;
          float ring = sin(r * 8.5 - uTime * 4.6);
          slope += d / max(r, 0.05) * ring * exp(-r * 1.4) * 1.1 * uBathers[i].z;
          float lace = gNoise(d * 5.0 + uTime * 0.9);
          float near = (1.0 - smoothstep(0.018, 0.055, abs(r - 0.27 - 0.16 * lace))) * smoothstep(0.2, 0.5, gNoise(d * 3.4 - uTime * 0.5 + 7.0));
          float far = smoothstep(0.86, 1.0, ring + (lace - 0.5) * 0.4) * (1.0 - smoothstep(0.5, 1.9, r)) * 0.36;
          stir = max(stir, max(near, far) * uBathers[i].z);
        }
        vec3 V = cameraPosition - vW;
        float dist = length(V);
        V /= dist;
        vec3 N = normalize(vec3(-slope.x * 0.22, 1.0, -slope.y * 0.22));
        float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        fres = clamp(0.05 + 0.75 * fres, 0.0, 0.8);

        vec2 ruv = vRefl.xy / vRefl.w + slope * vec2(0.02, 0.045);
        vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.001, 0.999)).rgb;

        // sand -> turquoise -> teal -> blue
        vec3 body = mix(uShallow, uMid, smoothstep(0.05, 0.75, depth));
        body = mix(body, uDeep, smoothstep(0.6, 2.6, depth));
        body *= 0.86 + 0.3 * w0;

        // web of light over the shallows
        float ca = abs(gNoise(p * 1.7 + slope * 0.5 + uTime * 0.16) - 0.5) + abs(gNoise(p * 2.3 - uTime * 0.13 + 9.0) - 0.5);
        float caustic = smoothstep(0.16, 0.03, ca) * smoothstep(1.9, 0.1, depth);
        body += vec3(0.35, 0.5, 0.36) * caustic * 0.55;

        vec3 col = mix(body * uSunTint, refl, fres);

        // flat painted glints
        vec2 gp = p + slope * 0.35;
        float g1 = gNoise(vec2(gp.x * 0.8 + uTime * 0.14, gp.y * 4.6 - uTime * 0.3));
        float g2 = gNoise(vec2(gp.x * 1.7 - uTime * 0.18, gp.y * 8.5 + uTime * 0.35) + 13.0);
        float band = gNoise(p * 0.10 + vec2(uTime * 0.02, 4.0));
        float glint = smoothstep(0.70, 0.92, g1 * 0.72 + g2 * 0.36) * smoothstep(0.35, 0.72, band);
        float swell = smoothstep(0.52, 0.75, g1) * 0.16 + smoothstep(0.55, 0.8, g2) * 0.10;
        col = mix(col, col * 1.25 + vec3(0.05, 0.13, 0.14), swell * 1.6);
        col = mix(col, vec3(0.80, 0.95, 0.93), glint * 0.62);
        vec3 H = normalize(V + uSunDir);
        col += vec3(1.0, 0.95, 0.8) * pow(max(dot(N, H), 0.0), 420.0) * 0.8;

        // lapping foam line
        float n = gNoise(p * 2.2 + uTime * 0.2);
        float lap = 0.07 + 0.05 * sin(uTime * 0.9 + gNoise(p * 0.4) * 9.0);
        float foam = 1.0 - smoothstep(lap, lap + 0.05, depth + (n - 0.5) * 0.09);
        foam = max(foam, 0.55 * (1.0 - smoothstep(0.02, 0.05, abs(depth - lap - 0.2 - (n - 0.5) * 0.14))));
        foam = max(foam, stir);
        col = mix(col, vec3(0.97, 1.0, 0.96), foam * 0.85);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`},i=e.r*2.6+5,n=new _r(i,i,60,60),o=n.getAttribute("position");n.setAttribute("aShore",new ht(Float32Array.from({length:o.count},(c,d)=>e.distance(e.x+o.getX(d),e.z-o.getY(d))),1));let s=new Vp(n,{textureWidth:t,textureHeight:Math.round(t*.5625),multisample:2,shader:r});s.rotation.x=-Math.PI/2,s.position.set(e.x,e.level,e.z);let l=s.material.uniforms;l.uTime=Fe.uTime,l.uBathers=Fe.uBathers,l.uHeightTex=Fe.uHeightTex,l.uSunDir=Fe.uSunDir,l.uSunTint=Fe.uSunTint,s.material.fog=!0,s.name="water",s.renderOrder=5;let h=s.onBeforeRender;return s.onBeforeRender=(c,d,u)=>{let f=e.distance(u.position.x,u.position.z),m=f>e.r*2?8:f>e.r?4:2;ph.index%m===a&&h.call(s,c,d,u)},s}async function o5({canvas:e,quality:t,environment:a,step:r}){let i=d_(e,t,Ne.far),{scene:n,camera:o,renderer:s,post:l}=i,h=Rw(n,t.shadowMap);await r(.15,"trees");let c=new zw,d=xw(c);Ow(c,Ne);let u=A3(Ne);await r(.4,"grass");let f=Tw(Ne),m=[mp({name:"grass",density:t.nearGrass,fade:[18.7,25.5],cell:6.4,bladeW:.047,bladeH:.44,tuft:.46,levels:5,seed:1}),U3({density:t.sprigs,fade:[19.8,25.5],cell:12.8})],x=mp({name:"farGrass",density:t.farGrass,fade:[46,62.7],cell:14,bladeW:.12,bladeH:.46,tuft:.95,levels:3,seed:2});await r(.6,"kites");let v=P3(),p=R3(),y=xM(Ne),g=Pw(f.all),_=r5();for(let H of[y.group,g.mesh,p.mesh])H.traverse(ge=>ge.layers.set(1));let S=c.build();n.add(d.group,u.group,S,...m.map(H=>H.group),x.group,f.group,F3(),v.group,y.group,g.mesh,p.mesh);for(let H of Go)n.add(n5(H,H===Ne.lake?t.reflection:t.reflection/2));Ne.land&&n.add(k3(Ne.land)),Ne.clouds&&n.add(j3(Ne.giants),a5(Ne.giants)),Ne.stream&&n.add(q3(Ne.stream));let[b,...T]=await Promise.all([Ne.hero,...Ne.companions].map(zh)),A=[b,...T],w=await Promise.all((Ne.residents??[]).map(Qy));n.add(...A.map(H=>H.root),...w.map(H=>H.root));let E=n_(),C=D_({map:Ne,hero:b,companions:T}),R=null,I=()=>de.bodies[0],z=jb({button:document.getElementById("bowBtn"),sight:document.getElementById("sight"),surface:e,onShoot:H=>R.shoot(I(),z.seek(),H)});z.along=(H,ge)=>R.along([0,0],H,ge),z.seek=H=>R.mark(b,H??[0,0],H?.5:o.position.distanceTo(b.root.position)*.85);let U=u.train?Bb(u.train):null,k=H=>1/(1+o.position.distanceTo(H)/12),G=C3(n),q=Vb({ripples:G,sound:(H,ge)=>E.sound(H,k(ge))}),te=zb({hero:b,camera:o,shoal:u.shoal,ripples:G,ui:Jb({button:document.getElementById("fishBtn"),card:document.getElementById("catch")}),on:{sound:(H,ge)=>E.sound(H,k(ge)),catch:H=>de.land(H),say:H=>de.mutter(H)}}),ne=M_({map:Ne,hero:b,companions:T,bow:z,fishing:te,ride:U,blocks:(H,ge)=>u.train?.blocks(H,ge)??!1,obstacles:[...c.stems,...u.solids,...w.map(({x:H,z:ge,size:se})=>({x:H,z:ge,r:se}))],canvas:e,stick:uM(document.getElementById("stick")),onMoveKey:()=>ce===C&&K(ne)}),ce=C,be=Kb(e),Z=null,V=!1,K=(H,...ge)=>{for(let se of A)Object.assign(se,{seated:!1,aboard:!1});ce=H,V||=ce===ne,ce.enter(...ge)},ie=()=>{C.enter(),C.update(0);for(let H of A)Object.assign(H,{speed:0,seated:!1});for(let H=0;H<12;H++){let[ge,se]=[Math.random()*Math.PI*2,.5+Math.random()*2.5],[ve,Ve]=[b.x+Math.cos(ge)*se,b.z+Math.sin(ge)*se];if(uh(ve,Ve)&&!pi(ve,Ve)){for(let Ie of T)Object.assign(Ie,{x:Ie.x+ve-b.x,z:Ie.z+Ve-b.z});Object.assign(b,{x:ve,z:Ve});break}}K(ne,!0)},re=dM({music:E,onToggleMode:()=>Z=ce===C?ie:()=>K(C)}),de=yb({map:rh,scene:n,camera:o,hero:b,music:E,ride:U,hides:d.hides,on:{shoot:(H,ge)=>R.seen(H,ge),stick:(H,ge)=>R.told(H,ge),gone:H=>(R.gone(H),te.gone(H)),fish:te.follow,land:te.told}}),Ee=vb({residents:w,specs:Ne.residents??[],hero:b,camera:o,music:E,speech:Af(document.getElementById("speech"))}),Me=S.children.filter(H=>H.name==="trunks"),ae=u.group.children.filter(H=>!u.airborne.includes(H));R=Tb({scene:n,camera:o,solid:[d.group,...ae,...Me,...n.children.filter(H=>H.name==="cliff")],people:()=>de.bodies,send:de,onSound:(H,ge)=>E.sound(H,k(ge))}),u.train&&(u.train.clock=de.clock);let P=null,M=new D,O=new D,B=new D,$=0,F=0,he=!0,J={stage:i,scene:n,map:Ne,actors:A,film:C,explore:ne,music:E,foliage:c,company:de,archery:R,fishing:te,train:u.train,get mode(){return ce},play:K,setEnvironment(H){let ge=Lc[H];for(let se of[h,y,p])se.apply(ge);v.apply(ge.sky),$=ge.sky.shafts},seek(H,ge=C.paused){ce!==C&&K(C),C.time=H,C.paused=ge,he=!0},frame(H){ph.index++,F+=H,Fe.uTime.value=F;let{train:ge}=u;ge&&ce===C&&ge.cue(C.time),u.update(F,[...A,...de.everyone],o.position);for(let ke of A)U?.carry(ke);U?.update(b,H),z.usable=ce===ne&&!te.active&&!b.swimming,z.update(H),Object.assign(b,{aiming:z.drawing,draw:z.power,tilt:z.tilt}),te.update(H,ce===ne&&!z.drawing&&!b.aboard&&b.depth<.3&&b.fall===null),ce.update(H);for(let ke of A)ke.update(H,F,he);for(let ke of w)ke.update(H,F,b);he=!1,de.explore(ce===ne);let se=[...A,...de.walkers];_.update(s,H,se),g.update(H,F,se),q.update(H,se),G.update(H),M.copy(b.root.position).y+=.7,ce.frame(o,M,H),o.position.y=Math.max(o.position.y,Math.max(je(o.position.x,o.position.z),Yr(o.position.x,o.position.z),Ja)+.5),o.updateMatrixWorld(),de.update(H,F),Ee.update(H,ce===ne),R.update(H),o.getWorldDirection(O);let ve=Math.hypot(O.x,O.z)||1,Ve=o.position.distanceTo(M),Ie=ke=>[o.position.x+O.x/ve*ke,o.position.z+O.z/ve*ke],ye=Ie(Math.min(18,Ve*Math.max(ve,.45)));for(let ke of m)ke.update(ye,o.position);let et=Ie(40);if(x.update(et,o.position),Fe.uFarCenter.value.set(et[0],0,et[1]),h.update(...Ie(26)),c.shade(...Ie(16)),ge){let ke=Math.max(0,1-o.position.distanceTo(ge.position)/90)**1.5;ge.chuffed&&E.chuff(ke),ge.calling&&E.whistle(.25+ke)}d.update(F,{hero:b,camera:o,train:ge,walkers:[...A,...de.walkers]}),v.update(H,o);let{height:at}=i.stats;y.update(H,F,M,at/2/Math.tan(o.fov*Math.PI/360)),E.setLake(1-Je(0,26,Fu(b.x,b.z)));let At=Je(.35,.8,-O.y),Qe=l.uniforms;Qe.focus.value=Ve,Qe.range.value=ce.lens?.range??Ce(Ne.crisp?150:62,14,At),Qe.maxBlur.value=(ce.lens?.blur??Ce(3.2,8,At))*at/1080,Qe.tilt.value=At*.9,B.copy(o.position).addScaledVector(Fe.uDiscDir.value,1e3).project(o);let xt=O.dot(Fe.uDiscDir.value),[we,Ae]=[B.x*.5+.5,B.y*.5+.5],ot=ke=>Je(-.04,.24,Math.min(ke,1-ke));l.setSun(we,Ae,$*Je(.35,.75,xt)*ot(we)*ot(Ae)),re.update(ce),ce===ne?P?.update(performance.now(),{x:b.x,z:b.z,yaw:b.yaw,colour:de.colour},de.people):P?.close(),l.render(n,o),h.link(),ce===C&&C.done&&(Z??=V?ie:()=>K(C)),Z&&(be(),Z(),Z=null,he=!0)},async warmUp(){await r(.78,"colours"),s.setRenderTarget(l.scene),await s.compileAsync(n,o),s.setRenderTarget(null),await r(.88,"chart");let H=[v.group,y.group,g.mesh,p.mesh,x.group,...m.map(se=>se.group),...[...A,...w].map(se=>se.root),...u.airborne,...u.train?.cars??[],n.getObjectByName("giants")],ge=pM({renderer:s,scene:n,lighting:h,hide:H,square:Ne.chart,lanes:Pu,pixels:t.chart});P=Zb({small:document.getElementById("chart"),big:document.getElementById("bigChart"),photo:ge,map:Ne}),await r(.94,"door")},explorer:()=>Z=ie,start(H){let ge=null;s.setAnimationLoop(se=>{let ve=ze((se-(ge??se))/1e3,0,.05);i.draw(()=>J.frame(ve)),ge=se,ph.index>=3&&(H?.(),H=null)})}};return J.setEnvironment(a),J}var Kl=new URLSearchParams(location.search),Gp=(e,t,a)=>Object.hasOwn(e,t)?t:a,ro=await o5({step:(e,t)=>globalThis.splash?.step(e,t),canvas:document.getElementById("scene"),quality:Dc[Gp(Dc,Kl.get("quality"),B_?"phone":Zi.on?"medium":"high")],environment:Gp(Lc,Kl.get("env"),Ne.environment)}),Hp=Kl.has("t");Hp?ro.seek(Number(Kl.get("t")),!0):ro.film.paused=!0,await ro.warmUp(),ro.start(async()=>{if(Hp)return globalThis.splash?.done();await globalThis.splash?.title(ro.explorer),ro.film.paused=!1});
