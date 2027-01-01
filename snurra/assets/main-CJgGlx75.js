var _p=Object.defineProperty;var Sp=(i,e,t)=>e in i?_p(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var K=(i,e,t)=>Sp(i,typeof e!="symbol"?e+"":e,t);import{t as mc,p as gc,S as bc,i as wc,H as Cp,D as Ap,e as ao,b as Mn,h as yc,K as vc,j as Ke,k as xc,m as kc,r as En,N as kl,n as Zs,I as _l,o as _c,q as Sl,u as Mp,v as Qt,x as Ep,y as Tp,F as Lp,A as Dp,l as le,z as Op,B as Sc,C as Rp,E as Cc,G as Bp,J as Cr,L as Ip,O as Ac,Q as wa,R as ya,T as Np,U as Pp,V as Wp,s as Mc,W as Ec,X as Hp,Y as Fp,g as Tc,w as Vp,Z as ho,_ as $p,$ as qp,a0 as zp,M as Lc,P as Kp,f as Up,a as jp,d as Gp,a1 as Yp,c as Jp}from"./gridTable-BWML33aG.js";function Xp(i){const e=mc(i);if(e.length===0||e.some(t=>t.type==="error"||t.type==="str"))return!1;try{const t=gc(e);return wc(t)}catch(t){if(t instanceof bc)return!1;throw t}}function va(i){return`"${i.replace(/"/g,"'")}"`}function xa(i,e=!1){if(e)return va(i);const t=i.trim();return t===""?"":t.length>=2&&t.startsWith('"')&&t.endsWith('"')&&!t.slice(1,-1).includes('"')||Xp(t)?t:va(t)}function Qp(i){const e=i.trim(),t=/^"([^"]*)"$/.exec(e);return t?t[1]:e}function Dc(i){const e=i.trim();if(e==="")return;const t=mc(e);if(t.some(s=>s.type==="error"))return;let n;try{n=gc(t)}catch(s){if(s instanceof bc)return;throw s}if(wc(n))return n.t==="str"?"text":n.t==="date"?"date":n.t==="dur"?"duration":n.t==="bool"?"boolean":e.endsWith("%")?"percent":"number"}function Zp(i,e){if(e==="text")return xa(i,!0);const t=xa(i);return e===void 0||t===""||Dc(t)===e?t:void 0}let co=[],Oc=[];(()=>{let i="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map(e=>e?parseInt(e,36):1);for(let e=0,t=0;e<i.length;e++)(e%2?Oc:co).push(t=t+i[e])})();function em(i){if(i<768)return!1;for(let e=0,t=co.length;;){let n=e+t>>1;if(i<co[n])t=n;else if(i>=Oc[n])e=n+1;else return!0;if(e==t)return!1}}function ka(i){return i>=127462&&i<=127487}const _a=8205;function tm(i,e,t=!0,n=!0){return(t?Rc:nm)(i,e,n)}function Rc(i,e,t){if(e==i.length)return e;e&&Bc(i.charCodeAt(e))&&Ic(i.charCodeAt(e-1))&&e--;let n=Ar(i,e);for(e+=Sa(n);e<i.length;){let s=Ar(i,e);if(n==_a||s==_a||t&&em(s))e+=Sa(s),n=s;else if(ka(s)){let r=0,o=e-2;for(;o>=0&&ka(Ar(i,o));)r++,o-=2;if(r%2==0)break;e+=2}else break}return e}function nm(i,e,t){for(;e>1;){let n=Rc(i,e-2,t);if(n<e)return n;e--}return 0}function Ar(i,e){let t=i.charCodeAt(e);if(!Ic(t)||e+1==i.length)return t;let n=i.charCodeAt(e+1);return Bc(n)?(t-55296<<10)+(n-56320)+65536:t}function Bc(i){return i>=56320&&i<57344}function Ic(i){return i>=55296&&i<56320}function Sa(i){return i<65536?1:2}class q{lineAt(e){if(e<0||e>this.length)throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,n){[e,t]=Tn(this,e,t);let s=[];return this.decompose(0,e,s,2),n.length&&n.decompose(0,n.length,s,3),this.decompose(t,this.length,s,1),it.from(s,this.length-(t-e)+n.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=Tn(this,e,t);let n=[];return this.decompose(e,t,n,0),it.from(n,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),n=this.length-this.scanIdentical(e,-1),s=new ti(this),r=new ti(e);for(let o=t,l=t;;){if(s.next(o),r.next(o),o=0,s.lineBreak!=r.lineBreak||s.done!=r.done||s.value!=r.value)return!1;if(l+=s.value.length,s.done||l>=n)return!0}}iter(e=1){return new ti(this,e)}iterRange(e,t=this.length){return new Nc(this,e,t)}iterLines(e,t){let n;if(e==null)n=this.iter();else{t==null&&(t=this.lines+1);let s=this.line(e).from;n=this.iterRange(s,Math.max(s,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new Pc(n)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(e.length==0)throw new RangeError("A document must have at least one line");return e.length==1&&!e[0]?q.empty:e.length<=32?new ee(e):it.from(ee.split(e,[]))}}class ee extends q{constructor(e,t=im(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,n,s){for(let r=0;;r++){let o=this.text[r],l=s+o.length;if((t?n:l)>=e)return new sm(s,l,n,o);s=l+1,n++}}decompose(e,t,n,s){let r=e<=0&&t>=this.length?this:new ee(Ca(this.text,e,t),Math.min(t,this.length)-Math.max(0,e));if(s&1){let o=n.pop(),l=ls(r.text,o.text.slice(),0,r.length);if(l.length<=32)n.push(new ee(l,o.length+r.length));else{let a=l.length>>1;n.push(new ee(l.slice(0,a)),new ee(l.slice(a)))}}else n.push(r)}replace(e,t,n){if(!(n instanceof ee))return super.replace(e,t,n);[e,t]=Tn(this,e,t);let s=ls(this.text,ls(n.text,Ca(this.text,0,e)),t),r=this.length+n.length-(t-e);return s.length<=32?new ee(s,r):it.from(ee.split(s,[]),r)}sliceString(e,t=this.length,n=`
`){[e,t]=Tn(this,e,t);let s="";for(let r=0,o=0;r<=t&&o<this.text.length;o++){let l=this.text[o],a=r+l.length;r>e&&o&&(s+=n),e<a&&t>r&&(s+=l.slice(Math.max(0,e-r),t-r)),r=a+1}return s}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let n=[],s=-1;for(let r of e)n.push(r),s+=r.length+1,n.length==32&&(t.push(new ee(n,s)),n=[],s=-1);return s>-1&&t.push(new ee(n,s)),t}}class it extends q{constructor(e,t){super(),this.children=e,this.length=t,this.lines=0;for(let n of e)this.lines+=n.lines}lineInner(e,t,n,s){for(let r=0;;r++){let o=this.children[r],l=s+o.length,a=n+o.lines-1;if((t?a:l)>=e)return o.lineInner(e,t,n,s);s=l+1,n=a+1}}decompose(e,t,n,s){for(let r=0,o=0;o<=t&&r<this.children.length;r++){let l=this.children[r],a=o+l.length;if(e<=a&&t>=o){let h=s&((o<=e?1:0)|(a>=t?2:0));o>=e&&a<=t&&!h?n.push(l):l.decompose(e-o,t-o,n,h)}o=a+1}}replace(e,t,n){if([e,t]=Tn(this,e,t),n.lines<this.lines)for(let s=0,r=0;s<this.children.length;s++){let o=this.children[s],l=r+o.length;if(e>=r&&t<=l){let a=o.replace(e-r,t-r,n),h=this.lines-o.lines+a.lines;if(a.lines<h>>4&&a.lines>h>>6){let c=this.children.slice();return c[s]=a,new it(c,this.length-(t-e)+n.length)}return super.replace(r,l,a)}r=l+1}return super.replace(e,t,n)}sliceString(e,t=this.length,n=`
`){[e,t]=Tn(this,e,t);let s="";for(let r=0,o=0;r<this.children.length&&o<=t;r++){let l=this.children[r],a=o+l.length;o>e&&r&&(s+=n),e<a&&t>o&&(s+=l.sliceString(e-o,t-o,n)),o=a+1}return s}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof it))return 0;let n=0,[s,r,o,l]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;s+=t,r+=t){if(s==o||r==l)return n;let a=this.children[s],h=e.children[r];if(a!=h)return n+a.scanIdentical(h,t);n+=a.length+1}}static from(e,t=e.reduce((n,s)=>n+s.length+1,-1)){let n=0;for(let d of e)n+=d.lines;if(n<32){let d=[];for(let p of e)p.flatten(d);return new ee(d,t)}let s=Math.max(32,n>>5),r=s<<1,o=s>>1,l=[],a=0,h=-1,c=[];function u(d){let p;if(d.lines>r&&d instanceof it)for(let m of d.children)u(m);else d.lines>o&&(a>o||!a)?(f(),l.push(d)):d instanceof ee&&a&&(p=c[c.length-1])instanceof ee&&d.lines+p.lines<=32?(a+=d.lines,h+=d.length+1,c[c.length-1]=new ee(p.text.concat(d.text),p.length+1+d.length)):(a+d.lines>s&&f(),a+=d.lines,h+=d.length+1,c.push(d))}function f(){a!=0&&(l.push(c.length==1?c[0]:it.from(c,h)),h=-1,a=c.length=0)}for(let d of e)u(d);return f(),l.length==1?l[0]:new it(l,t)}}q.empty=new ee([""],0);function im(i){let e=-1;for(let t of i)e+=t.length+1;return e}function ls(i,e,t=0,n=1e9){for(let s=0,r=0,o=!0;r<i.length&&s<=n;r++){let l=i[r],a=s+l.length;a>=t&&(a>n&&(l=l.slice(0,n-s)),s<t&&(l=l.slice(t-s)),o?(e[e.length-1]+=l,o=!1):e.push(l)),s=a+1}return e}function Ca(i,e,t){return ls(i,[""],e,t)}class ti{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof ee?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let n=this.nodes.length-1,s=this.nodes[n],r=this.offsets[n],o=r>>1,l=s instanceof ee?s.text.length:s.children.length;if(o==(t>0?l:0)){if(n==0)return this.done=!0,this.value="",this;t>0&&this.offsets[n-1]++,this.nodes.pop(),this.offsets.pop()}else if((r&1)==(t>0?0:1)){if(this.offsets[n]+=t,e==0)return this.lineBreak=!0,this.value=`
`,this;e--}else if(s instanceof ee){let a=s.text[o+(t<0?-1:0)];if(this.offsets[n]+=t,a.length>Math.max(0,e))return this.value=e==0?a:t>0?a.slice(e):a.slice(0,a.length-e),this;e-=a.length}else{let a=s.children[o+(t<0?-1:0)];e>a.length?(e-=a.length,this.offsets[n]+=t):(t<0&&this.offsets[n]--,this.nodes.push(a),this.offsets.push(t>0?1:(a instanceof ee?a.text.length:a.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class Nc{constructor(e,t,n){this.value="",this.done=!1,this.cursor=new ti(e,t>n?-1:1),this.pos=t>n?e.length:0,this.from=Math.min(t,n),this.to=Math.max(t,n)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let n=t<0?this.pos-this.from:this.to-this.pos;e>n&&(e=n),n-=e;let{value:s}=this.cursor.next(e);return this.pos+=(s.length+e)*t,this.value=s.length<=n?s:t<0?s.slice(s.length-n):s.slice(0,n),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&this.value!=""}}class Pc{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:n,value:s}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):n?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=s,this.afterBreak=!1),this}get lineBreak(){return!1}}typeof Symbol<"u"&&(q.prototype[Symbol.iterator]=function(){return this.iter()},ti.prototype[Symbol.iterator]=Nc.prototype[Symbol.iterator]=Pc.prototype[Symbol.iterator]=function(){return this});class sm{constructor(e,t,n,s){this.from=e,this.to=t,this.number=n,this.text=s}get length(){return this.to-this.from}}function Tn(i,e,t){return e=Math.max(0,Math.min(i.length,e)),[e,Math.max(e,Math.min(i.length,t))]}function ae(i,e,t=!0,n=!0){return tm(i,e,t,n)}function rm(i){return i>=56320&&i<57344}function om(i){return i>=55296&&i<56320}function Se(i,e){let t=i.charCodeAt(e);if(!om(t)||e+1==i.length)return t;let n=i.charCodeAt(e+1);return rm(n)?(t-55296<<10)+(n-56320)+65536:t}function Cl(i){return i<=65535?String.fromCharCode(i):(i-=65536,String.fromCharCode((i>>10)+55296,(i&1023)+56320))}function st(i){return i<65536?1:2}const uo=/\r\n?|\n/;var xe=function(i){return i[i.Simple=0]="Simple",i[i.TrackDel=1]="TrackDel",i[i.TrackBefore=2]="TrackBefore",i[i.TrackAfter=3]="TrackAfter",i}(xe||(xe={}));class ut{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t+1];e+=n<0?this.sections[t]:n}return e}get empty(){return this.sections.length==0||this.sections.length==2&&this.sections[1]<0}iterGaps(e){for(let t=0,n=0,s=0;t<this.sections.length;){let r=this.sections[t++],o=this.sections[t++];o<0?(e(n,s,r),s+=r):s+=o,n+=r}}iterChangedRanges(e,t=!1){fo(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let n=this.sections[t++],s=this.sections[t++];s<0?e.push(n,s):e.push(s,n)}return new ut(e)}composeDesc(e){return this.empty?e:e.empty?this:Wc(this,e)}mapDesc(e,t=!1){return e.empty?this:po(this,e,t)}mapPos(e,t=-1,n=xe.Simple){let s=0,r=0;for(let o=0;o<this.sections.length;){let l=this.sections[o++],a=this.sections[o++],h=s+l;if(a<0){if(h>e)return r+(e-s);r+=l}else{if(n!=xe.Simple&&h>=e&&(n==xe.TrackDel&&s<e&&h>e||n==xe.TrackBefore&&s<e||n==xe.TrackAfter&&h>e))return null;if(h>e||h==e&&t<0&&!l)return e==s||t<0?r:r+a;r+=a}s=h}if(e>s)throw new RangeError(`Position ${e} is out of range for changeset of length ${s}`);return r}touchesRange(e,t=e){for(let n=0,s=0;n<this.sections.length&&s<=t;){let r=this.sections[n++],o=this.sections[n++],l=s+r;if(o>=0&&s<=t&&l>=e)return s<e&&l>t?"cover":!0;s=l}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let n=this.sections[t++],s=this.sections[t++];e+=(e?" ":"")+n+(s>=0?":"+s:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(t=>typeof t!="number"))throw new RangeError("Invalid JSON representation of ChangeDesc");return new ut(e)}static create(e){return new ut(e)}}class ie extends ut{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw new RangeError("Applying change set to a document with the wrong length");return fo(this,(t,n,s,r,o)=>e=e.replace(s,s+(n-t),o),!1),e}mapDesc(e,t=!1){return po(this,e,t,!0)}invert(e){let t=this.sections.slice(),n=[];for(let s=0,r=0;s<t.length;s+=2){let o=t[s],l=t[s+1];if(l>=0){t[s]=l,t[s+1]=o;let a=s>>1;for(;n.length<a;)n.push(q.empty);n.push(o?e.slice(r,r+o):q.empty)}r+=o}return new ie(t,n)}compose(e){return this.empty?e:e.empty?this:Wc(this,e,!0)}map(e,t=!1){return e.empty?this:po(this,e,t,!0)}iterChanges(e,t=!1){fo(this,e,t)}get desc(){return ut.create(this.sections)}filter(e){let t=[],n=[],s=[],r=new ai(this);e:for(let o=0,l=0;;){let a=o==e.length?1e9:e[o++];for(;l<a||l==a&&r.len==0;){if(r.done)break e;let c=Math.min(r.len,a-l);be(s,c,-1);let u=r.ins==-1?-1:r.off==0?r.ins:0;be(t,c,u),u>0&&Dt(n,t,r.text),r.forward(c),l+=c}let h=e[o++];for(;l<h;){if(r.done)break e;let c=Math.min(r.len,h-l);be(t,c,-1),be(s,c,r.ins==-1?-1:r.off==0?r.ins:0),r.forward(c),l+=c}}return{changes:new ie(t,n),filtered:ut.create(s)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t],s=this.sections[t+1];s<0?e.push(n):s==0?e.push([n]):e.push([n].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,n){let s=[],r=[],o=0,l=null;function a(c=!1){if(!c&&!s.length)return;o<t&&be(s,t-o,-1);let u=new ie(s,r);l=l?l.compose(u.map(l)):u,s=[],r=[],o=0}function h(c){if(Array.isArray(c))for(let u of c)h(u);else if(c instanceof ie){if(c.length!=t)throw new RangeError(`Mismatched change set length (got ${c.length}, expected ${t})`);a(),l=l?l.compose(c.map(l)):c}else{let{from:u,to:f=u,insert:d}=c;if(u>f||u<0||f>t)throw new RangeError(`Invalid change range ${u} to ${f} (in doc of length ${t})`);let p=d?typeof d=="string"?q.of(d.split(n||uo)):d:q.empty,m=p.length;if(u==f&&m==0)return;u<o&&a(),u>o&&be(s,u-o,-1),be(s,f-u,m),Dt(r,s,p),o=f}}return h(e),a(!l),l}static empty(e){return new ie(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw new RangeError("Invalid JSON representation of ChangeSet");let t=[],n=[];for(let s=0;s<e.length;s++){let r=e[s];if(typeof r=="number")t.push(r,-1);else{if(!Array.isArray(r)||typeof r[0]!="number"||r.some((o,l)=>l&&typeof o!="string"))throw new RangeError("Invalid JSON representation of ChangeSet");if(r.length==1)t.push(r[0],0);else{for(;n.length<s;)n.push(q.empty);n[s]=q.of(r.slice(1)),t.push(r[0],n[s].length)}}}return new ie(t,n)}static createSet(e,t){return new ie(e,t)}}function be(i,e,t,n=!1){if(e==0&&t<=0)return;let s=i.length-2;s>=0&&t<=0&&t==i[s+1]?i[s]+=e:s>=0&&e==0&&i[s]==0?i[s+1]+=t:n?(i[s]+=e,i[s+1]+=t):i.push(e,t)}function Dt(i,e,t){if(t.length==0)return;let n=e.length-2>>1;if(n<i.length)i[i.length-1]=i[i.length-1].append(t);else{for(;i.length<n;)i.push(q.empty);i.push(t)}}function fo(i,e,t){let n=i.inserted;for(let s=0,r=0,o=0;o<i.sections.length;){let l=i.sections[o++],a=i.sections[o++];if(a<0)s+=l,r+=l;else{let h=s,c=r,u=q.empty;for(;h+=l,c+=a,a&&n&&(u=u.append(n[o-2>>1])),!(t||o==i.sections.length||i.sections[o+1]<0);)l=i.sections[o++],a=i.sections[o++];e(s,h,r,c,u),s=h,r=c}}}function po(i,e,t,n=!1){let s=[],r=n?[]:null,o=new ai(i),l=new ai(e);for(let a=-1;;){if(o.done&&l.len||l.done&&o.len)throw new Error("Mismatched change set lengths");if(o.ins==-1&&l.ins==-1){let h=Math.min(o.len,l.len);be(s,h,-1),o.forward(h),l.forward(h)}else if(l.ins>=0&&(o.ins<0||a==o.i||o.off==0&&(l.len<o.len||l.len==o.len&&!t))){let h=l.len;for(be(s,l.ins,-1);h;){let c=Math.min(o.len,h);o.ins>=0&&a<o.i&&o.len<=c&&(be(s,0,o.ins),r&&Dt(r,s,o.text),a=o.i),o.forward(c),h-=c}l.next()}else if(o.ins>=0){let h=0,c=o.len;for(;c;)if(l.ins==-1){let u=Math.min(c,l.len);h+=u,c-=u,l.forward(u)}else if(l.ins==0&&l.len<c)c-=l.len,l.next();else break;be(s,h,a<o.i?o.ins:0),r&&a<o.i&&Dt(r,s,o.text),a=o.i,o.forward(o.len-c)}else{if(o.done&&l.done)return r?ie.createSet(s,r):ut.create(s);throw new Error("Mismatched change set lengths")}}}function Wc(i,e,t=!1){let n=[],s=t?[]:null,r=new ai(i),o=new ai(e);for(let l=!1;;){if(r.done&&o.done)return s?ie.createSet(n,s):ut.create(n);if(r.ins==0)be(n,r.len,0,l),r.next();else if(o.len==0&&!o.done)be(n,0,o.ins,l),s&&Dt(s,n,o.text),o.next();else{if(r.done||o.done)throw new Error("Mismatched change set lengths");{let a=Math.min(r.len2,o.len),h=n.length;if(r.ins==-1){let c=o.ins==-1?-1:o.off?0:o.ins;be(n,a,c,l),s&&c&&Dt(s,n,o.text)}else o.ins==-1?(be(n,r.off?0:r.len,a,l),s&&Dt(s,n,r.textBit(a))):(be(n,r.off?0:r.len,o.off?0:o.ins,l),s&&!o.off&&Dt(s,n,o.text));l=(r.ins>a||o.ins>=0&&o.len>a)&&(l||n.length>h),r.forward2(a),o.forward(a)}}}}class ai{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return this.ins==-2}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?q.empty:e[t]}textBit(e){let{inserted:t}=this.set,n=this.i-2>>1;return n>=t.length&&!e?q.empty:t[n].slice(this.off,e==null?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){this.ins==-1?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class Tt{constructor(e,t,n,s){this.from=e,this.to=t,this.flags=n,this.goalColumn=s}get anchor(){return this.flags&32?this.to:this.from}get head(){return this.flags&32?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return this.flags&8?-1:this.flags&16?1:0}get undirectional(){return(this.flags&64)>0}get bidiLevel(){let e=this.flags&7;return e==7?null:e}map(e,t=-1){let n,s;return this.empty?n=s=e.mapPos(this.from,t):(n=e.mapPos(this.from,1),s=e.mapPos(this.to,-1)),n==this.from&&s==this.to?this:new Tt(n,s,this.flags,this.goalColumn)}extend(e,t=e,n=0){if(e<=this.anchor&&t>=this.anchor)return _.range(e,t,void 0,void 0,n);let s=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return _.range(this.anchor,s,void 0,void 0,n)}eq(e,t=!1){return this.anchor==e.anchor&&this.head==e.head&&this.goalColumn==e.goalColumn&&(!t||!this.empty||this.assoc==e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||typeof e.anchor!="number"||typeof e.head!="number")throw new RangeError("Invalid JSON representation for SelectionRange");return _.range(e.anchor,e.head)}static create(e,t,n,s){return new Tt(e,t,n,s)}}class _{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:_.create(this.ranges.map(n=>n.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let n=0;n<this.ranges.length;n++)if(!this.ranges[n].eq(e.ranges[n],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return this.ranges.length==1?this:new _([this.main],0)}addRange(e,t=!0){return _.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let n=this.ranges.slice();return n[t]=e,_.create(n,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||typeof e.main!="number"||e.main>=e.ranges.length)throw new RangeError("Invalid JSON representation for EditorSelection");return new _(e.ranges.map(t=>Tt.fromJSON(t)),e.main)}static single(e,t=e){return new _([_.range(e,t)],0)}static create(e,t=0){if(e.length==0)throw new RangeError("A selection needs at least one range");for(let n=0,s=0;s<e.length;s++){let r=e[s];if(r.empty?r.from<=n:r.from<n)return _.normalized(e.slice(),t);n=r.to}return new _(e,t)}static cursor(e,t=0,n,s){return Tt.create(e,e,(t==0?0:t<0?8:16)|(n==null?7:Math.min(6,n)),s)}static range(e,t,n,s,r){let o=s==null?7:Math.min(6,s);return!r&&e!=t&&(r=t<e?1:-1),r&&(o|=r<0?8:16),t<e?Tt.create(t,e,o|32,n):Tt.create(e,t,o,n)}static undirectionalRange(e,t){return Tt.create(e,t,64,void 0)}static normalized(e,t=0){let n=e[t];e.sort((s,r)=>s.from-r.from),t=e.indexOf(n);for(let s=1;s<e.length;s++){let r=e[s],o=e[s-1];if(r.empty?r.from<=o.to:r.from<o.to){let l=o.from,a=Math.max(r.to,o.to);s<=t&&t--,e.splice(--s,2,r.anchor>r.head?_.range(a,l):_.range(l,a))}}return new _(e,t)}}function Hc(i,e){for(let t of i.ranges)if(t.to>e)throw new RangeError("Selection points outside of document")}let Al=0;class T{constructor(e,t,n,s,r){this.combine=e,this.compareInput=t,this.compare=n,this.isStatic=s,this.id=Al++,this.default=e([]),this.extensions=typeof r=="function"?r(this):r}get reader(){return this}static define(e={}){return new T(e.combine||(t=>t),e.compareInput||((t,n)=>t===n),e.compare||(e.combine?(t,n)=>t===n:Ml),!!e.static,e.enables)}of(e){return new as([],this,0,e)}compute(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new as(e,this,1,t)}computeN(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new as(e,this,2,t)}from(e,t){return t||(t=n=>n),this.compute([e],n=>t(n.field(e)))}}function Ml(i,e){return i==e||i.length==e.length&&i.every((t,n)=>t===e[n])}class as{constructor(e,t,n,s){this.dependencies=e,this.facet=t,this.type=n,this.value=s,this.id=Al++}dynamicSlot(e){var t;let n=this.value,s=this.facet.compareInput,r=this.id,o=e[r]>>1,l=this.type==2,a=!1,h=!1,c=[];for(let u of this.dependencies)u=="doc"?a=!0:u=="selection"?h=!0:((t=e[u.id])!==null&&t!==void 0?t:1)&1||c.push(e[u.id]);return{create(u){return u.values[o]=n(u),1},update(u,f){if(a&&f.docChanged||h&&(f.docChanged||f.selection)||mo(u,c)){let d=n(u);if(l?!Aa(d,u.values[o],s):!s(d,u.values[o]))return u.values[o]=d,1}return 0},reconfigure:(u,f)=>{let d,p=f.config.address[r];if(p!=null){let m=vs(f,p);if(this.dependencies.every(g=>g instanceof T?f.facet(g)===u.facet(g):g instanceof Z?f.field(g,!1)==u.field(g,!1):!0)||(l?Aa(d=n(u),m,s):s(d=n(u),m)))return u.values[o]=m,0}else d=n(u);return u.values[o]=d,1}}}get extension(){return this}}function Aa(i,e,t){if(i.length!=e.length)return!1;for(let n=0;n<i.length;n++)if(!t(i[n],e[n]))return!1;return!0}function mo(i,e){let t=!1;for(let n of e)ni(i,n)&1&&(t=!0);return t}function lm(i,e,t){let n=t.map(a=>i[a.id]),s=t.map(a=>a.type),r=n.filter(a=>!(a&1)),o=i[e.id]>>1;function l(a){let h=[];for(let c=0;c<n.length;c++){let u=vs(a,n[c]);if(s[c]==2)for(let f of u)h.push(f);else h.push(u)}return e.combine(h)}return{create(a){for(let h of n)ni(a,h);return a.values[o]=l(a),1},update(a,h){if(!mo(a,r))return 0;let c=l(a);return e.compare(c,a.values[o])?0:(a.values[o]=c,1)},reconfigure(a,h){let c=mo(a,n),u=h.config.facets[e.id],f=h.facet(e);if(u&&!c&&Ml(t,u))return a.values[o]=f,0;let d=l(a);return e.compare(d,f)?(a.values[o]=f,0):(a.values[o]=d,1)}}}const Bi=T.define({static:!0});class Z{constructor(e,t,n,s,r){this.id=e,this.createF=t,this.updateF=n,this.compareF=s,this.spec=r,this.provides=void 0}static define(e){let t=new Z(Al++,e.create,e.update,e.compare||((n,s)=>n===s),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(Bi).find(n=>n.field==this);return((t==null?void 0:t.create)||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:n=>(n.values[t]=this.create(n),1),update:(n,s)=>{let r=n.values[t],o=this.updateF(r,s);return this.compareF(r,o)?0:(n.values[t]=o,1)},reconfigure:(n,s)=>{let r=n.facet(Bi),o=s.facet(Bi),l;return(l=r.find(a=>a.field==this))&&l!=o.find(a=>a.field==this)?(n.values[t]=l.create(n),1):s.config.address[this.id]!=null?(n.values[t]=s.field(this),0):(n.values[t]=this.create(n),1)}}}init(e){return[this,Bi.of({field:this,create:e})]}get extension(){return this}}const jt={lowest:4,low:3,default:2,high:1,highest:0};function zn(i){return e=>new Fc(e,i)}const St={highest:zn(jt.highest),high:zn(jt.high),default:zn(jt.default),low:zn(jt.low),lowest:zn(jt.lowest)};class Fc{constructor(e,t){this.inner=e,this.prec=t}get extension(){return this}}class er{of(e){return new go(this,e)}reconfigure(e){return er.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class go{constructor(e,t){this.compartment=e,this.inner=t}get extension(){return this}}class ys{constructor(e,t,n,s,r,o){for(this.base=e,this.compartments=t,this.dynamicSlots=n,this.address=s,this.staticValues=r,this.facets=o,this.statusTemplate=[];this.statusTemplate.length<n.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return t==null?e.default:this.staticValues[t>>1]}static resolve(e,t,n){let s=[],r=Object.create(null),o=new Map;for(let f of am(e,t,o))f instanceof Z?s.push(f):(r[f.facet.id]||(r[f.facet.id]=[])).push(f);let l=Object.create(null),a=[],h=[];for(let f of s)l[f.id]=h.length<<1,h.push(d=>f.slot(d));let c=n==null?void 0:n.config.facets;for(let f in r){let d=r[f],p=d[0].facet,m=c&&c[f]||[];if(d.every(g=>g.type==0))if(l[p.id]=a.length<<1|1,Ml(m,d))a.push(n.facet(p));else{let g=p.combine(d.map(b=>b.value));a.push(n&&p.compare(g,n.facet(p))?n.facet(p):g)}else{for(let g of d)g.type==0?(l[g.id]=a.length<<1|1,a.push(g.value)):(l[g.id]=h.length<<1,h.push(b=>g.dynamicSlot(b)));l[p.id]=h.length<<1,h.push(g=>lm(g,p,d))}}let u=h.map(f=>f(l));return new ys(e,o,u,l,a,r)}}function am(i,e,t){let n=[[],[],[],[],[]],s=new Map;function r(o,l){let a=s.get(o);if(a!=null){if(a<=l)return;let h=n[a].indexOf(o);h>-1&&n[a].splice(h,1),o instanceof go&&t.delete(o.compartment)}if(s.set(o,l),Array.isArray(o))for(let h of o)r(h,l);else if(o instanceof go){if(t.has(o.compartment))throw new RangeError("Duplicate use of compartment in extensions");let h=e.get(o.compartment)||o.inner;t.set(o.compartment,h),r(h,l)}else if(o instanceof Fc)r(o.inner,o.prec);else if(o instanceof Z)n[l].push(o),o.provides&&r(o.provides,l);else if(o instanceof as)n[l].push(o),o.facet.extensions&&r(o.facet.extensions,jt.default);else{let h=o.extension;if(!h)throw new Error(`Unrecognized extension value in extension set (${o}).`);if(h==o)throw new Error(`Unrecognized extension value in extension set (${o}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);r(h,l)}}return r(i,jt.default),n.reduce((o,l)=>o.concat(l))}function ni(i,e){if(e&1)return 2;let t=e>>1,n=i.status[t];if(n==4)throw new Error("Cyclic dependency between fields and/or facets");if(n&2)return n;i.status[t]=4;let s=i.computeSlot(i,i.config.dynamicSlots[t]);return i.status[t]=2|s}function vs(i,e){return e&1?i.config.staticValues[e>>1]:i.values[e>>1]}const Vc=T.define(),bo=T.define({combine:i=>i.some(e=>e),static:!0}),$c=T.define({combine:i=>i.length?i[0]:void 0,static:!0}),qc=T.define(),zc=T.define(),Kc=T.define(),Uc=T.define({combine:i=>i.length?i[0]:!1});class Ue{constructor(e,t){this.type=e,this.value=t}static define(){return new hm}}class hm{of(e){return new Ue(this,e)}}class cm{constructor(e){this.map=e}of(e){return new P(this,e)}}class P{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return t===void 0?void 0:t==this.value?this:new P(this.type,t)}is(e){return this.type==e}static define(e={}){return new cm(e.map||(t=>t))}static mapEffects(e,t){if(!e.length)return e;let n=[];for(let s of e){let r=s.map(t);r&&n.push(r)}return n}}P.reconfigure=P.define();P.appendConfig=P.define();class se{constructor(e,t,n,s,r,o){this.startState=e,this.changes=t,this.selection=n,this.effects=s,this.annotations=r,this.scrollIntoView=o,this._doc=null,this._state=null,n&&Hc(n,t.newLength),r.some(l=>l.type==se.time)||(this.annotations=r.concat(se.time.of(Date.now())))}static create(e,t,n,s,r,o){return new se(e,t,n,s,r,o)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(se.userEvent);return!!(t&&(t==e||t.length>e.length&&t.slice(0,e.length)==e&&t[e.length]=="."))}}se.time=Ue.define();se.userEvent=Ue.define();se.addToHistory=Ue.define();se.remote=Ue.define();function um(i,e){let t=[];for(let n=0,s=0;;){let r,o;if(n<i.length&&(s==e.length||e[s]>=i[n]))r=i[n++],o=i[n++];else if(s<e.length)r=e[s++],o=e[s++];else return t;!t.length||t[t.length-1]<r?t.push(r,o):t[t.length-1]<o&&(t[t.length-1]=o)}}function jc(i,e,t){var n;let s,r,o;return t?(s=e.changes,r=ie.empty(e.changes.length),o=i.changes.compose(e.changes)):(s=e.changes.map(i.changes),r=i.changes.mapDesc(e.changes,!0),o=i.changes.compose(s)),{changes:o,selection:e.selection?e.selection.map(r):(n=i.selection)===null||n===void 0?void 0:n.map(s),effects:P.mapEffects(i.effects,s).concat(P.mapEffects(e.effects,r)),annotations:i.annotations.length?i.annotations.concat(e.annotations):e.annotations,scrollIntoView:i.scrollIntoView||e.scrollIntoView}}function wo(i,e,t){let n=e.selection,s=wn(e.annotations);return e.userEvent&&(s=s.concat(se.userEvent.of(e.userEvent))),{changes:e.changes instanceof ie?e.changes:ie.of(e.changes||[],t,i.facet($c)),selection:n&&(n instanceof _?n:_.single(n.anchor,n.head)),effects:wn(e.effects),annotations:s,scrollIntoView:!!e.scrollIntoView}}function Gc(i,e,t){let n=wo(i,e.length?e[0]:{},i.doc.length);e.length&&e[0].filter===!1&&(t=!1);for(let r=1;r<e.length;r++){e[r].filter===!1&&(t=!1);let o=!!e[r].sequential;n=jc(n,wo(i,e[r],o?n.changes.newLength:i.doc.length),o)}let s=se.create(i,n.changes,n.selection,n.effects,n.annotations,n.scrollIntoView);return dm(t?fm(s):s)}function fm(i){let e=i.startState,t=!0;for(let s of e.facet(qc)){let r=s(i);if(r===!1){t=!1;break}Array.isArray(r)&&(t=t===!0?r:um(t,r))}if(t!==!0){let s,r;if(t===!1)r=i.changes.invertedDesc,s=ie.empty(e.doc.length);else{let o=i.changes.filter(t);s=o.changes,r=o.filtered.mapDesc(o.changes).invertedDesc}i=se.create(e,s,i.selection&&i.selection.map(r),P.mapEffects(i.effects,r),i.annotations,i.scrollIntoView)}let n=e.facet(zc);for(let s=n.length-1;s>=0;s--){let r=n[s](i);r instanceof se?i=r:Array.isArray(r)&&r.length==1&&r[0]instanceof se?i=r[0]:i=Gc(e,wn(r),!1)}return i}function dm(i){let e=i.startState,t=e.facet(Kc),n=i;for(let s=t.length-1;s>=0;s--){let r=t[s](i);r&&Object.keys(r).length&&(n=jc(n,wo(e,r,i.changes.newLength),!0))}return n==i?i:se.create(e,i.changes,i.selection,n.effects,n.annotations,n.scrollIntoView)}const pm=[];function wn(i){return i==null?pm:Array.isArray(i)?i:[i]}var J=function(i){return i[i.Word=0]="Word",i[i.Space=1]="Space",i[i.Other=2]="Other",i}(J||(J={}));const mm=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;let yo;try{yo=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch{}function gm(i){if(yo)return yo.test(i);for(let e=0;e<i.length;e++){let t=i[e];if(/\w/.test(t)||t>""&&(t.toUpperCase()!=t.toLowerCase()||mm.test(t)))return!0}return!1}function bm(i){return e=>{if(!/\S/.test(e))return J.Space;if(gm(e))return J.Word;for(let t=0;t<i.length;t++)if(e.indexOf(i[t])>-1)return J.Word;return J.Other}}class ${constructor(e,t,n,s,r,o){this.config=e,this.doc=t,this.selection=n,this.values=s,this.status=e.statusTemplate.slice(),this.computeSlot=r,o&&(o._state=this);for(let l=0;l<this.config.dynamicSlots.length;l++)ni(this,l<<1);this.computeSlot=null}field(e,t=!0){let n=this.config.address[e.id];if(n==null){if(t)throw new RangeError("Field is not present in this state");return}return ni(this,n),vs(this,n)}update(...e){return Gc(this,e,!0)}applyTransaction(e){let t=this.config,{base:n,compartments:s}=t;for(let l of e.effects)l.is(er.reconfigure)?(t&&(s=new Map,t.compartments.forEach((a,h)=>s.set(h,a)),t=null),s.set(l.value.compartment,l.value.extension)):l.is(P.reconfigure)?(t=null,n=l.value):l.is(P.appendConfig)&&(t=null,n=wn(n).concat(l.value));let r;t?r=e.startState.values.slice():(t=ys.resolve(n,s,this),r=new $(t,this.doc,this.selection,t.dynamicSlots.map(()=>null),(a,h)=>h.reconfigure(a,this),null).values);let o=e.startState.facet(bo)?e.newSelection:e.newSelection.asSingle();new $(t,e.newDoc,o,r,(l,a)=>a.update(l,e),e)}replaceSelection(e){return typeof e=="string"&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:_.cursor(t.from+e.length,-1)}))}changeByRange(e){let t=this.selection,n=e(t.ranges[0]),s=this.changes(n.changes),r=[n.range],o=wn(n.effects);for(let l=1;l<t.ranges.length;l++){let a=e(t.ranges[l]),h=this.changes(a.changes),c=h.map(s);for(let f=0;f<l;f++)r[f]=r[f].map(c);let u=s.mapDesc(h,!0);r.push(a.range.map(u)),s=s.compose(c),o=P.mapEffects(o,c).concat(P.mapEffects(wn(a.effects),u))}return{changes:s,selection:_.create(r,t.mainIndex),effects:o}}changes(e=[]){return e instanceof ie?e:ie.of(e,this.doc.length,this.facet($.lineSeparator))}toText(e){return q.of(e.split(this.facet($.lineSeparator)||uo))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return t==null?e.default:(ni(this,t),vs(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let n in e){let s=e[n];s instanceof Z&&this.config.address[s.id]!=null&&(t[n]=s.spec.toJSON(this.field(e[n]),this))}return t}static fromJSON(e,t={},n){if(!e||typeof e.doc!="string")throw new RangeError("Invalid JSON representation for EditorState");let s=[];if(n){for(let r in n)if(Object.prototype.hasOwnProperty.call(e,r)){let o=n[r],l=e[r];s.push(o.init(a=>o.spec.fromJSON(l,a)))}}return $.create({doc:e.doc,selection:_.fromJSON(e.selection),extensions:t.extensions?s.concat([t.extensions]):s})}static create(e={}){let t=ys.resolve(e.extensions||[],new Map),n=e.doc instanceof q?e.doc:q.of((e.doc||"").split(t.staticFacet($.lineSeparator)||uo)),s=e.selection?e.selection instanceof _?e.selection:_.single(e.selection.anchor,e.selection.head):_.single(0);return Hc(s,n.length),t.staticFacet(bo)||(s=s.asSingle()),new $(t,n,s,t.dynamicSlots.map(()=>null),(r,o)=>o.create(r),null)}get tabSize(){return this.facet($.tabSize)}get lineBreak(){return this.facet($.lineSeparator)||`
`}get readOnly(){return this.facet(Uc)}phrase(e,...t){for(let n of this.facet($.phrases))if(Object.prototype.hasOwnProperty.call(n,e)){e=n[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(n,s)=>{if(s=="$")return"$";let r=+(s||1);return!r||r>t.length?n:t[r-1]})),e}languageDataAt(e,t,n=-1){let s=[];for(let r of this.facet(Vc))for(let o of r(this,t,n))Object.prototype.hasOwnProperty.call(o,e)&&s.push(o[e]);return s}charCategorizer(e){let t=this.languageDataAt("wordChars",e);return bm(t.length?t[0]:"")}wordAt(e){let{text:t,from:n,length:s}=this.doc.lineAt(e),r=this.charCategorizer(e),o=e-n,l=e-n;for(;o>0;){let a=ae(t,o,!1);if(r(t.slice(a,o))!=J.Word)break;o=a}for(;l<s;){let a=ae(t,l);if(r(t.slice(l,a))!=J.Word)break;l=a}return o==l?null:_.range(o+n,l+n)}}$.allowMultipleSelections=bo;$.tabSize=T.define({combine:i=>i.length?i[0]:4});$.lineSeparator=$c;$.readOnly=Uc;$.phrases=T.define({compare(i,e){let t=Object.keys(i),n=Object.keys(e);return t.length==n.length&&t.every(s=>i[s]==e[s])}});$.languageData=Vc;$.changeFilter=qc;$.transactionFilter=zc;$.transactionExtender=Kc;er.reconfigure=P.define();function dt(i,e,t={}){let n={};for(let s of i)for(let r of Object.keys(s)){let o=s[r],l=n[r];if(l===void 0)n[r]=o;else if(!(l===o||o===void 0))if(Object.hasOwnProperty.call(t,r))n[r]=t[r](l,o);else throw new Error("Config merge conflict for field "+r)}for(let s in e)n[s]===void 0&&(n[s]=e[s]);return n}class It{eq(e){return this==e}range(e,t=e){return vo.create(e,t,this)}}It.prototype.startSide=It.prototype.endSide=0;It.prototype.point=!1;It.prototype.mapMode=xe.TrackDel;function El(i,e){return i==e||i.constructor==e.constructor&&i.eq(e)}let vo=class Yc{constructor(e,t,n){this.from=e,this.to=t,this.value=n}static create(e,t,n){return new Yc(e,t,n)}};function xo(i,e){return i.from-e.from||i.value.startSide-e.value.startSide}class Tl{constructor(e,t,n,s){this.from=e,this.to=t,this.value=n,this.maxPoint=s}get length(){return cn(this.to)}findIndex(e,t,n,s=0){let r=n?this.to:this.from;for(let o=s,l=r.length;;){if(o==l)return o;let a=o+l>>1,h=r[a]-e||(n?this.value[a].endSide:this.value[a].startSide)-t;if(a==o)return h>=0?o:l;h>=0?l=a:o=a+1}}between(e,t,n,s){for(let r=this.findIndex(t,-1e9,!0),o=this.findIndex(n,1e9,!1,r);r<o;r++)if(s(this.from[r]+e,this.to[r]+e,this.value[r])===!1)return!1}map(e,t,n,s,r){let o=[],l=[],a=[],h=-1,c=-1;e:for(let u=0;u<this.value.length;u++){let f=this.value[u],d=this.from[u]+e,p=this.to[u]+e,m,g;if(d==p){let b=t.mapPos(d,f.startSide,f.mapMode);if(b==null||(m=g=b,f.startSide!=f.endSide&&(g=t.mapPos(d,f.endSide),g<m)))continue}else if(m=t.mapPos(d,f.startSide),g=t.mapPos(p,f.endSide),m>g||m==g&&f.startSide>0&&f.endSide<=0)continue;if(!((g-m||f.endSide-f.startSide)<0))if(h<0&&(h=m),f.point&&(c=Math.max(c,g-m)),(m-n||f.startSide-s)>=0)o.push(f),l.push(m-h),a.push(g-h),n=g,s=f.endSide;else{if(m==g)for(let b=o.length;b>0;b--){if((m-(a[b-1]+h)||f.startSide-o[b-1].endSide)>=0){o.splice(b,0,f),l.splice(b,0,m-h),a.splice(b,0,g-h);continue e}if((m-(l[b-1]+h)||f.endSide-o[b-1].startSide)>0)break}r(m,g,f)}}return{mapped:o.length?new Tl(l,a,o,c):null,pos:h}}}class F{constructor(e,t,n,s){this.chunkPos=e,this.chunk=t,this.nextLayer=n,this.maxPoint=s}static create(e,t,n,s){return new F(e,t,n,s)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:n=!1,filterFrom:s=0,filterTo:r=this.length}=e,o=e.filter;if(t.length==0&&!o)return this;if(n&&(t=t.slice().sort(xo)),this.isEmpty)return t.length?F.of(t):this;let l=new Jc(this,null,-1).goto(0),a=0,h=[],c=new ft;for(;l.value||a<t.length;)if(a<t.length&&(l.from-t[a].from||l.startSide-t[a].value.startSide)>=0){let u=t[a++];c.addInner(u.from,u.to,u.value,!1)||h.push(u)}else l.rangeIndex==1&&l.chunkIndex<this.chunk.length&&(a==t.length||this.chunkEnd(l.chunkIndex)<t[a].from)&&(!o||s>this.chunkEnd(l.chunkIndex)||r<this.chunkPos[l.chunkIndex])&&c.addChunk(this.chunkPos[l.chunkIndex],this.chunk[l.chunkIndex])?l.nextChunk():((!o||s>l.to||r<l.from||o(l.from,l.to,l.value))&&(c.addInner(l.from,l.to,l.value,!1)||h.push(vo.create(l.from,l.to,l.value))),l.next());return c.finishInner(this.nextLayer.isEmpty&&!h.length?F.empty:this.nextLayer.update({add:h,filter:o,filterFrom:s,filterTo:r}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],n=[],s=-1,r,o=(a,h,c)=>{r||(r=new ft),r.addRange(a,h,c,!1)};for(let a=0;a<this.chunk.length;a++){let h=this.chunkPos[a],c=this.chunk[a],u=e.touchesRange(h,h+c.length);if(u===!1)s=Math.max(s,c.maxPoint),t.push(c),n.push(e.mapPos(h));else if(u===!0){let[f,d]=t.length?[cn(n)+cn(t).length,cn(cn(t).value).endSide]:[-1,-1],{mapped:p,pos:m}=c.map(h,e,f,d,o);p&&(s=Math.max(s,p.maxPoint),t.push(p),n.push(m))}}let l=this.nextLayer.map(e);return r&&(l=r.finishInner(l)),t.length==0?l:new F(n,t,l||F.empty,s)}between(e,t,n){if(!this.isEmpty){for(let s=0;s<this.chunk.length;s++){let r=this.chunkPos[s],o=this.chunk[s];if(t>=r&&e<=r+o.length&&o.between(r,e-r,t-r,n)===!1)return}this.nextLayer.between(e,t,n)}}iter(e=0){return hi.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return hi.from(e).goto(t)}static compare(e,t,n,s,r=-1){let o=e.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=r),l=t.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=r),a=Ma(o,l,n),h=new Kn(o,a,r),c=new Kn(l,a,r);n.iterGaps((u,f,d)=>Ea(h,u,c,f,d,s)),n.empty&&n.length==0&&Ea(h,0,c,0,0,s)}static eq(e,t,n=0,s){s==null&&(s=999999999);let r=e.filter(c=>!c.isEmpty&&t.indexOf(c)<0),o=t.filter(c=>!c.isEmpty&&e.indexOf(c)<0);if(r.length!=o.length)return!1;if(!r.length)return!0;let l=Ma(r,o),a=new Kn(r,l,0).goto(n),h=new Kn(o,l,0).goto(n);for(;;){if(a.to!=h.to||!ko(a.active,h.active)||a.point&&(!h.point||!El(a.point,h.point)))return!1;if(a.to>s)return!0;a.next(),h.next()}}static spans(e,t,n,s,r=-1){let o=new Kn(e,null,r).goto(t),l=t,a=o.openStart;for(;;){let h=Math.min(o.to,n);if(o.point){let c=o.activeForPoint(o.to),u=o.pointFrom<t?c.length+1:o.point.startSide<0?c.length:Math.min(c.length,a);s.point(l,h,o.point,c,u,o.pointRank),a=Math.min(o.openEnd(h),c.length)}else h>l&&(s.span(l,h,o.active,a),a=o.openEnd(h));if(o.to>n)return a+(o.point&&o.to>n?1:0);l=o.to,o.next()}}static of(e,t=!1){let n=new ft;for(let s of e instanceof vo?[e]:t?wm(e):e)n.add(s.from,s.to,s.value);return n.finish()}static join(e){if(!e.length)return F.empty;let t=cn(e);for(let n=e.length-2;n>=0;n--)for(let s=e[n];s!=F.empty;s=s.nextLayer)t=new F(s.chunkPos,s.chunk,t,Math.max(s.maxPoint,t.maxPoint));return t}}F.empty=new F([],[],null,-1);function cn(i){return i[i.length-1]}function wm(i){if(i.length>1)for(let e=i[0],t=1;t<i.length;t++){let n=i[t];if(xo(e,n)>0)return i.slice().sort(xo);e=n}return i}F.empty.nextLayer=F.empty;class ft{finishChunk(e){this.chunks.push(new Tl(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,n){this.addRange(e,t,n,!0)}addRange(e,t,n,s){this.addInner(e,t,n,s)||(this.nextLayer||(this.nextLayer=new ft)).addRange(e,t,n,s)}addInner(e,t,n,s){let r=e-this.lastTo||n.startSide-this.last.endSide;if(s&&r<=0&&(e-this.lastFrom||n.startSide-this.last.startSide)<0)throw new Error("Ranges must be added sorted by `from` position and `startSide`");return r<0?!1:(this.from.length==250&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=n,this.lastFrom=e,this.lastTo=t,this.value.push(n),n.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if((e-this.lastTo||t.value[0].startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let n=t.value.length-1;return this.last=t.value[n],this.lastFrom=t.from[n]+e,this.lastTo=t.to[n]+e,!0}finish(){return this.finishInner(F.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),this.chunks.length==0)return e;let t=F.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function Ma(i,e,t){let n=new Map;for(let r of i)for(let o=0;o<r.chunk.length;o++)r.chunk[o].maxPoint<=0&&n.set(r.chunk[o],r.chunkPos[o]);let s=new Set;for(let r of e)for(let o=0;o<r.chunk.length;o++){let l=n.get(r.chunk[o]);l!=null&&(t?t.mapPos(l):l)==r.chunkPos[o]&&!(t!=null&&t.touchesRange(l,l+r.chunk[o].length))&&s.add(r.chunk[o])}return s}class Jc{constructor(e,t,n,s=0){this.layer=e,this.skip=t,this.minPoint=n,this.rank=s}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,n){for(;this.chunkIndex<this.layer.chunk.length;){let s=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(s)||this.layer.chunkEnd(this.chunkIndex)<e||s.maxPoint<this.minPoint))break;this.chunkIndex++,n=!1}if(this.chunkIndex<this.layer.chunk.length){let s=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!n||this.rangeIndex<s)&&this.setRangeIndex(s)}this.next()}forward(e,t){(this.to-e||this.endSide-t)<0&&this.gotoInner(e,t,!0)}next(){for(;;)if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}else{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],n=e+t.from[this.rangeIndex];if(this.from=n,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class hi{constructor(e){this.heap=e}static from(e,t=null,n=-1){let s=[];for(let r=0;r<e.length;r++)for(let o=e[r];!o.isEmpty;o=o.nextLayer)o.maxPoint>=n&&s.push(new Jc(o,t,n,r));return s.length==1?s[0]:new hi(s)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let n of this.heap)n.goto(e,t);for(let n=this.heap.length>>1;n>=0;n--)Mr(this.heap,n);return this.next(),this}forward(e,t){for(let n of this.heap)n.forward(e,t);for(let n=this.heap.length>>1;n>=0;n--)Mr(this.heap,n);(this.to-e||this.value.endSide-t)<0&&this.next()}next(){if(this.heap.length==0)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),Mr(this.heap,0)}}}function Mr(i,e){for(let t=i[e];;){let n=(e<<1)+1;if(n>=i.length)break;let s=i[n];if(n+1<i.length&&s.compare(i[n+1])>=0&&(s=i[n+1],n++),t.compare(s)<0)break;i[n]=t,i[e]=s,e=n}}class Kn{constructor(e,t,n){this.minPoint=n,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=hi.from(e,t,n)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t)<0;)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){Ii(this.active,e),Ii(this.activeTo,e),Ii(this.activeRank,e),this.minActive=Ta(this.active,this.activeTo)}addActive(e){let t=0,{value:n,to:s,rank:r}=this.cursor;for(;t<this.activeRank.length&&(r-this.activeRank[t]||s-this.activeTo[t])>0;)t++;Ni(this.active,t,n),Ni(this.activeTo,t,s),Ni(this.activeRank,t,r),e&&Ni(e,t,this.cursor.from),this.minActive=Ta(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let n=this.openStart<0?[]:null;for(;;){let s=this.minActive;if(s>-1&&(this.activeTo[s]-this.cursor.from||this.active[s].endSide-this.cursor.startSide)<0){if(this.activeTo[s]>e){this.to=this.activeTo[s],this.endSide=this.active[s].endSide;break}this.removeActive(s),n&&Ii(n,s)}else if(this.cursor.value)if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}else{let r=this.cursor.value;if(!r.point)this.addActive(n),this.cursor.next();else if(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=r,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=r.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}}else{this.to=this.endSide=1e9;break}}if(n){this.openStart=0;for(let s=n.length-1;s>=0&&n[s]<e;s--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let n=this.active.length-1;n>=0&&!(this.activeRank[n]<this.pointRank);n--)(this.activeTo[n]>e||this.activeTo[n]==e&&this.active[n].endSide>=this.point.endSide)&&t.push(this.active[n]);return t.reverse()}openEnd(e){let t=0;for(let n=this.activeTo.length-1;n>=0&&this.activeTo[n]>e;n--)t++;return t}}function Ea(i,e,t,n,s,r){i.goto(e),t.goto(n);let o=n+s,l=n,a=n-e,h=!!r.boundChange;for(let c=!1;;){let u=i.to+a-t.to,f=u||i.endSide-t.endSide,d=f<0?i.to+a:t.to,p=Math.min(d,o);if(i.point||t.point?(i.point&&t.point&&El(i.point,t.point)&&ko(i.activeForPoint(i.to),t.activeForPoint(t.to))||r.comparePoint(l,p,i.point,t.point),c=!1):(c&&(r.boundChange(l),c=!1),p>l&&!ko(i.active,t.active)&&r.compareRange(l,p,i.active,t.active),h&&p<o&&(u||i.openEnd(d)!=t.openEnd(d))&&(c=!0)),d>o)break;l=d,f<=0&&i.next(),f>=0&&t.next()}}function ko(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!=e[t]&&!El(i[t],e[t]))return!1;return!0}function Ii(i,e){for(let t=e,n=i.length-1;t<n;t++)i[t]=i[t+1];i.pop()}function Ni(i,e,t){for(let n=i.length-1;n>=e;n--)i[n+1]=i[n];i[e]=t}function Ta(i,e){let t=-1,n=1e9;for(let s=0;s<e.length;s++)(e[s]-n||i[s].endSide-i[t].endSide)<0&&(t=s,n=e[s]);return t}function Fn(i,e,t=i.length){let n=0;for(let s=0;s<t&&s<i.length;)i.charCodeAt(s)==9?(n+=e-n%e,s++):(n++,s=ae(i,s));return n}function _o(i,e,t,n){for(let s=0,r=0;;){if(r>=e)return s;if(s==i.length)break;r+=i.charCodeAt(s)==9?t-r%t:1,s=ae(i,s)}return n===!0?-1:i.length}const So="ͼ",La=typeof Symbol>"u"?"__"+So:Symbol.for(So),Co=typeof Symbol>"u"?"__styleSet"+Math.floor(Math.random()*1e8):Symbol("styleSet"),Da=typeof globalThis<"u"?globalThis:typeof window<"u"?window:{};class Nt{constructor(e,t){this.rules=[];let{finish:n}=t||{};function s(o){return/^@/.test(o)?[o]:o.split(/,\s*/)}function r(o,l,a,h){let c=[],u=/^@(\w+)\b/.exec(o[0]),f=u&&u[1]=="keyframes";if(u&&l==null)return a.push(o[0]+";");for(let d in l){let p=l[d];if(/&/.test(d))r(d.split(/,\s*/).map(m=>o.map(g=>m.replace(/&/,g))).reduce((m,g)=>m.concat(g)),p,a);else if(p&&typeof p=="object"){if(!u)throw new RangeError("The value of a property ("+d+") should be a primitive value.");r(s(d),p,c,f)}else p!=null&&c.push(d.replace(/_.*/,"").replace(/[A-Z]/g,m=>"-"+m.toLowerCase())+": "+p+";")}(c.length||f)&&a.push((n&&!u&&!h?o.map(n):o).join(", ")+" {"+c.join(" ")+"}")}for(let o in e)r(s(o),e[o],this.rules)}getRules(){return this.rules.join(`
`)}static newName(){let e=Da[La]||1;return Da[La]=e+1,So+e.toString(36)}static mount(e,t,n){let s=e[Co],r=n&&n.nonce;s?r&&s.setNonce(r):s=new ym(e,r),s.mount(Array.isArray(t)?t:[t],e)}}let Oa=new Map;class ym{constructor(e,t){let n=e.ownerDocument||e,s=n.defaultView;if(!e.head&&e.adoptedStyleSheets&&s.CSSStyleSheet){let r=Oa.get(n);if(r)return e[Co]=r;this.sheet=new s.CSSStyleSheet,Oa.set(n,this)}else this.styleTag=n.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[Co]=this}mount(e,t){let n=this.sheet,s=0,r=0,o=!1;for(let l=0;l<e.length;l++){let a=e[l],h=this.modules.indexOf(a);if(h<r&&h>-1&&(this.modules.splice(h,1),o=!0,r--,h=-1),h==-1){if(this.modules.splice(r++,0,a),o=!0,n)for(let c=0;c<a.rules.length;c++)n.insertRule(a.rules[c],s++)}else{for(;r<h;)s+=this.modules[r++].rules.length;s+=a.rules.length,r++}}if(n)t.adoptedStyleSheets.indexOf(this.sheet)<0&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{if(o){let a="";for(let h=0;h<this.modules.length;h++)a+=this.modules[h].getRules()+`
`;this.styleTag.textContent=a}let l=t.head||t;this.styleTag.parentNode!=l&&l.insertBefore(this.styleTag,l.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}var Pt={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},ci={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'},vm=typeof navigator<"u"&&/Mac/.test(navigator.platform),xm=typeof navigator<"u"&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);for(var de=0;de<10;de++)Pt[48+de]=Pt[96+de]=String(de);for(var de=1;de<=24;de++)Pt[de+111]="F"+de;for(var de=65;de<=90;de++)Pt[de]=String.fromCharCode(de+32),ci[de]=String.fromCharCode(de);for(var Er in Pt)ci.hasOwnProperty(Er)||(ci[Er]=Pt[Er]);function km(i){var e=vm&&i.metaKey&&i.shiftKey&&!i.ctrlKey&&!i.altKey||xm&&i.shiftKey&&i.key&&i.key.length==1||i.key=="Unidentified",t=!e&&i.key||(i.shiftKey?ci:Pt)[i.keyCode]||i.key||"Unidentified";return t=="Esc"&&(t="Escape"),t=="Del"&&(t="Delete"),t=="Left"&&(t="ArrowLeft"),t=="Up"&&(t="ArrowUp"),t=="Right"&&(t="ArrowRight"),t=="Down"&&(t="ArrowDown"),t}function U(){var i=arguments[0];typeof i=="string"&&(i=document.createElement(i));var e=1,t=arguments[1];if(t&&typeof t=="object"&&t.nodeType==null&&!Array.isArray(t)){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)){var s=t[n];typeof s=="string"?i.setAttribute(n,s):s!=null&&(i[n]=s)}e++}for(;e<arguments.length;e++)Xc(i,arguments[e]);return i}function Xc(i,e){if(typeof e=="string")i.appendChild(document.createTextNode(e));else if(e!=null)if(e.nodeType!=null)i.appendChild(e);else if(Array.isArray(e))for(var t=0;t<e.length;t++)Xc(i,e[t]);else throw new RangeError("Unsupported child node: "+e)}let ve=typeof navigator<"u"?navigator:{userAgent:"",vendor:"",platform:""},Ao=typeof document<"u"?document:{documentElement:{style:{}}};const Mo=/Edge\/(\d+)/.exec(ve.userAgent),Qc=/MSIE \d/.test(ve.userAgent),Eo=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ve.userAgent),tr=!!(Qc||Eo||Mo),Ra=!tr&&/gecko\/(\d+)/i.test(ve.userAgent),Tr=!tr&&/Chrome\/(\d+)/.exec(ve.userAgent),Ba="webkitFontSmoothing"in Ao.documentElement.style,To=!tr&&/Apple Computer/.test(ve.vendor),Ia=To&&(/Mobile\/\w+/.test(ve.userAgent)||ve.maxTouchPoints>2);var M={mac:Ia||/Mac/.test(ve.platform),windows:/Win/.test(ve.platform),linux:/Linux|X11/.test(ve.platform),ie:tr,ie_version:Qc?Ao.documentMode||6:Eo?+Eo[1]:Mo?+Mo[1]:0,gecko:Ra,gecko_version:Ra?+(/Firefox\/(\d+)/.exec(ve.userAgent)||[0,0])[1]:0,chrome:!!Tr,chrome_version:Tr?+Tr[1]:0,ios:Ia,android:/Android\b/.test(ve.userAgent),webkit:Ba,webkit_version:Ba?+(/\bAppleWebKit\/(\d+)/.exec(ve.userAgent)||[0,0])[1]:0,safari:To,safari_version:To?+(/\bVersion\/(\d+(\.\d+)?)/.exec(ve.userAgent)||[0,0])[1]:0,tabSize:Ao.documentElement.style.tabSize!=null?"tab-size":"-moz-tab-size"};function Ll(i,e){for(let t in i)t=="class"&&e.class?e.class+=" "+i.class:t=="style"&&e.style?e.style+=";"+i.style:e[t]=i[t];return e}const xs=Object.create(null);function Dl(i,e,t){if(i==e)return!0;i||(i=xs),e||(e=xs);let n=Object.keys(i),s=Object.keys(e);if(n.length-0!=s.length-0)return!1;for(let r of n)if(r!=t&&(s.indexOf(r)==-1||i[r]!==e[r]))return!1;return!0}function _m(i,e){for(let t=i.attributes.length-1;t>=0;t--){let n=i.attributes[t].name;e[n]==null&&i.removeAttribute(n)}for(let t in e){let n=e[t];t=="style"?i.style.cssText=n:i.getAttribute(t)!=n&&i.setAttribute(t,n)}}function Na(i,e,t){let n=!1;if(e)for(let s in e)t&&s in t||(n=!0,s=="style"?i.style.cssText="":i.removeAttribute(s));if(t)for(let s in t)e&&e[s]==t[s]||(n=!0,s=="style"?i.style.cssText=t[s]:i.setAttribute(s,t[s]));return n}function Sm(i){let e=Object.create(null);for(let t=0;t<i.attributes.length;t++){let n=i.attributes[t];e[n.name]=n.value}return e}class Ct{eq(e){return!1}updateDOM(e,t,n){return!1}compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}get estimatedHeight(){return-1}get lineBreaks(){return 0}ignoreEvent(e){return!0}coordsAt(e,t,n){return null}get isHidden(){return!1}get editable(){return!1}destroy(e){}}var me=function(i){return i[i.Text=0]="Text",i[i.WidgetBefore=1]="WidgetBefore",i[i.WidgetAfter=2]="WidgetAfter",i[i.WidgetRange=3]="WidgetRange",i}(me||(me={}));class L extends It{constructor(e,t,n,s){super(),this.startSide=e,this.endSide=t,this.widget=n,this.spec=s}get heightRelevant(){return!1}static mark(e){return new Ai(e)}static widget(e){let t=Math.max(-1e4,Math.min(1e4,e.side||0)),n=!!e.block;return t+=n&&!e.inlineOrder?t>0?3e8:-4e8:t>0?1e8:-1e8,new nn(e,t,t,n,e.widget||null,!1)}static replace(e){let t=!!e.block,n,s;if(e.isBlockGap)n=-5e8,s=4e8;else{let{start:r,end:o}=Zc(e,t);n=(r?t?-3e8:-1:5e8)-1,s=(o?t?2e8:1:-6e8)+1}return new nn(e,n,s,t,e.widget||null,!0)}static line(e){return new Mi(e)}static set(e,t=!1){return F.of(e,t)}hasHeight(){return this.widget?this.widget.estimatedHeight>-1:!1}}L.none=F.empty;class Ai extends L{constructor(e){let{start:t,end:n}=Zc(e);super(t?-1:5e8,n?1:-6e8,null,e),this.tagName=e.tagName||"span",this.attrs=e.class&&e.attributes?Ll(e.attributes,{class:e.class}):e.class?{class:e.class}:e.attributes||xs}eq(e){return this==e||e instanceof Ai&&this.tagName==e.tagName&&Dl(this.attrs,e.attrs)}range(e,t=e){if(e>=t)throw new RangeError("Mark decorations may not be empty");return super.range(e,t)}}Ai.prototype.point=!1;class Mi extends L{constructor(e){super(-2e8,-2e8,null,e)}eq(e){return e instanceof Mi&&this.spec.class==e.spec.class&&Dl(this.spec.attributes,e.spec.attributes)}range(e,t=e){if(t!=e)throw new RangeError("Line decoration ranges must be zero-length");return super.range(e,t)}}Mi.prototype.mapMode=xe.TrackBefore;Mi.prototype.point=!0;class nn extends L{constructor(e,t,n,s,r,o){super(t,n,r,e),this.block=s,this.isReplace=o,this.mapMode=s?t<=0?xe.TrackBefore:xe.TrackAfter:xe.TrackDel}get type(){return this.startSide!=this.endSide?me.WidgetRange:this.startSide<=0?me.WidgetBefore:me.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(e){return e instanceof nn&&Cm(this.widget,e.widget)&&this.block==e.block&&this.startSide==e.startSide&&this.endSide==e.endSide}range(e,t=e){if(this.isReplace&&(e>t||e==t&&this.startSide>0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&t!=e)throw new RangeError("Widget decorations can only have zero-length ranges");return super.range(e,t)}}nn.prototype.point=!0;function Zc(i,e=!1){let{inclusiveStart:t,inclusiveEnd:n}=i;return t==null&&(t=i.inclusive),n==null&&(n=i.inclusive),{start:t??e,end:n??e}}function Cm(i,e){return i==e||!!(i&&e&&i.compare(e))}function yn(i,e,t,n=0){let s=t.length-1;s>=0&&t[s]+n>=i?t[s]=Math.max(t[s],e):t.push(i,e)}class ui extends It{constructor(e,t,n){super(),this.tagName=e,this.attributes=t,this.rank=n}eq(e){return e==this||e instanceof ui&&this.tagName==e.tagName&&Dl(this.attributes,e.attributes)}static create(e){return new ui(e.tagName,e.attributes||xs,e.rank==null?50:Math.max(0,Math.min(e.rank,100)))}static set(e,t=!1){return F.of(e,t)}}ui.prototype.startSide=ui.prototype.endSide=-1;const he=i=>i.nodeType==1,Ln=i=>i.nodeType==3;function fi(i){let e;return i.nodeType==11?e=i.getSelection?i:i.ownerDocument:e=i,e.getSelection()}function Lo(i,e){return e?i==e||i.contains(e.nodeType!=1?e.parentNode:e):!1}function ii(i,e){if(!e.anchorNode)return!1;try{return Lo(i,e.anchorNode)}catch{return!1}}function hs(i){return Ln(i)?di(i,0,i.nodeValue.length).getClientRects():he(i)?i.getClientRects():[]}function si(i,e,t,n){return t?Pa(i,e,t,n,-1)||Pa(i,e,t,n,1):!1}function Wt(i){for(var e=0;;e++)if(i=i.previousSibling,!i)return e}function ks(i){return he(i)&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(i.nodeName)}function Pa(i,e,t,n,s){for(;;){if(i==t&&e==n)return!0;if(e==(s<0?0:xt(i))){if(i.nodeName=="DIV")return!1;let r=i.parentNode;if(!r||!he(r))return!1;e=Wt(i)+(s<0?0:1),i=r}else if(he(i)){if(i=i.childNodes[e+(s<0?-1:0)],he(i)&&(i.nodeName=="IMG"||i.nodeName=="BR"||i.contentEditable=="false"))return!1;e=s<0?xt(i):0}else return!1}}function xt(i){return Ln(i)?i.nodeValue.length:i.childNodes.length}function _s(i,e){let{left:t,right:n}=i;if(t==n)return i;let s=e?t:n;return{left:s,right:s,top:i.top,bottom:i.bottom}}function Am(i){let e=i.visualViewport;return e?{left:0,right:e.width,top:0,bottom:e.height}:{left:0,right:i.innerWidth,top:0,bottom:i.innerHeight}}function eu(i,e){let t=e.width/i.offsetWidth,n=e.height/i.offsetHeight;return(t>.995&&t<1.005||!isFinite(t)||Math.abs(e.width-i.offsetWidth)<1)&&(t=1),(n>.995&&n<1.005||!isFinite(n)||Math.abs(e.height-i.offsetHeight)<1)&&(n=1),{scaleX:t,scaleY:n}}function Mm(i,e,t,n,s,r,o,l){let a=i.ownerDocument,h=a.defaultView||window;for(let c=i,u=!1;c&&!u;)if(he(c)){let f,d=c==a.body,p=1,m=1,g=!0,b=!0;if(d)f=Am(h);else{let v=getComputedStyle(c);if(/^(fixed|sticky)$/.test(v.position)&&(u=!0),(c.scrollHeight<=c.clientHeight||!/auto|scroll/.test(v.overflowY))&&(b=!1),(c.scrollWidth<=c.clientWidth||!/auto|scroll/.test(v.overflowX))&&(g=!1),!g&&!b){c=c.assignedSlot||c.parentNode;continue}let w=c.getBoundingClientRect();({scaleX:p,scaleY:m}=eu(c,w)),f={left:w.left,right:w.left+c.clientWidth*p,top:w.top,bottom:w.top+c.clientHeight*m}}let x=0,y=0;if(b)if(s=="nearest")e.top<f.top+o?(y=e.top-(f.top+o),t>0&&e.bottom>f.bottom+y&&(y=e.bottom-f.bottom+o)):e.bottom>f.bottom-o&&(y=e.bottom-f.bottom+o,t<0&&e.top-y<f.top&&(y=e.top-(f.top+o)));else{let v=e.bottom-e.top,w=f.bottom-f.top;y=(s=="center"&&v<=w?e.top+v/2-w/2:s=="start"||s=="center"&&t<0?e.top-o:e.bottom-w+o)-f.top}if(g&&(n=="nearest"?e.left<f.left+r?(x=e.left-(f.left+r),t>0&&e.right>f.right+x&&(x=e.right-f.right+r)):e.right>f.right-r&&(x=e.right-f.right+r,t<0&&e.left<f.left+x&&(x=e.left-(f.left+r))):x=(n=="center"?e.left+(e.right-e.left)/2-(f.right-f.left)/2:n=="start"==l?e.left-r:e.right-(f.right-f.left)+r)-f.left),x||y)if(d)h.scrollBy(x,y);else{let v=0,w=0;if(y){let S=c.scrollTop;c.scrollTop+=y/m,w=(c.scrollTop-S)*m}if(x){let S=c.scrollLeft;c.scrollLeft+=x/p,v=(c.scrollLeft-S)*p}e={left:e.left-v,top:e.top-w,right:e.right-v,bottom:e.bottom-w},v&&Math.abs(v-x)<1&&(n="nearest"),w&&Math.abs(w-y)<1&&(s="nearest")}if(d)break;(e.top<f.top||e.bottom>f.bottom||e.left<f.left||e.right>f.right)&&(e={left:Math.max(e.left,f.left),right:Math.min(e.right,f.right),top:Math.max(e.top,f.top),bottom:Math.min(e.bottom,f.bottom)}),c=c.assignedSlot||c.parentNode}else if(c.nodeType==11)c=c.host;else break}function tu(i,e=!0){let t=i.ownerDocument,n=null,s=null;for(let r=i.parentNode;r&&!(r==t.body||(!e||n)&&s);)if(he(r))!s&&r.scrollHeight>r.clientHeight&&/scroll|auto/.test(getComputedStyle(r).overflowY)&&(s=r),e&&!n&&r.scrollWidth>r.clientWidth&&/scroll|auto/.test(getComputedStyle(r).overflowX)&&(n=r),r=r.assignedSlot||r.parentNode;else if(r.nodeType==11)r=r.host;else break;return{x:n,y:s}}class Em{constructor(){this.anchorNode=null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(e){return this.anchorNode==e.anchorNode&&this.anchorOffset==e.anchorOffset&&this.focusNode==e.focusNode&&this.focusOffset==e.focusOffset}setRange(e){let{anchorNode:t,focusNode:n}=e;this.set(t,Math.min(e.anchorOffset,t?xt(t):0),n,Math.min(e.focusOffset,n?xt(n):0))}set(e,t,n,s){this.anchorNode=e,this.anchorOffset=t,this.focusNode=n,this.focusOffset=s}}function nu(i){let e=[];for(let t=i;t;t=t.nodeType==11?t.host:t.parentNode)he(t)&&e.push({node:t,left:t.scrollLeft,top:t.scrollTop});return e}function iu(i,e=!0){for(let{node:t,left:n,top:s}of i)e&&t.scrollTop!=s&&(t.scrollTop=s),t.scrollLeft!=n&&(t.scrollLeft=n)}let Ut=null;M.safari&&M.safari_version>=26&&(Ut=!1);function su(i){if(i.setActive)return i.setActive();if(Ut)return i.focus(Ut);let e=nu(i);i.focus(Ut==null?{get preventScroll(){return Ut={preventScroll:!0},!0}}:void 0),Ut||(Ut=!1,iu(e))}let Wa;function di(i,e,t=e){let n=Wa||(Wa=document.createRange());return n.setEnd(i,t),n.setStart(i,e),n}function vn(i,e,t,n){let s={key:e,code:e,keyCode:t,which:t,cancelable:!0};n&&({altKey:s.altKey,ctrlKey:s.ctrlKey,shiftKey:s.shiftKey,metaKey:s.metaKey}=n);let r=new KeyboardEvent("keydown",s);r.synthetic=!0,i.dispatchEvent(r);let o=new KeyboardEvent("keyup",s);return o.synthetic=!0,i.dispatchEvent(o),r.defaultPrevented||o.defaultPrevented}function Tm(i){for(;i;){if(i&&(i.nodeType==9||i.nodeType==11&&i.host))return i;i=i.assignedSlot||i.parentNode}return null}function Lm(i,e){let t=e.focusNode,n=e.focusOffset;if(!t||e.anchorNode!=t||e.anchorOffset!=n)return!1;for(n=Math.min(n,xt(t));;)if(n){if(!he(t))return!1;let s=t.childNodes[n-1];s.contentEditable=="false"?n--:(t=s,n=xt(t))}else{if(t==i)return!0;n=Wt(t),t=t.parentNode}}function ru(i){return i instanceof Window?i.pageYOffset>Math.max(0,i.document.documentElement.scrollHeight-i.innerHeight-4):i.scrollTop>Math.max(1,i.scrollHeight-i.clientHeight-4)}function ou(i,e){for(let t=i,n=e;;){if(Ln(t)&&n>0)return{node:t,offset:n};if(he(t)&&n>0){if(t.contentEditable=="false")return null;t=t.childNodes[n-1],n=xt(t)}else if(t.parentNode&&!ks(t))n=Wt(t),t=t.parentNode;else return null}}function lu(i,e){for(let t=i,n=e;;){if(Ln(t)&&n<t.nodeValue.length)return{node:t,offset:n};if(he(t)&&n<t.childNodes.length){if(t.contentEditable=="false")return null;t=t.childNodes[n],n=0}else if(t.parentNode&&!ks(t))n=Wt(t)+1,t=t.parentNode;else return null}}class $e{constructor(e,t,n=!0){this.node=e,this.offset=t,this.precise=n}static before(e,t){return new $e(e.parentNode,Wt(e),t)}static after(e,t){return new $e(e.parentNode,Wt(e)+1,t)}}var j=function(i){return i[i.LTR=0]="LTR",i[i.RTL=1]="RTL",i}(j||(j={}));const Dn=j.LTR,Ol=j.RTL;function au(i){let e=[];for(let t=0;t<i.length;t++)e.push(1<<+i[t]);return e}const Dm=au("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),Om=au("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),Do=Object.create(null),Xe=[];for(let i of["()","[]","{}"]){let e=i.charCodeAt(0),t=i.charCodeAt(1);Do[e]=t,Do[t]=-e}function hu(i){return i<=247?Dm[i]:1424<=i&&i<=1524?2:1536<=i&&i<=1785?Om[i-1536]:1774<=i&&i<=2220?4:8192<=i&&i<=8204?256:64336<=i&&i<=65023?4:1}const Rm=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;class ot{get dir(){return this.level%2?Ol:Dn}constructor(e,t,n){this.from=e,this.to=t,this.level=n}side(e,t){return this.dir==t==e?this.to:this.from}forward(e,t){return e==(this.dir==t)}static find(e,t,n,s){let r=-1;for(let o=0;o<e.length;o++){let l=e[o];if(l.from<=t&&l.to>=t){if(l.level==n)return o;(r<0||(s!=0?s<0?l.from<t:l.to>t:e[r].level>l.level))&&(r=o)}}if(r<0)throw new RangeError("Index out of range");return r}}function cu(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++){let n=i[t],s=e[t];if(n.from!=s.from||n.to!=s.to||n.direction!=s.direction||!cu(n.inner,s.inner))return!1}return!0}const G=[];function Bm(i,e,t,n,s){for(let r=0;r<=n.length;r++){let o=r?n[r-1].to:e,l=r<n.length?n[r].from:t,a=r?256:s;for(let h=o,c=a,u=a;h<l;h++){let f=hu(i.charCodeAt(h));f==512?f=c:f==8&&u==4&&(f=16),G[h]=f==4?2:f,f&7&&(u=f),c=f}for(let h=o,c=a,u=a;h<l;h++){let f=G[h];if(f==128)h<l-1&&c==G[h+1]&&c&24?f=G[h]=c:G[h]=256;else if(f==64){let d=h+1;for(;d<l&&G[d]==64;)d++;let p=h&&c==8||d<t&&G[d]==8?u==1?1:8:256;for(let m=h;m<d;m++)G[m]=p;h=d-1}else f==8&&u==1&&(G[h]=1);c=f,f&7&&(u=f)}}}function Im(i,e,t,n,s){let r=s==1?2:1;for(let o=0,l=0,a=0;o<=n.length;o++){let h=o?n[o-1].to:e,c=o<n.length?n[o].from:t;for(let u=h,f,d,p;u<c;u++)if(d=Do[f=i.charCodeAt(u)])if(d<0){for(let m=l-3;m>=0;m-=3)if(Xe[m+1]==-d){let g=Xe[m+2],b=g&2?s:g&4?g&1?r:s:0;b&&(G[u]=G[Xe[m]]=b),l=m;break}}else{if(Xe.length==189)break;Xe[l++]=u,Xe[l++]=f,Xe[l++]=a}else if((p=G[u])==2||p==1){let m=p==s;a=m?0:1;for(let g=l-3;g>=0;g-=3){let b=Xe[g+2];if(b&2)break;if(m)Xe[g+2]|=2;else{if(b&4)break;Xe[g+2]|=4}}}}}function Nm(i,e,t,n){for(let s=0,r=n;s<=t.length;s++){let o=s?t[s-1].to:i,l=s<t.length?t[s].from:e;for(let a=o;a<l;){let h=G[a];if(h==256){let c=a+1;for(;;)if(c==l){if(s==t.length)break;c=t[s++].to,l=s<t.length?t[s].from:e}else if(G[c]==256)c++;else break;let u=r==1,f=(c<e?G[c]:n)==1,d=u==f?u?1:2:n;for(let p=c,m=s,g=m?t[m-1].to:i;p>a;)p==g&&(p=t[--m].from,g=m?t[m-1].to:i),G[--p]=d;a=c}else r=h,a++}}}function Oo(i,e,t,n,s,r,o){let l=n%2?2:1;if(n%2==s%2)for(let a=e,h=0;a<t;){let c=!0,u=!1;if(h==r.length||a<r[h].from){let m=G[a];m!=l&&(c=!1,u=m==16)}let f=!c&&l==1?[]:null,d=c?n:n+1,p=a;e:for(;;)if(h<r.length&&p==r[h].from){if(u)break e;let m=r[h];if(!c)for(let g=m.to,b=h+1;;){if(g==t)break e;if(b<r.length&&r[b].from==g)g=r[b++].to;else{if(G[g]==l)break e;break}}if(h++,f)f.push(m);else{m.from>a&&o.push(new ot(a,m.from,d));let g=m.direction==Dn!=!(d%2);Ro(i,g?n+1:n,s,m.inner,m.from,m.to,o),a=m.to}p=m.to}else{if(p==t||(c?G[p]!=l:G[p]==l))break;p++}f?Oo(i,a,p,n+1,s,f,o):a<p&&o.push(new ot(a,p,d)),a=p}else for(let a=t,h=r.length;a>e;){let c=!0,u=!1;if(!h||a>r[h-1].to){let m=G[a-1];m!=l&&(c=!1,u=m==16)}let f=!c&&l==1?[]:null,d=c?n:n+1,p=a;e:for(;;)if(h&&p==r[h-1].to){if(u)break e;let m=r[--h];if(!c)for(let g=m.from,b=h;;){if(g==e)break e;if(b&&r[b-1].to==g)g=r[--b].from;else{if(G[g-1]==l)break e;break}}if(f)f.push(m);else{m.to<a&&o.push(new ot(m.to,a,d));let g=m.direction==Dn!=!(d%2);Ro(i,g?n+1:n,s,m.inner,m.from,m.to,o),a=m.from}p=m.from}else{if(p==e||(c?G[p-1]!=l:G[p-1]==l))break;p--}f?Oo(i,p,a,n+1,s,f,o):p<a&&o.push(new ot(p,a,d)),a=p}}function Ro(i,e,t,n,s,r,o){let l=e%2?2:1;Bm(i,s,r,n,l),Im(i,s,r,n,l),Nm(s,r,n,l),Oo(i,s,r,e,t,n,o)}function Pm(i,e,t){if(!i)return[new ot(0,0,e==Ol?1:0)];if(e==Dn&&!t.length&&!Rm.test(i))return uu(i.length);if(t.length)for(;i.length>G.length;)G[G.length]=256;let n=[],s=e==Dn?0:1;return Ro(i,s,s,t,0,i.length,n),n}function uu(i){return[new ot(0,i,0)]}let fu="";function Wm(i,e,t,n,s){var r;if(!i.length)return null;let o=n.head-i.from,l;if(n.head==i.from&&n.assoc<0){if(!s)return null;o=e[l=0].side(!1,t)}else if(n.head==i.to&&n.assoc>0){if(s)return null;o=e[l=e.length-1].side(!0,t)}else l=ot.find(e,o,(r=n.bidiLevel)!==null&&r!==void 0?r:-1,n.assoc);let a=e[l],h=a.side(s,t);if(o==h){let f=l+=s?1:-1;if(f<0||f>=e.length)return null;a=e[l=f],o=a.side(!s,t),h=a.side(s,t)}let c=ae(i.text,o,a.forward(s,t));(c<a.from||c>a.to)&&(c=h),fu=i.text.slice(Math.min(o,c),Math.max(o,c));let u=l==(s?e.length-1:0)?null:e[l+(s?1:-1)];if(c==h){if(!u)return s?_.cursor(i.to,1):_.cursor(i.from,-1);if(u.level+(s?0:1)<a.level)return _.cursor(u.side(!s,t)+i.from,u.forward(s,t)?1:-1,u.level)}return _.cursor(c+i.from,a.forward(s,t)?-1:1,a.level)}function Hm(i,e,t){for(let n=e;n<t;n++){let s=hu(i.charCodeAt(n));if(s==1)return Dn;if(s==2||s==4)return Ol}}const du=T.define(),pu=T.define(),mu=T.define(),gu=T.define(),Bo=T.define(),bu=T.define(),wu=T.define(),Rl=T.define(),Bl=T.define(),yu=T.define({combine:i=>i.some(e=>e)}),vu=T.define({combine:i=>i.some(e=>e)}),xu=T.define();class xn{constructor(e,t,n,s,r,o=!1){this.range=e,this.y=t,this.x=n,this.yMargin=s,this.xMargin=r,this.isSnapshot=o}map(e){return e.empty?this:new xn(this.range.map(e),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}clip(e){return this.range.to<=e.doc.length?this:new xn(_.cursor(e.doc.length),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}}const Pi=P.define({map:(i,e)=>i.map(e)}),ku=P.define();function Me(i,e,t){let n=i.facet(gu);n.length?n[0](e):window.onerror&&window.onerror(String(e),t,void 0,void 0,e)||(t?console.error(t+":",e):console.error(e))}const bt=T.define({combine:i=>i.length?i[0]:!0});let Fm=0;const mn=T.define({combine(i){return i.filter((e,t)=>{for(let n=0;n<t;n++)if(i[n].plugin==e.plugin)return!1;return!0})}});class ne{constructor(e,t,n,s,r){this.id=e,this.create=t,this.domEventHandlers=n,this.domEventObservers=s,this.baseExtensions=r(this),this.extension=this.baseExtensions.concat(mn.of({plugin:this,arg:void 0}))}of(e){return this.baseExtensions.concat(mn.of({plugin:this,arg:e}))}static define(e,t){const{eventHandlers:n,eventObservers:s,provide:r,decorations:o}=t||{};return new ne(Fm++,e,n,s,l=>{let a=[];return o&&a.push(nr.of(h=>{let c=h.plugin(l);return c?o(c):L.none})),r&&a.push(r(l)),a})}static fromClass(e,t){return ne.define((n,s)=>new e(n,s),t)}}class Lr{constructor(e){this.spec=e,this.mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(e){if(this.value){if(this.mustUpdate){let t=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(t)}catch(n){if(Me(t.state,n,"CodeMirror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch{}this.deactivate()}}}else if(this.spec)try{this.value=this.spec.plugin.create(e,this.spec.arg)}catch(t){Me(e.state,t,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(e){var t;if(!((t=this.value)===null||t===void 0)&&t.destroy)try{this.value.destroy()}catch(n){Me(e.state,n,"CodeMirror plugin crashed")}}deactivate(){this.spec=this.value=null}}const _u=T.define(),Il=T.define(),nr=T.define(),Su=T.define(),Nl=T.define(),Ei=T.define(),Cu=T.define();function Ha(i,e){let t=i.state.facet(Cu);if(!t.length)return t;let n=t.map(r=>r instanceof Function?r(i):r),s=[];return F.spans(n,e.from,e.to,{point(){},span(r,o,l,a){let h=r-e.from,c=o-e.from,u=s;for(let f=l.length-1;f>=0;f--,a--){let d=l[f].spec.bidiIsolate,p;if(a>0&&u.length&&(p=u[u.length-1]).to==h&&p.direction==d)p.to=c,u=p.inner;else{let m={from:h,to:c,direction:d,inner:[]};u.push(m),u=m.inner}}}}),Au(e.text,s)}function Au(i,e){for(let t of e){if(t.direction==null){for(let n=t.from,s=0;n<t.to;s++){let r=s<t.inner.length?t.inner[s]:null,o=Hm(i,n,r?r.from:t.to);if(o){t.direction=o;break}if(!r)break;n=r.to}t.direction==null&&(t.direction=j.LTR)}Au(i,t.inner)}return e}const Mu=T.define();function Pl(i){let e=0,t=0,n=0,s=0;for(let r of i.state.facet(Mu)){let o=r(i);o&&(o.left!=null&&(e=Math.max(e,o.left)),o.right!=null&&(t=Math.max(t,o.right)),o.top!=null&&(n=Math.max(n,o.top)),o.bottom!=null&&(s=Math.max(s,o.bottom)))}return{left:e,right:t,top:n,bottom:s}}const Jn=T.define();class Ie{constructor(e,t,n,s){this.fromA=e,this.toA=t,this.fromB=n,this.toB=s}join(e){return new Ie(Math.min(this.fromA,e.fromA),Math.max(this.toA,e.toA),Math.min(this.fromB,e.fromB),Math.max(this.toB,e.toB))}addToSet(e){let t=e.length,n=this;for(;t>0;t--){let s=e[t-1];if(!(s.fromA>n.toA)){if(s.toA<n.fromA)break;n=n.join(s),e.splice(t-1,1)}}return e.splice(t,0,n),e}static extendWithRanges(e,t){if(t.length==0)return e;let n=[];for(let s=0,r=0,o=0;;){let l=s<e.length?e[s].fromB:1e9,a=r<t.length?t[r]:1e9,h=Math.min(l,a);if(h==1e9)break;let c=h+o,u=h,f=c;for(;;)if(r<t.length&&t[r]<=u){let d=t[r+1];r+=2,u=Math.max(u,d);for(let p=s;p<e.length&&e[p].fromB<=u;p++)o=e[p].toA-e[p].toB;f=Math.max(f,d+o)}else if(s<e.length&&e[s].fromB<=u){let d=e[s++];u=Math.max(u,d.toB),f=Math.max(f,d.toA),o=d.toA-d.toB}else break;n.push(new Ie(c,f,h,u))}return n}}class Ss{constructor(e,t,n){this.view=e,this.state=t,this.transactions=n,this.flags=0,this.startState=e.state,this.changes=ie.empty(this.startState.doc.length);for(let r of n)this.changes=this.changes.compose(r.changes);let s=[];this.changes.iterChangedRanges((r,o,l,a)=>s.push(new Ie(r,o,l,a))),this.changedRanges=s}static create(e,t,n){return new Ss(e,t,n)}get viewportChanged(){return(this.flags&4)>0}get viewportMoved(){return(this.flags&8)>0}get heightChanged(){return(this.flags&2)>0}get geometryChanged(){return this.docChanged||(this.flags&18)>0}get focusChanged(){return(this.flags&1)>0}get docChanged(){return!this.changes.empty}get selectionSet(){return this.transactions.some(e=>e.selection)}get empty(){return this.flags==0&&this.transactions.length==0}}const Vm=[];class Q{constructor(e,t,n=0){this.dom=e,this.length=t,this.flags=n,this.parent=null,e.cmTile=this}get breakAfter(){return this.flags&1}get children(){return Vm}isWidget(){return!1}get isHidden(){return!1}isComposite(){return!1}isLine(){return!1}isText(){return!1}isBlock(){return!1}get domAttrs(){return null}sync(e){if(this.flags|=2,this.flags&4){this.flags&=-5;let t=this.domAttrs;t&&_m(this.dom,t)}}toString(){return this.constructor.name+(this.children.length?`(${this.children})`:"")+(this.breakAfter?"#":"")}destroy(){this.parent=null}setDOM(e){this.dom=e,e.cmTile=this}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.length}posBefore(e,t=this.posAtStart){let n=t;for(let s of this.children){if(s==e)return n;n+=s.length+s.breakAfter}throw new RangeError("Invalid child in posBefore")}posAfter(e){return this.posBefore(e)+e.length}covers(e){return!0}coordsIn(e,t,n){return null}domPosFor(e,t){let n=Wt(this.dom),s=this.length?e>0:t>0;return new $e(this.parent.dom,n+(s?1:0),e==0||e==this.length)}markDirty(e){this.flags&=-3,e&&(this.flags|=4),this.parent&&this.parent.flags&2&&this.parent.markDirty(!1)}get overrideDOMText(){return null}get root(){for(let e=this;e;e=e.parent)if(e instanceof sr)return e;return null}static get(e){return e.cmTile}}class ir extends Q{constructor(e){super(e,0),this._children=[]}isComposite(){return!0}get children(){return this._children}get lastChild(){return this.children.length?this.children[this.children.length-1]:null}append(e){this.children.push(e),e.parent=this}sync(e){if(this.flags&2)return;super.sync(e);let t=this.dom,n=null,s,r=(e==null?void 0:e.node)==t?e:null,o=0;for(let l of this.children){if(l.sync(e),o+=l.length+l.breakAfter,s=n?n.nextSibling:t.firstChild,r&&s!=l.dom&&(r.written=!0),l.dom.parentNode==t)for(;s&&s!=l.dom;)s=Fa(s);else t.insertBefore(l.dom,s);n=l.dom}for(s=n?n.nextSibling:t.firstChild,r&&s&&(r.written=!0);s;)s=Fa(s);this.length=o}}function Fa(i){let e=i.nextSibling;return i.parentNode.removeChild(i),e}class sr extends ir{constructor(e,t){super(t),this.view=e}owns(e){for(;e;e=e.parent)if(e==this)return!0;return!1}isBlock(){return!0}nearest(e){for(;;){if(!e)return null;let t=Q.get(e);if(t&&this.owns(t))return t;e=e.parentNode}}blockTiles(e){for(let t=[],n=this,s=0,r=0;;)if(s==n.children.length){if(!t.length)return;n=n.parent,n.breakAfter&&r++,s=t.pop()}else{let o=n.children[s++];if(o instanceof yt)t.push(s),n=o,s=0;else{let l=r+o.length,a=e(o,r);if(a!==void 0)return a;r=l+o.breakAfter}}}resolveBlock(e,t){let n,s=-1,r,o=-1;if(this.blockTiles((l,a)=>{let h=a+l.length;if(e>=a&&e<=h){if(l.isWidget()&&t>=-1&&t<=1){if(l.flags&32)return!0;l.flags&16&&(n=void 0)}(a<e||e==h&&(t<-1?l.length:l.covers(1)))&&(!n||!l.isWidget()&&n.isWidget())&&(n=l,s=e-a),(h>e||e==a&&(t>1?l.length:l.covers(-1)))&&(!r||!l.isWidget()&&r.isWidget())&&(r=l,o=e-a)}}),!n&&!r)throw new Error("No tile at position "+e);return n&&t<0||!r?{tile:n,offset:s}:{tile:r,offset:o}}}class yt extends ir{constructor(e,t){super(e),this.wrapper=t}isBlock(){return!0}covers(e){return this.children.length?e<0?this.children[0].covers(-1):this.lastChild.covers(1):!1}get domAttrs(){return this.wrapper.attributes}static of(e,t){let n=new yt(t||document.createElement(e.tagName),e);return t||(n.flags|=4),n}}class On extends ir{constructor(e,t){super(e),this.attrs=t}isLine(){return!0}static start(e,t,n){let s=new On(t||document.createElement("div"),e);return(!t||!n)&&(s.flags|=4),s}get domAttrs(){return this.attrs}resolveInline(e,t,n=!1){let s=null,r=-1,o=null,l=-1;function a(c,u){for(let f=0,d=0;f<c.children.length&&d<=u;f++){let p=c.children[f],m=d+p.length;m>=u&&(p.isComposite()?a(p,u-d):(!o||n&&o.isHidden&&(t>0&&!(o.flags&32)||n&&qm(o,p)))&&(m>u||p.flags&32&&t<=1)?(o=p,l=u-d):(d<u||p.flags&16&&!(n&&p.isHidden)&&t>=-1)&&(s=p,r=u-d)),d=m}}a(this,e);let h=(t<0?s:o)||s||o;return h?{tile:h,offset:h==s?r:l}:null}coordsIn(e,t,n){let s=this.resolveInline(e,t,!0);return s?s.tile.coordsIn(Math.max(0,s.offset),t,n):$m(this)}domIn(e,t){let n=this.resolveInline(e,t);if(n){let{tile:s,offset:r}=n;if(this.dom.contains(s.dom))return s.isText()?new $e(s.dom,Math.min(s.dom.nodeValue.length,r)):s.domPosFor(r,s.flags&16?1:s.flags&32?-1:t);let o=n.tile.parent,l=!1;for(let a of o.children){if(l)return new $e(a.dom,0);a==n.tile&&(l=!0)}}return new $e(this.dom,0)}}function $m(i){let e=i.dom.lastChild;if(!e)return i.dom.getBoundingClientRect();let t=hs(e);return t[t.length-1]||null}function qm(i,e){let t=i.coordsIn(0,1),n=e.coordsIn(0,1);return t&&n&&n.top<t.bottom}class Ae extends ir{constructor(e,t){super(e),this.mark=t}get domAttrs(){return this.mark.attrs}static of(e,t){let n=new Ae(t||document.createElement(e.tagName),e);return t||(n.flags|=4),n}}class Jt extends Q{constructor(e,t){super(e,t.length),this.text=t}sync(e){this.flags&2||(super.sync(e),this.dom.nodeValue!=this.text&&(e&&e.node==this.dom&&(e.written=!0),this.dom.nodeValue=this.text))}isText(){return!0}toString(){return JSON.stringify(this.text)}coordsIn(e,t,n){let s=this.dom.nodeValue.length;e>s&&(e=s);let r=e,o=e,l=0;e==0&&t<0||e==s&&t>=0?M.chrome||M.gecko||(e?(r--,l=1):o<s&&(o++,l=-1)):t<0?r--:o<s&&o++;let a=di(this.dom,r,o).getClientRects();if(!a.length)return null;let h=a[(l?l<0:t>=0)?0:a.length-1];return M.safari&&!l&&h.width==0&&(h=Array.prototype.find.call(a,c=>c.width)||h),n==null?h:_s(h,(l?l>0:t<0)==n)}static of(e,t){let n=new Jt(t||document.createTextNode(e),e);return t||(n.flags|=2),n}}class sn extends Q{constructor(e,t,n,s){super(e,t,s),this.widget=n}isWidget(){return!0}get isHidden(){return this.widget.isHidden}covers(e){return this.flags&48?!1:(this.flags&(e<0?64:128))>0}coordsIn(e,t){return this.coordsInWidget(e,t,!1)}coordsInWidget(e,t,n){let s=this.widget.coordsAt(this.dom,e,t);if(s)return s;if(n)return _s(this.dom.getBoundingClientRect(),this.length?e==0:t<=0);{let r=this.dom.getClientRects(),o=null;if(!r.length)return null;let l=this.flags&16?!0:this.flags&32?!1:e>0;for(let a=l?r.length-1:0;o=r[a],!(e>0?a==0:a==r.length-1||o.top<o.bottom);a+=l?-1:1);return _s(o,!l)}}get overrideDOMText(){if(!this.length)return q.empty;let{root:e}=this;if(!e)return q.empty;let t=this.posAtStart;return e.view.state.doc.slice(t,t+this.length)}destroy(){super.destroy(),this.widget.destroy(this.dom)}static of(e,t,n,s,r){return r||(r=e.toDOM(t),e.editable||(r.contentEditable="false")),new sn(r,n,e,s)}}class Cs extends Q{constructor(e){let t=document.createElement("img");t.className="cm-widgetBuffer",t.setAttribute("aria-hidden","true"),super(t,0,e)}get isHidden(){return!0}get overrideDOMText(){return q.empty}coordsIn(e,t,n){let s=this.dom.getBoundingClientRect();return n==null?s:_s(s,t>0==n)}}class zm{constructor(e){this.index=0,this.beforeBreak=!1,this.parents=[],this.tile=e}advance(e,t,n){let{tile:s,index:r,beforeBreak:o,parents:l}=this;for(;e||t>0;)if(s.isComposite())if(o){if(!e)break;n&&n.break(),e--,o=!1}else if(r==s.children.length){if(!e&&!l.length)break;n&&n.leave(s),o=!!s.breakAfter,{tile:s,index:r}=l.pop(),r++}else{let a=s.children[r],h=a.breakAfter;(t>0?a.length<=e:a.length<e)&&(!n||n.skip(a,0,a.length)!==!1||!a.isComposite)?(o=!!h,r++,e-=a.length):(l.push({tile:s,index:r}),s=a,r=0,n&&a.isComposite()&&n.enter(a))}else{let a=s.length;if(r<a&&e){let h=Math.min(e,a-r);n&&n.skip(s,r,r+h),e-=h,r+=h}if(r==a)o=!!s.breakAfter,{tile:s,index:r}=l.pop(),r++;else if(!e)break}return this.tile=s,this.index=r,this.beforeBreak=o,this}get root(){return this.parents.length?this.parents[0].tile:this.tile}}class Km{constructor(e,t,n,s){this.from=e,this.to=t,this.wrapper=n,this.rank=s}}class Um{constructor(e,t,n){this.cache=e,this.root=t,this.blockWrappers=n,this.curLine=null,this.lastBlock=null,this.afterWidget=null,this.pos=0,this.wrappers=[],this.wrapperPos=0}addText(e,t,n,s){var r;this.flushBuffer();let o=this.ensureMarks(t,n),l=o.lastChild;if(l&&l.isText()&&!(l.flags&8)&&l.length+e.length<512){this.cache.reused.set(l,2);let a=o.children[o.children.length-1]=new Jt(l.dom,l.text+e);a.parent=o}else o.append(s||Jt.of(e,(r=this.cache.find(Jt))===null||r===void 0?void 0:r.dom));this.pos+=e.length,this.afterWidget=null}addComposition(e,t){let n=this.curLine;n.dom!=t.line.dom&&(n.setDOM(this.cache.reused.has(t.line)?Dr(t.line.dom):t.line.dom),this.cache.reused.set(t.line,2));let s=n;for(let l=t.marks.length-1;l>=0;l--){let a=t.marks[l],h=s.lastChild;if(h instanceof Ae&&h.mark.eq(a.mark))h.dom!=a.dom&&h.setDOM(Dr(a.dom)),s=h;else{let{dom:c}=a;this.cache.reused.get(a)&&Q.get(a.dom)&&(c=Dr(a.dom));let u=Ae.of(a.mark,c);s.append(u),s=u}this.cache.reused.set(a,2)}let r=Q.get(e.text);r&&this.cache.reused.set(r,2);let o=new Jt(e.text,e.text.nodeValue);o.flags|=8,this.pos=e.range.toB,s.append(o)}addInlineWidget(e,t,n){let s=this.afterWidget&&e.flags&48&&(this.afterWidget.flags&48)==(e.flags&48);s||this.flushBuffer();let r=this.ensureMarks(t,n);!s&&!(e.flags&16)&&r.append(this.getBuffer(1)),r.append(e),this.pos+=e.length,this.afterWidget=e}addMark(e,t,n){this.flushBuffer(),this.ensureMarks(t,n).append(e),this.pos+=e.length,this.afterWidget=null}addBlockWidget(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}continueWidget(e){let t=this.afterWidget||this.lastBlock;t.length+=e,this.pos+=e}addLineStart(e,t){var n;e||(e=Eu);let s=On.start(e,t||((n=this.cache.find(On))===null||n===void 0?void 0:n.dom),!!t);this.getBlockPos().append(this.lastBlock=this.curLine=s)}addLine(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}addBreak(){this.lastBlock.flags|=1,this.endLine(),this.pos++}addLineStartIfNotCovered(e){this.blockPosCovered()||this.addLineStart(e)}ensureLine(e){this.curLine||this.addLineStart(e)}ensureMarks(e,t){var n;let s=this.curLine;for(let r=e.length-1;r>=0;r--){let o=e[r],l;if(t>0&&(l=s.lastChild)&&l instanceof Ae&&l.mark.eq(o))s=l,t--;else{let a=Ae.of(o,(n=this.cache.find(Ae,h=>h.mark.eq(o)))===null||n===void 0?void 0:n.dom);s.append(a),s=a,t=0}}return s}endLine(){if(this.curLine){this.flushBuffer();let e=this.curLine.lastChild;(!e||!Va(this.curLine,!1)||e.dom.nodeName!="BR"&&e.isWidget()&&!(M.ios&&Va(this.curLine,!0)))&&this.curLine.append(this.cache.findWidget(Or,0,32)||new sn(Or.toDOM(),0,Or,32)),this.curLine=this.afterWidget=null}}updateBlockWrappers(){this.wrapperPos>this.pos+1e4&&(this.blockWrappers.goto(this.pos),this.wrappers.length=0);for(let e=this.wrappers.length-1;e>=0;e--)this.wrappers[e].to<this.pos&&this.wrappers.splice(e,1);for(let e=this.blockWrappers;e.value&&e.from<=this.pos;e.next())if(e.to>=this.pos){let t=e.rank*102+e.value.rank,n=new Km(e.from,e.to,e.value,t),s=this.wrappers.length;for(;s>0&&(this.wrappers[s-1].rank-n.rank||this.wrappers[s-1].to-n.to)<0;)s--;this.wrappers.splice(s,0,n)}this.wrapperPos=this.pos}getBlockPos(){var e;this.updateBlockWrappers();let t=this.root;for(let n of this.wrappers){let s=t.lastChild;if(n.from<this.pos&&s instanceof yt&&s.wrapper.eq(n.wrapper))t=s;else{let r=yt.of(n.wrapper,(e=this.cache.find(yt,o=>o.wrapper.eq(n.wrapper)))===null||e===void 0?void 0:e.dom);t.append(r),t=r}}return t}blockPosCovered(){let e=this.lastBlock;return e!=null&&!e.breakAfter&&(!e.isWidget()||(e.flags&160)>0)}getBuffer(e){let t=2|(e<0?16:32),n=this.cache.find(Cs,void 0,1);return n&&(n.flags=t),n||new Cs(t)}flushBuffer(){this.afterWidget&&!(this.afterWidget.flags&32)&&(this.afterWidget.parent.append(this.getBuffer(-1)),this.afterWidget=null)}}class jm{constructor(e){this.skipCount=0,this.text="",this.textOff=0,this.cursor=e.iter()}skip(e){this.textOff+e<=this.text.length?this.textOff+=e:(this.skipCount+=e-(this.text.length-this.textOff),this.text="",this.textOff=0)}next(e){if(this.textOff==this.text.length){let{value:s,lineBreak:r,done:o}=this.cursor.next(this.skipCount);if(this.skipCount=0,o)throw new Error("Ran out of text content when drawing inline views");this.text=s;let l=this.textOff=Math.min(e,s.length);return r?null:s.slice(0,l)}let t=Math.min(this.text.length,this.textOff+e),n=this.text.slice(this.textOff,t);return this.textOff=t,n}}const As=[sn,On,Jt,Ae,Cs,yt,sr];for(let i=0;i<As.length;i++)As[i].bucket=i;class Gm{constructor(e){this.view=e,this.buckets=As.map(()=>[]),this.index=As.map(()=>0),this.reused=new Map}add(e){let t=e.constructor.bucket,n=this.buckets[t];n.length<6?n.push(e):n[this.index[t]=(this.index[t]+1)%6]=e}find(e,t,n=2){let s=e.bucket,r=this.buckets[s],o=this.index[s];for(let l=0;l<r.length;l++){let a=(l+o)%r.length,h=r[a];if((!t||t(h))&&!this.reused.has(h))return r.splice(a,1),a<o&&this.index[s]--,this.reused.set(h,n),h}return null}findWidget(e,t,n){let s=this.buckets[0];if(s.length)for(let r=0,o=0;;r++){if(r==s.length){if(o)return null;o=1,r=0}let l=s[r];if(!this.reused.has(l)&&(o==0?l.widget.compare(e):l.widget.constructor==e.constructor&&e.updateDOM(l.dom,this.view,l.widget)))return s.splice(r,1),r<this.index[0]&&this.index[0]--,l.widget==e&&l.length==t&&(l.flags&497)==n?(this.reused.set(l,1),l):(this.reused.set(l,2),new sn(l.dom,t,e,l.flags&-498|n))}}reuse(e){return this.reused.set(e,1),e}maybeReuse(e,t=2){if(!this.reused.has(e))return this.reused.set(e,t),e.dom}clear(){for(let e=0;e<this.buckets.length;e++)this.buckets[e].length=this.index[e]=0}}class Ym{constructor(e,t,n,s,r){this.view=e,this.decorations=s,this.disallowBlockEffectsFor=r,this.openWidget=!1,this.openMarks=0,this.cache=new Gm(e),this.text=new jm(e.state.doc),this.builder=new Um(this.cache,new sr(e,e.contentDOM),F.iter(n)),this.cache.reused.set(t,2),this.old=new zm(t),this.reuseWalker={skip:(o,l,a)=>{if(this.cache.add(o),o.isComposite())return!1},enter:o=>this.cache.add(o),leave:()=>{},break:()=>{}}}run(e,t){let n=t&&this.getCompositionContext(t.text);for(let s=0,r=0,o=0;;){let l=o<e.length?e[o++]:null,a=l?l.fromA:this.old.root.length;if(a>s){let h=a-s;this.preserve(h,!o,!l),s=a,r+=h}if(!l)break;t&&l.fromA<=t.range.fromA&&l.toA>=t.range.toA?(this.forward(l.fromA,t.range.fromA,t.range.fromA<t.range.toA?1:-1),this.emit(r,t.range.fromB),this.builder.flushBuffer(),this.cache.clear(),this.builder.addComposition(t,n),this.text.skip(t.range.toB-t.range.fromB),this.forward(t.range.fromA,l.toA),this.emit(t.range.toB,l.toB)):(this.forward(l.fromA,l.toA),this.emit(r,l.toB)),r=l.toB,s=l.toA}return this.builder.curLine&&this.builder.endLine(),this.builder.root}preserve(e,t,n){let s=Qm(this.old),r=this.openMarks;this.old.advance(e,n?1:-1,{skip:(o,l,a)=>{if(o.isWidget())if(this.openWidget)this.builder.continueWidget(a-l);else{let h=a>0||l<o.length?sn.of(o.widget,this.view,a-l,o.flags&496,this.cache.maybeReuse(o)):this.cache.reuse(o);h.flags&256?(h.flags&=-2,this.builder.addBlockWidget(h)):(this.builder.ensureLine(null),this.builder.addInlineWidget(h,s,r),r=s.length)}else if(o.isText())this.builder.ensureLine(null),!l&&a==o.length&&!this.cache.reused.has(o)?this.builder.addText(o.text,s,r,this.cache.reuse(o)):(this.cache.add(o),this.builder.addText(o.text.slice(l,a),s,r)),r=s.length;else if(o.isLine())o.flags&=-2,this.cache.reused.set(o,1),this.builder.addLine(o);else if(o instanceof Cs)this.cache.add(o);else if(o instanceof Ae)this.builder.ensureLine(null),this.builder.addMark(o,s,r),this.cache.reused.set(o,1),r=s.length;else return!1;this.openWidget=!1},enter:o=>{o.isLine()?this.builder.addLineStart(o.attrs,this.cache.maybeReuse(o)):(this.cache.add(o),o instanceof Ae&&s.unshift(o.mark)),this.openWidget=!1},leave:o=>{o.isLine()?s.length&&(s.length=r=0):o instanceof Ae&&(s.shift(),r=Math.min(r,s.length))},break:()=>{this.builder.addBreak(),this.openWidget=!1}}),this.text.skip(e)}emit(e,t){let n=null,s=this.builder,r=-1,o=F.spans(this.decorations,e,t,{point:(l,a,h,c,u,f)=>{if(h instanceof nn){if(this.disallowBlockEffectsFor[f]){if(h.block)throw new RangeError("Block decorations may not be specified via plugins");if(a>this.view.state.doc.lineAt(l).to)throw new RangeError("Decorations that replace line breaks may not be specified via plugins")}if(r=c.length,u>c.length)s.continueWidget(a-l);else{let d=h.widget||(h.block?Rn.block:Rn.inline),p=Jm(h),m=this.cache.findWidget(d,a-l,p)||sn.of(d,this.view,a-l,p);h.block?(h.startSide>0&&s.addLineStartIfNotCovered(n),s.addBlockWidget(m)):(s.ensureLine(n),s.addInlineWidget(m,c,u))}n=null}else n=Xm(n,h);a>l&&this.text.skip(a-l)},span:(l,a,h,c)=>{for(let u=l;u<a;){let f=this.text.next(Math.min(512,a-u));f==null?(s.addLineStartIfNotCovered(n),s.addBreak(),u++):(s.ensureLine(n),s.addText(f,h,u==l?c:h.length),u+=f.length),n=null}r=h.length}});r>-1&&(this.openWidget=o>r),this.openWidget||s.addLineStartIfNotCovered(n),this.openMarks=o}forward(e,t,n=1){t-e<=10?this.old.advance(t-e,n,this.reuseWalker):(this.old.advance(5,-1,this.reuseWalker),this.old.advance(t-e-10,-1),this.old.advance(5,n,this.reuseWalker))}getCompositionContext(e){let t=[],n=null;for(let s=e.parentNode;;s=s.parentNode){let r=Q.get(s);if(s==this.view.contentDOM)break;r instanceof Ae?t.push(r):r!=null&&r.isLine()?n=r:r instanceof yt||(s.nodeName=="DIV"&&!n?n=new On(s,Eu):n||t.push(Ae.of(new Ai({tagName:s.nodeName.toLowerCase(),attributes:Sm(s)}),s)))}return n?{line:n,marks:t}:null}}function Va(i,e){let t=n=>{for(let s of n.children)if((e?s.isText():s.length)||t(s))return!0;return!1};return t(i)}function Jm(i){let e=i.isReplace?(i.startSide<0?64:0)|(i.endSide>0?128:0):i.startSide>0?32:16;return i.block&&(e|=256),e}const Eu={class:"cm-line"};function Xm(i,e){let t=e.spec.attributes,n=e.spec.class;return!t&&!n||(i||(i={class:"cm-line"}),t&&Ll(t,i),n&&(i.class+=" "+n)),i}function Qm(i){let e=[];for(let t=i.parents.length;t>1;t--){let n=t==i.parents.length?i.tile:i.parents[t].tile;n instanceof Ae&&e.push(n.mark)}return e}function Dr(i){let e=Q.get(i);return e&&e.setDOM(i.cloneNode()),i}class Rn extends Ct{constructor(e){super(),this.tag=e}eq(e){return e.tag==this.tag}toDOM(){return document.createElement(this.tag)}updateDOM(e){return e.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}}Rn.inline=new Rn("span");Rn.block=new Rn("div");const Or=new class extends Ct{toDOM(){return document.createElement("br")}get isHidden(){return!0}get editable(){return!0}};class $a{constructor(e){this.view=e,this.decorations=[],this.blockWrappers=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.editContextFormatting=L.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.updateDeco(),this.tile=new sr(e,e.contentDOM),this.updateInner([new Ie(0,0,0,e.state.doc.length)],null)}update(e){var t;let n=e.changedRanges;this.minWidth>0&&n.length&&(n.every(({fromA:c,toA:u})=>u<this.minWidthFrom||c>this.minWidthTo)?(this.minWidthFrom=e.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=e.changes.mapPos(this.minWidthTo,1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(e);let s=-1;this.view.inputState.composing>=0&&!this.view.observer.editContext&&(!((t=this.domChanged)===null||t===void 0)&&t.newSel?s=this.domChanged.newSel.head:!lg(e.changes,this.hasComposition)&&!e.selectionSet&&(s=e.state.selection.main.head));let r=s>-1?eg(this.view,e.changes,s):null;if(this.domChanged=null,this.hasComposition){let{from:c,to:u}=this.hasComposition;n=new Ie(c,u,e.changes.mapPos(c,-1),e.changes.mapPos(u,1)).addToSet(n.slice())}this.hasComposition=r?{from:r.range.fromB,to:r.range.toB}:null,(M.ie||M.chrome)&&!r&&e&&e.state.doc.lines!=e.startState.doc.lines&&(this.forceSelection=!0);let o=this.decorations,l=this.blockWrappers;this.updateDeco();let a=ig(o,this.decorations,e.changes);a.length&&(n=Ie.extendWithRanges(n,a));let h=rg(l,this.blockWrappers,e.changes);return h.length&&(n=Ie.extendWithRanges(n,h)),r&&!n.some(c=>c.fromA<=r.range.fromA&&c.toA>=r.range.toA)&&(n=r.range.addToSet(n.slice())),this.tile.flags&2&&n.length==0?!1:(this.updateInner(n,r),e.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(e,t){this.view.viewState.mustMeasureContent=!0;let{observer:n}=this.view;n.ignore(()=>{if(t||e.length){let o=this.tile,l=new Ym(this.view,o,this.blockWrappers,this.decorations,this.dynamicDecorationMap);t&&Q.get(t.text)&&l.cache.reused.set(Q.get(t.text),2),this.tile=l.run(e,t),Io(o,l.cache.reused)}this.tile.dom.style.height=this.view.viewState.contentHeight/this.view.scaleY+"px",this.tile.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let r=M.chrome||M.ios?{node:n.selectionRange.focusNode,written:!1}:void 0;this.tile.sync(r),r&&(r.written||n.selectionRange.focusNode!=r.node||!this.tile.dom.contains(r.node))&&(this.forceSelection=!0),this.tile.dom.style.height=""});let s=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let r of this.tile.children)r.isWidget()&&r.widget instanceof Rr&&s.push(r.dom);n.updateGaps(s)}updateEditContextFormatting(e){this.editContextFormatting=this.editContextFormatting.map(e.changes);for(let t of e.transactions)for(let n of t.effects)n.is(ku)&&(this.editContextFormatting=n.value)}updateSelection(e=!1,t=!1){(e||!this.view.observer.selectionRange.focusNode)&&this.view.observer.readSelectionRange();let{dom:n}=this.tile,s=this.view.root.activeElement,r=s==n,o=!r&&!(this.view.state.facet(bt)||n.tabIndex>-1)&&ii(n,this.view.observer.selectionRange)&&!(s&&n.contains(s));if(!(r||t||o))return;let l=this.forceSelection;this.forceSelection=!1;let a=this.view.state.selection.main,h,c;if(a.empty?c=h=this.inlineDOMNearPos(a.anchor,a.assoc||1):(c=this.inlineDOMNearPos(a.head,a.head==a.from?1:-1),h=this.inlineDOMNearPos(a.anchor,a.anchor==a.from?1:-1)),M.gecko&&a.empty&&!this.hasComposition&&Zm(h)){let f=document.createTextNode("");this.view.observer.ignore(()=>h.node.insertBefore(f,h.node.childNodes[h.offset]||null)),h=c=new $e(f,0),l=!0}let u=this.view.observer.selectionRange;(l||!u.focusNode||(!si(h.node,h.offset,u.anchorNode,u.anchorOffset)||!si(c.node,c.offset,u.focusNode,u.focusOffset))&&!this.suppressWidgetCursorChange(u,a))&&(this.view.observer.ignore(()=>{M.android&&M.chrome&&n.contains(u.focusNode)&&og(u.focusNode,n)&&(n.blur(),n.focus({preventScroll:!0}));let f=fi(this.view.root);if(f)if(a.empty){if(M.gecko){let d=tg(h.node,h.offset);if(d&&d!=3){let p=(d==1?ou:lu)(h.node,h.offset);p&&(h=new $e(p.node,p.offset))}}f.collapse(h.node,h.offset),a.bidiLevel!=null&&f.caretBidiLevel!==void 0&&(f.caretBidiLevel=a.bidiLevel)}else if(f.extend){f.collapse(h.node,h.offset);try{f.extend(c.node,c.offset)}catch{}}else{let d=document.createRange();a.anchor>a.head&&([h,c]=[c,h]),d.setEnd(c.node,c.offset),d.setStart(h.node,h.offset),f.removeAllRanges(),f.addRange(d)}o&&this.view.root.activeElement==n&&(n.blur(),s&&s.focus())}),this.view.observer.setSelectionRange(h,c)),this.impreciseAnchor=h.precise?null:new $e(u.anchorNode,u.anchorOffset),this.impreciseHead=c.precise?null:new $e(u.focusNode,u.focusOffset)}suppressWidgetCursorChange(e,t){return this.hasComposition&&t.empty&&si(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)&&this.posFromDOM(e.focusNode,e.focusOffset)==t.head}enforceCursorAssoc(){if(this.hasComposition)return;let{view:e}=this,t=e.state.selection.main,n=fi(e.root),{anchorNode:s,anchorOffset:r}=e.observer.selectionRange;if(!n||!t.empty||!t.assoc||!n.modify)return;let o=this.lineAt(t.head,t.assoc);if(!o)return;let l=o.posAtStart;if(t.head==l||t.head==l+o.length)return;let a=this.coordsAt(t.head,-1),h=this.coordsAt(t.head,1);if(!a||!h||a.bottom>h.top)return;let c=this.domAtPos(t.head+t.assoc,t.assoc);n.collapse(c.node,c.offset),n.modify("move",t.assoc<0?"forward":"backward","lineboundary"),e.observer.readSelectionRange();let u=e.observer.selectionRange;e.docView.posFromDOM(u.anchorNode,u.anchorOffset)!=t.from&&n.collapse(s,r)}posFromDOM(e,t){let n=this.tile.nearest(e);if(!n)return this.tile.dom.compareDocumentPosition(e)&2?0:this.view.state.doc.length;let s=n.posAtStart;if(n.isComposite()){let r;if(e==n.dom)r=n.dom.childNodes[t];else{let o=xt(e)==0?0:t==0?-1:1;for(;;){let l=e.parentNode;if(l==n.dom)break;o==0&&l.firstChild!=l.lastChild&&(e==l.firstChild?o=-1:o=1),e=l}o<0?r=e:r=e.nextSibling}if(r==n.dom.firstChild)return s;for(;r&&!Q.get(r);)r=r.nextSibling;if(!r)return s+n.length;for(let o=0,l=s;;o++){let a=n.children[o];if(a.dom==r)return l;l+=a.length+a.breakAfter}}else return n.isText()?e==n.dom?s+t:s+(t?n.length:0):s}domAtPos(e,t){let{tile:n,offset:s}=this.tile.resolveBlock(e,t);return n.isWidget()?n.domPosFor(s,t):n.domIn(s,t)}inlineDOMNearPos(e,t){let n,s=-1,r=!1,o,l=-1,a=!1;return this.tile.blockTiles((h,c)=>{if(h.isWidget()){if(h.flags&32&&c>=e)return!0;h.flags&16&&(r=!0)}else{let u=c+h.length;if(c<=e&&(n=h,s=e-c,r=u<e),u>=e&&!o&&(o=h,l=e-c,a=c>e),c>e&&o)return!0}}),!n&&!o?this.domAtPos(e,t):(r&&o?n=null:a&&n&&(o=null),n&&t<0||!o?n.domIn(s,t):o.domIn(l,t))}coordsAt(e,t,n){let{tile:s,offset:r}=this.tile.resolveBlock(e,t);return s.isWidget()?s.widget instanceof Rr?null:s.coordsInWidget(r,t,!0):s.coordsIn(r,t,n)}lineAt(e,t){let{tile:n}=this.tile.resolveBlock(e,t);return n.isLine()?n:null}coordsForChar(e){let{tile:t,offset:n}=this.tile.resolveBlock(e,1);if(!t.isLine())return null;function s(r,o){if(r.isComposite())for(let l of r.children){if(l.length>=o){let a=s(l,o);if(a)return a}if(o-=l.length,o<0)break}else if(r.isText()&&o<r.length){let l=ae(r.text,o);if(l==o)return null;let a=di(r.dom,o,l).getClientRects();for(let h=0;h<a.length;h++){let c=a[h];if(h==a.length-1||c.top<c.bottom&&c.left<c.right)return c}}return null}return s(t,n)}measureVisibleLineHeights(e){let t=[],{from:n,to:s}=e,r=this.view.contentDOM.clientWidth,o=r>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+1,l=-1,a=this.view.textDirection==j.LTR,h=0,c=(u,f,d)=>{for(let p=0;p<u.children.length&&!(f>s);p++){let m=u.children[p],g=f+m.length,b=m.dom.getBoundingClientRect(),{height:x}=b;if(d&&!p&&(h+=b.top-d.top),m instanceof yt)g>n&&c(m,f,b);else if(f>=n&&(h>0&&t.push(-h),t.push(x+h),h=0,o)){let y=m.dom.lastChild,v=y?hs(y):[];if(v.length){let w=v[v.length-1],S=a?w.right-b.left:b.right-w.left;S>l&&(l=S,this.minWidth=r,this.minWidthFrom=f,this.minWidthTo=g)}}d&&p==u.children.length-1&&(h+=d.bottom-b.bottom),f=g+m.breakAfter}};return c(this.tile,0,null),t}textDirectionAt(e){let{tile:t}=this.tile.resolveBlock(e,1);return getComputedStyle(t.dom).direction=="rtl"?j.RTL:j.LTR}measureTextSize(){let e=this.tile.blockTiles(o=>{if(o.isLine()&&o.children.length&&o.length<=20){let l=0,a;for(let h of o.children){if(!h.isText()||/[^ -~]/.test(h.text))return;let c=hs(h.dom);if(c.length!=1)return;l+=c[0].width,a=c[0].height}if(l)return{lineHeight:o.dom.getBoundingClientRect().height,charWidth:l/o.length,textHeight:a}}});if(e)return e;let t=document.createElement("div"),n,s,r;return t.className="cm-line",t.style.width="99999px",t.style.position="absolute",t.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.tile.dom.appendChild(t);let o=hs(t.firstChild)[0];n=t.getBoundingClientRect().height,s=o&&o.width?o.width/27:7,r=o&&o.height?o.height:n,t.remove()}),{lineHeight:n,charWidth:s,textHeight:r}}computeBlockGapDeco(){let e=[],t=this.view.viewState;for(let n=0,s=0;;s++){let r=s==t.viewports.length?null:t.viewports[s],o=r?r.from-1:this.view.state.doc.length;if(o>n){let l=(t.lineBlockAt(o).bottom-t.lineBlockAt(n).top)/this.view.scaleY;e.push(L.replace({widget:new Rr(l),block:!0,inclusive:!0,isBlockGap:!0}).range(n,o))}if(!r)break;n=r.to+1}return L.set(e)}updateDeco(){let e=1,t=this.view.state.facet(nr).map(r=>(this.dynamicDecorationMap[e++]=typeof r=="function")?r(this.view):r),n=!1,s=this.view.state.facet(Nl).map((r,o)=>{let l=typeof r=="function";return l&&(n=!0),l?r(this.view):r});for(s.length&&(this.dynamicDecorationMap[e++]=n,t.push(F.join(s))),this.decorations=[this.editContextFormatting,...t,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];e<this.decorations.length;)this.dynamicDecorationMap[e++]=!1;this.blockWrappers=this.view.state.facet(Su).map(r=>typeof r=="function"?r(this.view):r)}scrollIntoView(e){if(e.isSnapshot){let h=this.view.viewState.lineBlockAt(e.range.head);this.view.scrollDOM.scrollTop=h.top-e.yMargin,this.view.scrollDOM.scrollLeft=e.xMargin;return}for(let h of this.view.state.facet(xu))try{if(h(this.view,e.range,e))return!0}catch(c){Me(this.view.state,c,"scroll handler")}let{range:t}=e,n=this.coordsAt(t.head,t.assoc||(t.head>t.anchor?-1:1)),s;if(!n)return;!t.empty&&(s=this.coordsAt(t.anchor,t.anchor>t.head?-1:1))&&(n={left:Math.min(n.left,s.left),top:Math.min(n.top,s.top),right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)});let r=Pl(this.view),o={left:n.left-r.left,top:n.top-r.top,right:n.right+r.right,bottom:n.bottom+r.bottom},{offsetWidth:l,offsetHeight:a}=this.view.scrollDOM;if(Mm(this.view.scrollDOM,o,t.head<t.anchor?-1:1,e.x,e.y,Math.max(Math.min(e.xMargin,l),-l),Math.max(Math.min(e.yMargin,a),-a),this.view.textDirection==j.LTR),window.visualViewport&&window.innerHeight-window.visualViewport.height>1&&(n.top>window.visualViewport.offsetTop+window.visualViewport.height||n.bottom<window.visualViewport.offsetTop)){let h=this.view.docView.lineAt(t.head,1);if(h){let c=nu(h.dom);h.dom.scrollIntoView({block:"nearest"}),iu(c,!1)}}}lineHasWidget(e){let t=n=>n.isWidget()||n.children.some(t);return t(this.tile.resolveBlock(e,1).tile)}destroy(){Io(this.tile)}}function Io(i,e){let t=e==null?void 0:e.get(i);if(t!=1){t==null&&i.destroy();for(let n of i.children)Io(n,e)}}function Zm(i){return he(i.node)&&i.node.firstChild&&(i.offset==0||i.node.childNodes[i.offset-1].contentEditable=="false")&&(i.offset==i.node.childNodes.length||i.node.childNodes[i.offset].contentEditable=="false")}function Tu(i,e){let t=i.observer.selectionRange;if(!t.focusNode)return null;let n=ou(t.focusNode,t.focusOffset),s=lu(t.focusNode,t.focusOffset),r=n||s;if(s&&n&&s.node!=n.node){let l=Q.get(s.node);if(!l||l.isText()&&l.text!=s.node.nodeValue)r=s;else if(i.docView.lastCompositionAfterCursor){let a=Q.get(n.node);!a||a.isText()&&a.text!=n.node.nodeValue||(r=s)}}if(i.docView.lastCompositionAfterCursor=r!=n,!r)return null;let o=e-r.offset;return{from:o,to:o+r.node.nodeValue.length,node:r.node}}function eg(i,e,t){let n=Tu(i,t);if(!n)return null;let{node:s,from:r,to:o}=n,l=s.nodeValue;if(/[\n\r]/.test(l)||i.state.doc.sliceString(n.from,n.to)!=l)return null;let a=e.invertedDesc;return{range:new Ie(a.mapPos(r),a.mapPos(o),r,o),text:s}}function tg(i,e){return he(i)?(e&&i.childNodes[e-1].contentEditable=="false"?1:0)|(e<i.childNodes.length&&i.childNodes[e].contentEditable=="false"?2:0):0}let ng=class{constructor(){this.changes=[]}compareRange(e,t){yn(e,t,this.changes)}comparePoint(e,t){yn(e,t,this.changes)}boundChange(e){yn(e,e,this.changes)}};function ig(i,e,t){let n=new ng;return F.compare(i,e,t,n),n.changes}class sg{constructor(){this.changes=[]}compareRange(e,t){yn(e,t,this.changes)}comparePoint(){}boundChange(e){yn(e,e,this.changes)}}function rg(i,e,t){let n=new sg;return F.compare(i,e,t,n),n.changes}function og(i,e){for(let t=i;t&&t!=e;t=t.assignedSlot||t.parentNode)if(he(t)&&t.contentEditable=="false")return!0;return!1}function lg(i,e){let t=!1;return e&&i.iterChangedRanges((n,s)=>{n<e.to&&s>e.from&&(t=!0)}),t}class Rr extends Ct{constructor(e){super(),this.height=e}toDOM(){let e=document.createElement("div");return e.className="cm-gap",this.updateDOM(e),e}eq(e){return e.height==this.height}updateDOM(e){return e.style.height=this.height+"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}}function ag(i,e,t=1){let n=i.charCategorizer(e),s=i.doc.lineAt(e),r=e-s.from;if(s.length==0)return _.cursor(e);r==0?t=1:r==s.length&&(t=-1);let o=r,l=r;t<0?o=ae(s.text,r,!1):l=ae(s.text,r);let a=n(s.text.slice(o,l));for(;o>0;){let h=ae(s.text,o,!1);if(n(s.text.slice(h,o))!=a)break;o=h}for(;l<s.length;){let h=ae(s.text,l);if(n(s.text.slice(l,h))!=a)break;l=h}return _.undirectionalRange(o+s.from,l+s.from)}function hg(i,e,t,n,s){let r=Math.round((n-e.left)*i.defaultCharacterWidth);if(i.lineWrapping&&t.height>i.defaultLineHeight*1.5){let l=i.viewState.heightOracle.textHeight,a=Math.floor((s-t.top-(i.defaultLineHeight-l)*.5)/l);r+=a*i.viewState.heightOracle.lineLength}let o=i.state.sliceDoc(t.from,t.to);return t.from+_o(o,r,i.state.tabSize)}function No(i,e,t){let n=i.lineBlockAt(e);if(Array.isArray(n.type)){let s;for(let r of n.type){if(r.from>e)break;if(!(r.to<e)){if(r.from<e&&r.to>e)return r;(!s||r.type==me.Text&&(s.type!=r.type||(t<0?r.from<e:r.to>e)))&&(s=r)}}return s||n}return n}function cg(i,e,t,n){let s=No(i,e.head,e.assoc||-1),r=!n||s.type!=me.Text||!(i.lineWrapping||s.widgetLineBreaks)?null:i.coordsAtPos(e.assoc<0&&e.head>s.from?e.head-1:e.head);if(r){let o=i.dom.getBoundingClientRect(),l=i.textDirectionAt(s.from),a=i.posAndSideAtCoords({x:t==(l==j.LTR)?o.right-1:o.left+1,y:(r.top+r.bottom)/2});if(a)return _.cursor(a.pos,a.assoc)}return _.cursor(t?s.to:s.from,t?1:-1)}function qa(i,e,t,n){let s=i.state.doc.lineAt(e.head),r=i.bidiSpans(s),o=i.textDirectionAt(s.from);for(let l=e,a=null;;){let h=Wm(s,r,o,l,t),c=fu;if(!h){if(s.number==(t?i.state.doc.lines:1))return l;c=`
`,s=i.state.doc.line(s.number+(t?1:-1)),r=i.bidiSpans(s),h=t?_.cursor(s.from,-1):_.cursor(s.to,1)}if(a){if(!a(c))return l}else{if(!n)return h;a=n(c)}l=h}}function ug(i,e,t){let n=i.state.charCategorizer(e),s=n(t);return r=>{let o=n(r);return s==J.Space&&(s=o),s==o}}function fg(i,e,t,n){let s=e.head,r=t?1:-1;if(s==(t?i.state.doc.length:0))return _.cursor(s,e.assoc);let o=e.goalColumn,l,a=i.contentDOM.getBoundingClientRect(),h=i.coordsAtPos(s,e.assoc||((e.empty?t:e.head==e.from)?1:-1)),c=i.documentTop;if(h)o==null&&(o=h.left-a.left),l=r<0?h.top:h.bottom;else{let p=i.viewState.lineBlockAt(s);o==null&&(o=Math.min(a.right-a.left,i.defaultCharacterWidth*(s-p.from))),l=(r<0?p.top:p.bottom)+c}let u=a.left+o,f=i.viewState.heightOracle.textHeight>>1,d=n??f;for(let p=0;;p+=f){let m=l+(d+p)*r,g=Po(i,{x:u,y:m},!1,r);if(t?m>a.bottom:m<a.top)return _.cursor(g.pos,g.assoc);let b=i.coordsAtPos(g.pos,g.assoc),x=b?(b.top+b.bottom)/2:0;if(!b||(t?x>l:x<l))return _.cursor(g.pos,g.assoc,void 0,o)}}function ri(i,e,t){for(;;){let n=0;for(let s of i)s.between(e-1,e+1,(r,o,l)=>{if(e>r&&e<o){let a=n||t||(e-r<o-e?-1:1);e=a<0?r:o,n=a}});if(!n)return e}}function Lu(i,e){let t=null;for(let n=0;n<e.ranges.length;n++){let s=e.ranges[n],r=null;if(s.empty){let o=ri(i,s.from,0);o!=s.from&&(r=_.cursor(o,-1))}else{let o=ri(i,s.from,-1),l=ri(i,s.to,1);(o!=s.from||l!=s.to)&&(s.undirectional?r=_.undirectionalRange(s.from,s.to):r=_.range(s.from==s.anchor?o:l,s.from==s.head?o:l))}r&&(t||(t=e.ranges.slice()),t[n]=r)}return t?_.create(t,e.mainIndex):e}function Br(i,e,t){let n=ri(i.state.facet(Ei).map(s=>s(i)),t.from,e.head>t.from?-1:1);return n==t.from?t:_.cursor(n,n<t.from?1:-1)}class rt{constructor(e,t){this.pos=e,this.assoc=t}}function Po(i,e,t,n){let s=i.contentDOM.getBoundingClientRect(),r=s.top+i.viewState.paddingTop,{x:o,y:l}=e,a=l-r,h;for(;;){if(a<0)return new rt(0,1);if(a>i.viewState.docHeight)return new rt(i.state.doc.length,-1);if(h=i.elementAtHeight(a),n==null)break;if(h.type==me.Text){if(n<0?h.to<i.viewport.from:h.from>i.viewport.to)break;let f=i.docView.coordsAt(n<0?h.from:h.to,n>0?-1:1);if(f&&(n<0?f.top<=a+r:f.bottom>=a+r))break}let u=i.viewState.heightOracle.textHeight/2;a=n>0?h.bottom+u:h.top-u}if(i.viewport.from>=h.to||i.viewport.to<=h.from){if(t)return null;if(h.type==me.Text){let u=hg(i,s,h,o,l);return new rt(u,u==h.from?1:-1)}}if(h.type!=me.Text)return a<(h.top+h.bottom)/2?new rt(h.from,1):new rt(h.to,-1);let c=i.docView.lineAt(h.from,2);return(!c||c.length!=h.length)&&(c=i.docView.lineAt(h.from,-2)),new dg(i,o,l,i.textDirectionAt(h.from)).scanTile(c,h.from)}class dg{constructor(e,t,n,s){this.view=e,this.x=t,this.y=n,this.baseDir=s,this.line=null,this.spans=null}bidiSpansAt(e){return(!this.line||this.line.from>e||this.line.to<e)&&(this.line=this.view.state.doc.lineAt(e),this.spans=this.view.bidiSpans(this.line)),this}baseDirAt(e,t){let{line:n,spans:s}=this.bidiSpansAt(e);return s[ot.find(s,e-n.from,-1,t)].level==this.baseDir}dirAt(e,t){let{line:n,spans:s}=this.bidiSpansAt(e);return s[ot.find(s,e-n.from,-1,t)].dir}bidiIn(e,t){let{spans:n,line:s}=this.bidiSpansAt(e);return n.length>1||n.length&&(n[0].level!=this.baseDir||n[0].to+s.from<t)}scan(e,t,n=!1){let s=0,r=e.length-1,o=new Set,l=this.bidiIn(e[0],e[r]),a,h,c=-1,u=1e9,f;e:for(;s<r;){let p=r-s,m=s+r>>1;t:if(o.has(m)){for(let x=1;x<p;x++){let y=m+x;if(y>=r&&(y-=p),!o.has(y)){m=y;break t}}break e}o.add(m);let g=t(m),b=0;if(g)for(let x=0;x<g.length;x++){let y=g[x];if(!(y.width==0&&g.length>1))if(y.bottom<this.y)(!a||a.bottom<y.bottom)&&(a=y),b=1;else if(y.top>this.y)(!h||h.top>y.top)&&(h=y),b=-1;else{let v=y.left>this.x?this.x-y.left:y.right<this.x?this.x-y.right:0,w=Math.abs(v);w<u&&(c=m,u=w,f=y),v&&(b=v<0==(this.baseDir==j.LTR)?-1:1)}}b==-1&&(!l||this.baseDirAt(e[m],1))?r=m:b==1&&(!l||this.baseDirAt(e[m+1],-1))&&(s=m+1)}if(!f){if(!h&&!a)return{i:0,after:!1};let p=a&&(!h||this.y-a.bottom<h.top-this.y)?a:h;return this.y=(p.top+p.bottom)/2,this.scan(e,t,!0)}if(u&&!n){let{top:p,bottom:m}=f;if(a&&a.bottom>(p+p+m)/3)return this.y=a.bottom-1,this.scan(e,t,!0);if(h&&h.top<(p+m+m)/3)return this.y=h.top+1,this.scan(e,t,!0)}let d=(l?this.dirAt(e[c],1):this.baseDir)==j.LTR;return{i:c,after:this.x>(f.left+f.right)/2==d}}scanText(e,t){let n=[];for(let r=0;r<e.length;r=ae(e.text,r))n.push(t+r);n.push(t+e.length);let s=this.scan(n,r=>{let o=n[r]-t,l=n[r+1]-t;return di(e.dom,o,l).getClientRects()});return s.after?new rt(n[s.i+1],-1):new rt(n[s.i],1)}scanTile(e,t){if(!e.length)return new rt(t,1);if(e.children.length==1){let l=e.children[0];if(l.isText())return this.scanText(l,t);if(l.isComposite())return this.scanTile(l,t)}let n=[t];for(let l=0,a=t;l<e.children.length;l++)n.push(a+=e.children[l].length);let s=this.scan(n,l=>{let a=e.children[l];return a.flags&48?null:(he(a.dom)?a.dom:di(a.dom,0,a.length)).getClientRects()}),r=e.children[s.i],o=n[s.i];return r.isText()?this.scanText(r,o):r.isComposite()?this.scanTile(r,o):s.after?new rt(n[s.i+1],-1):new rt(o,1)}}const un="￿";class pg{constructor(e,t){this.points=e,this.view=t,this.text="",this.lineSeparator=t.state.facet($.lineSeparator)}append(e){this.text+=e}lineBreak(){this.text+=un}readRange(e,t){if(!e)return this;let n=e.parentNode;for(let s=e;;){this.findPointBefore(n,s);let r=this.text.length;this.readNode(s);let o=Q.get(s),l=s.nextSibling;if(l==t){o!=null&&o.breakAfter&&!l&&n!=this.view.contentDOM&&this.lineBreak();break}let a=Q.get(l);(o&&a?o.breakAfter:(o?o.breakAfter:ks(s))||ks(l)&&(s.nodeName!="BR"||o!=null&&o.isWidget())&&this.text.length>r)&&!gg(l,t)&&this.lineBreak(),s=l}return this.findPointBefore(n,t),this}readTextNode(e){let t=e.nodeValue;for(let n of this.points)n.node==e&&(n.pos=this.text.length+Math.min(n.offset,t.length));for(let n=0,s=this.lineSeparator?null:/\r\n?|\n/g;;){let r=-1,o=1,l;if(this.lineSeparator?(r=t.indexOf(this.lineSeparator,n),o=this.lineSeparator.length):(l=s.exec(t))&&(r=l.index,o=l[0].length),this.append(t.slice(n,r<0?t.length:r)),r<0)break;if(this.lineBreak(),o>1)for(let a of this.points)a.node==e&&a.pos>this.text.length&&(a.pos-=o-1);n=r+o}}readNode(e){let t=Q.get(e),n=t&&t.overrideDOMText;if(n!=null){this.findPointInside(e,n.length);for(let s=n.iter();!s.next().done;)s.lineBreak?this.lineBreak():this.append(s.value)}else Ln(e)?this.readTextNode(e):e.nodeName=="BR"?e.nextSibling&&this.lineBreak():he(e)&&this.readRange(e.firstChild,null)}findPointBefore(e,t){for(let n of this.points)n.node==e&&e.childNodes[n.offset]==t&&(n.pos=this.text.length)}findPointInside(e,t){for(let n of this.points)(Ln(e)?n.node==e:e.contains(n.node))&&(n.pos=this.text.length+(mg(e,n.node,n.offset)?t:0))}}function mg(i,e,t){for(;;){if(!e||t<xt(e))return!1;if(e==i)return!0;t=Wt(e)+1,e=e.parentNode}}function gg(i,e){let t;for(;!(i==e||!i);i=i.nextSibling){let n=Q.get(i);if(!(n!=null&&n.isWidget()))return!1;n&&(t||(t=[])).push(n)}if(t)for(let n of t){let s=n.overrideDOMText;if(s!=null&&s.length)return!1}return!0}class za{constructor(e,t){this.node=e,this.offset=t,this.pos=-1}}class bg{constructor(e,t,n,s){this.typeOver=s,this.bounds=null,this.text="",this.domChanged=t>-1;let{impreciseHead:r,impreciseAnchor:o}=e.docView,l=e.state.selection;if(e.state.readOnly&&t>-1)this.newSel=null;else if(t>-1&&(this.bounds=Du(e.docView.tile,t,n,0))){let a=r||o?[]:yg(e),h=new pg(a,e);h.readRange(this.bounds.startDOM,this.bounds.endDOM),this.text=h.text,this.newSel=vg(a,this.bounds.from)}else{let a=e.observer.selectionRange,h=r&&r.node==a.focusNode&&r.offset==a.focusOffset||!Lo(e.contentDOM,a.focusNode)?l.main.head:e.docView.posFromDOM(a.focusNode,a.focusOffset),c=o&&o.node==a.anchorNode&&o.offset==a.anchorOffset||!Lo(e.contentDOM,a.anchorNode)?l.main.anchor:e.docView.posFromDOM(a.anchorNode,a.anchorOffset),u=e.viewport;if((M.ios||M.chrome)&&h!=c&&Math.min(h,c)<=l.main.from&&Math.max(h,c)>=l.main.to&&(u.from>0||u.to<e.state.doc.length)){let f=Math.min(h,c),d=Math.max(h,c),p=u.from-f,m=u.to-d;(p==0||p==1||f==0)&&(m==0||m==-1||d==e.state.doc.length)&&(h=0,c=e.state.doc.length)}if(e.inputState.composing>-1&&l.ranges.length>1)this.newSel=l.replaceRange(_.range(c,h));else if(e.lineWrapping&&c==h&&!(l.main.empty&&l.main.head==h)&&e.inputState.lastTouchTime>Date.now()-100){let f=e.coordsAtPos(h,-1),d=0;f&&(d=e.inputState.lastTouchY<=f.bottom?-1:1),this.newSel=_.create([_.cursor(h,d)])}else this.newSel=_.single(c,h)}}}function Du(i,e,t,n){if(i.isComposite()){let s=-1,r=-1,o=-1,l=-1;for(let a=0,h=n,c=n;a<i.children.length;a++){let u=i.children[a],f=h+u.length;if(h<e&&f>t)return Du(u,e,t,h);if(f>=e&&s==-1&&(s=a,r=h),h>t&&u.dom.parentNode==i.dom){o=a,l=c;break}c=f,h=f+u.breakAfter}return{from:r,to:l<0?n+i.length:l,startDOM:(s?i.children[s-1].dom.nextSibling:null)||i.dom.firstChild,endDOM:o<i.children.length&&o>=0?i.children[o].dom:null}}else return i.isText()?{from:n,to:n+i.length,startDOM:i.dom,endDOM:i.dom.nextSibling}:null}function Ou(i,e){let t,{newSel:n}=e,{state:s}=i,r=s.selection.main,o=i.inputState.lastKeyTime>Date.now()-100?i.inputState.lastKeyCode:-1;if(e.bounds){let{from:l,to:a}=e.bounds,h=r.from,c=null;(o===8||M.android&&e.text.length<a-l)&&(h=r.to,c="end");let u=s.doc.sliceString(l,a,un),f,d;!r.empty&&r.from>=l&&r.to<=a&&(e.typeOver||u!=e.text)&&u.slice(0,r.from-l)==e.text.slice(0,r.from-l)&&u.slice(r.to-l)==e.text.slice(f=e.text.length-(u.length-(r.to-l)))?t={from:r.from,to:r.to,insert:q.of(e.text.slice(r.from-l,f).split(un))}:(d=Ru(u,e.text,h-l,c))&&(M.chrome&&o==13&&d.toB==d.from+2&&e.text.slice(d.from,d.toB)==un+un&&d.toB--,t={from:l+d.from,to:l+d.toA,insert:q.of(e.text.slice(d.from,d.toB).split(un))})}else n&&(!i.hasFocus&&s.facet(bt)||Wo(n,r))&&(n=null);if(!t&&!n)return!1;if((M.mac||M.android)&&t&&t.from==t.to&&t.from==r.head-1&&/^\. ?$/.test(t.insert.toString())&&i.contentDOM.getAttribute("autocorrect")=="off"?(n&&t.insert.length==2&&(n=_.single(n.main.anchor-1,n.main.head-1)),t={from:t.from,to:t.to,insert:q.of([t.insert.toString().replace("."," ")])}):s.doc.lineAt(r.from).to<r.to&&i.docView.lineHasWidget(r.to)&&i.inputState.insertingTextAt>Date.now()-50?t={from:r.from,to:r.to,insert:s.toText(i.inputState.insertingText)}:M.chrome&&t&&t.from==t.to&&t.from==r.head&&t.insert.toString()==`
 `&&i.lineWrapping&&(n&&(n=_.single(n.main.anchor-1,n.main.head-1)),t={from:r.from,to:r.to,insert:q.of([" "])}),t)return Wl(i,t,n,o);if(n&&!Wo(n,r)){let l=!1,a="select";return i.inputState.lastSelectionTime>Date.now()-50&&(i.inputState.lastSelectionOrigin=="select"&&(l=!0),a=i.inputState.lastSelectionOrigin,a=="select.pointer"&&(n=Lu(s.facet(Ei).map(h=>h(i)),n))),i.dispatch({selection:n,scrollIntoView:l,userEvent:a}),!0}else return!1}function Wl(i,e,t,n=-1){if(M.ios&&i.inputState.flushIOSKey(e))return!0;let s=i.state.selection.main;if(M.android&&(e.to==s.to&&(e.from==s.from||e.from==s.from-1&&i.state.sliceDoc(e.from,s.from)==" ")&&e.insert.length==1&&e.insert.lines==2&&vn(i.contentDOM,"Enter",13)||(e.from==s.from-1&&e.to==s.to&&e.insert.length==0||n==8&&e.insert.length<e.to-e.from&&e.to>s.head)&&vn(i.contentDOM,"Backspace",8)||e.from==s.from&&e.to==s.to+1&&e.insert.length==0&&vn(i.contentDOM,"Delete",46)))return!0;let r=e.insert.toString();i.inputState.composing>=0&&i.inputState.composing++;let o,l=()=>o||(o=wg(i,e,t));return i.state.facet(bu).some(a=>a(i,e.from,e.to,r,l))||i.dispatch(l()),!0}function wg(i,e,t){let n,s=i.state,r=s.selection.main,o=-1;if(e.from==e.to&&e.from<r.from||e.from>r.to){let a=e.from<r.from?-1:1,h=a<0?r.from:r.to,c=ri(s.facet(Ei).map(u=>u(i)),h,a);e.from==c&&(o=c)}if(o>-1)n={changes:e,selection:_.cursor(e.from+e.insert.length,-1)};else if(e.from>=r.from&&e.to<=r.to&&e.to-e.from>=(r.to-r.from)/3&&(!t||t.main.empty&&t.main.from==e.from+e.insert.length)&&i.inputState.composing<0){let a=r.from<e.from?s.sliceDoc(r.from,e.from):"",h=r.to>e.to?s.sliceDoc(e.to,r.to):"";n=s.replaceSelection(i.state.toText(a+e.insert.sliceString(0,void 0,i.state.lineBreak)+h))}else{let a=s.changes(e),h=t&&t.main.to<=a.newLength?t.main:void 0;if(s.selection.ranges.length>1&&(i.inputState.composing>=0||i.inputState.compositionPendingChange)&&e.to<=r.to+10&&e.to>=r.to-10){let c=i.state.sliceDoc(e.from,e.to),u,f=t&&Tu(i,t.main.head);if(f){let p=e.insert.length-(e.to-e.from);u={from:f.from,to:f.to-p}}else u=i.state.doc.lineAt(r.head);let d=r.to-e.to;n=s.changeByRange(p=>{if(p.from==r.from&&p.to==r.to)return{changes:a,range:h||p.map(a)};let m=p.to-d,g=m-c.length;if(i.state.sliceDoc(g,m)!=c||m>=u.from&&g<=u.to)return{range:p};let b=s.changes({from:g,to:m,insert:e.insert}),x=p.to-r.to;return{changes:b,range:h?_.range(Math.max(0,h.anchor+x),Math.max(0,h.head+x)):p.map(b)}})}else n={changes:a,selection:h&&s.selection.replaceRange(h)}}let l="input.type";return(i.composing||i.inputState.compositionPendingChange&&i.inputState.compositionEndedAt>Date.now()-50)&&(i.inputState.compositionPendingChange=!1,l+=".compose",i.inputState.compositionFirstChange&&(l+=".start",i.inputState.compositionFirstChange=!1)),s.update(n,{userEvent:l,scrollIntoView:!0})}function Ru(i,e,t,n){let s=Math.min(i.length,e.length),r=0;for(;r<s&&i.charCodeAt(r)==e.charCodeAt(r);)r++;if(r==s&&i.length==e.length)return null;let o=i.length,l=e.length;for(;o>0&&l>0&&i.charCodeAt(o-1)==e.charCodeAt(l-1);)o--,l--;if(n=="end"){let a=Math.max(0,r-Math.min(o,l));t-=o+a-r}if(o<r&&i.length<e.length){let a=t<=r&&t>=o?r-t:0;r-=a,l=r+(l-o),o=r}else if(l<r){let a=t<=r&&t>=l?r-t:0;r-=a,o=r+(o-l),l=r}return{from:r,toA:o,toB:l}}function yg(i){let e=[];if(i.root.activeElement!=i.contentDOM)return e;let{anchorNode:t,anchorOffset:n,focusNode:s,focusOffset:r}=i.observer.selectionRange;return t&&(e.push(new za(t,n)),(s!=t||r!=n)&&e.push(new za(s,r))),e}function vg(i,e){if(i.length==0)return null;let t=i[0].pos,n=i.length==2?i[1].pos:t;return t<0||n<0?null:t==n?_.create([_.cursor(n+e,-1)]):_.single(t+e,n+e)}function Wo(i,e){return e.head==i.main.head&&e.anchor==i.main.anchor}class xg{setSelectionOrigin(e){this.lastSelectionOrigin=e,this.lastSelectionTime=Date.now()}constructor(e){this.view=e,this.lastKeyCode=0,this.lastKeyTime=0,this.touchActive=!1,this.lastTouchTime=0,this.lastTouchX=0,this.lastTouchY=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=0,this.lastWheelEvent=0,this.pendingIOSKey=void 0,this.lastIOSMomentumScroll=0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.insertingText="",this.insertingTextAt=0,this.mouseSelection=null,this.draggedContent=null,this.handleEvent=this.handleEvent.bind(this),this.notifiedFocused=e.hasFocus,M.safari&&e.contentDOM.addEventListener("input",()=>null),M.gecko&&Pg(e.contentDOM.ownerDocument)}handleEvent(e){!Lg(this.view,e)||this.ignoreDuringComposition(e)||e.type=="keydown"&&this.keydown(e)||(this.view.updateState!=0?Promise.resolve().then(()=>this.runHandlers(e.type,e)):this.runHandlers(e.type,e))}runHandlers(e,t){let n=this.handlers[e];if(n){for(let s of n.observers)s(this.view,t);for(let s of n.handlers){if(t.defaultPrevented)break;if(s(this.view,t)){t.preventDefault();break}}}}ensureHandlers(e){let t=_g(e),n=this.handlers,s=this.view.contentDOM;for(let r in t)if(r!="scroll"){let o=!t[r].handlers.length,l=n[r];l&&o!=!l.handlers.length&&(s.removeEventListener(r,this.handleEvent),l=null),l||s.addEventListener(r,this.handleEvent,{passive:o})}for(let r in n)r!="scroll"&&!t[r]&&s.removeEventListener(r,this.handleEvent);this.handlers=t}keydown(e){if(this.lastKeyCode=e.keyCode,this.lastKeyTime=Date.now(),e.keyCode==9&&this.tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&e.keyCode!=27&&Iu.indexOf(e.keyCode)<0&&(this.tabFocusMode=-1),M.android&&M.chrome&&!e.synthetic&&(e.keyCode==13||e.keyCode==8))return this.view.observer.delayAndroidKey(e.key,e.keyCode),!0;if(M.ios&&!e.synthetic&&!e.altKey&&!e.metaKey&&(Bu.some(t=>t.keyCode==e.keyCode)&&!e.ctrlKey||Sg.indexOf(e.key)>-1&&e.ctrlKey)){let t={ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey,shiftKey:e.shiftKey};t.shiftKey&&M.ios&&!/^(off|none)$/.test(this.view.contentDOM.autocapitalize)&&kg(this.view.win)&&(t.shiftKey=!1);let n=this.pendingIOSKey={key:e.key,keyCode:e.keyCode,mods:t};return setTimeout(()=>{this.pendingIOSKey==n&&this.flushIOSKey()},50),!0}return e.keyCode!=229&&this.view.observer.forceFlush(),!1}flushIOSKey(e){let t=this.pendingIOSKey;return!t||this.view.observer.pendingRecords().length||t.key=="Enter"&&e&&e.from<e.to&&/^\S+$/.test(e.insert.toString())?!1:(this.pendingIOSKey=void 0,vn(this.view.contentDOM,t.key,t.keyCode,t.mods))}ignoreDuringComposition(e){return!/^key/.test(e.type)||e.synthetic?!1:this.composing>0?!0:M.safari&&!M.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100?(this.compositionPendingKey=!1,!0):!1}startMouseSelection(e){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=e}update(e){this.view.observer.update(e),this.mouseSelection&&this.mouseSelection.update(e),this.draggedContent&&e.docChanged&&(this.draggedContent=this.draggedContent.map(e.changes)),e.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&this.mouseSelection.destroy()}}function kg(i){return i.visualViewport?i.visualViewport.height*i.visualViewport.scale/i.document.documentElement.clientHeight<.85:!1}function Ka(i,e){return(t,n)=>{try{return e.call(i,n,t)}catch(s){Me(t.state,s)}}}function _g(i){let e=Object.create(null);function t(n){return e[n]||(e[n]={observers:[],handlers:[]})}for(let n of i){let s=n.spec,r=s&&s.plugin.domEventHandlers,o=s&&s.plugin.domEventObservers;if(r)for(let l in r){let a=r[l];a&&t(l).handlers.push(Ka(n.value,a))}if(o)for(let l in o){let a=o[l];a&&t(l).observers.push(Ka(n.value,a))}}for(let n in qe)t(n).handlers.push(qe[n]);for(let n in _e)t(n).observers.push(_e[n]);return e}const Bu=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"deleteContentForward"}],Sg="dthko",Iu=[16,17,18,20,91,92,224,225],Wi=6;function Hi(i){return Math.max(0,i)*.7+8}function Cg(i,e){return Math.max(Math.abs(i.clientX-e.clientX),Math.abs(i.clientY-e.clientY))}class Ag{constructor(e,t,n,s){this.view=e,this.startEvent=t,this.style=n,this.mustSelect=s,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=t,this.scrollParents=tu(e.contentDOM),this.atoms=e.state.facet(Ei).map(o=>o(e));let r=e.contentDOM.ownerDocument;r.addEventListener("mousemove",this.move=this.move.bind(this)),r.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=t.shiftKey,this.multiple=e.state.facet($.allowMultipleSelections)&&Mg(e,t),this.dragging=Tg(e,t)&&Wu(t)==1?null:!1}start(e){this.dragging===!1&&this.select(e)}move(e){if(e.buttons==0)return this.destroy();if(this.dragging||this.dragging==null&&Cg(this.startEvent,e)<10)return;this.select(this.lastEvent=e);let t=0,n=0,s=0,r=0,o=this.view.win.innerWidth,l=this.view.win.innerHeight;this.scrollParents.x&&({left:s,right:o}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:r,bottom:l}=this.scrollParents.y.getBoundingClientRect());let a=Pl(this.view);e.clientX-a.left<=s+Wi?t=-Hi(s-e.clientX):e.clientX+a.right>=o-Wi&&(t=Hi(e.clientX-o)),e.clientY-a.top<=r+Wi?n=-Hi(r-e.clientY):e.clientY+a.bottom>=l-Wi&&(n=Hi(e.clientY-l)),this.setScrollSpeed(t,n)}up(e){this.dragging==null&&this.select(this.lastEvent),this.dragging||e.preventDefault(),this.destroy()}destroy(){this.setScrollSpeed(0,0);let e=this.view.contentDOM.ownerDocument;e.removeEventListener("mousemove",this.move),e.removeEventListener("mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(e,t){this.scrollSpeed={x:e,y:t},e||t?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(this.scrolling),this.scrolling=-1)}scroll(){let{x:e,y:t}=this.scrollSpeed;e&&this.scrollParents.x&&(this.scrollParents.x.scrollLeft+=e,e=0),t&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=t,t=0),(e||t)&&this.view.win.scrollBy(e,t),this.dragging===!1&&this.select(this.lastEvent)}select(e){let{view:t}=this,n=Lu(this.atoms,this.style.get(e,this.extend,this.multiple));(this.mustSelect||!n.eq(t.state.selection,this.dragging===!1))&&this.view.dispatch({selection:n,userEvent:"select.pointer"}),this.mustSelect=!1}update(e){e.transactions.some(t=>t.isUserEvent("input.type"))?this.destroy():this.style.update(e)&&setTimeout(()=>this.select(this.lastEvent),20)}}function Mg(i,e){let t=i.state.facet(du);return t.length?t[0](e):M.mac?e.metaKey:e.ctrlKey}function Eg(i,e){let t=i.state.facet(pu);return t.length?t[0](e):M.mac?!e.altKey:!e.ctrlKey}function Tg(i,e){let{main:t}=i.state.selection;if(t.empty)return!1;let n=fi(i.root);if(!n||n.rangeCount==0)return!0;let s=n.getRangeAt(0).getClientRects();for(let r=0;r<s.length;r++){let o=s[r];if(o.left<=e.clientX&&o.right>=e.clientX&&o.top<=e.clientY&&o.bottom>=e.clientY)return!0}return!1}function Lg(i,e){if(!e.bubbles)return!0;if(e.defaultPrevented)return!1;for(let t=e.target,n;t!=i.contentDOM;t=t.parentNode)if(!t||t.nodeType==11||(n=Q.get(t))&&n.isWidget()&&!n.isHidden&&n.widget.ignoreEvent(e))return!1;return!0}const qe=Object.create(null),_e=Object.create(null),Nu=M.ie&&M.ie_version<15||M.ios&&M.webkit_version<604;function Dg(i){let e=i.dom.parentNode;if(!e)return;let t=e.appendChild(document.createElement("textarea"));t.style.cssText="position: fixed; left: -10000px; top: 10px",t.focus(),setTimeout(()=>{i.focus(),t.remove(),Pu(i,t.value)},50)}function rr(i,e,t){for(let n of i.facet(e))t=n(t,i);return t}function Pu(i,e){e=rr(i.state,Rl,e);let{state:t}=i,n,s=1,r=t.toText(e),o=r.lines==t.selection.ranges.length;if(Ho!=null&&t.selection.ranges.every(a=>a.empty)&&Ho==r.toString()){let a=-1;n=t.changeByRange(h=>{let c=t.doc.lineAt(h.from);if(c.from==a)return{range:h};a=c.from;let u=t.toText((o?r.line(s++).text:e)+t.lineBreak);return{changes:{from:c.from,insert:u},range:_.cursor(h.from+u.length,-1)}})}else o?n=t.changeByRange(a=>{let h=r.line(s++);return{changes:{from:a.from,to:a.to,insert:h.text},range:_.cursor(a.from+h.length,-1)}}):n=t.replaceSelection(r);i.dispatch(n,{userEvent:"input.paste",scrollIntoView:!0})}_e.scroll=i=>{let e=i.inputState;e.lastScrollTop=i.scrollDOM.scrollTop,e.lastScrollLeft=i.scrollDOM.scrollLeft,M.ios&&!e.touchActive&&(e.lastIOSMomentumScroll=Date.now())};_e.wheel=_e.mousewheel=i=>{i.inputState.lastWheelEvent=Date.now()};qe.keydown=(i,e)=>(i.inputState.setSelectionOrigin("select"),e.keyCode==27&&i.inputState.tabFocusMode!=0&&(i.inputState.tabFocusMode=Date.now()+2e3),!1);_e.touchstart=(i,e)=>{let t=i.inputState,n=e.targetTouches[0];t.touchActive=!0,t.lastTouchTime=Date.now(),n&&(t.lastTouchX=n.clientX,t.lastTouchY=n.clientY),t.setSelectionOrigin("select.pointer")};_e.touchmove=i=>{i.inputState.setSelectionOrigin("select.pointer")};_e.touchend=(i,e)=>{i.inputState.touchActive=!1};qe.mousedown=(i,e)=>{if(i.observer.flush(),i.inputState.lastTouchTime>Date.now()-2e3)return!1;let t=null;for(let n of i.state.facet(mu))if(t=n(i,e),t)break;if(!t&&e.button==0&&(t=Rg(i,e)),t){let n=!i.hasFocus;i.inputState.startMouseSelection(new Ag(i,e,t,n)),n&&i.observer.ignore(()=>{su(i.contentDOM);let r=i.root.activeElement;r&&!r.contains(i.contentDOM)&&r.blur()});let s=i.inputState.mouseSelection;if(s)return s.start(e),s.dragging===!1}else i.inputState.setSelectionOrigin("select.pointer");return!1};function Ua(i,e,t,n){if(n==1)return _.cursor(e,t);if(n==2)return ag(i.state,e,t);{let s=i.docView.lineAt(e,t),r=i.state.doc.lineAt(s?s.posAtEnd:e),o=s?s.posAtStart:r.from,l=s?s.posAtEnd:r.to;return l<i.state.doc.length&&l==r.to&&l++,_.undirectionalRange(o,l)}}const Og=M.ie&&M.ie_version<=11;let ja=null,Ga=0,Ya=0;function Wu(i){if(!Og)return i.detail;let e=ja,t=Ya;return ja=i,Ya=Date.now(),Ga=!e||t>Date.now()-400&&Math.abs(e.clientX-i.clientX)<2&&Math.abs(e.clientY-i.clientY)<2?(Ga+1)%3:1}function Rg(i,e){let t=i.posAndSideAtCoords({x:e.clientX,y:e.clientY},!1),n=Wu(e),s=i.state.selection;return{update(r){r.docChanged&&(t.pos=r.changes.mapPos(t.pos),s=s.map(r.changes))},get(r,o,l){let a=i.posAndSideAtCoords({x:r.clientX,y:r.clientY},!1),h,c=Ua(i,a.pos,a.assoc,n);if(t.pos!=a.pos&&!o){let u=Ua(i,t.pos,t.assoc,n),f=Math.min(u.from,c.from),d=Math.max(u.to,c.to);c=f<c.from?_.range(f,d,c.assoc):_.range(d,f,c.assoc)}return o?s.replaceRange(s.main.extend(c.from,c.to,c.assoc)):l&&n==1&&s.ranges.length>1&&(h=Bg(s,a.pos))?h:l?s.addRange(c):_.create([c])}}}function Bg(i,e){for(let t=0;t<i.ranges.length;t++){let{from:n,to:s}=i.ranges[t];if(n<=e&&s>=e)return _.create(i.ranges.slice(0,t).concat(i.ranges.slice(t+1)),i.mainIndex==t?0:i.mainIndex-(i.mainIndex>t?1:0))}return null}qe.dragstart=(i,e)=>{let{selection:{main:t}}=i.state;if(e.target.draggable){let s=i.docView.tile.nearest(e.target);if(s&&s.isWidget()){let r=s.posAtStart,o=r+s.length;(r>=t.to||o<=t.from)&&(t=_.undirectionalRange(r,o))}}let{inputState:n}=i;return n.mouseSelection&&(n.mouseSelection.dragging=!0),n.draggedContent=t,e.dataTransfer&&(e.dataTransfer.setData("Text",rr(i.state,Bl,i.state.sliceDoc(t.from,t.to))),e.dataTransfer.effectAllowed="copyMove"),!1};qe.dragend=i=>(i.inputState.draggedContent=null,!1);function Ja(i,e,t,n){if(t=rr(i.state,Rl,t),!t)return;let s=i.posAtCoords({x:e.clientX,y:e.clientY},!1),{draggedContent:r}=i.inputState,o=n&&r&&Eg(i,e)?{from:r.from,to:r.to}:null,l={from:s,insert:t},a=i.state.changes(o?[o,l]:l);i.focus(),i.dispatch({changes:a,selection:{anchor:a.mapPos(s,-1),head:a.mapPos(s,1)},userEvent:o?"move.drop":"input.drop"}),i.inputState.draggedContent=null}qe.drop=(i,e)=>{if(!e.dataTransfer)return!1;if(i.state.readOnly)return!0;let t=e.dataTransfer.files;if(t&&t.length){let n=Array(t.length),s=0,r=()=>{++s==t.length&&Ja(i,e,n.filter(o=>o!=null).join(i.state.lineBreak),!1)};for(let o=0;o<t.length;o++){let l=new FileReader;l.onerror=r,l.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(l.result)||(n[o]=l.result),r()},l.readAsText(t[o])}return!0}else{let n=e.dataTransfer.getData("Text");if(n)return Ja(i,e,n,!0),!0}return!1};qe.paste=(i,e)=>{if(i.state.readOnly)return!0;i.observer.flush();let t=Nu?null:e.clipboardData;return t?(Pu(i,t.getData("text/plain")||t.getData("text/uri-list")),!0):(Dg(i),!1)};function Ig(i,e){let t=i.dom.parentNode;if(!t)return;let n=t.appendChild(document.createElement("textarea"));n.style.cssText="position: fixed; left: -10000px; top: 10px",n.value=e,n.focus(),n.selectionEnd=e.length,n.selectionStart=0,setTimeout(()=>{n.remove(),i.focus()},50)}function Ng(i){let e=[],t=[],n=!1;for(let s of i.selection.ranges)s.empty||(e.push(i.sliceDoc(s.from,s.to)),t.push(s));if(!e.length){let s=-1;for(let{from:r}of i.selection.ranges){let o=i.doc.lineAt(r);o.number>s&&(e.push(o.text),t.push({from:o.from,to:Math.min(i.doc.length,o.to+1)})),s=o.number}n=!0}return{text:rr(i,Bl,e.join(i.lineBreak)),ranges:t,linewise:n}}let Ho=null;qe.copy=qe.cut=(i,e)=>{if(!ii(i.contentDOM,i.observer.selectionRange))return!1;let{text:t,ranges:n,linewise:s}=Ng(i.state);if(!t&&!s)return!1;Ho=s?t:null,e.type=="cut"&&!i.state.readOnly&&i.dispatch({changes:n,scrollIntoView:!0,userEvent:"delete.cut"});let r=Nu?null:e.clipboardData;return r?(r.clearData(),r.setData("text/plain",t),!0):(Ig(i,t),!1)};const Hu=Ue.define();function Fu(i,e){let t=[];for(let n of i.facet(wu)){let s=n(i,e);s&&t.push(s)}return t.length?i.update({effects:t,annotations:Hu.of(!0)}):null}function Vu(i){setTimeout(()=>{let e=i.hasFocus;if(e!=i.inputState.notifiedFocused){let t=Fu(i.state,e);t?i.dispatch(t):i.update([])}},10)}_e.focus=i=>{i.inputState.lastFocusTime=Date.now(),!i.scrollDOM.scrollTop&&(i.inputState.lastScrollTop||i.inputState.lastScrollLeft)&&(i.scrollDOM.scrollTop=i.inputState.lastScrollTop,i.scrollDOM.scrollLeft=i.inputState.lastScrollLeft),Vu(i)};_e.blur=i=>{i.observer.clearSelectionRange(),Vu(i)};_e.compositionstart=_e.compositionupdate=(i,e)=>{if(!i.observer.editContext&&(i.inputState.compositionFirstChange==null&&(i.inputState.compositionFirstChange=!0),i.inputState.composing<0)){let{main:t}=i.state.selection;!t.empty&&i.lineBlockAt(t.from).from!=i.lineBlockAt(t.to).from&&!i.state.readOnly&&i.dispatch({changes:i.state.selection.ranges.filter(n=>!n.empty).map(n=>({from:n.from,to:n.to})),userEvent:"input"}),i.inputState.composing=0}};_e.compositionend=i=>{i.observer.editContext||(i.inputState.composing=-1,i.inputState.compositionEndedAt=Date.now(),i.inputState.compositionPendingKey=!0,i.inputState.compositionPendingChange=i.observer.pendingRecords().length>0,i.inputState.compositionFirstChange=null,M.chrome&&M.android?i.observer.flushSoon():i.inputState.compositionPendingChange?Promise.resolve().then(()=>i.observer.flush()):setTimeout(()=>{i.inputState.composing<0&&i.docView.hasComposition&&i.update([])},50))};_e.contextmenu=i=>{i.inputState.lastContextMenu=Date.now()};qe.beforeinput=(i,e)=>{var t,n;if((e.inputType=="insertText"||e.inputType=="insertCompositionText")&&(i.inputState.insertingText=e.data,i.inputState.insertingTextAt=Date.now()),e.inputType=="insertReplacementText"&&i.observer.editContext){let r=(t=e.dataTransfer)===null||t===void 0?void 0:t.getData("text/plain"),o=e.getTargetRanges();if(r&&o.length){let l=o[0],a=i.posAtDOM(l.startContainer,l.startOffset),h=i.posAtDOM(l.endContainer,l.endOffset);return Wl(i,{from:a,to:h,insert:i.state.toText(r)},null),!0}}let s;if(M.chrome&&M.android&&(s=Bu.find(r=>r.inputType==e.inputType))&&(i.observer.delayAndroidKey(s.key,s.keyCode),s.key=="Backspace"||s.key=="Delete")){let r=((n=window.visualViewport)===null||n===void 0?void 0:n.height)||0;setTimeout(()=>{var o;(((o=window.visualViewport)===null||o===void 0?void 0:o.height)||0)>r+10&&i.hasFocus&&(i.contentDOM.blur(),i.focus())},100)}return M.ios&&e.inputType=="deleteContentForward"&&i.observer.flushSoon(),M.safari&&e.inputType=="insertText"&&i.inputState.composing>=0&&setTimeout(()=>_e.compositionend(i,e),20),!1};const Xa=new Set;function Pg(i){Xa.has(i)||(Xa.add(i),i.addEventListener("copy",()=>{}),i.addEventListener("cut",()=>{}))}const Qa=["pre-wrap","normal","pre-line","break-spaces"];let Bn=!1;function Za(){Bn=!1}class Wg{constructor(e){this.lineWrapping=e,this.doc=q.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=30}heightForGap(e,t){let n=this.doc.lineAt(t).number-this.doc.lineAt(e).number+1;return this.lineWrapping&&(n+=Math.max(0,Math.ceil((t-e-n*this.lineLength*.5)/this.lineLength))),this.lineHeight*n}heightForLine(e){return this.lineWrapping?(1+Math.max(0,Math.ceil((e-this.lineLength)/Math.max(1,this.lineLength-5))))*this.lineHeight:this.lineHeight}setDoc(e){return this.doc=e,this}mustRefreshForWrapping(e){return Qa.indexOf(e)>-1!=this.lineWrapping}mustRefreshForHeights(e){let t=!1;for(let n=0;n<e.length;n++){let s=e[n];s<0?n++:this.heightSamples[Math.floor(s*10)]||(t=!0,this.heightSamples[Math.floor(s*10)]=!0)}return t}refresh(e,t,n,s,r,o){let l=Qa.indexOf(e)>-1,a=Math.abs(t-this.lineHeight)>.3||this.lineWrapping!=l;if(this.lineWrapping=l,this.lineHeight=t,this.charWidth=n,this.textHeight=s,this.lineLength=r,a){this.heightSamples={};for(let h=0;h<o.length;h++){let c=o[h];c<0?h++:this.heightSamples[Math.floor(c*10)]=!0}}return a}}class Hg{constructor(e,t){this.from=e,this.heights=t,this.index=0}get more(){return this.index<this.heights.length}}class Ve{constructor(e,t,n,s,r){this.from=e,this.length=t,this.top=n,this.height=s,this._content=r}get type(){return typeof this._content=="number"?me.Text:Array.isArray(this._content)?this._content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){return this._content instanceof nn?this._content.widget:null}get widgetLineBreaks(){return typeof this._content=="number"?this._content:0}join(e){let t=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(e._content)?e._content:[e]);return new Ve(this.from,this.length+e.length,this.top,this.height+e.height,t)}}var Y=function(i){return i[i.ByPos=0]="ByPos",i[i.ByHeight=1]="ByHeight",i[i.ByPosNoHeight=2]="ByPosNoHeight",i}(Y||(Y={}));const cs=.001;class ke{constructor(e,t,n=2){this.length=e,this.height=t,this.flags=n}get outdated(){return(this.flags&2)>0}set outdated(e){this.flags=(e?2:0)|this.flags&-3}setHeight(e){this.height!=e&&(Math.abs(this.height-e)>cs&&(Bn=!0),this.height=e)}replace(e,t,n){return ke.of(n)}decomposeLeft(e,t){t.push(this)}decomposeRight(e,t){t.push(this)}applyChanges(e,t,n,s){let r=this,o=n.doc;for(let l=s.length-1;l>=0;l--){let{fromA:a,toA:h,fromB:c,toB:u}=s[l],f=r.lineAt(a,Y.ByPosNoHeight,n.setDoc(t),0,0),d=f.to>=h?f:r.lineAt(h,Y.ByPosNoHeight,n,0,0);for(u+=d.to-h,h=d.to;l>0&&f.from<=s[l-1].toA;)a=s[l-1].fromA,c=s[l-1].fromB,l--,a<f.from&&(f=r.lineAt(a,Y.ByPosNoHeight,n,0,0));c+=f.from-a,a=f.from;let p=Hl.build(n.setDoc(o),e,c,u);r=Ms(r,r.replace(a,h,p))}return r.updateHeight(n,0)}static empty(){return new Le(0,0,0)}static of(e){if(e.length==1)return e[0];let t=0,n=e.length,s=0,r=0;for(;;)if(t==n)if(s>r*2){let l=e[t-1];l.break?e.splice(--t,1,l.left,null,l.right):e.splice(--t,1,l.left,l.right),n+=1+l.break,s-=l.size}else if(r>s*2){let l=e[n];l.break?e.splice(n,1,l.left,null,l.right):e.splice(n,1,l.left,l.right),n+=2+l.break,r-=l.size}else break;else if(s<r){let l=e[t++];l&&(s+=l.size)}else{let l=e[--n];l&&(r+=l.size)}let o=!1;return e[t-1]==null?(o=!0,t--):e[t]==null&&(o=!0,n++),new Vg(ke.of(e.slice(0,t)),o,ke.of(e.slice(n)))}}function Ms(i,e){return i==e?i:(i.constructor!=e.constructor&&(Bn=!0),e)}ke.prototype.size=1;const Fg=L.replace({});class $u extends ke{constructor(e,t,n){super(e,t),this.deco=n,this.spaceAbove=0}mainBlock(e,t){return new Ve(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.deco||0)}blockAt(e,t,n,s){return this.spaceAbove&&e<n+this.spaceAbove?new Ve(s,0,n,this.spaceAbove,Fg):this.mainBlock(n,s)}lineAt(e,t,n,s,r){let o=this.mainBlock(s,r);return this.spaceAbove?this.blockAt(0,n,s,r).join(o):o}forEachLine(e,t,n,s,r,o){e<=r+this.length&&t>=r&&o(this.lineAt(0,Y.ByPos,n,s,r))}setMeasuredHeight(e){let t=e.heights[e.index++];t<0?(this.spaceAbove=-t,t=e.heights[e.index++]):this.spaceAbove=0,this.setHeight(t)}updateHeight(e,t=0,n=!1,s){return s&&s.from<=t&&s.more&&this.setMeasuredHeight(s),this.outdated=!1,this}toString(){return`block(${this.length})`}}class Le extends $u{constructor(e,t,n){super(e,t,null),this.collapsed=0,this.widgetHeight=0,this.breaks=0,this.spaceAbove=n}mainBlock(e,t){return new Ve(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.breaks)}replace(e,t,n){let s=n[0];return n.length==1&&(s instanceof Le||s instanceof fe&&s.flags&4)&&Math.abs(this.length-s.length)<10?(s instanceof fe?s=new Le(s.length,this.height,this.spaceAbove):s.height=this.height,this.outdated||(s.outdated=!1),s):ke.of(n)}updateHeight(e,t=0,n=!1,s){return s&&s.from<=t&&s.more?this.setMeasuredHeight(s):(n||this.outdated)&&(this.spaceAbove=0,this.setHeight(Math.max(this.widgetHeight,e.heightForLine(this.length-this.collapsed))+this.breaks*e.lineHeight)),this.outdated=!1,this}toString(){return`line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}}class fe extends ke{constructor(e){super(e,0)}heightMetrics(e,t){let n=e.doc.lineAt(t).number,s=e.doc.lineAt(t+this.length).number,r=s-n+1,o,l=0;if(e.lineWrapping){let a=Math.min(this.height,e.lineHeight*r);o=a/r,this.length>r+1&&(l=(this.height-a)/(this.length-r-1))}else o=this.height/r;return{firstLine:n,lastLine:s,perLine:o,perChar:l}}blockAt(e,t,n,s){let{firstLine:r,lastLine:o,perLine:l,perChar:a}=this.heightMetrics(t,s);if(t.lineWrapping){let h=s+(e<t.lineHeight?0:Math.round(Math.max(0,Math.min(1,(e-n)/this.height))*this.length)),c=t.doc.lineAt(h),u=l+c.length*a,f=Math.max(n,e-u/2);return new Ve(c.from,c.length,f,u,0)}else{let h=Math.max(0,Math.min(o-r,Math.floor((e-n)/l))),{from:c,length:u}=t.doc.line(r+h);return new Ve(c,u,n+l*h,l,0)}}lineAt(e,t,n,s,r){if(t==Y.ByHeight)return this.blockAt(e,n,s,r);if(t==Y.ByPosNoHeight){let{from:d,to:p}=n.doc.lineAt(e);return new Ve(d,p-d,0,0,0)}let{firstLine:o,perLine:l,perChar:a}=this.heightMetrics(n,r),h=n.doc.lineAt(e),c=l+h.length*a,u=h.number-o,f=s+l*u+a*(h.from-r-u);return new Ve(h.from,h.length,Math.max(s,Math.min(f,s+this.height-c)),c,0)}forEachLine(e,t,n,s,r,o){e=Math.max(e,r),t=Math.min(t,r+this.length);let{firstLine:l,perLine:a,perChar:h}=this.heightMetrics(n,r);for(let c=e,u=s;c<=t;){let f=n.doc.lineAt(c);if(c==e){let p=f.number-l;u+=a*p+h*(e-r-p)}let d=a+h*f.length;o(new Ve(f.from,f.length,u,d,0)),u+=d,c=f.to+1}}replace(e,t,n){let s=this.length-t;if(s>0){let r=n[n.length-1];r instanceof fe?n[n.length-1]=new fe(r.length+s):n.push(null,new fe(s-1))}if(e>0){let r=n[0];r instanceof fe?n[0]=new fe(e+r.length):n.unshift(new fe(e-1),null)}return ke.of(n)}decomposeLeft(e,t){t.push(new fe(e-1),null)}decomposeRight(e,t){t.push(null,new fe(this.length-e-1))}updateHeight(e,t=0,n=!1,s){let r=t+this.length;if(s&&s.from<=t+this.length&&s.more){let o=[],l=Math.max(t,s.from),a=-1;for(s.from>t&&o.push(new fe(s.from-t-1).updateHeight(e,t));l<=r&&s.more;){let c=e.doc.lineAt(l).length;o.length&&o.push(null);let u=s.heights[s.index++],f=0;u<0&&(f=-u,u=s.heights[s.index++]),a==-1?a=u:Math.abs(u-a)>=cs&&(a=-2);let d=new Le(c,u,f);d.outdated=!1,o.push(d),l+=c+1}l<=r&&o.push(null,new fe(r-l).updateHeight(e,l));let h=ke.of(o);return(a<0||Math.abs(h.height-this.height)>=cs||Math.abs(a-this.heightMetrics(e,t).perLine)>=cs)&&(Bn=!0),Ms(this,h)}else(n||this.outdated)&&(this.setHeight(e.heightForGap(t,t+this.length)),this.outdated=!1);return this}toString(){return`gap(${this.length})`}}class Vg extends ke{constructor(e,t,n){super(e.length+(t?1:0)+n.length,e.height+n.height,(t?1:0)|(e.outdated||n.outdated?2:0)),this.left=e,this.right=n,this.size=e.size+n.size}get break(){return this.flags&1}blockAt(e,t,n,s){let r=n+this.left.height;return e<r?this.left.blockAt(e,t,n,s):this.right.blockAt(e,t,r,s+this.left.length+this.break)}lineAt(e,t,n,s,r){let o=s+this.left.height,l=r+this.left.length+this.break,a=t==Y.ByHeight?e<o:e<l,h=a?this.left.lineAt(e,t,n,s,r):this.right.lineAt(e,t,n,o,l);if(this.break||(a?h.to<l:h.from>l))return h;let c=t==Y.ByPosNoHeight?Y.ByPosNoHeight:Y.ByPos;return a?h.join(this.right.lineAt(l,c,n,o,l)):this.left.lineAt(l,c,n,s,r).join(h)}forEachLine(e,t,n,s,r,o){let l=s+this.left.height,a=r+this.left.length+this.break;if(this.break)e<a&&this.left.forEachLine(e,t,n,s,r,o),t>=a&&this.right.forEachLine(e,t,n,l,a,o);else{let h=this.lineAt(a,Y.ByPos,n,s,r);e<h.from&&this.left.forEachLine(e,Math.min(t,h.from-1),n,s,r,o),h.to>=e&&h.from<=t&&o(h),t>h.to&&this.right.forEachLine(Math.max(e,h.to+1),t,n,l,a,o)}}replace(e,t,n){let s=this.left.length+this.break;if(t<s)return this.balanced(this.left.replace(e,t,n),this.right);if(e>this.left.length)return this.balanced(this.left,this.right.replace(e-s,t-s,n));let r=[];e>0&&this.decomposeLeft(e,r);let o=r.length;for(let l of n)r.push(l);if(e>0&&eh(r,o-1),t<this.length){let l=r.length;this.decomposeRight(t,r),eh(r,l)}return ke.of(r)}decomposeLeft(e,t){let n=this.left.length;if(e<=n)return this.left.decomposeLeft(e,t);t.push(this.left),this.break&&(n++,e>=n&&t.push(null)),e>n&&this.right.decomposeLeft(e-n,t)}decomposeRight(e,t){let n=this.left.length,s=n+this.break;if(e>=s)return this.right.decomposeRight(e-s,t);e<n&&this.left.decomposeRight(e,t),this.break&&e<s&&t.push(null),t.push(this.right)}balanced(e,t){return e.size>2*t.size||t.size>2*e.size?ke.of(this.break?[e,null,t]:[e,t]):(this.left=Ms(this.left,e),this.right=Ms(this.right,t),this.setHeight(e.height+t.height),this.outdated=e.outdated||t.outdated,this.size=e.size+t.size,this.length=e.length+this.break+t.length,this)}updateHeight(e,t=0,n=!1,s){let{left:r,right:o}=this,l=t+r.length+this.break,a=null;return s&&s.from<=t+r.length&&s.more?a=r=r.updateHeight(e,t,n,s):r.updateHeight(e,t,n),s&&s.from<=l+o.length&&s.more?a=o=o.updateHeight(e,l,n,s):o.updateHeight(e,l,n),a?this.balanced(r,o):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+this.right}}function eh(i,e){let t,n;i[e]==null&&(t=i[e-1])instanceof fe&&(n=i[e+1])instanceof fe&&i.splice(e-1,3,new fe(t.length+1+n.length))}const $g=5;class Hl{constructor(e,t){this.pos=e,this.oracle=t,this.nodes=[],this.lineStart=-1,this.lineEnd=-1,this.covering=null,this.writtenTo=e}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.covering}span(e,t){if(this.lineStart>-1){let n=Math.min(t,this.lineEnd),s=this.nodes[this.nodes.length-1];s instanceof Le?s.length+=n-this.pos:(n>this.pos||!this.isCovered)&&this.nodes.push(new Le(n-this.pos,-1,0)),this.writtenTo=n,t>n&&(this.nodes.push(null),this.writtenTo++,this.lineStart=-1)}this.pos=t}point(e,t,n){if(e<t||n.heightRelevant){let s=n.widget?n.widget.estimatedHeight:0,r=n.widget?n.widget.lineBreaks:0;s<0&&(s=this.oracle.lineHeight);let o=t-e;n.block?this.addBlock(new $u(o,s,n)):(o||r||s>=$g)&&this.addLineDeco(s,r,o)}else t>e&&this.span(e,t);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:e,to:t}=this.oracle.doc.lineAt(this.pos);this.lineStart=e,this.lineEnd=t,this.writtenTo<e&&((this.writtenTo<e-1||this.nodes[this.nodes.length-1]==null)&&this.nodes.push(this.blankContent(this.writtenTo,e-1)),this.nodes.push(null)),this.pos>e&&this.nodes.push(new Le(this.pos-e,-1,0)),this.writtenTo=this.pos}blankContent(e,t){let n=new fe(t-e);return this.oracle.doc.lineAt(e).to==t&&(n.flags|=4),n}ensureLine(){this.enterLine();let e=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(e instanceof Le)return e;let t=new Le(0,-1,0);return this.nodes.push(t),t}addBlock(e){this.enterLine();let t=e.deco;t&&t.startSide>0&&!this.isCovered&&this.ensureLine(),this.nodes.push(e),this.writtenTo=this.pos=this.pos+e.length,t&&t.endSide>0&&(this.covering=e)}addLineDeco(e,t,n){let s=this.ensureLine();s.length+=n,s.collapsed+=n,s.widgetHeight=Math.max(s.widgetHeight,e),s.breaks+=t,this.writtenTo=this.pos=this.pos+n}finish(e){let t=this.nodes.length==0?null:this.nodes[this.nodes.length-1];this.lineStart>-1&&!(t instanceof Le)&&!this.isCovered?this.nodes.push(new Le(0,-1,0)):(this.writtenTo<this.pos||t==null)&&this.nodes.push(this.blankContent(this.writtenTo,this.pos));let n=e;for(let s of this.nodes)s instanceof Le&&s.updateHeight(this.oracle,n),n+=s?s.length:1;return this.nodes}static build(e,t,n,s){let r=new Hl(n,e);return F.spans(t,n,s,r,0),r.finish(n)}}function qg(i,e,t){let n=new zg;return F.compare(i,e,t,n,0),n.changes}class zg{constructor(){this.changes=[]}compareRange(){}comparePoint(e,t,n,s){(e<t||n&&n.heightRelevant||s&&s.heightRelevant)&&yn(e,t,this.changes,5)}}function Kg(i,e){let t=i.getBoundingClientRect(),n=i.ownerDocument,s=n.defaultView||window,r=Math.max(0,t.left),o=Math.min(s.innerWidth,t.right),l=Math.max(0,t.top),a=Math.min(s.innerHeight,t.bottom);for(let h=i.parentNode;h&&h!=n.body;)if(he(h)){let c=window.getComputedStyle(h);if((h.scrollHeight>h.clientHeight||h.scrollWidth>h.clientWidth)&&c.overflow!="visible"){let u=h.getBoundingClientRect();r=Math.max(r,u.left),o=Math.min(o,u.right),l=Math.max(l,u.top),a=Math.min(h==i.parentNode?s.innerHeight:a,u.bottom)}h=c.position=="absolute"||c.position=="fixed"?h.offsetParent:h.parentNode}else if(h.nodeType==11)h=h.host;else break;return{left:r-t.left,right:Math.max(r,o)-t.left,top:l-(t.top+e),bottom:Math.max(l,a)-(t.top+e)}}function Ug(i){let e=i.getBoundingClientRect(),t=i.ownerDocument.defaultView||window;return e.left<t.innerWidth&&e.right>0&&e.top<t.innerHeight&&e.bottom>0}function jg(i,e){let t=i.getBoundingClientRect();return{left:0,right:t.right-t.left,top:e,bottom:t.bottom-(t.top+e)}}class Ir{constructor(e,t,n,s){this.from=e,this.to=t,this.size=n,this.displaySize=s}static same(e,t){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++){let s=e[n],r=t[n];if(s.from!=r.from||s.to!=r.to||s.size!=r.size)return!1}return!0}draw(e,t){return L.replace({widget:new Gg(this.displaySize*(t?e.scaleY:e.scaleX),t)}).range(this.from,this.to)}}class Gg extends Ct{constructor(e,t){super(),this.size=e,this.vertical=t}eq(e){return e.size==this.size&&e.vertical==this.vertical}toDOM(){let e=document.createElement("div");return this.vertical?e.style.height=this.size+"px":(e.style.width=this.size+"px",e.style.height="2px",e.style.display="inline-block"),e}get estimatedHeight(){return this.vertical?this.size:-1}}class th{constructor(e,t){this.view=e,this.state=t,this.pixelViewport={left:0,right:window.innerWidth,top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.editorHeight=0,this.editorWidth=0,this.scaleX=1,this.scaleY=1,this.scrollOffset=0,this.scrolledToBottom=!1,this.scrollAnchorPos=0,this.scrollAnchorHeight=-1,this.scaler=Fo,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=j.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let n=t.facet(Il).some(s=>typeof s!="function"&&s.class=="cm-lineWrapping");this.heightOracle=new Wg(n),this.stateDeco=nh(t),this.heightMap=ke.empty().applyChanges(this.stateDeco,q.empty,this.heightOracle.setDoc(t.doc),[new Ie(0,0,0,t.doc.length)]);for(let s=0;s<2&&(this.viewport=this.getViewport(0,null),!!this.updateForViewport());s++);this.updateViewportLines(),this.lineGaps=this.ensureLineGaps([]),this.lineGapDeco=L.set(this.lineGaps.map(s=>s.draw(this,!1))),this.scrollParent=e.scrollDOM,this.computeVisibleRanges()}updateForViewport(){let e=[this.viewport],{main:t}=this.state.selection;for(let n=0;n<=1;n++){let s=n?t.head:t.anchor;if(!e.some(({from:r,to:o})=>s>=r&&s<=o)){let{from:r,to:o}=this.lineBlockAt(s);e.push(new Fi(r,o))}}return this.viewports=e.sort((n,s)=>n.from-s.from),this.updateScaler()}updateScaler(){let e=this.scaler;return this.scaler=this.heightMap.height<=7e6?Fo:Es.get(this.heightOracle,this.heightMap,this.viewports),e.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,e=>{this.viewportLines.push(Xn(e,this.scaler))})}update(e,t=null){this.state=e.state;let n=this.stateDeco;this.stateDeco=nh(this.state);let s=e.changedRanges,r=Ie.extendWithRanges(s,qg(n,this.stateDeco,e?e.changes:ie.empty(this.state.doc.length))),o=this.heightMap.height,l=this.scrolledToBottom?null:this.scrollAnchorAt(this.scrollOffset);Za(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,e.startState.doc,this.heightOracle.setDoc(this.state.doc),r),(this.heightMap.height!=o||Bn)&&(e.flags|=2),l?(this.scrollAnchorPos=e.changes.mapPos(l.from,-1),this.scrollAnchorHeight=l.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=o);let a=r.length?this.mapViewport(this.viewport,e.changes):this.viewport;(t&&(t.range.head<a.from||t.range.head>a.to)||!this.viewportIsAppropriate(a))&&(a=this.getViewport(0,t));let h=a.from!=this.viewport.from||a.to!=this.viewport.to;this.viewport=a,e.flags|=this.updateForViewport(),(h||!e.changes.empty||e.flags&2)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,e.changes))),e.flags|=this.computeVisibleRanges(e.changes),t&&(this.scrollTarget=t),!this.mustEnforceCursorAssoc&&(e.selectionSet||e.focusChanged)&&e.view.lineWrapping&&e.state.selection.main.empty&&e.state.selection.main.assoc&&!e.state.facet(vu)&&(this.mustEnforceCursorAssoc=!0)}measure(){let{view:e}=this,t=e.contentDOM,n=window.getComputedStyle(t),s=this.heightOracle,r=n.whiteSpace;this.defaultTextDirection=n.direction=="rtl"?j.RTL:j.LTR;let o=this.heightOracle.mustRefreshForWrapping(r)||this.mustMeasureContent==="refresh",l=t.getBoundingClientRect(),a=o||this.mustMeasureContent||this.contentDOMHeight!=l.height;this.contentDOMHeight=l.height,this.mustMeasureContent=!1;let h=0,c=0;if(l.width&&l.height){let{scaleX:w,scaleY:S}=eu(t,l);(w>.005&&Math.abs(this.scaleX-w)>.005||S>.005&&Math.abs(this.scaleY-S)>.005)&&(this.scaleX=w,this.scaleY=S,h|=16,o=a=!0)}let u=(parseInt(n.paddingTop)||0)*this.scaleY,f=(parseInt(n.paddingBottom)||0)*this.scaleY;(this.paddingTop!=u||this.paddingBottom!=f)&&(this.paddingTop=u,this.paddingBottom=f,h|=18),this.editorWidth!=e.scrollDOM.clientWidth&&(s.lineWrapping&&(a=!0),this.editorWidth=e.scrollDOM.clientWidth,h|=16);let d=tu(this.view.contentDOM,!1).y;d!=this.scrollParent&&(this.scrollParent=d,this.scrollAnchorHeight=-1,this.scrollOffset=0);let p=this.getScrollOffset();this.scrollOffset!=p&&(this.scrollAnchorHeight=-1,this.scrollOffset=p),this.scrolledToBottom=ru(this.scrollParent||e.win);let m=(this.printing?jg:Kg)(t,this.paddingTop),g=m.top-this.pixelViewport.top,b=m.bottom-this.pixelViewport.bottom;this.pixelViewport=m;let x=this.pixelViewport.bottom>this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(x!=this.inView&&(this.inView=x,x&&(a=!0)),!this.inView&&!this.scrollTarget&&!Ug(e.dom))return 0;let y=l.width;if((this.contentDOMWidth!=y||this.editorHeight!=e.scrollDOM.clientHeight)&&(this.contentDOMWidth=l.width,this.editorHeight=e.scrollDOM.clientHeight,h|=16),a){let w=e.docView.measureVisibleLineHeights(this.viewport);if(s.mustRefreshForHeights(w)&&(o=!0),o||s.lineWrapping&&Math.abs(y-this.contentDOMWidth)>s.charWidth){let{lineHeight:S,charWidth:k,textHeight:R}=e.docView.measureTextSize();o=S>0&&s.refresh(r,S,k,R,Math.max(5,y/k),w),o&&(e.docView.minWidth=0,h|=16)}g>0&&b>0?c=Math.max(g,b):g<0&&b<0&&(c=Math.min(g,b)),Za();for(let S of this.viewports){let k=S.from==this.viewport.from?w:e.docView.measureVisibleLineHeights(S);this.heightMap=(o?ke.empty().applyChanges(this.stateDeco,q.empty,this.heightOracle,[new Ie(0,0,0,e.state.doc.length)]):this.heightMap).updateHeight(s,0,o,new Hg(S.from,k))}Bn&&(h|=2)}let v=!this.viewportIsAppropriate(this.viewport,c)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.range.head>this.viewport.to);return v&&(h&2&&(h|=this.updateScaler()),this.viewport=this.getViewport(c,this.scrollTarget),h|=this.updateForViewport()),(h&2||v)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(o?[]:this.lineGaps,e)),h|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&(this.mustEnforceCursorAssoc=!1,e.docView.enforceCursorAssoc()),h}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(e,t){let n=.5-Math.max(-.5,Math.min(.5,e/1e3/2)),s=this.heightMap,r=this.heightOracle,{visibleTop:o,visibleBottom:l}=this,a=new Fi(s.lineAt(o-n*1e3,Y.ByHeight,r,0,0).from,s.lineAt(l+(1-n)*1e3,Y.ByHeight,r,0,0).to);if(t){let{head:h}=t.range;if(h<a.from||h>a.to){let c=Math.min(this.editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),u=s.lineAt(h,Y.ByPos,r,0,0),f;t.y=="center"?f=(u.top+u.bottom)/2-c/2:t.y=="start"||t.y=="nearest"&&h<a.from?f=u.top:f=u.bottom-c,a=new Fi(s.lineAt(f-1e3/2,Y.ByHeight,r,0,0).from,s.lineAt(f+c+1e3/2,Y.ByHeight,r,0,0).to)}}return a}mapViewport(e,t){let n=t.mapPos(e.from,-1),s=t.mapPos(e.to,1);return new Fi(this.heightMap.lineAt(n,Y.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(s,Y.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({from:e,to:t},n=0){if(!this.inView)return!0;let{top:s}=this.heightMap.lineAt(e,Y.ByPos,this.heightOracle,0,0),{bottom:r}=this.heightMap.lineAt(t,Y.ByPos,this.heightOracle,0,0),{visibleTop:o,visibleBottom:l}=this;return(e==0||s<=o-Math.max(10,Math.min(-n,250)))&&(t==this.state.doc.length||r>=l+Math.max(10,Math.min(n,250)))&&s>o-2*1e3&&r<l+2*1e3}mapLineGaps(e,t){if(!e.length||t.empty)return e;let n=[];for(let s of e)t.touchesRange(s.from,s.to)||n.push(new Ir(t.mapPos(s.from),t.mapPos(s.to),s.size,s.displaySize));return n}ensureLineGaps(e,t){let n=this.heightOracle.lineWrapping,s=n?1e4:2e3,r=s>>1,o=s<<1;if(this.defaultTextDirection!=j.LTR&&!n)return[];let l=[],a=(c,u,f,d)=>{if(u-c<r)return;let p=this.state.selection.main,m=[p.from];p.empty||m.push(p.to);for(let b of m)if(b>c&&b<u){a(c,b-10,f,d),a(b+10,u,f,d);return}let g=Jg(e,b=>b.from>=f.from&&b.to<=f.to&&Math.abs(b.from-c)<r&&Math.abs(b.to-u)<r&&!m.some(x=>b.from<x&&b.to>x));if(!g){if(u<f.to&&t&&n&&t.visibleRanges.some(y=>y.from<=u&&y.to>=u)){let y=t.moveToLineBoundary(_.cursor(u),!1,!0).head;y>c&&(u=y)}let b=this.gapSize(f,c,u,d),x=n||b<2e6?b:2e6;g=new Ir(c,u,b,x)}l.push(g)},h=c=>{if(c.length<o||c.type!=me.Text)return;let u=Yg(c.from,c.to,this.stateDeco);if(u.total<o)return;let f=this.scrollTarget?this.scrollTarget.range.head:null,d,p;if(n){let m=s/this.heightOracle.lineLength*this.heightOracle.lineHeight,g,b;if(f!=null){let x=$i(u,f),y=((this.visibleBottom-this.visibleTop)/2+m)/c.height;g=x-y,b=x+y}else g=(this.visibleTop-c.top-m)/c.height,b=(this.visibleBottom-c.top+m)/c.height;d=Vi(u,g),p=Vi(u,b)}else{let m=u.total*this.heightOracle.charWidth,g=s*this.heightOracle.charWidth,b=0;if(m>2e6)for(let S of e)S.from>=c.from&&S.from<c.to&&S.size!=S.displaySize&&S.from*this.heightOracle.charWidth+b<this.pixelViewport.left&&(b=S.size-S.displaySize);let x=this.pixelViewport.left+b,y=this.pixelViewport.right+b,v,w;if(f!=null){let S=$i(u,f),k=((y-x)/2+g)/m;v=S-k,w=S+k}else v=(x-g)/m,w=(y+g)/m;d=Vi(u,v),p=Vi(u,w)}d>c.from&&a(c.from,d,c,u),p<c.to&&a(p,c.to,c,u)};for(let c of this.viewportLines)Array.isArray(c.type)?c.type.forEach(h):h(c);return l}gapSize(e,t,n,s){let r=$i(s,n)-$i(s,t);return this.heightOracle.lineWrapping?e.height*r:s.total*this.heightOracle.charWidth*r}updateLineGaps(e){Ir.same(e,this.lineGaps)||(this.lineGaps=e,this.lineGapDeco=L.set(e.map(t=>t.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(e){let t=this.stateDeco;this.lineGaps.length&&(t=t.concat(this.lineGapDeco));let n=[];F.spans(t,this.viewport.from,this.viewport.to,{span(r,o){n.push({from:r,to:o})},point(){}},20);let s=0;if(n.length!=this.visibleRanges.length)s=12;else for(let r=0;r<n.length&&!(s&8);r++){let o=this.visibleRanges[r],l=n[r];(o.from!=l.from||o.to!=l.to)&&(s|=4,e&&e.mapPos(o.from,-1)==l.from&&e.mapPos(o.to,1)==l.to||(s|=8))}return this.visibleRanges=n,s}lineBlockAt(e){return e>=this.viewport.from&&e<=this.viewport.to&&this.viewportLines.find(t=>t.from<=e&&t.to>=e)||Xn(this.heightMap.lineAt(e,Y.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(e){return e>=this.viewportLines[0].top&&e<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(t=>t.top<=e&&t.bottom>=e)||Xn(this.heightMap.lineAt(this.scaler.fromDOM(e),Y.ByHeight,this.heightOracle,0,0),this.scaler)}getScrollOffset(){return this.scrollParent==this.view.scrollDOM?this.scrollParent.scrollTop*this.scaleY:(this.scrollParent?this.scrollParent.getBoundingClientRect().top:0)-this.view.contentDOM.getBoundingClientRect().top}scrollAnchorAt(e){let t=this.lineBlockAtHeight(e+12-this.paddingTop);return t.from>=this.viewport.from||this.viewportLines[0].top-e>200?t:this.viewportLines[0]}elementAtHeight(e){return Xn(this.heightMap.blockAt(this.scaler.fromDOM(e),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}}class Fi{constructor(e,t){this.from=e,this.to=t}}function Yg(i,e,t){let n=[],s=i,r=0;return F.spans(t,i,e,{span(){},point(o,l){o>s&&(n.push({from:s,to:o}),r+=o-s),s=l}},20),s<e&&(n.push({from:s,to:e}),r+=e-s),{total:r,ranges:n}}function Vi({total:i,ranges:e},t){if(t<=0)return e[0].from;if(t>=1)return e[e.length-1].to;let n=Math.floor(i*t);for(let s=0;;s++){let{from:r,to:o}=e[s],l=o-r;if(n<=l)return r+n;n-=l}}function $i(i,e){let t=0;for(let{from:n,to:s}of i.ranges){if(e<=s){t+=e-n;break}t+=s-n}return t/i.total}function Jg(i,e){for(let t of i)if(e(t))return t}const Fo={toDOM(i){return i},fromDOM(i){return i},scale:1,eq(i){return i==this}};function nh(i){let e=i.facet(nr).filter(n=>typeof n!="function"),t=i.facet(Nl).filter(n=>typeof n!="function");return t.length&&e.push(F.join(t)),e}class Es{constructor(e,t){this.scale=e,this.viewports=t}static get(e,t,n){let s=0,r=0,o=0,l=n.map(({from:h,to:c})=>{let u=t.lineAt(h,Y.ByPos,e,0,0).top,f=t.lineAt(c,Y.ByPos,e,0,0).bottom;return s+=f-u,{from:h,to:c,top:u,bottom:f,domTop:0,domBottom:0}});if(t.height-s<10)return Fo;let a=(7e6-s)/(t.height-s);for(let h of l)h.domTop=o+(h.top-r)*a,o=h.domBottom=h.domTop+(h.bottom-h.top),r=h.bottom;return new Es(a,l)}toDOM(e){for(let t=0,n=0,s=0;;t++){let r=t<this.viewports.length?this.viewports[t]:null;if(!r||e<r.top)return s+(e-n)*this.scale;if(e<=r.bottom)return r.domTop+(e-r.top);n=r.bottom,s=r.domBottom}}fromDOM(e){for(let t=0,n=0,s=0;;t++){let r=t<this.viewports.length?this.viewports[t]:null;if(!r||e<r.domTop)return n+(e-s)/this.scale;if(e<=r.domBottom)return r.top+(e-r.domTop);n=r.bottom,s=r.domBottom}}eq(e){return e instanceof Es?this.scale==e.scale&&this.viewports.length==e.viewports.length&&this.viewports.every((t,n)=>t.from==e.viewports[n].from&&t.to==e.viewports[n].to):!1}}function Xn(i,e){if(e.scale==1)return i;let t=e.toDOM(i.top),n=e.toDOM(i.bottom);return new Ve(i.from,i.length,t,n-t,Array.isArray(i._content)?i._content.map(s=>Xn(s,e)):i._content)}const qi=T.define({combine:i=>i.join(" ")}),Vo=T.define({combine:i=>i.indexOf(!0)>-1}),$o=Nt.newName(),qu=Nt.newName(),zu=Nt.newName(),Ku={"&light":"."+qu,"&dark":"."+zu};function qo(i,e,t){return new Nt(e,{finish(n){return/&/.test(n)?n.replace(/&\w*/,s=>{if(s=="&")return i;if(!t||!t[s])throw new RangeError(`Unsupported selector: ${s}`);return t[s]}):i+" "+n}})}const Xg=qo("."+$o,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dotted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"flex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"border-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plaintext-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"block",padding:"0 2px 0 6px"},".cm-layer":{userSelect:"none",position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"absolute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{borderLeftColor:"#ddd"},".cm-selectionHandle":{backgroundColor:"currentColor",width:"1.5px"},".cm-selectionHandle-start::before, .cm-selectionHandle-end::before":{content:'""',backgroundColor:"inherit",borderRadius:"50%",width:"8px",height:"8px",position:"absolute",left:"-3.25px"},".cm-selectionHandle-start::before":{top:"-8px"},".cm-selectionHandle-end::before":{bottom:"-8px"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".cm-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"flex",height:"100%",boxSizing:"border-box",zIndex:200},".cm-gutters-before":{insetInlineStart:0},".cm-gutters-after":{insetInlineEnd:0},"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",border:"0px solid #ddd","&.cm-gutters-before":{borderRightWidth:"1px"},"&.cm-gutters-after":{borderLeftWidth:"1px"}},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gutter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"hidden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-activeLineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},".cm-panels-top":{top:"0"},".cm-panels-bottom":{bottom:"0"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolute",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"baseline",height:"1em",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},".cm-highlightSpace":{background:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat",backgroundSize:".4em",backgroundPosition:"calc(min(50%, 0px)) center"},".cm-highlightTab":{backgroundImage:`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inherit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&dark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Ku),Qg={childList:!0,characterData:!0,subtree:!0,attributes:!0,characterDataOldValue:!0},Nr=M.ie&&M.ie_version<=11;class Zg{constructor(e){this.view=e,this.active=!1,this.editContext=null,this.selectionRange=new Em,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=-1,this.dom=e.contentDOM,this.observer=new MutationObserver(t=>{for(let n of t)this.queue.push(n);(M.ie&&M.ie_version<=11||M.ios&&e.composing)&&t.some(n=>n.type=="childList"&&n.removedNodes.length||n.type=="characterData"&&n.oldValue.length>n.target.nodeValue.length)?this.flushSoon():this.flush()}),window.EditContext&&M.android&&e.constructor.EDIT_CONTEXT!==!1&&!(M.chrome&&M.chrome_version<126)&&(this.editContext=new t0(e),e.state.facet(bt)&&(e.contentDOM.editContext=this.editContext.editContext)),Nr&&(this.onCharData=t=>{this.queue.push({target:t.target,type:"characterData",oldValue:t.prevValue}),this.flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("print")),typeof ResizeObserver=="function"&&(this.resizeScroll=new ResizeObserver(()=>{var t;((t=this.view.docView)===null||t===void 0?void 0:t.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(e.scrollDOM)),this.addWindowListeners(this.win=e.win),this.start(),typeof IntersectionObserver=="function"&&(this.intersection=new IntersectionObserver(t=>{this.parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),t.length>0&&t[t.length-1].intersectionRatio>0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(t=>{t.length>0&&t[t.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),this.readSelectionRange()}onScrollChanged(e){this.view.inputState.runHandlers("scroll",e),this.intersecting&&this.view.measure()}onScroll(e){this.intersecting&&this.flush(this.pendingRecords().length>0),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(e)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},50))}onPrint(e){(e.type=="change"||!e.type)&&!e.matches||(this.view.viewState.printing=!0,this.view.measure(),setTimeout(()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(e){if(this.gapIntersection&&(e.length!=this.gaps.length||this.gaps.some((t,n)=>t!=e[n]))){this.gapIntersection.disconnect();for(let t of e)this.gapIntersection.observe(t);this.gaps=e}}onSelectionChange(e){let t=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)return;let{view:n}=this,s=this.selectionRange;if(n.state.facet(bt)?n.root.activeElement!=this.dom:!ii(this.dom,s))return;let r=s.anchorNode&&n.docView.tile.nearest(s.anchorNode);if(r&&r.isWidget()&&r.widget.ignoreEvent(e)){t||(this.selectionChanged=!1);return}(M.ie&&M.ie_version<=11||M.android&&M.chrome)&&!n.state.selection.main.empty&&s.focusNode&&si(s.focusNode,s.focusOffset,s.anchorNode,s.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:e}=this,t=fi(e.root);if(!t)return!1;let n=M.safari&&e.root.nodeType==11&&e.root.activeElement==this.dom&&e0(this.view,t)||t;if(!n||this.selectionRange.eq(n))return!1;let s=ii(this.dom,n);return s&&!this.selectionChanged&&e.inputState.lastFocusTime>Date.now()-200&&e.inputState.lastTouchTime<Date.now()-300&&Lm(this.dom,n)?(this.view.inputState.lastFocusTime=0,e.docView.updateSelection(),!1):(this.selectionRange.setRange(n),s&&(this.selectionChanged=!0),!0)}setSelectionRange(e,t){this.selectionRange.set(e.node,e.offset,t.node,t.offset),this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=-1;let e=0,t=null;for(let n=this.dom;n;)if(he(n))!t&&e<this.scrollTargets.length&&this.scrollTargets[e]==n?e++:t||(t=this.scrollTargets.slice(0,e)),t&&t.push(n),n=n.assignedSlot||n.parentNode;else if(n.nodeType==11)n=n.host;else break;if(e<this.scrollTargets.length&&!t&&(t=this.scrollTargets.slice(0,e)),t){for(let n of this.scrollTargets)n.removeEventListener("scroll",this.onScroll);for(let n of this.scrollTargets=t)n.addEventListener("scroll",this.onScroll)}}ignore(e){if(!this.active)return e();try{return this.stop(),e()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(this.dom,Qg),Nr&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&(this.active=!1,this.observer.disconnect(),Nr&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(e,t){var n;if(!this.delayedAndroidKey){let s=()=>{let r=this.delayedAndroidKey;r&&(this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=r.keyCode,this.view.inputState.lastKeyTime=Date.now(),!this.flush()&&r.force&&vn(this.dom,r.key,r.keyCode))};this.flushingAndroidKey=this.view.win.requestAnimationFrame(s)}(!this.delayedAndroidKey||e=="Enter")&&(this.delayedAndroidKey={key:e,keyCode:t,force:this.lastChange<Date.now()-50||!!(!((n=this.delayedAndroidKey)===null||n===void 0)&&n.force)})}clearDelayedAndroidKey(){this.win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}processRecords(){let e=this.pendingRecords();e.length&&(this.queue=[]);let t=-1,n=-1,s=!1;for(let r of e){let o=this.readMutation(r);o&&(o.typeOver&&(s=!0),t==-1?{from:t,to:n}=o:(t=Math.min(o.from,t),n=Math.max(o.to,n)))}return{from:t,to:n,typeOver:s}}readChange(){let{from:e,to:t,typeOver:n}=this.processRecords(),s=this.selectionChanged&&ii(this.dom,this.selectionRange);if(e<0&&!s)return null;e>-1&&(this.lastChange=Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let r=new bg(this.view,e,t,n);return this.view.docView.domChanged={newSel:r.newSel?r.newSel.main:null},r}flush(e=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;e&&this.readSelectionRange();let t=this.selectionChanged,n=this.readChange();if(!n)return this.view.requestMeasure(),!1;let s=this.view.state,r=Ou(this.view,n);return this.view.state==s&&(n.domChanged||t)&&this.view.update([]),r}readMutation(e){let t=this.view.docView.tile.nearest(e.target);if(!t||t.isWidget())return null;if(t.markDirty(e.type=="attributes"),e.type=="childList"){let n=ih(t,e.previousSibling||e.target.previousSibling,-1),s=ih(t,e.nextSibling||e.target.nextSibling,1);return{from:n?t.posAfter(n):t.posAtStart,to:s?t.posBefore(s):t.posAtEnd,typeOver:!1}}else return e.type=="characterData"?{from:t.posAtStart,to:t.posAtEnd,typeOver:e.target.nodeValue==e.oldValue}:null}setWindow(e){e!=this.win&&(this.removeWindowListeners(this.win),this.win=e,this.addWindowListeners(this.win))}addWindowListeners(e){e.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):e.addEventListener("beforeprint",this.onPrint),e.addEventListener("scroll",this.onScroll),e.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(e){e.removeEventListener("scroll",this.onScroll),e.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):e.removeEventListener("beforeprint",this.onPrint),e.document.removeEventListener("selectionchange",this.onSelectionChange)}update(e){this.editContext&&(this.editContext.update(e),e.startState.facet(bt)!=e.state.facet(bt)&&(e.view.contentDOM.editContext=e.state.facet(bt)?this.editContext.editContext:null))}destroy(){var e,t,n;this.stop(),(e=this.intersection)===null||e===void 0||e.disconnect(),(t=this.gapIntersection)===null||t===void 0||t.disconnect(),(n=this.resizeScroll)===null||n===void 0||n.disconnect();for(let s of this.scrollTargets)s.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.destroy())}}function ih(i,e,t){for(;e;){let n=Q.get(e);if(n&&n.parent==i)return n;let s=e.parentNode;e=s!=i.dom?s:t>0?e.nextSibling:e.previousSibling}return null}function sh(i,e){let t=e.startContainer,n=e.startOffset,s=e.endContainer,r=e.endOffset,o=i.docView.domAtPos(i.state.selection.main.anchor,1);return si(o.node,o.offset,s,r)&&([t,n,s,r]=[s,r,t,n]),{anchorNode:t,anchorOffset:n,focusNode:s,focusOffset:r}}function e0(i,e){if(e.getComposedRanges){let s=e.getComposedRanges(i.root)[0];if(s)return sh(i,s)}let t=null;function n(s){s.preventDefault(),s.stopImmediatePropagation(),t=s.getTargetRanges()[0]}return i.contentDOM.addEventListener("beforeinput",n,!0),i.dom.ownerDocument.execCommand("indent"),i.contentDOM.removeEventListener("beforeinput",n,!0),t?sh(i,t):null}class t0{constructor(e){this.from=0,this.to=0,this.pendingContextChange=null,this.handlers=Object.create(null),this.composing=null,this.resetRange(e.state);let t=this.editContext=new window.EditContext({text:e.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,e.state.selection.main.anchor))),selectionEnd:this.toContextPos(e.state.selection.main.head)});this.handlers.textupdate=n=>{let s=e.state.selection.main,{anchor:r,head:o}=s,l=this.toEditorPos(n.updateRangeStart),a=this.toEditorPos(n.updateRangeEnd);e.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:n.updateRangeStart,editorBase:l,drifted:!1});let h=a-l>n.text.length;l==this.from&&r<this.from?l=r:a==this.to&&r>this.to&&(a=r);let c=Ru(e.state.sliceDoc(l,a),n.text,(h?s.from:s.to)-l,h?"end":null);if(!c){let f=_.single(this.toEditorPos(n.selectionStart),this.toEditorPos(n.selectionEnd));Wo(f,s)||e.dispatch({selection:f,userEvent:"select"});return}let u={from:c.from+l,to:c.toA+l,insert:q.of(n.text.slice(c.from,c.toB).split(`
`))};if((M.mac||M.android)&&u.from==o-1&&/^\. ?$/.test(n.text)&&e.contentDOM.getAttribute("autocorrect")=="off"&&(u={from:l,to:a,insert:q.of([n.text.replace("."," ")])}),this.pendingContextChange=u,!e.state.readOnly){let f=this.to-this.from+(u.to-u.from+u.insert.length);Wl(e,u,_.single(this.toEditorPos(n.selectionStart,f),this.toEditorPos(n.selectionEnd,f)))}this.pendingContextChange&&(this.revertPending(e.state),this.setSelection(e.state)),u.from<u.to&&!u.insert.length&&e.inputState.composing>=0&&!/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0,n.updateRangeStart-1),Math.min(t.text.length,n.updateRangeStart+1)))&&this.handlers.compositionend(n)},this.handlers.characterboundsupdate=n=>{let s=[],r=null;for(let o=this.toEditorPos(n.rangeStart),l=this.toEditorPos(n.rangeEnd);o<l;o++){let a=e.coordsForChar(o);r=a&&new DOMRect(a.left,a.top,a.right-a.left,a.bottom-a.top)||r||new DOMRect,s.push(r)}t.updateCharacterBounds(n.rangeStart,s)},this.handlers.textformatupdate=n=>{let s=[];for(let r of n.getTextFormats()){let o=r.underlineStyle,l=r.underlineThickness;if(!/none/i.test(o)&&!/none/i.test(l)){let a=this.toEditorPos(r.rangeStart),h=this.toEditorPos(r.rangeEnd);if(a<h){let c=`text-decoration: underline ${/^[a-z]/.test(o)?o+" ":o=="Dashed"?"dashed ":o=="Squiggle"?"wavy ":""}${/thin/i.test(l)?1:2}px`;s.push(L.mark({attributes:{style:c}}).range(a,h))}}}e.dispatch({effects:ku.of(L.set(s))})},this.handlers.compositionstart=()=>{e.inputState.composing<0&&(e.inputState.composing=0,e.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(e.inputState.composing=-1,e.inputState.compositionFirstChange=null,this.composing){let{drifted:n}=this.composing;this.composing=null,n&&this.reset(e.state)}};for(let n in this.handlers)t.addEventListener(n,this.handlers[n]);this.measureReq={read:n=>{let s=fi(n.root);s&&s.rangeCount&&this.editContext.updateSelectionBounds(s.getRangeAt(0).getBoundingClientRect())}}}applyEdits(e){let t=0,n=!1,s=this.pendingContextChange;return e.changes.iterChanges((r,o,l,a,h)=>{if(n)return;let c=h.length-(o-r);if(s&&o>=s.to)if(s.from==r&&s.to==o&&s.insert.eq(h)){s=this.pendingContextChange=null,t+=c,this.to+=c;return}else s=null,this.revertPending(e.state);if(r+=t,o+=t,o<=this.from)this.from+=c,this.to+=c;else if(r<this.to){if(r<this.from||o>this.to||this.to-this.from+h.length>3e4){n=!0;return}this.editContext.updateText(this.toContextPos(r),this.toContextPos(o),h.toString()),this.to+=c}t+=c}),s&&!n&&this.revertPending(e.state),!n}update(e){let t=this.pendingContextChange,n=e.startState.selection.main;this.composing&&(this.composing.drifted||!e.changes.touchesRange(n.from,n.to)&&e.transactions.some(s=>!s.isUserEvent("input.type")&&s.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=e.changes.mapPos(this.composing.editorBase)):!this.applyEdits(e)||!this.rangeIsValid(e.state)?(this.pendingContextChange=null,this.reset(e.state)):(e.docChanged||e.selectionSet||t)&&this.setSelection(e.state),(e.geometryChanged||e.docChanged||e.selectionSet)&&e.view.requestMeasure(this.measureReq)}resetRange(e){let{head:t}=e.selection.main;this.from=Math.max(0,t-1e4),this.to=Math.min(e.doc.length,t+1e4)}reset(e){this.resetRange(e),this.editContext.updateText(0,this.editContext.text.length,e.doc.sliceString(this.from,this.to)),this.setSelection(e)}revertPending(e){let t=this.pendingContextChange;this.pendingContextChange=null,this.editContext.updateText(this.toContextPos(t.from),this.toContextPos(t.from+t.insert.length),e.doc.sliceString(t.from,t.to))}setSelection(e){let{main:t}=e.selection,n=this.toContextPos(Math.max(this.from,Math.min(this.to,t.anchor))),s=this.toContextPos(t.head);(this.editContext.selectionStart!=n||this.editContext.selectionEnd!=s)&&this.editContext.updateSelection(n,s)}rangeIsValid(e){let{head:t}=e.selection.main;return!(this.from>0&&t-this.from<500||this.to<e.doc.length&&this.to-t<500||this.to-this.from>1e4*3)}toEditorPos(e,t=this.to-this.from){e=Math.min(e,t);let n=this.composing;return n&&n.drifted?n.editorBase+(e-n.contextBase):e+this.from}toContextPos(e){let t=this.composing;return t&&t.drifted?t.contextBase+(e-t.editorBase):e-this.from}destroy(){for(let e in this.handlers)this.editContext.removeEventListener(e,this.handlers[e])}}class C{get state(){return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.defaultView||window}constructor(e={}){var t;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs={},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.clearAnnouncement=-1,this.contentDOM=document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className="cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),e.parent&&e.parent.appendChild(this.dom);let{dispatch:n}=e;this.dispatchTransactions=e.dispatchTransactions||n&&(s=>s.forEach(r=>n(r,this)))||(s=>this.update(s)),this.dispatch=this.dispatch.bind(this),this._root=e.root||Tm(e.parent)||document,this.viewState=new th(this,e.state||$.create(e)),e.scrollTo&&e.scrollTo.is(Pi)&&(this.viewState.scrollTarget=e.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(mn).map(s=>new Lr(s));for(let s of this.plugins)s.update(this);this.observer=new Zg(this),this.inputState=new xg(this),this.inputState.ensureHandlers(this.plugins),this.docView=new $a(this),this.mountStyles(),this.updateAttrs(),this.updateState=0,this.requestMeasure(),!((t=document.fonts)===null||t===void 0)&&t.ready&&document.fonts.ready.then(()=>{this.viewState.mustMeasureContent="refresh",this.requestMeasure()})}dispatch(...e){let t=e.length==1&&e[0]instanceof se?e:e.length==1&&Array.isArray(e[0])?e[0]:[this.state.update(...e)];this.dispatchTransactions(t,this)}update(e){if(this.updateState!=0)throw new Error("Calls to EditorView.update are not allowed while an update is in progress");let t=!1,n=!1,s,r=this.state;for(let f of e){if(f.startState!=r)throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");r=f.state}if(this.destroyed){this.viewState.state=r;return}let o=this.hasFocus,l=0,a=null;e.some(f=>f.annotation(Hu))?(this.inputState.notifiedFocused=o,l=1):o!=this.inputState.notifiedFocused&&(this.inputState.notifiedFocused=o,a=Fu(r,o),a||(l=1));let h=this.observer.delayedAndroidKey,c=null;if(h?(this.observer.clearDelayedAndroidKey(),c=this.observer.readChange(),(c&&!this.state.doc.eq(r.doc)||!this.state.selection.eq(r.selection))&&(c=null)):this.observer.clear(),r.facet($.phrases)!=this.state.facet($.phrases))return this.setState(r);s=Ss.create(this,r,e),s.flags|=l;let u=this.viewState.scrollTarget;try{this.updateState=2;for(let f of e){if(u&&(u=u.map(f.changes)),f.scrollIntoView){let{main:d}=f.state.selection,{x:p,y:m}=this.state.facet(C.cursorScrollMargin);u=new xn(d.empty?d:_.cursor(d.head,d.head>d.anchor?-1:1),"nearest","nearest",m,p)}for(let d of f.effects)d.is(Pi)&&(u=d.value.clip(this.state))}this.viewState.update(s,u),this.bidiCache=Ts.update(this.bidiCache,s.changes),s.empty||(this.updatePlugins(s),this.inputState.update(s)),t=this.docView.update(s),this.state.facet(Jn)!=this.styleModules&&this.mountStyles(),n=this.updateAttrs(),this.showAnnouncements(e),this.docView.updateSelection(t,e.some(f=>f.isUserEvent("select.pointer")))}finally{this.updateState=0}if(s.startState.facet(qi)!=s.state.facet(qi)&&(this.viewState.mustMeasureContent=!0),(t||n||u||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),t&&this.docViewUpdate(),!s.empty)for(let f of this.state.facet(Bo))try{f(s)}catch(d){Me(this.state,d,"update listener")}(a||c)&&Promise.resolve().then(()=>{a&&this.state==a.startState&&this.dispatch(a),c&&!Ou(this,c)&&h.force&&vn(this.contentDOM,h.key,h.keyCode)})}setState(e){if(this.updateState!=0)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.destroyed){this.viewState.state=e;return}this.updateState=2;let t=this.hasFocus;try{for(let n of this.plugins)n.destroy(this);this.viewState=new th(this,e),this.plugins=e.facet(mn).map(n=>new Lr(n)),this.pluginMap.clear();for(let n of this.plugins)n.update(this);this.docView.destroy(),this.docView=new $a(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}t&&this.focus(),this.requestMeasure()}updatePlugins(e){let t=e.startState.facet(mn),n=e.state.facet(mn);if(t!=n){let s=[];for(let r of n){let o=t.indexOf(r);if(o<0)s.push(new Lr(r));else{let l=this.plugins[o];l.mustUpdate=e,s.push(l)}}for(let r of this.plugins)r.mustUpdate!=e&&r.destroy(this);this.plugins=s,this.pluginMap.clear()}else for(let s of this.plugins)s.mustUpdate=e;for(let s=0;s<this.plugins.length;s++)this.plugins[s].update(this);t!=n&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let e of this.plugins){let t=e.value;if(t&&t.docViewUpdate)try{t.docViewUpdate(this)}catch(n){Me(this.state,n,"doc view update listener")}}}measure(e=!0){if(this.destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey){this.measureScheduled=-1,this.requestMeasure();return}this.measureScheduled=0,e&&this.observer.forceFlush();let t=null,n=this.viewState.scrollParent,s=this.viewState.getScrollOffset(),{scrollAnchorPos:r,scrollAnchorHeight:o,scaleY:l}=this.viewState;Math.abs(s-this.viewState.scrollOffset)>1&&(o=-1),this.viewState.scrollAnchorHeight=-1;try{for(let a=0;;a++){if(o<0){if(ru(n||this.win))r=-1,o=this.viewState.heightMap.height/this.viewState.scaleY;else{let p=this.viewState.scrollAnchorAt(s);r=p.from,o=p.top}l=this.viewState.scaleY}this.updateState=1;let h=this.viewState.measure();if(!h&&!this.measureRequests.length&&this.viewState.scrollTarget==null)break;if(a>5){console.warn(this.measureRequests.length?"Measure loop restarted more than 5 times":"Viewport failed to stabilize");break}let c=[];h&4||([this.measureRequests,c]=[c,this.measureRequests]);let u=c.map(p=>{try{return p.read(this)}catch(m){return Me(this.state,m),rh}}),f=Ss.create(this,this.state,[]),d=!1;f.flags|=h,t?t.flags|=h:t=f,this.updateState=2,f.empty||(this.updatePlugins(f),this.inputState.update(f),this.updateAttrs(),d=this.docView.update(f),d&&this.docViewUpdate());for(let p=0;p<c.length;p++)if(u[p]!=rh)try{let m=c[p];m.write&&m.write(u[p],this)}catch(m){Me(this.state,m)}if(d&&this.docView.updateSelection(!0),!f.viewportChanged&&this.measureRequests.length==0){if(this.viewState.editorHeight)if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),this.viewState.scrollTarget=null,o=-1;continue}else{let m=(r<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(r).top)/this.viewState.scaleY-o/l;if((m>1||m<-1)&&!(M.ios&&this.inputState.lastIOSMomentumScroll>Date.now()-100)&&(n==this.scrollDOM||this.hasFocus||Math.max(this.inputState.lastWheelEvent,this.inputState.lastTouchTime)>Date.now()-100)){s=s+m,n?r<0?n.scrollTop=n.scrollHeight:n.scrollTop+=m:this.win.scrollBy(0,m),o=-1;continue}}break}}}finally{this.updateState=0,this.measureScheduled=-1}if(t&&!t.empty)for(let a of this.state.facet(Bo))a(t)}get themeClasses(){return $o+" "+(this.state.facet(Vo)?zu:qu)+" "+this.state.facet(qi)}updateAttrs(){let e=oh(this,_u,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),t={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.state.facet(bt)?"true":"false",class:"cm-content",style:`${M.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multiline":"true"};this.state.readOnly&&(t["aria-readonly"]="true"),oh(this,Il,t);let n=this.observer.ignore(()=>{let s=Na(this.contentDOM,this.contentAttrs,t),r=Na(this.dom,this.editorAttrs,e);return s||r});return this.editorAttrs=e,this.contentAttrs=t,n}showAnnouncements(e){let t=!0;for(let n of e)for(let s of n.effects)if(s.is(C.announce)){t&&(this.announceDOM.textContent="",this.win.clearTimeout(this.clearAnnouncement),this.clearAnnouncement=this.win.setTimeout(()=>{this.announceDOM.textContent=" "},200),t=!1);let r=this.announceDOM.appendChild(document.createElement("div"));r.textContent=s.value}}mountStyles(){this.styleModules=this.state.facet(Jn);let e=this.state.facet(C.cspNonce);Nt.mount(this.root,this.styleModules.concat(Xg).reverse(),e?{nonce:e}:void 0)}readMeasured(){if(this.updateState==2)throw new Error("Reading the editor layout isn't allowed during an update");this.updateState==0&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(e){if(this.measureScheduled<0&&(this.measureScheduled=this.win.requestAnimationFrame(()=>this.measure())),e){if(this.measureRequests.indexOf(e)>-1)return;if(e.key!=null){for(let t=0;t<this.measureRequests.length;t++)if(this.measureRequests[t].key===e.key){this.measureRequests[t]=e;return}}this.measureRequests.push(e)}}plugin(e){let t=this.pluginMap.get(e);return(t===void 0||t&&t.plugin!=e)&&this.pluginMap.set(e,t=this.plugins.find(n=>n.plugin==e)||null),t&&t.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(e){return this.readMeasured(),this.viewState.elementAtHeight(e)}lineBlockAtHeight(e){return this.readMeasured(),this.viewState.lineBlockAtHeight(e)}get viewportLineBlocks(){return this.viewState.viewportLines}lineBlockAt(e){return this.viewState.lineBlockAt(e)}get contentHeight(){return this.viewState.contentHeight}moveByChar(e,t,n){return Br(this,e,qa(this,e,t,n))}moveByGroup(e,t){return Br(this,e,qa(this,e,t,n=>ug(this,e.head,n)))}visualLineSide(e,t){return t?_.cursor(e.to,1):_.cursor(e.from,-1)}moveToLineBoundary(e,t,n=!0){return cg(this,e,t,n)}moveVertically(e,t,n){return Br(this,e,fg(this,e,t,n))}domAtPos(e,t=1){return this.docView.domAtPos(e,t)}posAtDOM(e,t=0){return this.docView.posFromDOM(e,t)}posAtCoords(e,t=!0){this.readMeasured();let n=Po(this,e,t);return n&&n.pos}posAndSideAtCoords(e,t=!0){return this.readMeasured(),Po(this,e,t)}coordsAtPos(e,t=1){this.readMeasured();let n=this.state.doc.lineAt(e),s=this.bidiSpans(n),r=s[ot.find(s,e-n.from,-1,t)];return n.length&&(e==n.from&&t<0||e==n.to&&t>0)&&r.dir!=this.textDirectionAt(n.from)&&(e==n.to?(e=n.from+r.from,t=1):(e=n.from+r.to,t=-1)),this.docView.coordsAt(e,t,r.dir==j.RTL)}coordsForChar(e){return this.readMeasured(),this.docView.coordsForChar(e)}get defaultCharacterWidth(){return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){return this.viewState.defaultTextDirection}textDirectionAt(e){return!this.state.facet(yu)||e<this.viewport.from||e>this.viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(e))}get lineWrapping(){return this.viewState.heightOracle.lineWrapping}bidiSpans(e){if(e.length>n0)return uu(e.length);let t=this.textDirectionAt(e.from),n;for(let r of this.bidiCache)if(r.from==e.from&&r.dir==t&&(r.fresh||cu(r.isolates,n=Ha(this,e))))return r.order;n||(n=Ha(this,e));let s=Pm(e.text,t,n);return this.bidiCache.push(new Ts(e.from,e.to,t,n,!0,s)),s}get hasFocus(){var e;return(this.dom.ownerDocument.hasFocus()||M.safari&&((e=this.inputState)===null||e===void 0?void 0:e.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==this.contentDOM}focus(){this.observer.ignore(()=>{su(this.contentDOM),this.docView.updateSelection()})}setRoot(e){this._root!=e&&(this._root=e,this.observer.setWindow((e.nodeType==9?e:e.ownerDocument).defaultView||window),this.mountStyles())}destroy(){this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let e of this.plugins)e.destroy(this);this.plugins=[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.win.clearTimeout(this.clearAnnouncement),this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(e,t={}){var n,s,r,o;return Pi.of(new xn(typeof e=="number"?_.cursor(e):e,(n=t.y)!==null&&n!==void 0?n:"nearest",(s=t.x)!==null&&s!==void 0?s:"nearest",(r=t.yMargin)!==null&&r!==void 0?r:5,(o=t.xMargin)!==null&&o!==void 0?o:5))}scrollSnapshot(){let{scrollTop:e,scrollLeft:t}=this.scrollDOM,n=this.viewState.scrollAnchorAt(e);return Pi.of(new xn(_.cursor(n.from),"start","start",n.top-e,t,!0))}setTabFocusMode(e){e==null?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:typeof e=="boolean"?this.inputState.tabFocusMode=e?0:-1:this.inputState.tabFocusMode!=0&&(this.inputState.tabFocusMode=Date.now()+e)}static domEventHandlers(e){return ne.define(()=>({}),{eventHandlers:e})}static domEventObservers(e){return ne.define(()=>({}),{eventObservers:e})}static theme(e,t){let n=Nt.newName(),s=[qi.of(n),Jn.of(qo(`.${n}`,e))];return t&&t.dark&&s.push(Vo.of(!0)),s}static baseTheme(e){return St.lowest(Jn.of(qo("."+$o,e,Ku)))}static findFromDOM(e){var t;let n=e.querySelector(".cm-content"),s=n&&Q.get(n)||Q.get(e);return((t=s==null?void 0:s.root)===null||t===void 0?void 0:t.view)||null}}C.styleModule=Jn;C.inputHandler=bu;C.clipboardInputFilter=Rl;C.clipboardOutputFilter=Bl;C.scrollHandler=xu;C.focusChangeEffect=wu;C.perLineTextDirection=yu;C.exceptionSink=gu;C.updateListener=Bo;C.editable=bt;C.mouseSelectionStyle=mu;C.dragMovesSelection=pu;C.clickAddsSelectionRange=du;C.decorations=nr;C.blockWrappers=Su;C.outerDecorations=Nl;C.atomicRanges=Ei;C.bidiIsolatedRanges=Cu;C.cursorScrollMargin=T.define({combine:i=>{let e=5,t=5;for(let n of i)typeof n=="number"?e=t=n:{x:e,y:t}=n;return{x:e,y:t}}});C.scrollMargins=Mu;C.darkTheme=Vo;C.cspNonce=T.define({combine:i=>i.length?i[0]:""});C.contentAttributes=Il;C.editorAttributes=_u;C.lineWrapping=C.contentAttributes.of({class:"cm-lineWrapping"});C.announce=P.define();const n0=4096,rh={};class Ts{constructor(e,t,n,s,r,o){this.from=e,this.to=t,this.dir=n,this.isolates=s,this.fresh=r,this.order=o}static update(e,t){if(t.empty&&!e.some(r=>r.fresh))return e;let n=[],s=e.length?e[e.length-1].dir:j.LTR;for(let r=Math.max(0,e.length-10);r<e.length;r++){let o=e[r];o.dir==s&&!t.touchesRange(o.from,o.to)&&n.push(new Ts(t.mapPos(o.from,1),t.mapPos(o.to,-1),o.dir,o.isolates,!1,o.order))}return n}}function oh(i,e,t){for(let n=i.state.facet(e),s=n.length-1;s>=0;s--){let r=n[s],o=typeof r=="function"?r(i):r;o&&Ll(o,t)}return t}const i0=M.mac?"mac":M.windows?"win":M.linux?"linux":"key";function s0(i,e){const t=i.split(/-(?!$)/);let n=t[t.length-1];n=="Space"&&(n=" ");let s,r,o,l;for(let a=0;a<t.length-1;++a){const h=t[a];if(/^(cmd|meta|m)$/i.test(h))l=!0;else if(/^a(lt)?$/i.test(h))s=!0;else if(/^(c|ctrl|control)$/i.test(h))r=!0;else if(/^s(hift)?$/i.test(h))o=!0;else if(/^mod$/i.test(h))e=="mac"?l=!0:r=!0;else throw new Error("Unrecognized modifier name: "+h)}return s&&(n="Alt-"+n),r&&(n="Ctrl-"+n),l&&(n="Meta-"+n),o&&(n="Shift-"+n),n}function zi(i,e,t){return e.altKey&&(i="Alt-"+i),e.ctrlKey&&(i="Ctrl-"+i),e.metaKey&&(i="Meta-"+i),t!==!1&&e.shiftKey&&(i="Shift-"+i),i}const r0=St.default(C.domEventHandlers({keydown(i,e){return ju(Uu(e.state),i,e,"editor")}})),In=T.define({enables:r0}),lh=new WeakMap;function Uu(i){let e=i.facet(In),t=lh.get(e);return t||lh.set(e,t=a0(e.reduce((n,s)=>n.concat(s),[]))),t}function o0(i,e,t){return ju(Uu(i.state),e,i,t)}let Lt=null;const l0=4e3;function a0(i,e=i0){let t=Object.create(null),n=Object.create(null),s=(o,l)=>{let a=n[o];if(a==null)n[o]=l;else if(a!=l)throw new Error("Key binding "+o+" is used both as a regular binding and as a multi-stroke prefix")},r=(o,l,a,h,c)=>{var u,f;let d=t[o]||(t[o]=Object.create(null)),p=l.split(/ (?!$)/).map(b=>s0(b,e));for(let b=1;b<p.length;b++){let x=p.slice(0,b).join(" ");s(x,!0),d[x]||(d[x]={preventDefault:!0,stopPropagation:!1,run:[y=>{let v=Lt={view:y,prefix:x,scope:o};return setTimeout(()=>{Lt==v&&(Lt=null)},l0),!0}]})}let m=p.join(" ");s(m,!1);let g=d[m]||(d[m]={preventDefault:!1,stopPropagation:!1,run:((f=(u=d._any)===null||u===void 0?void 0:u.run)===null||f===void 0?void 0:f.slice())||[]});a&&g.run.push(a),h&&(g.preventDefault=!0),c&&(g.stopPropagation=!0)};for(let o of i){let l=o.scope?o.scope.split(" "):["editor"];if(o.any)for(let h of l){let c=t[h]||(t[h]=Object.create(null));c._any||(c._any={preventDefault:!1,stopPropagation:!1,run:[]});let{any:u}=o;for(let f in c)c[f].run.push(d=>u(d,zo))}let a=o[e]||o.key;if(a)for(let h of l)r(h,a,o.run,o.preventDefault,o.stopPropagation),o.shift&&r(h,"Shift-"+a,o.shift,o.preventDefault,o.stopPropagation)}return t}let zo=null;function ju(i,e,t,n){zo=e;let s=km(e),r=Se(s,0),o=st(r)==s.length&&s!=" ",l="",a=!1,h=!1,c=!1;Lt&&Lt.view==t&&Lt.scope==n&&(l=Lt.prefix+" ",Iu.indexOf(e.keyCode)<0&&(h=!0,Lt=null));let u=new Set,f=g=>{if(g){for(let b of g.run)if(!u.has(b)&&(u.add(b),b(t)))return g.stopPropagation&&(c=!0),!0;g.preventDefault&&(g.stopPropagation&&(c=!0),h=!0)}return!1},d=i[n],p,m;return d&&(f(d[l+zi(s,e,!o)])?a=!0:o&&(e.altKey||e.metaKey||e.ctrlKey)&&!(M.windows&&e.ctrlKey&&e.altKey)&&!(M.mac&&e.altKey&&!(e.ctrlKey||e.metaKey))&&(p=Pt[e.keyCode])&&p!=s?(f(d[l+zi(p,e,!0)])||e.shiftKey&&(m=ci[e.keyCode])!=s&&m!=p&&f(d[l+zi(m,e,!1)]))&&(a=!0):o&&e.shiftKey&&f(d[l+zi(s,e,!0)])&&(a=!0),!a&&f(d._any)&&(a=!0)),h&&(a=!0),a&&c&&e.stopPropagation(),zo=null,a}class Zt{constructor(e,t,n,s,r){this.className=e,this.left=t,this.top=n,this.width=s,this.height=r}draw(){let e=document.createElement("div");return e.className=this.className,this.adjust(e),e}update(e,t){return t.className!=this.className?!1:(this.adjust(e),!0)}adjust(e){e.style.left=this.left+"px",e.style.top=this.top+"px",this.width!=null&&(e.style.width=this.width+"px"),e.style.height=this.height+"px"}eq(e){return this.left==e.left&&this.top==e.top&&this.width==e.width&&this.height==e.height&&this.className==e.className}static forRange(e,t,n){if(n.empty){let s=e.coordsAtPos(n.head,n.assoc||1);if(!s)return[];let r=Gu(e);return[new Zt(t,s.left-r.left,s.top-r.top,null,s.bottom-s.top)]}else return h0(e,t,n)}}function Gu(i){let e=i.scrollDOM.getBoundingClientRect();return{left:(i.textDirection==j.LTR?e.left:e.right-i.scrollDOM.clientWidth*i.scaleX)-i.scrollDOM.scrollLeft*i.scaleX,top:e.top-i.scrollDOM.scrollTop*i.scaleY}}function ah(i,e,t,n){let s=i.coordsAtPos(e,t*2);if(!s)return n;let r=i.dom.getBoundingClientRect(),o=(s.top+s.bottom)/2,l=i.posAtCoords({x:r.left+1,y:o}),a=i.posAtCoords({x:r.right-1,y:o});return l==null||a==null?n:{from:Math.max(n.from,Math.min(l,a)),to:Math.min(n.to,Math.max(l,a))}}function h0(i,e,t){if(t.to<=i.viewport.from||t.from>=i.viewport.to)return[];let n=Math.max(t.from,i.viewport.from),s=Math.min(t.to,i.viewport.to),r=i.textDirection==j.LTR,o=i.contentDOM,l=o.getBoundingClientRect(),a=Gu(i),h=o.querySelector(".cm-line"),c=h&&window.getComputedStyle(h),u=l.left+(c?parseInt(c.paddingLeft)+Math.min(0,parseInt(c.textIndent)):0),f=l.right-(c?parseInt(c.paddingRight):0),d=No(i,n,1),p=No(i,s,-1),m=d.type==me.Text?d:null,g=p.type==me.Text?p:null;if(m&&(i.lineWrapping||d.widgetLineBreaks)&&(m=ah(i,n,1,m)),g&&(i.lineWrapping||p.widgetLineBreaks)&&(g=ah(i,s,-1,g)),m&&g&&m.from==g.from&&m.to==g.to)return x(y(t.from,t.to,m));{let w=m?y(t.from,null,m):v(d,!1),S=g?y(null,t.to,g):v(p,!0),k=[];return(m||d).to<(g||p).from-(m&&g?1:0)||d.widgetLineBreaks>1&&w.bottom+i.defaultLineHeight/2<S.top?k.push(b(u,w.bottom,f,S.top)):w.bottom<S.top&&i.elementAtHeight((w.bottom+S.top)/2).type==me.Text&&(w.bottom=S.top=(w.bottom+S.top)/2),x(w).concat(k).concat(x(S))}function b(w,S,k,R){return new Zt(e,w-a.left,S-a.top,Math.max(0,k-w),R-S)}function x({top:w,bottom:S,horizontal:k}){let R=[];for(let I=0;I<k.length;I+=2)R.push(b(k[I],w,k[I+1],S));return R}function y(w,S,k){let R=1e9,I=-1e9,H=[];function N(W,z,ce,X,Ye){let ue=i.coordsAtPos(W,W==k.to?-2:2),Oe=i.coordsAtPos(ce,ce==k.from?2:-2);!ue||!Oe||(R=Math.min(ue.top,Oe.top,R),I=Math.max(ue.bottom,Oe.bottom,I),Ye==j.LTR?H.push(r&&z?u:ue.left,r&&X?f:Oe.right):H.push(!r&&X?u:Oe.left,!r&&z?f:ue.right))}let D=w??k.from,B=S??k.to;for(let W of i.visibleRanges)if(W.to>D&&W.from<B)for(let z=Math.max(W.from,D),ce=Math.min(W.to,B);;){let X=i.state.doc.lineAt(z);for(let Ye of i.bidiSpans(X)){let ue=Ye.from+X.from,Oe=Ye.to+X.from;if(ue>=ce)break;Oe>z&&N(Math.max(ue,z),w==null&&ue<=D,Math.min(Oe,ce),S==null&&Oe>=B,Ye.dir)}if(z=X.to+1,z>=ce)break}return H.length==0&&N(D,w==null,B,S==null,i.textDirection),{top:R,bottom:I,horizontal:H}}function v(w,S){let k=l.top+(S?w.top:w.bottom);return{top:k,bottom:k,horizontal:[]}}}function c0(i,e){return i.constructor==e.constructor&&i.eq(e)}class u0{constructor(e,t){this.view=e,this.layer=t,this.drawn=[],this.scaleX=1,this.scaleY=1,this.measureReq={read:this.measure.bind(this),write:this.draw.bind(this)},this.dom=e.scrollDOM.appendChild(document.createElement("div")),this.dom.classList.add("cm-layer"),t.above&&this.dom.classList.add("cm-layer-above"),t.class&&this.dom.classList.add(t.class),this.scale(),this.dom.setAttribute("aria-hidden","true"),this.setOrder(e.state),e.requestMeasure(this.measureReq),t.mount&&t.mount(this.dom,e)}update(e){e.startState.facet(us)!=e.state.facet(us)&&this.setOrder(e.state),(this.layer.update(e,this.dom)||e.geometryChanged)&&(this.scale(),e.view.requestMeasure(this.measureReq))}docViewUpdate(e){this.layer.updateOnDocViewUpdate!==!1&&e.requestMeasure(this.measureReq)}setOrder(e){let t=0,n=e.facet(us);for(;t<n.length&&n[t]!=this.layer;)t++;this.dom.style.zIndex=String((this.layer.above?150:-1)-t)}measure(){return this.layer.markers(this.view)}scale(){let{scaleX:e,scaleY:t}=this.view;(e!=this.scaleX||t!=this.scaleY)&&(this.scaleX=e,this.scaleY=t,this.dom.style.transform=`scale(${1/e}, ${1/t})`)}draw(e){if(e.length!=this.drawn.length||e.some((t,n)=>!c0(t,this.drawn[n]))){let t=this.dom.firstChild,n=0;for(let s of e)s.update&&t&&s.constructor&&this.drawn[n].constructor&&s.update(t,this.drawn[n])?(t=t.nextSibling,n++):this.dom.insertBefore(s.draw(),t);for(;t;){let s=t.nextSibling;t.remove(),t=s}this.drawn=e,M.webkit&&(this.dom.style.display=this.dom.firstChild?"":"none")}}destroy(){this.layer.destroy&&this.layer.destroy(this.dom,this.view),this.dom.remove()}}const us=T.define();function Yu(i){return[ne.define(e=>new u0(e,i)),us.of(i)]}const Ko=!M.ios,Nn=T.define({combine(i){return dt(i,{cursorBlinkRate:1200,drawRangeCursor:!0,iosSelectionHandles:!0},{cursorBlinkRate:(e,t)=>Math.min(e,t),drawRangeCursor:(e,t)=>e||t})}});function f0(i={}){return[Nn.of(i),d0,p0,g0,vu.of(!0)]}function Ju(i){return i.startState.facet(Nn)!=i.state.facet(Nn)}const d0=Yu({above:!0,markers(i){let{state:e}=i,t=e.facet(Nn),n=[];for(let s of e.selection.ranges){let r=s==e.selection.main;if(s.empty||t.drawRangeCursor&&!(r&&M.ios&&t.iosSelectionHandles)){let o=r?"cm-cursor cm-cursor-primary":"cm-cursor cm-cursor-secondary",l=s.empty?s:_.cursor(s.head,s.assoc);for(let a of Zt.forRange(i,o,l))n.push(a)}}return n},update(i,e){i.transactions.some(n=>n.selection)&&(e.style.animationName=e.style.animationName=="cm-blink"?"cm-blink2":"cm-blink");let t=Ju(i);return t&&hh(i.state,e),i.docChanged||i.selectionSet||t},mount(i,e){hh(e.state,i)},class:"cm-cursorLayer"});function hh(i,e){e.style.animationDuration=i.facet(Nn).cursorBlinkRate+"ms"}const p0=Yu({above:!1,markers(i){let e=[],{main:t,ranges:n}=i.state.selection;for(let s of n)if(!s.empty&&(Ko||s!=t))for(let r of Zt.forRange(i,"cm-selectionBackground",s))e.push(r);if(M.ios&&!t.empty&&i.state.facet(Nn).iosSelectionHandles){for(let s of Zt.forRange(i,"cm-selectionHandle cm-selectionHandle-start",_.cursor(t.from,1)))e.push(s);for(let s of Zt.forRange(i,"cm-selectionHandle cm-selectionHandle-end",_.cursor(t.to,1)))e.push(s)}return e},update(i,e){return i.docChanged||i.selectionSet||i.viewportChanged||Ju(i)},class:"cm-selectionLayer"}),m0=M.gecko&&M.gecko_version==153?"#ffffff01":"transparent",g0=St.highest(C.theme({".cm-line":{...Ko?{"& ::selection, &::selection":{backgroundColor:`${m0} !important`}}:{},caretColor:"transparent !important"},".cm-content":{caretColor:"transparent !important","& :focus":{caretColor:"initial !important",...Ko?{"&::selection, & ::selection":{backgroundColor:"Highlight !important"}}:{}}}})),Xu=P.define({map(i,e){return i==null?null:e.mapPos(i)}}),Qn=Z.define({create(){return null},update(i,e){return i!=null&&(i=e.changes.mapPos(i)),e.effects.reduce((t,n)=>n.is(Xu)?n.value:t,i)}}),b0=ne.fromClass(class{constructor(i){this.view=i,this.cursor=null,this.measureReq={read:this.readPos.bind(this),write:this.drawCursor.bind(this)}}update(i){var e;let t=i.state.field(Qn);t==null?this.cursor!=null&&((e=this.cursor)===null||e===void 0||e.remove(),this.cursor=null):(this.cursor||(this.cursor=this.view.scrollDOM.appendChild(document.createElement("div")),this.cursor.className="cm-dropCursor"),(i.startState.field(Qn)!=t||i.docChanged||i.geometryChanged)&&this.view.requestMeasure(this.measureReq))}readPos(){let{view:i}=this,e=i.state.field(Qn),t=e!=null&&i.coordsAtPos(e);if(!t)return null;let n=i.scrollDOM.getBoundingClientRect();return{left:t.left-n.left+i.scrollDOM.scrollLeft*i.scaleX,top:t.top-n.top+i.scrollDOM.scrollTop*i.scaleY,height:t.bottom-t.top}}drawCursor(i){if(this.cursor){let{scaleX:e,scaleY:t}=this.view;i?(this.cursor.style.left=i.left/e+"px",this.cursor.style.top=i.top/t+"px",this.cursor.style.height=i.height/t+"px"):this.cursor.style.left="-100000px"}}destroy(){this.cursor&&this.cursor.remove()}setDropPos(i){this.view.state.field(Qn)!=i&&this.view.dispatch({effects:Xu.of(i)})}},{eventObservers:{dragover(i){this.setDropPos(this.view.posAtCoords({x:i.clientX,y:i.clientY}))},dragleave(i){(i.target==this.view.contentDOM||!this.view.contentDOM.contains(i.relatedTarget))&&this.setDropPos(null)},dragend(){this.setDropPos(null)},drop(){this.setDropPos(null)}}});function w0(){return[Qn,b0]}function ch(i,e,t,n,s){e.lastIndex=0;for(let r=i.iterRange(t,n),o=t,l;!r.next().done;o+=r.value.length)if(!r.lineBreak)for(;l=e.exec(r.value);)s(o+l.index,l)}function y0(i,e){let t=i.visibleRanges;if(t.length==1&&t[0].from==i.viewport.from&&t[0].to==i.viewport.to)return t;let n=[];for(let{from:s,to:r}of t)s=Math.max(i.state.doc.lineAt(s).from,s-e),r=Math.min(i.state.doc.lineAt(r).to,r+e),n.length&&n[n.length-1].to>=s?n[n.length-1].to=r:n.push({from:s,to:r});return n}class v0{constructor(e){const{regexp:t,decoration:n,decorate:s,boundary:r,maxLength:o=1e3}=e;if(!t.global)throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");if(this.regexp=t,s)this.addMatch=(l,a,h,c)=>s(c,h,h+l[0].length,l,a);else if(typeof n=="function")this.addMatch=(l,a,h,c)=>{let u=n(l,a,h);u&&c(h,h+l[0].length,u)};else if(n)this.addMatch=(l,a,h,c)=>c(h,h+l[0].length,n);else throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");this.boundary=r,this.maxLength=o}createDeco(e){let t=new ft,n=t.add.bind(t);for(let{from:s,to:r}of y0(e,this.maxLength))ch(e.state.doc,this.regexp,s,r,(o,l)=>this.addMatch(l,e,o,n));return t.finish()}updateDeco(e,t){let n=1e9,s=-1;return e.docChanged&&e.changes.iterChanges((r,o,l,a)=>{a>=e.view.viewport.from&&l<=e.view.viewport.to&&(n=Math.min(l,n),s=Math.max(a,s))}),e.viewportMoved||s-n>1e3?this.createDeco(e.view):s>-1?this.updateRange(e.view,t.map(e.changes),n,s):t}updateRange(e,t,n,s){for(let r of e.visibleRanges){let o=Math.max(r.from,n),l=Math.min(r.to,s);if(l>=o){let a=e.state.doc.lineAt(o),h=a.to<l?e.state.doc.lineAt(l):a,c=Math.max(r.from,a.from),u=Math.min(r.to,h.to);if(this.boundary){for(;o>a.from;o--)if(this.boundary.test(a.text[o-1-a.from])){c=o;break}for(;l<h.to;l++)if(this.boundary.test(h.text[l-h.from])){u=l;break}}let f=[],d,p=(m,g,b)=>f.push(b.range(m,g));if(a==h)for(this.regexp.lastIndex=c-a.from;(d=this.regexp.exec(a.text))&&d.index<u-a.from;)this.addMatch(d,e,d.index+a.from,p);else ch(e.state.doc,this.regexp,c,u,(m,g)=>this.addMatch(g,e,m,p));t=t.update({filterFrom:c,filterTo:u,filter:(m,g)=>m<c||g>u,add:f})}}return t}}const Uo=/x/.unicode!=null?"gu":"g",x0=new RegExp(`[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩\uFEFF￹-￼]`,Uo),k0={0:"null",7:"bell",8:"backspace",10:"newline",11:"vertical tab",13:"carriage return",27:"escape",8203:"zero width space",8204:"zero width non-joiner",8205:"zero width joiner",8206:"left-to-right mark",8207:"right-to-left mark",8232:"line separator",8237:"left-to-right override",8238:"right-to-left override",8294:"left-to-right isolate",8295:"right-to-left isolate",8297:"pop directional isolate",8233:"paragraph separator",65279:"zero width no-break space",65532:"object replacement"};let Pr=null;function _0(){var i;if(Pr==null&&typeof document<"u"&&document.body){let e=document.body.style;Pr=((i=e.tabSize)!==null&&i!==void 0?i:e.MozTabSize)!=null}return Pr||!1}const fs=T.define({combine(i){let e=dt(i,{render:null,specialChars:x0,addSpecialChars:null});return(e.replaceTabs=!_0())&&(e.specialChars=new RegExp("	|"+e.specialChars.source,Uo)),e.addSpecialChars&&(e.specialChars=new RegExp(e.specialChars.source+"|"+e.addSpecialChars.source,Uo)),e}});function S0(i={}){return[fs.of(i),C0()]}let uh=null;function C0(){return uh||(uh=ne.fromClass(class{constructor(i){this.view=i,this.decorations=L.none,this.decorationCache=Object.create(null),this.decorator=this.makeDecorator(i.state.facet(fs)),this.decorations=this.decorator.createDeco(i)}makeDecorator(i){return new v0({regexp:i.specialChars,decoration:(e,t,n)=>{let{doc:s}=t.state,r=Se(e[0],0);if(r==9){let o=s.lineAt(n),l=t.state.tabSize,a=Fn(o.text,l,n-o.from);return L.replace({widget:new T0((l-a%l)*this.view.defaultCharacterWidth/this.view.scaleX)})}return this.decorationCache[r]||(this.decorationCache[r]=L.replace({widget:new E0(i,r)}))},boundary:i.replaceTabs?void 0:/[^]/})}update(i){let e=i.state.facet(fs);i.startState.facet(fs)!=e?(this.decorator=this.makeDecorator(e),this.decorations=this.decorator.createDeco(i.view)):this.decorations=this.decorator.updateDeco(i,this.decorations)}},{decorations:i=>i.decorations}))}const A0="•";function M0(i){return i>=32?A0:i==10?"␤":String.fromCharCode(9216+i)}class E0 extends Ct{constructor(e,t){super(),this.options=e,this.code=t}eq(e){return e.code==this.code}toDOM(e){let t=M0(this.code),n=e.state.phrase("Control character")+" "+(k0[this.code]||"0x"+this.code.toString(16)),s=this.options.render&&this.options.render(this.code,n,t);if(s)return s;let r=document.createElement("span");return r.textContent=t,r.title=n,r.setAttribute("aria-label",n),r.className="cm-specialChar",r}ignoreEvent(){return!1}}class T0 extends Ct{constructor(e){super(),this.width=e}eq(e){return e.width==this.width}toDOM(){let e=document.createElement("span");return e.textContent="	",e.className="cm-tab",e.style.width=this.width+"px",e}ignoreEvent(){return!1}}function L0(){return O0}const D0=L.line({class:"cm-activeLine"}),O0=ne.fromClass(class{constructor(i){this.decorations=this.getDeco(i)}update(i){(i.docChanged||i.selectionSet)&&(this.decorations=this.getDeco(i.view))}getDeco(i){let e=-1,t=[];for(let n of i.state.selection.ranges){let s=i.lineBlockAt(n.head);s.from>e&&(t.push(D0.range(s.from)),e=s.from)}return L.set(t)}},{decorations:i=>i.decorations}),jo=2e3;function R0(i,e,t){let n=Math.min(e.line,t.line),s=Math.max(e.line,t.line),r=[];if(e.off>jo||t.off>jo||e.col<0||t.col<0){let o=Math.min(e.off,t.off),l=Math.max(e.off,t.off);for(let a=n;a<=s;a++){let h=i.doc.line(a);h.length<=l&&r.push(_.range(h.from+o,h.to+l))}}else{let o=Math.min(e.col,t.col),l=Math.max(e.col,t.col);for(let a=n;a<=s;a++){let h=i.doc.line(a),c=_o(h.text,o,i.tabSize,!0);if(c<0)r.push(_.cursor(h.to));else{let u=_o(h.text,l,i.tabSize);r.push(_.range(h.from+c,h.from+u))}}}return r}function B0(i,e){let t=i.coordsAtPos(i.viewport.from);return t?Math.round(Math.abs((t.left-e)/i.defaultCharacterWidth)):-1}function fh(i,e){let t=i.posAtCoords({x:e.clientX,y:e.clientY},!1),n=i.state.doc.lineAt(t),s=t-n.from,r=s>jo?-1:s==n.length?B0(i,e.clientX):Fn(n.text,i.state.tabSize,t-n.from);return{line:n.number,col:r,off:s}}function I0(i,e){let t=fh(i,e),n=i.state.selection;return t?{update(s){if(s.docChanged){let r=s.changes.mapPos(s.startState.doc.line(t.line).from),o=s.state.doc.lineAt(r);t={line:o.number,col:t.col,off:Math.min(t.off,o.length)},n=n.map(s.changes)}},get(s,r,o){let l=fh(i,s);if(!l)return n;let a=R0(i.state,t,l);return a.length?o?_.create(a.concat(n.ranges)):_.create(a):n}}:null}function N0(i){let e=t=>t.altKey&&t.button==0;return C.mouseSelectionStyle.of((t,n)=>e(n)?I0(t,n):null)}const P0={Alt:[18,i=>!!i.altKey],Control:[17,i=>!!i.ctrlKey],Shift:[16,i=>!!i.shiftKey],Meta:[91,i=>!!i.metaKey]},W0={style:"cursor: crosshair"};function H0(i={}){let[e,t]=P0[i.key||"Alt"],n=ne.fromClass(class{constructor(s){this.view=s,this.isDown=!1}set(s){this.isDown!=s&&(this.isDown=s,this.view.update([]))}},{eventObservers:{keydown(s){this.set(s.keyCode==e||t(s))},keyup(s){(s.keyCode==e||!t(s))&&this.set(!1)},mousemove(s){this.set(t(s))}}});return[n,C.contentAttributes.of(s=>{var r;return!((r=s.plugin(n))===null||r===void 0)&&r.isDown?W0:null})]}const Ki="-10000px";class Qu{constructor(e,t,n,s){this.facet=t,this.createTooltipView=n,this.removeTooltipView=s,this.input=e.state.facet(t),this.tooltips=this.input.filter(o=>o);let r=null;this.tooltipViews=this.tooltips.map(o=>r=n(o,r))}update(e,t){var n;let s=e.state.facet(this.facet),r=s.filter(a=>a);if(s===this.input){for(let a of this.tooltipViews)a.update&&a.update(e);return!1}let o=[],l=t?[]:null;for(let a=0;a<r.length;a++){let h=r[a],c=-1;if(h){for(let u=0;u<this.tooltips.length;u++){let f=this.tooltips[u];f&&f.create==h.create&&(c=u)}if(c<0)o[a]=this.createTooltipView(h,a?o[a-1]:null),l&&(l[a]=!!h.above);else{let u=o[a]=this.tooltipViews[c];l&&(l[a]=t[c]),u.update&&u.update(e)}}}for(let a of this.tooltipViews)o.indexOf(a)<0&&(this.removeTooltipView(a),(n=a.destroy)===null||n===void 0||n.call(a));return t&&(l.forEach((a,h)=>t[h]=a),t.length=l.length),this.input=s,this.tooltips=r,this.tooltipViews=o,!0}}function Zu(i){let e=i.dom.ownerDocument.documentElement,t=e.clientWidth,n=getComputedStyle(e);if(!/stable/.test(n.scrollbarGutter||""))return{left:0,right:t};let s=e.getBoundingClientRect(),r=i.win.scrollX;return{left:Math.max(0,s.left+r-parseFloat(n.marginLeft)),right:Math.min(t,s.right+r+parseFloat(n.marginRight))}}function F0(i){let{left:e,right:t}=Zu(i);return{top:0,left:e,right:t,bottom:i.dom.ownerDocument.documentElement.clientHeight}}const Wr=T.define({combine:i=>{var e,t,n;return{position:M.ios?"absolute":((e=i.find(s=>s.position))===null||e===void 0?void 0:e.position)||"fixed",parent:((t=i.find(s=>s.parent))===null||t===void 0?void 0:t.parent)||null,tooltipSpace:((n=i.find(s=>s.tooltipSpace))===null||n===void 0?void 0:n.tooltipSpace)||F0}}}),dh=new WeakMap,Fl=ne.fromClass(class{constructor(i){this.view=i,this.above=[],this.inView=!0,this.madeAbsolute=!1,this.lastTransaction=0,this.measureTimeout=-1;let e=i.state.facet(Wr);this.position=e.position,this.parent=e.parent,this.classes=i.themeClasses,this.createContainer(),this.measureReq={read:this.readMeasure.bind(this),write:this.writeMeasure.bind(this),key:this},this.resizeObserver=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.measureSoon()):null,this.manager=new Qu(i,Vl,(t,n)=>this.createTooltip(t,n),t=>{this.resizeObserver&&this.resizeObserver.unobserve(t.dom),t.dom.remove()}),this.above=this.manager.tooltips.map(t=>!!t.above),this.intersectionObserver=typeof IntersectionObserver=="function"?new IntersectionObserver(t=>{Date.now()>this.lastTransaction-50&&t.length>0&&t[t.length-1].intersectionRatio<1&&this.measureSoon()},{threshold:[1]}):null,this.observeIntersection(),i.win.addEventListener("resize",this.measureSoon=this.measureSoon.bind(this)),this.maybeMeasure()}createContainer(){this.parent?(this.container=document.createElement("div"),this.container.style.position="relative",this.container.className=this.view.themeClasses,this.parent.appendChild(this.container)):this.container=this.view.dom}observeIntersection(){if(this.intersectionObserver){this.intersectionObserver.disconnect();for(let i of this.manager.tooltipViews)this.intersectionObserver.observe(i.dom)}}measureSoon(){this.measureTimeout<0&&(this.measureTimeout=setTimeout(()=>{this.measureTimeout=-1,this.maybeMeasure()},50))}update(i){i.transactions.length&&(this.lastTransaction=Date.now());let e=this.manager.update(i,this.above);e&&this.observeIntersection();let t=e||i.geometryChanged,n=i.state.facet(Wr);if(n.position!=this.position&&!this.madeAbsolute){this.position=n.position;for(let s of this.manager.tooltipViews)s.dom.style.position=this.position;t=!0}if(n.parent!=this.parent){this.parent&&this.container.remove(),this.parent=n.parent,this.createContainer();for(let s of this.manager.tooltipViews)this.container.appendChild(s.dom);t=!0}else this.parent&&this.view.themeClasses!=this.classes&&(this.classes=this.container.className=this.view.themeClasses);t&&this.maybeMeasure()}createTooltip(i,e){let t=i.create(this.view),n=e?e.dom:null;if(t.dom.classList.add("cm-tooltip"),i.arrow&&!t.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")){let s=document.createElement("div");s.className="cm-tooltip-arrow",t.dom.appendChild(s)}return t.dom.style.position=this.position,t.dom.style.top=Ki,t.dom.style.left="0px",this.container.insertBefore(t.dom,n),t.mount&&t.mount(this.view),this.resizeObserver&&this.resizeObserver.observe(t.dom),t}destroy(){var i,e,t;this.view.win.removeEventListener("resize",this.measureSoon);for(let n of this.manager.tooltipViews)n.dom.remove(),(i=n.destroy)===null||i===void 0||i.call(n);this.parent&&this.container.remove(),(e=this.resizeObserver)===null||e===void 0||e.disconnect(),(t=this.intersectionObserver)===null||t===void 0||t.disconnect(),clearTimeout(this.measureTimeout)}readMeasure(){let i=1,e=1,t=!1,n=0;if(this.position=="fixed"&&this.manager.tooltipViews.length){let{dom:o}=this.manager.tooltipViews[0];if(M.safari){let l=o.getBoundingClientRect();t=Math.abs(l.top+1e4)>1||Math.abs(l.left)>1}else t=!!o.offsetParent&&o.offsetParent!=this.container.ownerDocument.body}if(t||this.position=="absolute")if(this.parent){let o=this.parent.getBoundingClientRect();o.width&&o.height&&(i=o.width/this.parent.offsetWidth,e=o.height/this.parent.offsetHeight)}else({scaleX:i,scaleY:e}=this.view.viewState);else n=Zu(this.view).left;let s=this.view.scrollDOM.getBoundingClientRect(),r=Pl(this.view);return{visible:{left:s.left+r.left,top:s.top+r.top,right:s.right-r.right,bottom:s.bottom-r.bottom},parent:this.parent?this.container.getBoundingClientRect():this.view.dom.getBoundingClientRect(),pos:this.manager.tooltips.map((o,l)=>{let a=this.manager.tooltipViews[l];return a.getCoords?a.getCoords(o.pos):this.view.coordsAtPos(o.pos)}),size:this.manager.tooltipViews.map(({dom:o})=>o.getBoundingClientRect()),space:this.view.state.facet(Wr).tooltipSpace(this.view),scaleX:i,scaleY:e,makeAbsolute:t,fixedLeft:n}}writeMeasure(i){var e;if(i.makeAbsolute){this.madeAbsolute=!0,this.position="absolute";for(let l of this.manager.tooltipViews)l.dom.style.position="absolute"}let{visible:t,space:n,scaleX:s,scaleY:r}=i,o=[];for(let l=0;l<this.manager.tooltips.length;l++){let a=this.manager.tooltips[l],h=this.manager.tooltipViews[l],{dom:c}=h,u=i.pos[l],f=i.size[l];if(!u||a.clip!==!1&&(u.bottom<=Math.max(t.top,n.top)||u.top>=Math.min(t.bottom,n.bottom)||u.right<Math.max(t.left,n.left)-.1||u.left>Math.min(t.right,n.right)+.1)){c.style.top=Ki;continue}let d=a.arrow?h.dom.querySelector(".cm-tooltip-arrow"):null,p=d?7:0,m=f.right-f.left,g=(e=dh.get(h))!==null&&e!==void 0?e:f.bottom-f.top,b=h.offset||$0,x=this.view.textDirection==j.LTR,y=f.width>n.right-n.left?x?n.left:n.right-f.width:x?Math.max(n.left,Math.min(u.left-(d?14:0)+b.x,n.right-m)):Math.min(Math.max(n.left,u.left-m+(d?14:0)-b.x),n.right-m),v=this.above[l];!a.strictSide&&(v?u.top-g-p-b.y<n.top:u.bottom+g+p+b.y>n.bottom)&&v==n.bottom-u.bottom>u.top-n.top&&(v=this.above[l]=!v);let w=(v?u.top-n.top:n.bottom-u.bottom)-p;if(w<g&&h.resize!==!1){if(w<this.view.defaultLineHeight){c.style.top=Ki;continue}dh.set(h,g),c.style.height=(g=w)/r+"px"}else c.style.height&&(c.style.height="");let S=v?u.top-g-p-b.y:u.bottom+p+b.y,k=y+m;if(h.overlap!==!0)for(let R of o)R.left<k&&R.right>y&&R.top<S+g&&R.bottom>S&&(S=v?R.top-g-2-p:R.bottom+p+2);if(this.position=="absolute"?(c.style.top=(S-i.parent.top)/r+"px",ph(c,(y-i.parent.left)/s)):(c.style.top=S/r+"px",ph(c,(y-i.fixedLeft)/s)),d){let R=u.left+(x?b.x:-b.x)-(y+14-7);d.style.left=R/s+"px"}h.overlap!==!0&&o.push({left:y,top:S,right:k,bottom:S+g}),c.classList.toggle("cm-tooltip-above",v),c.classList.toggle("cm-tooltip-below",!v),h.positioned&&h.positioned(i.space)}}maybeMeasure(){if(this.manager.tooltips.length&&(this.view.inView&&this.view.requestMeasure(this.measureReq),this.inView!=this.view.inView&&(this.inView=this.view.inView,!this.inView)))for(let i of this.manager.tooltipViews)i.dom.style.top=Ki}},{eventObservers:{scroll(){this.maybeMeasure()}}});function ph(i,e){let t=parseInt(i.style.left,10);(isNaN(t)||Math.abs(e-t)>1)&&(i.style.left=e+"px")}const V0=C.baseTheme({".cm-tooltip":{zIndex:500,boxSizing:"border-box"},"&light .cm-tooltip":{border:"1px solid #bbb",backgroundColor:"#f5f5f5"},"&light .cm-tooltip-section:not(:first-child)":{borderTop:"1px solid #bbb"},"&dark .cm-tooltip":{backgroundColor:"#333338",color:"white"},".cm-tooltip-arrow":{height:"7px",width:`${7*2}px`,position:"absolute",zIndex:-1,overflow:"hidden","&:before, &:after":{content:"''",position:"absolute",width:0,height:0,borderLeft:"7px solid transparent",borderRight:"7px solid transparent"},".cm-tooltip-above &":{bottom:"-7px","&:before":{borderTop:"7px solid #bbb"},"&:after":{borderTop:"7px solid #f5f5f5",bottom:"1px"}},".cm-tooltip-below &":{top:"-7px","&:before":{borderBottom:"7px solid #bbb"},"&:after":{borderBottom:"7px solid #f5f5f5",top:"1px"}}},"&dark .cm-tooltip .cm-tooltip-arrow":{"&:before":{borderTopColor:"#333338",borderBottomColor:"#333338"},"&:after":{borderTopColor:"transparent",borderBottomColor:"transparent"}}}),$0={x:0,y:0},Vl=T.define({enables:[Fl,V0]}),Ls=T.define({combine:i=>i.reduce((e,t)=>e.concat(t),[])});class or{static create(e){return new or(e)}constructor(e){this.view=e,this.mounted=!1,this.dom=document.createElement("div"),this.dom.classList.add("cm-tooltip-hover"),this.manager=new Qu(e,Ls,(t,n)=>this.createHostedView(t,n),t=>t.dom.remove())}createHostedView(e,t){let n=e.create(this.view);return n.dom.classList.add("cm-tooltip-section"),this.dom.insertBefore(n.dom,t?t.dom.nextSibling:this.dom.firstChild),this.mounted&&n.mount&&n.mount(this.view),n}mount(e){for(let t of this.manager.tooltipViews)t.mount&&t.mount(e);this.mounted=!0}positioned(e){for(let t of this.manager.tooltipViews)t.positioned&&t.positioned(e)}update(e){this.manager.update(e)}destroy(){var e;for(let t of this.manager.tooltipViews)(e=t.destroy)===null||e===void 0||e.call(t)}passProp(e){let t;for(let n of this.manager.tooltipViews){let s=n[e];if(s!==void 0){if(t===void 0)t=s;else if(t!==s)return}}return t}get offset(){return this.passProp("offset")}get getCoords(){return this.passProp("getCoords")}get overlap(){return this.passProp("overlap")}get resize(){return this.passProp("resize")}}const q0=Vl.compute([Ls],i=>{let e=i.facet(Ls);return e.length===0?null:{pos:Math.min(...e.map(t=>t.pos)),end:Math.max(...e.map(t=>{var n;return(n=t.end)!==null&&n!==void 0?n:t.pos})),create:or.create,above:e[0].above,arrow:e.some(t=>t.arrow)}}),ef=T.define();class z0{constructor(e,t,n,s,r,o){this.view=e,this.source=t,this.field=n,this.locked=s,this.setHover=r,this.hoverTime=o,this.hoverTimeout=-1,this.restartTimeout=-1,this.pending=null,this.lastMove={x:0,y:0,target:e.dom,time:0},this.checkHover=this.checkHover.bind(this),e.dom.addEventListener("mouseleave",this.mouseleave=this.mouseleave.bind(this)),e.dom.addEventListener("mousemove",this.mousemove=this.mousemove.bind(this))}update(e){this.pending&&(this.pending=null,clearTimeout(this.restartTimeout),this.restartTimeout=setTimeout(()=>this.startHover(),20))}get active(){return this.view.state.field(this.field)}checkHover(){if(this.hoverTimeout=-1,this.active.length)return;let e=Date.now()-this.lastMove.time;e<this.hoverTime?this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime-e):this.startHover()}startHover(){clearTimeout(this.restartTimeout);let{view:e,lastMove:t}=this,n=e.docView.tile.nearest(t.target);if(!n)return;let s,r=1;if(n.isWidget())s=n.posAtStart;else{if(s=e.posAtCoords(t),s==null)return;let o=e.coordsAtPos(s);if(!o||t.y<o.top||t.y>o.bottom||t.x<o.left-e.defaultCharacterWidth||t.x>o.right+e.defaultCharacterWidth)return;let l=e.bidiSpans(e.state.doc.lineAt(s)).find(h=>h.from<=s&&h.to>=s),a=l&&l.dir==j.RTL?-1:1;r=t.x<o.left?-a:a}this.activateHover(e,s,r)}activateHover(e,t,n,s){let r=this.source(e,t,n),o=l=>{if(l&&!(Array.isArray(l)&&!l.length)){let a=Array.isArray(l)?l:[l];s&&this.locked.set(a,s),e.dispatch({effects:this.setHover.of(a)})}};if(r&&"then"in r){let l=this.pending={pos:t};r.then(a=>{this.pending==l&&(this.pending=null,o(a))},a=>Me(e.state,a,"hover tooltip"))}else o(r)}get tooltip(){let e=this.view.plugin(Fl),t=e?e.manager.tooltips.findIndex(n=>n.create==or.create):-1;return t>-1?e.manager.tooltipViews[t]:null}mousemove(e){var t,n;this.lastMove={x:e.clientX,y:e.clientY,target:e.target,time:Date.now()},this.hoverTimeout<0&&(this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime));let{active:s,tooltip:r}=this;if(s.length&&!this.locked.has(s)&&r&&!K0(r.dom,e)||this.pending){let{pos:o}=s[0]||this.pending,l=(n=(t=s[0])===null||t===void 0?void 0:t.end)!==null&&n!==void 0?n:o;(o==l?this.view.posAtCoords(this.lastMove)!=o:!U0(this.view,o,l,e.clientX,e.clientY))&&(this.view.dispatch({effects:this.setHover.of([])}),this.pending=null)}}mouseleave(e){clearTimeout(this.hoverTimeout),this.hoverTimeout=-1;let{active:t}=this;if(t.length&&!this.locked.has(t)){let{tooltip:n}=this;n&&n.dom.contains(e.relatedTarget)?this.watchTooltipLeave(n.dom):this.view.dispatch({effects:this.setHover.of([])})}}watchTooltipLeave(e){let t=n=>{e.removeEventListener("mouseleave",t);let{active:s}=this;s.length&&!this.locked.has(s)&&!this.view.dom.contains(n.relatedTarget)&&this.view.dispatch({effects:this.setHover.of([])})};e.addEventListener("mouseleave",t)}destroy(){clearTimeout(this.hoverTimeout),clearTimeout(this.restartTimeout),this.view.dom.removeEventListener("mouseleave",this.mouseleave),this.view.dom.removeEventListener("mousemove",this.mousemove)}}const Ui=4;function K0(i,e){let{left:t,right:n,top:s,bottom:r}=i.getBoundingClientRect(),o;if(o=i.querySelector(".cm-tooltip-arrow")){let l=o.getBoundingClientRect();s=Math.min(l.top,s),r=Math.max(l.bottom,r)}return e.clientX>=t-Ui&&e.clientX<=n+Ui&&e.clientY>=s-Ui&&e.clientY<=r+Ui}function U0(i,e,t,n,s,r){let o=i.scrollDOM.getBoundingClientRect(),l=i.documentTop+i.documentPadding.top+i.contentHeight;if(o.left>n||o.right<n||o.top>s||Math.min(o.bottom,l)<s)return!1;let a=i.posAtCoords({x:n,y:s},!1);return a>=e&&a<=t}function j0(i,e={}){let t=P.define(),n=new WeakMap,s=Z.define({create(){return[]},update(o,l){let a=n.get(o);if(o.length&&(e.hideOnChange&&(l.docChanged||l.selection)?o=[]:a&&a(l)?o=[]:e.hideOn&&(o=o.filter(h=>!e.hideOn(l,h)))),l.docChanged&&o.length){let h=[];for(let c of o){let u=l.changes.mapPos(c.pos,-1,xe.TrackDel);if(u!=null){let f=Object.assign(Object.create(null),c);f.pos=u,f.end!=null&&(f.end=l.changes.mapPos(f.end)),h.push(f)}}o=h}for(let h of l.effects)h.is(t)&&(o=h.value,a=void 0),(h.is(Y0)&&!h.value||h.value==s)&&(o=[]);return o.length&&a&&n.set(o,a),o},provide:o=>Ls.from(o)});const r=ne.define(o=>new z0(o,i,s,n,t,e.hoverTime||300));return{active:s,extension:[s,r,ef.of(r),q0]}}function G0(i,e,t,n={}){var s;let r=i.state.facet(ef).map(o=>i.plugin(o)).filter(o=>!!o);if(n.tooltip&&n.tooltip.active){let o=r.find(l=>l.field==n.tooltip.active);o&&(r=[o])}for(let o of r)o.activateHover(i,e,t,(s=n.until)!==null&&s!==void 0?s:()=>!1)}function tf(i,e){let t=i.plugin(Fl);if(!t)return null;let n=t.manager.tooltips.indexOf(e);return n<0?null:t.manager.tooltipViews[n]}const Y0=P.define(),mh=T.define({combine(i){let e,t;for(let n of i)e=e||n.topContainer,t=t||n.bottomContainer;return{topContainer:e,bottomContainer:t}}});function lr(i,e){let t=i.plugin(nf),n=t?t.specs.indexOf(e):-1;return n>-1?t.panels[n]:null}const nf=ne.fromClass(class{constructor(i){this.input=i.state.facet(pi),this.specs=this.input.filter(t=>t),this.panels=this.specs.map(t=>t(i));let e=i.state.facet(mh);this.top=new ji(i,!0,e.topContainer),this.bottom=new ji(i,!1,e.bottomContainer),this.top.sync(this.panels.filter(t=>t.top)),this.bottom.sync(this.panels.filter(t=>!t.top));for(let t of this.panels)t.dom.classList.add("cm-panel"),t.mount&&t.mount()}update(i){let e=i.state.facet(mh);this.top.container!=e.topContainer&&(this.top.sync([]),this.top=new ji(i.view,!0,e.topContainer)),this.bottom.container!=e.bottomContainer&&(this.bottom.sync([]),this.bottom=new ji(i.view,!1,e.bottomContainer)),this.top.syncClasses(),this.bottom.syncClasses();let t=i.state.facet(pi);if(t!=this.input){let n=t.filter(a=>a),s=[],r=[],o=[],l=[];for(let a of n){let h=this.specs.indexOf(a),c;h<0?(c=a(i.view),l.push(c)):(c=this.panels[h],c.update&&c.update(i)),s.push(c),(c.top?r:o).push(c)}this.specs=n,this.panels=s,this.top.sync(r),this.bottom.sync(o);for(let a of l)a.dom.classList.add("cm-panel"),a.mount&&a.mount()}else for(let n of this.panels)n.update&&n.update(i)}destroy(){this.top.sync([]),this.bottom.sync([])}},{provide:i=>C.scrollMargins.of(e=>{let t=e.plugin(i);return t&&{top:t.top.scrollMargin(),bottom:t.bottom.scrollMargin()}})});class ji{constructor(e,t,n){this.view=e,this.top=t,this.container=n,this.dom=void 0,this.classes="",this.panels=[],this.syncClasses()}sync(e){for(let t of this.panels)t.destroy&&e.indexOf(t)<0&&t.destroy();this.panels=e,this.syncDOM()}syncDOM(){if(this.panels.length==0){this.dom&&(this.dom.remove(),this.dom=void 0);return}if(!this.dom){this.dom=document.createElement("div"),this.dom.className=this.top?"cm-panels cm-panels-top":"cm-panels cm-panels-bottom";let t=this.container||this.view.dom;t.insertBefore(this.dom,this.top?t.firstChild:null)}let e=this.dom.firstChild;for(let t of this.panels)if(t.dom.parentNode==this.dom){for(;e!=t.dom;)e=gh(e);e=e.nextSibling}else this.dom.insertBefore(t.dom,e);for(;e;)e=gh(e)}scrollMargin(){return!this.dom||this.container?0:Math.max(0,this.top?this.dom.getBoundingClientRect().bottom-Math.max(0,this.view.scrollDOM.getBoundingClientRect().top):Math.min(innerHeight,this.view.scrollDOM.getBoundingClientRect().bottom)-this.dom.getBoundingClientRect().top)}syncClasses(){if(!(!this.container||this.classes==this.view.themeClasses)){for(let e of this.classes.split(" "))e&&this.container.classList.remove(e);for(let e of(this.classes=this.view.themeClasses).split(" "))e&&this.container.classList.add(e)}}}function gh(i){let e=i.nextSibling;return i.remove(),e}const pi=T.define({enables:nf});function J0(i,e){let t,n=new Promise(o=>t=o),s=o=>Q0(o,e,t);i.state.field(ds,!1)?i.dispatch({effects:sf.of(s)}):i.dispatch({effects:P.appendConfig.of(ds.init(()=>[s]))});let r=rf.of(s);return{close:r,result:n.then(o=>((i.win.queueMicrotask||(a=>i.win.setTimeout(a,10)))(()=>{i.state.field(ds).indexOf(s)>-1&&i.dispatch({effects:r})}),o))}}function X0(i,e){let t=i.state.field(ds,!1)||[];for(let n of t){let s=lr(i,n);if(s&&s.dom.classList.contains(e))return s}return null}const ds=Z.define({create(){return[]},update(i,e){for(let t of e.effects)t.is(sf)?i=[t.value].concat(i):t.is(rf)&&(i=i.filter(n=>n!=t.value));return i},provide:i=>pi.computeN([i],e=>e.field(i))}),sf=P.define(),rf=P.define();function Q0(i,e,t){let n=e.content?e.content(i,()=>l(null)):null;if(!n){if(n=U("form"),e.input){let a=U("input",e.input);/^(text|password|number|email|tel|url)$/.test(a.type)&&a.classList.add("cm-textfield"),a.name||(a.name="input"),n.appendChild(U("label",(e.label||"")+": ",a))}else n.appendChild(document.createTextNode(e.label||""));n.appendChild(document.createTextNode(" ")),n.appendChild(U("button",{class:"cm-button",type:"submit"},e.submitLabel||"OK"))}let s=n.nodeName=="FORM"?[n]:n.querySelectorAll("form");for(let a=0;a<s.length;a++){let h=s[a];h.addEventListener("keydown",c=>{c.keyCode==27?(c.preventDefault(),l(null)):c.keyCode==13&&(c.preventDefault(),l(h))}),h.addEventListener("submit",c=>{c.preventDefault(),l(h)})}let r=U("div",n,U("button",{onclick:()=>l(null),"aria-label":i.state.phrase("close"),class:"cm-dialog-close",type:"button"},["×"]));e.class&&(r.className=e.class),r.classList.add("cm-dialog");let o=typeof e.focus=="string"?n.querySelector(e.focus):e.focus?n.querySelector("input")||n.querySelector("button"):null;function l(a){r.contains(r.ownerDocument.activeElement)&&i.focus(),t(a)}return{dom:r,top:e.top,mount:()=>{o&&("select"in o?o.select():"focus"in o&&o.focus())},destroy:()=>t(null)}}class kt extends It{compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}eq(e){return!1}destroy(e){}}kt.prototype.elementClass="";kt.prototype.toDOM=void 0;kt.prototype.mapMode=xe.TrackBefore;kt.prototype.startSide=kt.prototype.endSide=-1;kt.prototype.point=!0;const ps=T.define(),Z0=T.define(),eb={class:"",renderEmptyElements:!1,elementStyle:"",markers:()=>F.empty,lineMarker:()=>null,widgetMarker:()=>null,lineMarkerChange:null,initialSpacer:null,updateSpacer:null,domEventHandlers:{},side:"before"},oi=T.define();function tb(i){return[of(),oi.of({...eb,...i})]}const bh=T.define({combine:i=>i.some(e=>e)});function of(i){return[nb]}const nb=ne.fromClass(class{constructor(i){this.view=i,this.domAfter=null,this.prevViewport=i.viewport,this.dom=document.createElement("div"),this.dom.className="cm-gutters cm-gutters-before",this.dom.setAttribute("aria-hidden","true"),this.dom.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.gutters=i.state.facet(oi).map(e=>new yh(i,e)),this.fixed=!i.state.facet(bh);for(let e of this.gutters)e.config.side=="after"?this.getDOMAfter().appendChild(e.dom):this.dom.appendChild(e.dom);this.fixed&&(this.dom.style.position="sticky"),this.syncGutters(!1),i.scrollDOM.insertBefore(this.dom,i.contentDOM)}getDOMAfter(){return this.domAfter||(this.domAfter=document.createElement("div"),this.domAfter.className="cm-gutters cm-gutters-after",this.domAfter.setAttribute("aria-hidden","true"),this.domAfter.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.domAfter.style.position=this.fixed?"sticky":"",this.view.scrollDOM.appendChild(this.domAfter)),this.domAfter}update(i){if(this.updateGutters(i)){let e=this.prevViewport,t=i.view.viewport,n=Math.min(e.to,t.to)-Math.max(e.from,t.from);this.syncGutters(n<(t.to-t.from)*.8)}if(i.geometryChanged){let e=this.view.contentHeight/this.view.scaleY+"px";this.dom.style.minHeight=e,this.domAfter&&(this.domAfter.style.minHeight=e)}this.view.state.facet(bh)!=!this.fixed&&(this.fixed=!this.fixed,this.dom.style.position=this.fixed?"sticky":"",this.domAfter&&(this.domAfter.style.position=this.fixed?"sticky":"")),this.prevViewport=i.view.viewport}syncGutters(i){let e=this.dom.nextSibling;i&&(this.dom.remove(),this.domAfter&&this.domAfter.remove());let t=F.iter(this.view.state.facet(ps),this.view.viewport.from),n=[],s=this.gutters.map(r=>new ib(r,this.view.viewport,-this.view.documentPadding.top));for(let r of this.view.viewportLineBlocks)if(n.length&&(n=[]),Array.isArray(r.type)){let o=!0;for(let l of r.type)if(l.type==me.Text&&o){Go(t,n,l.from);for(let a of s)a.line(this.view,l,n);o=!1}else if(l.widget)for(let a of s)a.widget(this.view,l)}else if(r.type==me.Text){Go(t,n,r.from);for(let o of s)o.line(this.view,r,n)}else if(r.widget)for(let o of s)o.widget(this.view,r);for(let r of s)r.finish();i&&(this.view.scrollDOM.insertBefore(this.dom,e),this.domAfter&&this.view.scrollDOM.appendChild(this.domAfter))}updateGutters(i){let e=i.startState.facet(oi),t=i.state.facet(oi),n=i.docChanged||i.heightChanged||i.viewportChanged||!F.eq(i.startState.facet(ps),i.state.facet(ps),i.view.viewport.from,i.view.viewport.to);if(e==t)for(let s of this.gutters)s.update(i)&&(n=!0);else{n=!0;let s=[];for(let r of t){let o=e.indexOf(r);o<0?s.push(new yh(this.view,r)):(this.gutters[o].update(i),s.push(this.gutters[o]))}for(let r of this.gutters)r.dom.remove(),s.indexOf(r)<0&&r.destroy();for(let r of s)r.config.side=="after"?this.getDOMAfter().appendChild(r.dom):this.dom.appendChild(r.dom);this.gutters=s}return n}destroy(){for(let i of this.gutters)i.destroy();this.dom.remove(),this.domAfter&&this.domAfter.remove()}},{provide:i=>C.scrollMargins.of(e=>{let t=e.plugin(i);if(!t||t.gutters.length==0||!t.fixed)return null;let n=t.dom.offsetWidth*e.scaleX,s=t.domAfter?t.domAfter.offsetWidth*e.scaleX:0;return e.textDirection==j.LTR?{left:n,right:s}:{right:n,left:s}})});function wh(i){return Array.isArray(i)?i:[i]}function Go(i,e,t){for(;i.value&&i.from<=t;)i.from==t&&e.push(i.value),i.next()}class ib{constructor(e,t,n){this.gutter=e,this.height=n,this.i=0,this.cursor=F.iter(e.markers,t.from)}addElement(e,t,n){let{gutter:s}=this,r=(t.top-this.height)/e.scaleY,o=t.height/e.scaleY;if(this.i==s.elements.length){let l=new lf(e,o,r,n);s.elements.push(l),s.dom.appendChild(l.dom)}else s.elements[this.i].update(e,o,r,n);this.height=t.bottom,this.i++}line(e,t,n){let s=[];Go(this.cursor,s,t.from),n.length&&(s=s.concat(n));let r=this.gutter.config.lineMarker(e,t,s);r&&s.unshift(r);let o=this.gutter;s.length==0&&!o.config.renderEmptyElements||this.addElement(e,t,s)}widget(e,t){let n=this.gutter.config.widgetMarker(e,t.widget,t),s=n?[n]:null;for(let r of e.state.facet(Z0)){let o=r(e,t.widget,t);o&&(s||(s=[])).push(o)}s&&this.addElement(e,t,s)}finish(){let e=this.gutter;for(;e.elements.length>this.i;){let t=e.elements.pop();e.dom.removeChild(t.dom),t.destroy()}}}class yh{constructor(e,t){this.view=e,this.config=t,this.elements=[],this.spacer=null,this.dom=document.createElement("div"),this.dom.className="cm-gutter"+(this.config.class?" "+this.config.class:"");for(let n in t.domEventHandlers)this.dom.addEventListener(n,s=>{let r=s.target,o;if(r!=this.dom&&this.dom.contains(r)){for(;r.parentNode!=this.dom;)r=r.parentNode;let a=r.getBoundingClientRect();o=(a.top+a.bottom)/2}else o=s.clientY;let l=e.lineBlockAtHeight(o-e.documentTop);t.domEventHandlers[n](e,l,s)&&s.preventDefault()});this.markers=wh(t.markers(e)),t.initialSpacer&&(this.spacer=new lf(e,0,0,[t.initialSpacer(e)]),this.dom.appendChild(this.spacer.dom),this.spacer.dom.style.cssText+="visibility: hidden; pointer-events: none")}update(e){let t=this.markers;if(this.markers=wh(this.config.markers(e.view)),this.spacer&&this.config.updateSpacer){let s=this.config.updateSpacer(this.spacer.markers[0],e);s!=this.spacer.markers[0]&&this.spacer.update(e.view,0,0,[s])}let n=e.view.viewport;return!F.eq(this.markers,t,n.from,n.to)||(this.config.lineMarkerChange?this.config.lineMarkerChange(e):!1)}destroy(){for(let e of this.elements)e.destroy()}}class lf{constructor(e,t,n,s){this.height=-1,this.above=0,this.markers=[],this.dom=document.createElement("div"),this.dom.className="cm-gutterElement",this.update(e,t,n,s)}update(e,t,n,s){this.height!=t&&(this.height=t,this.dom.style.height=t+"px"),this.above!=n&&(this.dom.style.marginTop=(this.above=n)?n+"px":""),sb(this.markers,s)||this.setMarkers(e,s)}setMarkers(e,t){let n="cm-gutterElement",s=this.dom.firstChild;for(let r=0,o=0;;){let l=o,a=r<t.length?t[r++]:null,h=!1;if(a){let c=a.elementClass;c&&(n+=" "+c);for(let u=o;u<this.markers.length;u++)if(this.markers[u].compare(a)){l=u,h=!0;break}}else l=this.markers.length;for(;o<l;){let c=this.markers[o++];if(c.toDOM){c.destroy(s);let u=s.nextSibling;s.remove(),s=u}}if(!a)break;a.toDOM&&(h?s=s.nextSibling:this.dom.insertBefore(a.toDOM(e),s)),h&&o++}this.dom.className=n,this.markers=t}destroy(){this.setMarkers(null,[])}}function sb(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++)if(!i[t].compare(e[t]))return!1;return!0}const rb=T.define(),ob=T.define(),gn=T.define({combine(i){return dt(i,{formatNumber:String,domEventHandlers:{}},{domEventHandlers(e,t){let n=Object.assign({},e);for(let s in t){let r=n[s],o=t[s];n[s]=r?(l,a,h)=>r(l,a,h)||o(l,a,h):o}return n}})}});class Hr extends kt{constructor(e){super(),this.number=e}eq(e){return this.number==e.number}toDOM(){return document.createTextNode(this.number)}}function Fr(i,e){return i.state.facet(gn).formatNumber(e,i.state)}const lb=oi.compute([gn],i=>({class:"cm-lineNumbers",renderEmptyElements:!1,markers(e){return e.state.facet(rb)},lineMarker(e,t,n){return n.some(s=>s.toDOM)?null:new Hr(Fr(e,e.state.doc.lineAt(t.from).number))},widgetMarker:(e,t,n)=>{for(let s of e.state.facet(ob)){let r=s(e,t,n);if(r)return r}return null},lineMarkerChange:e=>e.startState.facet(gn)!=e.state.facet(gn),initialSpacer(e){return new Hr(Fr(e,vh(e.state.doc.lines)))},updateSpacer(e,t){let n=Fr(t.view,vh(t.view.state.doc.lines));return n==e.number?e:new Hr(n)},domEventHandlers:i.facet(gn).domEventHandlers,side:"before"}));function ab(i={}){return[gn.of(i),of(),lb]}function vh(i){let e=9;for(;e<i;)e=e*10+9;return e}const hb=new class extends kt{constructor(){super(...arguments),this.elementClass="cm-activeLineGutter"}},cb=ps.compute(["selection"],i=>{let e=[],t=-1;for(let n of i.selection.ranges){let s=i.doc.lineAt(n.head).from;s>t&&(t=s,e.push(hb.range(s)))}return F.of(e)});function ub(){return cb}const fb=1024;let db=0;class Vr{constructor(e,t){this.from=e,this.to=t}}class V{constructor(e={}){this.id=db++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw new Error("This node type doesn't define a deserialize function")}),this.combine=e.combine||null}add(e){if(this.perNode)throw new RangeError("Can't add per-node props to node types");return typeof e!="function"&&(e=He.match(e)),t=>{let n=e(t);return n===void 0?null:[this,n]}}}V.closedBy=new V({deserialize:i=>i.split(" ")});V.openedBy=new V({deserialize:i=>i.split(" ")});V.group=new V({deserialize:i=>i.split(" ")});V.isolate=new V({deserialize:i=>{if(i&&i!="rtl"&&i!="ltr"&&i!="auto")throw new RangeError("Invalid value for isolate: "+i);return i||"auto"}});V.contextHash=new V({perNode:!0});V.lookAhead=new V({perNode:!0});V.mounted=new V({perNode:!0});class li{constructor(e,t,n,s=!1){this.tree=e,this.overlay=t,this.parser=n,this.bracketed=s}static get(e){return e&&e.props&&e.props[V.mounted.id]}}const pb=Object.create(null);class He{constructor(e,t,n,s=0){this.name=e,this.props=t,this.id=n,this.flags=s}static define(e){let t=e.props&&e.props.length?Object.create(null):pb,n=(e.top?1:0)|(e.skipped?2:0)|(e.error?4:0)|(e.name==null?8:0),s=new He(e.name||"",t,e.id,n);if(e.props){for(let r of e.props)if(Array.isArray(r)||(r=r(s)),r){if(r[0].perNode)throw new RangeError("Can't store a per-node prop on a node type");t[r[0].id]=r[1]}}return s}prop(e){return this.props[e.id]}get isTop(){return(this.flags&1)>0}get isSkipped(){return(this.flags&2)>0}get isError(){return(this.flags&4)>0}get isAnonymous(){return(this.flags&8)>0}is(e){if(typeof e=="string"){if(this.name==e)return!0;let t=this.prop(V.group);return t?t.indexOf(e)>-1:!1}return this.id==e}static match(e){let t=Object.create(null);for(let n in e)for(let s of n.split(" "))t[s]=e[n];return n=>{for(let s=n.prop(V.group),r=-1;r<(s?s.length:0);r++){let o=t[r<0?n.name:s[r]];if(o)return o}}}}He.none=new He("",Object.create(null),0,8);const Gi=new WeakMap,xh=new WeakMap;var te;(function(i){i[i.ExcludeBuffers=1]="ExcludeBuffers",i[i.IncludeAnonymous=2]="IncludeAnonymous",i[i.IgnoreMounts=4]="IgnoreMounts",i[i.IgnoreOverlays=8]="IgnoreOverlays",i[i.EnterBracketed=16]="EnterBracketed"})(te||(te={}));class pe{constructor(e,t,n,s,r){if(this.type=e,this.children=t,this.positions=n,this.length=s,this.props=null,r&&r.length){this.props=Object.create(null);for(let[o,l]of r)this.props[typeof o=="number"?o:o.id]=l}}toString(){let e=li.get(this);if(e&&!e.overlay)return e.tree.toString();let t="";for(let n of this.children){let s=n.toString();s&&(t&&(t+=","),t+=s)}return this.type.name?(/\W/.test(this.type.name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(t.length?"("+t+")":""):t}cursor(e=0){return new Jo(this.topNode,e)}cursorAt(e,t=0,n=0){let s=Gi.get(this)||this.topNode,r=new Jo(s);return r.moveTo(e,t),Gi.set(this,r._tree),r}get topNode(){return new We(this,0,0,null)}resolve(e,t=0){let n=mi(Gi.get(this)||this.topNode,e,t,!1);return Gi.set(this,n),n}resolveInner(e,t=0){let n=mi(xh.get(this)||this.topNode,e,t,!0);return xh.set(this,n),n}resolveStack(e,t=0){return bb(this,e,t)}iterate(e){let{enter:t,leave:n,from:s=0,to:r=this.length}=e,o=e.mode||0,l=(o&te.IncludeAnonymous)>0;for(let a=this.cursor(o|te.IncludeAnonymous);;){let h=!1;if(a.from<=r&&a.to>=s&&(!l&&a.type.isAnonymous||t(a)!==!1)){if(a.firstChild())continue;h=!0}for(;h&&n&&(l||!a.type.isAnonymous)&&n(a),!a.nextSibling();){if(!a.parent())return;h=!0}}}prop(e){return e.perNode?this.props?this.props[e.id]:void 0:this.type.prop(e)}get propValues(){let e=[];if(this.props)for(let t in this.props)e.push([+t,this.props[t]]);return e}balance(e={}){return this.children.length<=8?this:zl(He.none,this.children,this.positions,0,this.children.length,0,this.length,(t,n,s)=>new pe(this.type,t,n,s,this.propValues),e.makeTree||((t,n,s)=>new pe(He.none,t,n,s)))}static build(e){return wb(e)}}pe.empty=new pe(He.none,[],[],0);class $l{constructor(e,t){this.buffer=e,this.index=t}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new $l(this.buffer,this.index)}}class Ht{constructor(e,t,n){this.buffer=e,this.length=t,this.set=n}get type(){return He.none}toString(){let e=[];for(let t=0;t<this.buffer.length;)e.push(this.childString(t)),t=this.buffer[t+3];return e.join(",")}childString(e){let t=this.buffer[e],n=this.buffer[e+3],s=this.set.types[t],r=s.name;if(/\W/.test(r)&&!s.isError&&(r=JSON.stringify(r)),e+=4,n==e)return r;let o=[];for(;e<n;)o.push(this.childString(e)),e=this.buffer[e+3];return r+"("+o.join(",")+")"}findChild(e,t,n,s,r){let{buffer:o}=this,l=-1;for(let a=e;a!=t&&!(af(r,s,o[a+1],o[a+2])&&(l=a,n>0));a=o[a+3]);return l}slice(e,t,n){let s=this.buffer,r=new Uint16Array(t-e),o=0;for(let l=e,a=0;l<t;){r[a++]=s[l++],r[a++]=s[l++]-n;let h=r[a++]=s[l++]-n;r[a++]=s[l++]-e,o=Math.max(o,h)}return new Ht(r,o,this.set)}}function af(i,e,t,n){switch(i){case-2:return t<e;case-1:return n>=e&&t<e;case 0:return t<e&&n>e;case 1:return t<=e&&n>e;case 2:return n>e;case 4:return!0}}function mi(i,e,t,n){for(var s;i.from==i.to||(t<1?i.from>=e:i.from>e)||(t>-1?i.to<=e:i.to<e);){let o=!n&&i instanceof We&&i.index<0?null:i.parent;if(!o)return i;i=o}let r=n?0:te.IgnoreOverlays;if(n)for(let o=i,l=o.parent;l;o=l,l=o.parent)o instanceof We&&o.index<0&&((s=l.enter(e,t,r))===null||s===void 0?void 0:s.from)!=o.from&&(i=l);for(;;){let o=i.enter(e,t,r);if(!o)return i;i=o}}class hf{cursor(e=0){return new Jo(this,e)}getChild(e,t=null,n=null){let s=kh(this,e,t,n);return s.length?s[0]:null}getChildren(e,t=null,n=null){return kh(this,e,t,n)}resolve(e,t=0){return mi(this,e,t,!1)}resolveInner(e,t=0){return mi(this,e,t,!0)}matchContext(e){return Yo(this.parent,e)}enterUnfinishedNodesBefore(e){let t=this.childBefore(e),n=this;for(;t;){let s=t.lastChild;if(!s||s.to!=t.to)break;s.type.isError&&s.from==s.to?(n=t,t=s.prevSibling):t=s}return n}get node(){return this}get next(){return this.parent}}class We extends hf{constructor(e,t,n,s){super(),this._tree=e,this.from=t,this.index=n,this._parent=s}get type(){return this._tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(e,t,n,s,r=0){for(let o=this;;){for(let{children:l,positions:a}=o._tree,h=t>0?l.length:-1;e!=h;e+=t){let c=l[e],u=a[e]+o.from,f;if(!(!(r&te.EnterBracketed&&c instanceof pe&&(f=li.get(c))&&!f.overlay&&f.bracketed&&n>=u&&n<=u+c.length)&&!af(s,n,u,u+c.length))){if(c instanceof Ht){if(r&te.ExcludeBuffers)continue;let d=c.findChild(0,c.buffer.length,t,n-u,s);if(d>-1)return new Ot(new mb(o,c,e,u),null,d)}else if(r&te.IncludeAnonymous||!c.type.isAnonymous||ql(c)){let d;if(!(r&te.IgnoreMounts)&&(d=li.get(c))&&!d.overlay)return new We(d.tree,u,e,o);let p=new We(c,u,e,o);return r&te.IncludeAnonymous||!p.type.isAnonymous?p:p.nextChild(t<0?c.children.length-1:0,t,n,s,r)}}}if(r&te.IncludeAnonymous||!o.type.isAnonymous||(o.index>=0?e=o.index+t:e=t<0?-1:o._parent._tree.children.length,o=o._parent,!o))return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.children.length-1,-1,0,4)}childAfter(e){return this.nextChild(0,1,e,2)}childBefore(e){return this.nextChild(this._tree.children.length-1,-1,e,-2)}prop(e){return this._tree.prop(e)}enter(e,t,n=0){let s;if(!(n&te.IgnoreOverlays)&&(s=li.get(this._tree))&&s.overlay){let r=e-this.from,o=n&te.EnterBracketed&&s.bracketed;for(let{from:l,to:a}of s.overlay)if((t>0||o?l<=r:l<r)&&(t<0||o?a>=r:a>r))return new We(s.tree,s.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,e,t,n)}nextSignificantParent(){let e=this;for(;e.type.isAnonymous&&e._parent;)e=e._parent;return e}get parent(){return this._parent?this._parent.nextSignificantParent():null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){return this._tree}toString(){return this._tree.toString()}}function kh(i,e,t,n){let s=i.cursor(),r=[];if(!s.firstChild())return r;if(t!=null){for(let o=!1;!o;)if(o=s.type.is(t),!s.nextSibling())return r}for(;;){if(n!=null&&s.type.is(n))return r;if(s.type.is(e)&&r.push(s.node),!s.nextSibling())return n==null?r:[]}}function Yo(i,e,t=e.length-1){for(let n=i;t>=0;n=n.parent){if(!n)return!1;if(!n.type.isAnonymous){if(e[t]&&e[t]!=n.name)return!1;t--}}return!0}class mb{constructor(e,t,n,s){this.parent=e,this.buffer=t,this.index=n,this.start=s}}class Ot extends hf{get name(){return this.type.name}get from(){return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.buffer[this.index+2]}constructor(e,t,n){super(),this.context=e,this._parent=t,this.index=n,this.type=e.buffer.set.types[e.buffer.buffer[n]]}child(e,t,n){let{buffer:s}=this.context,r=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.context.start,n);return r<0?null:new Ot(this.context,this,r)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.child(-1,0,4)}childAfter(e){return this.child(1,e,2)}childBefore(e){return this.child(-1,e,-2)}prop(e){return this.type.prop(e)}enter(e,t,n=0){if(n&te.ExcludeBuffers)return null;let{buffer:s}=this.context,r=s.findChild(this.index+4,s.buffer[this.index+3],t>0?1:-1,e-this.context.start,t);return r<0?null:new Ot(this.context,this,r)}get parent(){return this._parent||this.context.parent.nextSignificantParent()}externalSibling(e){return this._parent?null:this.context.parent.nextChild(this.context.index+e,e,0,4)}get nextSibling(){let{buffer:e}=this.context,t=e.buffer[this.index+3];return t<(this._parent?e.buffer[this._parent.index+3]:e.buffer.length)?new Ot(this.context,this._parent,t):this.externalSibling(1)}get prevSibling(){let{buffer:e}=this.context,t=this._parent?this._parent.index+4:0;return this.index==t?this.externalSibling(-1):new Ot(this.context,this._parent,e.findChild(t,this.index,-1,0,4))}get tree(){return null}toTree(){let e=[],t=[],{buffer:n}=this.context,s=this.index+4,r=n.buffer[this.index+3];if(r>s){let o=n.buffer[this.index+1];e.push(n.slice(s,r,o)),t.push(0)}return new pe(this.type,e,t,this.to-this.from)}toString(){return this.context.buffer.childString(this.index)}}function cf(i){if(!i.length)return null;let e=0,t=i[0];for(let r=1;r<i.length;r++){let o=i[r];(o.from>t.from||o.to<t.to)&&(t=o,e=r)}let n=t instanceof We&&t.index<0?null:t.parent,s=i.slice();return n?s[e]=n:s.splice(e,1),new gb(s,t)}class gb{constructor(e,t){this.heads=e,this.node=t}get next(){return cf(this.heads)}}function bb(i,e,t){let n=i.resolveInner(e,t),s=null;for(let r=n instanceof We?n:n.context.parent;r;r=r.parent)if(r.index<0){let o=r.parent;(s||(s=[n])).push(o.resolve(e,t)),r=o}else{let o=li.get(r.tree);if(o&&o.overlay&&o.overlay[0].from<=e&&o.overlay[o.overlay.length-1].to>=e){let l=new We(o.tree,o.overlay[0].from+r.from,-1,r);(s||(s=[n])).push(mi(l,e,t,!1))}}return s?cf(s):n}class Jo{get name(){return this.type.name}constructor(e,t=0){if(this.buffer=null,this.stack=[],this.index=0,this.bufferNode=null,this.mode=t&~te.EnterBracketed,e instanceof We)this.yieldNode(e);else{this._tree=e.context.parent,this.buffer=e.context;for(let n=e._parent;n;n=n._parent)this.stack.unshift(n.index);this.bufferNode=e,this.yieldBuf(e.index)}}yieldNode(e){return e?(this._tree=e,this.type=e.type,this.from=e.from,this.to=e.to,!0):!1}yieldBuf(e,t){this.index=e;let{start:n,buffer:s}=this.buffer;return this.type=t||s.set.types[s.buffer[e]],this.from=n+s.buffer[e+1],this.to=n+s.buffer[e+2],!0}yield(e){return e?e instanceof We?(this.buffer=null,this.yieldNode(e)):(this.buffer=e.context,this.yieldBuf(e.index,e.type)):!1}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(e,t,n){if(!this.buffer)return this.yield(this._tree.nextChild(e<0?this._tree._tree.children.length-1:0,e,t,n,this.mode));let{buffer:s}=this.buffer,r=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.buffer.start,n);return r<0?!1:(this.stack.push(this.index),this.yieldBuf(r))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(e){return this.enterChild(1,e,2)}childBefore(e){return this.enterChild(-1,e,-2)}enter(e,t,n=this.mode){return this.buffer?n&te.ExcludeBuffers?!1:this.enterChild(1,e,t):this.yield(this._tree.enter(e,t,n))}parent(){if(!this.buffer)return this.yieldNode(this.mode&te.IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let e=this.mode&te.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(e)}sibling(e){if(!this.buffer)return this._tree._parent?this.yield(this._tree.index<0?null:this._tree._parent.nextChild(this._tree.index+e,e,0,4,this.mode)):!1;let{buffer:t}=this.buffer,n=this.stack.length-1;if(e<0){let s=n<0?0:this.stack[n]+4;if(this.index!=s)return this.yieldBuf(t.findChild(s,this.index,-1,0,4))}else{let s=t.buffer[this.index+3];if(s<(n<0?t.buffer.length:t.buffer[this.stack[n]+3]))return this.yieldBuf(s)}return n<0?this.yield(this.buffer.parent.nextChild(this.buffer.index+e,e,0,4,this.mode)):!1}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(e){let t,n,{buffer:s}=this;if(s){if(e>0){if(this.index<s.buffer.buffer.length)return!1}else for(let r=0;r<this.index;r++)if(s.buffer.buffer[r+3]<this.index)return!1;({index:t,parent:n}=s)}else({index:t,_parent:n}=this._tree);for(;n;{index:t,_parent:n}=n)if(t>-1)for(let r=t+e,o=e<0?-1:n._tree.children.length;r!=o;r+=e){let l=n._tree.children[r];if(this.mode&te.IncludeAnonymous||l instanceof Ht||!l.type.isAnonymous||ql(l))return!1}return!0}move(e,t){if(t&&this.enterChild(e,0,4))return!0;for(;;){if(this.sibling(e))return!0;if(this.atLastNode(e)||!this.parent())return!1}}next(e=!0){return this.move(1,e)}prev(e=!0){return this.move(-1,e)}moveTo(e,t=0){for(;(this.from==this.to||(t<1?this.from>=e:this.from>e)||(t>-1?this.to<=e:this.to<e))&&this.parent(););for(;this.enterChild(1,e,t););return this}get node(){if(!this.buffer)return this._tree;let e=this.bufferNode,t=null,n=0;if(e&&e.context==this.buffer)e:for(let s=this.index,r=this.stack.length;r>=0;){for(let o=e;o;o=o._parent)if(o.index==s){if(s==this.index)return o;t=o,n=r+1;break e}s=this.stack[--r]}for(let s=n;s<this.stack.length;s++)t=new Ot(this.buffer,t,this.stack[s]);return this.bufferNode=new Ot(this.buffer,t,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(e,t){for(let n=0;;){let s=!1;if(this.type.isAnonymous||e(this)!==!1){if(this.firstChild()){n++;continue}this.type.isAnonymous||(s=!0)}for(;;){if(s&&t&&t(this),s=this.type.isAnonymous,!n)return;if(this.nextSibling())break;this.parent(),n--,s=!0}}}matchContext(e){if(!this.buffer)return Yo(this.node.parent,e);let{buffer:t}=this.buffer,{types:n}=t.set;for(let s=e.length-1,r=this.stack.length-1;s>=0;r--){if(r<0)return Yo(this._tree,e,s);let o=n[t.buffer[this.stack[r]]];if(!o.isAnonymous){if(e[s]&&e[s]!=o.name)return!1;s--}}return!0}}function ql(i){return i.children.some(e=>e instanceof Ht||!e.type.isAnonymous||ql(e))}function wb(i){var e;let{buffer:t,nodeSet:n,maxBufferLength:s=fb,reused:r=[],minRepeatType:o=n.types.length}=i,l=Array.isArray(t)?new $l(t,t.length):t,a=n.types,h=0,c=0;function u(w,S,k,R,I,H){let{id:N,start:D,end:B,size:W}=l,z=c,ce=h;if(W<0)if(l.next(),W==-1){let pt=r[N];k.push(pt),R.push(D-w);return}else if(W==-3){h=N;return}else if(W==-4){c=N;return}else throw new RangeError(`Unrecognized record size: ${W}`);let X=a[N],Ye,ue,Oe=D-w;if(B-D<=s&&(ue=g(l.pos-S,I))){let pt=new Uint16Array(ue.size-ue.skip),Re=l.pos-ue.size,Je=pt.length;for(;l.pos>Re;)Je=b(ue.start,pt,Je);Ye=new Ht(pt,B-ue.start,n),Oe=ue.start-w}else{let pt=l.pos-W;l.next();let Re=[],Je=[],zt=N>=o?N:-1,hn=0,Ri=B,Sr=z;for(;l.pos>pt;)zt>=0&&l.id==zt&&l.size>=0?(l.end<=Ri-s&&(p(Re,Je,D,hn,l.end,Ri,zt,Sr,ce),hn=Re.length,Ri=l.end,Sr=c),l.next()):H>2500?f(D,pt,Re,Je):u(D,pt,Re,Je,zt,H+1);if(zt>=0&&hn>0&&hn<Re.length&&p(Re,Je,D,hn,D,Ri,zt,Sr,ce),Re.reverse(),Je.reverse(),zt>-1&&hn>0){let ba=d(X,ce);Ye=zl(X,Re,Je,0,Re.length,0,B-D,ba,ba)}else Ye=m(X,Re,Je,B-D,z-B,ce)}k.push(Ye),R.push(Oe)}function f(w,S,k,R){let I=[],H=0,N=-1;for(;l.pos>S;){let{id:D,start:B,end:W,size:z}=l;if(z>4)l.next();else{if(N>-1&&B<N)break;N<0&&(N=W-s),I.push(D,B,W),H++,l.next()}}if(H){let D=new Uint16Array(H*4),B=I[I.length-2];for(let W=I.length-3,z=0;W>=0;W-=3)D[z++]=I[W],D[z++]=I[W+1]-B,D[z++]=I[W+2]-B,D[z++]=z;k.push(new Ht(D,I[2]-B,n)),R.push(B-w)}}function d(w,S){return(k,R,I)=>{let H=0,N=k.length-1,D,B;if(N>=0&&(D=k[N])instanceof pe){if(!N&&D.type==w&&D.length==I)return D;(B=D.prop(V.lookAhead))&&(H=R[N]+D.length+B-I)}return m(w,k,R,I,H,S)}}function p(w,S,k,R,I,H,N,D,B){let W=[],z=[];for(;w.length>R;)W.push(w.pop()),z.push(S.pop()+k-I);w.push(m(n.types[N],W,z,H-I,D-H,B)),S.push(I-k)}function m(w,S,k,R,I,H,N){if(H){let D=[V.contextHash,H];N=N?[D].concat(N):[D]}if(I>25){let D=[V.lookAhead,I];N=N?[D].concat(N):[D]}return new pe(w,S,k,R,N)}function g(w,S){let k=l.fork(),R=0,I=0,H=0,N=k.end-s,D={size:0,start:0,skip:0};e:for(let B=k.pos-w;k.pos>B;){let W=k.size;if(k.id==S&&W>=0){D.size=R,D.start=I,D.skip=H,H+=4,R+=4,k.next();continue}let z=k.pos-W;if(W<0||z<B||k.start<N)break;let ce=k.id>=o?4:0,X=k.start;for(k.next();k.pos>z;){if(k.size<0)if(k.size==-3||k.size==-4)ce+=4;else break e;else k.id>=o&&(ce+=4);k.next()}I=X,R+=W,H+=ce}return(S<0||R==w)&&(D.size=R,D.start=I,D.skip=H),D.size>4?D:void 0}function b(w,S,k){let{id:R,start:I,end:H,size:N}=l;if(l.next(),N>=0&&R<o){let D=k;if(N>4){let B=l.pos-(N-4);for(;l.pos>B;)k=b(w,S,k)}S[--k]=D,S[--k]=H-w,S[--k]=I-w,S[--k]=R}else N==-3?h=R:N==-4&&(c=R);return k}let x=[],y=[];for(;l.pos>0;)u(i.start||0,i.bufferStart||0,x,y,-1,0);let v=(e=i.length)!==null&&e!==void 0?e:x.length?y[0]+x[0].length:0;return new pe(a[i.topID],x.reverse(),y.reverse(),v)}const _h=new WeakMap;function ms(i,e){if(!i.isAnonymous||e instanceof Ht||e.type!=i)return 1;let t=_h.get(e);if(t==null){t=1;for(let n of e.children){if(n.type!=i||!(n instanceof pe)){t=1;break}t+=ms(i,n)}_h.set(e,t)}return t}function zl(i,e,t,n,s,r,o,l,a){let h=0;for(let p=n;p<s;p++)h+=ms(i,e[p]);let c=Math.ceil(h*1.5/8),u=[],f=[];function d(p,m,g,b,x){for(let y=g;y<b;){let v=y,w=m[y],S=ms(i,p[y]);for(y++;y<b;y++){let k=ms(i,p[y]);if(S+k>=c)break;S+=k}if(y==v+1){if(S>c){let k=p[v];d(k.children,k.positions,0,k.children.length,m[v]+x);continue}u.push(p[v])}else{let k=m[y-1]+p[y-1].length-w;u.push(zl(i,p,m,v,y,w,k,null,a))}f.push(w+x-r)}}return d(e,t,n,s,0),(l||a)(u,f,o)}class en{constructor(e,t,n,s,r=!1,o=!1){this.from=e,this.to=t,this.tree=n,this.offset=s,this.open=(r?1:0)|(o?2:0)}get openStart(){return(this.open&1)>0}get openEnd(){return(this.open&2)>0}static addTree(e,t=[],n=!1){let s=[new en(0,e.length,e,0,!1,n)];for(let r of t)r.to>e.length&&s.push(r);return s}static applyChanges(e,t,n=128){if(!t.length)return e;let s=[],r=1,o=e.length?e[0]:null;for(let l=0,a=0,h=0;;l++){let c=l<t.length?t[l]:null,u=c?c.fromA:1e9;if(u-a>=n)for(;o&&o.from<u;){let f=o;if(a>=f.from||u<=f.to||h){let d=Math.max(f.from,a)-h,p=Math.min(f.to,u)-h;f=d>=p?null:new en(d,p,f.tree,f.offset+h,l>0,!!c)}if(f&&s.push(f),o.to>u)break;o=r<e.length?e[r++]:null}if(!c)break;a=c.toA,h=c.toA-c.toB}return s}}class yb{startParse(e,t,n){return typeof e=="string"&&(e=new vb(e)),n=n?n.length?n.map(s=>new Vr(s.from,s.to)):[new Vr(0,0)]:[new Vr(0,e.length)],this.createParse(e,t||[],n)}parse(e,t,n){let s=this.startParse(e,t,n);for(;;){let r=s.advance();if(r)return r}}}class vb{constructor(e){this.string=e}get length(){return this.string.length}chunk(e){return this.string.slice(e)}get lineChunks(){return!1}read(e,t){return this.string.slice(e,t)}}new V({perNode:!0});let xb=0;class Be{constructor(e,t,n,s){this.name=e,this.set=t,this.base=n,this.modified=s,this.id=xb++}toString(){let{name:e}=this;for(let t of this.modified)t.name&&(e=`${t.name}(${e})`);return e}static define(e,t){let n=typeof e=="string"?e:"?";if(e instanceof Be&&(t=e),t!=null&&t.base)throw new Error("Can not derive from a modified tag");let s=new Be(n,[],null,[]);if(s.set.push(s),t)for(let r of t.set)s.set.push(r);return s}static defineModifier(e){let t=new Ds(e);return n=>n.modified.indexOf(t)>-1?n:Ds.get(n.base||n,n.modified.concat(t).sort((s,r)=>s.id-r.id))}}let kb=0;class Ds{constructor(e){this.name=e,this.instances=[],this.id=kb++}static get(e,t){if(!t.length)return e;let n=t[0].instances.find(l=>l.base==e&&_b(t,l.modified));if(n)return n;let s=[],r=new Be(e.name,s,e,t);for(let l of t)l.instances.push(r);let o=Sb(t);for(let l of e.set)if(!l.modified.length)for(let a of o)s.push(Ds.get(l,a));return r}}function _b(i,e){return i.length==e.length&&i.every((t,n)=>t==e[n])}function Sb(i){let e=[[]];for(let t=0;t<i.length;t++)for(let n=0,s=e.length;n<s;n++)e.push(e[n].concat(i[t]));return e.sort((t,n)=>n.length-t.length)}function Cb(i){let e=Object.create(null);for(let t in i){let n=i[t];Array.isArray(n)||(n=[n]);for(let s of t.split(" "))if(s){let r=[],o=2,l=s;for(let u=0;;){if(l=="..."&&u>0&&u+3==s.length){o=1;break}let f=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(l);if(!f)throw new RangeError("Invalid path: "+s);if(r.push(f[0]=="*"?"":f[0][0]=='"'?JSON.parse(f[0]):f[0]),u+=f[0].length,u==s.length)break;let d=s[u++];if(u==s.length&&d=="!"){o=0;break}if(d!="/")throw new RangeError("Invalid path: "+s);l=s.slice(u)}let a=r.length-1,h=r[a];if(!h)throw new RangeError("Invalid path: "+s);let c=new gi(n,o,a>0?r.slice(0,a):null);e[h]=c.sort(e[h])}}return uf.add(e)}const uf=new V({combine(i,e){let t,n,s;for(;i||e;){if(!i||e&&i.depth<=e.depth?(s=e,e=e.next):(s=i,i=i.next),t&&t.mode==s.mode&&!s.context&&!t.context)continue;let r=new gi(s.tags,s.mode,s.context);t?t.next=r:n=r,t=r}return n}});class gi{constructor(e,t,n,s){this.tags=e,this.mode=t,this.context=n,this.next=s}get opaque(){return this.mode==0}get inherit(){return this.mode==1}sort(e){return!e||e.depth<this.depth?(this.next=e,this):(e.next=this.sort(e.next),e)}get depth(){return this.context?this.context.length:0}}gi.empty=new gi([],2,null);function ff(i,e){let t=Object.create(null);for(let r of i)if(!Array.isArray(r.tag))t[r.tag.id]=r.class;else for(let o of r.tag)t[o.id]=r.class;let{scope:n,all:s=null}=e||{};return{style:r=>{let o=s;for(let l of r)for(let a of l.set){let h=t[a.id];if(h){o=o?o+" "+h:h;break}}return o},scope:n}}function Ab(i,e){let t=null;for(let n of i){let s=n.style(e);s&&(t=t?t+" "+s:s)}return t}function Mb(i,e,t,n=0,s=i.length){let r=new Eb(n,Array.isArray(e)?e:[e],t);r.highlightRange(i.cursor(),n,s,"",r.highlighters),r.flush(s)}class Eb{constructor(e,t,n){this.at=e,this.highlighters=t,this.span=n,this.class=""}startSpan(e,t){t!=this.class&&(this.flush(e),e>this.at&&(this.at=e),this.class=t)}flush(e){e>this.at&&this.class&&this.span(this.at,e,this.class)}highlightRange(e,t,n,s,r){let{type:o,from:l,to:a}=e;if(l>=n||a<=t)return;o.isTop&&(r=this.highlighters.filter(d=>!d.scope||d.scope(o)));let h=s,c=Tb(e)||gi.empty,u=Ab(r,c.tags);if(u&&(h&&(h+=" "),h+=u,c.mode==1&&(s+=(s?" ":"")+u)),this.startSpan(Math.max(t,l),h),c.opaque)return;let f=e.tree&&e.tree.prop(V.mounted);if(f&&f.overlay){let d=e.node.enter(f.overlay[0].from+l,1),p=this.highlighters.filter(g=>!g.scope||g.scope(f.tree.type)),m=e.firstChild();for(let g=0,b=l;;g++){let x=g<f.overlay.length?f.overlay[g]:null,y=x?x.from+l:a,v=Math.max(t,b),w=Math.min(n,y);if(v<w&&m)for(;e.from<w&&(this.highlightRange(e,v,w,s,r),this.startSpan(Math.min(w,e.to),h),!(e.to>=y||!e.nextSibling())););if(!x||y>n)break;b=x.to+l,b>t&&(this.highlightRange(d.cursor(),Math.max(t,x.from+l),Math.min(n,b),"",p),this.startSpan(Math.min(n,b),h))}m&&e.parent()}else if(e.firstChild()){f&&(s="");do if(!(e.to<=t)){if(e.from>=n)break;this.highlightRange(e,t,n,s,r),this.startSpan(Math.min(n,e.to),h)}while(e.nextSibling());e.parent()}}}function Tb(i){let e=i.type.prop(uf);for(;e&&e.context&&!i.matchContext(e.context);)e=e.next;return e||null}const A=Be.define,Yi=A(),Mt=A(),Sh=A(Mt),Ch=A(Mt),Et=A(),Ji=A(Et),$r=A(Et),et=A(),Kt=A(et),Qe=A(),Ze=A(),Xo=A(),Un=A(Xo),Xi=A(),E={comment:Yi,lineComment:A(Yi),blockComment:A(Yi),docComment:A(Yi),name:Mt,variableName:A(Mt),typeName:Sh,tagName:A(Sh),propertyName:Ch,attributeName:A(Ch),className:A(Mt),labelName:A(Mt),namespace:A(Mt),macroName:A(Mt),literal:Et,string:Ji,docString:A(Ji),character:A(Ji),attributeValue:A(Ji),number:$r,integer:A($r),float:A($r),bool:A(Et),regexp:A(Et),escape:A(Et),color:A(Et),url:A(Et),keyword:Qe,self:A(Qe),null:A(Qe),atom:A(Qe),unit:A(Qe),modifier:A(Qe),operatorKeyword:A(Qe),controlKeyword:A(Qe),definitionKeyword:A(Qe),moduleKeyword:A(Qe),operator:Ze,derefOperator:A(Ze),arithmeticOperator:A(Ze),logicOperator:A(Ze),bitwiseOperator:A(Ze),compareOperator:A(Ze),updateOperator:A(Ze),definitionOperator:A(Ze),typeOperator:A(Ze),controlOperator:A(Ze),punctuation:Xo,separator:A(Xo),bracket:Un,angleBracket:A(Un),squareBracket:A(Un),paren:A(Un),brace:A(Un),content:et,heading:Kt,heading1:A(Kt),heading2:A(Kt),heading3:A(Kt),heading4:A(Kt),heading5:A(Kt),heading6:A(Kt),contentSeparator:A(et),list:A(et),quote:A(et),emphasis:A(et),strong:A(et),link:A(et),monospace:A(et),strikethrough:A(et),inserted:A(),deleted:A(),changed:A(),invalid:A(),meta:Xi,documentMeta:A(Xi),annotation:A(Xi),processingInstruction:A(Xi),definition:Be.defineModifier("definition"),constant:Be.defineModifier("constant"),function:Be.defineModifier("function"),standard:Be.defineModifier("standard"),local:Be.defineModifier("local"),special:Be.defineModifier("special")};for(let i in E){let e=E[i];e instanceof Be&&(e.name=i)}ff([{tag:E.link,class:"tok-link"},{tag:E.heading,class:"tok-heading"},{tag:E.emphasis,class:"tok-emphasis"},{tag:E.strong,class:"tok-strong"},{tag:E.keyword,class:"tok-keyword"},{tag:E.atom,class:"tok-atom"},{tag:E.bool,class:"tok-bool"},{tag:E.url,class:"tok-url"},{tag:E.labelName,class:"tok-labelName"},{tag:E.inserted,class:"tok-inserted"},{tag:E.deleted,class:"tok-deleted"},{tag:E.literal,class:"tok-literal"},{tag:E.string,class:"tok-string"},{tag:E.number,class:"tok-number"},{tag:[E.regexp,E.escape,E.special(E.string)],class:"tok-string2"},{tag:E.variableName,class:"tok-variableName"},{tag:E.local(E.variableName),class:"tok-variableName tok-local"},{tag:E.definition(E.variableName),class:"tok-variableName tok-definition"},{tag:E.special(E.variableName),class:"tok-variableName2"},{tag:E.definition(E.propertyName),class:"tok-propertyName tok-definition"},{tag:E.typeName,class:"tok-typeName"},{tag:E.namespace,class:"tok-namespace"},{tag:E.className,class:"tok-className"},{tag:E.macroName,class:"tok-macroName"},{tag:E.propertyName,class:"tok-propertyName"},{tag:E.operator,class:"tok-operator"},{tag:E.comment,class:"tok-comment"},{tag:E.meta,class:"tok-meta"},{tag:E.invalid,class:"tok-invalid"},{tag:E.punctuation,class:"tok-punctuation"}]);var qr;const Zn=new V,Lb=new V;class lt{constructor(e,t,n=[],s=""){this.data=e,this.name=s,$.prototype.hasOwnProperty("tree")||Object.defineProperty($.prototype,"tree",{get(){return we(this)}}),this.parser=t,this.extension=[Ft.of(this),$.languageData.of((r,o,l)=>{let a=Ah(r,o,l),h=a.type.prop(Zn);if(!h)return[];let c=r.facet(h),u=a.type.prop(Lb);if(u){let f=a.resolve(o-a.from,l);for(let d of u)if(d.test(f,r)){let p=r.facet(d.facet);return d.type=="replace"?p:p.concat(c)}}return c})].concat(n)}isActiveAt(e,t,n=-1){return Ah(e,t,n).type.prop(Zn)==this.data}findRegions(e){let t=e.facet(Ft);if((t==null?void 0:t.data)==this.data)return[{from:0,to:e.doc.length}];if(!t||!t.allowsNesting)return[];let n=[],s=(r,o)=>{if(r.prop(Zn)==this.data){n.push({from:o,to:o+r.length});return}let l=r.prop(V.mounted);if(l){if(l.tree.prop(Zn)==this.data){if(l.overlay)for(let a of l.overlay)n.push({from:a.from+o,to:a.to+o});else n.push({from:o,to:o+r.length});return}else if(l.overlay){let a=n.length;if(s(l.tree,l.overlay[0].from+o),n.length>a)return}}for(let a=0;a<r.children.length;a++){let h=r.children[a];h instanceof pe&&s(h,r.positions[a]+o)}};return s(we(e),0),n}get allowsNesting(){return!0}}lt.setState=P.define();function Ah(i,e,t){let n=i.facet(Ft),s=we(i).topNode;if(!n||n.allowsNesting)for(let r=s;r;r=r.enter(e,t,te.ExcludeBuffers|te.EnterBracketed))r.type.isTop&&(s=r);return s}function we(i){let e=i.field(lt.state,!1);return e?e.tree:pe.empty}class Db{constructor(e){this.doc=e,this.cursorPos=0,this.string="",this.cursor=e.iter()}get length(){return this.doc.length}syncTo(e){return this.string=this.cursor.next(e-this.cursorPos).value,this.cursorPos=e+this.string.length,this.cursorPos-this.string.length}chunk(e){return this.syncTo(e),this.string}get lineChunks(){return!0}read(e,t){let n=this.cursorPos-this.string.length;return e<n||t>=this.cursorPos?this.doc.sliceString(e,t):this.string.slice(e-n,t-n)}}let jn=null;class Os{constructor(e,t,n=[],s,r,o,l,a){this.parser=e,this.state=t,this.fragments=n,this.tree=s,this.treeLen=r,this.viewport=o,this.skipped=l,this.scheduleOn=a,this.parse=null,this.tempSkipped=[]}static create(e,t,n){return new Os(e,t,[],pe.empty,0,n,[],null)}startParse(){return this.parser.startParse(new Db(this.state.doc),this.fragments)}work(e,t){return t!=null&&t>=this.state.doc.length&&(t=void 0),this.tree!=pe.empty&&this.isDone(t??this.state.doc.length)?(this.takeTree(),!0):this.withContext(()=>{var n;if(typeof e=="number"){let s=Date.now()+e;e=()=>Date.now()>s}for(this.parse||(this.parse=this.startParse()),t!=null&&(this.parse.stoppedAt==null||this.parse.stoppedAt>t)&&t<this.state.doc.length&&this.parse.stopAt(t);;){let s=this.parse.advance();if(s)if(this.fragments=this.withoutTempSkipped(en.addTree(s,this.fragments,this.parse.stoppedAt!=null)),this.treeLen=(n=this.parse.stoppedAt)!==null&&n!==void 0?n:this.state.doc.length,this.tree=s,this.parse=null,this.treeLen<(t??this.state.doc.length))this.parse=this.startParse();else return!0;if(e())return!1}})}takeTree(){let e,t;this.parse&&(e=this.parse.parsedPos)>=this.treeLen&&((this.parse.stoppedAt==null||this.parse.stoppedAt>e)&&this.parse.stopAt(e),this.withContext(()=>{for(;!(t=this.parse.advance()););}),this.treeLen=e,this.tree=t,this.fragments=this.withoutTempSkipped(en.addTree(this.tree,this.fragments,!0)),this.parse=null)}withContext(e){let t=jn;jn=this;try{return e()}finally{jn=t}}withoutTempSkipped(e){for(let t;t=this.tempSkipped.pop();)e=Mh(e,t.from,t.to);return e}changes(e,t){let{fragments:n,tree:s,treeLen:r,viewport:o,skipped:l}=this;if(this.takeTree(),!e.empty){let a=[];if(e.iterChangedRanges((h,c,u,f)=>a.push({fromA:h,toA:c,fromB:u,toB:f})),n=en.applyChanges(n,a),s=pe.empty,r=0,o={from:e.mapPos(o.from,-1),to:e.mapPos(o.to,1)},this.skipped.length){l=[];for(let h of this.skipped){let c=e.mapPos(h.from,1),u=e.mapPos(h.to,-1);c<u&&l.push({from:c,to:u})}}}return new Os(this.parser,t,n,s,r,o,l,this.scheduleOn)}updateViewport(e){if(this.viewport.from==e.from&&this.viewport.to==e.to)return!1;this.viewport=e;let t=this.skipped.length;for(let n=0;n<this.skipped.length;n++){let{from:s,to:r}=this.skipped[n];s<e.to&&r>e.from&&(this.fragments=Mh(this.fragments,s,r),this.skipped.splice(n--,1))}return this.skipped.length>=t?!1:(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(e,t){this.skipped.push({from:e,to:t})}static getSkippingParser(e){return new class extends yb{createParse(t,n,s){let r=s[0].from,o=s[s.length-1].to;return{parsedPos:r,advance(){let a=jn;if(a){for(let h of s)a.tempSkipped.push(h);e&&(a.scheduleOn=a.scheduleOn?Promise.all([a.scheduleOn,e]):e)}return this.parsedPos=o,new pe(He.none,[],[],o-r)},stoppedAt:null,stopAt(){}}}}}isDone(e){e=Math.min(e,this.state.doc.length);let t=this.fragments;return this.treeLen>=e&&t.length&&t[0].from==0&&t[0].to>=e}static get(){return jn}}function Mh(i,e,t){return en.applyChanges(i,[{fromA:e,toA:t,fromB:e,toB:t}])}class Pn{constructor(e){this.context=e,this.tree=e.tree}apply(e){if(!e.docChanged&&this.tree==this.context.tree)return this;let t=this.context.changes(e.changes,e.state),n=this.context.treeLen==e.startState.doc.length?void 0:Math.max(e.changes.mapPos(this.context.treeLen),t.viewport.to);return t.work(20,n)||t.takeTree(),new Pn(t)}static init(e){let t=Math.min(3e3,e.doc.length),n=Os.create(e.facet(Ft).parser,e,{from:0,to:t});return n.work(20,t)||n.takeTree(),new Pn(n)}}lt.state=Z.define({create:Pn.init,update(i,e){for(let t of e.effects)if(t.is(lt.setState))return t.value;return e.startState.facet(Ft)!=e.state.facet(Ft)?Pn.init(e.state):i.apply(e)}});let df=i=>{let e=setTimeout(()=>i(),500);return()=>clearTimeout(e)};typeof requestIdleCallback<"u"&&(df=i=>{let e=-1,t=setTimeout(()=>{e=requestIdleCallback(i,{timeout:400})},100);return()=>e<0?clearTimeout(t):cancelIdleCallback(e)});const zr=typeof navigator<"u"&&(!((qr=navigator.scheduling)===null||qr===void 0)&&qr.isInputPending)?()=>navigator.scheduling.isInputPending():null,Ob=ne.fromClass(class{constructor(e){this.view=e,this.working=null,this.workScheduled=0,this.chunkEnd=-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(e){let t=this.view.state.field(lt.state).context;(t.updateViewport(e.view.viewport)||this.view.viewport.to>t.treeLen)&&this.scheduleWork(),(e.docChanged||e.selectionSet)&&(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(t)}scheduleWork(){if(this.working)return;let{state:e}=this.view,t=e.field(lt.state);(t.tree!=t.context.tree||!t.context.isDone(e.doc.length))&&(this.working=df(this.work))}work(e){this.working=null;let t=Date.now();if(this.chunkEnd<t&&(this.chunkEnd<0||this.view.hasFocus)&&(this.chunkEnd=t+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:n,viewport:{to:s}}=this.view,r=n.field(lt.state);if(r.tree==r.context.tree&&r.context.isDone(s+1e5))return;let o=Date.now()+Math.min(this.chunkBudget,100,e&&!zr?Math.max(25,e.timeRemaining()-5):1e9),l=r.context.treeLen<s&&n.doc.length>s+1e3,a=r.context.work(()=>zr&&zr()||Date.now()>o,s+(l?0:1e5));this.chunkBudget-=Date.now()-t,(a||this.chunkBudget<=0)&&(r.context.takeTree(),this.view.dispatch({effects:lt.setState.of(new Pn(r.context))})),this.chunkBudget>0&&!(a&&!l)&&this.scheduleWork(),this.checkAsyncSchedule(r.context)}checkAsyncSchedule(e){e.scheduleOn&&(this.workScheduled++,e.scheduleOn.then(()=>this.scheduleWork()).catch(t=>Me(this.view.state,t)).then(()=>this.workScheduled--),e.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),Ft=T.define({combine(i){return i.length?i[0]:null},enables:i=>[lt.state,Ob,C.contentAttributes.compute([i],e=>{let t=e.facet(i);return t&&t.name?{"data-language":t.name}:{}})]}),Rb=T.define(),ar=T.define({combine:i=>{if(!i.length)return"  ";let e=i[0];if(!e||/\S/.test(e)||Array.from(e).some(t=>t!=e[0]))throw new Error("Invalid indent unit: "+JSON.stringify(i[0]));return e}});function Rs(i){let e=i.facet(ar);return e.charCodeAt(0)==9?i.tabSize*e.length:e.length}function bi(i,e){let t="",n=i.tabSize,s=i.facet(ar)[0];if(s=="	"){for(;e>=n;)t+="	",e-=n;s=" "}for(let r=0;r<e;r++)t+=s;return t}function Kl(i,e){i instanceof $&&(i=new hr(i));for(let n of i.state.facet(Rb)){let s=n(i,e);if(s!==void 0)return s}let t=we(i.state);return t.length>=e?Ib(i,t,e):null}class hr{constructor(e,t={}){this.state=e,this.options=t,this.unit=Rs(e)}lineAt(e,t=1){let n=this.state.doc.lineAt(e),{simulateBreak:s,simulateDoubleBreak:r}=this.options;return s!=null&&s>=n.from&&s<=n.to?r&&s==e?{text:"",from:e}:(t<0?s<e:s<=e)?{text:n.text.slice(s-n.from),from:s}:{text:n.text.slice(0,s-n.from),from:n.from}:n}textAfterPos(e,t=1){if(this.options.simulateDoubleBreak&&e==this.options.simulateBreak)return"";let{text:n,from:s}=this.lineAt(e,t);return n.slice(e-s,Math.min(n.length,e+100-s))}column(e,t=1){let{text:n,from:s}=this.lineAt(e,t),r=this.countColumn(n,e-s),o=this.options.overrideIndentation?this.options.overrideIndentation(s):-1;return o>-1&&(r+=o-this.countColumn(n,n.search(/\S|$/))),r}countColumn(e,t=e.length){return Fn(e,this.state.tabSize,t)}lineIndent(e,t=1){let{text:n,from:s}=this.lineAt(e,t),r=this.options.overrideIndentation;if(r){let o=r(s);if(o>-1)return o}return this.countColumn(n,n.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||null}}const Bb=new V;function Ib(i,e,t){let n=e.resolveStack(t),s=e.resolveInner(t,-1).resolve(t,0).enterUnfinishedNodesBefore(t);if(s!=n.node){let r=[];for(let o=s;o&&!(o.from<n.node.from||o.to>n.node.to||o.from==n.node.from&&o.type==n.node.type);o=o.parent)r.push(o);for(let o=r.length-1;o>=0;o--)n={node:r[o],next:n}}return pf(n,i,t)}function pf(i,e,t){for(let n=i;n;n=n.next){let s=Pb(n.node);if(s)return s(Ul.create(e,t,n))}return 0}function Nb(i){return i.pos==i.options.simulateBreak&&i.options.simulateDoubleBreak}function Pb(i){let e=i.type.prop(Bb);if(e)return e;let t=i.firstChild,n;if(t&&(n=t.type.prop(V.closedBy))){let s=i.lastChild,r=s&&n.indexOf(s.name)>-1;return o=>Vb(o,!0,1,void 0,r&&!Nb(o)?s.from:void 0)}return i.parent==null?Wb:null}function Wb(){return 0}class Ul extends hr{constructor(e,t,n){super(e.state,e.options),this.base=e,this.pos=t,this.context=n}get node(){return this.context.node}static create(e,t,n){return new Ul(e,t,n)}get textAfter(){return this.textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(e){let t=this.state.doc.lineAt(e.from);for(;;){let n=e.resolve(t.from);for(;n.parent&&n.parent.from==n.from;)n=n.parent;if(Hb(n,e))break;t=this.state.doc.lineAt(n.from)}return this.lineIndent(t.from)}continue(){return pf(this.context.next,this.base,this.pos)}}function Hb(i,e){for(let t=e;t;t=t.parent)if(i==t)return!0;return!1}function Fb(i){let e=i.node,t=e.childAfter(e.from),n=e.lastChild;if(!t)return null;let s=i.options.simulateBreak,r=i.state.doc.lineAt(t.from),o=s==null||s<=r.from?r.to:Math.min(r.to,s);for(let l=t.to;;){let a=e.childAfter(l);if(!a||a==n)return null;if(!a.type.isSkipped){if(a.from>=o)return null;let h=/^ */.exec(r.text.slice(t.to-r.from))[0].length;return{from:t.from,to:t.to+h}}l=a.to}}function Vb(i,e,t,n,s){let r=i.textAfter,o=r.match(/^\s*/)[0].length,l=n&&r.slice(o,o+n.length)==n||s==i.pos+o,a=Fb(i);return a?l?i.column(a.from):i.column(a.to):i.baseIndent+(l?0:i.unit*t)}const $b=200;function qb(){return $.transactionFilter.of(i=>{if(!i.docChanged||!i.isUserEvent("input.type")&&!i.isUserEvent("input.complete"))return i;let e=i.startState.languageDataAt("indentOnInput",i.startState.selection.main.head);if(!e.length)return i;let t=i.newDoc,{head:n}=i.newSelection.main,s=t.lineAt(n);if(n>s.from+$b)return i;let r=t.sliceString(s.from,n);if(!e.some(h=>h.test(r)))return i;let{state:o}=i,l=-1,a=[];for(let{head:h}of o.selection.ranges){let c=o.doc.lineAt(h);if(c.from==l)continue;l=c.from;let u=Kl(o,c.from);if(u==null)continue;let f=/^\s*/.exec(c.text)[0],d=bi(o,u);f!=d&&a.push({from:c.from,to:c.from+f.length,insert:d})}return a.length?[i,{changes:a,sequential:!0}]:i})}const zb=T.define(),Kb=new V;function Ub(i,e,t){let n=we(i);if(n.length<t)return null;let s=n.resolveStack(t,1),r=null;for(let o=s;o;o=o.next){let l=o.node;if(l.to<=t||l.from>t)continue;if(r&&l.from<e)break;let a=l.type.prop(Kb);if(a&&(l.to<n.length-50||n.length==i.doc.length||!jb(l))){let h=a(l,i);h&&h.from<=t&&h.from>=e&&h.to>t&&(r=h)}}return r}function jb(i){let e=i.lastChild;return e&&e.to==i.to&&e.type.isError}function Bs(i,e,t){for(let n of i.facet(zb)){let s=n(i,e,t);if(s)return s}return Ub(i,e,t)}function mf(i,e){let t=e.mapPos(i.from,1),n=e.mapPos(i.to,-1);return t>=n?void 0:{from:t,to:n}}const cr=P.define({map:mf}),Ti=P.define({map:mf});function gf(i){let e=[];for(let{head:t}of i.state.selection.ranges)e.some(n=>n.from<=t&&n.to>=t)||e.push(i.lineBlockAt(t));return e}const rn=Z.define({create(){return L.none},update(i,e){e.isUserEvent("delete")&&e.changes.iterChangedRanges((n,s)=>i=Eh(i,n,s)),i=i.map(e.changes);let t=[];for(let n of e.effects)n.is(cr)&&!Gb(i,n.value.from,n.value.to)?t.push(n.value):n.is(Ti)&&(i=i.update({filter:(s,r)=>n.value.from!=s||n.value.to!=r,filterFrom:n.value.from,filterTo:n.value.to}));if(t.length){let{preparePlaceholder:n}=e.state.facet(yf),s=t.map(r=>(n?L.replace({widget:new tw(n(e.state,r))}):Th).range(r.from,r.to));i=i.update({add:s})}return e.selection&&(i=Eh(i,e.selection.main.head)),i},provide:i=>C.decorations.from(i),toJSON(i,e){let t=[];return i.between(0,e.doc.length,(n,s)=>{t.push(n,s)}),t},fromJSON(i){if(!Array.isArray(i)||i.length%2)throw new RangeError("Invalid JSON for fold state");let e=[];for(let t=0;t<i.length;){let n=i[t++],s=i[t++];if(typeof n!="number"||typeof s!="number")throw new RangeError("Invalid JSON for fold state");e.push(Th.range(n,s))}return L.set(e,!0)}});function Eh(i,e,t=e){let n=!1;return i.between(e,t,(s,r)=>{s<t&&r>e&&(n=!0)}),n?i.update({filterFrom:e,filterTo:t,filter:(s,r)=>s>=t||r<=e}):i}function Is(i,e,t){var n;let s=null;return(n=i.field(rn,!1))===null||n===void 0||n.between(e,t,(r,o)=>{(!s||s.from>r)&&(s={from:r,to:o})}),s}function Gb(i,e,t){let n=!1;return i.between(e,e,(s,r)=>{s==e&&r==t&&(n=!0)}),n}function bf(i,e){return i.field(rn,!1)?e:e.concat(P.appendConfig.of(vf()))}const Yb=i=>{for(let e of gf(i)){let t=Bs(i.state,e.from,e.to);if(t)return i.dispatch({effects:bf(i.state,[cr.of(t),wf(i,t)])}),!0}return!1},Jb=i=>{if(!i.state.field(rn,!1))return!1;let e=[];for(let t of gf(i)){let n=Is(i.state,t.from,t.to);n&&e.push(Ti.of(n),wf(i,n,!1))}return e.length&&i.dispatch({effects:e}),e.length>0};function wf(i,e,t=!0){let n=i.state.doc.lineAt(e.from).number,s=i.state.doc.lineAt(e.to).number;return C.announce.of(`${i.state.phrase(t?"Folded lines":"Unfolded lines")} ${n} ${i.state.phrase("to")} ${s}.`)}const Xb=i=>{let{state:e}=i,t=[];for(let n=0;n<e.doc.length;){let s=i.lineBlockAt(n),r=Bs(e,s.from,s.to);r&&t.push(cr.of(r)),n=(r?i.lineBlockAt(r.to):s).to+1}return t.length&&i.dispatch({effects:bf(i.state,t)}),!!t.length},Qb=i=>{let e=i.state.field(rn,!1);if(!e||!e.size)return!1;let t=[];return e.between(0,i.state.doc.length,(n,s)=>{t.push(Ti.of({from:n,to:s}))}),i.dispatch({effects:t}),!0},Zb=[{key:"Ctrl-Shift-[",mac:"Cmd-Alt-[",run:Yb},{key:"Ctrl-Shift-]",mac:"Cmd-Alt-]",run:Jb},{key:"Ctrl-Alt-[",run:Xb},{key:"Ctrl-Alt-]",run:Qb}],ew={placeholderDOM:null,preparePlaceholder:null,placeholderText:"…"},yf=T.define({combine(i){return dt(i,ew)}});function vf(i){return[rn,sw]}function xf(i,e){let{state:t}=i,n=t.facet(yf),s=o=>{let l=i.lineBlockAt(i.posAtDOM(o.target)),a=Is(i.state,l.from,l.to);a&&i.dispatch({effects:Ti.of(a)}),o.preventDefault()};if(n.placeholderDOM)return n.placeholderDOM(i,s,e);let r=document.createElement("span");return r.textContent=n.placeholderText,r.setAttribute("aria-label",t.phrase("folded code")),r.title=t.phrase("unfold"),r.className="cm-foldPlaceholder",r.onclick=s,r}const Th=L.replace({widget:new class extends Ct{toDOM(i){return xf(i,null)}}});class tw extends Ct{constructor(e){super(),this.value=e}eq(e){return this.value==e.value}toDOM(e){return xf(e,this.value)}}const nw={openText:"⌄",closedText:"›",markerDOM:null,domEventHandlers:{},foldingChanged:()=>!1};class Kr extends kt{constructor(e,t){super(),this.config=e,this.open=t}eq(e){return this.config==e.config&&this.open==e.open}toDOM(e){if(this.config.markerDOM)return this.config.markerDOM(this.open);let t=document.createElement("span");return t.textContent=this.open?this.config.openText:this.config.closedText,t.title=e.state.phrase(this.open?"Fold line":"Unfold line"),t}}function iw(i={}){let e={...nw,...i},t=new Kr(e,!0),n=new Kr(e,!1),s=ne.fromClass(class{constructor(o){this.from=o.viewport.from,this.markers=this.buildMarkers(o)}update(o){(o.docChanged||o.viewportChanged||o.startState.facet(Ft)!=o.state.facet(Ft)||o.startState.field(rn,!1)!=o.state.field(rn,!1)||we(o.startState)!=we(o.state)||e.foldingChanged(o))&&(this.markers=this.buildMarkers(o.view))}buildMarkers(o){let l=new ft;for(let a of o.viewportLineBlocks){let h=Is(o.state,a.from,a.to)?n:Bs(o.state,a.from,a.to)?t:null;h&&l.add(a.from,a.from,h)}return l.finish()}}),{domEventHandlers:r}=e;return[s,tb({class:"cm-foldGutter",markers(o){var l;return((l=o.plugin(s))===null||l===void 0?void 0:l.markers)||F.empty},initialSpacer(){return new Kr(e,!1)},domEventHandlers:{...r,click:(o,l,a)=>{if(r.click&&r.click(o,l,a))return!0;let h=Is(o.state,l.from,l.to);if(h)return o.dispatch({effects:Ti.of(h)}),!0;let c=Bs(o.state,l.from,l.to);return c?(o.dispatch({effects:cr.of(c)}),!0):!1}}}),vf()]}const sw=C.baseTheme({".cm-foldPlaceholder":{backgroundColor:"#eee",border:"1px solid #ddd",color:"#888",borderRadius:".2em",margin:"0 1px",padding:"0 1px",cursor:"pointer"},".cm-foldGutter span":{padding:"0 1px",cursor:"pointer"}});class ur{constructor(e,t){this.specs=e;let n;function s(l){let a=Nt.newName();return(n||(n=Object.create(null)))["."+a]=l,a}const r=typeof t.all=="string"?t.all:t.all?s(t.all):void 0,o=t.scope;this.scope=o instanceof lt?l=>l.prop(Zn)==o.data:o?l=>l==o:void 0,this.style=ff(e.map(l=>({tag:l.tag,class:l.class||s(Object.assign({},l,{tag:null}))})),{all:r}).style,this.module=n?new Nt(n):null,this.themeType=t.themeType}static define(e,t){return new ur(e,t||{})}}const Qo=T.define(),kf=T.define({combine(i){return i.length?[i[0]]:null}});function Ur(i){let e=i.facet(Qo);return e.length?e:i.facet(kf)}function rw(i,e){let t=[lw],n;return i instanceof ur&&(i.module&&t.push(C.styleModule.of(i.module)),n=i.themeType),e!=null&&e.fallback?t.push(kf.of(i)):n?t.push(Qo.computeN([C.darkTheme],s=>s.facet(C.darkTheme)==(n=="dark")?[i]:[])):t.push(Qo.of(i)),t}class ow{constructor(e){this.markCache=Object.create(null),this.tree=we(e.state),this.decorations=this.buildDeco(e,Ur(e.state)),this.decoratedTo=e.viewport.to}update(e){let t=we(e.state),n=Ur(e.state),s=n!=Ur(e.startState),{viewport:r}=e.view,o=e.changes.mapPos(this.decoratedTo,1);t.length<r.to&&!s&&t.type==this.tree.type&&o>=r.to?(this.decorations=this.decorations.map(e.changes),this.decoratedTo=o):(t!=this.tree||e.viewportChanged||s)&&(this.tree=t,this.decorations=this.buildDeco(e.view,n),this.decoratedTo=r.to)}buildDeco(e,t){if(!t||!this.tree.length)return L.none;let n=new ft;for(let{from:s,to:r}of e.visibleRanges)Mb(this.tree,t,(o,l,a)=>{n.add(o,l,this.markCache[a]||(this.markCache[a]=L.mark({class:a})))},s,r);return n.finish()}}const lw=St.high(ne.fromClass(ow,{decorations:i=>i.decorations})),aw=ur.define([{tag:E.meta,color:"#404740"},{tag:E.link,textDecoration:"underline"},{tag:E.heading,textDecoration:"underline",fontWeight:"bold"},{tag:E.emphasis,fontStyle:"italic"},{tag:E.strong,fontWeight:"bold"},{tag:E.strikethrough,textDecoration:"line-through"},{tag:E.keyword,color:"#708"},{tag:[E.atom,E.bool,E.url,E.contentSeparator,E.labelName],color:"#219"},{tag:[E.literal,E.inserted],color:"#164"},{tag:[E.string,E.deleted],color:"#a11"},{tag:[E.regexp,E.escape,E.special(E.string)],color:"#e40"},{tag:E.definition(E.variableName),color:"#00f"},{tag:E.local(E.variableName),color:"#30a"},{tag:[E.typeName,E.namespace],color:"#085"},{tag:E.className,color:"#167"},{tag:[E.special(E.variableName),E.macroName],color:"#256"},{tag:E.definition(E.propertyName),color:"#00c"},{tag:E.comment,color:"#940"},{tag:E.invalid,color:"#f00"}]),hw=C.baseTheme({"&.cm-focused .cm-matchingBracket":{backgroundColor:"#328c8252"},"&.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bb555544"}}),_f=1e4,Sf="()[]{}",Cf=T.define({combine(i){return dt(i,{afterCursor:!0,brackets:Sf,maxScanDistance:_f,renderMatch:fw})}}),cw=L.mark({class:"cm-matchingBracket"}),uw=L.mark({class:"cm-nonmatchingBracket"});function fw(i){let e=[],t=i.matched?cw:uw;return e.push(t.range(i.start.from,i.start.to)),i.end&&e.push(t.range(i.end.from,i.end.to)),e}function Lh(i){let e=[],t=i.facet(Cf);for(let n of i.selection.ranges){if(!n.empty)continue;let s=at(i,n.head,-1,t)||n.head>0&&at(i,n.head-1,1,t)||t.afterCursor&&(at(i,n.head,1,t)||n.head<i.doc.length&&at(i,n.head+1,-1,t));s&&(e=e.concat(t.renderMatch(s,i)))}return L.set(e,!0)}const dw=ne.fromClass(class{constructor(i){this.paused=!1,this.decorations=Lh(i.state)}update(i){(i.docChanged||i.selectionSet||this.paused)&&(i.view.composing?(this.decorations=this.decorations.map(i.changes),this.paused=!0):(this.decorations=Lh(i.state),this.paused=!1))}},{decorations:i=>i.decorations}),pw=[dw,hw];function mw(i={}){return[Cf.of(i),pw]}const gw=new V;function Zo(i,e,t){let n=i.prop(e<0?V.openedBy:V.closedBy);if(n)return n;if(i.name.length==1){let s=t.indexOf(i.name);if(s>-1&&s%2==(e<0?1:0))return[t[s+e]]}return null}function el(i){let e=i.type.prop(gw);return e?e(i.node):i}function at(i,e,t,n={}){let s=n.maxScanDistance||_f,r=n.brackets||Sf,o=we(i),l=o.resolveInner(e,t);for(let a=l;a;a=a.parent){let h=Zo(a.type,t,r);if(h&&a.from<a.to){let c=el(a);if(c&&(t>0?e>=c.from&&e<c.to:e>c.from&&e<=c.to))return bw(i,e,t,a,c,h,r)}}return ww(i,e,t,o,l.type,s,r)}function bw(i,e,t,n,s,r,o){let l=n.parent,a={from:s.from,to:s.to},h=0,c=l==null?void 0:l.cursor();if(c&&(t<0?c.childBefore(n.from):c.childAfter(n.to)))do if(t<0?c.to<=n.from:c.from>=n.to){if(h==0&&r.indexOf(c.type.name)>-1&&c.from<c.to){let u=el(c);return{start:a,end:u?{from:u.from,to:u.to}:void 0,matched:!0}}else if(Zo(c.type,t,o))h++;else if(Zo(c.type,-t,o)){if(h==0){let u=el(c);return{start:a,end:u&&u.from<u.to?{from:u.from,to:u.to}:void 0,matched:!1}}h--}}while(t<0?c.prevSibling():c.nextSibling());return{start:a,matched:!1}}function ww(i,e,t,n,s,r,o){if(t<0?!e:e==i.doc.length)return null;let l=t<0?i.sliceDoc(e-1,e):i.sliceDoc(e,e+1),a=o.indexOf(l);if(a<0||a%2==0!=t>0)return null;let h={from:t<0?e-1:e,to:t>0?e+1:e},c=i.doc.iterRange(e,t>0?i.doc.length:0),u=0;for(let f=0;!c.next().done&&f<=r;){let d=c.value;t<0&&(f+=d.length);let p=e+f*t;for(let m=t>0?0:d.length-1,g=t>0?d.length:-1;m!=g;m+=t){let b=o.indexOf(d[m]);if(!(b<0||n.resolveInner(p+m,1).type!=s))if(b%2==0==t>0)u++;else{if(u==1)return{start:h,end:{from:p+m,to:p+m+1},matched:b>>1==a>>1};u--}}t>0&&(f+=d.length)}return c.done?{start:h,matched:!1}:null}const yw=Object.create(null),Dh=[He.none],Oh=[],Rh=Object.create(null),vw=Object.create(null);for(let[i,e]of[["variable","variableName"],["variable-2","variableName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attributeName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header","heading"],["property","propertyName"]])vw[i]=xw(yw,e);function jr(i,e){Oh.indexOf(i)>-1||(Oh.push(i),console.warn(e))}function xw(i,e){let t=[];for(let l of e.split(" ")){let a=[];for(let h of l.split(".")){let c=i[h]||E[h];c?typeof c=="function"?a.length?a=a.map(c):jr(h,`Modifier ${h} used at start of tag`):a.length?jr(h,`Tag ${h} used as modifier`):a=Array.isArray(c)?c:[c]:jr(h,`Unknown highlighting tag ${h}`)}for(let h of a)t.push(h)}if(!t.length)return 0;let n=e.replace(/ /g,"_"),s=n+" "+t.map(l=>l.id),r=Rh[s];if(r)return r.id;let o=Rh[s]=He.define({id:Dh.length,name:n,props:[Cb({[n]:t})]});return Dh.push(o),o.id}j.RTL,j.LTR;const kw=i=>{let{state:e}=i,t=e.doc.lineAt(e.selection.main.from),n=Gl(i.state,t.from);return n.line?_w(i):n.block?Cw(i):!1};function jl(i,e){return({state:t,dispatch:n})=>{if(t.readOnly)return!1;let s=i(e,t);return s?(n(t.update(s)),!0):!1}}const _w=jl(Ew,0),Sw=jl(Af,0),Cw=jl((i,e)=>Af(i,e,Mw(e)),0);function Gl(i,e){let t=i.languageDataAt("commentTokens",e,1);return t.length?t[0]:{}}const Gn=50;function Aw(i,{open:e,close:t},n,s){let r=i.sliceDoc(n-Gn,n),o=i.sliceDoc(s,s+Gn),l=/\s*$/.exec(r)[0].length,a=/^\s*/.exec(o)[0].length,h=r.length-l;if(r.slice(h-e.length,h)==e&&o.slice(a,a+t.length)==t)return{open:{pos:n-l,margin:l&&1},close:{pos:s+a,margin:a&&1}};let c,u;s-n<=2*Gn?c=u=i.sliceDoc(n,s):(c=i.sliceDoc(n,n+Gn),u=i.sliceDoc(s-Gn,s));let f=/^\s*/.exec(c)[0].length,d=/\s*$/.exec(u)[0].length,p=u.length-d-t.length;return c.slice(f,f+e.length)==e&&u.slice(p,p+t.length)==t?{open:{pos:n+f+e.length,margin:/\s/.test(c.charAt(f+e.length))?1:0},close:{pos:s-d-t.length,margin:/\s/.test(u.charAt(p-1))?1:0}}:null}function Mw(i){let e=[];for(let t of i.selection.ranges){let n=i.doc.lineAt(t.from),s=t.to<=n.to?n:i.doc.lineAt(t.to);s.from>n.from&&s.from==t.to&&(s=t.to==n.to+1?n:i.doc.lineAt(t.to-1));let r=e.length-1;r>=0&&e[r].to>n.from?e[r].to=s.to:e.push({from:n.from+/^\s*/.exec(n.text)[0].length,to:s.to})}return e}function Af(i,e,t=e.selection.ranges){let n=t.map(r=>Gl(e,r.from).block);if(!n.every(r=>r))return null;let s=t.map((r,o)=>Aw(e,n[o],r.from,r.to));if(i!=2&&!s.every(r=>r))return{changes:e.changes(t.map((r,o)=>s[o]?[]:[{from:r.from,insert:n[o].open+" "},{from:r.to,insert:" "+n[o].close}]))};if(i!=1&&s.some(r=>r)){let r=[];for(let o=0,l;o<s.length;o++)if(l=s[o]){let a=n[o],{open:h,close:c}=l;r.push({from:h.pos-a.open.length,to:h.pos+h.margin},{from:c.pos-c.margin,to:c.pos+a.close.length})}return{changes:r}}return null}function Ew(i,e,t=e.selection.ranges){let n=[],s=-1;e:for(let{from:r,to:o}of t){let l=n.length,a=1e9,h;for(let c=r;c<=o;){let u=e.doc.lineAt(c);if(h==null&&(h=Gl(e,u.from).line,!h))continue e;if(u.from>s&&(r==o||o>u.from)){s=u.from;let f=/^\s*/.exec(u.text)[0].length,d=f==u.length,p=u.text.slice(f,f+h.length)==h?f:-1;f<u.text.length&&f<a&&(a=f),n.push({line:u,comment:p,token:h,indent:f,empty:d,single:!1})}c=u.to+1}if(a<1e9)for(let c=l;c<n.length;c++)n[c].indent<n[c].line.text.length&&(n[c].indent=a);n.length==l+1&&(n[l].single=!0)}if(i!=2&&n.some(r=>r.comment<0&&(!r.empty||r.single))){let r=[];for(let{line:l,token:a,indent:h,empty:c,single:u}of n)(u||!c)&&r.push({from:l.from+h,insert:a+" "});let o=e.changes(r);return{changes:o,selection:e.selection.map(o,1)}}else if(i!=1&&n.some(r=>r.comment>=0)){let r=[];for(let{line:o,comment:l,token:a}of n)if(l>=0){let h=o.from+l,c=h+a.length;o.text[c-o.from]==" "&&c++,r.push({from:h,to:c})}return{changes:r}}return null}const tl=Ue.define(),nl=Ue.define(),Tw=T.define(),Mf=T.define({combine(i){return dt(i,{minDepth:100,newGroupDelay:500,joinToEvent:(e,t)=>t},{minDepth:Math.max,newGroupDelay:Math.min,joinToEvent:(e,t)=>(n,s)=>e(n,s)||t(n,s)})}}),Ef=Z.define({create(){return ht.empty},update(i,e){let t=e.state.facet(Mf),n=e.annotation(tl);if(n){let a=Ee.fromTransaction(e,n.selection),h=n.side,c=h==0?i.undone:i.done;return a?c=Ps(c,c.length,t.minDepth,a):c=Lf(c,e.startState.selection),new ht(h==0?n.rest:c,h==0?c:n.rest)}let s=e.annotation(nl);if((s=="full"||s=="before")&&(i=i.isolate()),e.annotation(se.addToHistory)===!1)return e.changes.empty?i:i.addMapping(e.changes.desc);let r=Ee.fromTransaction(e),o=e.annotation(se.time),l=e.annotation(se.userEvent);return r?i=i.addChanges(r,o,l,t,e):e.selection&&(i=i.addSelection(e.startState.selection,o,l,t.newGroupDelay)),(s=="full"||s=="after")&&(i=i.isolate()),i},toJSON(i){return{done:i.done.map(e=>e.toJSON()),undone:i.undone.map(e=>e.toJSON())}},fromJSON(i){return new ht(i.done.map(Ee.fromJSON),i.undone.map(Ee.fromJSON))}});function Lw(i={}){return[Ef,Mf.of(i),C.domEventHandlers({beforeinput(e,t){let n=e.inputType=="historyUndo"?Yl:e.inputType=="historyRedo"?Ns:null;return n?(e.preventDefault(),n(t)):!1}})]}function fr(i,e){return function({state:t,dispatch:n}){if(!e&&t.readOnly)return!1;let s=t.field(Ef,!1);if(!s)return!1;let r=s.pop(i,t,e);return r?(n(r),!0):!1}}const Yl=fr(0,!1),Ns=fr(1,!1),Dw=fr(0,!0),Ow=fr(1,!0);class Ee{constructor(e,t,n,s,r){this.changes=e,this.effects=t,this.mapped=n,this.startSelection=s,this.selectionsAfter=r}setSelAfter(e){return new Ee(this.changes,this.effects,this.mapped,this.startSelection,e)}toJSON(){var e,t,n;return{changes:(e=this.changes)===null||e===void 0?void 0:e.toJSON(),mapped:(t=this.mapped)===null||t===void 0?void 0:t.toJSON(),startSelection:(n=this.startSelection)===null||n===void 0?void 0:n.toJSON(),selectionsAfter:this.selectionsAfter.map(s=>s.toJSON())}}static fromJSON(e){return new Ee(e.changes&&ie.fromJSON(e.changes),[],e.mapped&&ut.fromJSON(e.mapped),e.startSelection&&_.fromJSON(e.startSelection),e.selectionsAfter.map(_.fromJSON))}static fromTransaction(e,t){let n=Ne;for(let s of e.startState.facet(Tw)){let r=s(e);r.length&&(n=n.concat(r))}return!n.length&&e.changes.empty?null:new Ee(e.changes.invert(e.startState.doc),n,void 0,t||e.startState.selection,Ne)}static selection(e){return new Ee(void 0,Ne,void 0,void 0,e)}}function Ps(i,e,t,n){let s=e+1>t+20?e-t-1:0,r=i.slice(s,e);return r.push(n),r}function Rw(i,e){let t=[],n=!1;return i.iterChangedRanges((s,r)=>t.push(s,r)),e.iterChangedRanges((s,r,o,l)=>{for(let a=0;a<t.length;){let h=t[a++],c=t[a++];l>=h&&o<=c&&(n=!0)}}),n}function Bw(i,e){return i.ranges.length==e.ranges.length&&i.ranges.filter((t,n)=>t.empty!=e.ranges[n].empty).length===0}function Tf(i,e){return i.length?e.length?i.concat(e):i:e}const Ne=[],Iw=200;function Lf(i,e){if(i.length){let t=i[i.length-1],n=t.selectionsAfter.slice(Math.max(0,t.selectionsAfter.length-Iw));return n.length&&n[n.length-1].eq(e)?i:(n.push(e),Ps(i,i.length-1,1e9,t.setSelAfter(n)))}else return[Ee.selection([e])]}function Nw(i){let e=i[i.length-1],t=i.slice();return t[i.length-1]=e.setSelAfter(e.selectionsAfter.slice(0,e.selectionsAfter.length-1)),t}function Gr(i,e){if(!i.length)return i;let t=i.length,n=Ne;for(;t;){let s=Pw(i[t-1],e,n);if(s.changes&&!s.changes.empty||s.effects.length){let r=i.slice(0,t);return r[t-1]=s,r}else e=s.mapped,t--,n=s.selectionsAfter}return n.length?[Ee.selection(n)]:Ne}function Pw(i,e,t){let n=Tf(i.selectionsAfter.length?i.selectionsAfter.map(l=>l.map(e)):Ne,t);if(!i.changes)return Ee.selection(n);let s=i.changes.map(e),r=e.mapDesc(i.changes,!0),o=i.mapped?i.mapped.composeDesc(r):r;return new Ee(s,P.mapEffects(i.effects,e),o,i.startSelection.map(r),n)}const Ww=/^(input\.type|delete)($|\.)/;class ht{constructor(e,t,n=0,s=void 0){this.done=e,this.undone=t,this.prevTime=n,this.prevUserEvent=s}isolate(){return this.prevTime?new ht(this.done,this.undone):this}addChanges(e,t,n,s,r){let o=this.done,l=o[o.length-1];return l&&l.changes&&!l.changes.empty&&e.changes&&(!n||Ww.test(n))&&(!l.selectionsAfter.length&&t-this.prevTime<s.newGroupDelay&&s.joinToEvent(r,Rw(l.changes,e.changes))||n=="input.type.compose")?o=Ps(o,o.length-1,s.minDepth,new Ee(e.changes.compose(l.changes),Tf(P.mapEffects(e.effects,l.changes),l.effects),l.mapped,l.startSelection,Ne)):o=Ps(o,o.length,s.minDepth,e),new ht(o,Ne,t,n)}addSelection(e,t,n,s){let r=this.done.length?this.done[this.done.length-1].selectionsAfter:Ne;return r.length>0&&t-this.prevTime<s&&n==this.prevUserEvent&&n&&/^select($|\.)/.test(n)&&Bw(r[r.length-1],e)?this:new ht(Lf(this.done,e),this.undone,t,n)}addMapping(e){return new ht(Gr(this.done,e),Gr(this.undone,e),this.prevTime,this.prevUserEvent)}pop(e,t,n){let s=e==0?this.done:this.undone;if(s.length==0)return null;let r=s[s.length-1],o=r.selectionsAfter[0]||(r.startSelection?r.startSelection.map(r.changes.invertedDesc,1):t.selection);if(n&&r.selectionsAfter.length)return t.update({selection:r.selectionsAfter[r.selectionsAfter.length-1],annotations:tl.of({side:e,rest:Nw(s),selection:o}),userEvent:e==0?"select.undo":"select.redo",scrollIntoView:!0});if(r.changes){let l=s.length==1?Ne:s.slice(0,s.length-1);return r.mapped&&(l=Gr(l,r.mapped)),t.update({changes:r.changes,selection:r.startSelection,effects:r.effects,annotations:tl.of({side:e,rest:l,selection:o}),filter:!1,userEvent:e==0?"undo":"redo",scrollIntoView:!0})}else return null}}ht.empty=new ht(Ne,Ne);const Hw=[{key:"Mod-z",run:Yl,preventDefault:!0},{key:"Mod-y",mac:"Mod-Shift-z",run:Ns,preventDefault:!0},{linux:"Ctrl-Shift-z",run:Ns,preventDefault:!0},{key:"Mod-u",run:Dw,preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:Ow,preventDefault:!0}];function Vn(i,e){return _.create(i.ranges.map(e),i.mainIndex)}function je(i,e){return i.update({selection:e,scrollIntoView:!0,userEvent:"select"})}function Ge({state:i,dispatch:e},t){let n=Vn(i.selection,t);return n.eq(i.selection,!0)?!1:(e(je(i,n)),!0)}function dr(i,e){return _.cursor(e?i.to:i.from)}function Df(i,e){return Ge(i,t=>t.empty?i.moveByChar(t,e):dr(t,e))}function ye(i){return i.textDirectionAt(i.state.selection.main.head)==j.LTR}const Of=i=>Df(i,!ye(i)),Rf=i=>Df(i,ye(i));function Bf(i,e){return Ge(i,t=>t.empty?i.moveByGroup(t,e):dr(t,e))}const Fw=i=>Bf(i,!ye(i)),Vw=i=>Bf(i,ye(i));function $w(i,e,t){if(e.type.prop(t))return!0;let n=e.to-e.from;return n&&(n>2||/[^\s,.;:]/.test(i.sliceDoc(e.from,e.to)))||e.firstChild}function pr(i,e,t){let n=we(i).resolveInner(e.head),s=t?V.closedBy:V.openedBy;for(let a=e.head;;){let h=t?n.childAfter(a):n.childBefore(a);if(!h)break;$w(i,h,s)?n=h:a=t?h.to:h.from}let r=n.type.prop(s),o,l;return r&&(o=t?at(i,n.from,1):at(i,n.to,-1))&&o.matched?l=t?o.end.to:o.end.from:l=t?n.to:n.from,_.cursor(l,t?-1:1)}const qw=i=>Ge(i,e=>pr(i.state,e,!ye(i))),zw=i=>Ge(i,e=>pr(i.state,e,ye(i)));function If(i,e){return Ge(i,t=>{if(!t.empty)return dr(t,e);let n=i.moveVertically(t,e);return n.head!=t.head?n:i.moveToLineBoundary(t,e)})}const Nf=i=>If(i,!1),Pf=i=>If(i,!0);function Wf(i){let e=i.scrollDOM.clientHeight<i.scrollDOM.scrollHeight-2,t=0,n=0,s;if(e){for(let r of i.state.facet(C.scrollMargins)){let o=r(i);o!=null&&o.top&&(t=Math.max(o==null?void 0:o.top,t)),o!=null&&o.bottom&&(n=Math.max(o==null?void 0:o.bottom,n))}s=i.scrollDOM.clientHeight-t-n}else s=(i.dom.ownerDocument.defaultView||window).innerHeight;return{marginTop:t,marginBottom:n,selfScroll:e,height:Math.max(i.defaultLineHeight,s-5)}}function Hf(i,e){let t=Wf(i),{state:n}=i,s=Vn(n.selection,o=>o.empty?i.moveVertically(o,e,t.height):dr(o,e));if(s.eq(n.selection))return!1;let r;if(t.selfScroll){let o=i.coordsAtPos(n.selection.main.head),l=i.scrollDOM.getBoundingClientRect(),a=l.top+t.marginTop,h=l.bottom-t.marginBottom;o&&o.top>a&&o.bottom<h&&(r=C.scrollIntoView(s.main.head,{y:"start",yMargin:o.top-a}))}return i.dispatch(je(n,s),{effects:r}),!0}const Bh=i=>Hf(i,!1),il=i=>Hf(i,!0);function qt(i,e,t){let n=i.lineBlockAt(e.head),s=i.moveToLineBoundary(e,t);if(s.head==e.head&&s.head!=(t?n.to:n.from)&&(s=i.moveToLineBoundary(e,t,!1)),!t&&s.head==n.from&&n.length){let r=/^\s*/.exec(i.state.sliceDoc(n.from,Math.min(n.from+100,n.to)))[0].length;r&&e.head!=n.from+r&&(s=_.cursor(n.from+r))}return s}const Kw=i=>Ge(i,e=>qt(i,e,!0)),Uw=i=>Ge(i,e=>qt(i,e,!1)),jw=i=>Ge(i,e=>qt(i,e,!ye(i))),Gw=i=>Ge(i,e=>qt(i,e,ye(i))),Yw=i=>Ge(i,e=>i.moveToLineBoundary(e,!1,!1)),Jw=i=>Ge(i,e=>i.moveToLineBoundary(e,!0,!1));function Xw(i,e,t){let n=!1,s=Vn(i.selection,r=>{let o=at(i,r.head,-1)||at(i,r.head,1)||r.head>0&&at(i,r.head-1,1)||r.head<i.doc.length&&at(i,r.head+1,-1);if(!o||!o.end)return r;n=!0;let l=o.start.from==r.head?o.end.to:o.end.from;return _.cursor(l)});return n?(e(je(i,s)),!0):!1}const Qw=({state:i,dispatch:e})=>Xw(i,e);function Fe(i,e,t){let n=Vn(i.state.selection,s=>{s.undirectional&&s.head>=s.anchor!=e&&(s=_.range(s.head,s.anchor));let r=t(s);return _.range(s.anchor,r.head,r.goalColumn,r.bidiLevel||void 0,r.assoc)});return n.eq(i.state.selection)?!1:(i.dispatch(je(i.state,n)),!0)}function Ff(i,e){return Fe(i,e,t=>i.moveByChar(t,e))}const Vf=i=>Ff(i,!ye(i)),$f=i=>Ff(i,ye(i));function qf(i,e){return Fe(i,e,t=>i.moveByGroup(t,e))}const Zw=i=>qf(i,!ye(i)),ey=i=>qf(i,ye(i)),ty=i=>{let e=!ye(i);return Fe(i,e,t=>pr(i.state,t,e))},ny=i=>{let e=ye(i);return Fe(i,e,t=>pr(i.state,t,e))};function zf(i,e){return Fe(i,e,t=>i.moveVertically(t,e))}const Kf=i=>zf(i,!1),Uf=i=>zf(i,!0);function jf(i,e){return Fe(i,e,t=>i.moveVertically(t,e,Wf(i).height))}const Ih=i=>jf(i,!1),Nh=i=>jf(i,!0),iy=i=>Fe(i,!0,e=>qt(i,e,!0)),sy=i=>Fe(i,!1,e=>qt(i,e,!1)),ry=i=>{let e=!ye(i);return Fe(i,e,t=>qt(i,t,e))},oy=i=>{let e=ye(i);return Fe(i,e,t=>qt(i,t,e))},ly=i=>Fe(i,!1,e=>_.cursor(i.lineBlockAt(e.head).from)),ay=i=>Fe(i,!0,e=>_.cursor(i.lineBlockAt(e.head).to)),Ph=({state:i,dispatch:e})=>(e(je(i,{anchor:0})),!0),Wh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.doc.length})),!0),Hh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.selection.main.anchor,head:0})),!0),Fh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.selection.main.anchor,head:i.doc.length})),!0),hy=({state:i,dispatch:e})=>(e(i.update({selection:{anchor:0,head:i.doc.length},userEvent:"select"})),!0),cy=({state:i,dispatch:e})=>{let t=mr(i).map(({from:n,to:s})=>_.undirectionalRange(n,Math.min(s+1,i.doc.length)));return e(i.update({selection:_.create(t),userEvent:"select"})),!0},uy=({state:i,dispatch:e})=>{let t=Vn(i.selection,n=>{let s=we(i),r=s.resolveStack(n.from,1);if(n.empty){let o=s.resolveStack(n.from,-1);o.node.from>=r.node.from&&o.node.to<=r.node.to&&(r=o)}for(let o=r;o;o=o.next){let{node:l}=o;if((l.from<n.from&&l.to>=n.to||l.to>n.to&&l.from<=n.from)&&o.next)return _.undirectionalRange(l.from,l.to)}return n});return t.eq(i.selection)?!1:(e(je(i,t)),!0)};function Gf(i,e){let{state:t}=i,n=t.selection,s=t.selection.ranges.slice();for(let r of t.selection.ranges){let o=t.doc.lineAt(r.head);if(e?o.to<i.state.doc.length:o.from>0)for(let l=r;;){let a=i.moveVertically(l,e);if(a.head<o.from||a.head>o.to){s.some(h=>h.head==a.head)||s.push(a);break}else{if(a.head==l.head)break;l=a}}}return s.length==n.ranges.length?!1:(i.dispatch(je(t,_.create(s,s.length-1))),!0)}const fy=i=>Gf(i,!1),dy=i=>Gf(i,!0),py=({state:i,dispatch:e})=>{let t=i.selection,n=null;return t.ranges.length>1?n=_.create([t.main]):t.main.empty||(n=_.create([_.cursor(t.main.head)])),n?(e(je(i,n)),!0):!1};function Li(i,e){if(i.state.readOnly)return!1;let t="delete.selection",{state:n}=i,s=n.changeByRange(r=>{let{from:o,to:l}=r;if(o==l){let a=e(r);a<o?(t="delete.backward",a=Qi(i,a,!1)):a>o&&(t="delete.forward",a=Qi(i,a,!0)),o=Math.min(o,a),l=Math.max(l,a)}else o=Qi(i,o,!1),l=Qi(i,l,!0);return o==l?{range:r}:{changes:{from:o,to:l},range:_.cursor(o,o<r.head?-1:1)}});return s.changes.empty?!1:(i.dispatch(n.update(s,{scrollIntoView:!0,userEvent:t,effects:t=="delete.selection"?C.announce.of(n.phrase("Selection deleted")):void 0})),!0)}function Qi(i,e,t){if(i instanceof C)for(let n of i.state.facet(C.atomicRanges).map(s=>s(i)))n.between(e,e,(s,r)=>{s<e&&r>e&&(e=t?r:s)});return e}const Yf=(i,e,t)=>Li(i,n=>{let s=n.from,{state:r}=i,o=r.doc.lineAt(s),l,a;if(t&&!e&&s>o.from&&s<o.from+200&&!/[^ \t]/.test(l=o.text.slice(0,s-o.from))){if(l[l.length-1]=="	")return s-1;let h=Fn(l,r.tabSize),c=h%Rs(r)||Rs(r);for(let u=0;u<c&&l[l.length-1-u]==" ";u++)s--;a=s}else a=ae(o.text,s-o.from,e,e)+o.from,a==s&&o.number!=(e?r.doc.lines:1)?a+=e?1:-1:!e&&/[\ufe00-\ufe0f]/.test(o.text.slice(a-o.from,s-o.from))&&(a=ae(o.text,a-o.from,!1,!1)+o.from);return a}),sl=i=>Yf(i,!1,!0),Jf=i=>Yf(i,!0,!1),Xf=(i,e)=>Li(i,t=>{let n=t.head,{state:s}=i,r=s.doc.lineAt(n),o=s.charCategorizer(n);for(let l=null;;){if(n==(e?r.to:r.from)){n==t.head&&r.number!=(e?s.doc.lines:1)&&(n+=e?1:-1);break}let a=ae(r.text,n-r.from,e)+r.from,h=r.text.slice(Math.min(n,a)-r.from,Math.max(n,a)-r.from),c=o(h);if(l!=null&&c!=l)break;(h!=" "||n!=t.head)&&(l=c),n=a}return n}),Qf=i=>Xf(i,!1),my=i=>Xf(i,!0),gy=i=>Li(i,e=>{let t=i.lineBlockAt(e.head).to;return e.head<t?t:Math.min(i.state.doc.length,e.head+1)}),by=i=>Li(i,e=>{let t=i.moveToLineBoundary(e,!1).head;return e.head>t?t:Math.max(0,e.head-1)}),wy=i=>Li(i,e=>{let t=i.moveToLineBoundary(e,!0).head;return e.head<t?t:Math.min(i.state.doc.length,e.head+1)}),yy=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=i.changeByRange(n=>({changes:{from:n.from,to:n.to,insert:q.of(["",""])},range:_.cursor(n.from)}));return e(i.update(t,{scrollIntoView:!0,userEvent:"input"})),!0},vy=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=i.changeByRange(n=>{if(!n.empty||n.from==0||n.from==i.doc.length)return{range:n};let s=n.from,r=i.doc.lineAt(s),o=s==r.from?s-1:ae(r.text,s-r.from,!1)+r.from,l=s==r.to?s+1:ae(r.text,s-r.from,!0)+r.from;return{changes:{from:o,to:l,insert:i.doc.slice(s,l).append(i.doc.slice(o,s))},range:_.cursor(l)}});return t.changes.empty?!1:(e(i.update(t,{scrollIntoView:!0,userEvent:"move.character"})),!0)};function mr(i){let e=[],t=-1;for(let n of i.selection.ranges){let s=i.doc.lineAt(n.from),r=i.doc.lineAt(n.to);if(!n.empty&&n.to==r.from&&(r=i.doc.lineAt(n.to-1)),t>=s.number){let o=e[e.length-1];o.to=r.to,o.ranges.push(n)}else e.push({from:s.from,to:r.to,ranges:[n]});t=r.number+1}return e}function Zf(i,e,t){if(i.readOnly)return!1;let n=[],s=[];for(let r of mr(i)){if(t?r.to==i.doc.length:r.from==0)continue;let o=i.doc.lineAt(t?r.to+1:r.from-1),l=o.length+1;if(t){n.push({from:r.to,to:o.to},{from:r.from,insert:o.text+i.lineBreak});for(let a of r.ranges)s.push(_.range(Math.min(i.doc.length,a.anchor+l),Math.min(i.doc.length,a.head+l)))}else{n.push({from:o.from,to:r.from},{from:r.to,insert:i.lineBreak+o.text});for(let a of r.ranges)s.push(_.range(a.anchor-l,a.head-l))}}return n.length?(e(i.update({changes:n,scrollIntoView:!0,selection:_.create(s,i.selection.mainIndex),userEvent:"move.line"})),!0):!1}const xy=({state:i,dispatch:e})=>Zf(i,e,!1),ky=({state:i,dispatch:e})=>Zf(i,e,!0);function ed(i,e,t){if(i.readOnly)return!1;let n=[];for(let r of mr(i))t?n.push({from:r.from,insert:i.doc.slice(r.from,r.to)+i.lineBreak}):n.push({from:r.to,insert:i.lineBreak+i.doc.slice(r.from,r.to)});let s=i.changes(n);return e(i.update({changes:s,selection:i.selection.map(s,t?1:-1),scrollIntoView:!0,userEvent:"input.copyline"})),!0}const _y=({state:i,dispatch:e})=>ed(i,e,!1),Sy=({state:i,dispatch:e})=>ed(i,e,!0),Cy=i=>{if(i.state.readOnly)return!1;let{state:e}=i,t=e.changes(mr(e).map(({from:s,to:r})=>(s>0?s--:r<e.doc.length&&r++,{from:s,to:r}))),n=Vn(e.selection,s=>{let r;if(i.lineWrapping){let o=i.lineBlockAt(s.head),l=i.coordsAtPos(s.head,s.assoc||1);l&&(r=o.bottom+i.documentTop-l.bottom+i.defaultLineHeight/2)}return i.moveVertically(s,!0,r)}).map(t);return i.dispatch({changes:t,selection:n,scrollIntoView:!0,userEvent:"delete.line"}),!0};function Ay(i,e){if(/\(\)|\[\]|\{\}/.test(i.sliceDoc(e-1,e+1)))return{from:e,to:e};let t=we(i).resolveInner(e),n=t.childBefore(e),s=t.childAfter(e),r;return n&&s&&n.to<=e&&s.from>=e&&(r=n.type.prop(V.closedBy))&&r.indexOf(s.name)>-1&&i.doc.lineAt(n.to).from==i.doc.lineAt(s.from).from&&!/\S/.test(i.sliceDoc(n.to,s.from))?{from:n.to,to:s.from}:null}const Vh=td(!1),My=td(!0);function td(i){return({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=e.changeByRange(s=>{let{from:r,to:o}=s,l=e.doc.lineAt(r),a=!i&&r==o&&Ay(e,r);i&&(r=o=(o<=l.to?l:e.doc.lineAt(o)).to);let h=new hr(e,{simulateBreak:r,simulateDoubleBreak:!!a}),c=Kl(h,r);for(c==null&&(c=Fn(/^\s*/.exec(e.doc.lineAt(r).text)[0],e.tabSize));o<l.to&&/\s/.test(l.text[o-l.from]);)o++;a?{from:r,to:o}=a:r>l.from&&r<l.from+100&&!/\S/.test(l.text.slice(0,r))&&(r=l.from);let u=["",bi(e,c)];return a&&u.push(bi(e,h.lineIndent(l.from,-1))),{changes:{from:r,to:o,insert:q.of(u)},range:_.cursor(r+1+u[1].length)}});return t(e.update(n,{scrollIntoView:!0,userEvent:"input"})),!0}}function Jl(i,e){let t=-1;return i.changeByRange(n=>{let s=[];for(let o=n.from;o<=n.to;){let l=i.doc.lineAt(o);l.number>t&&(n.empty||n.to>l.from)&&(e(l,s,n),t=l.number),o=l.to+1}let r=i.changes(s);return{changes:s,range:_.range(r.mapPos(n.anchor,1),r.mapPos(n.head,1))}})}const Ey=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=Object.create(null),n=new hr(i,{overrideIndentation:r=>{let o=t[r];return o??-1}}),s=Jl(i,(r,o,l)=>{let a=Kl(n,r.from);if(a==null)return;/\S/.test(r.text)||(a=0);let h=/^\s*/.exec(r.text)[0],c=bi(i,a);(h!=c||l.from<r.from+h.length)&&(t[r.from]=a,o.push({from:r.from,to:r.from+h.length,insert:c}))});return s.changes.empty||e(i.update(s,{userEvent:"indent"})),!0},nd=({state:i,dispatch:e})=>i.readOnly?!1:(e(i.update(Jl(i,(t,n)=>{n.push({from:t.from,insert:i.facet(ar)})}),{userEvent:"input.indent"})),!0),id=({state:i,dispatch:e})=>i.readOnly?!1:(e(i.update(Jl(i,(t,n)=>{let s=/^\s*/.exec(t.text)[0];if(!s)return;let r=Fn(s,i.tabSize),o=0,l=bi(i,Math.max(0,r-Rs(i)));for(;o<s.length&&o<l.length&&s.charCodeAt(o)==l.charCodeAt(o);)o++;n.push({from:t.from+o,to:t.from+s.length,insert:l.slice(o)})}),{userEvent:"delete.dedent"})),!0),Ty=i=>(i.setTabFocusMode(),!0),Ly=[{key:"Ctrl-b",run:Of,shift:Vf,preventDefault:!0},{key:"Ctrl-f",run:Rf,shift:$f},{key:"Ctrl-p",run:Nf,shift:Kf},{key:"Ctrl-n",run:Pf,shift:Uf},{key:"Ctrl-a",run:Yw,shift:ly},{key:"Ctrl-e",run:Jw,shift:ay},{key:"Ctrl-d",run:Jf},{key:"Ctrl-h",run:sl},{key:"Ctrl-k",run:gy},{key:"Ctrl-Alt-h",run:Qf},{key:"Ctrl-o",run:yy},{key:"Ctrl-t",run:vy},{key:"Ctrl-v",run:il}],Dy=[{key:"ArrowLeft",run:Of,shift:Vf,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:Fw,shift:Zw,preventDefault:!0},{mac:"Cmd-ArrowLeft",run:jw,shift:ry,preventDefault:!0},{key:"ArrowRight",run:Rf,shift:$f,preventDefault:!0},{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:Vw,shift:ey,preventDefault:!0},{mac:"Cmd-ArrowRight",run:Gw,shift:oy,preventDefault:!0},{key:"ArrowUp",run:Nf,shift:Kf,preventDefault:!0},{mac:"Cmd-ArrowUp",run:Ph,shift:Hh},{mac:"Ctrl-ArrowUp",run:Bh,shift:Ih},{key:"ArrowDown",run:Pf,shift:Uf,preventDefault:!0},{mac:"Cmd-ArrowDown",run:Wh,shift:Fh},{mac:"Ctrl-ArrowDown",run:il,shift:Nh},{key:"PageUp",run:Bh,shift:Ih},{key:"PageDown",run:il,shift:Nh},{key:"Home",run:Uw,shift:sy,preventDefault:!0},{key:"Mod-Home",run:Ph,shift:Hh},{key:"End",run:Kw,shift:iy,preventDefault:!0},{key:"Mod-End",run:Wh,shift:Fh},{key:"Enter",run:Vh,shift:Vh},{key:"Mod-a",run:hy},{key:"Backspace",run:sl,shift:sl,preventDefault:!0},{key:"Delete",run:Jf,preventDefault:!0},{key:"Mod-Backspace",mac:"Alt-Backspace",run:Qf,preventDefault:!0},{key:"Mod-Delete",mac:"Alt-Delete",run:my,preventDefault:!0},{mac:"Mod-Backspace",run:by,preventDefault:!0},{mac:"Mod-Delete",run:wy,preventDefault:!0}].concat(Ly.map(i=>({mac:i.key,run:i.run,shift:i.shift}))),Oy=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:qw,shift:ty},{key:"Alt-ArrowRight",mac:"Ctrl-ArrowRight",run:zw,shift:ny},{key:"Alt-ArrowUp",run:xy},{key:"Shift-Alt-ArrowUp",run:_y},{key:"Alt-ArrowDown",run:ky},{key:"Shift-Alt-ArrowDown",run:Sy},{key:"Mod-Alt-ArrowUp",run:fy},{key:"Mod-Alt-ArrowDown",run:dy},{key:"Escape",run:py},{key:"Mod-Enter",run:My},{key:"Alt-l",mac:"Ctrl-l",run:cy},{key:"Mod-i",run:uy,preventDefault:!0},{key:"Mod-[",run:id},{key:"Mod-]",run:nd},{key:"Mod-Alt-\\",run:Ey},{key:"Shift-Mod-k",run:Cy},{key:"Shift-Mod-\\",run:Qw},{key:"Mod-/",run:kw},{key:"Alt-A",mac:"Ctrl-A",run:Sw},{key:"Ctrl-m",mac:"Shift-Alt-m",run:Ty}].concat(Dy),$h=typeof String.prototype.normalize=="function"?i=>i.normalize("NFKD"):i=>i;class Wn{constructor(e,t,n=0,s=e.length,r,o){this.test=o,this.value={from:0,to:0,precise:!1},this.done=!1,this.matches=[],this.buffer="",this.bufferPos=0,this.iter=e.iterRange(n,s),this.bufferStart=n,this.normalize=r?l=>r($h(l)):$h,this.query=this.normalize(t)}peek(){if(this.bufferPos==this.buffer.length){if(this.bufferStart+=this.buffer.length,this.iter.next(),this.iter.done)return-1;this.bufferPos=0,this.buffer=this.iter.value}return Se(this.buffer,this.bufferPos)}next(){for(;this.matches.length;)this.matches.pop();return this.nextOverlapping()}nextOverlapping(){for(;;){let e=this.peek();if(e<0)return this.done=!0,this;let t=Cl(e),n=this.bufferStart+this.bufferPos;this.bufferPos+=st(e);let s=this.normalize(t);if(s.length)for(let r=0,o=n,l=!0;;r++){let a=s.charCodeAt(r),h=this.match(a,o,l,this.bufferPos+this.bufferStart,r==s.length-1);if(h)return this.value=h,this;if(r==s.length-1)break;l&&r<t.length&&t.charCodeAt(r)==a?o++:l=!1}}}match(e,t,n,s,r){let o=null;for(let l=0;l<this.matches.length;){let a=this.matches[l],h=!1;this.query.charCodeAt(a.index)==e&&(a.index==this.query.length-1?o={from:a.from,to:s,precise:r&&a.precise}:(a.index++,h=!0)),h?l++:this.matches.splice(l,1)}return this.query.charCodeAt(0)==e&&(this.query.length==1?o={from:t,to:s,precise:n&&r}:this.matches.push({from:t,index:1,precise:n})),o&&this.test&&!this.test(o.from,o.to,this.buffer,this.bufferStart)&&(o=null),o}}typeof Symbol<"u"&&(Wn.prototype[Symbol.iterator]=function(){return this});const sd={from:-1,to:-1,match:/.*/.exec(""),precise:!0},Xl="gm"+(/x/.unicode==null?"":"u");class rd{constructor(e,t,n,s=0,r=e.length){if(this.text=e,this.to=r,this.curLine="",this.done=!1,this.value=sd,/\\[sWDnr]|\n|\r|\[\^/.test(t))return new od(e,t,n,s,r);this.re=new RegExp(t,Xl+(n!=null&&n.ignoreCase?"i":"")),this.test=n==null?void 0:n.test,this.iter=e.iter();let o=e.lineAt(s);this.curLineStart=o.from,this.matchPos=Ws(e,s),this.getLine(this.curLineStart)}getLine(e){this.iter.next(e),this.iter.lineBreak?this.curLine="":(this.curLine=this.iter.value,this.curLineStart+this.curLine.length>this.to&&(this.curLine=this.curLine.slice(0,this.to-this.curLineStart)),this.iter.next())}nextLine(){this.curLineStart=this.curLineStart+this.curLine.length+1,this.curLineStart>this.to?this.curLine="":this.getLine(0)}next(){for(let e=this.matchPos-this.curLineStart;;){this.re.lastIndex=e;let t=this.matchPos<=this.to&&this.re.exec(this.curLine);if(t){let n=this.curLineStart+t.index,s=n+t[0].length;if(this.matchPos=Ws(this.text,s+(n==s?1:0)),n==this.curLineStart+this.curLine.length&&this.nextLine(),(n<s||n>this.value.to)&&(!this.test||this.test(n,s,t)))return this.value={from:n,to:s,precise:!0,match:t},this;e=this.matchPos-this.curLineStart}else if(this.curLineStart+this.curLine.length<this.to)this.nextLine(),e=0;else return this.done=!0,this}}}const Yr=new WeakMap;class kn{constructor(e,t){this.from=e,this.text=t}get to(){return this.from+this.text.length}static get(e,t,n){let s=Yr.get(e);if(!s||s.from>=n||s.to<=t){let l=new kn(t,e.sliceString(t,n));return Yr.set(e,l),l}if(s.from==t&&s.to==n)return s;let{text:r,from:o}=s;return o>t&&(r=e.sliceString(t,o)+r,o=t),s.to<n&&(r+=e.sliceString(s.to,n)),Yr.set(e,new kn(o,r)),new kn(t,r.slice(t-o,n-o))}}class od{constructor(e,t,n,s,r){this.text=e,this.to=r,this.done=!1,this.value=sd,this.matchPos=Ws(e,s),this.re=new RegExp(t,Xl+(n!=null&&n.ignoreCase?"i":"")),this.test=n==null?void 0:n.test,this.flat=kn.get(e,s,this.chunkEnd(s+5e3))}chunkEnd(e){return e>=this.to?this.to:this.text.lineAt(e).to}next(){for(;;){let e=this.re.lastIndex=this.matchPos-this.flat.from,t=this.re.exec(this.flat.text);if(t&&!t[0]&&t.index==e&&(this.re.lastIndex=e+1,t=this.re.exec(this.flat.text)),t){let n=this.flat.from+t.index,s=n+t[0].length;if((this.flat.to>=this.to||t.index+t[0].length<=this.flat.text.length-10)&&(!this.test||this.test(n,s,t)))return this.value={from:n,to:s,precise:!0,match:t},this.matchPos=Ws(this.text,s+(n==s?1:0)),this}if(this.flat.to==this.to)return this.done=!0,this;this.flat=kn.get(this.text,this.flat.from,this.chunkEnd(this.flat.from+this.flat.text.length*2))}}}typeof Symbol<"u"&&(rd.prototype[Symbol.iterator]=od.prototype[Symbol.iterator]=function(){return this});function Ry(i){try{return new RegExp(i,Xl),!0}catch{return!1}}function Ws(i,e){if(e>=i.length)return e;let t=i.lineAt(e),n;for(;e<t.to&&(n=t.text.charCodeAt(e-t.from))>=56320&&n<57344;)e++;return e}const By=i=>{let e=X0(i,"cm-goto-line");if(e){let o=e.dom.querySelector("input[type=text]");return o&&o.select(),!0}let{state:t}=i,n=String(t.doc.lineAt(i.state.selection.main.head).number),{close:s,result:r}=J0(i,{class:"cm-goto-line",label:t.phrase("Go to line"),input:{type:"text",name:"line",value:n},focus:!0,submitLabel:t.phrase("go")});return r.then(o=>{let l=o&&/^([+-])?(\d+)?(:\d+)?(%)?$/.exec(o.elements.line.value);if(!l){i.dispatch({effects:s});return}let a=t.doc.lineAt(t.selection.main.head),[,h,c,u,f]=l,d=u?+u.slice(1):0,p=c?+c:a.number;if(c&&f){let b=p/100;h&&(b=b*(h=="-"?-1:1)+a.number/t.doc.lines),p=Math.round(t.doc.lines*b)}else c&&h&&(p=p*(h=="-"?-1:1)+a.number);let m=t.doc.line(Math.max(1,Math.min(t.doc.lines,p))),g=_.cursor(m.from+Math.max(0,Math.min(d,m.length)));i.dispatch({effects:[s,C.scrollIntoView(g.from,{y:"center"})],selection:g})}),!0},Iy={highlightWordAroundCursor:!1,minSelectionLength:1,maxMatches:100,wholeWords:!1},Ny=T.define({combine(i){return dt(i,Iy,{highlightWordAroundCursor:(e,t)=>e||t,minSelectionLength:Math.min,maxMatches:Math.min})}});function Py(i){return[$y,Vy]}const Wy=L.mark({class:"cm-selectionMatch"}),Hy=L.mark({class:"cm-selectionMatch cm-selectionMatch-main"});function qh(i,e,t,n){return(t==0||i(e.sliceDoc(t-1,t))!=J.Word)&&(n==e.doc.length||i(e.sliceDoc(n,n+1))!=J.Word)}function Fy(i,e,t,n){return i(e.sliceDoc(t,t+1))==J.Word&&i(e.sliceDoc(n-1,n))==J.Word}const Vy=ne.fromClass(class{constructor(i){this.decorations=this.getDeco(i)}update(i){(i.selectionSet||i.docChanged||i.viewportChanged)&&(this.decorations=this.getDeco(i.view))}getDeco(i){let e=i.state.facet(Ny),{state:t}=i,n=t.selection;if(n.ranges.length>1)return L.none;let s=n.main,r,o=null;if(s.empty){if(!e.highlightWordAroundCursor)return L.none;let a=t.wordAt(s.head);if(!a)return L.none;o=t.charCategorizer(s.head),r=t.sliceDoc(a.from,a.to)}else{let a=s.to-s.from;if(a<e.minSelectionLength||a>200)return L.none;if(e.wholeWords){if(r=t.sliceDoc(s.from,s.to),o=t.charCategorizer(s.head),!(qh(o,t,s.from,s.to)&&Fy(o,t,s.from,s.to)))return L.none}else if(r=t.sliceDoc(s.from,s.to),!r)return L.none}let l=[];for(let a of i.visibleRanges){let h=new Wn(t.doc,r,a.from,a.to);for(;!h.next().done;){let{from:c,to:u}=h.value;if((!o||qh(o,t,c,u))&&(s.empty&&c<=s.from&&u>=s.to?l.push(Hy.range(c,u)):(c>=s.to||u<=s.from)&&l.push(Wy.range(c,u)),l.length>e.maxMatches))return L.none}}return L.set(l)}},{decorations:i=>i.decorations}),$y=C.baseTheme({".cm-selectionMatch":{backgroundColor:"#99ff7780"},".cm-searchMatch .cm-selectionMatch":{backgroundColor:"transparent"}}),qy=({state:i,dispatch:e})=>{let{selection:t}=i,n=_.create(t.ranges.map(s=>i.wordAt(s.head)||_.cursor(s.head)),t.mainIndex);return n.eq(t)?!1:(e(i.update({selection:n})),!0)};function zy(i,e){let{main:t,ranges:n}=i.selection,s=i.wordAt(t.head),r=s&&s.from==t.from&&s.to==t.to;for(let o=!1,l=new Wn(i.doc,e,n[n.length-1].to);;)if(l.next(),l.done){if(o)return null;l=new Wn(i.doc,e,0,Math.max(0,n[n.length-1].from-1)),o=!0}else{if(o&&n.some(a=>a.from==l.value.from))continue;if(r){let a=i.wordAt(l.value.from);if(!a||a.from!=l.value.from||a.to!=l.value.to)continue}return l.value}}const Ky=({state:i,dispatch:e})=>{let{ranges:t}=i.selection;if(t.some(r=>r.from===r.to))return qy({state:i,dispatch:e});let n=i.sliceDoc(t[0].from,t[0].to);if(i.selection.ranges.some(r=>i.sliceDoc(r.from,r.to)!=n))return!1;let s=zy(i,n);return s?(e(i.update({selection:i.selection.addRange(_.range(s.from,s.to),!1),effects:C.scrollIntoView(s.to)})),!0):!1},$n=T.define({combine(i){return dt(i,{top:!1,caseSensitive:!1,literal:!1,regexp:!1,wholeWord:!1,createPanel:e=>new r1(e),scrollToMatch:e=>C.scrollIntoView(e)})}});class ld{constructor(e){this.search=e.search,this.caseSensitive=!!e.caseSensitive,this.literal=!!e.literal,this.regexp=!!e.regexp,this.replace=e.replace||"",this.valid=!!this.search&&(!this.regexp||Ry(this.search)),this.unquoted=this.unquote(this.search),this.wholeWord=!!e.wholeWord,this.test=e.test}unquote(e){return this.literal?e:e.replace(/\\([nrt\\])/g,(t,n)=>n=="n"?`
`:n=="r"?"\r":n=="t"?"	":"\\")}eq(e){return this.search==e.search&&this.replace==e.replace&&this.caseSensitive==e.caseSensitive&&this.regexp==e.regexp&&this.wholeWord==e.wholeWord&&this.test==e.test}create(){return this.regexp?new Xy(this):new Gy(this)}getCursor(e,t=0,n){let s=e.doc?e:$.create({doc:e});return n==null&&(n=s.doc.length),this.regexp?dn(this,s,t,n):fn(this,s,t,n)}}class ad{constructor(e){this.spec=e}}function Uy(i,e,t){return(n,s,r,o)=>{if(t&&!t(n,s,r,o))return!1;let l=n>=o&&s<=o+r.length?r.slice(n-o,s-o):e.doc.sliceString(n,s);return i(l,e,n,s)}}function fn(i,e,t,n){let s;return i.wholeWord&&(s=jy(e.doc,e.charCategorizer(e.selection.main.head))),i.test&&(s=Uy(i.test,e,s)),new Wn(e.doc,i.unquoted,t,n,i.caseSensitive?void 0:r=>r.toLowerCase(),s)}function jy(i,e){return(t,n,s,r)=>((r>t||r+s.length<n)&&(r=Math.max(0,t-2),s=i.sliceString(r,Math.min(i.length,n+2))),(e(Hs(s,t-r))!=J.Word||e(Fs(s,t-r))!=J.Word)&&(e(Fs(s,n-r))!=J.Word||e(Hs(s,n-r))!=J.Word))}class Gy extends ad{constructor(e){super(e)}nextMatch(e,t,n){let s=fn(this.spec,e,n,e.doc.length).nextOverlapping();if(s.done){let r=Math.min(e.doc.length,t+this.spec.unquoted.length);s=fn(this.spec,e,0,r).nextOverlapping()}return s.done||s.value.from==t&&s.value.to==n?null:s.value}prevMatchInRange(e,t,n){for(let s=n;;){let r=Math.max(t,s-1e4-this.spec.unquoted.length),o=fn(this.spec,e,r,s),l=null;for(;!o.nextOverlapping().done;)l=o.value;if(l)return l;if(r==t)return null;s-=1e4}}prevMatch(e,t,n){let s=this.prevMatchInRange(e,0,t);return s||(s=this.prevMatchInRange(e,Math.max(0,n-this.spec.unquoted.length),e.doc.length)),s&&(s.from!=t||s.to!=n)?s:null}getReplacement(e){return this.spec.unquote(this.spec.replace)}matchAll(e,t){let n=fn(this.spec,e,0,e.doc.length),s=[];for(;!n.next().done;){if(s.length>=t)return null;s.push(n.value)}return s}highlight(e,t,n,s){let r=fn(this.spec,e,Math.max(0,t-this.spec.unquoted.length),Math.min(n+this.spec.unquoted.length,e.doc.length));for(;!r.next().done;)s(r.value.from,r.value.to)}}function Yy(i,e,t){return(n,s,r)=>(!t||t(n,s,r))&&i(r[0],e,n,s)}function dn(i,e,t,n){let s;return i.wholeWord&&(s=Jy(e.charCategorizer(e.selection.main.head))),i.test&&(s=Yy(i.test,e,s)),new rd(e.doc,i.search,{ignoreCase:!i.caseSensitive,test:s},t,n)}function Hs(i,e){return i.slice(ae(i,e,!1),e)}function Fs(i,e){return i.slice(e,ae(i,e))}function Jy(i){return(e,t,n)=>!n[0].length||(i(Hs(n.input,n.index))!=J.Word||i(Fs(n.input,n.index))!=J.Word)&&(i(Fs(n.input,n.index+n[0].length))!=J.Word||i(Hs(n.input,n.index+n[0].length))!=J.Word)}class Xy extends ad{nextMatch(e,t,n){let s=dn(this.spec,e,n,e.doc.length).next();return s.done&&(s=dn(this.spec,e,0,t).next()),s.done?null:s.value}prevMatchInRange(e,t,n){for(let s=1;;s++){let r=Math.max(t,n-s*1e4),o=dn(this.spec,e,r,n),l=null;for(;!o.next().done;)l=o.value;if(l&&(r==t||l.from>r+10))return l;if(r==t)return null}}prevMatch(e,t,n){return this.prevMatchInRange(e,0,t)||this.prevMatchInRange(e,n,e.doc.length)}getReplacement(e){return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g,(t,n)=>{if(n=="&")return e.match[0];if(n=="$")return"$";for(let s=n.length;s>0;s--){let r=+n.slice(0,s);if(r>0&&r<e.match.length)return e.match[r]+n.slice(s)}return t})}matchAll(e,t){let n=dn(this.spec,e,0,e.doc.length),s=[];for(;!n.next().done;){if(s.length>=t)return null;s.push(n.value)}return s}highlight(e,t,n,s){let r=dn(this.spec,e,Math.max(0,t-250),Math.min(n+250,e.doc.length));for(;!r.next().done;)s(r.value.from,r.value.to)}}const wi=P.define(),Ql=P.define(),Rt=Z.define({create(i){return new Jr(rl(i).create(),null)},update(i,e){for(let t of e.effects)t.is(wi)?i=new Jr(t.value.create(),i.panel):t.is(Ql)&&(i=new Jr(i.query,t.value?Zl:null));return i},provide:i=>pi.from(i,e=>e.panel)});class Jr{constructor(e,t){this.query=e,this.panel=t}}const Qy=L.mark({class:"cm-searchMatch"}),Zy=L.mark({class:"cm-searchMatch cm-searchMatch-selected"}),e1=ne.fromClass(class{constructor(i){this.view=i,this.decorations=this.highlight(i.state.field(Rt))}update(i){let e=i.state.field(Rt);(e!=i.startState.field(Rt)||i.docChanged||i.selectionSet||i.viewportChanged)&&(this.decorations=this.highlight(e))}highlight({query:i,panel:e}){if(!e||!i.spec.valid)return L.none;let{view:t}=this,n=new ft;for(let s=0,r=t.visibleRanges,o=r.length;s<o;s++){let{from:l,to:a}=r[s];for(;s<o-1&&a>r[s+1].from-2*250;)a=r[++s].to;i.highlight(t.state,l,a,(h,c)=>{let u=t.state.selection.ranges.some(f=>f.from==h&&f.to==c);n.add(h,c,u?Zy:Qy)})}return n.finish()}},{decorations:i=>i.decorations});function Di(i){return e=>{let t=e.state.field(Rt,!1);return t&&t.query.spec.valid?i(e,t):ud(e)}}const Vs=Di((i,{query:e})=>{let{to:t}=i.state.selection.main,n=e.nextMatch(i.state,t,t);if(!n)return!1;let s=_.single(n.from,n.to),r=i.state.facet($n);return i.dispatch({selection:s,effects:[ea(i,n),r.scrollToMatch(s.main,i)],userEvent:"select.search"}),cd(i),!0}),$s=Di((i,{query:e})=>{let{state:t}=i,{from:n}=t.selection.main,s=e.prevMatch(t,n,n);if(!s)return!1;let r=_.single(s.from,s.to),o=i.state.facet($n);return i.dispatch({selection:r,effects:[ea(i,s),o.scrollToMatch(r.main,i)],userEvent:"select.search"}),cd(i),!0}),t1=Di((i,{query:e})=>{let t=e.matchAll(i.state,1e3);return!t||!t.length?!1:(i.dispatch({selection:_.create(t.map(n=>_.range(n.from,n.to))),userEvent:"select.search.matches"}),!0)}),n1=({state:i,dispatch:e})=>{let t=i.selection;if(t.ranges.length>1||t.main.empty)return!1;let{from:n,to:s}=t.main,r=[],o=0;for(let l=new Wn(i.doc,i.sliceDoc(n,s));!l.next().done;){if(r.length>1e3)return!1;l.value.from==n&&(o=r.length),r.push(_.range(l.value.from,l.value.to))}return e(i.update({selection:_.create(r,o),userEvent:"select.search.matches"})),!0},zh=Di((i,{query:e})=>{let{state:t}=i,{from:n,to:s}=t.selection.main;if(t.readOnly)return!1;let r=e.nextMatch(t,n,n);if(!r)return!1;let o=r,l=[],a,h,c=[];o.precise?o.from==n&&o.to==s&&(h=t.toText(e.getReplacement(o)),l.push({from:o.from,to:o.to,insert:h}),o=e.nextMatch(t,o.from,o.to),c.push(C.announce.of(t.phrase("replaced match on line $",t.doc.lineAt(n).number)+"."))):o=e.nextMatch(t,o.from,o.to);let u=i.state.changes(l);return o&&(a=_.single(o.from,o.to).map(u),c.push(ea(i,o)),c.push(t.facet($n).scrollToMatch(a.main,i))),i.dispatch({changes:u,selection:a,effects:c,userEvent:"input.replace"}),!0}),i1=Di((i,{query:e})=>{if(i.state.readOnly)return!1;let t=[];for(let s of e.matchAll(i.state,1e9)){let{from:r,to:o,precise:l}=s;l&&t.push({from:r,to:o,insert:e.getReplacement(s)})}if(!t.length)return!1;let n=i.state.phrase("replaced $ matches",t.length)+".";return i.dispatch({changes:t,effects:C.announce.of(n),userEvent:"input.replace.all"}),!0});function Zl(i){return i.state.facet($n).createPanel(i)}function rl(i,e){var t,n,s,r,o;let l=i.selection.main,a=l.empty||l.to>l.from+100?"":i.sliceDoc(l.from,l.to);if(e&&!a)return e;let h=i.facet($n);return new ld({search:((t=e==null?void 0:e.literal)!==null&&t!==void 0?t:h.literal)?a:a.replace(/\n/g,"\\n"),caseSensitive:(n=e==null?void 0:e.caseSensitive)!==null&&n!==void 0?n:h.caseSensitive,literal:(s=e==null?void 0:e.literal)!==null&&s!==void 0?s:h.literal,regexp:(r=e==null?void 0:e.regexp)!==null&&r!==void 0?r:h.regexp,wholeWord:(o=e==null?void 0:e.wholeWord)!==null&&o!==void 0?o:h.wholeWord})}function hd(i){let e=lr(i,Zl);return e&&e.dom.querySelector("[main-field]")}function cd(i){let e=hd(i);e&&e==i.root.activeElement&&e.select()}const ud=i=>{let e=i.state.field(Rt,!1);if(e&&e.panel){let t=hd(i);if(t&&t!=i.root.activeElement){let n=rl(i.state,e.query.spec);n.valid&&i.dispatch({effects:wi.of(n)}),t.focus(),t.select()}}else i.dispatch({effects:[Ql.of(!0),e?wi.of(rl(i.state,e.query.spec)):P.appendConfig.of(l1)]});return!0},fd=i=>{let e=i.state.field(Rt,!1);if(!e||!e.panel)return!1;let t=lr(i,Zl);return t&&t.dom.contains(i.root.activeElement)&&i.focus(),i.dispatch({effects:Ql.of(!1)}),!0},s1=[{key:"Mod-f",run:ud,scope:"editor search-panel"},{key:"F3",run:Vs,shift:$s,scope:"editor search-panel",preventDefault:!0},{key:"Mod-g",run:Vs,shift:$s,scope:"editor search-panel",preventDefault:!0},{key:"Escape",run:fd,scope:"editor search-panel"},{key:"Mod-Shift-l",run:n1},{key:"Mod-Alt-g",run:By},{key:"Mod-d",run:Ky,preventDefault:!0}];class r1{constructor(e){this.view=e;let t=this.query=e.state.field(Rt).query.spec;this.commit=this.commit.bind(this),this.searchField=U("input",{value:t.search,placeholder:Te(e,"Find"),"aria-label":Te(e,"Find"),class:"cm-textfield",name:"search",form:"","main-field":"true",onchange:this.commit,onkeyup:this.commit}),this.replaceField=U("input",{value:t.replace,placeholder:Te(e,"Replace"),"aria-label":Te(e,"Replace"),class:"cm-textfield",name:"replace",form:"",onchange:this.commit,onkeyup:this.commit}),this.caseField=U("input",{type:"checkbox",name:"case",form:"",checked:t.caseSensitive,onchange:this.commit}),this.reField=U("input",{type:"checkbox",name:"re",form:"",checked:t.regexp,onchange:this.commit}),this.wordField=U("input",{type:"checkbox",name:"word",form:"",checked:t.wholeWord,onchange:this.commit});function n(s,r,o){return U("button",{class:"cm-button",name:s,onclick:r,type:"button"},o)}this.dom=U("div",{onkeydown:s=>this.keydown(s),class:"cm-search"},[this.searchField,n("next",()=>Vs(e),[Te(e,"next")]),n("prev",()=>$s(e),[Te(e,"previous")]),n("select",()=>t1(e),[Te(e,"all")]),U("label",null,[this.caseField,Te(e,"match case")]),U("label",null,[this.reField,Te(e,"regexp")]),U("label",null,[this.wordField,Te(e,"by word")]),...e.state.readOnly?[]:[U("br"),this.replaceField,n("replace",()=>zh(e),[Te(e,"replace")]),n("replaceAll",()=>i1(e),[Te(e,"replace all")])],U("button",{name:"close",onclick:()=>fd(e),"aria-label":Te(e,"close"),type:"button"},["×"])])}commit(){let e=new ld({search:this.searchField.value,caseSensitive:this.caseField.checked,regexp:this.reField.checked,wholeWord:this.wordField.checked,replace:this.replaceField.value});e.eq(this.query)||(this.query=e,this.view.dispatch({effects:wi.of(e)}))}keydown(e){o0(this.view,e,"search-panel")?e.preventDefault():e.keyCode==13&&e.target==this.searchField?(e.preventDefault(),(e.shiftKey?$s:Vs)(this.view)):e.keyCode==13&&e.target==this.replaceField&&(e.preventDefault(),zh(this.view))}update(e){for(let t of e.transactions)for(let n of t.effects)n.is(wi)&&!n.value.eq(this.query)&&this.setQuery(n.value)}setQuery(e){this.query=e,this.searchField.value=e.search,this.replaceField.value=e.replace,this.caseField.checked=e.caseSensitive,this.reField.checked=e.regexp,this.wordField.checked=e.wholeWord}mount(){this.searchField.select()}get pos(){return 80}get top(){return this.view.state.facet($n).top}}function Te(i,e){return i.state.phrase(e)}const Zi=30,es=/[\s\.,:;?!]/;function ea(i,{from:e,to:t}){let n=i.state.doc.lineAt(e),s=i.state.doc.lineAt(t).to,r=Math.max(n.from,e-Zi),o=Math.min(s,t+Zi),l=i.state.sliceDoc(r,o);if(r!=n.from){for(let a=0;a<Zi;a++)if(!es.test(l[a+1])&&es.test(l[a])){l=l.slice(a);break}}if(o!=s){for(let a=l.length-1;a>l.length-Zi;a--)if(!es.test(l[a-1])&&es.test(l[a])){l=l.slice(0,a);break}}return C.announce.of(`${i.state.phrase("current match")}. ${l} ${i.state.phrase("on line")} ${n.number}.`)}const o1=C.baseTheme({".cm-panel.cm-search":{padding:"2px 6px 4px",position:"relative","& [name=close]":{position:"absolute",top:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:0,margin:0},"& input, & button, & label":{margin:".2em .6em .2em 0"},"& input[type=checkbox]":{marginRight:".2em"},"& label":{fontSize:"80%",whiteSpace:"pre"}},"&light .cm-searchMatch":{backgroundColor:"#ffff0054"},"&dark .cm-searchMatch":{backgroundColor:"#00ffff8a"},"&light .cm-searchMatch-selected":{backgroundColor:"#ff6a0054"},"&dark .cm-searchMatch-selected":{backgroundColor:"#ff00ff8a"}}),l1=[Rt,St.low(e1),o1];class dd{constructor(e,t,n,s){this.state=e,this.pos=t,this.explicit=n,this.view=s,this.abortListeners=[],this.abortOnDocChange=!1}tokenBefore(e){let t=we(this.state).resolveInner(this.pos,-1);for(;t&&e.indexOf(t.name)<0;)t=t.parent;return t?{from:t.from,to:this.pos,text:this.state.sliceDoc(t.from,this.pos),type:t.type}:null}matchBefore(e){let t=this.state.doc.lineAt(this.pos),n=Math.max(t.from,this.pos-250),s=t.text.slice(n-t.from,this.pos-t.from),r=s.search(pd(e,!1));return r<0?null:{from:n+r,to:this.pos,text:s.slice(r)}}get aborted(){return this.abortListeners==null}addEventListener(e,t,n){e=="abort"&&this.abortListeners&&(this.abortListeners.push(t),n&&n.onDocChange&&(this.abortOnDocChange=!0))}}function Kh(i){let e=Object.keys(i).join(""),t=/\w/.test(e);return t&&(e=e.replace(/\w/g,"")),`[${t?"\\w":""}${e.replace(/[^\w\s]/g,"\\$&")}]`}function a1(i){let e=Object.create(null),t=Object.create(null);for(let{label:s}of i){e[s[0]]=!0;for(let r=1;r<s.length;r++)t[s[r]]=!0}let n=Kh(e)+Kh(t)+"*$";return[new RegExp("^"+n),new RegExp(n)]}function h1(i){let e=i.map(s=>typeof s=="string"?{label:s}:s),[t,n]=e.every(s=>/^\w+$/.test(s.label))?[/\w*$/,/\w+$/]:a1(e);return s=>{let r=s.matchBefore(n);return r||s.explicit?{from:r?r.from:s.pos,options:e,validFor:t}:null}}class Uh{constructor(e,t,n,s){this.completion=e,this.source=t,this.match=n,this.score=s}}function tn(i){return i.selection.main.from}function pd(i,e){var t;let{source:n}=i,s=e&&n[0]!="^",r=n[n.length-1]!="$";return!s&&!r?i:new RegExp(`${s?"^":""}(?:${n})${r?"$":""}`,(t=i.flags)!==null&&t!==void 0?t:i.ignoreCase?"i":"")}const md=Ue.define();function c1(i,e,t,n){let{main:s}=i.selection,r=t-s.from,o=n-s.from;return{...i.changeByRange(l=>{if(l!=s&&t!=n&&i.sliceDoc(l.from+r,l.from+o)!=i.sliceDoc(t,n))return{range:l};let a=i.toText(e);return{changes:{from:l.from+r,to:n==s.from?l.to:l.from+o,insert:a},range:_.cursor(l.from+r+a.length)}}),scrollIntoView:!0,userEvent:"input.complete"}}const jh=new WeakMap;function u1(i){if(!Array.isArray(i))return i;let e=jh.get(i);return e||jh.set(i,e=h1(i)),e}const qs=P.define(),yi=P.define();class f1{constructor(e){this.pattern=e,this.chars=[],this.folded=[],this.any=[],this.precise=[],this.byWord=[],this.score=0,this.matched=[];for(let t=0;t<e.length;){let n=Se(e,t),s=st(n);this.chars.push(n);let r=e.slice(t,t+s),o=r.toUpperCase();this.folded.push(Se(o==r?r.toLowerCase():o,0)),t+=s}this.astral=e.length!=this.chars.length}ret(e,t){return this.score=e,this.matched=t,this}match(e){if(this.pattern.length==0)return this.ret(-100,[]);if(e.length<this.pattern.length)return null;let{chars:t,folded:n,any:s,precise:r,byWord:o}=this;if(t.length==1){let x=Se(e,0),y=st(x),v=y==e.length?0:-100;if(x!=t[0])if(x==n[0])v+=-200;else return null;return this.ret(v,[0,y])}let l=e.indexOf(this.pattern);if(l==0)return this.ret(e.length==this.pattern.length?0:-100,[0,this.pattern.length]);let a=t.length,h=0;if(l<0){for(let x=0,y=Math.min(e.length,200);x<y&&h<a;){let v=Se(e,x);(v==t[h]||v==n[h])&&(s[h++]=x),x+=st(v)}if(h<a)return null}let c=0,u=0,f=!1,d=0,p=-1,m=-1,g=/[a-z]/.test(e),b=!0;for(let x=0,y=Math.min(e.length,200),v=0;x<y&&u<a;){let w=Se(e,x);l<0&&(c<a&&w==t[c]&&(r[c++]=x),d<a&&(w==t[d]||w==n[d]?(d==0&&(p=x),m=x+1,d++):d=0));let S,k=w<255?w>=48&&w<=57||w>=97&&w<=122?2:w>=65&&w<=90?1:0:(S=Cl(w))!=S.toLowerCase()?1:S!=S.toUpperCase()?2:0;(!x||k==1&&g||v==0&&k!=0)&&(t[u]==w||n[u]==w&&(f=!0)?o[u++]=x:o.length&&(b=!1)),v=k,x+=st(w)}return u==a&&o[0]==0&&b?this.result(-100+(f?-200:0),o,e):d==a&&p==0?this.ret(-200-e.length+(m==e.length?0:-100),[0,m]):l>-1?this.ret(-700-e.length,[l,l+this.pattern.length]):d==a?this.ret(-900-e.length,[p,m]):u==a?this.result(-100+(f?-200:0)+-700+(b?0:-1100),o,e):t.length==2?null:this.result((s[0]?-700:0)+-200+-1100,s,e)}result(e,t,n){let s=[],r=0;for(let o of t){let l=o+(this.astral?st(Se(n,o)):1);r&&s[r-1]==o?s[r-1]=l:(s[r++]=o,s[r++]=l)}return this.ret(e-n.length,s)}}class d1{constructor(e){this.pattern=e,this.matched=[],this.score=0,this.folded=e.toLowerCase()}match(e){if(e.length<this.pattern.length)return null;let t=e.slice(0,this.pattern.length),n=t==this.pattern?0:t.toLowerCase()==this.folded?-200:null;return n==null?null:(this.matched=[0,t.length],this.score=n+(e.length==this.pattern.length?0:-100),this)}}const re=T.define({combine(i){return dt(i,{activateOnTyping:!0,activateOnCompletion:()=>!1,activateOnTypingDelay:100,selectOnOpen:!0,override:null,closeOnBlur:!0,maxRenderedOptions:100,defaultKeymap:!0,tooltipClass:()=>"",optionClass:()=>"",aboveCursor:!1,icons:!0,addToOptions:[],positionInfo:p1,filterStrict:!1,compareCompletions:(e,t)=>(e.sortText||e.label).localeCompare(t.sortText||t.label),interactionDelay:75,updateSyncTime:100},{defaultKeymap:(e,t)=>e&&t,closeOnBlur:(e,t)=>e&&t,icons:(e,t)=>e&&t,tooltipClass:(e,t)=>n=>Gh(e(n),t(n)),optionClass:(e,t)=>n=>Gh(e(n),t(n)),addToOptions:(e,t)=>e.concat(t),filterStrict:(e,t)=>e||t})}});function Gh(i,e){return i?e?i+" "+e:i:e}function p1(i,e,t,n,s,r){let o=i.textDirection==j.RTL,l=o,a=!1,h="top",c,u,f=e.left-s.left,d=s.right-e.right,p=n.right-n.left,m=n.bottom-n.top;if(l&&f<Math.min(p,d)?l=!1:!l&&d<Math.min(p,f)&&(l=!0),p<=(l?f:d))c=Math.max(s.top,Math.min(t.top,s.bottom-m))-e.top,u=Math.min(400,l?f:d);else{a=!0,u=Math.min(400,(o?e.right:s.right-e.left)-30);let x=s.bottom-e.bottom;x>=m||x>e.top?c=t.bottom-e.top:(h="bottom",c=e.bottom-t.top)}let g=(e.bottom-e.top)/r.offsetHeight,b=(e.right-e.left)/r.offsetWidth;return{style:`${h}: ${c/g}px; max-width: ${u/b}px`,class:"cm-completionInfo-"+(a?o?"left-narrow":"right-narrow":l?"left":"right")}}const ta=P.define();function m1(i){let e=i.addToOptions.slice();return i.icons&&e.push({render(t){let n=document.createElement("div");return n.classList.add("cm-completionIcon"),t.type&&n.classList.add(...t.type.split(/\s+/g).map(s=>"cm-completionIcon-"+s)),n.setAttribute("aria-hidden","true"),n},position:20}),e.push({render(t,n,s,r){let o=document.createElement("span");o.className="cm-completionLabel";let l=t.displayLabel||t.label,a=0;for(let h=0;h<r.length;){let c=r[h++],u=r[h++];c>a&&o.appendChild(document.createTextNode(l.slice(a,c)));let f=o.appendChild(document.createElement("span"));f.appendChild(document.createTextNode(l.slice(c,u))),f.className="cm-completionMatchedText",a=u}return a<l.length&&o.appendChild(document.createTextNode(l.slice(a))),o},position:50},{render(t){if(!t.detail)return null;let n=document.createElement("span");return n.className="cm-completionDetail",n.textContent=t.detail,n},position:80}),e.sort((t,n)=>t.position-n.position).map(t=>t.render)}function Xr(i,e,t){if(i<=t)return{from:0,to:i};if(e<0&&(e=0),e<=i>>1){let s=Math.floor(e/t);return{from:s*t,to:(s+1)*t}}let n=Math.ceil((i-e)/t);return{from:i-n*t,to:i-(n-1)*t}}class g1{constructor(e,t,n){this.view=e,this.stateField=t,this.applyCompletion=n,this.info=null,this.infoDestroy=null,this.placeInfoReq={read:()=>this.measureInfo(),write:a=>this.placeInfo(a),key:this},this.space=null,this.currentClass="";let s=e.state.field(t),{options:r,selected:o}=s.open,l=e.state.facet(re);this.optionContent=m1(l),this.optionClass=l.optionClass,this.tooltipClass=l.tooltipClass,this.range=Xr(r.length,o,l.maxRenderedOptions),this.dom=document.createElement("div"),this.dom.className="cm-tooltip-autocomplete",this.updateTooltipClass(e.state),this.dom.addEventListener("mousedown",a=>{let{options:h}=e.state.field(t).open;for(let c=a.target,u;c&&c!=this.dom;c=c.parentNode)if(c.nodeName=="LI"&&(u=/-(\d+)$/.exec(c.id))&&+u[1]<h.length){this.applyCompletion(e,h[+u[1]]),a.preventDefault();return}if(a.target==this.list){let c=this.list.classList.contains("cm-completionListIncompleteTop")&&a.clientY<this.list.firstChild.getBoundingClientRect().top?this.range.from-1:this.list.classList.contains("cm-completionListIncompleteBottom")&&a.clientY>this.list.lastChild.getBoundingClientRect().bottom?this.range.to:null;c!=null&&(e.dispatch({effects:ta.of(c)}),a.preventDefault())}}),this.dom.addEventListener("focusout",a=>{let h=e.state.field(this.stateField,!1);h&&h.tooltip&&e.state.facet(re).closeOnBlur&&a.relatedTarget!=e.contentDOM&&e.dispatch({effects:yi.of(null)})}),this.showOptions(r,s.id)}mount(){this.updateSel()}showOptions(e,t){this.list&&this.list.remove(),this.list=this.dom.appendChild(this.createListBox(e,t,this.range)),this.list.addEventListener("scroll",()=>{this.info&&this.view.requestMeasure(this.placeInfoReq)})}update(e){var t;let n=e.state.field(this.stateField),s=e.startState.field(this.stateField);if(this.updateTooltipClass(e.state),n!=s){let{options:r,selected:o,disabled:l}=n.open;(!s.open||s.open.options!=r)&&(this.range=Xr(r.length,o,e.state.facet(re).maxRenderedOptions),this.showOptions(r,n.id)),this.updateSel(),l!=((t=s.open)===null||t===void 0?void 0:t.disabled)&&this.dom.classList.toggle("cm-tooltip-autocomplete-disabled",!!l)}}updateTooltipClass(e){let t=this.tooltipClass(e);if(t!=this.currentClass){for(let n of this.currentClass.split(" "))n&&this.dom.classList.remove(n);for(let n of t.split(" "))n&&this.dom.classList.add(n);this.currentClass=t}}positioned(e){this.space=e,this.info&&this.view.requestMeasure(this.placeInfoReq)}updateSel(){let e=this.view.state.field(this.stateField),t=e.open;(t.selected>-1&&t.selected<this.range.from||t.selected>=this.range.to)&&(this.range=Xr(t.options.length,t.selected,this.view.state.facet(re).maxRenderedOptions),this.showOptions(t.options,e.id));let n=this.updateSelectedOption(t.selected);if(n){this.destroyInfo();let{completion:s}=t.options[t.selected],{info:r}=s;if(!r)return;let o=typeof r=="string"?document.createTextNode(r):r(s);if(!o)return;"then"in o?o.then(l=>{l&&this.view.state.field(this.stateField,!1)==e&&this.addInfoPane(l,s)}).catch(l=>Me(this.view.state,l,"completion info")):(this.addInfoPane(o,s),n.setAttribute("aria-describedby",this.info.id))}}addInfoPane(e,t){this.destroyInfo();let n=this.info=document.createElement("div");if(n.className="cm-tooltip cm-completionInfo",n.id="cm-completionInfo-"+Math.floor(Math.random()*65535).toString(16),e.nodeType!=null)n.appendChild(e),this.infoDestroy=null;else{let{dom:s,destroy:r}=e;n.appendChild(s),this.infoDestroy=r||null}this.dom.appendChild(n),this.view.requestMeasure(this.placeInfoReq)}updateSelectedOption(e){let t=null;for(let n=this.list.firstChild,s=this.range.from;n;n=n.nextSibling,s++)n.nodeName!="LI"||!n.id?s--:s==e?n.hasAttribute("aria-selected")||(n.setAttribute("aria-selected","true"),t=n):n.hasAttribute("aria-selected")&&(n.removeAttribute("aria-selected"),n.removeAttribute("aria-describedby"));return t&&w1(this.list,t),t}measureInfo(){let e=this.dom.querySelector("[aria-selected]");if(!e||!this.info)return null;let t=this.dom.getBoundingClientRect(),n=this.info.getBoundingClientRect(),s=e.getBoundingClientRect(),r=this.space;if(!r){let o=this.dom.ownerDocument.documentElement;r={left:0,top:0,right:o.clientWidth,bottom:o.clientHeight}}return s.top>Math.min(r.bottom,t.bottom)-10||s.bottom<Math.max(r.top,t.top)+10?null:this.view.state.facet(re).positionInfo(this.view,t,s,n,r,this.dom)}placeInfo(e){this.info&&(e?(e.style&&(this.info.style.cssText=e.style),this.info.className="cm-tooltip cm-completionInfo "+(e.class||"")):this.info.style.cssText="top: -1e6px")}createListBox(e,t,n){const s=document.createElement("ul");s.id=t,s.setAttribute("role","listbox"),s.setAttribute("aria-expanded","true"),s.setAttribute("aria-label",this.view.state.phrase("Completions")),s.addEventListener("mousedown",o=>{o.target==s&&o.preventDefault()});let r=null;for(let o=n.from;o<n.to;o++){let{completion:l,match:a}=e[o],{section:h}=l;if(h){let f=typeof h=="string"?h:h.name;if(f!=r&&(o>n.from||n.from==0))if(r=f,typeof h!="string"&&h.header)s.appendChild(h.header(h));else{let d=s.appendChild(document.createElement("completion-section"));d.textContent=f}}const c=s.appendChild(document.createElement("li"));c.id=t+"-"+o,c.setAttribute("role","option");let u=this.optionClass(l);u&&(c.className=u);for(let f of this.optionContent){let d=f(l,this.view.state,this.view,a);d&&c.appendChild(d)}}return n.from&&s.classList.add("cm-completionListIncompleteTop"),n.to<e.length&&s.classList.add("cm-completionListIncompleteBottom"),s}destroyInfo(){this.info&&(this.infoDestroy&&this.infoDestroy(),this.info.remove(),this.info=null)}destroy(){this.destroyInfo()}}function b1(i,e){return t=>new g1(t,i,e)}function w1(i,e){let t=i.getBoundingClientRect(),n=e.getBoundingClientRect(),s=t.height/i.offsetHeight;n.top<t.top?i.scrollTop-=(t.top-n.top)/s:n.bottom>t.bottom&&(i.scrollTop+=(n.bottom-t.bottom)/s)}function Yh(i){return(i.boost||0)*100+(i.apply?10:0)+(i.info?5:0)+(i.type?1:0)}function y1(i,e){let t=[],n=null,s=null,r=c=>{t.push(c);let{section:u}=c.completion;if(u){n||(n=[]);let f=typeof u=="string"?u:u.name;n.some(d=>d.name==f)||n.push(typeof u=="string"?{name:f}:u)}},o=e.facet(re);for(let c of i)if(c.hasResult()){let u=c.result.getMatch;if(c.result.filter===!1)for(let f of c.result.options)r(new Uh(f,c.source,u?u(f):[],1e9-t.length));else{let f=e.sliceDoc(c.from,c.to),d,p=o.filterStrict?new d1(f):new f1(f);for(let m of c.result.options)if(d=p.match(m.label)){let g=m.displayLabel?u?u(m,d.matched):[]:d.matched,b=d.score+(m.boost||0);if(r(new Uh(m,c.source,g,b)),typeof m.section=="object"&&m.section.rank==="dynamic"){let{name:x}=m.section;s||(s=Object.create(null)),s[x]=Math.max(b,s[x]||-1e9)}}}}if(n){let c=Object.create(null),u=0,f=(d,p)=>(d.rank==="dynamic"&&p.rank==="dynamic"?s[p.name]-s[d.name]:0)||(typeof d.rank=="number"?d.rank:1e9)-(typeof p.rank=="number"?p.rank:1e9)||(d.name<p.name?-1:1);for(let d of n.sort(f))u-=1e5,c[d.name]=u;for(let d of t){let{section:p}=d.completion;p&&(d.score+=c[typeof p=="string"?p:p.name])}}let l=[],a=null,h=o.compareCompletions;for(let c of t.sort((u,f)=>f.score-u.score||h(u.completion,f.completion))){let u=c.completion;!a||a.label!=u.label||a.detail!=u.detail||a.type!=null&&u.type!=null&&a.type!=u.type||a.apply!=u.apply||a.boost!=u.boost?l.push(c):Yh(c.completion)>Yh(a)&&(l[l.length-1]=c),a=c.completion}return l}class bn{constructor(e,t,n,s,r,o){this.options=e,this.attrs=t,this.tooltip=n,this.timestamp=s,this.selected=r,this.disabled=o}setSelected(e,t){return e==this.selected||e>=this.options.length?this:new bn(this.options,Jh(t,e),this.tooltip,this.timestamp,e,this.disabled)}static build(e,t,n,s,r,o){if(s&&!o&&e.some(h=>h.isPending))return s.setDisabled();let l=y1(e,t);if(!l.length)return s&&e.some(h=>h.isPending)?s.setDisabled():null;let a=t.facet(re).selectOnOpen?0:-1;if(s&&s.selected!=a&&s.selected!=-1){let h=s.options[s.selected].completion;for(let c=0;c<l.length;c++)if(l[c].completion==h){a=c;break}}return new bn(l,Jh(n,a),{pos:e.reduce((h,c)=>c.hasResult()?Math.min(h,c.from):h,1e8),create:C1,above:r.aboveCursor},s?s.timestamp:Date.now(),a,!1)}map(e){return new bn(this.options,this.attrs,{...this.tooltip,pos:e.mapPos(this.tooltip.pos)},this.timestamp,this.selected,this.disabled)}setDisabled(){return new bn(this.options,this.attrs,this.tooltip,this.timestamp,this.selected,!0)}}class zs{constructor(e,t,n){this.active=e,this.id=t,this.open=n}static start(){return new zs(_1,"cm-ac-"+Math.floor(Math.random()*2e6).toString(36),null)}update(e){let{state:t}=e,n=t.facet(re),r=(n.override||t.languageDataAt("autocomplete",tn(t)).map(u1)).map(a=>(this.active.find(c=>c.source==a)||new Pe(a,this.active.some(c=>c.state!=0)?1:0)).update(e,n));r.length==this.active.length&&r.every((a,h)=>a==this.active[h])&&(r=this.active);let o=this.open,l=e.effects.some(a=>a.is(na));o&&e.docChanged&&(o=o.map(e.changes)),e.selection||r.some(a=>a.hasResult()&&e.changes.touchesRange(a.from,a.to))||!v1(r,this.active)||l?o=bn.build(r,t,this.id,o,n,l):o&&o.disabled&&!r.some(a=>a.isPending)&&(o=null),!o&&r.every(a=>!a.isPending)&&r.some(a=>a.hasResult())&&(r=r.map(a=>a.hasResult()?new Pe(a.source,0):a));for(let a of e.effects)a.is(ta)&&(o=o&&o.setSelected(a.value,this.id));return r==this.active&&o==this.open?this:new zs(r,this.id,o)}get tooltip(){return this.open?this.open.tooltip:null}get attrs(){return this.open?this.open.attrs:this.active.length?x1:k1}}function v1(i,e){if(i==e)return!0;for(let t=0,n=0;;){for(;t<i.length&&!i[t].hasResult();)t++;for(;n<e.length&&!e[n].hasResult();)n++;let s=t==i.length,r=n==e.length;if(s||r)return s==r;if(i[t++].result!=e[n++].result)return!1}}const x1={"aria-autocomplete":"list"},k1={};function Jh(i,e){let t={"aria-autocomplete":"list","aria-haspopup":"listbox","aria-controls":i};return e>-1&&(t["aria-activedescendant"]=i+"-"+e),t}const _1=[];function gd(i,e){if(i.isUserEvent("input.complete")){let n=i.annotation(md);if(n&&e.activateOnCompletion(n))return 12}let t=i.isUserEvent("input.type");return t&&e.activateOnTyping?5:t?1:i.isUserEvent("delete.backward")?2:i.selection?8:i.docChanged?16:0}class Pe{constructor(e,t,n=!1){this.source=e,this.state=t,this.explicit=n}hasResult(){return!1}get isPending(){return this.state==1}update(e,t){let n=gd(e,t),s=this;(n&8||n&16&&this.touches(e))&&(s=new Pe(s.source,0)),n&4&&s.state==0&&(s=new Pe(this.source,1)),s=s.updateFor(e,n);for(let r of e.effects)if(r.is(qs))s=new Pe(s.source,1,r.value);else if(r.is(yi))s=new Pe(s.source,0);else if(r.is(na))for(let o of r.value)o.source==s.source&&(s=o);return s}updateFor(e,t){return this.map(e.changes)}map(e){return this}touches(e){return e.changes.touchesRange(tn(e.state))}}class _n extends Pe{constructor(e,t,n,s,r,o){super(e,3,t),this.limit=n,this.result=s,this.from=r,this.to=o}hasResult(){return!0}updateFor(e,t){var n;if(!(t&3))return this.map(e.changes);let s=this.result;s.map&&!e.changes.empty&&(s=s.map(s,e.changes));let r=e.changes.mapPos(this.from),o=e.changes.mapPos(this.to,1),l=tn(e.state);if(l>o||!s||t&2&&(tn(e.startState)==this.from||l<this.limit))return new Pe(this.source,t&4?1:0);let a=e.changes.mapPos(this.limit);return S1(s.validFor,e.state,r,o)?new _n(this.source,this.explicit,a,s,r,o):s.update&&(s=s.update(s,r,o,new dd(e.state,l,!1)))?new _n(this.source,this.explicit,a,s,s.from,(n=s.to)!==null&&n!==void 0?n:tn(e.state)):new Pe(this.source,1,this.explicit)}map(e){if(e.empty)return this;let t=this.result.map?this.result.map(this.result,e):this.result;return t?new _n(this.source,this.explicit,e.mapPos(this.limit),t,e.mapPos(this.from),e.mapPos(this.to,1)):new Pe(this.source,0)}touches(e){return e.changes.touchesRange(this.from,this.to)}}function S1(i,e,t,n){if(!i)return!1;let s=e.sliceDoc(t,n);return typeof i=="function"?i(s,t,n,e):pd(i,!0).test(s)}const na=P.define({map(i,e){return i.map(t=>t.map(e))}}),Ce=Z.define({create(){return zs.start()},update(i,e){return i.update(e)},provide:i=>[Vl.from(i,e=>e.tooltip),C.contentAttributes.from(i,e=>e.attrs)]});function ia(i,e){const t=e.completion.apply||e.completion.label;let n=i.state.field(Ce).active.find(s=>s.source==e.source);return n instanceof _n?(typeof t=="string"?i.dispatch({...c1(i.state,t,n.from,n.to),annotations:md.of(e.completion)}):t(i,e.completion,n.from,n.to),!0):!1}const C1=b1(Ce,ia);function ts(i,e="option"){return t=>{let n=t.state.field(Ce,!1);if(!n||!n.open||n.open.disabled||Date.now()-n.open.timestamp<t.state.facet(re).interactionDelay)return!1;let s=1,r;e=="page"&&(r=tf(t,n.open.tooltip))&&(s=Math.max(2,Math.floor(r.dom.offsetHeight/r.dom.querySelector("li").offsetHeight)-1));let{length:o}=n.open.options,l=n.open.selected>-1?n.open.selected+s*(i?1:-1):i?0:o-1;return l<0?l=e=="page"?0:o-1:l>=o&&(l=e=="page"?o-1:0),t.dispatch({effects:ta.of(l)}),!0}}const ol=i=>{let e=i.state.field(Ce,!1);return i.state.readOnly||!e||!e.open||e.open.selected<0||e.open.disabled||Date.now()-e.open.timestamp<i.state.facet(re).interactionDelay?!1:ia(i,e.open.options[e.open.selected])},Qr=i=>i.state.field(Ce,!1)?(i.dispatch({effects:qs.of(!0)}),!0):!1,A1=i=>{let e=i.state.field(Ce,!1);return!e||!e.active.some(t=>t.state!=0)?!1:(i.dispatch({effects:yi.of(null)}),!0)};class M1{constructor(e,t){this.active=e,this.context=t,this.time=Date.now(),this.updates=[],this.done=void 0}}const E1=50,T1=1e3,L1=ne.fromClass(class{constructor(i){this.view=i,this.debounceUpdate=-1,this.running=[],this.debounceAccept=-1,this.pendingStart=!1,this.composing=0;for(let e of i.state.field(Ce).active)e.isPending&&this.startQuery(e)}update(i){let e=i.state.field(Ce),t=i.state.facet(re);if(!i.selectionSet&&!i.docChanged&&i.startState.field(Ce)==e)return;let n=i.transactions.some(r=>{let o=gd(r,t);return o&8||(r.selection||r.docChanged)&&!(o&3)});for(let r=0;r<this.running.length;r++){let o=this.running[r];if(n||o.context.abortOnDocChange&&i.docChanged||o.updates.length+i.transactions.length>E1&&Date.now()-o.time>T1){for(let l of o.context.abortListeners)try{l()}catch(a){Me(this.view.state,a)}o.context.abortListeners=null,this.running.splice(r--,1)}else o.updates.push(...i.transactions)}this.debounceUpdate>-1&&clearTimeout(this.debounceUpdate),i.transactions.some(r=>r.effects.some(o=>o.is(qs)))&&(this.pendingStart=!0);let s=this.pendingStart?50:t.activateOnTypingDelay;if(this.debounceUpdate=e.active.some(r=>r.isPending&&!this.running.some(o=>o.active.source==r.source))?setTimeout(()=>this.startUpdate(),s):-1,this.composing!=0)for(let r of i.transactions)r.isUserEvent("input.type")?this.composing=2:this.composing==2&&r.selection&&(this.composing=3)}startUpdate(){this.debounceUpdate=-1,this.pendingStart=!1;let{state:i}=this.view,e=i.field(Ce);for(let t of e.active)t.isPending&&!this.running.some(n=>n.active.source==t.source)&&this.startQuery(t);this.running.length&&e.open&&e.open.disabled&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(re).updateSyncTime))}startQuery(i){let{state:e}=this.view,t=tn(e),n=new dd(e,t,i.explicit,this.view),s=new M1(i,n);this.running.push(s),Promise.resolve(i.source(n)).then(r=>{s.context.aborted||(s.done=r||null,this.scheduleAccept())},r=>{this.view.dispatch({effects:yi.of(null)}),Me(this.view.state,r)})}scheduleAccept(){this.running.every(i=>i.done!==void 0)?this.accept():this.debounceAccept<0&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(re).updateSyncTime))}accept(){var i;this.debounceAccept>-1&&clearTimeout(this.debounceAccept),this.debounceAccept=-1;let e=[],t=this.view.state.facet(re),n=this.view.state.field(Ce);for(let s=0;s<this.running.length;s++){let r=this.running[s];if(r.done===void 0)continue;if(this.running.splice(s--,1),r.done){let l=tn(r.updates.length?r.updates[0].startState:this.view.state),a=Math.min(l,r.done.from+(r.active.explicit?0:1)),h=new _n(r.active.source,r.active.explicit,a,r.done,r.done.from,(i=r.done.to)!==null&&i!==void 0?i:l);for(let c of r.updates)h=h.update(c,t);if(h.hasResult()){e.push(h);continue}}let o=n.active.find(l=>l.source==r.active.source);if(o&&o.isPending)if(r.done==null){let l=new Pe(r.active.source,0);for(let a of r.updates)l=l.update(a,t);l.isPending||e.push(l)}else this.startQuery(o)}(e.length||n.open&&n.open.disabled)&&this.view.dispatch({effects:na.of(e)})}},{eventHandlers:{blur(i){let e=this.view.state.field(Ce,!1);if(e&&e.tooltip&&this.view.state.facet(re).closeOnBlur){let t=e.open&&tf(this.view,e.open.tooltip);(!t||!t.dom.contains(i.relatedTarget))&&setTimeout(()=>this.view.dispatch({effects:yi.of(null)}),10)}},compositionstart(){this.composing=1},compositionend(){this.composing==3&&setTimeout(()=>this.view.dispatch({effects:qs.of(!1)}),20),this.composing=0}}}),D1=typeof navigator=="object"&&/Win/.test(navigator.platform),O1=St.highest(C.domEventHandlers({keydown(i,e){let t=e.state.field(Ce,!1);if(!t||!t.open||t.open.disabled||t.open.selected<0||!i.key||i.key.length>1||i.ctrlKey&&!(D1&&i.altKey)||i.metaKey)return!1;let n=t.open.options[t.open.selected],s=t.active.find(o=>o.source==n.source),r=n.completion.commitCharacters||s.result.commitCharacters;return r&&r.indexOf(i.key)>-1&&ia(e,n),!1}})),R1=C.baseTheme({".cm-tooltip.cm-tooltip-autocomplete":{"& > ul":{fontFamily:"monospace",whiteSpace:"nowrap",overflow:"hidden auto",maxWidth_fallback:"700px",maxWidth:"min(700px, 95vw)",minWidth:"250px",maxHeight:"10em",height:"100%",listStyle:"none",margin:0,padding:0,"& > li, & > completion-section":{padding:"1px 3px",lineHeight:1.2},"& > li":{overflowX:"hidden",textOverflow:"ellipsis",cursor:"pointer"},"& > completion-section":{display:"list-item",borderBottom:"1px solid silver",paddingLeft:"0.5em",opacity:.7}}},"&light .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#17c",color:"white"},"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#777"},"&dark .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#347",color:"white"},"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#444"},".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after":{content:'"···"',opacity:.5,display:"block",textAlign:"center",cursor:"pointer"},".cm-tooltip.cm-completionInfo":{position:"absolute",padding:"3px 9px",width:"max-content",maxWidth:"400px",boxSizing:"border-box",whiteSpace:"pre-line"},".cm-completionInfo.cm-completionInfo-left":{right:"100%"},".cm-completionInfo.cm-completionInfo-right":{left:"100%"},".cm-completionInfo.cm-completionInfo-left-narrow":{right:"30px"},".cm-completionInfo.cm-completionInfo-right-narrow":{left:"30px"},"&light .cm-snippetField":{backgroundColor:"#00000022"},"&dark .cm-snippetField":{backgroundColor:"#ffffff22"},".cm-snippetFieldPosition":{verticalAlign:"text-top",width:0,height:"1.15em",display:"inline-block",margin:"0 -0.7px -.7em",borderLeft:"1.4px dotted #888"},".cm-completionMatchedText":{textDecoration:"underline"},".cm-completionDetail":{marginLeft:"0.5em",fontStyle:"italic"},".cm-completionIcon":{fontSize:"90%",width:".8em",display:"inline-block",textAlign:"center",paddingRight:".6em",opacity:"0.6",boxSizing:"content-box"},".cm-completionIcon-function, .cm-completionIcon-method":{"&:after":{content:"'ƒ'"}},".cm-completionIcon-class":{"&:after":{content:"'○'"}},".cm-completionIcon-interface":{"&:after":{content:"'◌'"}},".cm-completionIcon-variable":{"&:after":{content:"'𝑥'"}},".cm-completionIcon-constant":{"&:after":{content:"'𝐶'"}},".cm-completionIcon-type":{"&:after":{content:"'𝑡'"}},".cm-completionIcon-enum":{"&:after":{content:"'∪'"}},".cm-completionIcon-property":{"&:after":{content:"'□'"}},".cm-completionIcon-keyword":{"&:after":{content:"'🔑︎'"}},".cm-completionIcon-namespace":{"&:after":{content:"'▢'"}},".cm-completionIcon-text":{"&:after":{content:"'abc'",fontSize:"50%",verticalAlign:"middle"}}}),vi={brackets:["(","[","{","'",'"'],before:")]}:;>",stringPrefixes:[]},Xt=P.define({map(i,e){let t=e.mapPos(i,-1,xe.TrackAfter);return t??void 0}}),sa=new class extends It{};sa.startSide=1;sa.endSide=-1;const bd=Z.define({create(){return F.empty},update(i,e){if(i=i.map(e.changes),e.selection){let t=e.state.doc.lineAt(e.selection.main.head);i=i.update({filter:n=>n>=t.from&&n<=t.to})}for(let t of e.effects)t.is(Xt)&&(i=i.update({add:[sa.range(t.value,t.value+1)]}));return i}});function B1(){return[N1,bd]}const Zr="()[]{}<>«»»«［］｛｝";function wd(i){for(let e=0;e<Zr.length;e+=2)if(Zr.charCodeAt(e)==i)return Zr.charAt(e+1);return Cl(i<128?i:i+1)}function yd(i,e){return i.languageDataAt("closeBrackets",e)[0]||vi}const I1=typeof navigator=="object"&&/Android\b/.test(navigator.userAgent),N1=C.inputHandler.of((i,e,t,n)=>{if((I1?i.composing:i.compositionStarted)||i.state.readOnly)return!1;let s=i.state.selection.main;if(n.length>2||n.length==2&&st(Se(n,0))==1||e!=s.from||t!=s.to)return!1;let r=H1(i.state,n);return r?(i.dispatch(r),!0):!1}),P1=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let n=yd(i,i.selection.main.head).brackets||vi.brackets,s=null,r=i.changeByRange(o=>{if(o.empty){let l=F1(i.doc,o.head);for(let a of n)if(a==l&&gr(i.doc,o.head)==wd(Se(a,0)))return{changes:{from:o.head-a.length,to:o.head+a.length},range:_.cursor(o.head-a.length)}}return{range:s=o}});return s||e(i.update(r,{scrollIntoView:!0,userEvent:"delete.backward"})),!s},W1=[{key:"Backspace",run:P1}];function H1(i,e){let t=yd(i,i.selection.main.head),n=t.brackets||vi.brackets;for(let s of n){let r=wd(Se(s,0));if(e==s)return r==s?q1(i,s,n.indexOf(s+s+s)>-1,t):V1(i,s,r,t.before||vi.before);if(e==r&&vd(i,i.selection.main.from))return $1(i,s,r)}return null}function vd(i,e){let t=!1;return i.field(bd).between(0,i.doc.length,n=>{n==e&&(t=!0)}),t}function gr(i,e){let t=i.sliceString(e,e+2);return t.slice(0,st(Se(t,0)))}function F1(i,e){let t=i.sliceString(e-2,e);return st(Se(t,0))==t.length?t:t.slice(1)}function V1(i,e,t,n){let s=null,r=i.changeByRange(o=>{if(!o.empty)return{changes:[{insert:e,from:o.from},{insert:t,from:o.to}],effects:Xt.of(o.to+e.length),range:_.range(o.anchor+e.length,o.head+e.length)};let l=gr(i.doc,o.head);return!l||/\s/.test(l)||n.indexOf(l)>-1?{changes:{insert:e+t,from:o.head},effects:Xt.of(o.head+e.length),range:_.cursor(o.head+e.length)}:{range:s=o}});return s?null:i.update(r,{scrollIntoView:!0,userEvent:"input.type"})}function $1(i,e,t){let n=null,s=i.changeByRange(r=>r.empty&&gr(i.doc,r.head)==t?{changes:{from:r.head,to:r.head+t.length,insert:t},range:_.cursor(r.head+t.length)}:n={range:r});return n?null:i.update(s,{scrollIntoView:!0,userEvent:"input.type"})}function q1(i,e,t,n){let s=n.stringPrefixes||vi.stringPrefixes,r=null,o=i.changeByRange(l=>{if(!l.empty)return{changes:[{insert:e,from:l.from},{insert:e,from:l.to}],effects:Xt.of(l.to+e.length),range:_.range(l.anchor+e.length,l.head+e.length)};let a=l.head,h=gr(i.doc,a),c;if(h==e){if(Xh(i,a))return{changes:{insert:e+e,from:a},effects:Xt.of(a+e.length),range:_.cursor(a+e.length)};if(vd(i,a)){let f=t&&i.sliceDoc(a,a+e.length*3)==e+e+e?e+e+e:e;return{changes:{from:a,to:a+f.length,insert:f},range:_.cursor(a+f.length)}}}else{if(t&&i.sliceDoc(a-2*e.length,a)==e+e&&(c=Qh(i,a-2*e.length,s))>-1&&Xh(i,c))return{changes:{insert:e+e+e+e,from:a},effects:Xt.of(a+e.length),range:_.cursor(a+e.length)};if(i.charCategorizer(a)(h)!=J.Word&&Qh(i,a,s)>-1&&!z1(i,a,e,s))return{changes:{insert:e+e,from:a},effects:Xt.of(a+e.length),range:_.cursor(a+e.length)}}return{range:r=l}});return r?null:i.update(o,{scrollIntoView:!0,userEvent:"input.type"})}function Xh(i,e){let t=we(i).resolveInner(e+1);return t.parent&&t.from==e}function z1(i,e,t,n){let s=we(i).resolveInner(e,-1),r=n.reduce((o,l)=>Math.max(o,l.length),0);for(let o=0;o<5;o++){let l=i.sliceDoc(s.from,Math.min(s.to,s.from+t.length+r)),a=l.indexOf(t);if(!a||a>-1&&n.indexOf(l.slice(0,a))>-1){let c=s.firstChild;for(;c&&c.from==s.from&&c.to-c.from>t.length+a;){if(i.sliceDoc(c.to-t.length,c.to)==t)return!1;c=c.firstChild}return!0}let h=s.to==e&&s.parent;if(!h)break;s=h}return!1}function Qh(i,e,t){let n=i.charCategorizer(e);if(n(i.sliceDoc(e-1,e))!=J.Word)return e;for(let s of t){let r=e-s.length;if(i.sliceDoc(r,e)==s&&n(i.sliceDoc(r-1,r))!=J.Word)return r}return-1}function xd(i={}){return[O1,Ce,re.of(i),L1,K1,R1]}const kd=[{key:"Ctrl-Space",run:Qr},{mac:"Alt-`",run:Qr},{mac:"Alt-i",run:Qr},{key:"Escape",run:A1},{key:"ArrowDown",run:ts(!0)},{key:"ArrowUp",run:ts(!1)},{key:"PageDown",run:ts(!0,"page")},{key:"PageUp",run:ts(!1,"page")},{key:"Enter",run:ol}],K1=St.highest(In.computeN([re],i=>i.facet(re).defaultKeymap?[kd]:[]));class Zh{constructor(e,t,n){this.from=e,this.to=t,this.diagnostic=n}}class Gt{constructor(e,t,n){this.diagnostics=e,this.panel=t,this.selected=n}static init(e,t,n){let s=n.facet(xi).markerFilter;s&&(e=s(e,n));let r=e.slice().sort((d,p)=>d.from-p.from||d.to-p.to),o=new ft,l=[],a=0,h=n.doc.iter(),c=0,u=n.doc.length;for(let d=0;;){let p=d==r.length?null:r[d];if(!p&&!l.length)break;let m,g;if(l.length)m=a,g=l.reduce((y,v)=>Math.min(y,v.to),p&&p.from>m?p.from:1e8);else{if(m=p.from,m>u)break;g=p.to,l.push(p),d++}for(;d<r.length;){let y=r[d];if(y.from==m&&(y.to>y.from||y.to==m))l.push(y),d++,g=Math.min(y.to,g);else{g=Math.min(y.from,g);break}}g=Math.min(g,u);let b=!1;if(l.some(y=>y.from==m&&(y.to==g||g==u))&&(b=m==g,!b&&g-m<10)){let y=m-(c+h.value.length);y>0&&(h.next(y),c=m);for(let v=m;;){if(v>=g){b=!0;break}if(!h.lineBreak&&c+h.value.length>v)break;v=c+h.value.length,c+=h.value.length,h.next()}}let x=sv(l);if(b)o.add(m,m,L.widget({widget:new ev(x),diagnostics:l.slice()}));else{let y=l.reduce((v,w)=>w.markClass?v+" "+w.markClass:v,"");o.add(m,g,L.mark({class:"cm-lintRange cm-lintRange-"+x+y,diagnostics:l.slice(),inclusiveEnd:l.some(v=>v.to>g)}))}if(a=g,a==u)break;for(let y=0;y<l.length;y++)l[y].to<=a&&l.splice(y--,1)}let f=o.finish();return new Gt(f,t,Vt(f))}}function Vt(i,e=null,t=0){let n=null;return i.between(t,1e9,(s,r,{spec:o})=>{if(!(e&&o.diagnostics.indexOf(e)<0))if(!n)n=new Zh(s,r,e||o.diagnostics[0]);else{if(o.diagnostics.indexOf(n.diagnostic)<0)return!1;n=new Zh(n.from,r,n.diagnostic)}}),n}function U1(i,e){let t=e.pos,n=e.end||t,s=i.state.facet(xi).hideOn(i,t,n);if(s!=null)return s;let r=i.startState.doc.lineAt(e.pos);return!!(i.effects.some(o=>o.is(_d))||i.changes.touchesRange(r.from,Math.max(r.to,n)))}function j1(i,e){return i.field(De,!1)?e:e.concat(P.appendConfig.of(rv))}const _d=P.define(),ra=P.define(),Sd=P.define(),De=Z.define({create(){return new Gt(L.none,null,null)},update(i,e){if(e.docChanged&&i.diagnostics.size){let t=i.diagnostics.map(e.changes),n=null,s=i.panel;if(i.selected){let r=e.changes.mapPos(i.selected.from,1);n=Vt(t,i.selected.diagnostic,r)||Vt(t,null,r)}!t.size&&s&&e.state.facet(xi).autoPanel&&(s=null),i=new Gt(t,s,n)}for(let t of e.effects)if(t.is(_d)){let n=e.state.facet(xi).autoPanel?t.value.length?ki.open:null:i.panel;i=Gt.init(t.value,n,e.state)}else t.is(ra)?i=new Gt(i.diagnostics,t.value?ki.open:null,i.selected):t.is(Sd)&&(i=new Gt(i.diagnostics,i.panel,t.value));return i},provide:i=>[pi.from(i,e=>e.panel),C.decorations.from(i,e=>e.diagnostics)]}),G1=L.mark({class:"cm-lintRange cm-lintRange-active"});function Y1(i,e,t){let{diagnostics:n}=i.state.field(De),s,r=-1,o=-1;n.between(e-(t<0?1:0),e+(t>0?1:0),(a,h,{spec:c})=>{if(e>=a&&e<=h&&(a==h||(e>a||t>0)&&(e<h||t<0)))return s=c.diagnostics,r=a,o=h,!1});let l=i.state.facet(xi).tooltipFilter;return s&&l&&(s=l(s,i.state)),s?{pos:r,end:o,above:!0,create(){return{dom:J1(i,s)}}}:null}function J1(i,e){return U("ul",{class:"cm-tooltip-lint"},e.map(t=>Ad(i,t,!1)))}const X1=i=>{let e=i.state.field(De,!1);(!e||!e.panel)&&i.dispatch({effects:j1(i.state,[ra.of(!0)])});let t=lr(i,ki.open);return t&&t.dom.querySelector(".cm-panel-lint ul").focus(),!0},ec=i=>{let e=i.state.field(De,!1);return!e||!e.panel?!1:(i.dispatch({effects:ra.of(!1)}),!0)},Q1=i=>{let e=i.state.field(De,!1);if(!e)return!1;let t=i.state.selection.main,n=Vt(e.diagnostics,null,t.to+1);return!n&&(n=Vt(e.diagnostics,null,0),!n||n.from==t.from&&n.to==t.to)?!1:(i.dispatch({selection:{anchor:n.from,head:n.to},scrollIntoView:!0}),G0(i,n.from,1,{tooltip:Md,until:s=>s.docChanged||s.newSelection.main.head<n.from||s.newSelection.main.head>n.to}),!0)},Z1=[{key:"Mod-Shift-m",run:X1,preventDefault:!0},{key:"F8",run:Q1}],xi=T.define({combine(i){return{sources:i.map(e=>e.source).filter(e=>e!=null),...dt(i.map(e=>e.config),{delay:750,markerFilter:null,tooltipFilter:null,needsRefresh:null,hideOn:()=>null},{delay:Math.max,markerFilter:tc,tooltipFilter:tc,needsRefresh:(e,t)=>e?t?n=>e(n)||t(n):e:t,hideOn:(e,t)=>e?t?(n,s,r)=>e(n,s,r)||t(n,s,r):e:t,autoPanel:(e,t)=>e||t})}}});function tc(i,e){return i?e?(t,n)=>e(i(t,n),n):i:e}function Cd(i){let e=[];if(i)e:for(let{name:t}of i){for(let n=0;n<t.length;n++){let s=t[n];if(/[a-zA-Z]/.test(s)&&!e.some(r=>r.toLowerCase()==s.toLowerCase())){e.push(s);continue e}}e.push("")}return e}function Ad(i,e,t){var n;let s=t?Cd(e.actions):[];return U("li",{class:"cm-diagnostic cm-diagnostic-"+e.severity},U("span",{class:"cm-diagnosticText"},e.renderMessage?e.renderMessage(i):e.message),(n=e.actions)===null||n===void 0?void 0:n.map((r,o)=>{let l=!1,a=d=>{if(d.preventDefault(),l)return;l=!0;let p=Vt(i.state.field(De).diagnostics,e);p&&r.apply(i,p.from,p.to)},{name:h}=r,c=s[o]?h.indexOf(s[o]):-1,u=c<0?h:[h.slice(0,c),U("u",h.slice(c,c+1)),h.slice(c+1)],f=r.markClass?" "+r.markClass:"";return U("button",{type:"button",class:"cm-diagnosticAction"+f,onclick:a,onmousedown:a,"aria-label":` Action: ${h}${c<0?"":` (access key "${s[o]})"`}.`},u)}),e.source&&U("div",{class:"cm-diagnosticSource"},e.source))}class ev extends Ct{constructor(e){super(),this.sev=e}eq(e){return e.sev==this.sev}toDOM(){return U("span",{class:"cm-lintPoint cm-lintPoint-"+this.sev})}}class nc{constructor(e,t){this.diagnostic=t,this.id="item_"+Math.floor(Math.random()*4294967295).toString(16),this.dom=Ad(e,t,!0),this.dom.id=this.id,this.dom.setAttribute("role","option")}}class ki{constructor(e){this.view=e,this.items=[];let t=s=>{if(!(s.ctrlKey||s.altKey||s.metaKey)){if(s.keyCode==27)ec(this.view),this.view.focus();else if(s.keyCode==38||s.keyCode==33)this.moveSelection((this.selectedIndex-1+this.items.length)%this.items.length);else if(s.keyCode==40||s.keyCode==34)this.moveSelection((this.selectedIndex+1)%this.items.length);else if(s.keyCode==36)this.moveSelection(0);else if(s.keyCode==35)this.moveSelection(this.items.length-1);else if(s.keyCode==13)this.view.focus();else if(s.keyCode>=65&&s.keyCode<=90&&this.selectedIndex>=0){let{diagnostic:r}=this.items[this.selectedIndex],o=Cd(r.actions);for(let l=0;l<o.length;l++)if(o[l].toUpperCase().charCodeAt(0)==s.keyCode){let a=Vt(this.view.state.field(De).diagnostics,r);a&&r.actions[l].apply(e,a.from,a.to)}}else return;s.preventDefault()}},n=s=>{for(let r=0;r<this.items.length;r++)this.items[r].dom.contains(s.target)&&this.moveSelection(r)};this.list=U("ul",{tabIndex:0,role:"listbox","aria-label":this.view.state.phrase("Diagnostics"),onkeydown:t,onclick:n}),this.dom=U("div",{class:"cm-panel-lint"},this.list,U("button",{type:"button",name:"close","aria-label":this.view.state.phrase("close"),onclick:()=>ec(this.view)},"×")),this.update()}get selectedIndex(){let e=this.view.state.field(De).selected;if(!e)return-1;for(let t=0;t<this.items.length;t++)if(this.items[t].diagnostic==e.diagnostic)return t;return-1}update(){let{diagnostics:e,selected:t}=this.view.state.field(De),n=0,s=!1,r=null,o=new Set;for(e.between(0,this.view.state.doc.length,(l,a,{spec:h})=>{for(let c of h.diagnostics){if(o.has(c))continue;o.add(c);let u=-1,f;for(let d=n;d<this.items.length;d++)if(this.items[d].diagnostic==c){u=d;break}u<0?(f=new nc(this.view,c),this.items.splice(n,0,f),s=!0):(f=this.items[u],u>n&&(this.items.splice(n,u-n),s=!0)),t&&f.diagnostic==t.diagnostic?f.dom.hasAttribute("aria-selected")||(f.dom.setAttribute("aria-selected","true"),r=f):f.dom.hasAttribute("aria-selected")&&f.dom.removeAttribute("aria-selected"),n++}});n<this.items.length&&!(this.items.length==1&&this.items[0].diagnostic.from<0);)s=!0,this.items.pop();this.items.length==0&&(this.items.push(new nc(this.view,{from:-1,to:-1,severity:"info",message:this.view.state.phrase("No diagnostics")})),s=!0),r?(this.list.setAttribute("aria-activedescendant",r.id),this.view.requestMeasure({key:this,read:()=>({sel:r.dom.getBoundingClientRect(),panel:this.list.getBoundingClientRect()}),write:({sel:l,panel:a})=>{let h=a.height/this.list.offsetHeight;l.top<a.top?this.list.scrollTop-=(a.top-l.top)/h:l.bottom>a.bottom&&(this.list.scrollTop+=(l.bottom-a.bottom)/h)}})):this.selectedIndex<0&&this.list.removeAttribute("aria-activedescendant"),s&&this.sync()}sync(){let e=this.list.firstChild;function t(){let n=e;e=n.nextSibling,n.remove()}for(let n of this.items)if(n.dom.parentNode==this.list){for(;e!=n.dom;)t();e=n.dom.nextSibling}else this.list.insertBefore(n.dom,e);for(;e;)t()}moveSelection(e){if(this.selectedIndex<0)return;let t=this.view.state.field(De),n=Vt(t.diagnostics,this.items[e].diagnostic);n&&this.view.dispatch({selection:{anchor:n.from,head:n.to},scrollIntoView:!0,effects:Sd.of(n)})}static open(e){return new ki(e)}}function tv(i,e='viewBox="0 0 40 40"'){return`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${e}>${encodeURIComponent(i)}</svg>')`}function ns(i){return tv(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${i}" fill="none" stroke-width=".7"/>`,'width="6" height="3"')}const nv=C.baseTheme({".cm-diagnostic":{padding:"3px 6px 3px 8px",marginLeft:"-1px",display:"block",whiteSpace:"pre-wrap"},".cm-diagnostic-error":{borderLeft:"5px solid #d11"},".cm-diagnostic-warning":{borderLeft:"5px solid orange"},".cm-diagnostic-info":{borderLeft:"5px solid #999"},".cm-diagnostic-hint":{borderLeft:"5px solid #66d"},".cm-diagnosticAction":{font:"inherit",border:"none",padding:"2px 4px",backgroundColor:"#444",color:"white",borderRadius:"3px",marginLeft:"8px",cursor:"pointer"},".cm-diagnosticSource":{fontSize:"70%",opacity:.7},".cm-lintRange":{backgroundPosition:"left bottom",backgroundRepeat:"repeat-x",paddingBottom:"0.7px"},".cm-lintRange-error":{backgroundImage:ns("#f11")},".cm-lintRange-warning":{backgroundImage:ns("orange")},".cm-lintRange-info":{backgroundImage:ns("#999")},".cm-lintRange-hint":{backgroundImage:ns("#66d")},".cm-lintRange-active":{backgroundColor:"#ffdd9980"},".cm-tooltip-lint":{padding:0,margin:0},".cm-lintPoint":{position:"relative","&:after":{content:'""',position:"absolute",bottom:0,left:"-2px",borderLeft:"3px solid transparent",borderRight:"3px solid transparent",borderBottom:"4px solid #d11"}},".cm-lintPoint-warning":{"&:after":{borderBottomColor:"orange"}},".cm-lintPoint-info":{"&:after":{borderBottomColor:"#999"}},".cm-lintPoint-hint":{"&:after":{borderBottomColor:"#66d"}},".cm-panel.cm-panel-lint":{position:"relative","& ul":{maxHeight:"100px",overflowY:"auto","& [aria-selected]":{backgroundColor:"#ddd","& u":{textDecoration:"underline"}},"&:focus [aria-selected]":{background_fallback:"#bdf",backgroundColor:"Highlight",color_fallback:"white",color:"HighlightText"},"& u":{textDecoration:"none"},padding:0,margin:0},"& [name=close]":{position:"absolute",top:"0",right:"2px",background:"inherit",border:"none",font:"inherit",padding:0,margin:0}},"&dark .cm-lintRange-active":{backgroundColor:"#86714a80"},"&dark .cm-panel.cm-panel-lint ul":{"& [aria-selected]":{backgroundColor:"#2e343e"}}});function iv(i){return i=="error"?4:i=="warning"?3:i=="info"?2:1}function sv(i){let e="hint",t=1;for(let n of i){let s=iv(n.severity);s>t&&(t=s,e=n.severity)}return e}const Md=j0(Y1,{hideOn:U1}),rv=[De,C.decorations.compute([De],i=>{let{selected:e,panel:t}=i.field(De);return!e||!t||e.from==e.to?L.none:L.set([G1.range(e.from,e.to)])}),Md,nv],ov=[ab(),ub(),S0(),Lw(),iw(),f0(),w0(),$.allowMultipleSelections.of(!0),qb(),rw(aw,{fallback:!0}),mw(),B1(),xd(),N0(),H0(),L0(),Py(),In.of([...W1,...Oy,...s1,...Hw,...Zb,...kd,...Z1])],lv=new RegExp(`^@(?:${Ap.join("|")})(?![\\p{L}\\p{N}_])`,"iu");function Ed(i){const e=[],t=L.mark({class:"cm-comment"});for(let n=1;n<=i.doc.lines;n++){const s=i.doc.line(n),r=[];let o=!1,l=!1;const a=lv.exec(s.text);if(a){e.push(t.range(s.from,s.from+a[0].length));for(let h=a[0].length;h<s.text.length;h++)if(s.text[h]==='"')l=!l;else if(!l&&s.text[h]==="#"){e.push(t.range(s.from+h,s.to));break}continue}for(let h=0;h<s.text.length;h++){const c=s.text[h];if(!l&&c==="#"){e.push(t.range(s.from+h,s.to));break}if(!l&&c==="@"&&(h===0||/\s/.test(s.text[h-1]))){const u=new RegExp("^@(\\p{L}[\\p{L}\\p{N}_]*)","u").exec(s.text.slice(h));if(u){const f=u[1].toLowerCase(),d=f==="chart"?/^\s+(?:line|bar)\b/i.exec(s.text.slice(h+u[0].length)):null;let p=0;if(f==="note"){const g=s.text.slice(h+u[0].length),b=/^\s*"[^"]*"/.exec(g),x=g.indexOf("#");p=b?b[0].length:x<0?g.trimEnd().length:g.slice(0,x).trimEnd().length}let m=0;if(f==="total"||f==="subtotal"||f==="divide"||f==="filter"){const g=s.text.slice(h+u[0].length),b=g.search(/[#@]/);m=(b<0?g:g.slice(0,b)).trimEnd().length}if(f==="default"){const g=s.text.slice(h+u[0].length);let b=!1,x=0;for(;x<g.length&&(b||g[x]!=="#"&&g[x]!=="@");)g[x]==='"'&&(b=!b),x++;const y=g.slice(0,x);m=/^\s+[\p{L}_][\p{L}\p{N}_]*\s+\S/u.test(y)?y.trimEnd().length:0}if(f==="options"){const g=s.text.slice(h+u[0].length),b=g.search(/[#@]/),x=b<0?g:g.slice(0,b);/^\s+[\p{L}_][\p{L}\p{N}_]*\s+[\p{L}_][\p{L}\p{N}_]*\.[\p{L}_][\p{L}\p{N}_]*\s*$/u.test(x)&&(m=x.trimEnd().length)}if((f==="chart"?d:f==="total"||f==="subtotal"||f==="divide"||f==="filter"||f==="default"?m>0:Cp.includes(f))?r.push(t.range(s.from+h,s.from+h+u[0].length+(d?d[0].length:0)+p+m)):o=!0,h+=u[0].length-1+(d?d[0].length:0)+p+m,f==="options"){let g=!1;for(;h+1<s.text.length&&(g||s.text[h+1]!=="#"&&s.text[h+1]!=="@");)s.text[++h]==='"'&&(g=!g)}continue}}r.length>0&&!/\s/.test(c)&&(o=!0),c==='"'&&(l=!l)}o||e.push(...r)}return L.set(e,!0)}const br=P.define();function ic(i){const e=new Set;for(const t of i.lines)t.kind==="error"&&e.add(t.line);return e}function av(i,e){if(i.lines.length!==e.lines.length)return!1;const t=ic(i);for(const n of ic(e))if(!t.has(n))return!0;return!1}function hv(i){const e=i.newDoc,t=new Set;return i.changes.iterChangedRanges((n,s,r,o)=>{const l=e.lineAt(r).number,a=e.lineAt(Math.min(o,e.length)).number;for(let h=l;h<=a;h++)t.add(h)}),t}const oe=Z.define({create(i){const e=ao(i.doc.toString(),Mn());return{latest:e,shown:e,holding:!1,touched:new Set}},update(i,e){if(e.docChanged){const t=ao(e.state.doc.toString(),Mn());if(av(i.shown,t)){const n=new Set(i.holding?i.touched:[]);for(const s of hv(e))n.add(s);return{latest:t,shown:i.shown,holding:!0,touched:n}}return{latest:t,shown:t,holding:!1,touched:new Set}}return i.holding&&e.effects.some(t=>t.is(br))?{latest:i.latest,shown:i.latest,holding:!1,touched:new Set}:i}}),cv=L.mark({class:"cm-keyword"});function uv(i,e){const t=[];for(const n of e){if(n.line<1||n.line>i.lines)continue;const s=i.line(n.line),r=Math.min(s.from+n.to,s.to);n.from<n.to&&s.from+n.from<r&&t.push(cv.range(s.from+n.from,r))}return L.set(t,!0)}function fv(i){return uv(i.doc,i.field(oe).latest.keywords)}const ge=i=>i.doc.toString().split(`
`),dv=L.mark({class:"cm-text"}),pv=/\{([\p{L}_][\p{L}\p{N}_]*(?:\.[\p{L}_][\p{L}\p{N}_]*)*)\}/gu;function mv(i){const e=[],t=yc(ge(i)),n=Ed(i),s=o=>{let l=!1;return n.between(o,o,(a,h)=>{a<=o&&o<h&&(l=!0)}),l},r=(o,l)=>{o<l&&e.push(dv.range(o,l))};for(let o=1;o<=i.doc.lines;o++){const l=i.doc.line(o);if(!(t.has(o-1)||/^@sheet(?![\p{L}\p{N}_])/iu.test(l.text)))for(let a=0;a<l.text.length;a++){const h=l.text[a];if(h==="#")break;if(h!=='"')continue;const c=l.text.indexOf('"',a+1),u=c<0?l.text.length:c+1;if(!s(l.from+a)){const f=l.text[a-1]==="$";let d=l.from+(f?a-1:a);if(f)for(const p of l.text.slice(a,u).matchAll(pv)){const m=l.from+a+p.index+1;r(d,m),d=m+p[1].length}r(d,l.from+u)}a=u-1}}return L.set(e,!0)}const gv=3e3,ll=P.define(),al=Z.define({create:()=>null,update(i,e){for(const n of e.effects)if(n.is(ll))return n.value===null?null:{pos:n.value,n:((i==null?void 0:i.n)??0)+1};if(!i)return null;const t=e.changes.mapPos(i.pos,-1);if(e.docChanged||e.selection){const n=e.state.doc.lineAt(t).number;if(e.state.doc.lineAt(e.state.selection.main.head).number!==n)return null}return{...i,pos:t}}}),bv=C.decorations.compute([al],i=>{const e=i.field(al);if(!e)return L.none;const t=i.doc.lineAt(e.pos);return L.set([L.line({class:`cm-flash-line cm-flash-${e.n%2}`}).range(t.from)])}),wv=[al,bv];function Td(i,e){const t=new Map;for(const n of i.lines)(n.kind==="value"||n.kind==="error")&&n.name&&n.line!==e&&!(n.kind==="value"&&n.bare)&&t.set(n.name.toLowerCase(),n.name);return[...t.values()]}function yv(i,e){return i.lines.flatMap(t=>t.kind==="value"&&t.valueType==="table"&&!t.bare&&t.line!==e?[t.name]:[])}const Ld=["asc","desc","limit","per","keep","drop","complete","down","from","cross","append","rank","dense","across","step"],is=["rank"],vv=["true","false","inf","pi","global"],xv=new Set(["and","or","not","where","by","with","sort","limit","per","lookup","of","across","otherwise"]),mt={operands:!1,words:new Set},kv={operands:!0,words:new Set([...vc,...Ld,"prev_or"])},_v=i=>i.replace(/"[^"]*"/g,'""').replace(/#.*$/,""),Ks=(i,e)=>new RegExp(`(^|[^\\p{L}\\p{N}_.])(?:${e})(?![\\p{L}\\p{N}_])`,"iu").test(i),At=i=>/^[\p{L}\p{N}_.%]+$|^""$|^\)$/u.test(i)&&!xv.has(i.toLowerCase()),Sv=/""|[\p{L}\p{N}_.%]+|<=|>=|<>|[-+*/^=<>(),]/gu;function Cv(i){var d;const e=_v(i),t=/^\s/.test(e);if(e.trim()==="")return mt;const n=/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*/u.exec(e),s=n?e.slice(n[0].length):void 0;if(s===void 0)return mt;const r=p=>({sort:!1,limit:!1,per:!1,list:!1,by:!1,across:!1,cell:!1,otherwise:!1,agg:p,running:!1,wper:!1,filtered:!1,after:!1,down:!1,from:!1}),o=[r(!1)],l=s.match(Sv)??[];let a;for(const p of l){const m=p.toLowerCase(),g=o[o.length-1];p==="("?o.push(r(a!==void 0&&Dp.has(a.toLowerCase()))):p===")"?o.length>1&&o.pop():(g.sort||g.limit)&&["with","rank","keep","drop"].includes(m)?(g.after=!0,g.list=m==="keep"||m==="drop"):m==="sort"?g.sort=!0:m==="limit"?g.limit=!0:m==="per"&&g.limit&&a!==void 0&&At(a)?g.per=!0:g.agg&&!g.filtered&&m==="running"&&a!==void 0&&At(a)?g.running=!0:g.agg&&!g.filtered&&m==="per"&&a!==void 0&&At(a)?g.wper=!0:(m==="keep"||m==="drop"||m==="complete")&&a!==void 0&&At(a)?g.list=!0:m==="down"&&a!==void 0&&At(a)?Object.assign(g,{down:!0,from:!1,list:!1}):m==="from"&&g.down&&(g.from=!0),["where","by","with","cross","append","sort","limit"].includes(m)&&(g.list=!1),["where","by","with","keep","drop","complete","cross","append","rank","sort","limit"].includes(m)&&(g.down=!1),m==="where"&&g.agg&&(g.filtered=!0),m==="by"?Object.assign(g,{by:!0,across:!1,cell:!1,otherwise:!1}):m==="with"&&g.across&&!g.cell?g.cell=!0:m==="across"&&g.by&&a!==void 0&&At(a)?g.across=!0:m==="otherwise"&&g.cell?g.otherwise=!0:["where","with","keep","drop","complete","down","cross","append","rank","sort","limit"].includes(m)&&Object.assign(g,{by:!1,across:!1,cell:!1,otherwise:!1}),a=p}const h=o[o.length-1],c=(d=l[l.length-1])==null?void 0:d.toLowerCase(),u=new Set;if(c==="table")return l.length===1&&!t?{operands:!1,words:new Set(["of"])}:mt;if((c==="cross"||c==="append")&&l.length>1&&At(l[l.length-2]))return/\s$/.test(e)||!i.toLowerCase().endsWith(c)?{operands:!1,tables:!0,words:u}:mt;if(h.down){if(!h.from)return l.length-1-l.map(m=>m.toLowerCase()).lastIndexOf("down")===3&&/\s$/.test(e)?{operands:!1,words:new Set(["from"])}:mt;if(c==="from"||c===",")return{operands:!1,columns:!0,words:u};if(!/\s$/.test(e))return mt;for(const p of["where","by","with","keep","drop","cross","append",...is,"sort","limit"])u.add(p);return{operands:!1,words:u}}if(h.list){if(c==="keep"||c==="drop"||c===",")return{operands:!1,columns:!0,words:u};if(c==="as"||!/\s$/.test(e))return mt;if(h.sort||h.limit)return{operands:!1,words:new Set(["with",...is,"keep","drop"])};for(const p of["where","by","with","complete","cross","append",...is,"sort","limit"])u.add(p);return{operands:!1,words:u}}if(c===void 0||!At(c)){u.add("not");const p=c==="="&&l.length>=3&&["with",","].includes(l[l.length-3].toLowerCase());if((c===void 0||c==="("||p)&&u.add("lookup"),c===void 0&&!t&&u.add("table"),Ks(s,"with"))for(const g of["row","prev","prev_or"])u.add(g);const m=!t&&h.by&&!h.across?c==="by"||c===",":!t&&h.across&&!h.otherwise&&c==="across";return m?{operands:!0,words:u,keys:m}:{operands:!0,words:u}}if(!/\s$/.test(e))return mt;if(u.add("and"),u.add("or"),!t&&o.length===1&&/^[\p{L}_][\p{L}\p{N}_]*\s+[^\s.].*\.\./u.test(s)&&!Ks(s,["step",...Dd].join("|"))&&u.add("step"),h.agg&&!h.filtered&&!h.wper&&(h.running||u.add("running"),u.add("per")),!h.sort&&!h.limit)for(const p of["where","by","with",...is,"sort","limit"])u.add(p);return!t&&h.by&&!h.sort&&!h.limit&&(h.across?h.cell&&!h.otherwise&&u.add("otherwise"):u.add("across")),!h.sort&&!h.limit&&!t&&o.length===1?(u.add("keep"),u.add("drop"),u.add("complete"),u.add("down"),u.add("cross"),u.add("append")):!h.limit&&!h.after&&u.add("limit"),(h.sort||h.limit)&&!t&&o.length===1&&(u.add("with"),u.add("rank"),u.add("keep"),u.add("drop")),h.limit&&!h.after&&!h.per&&c!=="limit"&&u.add("per"),h.sort&&!h.limit&&!h.after&&c!=="asc"&&c!=="desc"&&(u.add("asc"),u.add("desc")),{operands:!1,words:u}}const Hn="[\\p{L}_][\\p{L}\\p{N}_]*",Dd=["where","by","with","keep","drop","complete","down","cross","append","rank","sort","limit"],Od=new Set(Dd),wr=i=>i.replace(/"[^"]*"/g,e=>`"${" ".repeat(e.length-2)}"`).replace(/#.*$/,e=>" ".repeat(e.length));function oa(i){const e=[];let t=0,n=!1;for(const s of i.matchAll(new RegExp("[()]|(?<![\\p{L}\\p{N}_.])[\\p{L}_][\\p{L}\\p{N}_.]*","gu"))){const r=s[0].toLowerCase();if(r==="(")t++;else if(r===")")t--;else{if(t!==0)continue;r==="lookup"?n=!0:r==="where"&&n?n=!1:Od.has(r)&&e.push({word:r,from:s.index})}}return e}function Rd(i){const e=[""];let t=0;for(const n of i)n==="("?t++:n===")"&&t--,n===","&&t===0?e.push(""):e[e.length-1]+=n;return e}const hl=i=>{var e;return(e=new RegExp(`^\\s*(${Hn})\\s*=`,"u").exec(i))==null?void 0:e[1]};function Av(i){const e=Rd(i),t=new RegExp("(?<![\\p{L}\\p{N}_.])given\\s+[\\p{L}_]","iu").test(i),n=new RegExp(`^\\s*(?:global\\.)?(${Hn})\\s*(?:$|\\sgiven\\s)`,"iu");return e.flatMap(s=>{const r=t?n.exec(s):null;return hl(s)??(r==null?void 0:r[1])??[]})}const Bd=new RegExp(`^\\s*(${Hn})\\s*=\\s*(?:global\\.(?=[\\p{L}_]))?(${Hn})(?![\\p{L}\\p{N}_.])`,"u");function cl(i,e,t,n){const s=wr(t).slice(0,n),r=Bd.exec(s);if(!r)return[];const[,o,l]=r,a=oa(s),c=!(o.toLowerCase()===l.toLowerCase())&&a.some(p=>["by","rank","keep","drop","down","cross"].includes(p.word)),u=p=>a.flatMap((m,g)=>{var b;return m.word==="with"&&g>=p?Av(s.slice(m.from+4,((b=a[g+1])==null?void 0:b.from)??n)):[]});if(!c){const p=la(i,l).map(m=>m.label);return p.length===0?[]:[...p,...u(0)]}const f=Id(e,t.slice(0,n));if(f.length===0)return[];const d=a.reduce((p,m,g)=>["by","keep","drop","down","cross"].includes(m.word)?g:p,0);return[...f,...u(d).filter(Sl)]}function ul(i,e){const t=new Set(e?[e.toLowerCase()]:[]);return i.filter(n=>!t.has(n.toLowerCase())&&t.add(n.toLowerCase()))}function Mv(i,e,t=[]){const n=wr(e),s=oa(n),r=s[s.length-1];if(!r)return[];if(r.word!=="with")return ul(cl(i,t,e,r.from));const o=Rd(n.slice(r.from+4)),l=hl(o[o.length-1]),a=s[s.length-2],h=(a==null?void 0:a.word)==="by",c=h&&Ks(n.slice(a.from,r.from),"across");if(!l&&!c)return[];const u=cl(i,t,e,h?a.from:r.from);if(u.length===0)return[];const f=o.slice(0,-1).flatMap(d=>hl(d)??[]);return ul([...u,...f],l)}function Ev(i,e,t=kv,n=[]){const s=new Set(n.map(r=>r.toLowerCase()));return t.columns?n.map(r=>({label:r,type:"property"})):t.tables?yv(i,e).map(r=>({label:r,type:"variable"})):[...t.operands?n.map(r=>({label:r,type:"property",boost:1})):[],...t.operands?Td(i,e).filter(r=>!s.has(r.toLowerCase())).map(r=>({label:r,type:"variable"})):[],...[...Lp].filter(r=>r==="prev_or"?t.words.has(r):t.operands).map(r=>({label:r,type:"function"})),...[...vc,...Ld].filter(r=>vv.includes(r)?t.operands:t.words.has(r)).map(r=>({label:r,type:"keyword"}))]}function Tv(i,e,t=[]){const n=wr(e),s=Bd.exec(n);if(!s)return[];const r=[...n.matchAll(new RegExp("(?<![\\p{L}\\p{N}_.])(keep|drop|down)(?![\\p{L}\\p{N}_])","giu"))].pop();if(!r)return[];const o=r.index;let l=o+r[0].length;if(r[0].toLowerCase()==="down"){const f=new RegExp("(?<![\\p{L}\\p{N}_.])from(?![\\p{L}\\p{N}_])","iu").exec(n.slice(l));if(!f)return[];l+=f.index+f[0].length}const a=n.slice(s[0].length,o),c=["with","by","rank","keep","drop","down","cross"].some(f=>Ks(a,f))?Id(t,e.slice(0,o)):la(i,s[2]).map(f=>f.label),u=new Set(n.slice(l).split(",").map(f=>{var d,p;return(p=(d=new RegExp(`^\\s*(${Hn})`,"u").exec(f))==null?void 0:d[1])==null?void 0:p.toLowerCase()}));return c.filter(f=>!u.has(f.toLowerCase()))}function Id(i,e){const{lines:t}=ao([...i,e].join(`
`),Mn()),n=t.find(s=>s.line===i.length+1);return(n==null?void 0:n.kind)!=="value"||!n.table?[]:n.table.columns.filter(s=>s!==""&&!Sl(s))}function Lv(i,e,t=[]){const n=wr(e),s=oa(n).filter(c=>c.word==="by").pop();if(!s)return[];const r=s.from+2,o=new Set;let l=0,a="";const h=()=>{var u;const c=(u=new RegExp(`^\\s*(${Hn})`,"u").exec(a))==null?void 0:u[1];c&&o.add(c.toLowerCase()),a=""};for(const c of n.slice(r).replace(/(^|[^\p{L}\p{N}_.])across(?![\p{L}\p{N}_])/giu,"$1,").match(/[(),]|[^(),]+/g)??[])c==="("?l++:c===")"&&l--,c===","&&l===0?h():a+=c;return h(),ul(cl(i,t,e,s.from)).filter(c=>!o.has(c.toLowerCase()))}function la(i,e){const t=e.toLowerCase();for(const n of i.lines)if(n.kind==="value"&&n.table&&n.name.toLowerCase()===t)return n.table.columns.filter(s=>s!==""&&!Sl(s)).map(s=>({label:s,type:"property"}));return[]}function Dv(i,e){let t=0,n=0,s=!1;for(let r=0;r<e;r++){const o=i[r];o==='"'?s=!s:o===","&&!s&&(t++,n=r+1)}for(;n<e&&/\s/.test(i[n]);)n++;return{from:n,column:t}}function Ov(i,e,t){if(!Ke(i,e)||kc(i,e))return null;let n=e;for(;n>0&&/^\s/.test(i[n]);)n--;const s=i.filter((c,u)=>u!==e),r=En(s,n);if(typeof r=="string")return null;const{from:o,column:l}=Dv(i[e],t),a=new Set,h=[];for(const c of r.rows){const u=c[l];if(!u||u.text===""||!u.quoted&&(kl.test(u.text)||Zs.test(u.text)||_l.test(u.text)))continue;const f=_c(u);a.has(f)||(a.add(f),h.push({label:f,type:"constant"}))}return h.length>0?{from:o,options:h}:null}function Rv(i){const{state:e}=i,t=e.doc.lineAt(i.pos),n=Ov(ge(e),t.number-1,i.pos-t.from);return!n||n.from===i.pos-t.from&&!i.explicit?null:{from:t.from+n.from,options:n.options,validFor:/^[^,]*$/}}function Bv(i){const e=i.matchBefore(/[\p{L}_][\p{L}\p{N}_]*\.[\p{L}\p{N}_]*/u);if(!e)return null;const t=e.text.indexOf("."),{state:n}=i,s=n.doc.lineAt(i.pos);if(/(^|\s)#/.test(s.text.slice(0,e.from-s.from))||Ke(ge(n),s.number-1))return null;const r=n.field(oe).shown,o=e.text.slice(0,t),l=o.toLowerCase()==="global"?Td(r,s.number).map(a=>({label:a,type:"variable"})):la(r,o);return l.length===0?null:Nd(i,e.from+t+1,l)}function Nd(i,e,t){const n=i.state.sliceDoc(e,i.pos),s=t.filter(r=>r.label!==n);return s.length>0?{from:e,options:s}:null}function Iv(i,e,t){const n=Mp(i,e);if(!/^\s/.test(t)||t.trim()!==""&&!Qt(t)&&!n)return;const r=Ep(i,e,a=>/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*table\b/iu.test(a)),o=r??Tp(i,e);if(o===void 0)return;const l=r===void 0?{table:!0}:{};return t.trim()===""?{before:`${o} `,atStart:!n,...l}:{before:`${o} ${t.trimStart()}`,atStart:!1,...l}}function Nv(i,e){let t=e;for(;t>0&&!/^[\p{L}_][\p{L}\p{N}_]*\s*=/u.test(i[t]);)t--;return i.slice(0,t)}function Pv(i,e,t,n){const s=e.toLowerCase();if(s.length<2||!"today".startsWith(s)||s==="today")return i;const o=i.some(l=>l.label.toLowerCase()==="today")||/^today\s*=/iu.test(t)?[]:[{label:"today",type:"variable",detail:"follows the current day",boost:1}];return[...i,...o,{label:"today",displayLabel:n,apply:n,type:"constant",detail:"today, locked in"}]}function Wv(i){let e=-1;for(let t=0;t<i.length;t++)if(i[t]==='"')e=e<0?t:-1;else if(e<0&&i[t]==="#")return;if(!(e<1||i[e-1]!=="$"))return{head:i.slice(0,e-1),braces:/\{[\p{L}\p{N}_.]*$/u.test(i.slice(e))}}function Hv(i){const e=i.matchBefore(/[\p{L}_][\p{L}\p{N}_]*/u);if(!e||e.from===e.to&&!i.explicit)return null;const{state:t}=i,n=t.doc.lineAt(i.pos);if(/(^|\s)#/.test(n.text.slice(0,e.from-n.from)))return null;const s=ge(t);if(Ke(s,n.number-1)||e.from>n.from&&n.text[e.from-n.from-1]===".")return null;const r=n.text.slice(0,e.from-n.from),o=Wv(r);if(o&&!o.braces)return null;const l=o?o.head:r,a=t.field(oe).shown,h=Iv(s,n.number-1,l),c=h?h.before:l;let u=Cv(c);h!=null&&h.atStart&&(u={operands:!1,words:new Set([...u.words].filter(g=>h.table?g==="with":Od.has(g)))});const f=Nv(s,n.number-1),d=[...s.slice(xc(s,f.length)+1),...f];let p=u.columns?Tv(a,c,d):u.operands?Mv(a,c,d):[];if(u.keys){const g=Lv(a,c,d);g.length>0&&(u={operands:!1,columns:!0,words:new Set},p=g)}let m=Ev(a,n.number,u,p);return o?m=m.filter(g=>g.type==="variable"||g.type==="property"):u.operands&&(m=Pv(m,e.text,l,Mn().today)),Nd(i,e.from,m)}const Fv=[{label:"@hidden",detail:"the reader doesn't see this line"},{label:"@options",detail:"values a reader can pick, as in @options 2%, 4%"},{label:"@picker",detail:"show this input's choices among the results"},{label:"@chart",detail:"draw the table as a chart: @chart line or @chart bar"},{label:"@note",detail:"free text shown with the line, as in @note What this is"},{label:"@total",detail:"a footer under the table: @total cost, hours:avg"},{label:"@subtotal",detail:"a row at the end of each @divide block: @subtotal cost, hours:avg"},{label:"@filter",detail:"buttons that narrow the table by a column: @filter owner"},{label:"@sticky",detail:"keep the first column in view when the table is scrolled sideways"},{label:"@divide",detail:"a rule between blocks where a column changes: @divide month"}];function Vv(i,e,t){const n=i[e];if(Ke(i,e))return null;const s=/@[\p{L}]*$/u.exec(n.slice(0,t));if(!s)return null;const r=s.index;let o=!1;for(let c=0;c<r;c++)if(n[c]==='"')o=!o;else if(!o&&n[c]==="#")return null;if(o)return null;const l=n.slice(0,r);if(l.trim()===""||!/\s$/.test(l))return null;const a=new Set;for(const c of n.matchAll(new RegExp('(?<![\\p{L}\\p{N}_"])@([\\p{L}]+)',"gu")))c.index!==r&&a.add(`@${c[1]}`);const h=Fv.filter(c=>!a.has(c.label)).map(c=>({label:c.label,detail:c.detail,type:"keyword"}));return h.length>0?{from:r,options:h}:null}function $v(i){const{state:e}=i,t=e.doc.lineAt(i.pos),n=Vv(ge(e),t.number-1,i.pos-t.from);return n?{from:t.from+n.from,options:n.options,validFor:/^@[\p{L}]*$/u}:null}const qv=[xd({override:[$v,Rv,Bv,Hv]}),St.highest(In.of([{key:"Tab",run:ol},{key:"Enter",run:ol}]))],Us=1e3,Pd=i=>Array.from({length:i},()=>({text:"",quoted:!1}));function zv(i,e,t){const n=i.filter((s,r)=>r!==t).map(s=>s[e]).filter(s=>s.text!=="");return n.length>0&&n.every(s=>s.quoted)}function eo(i,e,t,n){return i.map((s,r)=>{if(r===n)return{text:"",quoted:!1};const o=e==null?void 0:e.find(l=>l.column===s);return o?{text:o.text,quoted:o.quoted}:r===0&&t!==void 0?{text:t,quoted:!1}:{text:"",quoted:!1}})}function sc(i,e,t,n,s,r,o){if(e>i.length)return i;const l=e===i.length;if(l&&n.trim()==="")return i;const a=i.map(u=>u.slice());l&&a.push(o?o.map(u=>({...u})):Pd(s));const h=a[e][t],c=r??(h.text!==""?h.quoted:zv(i,t,e));return a[e][t]={text:n,quoted:c},a}const Kv=/^(\d{4})-(\d{2})-(\d{2})$/;function Uv(i){const e=Kv.exec(i);if(!e)return;const[t,n,s]=[Number(e[1]),Number(e[2]),Number(e[3])],r=new Date(Date.UTC(t,n-1,s));if(!(r.getUTCFullYear()!==t||r.getUTCMonth()!==n-1||r.getUTCDate()!==s))return{day:Math.round(r.getTime()/864e5),y:t,m:n,d:s}}const jv=i=>new Date(i*864e5).toISOString().slice(0,10);function ss(i){if(i.length<2)return;const e=[];for(const a of i){const h=a[0];if(!h||h.quoted)return;e.push(h.text.trim())}if(e.every(a=>/^-?\d+$/.test(a))){const a=e.map(c=>BigInt(c)),h=a[1]-a[0];return h===0n||a.some((c,u)=>u>0&&c-a[u-1]!==h)?void 0:String(a[a.length-1]+h)}const t=e.map(Uv);if(t.some(a=>!a))return;const n=t,s=n[n.length-1],r=n.map(a=>a.y*12+a.m-1),o=r[1]-r[0];if(o!==0&&s.d<=28&&n.every((a,h)=>a.d===s.d&&(h===0||r[h]-r[h-1]===o))){const a=r[r.length-1]+o;return`${String(Math.floor(a/12)).padStart(4,"0")}-${String(a%12+1).padStart(2,"0")}-${String(s.d).padStart(2,"0")}`}const l=n[1].day-n[0].day;if(!(l===0||n.some((a,h)=>h>0&&a.day-n[h-1].day!==l)))return jv(s.day+l)}function to(i,e){return e<0||e>=i.length?i:i.filter((t,n)=>n!==e)}function Gv(i,e,t){const n=new Set(t.filter(r=>r>=0&&r<i.length));if(n.size===0||n.size>=i.length)return{columns:i,rows:e};const s=(r,o)=>!n.has(o);return{columns:i.filter(s),rows:e.map(r=>r.filter(s))}}function Yv(i,e){if(e<0||e>=i.length)return i;const t=i.slice();return t.splice(e+1,0,i[e].map(n=>({...n}))),t}const Wd=/^(?:true|false)$/i,fl=["true","false"];function rc(i){return i.length>0&&i.every(e=>!e.quoted&&Wd.test(e.text.trim()))}function Jv(i,e,t=-1){const n=i.map(l=>l[e]).filter(l=>l.text.trim()!==""),s=i.filter((l,a)=>a!==t).map(l=>l[e]).filter(l=>l.text.trim()!=="");if(rc(s)||s.length===0&&rc(n))return fl.map(l=>({text:l,quoted:!1}));const r=l=>{const a=l.text.trim();return!l.quoted&&(kl.test(a)||_l.test(a)||Zs.test(a)||Wd.test(a))};if(s.length===0||s.some(r))return[];const o=new Map;for(const l of s){const a=l.text.trim();o.has(a)||o.set(a,{text:l.text.trim(),quoted:l.quoted})}return new Set(n.map(l=>l.text.trim())).size===n.length?[]:[...o.values()].sort((l,a)=>l.text.localeCompare(a.text,void 0,{sensitivity:"base"})||l.text.localeCompare(a.text))}function Xv(i,e){if(e==="")return;const t=e.toLowerCase();return i.find(n=>n.text.length>e.length&&n.text.toLowerCase().startsWith(t))}function Qv(i,e,t,n,s,r){const o=i.map(l=>l.slice());return n.forEach((l,a)=>{const h=e+a>=i.length;for(;o.length<=e+a;)o.push(r?r.map(c=>({...c})):Pd(s));l.forEach((c,u)=>{var f;h&&c.text===""&&!c.quoted&&((f=r==null?void 0:r[t+u])!=null&&f.text)||t+u<s&&(o[e+a][t+u]=c)})}),o}const Hd=i=>kl.test(i)||_l.test(i);function Zv(i,e){const t={filled:0,numbers:0,dates:0};for(const n of i){const s=n[e];if(!s||s.quoted||s.text.trim()==="")continue;const r=s.text.trim();t.filled++,Hd(r)&&t.numbers++,Zs.test(r)&&t.dates++}return t}function ex(i,e,t,n,s){var u;const r=(u=e[t])==null?void 0:u[n];if(!r||r.quoted||r.text.trim()==="")return;const o=r.text.trim(),l=i.filled-1;if(l<2)return;const a=Hd(o),h=Zs.test(o);return i.numbers-(a?1:0)===l&&!a||i.dates-(h?1:0)===l&&!h?`This makes \`${s}\` a text column, so it can't be added up or compared as a number or date.`:void 0}function dl(i,e,t,n){const s=i.slice(e+1,t+1);let r=0;for(;r<s.length&&r<n.length&&s[r]===n[r];)r++;let o=0;for(;o<s.length-r&&o<n.length-r&&s[s.length-1-o]===n[n.length-1-o];)o++;const l=s.length-r-o,a=n.slice(r,n.length-o);if(l===0&&a.length===0)return;const h=e+1+r,c=h+l,u=[];let f=0;for(const m of i)u.push(f),f+=m.length+1;const d=f-1,p=m=>u[m]??d+1;return l>0&&a.length>0?{from:p(h),to:p(c-1)+i[c-1].length,insert:a.join(`
`)}:l>0?c<i.length?{from:p(h),to:p(c),insert:""}:{from:p(h)-1,to:d,insert:""}:h<i.length?{from:p(h),to:p(h),insert:a.join(`
`)+`
`}:{from:d,to:d,insert:`
`+a.join(`
`)}}function tx(i,e,t){const{row:n,col:s}=e,r=i.ctrlKey||i.metaKey,o=t.selectionStart===t.selectionEnd,l=t.skipFirst&&t.cols>1?1:0;if(r&&!i.altKey){const a=i.key.toLowerCase();return a==="z"?{type:i.shiftKey?"redo":"undo"}:a==="y"?{type:"redo"}:(a==="backspace"||a==="delete")&&n<t.rows?{type:"delete-row"}:void 0}if(!i.altKey)switch(i.key){case"ArrowUp":return i.shiftKey||n===0?void 0:{type:"move",to:{row:n-1,col:s}};case"ArrowDown":return i.shiftKey||n>=t.rows?void 0:{type:"move",to:{row:n+1,col:s}};case"ArrowLeft":return i.shiftKey||!o||t.selectionStart!==0||s===0?void 0:{type:"move",to:{row:n,col:s-1}};case"ArrowRight":return i.shiftKey||!o||t.selectionEnd!==t.length||s>=t.cols-1?void 0:{type:"move",to:{row:n,col:s+1}};case"Enter":return{type:"move",to:{row:Math.min(n+1,t.rows),col:Math.min(t.tabStart??s,t.cols-1)}};case"Tab":return i.shiftKey?s>l?{type:"move",to:{row:n,col:s-1}}:n>0?{type:"move",to:{row:n-1,col:t.cols-1}}:void 0:s<t.cols-1?{type:"move",to:{row:n,col:Math.max(s+1,l)}}:n<t.rows?{type:"move",to:{row:n+1,col:l}}:void 0;case"Escape":return{type:"revert"};default:return}}class nx{constructor(e){K(this,"el",document.createElement("div"));K(this,"title",document.createElement("div"));K(this,"desc",document.createElement("div"));K(this,"head",document.createElement("thead"));K(this,"body",document.createElement("tbody"));K(this,"note",document.createElement("div"));K(this,"rows",[]);K(this,"columns",[]);K(this,"columnsKey","");K(this,"computed",[]);K(this,"notes",[]);K(this,"lockedDrawn",!1);K(this,"problem");K(this,"dropped",0);K(this,"model");K(this,"typing",null);K(this,"startValue","");K(this,"pointer",!1);K(this,"tabStart",null);K(this,"selected",new Set);K(this,"anchor",0);K(this,"focusAfter",null);K(this,"pick",document.createElement("button"));K(this,"menu",document.createElement("ul"));K(this,"pickFor",null);K(this,"hover",null);K(this,"menuFor",null);K(this,"filter","");K(this,"shown",[]);K(this,"active",-1);this.handlers=e,this.el.className="tablewidget",this.title.className="tw-title goto",this.title.title="Click to show in the code",this.title.addEventListener("click",()=>e.goto()),this.desc.className="note",this.note.className="tw-note";const t=document.createElement("div");t.className="tw-scroll";const n=document.createElement("table");n.setAttribute("role","grid"),n.append(this.head,this.body),t.append(n),this.pick.type="button",this.pick.className="tw-pick",this.pick.tabIndex=-1,this.pick.hidden=!0,this.pick.textContent="▾",this.pick.title="Pick one of the values already in this column",this.pick.setAttribute("aria-label","Pick one of the values already in this column"),this.pick.setAttribute("aria-haspopup","listbox"),this.menu.className="tw-menu",this.menu.setAttribute("role","listbox"),this.menu.hidden=!0,this.el.append(this.title,this.desc,t,this.note,this.pick,this.menu),this.pick.addEventListener("mousedown",s=>s.preventDefault()),this.menu.addEventListener("mousedown",s=>s.preventDefault()),this.pick.addEventListener("click",()=>{const s=this.pickFor;if(s){if(this.menuFor===s)return this.closeMenu();s.focus(),this.openMenu(s)}}),this.menu.addEventListener("click",s=>{const r=s.target instanceof Element?s.target.closest("li"):null,o=r?this.shown[Number(r.dataset.index)]:void 0;o&&this.choose(o)}),document.addEventListener("pointerdown",s=>{this.menuFor&&s.target instanceof Node&&!this.menu.contains(s.target)&&!this.pick.contains(s.target)&&this.closeMenu()}),t.addEventListener("scroll",()=>{this.closeMenu(),this.syncPick()}),this.body.addEventListener("mouseover",s=>{s.target instanceof HTMLInputElement&&(this.hover=s.target,this.syncPick())}),this.head.addEventListener("click",s=>this.onHeaderClick(s)),this.head.addEventListener("keydown",s=>this.onHeaderKey(s)),this.head.addEventListener("focusout",s=>{s.relatedTarget instanceof Node&&this.head.contains(s.relatedTarget)||this.selectColumns([])}),this.body.addEventListener("focusin",()=>this.selectColumns([])),this.body.addEventListener("input",s=>{const r=!(s instanceof InputEvent)||s.inputType.startsWith("insert")&&!s.isComposing;s.target instanceof HTMLInputElement&&this.onInput(s.target,r)}),this.body.addEventListener("keydown",s=>{s.target instanceof HTMLInputElement&&this.onKeydown(s,s.target)}),this.body.addEventListener("paste",s=>{s.target instanceof HTMLInputElement&&this.onPaste(s,s.target)}),this.body.addEventListener("focusin",s=>{s.target instanceof HTMLInputElement&&(this.startValue=s.target.value,this.pointer||s.target.select(),this.handlers.link(!0),this.menuFor&&this.menuFor!==s.target&&this.closeMenu(),this.syncPick())}),this.body.addEventListener("focusout",s=>{s.target instanceof HTMLInputElement&&(this.commitEmptyRow(s.target),this.closeMenu(),!(s.relatedTarget instanceof Node&&this.el.contains(s.relatedTarget))&&(this.typing=null,this.tabStart=null,this.handlers.left()))}),this.body.addEventListener("pointerdown",()=>{this.pointer=!0,this.tabStart=null}),document.addEventListener("pointerup",()=>this.pointer=!1),this.body.addEventListener("click",s=>{const r=s.target instanceof Element?s.target.closest(".tw-dup"):null;if(r){const a=Number(r.dataset.row);this.typing=null,this.write(Yv(this.rows,a),!1),this.focusCell({row:a+1,col:0});return}const o=s.target instanceof Element?s.target.closest(".tw-del"):null;if(!o)return;const l=Number(o.dataset.row);this.typing=null,!this.keepsLastRow()&&(this.write(to(this.rows,l),!1),this.focusCell({row:Math.min(l,this.rows.length-1),col:0}))}),this.el.addEventListener("mouseenter",()=>this.handlers.link(!0)),this.el.addEventListener("mouseleave",()=>{this.handlers.link(!1),this.hover=null,this.syncPick()})}hasFocus(){return this.el.contains(document.activeElement)}update(e){var f,d;const t=document.activeElement,n=t instanceof HTMLInputElement&&this.hasFocus()?this.posOf(t):void 0;this.model=e,this.rows=e.rows,this.columns=e.columns,this.computed=e.computed??[],this.dropped=e.dropped,this.problem=e.problem,this.title.textContent=e.label,this.desc.textContent=e.note??"",this.el.setAttribute("aria-label",e.label);const s=e.columns.join("\0")+""+this.computed.map(p=>p.name).join("\0");s!==this.columnsKey&&(this.columnsKey=s,this.head.replaceChildren(...(()=>{const p=document.createElement("tr");for(const m of e.columns){const g=document.createElement("th");g.scope="col",g.textContent=le(m),g.title=e.columns.length>1?`${m} (click to select the column)`:m,g.dataset.col=String(p.children.length),g.tabIndex=-1,g.classList.add("tw-col"),p.append(g)}for(const m of this.computed){const g=document.createElement("th");g.scope="col",g.className="tw-calc",g.textContent=le(m.name),g.title=`${m.name}: computed by the code`,p.append(g)}return p.append(document.createElement("th")),[p]})()),this.body.replaceChildren(),this.selected=new Set);const r=e.rows.length+1;let o=this.body.rows.length;for(;o>r;)this.body.deleteRow(-1),o--;for(;o<r;)this.addRow(o++);const l=Array.from(this.body.rows),a=!!e.keepLastRow&&e.rows.length<=1;if(a||this.lockedDrawn)for(const p of Array.from(this.body.querySelectorAll(".tw-del")))a?p.setAttribute("aria-disabled","true"):p.removeAttribute("aria-disabled"),p.title=a?e.keepLastRow:"Delete this row (Ctrl+Backspace)";this.lockedDrawn=a;const h=e.columns.length<2?void 0:ss(this.rows),c=e.columns.map((p,m)=>Zv(e.rows,m)),u=e.columns.map((p,m)=>Math.min(30,Math.max(6,p.length,...e.rows.map(g=>g[m].text.length))+1));this.el.classList.toggle("sticky-first",e.sticky===!0);for(let p=0;p<r;p++){const m=p===e.rows.length,g=l[p],b=Array.from(g.cells);g.classList.toggle("ghost",m);const x=m?null:((f=e.rowColors)==null?void 0:f[p])??null;g.classList.toggle("divide",!m&&(((d=e.dividers)==null?void 0:d.includes(p))??!1)),g.classList.toggle("row-good",x==="good"),g.classList.toggle("row-warn",x==="warn"),g.classList.toggle("row-bad",x==="bad"),this.computed.forEach((y,v)=>{const w=b[e.columns.length+v];if(!w)return;const S=m?"":y.cells[p]??"";w.textContent=S,w.classList.toggle("err",S.startsWith("⚠"))}),[...e.columns,...this.computed.map(y=>y.name)].forEach((y,v)=>{var S,k,R,I,H;const w=m?null:((k=(S=e.cellColors)==null?void 0:S[y])==null?void 0:k[p])??null;(R=b[v])==null||R.classList.toggle("cell-good",w==="good"),(I=b[v])==null||I.classList.toggle("cell-warn",w==="warn"),(H=b[v])==null||H.classList.toggle("cell-bad",w==="bad")}),e.columns.forEach((y,v)=>{var H,N,D,B;const w=b[v].querySelector("input"),S=m?"":e.rows[p][v].text;w.value!==S&&!(w===this.typing&&document.activeElement===w)&&(w.value=S),w.size=u[v],w.placeholder=m?((N=(H=e.defaults)==null?void 0:H.find(W=>W.column===y))==null?void 0:N.text)??(v===0?h??"new row":""):"",w.setAttribute("aria-label",`${y}, ${m?"new row":`row ${p+1}`}`);const k=(D=e.optionColumns)==null?void 0:D.find(W=>W.column.toLowerCase()===y.toLowerCase()),R=!m&&((B=k==null?void 0:k.outside)!=null&&B.includes(p))?`${e.rows[p][v].text} is not in ${k.source}`:void 0,I=m?void 0:R??ex(c[v],e.rows,p,v,y);w.classList.toggle("invalid",I!==void 0),w.title=I??"",w.setAttribute("aria-invalid",I===void 0?"false":"true")})}if(this.paintSelection(),this.renderNote(),this.focusAfter!==null){const p=this.focusAfter;this.focusAfter=null,this.focusCell({row:0,col:p})}n&&!this.hasFocus()&&this.focusCell(n),this.hover&&!this.body.contains(this.hover)&&(this.hover=null),this.menuFor&&!this.body.contains(this.menuFor)?this.closeMenu():this.menuFor&&this.renderMenu(),this.syncPick()}selectColumns(e){const t=new Set(e);t.size===this.selected.size&&[...t].every(n=>this.selected.has(n))||(this.selected=t,this.paintSelection(),this.renderNote())}paintSelection(){for(const t of Array.from(this.head.querySelectorAll("th.tw-col"))){const n=this.selected.has(Number(t.dataset.col));t.classList.toggle("sel",n),t.setAttribute("aria-selected",String(n))}this.el.classList.toggle("has-col-sel",this.selected.size>0);const e=Array.from(this.body.rows);for(const t of e)Array.from(t.cells).forEach((n,s)=>n.classList.toggle("col-sel",this.selected.has(s)&&s<this.columns.length))}onHeaderClick(e){const t=e.target instanceof Element?e.target.closest("th.tw-col"):null;if(!t)return;const n=Number(t.dataset.col),s=new Set(this.selected);if(e.shiftKey&&this.selected.size>0){s.clear();for(let r=Math.min(this.anchor,n);r<=Math.max(this.anchor,n);r++)s.add(r)}else e.ctrlKey||e.metaKey?(s.delete(n)||s.add(n),this.anchor=n):s.size===1&&s.has(n)?s.clear():(s.clear(),s.add(n),this.anchor=n);this.typing=null,this.selectColumns(s),s.size>0&&t.focus()}onHeaderKey(e){var n;if(this.selected.size===0)return;if(e.key==="Escape"){e.preventDefault(),this.selectColumns([]);return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const s=Math.max(0,Math.min(this.columns.length-1,(e.shiftKey?this.edge():this.anchor)+(e.key==="ArrowLeft"?-1:1)));e.shiftKey?this.selectColumns(Array.from({length:Math.abs(s-this.anchor)+1},(r,o)=>Math.min(s,this.anchor)+o)):(this.anchor=s,this.selectColumns([s])),(n=this.head.querySelector(`th[data-col="${s}"]`))==null||n.focus();return}if(e.key!=="Backspace"&&e.key!=="Delete")return;e.preventDefault();const t=[...this.selected].sort((s,r)=>s-r);t.length>=this.columns.length||(this.focusAfter=Math.min(t[0],this.columns.length-t.length-1),this.selected=new Set,this.typing=null,this.handlers.deleteColumns(t))}edge(){const e=[...this.selected],t=Math.min(...e),n=Math.max(...e);return this.anchor===t?n:t}addRow(e){const t=this.body.insertRow();for(let l=0;l<this.columns.length;l++){const a=document.createElement("input");a.type="text",a.className="tw-cell",a.autocomplete="off",a.spellcheck=!1,a.dataset.row=String(e),a.dataset.col=String(l),t.insertCell().append(a)}for(let l=0;l<this.computed.length;l++){const a=t.insertCell();a.className="tw-calc"}const n=t.insertCell();n.className="tw-act";const s=document.createElement("span");s.className="tw-acts";const r=document.createElement("button");r.type="button",r.className="tw-dup",r.tabIndex=-1,r.dataset.row=String(e),r.title="Duplicate this row",r.setAttribute("aria-label",`Duplicate row ${e+1}`),r.append(ix());const o=document.createElement("button");o.type="button",o.className="tw-del",o.tabIndex=-1,o.dataset.row=String(e),o.textContent="×",o.title="Delete this row (Ctrl+Backspace)",o.setAttribute("aria-label",`Delete row ${e+1}`),s.append(r,o),n.append(s)}renderNote(){const e=[];if(this.problem&&e.push(["problem",this.problem]),this.dropped>0&&e.push(["warn",`This table has ${this.dropped} ${this.dropped===1?"comment or blank line":"comments and blank lines"} in the code. Editing here removes ${this.dropped===1?"it":"them"}.`]),this.selected.size>0){const t=this.selected.size;e.push(t>=this.columns.length?["info","A table keeps at least one column. Esc to cancel."]:["info",`Delete or Backspace removes ${t===1?"this column":`these ${t} columns`}. Esc to cancel.`])}for(const t of this.notes)e.push(["info",t]);this.note.replaceChildren(...e.map(([t,n])=>{const s=document.createElement("div");return s.className=`tw-${t}`,s.textContent=n,s}))}inputAt(e,t){var n,s;return((s=(n=this.body.rows[e])==null?void 0:n.cells[t])==null?void 0:s.querySelector("input"))??null}posOf(e){return{row:Number(e.dataset.row),col:Number(e.dataset.col)}}focusCell(e){const t=Math.max(0,Math.min(e.row,this.rows.length)),n=Math.max(0,Math.min(e.col,this.columns.length-1)),s=this.inputAt(t,n);s&&(s.focus(),s.select())}keepsLastRow(){var e;return!((e=this.model)!=null&&e.keepLastRow)||this.rows.length>1?!1:(this.notes=[this.model.keepLastRow],this.renderNote(),!0)}write(e,t){if(e!==this.rows){if(e.length>Us){this.notes=[`A table can have ${Us} rows here. Edit larger tables in the code.`],this.renderNote();return}this.handlers.change(e,t)}}onInput(e,t=!0){var u;const{row:n,col:s}=this.posOf(e);if(this.typing=e,this.notes=[],this.menuFor===e&&(this.filter=e.value,this.renderMenu()),this.columns.length===1&&e.value.trim()==="")return;const r=n===this.rows.length&&e.value.trim()!=="",o=r&&s!==0&&this.columns.length>=2?ss(this.rows):void 0,l=r?eo(this.columns,(u=this.model)==null?void 0:u.defaults,o,s):void 0,a=e.value,h=e.selectionStart===a.length&&e.selectionEnd===a.length,c=t&&h&&this.menuFor!==e?Xv(this.choicesFor(e),a):void 0;c&&(e.value=c.text,e.setSelectionRange(a.length,c.text.length)),this.write(sc(this.rows,n,s,e.value,this.columns.length,c==null?void 0:c.quoted,l),!0),c&&document.activeElement===e&&e.setSelectionRange(a.length,c.text.length)}commitEmptyRow(e){const{row:t}=this.posOf(e);return this.columns.length!==1||e.value.trim()!==""||t>=this.rows.length||(this.typing=null,this.keepsLastRow())?!1:(this.write(to(this.rows,t),!1),!0)}onKeydown(e,t){var r,o;if(e.isComposing)return;if(this.menuFor===t){const l=this.shown.length;if((e.key==="ArrowDown"||e.key==="ArrowUp")&&l>0){e.preventDefault(),this.active=e.key==="ArrowDown"?(this.active+1)%l:(this.active-1+l)%l,this.markActive();return}if(e.key==="Enter"&&this.active>=0){e.preventDefault(),this.choose(this.shown[this.active]);return}if(e.key==="Escape"){e.preventDefault(),this.closeMenu();return}(e.key==="Tab"||e.key==="Enter")&&this.closeMenu()}const n=this.posOf(t),s=tx(e,n,{rows:this.rows.length,cols:this.columns.length,selectionStart:t.selectionStart??0,selectionEnd:t.selectionEnd??0,length:t.value.length,skipFirst:this.columns.length>1&&ss(this.rows)!==void 0&&!((o=(r=this.model)==null?void 0:r.defaults)!=null&&o.some(l=>l.column===this.columns[0])),...this.tabStart===null?{}:{tabStart:this.tabStart}});if(s)switch(e.preventDefault(),s.type){case"move":{e.key==="Tab"&&!e.shiftKey?this.tabStart??(this.tabStart=n.col):this.tabStart=null;let l=s.to;this.commitEmptyRow(t)&&l.row>n.row&&(l={row:l.row-1,col:l.col}),this.focusCell(l);break}case"delete-row":if(this.typing=null,this.keepsLastRow())break;this.write(to(this.rows,n.row),!1),this.focusCell(n);break;case"revert":t.value!==this.startValue&&(t.value=this.startValue,this.onInput(t)),t.select();break;case"undo":this.typing=null,this.handlers.undo();break;case"redo":this.typing=null,this.handlers.redo();break}}choicesFor(e){var s;const{row:t,col:n}=this.posOf(e);return((s=this.optionColumn(n))==null?void 0:s.values)??Jv(this.rows,n,t)}optionColumn(e){var n,s,r;const t=(n=this.columns[e])==null?void 0:n.toLowerCase();return(r=(s=this.model)==null?void 0:s.optionColumns)==null?void 0:r.find(o=>o.column.toLowerCase()===t)}syncPick(){var f;const e=document.activeElement,t=e instanceof HTMLInputElement&&this.body.contains(e)?e:null,n=this.menuFor??this.hover??t,s=n?this.choicesFor(n):[];if(!n||s.length===0){this.pick.hidden=!0,this.pickFor=null;return}const r=s.length===fl.length&&s.every((d,p)=>!d.quoted&&d.text===fl[p]),o=(f=this.optionColumn(this.posOf(n).col))==null?void 0:f.source,l=o?`Pick one of the values of ${o}`:r?"Pick true or false":"Pick one of the values already in this column";this.pick.title=l,this.pick.setAttribute("aria-label",l),this.pickFor=n,this.pick.hidden=!1;const a=this.el.getBoundingClientRect(),h=n.getBoundingClientRect(),c=(this.body.closest(".tw-scroll")??this.el).getBoundingClientRect(),u=Math.min(h.right,c.right);this.pick.style.left=`${u-a.left-22}px`,this.pick.style.top=`${h.top-a.top+2}px`,this.pick.style.height=`${h.height-4}px`}openMenu(e){this.menuFor=e,this.filter="",this.renderMenu()}closeMenu(){this.menuFor=null,this.active=-1,this.shown=[],this.menu.hidden=!0}renderMenu(){const e=this.menuFor;if(!e)return;const t=this.filter.trim().toLowerCase();if(this.shown=this.choicesFor(e).filter(o=>o.text.toLowerCase().includes(t)),this.active=-1,this.shown.length===0){this.menu.hidden=!0;return}const n=e.value.trim();this.menu.replaceChildren(...this.shown.map((o,l)=>{const a=document.createElement("li");return a.setAttribute("role","option"),a.dataset.index=String(l),a.textContent=o.text,a.setAttribute("aria-selected",String(o.text===n)),a}));const s=this.el.getBoundingClientRect(),r=e.getBoundingClientRect();this.menu.style.left=`${r.left-s.left}px`,this.menu.style.top=`${r.bottom-s.top}px`,this.menu.style.minWidth=`${r.width}px`,this.menu.hidden=!1}markActive(){var e,t;Array.from(this.menu.children).forEach((n,s)=>n.classList.toggle("active",s===this.active)),(t=(e=this.menu.children[this.active])==null?void 0:e.scrollIntoView)==null||t.call(e,{block:"nearest"})}choose(e){var l;const t=this.menuFor;if(!t)return;const{row:n,col:s}=this.posOf(t);this.closeMenu(),this.typing=null,this.notes=[];const r=this.columns.length>=2&&s!==0?ss(this.rows):void 0,o=n===this.rows.length?eo(this.columns,(l=this.model)==null?void 0:l.defaults,r,s):void 0;this.write(sc(this.rows,n,s,e.text,this.columns.length,e.quoted,o),!1),this.focusCell({row:n,col:s})}onPaste(e,t){var h,c;const n=((h=e.clipboardData)==null?void 0:h.getData("text/plain"))??"",{row:s,col:r}=this.posOf(t);if(/[\t\n]/.test(n.trim())){const u=Op(n,this.columns);if(!u)return;e.preventDefault(),this.typing=null,this.notes=u.notes,this.write(Qv(this.rows,s,r,u.rows,this.columns.length,eo(this.columns,(c=this.model)==null?void 0:c.defaults,void 0,-1)),!1),this.renderNote();return}const o=Sc(n);if(o===void 0)return;e.preventDefault();const l=t.selectionStart??t.value.length,a=t.selectionEnd??l;t.setRangeText(o,l,a,"end"),this.onInput(t)}}function ix(){const i="http://www.w3.org/2000/svg",e=document.createElementNS(i,"svg");e.setAttribute("viewBox","0 0 12 12"),e.setAttribute("width","12"),e.setAttribute("height","12"),e.setAttribute("aria-hidden","true");for(const[t,n]of[[4,4],[1,1]]){const s=document.createElementNS(i,"rect");s.setAttribute("x",String(t)),s.setAttribute("y",String(n)),s.setAttribute("width","7"),s.setAttribute("height","7"),s.setAttribute("fill","var(--panel)"),s.setAttribute("stroke","currentColor"),e.append(s)}return e}const Fd=["code-results","inputs-results","output"];function yr(i){return i==="split"||i==="code"?"code-results":i==="calculator"||i==="results"?"inputs-results":Fd.find(e=>e===i)??"code-results"}function sx(i){const e=/^#view=([a-z-]+)(?:&sheet=.*)?$/.exec(i);return e?Fd.find(t=>t===e[1])??null:null}const aa=(i,e)=>`#view=${i}${e===void 0?"":`&sheet=${encodeURIComponent(e)}`}`,Vd="  ",rx=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head);if(t.head!==n.to||!(Rp(n.text)||Cc(n.text)&&!Ke(ge(i),n.number-1)||ox(i,n.text,n.number)))return!1;const o=`
`+/^\s*/.exec(n.text)[0]+Vd;return e(i.update({changes:{from:t.head,insert:o},selection:{anchor:t.head+o.length},scrollIntoView:!0,userEvent:"input"})),!0};function ox(i,e,t){var s;return!/^[\p{L}_][\p{L}\p{N}_]*\s*=/u.test(e)||new RegExp("(^|\\s)@\\p{L}","u").test(wt(e))?!1:(((s=i.field(oe,!1))==null?void 0:s.latest.lines)??[]).some(r=>r.line===t&&r.kind==="value"&&r.valueType==="table")}const lx=({state:i,dispatch:e})=>{var c;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from),r=n.text.slice(t.head-n.from);if(!/^[\p{L}_][\p{L}\p{N}_]*\s*=\s*\S/u.exec(s.trimEnd())||/=\s*table\b/i.test(s)||s.includes("#")||(((c=s.match(/"/g))==null?void 0:c.length)??0)%2===1||!Qt(r)||Cc(s)||Ke(ge(i),n.number-1))return!1;const l=t.head-(s.length-s.trimEnd().length),a=t.head+(r.length-r.trimStart().length),h=`
`+Vd;return e(i.update({changes:{from:l,to:a,insert:h},selection:{anchor:l+h.length},scrollIntoView:!0,userEvent:"input"})),!0},wt=i=>i.replace(/"[^"]*"/g,e=>" ".repeat(e.length)).replace(/#.*$/,""),ax=({state:i,dispatch:e})=>{var d;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from),r=n.text.slice(t.head-n.from);if(!/,\s*$/.test(wt(s))||wt(s)!==wt(n.text).slice(0,s.length)||s.includes("#")||(((d=s.match(/"/g))==null?void 0:d.length)??0)%2===1)return!1;const o=ge(i);if(Ke(o,n.number-1))return!1;let l=n.number-1,a=null;for(;l>=0&&(a=/^\s*with\s+/i.exec(o[l]),!(a&&Qt(o[l])||l===0));){if(!/,\s*$/.test(wt(o[l-1])))return!1;l--}if(!a||!Qt(o[l]))return!1;const h=`
`+" ".repeat(a[0].length),c=wt(r).trim()!=="",u=c?t.head-(s.length-s.trimEnd().length):n.to,f=c?t.head+(r.length-r.trimStart().length):n.to;return e(i.update({changes:{from:u,to:f,insert:h},selection:{anchor:u+h.length},scrollIntoView:!0,userEvent:"input"})),!0},hx=({state:i,dispatch:e})=>{var d;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=ge(i),r=n.number-1;if(r===0||Qt(n.text)||!/,\s*$/.test(wt(s[r-1]))||Ke(s,r))return!1;const o=n.text.slice(0,t.head-n.from),l=n.text.slice(t.head-n.from);if(o.includes("#")||(((d=o.match(/"/g))==null?void 0:d.length)??0)%2===1||/,\s*$/.test(wt(o)))return!1;let a=r-1;for(;a>0&&!(Qt(s[a])&&/^\s*with\s/i.test(s[a]));){if(!/,\s*$/.test(wt(s[a-1])))return!1;a--}if(!/^\s*with\s/i.test(s[a])||!Qt(s[a]))return!1;const h=/^\s*/.exec(s[a])[0],c=t.head-(o.length-o.trimEnd().length),u=t.head+(l.length-l.trimStart().length),f=`
`+h;return e(i.update({changes:{from:c,to:u,insert:f},selection:{anchor:c+f.length},scrollIntoView:!0,userEvent:"input"})),!0},cx=new Set("-._!$'()*,;:@/?=");function ux(i){let e="";for(const t of i)t===`
`?e+="~":t===" "?e+="+":t==="~"?e+="%7E":/[A-Za-z0-9]/.test(t)||cx.has(t)?e+=t:e+=encodeURIComponent(t);return e}function fx(i){return decodeURIComponent(i.replace(/\+/g," ").replace(/~/g,`
`))}function dx(i){let e="";for(const t of i)e+=String.fromCharCode(t);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function px(i){const e=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(e,t=>t.charCodeAt(0))}async function $d(i,e){const t=e.writable.getWriter();return t.write(i).catch(()=>{}),t.close().catch(()=>{}),new Uint8Array(await new Response(e.readable).arrayBuffer())}async function mx(i){const e=`d=${ux(i)}`;if(typeof CompressionStream>"u")return e;try{const t=await $d(new TextEncoder().encode(i),new CompressionStream("deflate-raw")),n=`z=${dx(t)}`;return n.length<e.length?n:e}catch{return e}}async function gx(i){const e=i.replace(/^\?/,"");try{if(e.startsWith("d="))return fx(e.slice(2));if(e.startsWith("z=")){const t=await $d(px(e.slice(2)),new DecompressionStream("deflate-raw"));return new TextDecoder().decode(t)}}catch{}return null}const pl=8e3;function bx(i,e){if(i.selection.ranges.length>1)return;const t=e.split(/\r\n?|\n/),n=t.filter(c=>c.trim()!=="").map(c=>/^[ \t]*/.exec(c)[0]);if(n.length<2)return;const s=n.reduce((c,u)=>{let f=0;for(;f<c.length&&c[f]===u[f];)f++;return c.slice(0,f)});if(s==="")return;const{from:r}=i.selection.main,o=i.doc.lineAt(r),l=o.text.slice(0,r-o.from),a=l.trim()===""?l:"",h=t.map((c,u)=>c.trim()===""?"":(u===0?"":a)+c.slice(s.length)).join(`
`);return{...i.replaceSelection(h),scrollIntoView:!0,userEvent:"input.paste"}}const wx=/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*$/u;function yx(i,e){if(i.selection.ranges.length>1)return;const t=i.selection.main,n=i.doc.lineAt(t.from);if(wx.test(n.text.slice(0,t.from-n.from))){const u=Sc(e);return u===void 0?void 0:{changes:{from:t.from,to:t.to,insert:u},selection:{anchor:t.from+u.length},scrollIntoView:!0,userEvent:"input.paste"}}const s=i.doc.lineAt(t.to),r=s.text.slice(t.to-s.from),o=t.empty?ge(i):(i.doc.sliceString(0,t.from)+i.doc.sliceString(t.to)).split(`
`),l=Bp(o,n.number-1,e);if(!l)return;const a=l.lines.join(`
`),h=l.replace?n.from:t.from,c=l.replace?a:`${r}
${a}`;return{changes:{from:h,to:s.to,insert:c},selection:{anchor:h+c.length},scrollIntoView:!0,userEvent:"input.paste"}}function oc(i){const e=[];let t=/^\s*/.exec(i)[0].length,n=i.length;for(const s of i.matchAll(/"[^"]*"?|[,#]/g)){if(s[0]==="#"){n=s.index;break}s[0]===","&&(e.push({from:t,to:s.index}),t=s.index+1)}return e.push({from:t,to:n}),e}function vx(i,{from:e,to:t}){const n=i.slice(e,t).trimEnd();return n===""?t:e+n.length}const qd=i=>({state:e,dispatch:t})=>{const n=e.selection.main;if(!n.empty||e.selection.ranges.length>1)return!1;const s=e.doc.lineAt(n.head),r=ge(e),o=d=>d>=1&&d<=e.doc.lines&&!/^\s*(#|$)/.test(r[d-1])&&Ke(r,d-1);if(!o(s.number))return!1;const l=oc(s.text),a=n.head-s.from;let h=l.filter(d=>d.from<=a).length-1;if(h<0&&i<0)return!1;h+=i;let c=s,u=l;if(h<0||h>=u.length){let d=s.number+i;for(;d>=1&&d<=e.doc.lines&&/^\s*(#|$)/.test(r[d-1]);)d+=i;if(!o(d))return!0;c=e.doc.line(d),u=oc(c.text),h=i>0?0:u.length-1}const f=u[h];if(f.from===f.to&&c.text[f.from-1]===","){const d=c.from+f.to,p=e.update({changes:{from:d,insert:" "},selection:{anchor:d+1},userEvent:"input"});return t(p),t(p.state.update({selection:{anchor:p.state.doc.line(c.number).to},scrollIntoView:!0})),!0}return t(e.update({selection:{anchor:c.from+vx(c.text,f)},scrollIntoView:!0,userEvent:"select"})),!0},xx=qd(1),kx=qd(-1),_x=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head);return n.length===0||n.text.trim()!==""?!1:(e(i.update({changes:{from:n.from,to:n.to,insert:`
`},selection:{anchor:n.from+1},scrollIntoView:!0,userEvent:"input"})),!0)},zd=P.define(),Kd=Z.define({create:()=>null,update(i,e){if(e.effects.some(t=>t.is(zd))){const{from:t,text:n}=e.state.doc.lineAt(e.state.selection.main.head);return{from:t,text:n}}return e.docChanged?null:i}});function Sx(i,e){let t=/^\s*/.exec(i)[0].length,n=0;for(const s of i.matchAll(/"[^"]*"|,/g)){if(n===e)break;if(s[0]===",")for(n++,t=s.index+1;i[t]===" ";)t++}return t}const lc=i=>({state:e,dispatch:t})=>{var h;const n=e.selection.main;if(!i&&!n.empty||e.selection.ranges.length>1)return!1;const s=e.doc.lineAt(n.head),r=i?s.to:n.head,o=e.field(Kd,!1);if(o&&o.from===s.from&&o.text===s.text)return t(e.update({changes:{from:s.from,to:s.to,insert:`
`},selection:{anchor:s.from+1},scrollIntoView:!0,userEvent:"input"})),!0;if(/^\s*(#|$)/.test(s.text)||s.text.slice(r-s.from).trim()!=="")return!1;const l=ge(e),a=s.number-1;if(!Ke(l,a))return!1;for(const c of e.field(oe).latest.lines){if(c.kind!=="value"||!((h=c.table)!=null&&h.defaults))continue;const u=En(l,c.line-1);if(typeof u=="string"||a<=u.header||a>u.last)continue;const{defaults:f}=c.table,d=u.columns.map(v=>{const w=f.find(S=>S.column===v);return w?_c(w):""}),p=d.indexOf(""),m=d.join(", "),g=p<0?m.length:d.slice(0,p).reduce((v,w)=>v+w.length+2,0),b=/^\s*/.exec(s.text)[0],x=`
`+b+m.slice(0,g)+m.slice(g).trimEnd(),y=e.update({changes:{from:s.to,insert:x},selection:{anchor:s.to+1+b.length+g},effects:zd.of(null),scrollIntoView:!0,userEvent:"input"});if(t(y),p>=0){const v=y.state.doc.line(s.number+1);t(y.state.update({selection:{anchor:v.from+Sx(v.text,p)}}))}return!0}return!1},no={enter:lc(!1),modEnter:lc(!0),extension:Kd},Cx=({state:i,dispatch:e})=>{var o;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=t.head-n.from;if(n.text[s-1]!==",")return!1;const r=((o=/^ +/.exec(n.text.slice(s)))==null?void 0:o[0].length)??0;return r===0||!Ke(ge(i),n.number-1)?!1:(e(i.update({selection:{anchor:t.head+r},scrollIntoView:!0})),!0)},Ax=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from);return s.trim()===""||/[,\s]$/.test(s)||s.includes("#")||!kc(ge(i),n.number-1)?!1:(e(i.update({changes:{from:t.head,insert:"_"},selection:{anchor:t.head+1},userEvent:"input.type",scrollIntoView:!0})),!0)},Mx=`# only true and false: 1 and 0 are numbers, and text is text
t = table
  flag, number, word
  true, 1, "true"
  false, 0, "false"

numbers = any(t.number)
words = all(t.word)
mixed = any(true, 1)
one = all(true)

# with no values at all there is no answer
nothing = all(t.flag where t.number > 5)
`,Ex=`# any is \`or\` over many values, all is \`and\`; a blank counts as unknown
invoices = table
  customer, amount, paid
  Acme, 100, true
  Acme, 250, false
  Bolt, 80, true
  Bolt, 40,

some_paid = any(invoices.paid)
all_paid = all(invoices.paid)
all_positive = all(invoices.amount > 0)
bolt_all = all(invoices.paid where invoices.customer = "Bolt")
several = any(false, 2 > 1)

# Bolt's other invoice has no answer: that leaves all unknown, but one true settles any
bolt_some = any(invoices.paid where invoices.customer = "Bolt")
assumed_paid = all(replace_blank(invoices.paid, true) where invoices.customer = "Bolt")

# per group, after a by
per_customer = invoices by customer
  with some  = any(paid),
       every = all(paid),
       large = any(amount > 200)

# on each row, up to it or for its group
flags = invoices
  with so_far        = all(paid running),
       customer_paid = all(paid per customer)
`,Tx=`# Statements can stand in any order: the answer may come first

total = price * quantity
price = 10
quantity = 3
uses_total = total + 1

# a column with the name of a value further down is ambiguous, as with one further up
large = orders where amount > 100

orders = table
  id, amount
  1, 50
  2, 200

amount = 7

# statements that need each other can't be calculated, and each of them shows the loop
chicken = egg + 1
egg = chicken * 2
breakfast = egg

itself = itself + 1

# only what is actually read counts: the branch not taken makes no loop
a = if(false, b, 1)
b = a + 1
`,Lx=`a = table
  name, amount
  x,    1

b = table
  name, total
  y,    2

c = table
  name, amount
  z,    none

lacking = a append b
kinds = a append c
value = 3
not_a_table = a append value
expression = a append (a where amount > 0)
ordered = a sort amount append a
`,Dx=`# \`append\`: the rows of one table after those of another, with the same columns
deals = table
  deal,   rep,  value,  split_with, split
  Norra,  Lea,  420000, ,
  Tellus, Lea,  610000, Omar,       30%
  Kvarn,  Omar, 395000, ,

own = deals with share = 100% - replace_blank(split, 0%)
  keep rep, deal, value, share

from_splits = deals where not is_blank(split_with)
  keep split_with as rep, deal, value, split as share

lines = own append from_splits

per_rep = lines by rep with credited = sum(value * share)

# the columns are matched by name, and \`append\` can be chained and written on a line of its own
reordered = own keep share, value, deal, rep
all = from_splits
  append reordered
  append from_splits
`,Ox=`# A line that is just an expression is calculated and shown: it needs no name.
3 + 4
2 ^ 10   # a comment is not part of it

price = 100
quantity = 3
price * quantity
price * (1 + 25%)   @hidden
price > 50 and quantity < 5

# name = ... is still an assignment; a comparison goes in parentheses
(price = 100)

orders = table
  dept, amount
  Sales, 1200
  Ops, 400
  Sales, 800

orders where amount > 500
sum(orders.amount)

orders by dept with total = sum(amount)

# Nothing is defined by it, so it can't be used by other lines, and its errors stay on its own line
total_orders = sum(orders.amount)
nothing_here + 1
3 +
`,Rx=`# A blank drops a row from a \`where\`. After \`<>\`, \`not\` or \`= ""\` that surprises, so the line says how many.
guests = table
  name, rsvp, gift, paid
  Eva,  yes,  10,   true
  Lina, no,   200,  false
  Karl, ,     50,
  Ola,  ,     ,     true

not_yes = guests where rsvp <> "yes"
gifts = sum(guests.gift where guests.rsvp <> "yes")
unpaid = count(guests where not paid)
empty = guests where rsvp = ""
tally = guests by paid with other = count(rsvp where rsvp <> "yes")

said_yes = guests where rsvp = "yes"
told = guests where replace_blank(rsvp, "no") <> "yes"
later = gifts * 2
`,Bx=`expenses = table
  date, descr, amount
  2026-03-14, breakfast, 210
  2026-03-16, dinner, 440

# only the \`with\` right after a \`by\` totals the groups: after another step it works one row at a time
late = expenses by descr
  where descr <> "none"
  with total = sum(amount)

# an error in the with of a by shows on the statement
bad = expenses by descr
  with total = sum(nope)
  where total > 1

# a with after a by with another step in between, and a total over the groups, is a line of its own
share = expenses by descr
  with total = sum(amount)
  with share = total / sum(total)
`,Ix=`# Any step may follow the \`with\` of a \`by\`: complete, where, keep, drop, or sort and limit.
# Here \`complete\` fills the days that have no spending.
expenses = table
  date, descr, amount
  2026-03-14, breakfast, 210
  2026-03-16, dinner, 440
  2026-03-16, dinner, 60
  2026-03-18, dinner, 440
  2026-03-22, zoo ticket, 210
  2026-03-23, zoo ticket, 400

fig = expenses by date across descr
  with sum(amount)
  complete

rows = count(fig)

# a where after the with keeps the groups that pass, like HAVING in SQL
big = expenses by descr
  with total = sum(amount)
  where total > 400

slim = expenses by descr
  with total = sum(amount), n = count(amount)
  keep descr, total

top = expenses by descr
  with total = sum(amount)
  sort total desc
  limit 2

# a with after the first one works on the finished table, one row at a time
shares = expenses by descr
  with total = sum(amount)
  with share = total / 1500
`,Nx=`a = 10
b = a * (
c = a + 5
d = b + 1
`,Px=`# \`across\` turns one key into columns: one row per person, one column per category.
# A combination that never occurs is a blank cell, which a chart draws as a gap.
utgifter = table
  person, category, belopp
  Anna, childcare, 1500
  Anna, electricity, 900
  Anna, rent, 25000
  Erik, childcare, 1000
  Erik, electricity, 950
  Erik, groceries, 7250.5
  Erik, rent, 6000
  Erik, rent, 500

spend = utgifter by person across category
  with sum(belopp)  @chart bar

# several lines have no single cell value
two = utgifter by person across category
  with sum(belopp),
       count()

# \`otherwise\` fills a combination that never occurs, instead of leaving it blank
filled = utgifter by person across category
  with sum(belopp) otherwise 0

# any single value will do, here text
words = utgifter by person across category
  with sum(belopp) otherwise "none"

# one value, not a table
bad = utgifter by person across category
  with sum(belopp) otherwise utgifter

# the cell has no name: the columns are named by the values of the key
named = utgifter by person across category
  with total = sum(belopp)

# \`otherwise\` follows the value of the cell
early = utgifter by person across category otherwise 0
  with sum(belopp)
`,Wx=`expenses = table
  month, dept, amount, kind
  jan, Sales, 100, food
  jan, Ops, 50, food
  feb, Sales, 300, travel
  feb, Sales, 20, food
  feb, Ops, 70, travel
  feb, Hr, , food

budget = table
  dept, limit
  Sales, 500
  Ops, 100

per_dept = expenses by dept
  with total = sum(amount),
       n     = count(amount),
       food  = sum(amount where kind = "food"),
       rows  = count(),
       limit = lookup budget.limit where budget.dept = expenses.dept,
       left  = limit - total

hr = lookup per_dept where dept = "Hr"
hr_left = hr.left
sales_left = lookup per_dept.left where dept = "Sales"
totals = sum(per_dept.total)
worst = min(per_dept.left)
`,Hx=`sales = table
  region, product, units
  North, a, 1
  North, b, 2
  South, a, 4
  , a, 8
  North, a, 16

by_region = sales by region
  with total = sum(units)

by_both = sales by region, product
  with total = sum(units)

by_band = sales by size = if(units > 3, "big", "small")
  with rows = count()

just_keys = sales by product

bad = sales by region with units

big = sales by region
  with x = units
`,Fx=`# A chart draws the first column on the x axis and every other column of numbers as a series.
# keep and drop decide which columns of a wide table go into it.
results = table
  period, sales, costs, headcount, note
  Q1,     120,   90,    12,        "launch"
  Q2,     150,   100,   14,        ""
  Q3,     140,   110,   15,        "summer"
  Q4,     190,   120,   15,        "campaign"

# Everything on one axis: headcount is on a different scale and drowns the money columns.
crowded = results  @chart bar

# keep: just the columns to compare (the text column is left out of a chart anyway)
money = results keep period, sales, costs  @chart bar

# drop: everything but headcount, same result without naming the others
money_too = results drop headcount, note  @chart line

# keep also orders and renames: the first column kept is the x axis, and its name is the axis label
staff = results keep period as quarter, headcount as people  @chart line

# with a column worked out first, then only the result charted
margin = results with profit = sales - costs keep period, profit  @chart bar

# in a chain: filter, pick the columns, then order and cut the rows (sort and limit come last)
best = results where sales > 130 keep period, sales sort sales desc limit 2  @chart bar

# keeping only text leaves nothing to draw
words = results keep period, note  @chart bar
`,Vx=`t = table
  d, n
  2026-10-01, 1
  2026-10-01, 2
  2026-10-03, 3

twice = t complete

text = table
  d, n
  a, 1
  b, 2

on_text = text complete

blank = table
  d, n
  1, 1
  , 2

on_blank = blank complete

decimals = table
  d, n
  1, 1
  2.5, 2

on_decimals = decimals complete

huge = table
  d, n
  1, 1
  20000, 2

on_huge = huge complete
number = 5
on_number = number complete
after_sort = t sort d complete

# only the first column is the index: here it is text, so a date in the second column does not help
second = table
  label, d
  a, 2026-10-01
  b, 2026-10-03

on_second = second complete
extra = t complete d
`,$x=`# complete: a row for every step of the first column (the index), so a chart's x axis is even
sales = table
  date, total, note
  2026-10-03, 2300, big
  2026-10-01, 12500, start
  2026-10-06, 900, late

# days between the smallest and the largest date (the first column), in order; new rows are blank in the other columns
daily = sales complete
days = count(daily)

# months step by month, whole numbers by one
by_day = table
  day, n
  2026-01-15, 4
  2026-04-02, 9

months = by_day with month = month_start(day) keep month, n complete

years = table
  year, n
  2020, 5
  2023, 1

filled = years complete

# it is a chain step: after where/with/by, before sort/limit
chain = sales where total > 1000 complete sort date desc limit 2

# complete is an ordinary name anywhere else
complete = 5
more = complete + 1
`,qx=`a = table
  x, y
  1, 2

b = table
  y
  3

big = n 1..200

big2 = m 1..200

clash = a cross b

too_many = big cross big2

number = a cross total

total = 5

missing = a cross

late = a sort x cross b

m = table
  month
  1

p = table
  salary, __color
  100, "good"

left = m cross p with a = m.month

right = m cross p with a = p.salary

filtered = m cross p where p.salary > 1

q = table
  other, __color
  1, "bad"

tinted = p cross q

self = p cross p
`,zx=`# any order: \`people\` is defined further down
paid = months cross people

months = n 0..1
  with month = month_start(add_months(2027-01-01, n))
  keep month

people = table
  name,   pay
  "Anna", 100
  "Bo",   200

wide = paid by month across name with sum(pay)

total = sum(paid.pay)

none = months cross nobody

nobody = people where pay > 1000 keep name as other

cross = 2

cross_sum = cross + 1
`,Kx=`today = 2026-03-06
pinned = from_currency(1, "USD", today)
no_rate = from_currency(1, "USD", 2026-03-09)
reads_it = no_rate * 2
undated = from_currency(1, "USD")
not_code = from_currency(1, "kr", 2026-03-06)
percent_amount = from_currency(5%, "USD", 2026-03-06)
twice = from_currency(1, "EUR", 2026-03-06)
bad_rate = from_currency(1, "NOK", 2026-03-06)
own = from_currency(5, "sek", 2030-01-01)
rates = 4.5%

rates in SEK from ecb
  date,       currency, rate, published
  2026-03-06, USD,      10.5,
  2026-03-06, EUR,      11,   2026-03-06
  2026-03-06, EUR,      11,   2026-03-06
  2026-03-06, NOK,      0,    2026-03-06
  2026-03-06, SEK,      1,    2026-03-06

rates in EUR
`,Ux=`# Amounts in other currencies, in the document's own

expenses = table
  item,      amount, currency, date
  Coffee,    10,     USD,      2026-03-06
  Breakfast, 120,    SEK,      2026-03-07
  Hotel,     100,    eur,      2026-03-07

in_sek = expenses with sek = from_currency(amount, currency, date)
total = sum(from_currency(expenses.amount, expenses.currency, expenses.date))
laptop = from_currency(1200, "USD", 2026-03-06)

rates in SEK from ecb
  date,       currency, rate,    published
  2026-03-06, USD,      10.5,    2026-03-06
  2026-03-07, EUR,      11.25,   2026-03-06

verify(total = 1350)
`,jx=`start = 2024-01-31
end = 2024-03-15

# dates move in whole days
days_between = end - start
later = start + 30
earlier = start - 31
is_before = start < end
is_equal = start = 2024-01-31

# parts of a date
year_part = year_of(start)
month_part = month_of(start)
day_part = day_of(start)
weekday_part = weekday_of(start)

# months: the day stays, or is clamped to the end of a shorter month
next_month = add_months(start, 1)
next_year = add_months(start, 12)
leap_day = 2024-02-29
leap_day_plus_year = add_months(leap_day, 12)
first_of_month = month_start(end)

earliest = min(start, end)
latest = max(start, end)

# spaces around the minus mean subtraction, not a date
with_spaces = 2024 - 01 - 01
`,Gx=`invalid_date = 2023-02-29
month_13 = 2024-13-01
sum_of_dates = 2024-01-01 + 2024-01-02
times = 2024-01-01 * 2
half_day = 2024-01-01 + 0.5
vs_text = 2024-01-01 = "2024-01-01"
out_of_range = 9999-12-31 + 1
number_minus_date = 10 - 2024-01-01
wrong_type = year_of(5)
wrong_count = add_months(2024-01-01)
fractional = add_months(2024-01-01, 0.5)

rows = table
  d, v
  2024-01-01, 1
  2024-02-30, 2
  2024-03-01, 3

# only some cells look like dates, so this is a text column
mixed = table
  d
  2024-01-01
  soon

n = count(mixed.d)
`,Yx=`# Invoices and a payment schedule for what is overdue
today = 2024-03-15
payment_days = 30

invoices = table
  customer, invoice_date, amount
  Acme,     2024-01-10,   12000
  Acme,     2024-02-20,   8000
  Borg,     2024-02-05,   5000
  Borg,     2024-03-01,   7000
  Cyclo,    2024-03-12,   3000
  Cyclo,    2024-01-31,   4500

due_date = invoices with due = invoice_date + payment_days
overdue = invoices where invoice_date + payment_days < today
overdue_total = sum(overdue.amount)
overdue_count = count(overdue)
oldest = min(overdue.invoice_date)
days_since_oldest = today - oldest

per_month = invoices by month = month_start(invoice_date)
  with invoiced      = sum(amount),
       invoice_count = count()
  sort month desc

# Pay off the overdue amount in five monthly instalments
loan = overdue_total
monthly_rate = 1%
instalments = 5
first_payment = 2024-03-31

schedule = n 1..instalments
  with date          = add_months(first_payment, n - 1),
       weekday       = weekday_of(date),
       balance_start = if(row = 1, loan, prev.balance_end),
       interest      = balance_start * monthly_rate,
       repayment     = loan / instalments,
       balance_end   = balance_start - repayment,
       payment       = repayment + interest

total_paid = sum(schedule.payment)
last_payment = max(schedule.date)
weekend_payments = count(schedule where weekday > 5)
`,Jx=`half_month = 1.5 months
no_space = 30days
hours = 2 hours
month_plus_number = 1 month + 1
minus_date = 1 month - 2024-01-01
divided = 2 months / 2
fractional = 1 month * 1.5
compared = 1 month < 30 days
out_of_range = 9999-12-31 + 1 month
`,Xx=`start = 2023-01-30
grace = 30 days

# a month is a month, not 30 days: the day is clamped to the end of a shorter month
after_month = start + 1 month
back_month = start - 1 month
in_two_weeks = start + 2 weeks
leap_year = 2024-02-29 + 1 year
combined = start + 1 month + 10 days
due = 2024-03-01 + grace

# durations are values too
mixed_duration = 1 month + 10 days
double = 2 * 1 month
three_years = 3 years
negative = -1 month
one_week = 1 week

# counted from the start, not chained: 31 Jan, 29 Feb, 31 Mar
schedule = n 1..3
  with date = 2024-01-31 + (n - 1) * 1 month
`,Qx=`# A table made from another is called by its own name
prices = table
  flat, price
  a,    10
  b,    20

views = table
  flat, stars
  a,    1
  b,    2

kept = views keep flat, stars
found = kept with price = lookup prices.price where prices.flat = kept.flat
doubled = kept with double = kept.stars * 2

filtered = views where stars > 1
matched = filtered with price = lookup prices.price where prices.flat = filtered.flat

scored = views with score = stars * 10
both = scored with price = lookup prices.price where prices.flat = scored.flat
# the table it was made from is another table here, so its column can be totalled
share = scored with portion = stars / sum(views.stars)

# within one statement, the rows are still called what the chain started from
chain = views keep flat, stars with price = lookup prices.price where prices.flat = views.flat
grouped = views with n = 1 by flat with price = lookup prices.price where prices.flat = views.flat

cost = sum(found.price)

# \`views.stars\` on a line that works through \`views\` is this row's: a copy, or \`global.views\`, is searched
itself = views with same = lookup views.stars where views.flat = flat
copy = views
ranked = views with fewer = count(copy.stars where copy.stars < views.stars)
fewer = views with n = count(views.stars where views.stars < stars)
`,Zx=`t = table
  name, a, b
  "x", 1, "one"

mixed = t down k, v from a, b

missing = t down k, v from a, c

twice = t down k, v from a, a

taken = t down name, v from a

same = t down k, k from a

usage = t down k from a

late = t sort a down k, v from a
`,ek=`budgets = table
  month, rent, food, fun_money
  1, 9000, 4000, 1000
  2, 9000, 4500,

long = budgets down item, amount from rent, food, fun_money

fun = long where item = "fun money"

top = budgets
  where month = 1
  down item, amount from rent,
    food, fun_money
  sort amount desc

total = sum(long.amount)

down = 3

from = down + 1
`,tk=`# a ( that is never closed is an error on the line that opened it, and says why it stopped; what follows is unaffected.
# a forgotten ) cannot swallow the next statement: only a line that starts with ) may be in the column of the statement.

# a blank line ends an expression that is not finished
a = if(
    1 < 2, "yes",

    "no"
  )

after_a = 1

# the next line is not indented more, and does not start with )
b = (1 +
c = 4

# nothing else makes a line continue: an operator at the end does not
d = 1 +
  2

# a closing bracket less indented than the statement is not accepted either
r = 1
  y = max(
      2
)

# the document ends first
f = concat("x",
    "y"
`,nk=`# a ( that is not closed on its line goes on below it, on lines indented more, until it is closed.
# Nothing else continues a line, and a line that ended mid-expression was an error before, so no other document changes.
weight = 7

shipping = if(
    weight < 1, 20,    # small parcel
    weight < 5, 45,
    weight < 20, 90,
    150
  )

# a comment line inside, brackets inside brackets, and a ( inside quotes that does not count
label = concat(
    "weight ", weight,
    # the unit and the price
    " kg (", (shipping + 5), " kr)"
  )  @hidden  # the hint goes on the last line

next = shipping + 1

# each line of a block can go on too, and the lines after it are still the block
sales = table
  region, amount
  north, 100
  north, 250
  south, 70

per_region = sales by region
  with total = sum(
           amount
         ),
       size  = if(
            total > 200, "large",
            total > 100, "medium",
            "small"
          )

# so can the computed columns of a table; a ( in a cell is just text
orders = table
  note, qty
  Note (draft, 3
  other, 1
  with big = if(
      qty > 2,
      "yes",
      "no"
    )

big_count = count(orders.note where orders.big = "yes")

# a closing bracket may also be in the column of the statement, as in other languages
summary = concat(
    "ship ", shipping,
    " for ", weight, " kg"
)
`,ik=`exam = table
  student, grade, date,        subject
  Anna, 4,     2024-03-04, Math
  Bo,   3,     2024-03-04, Math
  Cia,  4,     2024-03-05, Physics
  Dan,  3,     2024-03-05, Math
  Eva,  5,     2024-03-06, Physics
  Fia,  ,      2024-03-06, Biology

# the blank in the last row is skipped
last_grade = last(exam.grade)
last_student = last(exam.student)
last_date = last(exam.date)
last_math = last(exam.grade where subject = "Math")

single_values = last(5, 2, 9, 1)
text = last("b", "a", "c")

per_date = exam by date
  with final = last(student)

balance = year 1..3
  with amount = if(row = 1, 100, prev + 10)

final_balance = last(balance.amount)

# first is the other end: Anna, 4
first_grade = first(exam.grade)
first_date = first(exam.date)
first_single = first(5, 2, 9, 1)

first_per_date = exam by date
  with first_student = first(student)

empty_table = table
  x, y
  1,
  2,

empty_last = last(empty_table.y)
empty_first = first(empty_table.y)
one_value = last(5)
`,sk=`# A function's name is free as a name: \`(\` says that the function is meant
flats = table
  flat, floor, part
  a,    4,     2.5
  b,    2,     7

count = count(flats)
round = 2.5
rounded = round(round)
top = max(flats.floor)
min = min(top, round)

log = flats with sum = floor + part,
  floor_of = floor(part)

first = lookup log.flat where log.floor = max(log.floor)

# written alone and not defined
oops = sqrt
`,rk=`# \`name given input = value\`: a result as it would be if the line of one input said something else
km         = 12_000
per_100km  = 6.5
fuel_price = 17.5
insurance  = 7_000

fuel   = km / 100 * per_100km * fuel_price
yearly = fuel + insurance

dear  = yearly given fuel_price = 22
extra = dear - yearly

prices = table
  litre_price
  14
  17.5
  22

effect = prices with cost = yearly given fuel_price = litre_price

# \`given\` again for another input
both = yearly given fuel_price = 22 given km = 8_000
less = prices with cost = yearly given fuel_price = litre_price given km = 8_000
twice = yearly given km = 1 given km = 2

calculated = yearly given fuel = 20_000
unrelated  = fuel given insurance = 1
more       = yearly given fuel_price = 22 - yearly

# each \`given\` can be a line of its own
later = yearly
  given fuel_price = 22
  given km = 8_000

steps = prices
  with cost = yearly
  given fuel_price = litre_price
  given km = 8_000

# a list of names can share its \`given\`s, and each column is called what it asks for
cases = table
  name,   price, distance
  today,  17.5,  12_000
  dearer, 22,    12_000
  less,   17.5,  8_000

compared = cases
  with fuel, yearly
  given fuel_price = price
  given km = distance
`,ok=`# global.name is the top-level name, when a column is called the same
vat = 25%

bills = table
  what,  amount, vat
  power, 1000,   6%
  web,   400,    25%

unclear = bills with gross = amount * (1 + vat)
clear = bills with gross = amount * (1 + global.vat), own = amount * (1 + bills.vat)

# a table can search itself: global.bills is all of it, bills.amount this row's
ranked = bills with smaller = count(global.bills.amount where global.bills.amount < bills.amount)
found = lookup global.bills.what where bills.amount = 400
pairs = global.bills cross global.bills_tags

bills_tags = table
  tag
  home

bare = global * 2
missing = global.nothing + 1
`,lk=`# A hint can also go on a line of its own, directly above the statement it describes.
# It is the same as writing it at the end of the statement's last line, and the two can be combined.
rate = 5%
deposit = 1_000

@hidden
start = 10_000

@chart line
growth = year 0..3
  with balance = if(row = 1, start, prev * (1 + rate) + deposit)

sales = table
  region, q1, q2
  North, 10, 12
  South, 7, 9

@chart bar
per_region = sales by region
  with total = sum(q1)

@hidden
@chart bar
both = sales by region
  with total = sum(q1)  @chart bar

@options 2%, 3%
picked = 5%  @hidden

# a comment may come between a hint and its statement, so a hint can be switched off for a while
@hidden
# @chart bar
commented = 5

# errors
@chart line
single = 5

@chart bar

after_blank = 1

@chart
bad_kind = 1

@chart line
twice = sales by region
  with total = sum(q1)  @chart bar
`,ak=`f = x 0..2
  with y = missing + x  @chart line

g = x 0..2
  with y = 1 / x  @chart line
`,hk=`# @chart draws a table result as a chart, besides the table itself.
# The first column is the x axis; every other visible column of numbers is a line or a set of bars.
start = 10_000
rate = 5%
deposit = 1_000

growth = year 0..3
  with balance  = if(row = 1, start, prev * (1 + rate) + deposit),
       interest = if(row = 1, 0, balance - prev.balance),
       note     = "text columns are left out",
       _tmp     = balance * 2  @chart line

sales = table  @chart bar
  region, q1, q2
  North, 10, 12
  South, 7,

per_region = sales by region
  with total = sum(q1)  @chart bar

# errors
single = 5  @chart line
by_text = sales by region  @chart bar
oops = 1   @chart pie
bare = 1   @chart
`,ck=`# @default says what a new row of a table typed in gets in a column. Only the grid in the Inputs panel uses it, when it
# makes a row; the engine just reports the cell and reads the table as it is. A blank is still a blank.
today = 2026-11-12
rate = 3%

@default flagged false
@default added today
@default fee 2%
@default note "none"
items = table
  name, flagged, added, fee, note
  chair, false, 2026-11-01, 1%, ok
  desk, true, 2026-11-02, 3%, late

@default added today + 30
@default flagged not false
due = table
  name, flagged, added
  chair, false, 2026-11-01

# A default can go on from the table's own rows: \`row\` is the number of the row about to be made, \`prev\` the value of the
# column in the row above it (a blank when the table is empty, so the first row is typed by hand), and \`next\` stands for
# \`if(row = 1, 1, prev + 1)\`. A default that gives a blank, or can't be worked out from the rows as they are, is no default yet.

@default id next
empty_count = table
  id, name

@default id next
gap_count = table
  id, name
  1, a
  2, b
  4, c

@default id prev + 10
step = table
  id, name

@default id prev + 10
step_two = table
  id, name
  10, a
  20, b

@default due prev + 1 month
months = table
  due, what
  2026-01-15, a
  2026-02-15, b

@default id if(row = 1, 100, prev + 1)
start = table
  id, name

@default id prev + 1
text_last = table
  id, name
  1, a
  x, b

@default id next
one_row = table
  id, name
  7, a

# errors

@default id next + 1
next_inside = table
  id, name

@default id prev.nope
unknown_prev = table
  id, name

@default colour "red"
no_column = table
  name, flagged
  chair, false

@default flagged false
@default flagged true
twice = table
  name, flagged
  chair, false

@default flagged 5
wrong_kind = table
  name, flagged
  chair, false

@default flagged rate
other_name = table
  name, flagged
  chair, false

@default flagged
bare = table
  name, flagged
  chair, false

in_line = table  @default flagged false
  name, flagged
  chair, false

@default total 1
not_a_table = 5
`,uk=`# @divide draws a thin rule between two rows where a column changes: blocks per month, say.
# It is only a view: no row is added, and no line can use it.
sales = table
  month, region, amount
  2026-08-01, north, 10
  2026-08-01, south, 20
  2026-09-01, north, 30
  2026-09-01, south, 40
  2026-09-01, east, 50
  2026-10-01, north, 60

by_month = sales  @divide month

by_region = sales  @divide region

both = sales  @divide month, region

@divide month
above = sales
  where amount > 10

shown = sales where month > 2026-08-01  @divide month

with_total = sales  @divide month  @total amount

typed = table  @divide month
  month, v
  2026-08-01, 1
  2026-08-02, 2
  2026-09-01, 3

# errors
no_column = sales  @divide nothing
twice = sales  @divide month, month
bare = sales  @divide
not_table = 5  @divide month
`,fk=`# @filter puts buttons on a calculated table that narrow the view by one column; the value stays the whole table
tasks = table
  task, owner, hours
  Wire, Anna, 4
  Api, Erik, 6
  Login, Anna, 2

open = tasks sort hours  @total hours  @filter owner

total = sum(open.hours)

missing = tasks sort hours  @filter nobody
two = tasks sort hours  @filter owner, task
number = 5  @filter owner

typed = table  @filter a
  a
  1
`,dk=`vat = 25%   @hidden
price = 800
gross = price * (1 + vat)   @hidden
total = gross * 3
email = "a@b.com"

items = table  @hidden
  name, quantity
  a, 1
  b, 2

bad = 1 / 0   @hidden
oops = 1   @hiden
late = 2 @hidden + 3
note = 5   @hidden   # the hint goes before the comment
`,pk=`# @note is free text a reader sees with the line: under an input, a result or a table.
# It is the rest of the line, up to a comment. In quotes it may hold # and @, and other hints may follow.

@note What one unit costs, before VAT
price = 100

rate = 25%  @note The VAT rate # a comment, not part of the note

total = price * (1 + rate)  @note "Price with VAT # included"  @hidden

@note The expenses we paid last quarter
expenses = table
  item, amount
  Rent, 900
  Food, 400

@note Expenses by item, biggest first
@chart bar
by_item = expenses by item
  with sum_amount = sum(amount)

# errors
empty = 1  @note

@note one
@note two
twice = 2

@note Nothing below to describe
`,mk=`# @picker shows an input's choices among the results, where they matter, not with the other inputs
prices = table
  model, price
  Golf, 350_000
  Polestar, 480_000

car = "Golf"  @options prices.model  @picker
price = lookup prices.price where prices.model = car

with_tax = true  @picker

@options 3, 5
@picker
years = 5

typed = 5  @picker

both = true  @picker  @hidden

sum_of = price * 2  @picker
`,gk=`# @sticky keeps the first column of a table in view when it is scrolled sideways.
# It is only a view: the table is the same, and it goes on a typed-in table or a calculated one.
sales = table  @sticky
  region, q1, q2, q3, q4
  north, 10, 20, 30, 40
  south, 15, 25, 35, 45

view = sales where q1 > 10  @sticky

@sticky
above = sales

plain = sales

# errors
not_table = 5  @sticky
`,bk=`# @subtotal adds a row at the end of each @divide block, with the same cells @total would give for that block's rows.
# It needs @divide, which says where the blocks are, and it is only a view: no row is added and no line can use it.
sales = table
  month, region, amount, rate
  2026-08-01, north, 10, 2%
  2026-08-01, south, 20, 4%
  2026-09-01, north, 30, 6%
  2026-09-01, south, 40, 8%
  2026-09-01, east, 50, 10%
  2026-10-01, north, 60, 12%

by_month = sales  @divide month  @subtotal amount

averages = sales  @divide month  @subtotal amount:avg, rate

@divide month
@subtotal amount
@total amount
both = sales

@divide month
@subtotal amount
above = sales
  where amount > 10

one_block = sales where month = 2026-09-01  @divide month  @subtotal amount, rate:max

# errors

no_divide = sales  @subtotal amount
no_column = sales  @divide month  @subtotal nothing
twice = sales  @divide month  @subtotal amount, amount
bad_op = sales  @divide month  @subtotal amount:nope
bare = sales  @divide month  @subtotal
not_table = 5  @divide month  @subtotal amount

typed = table  @divide month  @subtotal amount
  month, amount
  2026-08-01, 1
  2026-09-01, 2
`,wk=`# @total puts a footer under a table: one aggregate for each column named, over the rows shown.
# It is only a view: the footer is not a row, and no line can use it.
rate = 2

data = table
  task, hours, cost, done
  Wireframes, 24, 100, 100%
  API, 60, 200, 50%
  Login, , 300, 0%

tasks = data  @total hours, cost:avg, done:sum

priced = tasks
  with price = hours * rate  @total price

shown = tasks where hours > 30  @total hours:max, task:count

# errors
typed_in = table  @total hours
  hours
  1

text_sum = tasks  @total task
no_column = tasks  @total nothing
bad_op = tasks  @total hours:mode
twice = tasks  @total hours, hours:avg
bare = tasks  @total
not_table = 5  @total hours
`,yk=`# a case that matches nothing is never a silent blank: the last value is for everything else
x = 5
even = if(x < 10, "low", x < 100, "mid")
two = if(x < 10, "low")
one = if(x < 10)
none = if()

# the error of a case that is worked out shows, and one that is not is never looked at
reached = if(x < 3, 1, 1 / 0 > 1, 2, 3)
not_reached = if(x < 10, 1, 1 / 0 > 1, 2, 3)
`,vk=`# if(c1, v1, c2, v2, ..., else) is the cases in order, ending with what is left. It is exactly the nested if.
amounts = table
  n
  5
  50
  500

banded = amounts
  with band   = if(n < 10, "low", n < 100, "mid", "high"),
       nested = if(n < 10, "low", if(n < 100, "mid", "high")),
       same   = band = nested

# a single value: only the case that is chosen is worked out
size = 70
label = if(size < 10, "small", size < 100, "medium", "large")
first_wins = if(size < 100, "under 100", size < 1000, "under 1000", "big")
zero = 0
safe = if(zero = 0, "zero", 1 / zero > 1, "big", "small")
skipped = if(true, 1, 1 / 0 > 1, 2, 3)

# tiers: the rate of the first tier the amount is under
tax = if(size < 50, 0%, size < 100, 10%, 20%)

# a blank condition is a blank result: it does not fall through to the next case
gaps = table
  n, tag
  5, a
  , b
  500, c

marked = gaps
  with band = if(n < 10, "low", n < 100, "mid", "high")

# more cases, and the conditions can be any true/false
grade = if(size >= 90, "A", size >= 80, "B", size >= 70, "C", size >= 60, "D", "F")
`,xk=`big = inf
small = -inf
above = inf > 1_000_000
below = -inf < -1_000_000
extremes = inf > -inf
back = -(-inf)
widest = max(5, inf, 7)
narrowest = min(5, -inf, 7)
tier = if(120 < inf, "found", "none")
same = inf = inf
same_low = -inf < -inf
sum_inf = inf + 1
times = 2 * inf
with_text = inf > "a"
total = sum(1, inf)
two = max(inf, inf)

buckets = table
  lt,  name
  0,   "not overdue"
  30,  "1-30"
  60,  "31-60"
  inf, "60+"

age = 45
bucket = lookup buckets.name where buckets.lt = min(buckets.lt where buckets.lt > age)
`,kk=`a = 0.
b = 
c = -
d = "Sa
e = 1 / 0
f = x + 1
g = 0.05
`,_k=`# is_blank(x) finds what has no value. A comparison with a blank is a blank, so \`= ""\` finds nothing.
guests = table
  name, rsvp, gift
  Eva,  yes,  0
  Lina, no,   200
  Karl, ,

empty_text = guests where rsvp = ""
unanswered = guests where is_blank(rsvp)
not_yes = guests where is_blank(rsvp) or rsvp <> "yes"
no_gift = guests with missing = is_blank(gift)
answered = count(guests where not is_blank(rsvp))

nothing = is_blank("")
zero = is_blank(0)

two = is_blank(1, 2)
`,Sk=`# After \`sort\` and \`limit\` only the columns can change. The other steps would filter, regroup or reorder the
# rows that were just chosen, so they go before the \`sort\`.
t = table
  a, b
  1, 2
  3, 4

w = t sort a where b > 1
g = t sort a limit 1 by b
c = t sort a complete
again = t sort a keep a sort a
`,Ck=`# \`keep\` and \`drop\` can come last, after \`sort\` and \`limit\`: the rows are chosen first, then the columns.
expenses = table
  date,       person, category,    amount
  2026-10-01, Anna,   rent,        12500
  2026-10-03, Erik,   groceries,   2300
  2026-10-05, Anna,   electricity, 900
  2026-10-12, Erik,   groceries,   1850.50
  2026-11-01, Anna,   rent,        12500
  2026-11-04, Erik,   groceries,   3100
  2026-11-15, Erik,   electricity, 950

# the helper column \`m\` is needed by the sort and is not wanted in the result
top2 = expenses
  with m = month_start(date)
  sort m, amount desc
  limit 2 per m
  keep date, person, category, amount

# the same on one line, with drop
same = expenses with m = month_start(date) sort m, amount desc limit 2 per m drop m

# the columns after the rows are cut: a column that was only used for the order can go
cheap = expenses sort amount limit 2 keep person, amount

# a \`by\` with a block: a step after the block's own sort and limit goes on the line of the \`by\`
per_person = expenses by person
  with total = sum(amount)
  keep person, total
  sort total desc
  limit 1
`,Ak=`t = table
  a, b, c
  1, 5, 9
  2, 7, 8

unknown = t keep a, z
unknown_drop = t drop z
twice = t keep a, a
clash = t keep a as b, b
all_gone = t drop a, b, c
rename_drop = t drop a as x
no_names = t keep
not_a_name = t keep 3
column = t.a
on_column = t.a keep a
on_number = 5 keep a
after_sort = t sort a keep b keep c
`,Mk=`expenses = table
  person, category, amount
  Anna, food, 400
  Bo, rent, 900
  Cleo, food, 150
  Dan, food, 700

# keep: only these columns, in this order
slim = expenses keep person, amount
reordered = expenses keep amount, person
renamed = expenses keep person as who, amount as amount

# drop: all but these
smaller = expenses drop category
two_less = expenses drop category, person

# in a chain, after where/with and before sort/limit
top = expenses where category = "food" keep person, amount sort amount desc limit 2
doubled = expenses keep person, amount with double = amount * 2
total = sum(slim.amount)

# keep and drop are ordinary names anywhere else
keep = 5
drop = keep + 1
`,Ek=`expenses = table
  person, amount
  Anna, 400
  Bo, 900
  Cleo, 900
  Dan, 150
  Eva, 700

# The top three spenders; Bo and Cleo are tied and keep the order of the \`by\` keys
top = expenses by person
  with total = sum(amount)
  sort total desc
  limit 3

# A limit without a sort keeps the first rows in key order
first_two = expenses by person
  with total = sum(amount)
  limit 2

n = 1

by_person = expenses by person
  with total = sum(amount)
  sort total
  limit n + 1

none = expenses by person
  with total = sum(amount)
  limit 0

everyone = expenses by person
  with total = sum(amount)
  limit 10

# The rows after a limit are all that later lines see
top_sum = sum(top.total)
`,Tk=`t = table
  a, b
  1, 5
  2, 7
  3, 9

text = t limit "two"

fraction = t limit 1.5

negative = t limit -1

empty = t limit

unknown = t
  with c = b
  limit nope

sort_after = t
  with c = b
  limit 1
  sort c

twice = t
  limit 1
  limit 2
`,Lk=`t = table
  a, b
  1, 5
  2, 7
  3, 9

no_key = t sort a limit 1 per

text_n = t sort a limit "two" per a

unknown_key = t sort a limit 1 per nope

after_per = t sort a limit 1 per a where a > 1
`,Dk=`t = table
  x, y
  1, 3
  1, 8
  1, 9
  2, 3
  2, 1
  2, 10
  3, 3
  3, 1
  3, 0

# The two biggest y of each x. \`sort\` puts the groups together; \`per x\` only decides which rows stay
t2 = t sort x, y desc limit 2 per x

# Without x in the sort the same six rows stay, but in the order of y alone
t3 = t sort y desc limit 2 per x

n = 1
top_n = t sort x, y desc limit n per x

# Several keys, and a key that is an expression
t4 = t sort y desc limit 1 per x, y > 2

# In a \`by\` block: of the groups (x, y), the one with the biggest total for each x
big = t by x, y
  with total = sum(y)
  sort x, total desc
  limit 1 per x

# In a \`with\` block
w = t
  with double = y * 2
  sort x, double desc
  limit 1 per x

none = t sort x limit 0 per x

sum_top = sum(t2.y)
`,Ok=`expenses = table
  person, amount
  Anna, 400
  Bo, 900
  Cleo, 150
  Dan, 700

# \`prev\` and \`row\` follow the original order; the sort comes after all the columns are worked out
ranked = expenses
  with balance = if(row = 1, amount, prev + amount)
  sort amount desc

top2 = expenses
  with share = amount / 2150
  sort share desc
  limit 2

# \`sort\` and \`limit\` can also stand alone
first_three = expenses
  with double = amount * 2
  limit 3

# \`limit\` is still a fine name for a column or a value
limit = 2

capped = expenses
  with limit = amount * 2
  limit limit
`,Rk=`# Sales has a budget row, Marketing does not
budget = table
  dept,  limit, discount
  Sales, 50_000, 10%

expenses = table
  dept,      amount
  Sales,     18_000
  Marketing, 7_000
  Sales,     24_000

per_dept = expenses by dept
  with spent = sum(amount),
       limit = lookup budget.limit where budget.dept = expenses.dept otherwise 0,
       left  = limit - spent

# The fallback is taken literally: 0 is a plain number, 0% is a percent
plain = lookup budget.discount where budget.dept = "Ops" otherwise 0
pct = lookup budget.discount where budget.dept = "Ops" otherwise 0%
found = lookup budget.limit where budget.dept = "Sales" otherwise 1
doubled = (lookup budget.limit where budget.dept = "Ops" otherwise 5) * 2

# Several matches are still an error
k = table
  key, v
  x, 1
  x, 2

twice = lookup k.v where key = "x" otherwise 0

# A row has no fallback
row_fallback = lookup budget where budget.dept = "Ops" otherwise 0
`,Bk=`# Angles are in radians; to_radians and to_degrees convert
a = round(sin(pi / 2), 4)
b = round(cos(0), 4)
c = round(tan(to_radians(45)), 4)
d = round(to_degrees(asin(0.5)), 4)
e = round(to_degrees(acos(0.5)), 4)
f = round(to_degrees(atan(1)), 4)
g = round(to_degrees(atan2(1, -1)), 4)
h = round(to_radians(180) - pi, 10)

# roots, powers and logarithms
i = sqrt(16)
j = round(sqrt(2), 6)
k = round(exp(1), 6)
l = ln(1)
ln10 = round(ln(10), 6)
lg = log(1000)
o = log(8, 2)
p = round(log(100) + ln(exp(2)), 6)

# on a column, element by element
xs = n 1..4
r = xs with root = sqrt(n)

bad_sqrt = sqrt(-1)
bad_ln = ln(0)
bad_log = log(-5)
bad_base = log(8, 1)
bad_asin = asin(2)
bad_atan2 = atan2(0, 0)
bad_text = sin("a")
bad_exp = exp(5000)
`,Ik=`t = table
  x, d
  1, 2024-01-15
  9, 2024-02-10
  3, 2024-02-29
  7,

middle = median(t.x)
even_count = median(4, 1, 3, 2)
empty_median = median(t.d)
end_of_jan = month_end(2024-01-15)
end_of_feb = month_end(2024-02-10)
end_of_feb_2023 = month_end(2023-02-01)
month_ends = t with m = month_end(d)
wrong_type = month_end(5)
`,Nk=`# \`__color_<column>\` colours single cells of that column; \`__color\` the whole row.
today = 2026-11-07

accounts = table
  name, balance, due
  Acme, -50, 2026-10-01
  Bolt, 200, 2026-11-10
  Crow, 10, 2026-12-01
  with __color_balance = if(balance < 0, "bad", if(balance > 100, "good", "ok")),
       __color_due     = if(due < today, "bad", if(due - today < 7, "warn", "ok")),
       __color         = if(balance < 0 and due < today, "bad", "ok")

# a name that matches no column is an error in every row, never a quiet no-op
typo = accounts with __color_balanc = "bad"

# it rides along, and can be made in a \`with\` too
negative = accounts where balance < 0
flagged = accounts with __color_name = if(balance > 100, "warn", "ok")
`,Pk=`# \`__color\` is a meta column: hidden in every view, and it asks for a colour on the row: "good", "warn" or "bad".
# "ok" and blank leave the row plain ("ok" says it was looked at and is fine).
today = 2026-11-07

invoices = table
  client, due, paid
  Acme, 2026-10-01, false
  Bolt, 2026-11-10, false
  Crow, 2026-12-01, false
  Dune, 2026-10-15, true

flagged = invoices with __color = if(paid, "good", due < today, "bad", due - today < 7, "warn", "ok")

# it rides along through the other table steps
late = flagged where __color = "bad"
by_date = flagged with soon = due - today sort due

# a value it doesn't take is an error cell in that row, so it is never hidden
typo = invoices with __color = if(paid, "ok", "red")

# a meta column can be dropped like any column
plain = flagged drop __color
`,Wk=`# \`__\` names are the tool's. Only \`__color\` is in use; any other is reserved for later.
t = table
  client, amount
  Acme, 10
  Bolt, 20

a = t with __colour = "bad"
b = t with __color = "bad"
__color = 1
c = t keep client as __note
d = t by client, __x = amount

e = table
  client, __id
  Acme, 1

f = t with __color_ = "bad"
g = t with __colour_amount = "bad"
`,Hk=`# mod(m, n): the remainder, with the sign of n (like floor, Excel and Python)
a = mod(7, 3)
b = mod(-1, 7)
c = mod(1, -7)
d = mod(5.5, 2)
e = mod(0.3, 0.1)
f = mod(6, 3)

# every third row, and a weekday wrapped round the week
g = mod(row, 3)
ns = n 1..6
r = ns with m = mod(n, 3)
wrapped = mod(5 + 4 - 1, 7) + 1
hours = mod(25, 24)
bad = mod(5, 0)
text = mod("a", 2)
one = mod(5)
`,Fk=`exam = table
  student, grade, date,        subject
  Anna, 4,     2024-03-04, Math
  Bo,   3,     2024-03-04, math
  Cia,  4,     2024-03-05, Physics
  Dan,  3,     2024-03-05, Math
  Eva,  5,     2024-03-06, Physics
  Fia,  ,      2024-03-06, Biology

# 3 and 4 both occur twice, so the smaller wins; the blank is skipped
most_common_grade = mode(exam.grade)

# text counts without regard to case, and shows the first spelling
most_common_subject = mode(exam.subject)

# every date occurs twice, so the earliest wins
most_common_date = mode(exam.date)
without_bo = mode(exam.grade where student <> "Bo")

single_values = mode(5, 2, 2, 5, 1)
text_tie = mode("b", "a", "c")
bool_tie = mode(true, false)

per_date = exam by date
  with most_common = mode(grade)

empty_table = table
  x, y
  1,
  2,

empty_mode = mode(empty_table.y)
`,Vk=`today = 2026-03-17
m = month_start(today)
next_month = add_months(m, 1)
in_two_months = m + 2 months
back = m - 1 month
plus_two_weeks = m + 14 days
later = max(m, next_month)
plain = today

expenses = table
  date, amount
  2026-01-05, 100
  2026-01-20, 50
  2026-03-02, 70

per_month = expenses by month = month_start(date)
  with total = sum(amount)

with_months = expenses
  with month_begin = month_start(date),
       next_day    = month_begin + 1 day
`,$k=`# Mortgage
loan = 8000000
interest = 0.03
mortgage = (loan * 0.02 + loan * interest) / 12
`,qk=`Loan = 100
loan = 200
twice = LOAN * 2

# function names are case-insensitive too
biggest = MAX(Loan, 50)
mean = Avg(Loan, 50, 0)
`,zk=`big = 8_000_000
frac = 0.1 + 0.2
price = 19.99 * 3
sci = 1.3e8
suffix = 3M
unit = 5 USD

# constants
r = 10
area = pi * r ^ 2
half = pi / 2
`,Kk=`# @options table.column: the choices are the values of a column, so they follow the table
cars = table
  model, price, litres
  Golf, 350_000, 6.5
  "Volvo V60", 520_000, 7.2
  Polestar, 480_000, 0

car = "Golf"  @options cars.model
c = lookup cars where cars.model = car
price = c.price

# a column of numbers works for a number input (the pills are the numbers in the column)
typical_litres = 5  @options cars.litres

# a value that is not in the column is still the value, and the lookup says so; the input shows no pill selected
other = "Saab"  @options cars.model
missing = lookup cars.price where cars.model = other

# errors
nothing = "Golf"  @options nowhere.model
no_column = "Golf"  @options cars.nothing
wrong_type = 5  @options cars.model
`,Uk=`# @options column table.column: a column of a table typed in takes its values from a column of another table
cars = table
  model, price
  Golf, 350_000
  "Volvo V60", 520_000
  Polestar, 480_000

uses = table
  name
  city
  highway

# the hint only tells the grid what to offer: the cells are as written, and the lines mean the same without it
@options model cars.model
@options use uses.name
orders = table
  id, model, use, qty
  1, Golf, city, 2
  2, Saab, city, 1
  3, Polestar, rural, 4

total_qty = sum(orders.qty)

# errors
@options nothing cars.model
no_such_column = table
  a
  1

@options a cars.model
@options a cars.model
twice = table
  a
  1

@options b cars.model
computed = table
  a
  1
  with b = a + 1

@options a own.a
own = table
  a
  1

@options a nowhere.model
no_source_table = table
  a
  1

@options a cars.nothing
no_source_column = table
  a
  1

x = 3  @options a cars.model
`,jk=`# Mortgage: the reader picks among the values the author offers (the value on the line is one of them)
interest = 3%       @options 4%, 2%
price = 4_000_000   @options 5_000_000, 4_000_000   # repeating the value does no harm
city = "Oslo"       @options "bergen", "Åre"
paid = false        @options true
other = 7%          @options 2%, 3%
cost = price * interest

late = 5   @options 1, 2 @hidden   # both hints, either order
empty = 5   @options
bad = 5   @options 1, x + 1
kind = 5   @options 1, "a"
derived = price * 2   @options 1, 2
commas = 1, 2   @options 1, 2

t = table   @options 1, 2
  a
  1

per = t
  with b = a   @options 1
`,Gk=`paid = 30
total = 80

# the ratio is a plain number until it is marked
ratio = paid / total
share = percent(paid / total)

# a marked value behaves like a written 5%: it survives + and - between percents
both = share + 5%

# but not * or /
doubled = share * 2

sales = table
  region, won, pitched
  North, 3, 4
  South, 1, 4

rate = sales with share = percent(won / pitched)
`,Yk=`# A plain 0 among percents is 0%: the column still reads as percents
raises = table
  rating,  pct,  zeros, count
  meets,   4.5%, 0,     0
  below,   0,    0,     3
  unknown, ,     0,     0

shown = raises where rating <> ""
`,Jk=`p1 = 5%
p2 = 2%
sum_of = p1 + p2
difference = p1 - p2
negated = -p1
times = p1 * 100
doubled = p1 * 2
ratio = p1 / p2
mixed_sum = 100 + p1
larger = max(p1, p2)
plain = 0.05

parts = table
  name, share, mixed
  a, 5%, 5%
  b, 2.5%, 10

doubled_parts = parts
  with more  = share + share,
       times = share * 2
`,Xk=`# a 200_000 loan at 6% a year over 30 years, paid monthly
monthly_payment = round(pmt(0.06 / 12, 360, 200_000), 2)
zero_rate = pmt(0, 4, 1000)
one_year = round(pmt(0.01, 12, 1000), 2)

cash_flow = table
  year, amount
  0, -1000
  1, 400
  2, 400
  3, 400

present_value = round(npv(0.1, cash_flow.amount), 2)
single_values = round(npv(0.1, -100, 60, 60), 2)
zero_discount = npv(0, cash_flow.amount)

bad_period = pmt(0.01, 0, 1000)
bad_rate = npv(-1, cash_flow.amount)

missing = table
  year, v
  0, 100
  1,
  2, 50

blank_flow = npv(0.1, missing.v)
`,Qk=`a = -2^2
b = 2^3^2
c = 10 - 4 - 3
d = 2 + 3 * 4
e = (2 + 3) * 4
f = 8 / 4 / 2

# a minus sign in front of a number, a name or a bracket
debt = -5000
net = 100 + -20
flipped = -debt
sub = 10 - -3
paren = -(2 + 3)
mul = 4 * -2
inv = 2^-1
`,Zk=`# a private name is only for the lines of a block, and it is not in the table it was made in
t = table
  epic, n
  1, 5
  2, 7

s = t
  with _half = n / 2,
       rest  = n - _half

# reading it from the made table, any way you try
via_field = s._half
via_where = s where _half > 1
via_keep = s keep epic, _half
via_drop = s drop _half

# not a name for a line, a header, a key or a rename
_rate = 5%

bad_header = table
  _x, y
  1, 2

bad_key = t by _k = epic
  with total = sum(n)

bad_rename = t keep epic as _e

# a private line that fails is shown, so it never fails quietly
broken = t
  with _bad = n / 0,
       fine = n
`,e_=`# a block line whose name is _ and a letter is private: a step of the calculation. The lines after it can read it,
# but it is not a column of the table the statement makes, so derived tables never carry it.
tickets = table
  epic, done
  1, true
  1, false
  1, true
  2, false

epics = table
  id, title
  1, Login
  2, Search

status = epics
  with _num_done  = count(tickets.done where tickets.epic = id and tickets.done),
       _num_total = count(tickets.epic where tickets.epic = id),
       progress   = concat(_num_done, "/", _num_total)

# derived tables have the real columns only; the statement's own view keeps its steps as hidden columns
started = status where progress <> "0/1"
names = status keep title, progress

# in a by block a step can use another, and a sort key can use one
per_epic = tickets by epic
  with _total = count(done),
       _done  = count(done where done),
       share  = _done / _total
  sort _total desc

# one step on the line, then the chain goes on
doubled = epics with _twice = id * 2 keep title

# a series: the step is hidden and not kept
growth = n 1..3
  with _step   = n * 10,
       balance = prev_or(0) + _step

# computed columns of a table literal may have steps too
sums = table
  a, b
  1, 2
  3, 4
  with _sum   = a + b,
       double = _sum * 2

big = sums where double > 6

# the counter of a range can be private too, as a step to the first real column (a chart takes that as its axis)
wave = _n 1..3
  with x = _n / 10,
       y = x * 2

drawn = wave keep x, y
`,t_=`# quarter_of gives the quarter (1 to 4); quarter_start gives the first day of it, marked as a quarter like month_start marks a month.
today = 2026-08-17
q = quarter_of(today)
q_first = quarter_of(2026-01-01)
q_last = quarter_of(2026-12-31)
start = quarter_start(today)
next_quarter = add_months(start, 3)
in_two_quarters = start + 6 months
back = start - 3 months
one_month_on = start + 1 month
plus_two_weeks = start + 14 days
later = max(start, next_quarter)
plain = today

expenses = table
  date, amount
  2025-12-30, 10
  2026-01-05, 100
  2026-03-31, 50
  2026-04-01, 70
  2026-10-02, 20

per_quarter = expenses by quarter = quarter_start(date)
  with total = sum(amount)

# a quarter with no rows is filled in, three months at a time
filled = per_quarter complete

with_quarters = expenses
  with quarter_no    = quarter_of(date),
       quarter_begin = quarter_start(date)

# errors
bad_text = quarter_of("July")
bad_start = quarter_start(5)
`,n_=`a = x 0..10 step 3
b = x 0..10 step 0
c = x 0..10 step -1
d = d 2026-01-01..2026-02-01
e = d 2026-01-01..2026-02-01 step 2
f = d 2026-01-01..2026-02-15 step 1 month
g = x 0..10 step 1 day
h = x 0..2026-01-01 step 1
i = x 0..1
j = x 0..10 step 0.0001
k = x 10..0 step 1
l = d 2026-01-01..2026-02-01 step 0 days
m = x 0..0.5
`,i_=`n = 2

curve = x 0..1 step 0.25
  with y      = x * n,
       before = prev_or(0)

rates = r 1%..3% step 1%

months = d 2026-01-31..2026-04-30 step 1 month

weeks = w 2026-01-01..2026-01-15 step 1 week

own = _i 0..4 step n
  with half = _i / 2
`,s_=`# the columns of a range are a \`with\`, on the line or below it, and more steps can follow
squares = x 1..5 with y = x^2, z = x^3

big = x 1..5
  with y = x^2
  where y > 5
  sort y desc

# a column can read a column below it in the row before
running = n 1..4
  with start = if(row = 1, 100, prev.stop),
       stop  = start - n * 10
`,r_=`t = table
  a, b
  1, x
  2, y
  3, 7

no_key = t rank

no_name = t rank b as

taken = t rank a as b

mixed = t rank if(a = 1, "x", 2)

unknown = t rank nope

unknown_per = t rank a per nope

n = 5

on_number = n rank n

row_expr = t rank row * -1

late_dense = t rank a as x dense
`,o_=`scores = table
  team, player, points
  A, Ann, 30
  A, Bo, 20
  A, Cy, 20
  A, Di, 10
  B, Ed, 50
  B, Flo, 40
  B, Gus, 40

# Ties share a rank and leave a gap: 1, 2, 2, 4
r = scores rank points desc per team

# No gap after a tie: 1, 2, 2, 3
d = scores rank points desc per team dense as place

# \`row\` as a key breaks ties by the order of the rows: 1, 2, 3, 4
n = scores rank points desc, row per team as nr

# Without \`per\` the whole table is ranked
overall_ranks = scores rank points desc as overall

# The rows keep their order, so a filter and a sort can follow
top = scores rank points desc per team as place where place <= 2 sort team, place

# Several keys break ties; text sorts alphabetically
by_name = scores rank points desc, player per team as nr
`,l_=`# only a blank is replaced: an error is not "no value", and 0, false and empty text are values
t = table
  a, b
  1, 0
  , 2

r = t
  with safe = replace_blank(a / b, -1),
       zero = replace_blank(b, 99)

wrong_count = replace_blank(1)
wrong_count2 = replace_blank(1, 2, 3)
`,a_=`# replace_blank(x, y) is x, or y where x is blank. Only a blank: 0, false, empty text and errors stay.
# A running total over days with no spending: \`complete\` leaves the amount blank on those days, and a
# blank would make the total blank from then on.
expenses = table
  date, amount
  2026-03-14, 210
  2026-03-16, 440
  2026-03-16, 60
  2026-03-18, 440

daily = expenses by date
  with amount = sum(amount)
  complete

run = daily
  with paid  = replace_blank(amount, 0),
       total = prev_or(0) + paid

last_total = last(run.total)

# the running total as a line chart, with a point for every day
curve = run keep date, total  @chart line

# the plain scalar and column forms
gap = table
  a, b
  1, 
  , 5
  0, 7

filled = gap
  with a2 = replace_blank(a, -1),
       b2 = replace_blank(b, a)

one = replace_blank(1 + 1, 99)
`,h_=`by = 5
rate = 2
after = rate * 2
use_by = by + 1
with = 1
pi = 4
`,c_=`# floor, ceil, round and abs; they also work on the columns of a table
a = floor(2.7)
b = floor(-2.5)
c = ceil(2.1)
d = ceil(-2.5)
e = round(2.5)
f = round(-2.5)
g = round(1.005, 2)
h = round(2.345678, 3) * 1000
i = abs(-4.5)
total = round(1234.5678, 2) * 2
xs = n 1..3 with x = if(n = 1, 1.5, if(n = 2, -2.5, 3.2))
r = xs with y = round(x)
quarter = floor((month_of(2026-11-15) + 2) / 3)
bad = round(1.5, 25)
text = abs("a")
`,u_=`# \`running\` and \`per\` are for a \`with\` on a table, they come in that order, and an aggregate on its own is still one value
t = table
  category, amount
  a,        1
  a,        2

after_by = t by category with total = sum(amount running)
order = t
  with s = sum(amount per category running)
no_key = t
  with s = sum(amount per)
alone = t
  with s = sum(amount)
nested = t
  with s = sum(sum(amount running))
`,f_=`# \`running\` and \`per\` say which rows an aggregate in a \`with\` adds up: those up to this one, and those with the same key.
budget = table
  category,  amount
  groceries, 7050
  rent,      24800

expenses = table
  date,       category,  amount, kind
  2026-10-01, rent,      12500,  cost
  2026-10-03, groceries, 2300,   cost
  2026-10-04, groceries, -100,   refund
  2026-11-01, rent,      12500,  cost
  2026-11-04, groceries, 3100,   cost

# a running total in each category, in the order of the rows, and what is left of the budget
left = expenses
  with spent       = sum(amount running per category),
       budget_left = (lookup budget.amount where budget.category = expenses.category) - spent

# the total of the category on every row, so a share of it
shares = expenses
  with category_total = sum(amount per category),
       share          = amount / category_total

# over the whole table, and with a filter: a row that fails it still shows what the others add up to
all_rows = expenses
  with so_far       = sum(amount running),
       costs_so_far = sum(amount running per category where kind = "cost")

# other aggregates work the same way
others = expenses
  with n       = count(amount running per category),
       biggest = max(amount running per category),
       average = avg(amount per category)
`,d_=`start = 10_000
rate = 5%
deposit = 200

# each row builds on the one above it
growth = year 0..3
  with balance  = if(row = 1, start, prev * (1 + rate) + deposit),
       interest = if(row = 1, 0, balance - prev.balance)

final = lookup growth.balance where growth.year = 3
total_interest = sum(growth.interest)
best = max(growth.balance)

# the closed formula gives the same answer
closed = start * (1 + rate)^3 + deposit * ((1 + rate)^3 - 1) / rate
`,p_=`backwards = n 5..1
decimals = n 1..2.5
too_many = n 1..100000
text_end = n 1.."three"
no_counter = 1..3
reserved = prev 1..3
outside = prev * 2

# an error in one row follows the rows that read it with prev
gradual = k 1..3
  with d   = if(row = 1, 1, 1 / (2 - k)),
       acc = if(row = 1, d, prev + d)

no_start = n 1..3 with x = prev + 1

same_name = n 1..3 with n = 5

ambiguous = n 1..2 with a = 1, b = a + 1, a = 2

# the columns of a range are a \`with\`: lines of their own below it are not
old_form = n 1..3
  x = n

empty = n 1..3

zero = n 1..3 with x = if(row = 1, n, prev(0))

fractional_back = n 1..3 with x = if(row = 1, n, prev(1.5))

too_far = n 1..3 with x = if(row = 1, n, prev(2))

row_outside = row * 2

no_error = k 1..3
  with d   = 1 / (2 - k),
       acc = if(row = 1, 0, prev) + d
`,m_=`loan = 1200
rate = 1%
months = 3

# prev.balance_end reads a line that is defined further down, in the previous row
schedule = month 1..months
  with balance_start = if(row = 1, loan, prev.balance_end),
       interest      = balance_start * rate,
       repayment     = loan / months,
       balance_end   = balance_start - repayment,
       payment       = repayment + interest

total_paid = sum(schedule.payment)
final_balance = lookup schedule.balance_end where schedule.month = months

# a rate that differs per row, looked up by the row's counter
rates = table
  year, rate
  1, 2%
  2, 3%
  3, 4%

savings = year 1..3
  with r       = lookup rates where rates.year = savings.year,
       balance = if(row = 1, 1000 * (1 + r.rate), prev * (1 + r.rate))

# the single-value lookup gives the rate directly, without a hidden row line
savings2 = year 1..3
  with rate_value = lookup rates.rate where rates.year = savings2.year,
       balance    = if(row = 1, 1000 * (1 + rate_value), prev * (1 + rate_value))
`,g_=`start = 1000
rate = 10%
lag = 1

# row is 1 in the first row, 2 in the second, and so on, wherever the counter starts
loan = year 5..7
  with balance = if(row = 1, start, prev) * (1 + rate),
       row_no  = row

# a check for each reference: the earlier row must exist
fibonacci = n 1..8
  with f = if(row < 2, 1, prev) + if(row < 3, 0, prev(2))

# further back than one row; the number of rows back can be any whole-number expression
sales = n 1..6
  with v          = n * 10,
       three_back = if(row > 3, prev(3).v, 0),
       difference = v - if(row > 2, prev(2).v, v),
       average    = (v + if(row > lag, prev(lag).v, v)) / 2

# prev_or(x) is if(row = 1, x, prev): x in the first row, the previous value after that
savings = year 1..3
  with balance = prev_or(start) * (1 + rate)

# prev_or(x, n) is if(row > n, prev(n), x): x until there are n rows behind
quarters = n 1..6
  with v        = n * 10,
       four_ago = v - prev_or(0, 4),
       double   = prev_or(v, 2) + v
`,b_=`# a leading comment belongs to the first sheet
@sheet Budget
income = 5000
rent = 1500

@sheet
tax = income * 0.3

@sheet "Summary"   # names can be quoted
net = income - tax - rent
oops = nothing + 1

@sheet budget   # the same name continues that sheet
extra = rent / 10
`,w_=`x = 0
safe = if(x = 0, 0, 1 / x)
guarded = if(x <> 0, 1 / x, -1)
and_ok = x <> 0 and 1 / x > 2
or_ok = x = 0 or 1 / x > 2
unguarded = 1 / x
`,y_=`discount = 1

expenses = table
  person,   item,    amount
  John,  Food,    2000
  Jane,  Drinks,  1200
  John,  Drinks,  1200
  John,  Rent,   4000
  Jane,  Furniture, 1000
  Ludde, Beer,     2000

per_person = expenses by person
  with total = sum(amount) * discount
  SORT total DESC

per_item = expenses by item
  with total = sum(amount)
  sort total desc, item

per_item_asc = expenses by item
  with total = sum(amount)
  sort total, item desc

# the sort key need not be a column of the result: keep comes after the sort
names_only = expenses by person
  with total = sum(amount)
  sort total desc
  keep person

ascending = expenses by person
  with total = sum(amount)
  sort total * -1
`,v_=`matches = table
  team, goals
  Red, 3
  Blue, 3
  Green,
  , 5
  yellow, 1

# ties keep the order of the keys; a group whose key fails goes last
best = matches by team
  with most_goals = max(goals)
  sort most_goals desc

# a blank key goes last, also when descending
per_team = matches by team
  with games = count()
  sort team desc

# asc and desc are only special right after a key
words = table
  asc, desc
  1, 1
  3, 2

by_asc = words by asc
  with desc = sum(words.desc)
  sort desc desc
`,x_=`matches = table
  team, goals
  Red, 3
  Blue, 3
  yellow, 1

mixed = matches
  with v = if(team = "Red", "text", 1)
  sort v

empty = matches sort

unknown = matches sort nope

reserved = matches
  with sort = 5
`,k_=`# What a step line is not, and what goes wrong with one.
expenses = table
  person, amount
  Anna, 5
  Erik, 7

# the rows of a table are data, even when a cell is a word that is also a step
words = table
  word, n
  where, 3
  limit, 5

# an indented line that is not a step is a statement of its own
a = expenses
  by person
  total = sum(amount)

# a blank line ends the steps; the line after it is a statement of its own
b = expenses
  sort amount

  limit 1

# a hint goes at the end of the last line
c = expenses  @chart bar
  sort amount

# a step that is not finished
d = expenses
  where amount >
  limit 1

# a bracket in a step that is never closed
e = expenses
  where (amount > 1

after_e = 1
`,__=`# The steps of a chain can go on the lines below a statement, indented, one step on each line.
expenses = table
  date,       person, category,    amount
  2026-10-01, Anna,   rent,        12500
  2026-10-03, Erik,   groceries,   2300
  2026-10-05, Anna,   electricity, 900
  2026-10-12, Erik,   groceries,   1850.50
  2026-10-20, Anna,   childcare,   1200
  2026-11-01, Anna,   rent,        12500
  2026-11-04, Erik,   groceries,   3100
  2026-11-15, Erik,   electricity, 950

# the two biggest expenses of each month
top2 = expenses
  sort amount desc
  limit 2 per month_start(date)

# a comment between the steps is fine, and so is a hint at the end
big = expenses
  where amount > 2000
  # without the notes
  keep date, amount
  sort amount desc  @hidden

# a \`by\` is a step too, and the \`with\` right after it says what each group gives
by_person = expenses
  where amount > 1000
  by person
  with total = sum(amount)
  sort total desc

# the same, written on one line
same = expenses where amount > 1000 by person with total = sum(amount) sort total desc

# a name that looks like a step is still a name
limit = 5
rank = limit + 1
`,S_=`limit = 100

budget = table
  dept, limit
  Sales, 50000

bad = budget where limit > 10
ok = budget where budget.limit > 10
n = count(ok)
`,C_=`orders = table
  id, paid, note
  1, true,  "true"
  2, FALSE, "false"
  3, true,  
  4,      , "true"

# a column of unquoted true/false is real booleans: it works in where, if, and, not
paid_count = count(orders where paid)
unpaid = orders where not paid
first_paid = orders with flag = if(paid, 1, 0)

# a quoted "true" stays text, and a column that mixes the two is text
note_is_text = orders with is_true = (note = "true")

mixed = table
  v
  true
  maybe

mixed_is_text = mixed with is_true = (v = "true")
`,A_=`people = table
  name, age, note
  "Smith, John", 41, "has, comma"
  Ann, 3_0, # a comment
  Bob,, 

ages = sum(people.age)
n = count(people)
names = count(people.name)
who = lookup people.age where name = "Smith, John"
eq = people with is_ann = (name = "Ann")
`,M_=`# A row can't follow a \`with\`, a computed column can't reuse a name, one that fails shows in its cell, and it needs the \`with\`.
a = table
  x, y
  1, 2
  with z = x + y
  3, 4

b = table
  x, y
  1, 2
  with x = y

c = table
  x, y
  1, 0
  3, 4
  with r = x / y

d = table
  x, y
  1, 2
  with z = x + y
  w = z + 1
`,E_=`# Computed columns at the end of a table: \`name = expression\` lines below the rows.
today = 2026-11-07

invoices = table
  client, due, amount
  Acme, 2026-10-01, 100
  Bolt, 2026-11-10, 250
  Crow, 2026-12-01, 75
  with late = due < today
  with with_vat = amount * 1.25          @hidden
  with total = with_vat + 0              # sees the lines above it
  with __color = if(late, "bad", "ok")

sum_total = sum(invoices.total)
bad_ones = invoices where __color = "bad"
`,T_=`t = table
  a, b
  1, 2
  3

x = sum(t.a)

good = table
  a, b
  1, 2

y = sum(good.zzz)
none = lookup good.b where a = 99

k = table
  key, v
  x, 1
  x, 2

twice = lookup k.v where key = "x"
txt = sum(k.key)
`,L_=`grams_ethanol = 40
distribution_factor = 0.68
body_weight = 70
elimination_rate = 0.15

bac = hour 0..10
  with bac = max(0, grams_ethanol / (distribution_factor * body_weight) - elimination_rate * hour)

sober_after = first(bac.hour where bac.bac = 0)
`,D_=`budget = table
  dept, limit
  Sales, 50000
  Ops, 30000
  Admin,

total = sum(budget.limit)
people = count(budget.limit)
biggest = max(budget.limit)
sales = budget where dept = "Sales"
sales_limit = sum(sales.limit)
ops = lookup budget.limit where dept = "Ops"
b = lookup budget where dept = "Sales"
sales_again = b.limit
with_vat = sum(budget.limit * 1.25)
rows = count(budget)
big_ones = count(budget.limit where budget.limit > 40000)
`,O_=`# Team expenses against budget
today = 2026-03-15
warn_at = 90%

budget = table
  dept,  limit
  Sales, 50_000
  Ops,   30_000
  Admin, 10_000

expenses = table
  dept,  date,       amount
  Sales, 2026-01-12, 18_000
  Ops,   2026-01-20, 9_500
  Sales, 2026-02-03, 24_000
  Admin, 2026-02-14, 6_200
  Ops,   2026-03-02, 21_000
  Sales, 2026-03-09, 3_400

# One row per department, most used budget first
per_dept = expenses by dept
  with spent  = sum(amount),
       limit  = lookup budget.limit where budget.dept = expenses.dept,
       used   = spent / limit,
       status = if(used > 1, "over", if(used >= warn_at, "close", "ok"))
  sort used desc

# Spent against the limit: keep leaves out the ratio and the status, which don't fit the scale
spent_vs_limit = per_dept keep dept, spent, limit  @chart bar

total = sum(expenses.amount)
last_30_days = sum(expenses.amount where expenses.date > today - 30 days)
`,R_=`k = 2
a = $"{k * 2}"
b = $"{ k }"
c = $"{}"
d = $"k = {k"
e = $"k}"
f = $"{{k}}"
g = $"{pi}"
h = $"{missing}"
i = $"{k # no}"
j = $"open
l = $ "k"
`,B_=`factor = 10
shift = -3.456
sum = 7
rate = 7.5%
day = 2026-03-14

line = $"k = {factor}, m = {shift}"
words = $"{sum} at {rate} on {day}"
plain = "k = {k} costs $m"
no_names = $"hello"
empty = $""

people = table
  name, done, total
  Ann,  3,    10
  Bo,   ,     8
  with progress = $"{name}: {done}/{total}",
       all      = $"{people.done} of {sum}"

cases = table
  k,  m
  10, 5
  -3, 20

f = x 0..1
  cross cases
  with y    = k * x + m,
       name = $"k = {k}, m = {m}"

via_global = $"{global.factor}!"
`,I_=`# across turns values into column names, and column names ignore case: Food and food would be one name
spend = table
  month, kind, amount
  jan, Food, 10
  jan, food, 20
  feb, Food, 5

wide = spend by month across kind
  with sum(amount)

# folding the case first (here by writing the values the same) fixes it
fixed = table
  month, kind, amount
  jan, Food, 10
  jan, Food, 20
  feb, Food, 5

ok = fixed by month across kind
  with sum(amount)
`,N_=`# text is compared exactly: "Sales" and "sales" are two different values everywhere
# (names, function names and keywords still ignore case)
expenses = table
  dept, amount
  Sales, 100
  sales, 20
  Ops, 50
  Sales, 300

same = "Sales" = "sales"
different = "Sales" <> "sales"
only_sales = sum(expenses.amount where expenses.dept = "Sales")

# a slip is a group of its own, so it is easy to see and fix
per_dept = expenses by dept
  with total = sum(amount)

found = lookup per_dept.total where dept = "Sales"
missing = lookup per_dept.total where dept = "SALES" otherwise -1

# mode counts exactly as written
common = mode("a", "A", "A")

# sorting is the one lenient place: alphabetical ignoring case, lowercase first when only the case differs
words = table
  word, n
  cherry, 1
  Banana, 2
  apple, 3
  Apple, 4

ordered = words sort word
`,P_=`# text functions are loud about the wrong kind of value; only "no such part" is a blank
number_in_part = part(12345, 1, 2)
text_in_contains = contains("abc", 1)
bad_number = to_number("1,234")
empty_number = to_number("")
bad_date = to_date("14/03/2026")
not_a_date = to_date("2026-02-30")
no_character_zero = part("abc", 0)
negative_count = part("abc", 1, -1)
empty_separator = split("a-b", "", 1)
piece_zero = split("a-b", "-", 0)
empty_old = replace("abc", "", "x")
too_many_decimals = to_text(1.5, 21)
decimals_of_text = to_text("a", 2)
wrong_count = trim("a", "b")
no_values = concat()
sum_of_text = "a" + "b"

# blank in, blank out; replace_blank fills it
t = table
  note, n
  coffee, 1
  , 2

filled = t
  with upper_note = upper(note),
       safe       = replace_blank(upper(note), "-")
`,W_=`# text functions: building, cutting, cleaning and converting text. All exact: upper and lower are how to ignore case.
people = table
  family, given, code
  Lovelace, Ada, "INV-2026-0042"
  Turing, Alan, "INV-2025-0007"
  Hopper, Grace, "INV-2026-0100"

named = people
  with full     = concat(family, ", ", given),
       year     = to_number(split(code, "-", 2)),
       serial   = to_number(part(code, -4)),
       initials = concat(part(given, 1, 1), part(family, 1, 1))

# numbers in concat are written as the results show them: 2 decimals, trailing zeros dropped
done = 4
total = 6
progress = concat(done, "/", total, " items done")
share = concat(round(done / total * 100, 1), "%")
per_person = concat(1 / 3 * 133.74, " kr per person")
pct = concat(7.5%, " growth")
day = concat("due ", 2026-03-14)

# to_text pads to exactly the number of decimals
padded = to_text(1234.5, 2)
whole = to_text(2.5, 0)
tiny = to_text(0.004, 4)
percent_one = to_text(7.55%, 1)

# cleaning
messy = table
  note
  Coffee beans
  TRAIN ticket
  coffee

tidy = trim("  Coffee   beans ")

clean = messy
  with lower_note = lower(note),
       has_coffee = contains(lower(note), "coffee"),
       exact      = contains(note, "coffee"),
       replaced   = replace(note, "coffee", "tea"),
       shout      = upper(note)

# converting
n = to_number("1_234.5")
p = to_number("12%")
d = to_date("2026-03-14")
next_month = add_months(to_date("2026-01-31"), 1)

# cutting out of range is a blank, not an error
beyond = part("abc", 5)
piece = split("a-b", "-", 3)
rest = part("abcdef", 3)
`,H_=`d = today
`,F_=`# \`today\` is not in the document: the host gives it.
due = 2026-11-20
days_left = due - today
overdue = today > due
next_week = today + 1 week
`,V_=`# No \`today\` in the document and none from the host: an error line, never the clock.
days_left = 2026-11-20 - today
after = days_left + 1
`,$_=`# A document that sets \`today\` itself wins over the host's date.
today = 2024-03-15
due = 2024-03-20
days_left = due - today
`,q_=`# sort and limit work on any table, after where and with as well
sales = table
  rep,  region, amount
  Anna, north,  400
  Bo,   south,  900
  Cleo, north,  900
  Dan,  south,  150
  Eva,  north,  700

# The three biggest sales; Bo and Cleo are tied and keep their order
top3 = sales sort amount desc limit 3

# Several keys, and each can be an expression
by_region = sales sort region, amount desc

# Sort alone keeps every row, limit alone keeps the first rows
cheapest = sales sort amount
first_two = sales limit 2

# They come last in a chain, and a reader can set the limit
n = 2
north_top = sales where region = "north" sort amount desc limit n

# After with and by too; what follows sees only the kept rows
total_top = sum(top3.amount)
shares = top3 with share = amount / total_top sort share desc, rep limit 2
per_region = sales by region sort region desc limit 1
`,z_=`# A name followed by ( is not a function the language has: say so, instead of an unexpected bracket
foo(100)
x = 3 + foo(1, 2)
y = sum(1, 2)
`,K_=`# verify(condition) checks the document. It goes on a line of its own and defines nothing.
owners = table
  name, share
  Anna, 60%
  Bo, 40%

verify(sum(owners.share) = 100%)

# A failed check is an error on its own line; nothing else is affected
verify(sum(owners.share) > 120%)
total = sum(owners.share)
verify(total <> 1)
verify(sum(owners.share) = 90%)

# A check that can't be calculated, or isn't true/false, is an error too, never a pass
verify(nothing_here = 1)
verify(total + 1)
verify()

# Only as a whole line
ok = verify(total = 1)
1 + verify(total = 1)
`,U_=`# weekday_of gives a day of the week, 1 (Monday) to 7 (Sunday). A view shows it as the day's name;
# the number is the same in every calculation.
friday = 2024-03-15
weekday_number = weekday_of(friday)
sunday = weekday_of(2024-03-17)

# Moving a weekday by whole days keeps it a weekday while it lands on one
next_day = weekday_number + 1
previous = weekday_number - 2
earlier = 1 + weekday_number
wraps_over = sunday + 1
wraps_under = weekday_of(2024-03-11) - 1
seven_minus = 7 - weekday_number

# Everything else is a plain number
times = weekday_number * 2
ratio = weekday_number / 5
fraction = weekday_number + 0.5
difference = next_day - weekday_number
total = weekday_number + weekday_number
with_percent = weekday_number + 100%

# Passed through unchanged
later = max(weekday_number, next_day)
chosen = if(true, weekday_number, 0)

is_weekend = weekday_number > 5

expenses = table
  date,      amount
  2024-03-15, 100
  2024-03-16, 50

with_weekday = expenses
  with weekday  = weekday_of(date),
       next_day = weekday + 1,
       double   = weekday * 2
`,j_=`# \`with\` and \`rank\` can follow \`sort\` and \`limit\`: the columns see the rows in the order they were put in

payments = table
  date,       amount
  2026-10-05, 900
  2026-10-01, 12500
  2026-10-03, 2300

# the row number and a running total in date order
ledger = payments
  sort date
  with n = row, balance = sum(amount running)

# after a \`limit\` a column sees only the rows that were kept
top = payments sort amount desc limit 2 with so_far = sum(amount running)

placed = payments sort date limit 2 rank amount desc as place
`,G_=`incomes = table
  person, salary
  Anna, 42000
  Erik, 31000
  Maja, 0

expenses = table
  person, amount
  Anna, 12500
  Erik, 2300
  Anna, 900

total = sum(expenses.amount)
salary_total = sum(incomes.salary)

# in a with, the table's names are the current row; another table's columns are columns,
# so the aggregate adds up that table's matching rows (Maja has none: 0)
settlement = incomes
  with share         = salary / salary_total,
       owed          = share * total,
       paid          = sum(expenses.amount where expenses.person = incomes.person),
       expense_count = count(expenses.amount where expenses.person = incomes.person),
       balance       = paid - owed,
       non_negative  = max(0, balance)

# a column of the other table combined with this row's value
weighted = incomes
  with total_weighted = sum(expenses.amount * (incomes.salary / 1000))

# nothing to take the average of is an error in that row only
average = incomes
  with s = avg(expenses.amount where expenses.person = incomes.person)

# a one-argument aggregate needs a column: here salary is just this row's value
bad_aggregate = incomes
  with share = salary / sum(salary)

# on a column it is fine
salary_sum = sum(incomes.salary)
`,Y_=`t = table
  a, b
  1, 2
  3, 4

lst = 5
e1 = t with a = 5
e2 = t with
e3 = t with 5
e4 = 5 with x = 1

e5 = t
  with w = a,
       w = b

e6 = t with z = prev
e7 = t with y = nope
e8 = lst with x = 1
e9 = t with sort = 1

e10 = t
  with q = t

e11 = t
  with q = a
  sort q

bad = t with q = a / (b - 2)
bad_total = sum(bad.q)
`,J_=`# A looked-up row in a \`with\`, read by the columns after it
items = table
  item,  price, unit
  flour, 12,    kg
  milk,  15,    l

order = table
  item,  qty
  flour, 2
  milk,  3
  salt,  1

priced = order with hit = lookup items where items.item = order.item,
  cost = qty * hit.price,
  unit = hit.unit

# the same as separate steps
stepped = order where qty < 3
  with hit = lookup items where items.item = order.item
  with cost = qty * hit.price
`,X_=`ws = table
  name, w
  Anna, 70
  Bo,   60
  Cia,  70

h = 1.8

# every row is kept, in order, and equal values stay separate
bmi_all = ws with bmi = w / h / h

# a with can be followed by where, which sees the new column
tall = ws with bmi = w / h / h where bmi > 21

expenses = table
  person, amount
  John, 2000
  Jane, 1200
  John, 800

amount_total = sum(expenses.amount)   # a total over the table is a line of its own

shares = expenses
  with share = amount / amount_total,
       pct   = share * 100

budget = table
  dept, limit
  Sales, 500
  Ops, 100

costs = table
  dept, amount
  Sales, 300
  Ops, 150
  Sales, 400

# a lookup for each row, without grouping first
vs_budget = costs
  with limit = lookup budget.limit where budget.dept = costs.dept,
       over  = amount > limit

t = table
  a, b
  10, 2
  5, 0
  8, 4

# if only takes one branch for each row, so the division by zero never happens
safe = t with q = if(b = 0, 0, a / b)

account = table
  text, amount
  Salary, 5000
  Rent, -1200
  Groceries, -800

# prev and row work as in a series
with_balance = account
  with balance  = if(row = 1, amount, prev + amount),
       movement = if(row = 1, 0, amount - prev.amount),
       row_no   = row

# several columns after one with, separated by commas: the same as one with each, so a later one sees the earlier
sized = t with half = a / 2, double = a * 2, both = half + double
`,Q_=`# A household budget against what was actually spent, month by month
# See where you overspend, which budgets go unused and what is left to save.
# Add a payment or change a limit and everything below recalculates.

@sheet Plan

@note The date the budget is read at: the month it falls in is still running
@options 2026-11-25, 2026-12-05
today = 2026-11-11

@note What comes in each month
@options 45000, 52000
income = 48000

@note The monthly limit for each category
budget = table
  category, cap
  rent, 12500
  groceries, 6000
  transport, 1800
  eating out, 1500
  leisure, 2000
  subscriptions, 600

@note How much to put aside each month
@options 5000, 10000
savings_goal = 8000

@note What the limits add up to per month, and what is left of the income if every limit is used and the goal is met
budget_total = sum(budget.cap)
unplanned = income - budget_total - savings_goal

verify(unplanned >= 0)

@sheet Actuals

@note Everything that was paid, August to today (savings are not in here: what is left of the income is what is saved)
spending = table
  date, category, amount
  2026-08-01, rent, 12500
  2026-08-03, groceries, 1450
  2026-08-07, transport, 790
  2026-08-09, eating out, 420
  2026-08-14, groceries, 1980
  2026-08-18, leisure, 1100
  2026-08-25, subscriptions, 549
  2026-09-01, rent, 12500
  2026-09-04, groceries, 2210
  2026-09-10, transport, 790
  2026-09-12, eating out, 980
  2026-09-15, groceries, 1620
  2026-09-19, leisure, 2650
  2026-09-25, subscriptions, 549
  2026-10-01, rent, 12500
  2026-10-02, groceries, 2380
  2026-10-06, eating out, 1840
  2026-10-11, groceries, 1790
  2026-10-17, transport, 1650
  2026-10-24, leisure, 1300
  2026-10-25, subscriptions, 549
  2026-10-27, groceries, 2205
  2026-11-01, rent, 12500
  2026-11-03, groceries, 1870
  2026-11-06, eating out, 760
  2026-11-08, transport, 790

@note The amount per month and category, with the limit and the difference (positive: over the limit). Over the limit is red, within 10% of it amber, with a rule between the months
@divide month
@filter category
per_category = spending by month = month_start(date), category
  with spent   = sum(amount),
       cap     = lookup budget.cap where budget.category = spending.category,
       over    = spent - cap,
       __color = if(over > 0, "bad", over > -cap * 10%, "warn", "ok")

@note The same as a grid: a row per month and a column per category, 0 where nothing was paid
@chart bar
grid = spending by month = month_start(date) across category
  with sum(amount) otherwise 0

@sheet Months

@note What stays of the income, month by month and added up, against the goal for the same months
@chart line
saved = per_month
  with account = sum(left running),
       goal    = sum(savings_goal running)
  keep month, account, goal

@note Per month: what was spent against what the budget allows, and what is left of the income. The running month is only so far. Over is red, and a month that leaves less than the savings goal is red too
@total spent, left
per_month = spending by month = month_start(date)
  with spent        = sum(amount),
       allowed      = budget_total,
       over         = spent - allowed,
       left         = income - spent,
       __color_over = if(over > 0, "bad", "ok"),
       __color_left = if(left >= savings_goal, "good", "bad")

@sheet Categories

@note The three categories furthest over their limit
worst = by_category
  limit 3

@note How many months the budget has run, the running one included
months_gone = count(per_month.month)

@note Each category over the whole period: spent, what the limit allows for the months so far, and the difference. Biggest overspend first
by_category = spending by category
  with spent   = sum(amount),
       allowed = (lookup budget.cap where budget.category = spending.category) * months_gone,
       over    = spent - allowed
  sort over desc

@note How many months each category went over its limit
overruns = per_category by category
  with months_over = count(over where over > 0)
  sort months_over desc

@note The categories that stayed within their limit every month
within = overruns where months_over = 0
`,Z_=`# What it costs to own a car in a Swedish city (SEK)
# Compare three models side by side, or pick one to see its full breakdown.
# Change any number and everything below recalculates.

compare = grouped
  with yearly_cost  = value_loss + energy + fixed + city,
       monthly_cost = yearly_cost / 12,
       cost_per_km  = yearly_cost / km_per_year
  keep model, price, yearly_cost, monthly_cost, cost_per_km
  sort yearly_cost

# The models: what differs from car to car
cars = table
  model, price, resale_share, l_per_100km, kwh_per_100km, insurance, vehicle_tax, service, tyre_set_price
  Golf, 350_000, 45%, 6.5, 0, 7_000, 1_500, 4_500, 6_500
  "Volvo V60 hybrid", 560_000, 50%, 2, 10, 9_000, 1_000, 5_500, 9_000
  "Polestar 2", 480_000, 50%, 0, 18, 9_500, 360, 3_000, 11_000

# The same for every car
@note How long you keep it
years = 5

@note What the money would earn elsewhere (or the loan interest), per year
capital_rate = 4%

km_per_year = 12_000

@note kr per litre
fuel_price = 17.5

@note kr per kWh, charging at home
power_price = 2.5

@note Trängselskatt (Stockholm, Göteborg), 0 elsewhere
congestion_per_year = 1_200

@note Besiktning, averaged over the years
inspection_per_year = 400

@note Wear and unplanned repairs
repairs_per_year = 3_000

washing_per_year = 1_000

# Parking in the city
@note Garage or reserved spot at home
garage_per_month = 1_500

@note Visitor and street parking elsewhere
street_per_month = 300

parking_per_year = (garage_per_month + street_per_month) * 12

# Tyres: two changeovers a year, a storage place, and the sets wearing out
@note One wheel change at a workshop
changeover_price = 600

changeovers_per_year = 2

@note Däckhotell, per year
tyre_storage = 800

@note Each set is only on the car half of the year
tyre_set_life_years = 8

# Every cost of every model, a year at a time
@hidden
per_model = cars
  with depreciation = price * (1 - resale_share) / years,
       interest     = price * (1 + resale_share) / 2 * capital_rate,
       energy       = km_per_year / 100 * (l_per_100km * fuel_price + kwh_per_100km * power_price),
       congestion   = congestion_per_year,
       inspection   = inspection_per_year,
       repairs      = repairs_per_year,
       washing      = washing_per_year,
       parking      = parking_per_year,
       tyres        = changeover_price * changeovers_per_year + tyre_storage + 2 * tyre_set_price / tyre_set_life_years

# All models side by side
@hidden
grouped = per_model
  with value_loss = depreciation + interest,
       fixed      = insurance + vehicle_tax + inspection + service + repairs + washing + tyres,
       city       = parking + congestion

@chart bar
parts = grouped keep model, value_loss, energy, fixed, city

# One model in detail
@options cars.model
@picker
car = "Golf"

@hidden
chosen = lookup per_model where per_model.model = car

buying_price = chosen.price

@note What you get back when you sell it
resale_value = chosen.price * chosen.resale_share

# Each cost of the chosen car on a row of its own
@total per_year
breakdown = per_model
  where model = car
  down item, per_year from depreciation, interest, energy, congestion, insurance,
    vehicle_tax, inspection, service, repairs, washing, parking, tyres
  keep item, per_year
  sort per_year desc

yearly = sum(breakdown.per_year)
monthly = yearly / 12
per_km = yearly / km_per_year
total_over_ownership = yearly * years
`,e2=`# The books of a small consultancy (SEK)
# What customers still owe and how late it is, VAT per quarter, the biggest customer and a price by quantity.
# Change an invoice or a payment and everything below recalculates.

@note Who the biggest customer is
top_customer = lookup per_customer.customer where per_customer.revenue = largest

@note How many invoices, and how much money, are in each aging bucket
@total invoice_count, outstanding_total
per_bucket = aged by bucket
  with invoice_count     = count(),
       outstanding_total = sum(outstanding)

@note The date the aging is measured from
today = 2026-10-27

@note What we have invoiced, with the VAT rate of each invoice
invoices = table
  number, customer, date, net, vat
  1001, Acme, 2026-07-03, 20000, 25%
  1002, Borg, 2026-07-28, 8000, 25%
  1003, Acme, 2026-08-15, 12000, 25%
  1004, Cirrus, 2026-09-01, 5000, 6%
  1005, Borg, 2026-09-20, 15000, 25%
  1006, Dahl, 2026-10-10, 7000, 12%

@note What customers have paid so far, by invoice number
payments = table
  invoice, date, amount
  1001, 2026-08-01, 25000
  1002, 2026-09-30, 5000
  1004, 2026-10-02, 5300

@note Every invoice with its gross amount, due date (30 days) and what is still unpaid: the invoice minus its payments (an invoice nobody has paid has no payment rows, so 0 paid)
@total gross, paid, outstanding
@filter customer
open_invoices = invoices
  with gross       = net * (1 + vat),
       due         = date + 30 days,
       paid        = sum(payments.amount where payments.invoice = invoices.number),
       outstanding = gross - paid

@note The aging buckets: each starts at the number of days overdue given in from_days (0 is not yet due)
buckets = table
  from_days, bucket
  0, not due
  1, 1-30
  31, 31-60
  61, 60+

@note The invoices that still have something to pay, with the days overdue and the bucket they fall in: the last bucket whose start it has passed (the buckets are in order)
@total outstanding
aged = open_invoices where outstanding > 0
  with days_overdue = max(today - due, 0),
       bucket       = last(buckets.bucket where buckets.from_days <= days_overdue)

# VAT per quarter
@note The VAT we have charged, per month
@total vat_amount
vat_per_month = invoices by m = month_start(date)
  with vat_amount = sum(net * vat)

@note The VAT we have charged, per quarter
@total vat_amount
vat_per_quarter = invoices by q = quarter_start(date)
  with vat_amount = sum(net * vat)

# top customer
@note Revenue per customer, before VAT
@total revenue
per_customer = invoices by customer
  with revenue = sum(net)

@note The revenue of our biggest customer
largest = max(per_customer.revenue)

@note Unit price by quantity: the last row whose from_quantity is reached applies (the rows are in order)
tiers = table
  from_quantity, price
  1, 1000
  10, 900
  50, 800

@note How many units are being quoted
quantity = 23

@note The unit price for that quantity
price = last(tiers.price where tiers.from_quantity <= quantity)

`,t2=`# A couple splits their shared costs in proportion to their incomes
# See what each of you has paid, what your share is and who owes whom.
# Add an expense or change a salary and everything below recalculates.

@note Each person's share of the costs in proportion to their salary, what they paid, and the balance (positive: paid more than their share, in green; amber: still owes)
settlement = incomes
  with share           = salary / salary_total,
       owed            = share * total,
       paid            = sum(expenses.amount where expenses.person = incomes.person),
       balance         = paid - owed,
       __color_balance = if(balance < 0, "warn", balance > 0, "good", "ok")

@note The monthly salary of each person
incomes = table
  person, salary
  Anna, 42000
  Erik, 31000

# the monthly limit per category; the expenses below pick their categories from it
@note The monthly limit for each category
budget = table
  category, cap
  rent, 12500
  groceries, 5000
  electricity, 1500
  childcare, 1000

@note The shared expenses over October and November
@options person incomes.person
@options category budget.category
expenses = table
  date, person, category, amount
  2026-10-01, Anna, rent, 12500
  2026-10-03, Erik, groceries, 2300
  2026-10-05, Anna, electricity, 900
  2026-10-12, Erik, groceries, 1850.50
  2026-10-20, Anna, childcare, 1200
  2026-11-01, Anna, rent, 12500
  2026-11-04, Erik, groceries, 3100
  2026-11-15, Erik, electricity, 950

@note Everything the couple has spent together
total = sum(expenses.amount)

@note Both salaries together
salary_total = sum(incomes.salary)

@note Spending per month and category against the monthly limit (positive: over the limit, in red)
@divide month
per_month = expenses by month = month_start(date), category
  with sum_amount = sum(amount),
       cap        = lookup budget.cap where budget.category = expenses.category,
       over       = sum_amount - cap,
       __color    = if(over > 0, "bad", "ok")

@note The most anyone is owed: the person who has paid the most beyond their share
largest_balance = max(settlement.balance)

@note Every payment in the order it was made
@total amount
@filter person
payments = expenses sort date
`,n2=`# A mortgage with amortisation rules and a rate that changes over time, and a savings goal
# See what the loan costs month by month and how long it takes to save a down payment.
# Change any number and everything below recalculates.

@note All the interest paid over the life of the loan
total_interest = sum(schedule.interest_cost)

@note How many months until the down payment is reached
months_to_goal = min(savings.month where savings.balance >= goal)

@note What the home is worth
property_value = 4_000_000

@note The amount borrowed
loan = 2_900_000

@note The first month of the loan
start = 2026-11-01

@note The household income before tax, for the debt-to-income rule
gross_annual_income = 900_000

@note The loan as a multiple of income: above 4.5, extra amortisation is required
debt_to_income = loan / gross_annual_income

@note The interest rate by date: the latest row that has started applies
rates = table
  valid_from, rate
  2026-11-01, 4.25%
  2027-05-01, 3.6%
  2028-01-01, 3.1%

@note The loan month by month: amortisation by loan-to-value, interest at the rate in force, and the tax deduction on the interest
schedule = month 1..360
  with date           = add_months(start, row - 1),
       balance_open   = if(row = 1, loan, prev.balance_close),
       ltv            = balance_open / property_value,
       required_rate  = if(ltv > 0.7, 0.02, if(ltv > 0.5, 0.01, 0)),
       extra_rate     = if(debt_to_income > 4.5, 0.01, 0),
       amortisation   = loan * (required_rate + extra_rate) / 12,
       applies_from   = max(rates.valid_from where rates.valid_from <= date),
       r              = lookup rates.rate where rates.valid_from = applies_from,
       interest_cost  = balance_open * r / 12,
       balance_close  = balance_open - amortisation,
       # interest deduction: 30% up to 100k/year, 21% above; needs interest so far this calendar year
       interest_ytd   = if(row = 1, interest_cost, if(year_of(date) = year_of(prev.date), prev + interest_cost, interest_cost)),
       # monthly credit = deduction on the YEAR's interest so far minus what was already credited
       deduction_ytd  = if(interest_ytd <= 100000, 0.3 * interest_ytd, 30000 + 0.21 * (interest_ytd - 100000)),
       deduction      = if(row = 1, deduction_ytd, if(year_of(date) = year_of(prev.date), deduction_ytd - prev.deduction_ytd, deduction_ytd)),
       cost_after_tax = amortisation + interest_cost - deduction

@note The first month the loan is at most half the value of the home
first_below_50 = min(schedule.month where schedule.ltv <= 0.5)

@note What is still owed after five years
year_5 = lookup schedule.balance_close where schedule.month = 60

# savings goal: months until the down payment is reached
@note The down payment to save for
goal = 600_000

@note What has been saved already
saved = 120_000

@note What is put aside each month
monthly_saving = 8_000

@note The yearly return on the savings
return_rate = 5%

@note The savings month by month, with monthly interest on top of what is put aside
savings = month 0..240
  with balance = if(row = 1, saved, prev * (1 + return_rate / 12) + monthly_saving)

`,i2=`# A small project: tasks, who owns them and how long they take
# See the progress, what is late, everyone's workload and what is left of the budget.
# Change a task and everything below recalculates.

@sheet Plan

@note How much of the project is done, by hours
progress = hours_done / total_hours

@note The date the tracker is read at
@options 2026-11-18, 2026-11-25
today = 2026-11-11

@note What one hour of work costs
@options 750, 1100
hourly_rate = 900

@note The team: how many hours each person has per week
team = table
  person, hours_per_week
  Anna, 32
  Erik, 40
  Maja, 20

@note Every task with its owner, estimate in hours, share done and due date
tasks = table
  id, task, owner, estimate, done, due
  1, Wireframes, Maja, 24, 100%, 2026-10-30
  2, Data model, Erik, 32, 100%, 2026-11-06
  3, API, Erik, 60, 70%, 2026-11-13
  4, Login, Anna, 28, 40%, 2026-11-10
  5, Dashboard, Anna, 48, 10%, 2026-11-27
  6, Reports, Maja, 36, 0%, 2026-12-04
  7, Launch plan, Maja, 12, 0%, 2026-12-11

@note The tasks with their status, the days to the due date (negative: late) and the cost of the hours left. Done rows are green, late ones red, and a due date within three days is amber
plan = tasks
  with status            = if(done = 100%, "done", due < today, "late", done > 0%, "in progress", "not started"),
       days_left         = due - today,
       hours_left        = estimate * (1 - done),
       cost_left         = hours_left * hourly_rate,
       __color           = if(status = "done", "good", status = "late", "bad", "ok"),
       __color_days_left = if(status = "done", "ok", days_left < 0, "bad", days_left <= 3, "warn", "ok")

@note How many tasks, hours and hours left there are in each status
per_status = plan by status
  with tasks = count(),
       hours = sum(estimate),
       left  = sum(hours_left)
  sort left desc

@note The unfinished tasks that are late, the most overdue first
late = plan where status = "late"
  keep task, owner, due, days_left
  sort days_left

@note The hours left per person, and how many weeks that is at their weekly hours: over two weeks is amber, over three red
workload = plan by owner
  with hours_left_sum = sum(hours_left),
       weeks          = hours_left_sum / (lookup team.hours_per_week where team.person = plan.owner),
       __color_weeks  = if(weeks > 3, "bad", weeks > 2, "warn", "ok")
  sort weeks desc

@note The unfinished tasks in the order they are due
@filter owner
open_tasks = plan where hours_left > 0
  sort due

@note The hours left task by task, adding up as the due dates pass
@chart bar
burn = open_tasks
  with cumulative_hours = sum(hours_left running)
  keep task, hours_left, cumulative_hours

@note The tasks ranked by the hours still to do, within each owner
by_owner = plan rank hours_left desc per owner as place
  keep owner, task, hours_left, place
  sort owner, place

# totals
total_hours = sum(tasks.estimate)
hours_done = sum(tasks.estimate * tasks.done)

@note The busiest person, by weeks of work left
busiest = lookup workload.owner where workload.weeks = max(workload.weeks)

verify(sum(tasks.done) <= count(tasks.id))

@sheet Budget

budget_left = budget - total_cost_left

@note Whether the work left fits in the budget
fits = if(budget_left >= 0, "yes", "no")

@note The budget for the whole project
budget = 400_000

@note What the work left costs, per person
cost_per_owner = plan by owner
  with cost = sum(cost_left)
  sort cost desc

@note What all the work left will cost, and what that leaves of the budget
total_cost_left = sum(plan.cost_left)

verify(budget_left >= 0)
`;function Ud(i){return Object.entries(i).map(([e,t])=>({name:e.split("/").pop().replace(/\.snurra$/,""),text:t})).sort((e,t)=>e.name.localeCompare(t.name))}const s2=Ud(Object.assign({"../../../examples/any-all-errors.snurra":Mx,"../../../examples/any-all.snurra":Ex,"../../../examples/any-order.snurra":Tx,"../../../examples/append-errors.snurra":Lx,"../../../examples/append.snurra":Dx,"../../../examples/bare-expressions.snurra":Ox,"../../../examples/blanks-left-out.snurra":Rx,"../../../examples/block-after-chain-errors.snurra":Bx,"../../../examples/block-after-chain.snurra":Ix,"../../../examples/broken-line.snurra":Nx,"../../../examples/by-across.snurra":Px,"../../../examples/by-block.snurra":Wx,"../../../examples/by-keys.snurra":Hx,"../../../examples/chart-keep-drop.snurra":Fx,"../../../examples/complete-errors.snurra":Vx,"../../../examples/complete.snurra":$x,"../../../examples/cross-errors.snurra":qx,"../../../examples/cross.snurra":zx,"../../../examples/currency-errors.snurra":Kx,"../../../examples/currency.snurra":Ux,"../../../examples/dates-basics.snurra":jx,"../../../examples/dates-errors.snurra":Gx,"../../../examples/dates-invoices.snurra":Yx,"../../../examples/dates-units-errors.snurra":Jx,"../../../examples/dates-units.snurra":Xx,"../../../examples/derived-table-names.snurra":Qx,"../../../examples/down-errors.snurra":Zx,"../../../examples/down.snurra":ek,"../../../examples/expression-lines-errors.snurra":tk,"../../../examples/expression-lines.snurra":nk,"../../../examples/first-last.snurra":ik,"../../../examples/function-names.snurra":sk,"../../../examples/given.snurra":rk,"../../../examples/global.snurra":ok,"../../../examples/hints-above.snurra":lk,"../../../examples/hints-chart-cell-errors.snurra":ak,"../../../examples/hints-chart.snurra":hk,"../../../examples/hints-default.snurra":ck,"../../../examples/hints-divide.snurra":uk,"../../../examples/hints-filter.snurra":fk,"../../../examples/hints-hidden.snurra":dk,"../../../examples/hints-note.snurra":pk,"../../../examples/hints-picker.snurra":mk,"../../../examples/hints-sticky.snurra":gk,"../../../examples/hints-subtotal.snurra":bk,"../../../examples/hints-total.snurra":wk,"../../../examples/if-chain-errors.snurra":yk,"../../../examples/if-chain.snurra":vk,"../../../examples/infinity.snurra":xk,"../../../examples/input-drafts.snurra":kk,"../../../examples/is-blank.snurra":_k,"../../../examples/keep-after-sort-errors.snurra":Sk,"../../../examples/keep-after-sort.snurra":Ck,"../../../examples/keep-drop-errors.snurra":Ak,"../../../examples/keep-drop.snurra":Mk,"../../../examples/limit-by.snurra":Ek,"../../../examples/limit-errors.snurra":Tk,"../../../examples/limit-per-errors.snurra":Lk,"../../../examples/limit-per.snurra":Dk,"../../../examples/limit-with.snurra":Ok,"../../../examples/lookup-otherwise.snurra":Rk,"../../../examples/math-functions.snurra":Bk,"../../../examples/median-month-end.snurra":Ik,"../../../examples/meta-color-cell.snurra":Nk,"../../../examples/meta-color.snurra":Pk,"../../../examples/meta-reserved.snurra":Wk,"../../../examples/mod.snurra":Hk,"../../../examples/mode.snurra":Fk,"../../../examples/months.snurra":Vk,"../../../examples/mortgage.snurra":$k,"../../../examples/names-and-case.snurra":qk,"../../../examples/number-literals.snurra":zk,"../../../examples/options-column.snurra":Kk,"../../../examples/options-table.snurra":Uk,"../../../examples/options.snurra":jk,"../../../examples/percent-function.snurra":Gk,"../../../examples/percent-with-zero.snurra":Yk,"../../../examples/percents.snurra":Jk,"../../../examples/pmt-npv.snurra":Xk,"../../../examples/precedence.snurra":Qk,"../../../examples/private-columns-errors.snurra":Zk,"../../../examples/private-columns.snurra":e_,"../../../examples/quarters.snurra":t_,"../../../examples/range-step-errors.snurra":n_,"../../../examples/range-step.snurra":i_,"../../../examples/range-with.snurra":s_,"../../../examples/rank-errors.snurra":r_,"../../../examples/rank.snurra":o_,"../../../examples/replace-blank-errors.snurra":l_,"../../../examples/replace-blank.snurra":a_,"../../../examples/reserved-words.snurra":h_,"../../../examples/rounding.snurra":c_,"../../../examples/running-errors.snurra":u_,"../../../examples/running.snurra":f_,"../../../examples/series-compound.snurra":d_,"../../../examples/series-errors.snurra":p_,"../../../examples/series-loan.snurra":m_,"../../../examples/series-prev.snurra":g_,"../../../examples/sheets.snurra":b_,"../../../examples/short-circuit.snurra":w_,"../../../examples/sort-by-block.snurra":y_,"../../../examples/sort-edge-cases.snurra":v_,"../../../examples/sort-errors.snurra":x_,"../../../examples/step-lines-errors.snurra":k_,"../../../examples/step-lines.snurra":__,"../../../examples/table-ambiguity.snurra":S_,"../../../examples/table-booleans.snurra":C_,"../../../examples/table-cells.snurra":A_,"../../../examples/table-computed-errors.snurra":M_,"../../../examples/table-computed.snurra":E_,"../../../examples/table-errors.snurra":T_,"../../../examples/table-named-like-its-column.snurra":L_,"../../../examples/tables.snurra":D_,"../../../examples/team-budget.snurra":O_,"../../../examples/template-text-errors.snurra":R_,"../../../examples/template-text.snurra":B_,"../../../examples/text-case-errors.snurra":I_,"../../../examples/text-case.snurra":N_,"../../../examples/text-functions-errors.snurra":P_,"../../../examples/text-functions.snurra":W_,"../../../examples/today-bad-host.snurra":H_,"../../../examples/today-from-host.snurra":F_,"../../../examples/today-missing.snurra":V_,"../../../examples/today-pinned.snurra":$_,"../../../examples/top-n.snurra":q_,"../../../examples/undefined-function.snurra":z_,"../../../examples/verify.snurra":K_,"../../../examples/weekdays.snurra":U_,"../../../examples/with-after-sort.snurra":j_,"../../../examples/with-cross-table.snurra":G_,"../../../examples/with-errors.snurra":Y_,"../../../examples/with-lookup-rows.snurra":J_,"../../../examples/with.snurra":X_})),jd=Ud(Object.assign({"../../../showcases/budget-vs-actuals.snurra":Q_,"../../../showcases/car-ownership.snurra":Z_,"../../../showcases/consultancy.snurra":e2,"../../../showcases/household-split.snurra":t2,"../../../showcases/mortgage-savings.snurra":n2,"../../../showcases/project-tracker.snurra":i2})),Gd={"household-split":{title:"Household split",about:"Split shared costs by income"},"car-ownership":{title:"Car ownership",about:"What a car really costs to own"},"budget-vs-actuals":{title:"Budget vs actuals",about:"Spending against a budget"},"mortgage-savings":{title:"Mortgage and savings",about:"A mortgage and a savings goal"},"project-tracker":{title:"Project tracker",about:"Tasks, deadlines and workload"},consultancy:{title:"Consultancy",about:"Invoices, unpaid bills and VAT"}},ac=i=>Object.keys(Gd).indexOf(i);function r2(i,e,t){i.replaceChildren(...[...e].sort((n,s)=>ac(n.name)-ac(s.name)).map(n=>{const s=Gd[n.name],r=document.createElement("button");r.type="button",r.className="welcome-choice";const o=document.createElement("strong");o.textContent=(s==null?void 0:s.title)??n.name;const l=document.createElement("span");return l.textContent=(s==null?void 0:s.about)??"",r.append(o,l),r.addEventListener("click",()=>t(n)),r}))}const o2="https://api.frankfurter.dev/v2/rates?providers=ecb&base=EUR",l2=8e3,a2=16*60+15,h2=864e5,Yd=i=>new Date(i).toISOString().slice(0,10),_i=(i,e)=>Yd(Date.parse(i)+e*h2);function Jd(i){const e=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(i),t=n=>e.find(s=>s.type===n).value;return{date:`${t("year")}-${t("month")}-${t("day")}`,minutes:Number(t("hour"))*60+Number(t("minute"))}}function c2(i){const e=i%19,t=Math.floor(i/100),n=i%100,s=(19*e+t-Math.floor(t/4)-Math.floor((t-Math.floor((t+8)/25)+1)/3)+15)%30,r=(32+2*(t%4)+2*Math.floor(n/4)-s-n%4)%7,o=Math.floor((e+11*s+22*r)/451);return Yd(Date.UTC(i,Math.floor((s+r-7*o+114)/31)-1,(s+r-7*o+114)%31+1))}function Xd(i){const e=new Date(`${i}T00:00:00Z`).getUTCDay();if(e===0||e===6||["01-01","05-01","12-25","12-26"].includes(i.slice(5)))return!1;const t=c2(Number(i.slice(0,4)));return i!==_i(t,-2)&&i!==_i(t,1)}function u2(i,e){const{date:t,minutes:n}=Jd(i),s=Xd(t)&&n<a2?_i(t,-1):t;return s<e?s:e}function f2(i){const e=new Map;for(const{quote:t,date:n,rate:s}of i){if(typeof t!="string"||typeof n!="string"||typeof s!="number"||!(s>0))continue;let r=e.get(t);r||e.set(t,r=new Map),r.set(n,String(s))}return e}async function d2(i,e,t=new Date,n=fetch){const s=[],r=new Map,o=new Map;for(const a of e)o.set(a.date,[...o.get(a.date)??[],a]);const l=Jd(t).date;return await Promise.all([...o].map(async([a,h])=>{const c=(p,m)=>r.set(Ac(p),m),u=p=>c(p,`The rate for ${p.currency} on ${a} isn't published yet.`);if(a>l)return void h.forEach(u);const f=[...new Set([i,...h.map(p=>p.currency)])].filter(p=>p!=="EUR");let d;try{const p=`${o2}&from=${_i(a,-Cr)}&to=${a}&quotes=${f.join(",")}`,m=await n(p,{signal:AbortSignal.timeout(l2)});if(!m.ok)throw new Error(String(m.status));d=f2(await m.json())}catch{return void h.forEach(p=>c(p,"Couldn't fetch the rate. Check the connection and try again."))}for(const p of h){const m=[p.currency,i].filter(b=>b!=="EUR");let g;for(let b=0;b<=Cr&&g===void 0;b++){const x=_i(a,-b);m.every(y=>{var v;return(v=d.get(y))==null?void 0:v.has(x)})&&(g=x)}if(g!==a&&a===l&&Xd(a))u(p);else if(g===void 0){const b=m.find(x=>{var y;return!((y=d.get(x))!=null&&y.size)})??p.currency;c(p,`ECB has no ${b} rate in the ${Cr} days up to ${a}. Add the row by hand, with \`published\` empty.`)}else{const b=x=>x==="EUR"?null:d.get(x).get(g);s.push({currency:p.currency,date:a,rate:Ip(b(i),b(p.currency)),published:g})}}})),s.sort((a,h)=>a.date.localeCompare(h.date)||a.currency.localeCompare(h.currency)),{rows:s,failures:r}}const Qd={AE:"AED",AR:"ARS",AT:"EUR",AU:"AUD",BD:"BDT",BE:"EUR",BG:"EUR",BR:"BRL",CA:"CAD",CH:"CHF",CL:"CLP",CN:"CNY",CO:"COP",CY:"EUR",CZ:"CZK",DE:"EUR",DK:"DKK",EE:"EUR",EG:"EGP",ES:"EUR",FI:"EUR",FR:"EUR",GB:"GBP",GR:"EUR",HK:"HKD",HR:"EUR",HU:"HUF",ID:"IDR",IE:"EUR",IL:"ILS",IN:"INR",IS:"ISK",IT:"EUR",JP:"JPY",KE:"KES",KR:"KRW",LT:"EUR",LU:"EUR",LV:"EUR",MA:"MAD",MT:"EUR",MX:"MXN",MY:"MYR",NG:"NGN",NL:"EUR",NO:"NOK",NZ:"NZD",PE:"PEN",PH:"PHP",PK:"PKR",PL:"PLN",PT:"EUR",RO:"RON",RS:"RSD",RU:"RUB",SA:"SAR",SE:"SEK",SG:"SGD",SI:"EUR",SK:"EUR",TH:"THB",TR:"TRY",TW:"TWD",UA:"UAH",US:"USD",VN:"VND",ZA:"ZAR"},p2={AE:"Asia/Dubai",AR:"America/Buenos_Aires America/Cordoba",AT:"Europe/Vienna",BD:"Asia/Dhaka Asia/Dacca",AU:"Australia/Sydney Australia/Melbourne Australia/Brisbane Australia/Perth Australia/Adelaide Australia/Darwin Australia/Hobart Australia/Canberra",BE:"Europe/Brussels",BG:"Europe/Sofia",CH:"Europe/Zurich",CL:"America/Santiago",CO:"America/Bogota",BR:"America/Sao_Paulo America/Manaus America/Fortaleza America/Recife America/Belem America/Bahia",CA:"America/Toronto America/Vancouver America/Edmonton America/Winnipeg America/Halifax America/St_Johns America/Regina America/Montreal",CN:"Asia/Shanghai Asia/Urumqi",CY:"Asia/Nicosia Europe/Nicosia",CZ:"Europe/Prague",DE:"Europe/Berlin",DK:"Europe/Copenhagen",EE:"Europe/Tallinn",EG:"Africa/Cairo",ES:"Europe/Madrid Atlantic/Canary",FI:"Europe/Helsinki",FR:"Europe/Paris",GB:"Europe/London",GR:"Europe/Athens",HK:"Asia/Hong_Kong",HR:"Europe/Zagreb",HU:"Europe/Budapest",ID:"Asia/Jakarta Asia/Makassar Asia/Jayapura",IE:"Europe/Dublin",IL:"Asia/Jerusalem Asia/Tel_Aviv",IN:"Asia/Kolkata Asia/Calcutta",IS:"Atlantic/Reykjavik",IT:"Europe/Rome",JP:"Asia/Tokyo",KE:"Africa/Nairobi",KR:"Asia/Seoul",LT:"Europe/Vilnius",LU:"Europe/Luxembourg",LV:"Europe/Riga",MA:"Africa/Casablanca",MT:"Europe/Malta",MY:"Asia/Kuala_Lumpur",NG:"Africa/Lagos",MX:"America/Mexico_City America/Monterrey America/Tijuana America/Cancun",NL:"Europe/Amsterdam",NO:"Europe/Oslo",NZ:"Pacific/Auckland",PE:"America/Lima",PH:"Asia/Manila",PK:"Asia/Karachi",PL:"Europe/Warsaw",PT:"Europe/Lisbon Atlantic/Azores Atlantic/Madeira",RO:"Europe/Bucharest",RS:"Europe/Belgrade",RU:"Europe/Moscow Asia/Yekaterinburg Asia/Novosibirsk Asia/Vladivostok",SA:"Asia/Riyadh",SE:"Europe/Stockholm",SG:"Asia/Singapore",SI:"Europe/Ljubljana",SK:"Europe/Bratislava",TH:"Asia/Bangkok",TR:"Europe/Istanbul",TW:"Asia/Taipei",UA:"Europe/Kyiv Europe/Kiev",US:"America/New_York America/Chicago America/Denver America/Los_Angeles America/Phoenix America/Anchorage America/Detroit America/Boise Pacific/Honolulu",VN:"Asia/Ho_Chi_Minh Asia/Saigon",ZA:"Africa/Johannesburg"},m2=new Map(Object.entries(p2).flatMap(([i,e])=>e.split(" ").map(t=>[t,Qd[i]])));function g2(i,e){const t=e===void 0?void 0:m2.get(e);if(t)return t;try{const n=new Intl.Locale(i).maximize().region;return n&&Qd[n]||""}catch{return""}}const ml="fetching rate…",Zd="press Enter to use the latest rate",ep=i=>i===ml||i===Zd,gt=(i,e)=>`${i}|${Ac(e)}`;function b2(i){const e=[...i.values()].filter(t=>t.state==="pending").length;return e===0?"":e===1?"Fetching rate…":"Fetching rates…"}function gl(i,e,t){return(i.needsRates??[]).some(n=>{var s,r;return((r=t.get(gt((s=e.rates)==null?void 0:s.currency,n)))==null?void 0:r.state)==="pending"})}function w2(i,e,t){const n=i.map(s=>{var r;return t.get(gt((r=e.rates)==null?void 0:r.currency,s))}).flatMap(s=>(s==null?void 0:s.state)==="failed"?[s.message]:[]);return n.length>0?[...new Set(n)].join(" "):`Rates are missing: ${i.map(s=>`${s.currency} on ${s.date}`).join(", ")}.`}function y2(i,e,t=0){var s;if(e.size===0&&!((s=i.undatedLines)!=null&&s.includes(t)))return i;const n=i.lines.map(r=>{var l;if(r.line===t&&r.kind==="error"&&((l=i.undatedLines)!=null&&l.includes(t)))return{...r,message:Zd};if(!r.needsRates)return r;if(gl(r,i,e)){if(r.kind==="error")return{...r,message:ml};if(r.kind==="value"&&r.role==="derived"){const{table:a,chart:h,filter:c,percent:u,...f}=r;return{...f,valueType:"text",display:ml}}return r}if(r.kind!=="error"||!r.message.startsWith("No rate for "))return r;const o=r.needsRates.map(a=>{var h;return e.get(gt((h=i.rates)==null?void 0:h.currency,a))}).find(a=>(a==null?void 0:a.state)==="failed");return(o==null?void 0:o.state)==="failed"?{...r,message:o.message}:r});return{...i,lines:n}}const vr=Ue.define(),bl=Ue.define(),tp=P.define(),vt=Z.define({create:()=>new Map,update(i,e){for(const t of e.effects)if(t.is(tp))return t.value;return i}}),np=P.define(),wl={lines:[],arrived:[],changed:!1,edited:!1},v2=i=>i.isUserEvent("input")&&!i.isUserEvent("input.paste")&&!i.isUserEvent("input.drop")||i.isUserEvent("delete"),xr=Z.define({create:()=>wl,update(i,e){for(const r of e.effects)if(r.is(np))return r.value;if(!e.docChanged)return i;if(e.annotation(vr))return wl;const t=i.lines.map(r=>e.changes.mapPos(r,-1)),n=i.arrived.map(r=>e.changes.mapPos(r,-1));if(e.annotation(bl)||e.isUserEvent("undo")||e.isUserEvent("redo"))return{lines:t,arrived:n,changed:i.changed,edited:!e.isUserEvent("undo")&&!e.isUserEvent("redo")&&i.edited};const s=v2(e)?t:e.isUserEvent("input")?n:void 0;return s&&e.changes.iterChangedRanges((r,o,l,a)=>{for(let h=e.newDoc.lineAt(l).number;h<=e.newDoc.lineAt(a).number;h++)s.push(e.newDoc.line(h).from)}),{lines:[...new Set(t)],arrived:[...new Set(n)],changed:!0,edited:!0}}});function js(i){const e=i.doc.lineAt(i.selection.main.head);return i.field(xr).lines.includes(e.from)?e.number:0}const x2=new RegExp("(?<![\\p{L}\\p{N}_])from_currency\\s*\\(","iu");function k2(i){let e=!1;function t(u=!1){if(e)return;const f=i.view(),{lines:d,arrived:p,changed:m,edited:g}=f.state.field(xr);if(!m)return;const{doc:b,selection:x}=f.state,y=u?b.lineAt(x.main.head).number:0,v=new Set(d.map(k=>b.lineAt(Math.min(k,b.length)).number)),w=v.has(y);if(v.delete(y),w&&v.size===0&&p.length===0){g&&!n(f.state,y)&&h();return}const S=p.map(k=>b.lineAt(Math.min(k,b.length)).number);f.dispatch({effects:np.of(w?{lines:[b.line(y).from],arrived:[],changed:!0,edited:g}:wl)}),o(f,v,S)}function n(u,f){const d=u.field(oe).latest.rates;return!!d&&f>=d.line&&f<=d.end}function s(u){var g;const{doc:f,selection:d}=u.state,p=f.lineAt(d.main.head);if(!d.main.empty||js(u.state)!==p.number||!((g=u.state.field(oe).latest.undatedLines)!=null&&g.includes(p.number)))return!1;const m=d.main.head-p.from;return wa(p.text).some(b=>m>=b)?(t(),!0):!1}function r(u){e||o(i.view(),new Set([u]))}function o(u,f,d=[]){e=!0;try{l(u,f,d)}finally{e=!1}h()}function l(u,f,d){var v;const{doc:p}=u.state,m=p.toString().split(`
`),g=u.state.field(oe).latest,b=(i.now??(()=>new Date))(),x=[],y=u2(b,Mn(b).today);for(const w of g.undatedLines??[]){const S=xc(m,w-1)+1;if([...f].some(k=>k>=w&&k<=S))for(let k=w;k<=S;k++)for(const R of wa(p.line(k).text))x.push({from:p.line(k).from+R,insert:`, ${y}`})}if(!g.rates&&[...f,...d].some(w=>w<=p.lines&&x2.test(p.line(w).text.replace(/#.*$/,"")))){const w=(v=i.ask(g2(typeof navigator>"u"?"":navigator.language,Intl.DateTimeFormat().resolvedOptions().timeZone)))==null?void 0:v.trim().toUpperCase();if(!w||!Np(w))return;const S=p.length===0||p.toString().endsWith(`

`)?"":p.toString().endsWith(`
`)?`
`:`

`;x.push({from:p.length,insert:`${S}rates in ${w} from ecb
  ${ya.join(", ")}`})}x.length>0&&u.dispatch({changes:x,annotations:[bl.of(!0),nl.of("full")],userEvent:"input.rates"})}function a(u){const f=i.view(),d=new Map(f.state.field(vt));u(d),f.dispatch({effects:[tp.of(d),br.of(null)]})}async function h(u=[]){var w;const f=i.view(),d=f.state.field(oe).latest,p=d.rates;if(!(p!=null&&p.currency)||p.source!=="ecb")return;const m=p.currency,g=new Set(u.map(S=>gt(m,S))),b=f.state.field(vt),x=(d.missingRates??[]).filter(S=>{const k=b.get(gt(m,S));return!k||k.state==="failed"&&g.has(gt(m,S))});if(x.length===0)return;a(S=>x.forEach(k=>S.set(gt(m,k),{state:"pending"})));const{rows:y,failures:v}=await d2(m,x,(w=i.now)==null?void 0:w.call(i),i.request);c(m,y),a(S=>{for(const k of x){const R=v.get(`${k.currency}|${k.date}`);R===void 0?S.delete(gt(m,k)):S.set(gt(m,k),{state:"failed",message:R})}})}function c(u,f){var N,D;const d=i.view(),{doc:p}=d.state,m=d.state.field(oe).latest,g=m.rates;if((g==null?void 0:g.currency)!==u)return;const b=new Set((m.missingRates??[]).map(B=>`${B.currency}|${B.date}`)),x=f.filter(B=>b.has(`${B.currency}|${B.date}`));if(x.length===0)return;const y=B=>p.line(B).text.replace(/#.*$/,"").trim();let v=g.line+1;for(;v<=g.end&&y(v)==="";)v++;const w=v<=g.end,S=w?y(v).split(",").map(B=>B.trim().toLowerCase()):[...ya],k=w&&((N=/^\s+/.exec(p.line(v).text))==null?void 0:N[0])||"  ",R=[];for(let B=v+1;B<=g.end;B++){if(y(B)==="")continue;const W=y(B).split(",").map(z=>z.trim());R.push({line:B,key:`${W[S.indexOf("date")]}|${(D=W[S.indexOf("currency")])==null?void 0:D.toUpperCase()}`})}const I=p.line(g.end).to,H=new Map;for(const B of x){const W=R.find(X=>X.key>`${B.date}|${B.currency}`);let z=I;if(W){let X=W.line;for(;X-1>v&&p.line(X-1).text.trim().startsWith("#");)X--;z=p.line(X).from}const ce=k+S.map(X=>B[X]??"").join(", ");H.set(z,[...H.get(z)??[],ce])}w||H.get(I).unshift(k+S.join(", ")),d.dispatch({changes:[...H].map(([B,W])=>({from:B,insert:B===I?`
${W.join(`
`)}`:`${W.join(`
`)}
`})),annotations:[bl.of(!0),nl.of("full")],userEvent:"input.rates"})}return{commit:t,enter:s,useLatest:r,retry:u=>h(u)}}function _2(i,e){const t=[];let n,s=0,r=0;for(;s<i.length||r<e.length;)if(s<i.length&&r<e.length&&i[s]===e[r])n=void 0,s++,r++;else if(s<i.length&&i[s]===" ")n||t.push(n={from:s,to:s,insert:""}),n.to=++s;else if(r<e.length&&e[r]===" ")n||t.push(n={from:s,to:s,insert:""}),n.insert+=" ",r++;else return;return t}function S2(i,e,t){const n=e.slice(0,t).trimEnd();return n===""||n.endsWith(",")?i:i.map(s=>s.insert===""&&s.from>=n.length&&s.from<t?{...s,from:Math.min(t,s.to)}:s)}const C2=$.transactionFilter.of(i=>{if(!i.docChanged)return i;const e=i.newDoc,t=new Set;i.changes.iterChangedRanges((a,h,c,u)=>{const f=e.lineAt(c).number,d=e.lineAt(Math.min(u,e.length)).number;for(let p=f;p<=d;p++)t.add(p-1)});const n=i.newSelection.main.head,s=e.lineAt(n),r=new Set;n>=s.from+s.text.trimEnd().length&&r.add(s.number-1);const o=Pp(e.toString().split(`
`),t,r);if(o.length===0)return i;const l=[];for(const a of o){const h=e.line(a.line+1);let c=_2(h.text,a.text)??[{from:0,to:h.length,insert:a.text}];h.number===s.number&&(c=S2(c,h.text,n-h.from));for(const u of c)l.push({from:h.from+u.from,to:h.from+u.to,insert:u.insert})}return[i,{changes:l,sequential:!0}]});function A2(i,e,t=Mn().today){if(i.key!==";"||!(i.ctrlKey||i.metaKey)||i.altKey)return;const n=i.target;if(n instanceof HTMLInputElement&&n.type==="text"&&!n.readOnly)n.setRangeText(t,n.selectionStart??n.value.length,n.selectionEnd??n.value.length,"end"),n.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"insertText",data:t}));else if(n instanceof Node&&e.contentDOM.contains(n))e.dispatch(e.state.replaceSelection(t),{userEvent:"input.type",scrollIntoView:!0});else return;i.preventDefault()}function M2(i,e){if(i==="boolean")return["true","false"].map(t=>({text:t,selected:e===t}))}const qn=i=>i.sheets.length>1;function ip(i,e){if(e===null)return 0;const t=e.toLowerCase();return Math.max(0,i.sheets.findIndex(n=>n.toLowerCase()===t))}const ha=(i,e)=>i.sheetOf[e-1]??0;function io(i,e){return qn(i)?i.lines.filter(t=>ha(i,t.line)===e):i.lines}function E2(i){const e=/^#view=[a-z-]+&sheet=(.+)$/.exec(i);if(!e)return null;try{return decodeURIComponent(e[1])}catch{return null}}function hc(i,e,t){if(t(e))return e;for(let n=e-1;n>=0;n--)if(t(n))return n;for(let n=e+1;n<i;n++)if(t(n))return n;return e}const T2=39;function L2(i){return Math.max(0,T2-Math.max(0,i))}function $t(i){try{return localStorage.getItem(i)}catch{return null}}function an(i,e){try{localStorage.setItem(i,e)}catch{}}const kr="snurra:doc",D2=700,O2="snurra:visited",sp=()=>$t(kr)===null&&$t(O2)===null,rp=i=>y2(i.field(oe).shown,i.field(vt),js(i)),Bt=k2({view:()=>O,ask:i=>prompt("Which currency is this document in? (a code, like SEK, EUR or USD)",i)}),op=P.define(),ca=Z.define({create:()=>null,update(i,e){for(const t of e.effects)if(t.is(op))return t.value;return i}});function R2(i){const e=[],t=i.field(ca);for(const n of rp(i).lines){if(n.line>i.doc.lines)continue;const s=i.doc.line(n.line),r={"data-result":""};let o;n.kind==="value"?n.role==="input"?o=n.line===t?"cm-input-line cm-linked-line":"cm-input-line":r["data-result"]=Mc(n):n.kind==="error"&&ep(n.message)?r["data-result"]=n.message:n.kind==="error"&&(r["data-result"]=`⚠ ${n.message}`,r.title=n.message,o="cm-error-line");const l=r["data-result"];l&&(r.style=`--result-w: calc(${[...l].length}ch + 24px); --code-w: calc(${[...s.text].length}ch + 6px)`),e.push(L.line({class:o,attributes:r}).range(s.from))}return L.set(e,!0)}const B2=C.decorations.compute([oe,vt,xr,ca,"doc","selection"],R2),I2=C.decorations.compute(["doc"],Ed),N2=C.decorations.compute(["doc"],mv),P2=C.decorations.compute([oe,"doc"],fv),W2=2;function H2(i){const e=[],t=yc(i.doc.toString().split(`
`));for(let n=1;n<=i.doc.lines;n++){const s=i.doc.line(n);if(t.has(n-1)){e.push(L.line({class:"cm-table-row"}).range(s.from));continue}const r=/^[ \t]*/.exec(s.text)[0].length+W2;e.push(L.line({attributes:{style:`padding-left: calc(6px + ${r}ch); text-indent: -${r}ch`}}).range(s.from))}return L.set(e)}const F2=C.decorations.compute(["doc"],H2),V2=C.theme({"&":{backgroundColor:"var(--surface)",color:"var(--text)",minHeight:"320px"},"&.cm-focused":{outline:"none"},".cm-gutters":{backgroundColor:"var(--surface)",color:"var(--comment)",border:"none"},".cm-activeLine":{backgroundColor:"var(--line-hover)"},".cm-activeLineGutter":{backgroundColor:"var(--hover)"},".cm-cursor":{borderLeftColor:"var(--text)"},".cm-table-row":{whiteSpace:"pre",paddingLeft:"6px"},".cm-comment":{color:"var(--comment)"},".cm-keyword":{color:"var(--keyword)"},".cm-text":{color:"var(--string)"},".cm-line":{position:"relative",paddingRight:"calc(min(var(--result-col), var(--result-w, 0px)) + 12px)"},".cm-line::after":{content:"attr(data-result)",position:"absolute",top:"0",right:"0",bottom:"0",left:"auto",width:"auto",maxWidth:"max(var(--result-col), 100% - var(--code-w, 100%))",boxSizing:"border-box",padding:"0 12px",textIndent:"0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"var(--comment)"},".cm-error-line::after":{color:"var(--err)"},"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground":{backgroundColor:"var(--sel)"}}),tt=document.getElementById("inputs"),Yn=document.getElementById("results"),cc=document.getElementById("problems"),$2=document.getElementById("problems-section"),gs=document.getElementById("problems-badge"),uc=document.getElementById("progress");let bs=[];const Oi=(()=>{const i="snurra:show-hidden-results",e=document.getElementById("show-hidden-results"),t=document.getElementById("hidden-toggle-results"),n=document.getElementById("hidden-count-results"),s=()=>document.querySelector("main").dataset.view==="code-results";return e.checked=$t(i)==="1",e.addEventListener("change",()=>{an(i,e.checked?"1":"0"),ze(O.state)}),{get on(){return e.checked&&s()},update(r){t.hidden=r===0||!s(),n.textContent=`Show ${r} hidden`}}})();function so(i,e){var n,s;let t=0;for(const r of i)r.kind!=="value"||r.bare||r.role!==e||(r.hidden?t++:t+=((s=(n=r.table)==null?void 0:n.hiddenColumns)==null?void 0:s.length)??0);return t}const lp="snurra:sheet",nt=document.getElementById("sheet-tabs");new ResizeObserver(()=>ln.style.setProperty("--tabs-h",`${nt.hidden?0:nt.offsetHeight}px`)).observe(nt);let Gs=E2(location.hash)??$t(lp);function ap(i){i!==Gs&&(Gs=i,an(lp,i),j2(),K2(),ze(O.state))}let yl=!1;const q2="clamp(320px, calc(100vw - 600px), 60vw)";function z2(){const i=document.querySelector("main").dataset.view;return i==="code-results"||i==="inputs-results"?document.getElementById("pane-outputs"):null}function K2(){const i=z2();i&&(i.style.minWidth=`min(${Math.ceil(i.getBoundingClientRect().width)}px, ${q2})`,yl=!0)}function U2(){document.querySelectorAll("aside, #pane-outputs").forEach(i=>i.style.minWidth="")}function j2(){history.replaceState(null,"",location.pathname+location.search+aa(yr(ln.dataset.view),ua()))}function ua(){const i=O.state.field(oe).shown;return qn(i)?i.sheets[ip(i,Gs)]:void 0}function G2(i,e){const t=qn(i);if(nt.hidden=!t,nt.parentElement.classList.toggle("has-tabs",t),!t)return nt.replaceChildren();nt.children.length===i.sheets.length&&i.sheets.every((s,r)=>nt.children[r].textContent===s)||nt.replaceChildren(...i.sheets.map(s=>{const r=document.createElement("button");return r.type="button",r.setAttribute("role","tab"),r.textContent=s,r.addEventListener("click",()=>ap(s)),r.addEventListener("keydown",o=>{const l=o.key==="ArrowRight"?1:o.key==="ArrowLeft"?-1:0;if(l===0)return;const a=r.parentElement.children[(i.sheets.indexOf(s)+l+i.sheets.length)%i.sheets.length];a.focus(),a.click()}),r})),Array.from(nt.children).forEach((s,r)=>{s.setAttribute("aria-selected",String(r===e)),s.tabIndex=r===e?0:-1})}function fc(i){var o;const e=O.scrollDOM;if(e.scrollHeight>e.clientHeight){const l=O.lineBlockAt(i),a=O.documentTop+l.top+l.height/2;e.scrollTop+=a-e.getBoundingClientRect().top-e.clientHeight/2;return}const t=((o=document.querySelector("header"))==null?void 0:o.getBoundingClientRect().bottom)??0,n=O.lineBlockAt(i),s=O.documentTop+window.scrollY+n.top+n.height/2,r=window.innerHeight-t;window.scrollTo(0,Math.max(0,s-t-r/2))}let dc;function _t(i){if(i>O.state.doc.lines)return;const e=O.state.field(oe).shown;qn(e)&&ap(e.sheets[ha(e,i)]);const t=!pn(ln.dataset.view);t&&ma("code-results",!0);const n=()=>{const s=O.state.doc.line(i).from;O.focus(),O.dispatch({selection:{anchor:s},effects:[ll.of(s)]}),fc(s),requestAnimationFrame(()=>fc(s)),clearTimeout(dc),dc=setTimeout(()=>O.dispatch({effects:ll.of(null)}),gv)};t?requestAnimationFrame(()=>requestAnimationFrame(n)):n()}const Ys=new Map,Yt=new Map;let Sn=null;function ct(i){if(i!==Sn){Sn=i,O.dispatch({effects:op.of(i)});for(const[e,t]of Yt)t.classList.toggle("linked",e===i)}}function on(){for(const[i,e]of Ys)if(e===document.activeElement)return i;for(const i of ei.values())if(i.widget.hasFocus())return i.line;return null}function Y2(i){if(!i)return{};const e=new Set(i.hiddenColumns??[]),t=(i.computedColumns??[]).flatMap(n=>{const s=i.columns.indexOf(n),r=e.has(n);return s<0||r?[]:[{name:n,cells:i.rows.map(o=>o[s]??"")}]});return{...t.length>0?{computed:t}:{},...i.rowColors?{rowColors:i.rowColors}:{},...i.cellColors?{cellColors:i.cellColors}:{},...i.dividers?{dividers:i.dividers}:{},...i.sticky?{sticky:!0}:{}}}const ei=new Map;function J2(i,e,t){var f;const n=ge(O.state),s=En(n,i-1);if(typeof s=="string")return;const r=/^\s*/.exec(n[s.header+1]??"")[0]||"  ",o=dl(n,s.header,s.last,ho(s.columns,e,r,s.formulas));if(!o)return;const l=(f=/^\s*([\p{L}_][\p{L}\p{N}_]*)/u.exec(n[s.header]))==null?void 0:f[1],a=l?$p(n,l,s.columns,s.rows,e):[],h=l?qp(n,l).flatMap(d=>{const p=En(n,d.header);return typeof p=="string"?[]:[{...d,columns:p.columns,rows:p.rows,read:p}]}):[],c=zp(s.columns,s.rows,e,h).flatMap(({header:d,rows:p})=>{const m=h.find(b=>b.header===d).read,g=dl(n,m.header,m.last,ho(m.columns,p,/^\s*/.exec(n[m.header+1]??"")[0]||"  ",m.formulas));return g?[g]:[]}),u=[o,...a.map(({line:d,text:p})=>hp(O.state.doc.line(d+1).from,n[d],p)),...c];O.dispatch({changes:u,userEvent:t?"input.type":"input"})}function X2(i,e){const t=ge(O.state),n=En(t,i-1);if(typeof n=="string")return;const s=Gv(n.columns,n.rows,e);if(s.columns===n.columns)return;const r=/^\s*/.exec(t[n.header+1]??"")[0]||"  ",o=dl(t,n.header,n.last,ho(s.columns,s.rows,r,n.formulas));o&&O.dispatch({changes:o,userEvent:"delete"})}function Q2(i,e){var r;const t=(r=/^\s*([\p{L}_][\p{L}\p{N}_]*)/u.exec(i[e-1]??""))==null?void 0:r[1],n=t?Yp(i,t):[];return n.length===0?void 0:`The last row stays: ${[...new Set(n.map(o=>{var l;return((l=/^\s*([^\s=]+)/.exec(i[o.line]))==null?void 0:l[1])??""}))].join(", ")} picks from this table.`}function hp(i,e,t){let n=0;for(;n<e.length&&n<t.length&&e[n]===t[n];)n++;let s=0;for(;s<e.length-n&&s<t.length-n&&e[e.length-1-s]===t[t.length-1-s];)s++;return{from:i+n,to:i+e.length-s,insert:t.slice(n,t.length-s)}}function Z2(i){const e=i.line,t=new nx({change:(n,s)=>J2(e,n,s),undo:()=>void Yl(O),redo:()=>void Ns(O),left:()=>{ct(on()),An(),Bt.commit(),setTimeout(()=>ze(O.state),0)},link:n=>ct(n?e:on()),goto:()=>_t(e),deleteColumns:n=>X2(e,n)});return{line:e,widget:t}}const rs=new Map;function Si(i){const e=document.createElement("div");return e.className="note",e.textContent=i,e}function eS(i){const e=document.createElement("div");return e.className="note outside",e.textContent=`${i} is not in the list any more. Pick one.`,e}const tS=document.getElementById("inputs-hint"),nS=document.getElementById("inputs-from"),iS=document.getElementById("results-from");function sS(i,e){if(i>O.state.doc.lines)return;const t=O.state.doc.line(i),n=Vp(t.text,e);n===void 0||n===t.text||(O.dispatch({changes:{from:t.from,to:t.to,insert:n},userEvent:"input"}),An(),Bt.commit())}function cp(i){const e=i.options??M2(i.valueType,i.display);return{line:i.line,name:i.name,...i.note?{note:i.note}:{},...e?{options:e}:{},...i.outsideOptions?{outside:i.display}:{}}}const Js=i=>JSON.stringify([i.line,i.name,i.options,i.note,i.outside]);function up(i){const e=document.createElement("div");e.className="row options-row",e.addEventListener("mouseenter",()=>ct(i.line)),e.addEventListener("mouseleave",()=>ct(on()));const t=document.createElement("div");t.className="name goto",t.textContent=le(i.name),t.title=`${le(i.name)} (click to show in the code)`,t.addEventListener("click",()=>_t(i.line));const n=document.createElement("div");n.className="pills",n.setAttribute("role","group"),n.setAttribute("aria-label",le(i.name));for(const s of i.options){const r=document.createElement("button");r.type="button",r.textContent=s.text.replace(/^"(.*)"$/,"$1"),r.setAttribute("aria-pressed",String(s.selected)),s.selected||r.addEventListener("click",()=>sS(i.line,s.text)),n.append(r)}return e.append(t,n),i.outside!==void 0&&e.append(eS(i.outside)),i.note&&e.append(Si(i.note)),e}function rS(i){const e=document.createElement("div");e.className="row",e.addEventListener("mouseenter",()=>ct(i.line)),e.addEventListener("mouseleave",()=>ct(on()));const t=document.createElement("input");t.id=`input-${i.line}`,t.type="text",t.autocomplete="off",t.spellcheck=!1,t.setAttribute("aria-label",le(i.name));const n=document.createElement("div");n.className="name",n.textContent=le(i.name),n.title=`${le(i.name)} (click to show in the code)`,n.classList.add("goto"),n.addEventListener("click",()=>_t(i.line));let s=!1;t.addEventListener("focus",()=>{ct(i.line),t.select(),s=!0,setTimeout(()=>s=!1,400)}),t.addEventListener("mouseup",a=>{s&&(s=!1,a.preventDefault())}),t.addEventListener("blur",()=>{ct(null),An(),Bt.commit(),setTimeout(()=>ze(O.state),0)});let r;t.addEventListener("input",()=>{if(i.line>O.state.doc.lines)return;const a=O.state.doc.line(i.line);r=Dc(Ec(a.text)??"")??r;const h=Zp(t.value,r);if(h===void 0)return;const c=Fp(a.text,h);c===void 0||c===a.text||O.dispatch({changes:hp(a.from,a.text,c)})});const o=document.createElement("div");o.className="msg";const l=Si("");return e.append(n,t,l,o),{line:i.line,row:e,field:t,message:o,note:l}}function oS(i,e){const t=o=>`${o.line}:${o.name.toLowerCase()}${o.options?":options":""}`,n=new Set(e.map(t));for(const[o,l]of rs)n.has(o)||(l.row.remove(),rs.delete(o),Ys.delete(l.line),Yt.delete(l.line));for(const[o,l]of ei)n.has(o)||(l.widget.el.remove(),ei.delete(o),Yt.delete(l.line));const s=new Set(e.filter(o=>o.options).map(Js)),r=new Map;tt.querySelectorAll(".options-row").forEach(o=>{s.has(o.dataset.sig)&&!r.has(o.dataset.sig)?r.set(o.dataset.sig,o):o.remove()}),e.forEach((o,l)=>{const a=t(o);if(o.options){const u=Js(o),f=r.get(u);r.delete(u);const d=f??up(o);d.dataset.sig=u,Yt.set(o.line,d),d.classList.toggle("linked",o.line===Sn),tt.children[l]!==d&&tt.insertBefore(d,tt.children[l]??null);return}if(o.table){let u=ei.get(a);u||(u=Z2(o),ei.set(a,u),Yt.set(o.line,u.widget.el),o.line===Sn&&u.widget.el.classList.add("linked"));const f=tt.children[l];f!==u.widget.el&&tt.insertBefore(u.widget.el,f??null),u.widget.update({label:le(o.name),...o.note?{note:o.note}:{},...o.table});return}let h=rs.get(a);h||(h=rS(o),rs.set(a,h),Ys.set(o.line,h.field),Yt.set(o.line,h.row),o.line===Sn&&h.row.classList.add("linked"));const c=tt.children[l];if(c!==h.row&&tt.insertBefore(h.row,c??null),h.row.classList.toggle("invalid",o.error!==void 0),h.message.textContent=o.error??"",h.note.textContent=o.note??"",h.field!==document.activeElement&&o.line<=i.doc.lines){const u=Ec(i.doc.line(o.line).text),f=u===void 0?void 0:Qp(u);f!==void 0&&h.field.value!==f&&(h.field.value=f)}})}const fp="snurra:grids-open",Xs=(()=>{try{const i=JSON.parse($t(fp)??"{}");return new Map(Object.entries(i))}catch{return new Map}})();function lS(i,e=!1){return Xs.get(i.toLowerCase())??!e}const fa=new Map;function da(i){const e=i.toLowerCase();return fa.get(e)??(Xs.has(e)?Lc:Kp)}function dp(i){fa.set(i.toLowerCase(),da(i)+Lc),pa(i.toLowerCase(),!0),ze(O.state)}function pp(i){fa.set(i.toLowerCase(),1/0),pa(i.toLowerCase(),!0),ze(O.state)}function pa(i,e){Xs.set(i,e),an(fp,JSON.stringify(Object.fromEntries(Xs)))}const os=new Map;function aS(i){const e=i.name.toLowerCase(),t=Up(i.filter,os.get(e)),n=(t==null?void 0:t.table)??i.table,s=t?t.chart:i.chart,r=i.filter?jp(i.filter,i.table,os.get(e),d=>{d===void 0?os.delete(e):os.set(e,d),ze(O.state)}):void 0,o=document.createElement("details");o.className="grid",o.open=lS(i.name,i.chart!==void 0);const l=document.createElement("summary"),a=document.createElement("span");a.className="goto",a.textContent=le(i.name),a.title=`${le(i.name)} (click to show in the code)`;const h=document.createElement("span");i.chart||(h.className="count-inert");const c=()=>{const d=t?`${n.rows.length} of ${i.table.rows.length} rows`:i.display,p=Jp(i);h.textContent=o.open&&!i.chart?p:` ${d}${p}`};if(c(),i.chart&&(l.title="Show or hide the table"),l.append(...i.chart?[h]:[a,h,...i.note?[Si(i.note)]:[]]),o.addEventListener("toggle",c),l.addEventListener("click",d=>{if(d.preventDefault(),d.target===a)return _t(i.line);!i.chart&&d.clientX>a.getBoundingClientRect().left||(o.open=!o.open,pa(e,o.open),ze(O.state))}),o.append(l),r&&!i.chart&&o.append(r),Tc(o,n,Oi.on,da(i.name),()=>dp(i.name),()=>pp(i.name)),!i.chart)return o;const u=document.createElement("div");u.className="chart-block";const f=document.createElement("div");return f.className="chart-title goto",f.textContent=le(i.name),f.title=`${le(i.name)} (click to show in the code)`,f.addEventListener("click",()=>_t(i.line)),u.append(f,...i.note?[Si(i.note)]:[],...r?[r]:[],...s?[Gp(s)]:[],o),u}function hS(i){return i.kind==="value"&&i.role==="derived"&&!i.bare&&(Oi.on||!i.hidden)}function vl(i){return i.kind==="value"&&i.picker===!0||hS(i)}const mp=i=>i.kind==="error"&&i.name!==void 0&&i.before!==void 0&&(Oi.on||!i.before.hidden);function cS(i){const e=document.createElement("div");e.className="grid partial";const t=document.createElement("span");t.className="name goto",t.textContent=le(i.name),t.title=`${le(i.name)} (click to show in the code)`,t.addEventListener("click",()=>_t(i.line));const n=document.createElement("div");return n.className="partial-note",n.textContent=i.before.at===void 0?"Showing the table without its hints":`Showing the table before “${i.before.at}”`,e.append(t,n),Tc(e,i.before.table,Oi.on,da(i.name),()=>dp(i.name),()=>pp(i.name)),e}function uS(i,e){const t=i.filter(l=>vl(l)||mp(l)),n=new Map(t.filter(l=>l.kind==="value"&&l.picker===!0).map(l=>[l,cp(l)])),s=new Set([...n.values()].map(Js)),r=new Map;for(const l of Array.from(Yn.children)){const a=l.dataset.sig;a!==void 0&&s.has(a)&&!r.has(a)?r.set(a,l):l.remove()}if(t.length===0){if(!e)return;const l=document.createElement("p");l.className="hint",l.textContent="This document has no results to show.",Yn.append(l);return}const o=l=>{const a=l.table?aS(l):fS(l);return a.classList.toggle("is-hidden",l.hidden===!0),a};t.forEach((l,a)=>{const h=l.kind==="value"?n.get(l):void 0;let c;if(h){const u=Js(h);c=r.get(u)??up(h),c.dataset.sig=u,Yt.set(l.line,c),c.classList.toggle("linked",l.line===Sn)}else c=l.kind==="error"?cS(l):o(l);Yn.children[a]!==c&&Yn.insertBefore(c,Yn.children[a]??null)})}function fS(i){const e=document.createElement("div");e.className="row";const t=document.createElement("span");t.className="name goto",t.textContent=le(i.name),t.title=`${le(i.name)} (click to show in the code)`,t.addEventListener("click",()=>_t(i.line));const n=document.createElement("span");return n.className="value",n.textContent=Mc(i),e.append(t,n),i.note&&e.append(Si(i.note)),e}gs.addEventListener("click",()=>{if(bs.length===0)return;const i=O.state.doc.lineAt(O.state.selection.main.head).number;_t(bs.find(e=>e>i)??bs[0])});function dS(i){var s,r;const e=O.state.field(vt),t=i.lines.flatMap(o=>o.kind==="value"&&o.needsRates&&!gl(o,i,e)?[{line:o.line,kind:"error",needsRates:o.needsRates,message:w2(o.needsRates,i,e)}]:[]),n=[...i.lines.filter(o=>o.kind==="error"&&!ep(o.message)&&!gl(o,i,e)),...t].sort((o,l)=>o.line-l.line);bs=n.map(o=>o.line),gs.hidden=n.length===0,gs.textContent=`⚠ ${n.length} ${n.length===1?"problem":"problems"}`,gs.title="Go to the next line with a problem",$2.hidden=n.length===0,cc.replaceChildren();for(const o of n){const l=document.createElement("div");l.className="problem";const a=qn(i)?`${i.sheets[ha(i,o.line)]}, line`:"Line",h=document.createElement("button");if(h.type="button",h.className="problem-line",h.textContent=`${a} ${o.line}:`,h.title="Go to this line",h.addEventListener("click",()=>_t(o.line)),l.append(h,` ${o.message}`),(s=i.undatedLines)!=null&&s.includes(o.line)){const c=document.createElement("button");c.type="button",c.className="problem-line",c.textContent="Use latest rate",c.addEventListener("click",()=>Bt.useLatest(o.line)),l.append(" ",c)}if(o.needsRates&&((r=i.rates)==null?void 0:r.source)==="ecb"){const c=document.createElement("button");c.type="button",c.className="problem-line",c.textContent="Fetch rate",c.addEventListener("click",()=>void Bt.retry(o.needsRates)),l.append(" ",c)}cc.append(l)}}function ze(i){yl||U2(),yl=!1;const e=rp(i),t=ip(e,Gs);G2(e,t);const n=on();let s;const r=g=>{const b=[],x=[],y=(v,w,S,k,R)=>{if(k&&k.rows.length>Us&&!S)return x.push({name:w,count:k.rows.length,noun:"rows"}),!0;s??(s=ge(i));const I=En(s,v-1);if(typeof I=="string")return!1;if(I.rows.length>Us)x.push({name:w,count:I.rows.length,noun:"rows"});else{const H=Q2(s,v);b.push({line:v,name:w,...R?{note:R}:{},table:{columns:I.columns,rows:I.rows,dropped:I.dropped,...H?{keepLastRow:H}:{},...S?{problem:S}:{},...Y2(k),...k!=null&&k.defaults?{defaults:k.defaults}:{},...k!=null&&k.optionColumns?{optionColumns:k.optionColumns.map(N=>({column:N.column,source:N.source,values:N.values.map(D=>/^".*"$/.test(D)?{text:D.slice(1,-1),quoted:!0}:{text:D,quoted:!1}),...N.outside?{outside:N.outside}:{}}))}:{}}})}return!0};for(const v of g)if(v.kind==="value"&&v.role==="input"&&Hp(v.valueType)){if(v.picker||v.hidden)continue;b.push(cp(v))}else if(v.kind==="value"&&v.role==="input"&&v.valueType==="table"){if(v.hidden)continue;y(v.line,v.name,void 0,v.table,v.note)}else if(v.kind==="error"&&v.name!==void 0){if(y(v.line,v.name,v.message))continue;(v.input||v.line===n)&&b.push({line:v.line,name:v.name,error:v.message})}return{items:b,tooLarge:x}},o=new Map,l=g=>{let b=o.get(g);return b||o.set(g,b=r(io(e,g))),b},a=hc(e.sheets.length,t,g=>l(g).items.length+l(g).tooLarge.length>0),h=hc(e.sheets.length,t,g=>io(e,g).some(b=>vl(b)||mp(b))),c=io(e,h);for(const[g,b]of[[nS,a],[iS,h]])g.hidden=!qn(e)||b===t,g.textContent=g.hidden?"":`From ${e.sheets[b]}`;const{items:u,tooLarge:f}=l(a),d=u.length===0&&f.length===0&&so(e.lines,"input")===0&&!e.lines.some(g=>g.kind==="value"&&g.picker),p=!e.lines.some(vl)&&so(e.lines,"derived")===0;tt.querySelectorAll(".tw-large").forEach(g=>g.remove()),oS(i,u),tS.hidden=!d;for(const g of f){const b=document.createElement("p");b.className="hint tw-large",b.textContent=`${le(g.name)} has ${g.count} ${g.noun}, more than can be edited here. Edit it in the code.`,tt.append(b)}uS(c,p),dS(e);const m=b2(i.field(vt));uc.textContent!==m&&(uc.textContent=m),Oi.update(so(c,"derived"))}function pS(i){return $.create({doc:i,extensions:[qv,St.highest(In.of([{key:"Enter",run:e=>Bt.enter(e)},{key:"Enter",run:_x},{key:"Enter",run:ax},{key:"Enter",run:hx},{key:"Enter",run:rx},{key:"Enter",run:lx},{key:"Enter",run:no.enter},{key:"Mod-Enter",run:no.modEnter},{key:"Tab",run:xx,shift:kx},{key:"Space",run:Cx},{key:"Space",run:Ax}])),ar.of("  "),In.of([{key:"Tab",run:e=>e.state.selection.ranges.some(t=>!t.empty)?nd(e):(e.dispatch(e.state.replaceSelection("  "),{scrollIntoView:!0,userEvent:"input"}),!0),shift:id}]),ov,C.lineWrapping,C.scrollMargins.of(e=>({top:L2(e.scrollDOM.getBoundingClientRect().top)})),oe,vt,xr,ca,no.extension,C2,B2,wv,I2,P2,N2,F2,V2,C.domEventHandlers({mousemove(e,t){const n=t.posAtCoords({x:e.clientX,y:e.clientY}),s=n===null?null:t.state.doc.lineAt(n).number;ct(s!==null&&Ys.has(s)?s:on())},mouseleave(){ct(on())},blur(){An(),setTimeout(()=>Bt.commit(),0)},paste(e,t){var r;const n=(r=e.clipboardData)==null?void 0:r.getData("text/plain"),s=n?yx(t.state,n)??bx(t.state,n):void 0;return s?(e.preventDefault(),t.dispatch(s),!0):!1}}),C.updateListener.of(e=>{(e.selectionSet||e.docChanged)&&setTimeout(()=>Bt.commit(!0),0);const t=e.state.field(oe),n=e.transactions.some(s=>s.effects.some(r=>r.is(br)));if(e.docChanged)an(kr,e.state.doc.toString()),clearTimeout(oo),t.holding&&(oo=setTimeout(An,D2));else if(t.holding&&e.selectionSet){const s=e.state.doc.lineAt(e.state.selection.main.head).number;t.touched.has(s)||queueMicrotask(An)}n&&clearTimeout(oo),document.body.classList.toggle("holding",t.holding),e.docChanged&&queueMicrotask(wp),(e.docChanged||n||e.startState.field(vt)!==e.state.field(vt)||js(e.startState)!==js(e.state))&&ze(e.state)})]})}const O=new C({parent:document.getElementById("editor"),state:pS($t(kr)??"")});document.addEventListener(Wp,()=>{const{selection:i}=O.state;(i.ranges.length>1||!i.main.empty)&&O.dispatch({selection:{anchor:i.main.head}})});ze(O.state);function Qs(i){document.body.classList.toggle("welcoming",i),i||O.requestMeasure()}function gp(i){Qs(!1),O.dispatch({changes:{from:0,to:O.state.doc.length,insert:i},selection:{anchor:0},annotations:vr.of(!0)}),an(kr,i),O.focus()}document.getElementById("welcome-new").addEventListener("click",()=>gp(""));r2(document.getElementById("welcome-showcases"),jd,i=>gp(i.text));Qs(sp()&&!/^\?[dz]=/.test(location.search));async function mS(){if(!/^\?[dz]=/.test(location.search))return;const i=await gx(location.search);if(history.replaceState(null,"",location.pathname+location.hash),i===null)return Qs(sp());Qs(!1);const e=O.state.doc.toString();e!==i&&(e.trim()!==""&&!confirm("Open the shared document? It replaces the one in the editor.")||O.dispatch({changes:{from:0,to:e.length,insert:i},annotations:vr.of(!0)}))}mS();const Cn=document.getElementById("share"),gS=Cn.title;let ro="";async function bp(){return`${location.origin}${location.pathname}?${await mx(O.state.doc.toString())}${aa(yr(ln.dataset.view),ua())}`}let pc;function wp(){clearTimeout(pc),pc=setTimeout(async()=>{ro=await bp();const i=ro.length>pl;Cn.disabled=i,Cn.title=i?`Too long to share as a link (${ro.length} of ${pl} characters)`:gS},300)}Cn.addEventListener("click",async()=>{const i=await bp();if(!(i.length>pl)){try{await navigator.clipboard.writeText(i),Cn.textContent="Link copied"}catch{prompt("Copy the link:",i)}setTimeout(()=>Cn.textContent="Share",1500)}});wp();let oo;function An(){O.state.field(oe).holding&&O.dispatch({effects:br.of(null)})}const xl=document.getElementById("examples-button"),Ci=document.getElementById("examples-list"),bS=[{id:"showcases",label:"Showcases",items:jd},{id:"features",label:"Language features and rules",items:s2}];for(const i of bS){const e=document.createElement("div");e.className="submenu-heading",e.textContent=i.label,Ci.append(e);for(const t of i.items){const n=document.createElement("button");n.type="button",n.className="menu-item",n.textContent=t.name,n.addEventListener("click",()=>{_r(),O.dispatch({changes:{from:0,to:O.state.doc.length,insert:t.text},selection:{anchor:0},scrollIntoView:!0,annotations:vr.of(!0)}),O.focus()}),Ci.append(n)}}xl.addEventListener("click",()=>{const i=Ci.hidden;Ci.hidden=!i,xl.setAttribute("aria-expanded",String(i))});const yp="snurra:view",ln=document.querySelector("main"),vp=Array.from(document.querySelectorAll(".views button"));function wS(){return yr($t(yp))}let lo={page:0,editor:0};const pn=i=>i==="code-results";function ma(i,e){const t=ln.dataset.view;pn(t)&&!pn(i)&&(lo={page:window.scrollY,editor:O.scrollDOM.scrollTop}),ln.dataset.view=i;for(const n of vp)n.setAttribute("aria-pressed",String(n.dataset.view===i));if(e&&(an(yp,i),history.replaceState(null,"",location.pathname+location.search+aa(i,ua()))),t!==i&&ze(O.state),O.requestMeasure(),t!==void 0&&pn(t)!==pn(i)){const n=()=>{window.scrollTo(0,lo.page),O.scrollDOM.scrollTop=lo.editor};pn(i)?(n(),requestAnimationFrame(n)):window.scrollTo(0,0)}}const ga=Array.from(document.querySelectorAll(".menu"));function _r(i){for(const e of ga)e!==i&&(e.querySelector(".menu-popup").hidden=!0,e.querySelector(".menu-button").setAttribute("aria-expanded","false"));Ci.hidden=!0,xl.setAttribute("aria-expanded","false")}for(const i of ga){const e=i.querySelector(".menu-button"),t=i.querySelector(".menu-popup");e.addEventListener("click",()=>{const n=t.hidden;_r(i),t.hidden=!n,e.setAttribute("aria-expanded",String(n))})}document.addEventListener("mousedown",i=>{i.target instanceof Element&&i.target.closest(".menu")||_r()});document.addEventListener("keydown",i=>A2(i,O));document.addEventListener("keydown",i=>{if(i.key!=="Escape")return;const e=ga.find(t=>!t.querySelector(".menu-popup").hidden);e&&(_r(),e.querySelector(".menu-button").focus())});const xp="snurra:line-numbers",ws=document.getElementById("line-numbers");function kp(i){ws.checked=i,ln.classList.toggle("line-numbers",i),O.requestMeasure()}kp($t(xp)==="1");ws.addEventListener("change",()=>{kp(ws.checked),an(xp,ws.checked?"1":"0")});for(const i of vp)i.addEventListener("click",()=>ma(yr(i.dataset.view),!0));ma(sx(location.hash)??wS(),!1);
