var $d=Object.defineProperty;var zd=(i,e,t)=>e in i?$d(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var z=(i,e,t)=>zd(i,typeof e!="symbol"?e+"":e,t);import{t as Zh,p as ec,S as tc,i as nc,H as Kd,D as jd,e as Yo,b as Jo,K as ic,g as He,h as sc,r as Sn,N as sl,j as js,I as ol,k as oc,m as rl,n as Ud,o as Ut,q as Gd,u as Yd,F as Jd,A as Xd,l as pe,v as Qd,x as rc,y as Zd,z as lc,B as ep,C as tp,G as np,s as ac,E as ip,J as hc,L as sp,O as op,w as rp,Q as Xo,R as lp,T as ap,U as hp,f as cp,a as up,d as fp,c as dp,V as pp,M as cc,P as mp}from"./gridTable-DVOeRVM9.js";function gp(i){const e=Zh(i);if(e.length===0||e.some(t=>t.type==="error"||t.type==="str"))return!1;try{const t=ec(e);return nc(t)}catch(t){if(t instanceof tc)return!1;throw t}}function na(i){return`"${i.replace(/"/g,"'")}"`}function ia(i,e=!1){if(e)return na(i);const t=i.trim();return t===""?"":t.length>=2&&t.startsWith('"')&&t.endsWith('"')&&!t.slice(1,-1).includes('"')||gp(t)?t:na(t)}function bp(i){const e=i.trim(),t=/^"([^"]*)"$/.exec(e);return t?t[1]:e}function uc(i){const e=i.trim();if(e==="")return;const t=Zh(e);if(t.some(s=>s.type==="error"))return;let n;try{n=ec(t)}catch(s){if(s instanceof tc)return;throw s}if(nc(n))return n.t==="str"?"text":n.t==="date"?"date":n.t==="dur"?"duration":n.t==="bool"?"boolean":e.endsWith("%")?"percent":"number"}function yp(i,e){if(e==="text")return ia(i,!0);const t=ia(i);return e===void 0||t===""||uc(t)===e?t:void 0}let Qo=[],fc=[];(()=>{let i="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map(e=>e?parseInt(e,36):1);for(let e=0,t=0;e<i.length;e++)(e%2?fc:Qo).push(t=t+i[e])})();function wp(i){if(i<768)return!1;for(let e=0,t=Qo.length;;){let n=e+t>>1;if(i<Qo[n])t=n;else if(i>=fc[n])e=n+1;else return!0;if(e==t)return!1}}function sa(i){return i>=127462&&i<=127487}const oa=8205;function vp(i,e,t=!0,n=!0){return(t?dc:xp)(i,e,n)}function dc(i,e,t){if(e==i.length)return e;e&&pc(i.charCodeAt(e))&&mc(i.charCodeAt(e-1))&&e--;let n=mo(i,e);for(e+=ra(n);e<i.length;){let s=mo(i,e);if(n==oa||s==oa||t&&wp(s))e+=ra(s),n=s;else if(sa(s)){let o=0,r=e-2;for(;r>=0&&sa(mo(i,r));)o++,r-=2;if(o%2==0)break;e+=2}else break}return e}function xp(i,e,t){for(;e>1;){let n=dc(i,e-2,t);if(n<e)return n;e--}return 0}function mo(i,e){let t=i.charCodeAt(e);if(!mc(t)||e+1==i.length)return t;let n=i.charCodeAt(e+1);return pc(n)?(t-55296<<10)+(n-56320)+65536:t}function pc(i){return i>=56320&&i<57344}function mc(i){return i>=55296&&i<56320}function ra(i){return i<65536?1:2}class q{lineAt(e){if(e<0||e>this.length)throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,n){[e,t]=Cn(this,e,t);let s=[];return this.decompose(0,e,s,2),n.length&&n.decompose(0,n.length,s,3),this.decompose(t,this.length,s,1),nt.from(s,this.length-(t-e)+n.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=Cn(this,e,t);let n=[];return this.decompose(e,t,n,0),nt.from(n,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),n=this.length-this.scanIdentical(e,-1),s=new Jn(this),o=new Jn(e);for(let r=t,l=t;;){if(s.next(r),o.next(r),r=0,s.lineBreak!=o.lineBreak||s.done!=o.done||s.value!=o.value)return!1;if(l+=s.value.length,s.done||l>=n)return!0}}iter(e=1){return new Jn(this,e)}iterRange(e,t=this.length){return new gc(this,e,t)}iterLines(e,t){let n;if(e==null)n=this.iter();else{t==null&&(t=this.lines+1);let s=this.line(e).from;n=this.iterRange(s,Math.max(s,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new bc(n)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(e.length==0)throw new RangeError("A document must have at least one line");return e.length==1&&!e[0]?q.empty:e.length<=32?new Q(e):nt.from(Q.split(e,[]))}}class Q extends q{constructor(e,t=kp(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,n,s){for(let o=0;;o++){let r=this.text[o],l=s+r.length;if((t?n:l)>=e)return new _p(s,l,n,r);s=l+1,n++}}decompose(e,t,n,s){let o=e<=0&&t>=this.length?this:new Q(la(this.text,e,t),Math.min(t,this.length)-Math.max(0,e));if(s&1){let r=n.pop(),l=ns(o.text,r.text.slice(),0,o.length);if(l.length<=32)n.push(new Q(l,r.length+o.length));else{let a=l.length>>1;n.push(new Q(l.slice(0,a)),new Q(l.slice(a)))}}else n.push(o)}replace(e,t,n){if(!(n instanceof Q))return super.replace(e,t,n);[e,t]=Cn(this,e,t);let s=ns(this.text,ns(n.text,la(this.text,0,e)),t),o=this.length+n.length-(t-e);return s.length<=32?new Q(s,o):nt.from(Q.split(s,[]),o)}sliceString(e,t=this.length,n=`
`){[e,t]=Cn(this,e,t);let s="";for(let o=0,r=0;o<=t&&r<this.text.length;r++){let l=this.text[r],a=o+l.length;o>e&&r&&(s+=n),e<a&&t>o&&(s+=l.slice(Math.max(0,e-o),t-o)),o=a+1}return s}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let n=[],s=-1;for(let o of e)n.push(o),s+=o.length+1,n.length==32&&(t.push(new Q(n,s)),n=[],s=-1);return s>-1&&t.push(new Q(n,s)),t}}class nt extends q{constructor(e,t){super(),this.children=e,this.length=t,this.lines=0;for(let n of e)this.lines+=n.lines}lineInner(e,t,n,s){for(let o=0;;o++){let r=this.children[o],l=s+r.length,a=n+r.lines-1;if((t?a:l)>=e)return r.lineInner(e,t,n,s);s=l+1,n=a+1}}decompose(e,t,n,s){for(let o=0,r=0;r<=t&&o<this.children.length;o++){let l=this.children[o],a=r+l.length;if(e<=a&&t>=r){let h=s&((r<=e?1:0)|(a>=t?2:0));r>=e&&a<=t&&!h?n.push(l):l.decompose(e-r,t-r,n,h)}r=a+1}}replace(e,t,n){if([e,t]=Cn(this,e,t),n.lines<this.lines)for(let s=0,o=0;s<this.children.length;s++){let r=this.children[s],l=o+r.length;if(e>=o&&t<=l){let a=r.replace(e-o,t-o,n),h=this.lines-r.lines+a.lines;if(a.lines<h>>4&&a.lines>h>>6){let c=this.children.slice();return c[s]=a,new nt(c,this.length-(t-e)+n.length)}return super.replace(o,l,a)}o=l+1}return super.replace(e,t,n)}sliceString(e,t=this.length,n=`
`){[e,t]=Cn(this,e,t);let s="";for(let o=0,r=0;o<this.children.length&&r<=t;o++){let l=this.children[o],a=r+l.length;r>e&&o&&(s+=n),e<a&&t>r&&(s+=l.sliceString(e-r,t-r,n)),r=a+1}return s}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof nt))return 0;let n=0,[s,o,r,l]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;s+=t,o+=t){if(s==r||o==l)return n;let a=this.children[s],h=e.children[o];if(a!=h)return n+a.scanIdentical(h,t);n+=a.length+1}}static from(e,t=e.reduce((n,s)=>n+s.length+1,-1)){let n=0;for(let d of e)n+=d.lines;if(n<32){let d=[];for(let p of e)p.flatten(d);return new Q(d,t)}let s=Math.max(32,n>>5),o=s<<1,r=s>>1,l=[],a=0,h=-1,c=[];function u(d){let p;if(d.lines>o&&d instanceof nt)for(let m of d.children)u(m);else d.lines>r&&(a>r||!a)?(f(),l.push(d)):d instanceof Q&&a&&(p=c[c.length-1])instanceof Q&&d.lines+p.lines<=32?(a+=d.lines,h+=d.length+1,c[c.length-1]=new Q(p.text.concat(d.text),p.length+1+d.length)):(a+d.lines>s&&f(),a+=d.lines,h+=d.length+1,c.push(d))}function f(){a!=0&&(l.push(c.length==1?c[0]:nt.from(c,h)),h=-1,a=c.length=0)}for(let d of e)u(d);return f(),l.length==1?l[0]:new nt(l,t)}}q.empty=new Q([""],0);function kp(i){let e=-1;for(let t of i)e+=t.length+1;return e}function ns(i,e,t=0,n=1e9){for(let s=0,o=0,r=!0;o<i.length&&s<=n;o++){let l=i[o],a=s+l.length;a>=t&&(a>n&&(l=l.slice(0,n-s)),s<t&&(l=l.slice(t-s)),r?(e[e.length-1]+=l,r=!1):e.push(l)),s=a+1}return e}function la(i,e,t){return ns(i,[""],e,t)}class Jn{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof Q?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let n=this.nodes.length-1,s=this.nodes[n],o=this.offsets[n],r=o>>1,l=s instanceof Q?s.text.length:s.children.length;if(r==(t>0?l:0)){if(n==0)return this.done=!0,this.value="",this;t>0&&this.offsets[n-1]++,this.nodes.pop(),this.offsets.pop()}else if((o&1)==(t>0?0:1)){if(this.offsets[n]+=t,e==0)return this.lineBreak=!0,this.value=`
`,this;e--}else if(s instanceof Q){let a=s.text[r+(t<0?-1:0)];if(this.offsets[n]+=t,a.length>Math.max(0,e))return this.value=e==0?a:t>0?a.slice(e):a.slice(0,a.length-e),this;e-=a.length}else{let a=s.children[r+(t<0?-1:0)];e>a.length?(e-=a.length,this.offsets[n]+=t):(t<0&&this.offsets[n]--,this.nodes.push(a),this.offsets.push(t>0?1:(a instanceof Q?a.text.length:a.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class gc{constructor(e,t,n){this.value="",this.done=!1,this.cursor=new Jn(e,t>n?-1:1),this.pos=t>n?e.length:0,this.from=Math.min(t,n),this.to=Math.max(t,n)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let n=t<0?this.pos-this.from:this.to-this.pos;e>n&&(e=n),n-=e;let{value:s}=this.cursor.next(e);return this.pos+=(s.length+e)*t,this.value=s.length<=n?s:t<0?s.slice(s.length-n):s.slice(0,n),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&this.value!=""}}class bc{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:n,value:s}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):n?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=s,this.afterBreak=!1),this}get lineBreak(){return!1}}typeof Symbol<"u"&&(q.prototype[Symbol.iterator]=function(){return this.iter()},Jn.prototype[Symbol.iterator]=gc.prototype[Symbol.iterator]=bc.prototype[Symbol.iterator]=function(){return this});class _p{constructor(e,t,n,s){this.from=e,this.to=t,this.number=n,this.text=s}get length(){return this.to-this.from}}function Cn(i,e,t){return e=Math.max(0,Math.min(i.length,e)),[e,Math.max(e,Math.min(i.length,t))]}function oe(i,e,t=!0,n=!0){return vp(i,e,t,n)}function Sp(i){return i>=56320&&i<57344}function Cp(i){return i>=55296&&i<56320}function ke(i,e){let t=i.charCodeAt(e);if(!Cp(t)||e+1==i.length)return t;let n=i.charCodeAt(e+1);return Sp(n)?(t-55296<<10)+(n-56320)+65536:t}function ll(i){return i<=65535?String.fromCharCode(i):(i-=65536,String.fromCharCode((i>>10)+55296,(i&1023)+56320))}function it(i){return i<65536?1:2}const Zo=/\r\n?|\n/;var we=function(i){return i[i.Simple=0]="Simple",i[i.TrackDel=1]="TrackDel",i[i.TrackBefore=2]="TrackBefore",i[i.TrackAfter=3]="TrackAfter",i}(we||(we={}));class ct{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t+1];e+=n<0?this.sections[t]:n}return e}get empty(){return this.sections.length==0||this.sections.length==2&&this.sections[1]<0}iterGaps(e){for(let t=0,n=0,s=0;t<this.sections.length;){let o=this.sections[t++],r=this.sections[t++];r<0?(e(n,s,o),s+=o):s+=r,n+=o}}iterChangedRanges(e,t=!1){er(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let n=this.sections[t++],s=this.sections[t++];s<0?e.push(n,s):e.push(s,n)}return new ct(e)}composeDesc(e){return this.empty?e:e.empty?this:yc(this,e)}mapDesc(e,t=!1){return e.empty?this:tr(this,e,t)}mapPos(e,t=-1,n=we.Simple){let s=0,o=0;for(let r=0;r<this.sections.length;){let l=this.sections[r++],a=this.sections[r++],h=s+l;if(a<0){if(h>e)return o+(e-s);o+=l}else{if(n!=we.Simple&&h>=e&&(n==we.TrackDel&&s<e&&h>e||n==we.TrackBefore&&s<e||n==we.TrackAfter&&h>e))return null;if(h>e||h==e&&t<0&&!l)return e==s||t<0?o:o+a;o+=a}s=h}if(e>s)throw new RangeError(`Position ${e} is out of range for changeset of length ${s}`);return o}touchesRange(e,t=e){for(let n=0,s=0;n<this.sections.length&&s<=t;){let o=this.sections[n++],r=this.sections[n++],l=s+o;if(r>=0&&s<=t&&l>=e)return s<e&&l>t?"cover":!0;s=l}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let n=this.sections[t++],s=this.sections[t++];e+=(e?" ":"")+n+(s>=0?":"+s:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(t=>typeof t!="number"))throw new RangeError("Invalid JSON representation of ChangeDesc");return new ct(e)}static create(e){return new ct(e)}}class ne extends ct{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw new RangeError("Applying change set to a document with the wrong length");return er(this,(t,n,s,o,r)=>e=e.replace(s,s+(n-t),r),!1),e}mapDesc(e,t=!1){return tr(this,e,t,!0)}invert(e){let t=this.sections.slice(),n=[];for(let s=0,o=0;s<t.length;s+=2){let r=t[s],l=t[s+1];if(l>=0){t[s]=l,t[s+1]=r;let a=s>>1;for(;n.length<a;)n.push(q.empty);n.push(r?e.slice(o,o+r):q.empty)}o+=r}return new ne(t,n)}compose(e){return this.empty?e:e.empty?this:yc(this,e,!0)}map(e,t=!1){return e.empty?this:tr(this,e,t,!0)}iterChanges(e,t=!1){er(this,e,t)}get desc(){return ct.create(this.sections)}filter(e){let t=[],n=[],s=[],o=new ii(this);e:for(let r=0,l=0;;){let a=r==e.length?1e9:e[r++];for(;l<a||l==a&&o.len==0;){if(o.done)break e;let c=Math.min(o.len,a-l);de(s,c,-1);let u=o.ins==-1?-1:o.off==0?o.ins:0;de(t,c,u),u>0&&At(n,t,o.text),o.forward(c),l+=c}let h=e[r++];for(;l<h;){if(o.done)break e;let c=Math.min(o.len,h-l);de(t,c,-1),de(s,c,o.ins==-1?-1:o.off==0?o.ins:0),o.forward(c),l+=c}}return{changes:new ne(t,n),filtered:ct.create(s)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t],s=this.sections[t+1];s<0?e.push(n):s==0?e.push([n]):e.push([n].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,n){let s=[],o=[],r=0,l=null;function a(c=!1){if(!c&&!s.length)return;r<t&&de(s,t-r,-1);let u=new ne(s,o);l=l?l.compose(u.map(l)):u,s=[],o=[],r=0}function h(c){if(Array.isArray(c))for(let u of c)h(u);else if(c instanceof ne){if(c.length!=t)throw new RangeError(`Mismatched change set length (got ${c.length}, expected ${t})`);a(),l=l?l.compose(c.map(l)):c}else{let{from:u,to:f=u,insert:d}=c;if(u>f||u<0||f>t)throw new RangeError(`Invalid change range ${u} to ${f} (in doc of length ${t})`);let p=d?typeof d=="string"?q.of(d.split(n||Zo)):d:q.empty,m=p.length;if(u==f&&m==0)return;u<r&&a(),u>r&&de(s,u-r,-1),de(s,f-u,m),At(o,s,p),r=f}}return h(e),a(!l),l}static empty(e){return new ne(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw new RangeError("Invalid JSON representation of ChangeSet");let t=[],n=[];for(let s=0;s<e.length;s++){let o=e[s];if(typeof o=="number")t.push(o,-1);else{if(!Array.isArray(o)||typeof o[0]!="number"||o.some((r,l)=>l&&typeof r!="string"))throw new RangeError("Invalid JSON representation of ChangeSet");if(o.length==1)t.push(o[0],0);else{for(;n.length<s;)n.push(q.empty);n[s]=q.of(o.slice(1)),t.push(o[0],n[s].length)}}}return new ne(t,n)}static createSet(e,t){return new ne(e,t)}}function de(i,e,t,n=!1){if(e==0&&t<=0)return;let s=i.length-2;s>=0&&t<=0&&t==i[s+1]?i[s]+=e:s>=0&&e==0&&i[s]==0?i[s+1]+=t:n?(i[s]+=e,i[s+1]+=t):i.push(e,t)}function At(i,e,t){if(t.length==0)return;let n=e.length-2>>1;if(n<i.length)i[i.length-1]=i[i.length-1].append(t);else{for(;i.length<n;)i.push(q.empty);i.push(t)}}function er(i,e,t){let n=i.inserted;for(let s=0,o=0,r=0;r<i.sections.length;){let l=i.sections[r++],a=i.sections[r++];if(a<0)s+=l,o+=l;else{let h=s,c=o,u=q.empty;for(;h+=l,c+=a,a&&n&&(u=u.append(n[r-2>>1])),!(t||r==i.sections.length||i.sections[r+1]<0);)l=i.sections[r++],a=i.sections[r++];e(s,h,o,c,u),s=h,o=c}}}function tr(i,e,t,n=!1){let s=[],o=n?[]:null,r=new ii(i),l=new ii(e);for(let a=-1;;){if(r.done&&l.len||l.done&&r.len)throw new Error("Mismatched change set lengths");if(r.ins==-1&&l.ins==-1){let h=Math.min(r.len,l.len);de(s,h,-1),r.forward(h),l.forward(h)}else if(l.ins>=0&&(r.ins<0||a==r.i||r.off==0&&(l.len<r.len||l.len==r.len&&!t))){let h=l.len;for(de(s,l.ins,-1);h;){let c=Math.min(r.len,h);r.ins>=0&&a<r.i&&r.len<=c&&(de(s,0,r.ins),o&&At(o,s,r.text),a=r.i),r.forward(c),h-=c}l.next()}else if(r.ins>=0){let h=0,c=r.len;for(;c;)if(l.ins==-1){let u=Math.min(c,l.len);h+=u,c-=u,l.forward(u)}else if(l.ins==0&&l.len<c)c-=l.len,l.next();else break;de(s,h,a<r.i?r.ins:0),o&&a<r.i&&At(o,s,r.text),a=r.i,r.forward(r.len-c)}else{if(r.done&&l.done)return o?ne.createSet(s,o):ct.create(s);throw new Error("Mismatched change set lengths")}}}function yc(i,e,t=!1){let n=[],s=t?[]:null,o=new ii(i),r=new ii(e);for(let l=!1;;){if(o.done&&r.done)return s?ne.createSet(n,s):ct.create(n);if(o.ins==0)de(n,o.len,0,l),o.next();else if(r.len==0&&!r.done)de(n,0,r.ins,l),s&&At(s,n,r.text),r.next();else{if(o.done||r.done)throw new Error("Mismatched change set lengths");{let a=Math.min(o.len2,r.len),h=n.length;if(o.ins==-1){let c=r.ins==-1?-1:r.off?0:r.ins;de(n,a,c,l),s&&c&&At(s,n,r.text)}else r.ins==-1?(de(n,o.off?0:o.len,a,l),s&&At(s,n,o.textBit(a))):(de(n,o.off?0:o.len,r.off?0:r.ins,l),s&&!r.off&&At(s,n,r.text));l=(o.ins>a||r.ins>=0&&r.len>a)&&(l||n.length>h),o.forward2(a),r.forward(a)}}}}class ii{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return this.ins==-2}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?q.empty:e[t]}textBit(e){let{inserted:t}=this.set,n=this.i-2>>1;return n>=t.length&&!e?q.empty:t[n].slice(this.off,e==null?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){this.ins==-1?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class _t{constructor(e,t,n,s){this.from=e,this.to=t,this.flags=n,this.goalColumn=s}get anchor(){return this.flags&32?this.to:this.from}get head(){return this.flags&32?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return this.flags&8?-1:this.flags&16?1:0}get undirectional(){return(this.flags&64)>0}get bidiLevel(){let e=this.flags&7;return e==7?null:e}map(e,t=-1){let n,s;return this.empty?n=s=e.mapPos(this.from,t):(n=e.mapPos(this.from,1),s=e.mapPos(this.to,-1)),n==this.from&&s==this.to?this:new _t(n,s,this.flags,this.goalColumn)}extend(e,t=e,n=0){if(e<=this.anchor&&t>=this.anchor)return v.range(e,t,void 0,void 0,n);let s=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return v.range(this.anchor,s,void 0,void 0,n)}eq(e,t=!1){return this.anchor==e.anchor&&this.head==e.head&&this.goalColumn==e.goalColumn&&(!t||!this.empty||this.assoc==e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||typeof e.anchor!="number"||typeof e.head!="number")throw new RangeError("Invalid JSON representation for SelectionRange");return v.range(e.anchor,e.head)}static create(e,t,n,s){return new _t(e,t,n,s)}}class v{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:v.create(this.ranges.map(n=>n.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let n=0;n<this.ranges.length;n++)if(!this.ranges[n].eq(e.ranges[n],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return this.ranges.length==1?this:new v([this.main],0)}addRange(e,t=!0){return v.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let n=this.ranges.slice();return n[t]=e,v.create(n,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||typeof e.main!="number"||e.main>=e.ranges.length)throw new RangeError("Invalid JSON representation for EditorSelection");return new v(e.ranges.map(t=>_t.fromJSON(t)),e.main)}static single(e,t=e){return new v([v.range(e,t)],0)}static create(e,t=0){if(e.length==0)throw new RangeError("A selection needs at least one range");for(let n=0,s=0;s<e.length;s++){let o=e[s];if(o.empty?o.from<=n:o.from<n)return v.normalized(e.slice(),t);n=o.to}return new v(e,t)}static cursor(e,t=0,n,s){return _t.create(e,e,(t==0?0:t<0?8:16)|(n==null?7:Math.min(6,n)),s)}static range(e,t,n,s,o){let r=s==null?7:Math.min(6,s);return!o&&e!=t&&(o=t<e?1:-1),o&&(r|=o<0?8:16),t<e?_t.create(t,e,r|32,n):_t.create(e,t,r,n)}static undirectionalRange(e,t){return _t.create(e,t,64,void 0)}static normalized(e,t=0){let n=e[t];e.sort((s,o)=>s.from-o.from),t=e.indexOf(n);for(let s=1;s<e.length;s++){let o=e[s],r=e[s-1];if(o.empty?o.from<=r.to:o.from<r.to){let l=r.from,a=Math.max(o.to,r.to);s<=t&&t--,e.splice(--s,2,o.anchor>o.head?v.range(a,l):v.range(l,a))}}return new v(e,t)}}function wc(i,e){for(let t of i.ranges)if(t.to>e)throw new RangeError("Selection points outside of document")}let al=0;class T{constructor(e,t,n,s,o){this.combine=e,this.compareInput=t,this.compare=n,this.isStatic=s,this.id=al++,this.default=e([]),this.extensions=typeof o=="function"?o(this):o}get reader(){return this}static define(e={}){return new T(e.combine||(t=>t),e.compareInput||((t,n)=>t===n),e.compare||(e.combine?(t,n)=>t===n:hl),!!e.static,e.enables)}of(e){return new is([],this,0,e)}compute(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new is(e,this,1,t)}computeN(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new is(e,this,2,t)}from(e,t){return t||(t=n=>n),this.compute([e],n=>t(n.field(e)))}}function hl(i,e){return i==e||i.length==e.length&&i.every((t,n)=>t===e[n])}class is{constructor(e,t,n,s){this.dependencies=e,this.facet=t,this.type=n,this.value=s,this.id=al++}dynamicSlot(e){var t;let n=this.value,s=this.facet.compareInput,o=this.id,r=e[o]>>1,l=this.type==2,a=!1,h=!1,c=[];for(let u of this.dependencies)u=="doc"?a=!0:u=="selection"?h=!0:((t=e[u.id])!==null&&t!==void 0?t:1)&1||c.push(e[u.id]);return{create(u){return u.values[r]=n(u),1},update(u,f){if(a&&f.docChanged||h&&(f.docChanged||f.selection)||nr(u,c)){let d=n(u);if(l?!aa(d,u.values[r],s):!s(d,u.values[r]))return u.values[r]=d,1}return 0},reconfigure:(u,f)=>{let d,p=f.config.address[o];if(p!=null){let m=gs(f,p);if(this.dependencies.every(g=>g instanceof T?f.facet(g)===u.facet(g):g instanceof te?f.field(g,!1)==u.field(g,!1):!0)||(l?aa(d=n(u),m,s):s(d=n(u),m)))return u.values[r]=m,0}else d=n(u);return u.values[r]=d,1}}}get extension(){return this}}function aa(i,e,t){if(i.length!=e.length)return!1;for(let n=0;n<i.length;n++)if(!t(i[n],e[n]))return!1;return!0}function nr(i,e){let t=!1;for(let n of e)Xn(i,n)&1&&(t=!0);return t}function Ap(i,e,t){let n=t.map(a=>i[a.id]),s=t.map(a=>a.type),o=n.filter(a=>!(a&1)),r=i[e.id]>>1;function l(a){let h=[];for(let c=0;c<n.length;c++){let u=gs(a,n[c]);if(s[c]==2)for(let f of u)h.push(f);else h.push(u)}return e.combine(h)}return{create(a){for(let h of n)Xn(a,h);return a.values[r]=l(a),1},update(a,h){if(!nr(a,o))return 0;let c=l(a);return e.compare(c,a.values[r])?0:(a.values[r]=c,1)},reconfigure(a,h){let c=nr(a,n),u=h.config.facets[e.id],f=h.facet(e);if(u&&!c&&hl(t,u))return a.values[r]=f,0;let d=l(a);return e.compare(d,f)?(a.values[r]=f,0):(a.values[r]=d,1)}}}const Ei=T.define({static:!0});class te{constructor(e,t,n,s,o){this.id=e,this.createF=t,this.updateF=n,this.compareF=s,this.spec=o,this.provides=void 0}static define(e){let t=new te(al++,e.create,e.update,e.compare||((n,s)=>n===s),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(Ei).find(n=>n.field==this);return((t==null?void 0:t.create)||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:n=>(n.values[t]=this.create(n),1),update:(n,s)=>{let o=n.values[t],r=this.updateF(o,s);return this.compareF(o,r)?0:(n.values[t]=r,1)},reconfigure:(n,s)=>{let o=n.facet(Ei),r=s.facet(Ei),l;return(l=o.find(a=>a.field==this))&&l!=r.find(a=>a.field==this)?(n.values[t]=l.create(n),1):s.config.address[this.id]!=null?(n.values[t]=s.field(this),0):(n.values[t]=this.create(n),1)}}}init(e){return[this,Ei.of({field:this,create:e})]}get extension(){return this}}const qt={lowest:4,low:3,default:2,high:1,highest:0};function Fn(i){return e=>new vc(e,i)}const yt={highest:Fn(qt.highest),high:Fn(qt.high),default:Fn(qt.default),low:Fn(qt.low),lowest:Fn(qt.lowest)};class vc{constructor(e,t){this.inner=e,this.prec=t}get extension(){return this}}class Us{of(e){return new ir(this,e)}reconfigure(e){return Us.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class ir{constructor(e,t){this.compartment=e,this.inner=t}get extension(){return this}}class ms{constructor(e,t,n,s,o,r){for(this.base=e,this.compartments=t,this.dynamicSlots=n,this.address=s,this.staticValues=o,this.facets=r,this.statusTemplate=[];this.statusTemplate.length<n.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return t==null?e.default:this.staticValues[t>>1]}static resolve(e,t,n){let s=[],o=Object.create(null),r=new Map;for(let f of Mp(e,t,r))f instanceof te?s.push(f):(o[f.facet.id]||(o[f.facet.id]=[])).push(f);let l=Object.create(null),a=[],h=[];for(let f of s)l[f.id]=h.length<<1,h.push(d=>f.slot(d));let c=n==null?void 0:n.config.facets;for(let f in o){let d=o[f],p=d[0].facet,m=c&&c[f]||[];if(d.every(g=>g.type==0))if(l[p.id]=a.length<<1|1,hl(m,d))a.push(n.facet(p));else{let g=p.combine(d.map(b=>b.value));a.push(n&&p.compare(g,n.facet(p))?n.facet(p):g)}else{for(let g of d)g.type==0?(l[g.id]=a.length<<1|1,a.push(g.value)):(l[g.id]=h.length<<1,h.push(b=>g.dynamicSlot(b)));l[p.id]=h.length<<1,h.push(g=>Ap(g,p,d))}}let u=h.map(f=>f(l));return new ms(e,r,u,l,a,o)}}function Mp(i,e,t){let n=[[],[],[],[],[]],s=new Map;function o(r,l){let a=s.get(r);if(a!=null){if(a<=l)return;let h=n[a].indexOf(r);h>-1&&n[a].splice(h,1),r instanceof ir&&t.delete(r.compartment)}if(s.set(r,l),Array.isArray(r))for(let h of r)o(h,l);else if(r instanceof ir){if(t.has(r.compartment))throw new RangeError("Duplicate use of compartment in extensions");let h=e.get(r.compartment)||r.inner;t.set(r.compartment,h),o(h,l)}else if(r instanceof vc)o(r.inner,r.prec);else if(r instanceof te)n[l].push(r),r.provides&&o(r.provides,l);else if(r instanceof is)n[l].push(r),r.facet.extensions&&o(r.facet.extensions,qt.default);else{let h=r.extension;if(!h)throw new Error(`Unrecognized extension value in extension set (${r}).`);if(h==r)throw new Error(`Unrecognized extension value in extension set (${r}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);o(h,l)}}return o(i,qt.default),n.reduce((r,l)=>r.concat(l))}function Xn(i,e){if(e&1)return 2;let t=e>>1,n=i.status[t];if(n==4)throw new Error("Cyclic dependency between fields and/or facets");if(n&2)return n;i.status[t]=4;let s=i.computeSlot(i,i.config.dynamicSlots[t]);return i.status[t]=2|s}function gs(i,e){return e&1?i.config.staticValues[e>>1]:i.values[e>>1]}const xc=T.define(),sr=T.define({combine:i=>i.some(e=>e),static:!0}),kc=T.define({combine:i=>i.length?i[0]:void 0,static:!0}),_c=T.define(),Sc=T.define(),Cc=T.define(),Ac=T.define({combine:i=>i.length?i[0]:!1});class wt{constructor(e,t){this.type=e,this.value=t}static define(){return new Ep}}class Ep{of(e){return new wt(this,e)}}class Tp{constructor(e){this.map=e}of(e){return new N(this,e)}}class N{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return t===void 0?void 0:t==this.value?this:new N(this.type,t)}is(e){return this.type==e}static define(e={}){return new Tp(e.map||(t=>t))}static mapEffects(e,t){if(!e.length)return e;let n=[];for(let s of e){let o=s.map(t);o&&n.push(o)}return n}}N.reconfigure=N.define();N.appendConfig=N.define();class ie{constructor(e,t,n,s,o,r){this.startState=e,this.changes=t,this.selection=n,this.effects=s,this.annotations=o,this.scrollIntoView=r,this._doc=null,this._state=null,n&&wc(n,t.newLength),o.some(l=>l.type==ie.time)||(this.annotations=o.concat(ie.time.of(Date.now())))}static create(e,t,n,s,o,r){return new ie(e,t,n,s,o,r)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(ie.userEvent);return!!(t&&(t==e||t.length>e.length&&t.slice(0,e.length)==e&&t[e.length]=="."))}}ie.time=wt.define();ie.userEvent=wt.define();ie.addToHistory=wt.define();ie.remote=wt.define();function Lp(i,e){let t=[];for(let n=0,s=0;;){let o,r;if(n<i.length&&(s==e.length||e[s]>=i[n]))o=i[n++],r=i[n++];else if(s<e.length)o=e[s++],r=e[s++];else return t;!t.length||t[t.length-1]<o?t.push(o,r):t[t.length-1]<r&&(t[t.length-1]=r)}}function Mc(i,e,t){var n;let s,o,r;return t?(s=e.changes,o=ne.empty(e.changes.length),r=i.changes.compose(e.changes)):(s=e.changes.map(i.changes),o=i.changes.mapDesc(e.changes,!0),r=i.changes.compose(s)),{changes:r,selection:e.selection?e.selection.map(o):(n=i.selection)===null||n===void 0?void 0:n.map(s),effects:N.mapEffects(i.effects,s).concat(N.mapEffects(e.effects,o)),annotations:i.annotations.length?i.annotations.concat(e.annotations):e.annotations,scrollIntoView:i.scrollIntoView||e.scrollIntoView}}function or(i,e,t){let n=e.selection,s=mn(e.annotations);return e.userEvent&&(s=s.concat(ie.userEvent.of(e.userEvent))),{changes:e.changes instanceof ne?e.changes:ne.of(e.changes||[],t,i.facet(kc)),selection:n&&(n instanceof v?n:v.single(n.anchor,n.head)),effects:mn(e.effects),annotations:s,scrollIntoView:!!e.scrollIntoView}}function Ec(i,e,t){let n=or(i,e.length?e[0]:{},i.doc.length);e.length&&e[0].filter===!1&&(t=!1);for(let o=1;o<e.length;o++){e[o].filter===!1&&(t=!1);let r=!!e[o].sequential;n=Mc(n,or(i,e[o],r?n.changes.newLength:i.doc.length),r)}let s=ie.create(i,n.changes,n.selection,n.effects,n.annotations,n.scrollIntoView);return Dp(t?Op(s):s)}function Op(i){let e=i.startState,t=!0;for(let s of e.facet(_c)){let o=s(i);if(o===!1){t=!1;break}Array.isArray(o)&&(t=t===!0?o:Lp(t,o))}if(t!==!0){let s,o;if(t===!1)o=i.changes.invertedDesc,s=ne.empty(e.doc.length);else{let r=i.changes.filter(t);s=r.changes,o=r.filtered.mapDesc(r.changes).invertedDesc}i=ie.create(e,s,i.selection&&i.selection.map(o),N.mapEffects(i.effects,o),i.annotations,i.scrollIntoView)}let n=e.facet(Sc);for(let s=n.length-1;s>=0;s--){let o=n[s](i);o instanceof ie?i=o:Array.isArray(o)&&o.length==1&&o[0]instanceof ie?i=o[0]:i=Ec(e,mn(o),!1)}return i}function Dp(i){let e=i.startState,t=e.facet(Cc),n=i;for(let s=t.length-1;s>=0;s--){let o=t[s](i);o&&Object.keys(o).length&&(n=Mc(n,or(e,o,i.changes.newLength),!0))}return n==i?i:ie.create(e,i.changes,i.selection,n.effects,n.annotations,n.scrollIntoView)}const Bp=[];function mn(i){return i==null?Bp:Array.isArray(i)?i:[i]}var J=function(i){return i[i.Word=0]="Word",i[i.Space=1]="Space",i[i.Other=2]="Other",i}(J||(J={}));const Rp=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;let rr;try{rr=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch{}function Ip(i){if(rr)return rr.test(i);for(let e=0;e<i.length;e++){let t=i[e];if(/\w/.test(t)||t>""&&(t.toUpperCase()!=t.toLowerCase()||Rp.test(t)))return!0}return!1}function Np(i){return e=>{if(!/\S/.test(e))return J.Space;if(Ip(e))return J.Word;for(let t=0;t<i.length;t++)if(e.indexOf(i[t])>-1)return J.Word;return J.Other}}class V{constructor(e,t,n,s,o,r){this.config=e,this.doc=t,this.selection=n,this.values=s,this.status=e.statusTemplate.slice(),this.computeSlot=o,r&&(r._state=this);for(let l=0;l<this.config.dynamicSlots.length;l++)Xn(this,l<<1);this.computeSlot=null}field(e,t=!0){let n=this.config.address[e.id];if(n==null){if(t)throw new RangeError("Field is not present in this state");return}return Xn(this,n),gs(this,n)}update(...e){return Ec(this,e,!0)}applyTransaction(e){let t=this.config,{base:n,compartments:s}=t;for(let l of e.effects)l.is(Us.reconfigure)?(t&&(s=new Map,t.compartments.forEach((a,h)=>s.set(h,a)),t=null),s.set(l.value.compartment,l.value.extension)):l.is(N.reconfigure)?(t=null,n=l.value):l.is(N.appendConfig)&&(t=null,n=mn(n).concat(l.value));let o;t?o=e.startState.values.slice():(t=ms.resolve(n,s,this),o=new V(t,this.doc,this.selection,t.dynamicSlots.map(()=>null),(a,h)=>h.reconfigure(a,this),null).values);let r=e.startState.facet(sr)?e.newSelection:e.newSelection.asSingle();new V(t,e.newDoc,r,o,(l,a)=>a.update(l,e),e)}replaceSelection(e){return typeof e=="string"&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:v.cursor(t.from+e.length,-1)}))}changeByRange(e){let t=this.selection,n=e(t.ranges[0]),s=this.changes(n.changes),o=[n.range],r=mn(n.effects);for(let l=1;l<t.ranges.length;l++){let a=e(t.ranges[l]),h=this.changes(a.changes),c=h.map(s);for(let f=0;f<l;f++)o[f]=o[f].map(c);let u=s.mapDesc(h,!0);o.push(a.range.map(u)),s=s.compose(c),r=N.mapEffects(r,c).concat(N.mapEffects(mn(a.effects),u))}return{changes:s,selection:v.create(o,t.mainIndex),effects:r}}changes(e=[]){return e instanceof ne?e:ne.of(e,this.doc.length,this.facet(V.lineSeparator))}toText(e){return q.of(e.split(this.facet(V.lineSeparator)||Zo))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return t==null?e.default:(Xn(this,t),gs(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let n in e){let s=e[n];s instanceof te&&this.config.address[s.id]!=null&&(t[n]=s.spec.toJSON(this.field(e[n]),this))}return t}static fromJSON(e,t={},n){if(!e||typeof e.doc!="string")throw new RangeError("Invalid JSON representation for EditorState");let s=[];if(n){for(let o in n)if(Object.prototype.hasOwnProperty.call(e,o)){let r=n[o],l=e[o];s.push(r.init(a=>r.spec.fromJSON(l,a)))}}return V.create({doc:e.doc,selection:v.fromJSON(e.selection),extensions:t.extensions?s.concat([t.extensions]):s})}static create(e={}){let t=ms.resolve(e.extensions||[],new Map),n=e.doc instanceof q?e.doc:q.of((e.doc||"").split(t.staticFacet(V.lineSeparator)||Zo)),s=e.selection?e.selection instanceof v?e.selection:v.single(e.selection.anchor,e.selection.head):v.single(0);return wc(s,n.length),t.staticFacet(sr)||(s=s.asSingle()),new V(t,n,s,t.dynamicSlots.map(()=>null),(o,r)=>r.create(o),null)}get tabSize(){return this.facet(V.tabSize)}get lineBreak(){return this.facet(V.lineSeparator)||`
`}get readOnly(){return this.facet(Ac)}phrase(e,...t){for(let n of this.facet(V.phrases))if(Object.prototype.hasOwnProperty.call(n,e)){e=n[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(n,s)=>{if(s=="$")return"$";let o=+(s||1);return!o||o>t.length?n:t[o-1]})),e}languageDataAt(e,t,n=-1){let s=[];for(let o of this.facet(xc))for(let r of o(this,t,n))Object.prototype.hasOwnProperty.call(r,e)&&s.push(r[e]);return s}charCategorizer(e){let t=this.languageDataAt("wordChars",e);return Np(t.length?t[0]:"")}wordAt(e){let{text:t,from:n,length:s}=this.doc.lineAt(e),o=this.charCategorizer(e),r=e-n,l=e-n;for(;r>0;){let a=oe(t,r,!1);if(o(t.slice(a,r))!=J.Word)break;r=a}for(;l<s;){let a=oe(t,l);if(o(t.slice(l,a))!=J.Word)break;l=a}return r==l?null:v.range(r+n,l+n)}}V.allowMultipleSelections=sr;V.tabSize=T.define({combine:i=>i.length?i[0]:4});V.lineSeparator=kc;V.readOnly=Ac;V.phrases=T.define({compare(i,e){let t=Object.keys(i),n=Object.keys(e);return t.length==n.length&&t.every(s=>i[s]==e[s])}});V.languageData=xc;V.changeFilter=_c;V.transactionFilter=Sc;V.transactionExtender=Cc;Us.reconfigure=N.define();function ft(i,e,t={}){let n={};for(let s of i)for(let o of Object.keys(s)){let r=s[o],l=n[o];if(l===void 0)n[o]=r;else if(!(l===r||r===void 0))if(Object.hasOwnProperty.call(t,o))n[o]=t[o](l,r);else throw new Error("Config merge conflict for field "+o)}for(let s in e)n[s]===void 0&&(n[s]=e[s]);return n}class Tt{eq(e){return this==e}range(e,t=e){return lr.create(e,t,this)}}Tt.prototype.startSide=Tt.prototype.endSide=0;Tt.prototype.point=!1;Tt.prototype.mapMode=we.TrackDel;function cl(i,e){return i==e||i.constructor==e.constructor&&i.eq(e)}let lr=class Tc{constructor(e,t,n){this.from=e,this.to=t,this.value=n}static create(e,t,n){return new Tc(e,t,n)}};function ar(i,e){return i.from-e.from||i.value.startSide-e.value.startSide}class ul{constructor(e,t,n,s){this.from=e,this.to=t,this.value=n,this.maxPoint=s}get length(){return ln(this.to)}findIndex(e,t,n,s=0){let o=n?this.to:this.from;for(let r=s,l=o.length;;){if(r==l)return r;let a=r+l>>1,h=o[a]-e||(n?this.value[a].endSide:this.value[a].startSide)-t;if(a==r)return h>=0?r:l;h>=0?l=a:r=a+1}}between(e,t,n,s){for(let o=this.findIndex(t,-1e9,!0),r=this.findIndex(n,1e9,!1,o);o<r;o++)if(s(this.from[o]+e,this.to[o]+e,this.value[o])===!1)return!1}map(e,t,n,s,o){let r=[],l=[],a=[],h=-1,c=-1;e:for(let u=0;u<this.value.length;u++){let f=this.value[u],d=this.from[u]+e,p=this.to[u]+e,m,g;if(d==p){let b=t.mapPos(d,f.startSide,f.mapMode);if(b==null||(m=g=b,f.startSide!=f.endSide&&(g=t.mapPos(d,f.endSide),g<m)))continue}else if(m=t.mapPos(d,f.startSide),g=t.mapPos(p,f.endSide),m>g||m==g&&f.startSide>0&&f.endSide<=0)continue;if(!((g-m||f.endSide-f.startSide)<0))if(h<0&&(h=m),f.point&&(c=Math.max(c,g-m)),(m-n||f.startSide-s)>=0)r.push(f),l.push(m-h),a.push(g-h),n=g,s=f.endSide;else{if(m==g)for(let b=r.length;b>0;b--){if((m-(a[b-1]+h)||f.startSide-r[b-1].endSide)>=0){r.splice(b,0,f),l.splice(b,0,m-h),a.splice(b,0,g-h);continue e}if((m-(l[b-1]+h)||f.endSide-r[b-1].startSide)>0)break}o(m,g,f)}}return{mapped:r.length?new ul(l,a,r,c):null,pos:h}}}class P{constructor(e,t,n,s){this.chunkPos=e,this.chunk=t,this.nextLayer=n,this.maxPoint=s}static create(e,t,n,s){return new P(e,t,n,s)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:n=!1,filterFrom:s=0,filterTo:o=this.length}=e,r=e.filter;if(t.length==0&&!r)return this;if(n&&(t=t.slice().sort(ar)),this.isEmpty)return t.length?P.of(t):this;let l=new Lc(this,null,-1).goto(0),a=0,h=[],c=new ut;for(;l.value||a<t.length;)if(a<t.length&&(l.from-t[a].from||l.startSide-t[a].value.startSide)>=0){let u=t[a++];c.addInner(u.from,u.to,u.value,!1)||h.push(u)}else l.rangeIndex==1&&l.chunkIndex<this.chunk.length&&(a==t.length||this.chunkEnd(l.chunkIndex)<t[a].from)&&(!r||s>this.chunkEnd(l.chunkIndex)||o<this.chunkPos[l.chunkIndex])&&c.addChunk(this.chunkPos[l.chunkIndex],this.chunk[l.chunkIndex])?l.nextChunk():((!r||s>l.to||o<l.from||r(l.from,l.to,l.value))&&(c.addInner(l.from,l.to,l.value,!1)||h.push(lr.create(l.from,l.to,l.value))),l.next());return c.finishInner(this.nextLayer.isEmpty&&!h.length?P.empty:this.nextLayer.update({add:h,filter:r,filterFrom:s,filterTo:o}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],n=[],s=-1,o,r=(a,h,c)=>{o||(o=new ut),o.addRange(a,h,c,!1)};for(let a=0;a<this.chunk.length;a++){let h=this.chunkPos[a],c=this.chunk[a],u=e.touchesRange(h,h+c.length);if(u===!1)s=Math.max(s,c.maxPoint),t.push(c),n.push(e.mapPos(h));else if(u===!0){let[f,d]=t.length?[ln(n)+ln(t).length,ln(ln(t).value).endSide]:[-1,-1],{mapped:p,pos:m}=c.map(h,e,f,d,r);p&&(s=Math.max(s,p.maxPoint),t.push(p),n.push(m))}}let l=this.nextLayer.map(e);return o&&(l=o.finishInner(l)),t.length==0?l:new P(n,t,l||P.empty,s)}between(e,t,n){if(!this.isEmpty){for(let s=0;s<this.chunk.length;s++){let o=this.chunkPos[s],r=this.chunk[s];if(t>=o&&e<=o+r.length&&r.between(o,e-o,t-o,n)===!1)return}this.nextLayer.between(e,t,n)}}iter(e=0){return si.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return si.from(e).goto(t)}static compare(e,t,n,s,o=-1){let r=e.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=o),l=t.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=o),a=ha(r,l,n),h=new Hn(r,a,o),c=new Hn(l,a,o);n.iterGaps((u,f,d)=>ca(h,u,c,f,d,s)),n.empty&&n.length==0&&ca(h,0,c,0,0,s)}static eq(e,t,n=0,s){s==null&&(s=999999999);let o=e.filter(c=>!c.isEmpty&&t.indexOf(c)<0),r=t.filter(c=>!c.isEmpty&&e.indexOf(c)<0);if(o.length!=r.length)return!1;if(!o.length)return!0;let l=ha(o,r),a=new Hn(o,l,0).goto(n),h=new Hn(r,l,0).goto(n);for(;;){if(a.to!=h.to||!hr(a.active,h.active)||a.point&&(!h.point||!cl(a.point,h.point)))return!1;if(a.to>s)return!0;a.next(),h.next()}}static spans(e,t,n,s,o=-1){let r=new Hn(e,null,o).goto(t),l=t,a=r.openStart;for(;;){let h=Math.min(r.to,n);if(r.point){let c=r.activeForPoint(r.to),u=r.pointFrom<t?c.length+1:r.point.startSide<0?c.length:Math.min(c.length,a);s.point(l,h,r.point,c,u,r.pointRank),a=Math.min(r.openEnd(h),c.length)}else h>l&&(s.span(l,h,r.active,a),a=r.openEnd(h));if(r.to>n)return a+(r.point&&r.to>n?1:0);l=r.to,r.next()}}static of(e,t=!1){let n=new ut;for(let s of e instanceof lr?[e]:t?Pp(e):e)n.add(s.from,s.to,s.value);return n.finish()}static join(e){if(!e.length)return P.empty;let t=ln(e);for(let n=e.length-2;n>=0;n--)for(let s=e[n];s!=P.empty;s=s.nextLayer)t=new P(s.chunkPos,s.chunk,t,Math.max(s.maxPoint,t.maxPoint));return t}}P.empty=new P([],[],null,-1);function ln(i){return i[i.length-1]}function Pp(i){if(i.length>1)for(let e=i[0],t=1;t<i.length;t++){let n=i[t];if(ar(e,n)>0)return i.slice().sort(ar);e=n}return i}P.empty.nextLayer=P.empty;class ut{finishChunk(e){this.chunks.push(new ul(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,n){this.addRange(e,t,n,!0)}addRange(e,t,n,s){this.addInner(e,t,n,s)||(this.nextLayer||(this.nextLayer=new ut)).addRange(e,t,n,s)}addInner(e,t,n,s){let o=e-this.lastTo||n.startSide-this.last.endSide;if(s&&o<=0&&(e-this.lastFrom||n.startSide-this.last.startSide)<0)throw new Error("Ranges must be added sorted by `from` position and `startSide`");return o<0?!1:(this.from.length==250&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=n,this.lastFrom=e,this.lastTo=t,this.value.push(n),n.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if((e-this.lastTo||t.value[0].startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let n=t.value.length-1;return this.last=t.value[n],this.lastFrom=t.from[n]+e,this.lastTo=t.to[n]+e,!0}finish(){return this.finishInner(P.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),this.chunks.length==0)return e;let t=P.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function ha(i,e,t){let n=new Map;for(let o of i)for(let r=0;r<o.chunk.length;r++)o.chunk[r].maxPoint<=0&&n.set(o.chunk[r],o.chunkPos[r]);let s=new Set;for(let o of e)for(let r=0;r<o.chunk.length;r++){let l=n.get(o.chunk[r]);l!=null&&(t?t.mapPos(l):l)==o.chunkPos[r]&&!(t!=null&&t.touchesRange(l,l+o.chunk[r].length))&&s.add(o.chunk[r])}return s}class Lc{constructor(e,t,n,s=0){this.layer=e,this.skip=t,this.minPoint=n,this.rank=s}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,n){for(;this.chunkIndex<this.layer.chunk.length;){let s=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(s)||this.layer.chunkEnd(this.chunkIndex)<e||s.maxPoint<this.minPoint))break;this.chunkIndex++,n=!1}if(this.chunkIndex<this.layer.chunk.length){let s=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!n||this.rangeIndex<s)&&this.setRangeIndex(s)}this.next()}forward(e,t){(this.to-e||this.endSide-t)<0&&this.gotoInner(e,t,!0)}next(){for(;;)if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}else{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],n=e+t.from[this.rangeIndex];if(this.from=n,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class si{constructor(e){this.heap=e}static from(e,t=null,n=-1){let s=[];for(let o=0;o<e.length;o++)for(let r=e[o];!r.isEmpty;r=r.nextLayer)r.maxPoint>=n&&s.push(new Lc(r,t,n,o));return s.length==1?s[0]:new si(s)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let n of this.heap)n.goto(e,t);for(let n=this.heap.length>>1;n>=0;n--)go(this.heap,n);return this.next(),this}forward(e,t){for(let n of this.heap)n.forward(e,t);for(let n=this.heap.length>>1;n>=0;n--)go(this.heap,n);(this.to-e||this.value.endSide-t)<0&&this.next()}next(){if(this.heap.length==0)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),go(this.heap,0)}}}function go(i,e){for(let t=i[e];;){let n=(e<<1)+1;if(n>=i.length)break;let s=i[n];if(n+1<i.length&&s.compare(i[n+1])>=0&&(s=i[n+1],n++),t.compare(s)<0)break;i[n]=t,i[e]=s,e=n}}class Hn{constructor(e,t,n){this.minPoint=n,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=si.from(e,t,n)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t)<0;)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){Ti(this.active,e),Ti(this.activeTo,e),Ti(this.activeRank,e),this.minActive=ua(this.active,this.activeTo)}addActive(e){let t=0,{value:n,to:s,rank:o}=this.cursor;for(;t<this.activeRank.length&&(o-this.activeRank[t]||s-this.activeTo[t])>0;)t++;Li(this.active,t,n),Li(this.activeTo,t,s),Li(this.activeRank,t,o),e&&Li(e,t,this.cursor.from),this.minActive=ua(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let n=this.openStart<0?[]:null;for(;;){let s=this.minActive;if(s>-1&&(this.activeTo[s]-this.cursor.from||this.active[s].endSide-this.cursor.startSide)<0){if(this.activeTo[s]>e){this.to=this.activeTo[s],this.endSide=this.active[s].endSide;break}this.removeActive(s),n&&Ti(n,s)}else if(this.cursor.value)if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}else{let o=this.cursor.value;if(!o.point)this.addActive(n),this.cursor.next();else if(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=o,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=o.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}}else{this.to=this.endSide=1e9;break}}if(n){this.openStart=0;for(let s=n.length-1;s>=0&&n[s]<e;s--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let n=this.active.length-1;n>=0&&!(this.activeRank[n]<this.pointRank);n--)(this.activeTo[n]>e||this.activeTo[n]==e&&this.active[n].endSide>=this.point.endSide)&&t.push(this.active[n]);return t.reverse()}openEnd(e){let t=0;for(let n=this.activeTo.length-1;n>=0&&this.activeTo[n]>e;n--)t++;return t}}function ca(i,e,t,n,s,o){i.goto(e),t.goto(n);let r=n+s,l=n,a=n-e,h=!!o.boundChange;for(let c=!1;;){let u=i.to+a-t.to,f=u||i.endSide-t.endSide,d=f<0?i.to+a:t.to,p=Math.min(d,r);if(i.point||t.point?(i.point&&t.point&&cl(i.point,t.point)&&hr(i.activeForPoint(i.to),t.activeForPoint(t.to))||o.comparePoint(l,p,i.point,t.point),c=!1):(c&&(o.boundChange(l),c=!1),p>l&&!hr(i.active,t.active)&&o.compareRange(l,p,i.active,t.active),h&&p<r&&(u||i.openEnd(d)!=t.openEnd(d))&&(c=!0)),d>r)break;l=d,f<=0&&i.next(),f>=0&&t.next()}}function hr(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!=e[t]&&!cl(i[t],e[t]))return!1;return!0}function Ti(i,e){for(let t=e,n=i.length-1;t<n;t++)i[t]=i[t+1];i.pop()}function Li(i,e,t){for(let n=i.length-1;n>=e;n--)i[n+1]=i[n];i[e]=t}function ua(i,e){let t=-1,n=1e9;for(let s=0;s<e.length;s++)(e[s]-n||i[s].endSide-i[t].endSide)<0&&(t=s,n=e[s]);return t}function In(i,e,t=i.length){let n=0;for(let s=0;s<t&&s<i.length;)i.charCodeAt(s)==9?(n+=e-n%e,s++):(n++,s=oe(i,s));return n}function cr(i,e,t,n){for(let s=0,o=0;;){if(o>=e)return s;if(s==i.length)break;o+=i.charCodeAt(s)==9?t-o%t:1,s=oe(i,s)}return n===!0?-1:i.length}const ur="ͼ",fa=typeof Symbol>"u"?"__"+ur:Symbol.for(ur),fr=typeof Symbol>"u"?"__styleSet"+Math.floor(Math.random()*1e8):Symbol("styleSet"),da=typeof globalThis<"u"?globalThis:typeof window<"u"?window:{};class Lt{constructor(e,t){this.rules=[];let{finish:n}=t||{};function s(r){return/^@/.test(r)?[r]:r.split(/,\s*/)}function o(r,l,a,h){let c=[],u=/^@(\w+)\b/.exec(r[0]),f=u&&u[1]=="keyframes";if(u&&l==null)return a.push(r[0]+";");for(let d in l){let p=l[d];if(/&/.test(d))o(d.split(/,\s*/).map(m=>r.map(g=>m.replace(/&/,g))).reduce((m,g)=>m.concat(g)),p,a);else if(p&&typeof p=="object"){if(!u)throw new RangeError("The value of a property ("+d+") should be a primitive value.");o(s(d),p,c,f)}else p!=null&&c.push(d.replace(/_.*/,"").replace(/[A-Z]/g,m=>"-"+m.toLowerCase())+": "+p+";")}(c.length||f)&&a.push((n&&!u&&!h?r.map(n):r).join(", ")+" {"+c.join(" ")+"}")}for(let r in e)o(s(r),e[r],this.rules)}getRules(){return this.rules.join(`
`)}static newName(){let e=da[fa]||1;return da[fa]=e+1,ur+e.toString(36)}static mount(e,t,n){let s=e[fr],o=n&&n.nonce;s?o&&s.setNonce(o):s=new Wp(e,o),s.mount(Array.isArray(t)?t:[t],e)}}let pa=new Map;class Wp{constructor(e,t){let n=e.ownerDocument||e,s=n.defaultView;if(!e.head&&e.adoptedStyleSheets&&s.CSSStyleSheet){let o=pa.get(n);if(o)return e[fr]=o;this.sheet=new s.CSSStyleSheet,pa.set(n,this)}else this.styleTag=n.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[fr]=this}mount(e,t){let n=this.sheet,s=0,o=0,r=!1;for(let l=0;l<e.length;l++){let a=e[l],h=this.modules.indexOf(a);if(h<o&&h>-1&&(this.modules.splice(h,1),r=!0,o--,h=-1),h==-1){if(this.modules.splice(o++,0,a),r=!0,n)for(let c=0;c<a.rules.length;c++)n.insertRule(a.rules[c],s++)}else{for(;o<h;)s+=this.modules[o++].rules.length;s+=a.rules.length,o++}}if(n)t.adoptedStyleSheets.indexOf(this.sheet)<0&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{if(r){let a="";for(let h=0;h<this.modules.length;h++)a+=this.modules[h].getRules()+`
`;this.styleTag.textContent=a}let l=t.head||t;this.styleTag.parentNode!=l&&l.insertBefore(this.styleTag,l.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}var Ot={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},oi={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'},Fp=typeof navigator<"u"&&/Mac/.test(navigator.platform),Hp=typeof navigator<"u"&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);for(var he=0;he<10;he++)Ot[48+he]=Ot[96+he]=String(he);for(var he=1;he<=24;he++)Ot[he+111]="F"+he;for(var he=65;he<=90;he++)Ot[he]=String.fromCharCode(he+32),oi[he]=String.fromCharCode(he);for(var bo in Ot)oi.hasOwnProperty(bo)||(oi[bo]=Ot[bo]);function Vp(i){var e=Fp&&i.metaKey&&i.shiftKey&&!i.ctrlKey&&!i.altKey||Hp&&i.shiftKey&&i.key&&i.key.length==1||i.key=="Unidentified",t=!e&&i.key||(i.shiftKey?oi:Ot)[i.keyCode]||i.key||"Unidentified";return t=="Esc"&&(t="Escape"),t=="Del"&&(t="Delete"),t=="Left"&&(t="ArrowLeft"),t=="Up"&&(t="ArrowUp"),t=="Right"&&(t="ArrowRight"),t=="Down"&&(t="ArrowDown"),t}function K(){var i=arguments[0];typeof i=="string"&&(i=document.createElement(i));var e=1,t=arguments[1];if(t&&typeof t=="object"&&t.nodeType==null&&!Array.isArray(t)){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)){var s=t[n];typeof s=="string"?i.setAttribute(n,s):s!=null&&(i[n]=s)}e++}for(;e<arguments.length;e++)Oc(i,arguments[e]);return i}function Oc(i,e){if(typeof e=="string")i.appendChild(document.createTextNode(e));else if(e!=null)if(e.nodeType!=null)i.appendChild(e);else if(Array.isArray(e))for(var t=0;t<e.length;t++)Oc(i,e[t]);else throw new RangeError("Unsupported child node: "+e)}let ye=typeof navigator<"u"?navigator:{userAgent:"",vendor:"",platform:""},dr=typeof document<"u"?document:{documentElement:{style:{}}};const pr=/Edge\/(\d+)/.exec(ye.userAgent),Dc=/MSIE \d/.test(ye.userAgent),mr=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ye.userAgent),Gs=!!(Dc||mr||pr),ma=!Gs&&/gecko\/(\d+)/i.test(ye.userAgent),yo=!Gs&&/Chrome\/(\d+)/.exec(ye.userAgent),ga="webkitFontSmoothing"in dr.documentElement.style,gr=!Gs&&/Apple Computer/.test(ye.vendor),ba=gr&&(/Mobile\/\w+/.test(ye.userAgent)||ye.maxTouchPoints>2);var M={mac:ba||/Mac/.test(ye.platform),windows:/Win/.test(ye.platform),linux:/Linux|X11/.test(ye.platform),ie:Gs,ie_version:Dc?dr.documentMode||6:mr?+mr[1]:pr?+pr[1]:0,gecko:ma,gecko_version:ma?+(/Firefox\/(\d+)/.exec(ye.userAgent)||[0,0])[1]:0,chrome:!!yo,chrome_version:yo?+yo[1]:0,ios:ba,android:/Android\b/.test(ye.userAgent),webkit:ga,webkit_version:ga?+(/\bAppleWebKit\/(\d+)/.exec(ye.userAgent)||[0,0])[1]:0,safari:gr,safari_version:gr?+(/\bVersion\/(\d+(\.\d+)?)/.exec(ye.userAgent)||[0,0])[1]:0,tabSize:dr.documentElement.style.tabSize!=null?"tab-size":"-moz-tab-size"};function fl(i,e){for(let t in i)t=="class"&&e.class?e.class+=" "+i.class:t=="style"&&e.style?e.style+=";"+i.style:e[t]=i[t];return e}const bs=Object.create(null);function dl(i,e,t){if(i==e)return!0;i||(i=bs),e||(e=bs);let n=Object.keys(i),s=Object.keys(e);if(n.length-0!=s.length-0)return!1;for(let o of n)if(o!=t&&(s.indexOf(o)==-1||i[o]!==e[o]))return!1;return!0}function qp(i,e){for(let t=i.attributes.length-1;t>=0;t--){let n=i.attributes[t].name;e[n]==null&&i.removeAttribute(n)}for(let t in e){let n=e[t];t=="style"?i.style.cssText=n:i.getAttribute(t)!=n&&i.setAttribute(t,n)}}function ya(i,e,t){let n=!1;if(e)for(let s in e)t&&s in t||(n=!0,s=="style"?i.style.cssText="":i.removeAttribute(s));if(t)for(let s in t)e&&e[s]==t[s]||(n=!0,s=="style"?i.style.cssText=t[s]:i.setAttribute(s,t[s]));return n}function $p(i){let e=Object.create(null);for(let t=0;t<i.attributes.length;t++){let n=i.attributes[t];e[n.name]=n.value}return e}class vt{eq(e){return!1}updateDOM(e,t,n){return!1}compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}get estimatedHeight(){return-1}get lineBreaks(){return 0}ignoreEvent(e){return!0}coordsAt(e,t,n){return null}get isHidden(){return!1}get editable(){return!1}destroy(e){}}var ue=function(i){return i[i.Text=0]="Text",i[i.WidgetBefore=1]="WidgetBefore",i[i.WidgetAfter=2]="WidgetAfter",i[i.WidgetRange=3]="WidgetRange",i}(ue||(ue={}));class L extends Tt{constructor(e,t,n,s){super(),this.startSide=e,this.endSide=t,this.widget=n,this.spec=s}get heightRelevant(){return!1}static mark(e){return new xi(e)}static widget(e){let t=Math.max(-1e4,Math.min(1e4,e.side||0)),n=!!e.block;return t+=n&&!e.inlineOrder?t>0?3e8:-4e8:t>0?1e8:-1e8,new Xt(e,t,t,n,e.widget||null,!1)}static replace(e){let t=!!e.block,n,s;if(e.isBlockGap)n=-5e8,s=4e8;else{let{start:o,end:r}=Bc(e,t);n=(o?t?-3e8:-1:5e8)-1,s=(r?t?2e8:1:-6e8)+1}return new Xt(e,n,s,t,e.widget||null,!0)}static line(e){return new ki(e)}static set(e,t=!1){return P.of(e,t)}hasHeight(){return this.widget?this.widget.estimatedHeight>-1:!1}}L.none=P.empty;class xi extends L{constructor(e){let{start:t,end:n}=Bc(e);super(t?-1:5e8,n?1:-6e8,null,e),this.tagName=e.tagName||"span",this.attrs=e.class&&e.attributes?fl(e.attributes,{class:e.class}):e.class?{class:e.class}:e.attributes||bs}eq(e){return this==e||e instanceof xi&&this.tagName==e.tagName&&dl(this.attrs,e.attrs)}range(e,t=e){if(e>=t)throw new RangeError("Mark decorations may not be empty");return super.range(e,t)}}xi.prototype.point=!1;class ki extends L{constructor(e){super(-2e8,-2e8,null,e)}eq(e){return e instanceof ki&&this.spec.class==e.spec.class&&dl(this.spec.attributes,e.spec.attributes)}range(e,t=e){if(t!=e)throw new RangeError("Line decoration ranges must be zero-length");return super.range(e,t)}}ki.prototype.mapMode=we.TrackBefore;ki.prototype.point=!0;class Xt extends L{constructor(e,t,n,s,o,r){super(t,n,o,e),this.block=s,this.isReplace=r,this.mapMode=s?t<=0?we.TrackBefore:we.TrackAfter:we.TrackDel}get type(){return this.startSide!=this.endSide?ue.WidgetRange:this.startSide<=0?ue.WidgetBefore:ue.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(e){return e instanceof Xt&&zp(this.widget,e.widget)&&this.block==e.block&&this.startSide==e.startSide&&this.endSide==e.endSide}range(e,t=e){if(this.isReplace&&(e>t||e==t&&this.startSide>0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&t!=e)throw new RangeError("Widget decorations can only have zero-length ranges");return super.range(e,t)}}Xt.prototype.point=!0;function Bc(i,e=!1){let{inclusiveStart:t,inclusiveEnd:n}=i;return t==null&&(t=i.inclusive),n==null&&(n=i.inclusive),{start:t??e,end:n??e}}function zp(i,e){return i==e||!!(i&&e&&i.compare(e))}function gn(i,e,t,n=0){let s=t.length-1;s>=0&&t[s]+n>=i?t[s]=Math.max(t[s],e):t.push(i,e)}class ri extends Tt{constructor(e,t,n){super(),this.tagName=e,this.attributes=t,this.rank=n}eq(e){return e==this||e instanceof ri&&this.tagName==e.tagName&&dl(this.attributes,e.attributes)}static create(e){return new ri(e.tagName,e.attributes||bs,e.rank==null?50:Math.max(0,Math.min(e.rank,100)))}static set(e,t=!1){return P.of(e,t)}}ri.prototype.startSide=ri.prototype.endSide=-1;const re=i=>i.nodeType==1,An=i=>i.nodeType==3;function li(i){let e;return i.nodeType==11?e=i.getSelection?i:i.ownerDocument:e=i,e.getSelection()}function br(i,e){return e?i==e||i.contains(e.nodeType!=1?e.parentNode:e):!1}function Qn(i,e){if(!e.anchorNode)return!1;try{return br(i,e.anchorNode)}catch{return!1}}function ss(i){return An(i)?ai(i,0,i.nodeValue.length).getClientRects():re(i)?i.getClientRects():[]}function Zn(i,e,t,n){return t?wa(i,e,t,n,-1)||wa(i,e,t,n,1):!1}function Dt(i){for(var e=0;;e++)if(i=i.previousSibling,!i)return e}function ys(i){return re(i)&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(i.nodeName)}function wa(i,e,t,n,s){for(;;){if(i==t&&e==n)return!0;if(e==(s<0?0:gt(i))){if(i.nodeName=="DIV")return!1;let o=i.parentNode;if(!o||!re(o))return!1;e=Dt(i)+(s<0?0:1),i=o}else if(re(i)){if(i=i.childNodes[e+(s<0?-1:0)],re(i)&&(i.nodeName=="IMG"||i.nodeName=="BR"||i.contentEditable=="false"))return!1;e=s<0?gt(i):0}else return!1}}function gt(i){return An(i)?i.nodeValue.length:i.childNodes.length}function ws(i,e){let{left:t,right:n}=i;if(t==n)return i;let s=e?t:n;return{left:s,right:s,top:i.top,bottom:i.bottom}}function Kp(i){let e=i.visualViewport;return e?{left:0,right:e.width,top:0,bottom:e.height}:{left:0,right:i.innerWidth,top:0,bottom:i.innerHeight}}function Rc(i,e){let t=e.width/i.offsetWidth,n=e.height/i.offsetHeight;return(t>.995&&t<1.005||!isFinite(t)||Math.abs(e.width-i.offsetWidth)<1)&&(t=1),(n>.995&&n<1.005||!isFinite(n)||Math.abs(e.height-i.offsetHeight)<1)&&(n=1),{scaleX:t,scaleY:n}}function jp(i,e,t,n,s,o,r,l){let a=i.ownerDocument,h=a.defaultView||window;for(let c=i,u=!1;c&&!u;)if(re(c)){let f,d=c==a.body,p=1,m=1,g=!0,b=!0;if(d)f=Kp(h);else{let x=getComputedStyle(c);if(/^(fixed|sticky)$/.test(x.position)&&(u=!0),(c.scrollHeight<=c.clientHeight||!/auto|scroll/.test(x.overflowY))&&(b=!1),(c.scrollWidth<=c.clientWidth||!/auto|scroll/.test(x.overflowX))&&(g=!1),!g&&!b){c=c.assignedSlot||c.parentNode;continue}let y=c.getBoundingClientRect();({scaleX:p,scaleY:m}=Rc(c,y)),f={left:y.left,right:y.left+c.clientWidth*p,top:y.top,bottom:y.top+c.clientHeight*m}}let k=0,w=0;if(b)if(s=="nearest")e.top<f.top+r?(w=e.top-(f.top+r),t>0&&e.bottom>f.bottom+w&&(w=e.bottom-f.bottom+r)):e.bottom>f.bottom-r&&(w=e.bottom-f.bottom+r,t<0&&e.top-w<f.top&&(w=e.top-(f.top+r)));else{let x=e.bottom-e.top,y=f.bottom-f.top;w=(s=="center"&&x<=y?e.top+x/2-y/2:s=="start"||s=="center"&&t<0?e.top-r:e.bottom-y+r)-f.top}if(g&&(n=="nearest"?e.left<f.left+o?(k=e.left-(f.left+o),t>0&&e.right>f.right+k&&(k=e.right-f.right+o)):e.right>f.right-o&&(k=e.right-f.right+o,t<0&&e.left<f.left+k&&(k=e.left-(f.left+o))):k=(n=="center"?e.left+(e.right-e.left)/2-(f.right-f.left)/2:n=="start"==l?e.left-o:e.right-(f.right-f.left)+o)-f.left),k||w)if(d)h.scrollBy(k,w);else{let x=0,y=0;if(w){let _=c.scrollTop;c.scrollTop+=w/m,y=(c.scrollTop-_)*m}if(k){let _=c.scrollLeft;c.scrollLeft+=k/p,x=(c.scrollLeft-_)*p}e={left:e.left-x,top:e.top-y,right:e.right-x,bottom:e.bottom-y},x&&Math.abs(x-k)<1&&(n="nearest"),y&&Math.abs(y-w)<1&&(s="nearest")}if(d)break;(e.top<f.top||e.bottom>f.bottom||e.left<f.left||e.right>f.right)&&(e={left:Math.max(e.left,f.left),right:Math.min(e.right,f.right),top:Math.max(e.top,f.top),bottom:Math.min(e.bottom,f.bottom)}),c=c.assignedSlot||c.parentNode}else if(c.nodeType==11)c=c.host;else break}function Ic(i,e=!0){let t=i.ownerDocument,n=null,s=null;for(let o=i.parentNode;o&&!(o==t.body||(!e||n)&&s);)if(re(o))!s&&o.scrollHeight>o.clientHeight&&/scroll|auto/.test(getComputedStyle(o).overflowY)&&(s=o),e&&!n&&o.scrollWidth>o.clientWidth&&/scroll|auto/.test(getComputedStyle(o).overflowX)&&(n=o),o=o.assignedSlot||o.parentNode;else if(o.nodeType==11)o=o.host;else break;return{x:n,y:s}}class Up{constructor(){this.anchorNode=null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(e){return this.anchorNode==e.anchorNode&&this.anchorOffset==e.anchorOffset&&this.focusNode==e.focusNode&&this.focusOffset==e.focusOffset}setRange(e){let{anchorNode:t,focusNode:n}=e;this.set(t,Math.min(e.anchorOffset,t?gt(t):0),n,Math.min(e.focusOffset,n?gt(n):0))}set(e,t,n,s){this.anchorNode=e,this.anchorOffset=t,this.focusNode=n,this.focusOffset=s}}function Nc(i){let e=[];for(let t=i;t;t=t.nodeType==11?t.host:t.parentNode)re(t)&&e.push({node:t,left:t.scrollLeft,top:t.scrollTop});return e}function Pc(i,e=!0){for(let{node:t,left:n,top:s}of i)e&&t.scrollTop!=s&&(t.scrollTop=s),t.scrollLeft!=n&&(t.scrollLeft=n)}let Vt=null;M.safari&&M.safari_version>=26&&(Vt=!1);function Wc(i){if(i.setActive)return i.setActive();if(Vt)return i.focus(Vt);let e=Nc(i);i.focus(Vt==null?{get preventScroll(){return Vt={preventScroll:!0},!0}}:void 0),Vt||(Vt=!1,Pc(e))}let va;function ai(i,e,t=e){let n=va||(va=document.createRange());return n.setEnd(i,t),n.setStart(i,e),n}function bn(i,e,t,n){let s={key:e,code:e,keyCode:t,which:t,cancelable:!0};n&&({altKey:s.altKey,ctrlKey:s.ctrlKey,shiftKey:s.shiftKey,metaKey:s.metaKey}=n);let o=new KeyboardEvent("keydown",s);o.synthetic=!0,i.dispatchEvent(o);let r=new KeyboardEvent("keyup",s);return r.synthetic=!0,i.dispatchEvent(r),o.defaultPrevented||r.defaultPrevented}function Gp(i){for(;i;){if(i&&(i.nodeType==9||i.nodeType==11&&i.host))return i;i=i.assignedSlot||i.parentNode}return null}function Yp(i,e){let t=e.focusNode,n=e.focusOffset;if(!t||e.anchorNode!=t||e.anchorOffset!=n)return!1;for(n=Math.min(n,gt(t));;)if(n){if(!re(t))return!1;let s=t.childNodes[n-1];s.contentEditable=="false"?n--:(t=s,n=gt(t))}else{if(t==i)return!0;n=Dt(t),t=t.parentNode}}function Fc(i){return i instanceof Window?i.pageYOffset>Math.max(0,i.document.documentElement.scrollHeight-i.innerHeight-4):i.scrollTop>Math.max(1,i.scrollHeight-i.clientHeight-4)}function Hc(i,e){for(let t=i,n=e;;){if(An(t)&&n>0)return{node:t,offset:n};if(re(t)&&n>0){if(t.contentEditable=="false")return null;t=t.childNodes[n-1],n=gt(t)}else if(t.parentNode&&!ys(t))n=Dt(t),t=t.parentNode;else return null}}function Vc(i,e){for(let t=i,n=e;;){if(An(t)&&n<t.nodeValue.length)return{node:t,offset:n};if(re(t)&&n<t.childNodes.length){if(t.contentEditable=="false")return null;t=t.childNodes[n],n=0}else if(t.parentNode&&!ys(t))n=Dt(t)+1,t=t.parentNode;else return null}}class $e{constructor(e,t,n=!0){this.node=e,this.offset=t,this.precise=n}static before(e,t){return new $e(e.parentNode,Dt(e),t)}static after(e,t){return new $e(e.parentNode,Dt(e)+1,t)}}var j=function(i){return i[i.LTR=0]="LTR",i[i.RTL=1]="RTL",i}(j||(j={}));const Mn=j.LTR,pl=j.RTL;function qc(i){let e=[];for(let t=0;t<i.length;t++)e.push(1<<+i[t]);return e}const Jp=qc("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),Xp=qc("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),yr=Object.create(null),Je=[];for(let i of["()","[]","{}"]){let e=i.charCodeAt(0),t=i.charCodeAt(1);yr[e]=t,yr[t]=-e}function $c(i){return i<=247?Jp[i]:1424<=i&&i<=1524?2:1536<=i&&i<=1785?Xp[i-1536]:1774<=i&&i<=2220?4:8192<=i&&i<=8204?256:64336<=i&&i<=65023?4:1}const Qp=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;class ot{get dir(){return this.level%2?pl:Mn}constructor(e,t,n){this.from=e,this.to=t,this.level=n}side(e,t){return this.dir==t==e?this.to:this.from}forward(e,t){return e==(this.dir==t)}static find(e,t,n,s){let o=-1;for(let r=0;r<e.length;r++){let l=e[r];if(l.from<=t&&l.to>=t){if(l.level==n)return r;(o<0||(s!=0?s<0?l.from<t:l.to>t:e[o].level>l.level))&&(o=r)}}if(o<0)throw new RangeError("Index out of range");return o}}function zc(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++){let n=i[t],s=e[t];if(n.from!=s.from||n.to!=s.to||n.direction!=s.direction||!zc(n.inner,s.inner))return!1}return!0}const U=[];function Zp(i,e,t,n,s){for(let o=0;o<=n.length;o++){let r=o?n[o-1].to:e,l=o<n.length?n[o].from:t,a=o?256:s;for(let h=r,c=a,u=a;h<l;h++){let f=$c(i.charCodeAt(h));f==512?f=c:f==8&&u==4&&(f=16),U[h]=f==4?2:f,f&7&&(u=f),c=f}for(let h=r,c=a,u=a;h<l;h++){let f=U[h];if(f==128)h<l-1&&c==U[h+1]&&c&24?f=U[h]=c:U[h]=256;else if(f==64){let d=h+1;for(;d<l&&U[d]==64;)d++;let p=h&&c==8||d<t&&U[d]==8?u==1?1:8:256;for(let m=h;m<d;m++)U[m]=p;h=d-1}else f==8&&u==1&&(U[h]=1);c=f,f&7&&(u=f)}}}function em(i,e,t,n,s){let o=s==1?2:1;for(let r=0,l=0,a=0;r<=n.length;r++){let h=r?n[r-1].to:e,c=r<n.length?n[r].from:t;for(let u=h,f,d,p;u<c;u++)if(d=yr[f=i.charCodeAt(u)])if(d<0){for(let m=l-3;m>=0;m-=3)if(Je[m+1]==-d){let g=Je[m+2],b=g&2?s:g&4?g&1?o:s:0;b&&(U[u]=U[Je[m]]=b),l=m;break}}else{if(Je.length==189)break;Je[l++]=u,Je[l++]=f,Je[l++]=a}else if((p=U[u])==2||p==1){let m=p==s;a=m?0:1;for(let g=l-3;g>=0;g-=3){let b=Je[g+2];if(b&2)break;if(m)Je[g+2]|=2;else{if(b&4)break;Je[g+2]|=4}}}}}function tm(i,e,t,n){for(let s=0,o=n;s<=t.length;s++){let r=s?t[s-1].to:i,l=s<t.length?t[s].from:e;for(let a=r;a<l;){let h=U[a];if(h==256){let c=a+1;for(;;)if(c==l){if(s==t.length)break;c=t[s++].to,l=s<t.length?t[s].from:e}else if(U[c]==256)c++;else break;let u=o==1,f=(c<e?U[c]:n)==1,d=u==f?u?1:2:n;for(let p=c,m=s,g=m?t[m-1].to:i;p>a;)p==g&&(p=t[--m].from,g=m?t[m-1].to:i),U[--p]=d;a=c}else o=h,a++}}}function wr(i,e,t,n,s,o,r){let l=n%2?2:1;if(n%2==s%2)for(let a=e,h=0;a<t;){let c=!0,u=!1;if(h==o.length||a<o[h].from){let m=U[a];m!=l&&(c=!1,u=m==16)}let f=!c&&l==1?[]:null,d=c?n:n+1,p=a;e:for(;;)if(h<o.length&&p==o[h].from){if(u)break e;let m=o[h];if(!c)for(let g=m.to,b=h+1;;){if(g==t)break e;if(b<o.length&&o[b].from==g)g=o[b++].to;else{if(U[g]==l)break e;break}}if(h++,f)f.push(m);else{m.from>a&&r.push(new ot(a,m.from,d));let g=m.direction==Mn!=!(d%2);vr(i,g?n+1:n,s,m.inner,m.from,m.to,r),a=m.to}p=m.to}else{if(p==t||(c?U[p]!=l:U[p]==l))break;p++}f?wr(i,a,p,n+1,s,f,r):a<p&&r.push(new ot(a,p,d)),a=p}else for(let a=t,h=o.length;a>e;){let c=!0,u=!1;if(!h||a>o[h-1].to){let m=U[a-1];m!=l&&(c=!1,u=m==16)}let f=!c&&l==1?[]:null,d=c?n:n+1,p=a;e:for(;;)if(h&&p==o[h-1].to){if(u)break e;let m=o[--h];if(!c)for(let g=m.from,b=h;;){if(g==e)break e;if(b&&o[b-1].to==g)g=o[--b].from;else{if(U[g-1]==l)break e;break}}if(f)f.push(m);else{m.to<a&&r.push(new ot(m.to,a,d));let g=m.direction==Mn!=!(d%2);vr(i,g?n+1:n,s,m.inner,m.from,m.to,r),a=m.from}p=m.from}else{if(p==e||(c?U[p-1]!=l:U[p-1]==l))break;p--}f?wr(i,p,a,n+1,s,f,r):p<a&&r.push(new ot(p,a,d)),a=p}}function vr(i,e,t,n,s,o,r){let l=e%2?2:1;Zp(i,s,o,n,l),em(i,s,o,n,l),tm(s,o,n,l),wr(i,s,o,e,t,n,r)}function nm(i,e,t){if(!i)return[new ot(0,0,e==pl?1:0)];if(e==Mn&&!t.length&&!Qp.test(i))return Kc(i.length);if(t.length)for(;i.length>U.length;)U[U.length]=256;let n=[],s=e==Mn?0:1;return vr(i,s,s,t,0,i.length,n),n}function Kc(i){return[new ot(0,i,0)]}let jc="";function im(i,e,t,n,s){var o;if(!i.length)return null;let r=n.head-i.from,l;if(n.head==i.from&&n.assoc<0){if(!s)return null;r=e[l=0].side(!1,t)}else if(n.head==i.to&&n.assoc>0){if(s)return null;r=e[l=e.length-1].side(!0,t)}else l=ot.find(e,r,(o=n.bidiLevel)!==null&&o!==void 0?o:-1,n.assoc);let a=e[l],h=a.side(s,t);if(r==h){let f=l+=s?1:-1;if(f<0||f>=e.length)return null;a=e[l=f],r=a.side(!s,t),h=a.side(s,t)}let c=oe(i.text,r,a.forward(s,t));(c<a.from||c>a.to)&&(c=h),jc=i.text.slice(Math.min(r,c),Math.max(r,c));let u=l==(s?e.length-1:0)?null:e[l+(s?1:-1)];if(c==h){if(!u)return s?v.cursor(i.to,1):v.cursor(i.from,-1);if(u.level+(s?0:1)<a.level)return v.cursor(u.side(!s,t)+i.from,u.forward(s,t)?1:-1,u.level)}return v.cursor(c+i.from,a.forward(s,t)?-1:1,a.level)}function sm(i,e,t){for(let n=e;n<t;n++){let s=$c(i.charCodeAt(n));if(s==1)return Mn;if(s==2||s==4)return pl}}const Uc=T.define(),Gc=T.define(),Yc=T.define(),Jc=T.define(),xr=T.define(),Xc=T.define(),Qc=T.define(),ml=T.define(),gl=T.define(),Zc=T.define({combine:i=>i.some(e=>e)}),eu=T.define({combine:i=>i.some(e=>e)}),tu=T.define();class yn{constructor(e,t,n,s,o,r=!1){this.range=e,this.y=t,this.x=n,this.yMargin=s,this.xMargin=o,this.isSnapshot=r}map(e){return e.empty?this:new yn(this.range.map(e),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}clip(e){return this.range.to<=e.doc.length?this:new yn(v.cursor(e.doc.length),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}}const Oi=N.define({map:(i,e)=>i.map(e)}),nu=N.define();function Ce(i,e,t){let n=i.facet(Jc);n.length?n[0](e):window.onerror&&window.onerror(String(e),t,void 0,void 0,e)||(t?console.error(t+":",e):console.error(e))}const pt=T.define({combine:i=>i.length?i[0]:!0});let om=0;const fn=T.define({combine(i){return i.filter((e,t)=>{for(let n=0;n<t;n++)if(i[n].plugin==e.plugin)return!1;return!0})}});class ee{constructor(e,t,n,s,o){this.id=e,this.create=t,this.domEventHandlers=n,this.domEventObservers=s,this.baseExtensions=o(this),this.extension=this.baseExtensions.concat(fn.of({plugin:this,arg:void 0}))}of(e){return this.baseExtensions.concat(fn.of({plugin:this,arg:e}))}static define(e,t){const{eventHandlers:n,eventObservers:s,provide:o,decorations:r}=t||{};return new ee(om++,e,n,s,l=>{let a=[];return r&&a.push(Ys.of(h=>{let c=h.plugin(l);return c?r(c):L.none})),o&&a.push(o(l)),a})}static fromClass(e,t){return ee.define((n,s)=>new e(n,s),t)}}class wo{constructor(e){this.spec=e,this.mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(e){if(this.value){if(this.mustUpdate){let t=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(t)}catch(n){if(Ce(t.state,n,"CodeMirror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch{}this.deactivate()}}}else if(this.spec)try{this.value=this.spec.plugin.create(e,this.spec.arg)}catch(t){Ce(e.state,t,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(e){var t;if(!((t=this.value)===null||t===void 0)&&t.destroy)try{this.value.destroy()}catch(n){Ce(e.state,n,"CodeMirror plugin crashed")}}deactivate(){this.spec=this.value=null}}const iu=T.define(),bl=T.define(),Ys=T.define(),su=T.define(),yl=T.define(),_i=T.define(),ou=T.define();function xa(i,e){let t=i.state.facet(ou);if(!t.length)return t;let n=t.map(o=>o instanceof Function?o(i):o),s=[];return P.spans(n,e.from,e.to,{point(){},span(o,r,l,a){let h=o-e.from,c=r-e.from,u=s;for(let f=l.length-1;f>=0;f--,a--){let d=l[f].spec.bidiIsolate,p;if(a>0&&u.length&&(p=u[u.length-1]).to==h&&p.direction==d)p.to=c,u=p.inner;else{let m={from:h,to:c,direction:d,inner:[]};u.push(m),u=m.inner}}}}),ru(e.text,s)}function ru(i,e){for(let t of e){if(t.direction==null){for(let n=t.from,s=0;n<t.to;s++){let o=s<t.inner.length?t.inner[s]:null,r=sm(i,n,o?o.from:t.to);if(r){t.direction=r;break}if(!o)break;n=o.to}t.direction==null&&(t.direction=j.LTR)}ru(i,t.inner)}return e}const lu=T.define();function wl(i){let e=0,t=0,n=0,s=0;for(let o of i.state.facet(lu)){let r=o(i);r&&(r.left!=null&&(e=Math.max(e,r.left)),r.right!=null&&(t=Math.max(t,r.right)),r.top!=null&&(n=Math.max(n,r.top)),r.bottom!=null&&(s=Math.max(s,r.bottom)))}return{left:e,right:t,top:n,bottom:s}}const Kn=T.define();class Ie{constructor(e,t,n,s){this.fromA=e,this.toA=t,this.fromB=n,this.toB=s}join(e){return new Ie(Math.min(this.fromA,e.fromA),Math.max(this.toA,e.toA),Math.min(this.fromB,e.fromB),Math.max(this.toB,e.toB))}addToSet(e){let t=e.length,n=this;for(;t>0;t--){let s=e[t-1];if(!(s.fromA>n.toA)){if(s.toA<n.fromA)break;n=n.join(s),e.splice(t-1,1)}}return e.splice(t,0,n),e}static extendWithRanges(e,t){if(t.length==0)return e;let n=[];for(let s=0,o=0,r=0;;){let l=s<e.length?e[s].fromB:1e9,a=o<t.length?t[o]:1e9,h=Math.min(l,a);if(h==1e9)break;let c=h+r,u=h,f=c;for(;;)if(o<t.length&&t[o]<=u){let d=t[o+1];o+=2,u=Math.max(u,d);for(let p=s;p<e.length&&e[p].fromB<=u;p++)r=e[p].toA-e[p].toB;f=Math.max(f,d+r)}else if(s<e.length&&e[s].fromB<=u){let d=e[s++];u=Math.max(u,d.toB),f=Math.max(f,d.toA),r=d.toA-d.toB}else break;n.push(new Ie(c,f,h,u))}return n}}class vs{constructor(e,t,n){this.view=e,this.state=t,this.transactions=n,this.flags=0,this.startState=e.state,this.changes=ne.empty(this.startState.doc.length);for(let o of n)this.changes=this.changes.compose(o.changes);let s=[];this.changes.iterChangedRanges((o,r,l,a)=>s.push(new Ie(o,r,l,a))),this.changedRanges=s}static create(e,t,n){return new vs(e,t,n)}get viewportChanged(){return(this.flags&4)>0}get viewportMoved(){return(this.flags&8)>0}get heightChanged(){return(this.flags&2)>0}get geometryChanged(){return this.docChanged||(this.flags&18)>0}get focusChanged(){return(this.flags&1)>0}get docChanged(){return!this.changes.empty}get selectionSet(){return this.transactions.some(e=>e.selection)}get empty(){return this.flags==0&&this.transactions.length==0}}const rm=[];class X{constructor(e,t,n=0){this.dom=e,this.length=t,this.flags=n,this.parent=null,e.cmTile=this}get breakAfter(){return this.flags&1}get children(){return rm}isWidget(){return!1}get isHidden(){return!1}isComposite(){return!1}isLine(){return!1}isText(){return!1}isBlock(){return!1}get domAttrs(){return null}sync(e){if(this.flags|=2,this.flags&4){this.flags&=-5;let t=this.domAttrs;t&&qp(this.dom,t)}}toString(){return this.constructor.name+(this.children.length?`(${this.children})`:"")+(this.breakAfter?"#":"")}destroy(){this.parent=null}setDOM(e){this.dom=e,e.cmTile=this}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.length}posBefore(e,t=this.posAtStart){let n=t;for(let s of this.children){if(s==e)return n;n+=s.length+s.breakAfter}throw new RangeError("Invalid child in posBefore")}posAfter(e){return this.posBefore(e)+e.length}covers(e){return!0}coordsIn(e,t,n){return null}domPosFor(e,t){let n=Dt(this.dom),s=this.length?e>0:t>0;return new $e(this.parent.dom,n+(s?1:0),e==0||e==this.length)}markDirty(e){this.flags&=-3,e&&(this.flags|=4),this.parent&&this.parent.flags&2&&this.parent.markDirty(!1)}get overrideDOMText(){return null}get root(){for(let e=this;e;e=e.parent)if(e instanceof Xs)return e;return null}static get(e){return e.cmTile}}class Js extends X{constructor(e){super(e,0),this._children=[]}isComposite(){return!0}get children(){return this._children}get lastChild(){return this.children.length?this.children[this.children.length-1]:null}append(e){this.children.push(e),e.parent=this}sync(e){if(this.flags&2)return;super.sync(e);let t=this.dom,n=null,s,o=(e==null?void 0:e.node)==t?e:null,r=0;for(let l of this.children){if(l.sync(e),r+=l.length+l.breakAfter,s=n?n.nextSibling:t.firstChild,o&&s!=l.dom&&(o.written=!0),l.dom.parentNode==t)for(;s&&s!=l.dom;)s=ka(s);else t.insertBefore(l.dom,s);n=l.dom}for(s=n?n.nextSibling:t.firstChild,o&&s&&(o.written=!0);s;)s=ka(s);this.length=r}}function ka(i){let e=i.nextSibling;return i.parentNode.removeChild(i),e}class Xs extends Js{constructor(e,t){super(t),this.view=e}owns(e){for(;e;e=e.parent)if(e==this)return!0;return!1}isBlock(){return!0}nearest(e){for(;;){if(!e)return null;let t=X.get(e);if(t&&this.owns(t))return t;e=e.parentNode}}blockTiles(e){for(let t=[],n=this,s=0,o=0;;)if(s==n.children.length){if(!t.length)return;n=n.parent,n.breakAfter&&o++,s=t.pop()}else{let r=n.children[s++];if(r instanceof mt)t.push(s),n=r,s=0;else{let l=o+r.length,a=e(r,o);if(a!==void 0)return a;o=l+r.breakAfter}}}resolveBlock(e,t){let n,s=-1,o,r=-1;if(this.blockTiles((l,a)=>{let h=a+l.length;if(e>=a&&e<=h){if(l.isWidget()&&t>=-1&&t<=1){if(l.flags&32)return!0;l.flags&16&&(n=void 0)}(a<e||e==h&&(t<-1?l.length:l.covers(1)))&&(!n||!l.isWidget()&&n.isWidget())&&(n=l,s=e-a),(h>e||e==a&&(t>1?l.length:l.covers(-1)))&&(!o||!l.isWidget()&&o.isWidget())&&(o=l,r=e-a)}}),!n&&!o)throw new Error("No tile at position "+e);return n&&t<0||!o?{tile:n,offset:s}:{tile:o,offset:r}}}class mt extends Js{constructor(e,t){super(e),this.wrapper=t}isBlock(){return!0}covers(e){return this.children.length?e<0?this.children[0].covers(-1):this.lastChild.covers(1):!1}get domAttrs(){return this.wrapper.attributes}static of(e,t){let n=new mt(t||document.createElement(e.tagName),e);return t||(n.flags|=4),n}}class En extends Js{constructor(e,t){super(e),this.attrs=t}isLine(){return!0}static start(e,t,n){let s=new En(t||document.createElement("div"),e);return(!t||!n)&&(s.flags|=4),s}get domAttrs(){return this.attrs}resolveInline(e,t,n=!1){let s=null,o=-1,r=null,l=-1;function a(c,u){for(let f=0,d=0;f<c.children.length&&d<=u;f++){let p=c.children[f],m=d+p.length;m>=u&&(p.isComposite()?a(p,u-d):(!r||n&&r.isHidden&&(t>0&&!(r.flags&32)||n&&am(r,p)))&&(m>u||p.flags&32&&t<=1)?(r=p,l=u-d):(d<u||p.flags&16&&!(n&&p.isHidden)&&t>=-1)&&(s=p,o=u-d)),d=m}}a(this,e);let h=(t<0?s:r)||s||r;return h?{tile:h,offset:h==s?o:l}:null}coordsIn(e,t,n){let s=this.resolveInline(e,t,!0);return s?s.tile.coordsIn(Math.max(0,s.offset),t,n):lm(this)}domIn(e,t){let n=this.resolveInline(e,t);if(n){let{tile:s,offset:o}=n;if(this.dom.contains(s.dom))return s.isText()?new $e(s.dom,Math.min(s.dom.nodeValue.length,o)):s.domPosFor(o,s.flags&16?1:s.flags&32?-1:t);let r=n.tile.parent,l=!1;for(let a of r.children){if(l)return new $e(a.dom,0);a==n.tile&&(l=!0)}}return new $e(this.dom,0)}}function lm(i){let e=i.dom.lastChild;if(!e)return i.dom.getBoundingClientRect();let t=ss(e);return t[t.length-1]||null}function am(i,e){let t=i.coordsIn(0,1),n=e.coordsIn(0,1);return t&&n&&n.top<t.bottom}class Se extends Js{constructor(e,t){super(e),this.mark=t}get domAttrs(){return this.mark.attrs}static of(e,t){let n=new Se(t||document.createElement(e.tagName),e);return t||(n.flags|=4),n}}class Kt extends X{constructor(e,t){super(e,t.length),this.text=t}sync(e){this.flags&2||(super.sync(e),this.dom.nodeValue!=this.text&&(e&&e.node==this.dom&&(e.written=!0),this.dom.nodeValue=this.text))}isText(){return!0}toString(){return JSON.stringify(this.text)}coordsIn(e,t,n){let s=this.dom.nodeValue.length;e>s&&(e=s);let o=e,r=e,l=0;e==0&&t<0||e==s&&t>=0?M.chrome||M.gecko||(e?(o--,l=1):r<s&&(r++,l=-1)):t<0?o--:r<s&&r++;let a=ai(this.dom,o,r).getClientRects();if(!a.length)return null;let h=a[(l?l<0:t>=0)?0:a.length-1];return M.safari&&!l&&h.width==0&&(h=Array.prototype.find.call(a,c=>c.width)||h),n==null?h:ws(h,(l?l>0:t<0)==n)}static of(e,t){let n=new Kt(t||document.createTextNode(e),e);return t||(n.flags|=2),n}}class Qt extends X{constructor(e,t,n,s){super(e,t,s),this.widget=n}isWidget(){return!0}get isHidden(){return this.widget.isHidden}covers(e){return this.flags&48?!1:(this.flags&(e<0?64:128))>0}coordsIn(e,t){return this.coordsInWidget(e,t,!1)}coordsInWidget(e,t,n){let s=this.widget.coordsAt(this.dom,e,t);if(s)return s;if(n)return ws(this.dom.getBoundingClientRect(),this.length?e==0:t<=0);{let o=this.dom.getClientRects(),r=null;if(!o.length)return null;let l=this.flags&16?!0:this.flags&32?!1:e>0;for(let a=l?o.length-1:0;r=o[a],!(e>0?a==0:a==o.length-1||r.top<r.bottom);a+=l?-1:1);return ws(r,!l)}}get overrideDOMText(){if(!this.length)return q.empty;let{root:e}=this;if(!e)return q.empty;let t=this.posAtStart;return e.view.state.doc.slice(t,t+this.length)}destroy(){super.destroy(),this.widget.destroy(this.dom)}static of(e,t,n,s,o){return o||(o=e.toDOM(t),e.editable||(o.contentEditable="false")),new Qt(o,n,e,s)}}class xs extends X{constructor(e){let t=document.createElement("img");t.className="cm-widgetBuffer",t.setAttribute("aria-hidden","true"),super(t,0,e)}get isHidden(){return!0}get overrideDOMText(){return q.empty}coordsIn(e,t,n){let s=this.dom.getBoundingClientRect();return n==null?s:ws(s,t>0==n)}}class hm{constructor(e){this.index=0,this.beforeBreak=!1,this.parents=[],this.tile=e}advance(e,t,n){let{tile:s,index:o,beforeBreak:r,parents:l}=this;for(;e||t>0;)if(s.isComposite())if(r){if(!e)break;n&&n.break(),e--,r=!1}else if(o==s.children.length){if(!e&&!l.length)break;n&&n.leave(s),r=!!s.breakAfter,{tile:s,index:o}=l.pop(),o++}else{let a=s.children[o],h=a.breakAfter;(t>0?a.length<=e:a.length<e)&&(!n||n.skip(a,0,a.length)!==!1||!a.isComposite)?(r=!!h,o++,e-=a.length):(l.push({tile:s,index:o}),s=a,o=0,n&&a.isComposite()&&n.enter(a))}else{let a=s.length;if(o<a&&e){let h=Math.min(e,a-o);n&&n.skip(s,o,o+h),e-=h,o+=h}if(o==a)r=!!s.breakAfter,{tile:s,index:o}=l.pop(),o++;else if(!e)break}return this.tile=s,this.index=o,this.beforeBreak=r,this}get root(){return this.parents.length?this.parents[0].tile:this.tile}}class cm{constructor(e,t,n,s){this.from=e,this.to=t,this.wrapper=n,this.rank=s}}class um{constructor(e,t,n){this.cache=e,this.root=t,this.blockWrappers=n,this.curLine=null,this.lastBlock=null,this.afterWidget=null,this.pos=0,this.wrappers=[],this.wrapperPos=0}addText(e,t,n,s){var o;this.flushBuffer();let r=this.ensureMarks(t,n),l=r.lastChild;if(l&&l.isText()&&!(l.flags&8)&&l.length+e.length<512){this.cache.reused.set(l,2);let a=r.children[r.children.length-1]=new Kt(l.dom,l.text+e);a.parent=r}else r.append(s||Kt.of(e,(o=this.cache.find(Kt))===null||o===void 0?void 0:o.dom));this.pos+=e.length,this.afterWidget=null}addComposition(e,t){let n=this.curLine;n.dom!=t.line.dom&&(n.setDOM(this.cache.reused.has(t.line)?vo(t.line.dom):t.line.dom),this.cache.reused.set(t.line,2));let s=n;for(let l=t.marks.length-1;l>=0;l--){let a=t.marks[l],h=s.lastChild;if(h instanceof Se&&h.mark.eq(a.mark))h.dom!=a.dom&&h.setDOM(vo(a.dom)),s=h;else{let{dom:c}=a;this.cache.reused.get(a)&&X.get(a.dom)&&(c=vo(a.dom));let u=Se.of(a.mark,c);s.append(u),s=u}this.cache.reused.set(a,2)}let o=X.get(e.text);o&&this.cache.reused.set(o,2);let r=new Kt(e.text,e.text.nodeValue);r.flags|=8,this.pos=e.range.toB,s.append(r)}addInlineWidget(e,t,n){let s=this.afterWidget&&e.flags&48&&(this.afterWidget.flags&48)==(e.flags&48);s||this.flushBuffer();let o=this.ensureMarks(t,n);!s&&!(e.flags&16)&&o.append(this.getBuffer(1)),o.append(e),this.pos+=e.length,this.afterWidget=e}addMark(e,t,n){this.flushBuffer(),this.ensureMarks(t,n).append(e),this.pos+=e.length,this.afterWidget=null}addBlockWidget(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}continueWidget(e){let t=this.afterWidget||this.lastBlock;t.length+=e,this.pos+=e}addLineStart(e,t){var n;e||(e=au);let s=En.start(e,t||((n=this.cache.find(En))===null||n===void 0?void 0:n.dom),!!t);this.getBlockPos().append(this.lastBlock=this.curLine=s)}addLine(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}addBreak(){this.lastBlock.flags|=1,this.endLine(),this.pos++}addLineStartIfNotCovered(e){this.blockPosCovered()||this.addLineStart(e)}ensureLine(e){this.curLine||this.addLineStart(e)}ensureMarks(e,t){var n;let s=this.curLine;for(let o=e.length-1;o>=0;o--){let r=e[o],l;if(t>0&&(l=s.lastChild)&&l instanceof Se&&l.mark.eq(r))s=l,t--;else{let a=Se.of(r,(n=this.cache.find(Se,h=>h.mark.eq(r)))===null||n===void 0?void 0:n.dom);s.append(a),s=a,t=0}}return s}endLine(){if(this.curLine){this.flushBuffer();let e=this.curLine.lastChild;(!e||!_a(this.curLine,!1)||e.dom.nodeName!="BR"&&e.isWidget()&&!(M.ios&&_a(this.curLine,!0)))&&this.curLine.append(this.cache.findWidget(xo,0,32)||new Qt(xo.toDOM(),0,xo,32)),this.curLine=this.afterWidget=null}}updateBlockWrappers(){this.wrapperPos>this.pos+1e4&&(this.blockWrappers.goto(this.pos),this.wrappers.length=0);for(let e=this.wrappers.length-1;e>=0;e--)this.wrappers[e].to<this.pos&&this.wrappers.splice(e,1);for(let e=this.blockWrappers;e.value&&e.from<=this.pos;e.next())if(e.to>=this.pos){let t=e.rank*102+e.value.rank,n=new cm(e.from,e.to,e.value,t),s=this.wrappers.length;for(;s>0&&(this.wrappers[s-1].rank-n.rank||this.wrappers[s-1].to-n.to)<0;)s--;this.wrappers.splice(s,0,n)}this.wrapperPos=this.pos}getBlockPos(){var e;this.updateBlockWrappers();let t=this.root;for(let n of this.wrappers){let s=t.lastChild;if(n.from<this.pos&&s instanceof mt&&s.wrapper.eq(n.wrapper))t=s;else{let o=mt.of(n.wrapper,(e=this.cache.find(mt,r=>r.wrapper.eq(n.wrapper)))===null||e===void 0?void 0:e.dom);t.append(o),t=o}}return t}blockPosCovered(){let e=this.lastBlock;return e!=null&&!e.breakAfter&&(!e.isWidget()||(e.flags&160)>0)}getBuffer(e){let t=2|(e<0?16:32),n=this.cache.find(xs,void 0,1);return n&&(n.flags=t),n||new xs(t)}flushBuffer(){this.afterWidget&&!(this.afterWidget.flags&32)&&(this.afterWidget.parent.append(this.getBuffer(-1)),this.afterWidget=null)}}class fm{constructor(e){this.skipCount=0,this.text="",this.textOff=0,this.cursor=e.iter()}skip(e){this.textOff+e<=this.text.length?this.textOff+=e:(this.skipCount+=e-(this.text.length-this.textOff),this.text="",this.textOff=0)}next(e){if(this.textOff==this.text.length){let{value:s,lineBreak:o,done:r}=this.cursor.next(this.skipCount);if(this.skipCount=0,r)throw new Error("Ran out of text content when drawing inline views");this.text=s;let l=this.textOff=Math.min(e,s.length);return o?null:s.slice(0,l)}let t=Math.min(this.text.length,this.textOff+e),n=this.text.slice(this.textOff,t);return this.textOff=t,n}}const ks=[Qt,En,Kt,Se,xs,mt,Xs];for(let i=0;i<ks.length;i++)ks[i].bucket=i;class dm{constructor(e){this.view=e,this.buckets=ks.map(()=>[]),this.index=ks.map(()=>0),this.reused=new Map}add(e){let t=e.constructor.bucket,n=this.buckets[t];n.length<6?n.push(e):n[this.index[t]=(this.index[t]+1)%6]=e}find(e,t,n=2){let s=e.bucket,o=this.buckets[s],r=this.index[s];for(let l=0;l<o.length;l++){let a=(l+r)%o.length,h=o[a];if((!t||t(h))&&!this.reused.has(h))return o.splice(a,1),a<r&&this.index[s]--,this.reused.set(h,n),h}return null}findWidget(e,t,n){let s=this.buckets[0];if(s.length)for(let o=0,r=0;;o++){if(o==s.length){if(r)return null;r=1,o=0}let l=s[o];if(!this.reused.has(l)&&(r==0?l.widget.compare(e):l.widget.constructor==e.constructor&&e.updateDOM(l.dom,this.view,l.widget)))return s.splice(o,1),o<this.index[0]&&this.index[0]--,l.widget==e&&l.length==t&&(l.flags&497)==n?(this.reused.set(l,1),l):(this.reused.set(l,2),new Qt(l.dom,t,e,l.flags&-498|n))}}reuse(e){return this.reused.set(e,1),e}maybeReuse(e,t=2){if(!this.reused.has(e))return this.reused.set(e,t),e.dom}clear(){for(let e=0;e<this.buckets.length;e++)this.buckets[e].length=this.index[e]=0}}class pm{constructor(e,t,n,s,o){this.view=e,this.decorations=s,this.disallowBlockEffectsFor=o,this.openWidget=!1,this.openMarks=0,this.cache=new dm(e),this.text=new fm(e.state.doc),this.builder=new um(this.cache,new Xs(e,e.contentDOM),P.iter(n)),this.cache.reused.set(t,2),this.old=new hm(t),this.reuseWalker={skip:(r,l,a)=>{if(this.cache.add(r),r.isComposite())return!1},enter:r=>this.cache.add(r),leave:()=>{},break:()=>{}}}run(e,t){let n=t&&this.getCompositionContext(t.text);for(let s=0,o=0,r=0;;){let l=r<e.length?e[r++]:null,a=l?l.fromA:this.old.root.length;if(a>s){let h=a-s;this.preserve(h,!r,!l),s=a,o+=h}if(!l)break;t&&l.fromA<=t.range.fromA&&l.toA>=t.range.toA?(this.forward(l.fromA,t.range.fromA,t.range.fromA<t.range.toA?1:-1),this.emit(o,t.range.fromB),this.builder.flushBuffer(),this.cache.clear(),this.builder.addComposition(t,n),this.text.skip(t.range.toB-t.range.fromB),this.forward(t.range.fromA,l.toA),this.emit(t.range.toB,l.toB)):(this.forward(l.fromA,l.toA),this.emit(o,l.toB)),o=l.toB,s=l.toA}return this.builder.curLine&&this.builder.endLine(),this.builder.root}preserve(e,t,n){let s=bm(this.old),o=this.openMarks;this.old.advance(e,n?1:-1,{skip:(r,l,a)=>{if(r.isWidget())if(this.openWidget)this.builder.continueWidget(a-l);else{let h=a>0||l<r.length?Qt.of(r.widget,this.view,a-l,r.flags&496,this.cache.maybeReuse(r)):this.cache.reuse(r);h.flags&256?(h.flags&=-2,this.builder.addBlockWidget(h)):(this.builder.ensureLine(null),this.builder.addInlineWidget(h,s,o),o=s.length)}else if(r.isText())this.builder.ensureLine(null),!l&&a==r.length&&!this.cache.reused.has(r)?this.builder.addText(r.text,s,o,this.cache.reuse(r)):(this.cache.add(r),this.builder.addText(r.text.slice(l,a),s,o)),o=s.length;else if(r.isLine())r.flags&=-2,this.cache.reused.set(r,1),this.builder.addLine(r);else if(r instanceof xs)this.cache.add(r);else if(r instanceof Se)this.builder.ensureLine(null),this.builder.addMark(r,s,o),this.cache.reused.set(r,1),o=s.length;else return!1;this.openWidget=!1},enter:r=>{r.isLine()?this.builder.addLineStart(r.attrs,this.cache.maybeReuse(r)):(this.cache.add(r),r instanceof Se&&s.unshift(r.mark)),this.openWidget=!1},leave:r=>{r.isLine()?s.length&&(s.length=o=0):r instanceof Se&&(s.shift(),o=Math.min(o,s.length))},break:()=>{this.builder.addBreak(),this.openWidget=!1}}),this.text.skip(e)}emit(e,t){let n=null,s=this.builder,o=-1,r=P.spans(this.decorations,e,t,{point:(l,a,h,c,u,f)=>{if(h instanceof Xt){if(this.disallowBlockEffectsFor[f]){if(h.block)throw new RangeError("Block decorations may not be specified via plugins");if(a>this.view.state.doc.lineAt(l).to)throw new RangeError("Decorations that replace line breaks may not be specified via plugins")}if(o=c.length,u>c.length)s.continueWidget(a-l);else{let d=h.widget||(h.block?Tn.block:Tn.inline),p=mm(h),m=this.cache.findWidget(d,a-l,p)||Qt.of(d,this.view,a-l,p);h.block?(h.startSide>0&&s.addLineStartIfNotCovered(n),s.addBlockWidget(m)):(s.ensureLine(n),s.addInlineWidget(m,c,u))}n=null}else n=gm(n,h);a>l&&this.text.skip(a-l)},span:(l,a,h,c)=>{for(let u=l;u<a;){let f=this.text.next(Math.min(512,a-u));f==null?(s.addLineStartIfNotCovered(n),s.addBreak(),u++):(s.ensureLine(n),s.addText(f,h,u==l?c:h.length),u+=f.length),n=null}o=h.length}});o>-1&&(this.openWidget=r>o),this.openWidget||s.addLineStartIfNotCovered(n),this.openMarks=r}forward(e,t,n=1){t-e<=10?this.old.advance(t-e,n,this.reuseWalker):(this.old.advance(5,-1,this.reuseWalker),this.old.advance(t-e-10,-1),this.old.advance(5,n,this.reuseWalker))}getCompositionContext(e){let t=[],n=null;for(let s=e.parentNode;;s=s.parentNode){let o=X.get(s);if(s==this.view.contentDOM)break;o instanceof Se?t.push(o):o!=null&&o.isLine()?n=o:o instanceof mt||(s.nodeName=="DIV"&&!n?n=new En(s,au):n||t.push(Se.of(new xi({tagName:s.nodeName.toLowerCase(),attributes:$p(s)}),s)))}return n?{line:n,marks:t}:null}}function _a(i,e){let t=n=>{for(let s of n.children)if((e?s.isText():s.length)||t(s))return!0;return!1};return t(i)}function mm(i){let e=i.isReplace?(i.startSide<0?64:0)|(i.endSide>0?128:0):i.startSide>0?32:16;return i.block&&(e|=256),e}const au={class:"cm-line"};function gm(i,e){let t=e.spec.attributes,n=e.spec.class;return!t&&!n||(i||(i={class:"cm-line"}),t&&fl(t,i),n&&(i.class+=" "+n)),i}function bm(i){let e=[];for(let t=i.parents.length;t>1;t--){let n=t==i.parents.length?i.tile:i.parents[t].tile;n instanceof Se&&e.push(n.mark)}return e}function vo(i){let e=X.get(i);return e&&e.setDOM(i.cloneNode()),i}class Tn extends vt{constructor(e){super(),this.tag=e}eq(e){return e.tag==this.tag}toDOM(){return document.createElement(this.tag)}updateDOM(e){return e.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}}Tn.inline=new Tn("span");Tn.block=new Tn("div");const xo=new class extends vt{toDOM(){return document.createElement("br")}get isHidden(){return!0}get editable(){return!0}};class Sa{constructor(e){this.view=e,this.decorations=[],this.blockWrappers=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.editContextFormatting=L.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.updateDeco(),this.tile=new Xs(e,e.contentDOM),this.updateInner([new Ie(0,0,0,e.state.doc.length)],null)}update(e){var t;let n=e.changedRanges;this.minWidth>0&&n.length&&(n.every(({fromA:c,toA:u})=>u<this.minWidthFrom||c>this.minWidthTo)?(this.minWidthFrom=e.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=e.changes.mapPos(this.minWidthTo,1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(e);let s=-1;this.view.inputState.composing>=0&&!this.view.observer.editContext&&(!((t=this.domChanged)===null||t===void 0)&&t.newSel?s=this.domChanged.newSel.head:!Am(e.changes,this.hasComposition)&&!e.selectionSet&&(s=e.state.selection.main.head));let o=s>-1?wm(this.view,e.changes,s):null;if(this.domChanged=null,this.hasComposition){let{from:c,to:u}=this.hasComposition;n=new Ie(c,u,e.changes.mapPos(c,-1),e.changes.mapPos(u,1)).addToSet(n.slice())}this.hasComposition=o?{from:o.range.fromB,to:o.range.toB}:null,(M.ie||M.chrome)&&!o&&e&&e.state.doc.lines!=e.startState.doc.lines&&(this.forceSelection=!0);let r=this.decorations,l=this.blockWrappers;this.updateDeco();let a=km(r,this.decorations,e.changes);a.length&&(n=Ie.extendWithRanges(n,a));let h=Sm(l,this.blockWrappers,e.changes);return h.length&&(n=Ie.extendWithRanges(n,h)),o&&!n.some(c=>c.fromA<=o.range.fromA&&c.toA>=o.range.toA)&&(n=o.range.addToSet(n.slice())),this.tile.flags&2&&n.length==0?!1:(this.updateInner(n,o),e.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(e,t){this.view.viewState.mustMeasureContent=!0;let{observer:n}=this.view;n.ignore(()=>{if(t||e.length){let r=this.tile,l=new pm(this.view,r,this.blockWrappers,this.decorations,this.dynamicDecorationMap);t&&X.get(t.text)&&l.cache.reused.set(X.get(t.text),2),this.tile=l.run(e,t),kr(r,l.cache.reused)}this.tile.dom.style.height=this.view.viewState.contentHeight/this.view.scaleY+"px",this.tile.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let o=M.chrome||M.ios?{node:n.selectionRange.focusNode,written:!1}:void 0;this.tile.sync(o),o&&(o.written||n.selectionRange.focusNode!=o.node||!this.tile.dom.contains(o.node))&&(this.forceSelection=!0),this.tile.dom.style.height=""});let s=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let o of this.tile.children)o.isWidget()&&o.widget instanceof ko&&s.push(o.dom);n.updateGaps(s)}updateEditContextFormatting(e){this.editContextFormatting=this.editContextFormatting.map(e.changes);for(let t of e.transactions)for(let n of t.effects)n.is(nu)&&(this.editContextFormatting=n.value)}updateSelection(e=!1,t=!1){(e||!this.view.observer.selectionRange.focusNode)&&this.view.observer.readSelectionRange();let{dom:n}=this.tile,s=this.view.root.activeElement,o=s==n,r=!o&&!(this.view.state.facet(pt)||n.tabIndex>-1)&&Qn(n,this.view.observer.selectionRange)&&!(s&&n.contains(s));if(!(o||t||r))return;let l=this.forceSelection;this.forceSelection=!1;let a=this.view.state.selection.main,h,c;if(a.empty?c=h=this.inlineDOMNearPos(a.anchor,a.assoc||1):(c=this.inlineDOMNearPos(a.head,a.head==a.from?1:-1),h=this.inlineDOMNearPos(a.anchor,a.anchor==a.from?1:-1)),M.gecko&&a.empty&&!this.hasComposition&&ym(h)){let f=document.createTextNode("");this.view.observer.ignore(()=>h.node.insertBefore(f,h.node.childNodes[h.offset]||null)),h=c=new $e(f,0),l=!0}let u=this.view.observer.selectionRange;(l||!u.focusNode||(!Zn(h.node,h.offset,u.anchorNode,u.anchorOffset)||!Zn(c.node,c.offset,u.focusNode,u.focusOffset))&&!this.suppressWidgetCursorChange(u,a))&&(this.view.observer.ignore(()=>{M.android&&M.chrome&&n.contains(u.focusNode)&&Cm(u.focusNode,n)&&(n.blur(),n.focus({preventScroll:!0}));let f=li(this.view.root);if(f)if(a.empty){if(M.gecko){let d=vm(h.node,h.offset);if(d&&d!=3){let p=(d==1?Hc:Vc)(h.node,h.offset);p&&(h=new $e(p.node,p.offset))}}f.collapse(h.node,h.offset),a.bidiLevel!=null&&f.caretBidiLevel!==void 0&&(f.caretBidiLevel=a.bidiLevel)}else if(f.extend){f.collapse(h.node,h.offset);try{f.extend(c.node,c.offset)}catch{}}else{let d=document.createRange();a.anchor>a.head&&([h,c]=[c,h]),d.setEnd(c.node,c.offset),d.setStart(h.node,h.offset),f.removeAllRanges(),f.addRange(d)}r&&this.view.root.activeElement==n&&(n.blur(),s&&s.focus())}),this.view.observer.setSelectionRange(h,c)),this.impreciseAnchor=h.precise?null:new $e(u.anchorNode,u.anchorOffset),this.impreciseHead=c.precise?null:new $e(u.focusNode,u.focusOffset)}suppressWidgetCursorChange(e,t){return this.hasComposition&&t.empty&&Zn(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)&&this.posFromDOM(e.focusNode,e.focusOffset)==t.head}enforceCursorAssoc(){if(this.hasComposition)return;let{view:e}=this,t=e.state.selection.main,n=li(e.root),{anchorNode:s,anchorOffset:o}=e.observer.selectionRange;if(!n||!t.empty||!t.assoc||!n.modify)return;let r=this.lineAt(t.head,t.assoc);if(!r)return;let l=r.posAtStart;if(t.head==l||t.head==l+r.length)return;let a=this.coordsAt(t.head,-1),h=this.coordsAt(t.head,1);if(!a||!h||a.bottom>h.top)return;let c=this.domAtPos(t.head+t.assoc,t.assoc);n.collapse(c.node,c.offset),n.modify("move",t.assoc<0?"forward":"backward","lineboundary"),e.observer.readSelectionRange();let u=e.observer.selectionRange;e.docView.posFromDOM(u.anchorNode,u.anchorOffset)!=t.from&&n.collapse(s,o)}posFromDOM(e,t){let n=this.tile.nearest(e);if(!n)return this.tile.dom.compareDocumentPosition(e)&2?0:this.view.state.doc.length;let s=n.posAtStart;if(n.isComposite()){let o;if(e==n.dom)o=n.dom.childNodes[t];else{let r=gt(e)==0?0:t==0?-1:1;for(;;){let l=e.parentNode;if(l==n.dom)break;r==0&&l.firstChild!=l.lastChild&&(e==l.firstChild?r=-1:r=1),e=l}r<0?o=e:o=e.nextSibling}if(o==n.dom.firstChild)return s;for(;o&&!X.get(o);)o=o.nextSibling;if(!o)return s+n.length;for(let r=0,l=s;;r++){let a=n.children[r];if(a.dom==o)return l;l+=a.length+a.breakAfter}}else return n.isText()?e==n.dom?s+t:s+(t?n.length:0):s}domAtPos(e,t){let{tile:n,offset:s}=this.tile.resolveBlock(e,t);return n.isWidget()?n.domPosFor(s,t):n.domIn(s,t)}inlineDOMNearPos(e,t){let n,s=-1,o=!1,r,l=-1,a=!1;return this.tile.blockTiles((h,c)=>{if(h.isWidget()){if(h.flags&32&&c>=e)return!0;h.flags&16&&(o=!0)}else{let u=c+h.length;if(c<=e&&(n=h,s=e-c,o=u<e),u>=e&&!r&&(r=h,l=e-c,a=c>e),c>e&&r)return!0}}),!n&&!r?this.domAtPos(e,t):(o&&r?n=null:a&&n&&(r=null),n&&t<0||!r?n.domIn(s,t):r.domIn(l,t))}coordsAt(e,t,n){let{tile:s,offset:o}=this.tile.resolveBlock(e,t);return s.isWidget()?s.widget instanceof ko?null:s.coordsInWidget(o,t,!0):s.coordsIn(o,t,n)}lineAt(e,t){let{tile:n}=this.tile.resolveBlock(e,t);return n.isLine()?n:null}coordsForChar(e){let{tile:t,offset:n}=this.tile.resolveBlock(e,1);if(!t.isLine())return null;function s(o,r){if(o.isComposite())for(let l of o.children){if(l.length>=r){let a=s(l,r);if(a)return a}if(r-=l.length,r<0)break}else if(o.isText()&&r<o.length){let l=oe(o.text,r);if(l==r)return null;let a=ai(o.dom,r,l).getClientRects();for(let h=0;h<a.length;h++){let c=a[h];if(h==a.length-1||c.top<c.bottom&&c.left<c.right)return c}}return null}return s(t,n)}measureVisibleLineHeights(e){let t=[],{from:n,to:s}=e,o=this.view.contentDOM.clientWidth,r=o>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+1,l=-1,a=this.view.textDirection==j.LTR,h=0,c=(u,f,d)=>{for(let p=0;p<u.children.length&&!(f>s);p++){let m=u.children[p],g=f+m.length,b=m.dom.getBoundingClientRect(),{height:k}=b;if(d&&!p&&(h+=b.top-d.top),m instanceof mt)g>n&&c(m,f,b);else if(f>=n&&(h>0&&t.push(-h),t.push(k+h),h=0,r)){let w=m.dom.lastChild,x=w?ss(w):[];if(x.length){let y=x[x.length-1],_=a?y.right-b.left:b.right-y.left;_>l&&(l=_,this.minWidth=o,this.minWidthFrom=f,this.minWidthTo=g)}}d&&p==u.children.length-1&&(h+=d.bottom-b.bottom),f=g+m.breakAfter}};return c(this.tile,0,null),t}textDirectionAt(e){let{tile:t}=this.tile.resolveBlock(e,1);return getComputedStyle(t.dom).direction=="rtl"?j.RTL:j.LTR}measureTextSize(){let e=this.tile.blockTiles(r=>{if(r.isLine()&&r.children.length&&r.length<=20){let l=0,a;for(let h of r.children){if(!h.isText()||/[^ -~]/.test(h.text))return;let c=ss(h.dom);if(c.length!=1)return;l+=c[0].width,a=c[0].height}if(l)return{lineHeight:r.dom.getBoundingClientRect().height,charWidth:l/r.length,textHeight:a}}});if(e)return e;let t=document.createElement("div"),n,s,o;return t.className="cm-line",t.style.width="99999px",t.style.position="absolute",t.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.tile.dom.appendChild(t);let r=ss(t.firstChild)[0];n=t.getBoundingClientRect().height,s=r&&r.width?r.width/27:7,o=r&&r.height?r.height:n,t.remove()}),{lineHeight:n,charWidth:s,textHeight:o}}computeBlockGapDeco(){let e=[],t=this.view.viewState;for(let n=0,s=0;;s++){let o=s==t.viewports.length?null:t.viewports[s],r=o?o.from-1:this.view.state.doc.length;if(r>n){let l=(t.lineBlockAt(r).bottom-t.lineBlockAt(n).top)/this.view.scaleY;e.push(L.replace({widget:new ko(l),block:!0,inclusive:!0,isBlockGap:!0}).range(n,r))}if(!o)break;n=o.to+1}return L.set(e)}updateDeco(){let e=1,t=this.view.state.facet(Ys).map(o=>(this.dynamicDecorationMap[e++]=typeof o=="function")?o(this.view):o),n=!1,s=this.view.state.facet(yl).map((o,r)=>{let l=typeof o=="function";return l&&(n=!0),l?o(this.view):o});for(s.length&&(this.dynamicDecorationMap[e++]=n,t.push(P.join(s))),this.decorations=[this.editContextFormatting,...t,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];e<this.decorations.length;)this.dynamicDecorationMap[e++]=!1;this.blockWrappers=this.view.state.facet(su).map(o=>typeof o=="function"?o(this.view):o)}scrollIntoView(e){if(e.isSnapshot){let h=this.view.viewState.lineBlockAt(e.range.head);this.view.scrollDOM.scrollTop=h.top-e.yMargin,this.view.scrollDOM.scrollLeft=e.xMargin;return}for(let h of this.view.state.facet(tu))try{if(h(this.view,e.range,e))return!0}catch(c){Ce(this.view.state,c,"scroll handler")}let{range:t}=e,n=this.coordsAt(t.head,t.assoc||(t.head>t.anchor?-1:1)),s;if(!n)return;!t.empty&&(s=this.coordsAt(t.anchor,t.anchor>t.head?-1:1))&&(n={left:Math.min(n.left,s.left),top:Math.min(n.top,s.top),right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)});let o=wl(this.view),r={left:n.left-o.left,top:n.top-o.top,right:n.right+o.right,bottom:n.bottom+o.bottom},{offsetWidth:l,offsetHeight:a}=this.view.scrollDOM;if(jp(this.view.scrollDOM,r,t.head<t.anchor?-1:1,e.x,e.y,Math.max(Math.min(e.xMargin,l),-l),Math.max(Math.min(e.yMargin,a),-a),this.view.textDirection==j.LTR),window.visualViewport&&window.innerHeight-window.visualViewport.height>1&&(n.top>window.visualViewport.offsetTop+window.visualViewport.height||n.bottom<window.visualViewport.offsetTop)){let h=this.view.docView.lineAt(t.head,1);if(h){let c=Nc(h.dom);h.dom.scrollIntoView({block:"nearest"}),Pc(c,!1)}}}lineHasWidget(e){let t=n=>n.isWidget()||n.children.some(t);return t(this.tile.resolveBlock(e,1).tile)}destroy(){kr(this.tile)}}function kr(i,e){let t=e==null?void 0:e.get(i);if(t!=1){t==null&&i.destroy();for(let n of i.children)kr(n,e)}}function ym(i){return re(i.node)&&i.node.firstChild&&(i.offset==0||i.node.childNodes[i.offset-1].contentEditable=="false")&&(i.offset==i.node.childNodes.length||i.node.childNodes[i.offset].contentEditable=="false")}function hu(i,e){let t=i.observer.selectionRange;if(!t.focusNode)return null;let n=Hc(t.focusNode,t.focusOffset),s=Vc(t.focusNode,t.focusOffset),o=n||s;if(s&&n&&s.node!=n.node){let l=X.get(s.node);if(!l||l.isText()&&l.text!=s.node.nodeValue)o=s;else if(i.docView.lastCompositionAfterCursor){let a=X.get(n.node);!a||a.isText()&&a.text!=n.node.nodeValue||(o=s)}}if(i.docView.lastCompositionAfterCursor=o!=n,!o)return null;let r=e-o.offset;return{from:r,to:r+o.node.nodeValue.length,node:o.node}}function wm(i,e,t){let n=hu(i,t);if(!n)return null;let{node:s,from:o,to:r}=n,l=s.nodeValue;if(/[\n\r]/.test(l)||i.state.doc.sliceString(n.from,n.to)!=l)return null;let a=e.invertedDesc;return{range:new Ie(a.mapPos(o),a.mapPos(r),o,r),text:s}}function vm(i,e){return re(i)?(e&&i.childNodes[e-1].contentEditable=="false"?1:0)|(e<i.childNodes.length&&i.childNodes[e].contentEditable=="false"?2:0):0}let xm=class{constructor(){this.changes=[]}compareRange(e,t){gn(e,t,this.changes)}comparePoint(e,t){gn(e,t,this.changes)}boundChange(e){gn(e,e,this.changes)}};function km(i,e,t){let n=new xm;return P.compare(i,e,t,n),n.changes}class _m{constructor(){this.changes=[]}compareRange(e,t){gn(e,t,this.changes)}comparePoint(){}boundChange(e){gn(e,e,this.changes)}}function Sm(i,e,t){let n=new _m;return P.compare(i,e,t,n),n.changes}function Cm(i,e){for(let t=i;t&&t!=e;t=t.assignedSlot||t.parentNode)if(re(t)&&t.contentEditable=="false")return!0;return!1}function Am(i,e){let t=!1;return e&&i.iterChangedRanges((n,s)=>{n<e.to&&s>e.from&&(t=!0)}),t}class ko extends vt{constructor(e){super(),this.height=e}toDOM(){let e=document.createElement("div");return e.className="cm-gap",this.updateDOM(e),e}eq(e){return e.height==this.height}updateDOM(e){return e.style.height=this.height+"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}}function Mm(i,e,t=1){let n=i.charCategorizer(e),s=i.doc.lineAt(e),o=e-s.from;if(s.length==0)return v.cursor(e);o==0?t=1:o==s.length&&(t=-1);let r=o,l=o;t<0?r=oe(s.text,o,!1):l=oe(s.text,o);let a=n(s.text.slice(r,l));for(;r>0;){let h=oe(s.text,r,!1);if(n(s.text.slice(h,r))!=a)break;r=h}for(;l<s.length;){let h=oe(s.text,l);if(n(s.text.slice(l,h))!=a)break;l=h}return v.undirectionalRange(r+s.from,l+s.from)}function Em(i,e,t,n,s){let o=Math.round((n-e.left)*i.defaultCharacterWidth);if(i.lineWrapping&&t.height>i.defaultLineHeight*1.5){let l=i.viewState.heightOracle.textHeight,a=Math.floor((s-t.top-(i.defaultLineHeight-l)*.5)/l);o+=a*i.viewState.heightOracle.lineLength}let r=i.state.sliceDoc(t.from,t.to);return t.from+cr(r,o,i.state.tabSize)}function _r(i,e,t){let n=i.lineBlockAt(e);if(Array.isArray(n.type)){let s;for(let o of n.type){if(o.from>e)break;if(!(o.to<e)){if(o.from<e&&o.to>e)return o;(!s||o.type==ue.Text&&(s.type!=o.type||(t<0?o.from<e:o.to>e)))&&(s=o)}}return s||n}return n}function Tm(i,e,t,n){let s=_r(i,e.head,e.assoc||-1),o=!n||s.type!=ue.Text||!(i.lineWrapping||s.widgetLineBreaks)?null:i.coordsAtPos(e.assoc<0&&e.head>s.from?e.head-1:e.head);if(o){let r=i.dom.getBoundingClientRect(),l=i.textDirectionAt(s.from),a=i.posAndSideAtCoords({x:t==(l==j.LTR)?r.right-1:r.left+1,y:(o.top+o.bottom)/2});if(a)return v.cursor(a.pos,a.assoc)}return v.cursor(t?s.to:s.from,t?1:-1)}function Ca(i,e,t,n){let s=i.state.doc.lineAt(e.head),o=i.bidiSpans(s),r=i.textDirectionAt(s.from);for(let l=e,a=null;;){let h=im(s,o,r,l,t),c=jc;if(!h){if(s.number==(t?i.state.doc.lines:1))return l;c=`
`,s=i.state.doc.line(s.number+(t?1:-1)),o=i.bidiSpans(s),h=t?v.cursor(s.from,-1):v.cursor(s.to,1)}if(a){if(!a(c))return l}else{if(!n)return h;a=n(c)}l=h}}function Lm(i,e,t){let n=i.state.charCategorizer(e),s=n(t);return o=>{let r=n(o);return s==J.Space&&(s=r),s==r}}function Om(i,e,t,n){let s=e.head,o=t?1:-1;if(s==(t?i.state.doc.length:0))return v.cursor(s,e.assoc);let r=e.goalColumn,l,a=i.contentDOM.getBoundingClientRect(),h=i.coordsAtPos(s,e.assoc||((e.empty?t:e.head==e.from)?1:-1)),c=i.documentTop;if(h)r==null&&(r=h.left-a.left),l=o<0?h.top:h.bottom;else{let p=i.viewState.lineBlockAt(s);r==null&&(r=Math.min(a.right-a.left,i.defaultCharacterWidth*(s-p.from))),l=(o<0?p.top:p.bottom)+c}let u=a.left+r,f=i.viewState.heightOracle.textHeight>>1,d=n??f;for(let p=0;;p+=f){let m=l+(d+p)*o,g=Sr(i,{x:u,y:m},!1,o);if(t?m>a.bottom:m<a.top)return v.cursor(g.pos,g.assoc);let b=i.coordsAtPos(g.pos,g.assoc),k=b?(b.top+b.bottom)/2:0;if(!b||(t?k>l:k<l))return v.cursor(g.pos,g.assoc,void 0,r)}}function ei(i,e,t){for(;;){let n=0;for(let s of i)s.between(e-1,e+1,(o,r,l)=>{if(e>o&&e<r){let a=n||t||(e-o<r-e?-1:1);e=a<0?o:r,n=a}});if(!n)return e}}function cu(i,e){let t=null;for(let n=0;n<e.ranges.length;n++){let s=e.ranges[n],o=null;if(s.empty){let r=ei(i,s.from,0);r!=s.from&&(o=v.cursor(r,-1))}else{let r=ei(i,s.from,-1),l=ei(i,s.to,1);(r!=s.from||l!=s.to)&&(s.undirectional?o=v.undirectionalRange(s.from,s.to):o=v.range(s.from==s.anchor?r:l,s.from==s.head?r:l))}o&&(t||(t=e.ranges.slice()),t[n]=o)}return t?v.create(t,e.mainIndex):e}function _o(i,e,t){let n=ei(i.state.facet(_i).map(s=>s(i)),t.from,e.head>t.from?-1:1);return n==t.from?t:v.cursor(n,n<t.from?1:-1)}class st{constructor(e,t){this.pos=e,this.assoc=t}}function Sr(i,e,t,n){let s=i.contentDOM.getBoundingClientRect(),o=s.top+i.viewState.paddingTop,{x:r,y:l}=e,a=l-o,h;for(;;){if(a<0)return new st(0,1);if(a>i.viewState.docHeight)return new st(i.state.doc.length,-1);if(h=i.elementAtHeight(a),n==null)break;if(h.type==ue.Text){if(n<0?h.to<i.viewport.from:h.from>i.viewport.to)break;let f=i.docView.coordsAt(n<0?h.from:h.to,n>0?-1:1);if(f&&(n<0?f.top<=a+o:f.bottom>=a+o))break}let u=i.viewState.heightOracle.textHeight/2;a=n>0?h.bottom+u:h.top-u}if(i.viewport.from>=h.to||i.viewport.to<=h.from){if(t)return null;if(h.type==ue.Text){let u=Em(i,s,h,r,l);return new st(u,u==h.from?1:-1)}}if(h.type!=ue.Text)return a<(h.top+h.bottom)/2?new st(h.from,1):new st(h.to,-1);let c=i.docView.lineAt(h.from,2);return(!c||c.length!=h.length)&&(c=i.docView.lineAt(h.from,-2)),new Dm(i,r,l,i.textDirectionAt(h.from)).scanTile(c,h.from)}class Dm{constructor(e,t,n,s){this.view=e,this.x=t,this.y=n,this.baseDir=s,this.line=null,this.spans=null}bidiSpansAt(e){return(!this.line||this.line.from>e||this.line.to<e)&&(this.line=this.view.state.doc.lineAt(e),this.spans=this.view.bidiSpans(this.line)),this}baseDirAt(e,t){let{line:n,spans:s}=this.bidiSpansAt(e);return s[ot.find(s,e-n.from,-1,t)].level==this.baseDir}dirAt(e,t){let{line:n,spans:s}=this.bidiSpansAt(e);return s[ot.find(s,e-n.from,-1,t)].dir}bidiIn(e,t){let{spans:n,line:s}=this.bidiSpansAt(e);return n.length>1||n.length&&(n[0].level!=this.baseDir||n[0].to+s.from<t)}scan(e,t,n=!1){let s=0,o=e.length-1,r=new Set,l=this.bidiIn(e[0],e[o]),a,h,c=-1,u=1e9,f;e:for(;s<o;){let p=o-s,m=s+o>>1;t:if(r.has(m)){for(let k=1;k<p;k++){let w=m+k;if(w>=o&&(w-=p),!r.has(w)){m=w;break t}}break e}r.add(m);let g=t(m),b=0;if(g)for(let k=0;k<g.length;k++){let w=g[k];if(!(w.width==0&&g.length>1))if(w.bottom<this.y)(!a||a.bottom<w.bottom)&&(a=w),b=1;else if(w.top>this.y)(!h||h.top>w.top)&&(h=w),b=-1;else{let x=w.left>this.x?this.x-w.left:w.right<this.x?this.x-w.right:0,y=Math.abs(x);y<u&&(c=m,u=y,f=w),x&&(b=x<0==(this.baseDir==j.LTR)?-1:1)}}b==-1&&(!l||this.baseDirAt(e[m],1))?o=m:b==1&&(!l||this.baseDirAt(e[m+1],-1))&&(s=m+1)}if(!f){if(!h&&!a)return{i:0,after:!1};let p=a&&(!h||this.y-a.bottom<h.top-this.y)?a:h;return this.y=(p.top+p.bottom)/2,this.scan(e,t,!0)}if(u&&!n){let{top:p,bottom:m}=f;if(a&&a.bottom>(p+p+m)/3)return this.y=a.bottom-1,this.scan(e,t,!0);if(h&&h.top<(p+m+m)/3)return this.y=h.top+1,this.scan(e,t,!0)}let d=(l?this.dirAt(e[c],1):this.baseDir)==j.LTR;return{i:c,after:this.x>(f.left+f.right)/2==d}}scanText(e,t){let n=[];for(let o=0;o<e.length;o=oe(e.text,o))n.push(t+o);n.push(t+e.length);let s=this.scan(n,o=>{let r=n[o]-t,l=n[o+1]-t;return ai(e.dom,r,l).getClientRects()});return s.after?new st(n[s.i+1],-1):new st(n[s.i],1)}scanTile(e,t){if(!e.length)return new st(t,1);if(e.children.length==1){let l=e.children[0];if(l.isText())return this.scanText(l,t);if(l.isComposite())return this.scanTile(l,t)}let n=[t];for(let l=0,a=t;l<e.children.length;l++)n.push(a+=e.children[l].length);let s=this.scan(n,l=>{let a=e.children[l];return a.flags&48?null:(re(a.dom)?a.dom:ai(a.dom,0,a.length)).getClientRects()}),o=e.children[s.i],r=n[s.i];return o.isText()?this.scanText(o,r):o.isComposite()?this.scanTile(o,r):s.after?new st(n[s.i+1],-1):new st(r,1)}}const an="￿";class Bm{constructor(e,t){this.points=e,this.view=t,this.text="",this.lineSeparator=t.state.facet(V.lineSeparator)}append(e){this.text+=e}lineBreak(){this.text+=an}readRange(e,t){if(!e)return this;let n=e.parentNode;for(let s=e;;){this.findPointBefore(n,s);let o=this.text.length;this.readNode(s);let r=X.get(s),l=s.nextSibling;if(l==t){r!=null&&r.breakAfter&&!l&&n!=this.view.contentDOM&&this.lineBreak();break}let a=X.get(l);(r&&a?r.breakAfter:(r?r.breakAfter:ys(s))||ys(l)&&(s.nodeName!="BR"||r!=null&&r.isWidget())&&this.text.length>o)&&!Im(l,t)&&this.lineBreak(),s=l}return this.findPointBefore(n,t),this}readTextNode(e){let t=e.nodeValue;for(let n of this.points)n.node==e&&(n.pos=this.text.length+Math.min(n.offset,t.length));for(let n=0,s=this.lineSeparator?null:/\r\n?|\n/g;;){let o=-1,r=1,l;if(this.lineSeparator?(o=t.indexOf(this.lineSeparator,n),r=this.lineSeparator.length):(l=s.exec(t))&&(o=l.index,r=l[0].length),this.append(t.slice(n,o<0?t.length:o)),o<0)break;if(this.lineBreak(),r>1)for(let a of this.points)a.node==e&&a.pos>this.text.length&&(a.pos-=r-1);n=o+r}}readNode(e){let t=X.get(e),n=t&&t.overrideDOMText;if(n!=null){this.findPointInside(e,n.length);for(let s=n.iter();!s.next().done;)s.lineBreak?this.lineBreak():this.append(s.value)}else An(e)?this.readTextNode(e):e.nodeName=="BR"?e.nextSibling&&this.lineBreak():re(e)&&this.readRange(e.firstChild,null)}findPointBefore(e,t){for(let n of this.points)n.node==e&&e.childNodes[n.offset]==t&&(n.pos=this.text.length)}findPointInside(e,t){for(let n of this.points)(An(e)?n.node==e:e.contains(n.node))&&(n.pos=this.text.length+(Rm(e,n.node,n.offset)?t:0))}}function Rm(i,e,t){for(;;){if(!e||t<gt(e))return!1;if(e==i)return!0;t=Dt(e)+1,e=e.parentNode}}function Im(i,e){let t;for(;!(i==e||!i);i=i.nextSibling){let n=X.get(i);if(!(n!=null&&n.isWidget()))return!1;n&&(t||(t=[])).push(n)}if(t)for(let n of t){let s=n.overrideDOMText;if(s!=null&&s.length)return!1}return!0}class Aa{constructor(e,t){this.node=e,this.offset=t,this.pos=-1}}class Nm{constructor(e,t,n,s){this.typeOver=s,this.bounds=null,this.text="",this.domChanged=t>-1;let{impreciseHead:o,impreciseAnchor:r}=e.docView,l=e.state.selection;if(e.state.readOnly&&t>-1)this.newSel=null;else if(t>-1&&(this.bounds=uu(e.docView.tile,t,n,0))){let a=o||r?[]:Wm(e),h=new Bm(a,e);h.readRange(this.bounds.startDOM,this.bounds.endDOM),this.text=h.text,this.newSel=Fm(a,this.bounds.from)}else{let a=e.observer.selectionRange,h=o&&o.node==a.focusNode&&o.offset==a.focusOffset||!br(e.contentDOM,a.focusNode)?l.main.head:e.docView.posFromDOM(a.focusNode,a.focusOffset),c=r&&r.node==a.anchorNode&&r.offset==a.anchorOffset||!br(e.contentDOM,a.anchorNode)?l.main.anchor:e.docView.posFromDOM(a.anchorNode,a.anchorOffset),u=e.viewport;if((M.ios||M.chrome)&&h!=c&&Math.min(h,c)<=l.main.from&&Math.max(h,c)>=l.main.to&&(u.from>0||u.to<e.state.doc.length)){let f=Math.min(h,c),d=Math.max(h,c),p=u.from-f,m=u.to-d;(p==0||p==1||f==0)&&(m==0||m==-1||d==e.state.doc.length)&&(h=0,c=e.state.doc.length)}if(e.inputState.composing>-1&&l.ranges.length>1)this.newSel=l.replaceRange(v.range(c,h));else if(e.lineWrapping&&c==h&&!(l.main.empty&&l.main.head==h)&&e.inputState.lastTouchTime>Date.now()-100){let f=e.coordsAtPos(h,-1),d=0;f&&(d=e.inputState.lastTouchY<=f.bottom?-1:1),this.newSel=v.create([v.cursor(h,d)])}else this.newSel=v.single(c,h)}}}function uu(i,e,t,n){if(i.isComposite()){let s=-1,o=-1,r=-1,l=-1;for(let a=0,h=n,c=n;a<i.children.length;a++){let u=i.children[a],f=h+u.length;if(h<e&&f>t)return uu(u,e,t,h);if(f>=e&&s==-1&&(s=a,o=h),h>t&&u.dom.parentNode==i.dom){r=a,l=c;break}c=f,h=f+u.breakAfter}return{from:o,to:l<0?n+i.length:l,startDOM:(s?i.children[s-1].dom.nextSibling:null)||i.dom.firstChild,endDOM:r<i.children.length&&r>=0?i.children[r].dom:null}}else return i.isText()?{from:n,to:n+i.length,startDOM:i.dom,endDOM:i.dom.nextSibling}:null}function fu(i,e){let t,{newSel:n}=e,{state:s}=i,o=s.selection.main,r=i.inputState.lastKeyTime>Date.now()-100?i.inputState.lastKeyCode:-1;if(e.bounds){let{from:l,to:a}=e.bounds,h=o.from,c=null;(r===8||M.android&&e.text.length<a-l)&&(h=o.to,c="end");let u=s.doc.sliceString(l,a,an),f,d;!o.empty&&o.from>=l&&o.to<=a&&(e.typeOver||u!=e.text)&&u.slice(0,o.from-l)==e.text.slice(0,o.from-l)&&u.slice(o.to-l)==e.text.slice(f=e.text.length-(u.length-(o.to-l)))?t={from:o.from,to:o.to,insert:q.of(e.text.slice(o.from-l,f).split(an))}:(d=du(u,e.text,h-l,c))&&(M.chrome&&r==13&&d.toB==d.from+2&&e.text.slice(d.from,d.toB)==an+an&&d.toB--,t={from:l+d.from,to:l+d.toA,insert:q.of(e.text.slice(d.from,d.toB).split(an))})}else n&&(!i.hasFocus&&s.facet(pt)||Cr(n,o))&&(n=null);if(!t&&!n)return!1;if((M.mac||M.android)&&t&&t.from==t.to&&t.from==o.head-1&&/^\. ?$/.test(t.insert.toString())&&i.contentDOM.getAttribute("autocorrect")=="off"?(n&&t.insert.length==2&&(n=v.single(n.main.anchor-1,n.main.head-1)),t={from:t.from,to:t.to,insert:q.of([t.insert.toString().replace("."," ")])}):s.doc.lineAt(o.from).to<o.to&&i.docView.lineHasWidget(o.to)&&i.inputState.insertingTextAt>Date.now()-50?t={from:o.from,to:o.to,insert:s.toText(i.inputState.insertingText)}:M.chrome&&t&&t.from==t.to&&t.from==o.head&&t.insert.toString()==`
 `&&i.lineWrapping&&(n&&(n=v.single(n.main.anchor-1,n.main.head-1)),t={from:o.from,to:o.to,insert:q.of([" "])}),t)return vl(i,t,n,r);if(n&&!Cr(n,o)){let l=!1,a="select";return i.inputState.lastSelectionTime>Date.now()-50&&(i.inputState.lastSelectionOrigin=="select"&&(l=!0),a=i.inputState.lastSelectionOrigin,a=="select.pointer"&&(n=cu(s.facet(_i).map(h=>h(i)),n))),i.dispatch({selection:n,scrollIntoView:l,userEvent:a}),!0}else return!1}function vl(i,e,t,n=-1){if(M.ios&&i.inputState.flushIOSKey(e))return!0;let s=i.state.selection.main;if(M.android&&(e.to==s.to&&(e.from==s.from||e.from==s.from-1&&i.state.sliceDoc(e.from,s.from)==" ")&&e.insert.length==1&&e.insert.lines==2&&bn(i.contentDOM,"Enter",13)||(e.from==s.from-1&&e.to==s.to&&e.insert.length==0||n==8&&e.insert.length<e.to-e.from&&e.to>s.head)&&bn(i.contentDOM,"Backspace",8)||e.from==s.from&&e.to==s.to+1&&e.insert.length==0&&bn(i.contentDOM,"Delete",46)))return!0;let o=e.insert.toString();i.inputState.composing>=0&&i.inputState.composing++;let r,l=()=>r||(r=Pm(i,e,t));return i.state.facet(Xc).some(a=>a(i,e.from,e.to,o,l))||i.dispatch(l()),!0}function Pm(i,e,t){let n,s=i.state,o=s.selection.main,r=-1;if(e.from==e.to&&e.from<o.from||e.from>o.to){let a=e.from<o.from?-1:1,h=a<0?o.from:o.to,c=ei(s.facet(_i).map(u=>u(i)),h,a);e.from==c&&(r=c)}if(r>-1)n={changes:e,selection:v.cursor(e.from+e.insert.length,-1)};else if(e.from>=o.from&&e.to<=o.to&&e.to-e.from>=(o.to-o.from)/3&&(!t||t.main.empty&&t.main.from==e.from+e.insert.length)&&i.inputState.composing<0){let a=o.from<e.from?s.sliceDoc(o.from,e.from):"",h=o.to>e.to?s.sliceDoc(e.to,o.to):"";n=s.replaceSelection(i.state.toText(a+e.insert.sliceString(0,void 0,i.state.lineBreak)+h))}else{let a=s.changes(e),h=t&&t.main.to<=a.newLength?t.main:void 0;if(s.selection.ranges.length>1&&(i.inputState.composing>=0||i.inputState.compositionPendingChange)&&e.to<=o.to+10&&e.to>=o.to-10){let c=i.state.sliceDoc(e.from,e.to),u,f=t&&hu(i,t.main.head);if(f){let p=e.insert.length-(e.to-e.from);u={from:f.from,to:f.to-p}}else u=i.state.doc.lineAt(o.head);let d=o.to-e.to;n=s.changeByRange(p=>{if(p.from==o.from&&p.to==o.to)return{changes:a,range:h||p.map(a)};let m=p.to-d,g=m-c.length;if(i.state.sliceDoc(g,m)!=c||m>=u.from&&g<=u.to)return{range:p};let b=s.changes({from:g,to:m,insert:e.insert}),k=p.to-o.to;return{changes:b,range:h?v.range(Math.max(0,h.anchor+k),Math.max(0,h.head+k)):p.map(b)}})}else n={changes:a,selection:h&&s.selection.replaceRange(h)}}let l="input.type";return(i.composing||i.inputState.compositionPendingChange&&i.inputState.compositionEndedAt>Date.now()-50)&&(i.inputState.compositionPendingChange=!1,l+=".compose",i.inputState.compositionFirstChange&&(l+=".start",i.inputState.compositionFirstChange=!1)),s.update(n,{userEvent:l,scrollIntoView:!0})}function du(i,e,t,n){let s=Math.min(i.length,e.length),o=0;for(;o<s&&i.charCodeAt(o)==e.charCodeAt(o);)o++;if(o==s&&i.length==e.length)return null;let r=i.length,l=e.length;for(;r>0&&l>0&&i.charCodeAt(r-1)==e.charCodeAt(l-1);)r--,l--;if(n=="end"){let a=Math.max(0,o-Math.min(r,l));t-=r+a-o}if(r<o&&i.length<e.length){let a=t<=o&&t>=r?o-t:0;o-=a,l=o+(l-r),r=o}else if(l<o){let a=t<=o&&t>=l?o-t:0;o-=a,r=o+(r-l),l=o}return{from:o,toA:r,toB:l}}function Wm(i){let e=[];if(i.root.activeElement!=i.contentDOM)return e;let{anchorNode:t,anchorOffset:n,focusNode:s,focusOffset:o}=i.observer.selectionRange;return t&&(e.push(new Aa(t,n)),(s!=t||o!=n)&&e.push(new Aa(s,o))),e}function Fm(i,e){if(i.length==0)return null;let t=i[0].pos,n=i.length==2?i[1].pos:t;return t<0||n<0?null:t==n?v.create([v.cursor(n+e,-1)]):v.single(t+e,n+e)}function Cr(i,e){return e.head==i.main.head&&e.anchor==i.main.anchor}class Hm{setSelectionOrigin(e){this.lastSelectionOrigin=e,this.lastSelectionTime=Date.now()}constructor(e){this.view=e,this.lastKeyCode=0,this.lastKeyTime=0,this.touchActive=!1,this.lastTouchTime=0,this.lastTouchX=0,this.lastTouchY=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=0,this.lastWheelEvent=0,this.pendingIOSKey=void 0,this.lastIOSMomentumScroll=0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.insertingText="",this.insertingTextAt=0,this.mouseSelection=null,this.draggedContent=null,this.handleEvent=this.handleEvent.bind(this),this.notifiedFocused=e.hasFocus,M.safari&&e.contentDOM.addEventListener("input",()=>null),M.gecko&&ng(e.contentDOM.ownerDocument)}handleEvent(e){!Ym(this.view,e)||this.ignoreDuringComposition(e)||e.type=="keydown"&&this.keydown(e)||(this.view.updateState!=0?Promise.resolve().then(()=>this.runHandlers(e.type,e)):this.runHandlers(e.type,e))}runHandlers(e,t){let n=this.handlers[e];if(n){for(let s of n.observers)s(this.view,t);for(let s of n.handlers){if(t.defaultPrevented)break;if(s(this.view,t)){t.preventDefault();break}}}}ensureHandlers(e){let t=qm(e),n=this.handlers,s=this.view.contentDOM;for(let o in t)if(o!="scroll"){let r=!t[o].handlers.length,l=n[o];l&&r!=!l.handlers.length&&(s.removeEventListener(o,this.handleEvent),l=null),l||s.addEventListener(o,this.handleEvent,{passive:r})}for(let o in n)o!="scroll"&&!t[o]&&s.removeEventListener(o,this.handleEvent);this.handlers=t}keydown(e){if(this.lastKeyCode=e.keyCode,this.lastKeyTime=Date.now(),e.keyCode==9&&this.tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&e.keyCode!=27&&mu.indexOf(e.keyCode)<0&&(this.tabFocusMode=-1),M.android&&M.chrome&&!e.synthetic&&(e.keyCode==13||e.keyCode==8))return this.view.observer.delayAndroidKey(e.key,e.keyCode),!0;if(M.ios&&!e.synthetic&&!e.altKey&&!e.metaKey&&(pu.some(t=>t.keyCode==e.keyCode)&&!e.ctrlKey||$m.indexOf(e.key)>-1&&e.ctrlKey)){let t={ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey,shiftKey:e.shiftKey};t.shiftKey&&M.ios&&!/^(off|none)$/.test(this.view.contentDOM.autocapitalize)&&Vm(this.view.win)&&(t.shiftKey=!1);let n=this.pendingIOSKey={key:e.key,keyCode:e.keyCode,mods:t};return setTimeout(()=>{this.pendingIOSKey==n&&this.flushIOSKey()},50),!0}return e.keyCode!=229&&this.view.observer.forceFlush(),!1}flushIOSKey(e){let t=this.pendingIOSKey;return!t||this.view.observer.pendingRecords().length||t.key=="Enter"&&e&&e.from<e.to&&/^\S+$/.test(e.insert.toString())?!1:(this.pendingIOSKey=void 0,bn(this.view.contentDOM,t.key,t.keyCode,t.mods))}ignoreDuringComposition(e){return!/^key/.test(e.type)||e.synthetic?!1:this.composing>0?!0:M.safari&&!M.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100?(this.compositionPendingKey=!1,!0):!1}startMouseSelection(e){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=e}update(e){this.view.observer.update(e),this.mouseSelection&&this.mouseSelection.update(e),this.draggedContent&&e.docChanged&&(this.draggedContent=this.draggedContent.map(e.changes)),e.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&this.mouseSelection.destroy()}}function Vm(i){return i.visualViewport?i.visualViewport.height*i.visualViewport.scale/i.document.documentElement.clientHeight<.85:!1}function Ma(i,e){return(t,n)=>{try{return e.call(i,n,t)}catch(s){Ce(t.state,s)}}}function qm(i){let e=Object.create(null);function t(n){return e[n]||(e[n]={observers:[],handlers:[]})}for(let n of i){let s=n.spec,o=s&&s.plugin.domEventHandlers,r=s&&s.plugin.domEventObservers;if(o)for(let l in o){let a=o[l];a&&t(l).handlers.push(Ma(n.value,a))}if(r)for(let l in r){let a=r[l];a&&t(l).observers.push(Ma(n.value,a))}}for(let n in ze)t(n).handlers.push(ze[n]);for(let n in xe)t(n).observers.push(xe[n]);return e}const pu=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"deleteContentForward"}],$m="dthko",mu=[16,17,18,20,91,92,224,225],Di=6;function Bi(i){return Math.max(0,i)*.7+8}function zm(i,e){return Math.max(Math.abs(i.clientX-e.clientX),Math.abs(i.clientY-e.clientY))}class Km{constructor(e,t,n,s){this.view=e,this.startEvent=t,this.style=n,this.mustSelect=s,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=t,this.scrollParents=Ic(e.contentDOM),this.atoms=e.state.facet(_i).map(r=>r(e));let o=e.contentDOM.ownerDocument;o.addEventListener("mousemove",this.move=this.move.bind(this)),o.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=t.shiftKey,this.multiple=e.state.facet(V.allowMultipleSelections)&&jm(e,t),this.dragging=Gm(e,t)&&yu(t)==1?null:!1}start(e){this.dragging===!1&&this.select(e)}move(e){if(e.buttons==0)return this.destroy();if(this.dragging||this.dragging==null&&zm(this.startEvent,e)<10)return;this.select(this.lastEvent=e);let t=0,n=0,s=0,o=0,r=this.view.win.innerWidth,l=this.view.win.innerHeight;this.scrollParents.x&&({left:s,right:r}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:o,bottom:l}=this.scrollParents.y.getBoundingClientRect());let a=wl(this.view);e.clientX-a.left<=s+Di?t=-Bi(s-e.clientX):e.clientX+a.right>=r-Di&&(t=Bi(e.clientX-r)),e.clientY-a.top<=o+Di?n=-Bi(o-e.clientY):e.clientY+a.bottom>=l-Di&&(n=Bi(e.clientY-l)),this.setScrollSpeed(t,n)}up(e){this.dragging==null&&this.select(this.lastEvent),this.dragging||e.preventDefault(),this.destroy()}destroy(){this.setScrollSpeed(0,0);let e=this.view.contentDOM.ownerDocument;e.removeEventListener("mousemove",this.move),e.removeEventListener("mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(e,t){this.scrollSpeed={x:e,y:t},e||t?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(this.scrolling),this.scrolling=-1)}scroll(){let{x:e,y:t}=this.scrollSpeed;e&&this.scrollParents.x&&(this.scrollParents.x.scrollLeft+=e,e=0),t&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=t,t=0),(e||t)&&this.view.win.scrollBy(e,t),this.dragging===!1&&this.select(this.lastEvent)}select(e){let{view:t}=this,n=cu(this.atoms,this.style.get(e,this.extend,this.multiple));(this.mustSelect||!n.eq(t.state.selection,this.dragging===!1))&&this.view.dispatch({selection:n,userEvent:"select.pointer"}),this.mustSelect=!1}update(e){e.transactions.some(t=>t.isUserEvent("input.type"))?this.destroy():this.style.update(e)&&setTimeout(()=>this.select(this.lastEvent),20)}}function jm(i,e){let t=i.state.facet(Uc);return t.length?t[0](e):M.mac?e.metaKey:e.ctrlKey}function Um(i,e){let t=i.state.facet(Gc);return t.length?t[0](e):M.mac?!e.altKey:!e.ctrlKey}function Gm(i,e){let{main:t}=i.state.selection;if(t.empty)return!1;let n=li(i.root);if(!n||n.rangeCount==0)return!0;let s=n.getRangeAt(0).getClientRects();for(let o=0;o<s.length;o++){let r=s[o];if(r.left<=e.clientX&&r.right>=e.clientX&&r.top<=e.clientY&&r.bottom>=e.clientY)return!0}return!1}function Ym(i,e){if(!e.bubbles)return!0;if(e.defaultPrevented)return!1;for(let t=e.target,n;t!=i.contentDOM;t=t.parentNode)if(!t||t.nodeType==11||(n=X.get(t))&&n.isWidget()&&!n.isHidden&&n.widget.ignoreEvent(e))return!1;return!0}const ze=Object.create(null),xe=Object.create(null),gu=M.ie&&M.ie_version<15||M.ios&&M.webkit_version<604;function Jm(i){let e=i.dom.parentNode;if(!e)return;let t=e.appendChild(document.createElement("textarea"));t.style.cssText="position: fixed; left: -10000px; top: 10px",t.focus(),setTimeout(()=>{i.focus(),t.remove(),bu(i,t.value)},50)}function Qs(i,e,t){for(let n of i.facet(e))t=n(t,i);return t}function bu(i,e){e=Qs(i.state,ml,e);let{state:t}=i,n,s=1,o=t.toText(e),r=o.lines==t.selection.ranges.length;if(Ar!=null&&t.selection.ranges.every(a=>a.empty)&&Ar==o.toString()){let a=-1;n=t.changeByRange(h=>{let c=t.doc.lineAt(h.from);if(c.from==a)return{range:h};a=c.from;let u=t.toText((r?o.line(s++).text:e)+t.lineBreak);return{changes:{from:c.from,insert:u},range:v.cursor(h.from+u.length,-1)}})}else r?n=t.changeByRange(a=>{let h=o.line(s++);return{changes:{from:a.from,to:a.to,insert:h.text},range:v.cursor(a.from+h.length,-1)}}):n=t.replaceSelection(o);i.dispatch(n,{userEvent:"input.paste",scrollIntoView:!0})}xe.scroll=i=>{let e=i.inputState;e.lastScrollTop=i.scrollDOM.scrollTop,e.lastScrollLeft=i.scrollDOM.scrollLeft,M.ios&&!e.touchActive&&(e.lastIOSMomentumScroll=Date.now())};xe.wheel=xe.mousewheel=i=>{i.inputState.lastWheelEvent=Date.now()};ze.keydown=(i,e)=>(i.inputState.setSelectionOrigin("select"),e.keyCode==27&&i.inputState.tabFocusMode!=0&&(i.inputState.tabFocusMode=Date.now()+2e3),!1);xe.touchstart=(i,e)=>{let t=i.inputState,n=e.targetTouches[0];t.touchActive=!0,t.lastTouchTime=Date.now(),n&&(t.lastTouchX=n.clientX,t.lastTouchY=n.clientY),t.setSelectionOrigin("select.pointer")};xe.touchmove=i=>{i.inputState.setSelectionOrigin("select.pointer")};xe.touchend=(i,e)=>{i.inputState.touchActive=!1};ze.mousedown=(i,e)=>{if(i.observer.flush(),i.inputState.lastTouchTime>Date.now()-2e3)return!1;let t=null;for(let n of i.state.facet(Yc))if(t=n(i,e),t)break;if(!t&&e.button==0&&(t=Qm(i,e)),t){let n=!i.hasFocus;i.inputState.startMouseSelection(new Km(i,e,t,n)),n&&i.observer.ignore(()=>{Wc(i.contentDOM);let o=i.root.activeElement;o&&!o.contains(i.contentDOM)&&o.blur()});let s=i.inputState.mouseSelection;if(s)return s.start(e),s.dragging===!1}else i.inputState.setSelectionOrigin("select.pointer");return!1};function Ea(i,e,t,n){if(n==1)return v.cursor(e,t);if(n==2)return Mm(i.state,e,t);{let s=i.docView.lineAt(e,t),o=i.state.doc.lineAt(s?s.posAtEnd:e),r=s?s.posAtStart:o.from,l=s?s.posAtEnd:o.to;return l<i.state.doc.length&&l==o.to&&l++,v.undirectionalRange(r,l)}}const Xm=M.ie&&M.ie_version<=11;let Ta=null,La=0,Oa=0;function yu(i){if(!Xm)return i.detail;let e=Ta,t=Oa;return Ta=i,Oa=Date.now(),La=!e||t>Date.now()-400&&Math.abs(e.clientX-i.clientX)<2&&Math.abs(e.clientY-i.clientY)<2?(La+1)%3:1}function Qm(i,e){let t=i.posAndSideAtCoords({x:e.clientX,y:e.clientY},!1),n=yu(e),s=i.state.selection;return{update(o){o.docChanged&&(t.pos=o.changes.mapPos(t.pos),s=s.map(o.changes))},get(o,r,l){let a=i.posAndSideAtCoords({x:o.clientX,y:o.clientY},!1),h,c=Ea(i,a.pos,a.assoc,n);if(t.pos!=a.pos&&!r){let u=Ea(i,t.pos,t.assoc,n),f=Math.min(u.from,c.from),d=Math.max(u.to,c.to);c=f<c.from?v.range(f,d,c.assoc):v.range(d,f,c.assoc)}return r?s.replaceRange(s.main.extend(c.from,c.to,c.assoc)):l&&n==1&&s.ranges.length>1&&(h=Zm(s,a.pos))?h:l?s.addRange(c):v.create([c])}}}function Zm(i,e){for(let t=0;t<i.ranges.length;t++){let{from:n,to:s}=i.ranges[t];if(n<=e&&s>=e)return v.create(i.ranges.slice(0,t).concat(i.ranges.slice(t+1)),i.mainIndex==t?0:i.mainIndex-(i.mainIndex>t?1:0))}return null}ze.dragstart=(i,e)=>{let{selection:{main:t}}=i.state;if(e.target.draggable){let s=i.docView.tile.nearest(e.target);if(s&&s.isWidget()){let o=s.posAtStart,r=o+s.length;(o>=t.to||r<=t.from)&&(t=v.undirectionalRange(o,r))}}let{inputState:n}=i;return n.mouseSelection&&(n.mouseSelection.dragging=!0),n.draggedContent=t,e.dataTransfer&&(e.dataTransfer.setData("Text",Qs(i.state,gl,i.state.sliceDoc(t.from,t.to))),e.dataTransfer.effectAllowed="copyMove"),!1};ze.dragend=i=>(i.inputState.draggedContent=null,!1);function Da(i,e,t,n){if(t=Qs(i.state,ml,t),!t)return;let s=i.posAtCoords({x:e.clientX,y:e.clientY},!1),{draggedContent:o}=i.inputState,r=n&&o&&Um(i,e)?{from:o.from,to:o.to}:null,l={from:s,insert:t},a=i.state.changes(r?[r,l]:l);i.focus(),i.dispatch({changes:a,selection:{anchor:a.mapPos(s,-1),head:a.mapPos(s,1)},userEvent:r?"move.drop":"input.drop"}),i.inputState.draggedContent=null}ze.drop=(i,e)=>{if(!e.dataTransfer)return!1;if(i.state.readOnly)return!0;let t=e.dataTransfer.files;if(t&&t.length){let n=Array(t.length),s=0,o=()=>{++s==t.length&&Da(i,e,n.filter(r=>r!=null).join(i.state.lineBreak),!1)};for(let r=0;r<t.length;r++){let l=new FileReader;l.onerror=o,l.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(l.result)||(n[r]=l.result),o()},l.readAsText(t[r])}return!0}else{let n=e.dataTransfer.getData("Text");if(n)return Da(i,e,n,!0),!0}return!1};ze.paste=(i,e)=>{if(i.state.readOnly)return!0;i.observer.flush();let t=gu?null:e.clipboardData;return t?(bu(i,t.getData("text/plain")||t.getData("text/uri-list")),!0):(Jm(i),!1)};function eg(i,e){let t=i.dom.parentNode;if(!t)return;let n=t.appendChild(document.createElement("textarea"));n.style.cssText="position: fixed; left: -10000px; top: 10px",n.value=e,n.focus(),n.selectionEnd=e.length,n.selectionStart=0,setTimeout(()=>{n.remove(),i.focus()},50)}function tg(i){let e=[],t=[],n=!1;for(let s of i.selection.ranges)s.empty||(e.push(i.sliceDoc(s.from,s.to)),t.push(s));if(!e.length){let s=-1;for(let{from:o}of i.selection.ranges){let r=i.doc.lineAt(o);r.number>s&&(e.push(r.text),t.push({from:r.from,to:Math.min(i.doc.length,r.to+1)})),s=r.number}n=!0}return{text:Qs(i,gl,e.join(i.lineBreak)),ranges:t,linewise:n}}let Ar=null;ze.copy=ze.cut=(i,e)=>{if(!Qn(i.contentDOM,i.observer.selectionRange))return!1;let{text:t,ranges:n,linewise:s}=tg(i.state);if(!t&&!s)return!1;Ar=s?t:null,e.type=="cut"&&!i.state.readOnly&&i.dispatch({changes:n,scrollIntoView:!0,userEvent:"delete.cut"});let o=gu?null:e.clipboardData;return o?(o.clearData(),o.setData("text/plain",t),!0):(eg(i,t),!1)};const wu=wt.define();function vu(i,e){let t=[];for(let n of i.facet(Qc)){let s=n(i,e);s&&t.push(s)}return t.length?i.update({effects:t,annotations:wu.of(!0)}):null}function xu(i){setTimeout(()=>{let e=i.hasFocus;if(e!=i.inputState.notifiedFocused){let t=vu(i.state,e);t?i.dispatch(t):i.update([])}},10)}xe.focus=i=>{i.inputState.lastFocusTime=Date.now(),!i.scrollDOM.scrollTop&&(i.inputState.lastScrollTop||i.inputState.lastScrollLeft)&&(i.scrollDOM.scrollTop=i.inputState.lastScrollTop,i.scrollDOM.scrollLeft=i.inputState.lastScrollLeft),xu(i)};xe.blur=i=>{i.observer.clearSelectionRange(),xu(i)};xe.compositionstart=xe.compositionupdate=(i,e)=>{if(!i.observer.editContext&&(i.inputState.compositionFirstChange==null&&(i.inputState.compositionFirstChange=!0),i.inputState.composing<0)){let{main:t}=i.state.selection;!t.empty&&i.lineBlockAt(t.from).from!=i.lineBlockAt(t.to).from&&!i.state.readOnly&&i.dispatch({changes:i.state.selection.ranges.filter(n=>!n.empty).map(n=>({from:n.from,to:n.to})),userEvent:"input"}),i.inputState.composing=0}};xe.compositionend=i=>{i.observer.editContext||(i.inputState.composing=-1,i.inputState.compositionEndedAt=Date.now(),i.inputState.compositionPendingKey=!0,i.inputState.compositionPendingChange=i.observer.pendingRecords().length>0,i.inputState.compositionFirstChange=null,M.chrome&&M.android?i.observer.flushSoon():i.inputState.compositionPendingChange?Promise.resolve().then(()=>i.observer.flush()):setTimeout(()=>{i.inputState.composing<0&&i.docView.hasComposition&&i.update([])},50))};xe.contextmenu=i=>{i.inputState.lastContextMenu=Date.now()};ze.beforeinput=(i,e)=>{var t,n;if((e.inputType=="insertText"||e.inputType=="insertCompositionText")&&(i.inputState.insertingText=e.data,i.inputState.insertingTextAt=Date.now()),e.inputType=="insertReplacementText"&&i.observer.editContext){let o=(t=e.dataTransfer)===null||t===void 0?void 0:t.getData("text/plain"),r=e.getTargetRanges();if(o&&r.length){let l=r[0],a=i.posAtDOM(l.startContainer,l.startOffset),h=i.posAtDOM(l.endContainer,l.endOffset);return vl(i,{from:a,to:h,insert:i.state.toText(o)},null),!0}}let s;if(M.chrome&&M.android&&(s=pu.find(o=>o.inputType==e.inputType))&&(i.observer.delayAndroidKey(s.key,s.keyCode),s.key=="Backspace"||s.key=="Delete")){let o=((n=window.visualViewport)===null||n===void 0?void 0:n.height)||0;setTimeout(()=>{var r;(((r=window.visualViewport)===null||r===void 0?void 0:r.height)||0)>o+10&&i.hasFocus&&(i.contentDOM.blur(),i.focus())},100)}return M.ios&&e.inputType=="deleteContentForward"&&i.observer.flushSoon(),M.safari&&e.inputType=="insertText"&&i.inputState.composing>=0&&setTimeout(()=>xe.compositionend(i,e),20),!1};const Ba=new Set;function ng(i){Ba.has(i)||(Ba.add(i),i.addEventListener("copy",()=>{}),i.addEventListener("cut",()=>{}))}const Ra=["pre-wrap","normal","pre-line","break-spaces"];let Ln=!1;function Ia(){Ln=!1}class ig{constructor(e){this.lineWrapping=e,this.doc=q.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=30}heightForGap(e,t){let n=this.doc.lineAt(t).number-this.doc.lineAt(e).number+1;return this.lineWrapping&&(n+=Math.max(0,Math.ceil((t-e-n*this.lineLength*.5)/this.lineLength))),this.lineHeight*n}heightForLine(e){return this.lineWrapping?(1+Math.max(0,Math.ceil((e-this.lineLength)/Math.max(1,this.lineLength-5))))*this.lineHeight:this.lineHeight}setDoc(e){return this.doc=e,this}mustRefreshForWrapping(e){return Ra.indexOf(e)>-1!=this.lineWrapping}mustRefreshForHeights(e){let t=!1;for(let n=0;n<e.length;n++){let s=e[n];s<0?n++:this.heightSamples[Math.floor(s*10)]||(t=!0,this.heightSamples[Math.floor(s*10)]=!0)}return t}refresh(e,t,n,s,o,r){let l=Ra.indexOf(e)>-1,a=Math.abs(t-this.lineHeight)>.3||this.lineWrapping!=l;if(this.lineWrapping=l,this.lineHeight=t,this.charWidth=n,this.textHeight=s,this.lineLength=o,a){this.heightSamples={};for(let h=0;h<r.length;h++){let c=r[h];c<0?h++:this.heightSamples[Math.floor(c*10)]=!0}}return a}}class sg{constructor(e,t){this.from=e,this.heights=t,this.index=0}get more(){return this.index<this.heights.length}}class qe{constructor(e,t,n,s,o){this.from=e,this.length=t,this.top=n,this.height=s,this._content=o}get type(){return typeof this._content=="number"?ue.Text:Array.isArray(this._content)?this._content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){return this._content instanceof Xt?this._content.widget:null}get widgetLineBreaks(){return typeof this._content=="number"?this._content:0}join(e){let t=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(e._content)?e._content:[e]);return new qe(this.from,this.length+e.length,this.top,this.height+e.height,t)}}var G=function(i){return i[i.ByPos=0]="ByPos",i[i.ByHeight=1]="ByHeight",i[i.ByPosNoHeight=2]="ByPosNoHeight",i}(G||(G={}));const os=.001;class ve{constructor(e,t,n=2){this.length=e,this.height=t,this.flags=n}get outdated(){return(this.flags&2)>0}set outdated(e){this.flags=(e?2:0)|this.flags&-3}setHeight(e){this.height!=e&&(Math.abs(this.height-e)>os&&(Ln=!0),this.height=e)}replace(e,t,n){return ve.of(n)}decomposeLeft(e,t){t.push(this)}decomposeRight(e,t){t.push(this)}applyChanges(e,t,n,s){let o=this,r=n.doc;for(let l=s.length-1;l>=0;l--){let{fromA:a,toA:h,fromB:c,toB:u}=s[l],f=o.lineAt(a,G.ByPosNoHeight,n.setDoc(t),0,0),d=f.to>=h?f:o.lineAt(h,G.ByPosNoHeight,n,0,0);for(u+=d.to-h,h=d.to;l>0&&f.from<=s[l-1].toA;)a=s[l-1].fromA,c=s[l-1].fromB,l--,a<f.from&&(f=o.lineAt(a,G.ByPosNoHeight,n,0,0));c+=f.from-a,a=f.from;let p=xl.build(n.setDoc(r),e,c,u);o=_s(o,o.replace(a,h,p))}return o.updateHeight(n,0)}static empty(){return new Le(0,0,0)}static of(e){if(e.length==1)return e[0];let t=0,n=e.length,s=0,o=0;for(;;)if(t==n)if(s>o*2){let l=e[t-1];l.break?e.splice(--t,1,l.left,null,l.right):e.splice(--t,1,l.left,l.right),n+=1+l.break,s-=l.size}else if(o>s*2){let l=e[n];l.break?e.splice(n,1,l.left,null,l.right):e.splice(n,1,l.left,l.right),n+=2+l.break,o-=l.size}else break;else if(s<o){let l=e[t++];l&&(s+=l.size)}else{let l=e[--n];l&&(o+=l.size)}let r=!1;return e[t-1]==null?(r=!0,t--):e[t]==null&&(r=!0,n++),new rg(ve.of(e.slice(0,t)),r,ve.of(e.slice(n)))}}function _s(i,e){return i==e?i:(i.constructor!=e.constructor&&(Ln=!0),e)}ve.prototype.size=1;const og=L.replace({});class ku extends ve{constructor(e,t,n){super(e,t),this.deco=n,this.spaceAbove=0}mainBlock(e,t){return new qe(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.deco||0)}blockAt(e,t,n,s){return this.spaceAbove&&e<n+this.spaceAbove?new qe(s,0,n,this.spaceAbove,og):this.mainBlock(n,s)}lineAt(e,t,n,s,o){let r=this.mainBlock(s,o);return this.spaceAbove?this.blockAt(0,n,s,o).join(r):r}forEachLine(e,t,n,s,o,r){e<=o+this.length&&t>=o&&r(this.lineAt(0,G.ByPos,n,s,o))}setMeasuredHeight(e){let t=e.heights[e.index++];t<0?(this.spaceAbove=-t,t=e.heights[e.index++]):this.spaceAbove=0,this.setHeight(t)}updateHeight(e,t=0,n=!1,s){return s&&s.from<=t&&s.more&&this.setMeasuredHeight(s),this.outdated=!1,this}toString(){return`block(${this.length})`}}class Le extends ku{constructor(e,t,n){super(e,t,null),this.collapsed=0,this.widgetHeight=0,this.breaks=0,this.spaceAbove=n}mainBlock(e,t){return new qe(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.breaks)}replace(e,t,n){let s=n[0];return n.length==1&&(s instanceof Le||s instanceof ae&&s.flags&4)&&Math.abs(this.length-s.length)<10?(s instanceof ae?s=new Le(s.length,this.height,this.spaceAbove):s.height=this.height,this.outdated||(s.outdated=!1),s):ve.of(n)}updateHeight(e,t=0,n=!1,s){return s&&s.from<=t&&s.more?this.setMeasuredHeight(s):(n||this.outdated)&&(this.spaceAbove=0,this.setHeight(Math.max(this.widgetHeight,e.heightForLine(this.length-this.collapsed))+this.breaks*e.lineHeight)),this.outdated=!1,this}toString(){return`line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}}class ae extends ve{constructor(e){super(e,0)}heightMetrics(e,t){let n=e.doc.lineAt(t).number,s=e.doc.lineAt(t+this.length).number,o=s-n+1,r,l=0;if(e.lineWrapping){let a=Math.min(this.height,e.lineHeight*o);r=a/o,this.length>o+1&&(l=(this.height-a)/(this.length-o-1))}else r=this.height/o;return{firstLine:n,lastLine:s,perLine:r,perChar:l}}blockAt(e,t,n,s){let{firstLine:o,lastLine:r,perLine:l,perChar:a}=this.heightMetrics(t,s);if(t.lineWrapping){let h=s+(e<t.lineHeight?0:Math.round(Math.max(0,Math.min(1,(e-n)/this.height))*this.length)),c=t.doc.lineAt(h),u=l+c.length*a,f=Math.max(n,e-u/2);return new qe(c.from,c.length,f,u,0)}else{let h=Math.max(0,Math.min(r-o,Math.floor((e-n)/l))),{from:c,length:u}=t.doc.line(o+h);return new qe(c,u,n+l*h,l,0)}}lineAt(e,t,n,s,o){if(t==G.ByHeight)return this.blockAt(e,n,s,o);if(t==G.ByPosNoHeight){let{from:d,to:p}=n.doc.lineAt(e);return new qe(d,p-d,0,0,0)}let{firstLine:r,perLine:l,perChar:a}=this.heightMetrics(n,o),h=n.doc.lineAt(e),c=l+h.length*a,u=h.number-r,f=s+l*u+a*(h.from-o-u);return new qe(h.from,h.length,Math.max(s,Math.min(f,s+this.height-c)),c,0)}forEachLine(e,t,n,s,o,r){e=Math.max(e,o),t=Math.min(t,o+this.length);let{firstLine:l,perLine:a,perChar:h}=this.heightMetrics(n,o);for(let c=e,u=s;c<=t;){let f=n.doc.lineAt(c);if(c==e){let p=f.number-l;u+=a*p+h*(e-o-p)}let d=a+h*f.length;r(new qe(f.from,f.length,u,d,0)),u+=d,c=f.to+1}}replace(e,t,n){let s=this.length-t;if(s>0){let o=n[n.length-1];o instanceof ae?n[n.length-1]=new ae(o.length+s):n.push(null,new ae(s-1))}if(e>0){let o=n[0];o instanceof ae?n[0]=new ae(e+o.length):n.unshift(new ae(e-1),null)}return ve.of(n)}decomposeLeft(e,t){t.push(new ae(e-1),null)}decomposeRight(e,t){t.push(null,new ae(this.length-e-1))}updateHeight(e,t=0,n=!1,s){let o=t+this.length;if(s&&s.from<=t+this.length&&s.more){let r=[],l=Math.max(t,s.from),a=-1;for(s.from>t&&r.push(new ae(s.from-t-1).updateHeight(e,t));l<=o&&s.more;){let c=e.doc.lineAt(l).length;r.length&&r.push(null);let u=s.heights[s.index++],f=0;u<0&&(f=-u,u=s.heights[s.index++]),a==-1?a=u:Math.abs(u-a)>=os&&(a=-2);let d=new Le(c,u,f);d.outdated=!1,r.push(d),l+=c+1}l<=o&&r.push(null,new ae(o-l).updateHeight(e,l));let h=ve.of(r);return(a<0||Math.abs(h.height-this.height)>=os||Math.abs(a-this.heightMetrics(e,t).perLine)>=os)&&(Ln=!0),_s(this,h)}else(n||this.outdated)&&(this.setHeight(e.heightForGap(t,t+this.length)),this.outdated=!1);return this}toString(){return`gap(${this.length})`}}class rg extends ve{constructor(e,t,n){super(e.length+(t?1:0)+n.length,e.height+n.height,(t?1:0)|(e.outdated||n.outdated?2:0)),this.left=e,this.right=n,this.size=e.size+n.size}get break(){return this.flags&1}blockAt(e,t,n,s){let o=n+this.left.height;return e<o?this.left.blockAt(e,t,n,s):this.right.blockAt(e,t,o,s+this.left.length+this.break)}lineAt(e,t,n,s,o){let r=s+this.left.height,l=o+this.left.length+this.break,a=t==G.ByHeight?e<r:e<l,h=a?this.left.lineAt(e,t,n,s,o):this.right.lineAt(e,t,n,r,l);if(this.break||(a?h.to<l:h.from>l))return h;let c=t==G.ByPosNoHeight?G.ByPosNoHeight:G.ByPos;return a?h.join(this.right.lineAt(l,c,n,r,l)):this.left.lineAt(l,c,n,s,o).join(h)}forEachLine(e,t,n,s,o,r){let l=s+this.left.height,a=o+this.left.length+this.break;if(this.break)e<a&&this.left.forEachLine(e,t,n,s,o,r),t>=a&&this.right.forEachLine(e,t,n,l,a,r);else{let h=this.lineAt(a,G.ByPos,n,s,o);e<h.from&&this.left.forEachLine(e,Math.min(t,h.from-1),n,s,o,r),h.to>=e&&h.from<=t&&r(h),t>h.to&&this.right.forEachLine(Math.max(e,h.to+1),t,n,l,a,r)}}replace(e,t,n){let s=this.left.length+this.break;if(t<s)return this.balanced(this.left.replace(e,t,n),this.right);if(e>this.left.length)return this.balanced(this.left,this.right.replace(e-s,t-s,n));let o=[];e>0&&this.decomposeLeft(e,o);let r=o.length;for(let l of n)o.push(l);if(e>0&&Na(o,r-1),t<this.length){let l=o.length;this.decomposeRight(t,o),Na(o,l)}return ve.of(o)}decomposeLeft(e,t){let n=this.left.length;if(e<=n)return this.left.decomposeLeft(e,t);t.push(this.left),this.break&&(n++,e>=n&&t.push(null)),e>n&&this.right.decomposeLeft(e-n,t)}decomposeRight(e,t){let n=this.left.length,s=n+this.break;if(e>=s)return this.right.decomposeRight(e-s,t);e<n&&this.left.decomposeRight(e,t),this.break&&e<s&&t.push(null),t.push(this.right)}balanced(e,t){return e.size>2*t.size||t.size>2*e.size?ve.of(this.break?[e,null,t]:[e,t]):(this.left=_s(this.left,e),this.right=_s(this.right,t),this.setHeight(e.height+t.height),this.outdated=e.outdated||t.outdated,this.size=e.size+t.size,this.length=e.length+this.break+t.length,this)}updateHeight(e,t=0,n=!1,s){let{left:o,right:r}=this,l=t+o.length+this.break,a=null;return s&&s.from<=t+o.length&&s.more?a=o=o.updateHeight(e,t,n,s):o.updateHeight(e,t,n),s&&s.from<=l+r.length&&s.more?a=r=r.updateHeight(e,l,n,s):r.updateHeight(e,l,n),a?this.balanced(o,r):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+this.right}}function Na(i,e){let t,n;i[e]==null&&(t=i[e-1])instanceof ae&&(n=i[e+1])instanceof ae&&i.splice(e-1,3,new ae(t.length+1+n.length))}const lg=5;class xl{constructor(e,t){this.pos=e,this.oracle=t,this.nodes=[],this.lineStart=-1,this.lineEnd=-1,this.covering=null,this.writtenTo=e}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.covering}span(e,t){if(this.lineStart>-1){let n=Math.min(t,this.lineEnd),s=this.nodes[this.nodes.length-1];s instanceof Le?s.length+=n-this.pos:(n>this.pos||!this.isCovered)&&this.nodes.push(new Le(n-this.pos,-1,0)),this.writtenTo=n,t>n&&(this.nodes.push(null),this.writtenTo++,this.lineStart=-1)}this.pos=t}point(e,t,n){if(e<t||n.heightRelevant){let s=n.widget?n.widget.estimatedHeight:0,o=n.widget?n.widget.lineBreaks:0;s<0&&(s=this.oracle.lineHeight);let r=t-e;n.block?this.addBlock(new ku(r,s,n)):(r||o||s>=lg)&&this.addLineDeco(s,o,r)}else t>e&&this.span(e,t);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:e,to:t}=this.oracle.doc.lineAt(this.pos);this.lineStart=e,this.lineEnd=t,this.writtenTo<e&&((this.writtenTo<e-1||this.nodes[this.nodes.length-1]==null)&&this.nodes.push(this.blankContent(this.writtenTo,e-1)),this.nodes.push(null)),this.pos>e&&this.nodes.push(new Le(this.pos-e,-1,0)),this.writtenTo=this.pos}blankContent(e,t){let n=new ae(t-e);return this.oracle.doc.lineAt(e).to==t&&(n.flags|=4),n}ensureLine(){this.enterLine();let e=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(e instanceof Le)return e;let t=new Le(0,-1,0);return this.nodes.push(t),t}addBlock(e){this.enterLine();let t=e.deco;t&&t.startSide>0&&!this.isCovered&&this.ensureLine(),this.nodes.push(e),this.writtenTo=this.pos=this.pos+e.length,t&&t.endSide>0&&(this.covering=e)}addLineDeco(e,t,n){let s=this.ensureLine();s.length+=n,s.collapsed+=n,s.widgetHeight=Math.max(s.widgetHeight,e),s.breaks+=t,this.writtenTo=this.pos=this.pos+n}finish(e){let t=this.nodes.length==0?null:this.nodes[this.nodes.length-1];this.lineStart>-1&&!(t instanceof Le)&&!this.isCovered?this.nodes.push(new Le(0,-1,0)):(this.writtenTo<this.pos||t==null)&&this.nodes.push(this.blankContent(this.writtenTo,this.pos));let n=e;for(let s of this.nodes)s instanceof Le&&s.updateHeight(this.oracle,n),n+=s?s.length:1;return this.nodes}static build(e,t,n,s){let o=new xl(n,e);return P.spans(t,n,s,o,0),o.finish(n)}}function ag(i,e,t){let n=new hg;return P.compare(i,e,t,n,0),n.changes}class hg{constructor(){this.changes=[]}compareRange(){}comparePoint(e,t,n,s){(e<t||n&&n.heightRelevant||s&&s.heightRelevant)&&gn(e,t,this.changes,5)}}function cg(i,e){let t=i.getBoundingClientRect(),n=i.ownerDocument,s=n.defaultView||window,o=Math.max(0,t.left),r=Math.min(s.innerWidth,t.right),l=Math.max(0,t.top),a=Math.min(s.innerHeight,t.bottom);for(let h=i.parentNode;h&&h!=n.body;)if(re(h)){let c=window.getComputedStyle(h);if((h.scrollHeight>h.clientHeight||h.scrollWidth>h.clientWidth)&&c.overflow!="visible"){let u=h.getBoundingClientRect();o=Math.max(o,u.left),r=Math.min(r,u.right),l=Math.max(l,u.top),a=Math.min(h==i.parentNode?s.innerHeight:a,u.bottom)}h=c.position=="absolute"||c.position=="fixed"?h.offsetParent:h.parentNode}else if(h.nodeType==11)h=h.host;else break;return{left:o-t.left,right:Math.max(o,r)-t.left,top:l-(t.top+e),bottom:Math.max(l,a)-(t.top+e)}}function ug(i){let e=i.getBoundingClientRect(),t=i.ownerDocument.defaultView||window;return e.left<t.innerWidth&&e.right>0&&e.top<t.innerHeight&&e.bottom>0}function fg(i,e){let t=i.getBoundingClientRect();return{left:0,right:t.right-t.left,top:e,bottom:t.bottom-(t.top+e)}}class So{constructor(e,t,n,s){this.from=e,this.to=t,this.size=n,this.displaySize=s}static same(e,t){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++){let s=e[n],o=t[n];if(s.from!=o.from||s.to!=o.to||s.size!=o.size)return!1}return!0}draw(e,t){return L.replace({widget:new dg(this.displaySize*(t?e.scaleY:e.scaleX),t)}).range(this.from,this.to)}}class dg extends vt{constructor(e,t){super(),this.size=e,this.vertical=t}eq(e){return e.size==this.size&&e.vertical==this.vertical}toDOM(){let e=document.createElement("div");return this.vertical?e.style.height=this.size+"px":(e.style.width=this.size+"px",e.style.height="2px",e.style.display="inline-block"),e}get estimatedHeight(){return this.vertical?this.size:-1}}class Pa{constructor(e,t){this.view=e,this.state=t,this.pixelViewport={left:0,right:window.innerWidth,top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.editorHeight=0,this.editorWidth=0,this.scaleX=1,this.scaleY=1,this.scrollOffset=0,this.scrolledToBottom=!1,this.scrollAnchorPos=0,this.scrollAnchorHeight=-1,this.scaler=Mr,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=j.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let n=t.facet(bl).some(s=>typeof s!="function"&&s.class=="cm-lineWrapping");this.heightOracle=new ig(n),this.stateDeco=Wa(t),this.heightMap=ve.empty().applyChanges(this.stateDeco,q.empty,this.heightOracle.setDoc(t.doc),[new Ie(0,0,0,t.doc.length)]);for(let s=0;s<2&&(this.viewport=this.getViewport(0,null),!!this.updateForViewport());s++);this.updateViewportLines(),this.lineGaps=this.ensureLineGaps([]),this.lineGapDeco=L.set(this.lineGaps.map(s=>s.draw(this,!1))),this.scrollParent=e.scrollDOM,this.computeVisibleRanges()}updateForViewport(){let e=[this.viewport],{main:t}=this.state.selection;for(let n=0;n<=1;n++){let s=n?t.head:t.anchor;if(!e.some(({from:o,to:r})=>s>=o&&s<=r)){let{from:o,to:r}=this.lineBlockAt(s);e.push(new Ri(o,r))}}return this.viewports=e.sort((n,s)=>n.from-s.from),this.updateScaler()}updateScaler(){let e=this.scaler;return this.scaler=this.heightMap.height<=7e6?Mr:Ss.get(this.heightOracle,this.heightMap,this.viewports),e.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,e=>{this.viewportLines.push(jn(e,this.scaler))})}update(e,t=null){this.state=e.state;let n=this.stateDeco;this.stateDeco=Wa(this.state);let s=e.changedRanges,o=Ie.extendWithRanges(s,ag(n,this.stateDeco,e?e.changes:ne.empty(this.state.doc.length))),r=this.heightMap.height,l=this.scrolledToBottom?null:this.scrollAnchorAt(this.scrollOffset);Ia(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,e.startState.doc,this.heightOracle.setDoc(this.state.doc),o),(this.heightMap.height!=r||Ln)&&(e.flags|=2),l?(this.scrollAnchorPos=e.changes.mapPos(l.from,-1),this.scrollAnchorHeight=l.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=r);let a=o.length?this.mapViewport(this.viewport,e.changes):this.viewport;(t&&(t.range.head<a.from||t.range.head>a.to)||!this.viewportIsAppropriate(a))&&(a=this.getViewport(0,t));let h=a.from!=this.viewport.from||a.to!=this.viewport.to;this.viewport=a,e.flags|=this.updateForViewport(),(h||!e.changes.empty||e.flags&2)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,e.changes))),e.flags|=this.computeVisibleRanges(e.changes),t&&(this.scrollTarget=t),!this.mustEnforceCursorAssoc&&(e.selectionSet||e.focusChanged)&&e.view.lineWrapping&&e.state.selection.main.empty&&e.state.selection.main.assoc&&!e.state.facet(eu)&&(this.mustEnforceCursorAssoc=!0)}measure(){let{view:e}=this,t=e.contentDOM,n=window.getComputedStyle(t),s=this.heightOracle,o=n.whiteSpace;this.defaultTextDirection=n.direction=="rtl"?j.RTL:j.LTR;let r=this.heightOracle.mustRefreshForWrapping(o)||this.mustMeasureContent==="refresh",l=t.getBoundingClientRect(),a=r||this.mustMeasureContent||this.contentDOMHeight!=l.height;this.contentDOMHeight=l.height,this.mustMeasureContent=!1;let h=0,c=0;if(l.width&&l.height){let{scaleX:y,scaleY:_}=Rc(t,l);(y>.005&&Math.abs(this.scaleX-y)>.005||_>.005&&Math.abs(this.scaleY-_)>.005)&&(this.scaleX=y,this.scaleY=_,h|=16,r=a=!0)}let u=(parseInt(n.paddingTop)||0)*this.scaleY,f=(parseInt(n.paddingBottom)||0)*this.scaleY;(this.paddingTop!=u||this.paddingBottom!=f)&&(this.paddingTop=u,this.paddingBottom=f,h|=18),this.editorWidth!=e.scrollDOM.clientWidth&&(s.lineWrapping&&(a=!0),this.editorWidth=e.scrollDOM.clientWidth,h|=16);let d=Ic(this.view.contentDOM,!1).y;d!=this.scrollParent&&(this.scrollParent=d,this.scrollAnchorHeight=-1,this.scrollOffset=0);let p=this.getScrollOffset();this.scrollOffset!=p&&(this.scrollAnchorHeight=-1,this.scrollOffset=p),this.scrolledToBottom=Fc(this.scrollParent||e.win);let m=(this.printing?fg:cg)(t,this.paddingTop),g=m.top-this.pixelViewport.top,b=m.bottom-this.pixelViewport.bottom;this.pixelViewport=m;let k=this.pixelViewport.bottom>this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(k!=this.inView&&(this.inView=k,k&&(a=!0)),!this.inView&&!this.scrollTarget&&!ug(e.dom))return 0;let w=l.width;if((this.contentDOMWidth!=w||this.editorHeight!=e.scrollDOM.clientHeight)&&(this.contentDOMWidth=l.width,this.editorHeight=e.scrollDOM.clientHeight,h|=16),a){let y=e.docView.measureVisibleLineHeights(this.viewport);if(s.mustRefreshForHeights(y)&&(r=!0),r||s.lineWrapping&&Math.abs(w-this.contentDOMWidth)>s.charWidth){let{lineHeight:_,charWidth:S,textHeight:B}=e.docView.measureTextSize();r=_>0&&s.refresh(o,_,S,B,Math.max(5,w/S),y),r&&(e.docView.minWidth=0,h|=16)}g>0&&b>0?c=Math.max(g,b):g<0&&b<0&&(c=Math.min(g,b)),Ia();for(let _ of this.viewports){let S=_.from==this.viewport.from?y:e.docView.measureVisibleLineHeights(_);this.heightMap=(r?ve.empty().applyChanges(this.stateDeco,q.empty,this.heightOracle,[new Ie(0,0,0,e.state.doc.length)]):this.heightMap).updateHeight(s,0,r,new sg(_.from,S))}Ln&&(h|=2)}let x=!this.viewportIsAppropriate(this.viewport,c)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.range.head>this.viewport.to);return x&&(h&2&&(h|=this.updateScaler()),this.viewport=this.getViewport(c,this.scrollTarget),h|=this.updateForViewport()),(h&2||x)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(r?[]:this.lineGaps,e)),h|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&(this.mustEnforceCursorAssoc=!1,e.docView.enforceCursorAssoc()),h}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(e,t){let n=.5-Math.max(-.5,Math.min(.5,e/1e3/2)),s=this.heightMap,o=this.heightOracle,{visibleTop:r,visibleBottom:l}=this,a=new Ri(s.lineAt(r-n*1e3,G.ByHeight,o,0,0).from,s.lineAt(l+(1-n)*1e3,G.ByHeight,o,0,0).to);if(t){let{head:h}=t.range;if(h<a.from||h>a.to){let c=Math.min(this.editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),u=s.lineAt(h,G.ByPos,o,0,0),f;t.y=="center"?f=(u.top+u.bottom)/2-c/2:t.y=="start"||t.y=="nearest"&&h<a.from?f=u.top:f=u.bottom-c,a=new Ri(s.lineAt(f-1e3/2,G.ByHeight,o,0,0).from,s.lineAt(f+c+1e3/2,G.ByHeight,o,0,0).to)}}return a}mapViewport(e,t){let n=t.mapPos(e.from,-1),s=t.mapPos(e.to,1);return new Ri(this.heightMap.lineAt(n,G.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(s,G.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({from:e,to:t},n=0){if(!this.inView)return!0;let{top:s}=this.heightMap.lineAt(e,G.ByPos,this.heightOracle,0,0),{bottom:o}=this.heightMap.lineAt(t,G.ByPos,this.heightOracle,0,0),{visibleTop:r,visibleBottom:l}=this;return(e==0||s<=r-Math.max(10,Math.min(-n,250)))&&(t==this.state.doc.length||o>=l+Math.max(10,Math.min(n,250)))&&s>r-2*1e3&&o<l+2*1e3}mapLineGaps(e,t){if(!e.length||t.empty)return e;let n=[];for(let s of e)t.touchesRange(s.from,s.to)||n.push(new So(t.mapPos(s.from),t.mapPos(s.to),s.size,s.displaySize));return n}ensureLineGaps(e,t){let n=this.heightOracle.lineWrapping,s=n?1e4:2e3,o=s>>1,r=s<<1;if(this.defaultTextDirection!=j.LTR&&!n)return[];let l=[],a=(c,u,f,d)=>{if(u-c<o)return;let p=this.state.selection.main,m=[p.from];p.empty||m.push(p.to);for(let b of m)if(b>c&&b<u){a(c,b-10,f,d),a(b+10,u,f,d);return}let g=mg(e,b=>b.from>=f.from&&b.to<=f.to&&Math.abs(b.from-c)<o&&Math.abs(b.to-u)<o&&!m.some(k=>b.from<k&&b.to>k));if(!g){if(u<f.to&&t&&n&&t.visibleRanges.some(w=>w.from<=u&&w.to>=u)){let w=t.moveToLineBoundary(v.cursor(u),!1,!0).head;w>c&&(u=w)}let b=this.gapSize(f,c,u,d),k=n||b<2e6?b:2e6;g=new So(c,u,b,k)}l.push(g)},h=c=>{if(c.length<r||c.type!=ue.Text)return;let u=pg(c.from,c.to,this.stateDeco);if(u.total<r)return;let f=this.scrollTarget?this.scrollTarget.range.head:null,d,p;if(n){let m=s/this.heightOracle.lineLength*this.heightOracle.lineHeight,g,b;if(f!=null){let k=Ni(u,f),w=((this.visibleBottom-this.visibleTop)/2+m)/c.height;g=k-w,b=k+w}else g=(this.visibleTop-c.top-m)/c.height,b=(this.visibleBottom-c.top+m)/c.height;d=Ii(u,g),p=Ii(u,b)}else{let m=u.total*this.heightOracle.charWidth,g=s*this.heightOracle.charWidth,b=0;if(m>2e6)for(let _ of e)_.from>=c.from&&_.from<c.to&&_.size!=_.displaySize&&_.from*this.heightOracle.charWidth+b<this.pixelViewport.left&&(b=_.size-_.displaySize);let k=this.pixelViewport.left+b,w=this.pixelViewport.right+b,x,y;if(f!=null){let _=Ni(u,f),S=((w-k)/2+g)/m;x=_-S,y=_+S}else x=(k-g)/m,y=(w+g)/m;d=Ii(u,x),p=Ii(u,y)}d>c.from&&a(c.from,d,c,u),p<c.to&&a(p,c.to,c,u)};for(let c of this.viewportLines)Array.isArray(c.type)?c.type.forEach(h):h(c);return l}gapSize(e,t,n,s){let o=Ni(s,n)-Ni(s,t);return this.heightOracle.lineWrapping?e.height*o:s.total*this.heightOracle.charWidth*o}updateLineGaps(e){So.same(e,this.lineGaps)||(this.lineGaps=e,this.lineGapDeco=L.set(e.map(t=>t.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(e){let t=this.stateDeco;this.lineGaps.length&&(t=t.concat(this.lineGapDeco));let n=[];P.spans(t,this.viewport.from,this.viewport.to,{span(o,r){n.push({from:o,to:r})},point(){}},20);let s=0;if(n.length!=this.visibleRanges.length)s=12;else for(let o=0;o<n.length&&!(s&8);o++){let r=this.visibleRanges[o],l=n[o];(r.from!=l.from||r.to!=l.to)&&(s|=4,e&&e.mapPos(r.from,-1)==l.from&&e.mapPos(r.to,1)==l.to||(s|=8))}return this.visibleRanges=n,s}lineBlockAt(e){return e>=this.viewport.from&&e<=this.viewport.to&&this.viewportLines.find(t=>t.from<=e&&t.to>=e)||jn(this.heightMap.lineAt(e,G.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(e){return e>=this.viewportLines[0].top&&e<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(t=>t.top<=e&&t.bottom>=e)||jn(this.heightMap.lineAt(this.scaler.fromDOM(e),G.ByHeight,this.heightOracle,0,0),this.scaler)}getScrollOffset(){return this.scrollParent==this.view.scrollDOM?this.scrollParent.scrollTop*this.scaleY:(this.scrollParent?this.scrollParent.getBoundingClientRect().top:0)-this.view.contentDOM.getBoundingClientRect().top}scrollAnchorAt(e){let t=this.lineBlockAtHeight(e+12-this.paddingTop);return t.from>=this.viewport.from||this.viewportLines[0].top-e>200?t:this.viewportLines[0]}elementAtHeight(e){return jn(this.heightMap.blockAt(this.scaler.fromDOM(e),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}}class Ri{constructor(e,t){this.from=e,this.to=t}}function pg(i,e,t){let n=[],s=i,o=0;return P.spans(t,i,e,{span(){},point(r,l){r>s&&(n.push({from:s,to:r}),o+=r-s),s=l}},20),s<e&&(n.push({from:s,to:e}),o+=e-s),{total:o,ranges:n}}function Ii({total:i,ranges:e},t){if(t<=0)return e[0].from;if(t>=1)return e[e.length-1].to;let n=Math.floor(i*t);for(let s=0;;s++){let{from:o,to:r}=e[s],l=r-o;if(n<=l)return o+n;n-=l}}function Ni(i,e){let t=0;for(let{from:n,to:s}of i.ranges){if(e<=s){t+=e-n;break}t+=s-n}return t/i.total}function mg(i,e){for(let t of i)if(e(t))return t}const Mr={toDOM(i){return i},fromDOM(i){return i},scale:1,eq(i){return i==this}};function Wa(i){let e=i.facet(Ys).filter(n=>typeof n!="function"),t=i.facet(yl).filter(n=>typeof n!="function");return t.length&&e.push(P.join(t)),e}class Ss{constructor(e,t){this.scale=e,this.viewports=t}static get(e,t,n){let s=0,o=0,r=0,l=n.map(({from:h,to:c})=>{let u=t.lineAt(h,G.ByPos,e,0,0).top,f=t.lineAt(c,G.ByPos,e,0,0).bottom;return s+=f-u,{from:h,to:c,top:u,bottom:f,domTop:0,domBottom:0}});if(t.height-s<10)return Mr;let a=(7e6-s)/(t.height-s);for(let h of l)h.domTop=r+(h.top-o)*a,r=h.domBottom=h.domTop+(h.bottom-h.top),o=h.bottom;return new Ss(a,l)}toDOM(e){for(let t=0,n=0,s=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.top)return s+(e-n)*this.scale;if(e<=o.bottom)return o.domTop+(e-o.top);n=o.bottom,s=o.domBottom}}fromDOM(e){for(let t=0,n=0,s=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.domTop)return n+(e-s)/this.scale;if(e<=o.domBottom)return o.top+(e-o.domTop);n=o.bottom,s=o.domBottom}}eq(e){return e instanceof Ss?this.scale==e.scale&&this.viewports.length==e.viewports.length&&this.viewports.every((t,n)=>t.from==e.viewports[n].from&&t.to==e.viewports[n].to):!1}}function jn(i,e){if(e.scale==1)return i;let t=e.toDOM(i.top),n=e.toDOM(i.bottom);return new qe(i.from,i.length,t,n-t,Array.isArray(i._content)?i._content.map(s=>jn(s,e)):i._content)}const Pi=T.define({combine:i=>i.join(" ")}),Er=T.define({combine:i=>i.indexOf(!0)>-1}),Tr=Lt.newName(),_u=Lt.newName(),Su=Lt.newName(),Cu={"&light":"."+_u,"&dark":"."+Su};function Lr(i,e,t){return new Lt(e,{finish(n){return/&/.test(n)?n.replace(/&\w*/,s=>{if(s=="&")return i;if(!t||!t[s])throw new RangeError(`Unsupported selector: ${s}`);return t[s]}):i+" "+n}})}const gg=Lr("."+Tr,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dotted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"flex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"border-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plaintext-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"block",padding:"0 2px 0 6px"},".cm-layer":{userSelect:"none",position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"absolute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{borderLeftColor:"#ddd"},".cm-selectionHandle":{backgroundColor:"currentColor",width:"1.5px"},".cm-selectionHandle-start::before, .cm-selectionHandle-end::before":{content:'""',backgroundColor:"inherit",borderRadius:"50%",width:"8px",height:"8px",position:"absolute",left:"-3.25px"},".cm-selectionHandle-start::before":{top:"-8px"},".cm-selectionHandle-end::before":{bottom:"-8px"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".cm-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"flex",height:"100%",boxSizing:"border-box",zIndex:200},".cm-gutters-before":{insetInlineStart:0},".cm-gutters-after":{insetInlineEnd:0},"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",border:"0px solid #ddd","&.cm-gutters-before":{borderRightWidth:"1px"},"&.cm-gutters-after":{borderLeftWidth:"1px"}},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gutter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"hidden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-activeLineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},".cm-panels-top":{top:"0"},".cm-panels-bottom":{bottom:"0"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolute",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"baseline",height:"1em",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},".cm-highlightSpace":{background:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat",backgroundSize:".4em",backgroundPosition:"calc(min(50%, 0px)) center"},".cm-highlightTab":{backgroundImage:`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inherit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&dark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Cu),bg={childList:!0,characterData:!0,subtree:!0,attributes:!0,characterDataOldValue:!0},Co=M.ie&&M.ie_version<=11;class yg{constructor(e){this.view=e,this.active=!1,this.editContext=null,this.selectionRange=new Up,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=-1,this.dom=e.contentDOM,this.observer=new MutationObserver(t=>{for(let n of t)this.queue.push(n);(M.ie&&M.ie_version<=11||M.ios&&e.composing)&&t.some(n=>n.type=="childList"&&n.removedNodes.length||n.type=="characterData"&&n.oldValue.length>n.target.nodeValue.length)?this.flushSoon():this.flush()}),window.EditContext&&M.android&&e.constructor.EDIT_CONTEXT!==!1&&!(M.chrome&&M.chrome_version<126)&&(this.editContext=new vg(e),e.state.facet(pt)&&(e.contentDOM.editContext=this.editContext.editContext)),Co&&(this.onCharData=t=>{this.queue.push({target:t.target,type:"characterData",oldValue:t.prevValue}),this.flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("print")),typeof ResizeObserver=="function"&&(this.resizeScroll=new ResizeObserver(()=>{var t;((t=this.view.docView)===null||t===void 0?void 0:t.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(e.scrollDOM)),this.addWindowListeners(this.win=e.win),this.start(),typeof IntersectionObserver=="function"&&(this.intersection=new IntersectionObserver(t=>{this.parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),t.length>0&&t[t.length-1].intersectionRatio>0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(t=>{t.length>0&&t[t.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),this.readSelectionRange()}onScrollChanged(e){this.view.inputState.runHandlers("scroll",e),this.intersecting&&this.view.measure()}onScroll(e){this.intersecting&&this.flush(this.pendingRecords().length>0),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(e)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},50))}onPrint(e){(e.type=="change"||!e.type)&&!e.matches||(this.view.viewState.printing=!0,this.view.measure(),setTimeout(()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(e){if(this.gapIntersection&&(e.length!=this.gaps.length||this.gaps.some((t,n)=>t!=e[n]))){this.gapIntersection.disconnect();for(let t of e)this.gapIntersection.observe(t);this.gaps=e}}onSelectionChange(e){let t=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)return;let{view:n}=this,s=this.selectionRange;if(n.state.facet(pt)?n.root.activeElement!=this.dom:!Qn(this.dom,s))return;let o=s.anchorNode&&n.docView.tile.nearest(s.anchorNode);if(o&&o.isWidget()&&o.widget.ignoreEvent(e)){t||(this.selectionChanged=!1);return}(M.ie&&M.ie_version<=11||M.android&&M.chrome)&&!n.state.selection.main.empty&&s.focusNode&&Zn(s.focusNode,s.focusOffset,s.anchorNode,s.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:e}=this,t=li(e.root);if(!t)return!1;let n=M.safari&&e.root.nodeType==11&&e.root.activeElement==this.dom&&wg(this.view,t)||t;if(!n||this.selectionRange.eq(n))return!1;let s=Qn(this.dom,n);return s&&!this.selectionChanged&&e.inputState.lastFocusTime>Date.now()-200&&e.inputState.lastTouchTime<Date.now()-300&&Yp(this.dom,n)?(this.view.inputState.lastFocusTime=0,e.docView.updateSelection(),!1):(this.selectionRange.setRange(n),s&&(this.selectionChanged=!0),!0)}setSelectionRange(e,t){this.selectionRange.set(e.node,e.offset,t.node,t.offset),this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=-1;let e=0,t=null;for(let n=this.dom;n;)if(re(n))!t&&e<this.scrollTargets.length&&this.scrollTargets[e]==n?e++:t||(t=this.scrollTargets.slice(0,e)),t&&t.push(n),n=n.assignedSlot||n.parentNode;else if(n.nodeType==11)n=n.host;else break;if(e<this.scrollTargets.length&&!t&&(t=this.scrollTargets.slice(0,e)),t){for(let n of this.scrollTargets)n.removeEventListener("scroll",this.onScroll);for(let n of this.scrollTargets=t)n.addEventListener("scroll",this.onScroll)}}ignore(e){if(!this.active)return e();try{return this.stop(),e()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(this.dom,bg),Co&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&(this.active=!1,this.observer.disconnect(),Co&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(e,t){var n;if(!this.delayedAndroidKey){let s=()=>{let o=this.delayedAndroidKey;o&&(this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=o.keyCode,this.view.inputState.lastKeyTime=Date.now(),!this.flush()&&o.force&&bn(this.dom,o.key,o.keyCode))};this.flushingAndroidKey=this.view.win.requestAnimationFrame(s)}(!this.delayedAndroidKey||e=="Enter")&&(this.delayedAndroidKey={key:e,keyCode:t,force:this.lastChange<Date.now()-50||!!(!((n=this.delayedAndroidKey)===null||n===void 0)&&n.force)})}clearDelayedAndroidKey(){this.win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}processRecords(){let e=this.pendingRecords();e.length&&(this.queue=[]);let t=-1,n=-1,s=!1;for(let o of e){let r=this.readMutation(o);r&&(r.typeOver&&(s=!0),t==-1?{from:t,to:n}=r:(t=Math.min(r.from,t),n=Math.max(r.to,n)))}return{from:t,to:n,typeOver:s}}readChange(){let{from:e,to:t,typeOver:n}=this.processRecords(),s=this.selectionChanged&&Qn(this.dom,this.selectionRange);if(e<0&&!s)return null;e>-1&&(this.lastChange=Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let o=new Nm(this.view,e,t,n);return this.view.docView.domChanged={newSel:o.newSel?o.newSel.main:null},o}flush(e=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;e&&this.readSelectionRange();let t=this.selectionChanged,n=this.readChange();if(!n)return this.view.requestMeasure(),!1;let s=this.view.state,o=fu(this.view,n);return this.view.state==s&&(n.domChanged||t)&&this.view.update([]),o}readMutation(e){let t=this.view.docView.tile.nearest(e.target);if(!t||t.isWidget())return null;if(t.markDirty(e.type=="attributes"),e.type=="childList"){let n=Fa(t,e.previousSibling||e.target.previousSibling,-1),s=Fa(t,e.nextSibling||e.target.nextSibling,1);return{from:n?t.posAfter(n):t.posAtStart,to:s?t.posBefore(s):t.posAtEnd,typeOver:!1}}else return e.type=="characterData"?{from:t.posAtStart,to:t.posAtEnd,typeOver:e.target.nodeValue==e.oldValue}:null}setWindow(e){e!=this.win&&(this.removeWindowListeners(this.win),this.win=e,this.addWindowListeners(this.win))}addWindowListeners(e){e.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):e.addEventListener("beforeprint",this.onPrint),e.addEventListener("scroll",this.onScroll),e.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(e){e.removeEventListener("scroll",this.onScroll),e.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):e.removeEventListener("beforeprint",this.onPrint),e.document.removeEventListener("selectionchange",this.onSelectionChange)}update(e){this.editContext&&(this.editContext.update(e),e.startState.facet(pt)!=e.state.facet(pt)&&(e.view.contentDOM.editContext=e.state.facet(pt)?this.editContext.editContext:null))}destroy(){var e,t,n;this.stop(),(e=this.intersection)===null||e===void 0||e.disconnect(),(t=this.gapIntersection)===null||t===void 0||t.disconnect(),(n=this.resizeScroll)===null||n===void 0||n.disconnect();for(let s of this.scrollTargets)s.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.destroy())}}function Fa(i,e,t){for(;e;){let n=X.get(e);if(n&&n.parent==i)return n;let s=e.parentNode;e=s!=i.dom?s:t>0?e.nextSibling:e.previousSibling}return null}function Ha(i,e){let t=e.startContainer,n=e.startOffset,s=e.endContainer,o=e.endOffset,r=i.docView.domAtPos(i.state.selection.main.anchor,1);return Zn(r.node,r.offset,s,o)&&([t,n,s,o]=[s,o,t,n]),{anchorNode:t,anchorOffset:n,focusNode:s,focusOffset:o}}function wg(i,e){if(e.getComposedRanges){let s=e.getComposedRanges(i.root)[0];if(s)return Ha(i,s)}let t=null;function n(s){s.preventDefault(),s.stopImmediatePropagation(),t=s.getTargetRanges()[0]}return i.contentDOM.addEventListener("beforeinput",n,!0),i.dom.ownerDocument.execCommand("indent"),i.contentDOM.removeEventListener("beforeinput",n,!0),t?Ha(i,t):null}class vg{constructor(e){this.from=0,this.to=0,this.pendingContextChange=null,this.handlers=Object.create(null),this.composing=null,this.resetRange(e.state);let t=this.editContext=new window.EditContext({text:e.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,e.state.selection.main.anchor))),selectionEnd:this.toContextPos(e.state.selection.main.head)});this.handlers.textupdate=n=>{let s=e.state.selection.main,{anchor:o,head:r}=s,l=this.toEditorPos(n.updateRangeStart),a=this.toEditorPos(n.updateRangeEnd);e.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:n.updateRangeStart,editorBase:l,drifted:!1});let h=a-l>n.text.length;l==this.from&&o<this.from?l=o:a==this.to&&o>this.to&&(a=o);let c=du(e.state.sliceDoc(l,a),n.text,(h?s.from:s.to)-l,h?"end":null);if(!c){let f=v.single(this.toEditorPos(n.selectionStart),this.toEditorPos(n.selectionEnd));Cr(f,s)||e.dispatch({selection:f,userEvent:"select"});return}let u={from:c.from+l,to:c.toA+l,insert:q.of(n.text.slice(c.from,c.toB).split(`
`))};if((M.mac||M.android)&&u.from==r-1&&/^\. ?$/.test(n.text)&&e.contentDOM.getAttribute("autocorrect")=="off"&&(u={from:l,to:a,insert:q.of([n.text.replace("."," ")])}),this.pendingContextChange=u,!e.state.readOnly){let f=this.to-this.from+(u.to-u.from+u.insert.length);vl(e,u,v.single(this.toEditorPos(n.selectionStart,f),this.toEditorPos(n.selectionEnd,f)))}this.pendingContextChange&&(this.revertPending(e.state),this.setSelection(e.state)),u.from<u.to&&!u.insert.length&&e.inputState.composing>=0&&!/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0,n.updateRangeStart-1),Math.min(t.text.length,n.updateRangeStart+1)))&&this.handlers.compositionend(n)},this.handlers.characterboundsupdate=n=>{let s=[],o=null;for(let r=this.toEditorPos(n.rangeStart),l=this.toEditorPos(n.rangeEnd);r<l;r++){let a=e.coordsForChar(r);o=a&&new DOMRect(a.left,a.top,a.right-a.left,a.bottom-a.top)||o||new DOMRect,s.push(o)}t.updateCharacterBounds(n.rangeStart,s)},this.handlers.textformatupdate=n=>{let s=[];for(let o of n.getTextFormats()){let r=o.underlineStyle,l=o.underlineThickness;if(!/none/i.test(r)&&!/none/i.test(l)){let a=this.toEditorPos(o.rangeStart),h=this.toEditorPos(o.rangeEnd);if(a<h){let c=`text-decoration: underline ${/^[a-z]/.test(r)?r+" ":r=="Dashed"?"dashed ":r=="Squiggle"?"wavy ":""}${/thin/i.test(l)?1:2}px`;s.push(L.mark({attributes:{style:c}}).range(a,h))}}}e.dispatch({effects:nu.of(L.set(s))})},this.handlers.compositionstart=()=>{e.inputState.composing<0&&(e.inputState.composing=0,e.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(e.inputState.composing=-1,e.inputState.compositionFirstChange=null,this.composing){let{drifted:n}=this.composing;this.composing=null,n&&this.reset(e.state)}};for(let n in this.handlers)t.addEventListener(n,this.handlers[n]);this.measureReq={read:n=>{let s=li(n.root);s&&s.rangeCount&&this.editContext.updateSelectionBounds(s.getRangeAt(0).getBoundingClientRect())}}}applyEdits(e){let t=0,n=!1,s=this.pendingContextChange;return e.changes.iterChanges((o,r,l,a,h)=>{if(n)return;let c=h.length-(r-o);if(s&&r>=s.to)if(s.from==o&&s.to==r&&s.insert.eq(h)){s=this.pendingContextChange=null,t+=c,this.to+=c;return}else s=null,this.revertPending(e.state);if(o+=t,r+=t,r<=this.from)this.from+=c,this.to+=c;else if(o<this.to){if(o<this.from||r>this.to||this.to-this.from+h.length>3e4){n=!0;return}this.editContext.updateText(this.toContextPos(o),this.toContextPos(r),h.toString()),this.to+=c}t+=c}),s&&!n&&this.revertPending(e.state),!n}update(e){let t=this.pendingContextChange,n=e.startState.selection.main;this.composing&&(this.composing.drifted||!e.changes.touchesRange(n.from,n.to)&&e.transactions.some(s=>!s.isUserEvent("input.type")&&s.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=e.changes.mapPos(this.composing.editorBase)):!this.applyEdits(e)||!this.rangeIsValid(e.state)?(this.pendingContextChange=null,this.reset(e.state)):(e.docChanged||e.selectionSet||t)&&this.setSelection(e.state),(e.geometryChanged||e.docChanged||e.selectionSet)&&e.view.requestMeasure(this.measureReq)}resetRange(e){let{head:t}=e.selection.main;this.from=Math.max(0,t-1e4),this.to=Math.min(e.doc.length,t+1e4)}reset(e){this.resetRange(e),this.editContext.updateText(0,this.editContext.text.length,e.doc.sliceString(this.from,this.to)),this.setSelection(e)}revertPending(e){let t=this.pendingContextChange;this.pendingContextChange=null,this.editContext.updateText(this.toContextPos(t.from),this.toContextPos(t.from+t.insert.length),e.doc.sliceString(t.from,t.to))}setSelection(e){let{main:t}=e.selection,n=this.toContextPos(Math.max(this.from,Math.min(this.to,t.anchor))),s=this.toContextPos(t.head);(this.editContext.selectionStart!=n||this.editContext.selectionEnd!=s)&&this.editContext.updateSelection(n,s)}rangeIsValid(e){let{head:t}=e.selection.main;return!(this.from>0&&t-this.from<500||this.to<e.doc.length&&this.to-t<500||this.to-this.from>1e4*3)}toEditorPos(e,t=this.to-this.from){e=Math.min(e,t);let n=this.composing;return n&&n.drifted?n.editorBase+(e-n.contextBase):e+this.from}toContextPos(e){let t=this.composing;return t&&t.drifted?t.contextBase+(e-t.editorBase):e-this.from}destroy(){for(let e in this.handlers)this.editContext.removeEventListener(e,this.handlers[e])}}class A{get state(){return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.defaultView||window}constructor(e={}){var t;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs={},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.clearAnnouncement=-1,this.contentDOM=document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className="cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),e.parent&&e.parent.appendChild(this.dom);let{dispatch:n}=e;this.dispatchTransactions=e.dispatchTransactions||n&&(s=>s.forEach(o=>n(o,this)))||(s=>this.update(s)),this.dispatch=this.dispatch.bind(this),this._root=e.root||Gp(e.parent)||document,this.viewState=new Pa(this,e.state||V.create(e)),e.scrollTo&&e.scrollTo.is(Oi)&&(this.viewState.scrollTarget=e.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(fn).map(s=>new wo(s));for(let s of this.plugins)s.update(this);this.observer=new yg(this),this.inputState=new Hm(this),this.inputState.ensureHandlers(this.plugins),this.docView=new Sa(this),this.mountStyles(),this.updateAttrs(),this.updateState=0,this.requestMeasure(),!((t=document.fonts)===null||t===void 0)&&t.ready&&document.fonts.ready.then(()=>{this.viewState.mustMeasureContent="refresh",this.requestMeasure()})}dispatch(...e){let t=e.length==1&&e[0]instanceof ie?e:e.length==1&&Array.isArray(e[0])?e[0]:[this.state.update(...e)];this.dispatchTransactions(t,this)}update(e){if(this.updateState!=0)throw new Error("Calls to EditorView.update are not allowed while an update is in progress");let t=!1,n=!1,s,o=this.state;for(let f of e){if(f.startState!=o)throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");o=f.state}if(this.destroyed){this.viewState.state=o;return}let r=this.hasFocus,l=0,a=null;e.some(f=>f.annotation(wu))?(this.inputState.notifiedFocused=r,l=1):r!=this.inputState.notifiedFocused&&(this.inputState.notifiedFocused=r,a=vu(o,r),a||(l=1));let h=this.observer.delayedAndroidKey,c=null;if(h?(this.observer.clearDelayedAndroidKey(),c=this.observer.readChange(),(c&&!this.state.doc.eq(o.doc)||!this.state.selection.eq(o.selection))&&(c=null)):this.observer.clear(),o.facet(V.phrases)!=this.state.facet(V.phrases))return this.setState(o);s=vs.create(this,o,e),s.flags|=l;let u=this.viewState.scrollTarget;try{this.updateState=2;for(let f of e){if(u&&(u=u.map(f.changes)),f.scrollIntoView){let{main:d}=f.state.selection,{x:p,y:m}=this.state.facet(A.cursorScrollMargin);u=new yn(d.empty?d:v.cursor(d.head,d.head>d.anchor?-1:1),"nearest","nearest",m,p)}for(let d of f.effects)d.is(Oi)&&(u=d.value.clip(this.state))}this.viewState.update(s,u),this.bidiCache=Cs.update(this.bidiCache,s.changes),s.empty||(this.updatePlugins(s),this.inputState.update(s)),t=this.docView.update(s),this.state.facet(Kn)!=this.styleModules&&this.mountStyles(),n=this.updateAttrs(),this.showAnnouncements(e),this.docView.updateSelection(t,e.some(f=>f.isUserEvent("select.pointer")))}finally{this.updateState=0}if(s.startState.facet(Pi)!=s.state.facet(Pi)&&(this.viewState.mustMeasureContent=!0),(t||n||u||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),t&&this.docViewUpdate(),!s.empty)for(let f of this.state.facet(xr))try{f(s)}catch(d){Ce(this.state,d,"update listener")}(a||c)&&Promise.resolve().then(()=>{a&&this.state==a.startState&&this.dispatch(a),c&&!fu(this,c)&&h.force&&bn(this.contentDOM,h.key,h.keyCode)})}setState(e){if(this.updateState!=0)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.destroyed){this.viewState.state=e;return}this.updateState=2;let t=this.hasFocus;try{for(let n of this.plugins)n.destroy(this);this.viewState=new Pa(this,e),this.plugins=e.facet(fn).map(n=>new wo(n)),this.pluginMap.clear();for(let n of this.plugins)n.update(this);this.docView.destroy(),this.docView=new Sa(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}t&&this.focus(),this.requestMeasure()}updatePlugins(e){let t=e.startState.facet(fn),n=e.state.facet(fn);if(t!=n){let s=[];for(let o of n){let r=t.indexOf(o);if(r<0)s.push(new wo(o));else{let l=this.plugins[r];l.mustUpdate=e,s.push(l)}}for(let o of this.plugins)o.mustUpdate!=e&&o.destroy(this);this.plugins=s,this.pluginMap.clear()}else for(let s of this.plugins)s.mustUpdate=e;for(let s=0;s<this.plugins.length;s++)this.plugins[s].update(this);t!=n&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let e of this.plugins){let t=e.value;if(t&&t.docViewUpdate)try{t.docViewUpdate(this)}catch(n){Ce(this.state,n,"doc view update listener")}}}measure(e=!0){if(this.destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey){this.measureScheduled=-1,this.requestMeasure();return}this.measureScheduled=0,e&&this.observer.forceFlush();let t=null,n=this.viewState.scrollParent,s=this.viewState.getScrollOffset(),{scrollAnchorPos:o,scrollAnchorHeight:r,scaleY:l}=this.viewState;Math.abs(s-this.viewState.scrollOffset)>1&&(r=-1),this.viewState.scrollAnchorHeight=-1;try{for(let a=0;;a++){if(r<0){if(Fc(n||this.win))o=-1,r=this.viewState.heightMap.height/this.viewState.scaleY;else{let p=this.viewState.scrollAnchorAt(s);o=p.from,r=p.top}l=this.viewState.scaleY}this.updateState=1;let h=this.viewState.measure();if(!h&&!this.measureRequests.length&&this.viewState.scrollTarget==null)break;if(a>5){console.warn(this.measureRequests.length?"Measure loop restarted more than 5 times":"Viewport failed to stabilize");break}let c=[];h&4||([this.measureRequests,c]=[c,this.measureRequests]);let u=c.map(p=>{try{return p.read(this)}catch(m){return Ce(this.state,m),Va}}),f=vs.create(this,this.state,[]),d=!1;f.flags|=h,t?t.flags|=h:t=f,this.updateState=2,f.empty||(this.updatePlugins(f),this.inputState.update(f),this.updateAttrs(),d=this.docView.update(f),d&&this.docViewUpdate());for(let p=0;p<c.length;p++)if(u[p]!=Va)try{let m=c[p];m.write&&m.write(u[p],this)}catch(m){Ce(this.state,m)}if(d&&this.docView.updateSelection(!0),!f.viewportChanged&&this.measureRequests.length==0){if(this.viewState.editorHeight)if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),this.viewState.scrollTarget=null,r=-1;continue}else{let m=(o<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(o).top)/this.viewState.scaleY-r/l;if((m>1||m<-1)&&!(M.ios&&this.inputState.lastIOSMomentumScroll>Date.now()-100)&&(n==this.scrollDOM||this.hasFocus||Math.max(this.inputState.lastWheelEvent,this.inputState.lastTouchTime)>Date.now()-100)){s=s+m,n?o<0?n.scrollTop=n.scrollHeight:n.scrollTop+=m:this.win.scrollBy(0,m),r=-1;continue}}break}}}finally{this.updateState=0,this.measureScheduled=-1}if(t&&!t.empty)for(let a of this.state.facet(xr))a(t)}get themeClasses(){return Tr+" "+(this.state.facet(Er)?Su:_u)+" "+this.state.facet(Pi)}updateAttrs(){let e=qa(this,iu,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),t={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.state.facet(pt)?"true":"false",class:"cm-content",style:`${M.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multiline":"true"};this.state.readOnly&&(t["aria-readonly"]="true"),qa(this,bl,t);let n=this.observer.ignore(()=>{let s=ya(this.contentDOM,this.contentAttrs,t),o=ya(this.dom,this.editorAttrs,e);return s||o});return this.editorAttrs=e,this.contentAttrs=t,n}showAnnouncements(e){let t=!0;for(let n of e)for(let s of n.effects)if(s.is(A.announce)){t&&(this.announceDOM.textContent="",this.win.clearTimeout(this.clearAnnouncement),this.clearAnnouncement=this.win.setTimeout(()=>{this.announceDOM.textContent=" "},200),t=!1);let o=this.announceDOM.appendChild(document.createElement("div"));o.textContent=s.value}}mountStyles(){this.styleModules=this.state.facet(Kn);let e=this.state.facet(A.cspNonce);Lt.mount(this.root,this.styleModules.concat(gg).reverse(),e?{nonce:e}:void 0)}readMeasured(){if(this.updateState==2)throw new Error("Reading the editor layout isn't allowed during an update");this.updateState==0&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(e){if(this.measureScheduled<0&&(this.measureScheduled=this.win.requestAnimationFrame(()=>this.measure())),e){if(this.measureRequests.indexOf(e)>-1)return;if(e.key!=null){for(let t=0;t<this.measureRequests.length;t++)if(this.measureRequests[t].key===e.key){this.measureRequests[t]=e;return}}this.measureRequests.push(e)}}plugin(e){let t=this.pluginMap.get(e);return(t===void 0||t&&t.plugin!=e)&&this.pluginMap.set(e,t=this.plugins.find(n=>n.plugin==e)||null),t&&t.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(e){return this.readMeasured(),this.viewState.elementAtHeight(e)}lineBlockAtHeight(e){return this.readMeasured(),this.viewState.lineBlockAtHeight(e)}get viewportLineBlocks(){return this.viewState.viewportLines}lineBlockAt(e){return this.viewState.lineBlockAt(e)}get contentHeight(){return this.viewState.contentHeight}moveByChar(e,t,n){return _o(this,e,Ca(this,e,t,n))}moveByGroup(e,t){return _o(this,e,Ca(this,e,t,n=>Lm(this,e.head,n)))}visualLineSide(e,t){return t?v.cursor(e.to,1):v.cursor(e.from,-1)}moveToLineBoundary(e,t,n=!0){return Tm(this,e,t,n)}moveVertically(e,t,n){return _o(this,e,Om(this,e,t,n))}domAtPos(e,t=1){return this.docView.domAtPos(e,t)}posAtDOM(e,t=0){return this.docView.posFromDOM(e,t)}posAtCoords(e,t=!0){this.readMeasured();let n=Sr(this,e,t);return n&&n.pos}posAndSideAtCoords(e,t=!0){return this.readMeasured(),Sr(this,e,t)}coordsAtPos(e,t=1){this.readMeasured();let n=this.state.doc.lineAt(e),s=this.bidiSpans(n),o=s[ot.find(s,e-n.from,-1,t)];return n.length&&(e==n.from&&t<0||e==n.to&&t>0)&&o.dir!=this.textDirectionAt(n.from)&&(e==n.to?(e=n.from+o.from,t=1):(e=n.from+o.to,t=-1)),this.docView.coordsAt(e,t,o.dir==j.RTL)}coordsForChar(e){return this.readMeasured(),this.docView.coordsForChar(e)}get defaultCharacterWidth(){return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){return this.viewState.defaultTextDirection}textDirectionAt(e){return!this.state.facet(Zc)||e<this.viewport.from||e>this.viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(e))}get lineWrapping(){return this.viewState.heightOracle.lineWrapping}bidiSpans(e){if(e.length>xg)return Kc(e.length);let t=this.textDirectionAt(e.from),n;for(let o of this.bidiCache)if(o.from==e.from&&o.dir==t&&(o.fresh||zc(o.isolates,n=xa(this,e))))return o.order;n||(n=xa(this,e));let s=nm(e.text,t,n);return this.bidiCache.push(new Cs(e.from,e.to,t,n,!0,s)),s}get hasFocus(){var e;return(this.dom.ownerDocument.hasFocus()||M.safari&&((e=this.inputState)===null||e===void 0?void 0:e.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==this.contentDOM}focus(){this.observer.ignore(()=>{Wc(this.contentDOM),this.docView.updateSelection()})}setRoot(e){this._root!=e&&(this._root=e,this.observer.setWindow((e.nodeType==9?e:e.ownerDocument).defaultView||window),this.mountStyles())}destroy(){this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let e of this.plugins)e.destroy(this);this.plugins=[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.win.clearTimeout(this.clearAnnouncement),this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(e,t={}){var n,s,o,r;return Oi.of(new yn(typeof e=="number"?v.cursor(e):e,(n=t.y)!==null&&n!==void 0?n:"nearest",(s=t.x)!==null&&s!==void 0?s:"nearest",(o=t.yMargin)!==null&&o!==void 0?o:5,(r=t.xMargin)!==null&&r!==void 0?r:5))}scrollSnapshot(){let{scrollTop:e,scrollLeft:t}=this.scrollDOM,n=this.viewState.scrollAnchorAt(e);return Oi.of(new yn(v.cursor(n.from),"start","start",n.top-e,t,!0))}setTabFocusMode(e){e==null?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:typeof e=="boolean"?this.inputState.tabFocusMode=e?0:-1:this.inputState.tabFocusMode!=0&&(this.inputState.tabFocusMode=Date.now()+e)}static domEventHandlers(e){return ee.define(()=>({}),{eventHandlers:e})}static domEventObservers(e){return ee.define(()=>({}),{eventObservers:e})}static theme(e,t){let n=Lt.newName(),s=[Pi.of(n),Kn.of(Lr(`.${n}`,e))];return t&&t.dark&&s.push(Er.of(!0)),s}static baseTheme(e){return yt.lowest(Kn.of(Lr("."+Tr,e,Cu)))}static findFromDOM(e){var t;let n=e.querySelector(".cm-content"),s=n&&X.get(n)||X.get(e);return((t=s==null?void 0:s.root)===null||t===void 0?void 0:t.view)||null}}A.styleModule=Kn;A.inputHandler=Xc;A.clipboardInputFilter=ml;A.clipboardOutputFilter=gl;A.scrollHandler=tu;A.focusChangeEffect=Qc;A.perLineTextDirection=Zc;A.exceptionSink=Jc;A.updateListener=xr;A.editable=pt;A.mouseSelectionStyle=Yc;A.dragMovesSelection=Gc;A.clickAddsSelectionRange=Uc;A.decorations=Ys;A.blockWrappers=su;A.outerDecorations=yl;A.atomicRanges=_i;A.bidiIsolatedRanges=ou;A.cursorScrollMargin=T.define({combine:i=>{let e=5,t=5;for(let n of i)typeof n=="number"?e=t=n:{x:e,y:t}=n;return{x:e,y:t}}});A.scrollMargins=lu;A.darkTheme=Er;A.cspNonce=T.define({combine:i=>i.length?i[0]:""});A.contentAttributes=bl;A.editorAttributes=iu;A.lineWrapping=A.contentAttributes.of({class:"cm-lineWrapping"});A.announce=N.define();const xg=4096,Va={};class Cs{constructor(e,t,n,s,o,r){this.from=e,this.to=t,this.dir=n,this.isolates=s,this.fresh=o,this.order=r}static update(e,t){if(t.empty&&!e.some(o=>o.fresh))return e;let n=[],s=e.length?e[e.length-1].dir:j.LTR;for(let o=Math.max(0,e.length-10);o<e.length;o++){let r=e[o];r.dir==s&&!t.touchesRange(r.from,r.to)&&n.push(new Cs(t.mapPos(r.from,1),t.mapPos(r.to,-1),r.dir,r.isolates,!1,r.order))}return n}}function qa(i,e,t){for(let n=i.state.facet(e),s=n.length-1;s>=0;s--){let o=n[s],r=typeof o=="function"?o(i):o;r&&fl(r,t)}return t}const kg=M.mac?"mac":M.windows?"win":M.linux?"linux":"key";function _g(i,e){const t=i.split(/-(?!$)/);let n=t[t.length-1];n=="Space"&&(n=" ");let s,o,r,l;for(let a=0;a<t.length-1;++a){const h=t[a];if(/^(cmd|meta|m)$/i.test(h))l=!0;else if(/^a(lt)?$/i.test(h))s=!0;else if(/^(c|ctrl|control)$/i.test(h))o=!0;else if(/^s(hift)?$/i.test(h))r=!0;else if(/^mod$/i.test(h))e=="mac"?l=!0:o=!0;else throw new Error("Unrecognized modifier name: "+h)}return s&&(n="Alt-"+n),o&&(n="Ctrl-"+n),l&&(n="Meta-"+n),r&&(n="Shift-"+n),n}function Wi(i,e,t){return e.altKey&&(i="Alt-"+i),e.ctrlKey&&(i="Ctrl-"+i),e.metaKey&&(i="Meta-"+i),t!==!1&&e.shiftKey&&(i="Shift-"+i),i}const Sg=yt.default(A.domEventHandlers({keydown(i,e){return Mu(Au(e.state),i,e,"editor")}})),On=T.define({enables:Sg}),$a=new WeakMap;function Au(i){let e=i.facet(On),t=$a.get(e);return t||$a.set(e,t=Mg(e.reduce((n,s)=>n.concat(s),[]))),t}function Cg(i,e,t){return Mu(Au(i.state),e,i,t)}let St=null;const Ag=4e3;function Mg(i,e=kg){let t=Object.create(null),n=Object.create(null),s=(r,l)=>{let a=n[r];if(a==null)n[r]=l;else if(a!=l)throw new Error("Key binding "+r+" is used both as a regular binding and as a multi-stroke prefix")},o=(r,l,a,h,c)=>{var u,f;let d=t[r]||(t[r]=Object.create(null)),p=l.split(/ (?!$)/).map(b=>_g(b,e));for(let b=1;b<p.length;b++){let k=p.slice(0,b).join(" ");s(k,!0),d[k]||(d[k]={preventDefault:!0,stopPropagation:!1,run:[w=>{let x=St={view:w,prefix:k,scope:r};return setTimeout(()=>{St==x&&(St=null)},Ag),!0}]})}let m=p.join(" ");s(m,!1);let g=d[m]||(d[m]={preventDefault:!1,stopPropagation:!1,run:((f=(u=d._any)===null||u===void 0?void 0:u.run)===null||f===void 0?void 0:f.slice())||[]});a&&g.run.push(a),h&&(g.preventDefault=!0),c&&(g.stopPropagation=!0)};for(let r of i){let l=r.scope?r.scope.split(" "):["editor"];if(r.any)for(let h of l){let c=t[h]||(t[h]=Object.create(null));c._any||(c._any={preventDefault:!1,stopPropagation:!1,run:[]});let{any:u}=r;for(let f in c)c[f].run.push(d=>u(d,Or))}let a=r[e]||r.key;if(a)for(let h of l)o(h,a,r.run,r.preventDefault,r.stopPropagation),r.shift&&o(h,"Shift-"+a,r.shift,r.preventDefault,r.stopPropagation)}return t}let Or=null;function Mu(i,e,t,n){Or=e;let s=Vp(e),o=ke(s,0),r=it(o)==s.length&&s!=" ",l="",a=!1,h=!1,c=!1;St&&St.view==t&&St.scope==n&&(l=St.prefix+" ",mu.indexOf(e.keyCode)<0&&(h=!0,St=null));let u=new Set,f=g=>{if(g){for(let b of g.run)if(!u.has(b)&&(u.add(b),b(t)))return g.stopPropagation&&(c=!0),!0;g.preventDefault&&(g.stopPropagation&&(c=!0),h=!0)}return!1},d=i[n],p,m;return d&&(f(d[l+Wi(s,e,!r)])?a=!0:r&&(e.altKey||e.metaKey||e.ctrlKey)&&!(M.windows&&e.ctrlKey&&e.altKey)&&!(M.mac&&e.altKey&&!(e.ctrlKey||e.metaKey))&&(p=Ot[e.keyCode])&&p!=s?(f(d[l+Wi(p,e,!0)])||e.shiftKey&&(m=oi[e.keyCode])!=s&&m!=p&&f(d[l+Wi(m,e,!1)]))&&(a=!0):r&&e.shiftKey&&f(d[l+Wi(s,e,!0)])&&(a=!0),!a&&f(d._any)&&(a=!0)),h&&(a=!0),a&&c&&e.stopPropagation(),Or=null,a}class Gt{constructor(e,t,n,s,o){this.className=e,this.left=t,this.top=n,this.width=s,this.height=o}draw(){let e=document.createElement("div");return e.className=this.className,this.adjust(e),e}update(e,t){return t.className!=this.className?!1:(this.adjust(e),!0)}adjust(e){e.style.left=this.left+"px",e.style.top=this.top+"px",this.width!=null&&(e.style.width=this.width+"px"),e.style.height=this.height+"px"}eq(e){return this.left==e.left&&this.top==e.top&&this.width==e.width&&this.height==e.height&&this.className==e.className}static forRange(e,t,n){if(n.empty){let s=e.coordsAtPos(n.head,n.assoc||1);if(!s)return[];let o=Eu(e);return[new Gt(t,s.left-o.left,s.top-o.top,null,s.bottom-s.top)]}else return Eg(e,t,n)}}function Eu(i){let e=i.scrollDOM.getBoundingClientRect();return{left:(i.textDirection==j.LTR?e.left:e.right-i.scrollDOM.clientWidth*i.scaleX)-i.scrollDOM.scrollLeft*i.scaleX,top:e.top-i.scrollDOM.scrollTop*i.scaleY}}function za(i,e,t,n){let s=i.coordsAtPos(e,t*2);if(!s)return n;let o=i.dom.getBoundingClientRect(),r=(s.top+s.bottom)/2,l=i.posAtCoords({x:o.left+1,y:r}),a=i.posAtCoords({x:o.right-1,y:r});return l==null||a==null?n:{from:Math.max(n.from,Math.min(l,a)),to:Math.min(n.to,Math.max(l,a))}}function Eg(i,e,t){if(t.to<=i.viewport.from||t.from>=i.viewport.to)return[];let n=Math.max(t.from,i.viewport.from),s=Math.min(t.to,i.viewport.to),o=i.textDirection==j.LTR,r=i.contentDOM,l=r.getBoundingClientRect(),a=Eu(i),h=r.querySelector(".cm-line"),c=h&&window.getComputedStyle(h),u=l.left+(c?parseInt(c.paddingLeft)+Math.min(0,parseInt(c.textIndent)):0),f=l.right-(c?parseInt(c.paddingRight):0),d=_r(i,n,1),p=_r(i,s,-1),m=d.type==ue.Text?d:null,g=p.type==ue.Text?p:null;if(m&&(i.lineWrapping||d.widgetLineBreaks)&&(m=za(i,n,1,m)),g&&(i.lineWrapping||p.widgetLineBreaks)&&(g=za(i,s,-1,g)),m&&g&&m.from==g.from&&m.to==g.to)return k(w(t.from,t.to,m));{let y=m?w(t.from,null,m):x(d,!1),_=g?w(null,t.to,g):x(p,!0),S=[];return(m||d).to<(g||p).from-(m&&g?1:0)||d.widgetLineBreaks>1&&y.bottom+i.defaultLineHeight/2<_.top?S.push(b(u,y.bottom,f,_.top)):y.bottom<_.top&&i.elementAtHeight((y.bottom+_.top)/2).type==ue.Text&&(y.bottom=_.top=(y.bottom+_.top)/2),k(y).concat(S).concat(k(_))}function b(y,_,S,B){return new Gt(e,y-a.left,_-a.top,Math.max(0,S-y),B-_)}function k({top:y,bottom:_,horizontal:S}){let B=[];for(let R=0;R<S.length;R+=2)B.push(b(S[R],y,S[R+1],_));return B}function w(y,_,S){let B=1e9,R=-1e9,W=[];function I(F,Y,be,Ee,Ge){let le=i.coordsAtPos(F,F==S.to?-2:2),De=i.coordsAtPos(be,be==S.from?2:-2);!le||!De||(B=Math.min(le.top,De.top,B),R=Math.max(le.bottom,De.bottom,R),Ge==j.LTR?W.push(o&&Y?u:le.left,o&&Ee?f:De.right):W.push(!o&&Ee?u:De.left,!o&&Y?f:le.right))}let O=y??S.from,$=_??S.to;for(let F of i.visibleRanges)if(F.to>O&&F.from<$)for(let Y=Math.max(F.from,O),be=Math.min(F.to,$);;){let Ee=i.state.doc.lineAt(Y);for(let Ge of i.bidiSpans(Ee)){let le=Ge.from+Ee.from,De=Ge.to+Ee.from;if(le>=be)break;De>Y&&I(Math.max(le,Y),y==null&&le<=O,Math.min(De,be),_==null&&De>=$,Ge.dir)}if(Y=Ee.to+1,Y>=be)break}return W.length==0&&I(O,y==null,$,_==null,i.textDirection),{top:B,bottom:R,horizontal:W}}function x(y,_){let S=l.top+(_?y.top:y.bottom);return{top:S,bottom:S,horizontal:[]}}}function Tg(i,e){return i.constructor==e.constructor&&i.eq(e)}class Lg{constructor(e,t){this.view=e,this.layer=t,this.drawn=[],this.scaleX=1,this.scaleY=1,this.measureReq={read:this.measure.bind(this),write:this.draw.bind(this)},this.dom=e.scrollDOM.appendChild(document.createElement("div")),this.dom.classList.add("cm-layer"),t.above&&this.dom.classList.add("cm-layer-above"),t.class&&this.dom.classList.add(t.class),this.scale(),this.dom.setAttribute("aria-hidden","true"),this.setOrder(e.state),e.requestMeasure(this.measureReq),t.mount&&t.mount(this.dom,e)}update(e){e.startState.facet(rs)!=e.state.facet(rs)&&this.setOrder(e.state),(this.layer.update(e,this.dom)||e.geometryChanged)&&(this.scale(),e.view.requestMeasure(this.measureReq))}docViewUpdate(e){this.layer.updateOnDocViewUpdate!==!1&&e.requestMeasure(this.measureReq)}setOrder(e){let t=0,n=e.facet(rs);for(;t<n.length&&n[t]!=this.layer;)t++;this.dom.style.zIndex=String((this.layer.above?150:-1)-t)}measure(){return this.layer.markers(this.view)}scale(){let{scaleX:e,scaleY:t}=this.view;(e!=this.scaleX||t!=this.scaleY)&&(this.scaleX=e,this.scaleY=t,this.dom.style.transform=`scale(${1/e}, ${1/t})`)}draw(e){if(e.length!=this.drawn.length||e.some((t,n)=>!Tg(t,this.drawn[n]))){let t=this.dom.firstChild,n=0;for(let s of e)s.update&&t&&s.constructor&&this.drawn[n].constructor&&s.update(t,this.drawn[n])?(t=t.nextSibling,n++):this.dom.insertBefore(s.draw(),t);for(;t;){let s=t.nextSibling;t.remove(),t=s}this.drawn=e,M.webkit&&(this.dom.style.display=this.dom.firstChild?"":"none")}}destroy(){this.layer.destroy&&this.layer.destroy(this.dom,this.view),this.dom.remove()}}const rs=T.define();function Tu(i){return[ee.define(e=>new Lg(e,i)),rs.of(i)]}const Dr=!M.ios,Dn=T.define({combine(i){return ft(i,{cursorBlinkRate:1200,drawRangeCursor:!0,iosSelectionHandles:!0},{cursorBlinkRate:(e,t)=>Math.min(e,t),drawRangeCursor:(e,t)=>e||t})}});function Og(i={}){return[Dn.of(i),Dg,Bg,Ig,eu.of(!0)]}function Lu(i){return i.startState.facet(Dn)!=i.state.facet(Dn)}const Dg=Tu({above:!0,markers(i){let{state:e}=i,t=e.facet(Dn),n=[];for(let s of e.selection.ranges){let o=s==e.selection.main;if(s.empty||t.drawRangeCursor&&!(o&&M.ios&&t.iosSelectionHandles)){let r=o?"cm-cursor cm-cursor-primary":"cm-cursor cm-cursor-secondary",l=s.empty?s:v.cursor(s.head,s.assoc);for(let a of Gt.forRange(i,r,l))n.push(a)}}return n},update(i,e){i.transactions.some(n=>n.selection)&&(e.style.animationName=e.style.animationName=="cm-blink"?"cm-blink2":"cm-blink");let t=Lu(i);return t&&Ka(i.state,e),i.docChanged||i.selectionSet||t},mount(i,e){Ka(e.state,i)},class:"cm-cursorLayer"});function Ka(i,e){e.style.animationDuration=i.facet(Dn).cursorBlinkRate+"ms"}const Bg=Tu({above:!1,markers(i){let e=[],{main:t,ranges:n}=i.state.selection;for(let s of n)if(!s.empty&&(Dr||s!=t))for(let o of Gt.forRange(i,"cm-selectionBackground",s))e.push(o);if(M.ios&&!t.empty&&i.state.facet(Dn).iosSelectionHandles){for(let s of Gt.forRange(i,"cm-selectionHandle cm-selectionHandle-start",v.cursor(t.from,1)))e.push(s);for(let s of Gt.forRange(i,"cm-selectionHandle cm-selectionHandle-end",v.cursor(t.to,1)))e.push(s)}return e},update(i,e){return i.docChanged||i.selectionSet||i.viewportChanged||Lu(i)},class:"cm-selectionLayer"}),Rg=M.gecko&&M.gecko_version==153?"#ffffff01":"transparent",Ig=yt.highest(A.theme({".cm-line":{...Dr?{"& ::selection, &::selection":{backgroundColor:`${Rg} !important`}}:{},caretColor:"transparent !important"},".cm-content":{caretColor:"transparent !important","& :focus":{caretColor:"initial !important",...Dr?{"&::selection, & ::selection":{backgroundColor:"Highlight !important"}}:{}}}})),Ou=N.define({map(i,e){return i==null?null:e.mapPos(i)}}),Un=te.define({create(){return null},update(i,e){return i!=null&&(i=e.changes.mapPos(i)),e.effects.reduce((t,n)=>n.is(Ou)?n.value:t,i)}}),Ng=ee.fromClass(class{constructor(i){this.view=i,this.cursor=null,this.measureReq={read:this.readPos.bind(this),write:this.drawCursor.bind(this)}}update(i){var e;let t=i.state.field(Un);t==null?this.cursor!=null&&((e=this.cursor)===null||e===void 0||e.remove(),this.cursor=null):(this.cursor||(this.cursor=this.view.scrollDOM.appendChild(document.createElement("div")),this.cursor.className="cm-dropCursor"),(i.startState.field(Un)!=t||i.docChanged||i.geometryChanged)&&this.view.requestMeasure(this.measureReq))}readPos(){let{view:i}=this,e=i.state.field(Un),t=e!=null&&i.coordsAtPos(e);if(!t)return null;let n=i.scrollDOM.getBoundingClientRect();return{left:t.left-n.left+i.scrollDOM.scrollLeft*i.scaleX,top:t.top-n.top+i.scrollDOM.scrollTop*i.scaleY,height:t.bottom-t.top}}drawCursor(i){if(this.cursor){let{scaleX:e,scaleY:t}=this.view;i?(this.cursor.style.left=i.left/e+"px",this.cursor.style.top=i.top/t+"px",this.cursor.style.height=i.height/t+"px"):this.cursor.style.left="-100000px"}}destroy(){this.cursor&&this.cursor.remove()}setDropPos(i){this.view.state.field(Un)!=i&&this.view.dispatch({effects:Ou.of(i)})}},{eventObservers:{dragover(i){this.setDropPos(this.view.posAtCoords({x:i.clientX,y:i.clientY}))},dragleave(i){(i.target==this.view.contentDOM||!this.view.contentDOM.contains(i.relatedTarget))&&this.setDropPos(null)},dragend(){this.setDropPos(null)},drop(){this.setDropPos(null)}}});function Pg(){return[Un,Ng]}function ja(i,e,t,n,s){e.lastIndex=0;for(let o=i.iterRange(t,n),r=t,l;!o.next().done;r+=o.value.length)if(!o.lineBreak)for(;l=e.exec(o.value);)s(r+l.index,l)}function Wg(i,e){let t=i.visibleRanges;if(t.length==1&&t[0].from==i.viewport.from&&t[0].to==i.viewport.to)return t;let n=[];for(let{from:s,to:o}of t)s=Math.max(i.state.doc.lineAt(s).from,s-e),o=Math.min(i.state.doc.lineAt(o).to,o+e),n.length&&n[n.length-1].to>=s?n[n.length-1].to=o:n.push({from:s,to:o});return n}class Fg{constructor(e){const{regexp:t,decoration:n,decorate:s,boundary:o,maxLength:r=1e3}=e;if(!t.global)throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");if(this.regexp=t,s)this.addMatch=(l,a,h,c)=>s(c,h,h+l[0].length,l,a);else if(typeof n=="function")this.addMatch=(l,a,h,c)=>{let u=n(l,a,h);u&&c(h,h+l[0].length,u)};else if(n)this.addMatch=(l,a,h,c)=>c(h,h+l[0].length,n);else throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");this.boundary=o,this.maxLength=r}createDeco(e){let t=new ut,n=t.add.bind(t);for(let{from:s,to:o}of Wg(e,this.maxLength))ja(e.state.doc,this.regexp,s,o,(r,l)=>this.addMatch(l,e,r,n));return t.finish()}updateDeco(e,t){let n=1e9,s=-1;return e.docChanged&&e.changes.iterChanges((o,r,l,a)=>{a>=e.view.viewport.from&&l<=e.view.viewport.to&&(n=Math.min(l,n),s=Math.max(a,s))}),e.viewportMoved||s-n>1e3?this.createDeco(e.view):s>-1?this.updateRange(e.view,t.map(e.changes),n,s):t}updateRange(e,t,n,s){for(let o of e.visibleRanges){let r=Math.max(o.from,n),l=Math.min(o.to,s);if(l>=r){let a=e.state.doc.lineAt(r),h=a.to<l?e.state.doc.lineAt(l):a,c=Math.max(o.from,a.from),u=Math.min(o.to,h.to);if(this.boundary){for(;r>a.from;r--)if(this.boundary.test(a.text[r-1-a.from])){c=r;break}for(;l<h.to;l++)if(this.boundary.test(h.text[l-h.from])){u=l;break}}let f=[],d,p=(m,g,b)=>f.push(b.range(m,g));if(a==h)for(this.regexp.lastIndex=c-a.from;(d=this.regexp.exec(a.text))&&d.index<u-a.from;)this.addMatch(d,e,d.index+a.from,p);else ja(e.state.doc,this.regexp,c,u,(m,g)=>this.addMatch(g,e,m,p));t=t.update({filterFrom:c,filterTo:u,filter:(m,g)=>m<c||g>u,add:f})}}return t}}const Br=/x/.unicode!=null?"gu":"g",Hg=new RegExp(`[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩\uFEFF￹-￼]`,Br),Vg={0:"null",7:"bell",8:"backspace",10:"newline",11:"vertical tab",13:"carriage return",27:"escape",8203:"zero width space",8204:"zero width non-joiner",8205:"zero width joiner",8206:"left-to-right mark",8207:"right-to-left mark",8232:"line separator",8237:"left-to-right override",8238:"right-to-left override",8294:"left-to-right isolate",8295:"right-to-left isolate",8297:"pop directional isolate",8233:"paragraph separator",65279:"zero width no-break space",65532:"object replacement"};let Ao=null;function qg(){var i;if(Ao==null&&typeof document<"u"&&document.body){let e=document.body.style;Ao=((i=e.tabSize)!==null&&i!==void 0?i:e.MozTabSize)!=null}return Ao||!1}const ls=T.define({combine(i){let e=ft(i,{render:null,specialChars:Hg,addSpecialChars:null});return(e.replaceTabs=!qg())&&(e.specialChars=new RegExp("	|"+e.specialChars.source,Br)),e.addSpecialChars&&(e.specialChars=new RegExp(e.specialChars.source+"|"+e.addSpecialChars.source,Br)),e}});function $g(i={}){return[ls.of(i),zg()]}let Ua=null;function zg(){return Ua||(Ua=ee.fromClass(class{constructor(i){this.view=i,this.decorations=L.none,this.decorationCache=Object.create(null),this.decorator=this.makeDecorator(i.state.facet(ls)),this.decorations=this.decorator.createDeco(i)}makeDecorator(i){return new Fg({regexp:i.specialChars,decoration:(e,t,n)=>{let{doc:s}=t.state,o=ke(e[0],0);if(o==9){let r=s.lineAt(n),l=t.state.tabSize,a=In(r.text,l,n-r.from);return L.replace({widget:new Gg((l-a%l)*this.view.defaultCharacterWidth/this.view.scaleX)})}return this.decorationCache[o]||(this.decorationCache[o]=L.replace({widget:new Ug(i,o)}))},boundary:i.replaceTabs?void 0:/[^]/})}update(i){let e=i.state.facet(ls);i.startState.facet(ls)!=e?(this.decorator=this.makeDecorator(e),this.decorations=this.decorator.createDeco(i.view)):this.decorations=this.decorator.updateDeco(i,this.decorations)}},{decorations:i=>i.decorations}))}const Kg="•";function jg(i){return i>=32?Kg:i==10?"␤":String.fromCharCode(9216+i)}class Ug extends vt{constructor(e,t){super(),this.options=e,this.code=t}eq(e){return e.code==this.code}toDOM(e){let t=jg(this.code),n=e.state.phrase("Control character")+" "+(Vg[this.code]||"0x"+this.code.toString(16)),s=this.options.render&&this.options.render(this.code,n,t);if(s)return s;let o=document.createElement("span");return o.textContent=t,o.title=n,o.setAttribute("aria-label",n),o.className="cm-specialChar",o}ignoreEvent(){return!1}}class Gg extends vt{constructor(e){super(),this.width=e}eq(e){return e.width==this.width}toDOM(){let e=document.createElement("span");return e.textContent="	",e.className="cm-tab",e.style.width=this.width+"px",e}ignoreEvent(){return!1}}function Yg(){return Xg}const Jg=L.line({class:"cm-activeLine"}),Xg=ee.fromClass(class{constructor(i){this.decorations=this.getDeco(i)}update(i){(i.docChanged||i.selectionSet)&&(this.decorations=this.getDeco(i.view))}getDeco(i){let e=-1,t=[];for(let n of i.state.selection.ranges){let s=i.lineBlockAt(n.head);s.from>e&&(t.push(Jg.range(s.from)),e=s.from)}return L.set(t)}},{decorations:i=>i.decorations}),Rr=2e3;function Qg(i,e,t){let n=Math.min(e.line,t.line),s=Math.max(e.line,t.line),o=[];if(e.off>Rr||t.off>Rr||e.col<0||t.col<0){let r=Math.min(e.off,t.off),l=Math.max(e.off,t.off);for(let a=n;a<=s;a++){let h=i.doc.line(a);h.length<=l&&o.push(v.range(h.from+r,h.to+l))}}else{let r=Math.min(e.col,t.col),l=Math.max(e.col,t.col);for(let a=n;a<=s;a++){let h=i.doc.line(a),c=cr(h.text,r,i.tabSize,!0);if(c<0)o.push(v.cursor(h.to));else{let u=cr(h.text,l,i.tabSize);o.push(v.range(h.from+c,h.from+u))}}}return o}function Zg(i,e){let t=i.coordsAtPos(i.viewport.from);return t?Math.round(Math.abs((t.left-e)/i.defaultCharacterWidth)):-1}function Ga(i,e){let t=i.posAtCoords({x:e.clientX,y:e.clientY},!1),n=i.state.doc.lineAt(t),s=t-n.from,o=s>Rr?-1:s==n.length?Zg(i,e.clientX):In(n.text,i.state.tabSize,t-n.from);return{line:n.number,col:o,off:s}}function e0(i,e){let t=Ga(i,e),n=i.state.selection;return t?{update(s){if(s.docChanged){let o=s.changes.mapPos(s.startState.doc.line(t.line).from),r=s.state.doc.lineAt(o);t={line:r.number,col:t.col,off:Math.min(t.off,r.length)},n=n.map(s.changes)}},get(s,o,r){let l=Ga(i,s);if(!l)return n;let a=Qg(i.state,t,l);return a.length?r?v.create(a.concat(n.ranges)):v.create(a):n}}:null}function t0(i){let e=t=>t.altKey&&t.button==0;return A.mouseSelectionStyle.of((t,n)=>e(n)?e0(t,n):null)}const n0={Alt:[18,i=>!!i.altKey],Control:[17,i=>!!i.ctrlKey],Shift:[16,i=>!!i.shiftKey],Meta:[91,i=>!!i.metaKey]},i0={style:"cursor: crosshair"};function s0(i={}){let[e,t]=n0[i.key||"Alt"],n=ee.fromClass(class{constructor(s){this.view=s,this.isDown=!1}set(s){this.isDown!=s&&(this.isDown=s,this.view.update([]))}},{eventObservers:{keydown(s){this.set(s.keyCode==e||t(s))},keyup(s){(s.keyCode==e||!t(s))&&this.set(!1)},mousemove(s){this.set(t(s))}}});return[n,A.contentAttributes.of(s=>{var o;return!((o=s.plugin(n))===null||o===void 0)&&o.isDown?i0:null})]}const Fi="-10000px";class Du{constructor(e,t,n,s){this.facet=t,this.createTooltipView=n,this.removeTooltipView=s,this.input=e.state.facet(t),this.tooltips=this.input.filter(r=>r);let o=null;this.tooltipViews=this.tooltips.map(r=>o=n(r,o))}update(e,t){var n;let s=e.state.facet(this.facet),o=s.filter(a=>a);if(s===this.input){for(let a of this.tooltipViews)a.update&&a.update(e);return!1}let r=[],l=t?[]:null;for(let a=0;a<o.length;a++){let h=o[a],c=-1;if(h){for(let u=0;u<this.tooltips.length;u++){let f=this.tooltips[u];f&&f.create==h.create&&(c=u)}if(c<0)r[a]=this.createTooltipView(h,a?r[a-1]:null),l&&(l[a]=!!h.above);else{let u=r[a]=this.tooltipViews[c];l&&(l[a]=t[c]),u.update&&u.update(e)}}}for(let a of this.tooltipViews)r.indexOf(a)<0&&(this.removeTooltipView(a),(n=a.destroy)===null||n===void 0||n.call(a));return t&&(l.forEach((a,h)=>t[h]=a),t.length=l.length),this.input=s,this.tooltips=o,this.tooltipViews=r,!0}}function Bu(i){let e=i.dom.ownerDocument.documentElement,t=e.clientWidth,n=getComputedStyle(e);if(!/stable/.test(n.scrollbarGutter||""))return{left:0,right:t};let s=e.getBoundingClientRect(),o=i.win.scrollX;return{left:Math.max(0,s.left+o-parseFloat(n.marginLeft)),right:Math.min(t,s.right+o+parseFloat(n.marginRight))}}function o0(i){let{left:e,right:t}=Bu(i);return{top:0,left:e,right:t,bottom:i.dom.ownerDocument.documentElement.clientHeight}}const Mo=T.define({combine:i=>{var e,t,n;return{position:M.ios?"absolute":((e=i.find(s=>s.position))===null||e===void 0?void 0:e.position)||"fixed",parent:((t=i.find(s=>s.parent))===null||t===void 0?void 0:t.parent)||null,tooltipSpace:((n=i.find(s=>s.tooltipSpace))===null||n===void 0?void 0:n.tooltipSpace)||o0}}}),Ya=new WeakMap,kl=ee.fromClass(class{constructor(i){this.view=i,this.above=[],this.inView=!0,this.madeAbsolute=!1,this.lastTransaction=0,this.measureTimeout=-1;let e=i.state.facet(Mo);this.position=e.position,this.parent=e.parent,this.classes=i.themeClasses,this.createContainer(),this.measureReq={read:this.readMeasure.bind(this),write:this.writeMeasure.bind(this),key:this},this.resizeObserver=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.measureSoon()):null,this.manager=new Du(i,_l,(t,n)=>this.createTooltip(t,n),t=>{this.resizeObserver&&this.resizeObserver.unobserve(t.dom),t.dom.remove()}),this.above=this.manager.tooltips.map(t=>!!t.above),this.intersectionObserver=typeof IntersectionObserver=="function"?new IntersectionObserver(t=>{Date.now()>this.lastTransaction-50&&t.length>0&&t[t.length-1].intersectionRatio<1&&this.measureSoon()},{threshold:[1]}):null,this.observeIntersection(),i.win.addEventListener("resize",this.measureSoon=this.measureSoon.bind(this)),this.maybeMeasure()}createContainer(){this.parent?(this.container=document.createElement("div"),this.container.style.position="relative",this.container.className=this.view.themeClasses,this.parent.appendChild(this.container)):this.container=this.view.dom}observeIntersection(){if(this.intersectionObserver){this.intersectionObserver.disconnect();for(let i of this.manager.tooltipViews)this.intersectionObserver.observe(i.dom)}}measureSoon(){this.measureTimeout<0&&(this.measureTimeout=setTimeout(()=>{this.measureTimeout=-1,this.maybeMeasure()},50))}update(i){i.transactions.length&&(this.lastTransaction=Date.now());let e=this.manager.update(i,this.above);e&&this.observeIntersection();let t=e||i.geometryChanged,n=i.state.facet(Mo);if(n.position!=this.position&&!this.madeAbsolute){this.position=n.position;for(let s of this.manager.tooltipViews)s.dom.style.position=this.position;t=!0}if(n.parent!=this.parent){this.parent&&this.container.remove(),this.parent=n.parent,this.createContainer();for(let s of this.manager.tooltipViews)this.container.appendChild(s.dom);t=!0}else this.parent&&this.view.themeClasses!=this.classes&&(this.classes=this.container.className=this.view.themeClasses);t&&this.maybeMeasure()}createTooltip(i,e){let t=i.create(this.view),n=e?e.dom:null;if(t.dom.classList.add("cm-tooltip"),i.arrow&&!t.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")){let s=document.createElement("div");s.className="cm-tooltip-arrow",t.dom.appendChild(s)}return t.dom.style.position=this.position,t.dom.style.top=Fi,t.dom.style.left="0px",this.container.insertBefore(t.dom,n),t.mount&&t.mount(this.view),this.resizeObserver&&this.resizeObserver.observe(t.dom),t}destroy(){var i,e,t;this.view.win.removeEventListener("resize",this.measureSoon);for(let n of this.manager.tooltipViews)n.dom.remove(),(i=n.destroy)===null||i===void 0||i.call(n);this.parent&&this.container.remove(),(e=this.resizeObserver)===null||e===void 0||e.disconnect(),(t=this.intersectionObserver)===null||t===void 0||t.disconnect(),clearTimeout(this.measureTimeout)}readMeasure(){let i=1,e=1,t=!1,n=0;if(this.position=="fixed"&&this.manager.tooltipViews.length){let{dom:r}=this.manager.tooltipViews[0];if(M.safari){let l=r.getBoundingClientRect();t=Math.abs(l.top+1e4)>1||Math.abs(l.left)>1}else t=!!r.offsetParent&&r.offsetParent!=this.container.ownerDocument.body}if(t||this.position=="absolute")if(this.parent){let r=this.parent.getBoundingClientRect();r.width&&r.height&&(i=r.width/this.parent.offsetWidth,e=r.height/this.parent.offsetHeight)}else({scaleX:i,scaleY:e}=this.view.viewState);else n=Bu(this.view).left;let s=this.view.scrollDOM.getBoundingClientRect(),o=wl(this.view);return{visible:{left:s.left+o.left,top:s.top+o.top,right:s.right-o.right,bottom:s.bottom-o.bottom},parent:this.parent?this.container.getBoundingClientRect():this.view.dom.getBoundingClientRect(),pos:this.manager.tooltips.map((r,l)=>{let a=this.manager.tooltipViews[l];return a.getCoords?a.getCoords(r.pos):this.view.coordsAtPos(r.pos)}),size:this.manager.tooltipViews.map(({dom:r})=>r.getBoundingClientRect()),space:this.view.state.facet(Mo).tooltipSpace(this.view),scaleX:i,scaleY:e,makeAbsolute:t,fixedLeft:n}}writeMeasure(i){var e;if(i.makeAbsolute){this.madeAbsolute=!0,this.position="absolute";for(let l of this.manager.tooltipViews)l.dom.style.position="absolute"}let{visible:t,space:n,scaleX:s,scaleY:o}=i,r=[];for(let l=0;l<this.manager.tooltips.length;l++){let a=this.manager.tooltips[l],h=this.manager.tooltipViews[l],{dom:c}=h,u=i.pos[l],f=i.size[l];if(!u||a.clip!==!1&&(u.bottom<=Math.max(t.top,n.top)||u.top>=Math.min(t.bottom,n.bottom)||u.right<Math.max(t.left,n.left)-.1||u.left>Math.min(t.right,n.right)+.1)){c.style.top=Fi;continue}let d=a.arrow?h.dom.querySelector(".cm-tooltip-arrow"):null,p=d?7:0,m=f.right-f.left,g=(e=Ya.get(h))!==null&&e!==void 0?e:f.bottom-f.top,b=h.offset||l0,k=this.view.textDirection==j.LTR,w=f.width>n.right-n.left?k?n.left:n.right-f.width:k?Math.max(n.left,Math.min(u.left-(d?14:0)+b.x,n.right-m)):Math.min(Math.max(n.left,u.left-m+(d?14:0)-b.x),n.right-m),x=this.above[l];!a.strictSide&&(x?u.top-g-p-b.y<n.top:u.bottom+g+p+b.y>n.bottom)&&x==n.bottom-u.bottom>u.top-n.top&&(x=this.above[l]=!x);let y=(x?u.top-n.top:n.bottom-u.bottom)-p;if(y<g&&h.resize!==!1){if(y<this.view.defaultLineHeight){c.style.top=Fi;continue}Ya.set(h,g),c.style.height=(g=y)/o+"px"}else c.style.height&&(c.style.height="");let _=x?u.top-g-p-b.y:u.bottom+p+b.y,S=w+m;if(h.overlap!==!0)for(let B of r)B.left<S&&B.right>w&&B.top<_+g&&B.bottom>_&&(_=x?B.top-g-2-p:B.bottom+p+2);if(this.position=="absolute"?(c.style.top=(_-i.parent.top)/o+"px",Ja(c,(w-i.parent.left)/s)):(c.style.top=_/o+"px",Ja(c,(w-i.fixedLeft)/s)),d){let B=u.left+(k?b.x:-b.x)-(w+14-7);d.style.left=B/s+"px"}h.overlap!==!0&&r.push({left:w,top:_,right:S,bottom:_+g}),c.classList.toggle("cm-tooltip-above",x),c.classList.toggle("cm-tooltip-below",!x),h.positioned&&h.positioned(i.space)}}maybeMeasure(){if(this.manager.tooltips.length&&(this.view.inView&&this.view.requestMeasure(this.measureReq),this.inView!=this.view.inView&&(this.inView=this.view.inView,!this.inView)))for(let i of this.manager.tooltipViews)i.dom.style.top=Fi}},{eventObservers:{scroll(){this.maybeMeasure()}}});function Ja(i,e){let t=parseInt(i.style.left,10);(isNaN(t)||Math.abs(e-t)>1)&&(i.style.left=e+"px")}const r0=A.baseTheme({".cm-tooltip":{zIndex:500,boxSizing:"border-box"},"&light .cm-tooltip":{border:"1px solid #bbb",backgroundColor:"#f5f5f5"},"&light .cm-tooltip-section:not(:first-child)":{borderTop:"1px solid #bbb"},"&dark .cm-tooltip":{backgroundColor:"#333338",color:"white"},".cm-tooltip-arrow":{height:"7px",width:`${7*2}px`,position:"absolute",zIndex:-1,overflow:"hidden","&:before, &:after":{content:"''",position:"absolute",width:0,height:0,borderLeft:"7px solid transparent",borderRight:"7px solid transparent"},".cm-tooltip-above &":{bottom:"-7px","&:before":{borderTop:"7px solid #bbb"},"&:after":{borderTop:"7px solid #f5f5f5",bottom:"1px"}},".cm-tooltip-below &":{top:"-7px","&:before":{borderBottom:"7px solid #bbb"},"&:after":{borderBottom:"7px solid #f5f5f5",top:"1px"}}},"&dark .cm-tooltip .cm-tooltip-arrow":{"&:before":{borderTopColor:"#333338",borderBottomColor:"#333338"},"&:after":{borderTopColor:"transparent",borderBottomColor:"transparent"}}}),l0={x:0,y:0},_l=T.define({enables:[kl,r0]}),As=T.define({combine:i=>i.reduce((e,t)=>e.concat(t),[])});class Zs{static create(e){return new Zs(e)}constructor(e){this.view=e,this.mounted=!1,this.dom=document.createElement("div"),this.dom.classList.add("cm-tooltip-hover"),this.manager=new Du(e,As,(t,n)=>this.createHostedView(t,n),t=>t.dom.remove())}createHostedView(e,t){let n=e.create(this.view);return n.dom.classList.add("cm-tooltip-section"),this.dom.insertBefore(n.dom,t?t.dom.nextSibling:this.dom.firstChild),this.mounted&&n.mount&&n.mount(this.view),n}mount(e){for(let t of this.manager.tooltipViews)t.mount&&t.mount(e);this.mounted=!0}positioned(e){for(let t of this.manager.tooltipViews)t.positioned&&t.positioned(e)}update(e){this.manager.update(e)}destroy(){var e;for(let t of this.manager.tooltipViews)(e=t.destroy)===null||e===void 0||e.call(t)}passProp(e){let t;for(let n of this.manager.tooltipViews){let s=n[e];if(s!==void 0){if(t===void 0)t=s;else if(t!==s)return}}return t}get offset(){return this.passProp("offset")}get getCoords(){return this.passProp("getCoords")}get overlap(){return this.passProp("overlap")}get resize(){return this.passProp("resize")}}const a0=_l.compute([As],i=>{let e=i.facet(As);return e.length===0?null:{pos:Math.min(...e.map(t=>t.pos)),end:Math.max(...e.map(t=>{var n;return(n=t.end)!==null&&n!==void 0?n:t.pos})),create:Zs.create,above:e[0].above,arrow:e.some(t=>t.arrow)}}),Ru=T.define();class h0{constructor(e,t,n,s,o,r){this.view=e,this.source=t,this.field=n,this.locked=s,this.setHover=o,this.hoverTime=r,this.hoverTimeout=-1,this.restartTimeout=-1,this.pending=null,this.lastMove={x:0,y:0,target:e.dom,time:0},this.checkHover=this.checkHover.bind(this),e.dom.addEventListener("mouseleave",this.mouseleave=this.mouseleave.bind(this)),e.dom.addEventListener("mousemove",this.mousemove=this.mousemove.bind(this))}update(e){this.pending&&(this.pending=null,clearTimeout(this.restartTimeout),this.restartTimeout=setTimeout(()=>this.startHover(),20))}get active(){return this.view.state.field(this.field)}checkHover(){if(this.hoverTimeout=-1,this.active.length)return;let e=Date.now()-this.lastMove.time;e<this.hoverTime?this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime-e):this.startHover()}startHover(){clearTimeout(this.restartTimeout);let{view:e,lastMove:t}=this,n=e.docView.tile.nearest(t.target);if(!n)return;let s,o=1;if(n.isWidget())s=n.posAtStart;else{if(s=e.posAtCoords(t),s==null)return;let r=e.coordsAtPos(s);if(!r||t.y<r.top||t.y>r.bottom||t.x<r.left-e.defaultCharacterWidth||t.x>r.right+e.defaultCharacterWidth)return;let l=e.bidiSpans(e.state.doc.lineAt(s)).find(h=>h.from<=s&&h.to>=s),a=l&&l.dir==j.RTL?-1:1;o=t.x<r.left?-a:a}this.activateHover(e,s,o)}activateHover(e,t,n,s){let o=this.source(e,t,n),r=l=>{if(l&&!(Array.isArray(l)&&!l.length)){let a=Array.isArray(l)?l:[l];s&&this.locked.set(a,s),e.dispatch({effects:this.setHover.of(a)})}};if(o&&"then"in o){let l=this.pending={pos:t};o.then(a=>{this.pending==l&&(this.pending=null,r(a))},a=>Ce(e.state,a,"hover tooltip"))}else r(o)}get tooltip(){let e=this.view.plugin(kl),t=e?e.manager.tooltips.findIndex(n=>n.create==Zs.create):-1;return t>-1?e.manager.tooltipViews[t]:null}mousemove(e){var t,n;this.lastMove={x:e.clientX,y:e.clientY,target:e.target,time:Date.now()},this.hoverTimeout<0&&(this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime));let{active:s,tooltip:o}=this;if(s.length&&!this.locked.has(s)&&o&&!c0(o.dom,e)||this.pending){let{pos:r}=s[0]||this.pending,l=(n=(t=s[0])===null||t===void 0?void 0:t.end)!==null&&n!==void 0?n:r;(r==l?this.view.posAtCoords(this.lastMove)!=r:!u0(this.view,r,l,e.clientX,e.clientY))&&(this.view.dispatch({effects:this.setHover.of([])}),this.pending=null)}}mouseleave(e){clearTimeout(this.hoverTimeout),this.hoverTimeout=-1;let{active:t}=this;if(t.length&&!this.locked.has(t)){let{tooltip:n}=this;n&&n.dom.contains(e.relatedTarget)?this.watchTooltipLeave(n.dom):this.view.dispatch({effects:this.setHover.of([])})}}watchTooltipLeave(e){let t=n=>{e.removeEventListener("mouseleave",t);let{active:s}=this;s.length&&!this.locked.has(s)&&!this.view.dom.contains(n.relatedTarget)&&this.view.dispatch({effects:this.setHover.of([])})};e.addEventListener("mouseleave",t)}destroy(){clearTimeout(this.hoverTimeout),clearTimeout(this.restartTimeout),this.view.dom.removeEventListener("mouseleave",this.mouseleave),this.view.dom.removeEventListener("mousemove",this.mousemove)}}const Hi=4;function c0(i,e){let{left:t,right:n,top:s,bottom:o}=i.getBoundingClientRect(),r;if(r=i.querySelector(".cm-tooltip-arrow")){let l=r.getBoundingClientRect();s=Math.min(l.top,s),o=Math.max(l.bottom,o)}return e.clientX>=t-Hi&&e.clientX<=n+Hi&&e.clientY>=s-Hi&&e.clientY<=o+Hi}function u0(i,e,t,n,s,o){let r=i.scrollDOM.getBoundingClientRect(),l=i.documentTop+i.documentPadding.top+i.contentHeight;if(r.left>n||r.right<n||r.top>s||Math.min(r.bottom,l)<s)return!1;let a=i.posAtCoords({x:n,y:s},!1);return a>=e&&a<=t}function f0(i,e={}){let t=N.define(),n=new WeakMap,s=te.define({create(){return[]},update(r,l){let a=n.get(r);if(r.length&&(e.hideOnChange&&(l.docChanged||l.selection)?r=[]:a&&a(l)?r=[]:e.hideOn&&(r=r.filter(h=>!e.hideOn(l,h)))),l.docChanged&&r.length){let h=[];for(let c of r){let u=l.changes.mapPos(c.pos,-1,we.TrackDel);if(u!=null){let f=Object.assign(Object.create(null),c);f.pos=u,f.end!=null&&(f.end=l.changes.mapPos(f.end)),h.push(f)}}r=h}for(let h of l.effects)h.is(t)&&(r=h.value,a=void 0),(h.is(p0)&&!h.value||h.value==s)&&(r=[]);return r.length&&a&&n.set(r,a),r},provide:r=>As.from(r)});const o=ee.define(r=>new h0(r,i,s,n,t,e.hoverTime||300));return{active:s,extension:[s,o,Ru.of(o),a0]}}function d0(i,e,t,n={}){var s;let o=i.state.facet(Ru).map(r=>i.plugin(r)).filter(r=>!!r);if(n.tooltip&&n.tooltip.active){let r=o.find(l=>l.field==n.tooltip.active);r&&(o=[r])}for(let r of o)r.activateHover(i,e,t,(s=n.until)!==null&&s!==void 0?s:()=>!1)}function Iu(i,e){let t=i.plugin(kl);if(!t)return null;let n=t.manager.tooltips.indexOf(e);return n<0?null:t.manager.tooltipViews[n]}const p0=N.define(),Xa=T.define({combine(i){let e,t;for(let n of i)e=e||n.topContainer,t=t||n.bottomContainer;return{topContainer:e,bottomContainer:t}}});function eo(i,e){let t=i.plugin(Nu),n=t?t.specs.indexOf(e):-1;return n>-1?t.panels[n]:null}const Nu=ee.fromClass(class{constructor(i){this.input=i.state.facet(hi),this.specs=this.input.filter(t=>t),this.panels=this.specs.map(t=>t(i));let e=i.state.facet(Xa);this.top=new Vi(i,!0,e.topContainer),this.bottom=new Vi(i,!1,e.bottomContainer),this.top.sync(this.panels.filter(t=>t.top)),this.bottom.sync(this.panels.filter(t=>!t.top));for(let t of this.panels)t.dom.classList.add("cm-panel"),t.mount&&t.mount()}update(i){let e=i.state.facet(Xa);this.top.container!=e.topContainer&&(this.top.sync([]),this.top=new Vi(i.view,!0,e.topContainer)),this.bottom.container!=e.bottomContainer&&(this.bottom.sync([]),this.bottom=new Vi(i.view,!1,e.bottomContainer)),this.top.syncClasses(),this.bottom.syncClasses();let t=i.state.facet(hi);if(t!=this.input){let n=t.filter(a=>a),s=[],o=[],r=[],l=[];for(let a of n){let h=this.specs.indexOf(a),c;h<0?(c=a(i.view),l.push(c)):(c=this.panels[h],c.update&&c.update(i)),s.push(c),(c.top?o:r).push(c)}this.specs=n,this.panels=s,this.top.sync(o),this.bottom.sync(r);for(let a of l)a.dom.classList.add("cm-panel"),a.mount&&a.mount()}else for(let n of this.panels)n.update&&n.update(i)}destroy(){this.top.sync([]),this.bottom.sync([])}},{provide:i=>A.scrollMargins.of(e=>{let t=e.plugin(i);return t&&{top:t.top.scrollMargin(),bottom:t.bottom.scrollMargin()}})});class Vi{constructor(e,t,n){this.view=e,this.top=t,this.container=n,this.dom=void 0,this.classes="",this.panels=[],this.syncClasses()}sync(e){for(let t of this.panels)t.destroy&&e.indexOf(t)<0&&t.destroy();this.panels=e,this.syncDOM()}syncDOM(){if(this.panels.length==0){this.dom&&(this.dom.remove(),this.dom=void 0);return}if(!this.dom){this.dom=document.createElement("div"),this.dom.className=this.top?"cm-panels cm-panels-top":"cm-panels cm-panels-bottom";let t=this.container||this.view.dom;t.insertBefore(this.dom,this.top?t.firstChild:null)}let e=this.dom.firstChild;for(let t of this.panels)if(t.dom.parentNode==this.dom){for(;e!=t.dom;)e=Qa(e);e=e.nextSibling}else this.dom.insertBefore(t.dom,e);for(;e;)e=Qa(e)}scrollMargin(){return!this.dom||this.container?0:Math.max(0,this.top?this.dom.getBoundingClientRect().bottom-Math.max(0,this.view.scrollDOM.getBoundingClientRect().top):Math.min(innerHeight,this.view.scrollDOM.getBoundingClientRect().bottom)-this.dom.getBoundingClientRect().top)}syncClasses(){if(!(!this.container||this.classes==this.view.themeClasses)){for(let e of this.classes.split(" "))e&&this.container.classList.remove(e);for(let e of(this.classes=this.view.themeClasses).split(" "))e&&this.container.classList.add(e)}}}function Qa(i){let e=i.nextSibling;return i.remove(),e}const hi=T.define({enables:Nu});function m0(i,e){let t,n=new Promise(r=>t=r),s=r=>b0(r,e,t);i.state.field(as,!1)?i.dispatch({effects:Pu.of(s)}):i.dispatch({effects:N.appendConfig.of(as.init(()=>[s]))});let o=Wu.of(s);return{close:o,result:n.then(r=>((i.win.queueMicrotask||(a=>i.win.setTimeout(a,10)))(()=>{i.state.field(as).indexOf(s)>-1&&i.dispatch({effects:o})}),r))}}function g0(i,e){let t=i.state.field(as,!1)||[];for(let n of t){let s=eo(i,n);if(s&&s.dom.classList.contains(e))return s}return null}const as=te.define({create(){return[]},update(i,e){for(let t of e.effects)t.is(Pu)?i=[t.value].concat(i):t.is(Wu)&&(i=i.filter(n=>n!=t.value));return i},provide:i=>hi.computeN([i],e=>e.field(i))}),Pu=N.define(),Wu=N.define();function b0(i,e,t){let n=e.content?e.content(i,()=>l(null)):null;if(!n){if(n=K("form"),e.input){let a=K("input",e.input);/^(text|password|number|email|tel|url)$/.test(a.type)&&a.classList.add("cm-textfield"),a.name||(a.name="input"),n.appendChild(K("label",(e.label||"")+": ",a))}else n.appendChild(document.createTextNode(e.label||""));n.appendChild(document.createTextNode(" ")),n.appendChild(K("button",{class:"cm-button",type:"submit"},e.submitLabel||"OK"))}let s=n.nodeName=="FORM"?[n]:n.querySelectorAll("form");for(let a=0;a<s.length;a++){let h=s[a];h.addEventListener("keydown",c=>{c.keyCode==27?(c.preventDefault(),l(null)):c.keyCode==13&&(c.preventDefault(),l(h))}),h.addEventListener("submit",c=>{c.preventDefault(),l(h)})}let o=K("div",n,K("button",{onclick:()=>l(null),"aria-label":i.state.phrase("close"),class:"cm-dialog-close",type:"button"},["×"]));e.class&&(o.className=e.class),o.classList.add("cm-dialog");let r=typeof e.focus=="string"?n.querySelector(e.focus):e.focus?n.querySelector("input")||n.querySelector("button"):null;function l(a){o.contains(o.ownerDocument.activeElement)&&i.focus(),t(a)}return{dom:o,top:e.top,mount:()=>{r&&("select"in r?r.select():"focus"in r&&r.focus())},destroy:()=>t(null)}}class bt extends Tt{compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}eq(e){return!1}destroy(e){}}bt.prototype.elementClass="";bt.prototype.toDOM=void 0;bt.prototype.mapMode=we.TrackBefore;bt.prototype.startSide=bt.prototype.endSide=-1;bt.prototype.point=!0;const hs=T.define(),y0=T.define(),w0={class:"",renderEmptyElements:!1,elementStyle:"",markers:()=>P.empty,lineMarker:()=>null,widgetMarker:()=>null,lineMarkerChange:null,initialSpacer:null,updateSpacer:null,domEventHandlers:{},side:"before"},ti=T.define();function v0(i){return[Fu(),ti.of({...w0,...i})]}const Za=T.define({combine:i=>i.some(e=>e)});function Fu(i){return[x0]}const x0=ee.fromClass(class{constructor(i){this.view=i,this.domAfter=null,this.prevViewport=i.viewport,this.dom=document.createElement("div"),this.dom.className="cm-gutters cm-gutters-before",this.dom.setAttribute("aria-hidden","true"),this.dom.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.gutters=i.state.facet(ti).map(e=>new th(i,e)),this.fixed=!i.state.facet(Za);for(let e of this.gutters)e.config.side=="after"?this.getDOMAfter().appendChild(e.dom):this.dom.appendChild(e.dom);this.fixed&&(this.dom.style.position="sticky"),this.syncGutters(!1),i.scrollDOM.insertBefore(this.dom,i.contentDOM)}getDOMAfter(){return this.domAfter||(this.domAfter=document.createElement("div"),this.domAfter.className="cm-gutters cm-gutters-after",this.domAfter.setAttribute("aria-hidden","true"),this.domAfter.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.domAfter.style.position=this.fixed?"sticky":"",this.view.scrollDOM.appendChild(this.domAfter)),this.domAfter}update(i){if(this.updateGutters(i)){let e=this.prevViewport,t=i.view.viewport,n=Math.min(e.to,t.to)-Math.max(e.from,t.from);this.syncGutters(n<(t.to-t.from)*.8)}if(i.geometryChanged){let e=this.view.contentHeight/this.view.scaleY+"px";this.dom.style.minHeight=e,this.domAfter&&(this.domAfter.style.minHeight=e)}this.view.state.facet(Za)!=!this.fixed&&(this.fixed=!this.fixed,this.dom.style.position=this.fixed?"sticky":"",this.domAfter&&(this.domAfter.style.position=this.fixed?"sticky":"")),this.prevViewport=i.view.viewport}syncGutters(i){let e=this.dom.nextSibling;i&&(this.dom.remove(),this.domAfter&&this.domAfter.remove());let t=P.iter(this.view.state.facet(hs),this.view.viewport.from),n=[],s=this.gutters.map(o=>new k0(o,this.view.viewport,-this.view.documentPadding.top));for(let o of this.view.viewportLineBlocks)if(n.length&&(n=[]),Array.isArray(o.type)){let r=!0;for(let l of o.type)if(l.type==ue.Text&&r){Ir(t,n,l.from);for(let a of s)a.line(this.view,l,n);r=!1}else if(l.widget)for(let a of s)a.widget(this.view,l)}else if(o.type==ue.Text){Ir(t,n,o.from);for(let r of s)r.line(this.view,o,n)}else if(o.widget)for(let r of s)r.widget(this.view,o);for(let o of s)o.finish();i&&(this.view.scrollDOM.insertBefore(this.dom,e),this.domAfter&&this.view.scrollDOM.appendChild(this.domAfter))}updateGutters(i){let e=i.startState.facet(ti),t=i.state.facet(ti),n=i.docChanged||i.heightChanged||i.viewportChanged||!P.eq(i.startState.facet(hs),i.state.facet(hs),i.view.viewport.from,i.view.viewport.to);if(e==t)for(let s of this.gutters)s.update(i)&&(n=!0);else{n=!0;let s=[];for(let o of t){let r=e.indexOf(o);r<0?s.push(new th(this.view,o)):(this.gutters[r].update(i),s.push(this.gutters[r]))}for(let o of this.gutters)o.dom.remove(),s.indexOf(o)<0&&o.destroy();for(let o of s)o.config.side=="after"?this.getDOMAfter().appendChild(o.dom):this.dom.appendChild(o.dom);this.gutters=s}return n}destroy(){for(let i of this.gutters)i.destroy();this.dom.remove(),this.domAfter&&this.domAfter.remove()}},{provide:i=>A.scrollMargins.of(e=>{let t=e.plugin(i);if(!t||t.gutters.length==0||!t.fixed)return null;let n=t.dom.offsetWidth*e.scaleX,s=t.domAfter?t.domAfter.offsetWidth*e.scaleX:0;return e.textDirection==j.LTR?{left:n,right:s}:{right:n,left:s}})});function eh(i){return Array.isArray(i)?i:[i]}function Ir(i,e,t){for(;i.value&&i.from<=t;)i.from==t&&e.push(i.value),i.next()}class k0{constructor(e,t,n){this.gutter=e,this.height=n,this.i=0,this.cursor=P.iter(e.markers,t.from)}addElement(e,t,n){let{gutter:s}=this,o=(t.top-this.height)/e.scaleY,r=t.height/e.scaleY;if(this.i==s.elements.length){let l=new Hu(e,r,o,n);s.elements.push(l),s.dom.appendChild(l.dom)}else s.elements[this.i].update(e,r,o,n);this.height=t.bottom,this.i++}line(e,t,n){let s=[];Ir(this.cursor,s,t.from),n.length&&(s=s.concat(n));let o=this.gutter.config.lineMarker(e,t,s);o&&s.unshift(o);let r=this.gutter;s.length==0&&!r.config.renderEmptyElements||this.addElement(e,t,s)}widget(e,t){let n=this.gutter.config.widgetMarker(e,t.widget,t),s=n?[n]:null;for(let o of e.state.facet(y0)){let r=o(e,t.widget,t);r&&(s||(s=[])).push(r)}s&&this.addElement(e,t,s)}finish(){let e=this.gutter;for(;e.elements.length>this.i;){let t=e.elements.pop();e.dom.removeChild(t.dom),t.destroy()}}}class th{constructor(e,t){this.view=e,this.config=t,this.elements=[],this.spacer=null,this.dom=document.createElement("div"),this.dom.className="cm-gutter"+(this.config.class?" "+this.config.class:"");for(let n in t.domEventHandlers)this.dom.addEventListener(n,s=>{let o=s.target,r;if(o!=this.dom&&this.dom.contains(o)){for(;o.parentNode!=this.dom;)o=o.parentNode;let a=o.getBoundingClientRect();r=(a.top+a.bottom)/2}else r=s.clientY;let l=e.lineBlockAtHeight(r-e.documentTop);t.domEventHandlers[n](e,l,s)&&s.preventDefault()});this.markers=eh(t.markers(e)),t.initialSpacer&&(this.spacer=new Hu(e,0,0,[t.initialSpacer(e)]),this.dom.appendChild(this.spacer.dom),this.spacer.dom.style.cssText+="visibility: hidden; pointer-events: none")}update(e){let t=this.markers;if(this.markers=eh(this.config.markers(e.view)),this.spacer&&this.config.updateSpacer){let s=this.config.updateSpacer(this.spacer.markers[0],e);s!=this.spacer.markers[0]&&this.spacer.update(e.view,0,0,[s])}let n=e.view.viewport;return!P.eq(this.markers,t,n.from,n.to)||(this.config.lineMarkerChange?this.config.lineMarkerChange(e):!1)}destroy(){for(let e of this.elements)e.destroy()}}class Hu{constructor(e,t,n,s){this.height=-1,this.above=0,this.markers=[],this.dom=document.createElement("div"),this.dom.className="cm-gutterElement",this.update(e,t,n,s)}update(e,t,n,s){this.height!=t&&(this.height=t,this.dom.style.height=t+"px"),this.above!=n&&(this.dom.style.marginTop=(this.above=n)?n+"px":""),_0(this.markers,s)||this.setMarkers(e,s)}setMarkers(e,t){let n="cm-gutterElement",s=this.dom.firstChild;for(let o=0,r=0;;){let l=r,a=o<t.length?t[o++]:null,h=!1;if(a){let c=a.elementClass;c&&(n+=" "+c);for(let u=r;u<this.markers.length;u++)if(this.markers[u].compare(a)){l=u,h=!0;break}}else l=this.markers.length;for(;r<l;){let c=this.markers[r++];if(c.toDOM){c.destroy(s);let u=s.nextSibling;s.remove(),s=u}}if(!a)break;a.toDOM&&(h?s=s.nextSibling:this.dom.insertBefore(a.toDOM(e),s)),h&&r++}this.dom.className=n,this.markers=t}destroy(){this.setMarkers(null,[])}}function _0(i,e){if(i.length!=e.length)return!1;for(let t=0;t<i.length;t++)if(!i[t].compare(e[t]))return!1;return!0}const S0=T.define(),C0=T.define(),dn=T.define({combine(i){return ft(i,{formatNumber:String,domEventHandlers:{}},{domEventHandlers(e,t){let n=Object.assign({},e);for(let s in t){let o=n[s],r=t[s];n[s]=o?(l,a,h)=>o(l,a,h)||r(l,a,h):r}return n}})}});class Eo extends bt{constructor(e){super(),this.number=e}eq(e){return this.number==e.number}toDOM(){return document.createTextNode(this.number)}}function To(i,e){return i.state.facet(dn).formatNumber(e,i.state)}const A0=ti.compute([dn],i=>({class:"cm-lineNumbers",renderEmptyElements:!1,markers(e){return e.state.facet(S0)},lineMarker(e,t,n){return n.some(s=>s.toDOM)?null:new Eo(To(e,e.state.doc.lineAt(t.from).number))},widgetMarker:(e,t,n)=>{for(let s of e.state.facet(C0)){let o=s(e,t,n);if(o)return o}return null},lineMarkerChange:e=>e.startState.facet(dn)!=e.state.facet(dn),initialSpacer(e){return new Eo(To(e,nh(e.state.doc.lines)))},updateSpacer(e,t){let n=To(t.view,nh(t.view.state.doc.lines));return n==e.number?e:new Eo(n)},domEventHandlers:i.facet(dn).domEventHandlers,side:"before"}));function M0(i={}){return[dn.of(i),Fu(),A0]}function nh(i){let e=9;for(;e<i;)e=e*10+9;return e}const E0=new class extends bt{constructor(){super(...arguments),this.elementClass="cm-activeLineGutter"}},T0=hs.compute(["selection"],i=>{let e=[],t=-1;for(let n of i.selection.ranges){let s=i.doc.lineAt(n.head).from;s>t&&(t=s,e.push(E0.range(s)))}return P.of(e)});function L0(){return T0}const O0=1024;let D0=0;class Lo{constructor(e,t){this.from=e,this.to=t}}class H{constructor(e={}){this.id=D0++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw new Error("This node type doesn't define a deserialize function")}),this.combine=e.combine||null}add(e){if(this.perNode)throw new RangeError("Can't add per-node props to node types");return typeof e!="function"&&(e=Fe.match(e)),t=>{let n=e(t);return n===void 0?null:[this,n]}}}H.closedBy=new H({deserialize:i=>i.split(" ")});H.openedBy=new H({deserialize:i=>i.split(" ")});H.group=new H({deserialize:i=>i.split(" ")});H.isolate=new H({deserialize:i=>{if(i&&i!="rtl"&&i!="ltr"&&i!="auto")throw new RangeError("Invalid value for isolate: "+i);return i||"auto"}});H.contextHash=new H({perNode:!0});H.lookAhead=new H({perNode:!0});H.mounted=new H({perNode:!0});class ni{constructor(e,t,n,s=!1){this.tree=e,this.overlay=t,this.parser=n,this.bracketed=s}static get(e){return e&&e.props&&e.props[H.mounted.id]}}const B0=Object.create(null);class Fe{constructor(e,t,n,s=0){this.name=e,this.props=t,this.id=n,this.flags=s}static define(e){let t=e.props&&e.props.length?Object.create(null):B0,n=(e.top?1:0)|(e.skipped?2:0)|(e.error?4:0)|(e.name==null?8:0),s=new Fe(e.name||"",t,e.id,n);if(e.props){for(let o of e.props)if(Array.isArray(o)||(o=o(s)),o){if(o[0].perNode)throw new RangeError("Can't store a per-node prop on a node type");t[o[0].id]=o[1]}}return s}prop(e){return this.props[e.id]}get isTop(){return(this.flags&1)>0}get isSkipped(){return(this.flags&2)>0}get isError(){return(this.flags&4)>0}get isAnonymous(){return(this.flags&8)>0}is(e){if(typeof e=="string"){if(this.name==e)return!0;let t=this.prop(H.group);return t?t.indexOf(e)>-1:!1}return this.id==e}static match(e){let t=Object.create(null);for(let n in e)for(let s of n.split(" "))t[s]=e[n];return n=>{for(let s=n.prop(H.group),o=-1;o<(s?s.length:0);o++){let r=t[o<0?n.name:s[o]];if(r)return r}}}}Fe.none=new Fe("",Object.create(null),0,8);const qi=new WeakMap,ih=new WeakMap;var Z;(function(i){i[i.ExcludeBuffers=1]="ExcludeBuffers",i[i.IncludeAnonymous=2]="IncludeAnonymous",i[i.IgnoreMounts=4]="IgnoreMounts",i[i.IgnoreOverlays=8]="IgnoreOverlays",i[i.EnterBracketed=16]="EnterBracketed"})(Z||(Z={}));class ce{constructor(e,t,n,s,o){if(this.type=e,this.children=t,this.positions=n,this.length=s,this.props=null,o&&o.length){this.props=Object.create(null);for(let[r,l]of o)this.props[typeof r=="number"?r:r.id]=l}}toString(){let e=ni.get(this);if(e&&!e.overlay)return e.tree.toString();let t="";for(let n of this.children){let s=n.toString();s&&(t&&(t+=","),t+=s)}return this.type.name?(/\W/.test(this.type.name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(t.length?"("+t+")":""):t}cursor(e=0){return new Pr(this.topNode,e)}cursorAt(e,t=0,n=0){let s=qi.get(this)||this.topNode,o=new Pr(s);return o.moveTo(e,t),qi.set(this,o._tree),o}get topNode(){return new We(this,0,0,null)}resolve(e,t=0){let n=ci(qi.get(this)||this.topNode,e,t,!1);return qi.set(this,n),n}resolveInner(e,t=0){let n=ci(ih.get(this)||this.topNode,e,t,!0);return ih.set(this,n),n}resolveStack(e,t=0){return N0(this,e,t)}iterate(e){let{enter:t,leave:n,from:s=0,to:o=this.length}=e,r=e.mode||0,l=(r&Z.IncludeAnonymous)>0;for(let a=this.cursor(r|Z.IncludeAnonymous);;){let h=!1;if(a.from<=o&&a.to>=s&&(!l&&a.type.isAnonymous||t(a)!==!1)){if(a.firstChild())continue;h=!0}for(;h&&n&&(l||!a.type.isAnonymous)&&n(a),!a.nextSibling();){if(!a.parent())return;h=!0}}}prop(e){return e.perNode?this.props?this.props[e.id]:void 0:this.type.prop(e)}get propValues(){let e=[];if(this.props)for(let t in this.props)e.push([+t,this.props[t]]);return e}balance(e={}){return this.children.length<=8?this:Al(Fe.none,this.children,this.positions,0,this.children.length,0,this.length,(t,n,s)=>new ce(this.type,t,n,s,this.propValues),e.makeTree||((t,n,s)=>new ce(Fe.none,t,n,s)))}static build(e){return P0(e)}}ce.empty=new ce(Fe.none,[],[],0);class Sl{constructor(e,t){this.buffer=e,this.index=t}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new Sl(this.buffer,this.index)}}class Bt{constructor(e,t,n){this.buffer=e,this.length=t,this.set=n}get type(){return Fe.none}toString(){let e=[];for(let t=0;t<this.buffer.length;)e.push(this.childString(t)),t=this.buffer[t+3];return e.join(",")}childString(e){let t=this.buffer[e],n=this.buffer[e+3],s=this.set.types[t],o=s.name;if(/\W/.test(o)&&!s.isError&&(o=JSON.stringify(o)),e+=4,n==e)return o;let r=[];for(;e<n;)r.push(this.childString(e)),e=this.buffer[e+3];return o+"("+r.join(",")+")"}findChild(e,t,n,s,o){let{buffer:r}=this,l=-1;for(let a=e;a!=t&&!(Vu(o,s,r[a+1],r[a+2])&&(l=a,n>0));a=r[a+3]);return l}slice(e,t,n){let s=this.buffer,o=new Uint16Array(t-e),r=0;for(let l=e,a=0;l<t;){o[a++]=s[l++],o[a++]=s[l++]-n;let h=o[a++]=s[l++]-n;o[a++]=s[l++]-e,r=Math.max(r,h)}return new Bt(o,r,this.set)}}function Vu(i,e,t,n){switch(i){case-2:return t<e;case-1:return n>=e&&t<e;case 0:return t<e&&n>e;case 1:return t<=e&&n>e;case 2:return n>e;case 4:return!0}}function ci(i,e,t,n){for(var s;i.from==i.to||(t<1?i.from>=e:i.from>e)||(t>-1?i.to<=e:i.to<e);){let r=!n&&i instanceof We&&i.index<0?null:i.parent;if(!r)return i;i=r}let o=n?0:Z.IgnoreOverlays;if(n)for(let r=i,l=r.parent;l;r=l,l=r.parent)r instanceof We&&r.index<0&&((s=l.enter(e,t,o))===null||s===void 0?void 0:s.from)!=r.from&&(i=l);for(;;){let r=i.enter(e,t,o);if(!r)return i;i=r}}class qu{cursor(e=0){return new Pr(this,e)}getChild(e,t=null,n=null){let s=sh(this,e,t,n);return s.length?s[0]:null}getChildren(e,t=null,n=null){return sh(this,e,t,n)}resolve(e,t=0){return ci(this,e,t,!1)}resolveInner(e,t=0){return ci(this,e,t,!0)}matchContext(e){return Nr(this.parent,e)}enterUnfinishedNodesBefore(e){let t=this.childBefore(e),n=this;for(;t;){let s=t.lastChild;if(!s||s.to!=t.to)break;s.type.isError&&s.from==s.to?(n=t,t=s.prevSibling):t=s}return n}get node(){return this}get next(){return this.parent}}class We extends qu{constructor(e,t,n,s){super(),this._tree=e,this.from=t,this.index=n,this._parent=s}get type(){return this._tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(e,t,n,s,o=0){for(let r=this;;){for(let{children:l,positions:a}=r._tree,h=t>0?l.length:-1;e!=h;e+=t){let c=l[e],u=a[e]+r.from,f;if(!(!(o&Z.EnterBracketed&&c instanceof ce&&(f=ni.get(c))&&!f.overlay&&f.bracketed&&n>=u&&n<=u+c.length)&&!Vu(s,n,u,u+c.length))){if(c instanceof Bt){if(o&Z.ExcludeBuffers)continue;let d=c.findChild(0,c.buffer.length,t,n-u,s);if(d>-1)return new Mt(new R0(r,c,e,u),null,d)}else if(o&Z.IncludeAnonymous||!c.type.isAnonymous||Cl(c)){let d;if(!(o&Z.IgnoreMounts)&&(d=ni.get(c))&&!d.overlay)return new We(d.tree,u,e,r);let p=new We(c,u,e,r);return o&Z.IncludeAnonymous||!p.type.isAnonymous?p:p.nextChild(t<0?c.children.length-1:0,t,n,s,o)}}}if(o&Z.IncludeAnonymous||!r.type.isAnonymous||(r.index>=0?e=r.index+t:e=t<0?-1:r._parent._tree.children.length,r=r._parent,!r))return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.children.length-1,-1,0,4)}childAfter(e){return this.nextChild(0,1,e,2)}childBefore(e){return this.nextChild(this._tree.children.length-1,-1,e,-2)}prop(e){return this._tree.prop(e)}enter(e,t,n=0){let s;if(!(n&Z.IgnoreOverlays)&&(s=ni.get(this._tree))&&s.overlay){let o=e-this.from,r=n&Z.EnterBracketed&&s.bracketed;for(let{from:l,to:a}of s.overlay)if((t>0||r?l<=o:l<o)&&(t<0||r?a>=o:a>o))return new We(s.tree,s.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,e,t,n)}nextSignificantParent(){let e=this;for(;e.type.isAnonymous&&e._parent;)e=e._parent;return e}get parent(){return this._parent?this._parent.nextSignificantParent():null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){return this._tree}toString(){return this._tree.toString()}}function sh(i,e,t,n){let s=i.cursor(),o=[];if(!s.firstChild())return o;if(t!=null){for(let r=!1;!r;)if(r=s.type.is(t),!s.nextSibling())return o}for(;;){if(n!=null&&s.type.is(n))return o;if(s.type.is(e)&&o.push(s.node),!s.nextSibling())return n==null?o:[]}}function Nr(i,e,t=e.length-1){for(let n=i;t>=0;n=n.parent){if(!n)return!1;if(!n.type.isAnonymous){if(e[t]&&e[t]!=n.name)return!1;t--}}return!0}class R0{constructor(e,t,n,s){this.parent=e,this.buffer=t,this.index=n,this.start=s}}class Mt extends qu{get name(){return this.type.name}get from(){return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.buffer[this.index+2]}constructor(e,t,n){super(),this.context=e,this._parent=t,this.index=n,this.type=e.buffer.set.types[e.buffer.buffer[n]]}child(e,t,n){let{buffer:s}=this.context,o=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.context.start,n);return o<0?null:new Mt(this.context,this,o)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.child(-1,0,4)}childAfter(e){return this.child(1,e,2)}childBefore(e){return this.child(-1,e,-2)}prop(e){return this.type.prop(e)}enter(e,t,n=0){if(n&Z.ExcludeBuffers)return null;let{buffer:s}=this.context,o=s.findChild(this.index+4,s.buffer[this.index+3],t>0?1:-1,e-this.context.start,t);return o<0?null:new Mt(this.context,this,o)}get parent(){return this._parent||this.context.parent.nextSignificantParent()}externalSibling(e){return this._parent?null:this.context.parent.nextChild(this.context.index+e,e,0,4)}get nextSibling(){let{buffer:e}=this.context,t=e.buffer[this.index+3];return t<(this._parent?e.buffer[this._parent.index+3]:e.buffer.length)?new Mt(this.context,this._parent,t):this.externalSibling(1)}get prevSibling(){let{buffer:e}=this.context,t=this._parent?this._parent.index+4:0;return this.index==t?this.externalSibling(-1):new Mt(this.context,this._parent,e.findChild(t,this.index,-1,0,4))}get tree(){return null}toTree(){let e=[],t=[],{buffer:n}=this.context,s=this.index+4,o=n.buffer[this.index+3];if(o>s){let r=n.buffer[this.index+1];e.push(n.slice(s,o,r)),t.push(0)}return new ce(this.type,e,t,this.to-this.from)}toString(){return this.context.buffer.childString(this.index)}}function $u(i){if(!i.length)return null;let e=0,t=i[0];for(let o=1;o<i.length;o++){let r=i[o];(r.from>t.from||r.to<t.to)&&(t=r,e=o)}let n=t instanceof We&&t.index<0?null:t.parent,s=i.slice();return n?s[e]=n:s.splice(e,1),new I0(s,t)}class I0{constructor(e,t){this.heads=e,this.node=t}get next(){return $u(this.heads)}}function N0(i,e,t){let n=i.resolveInner(e,t),s=null;for(let o=n instanceof We?n:n.context.parent;o;o=o.parent)if(o.index<0){let r=o.parent;(s||(s=[n])).push(r.resolve(e,t)),o=r}else{let r=ni.get(o.tree);if(r&&r.overlay&&r.overlay[0].from<=e&&r.overlay[r.overlay.length-1].to>=e){let l=new We(r.tree,r.overlay[0].from+o.from,-1,o);(s||(s=[n])).push(ci(l,e,t,!1))}}return s?$u(s):n}class Pr{get name(){return this.type.name}constructor(e,t=0){if(this.buffer=null,this.stack=[],this.index=0,this.bufferNode=null,this.mode=t&~Z.EnterBracketed,e instanceof We)this.yieldNode(e);else{this._tree=e.context.parent,this.buffer=e.context;for(let n=e._parent;n;n=n._parent)this.stack.unshift(n.index);this.bufferNode=e,this.yieldBuf(e.index)}}yieldNode(e){return e?(this._tree=e,this.type=e.type,this.from=e.from,this.to=e.to,!0):!1}yieldBuf(e,t){this.index=e;let{start:n,buffer:s}=this.buffer;return this.type=t||s.set.types[s.buffer[e]],this.from=n+s.buffer[e+1],this.to=n+s.buffer[e+2],!0}yield(e){return e?e instanceof We?(this.buffer=null,this.yieldNode(e)):(this.buffer=e.context,this.yieldBuf(e.index,e.type)):!1}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(e,t,n){if(!this.buffer)return this.yield(this._tree.nextChild(e<0?this._tree._tree.children.length-1:0,e,t,n,this.mode));let{buffer:s}=this.buffer,o=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.buffer.start,n);return o<0?!1:(this.stack.push(this.index),this.yieldBuf(o))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(e){return this.enterChild(1,e,2)}childBefore(e){return this.enterChild(-1,e,-2)}enter(e,t,n=this.mode){return this.buffer?n&Z.ExcludeBuffers?!1:this.enterChild(1,e,t):this.yield(this._tree.enter(e,t,n))}parent(){if(!this.buffer)return this.yieldNode(this.mode&Z.IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let e=this.mode&Z.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(e)}sibling(e){if(!this.buffer)return this._tree._parent?this.yield(this._tree.index<0?null:this._tree._parent.nextChild(this._tree.index+e,e,0,4,this.mode)):!1;let{buffer:t}=this.buffer,n=this.stack.length-1;if(e<0){let s=n<0?0:this.stack[n]+4;if(this.index!=s)return this.yieldBuf(t.findChild(s,this.index,-1,0,4))}else{let s=t.buffer[this.index+3];if(s<(n<0?t.buffer.length:t.buffer[this.stack[n]+3]))return this.yieldBuf(s)}return n<0?this.yield(this.buffer.parent.nextChild(this.buffer.index+e,e,0,4,this.mode)):!1}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(e){let t,n,{buffer:s}=this;if(s){if(e>0){if(this.index<s.buffer.buffer.length)return!1}else for(let o=0;o<this.index;o++)if(s.buffer.buffer[o+3]<this.index)return!1;({index:t,parent:n}=s)}else({index:t,_parent:n}=this._tree);for(;n;{index:t,_parent:n}=n)if(t>-1)for(let o=t+e,r=e<0?-1:n._tree.children.length;o!=r;o+=e){let l=n._tree.children[o];if(this.mode&Z.IncludeAnonymous||l instanceof Bt||!l.type.isAnonymous||Cl(l))return!1}return!0}move(e,t){if(t&&this.enterChild(e,0,4))return!0;for(;;){if(this.sibling(e))return!0;if(this.atLastNode(e)||!this.parent())return!1}}next(e=!0){return this.move(1,e)}prev(e=!0){return this.move(-1,e)}moveTo(e,t=0){for(;(this.from==this.to||(t<1?this.from>=e:this.from>e)||(t>-1?this.to<=e:this.to<e))&&this.parent(););for(;this.enterChild(1,e,t););return this}get node(){if(!this.buffer)return this._tree;let e=this.bufferNode,t=null,n=0;if(e&&e.context==this.buffer)e:for(let s=this.index,o=this.stack.length;o>=0;){for(let r=e;r;r=r._parent)if(r.index==s){if(s==this.index)return r;t=r,n=o+1;break e}s=this.stack[--o]}for(let s=n;s<this.stack.length;s++)t=new Mt(this.buffer,t,this.stack[s]);return this.bufferNode=new Mt(this.buffer,t,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(e,t){for(let n=0;;){let s=!1;if(this.type.isAnonymous||e(this)!==!1){if(this.firstChild()){n++;continue}this.type.isAnonymous||(s=!0)}for(;;){if(s&&t&&t(this),s=this.type.isAnonymous,!n)return;if(this.nextSibling())break;this.parent(),n--,s=!0}}}matchContext(e){if(!this.buffer)return Nr(this.node.parent,e);let{buffer:t}=this.buffer,{types:n}=t.set;for(let s=e.length-1,o=this.stack.length-1;s>=0;o--){if(o<0)return Nr(this._tree,e,s);let r=n[t.buffer[this.stack[o]]];if(!r.isAnonymous){if(e[s]&&e[s]!=r.name)return!1;s--}}return!0}}function Cl(i){return i.children.some(e=>e instanceof Bt||!e.type.isAnonymous||Cl(e))}function P0(i){var e;let{buffer:t,nodeSet:n,maxBufferLength:s=O0,reused:o=[],minRepeatType:r=n.types.length}=i,l=Array.isArray(t)?new Sl(t,t.length):t,a=n.types,h=0,c=0;function u(y,_,S,B,R,W){let{id:I,start:O,end:$,size:F}=l,Y=c,be=h;if(F<0)if(l.next(),F==-1){let dt=o[I];S.push(dt),B.push(O-y);return}else if(F==-3){h=I;return}else if(F==-4){c=I;return}else throw new RangeError(`Unrecognized record size: ${F}`);let Ee=a[I],Ge,le,De=O-y;if($-O<=s&&(le=g(l.pos-_,R))){let dt=new Uint16Array(le.size-le.skip),Be=l.pos-le.size,Ye=dt.length;for(;l.pos>Be;)Ye=b(le.start,dt,Ye);Ge=new Bt(dt,$-le.start,n),De=le.start-y}else{let dt=l.pos-F;l.next();let Be=[],Ye=[],Wt=I>=r?I:-1,on=0,Mi=$,po=Y;for(;l.pos>dt;)Wt>=0&&l.id==Wt&&l.size>=0?(l.end<=Mi-s&&(p(Be,Ye,O,on,l.end,Mi,Wt,po,be),on=Be.length,Mi=l.end,po=c),l.next()):W>2500?f(O,dt,Be,Ye):u(O,dt,Be,Ye,Wt,W+1);if(Wt>=0&&on>0&&on<Be.length&&p(Be,Ye,O,on,O,Mi,Wt,po,be),Be.reverse(),Ye.reverse(),Wt>-1&&on>0){let ta=d(Ee,be);Ge=Al(Ee,Be,Ye,0,Be.length,0,$-O,ta,ta)}else Ge=m(Ee,Be,Ye,$-O,Y-$,be)}S.push(Ge),B.push(De)}function f(y,_,S,B){let R=[],W=0,I=-1;for(;l.pos>_;){let{id:O,start:$,end:F,size:Y}=l;if(Y>4)l.next();else{if(I>-1&&$<I)break;I<0&&(I=F-s),R.push(O,$,F),W++,l.next()}}if(W){let O=new Uint16Array(W*4),$=R[R.length-2];for(let F=R.length-3,Y=0;F>=0;F-=3)O[Y++]=R[F],O[Y++]=R[F+1]-$,O[Y++]=R[F+2]-$,O[Y++]=Y;S.push(new Bt(O,R[2]-$,n)),B.push($-y)}}function d(y,_){return(S,B,R)=>{let W=0,I=S.length-1,O,$;if(I>=0&&(O=S[I])instanceof ce){if(!I&&O.type==y&&O.length==R)return O;($=O.prop(H.lookAhead))&&(W=B[I]+O.length+$-R)}return m(y,S,B,R,W,_)}}function p(y,_,S,B,R,W,I,O,$){let F=[],Y=[];for(;y.length>B;)F.push(y.pop()),Y.push(_.pop()+S-R);y.push(m(n.types[I],F,Y,W-R,O-W,$)),_.push(R-S)}function m(y,_,S,B,R,W,I){if(W){let O=[H.contextHash,W];I=I?[O].concat(I):[O]}if(R>25){let O=[H.lookAhead,R];I=I?[O].concat(I):[O]}return new ce(y,_,S,B,I)}function g(y,_){let S=l.fork(),B=0,R=0,W=0,I=S.end-s,O={size:0,start:0,skip:0};e:for(let $=S.pos-y;S.pos>$;){let F=S.size;if(S.id==_&&F>=0){O.size=B,O.start=R,O.skip=W,W+=4,B+=4,S.next();continue}let Y=S.pos-F;if(F<0||Y<$||S.start<I)break;let be=S.id>=r?4:0,Ee=S.start;for(S.next();S.pos>Y;){if(S.size<0)if(S.size==-3||S.size==-4)be+=4;else break e;else S.id>=r&&(be+=4);S.next()}R=Ee,B+=F,W+=be}return(_<0||B==y)&&(O.size=B,O.start=R,O.skip=W),O.size>4?O:void 0}function b(y,_,S){let{id:B,start:R,end:W,size:I}=l;if(l.next(),I>=0&&B<r){let O=S;if(I>4){let $=l.pos-(I-4);for(;l.pos>$;)S=b(y,_,S)}_[--S]=O,_[--S]=W-y,_[--S]=R-y,_[--S]=B}else I==-3?h=B:I==-4&&(c=B);return S}let k=[],w=[];for(;l.pos>0;)u(i.start||0,i.bufferStart||0,k,w,-1,0);let x=(e=i.length)!==null&&e!==void 0?e:k.length?w[0]+k[0].length:0;return new ce(a[i.topID],k.reverse(),w.reverse(),x)}const oh=new WeakMap;function cs(i,e){if(!i.isAnonymous||e instanceof Bt||e.type!=i)return 1;let t=oh.get(e);if(t==null){t=1;for(let n of e.children){if(n.type!=i||!(n instanceof ce)){t=1;break}t+=cs(i,n)}oh.set(e,t)}return t}function Al(i,e,t,n,s,o,r,l,a){let h=0;for(let p=n;p<s;p++)h+=cs(i,e[p]);let c=Math.ceil(h*1.5/8),u=[],f=[];function d(p,m,g,b,k){for(let w=g;w<b;){let x=w,y=m[w],_=cs(i,p[w]);for(w++;w<b;w++){let S=cs(i,p[w]);if(_+S>=c)break;_+=S}if(w==x+1){if(_>c){let S=p[x];d(S.children,S.positions,0,S.children.length,m[x]+k);continue}u.push(p[x])}else{let S=m[w-1]+p[w-1].length-y;u.push(Al(i,p,m,x,w,y,S,null,a))}f.push(y+k-o)}}return d(e,t,n,s,0),(l||a)(u,f,r)}class Yt{constructor(e,t,n,s,o=!1,r=!1){this.from=e,this.to=t,this.tree=n,this.offset=s,this.open=(o?1:0)|(r?2:0)}get openStart(){return(this.open&1)>0}get openEnd(){return(this.open&2)>0}static addTree(e,t=[],n=!1){let s=[new Yt(0,e.length,e,0,!1,n)];for(let o of t)o.to>e.length&&s.push(o);return s}static applyChanges(e,t,n=128){if(!t.length)return e;let s=[],o=1,r=e.length?e[0]:null;for(let l=0,a=0,h=0;;l++){let c=l<t.length?t[l]:null,u=c?c.fromA:1e9;if(u-a>=n)for(;r&&r.from<u;){let f=r;if(a>=f.from||u<=f.to||h){let d=Math.max(f.from,a)-h,p=Math.min(f.to,u)-h;f=d>=p?null:new Yt(d,p,f.tree,f.offset+h,l>0,!!c)}if(f&&s.push(f),r.to>u)break;r=o<e.length?e[o++]:null}if(!c)break;a=c.toA,h=c.toA-c.toB}return s}}class W0{startParse(e,t,n){return typeof e=="string"&&(e=new F0(e)),n=n?n.length?n.map(s=>new Lo(s.from,s.to)):[new Lo(0,0)]:[new Lo(0,e.length)],this.createParse(e,t||[],n)}parse(e,t,n){let s=this.startParse(e,t,n);for(;;){let o=s.advance();if(o)return o}}}class F0{constructor(e){this.string=e}get length(){return this.string.length}chunk(e){return this.string.slice(e)}get lineChunks(){return!1}read(e,t){return this.string.slice(e,t)}}new H({perNode:!0});let H0=0;class Re{constructor(e,t,n,s){this.name=e,this.set=t,this.base=n,this.modified=s,this.id=H0++}toString(){let{name:e}=this;for(let t of this.modified)t.name&&(e=`${t.name}(${e})`);return e}static define(e,t){let n=typeof e=="string"?e:"?";if(e instanceof Re&&(t=e),t!=null&&t.base)throw new Error("Can not derive from a modified tag");let s=new Re(n,[],null,[]);if(s.set.push(s),t)for(let o of t.set)s.set.push(o);return s}static defineModifier(e){let t=new Ms(e);return n=>n.modified.indexOf(t)>-1?n:Ms.get(n.base||n,n.modified.concat(t).sort((s,o)=>s.id-o.id))}}let V0=0;class Ms{constructor(e){this.name=e,this.instances=[],this.id=V0++}static get(e,t){if(!t.length)return e;let n=t[0].instances.find(l=>l.base==e&&q0(t,l.modified));if(n)return n;let s=[],o=new Re(e.name,s,e,t);for(let l of t)l.instances.push(o);let r=$0(t);for(let l of e.set)if(!l.modified.length)for(let a of r)s.push(Ms.get(l,a));return o}}function q0(i,e){return i.length==e.length&&i.every((t,n)=>t==e[n])}function $0(i){let e=[[]];for(let t=0;t<i.length;t++)for(let n=0,s=e.length;n<s;n++)e.push(e[n].concat(i[t]));return e.sort((t,n)=>n.length-t.length)}function z0(i){let e=Object.create(null);for(let t in i){let n=i[t];Array.isArray(n)||(n=[n]);for(let s of t.split(" "))if(s){let o=[],r=2,l=s;for(let u=0;;){if(l=="..."&&u>0&&u+3==s.length){r=1;break}let f=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(l);if(!f)throw new RangeError("Invalid path: "+s);if(o.push(f[0]=="*"?"":f[0][0]=='"'?JSON.parse(f[0]):f[0]),u+=f[0].length,u==s.length)break;let d=s[u++];if(u==s.length&&d=="!"){r=0;break}if(d!="/")throw new RangeError("Invalid path: "+s);l=s.slice(u)}let a=o.length-1,h=o[a];if(!h)throw new RangeError("Invalid path: "+s);let c=new ui(n,r,a>0?o.slice(0,a):null);e[h]=c.sort(e[h])}}return zu.add(e)}const zu=new H({combine(i,e){let t,n,s;for(;i||e;){if(!i||e&&i.depth<=e.depth?(s=e,e=e.next):(s=i,i=i.next),t&&t.mode==s.mode&&!s.context&&!t.context)continue;let o=new ui(s.tags,s.mode,s.context);t?t.next=o:n=o,t=o}return n}});class ui{constructor(e,t,n,s){this.tags=e,this.mode=t,this.context=n,this.next=s}get opaque(){return this.mode==0}get inherit(){return this.mode==1}sort(e){return!e||e.depth<this.depth?(this.next=e,this):(e.next=this.sort(e.next),e)}get depth(){return this.context?this.context.length:0}}ui.empty=new ui([],2,null);function Ku(i,e){let t=Object.create(null);for(let o of i)if(!Array.isArray(o.tag))t[o.tag.id]=o.class;else for(let r of o.tag)t[r.id]=o.class;let{scope:n,all:s=null}=e||{};return{style:o=>{let r=s;for(let l of o)for(let a of l.set){let h=t[a.id];if(h){r=r?r+" "+h:h;break}}return r},scope:n}}function K0(i,e){let t=null;for(let n of i){let s=n.style(e);s&&(t=t?t+" "+s:s)}return t}function j0(i,e,t,n=0,s=i.length){let o=new U0(n,Array.isArray(e)?e:[e],t);o.highlightRange(i.cursor(),n,s,"",o.highlighters),o.flush(s)}class U0{constructor(e,t,n){this.at=e,this.highlighters=t,this.span=n,this.class=""}startSpan(e,t){t!=this.class&&(this.flush(e),e>this.at&&(this.at=e),this.class=t)}flush(e){e>this.at&&this.class&&this.span(this.at,e,this.class)}highlightRange(e,t,n,s,o){let{type:r,from:l,to:a}=e;if(l>=n||a<=t)return;r.isTop&&(o=this.highlighters.filter(d=>!d.scope||d.scope(r)));let h=s,c=G0(e)||ui.empty,u=K0(o,c.tags);if(u&&(h&&(h+=" "),h+=u,c.mode==1&&(s+=(s?" ":"")+u)),this.startSpan(Math.max(t,l),h),c.opaque)return;let f=e.tree&&e.tree.prop(H.mounted);if(f&&f.overlay){let d=e.node.enter(f.overlay[0].from+l,1),p=this.highlighters.filter(g=>!g.scope||g.scope(f.tree.type)),m=e.firstChild();for(let g=0,b=l;;g++){let k=g<f.overlay.length?f.overlay[g]:null,w=k?k.from+l:a,x=Math.max(t,b),y=Math.min(n,w);if(x<y&&m)for(;e.from<y&&(this.highlightRange(e,x,y,s,o),this.startSpan(Math.min(y,e.to),h),!(e.to>=w||!e.nextSibling())););if(!k||w>n)break;b=k.to+l,b>t&&(this.highlightRange(d.cursor(),Math.max(t,k.from+l),Math.min(n,b),"",p),this.startSpan(Math.min(n,b),h))}m&&e.parent()}else if(e.firstChild()){f&&(s="");do if(!(e.to<=t)){if(e.from>=n)break;this.highlightRange(e,t,n,s,o),this.startSpan(Math.min(n,e.to),h)}while(e.nextSibling());e.parent()}}}function G0(i){let e=i.type.prop(zu);for(;e&&e.context&&!i.matchContext(e.context);)e=e.next;return e||null}const C=Re.define,$i=C(),xt=C(),rh=C(xt),lh=C(xt),kt=C(),zi=C(kt),Oo=C(kt),Ze=C(),Ft=C(Ze),Xe=C(),Qe=C(),Wr=C(),Vn=C(Wr),Ki=C(),E={comment:$i,lineComment:C($i),blockComment:C($i),docComment:C($i),name:xt,variableName:C(xt),typeName:rh,tagName:C(rh),propertyName:lh,attributeName:C(lh),className:C(xt),labelName:C(xt),namespace:C(xt),macroName:C(xt),literal:kt,string:zi,docString:C(zi),character:C(zi),attributeValue:C(zi),number:Oo,integer:C(Oo),float:C(Oo),bool:C(kt),regexp:C(kt),escape:C(kt),color:C(kt),url:C(kt),keyword:Xe,self:C(Xe),null:C(Xe),atom:C(Xe),unit:C(Xe),modifier:C(Xe),operatorKeyword:C(Xe),controlKeyword:C(Xe),definitionKeyword:C(Xe),moduleKeyword:C(Xe),operator:Qe,derefOperator:C(Qe),arithmeticOperator:C(Qe),logicOperator:C(Qe),bitwiseOperator:C(Qe),compareOperator:C(Qe),updateOperator:C(Qe),definitionOperator:C(Qe),typeOperator:C(Qe),controlOperator:C(Qe),punctuation:Wr,separator:C(Wr),bracket:Vn,angleBracket:C(Vn),squareBracket:C(Vn),paren:C(Vn),brace:C(Vn),content:Ze,heading:Ft,heading1:C(Ft),heading2:C(Ft),heading3:C(Ft),heading4:C(Ft),heading5:C(Ft),heading6:C(Ft),contentSeparator:C(Ze),list:C(Ze),quote:C(Ze),emphasis:C(Ze),strong:C(Ze),link:C(Ze),monospace:C(Ze),strikethrough:C(Ze),inserted:C(),deleted:C(),changed:C(),invalid:C(),meta:Ki,documentMeta:C(Ki),annotation:C(Ki),processingInstruction:C(Ki),definition:Re.defineModifier("definition"),constant:Re.defineModifier("constant"),function:Re.defineModifier("function"),standard:Re.defineModifier("standard"),local:Re.defineModifier("local"),special:Re.defineModifier("special")};for(let i in E){let e=E[i];e instanceof Re&&(e.name=i)}Ku([{tag:E.link,class:"tok-link"},{tag:E.heading,class:"tok-heading"},{tag:E.emphasis,class:"tok-emphasis"},{tag:E.strong,class:"tok-strong"},{tag:E.keyword,class:"tok-keyword"},{tag:E.atom,class:"tok-atom"},{tag:E.bool,class:"tok-bool"},{tag:E.url,class:"tok-url"},{tag:E.labelName,class:"tok-labelName"},{tag:E.inserted,class:"tok-inserted"},{tag:E.deleted,class:"tok-deleted"},{tag:E.literal,class:"tok-literal"},{tag:E.string,class:"tok-string"},{tag:E.number,class:"tok-number"},{tag:[E.regexp,E.escape,E.special(E.string)],class:"tok-string2"},{tag:E.variableName,class:"tok-variableName"},{tag:E.local(E.variableName),class:"tok-variableName tok-local"},{tag:E.definition(E.variableName),class:"tok-variableName tok-definition"},{tag:E.special(E.variableName),class:"tok-variableName2"},{tag:E.definition(E.propertyName),class:"tok-propertyName tok-definition"},{tag:E.typeName,class:"tok-typeName"},{tag:E.namespace,class:"tok-namespace"},{tag:E.className,class:"tok-className"},{tag:E.macroName,class:"tok-macroName"},{tag:E.propertyName,class:"tok-propertyName"},{tag:E.operator,class:"tok-operator"},{tag:E.comment,class:"tok-comment"},{tag:E.meta,class:"tok-meta"},{tag:E.invalid,class:"tok-invalid"},{tag:E.punctuation,class:"tok-punctuation"}]);var Do;const Gn=new H,Y0=new H;class rt{constructor(e,t,n=[],s=""){this.data=e,this.name=s,V.prototype.hasOwnProperty("tree")||Object.defineProperty(V.prototype,"tree",{get(){return me(this)}}),this.parser=t,this.extension=[Rt.of(this),V.languageData.of((o,r,l)=>{let a=ah(o,r,l),h=a.type.prop(Gn);if(!h)return[];let c=o.facet(h),u=a.type.prop(Y0);if(u){let f=a.resolve(r-a.from,l);for(let d of u)if(d.test(f,o)){let p=o.facet(d.facet);return d.type=="replace"?p:p.concat(c)}}return c})].concat(n)}isActiveAt(e,t,n=-1){return ah(e,t,n).type.prop(Gn)==this.data}findRegions(e){let t=e.facet(Rt);if((t==null?void 0:t.data)==this.data)return[{from:0,to:e.doc.length}];if(!t||!t.allowsNesting)return[];let n=[],s=(o,r)=>{if(o.prop(Gn)==this.data){n.push({from:r,to:r+o.length});return}let l=o.prop(H.mounted);if(l){if(l.tree.prop(Gn)==this.data){if(l.overlay)for(let a of l.overlay)n.push({from:a.from+r,to:a.to+r});else n.push({from:r,to:r+o.length});return}else if(l.overlay){let a=n.length;if(s(l.tree,l.overlay[0].from+r),n.length>a)return}}for(let a=0;a<o.children.length;a++){let h=o.children[a];h instanceof ce&&s(h,o.positions[a]+r)}};return s(me(e),0),n}get allowsNesting(){return!0}}rt.setState=N.define();function ah(i,e,t){let n=i.facet(Rt),s=me(i).topNode;if(!n||n.allowsNesting)for(let o=s;o;o=o.enter(e,t,Z.ExcludeBuffers|Z.EnterBracketed))o.type.isTop&&(s=o);return s}function me(i){let e=i.field(rt.state,!1);return e?e.tree:ce.empty}class J0{constructor(e){this.doc=e,this.cursorPos=0,this.string="",this.cursor=e.iter()}get length(){return this.doc.length}syncTo(e){return this.string=this.cursor.next(e-this.cursorPos).value,this.cursorPos=e+this.string.length,this.cursorPos-this.string.length}chunk(e){return this.syncTo(e),this.string}get lineChunks(){return!0}read(e,t){let n=this.cursorPos-this.string.length;return e<n||t>=this.cursorPos?this.doc.sliceString(e,t):this.string.slice(e-n,t-n)}}let qn=null;class Es{constructor(e,t,n=[],s,o,r,l,a){this.parser=e,this.state=t,this.fragments=n,this.tree=s,this.treeLen=o,this.viewport=r,this.skipped=l,this.scheduleOn=a,this.parse=null,this.tempSkipped=[]}static create(e,t,n){return new Es(e,t,[],ce.empty,0,n,[],null)}startParse(){return this.parser.startParse(new J0(this.state.doc),this.fragments)}work(e,t){return t!=null&&t>=this.state.doc.length&&(t=void 0),this.tree!=ce.empty&&this.isDone(t??this.state.doc.length)?(this.takeTree(),!0):this.withContext(()=>{var n;if(typeof e=="number"){let s=Date.now()+e;e=()=>Date.now()>s}for(this.parse||(this.parse=this.startParse()),t!=null&&(this.parse.stoppedAt==null||this.parse.stoppedAt>t)&&t<this.state.doc.length&&this.parse.stopAt(t);;){let s=this.parse.advance();if(s)if(this.fragments=this.withoutTempSkipped(Yt.addTree(s,this.fragments,this.parse.stoppedAt!=null)),this.treeLen=(n=this.parse.stoppedAt)!==null&&n!==void 0?n:this.state.doc.length,this.tree=s,this.parse=null,this.treeLen<(t??this.state.doc.length))this.parse=this.startParse();else return!0;if(e())return!1}})}takeTree(){let e,t;this.parse&&(e=this.parse.parsedPos)>=this.treeLen&&((this.parse.stoppedAt==null||this.parse.stoppedAt>e)&&this.parse.stopAt(e),this.withContext(()=>{for(;!(t=this.parse.advance()););}),this.treeLen=e,this.tree=t,this.fragments=this.withoutTempSkipped(Yt.addTree(this.tree,this.fragments,!0)),this.parse=null)}withContext(e){let t=qn;qn=this;try{return e()}finally{qn=t}}withoutTempSkipped(e){for(let t;t=this.tempSkipped.pop();)e=hh(e,t.from,t.to);return e}changes(e,t){let{fragments:n,tree:s,treeLen:o,viewport:r,skipped:l}=this;if(this.takeTree(),!e.empty){let a=[];if(e.iterChangedRanges((h,c,u,f)=>a.push({fromA:h,toA:c,fromB:u,toB:f})),n=Yt.applyChanges(n,a),s=ce.empty,o=0,r={from:e.mapPos(r.from,-1),to:e.mapPos(r.to,1)},this.skipped.length){l=[];for(let h of this.skipped){let c=e.mapPos(h.from,1),u=e.mapPos(h.to,-1);c<u&&l.push({from:c,to:u})}}}return new Es(this.parser,t,n,s,o,r,l,this.scheduleOn)}updateViewport(e){if(this.viewport.from==e.from&&this.viewport.to==e.to)return!1;this.viewport=e;let t=this.skipped.length;for(let n=0;n<this.skipped.length;n++){let{from:s,to:o}=this.skipped[n];s<e.to&&o>e.from&&(this.fragments=hh(this.fragments,s,o),this.skipped.splice(n--,1))}return this.skipped.length>=t?!1:(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(e,t){this.skipped.push({from:e,to:t})}static getSkippingParser(e){return new class extends W0{createParse(t,n,s){let o=s[0].from,r=s[s.length-1].to;return{parsedPos:o,advance(){let a=qn;if(a){for(let h of s)a.tempSkipped.push(h);e&&(a.scheduleOn=a.scheduleOn?Promise.all([a.scheduleOn,e]):e)}return this.parsedPos=r,new ce(Fe.none,[],[],r-o)},stoppedAt:null,stopAt(){}}}}}isDone(e){e=Math.min(e,this.state.doc.length);let t=this.fragments;return this.treeLen>=e&&t.length&&t[0].from==0&&t[0].to>=e}static get(){return qn}}function hh(i,e,t){return Yt.applyChanges(i,[{fromA:e,toA:t,fromB:e,toB:t}])}class Bn{constructor(e){this.context=e,this.tree=e.tree}apply(e){if(!e.docChanged&&this.tree==this.context.tree)return this;let t=this.context.changes(e.changes,e.state),n=this.context.treeLen==e.startState.doc.length?void 0:Math.max(e.changes.mapPos(this.context.treeLen),t.viewport.to);return t.work(20,n)||t.takeTree(),new Bn(t)}static init(e){let t=Math.min(3e3,e.doc.length),n=Es.create(e.facet(Rt).parser,e,{from:0,to:t});return n.work(20,t)||n.takeTree(),new Bn(n)}}rt.state=te.define({create:Bn.init,update(i,e){for(let t of e.effects)if(t.is(rt.setState))return t.value;return e.startState.facet(Rt)!=e.state.facet(Rt)?Bn.init(e.state):i.apply(e)}});let ju=i=>{let e=setTimeout(()=>i(),500);return()=>clearTimeout(e)};typeof requestIdleCallback<"u"&&(ju=i=>{let e=-1,t=setTimeout(()=>{e=requestIdleCallback(i,{timeout:400})},100);return()=>e<0?clearTimeout(t):cancelIdleCallback(e)});const Bo=typeof navigator<"u"&&(!((Do=navigator.scheduling)===null||Do===void 0)&&Do.isInputPending)?()=>navigator.scheduling.isInputPending():null,X0=ee.fromClass(class{constructor(e){this.view=e,this.working=null,this.workScheduled=0,this.chunkEnd=-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(e){let t=this.view.state.field(rt.state).context;(t.updateViewport(e.view.viewport)||this.view.viewport.to>t.treeLen)&&this.scheduleWork(),(e.docChanged||e.selectionSet)&&(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(t)}scheduleWork(){if(this.working)return;let{state:e}=this.view,t=e.field(rt.state);(t.tree!=t.context.tree||!t.context.isDone(e.doc.length))&&(this.working=ju(this.work))}work(e){this.working=null;let t=Date.now();if(this.chunkEnd<t&&(this.chunkEnd<0||this.view.hasFocus)&&(this.chunkEnd=t+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:n,viewport:{to:s}}=this.view,o=n.field(rt.state);if(o.tree==o.context.tree&&o.context.isDone(s+1e5))return;let r=Date.now()+Math.min(this.chunkBudget,100,e&&!Bo?Math.max(25,e.timeRemaining()-5):1e9),l=o.context.treeLen<s&&n.doc.length>s+1e3,a=o.context.work(()=>Bo&&Bo()||Date.now()>r,s+(l?0:1e5));this.chunkBudget-=Date.now()-t,(a||this.chunkBudget<=0)&&(o.context.takeTree(),this.view.dispatch({effects:rt.setState.of(new Bn(o.context))})),this.chunkBudget>0&&!(a&&!l)&&this.scheduleWork(),this.checkAsyncSchedule(o.context)}checkAsyncSchedule(e){e.scheduleOn&&(this.workScheduled++,e.scheduleOn.then(()=>this.scheduleWork()).catch(t=>Ce(this.view.state,t)).then(()=>this.workScheduled--),e.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),Rt=T.define({combine(i){return i.length?i[0]:null},enables:i=>[rt.state,X0,A.contentAttributes.compute([i],e=>{let t=e.facet(i);return t&&t.name?{"data-language":t.name}:{}})]}),Q0=T.define(),to=T.define({combine:i=>{if(!i.length)return"  ";let e=i[0];if(!e||/\S/.test(e)||Array.from(e).some(t=>t!=e[0]))throw new Error("Invalid indent unit: "+JSON.stringify(i[0]));return e}});function Ts(i){let e=i.facet(to);return e.charCodeAt(0)==9?i.tabSize*e.length:e.length}function fi(i,e){let t="",n=i.tabSize,s=i.facet(to)[0];if(s=="	"){for(;e>=n;)t+="	",e-=n;s=" "}for(let o=0;o<e;o++)t+=s;return t}function Ml(i,e){i instanceof V&&(i=new no(i));for(let n of i.state.facet(Q0)){let s=n(i,e);if(s!==void 0)return s}let t=me(i.state);return t.length>=e?eb(i,t,e):null}class no{constructor(e,t={}){this.state=e,this.options=t,this.unit=Ts(e)}lineAt(e,t=1){let n=this.state.doc.lineAt(e),{simulateBreak:s,simulateDoubleBreak:o}=this.options;return s!=null&&s>=n.from&&s<=n.to?o&&s==e?{text:"",from:e}:(t<0?s<e:s<=e)?{text:n.text.slice(s-n.from),from:s}:{text:n.text.slice(0,s-n.from),from:n.from}:n}textAfterPos(e,t=1){if(this.options.simulateDoubleBreak&&e==this.options.simulateBreak)return"";let{text:n,from:s}=this.lineAt(e,t);return n.slice(e-s,Math.min(n.length,e+100-s))}column(e,t=1){let{text:n,from:s}=this.lineAt(e,t),o=this.countColumn(n,e-s),r=this.options.overrideIndentation?this.options.overrideIndentation(s):-1;return r>-1&&(o+=r-this.countColumn(n,n.search(/\S|$/))),o}countColumn(e,t=e.length){return In(e,this.state.tabSize,t)}lineIndent(e,t=1){let{text:n,from:s}=this.lineAt(e,t),o=this.options.overrideIndentation;if(o){let r=o(s);if(r>-1)return r}return this.countColumn(n,n.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||null}}const Z0=new H;function eb(i,e,t){let n=e.resolveStack(t),s=e.resolveInner(t,-1).resolve(t,0).enterUnfinishedNodesBefore(t);if(s!=n.node){let o=[];for(let r=s;r&&!(r.from<n.node.from||r.to>n.node.to||r.from==n.node.from&&r.type==n.node.type);r=r.parent)o.push(r);for(let r=o.length-1;r>=0;r--)n={node:o[r],next:n}}return Uu(n,i,t)}function Uu(i,e,t){for(let n=i;n;n=n.next){let s=nb(n.node);if(s)return s(El.create(e,t,n))}return 0}function tb(i){return i.pos==i.options.simulateBreak&&i.options.simulateDoubleBreak}function nb(i){let e=i.type.prop(Z0);if(e)return e;let t=i.firstChild,n;if(t&&(n=t.type.prop(H.closedBy))){let s=i.lastChild,o=s&&n.indexOf(s.name)>-1;return r=>rb(r,!0,1,void 0,o&&!tb(r)?s.from:void 0)}return i.parent==null?ib:null}function ib(){return 0}class El extends no{constructor(e,t,n){super(e.state,e.options),this.base=e,this.pos=t,this.context=n}get node(){return this.context.node}static create(e,t,n){return new El(e,t,n)}get textAfter(){return this.textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(e){let t=this.state.doc.lineAt(e.from);for(;;){let n=e.resolve(t.from);for(;n.parent&&n.parent.from==n.from;)n=n.parent;if(sb(n,e))break;t=this.state.doc.lineAt(n.from)}return this.lineIndent(t.from)}continue(){return Uu(this.context.next,this.base,this.pos)}}function sb(i,e){for(let t=e;t;t=t.parent)if(i==t)return!0;return!1}function ob(i){let e=i.node,t=e.childAfter(e.from),n=e.lastChild;if(!t)return null;let s=i.options.simulateBreak,o=i.state.doc.lineAt(t.from),r=s==null||s<=o.from?o.to:Math.min(o.to,s);for(let l=t.to;;){let a=e.childAfter(l);if(!a||a==n)return null;if(!a.type.isSkipped){if(a.from>=r)return null;let h=/^ */.exec(o.text.slice(t.to-o.from))[0].length;return{from:t.from,to:t.to+h}}l=a.to}}function rb(i,e,t,n,s){let o=i.textAfter,r=o.match(/^\s*/)[0].length,l=n&&o.slice(r,r+n.length)==n||s==i.pos+r,a=ob(i);return a?l?i.column(a.from):i.column(a.to):i.baseIndent+(l?0:i.unit*t)}const lb=200;function ab(){return V.transactionFilter.of(i=>{if(!i.docChanged||!i.isUserEvent("input.type")&&!i.isUserEvent("input.complete"))return i;let e=i.startState.languageDataAt("indentOnInput",i.startState.selection.main.head);if(!e.length)return i;let t=i.newDoc,{head:n}=i.newSelection.main,s=t.lineAt(n);if(n>s.from+lb)return i;let o=t.sliceString(s.from,n);if(!e.some(h=>h.test(o)))return i;let{state:r}=i,l=-1,a=[];for(let{head:h}of r.selection.ranges){let c=r.doc.lineAt(h);if(c.from==l)continue;l=c.from;let u=Ml(r,c.from);if(u==null)continue;let f=/^\s*/.exec(c.text)[0],d=fi(r,u);f!=d&&a.push({from:c.from,to:c.from+f.length,insert:d})}return a.length?[i,{changes:a,sequential:!0}]:i})}const hb=T.define(),cb=new H;function ub(i,e,t){let n=me(i);if(n.length<t)return null;let s=n.resolveStack(t,1),o=null;for(let r=s;r;r=r.next){let l=r.node;if(l.to<=t||l.from>t)continue;if(o&&l.from<e)break;let a=l.type.prop(cb);if(a&&(l.to<n.length-50||n.length==i.doc.length||!fb(l))){let h=a(l,i);h&&h.from<=t&&h.from>=e&&h.to>t&&(o=h)}}return o}function fb(i){let e=i.lastChild;return e&&e.to==i.to&&e.type.isError}function Ls(i,e,t){for(let n of i.facet(hb)){let s=n(i,e,t);if(s)return s}return ub(i,e,t)}function Gu(i,e){let t=e.mapPos(i.from,1),n=e.mapPos(i.to,-1);return t>=n?void 0:{from:t,to:n}}const io=N.define({map:Gu}),Si=N.define({map:Gu});function Yu(i){let e=[];for(let{head:t}of i.state.selection.ranges)e.some(n=>n.from<=t&&n.to>=t)||e.push(i.lineBlockAt(t));return e}const Zt=te.define({create(){return L.none},update(i,e){e.isUserEvent("delete")&&e.changes.iterChangedRanges((n,s)=>i=ch(i,n,s)),i=i.map(e.changes);let t=[];for(let n of e.effects)n.is(io)&&!db(i,n.value.from,n.value.to)?t.push(n.value):n.is(Si)&&(i=i.update({filter:(s,o)=>n.value.from!=s||n.value.to!=o,filterFrom:n.value.from,filterTo:n.value.to}));if(t.length){let{preparePlaceholder:n}=e.state.facet(Qu),s=t.map(o=>(n?L.replace({widget:new vb(n(e.state,o))}):uh).range(o.from,o.to));i=i.update({add:s})}return e.selection&&(i=ch(i,e.selection.main.head)),i},provide:i=>A.decorations.from(i),toJSON(i,e){let t=[];return i.between(0,e.doc.length,(n,s)=>{t.push(n,s)}),t},fromJSON(i){if(!Array.isArray(i)||i.length%2)throw new RangeError("Invalid JSON for fold state");let e=[];for(let t=0;t<i.length;){let n=i[t++],s=i[t++];if(typeof n!="number"||typeof s!="number")throw new RangeError("Invalid JSON for fold state");e.push(uh.range(n,s))}return L.set(e,!0)}});function ch(i,e,t=e){let n=!1;return i.between(e,t,(s,o)=>{s<t&&o>e&&(n=!0)}),n?i.update({filterFrom:e,filterTo:t,filter:(s,o)=>s>=t||o<=e}):i}function Os(i,e,t){var n;let s=null;return(n=i.field(Zt,!1))===null||n===void 0||n.between(e,t,(o,r)=>{(!s||s.from>o)&&(s={from:o,to:r})}),s}function db(i,e,t){let n=!1;return i.between(e,e,(s,o)=>{s==e&&o==t&&(n=!0)}),n}function Ju(i,e){return i.field(Zt,!1)?e:e.concat(N.appendConfig.of(Zu()))}const pb=i=>{for(let e of Yu(i)){let t=Ls(i.state,e.from,e.to);if(t)return i.dispatch({effects:Ju(i.state,[io.of(t),Xu(i,t)])}),!0}return!1},mb=i=>{if(!i.state.field(Zt,!1))return!1;let e=[];for(let t of Yu(i)){let n=Os(i.state,t.from,t.to);n&&e.push(Si.of(n),Xu(i,n,!1))}return e.length&&i.dispatch({effects:e}),e.length>0};function Xu(i,e,t=!0){let n=i.state.doc.lineAt(e.from).number,s=i.state.doc.lineAt(e.to).number;return A.announce.of(`${i.state.phrase(t?"Folded lines":"Unfolded lines")} ${n} ${i.state.phrase("to")} ${s}.`)}const gb=i=>{let{state:e}=i,t=[];for(let n=0;n<e.doc.length;){let s=i.lineBlockAt(n),o=Ls(e,s.from,s.to);o&&t.push(io.of(o)),n=(o?i.lineBlockAt(o.to):s).to+1}return t.length&&i.dispatch({effects:Ju(i.state,t)}),!!t.length},bb=i=>{let e=i.state.field(Zt,!1);if(!e||!e.size)return!1;let t=[];return e.between(0,i.state.doc.length,(n,s)=>{t.push(Si.of({from:n,to:s}))}),i.dispatch({effects:t}),!0},yb=[{key:"Ctrl-Shift-[",mac:"Cmd-Alt-[",run:pb},{key:"Ctrl-Shift-]",mac:"Cmd-Alt-]",run:mb},{key:"Ctrl-Alt-[",run:gb},{key:"Ctrl-Alt-]",run:bb}],wb={placeholderDOM:null,preparePlaceholder:null,placeholderText:"…"},Qu=T.define({combine(i){return ft(i,wb)}});function Zu(i){return[Zt,_b]}function ef(i,e){let{state:t}=i,n=t.facet(Qu),s=r=>{let l=i.lineBlockAt(i.posAtDOM(r.target)),a=Os(i.state,l.from,l.to);a&&i.dispatch({effects:Si.of(a)}),r.preventDefault()};if(n.placeholderDOM)return n.placeholderDOM(i,s,e);let o=document.createElement("span");return o.textContent=n.placeholderText,o.setAttribute("aria-label",t.phrase("folded code")),o.title=t.phrase("unfold"),o.className="cm-foldPlaceholder",o.onclick=s,o}const uh=L.replace({widget:new class extends vt{toDOM(i){return ef(i,null)}}});class vb extends vt{constructor(e){super(),this.value=e}eq(e){return this.value==e.value}toDOM(e){return ef(e,this.value)}}const xb={openText:"⌄",closedText:"›",markerDOM:null,domEventHandlers:{},foldingChanged:()=>!1};class Ro extends bt{constructor(e,t){super(),this.config=e,this.open=t}eq(e){return this.config==e.config&&this.open==e.open}toDOM(e){if(this.config.markerDOM)return this.config.markerDOM(this.open);let t=document.createElement("span");return t.textContent=this.open?this.config.openText:this.config.closedText,t.title=e.state.phrase(this.open?"Fold line":"Unfold line"),t}}function kb(i={}){let e={...xb,...i},t=new Ro(e,!0),n=new Ro(e,!1),s=ee.fromClass(class{constructor(r){this.from=r.viewport.from,this.markers=this.buildMarkers(r)}update(r){(r.docChanged||r.viewportChanged||r.startState.facet(Rt)!=r.state.facet(Rt)||r.startState.field(Zt,!1)!=r.state.field(Zt,!1)||me(r.startState)!=me(r.state)||e.foldingChanged(r))&&(this.markers=this.buildMarkers(r.view))}buildMarkers(r){let l=new ut;for(let a of r.viewportLineBlocks){let h=Os(r.state,a.from,a.to)?n:Ls(r.state,a.from,a.to)?t:null;h&&l.add(a.from,a.from,h)}return l.finish()}}),{domEventHandlers:o}=e;return[s,v0({class:"cm-foldGutter",markers(r){var l;return((l=r.plugin(s))===null||l===void 0?void 0:l.markers)||P.empty},initialSpacer(){return new Ro(e,!1)},domEventHandlers:{...o,click:(r,l,a)=>{if(o.click&&o.click(r,l,a))return!0;let h=Os(r.state,l.from,l.to);if(h)return r.dispatch({effects:Si.of(h)}),!0;let c=Ls(r.state,l.from,l.to);return c?(r.dispatch({effects:io.of(c)}),!0):!1}}}),Zu()]}const _b=A.baseTheme({".cm-foldPlaceholder":{backgroundColor:"#eee",border:"1px solid #ddd",color:"#888",borderRadius:".2em",margin:"0 1px",padding:"0 1px",cursor:"pointer"},".cm-foldGutter span":{padding:"0 1px",cursor:"pointer"}});class so{constructor(e,t){this.specs=e;let n;function s(l){let a=Lt.newName();return(n||(n=Object.create(null)))["."+a]=l,a}const o=typeof t.all=="string"?t.all:t.all?s(t.all):void 0,r=t.scope;this.scope=r instanceof rt?l=>l.prop(Gn)==r.data:r?l=>l==r:void 0,this.style=Ku(e.map(l=>({tag:l.tag,class:l.class||s(Object.assign({},l,{tag:null}))})),{all:o}).style,this.module=n?new Lt(n):null,this.themeType=t.themeType}static define(e,t){return new so(e,t||{})}}const Fr=T.define(),tf=T.define({combine(i){return i.length?[i[0]]:null}});function Io(i){let e=i.facet(Fr);return e.length?e:i.facet(tf)}function Sb(i,e){let t=[Ab],n;return i instanceof so&&(i.module&&t.push(A.styleModule.of(i.module)),n=i.themeType),e!=null&&e.fallback?t.push(tf.of(i)):n?t.push(Fr.computeN([A.darkTheme],s=>s.facet(A.darkTheme)==(n=="dark")?[i]:[])):t.push(Fr.of(i)),t}class Cb{constructor(e){this.markCache=Object.create(null),this.tree=me(e.state),this.decorations=this.buildDeco(e,Io(e.state)),this.decoratedTo=e.viewport.to}update(e){let t=me(e.state),n=Io(e.state),s=n!=Io(e.startState),{viewport:o}=e.view,r=e.changes.mapPos(this.decoratedTo,1);t.length<o.to&&!s&&t.type==this.tree.type&&r>=o.to?(this.decorations=this.decorations.map(e.changes),this.decoratedTo=r):(t!=this.tree||e.viewportChanged||s)&&(this.tree=t,this.decorations=this.buildDeco(e.view,n),this.decoratedTo=o.to)}buildDeco(e,t){if(!t||!this.tree.length)return L.none;let n=new ut;for(let{from:s,to:o}of e.visibleRanges)j0(this.tree,t,(r,l,a)=>{n.add(r,l,this.markCache[a]||(this.markCache[a]=L.mark({class:a})))},s,o);return n.finish()}}const Ab=yt.high(ee.fromClass(Cb,{decorations:i=>i.decorations})),Mb=so.define([{tag:E.meta,color:"#404740"},{tag:E.link,textDecoration:"underline"},{tag:E.heading,textDecoration:"underline",fontWeight:"bold"},{tag:E.emphasis,fontStyle:"italic"},{tag:E.strong,fontWeight:"bold"},{tag:E.strikethrough,textDecoration:"line-through"},{tag:E.keyword,color:"#708"},{tag:[E.atom,E.bool,E.url,E.contentSeparator,E.labelName],color:"#219"},{tag:[E.literal,E.inserted],color:"#164"},{tag:[E.string,E.deleted],color:"#a11"},{tag:[E.regexp,E.escape,E.special(E.string)],color:"#e40"},{tag:E.definition(E.variableName),color:"#00f"},{tag:E.local(E.variableName),color:"#30a"},{tag:[E.typeName,E.namespace],color:"#085"},{tag:E.className,color:"#167"},{tag:[E.special(E.variableName),E.macroName],color:"#256"},{tag:E.definition(E.propertyName),color:"#00c"},{tag:E.comment,color:"#940"},{tag:E.invalid,color:"#f00"}]),Eb=A.baseTheme({"&.cm-focused .cm-matchingBracket":{backgroundColor:"#328c8252"},"&.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bb555544"}}),nf=1e4,sf="()[]{}",of=T.define({combine(i){return ft(i,{afterCursor:!0,brackets:sf,maxScanDistance:nf,renderMatch:Ob})}}),Tb=L.mark({class:"cm-matchingBracket"}),Lb=L.mark({class:"cm-nonmatchingBracket"});function Ob(i){let e=[],t=i.matched?Tb:Lb;return e.push(t.range(i.start.from,i.start.to)),i.end&&e.push(t.range(i.end.from,i.end.to)),e}function fh(i){let e=[],t=i.facet(of);for(let n of i.selection.ranges){if(!n.empty)continue;let s=lt(i,n.head,-1,t)||n.head>0&&lt(i,n.head-1,1,t)||t.afterCursor&&(lt(i,n.head,1,t)||n.head<i.doc.length&&lt(i,n.head+1,-1,t));s&&(e=e.concat(t.renderMatch(s,i)))}return L.set(e,!0)}const Db=ee.fromClass(class{constructor(i){this.paused=!1,this.decorations=fh(i.state)}update(i){(i.docChanged||i.selectionSet||this.paused)&&(i.view.composing?(this.decorations=this.decorations.map(i.changes),this.paused=!0):(this.decorations=fh(i.state),this.paused=!1))}},{decorations:i=>i.decorations}),Bb=[Db,Eb];function Rb(i={}){return[of.of(i),Bb]}const Ib=new H;function Hr(i,e,t){let n=i.prop(e<0?H.openedBy:H.closedBy);if(n)return n;if(i.name.length==1){let s=t.indexOf(i.name);if(s>-1&&s%2==(e<0?1:0))return[t[s+e]]}return null}function Vr(i){let e=i.type.prop(Ib);return e?e(i.node):i}function lt(i,e,t,n={}){let s=n.maxScanDistance||nf,o=n.brackets||sf,r=me(i),l=r.resolveInner(e,t);for(let a=l;a;a=a.parent){let h=Hr(a.type,t,o);if(h&&a.from<a.to){let c=Vr(a);if(c&&(t>0?e>=c.from&&e<c.to:e>c.from&&e<=c.to))return Nb(i,e,t,a,c,h,o)}}return Pb(i,e,t,r,l.type,s,o)}function Nb(i,e,t,n,s,o,r){let l=n.parent,a={from:s.from,to:s.to},h=0,c=l==null?void 0:l.cursor();if(c&&(t<0?c.childBefore(n.from):c.childAfter(n.to)))do if(t<0?c.to<=n.from:c.from>=n.to){if(h==0&&o.indexOf(c.type.name)>-1&&c.from<c.to){let u=Vr(c);return{start:a,end:u?{from:u.from,to:u.to}:void 0,matched:!0}}else if(Hr(c.type,t,r))h++;else if(Hr(c.type,-t,r)){if(h==0){let u=Vr(c);return{start:a,end:u&&u.from<u.to?{from:u.from,to:u.to}:void 0,matched:!1}}h--}}while(t<0?c.prevSibling():c.nextSibling());return{start:a,matched:!1}}function Pb(i,e,t,n,s,o,r){if(t<0?!e:e==i.doc.length)return null;let l=t<0?i.sliceDoc(e-1,e):i.sliceDoc(e,e+1),a=r.indexOf(l);if(a<0||a%2==0!=t>0)return null;let h={from:t<0?e-1:e,to:t>0?e+1:e},c=i.doc.iterRange(e,t>0?i.doc.length:0),u=0;for(let f=0;!c.next().done&&f<=o;){let d=c.value;t<0&&(f+=d.length);let p=e+f*t;for(let m=t>0?0:d.length-1,g=t>0?d.length:-1;m!=g;m+=t){let b=r.indexOf(d[m]);if(!(b<0||n.resolveInner(p+m,1).type!=s))if(b%2==0==t>0)u++;else{if(u==1)return{start:h,end:{from:p+m,to:p+m+1},matched:b>>1==a>>1};u--}}t>0&&(f+=d.length)}return c.done?{start:h,matched:!1}:null}const Wb=Object.create(null),dh=[Fe.none],ph=[],mh=Object.create(null),Fb=Object.create(null);for(let[i,e]of[["variable","variableName"],["variable-2","variableName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attributeName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header","heading"],["property","propertyName"]])Fb[i]=Hb(Wb,e);function No(i,e){ph.indexOf(i)>-1||(ph.push(i),console.warn(e))}function Hb(i,e){let t=[];for(let l of e.split(" ")){let a=[];for(let h of l.split(".")){let c=i[h]||E[h];c?typeof c=="function"?a.length?a=a.map(c):No(h,`Modifier ${h} used at start of tag`):a.length?No(h,`Tag ${h} used as modifier`):a=Array.isArray(c)?c:[c]:No(h,`Unknown highlighting tag ${h}`)}for(let h of a)t.push(h)}if(!t.length)return 0;let n=e.replace(/ /g,"_"),s=n+" "+t.map(l=>l.id),o=mh[s];if(o)return o.id;let r=mh[s]=Fe.define({id:dh.length,name:n,props:[z0({[n]:t})]});return dh.push(r),r.id}j.RTL,j.LTR;const Vb=i=>{let{state:e}=i,t=e.doc.lineAt(e.selection.main.from),n=Ll(i.state,t.from);return n.line?qb(i):n.block?zb(i):!1};function Tl(i,e){return({state:t,dispatch:n})=>{if(t.readOnly)return!1;let s=i(e,t);return s?(n(t.update(s)),!0):!1}}const qb=Tl(Ub,0),$b=Tl(rf,0),zb=Tl((i,e)=>rf(i,e,jb(e)),0);function Ll(i,e){let t=i.languageDataAt("commentTokens",e,1);return t.length?t[0]:{}}const $n=50;function Kb(i,{open:e,close:t},n,s){let o=i.sliceDoc(n-$n,n),r=i.sliceDoc(s,s+$n),l=/\s*$/.exec(o)[0].length,a=/^\s*/.exec(r)[0].length,h=o.length-l;if(o.slice(h-e.length,h)==e&&r.slice(a,a+t.length)==t)return{open:{pos:n-l,margin:l&&1},close:{pos:s+a,margin:a&&1}};let c,u;s-n<=2*$n?c=u=i.sliceDoc(n,s):(c=i.sliceDoc(n,n+$n),u=i.sliceDoc(s-$n,s));let f=/^\s*/.exec(c)[0].length,d=/\s*$/.exec(u)[0].length,p=u.length-d-t.length;return c.slice(f,f+e.length)==e&&u.slice(p,p+t.length)==t?{open:{pos:n+f+e.length,margin:/\s/.test(c.charAt(f+e.length))?1:0},close:{pos:s-d-t.length,margin:/\s/.test(u.charAt(p-1))?1:0}}:null}function jb(i){let e=[];for(let t of i.selection.ranges){let n=i.doc.lineAt(t.from),s=t.to<=n.to?n:i.doc.lineAt(t.to);s.from>n.from&&s.from==t.to&&(s=t.to==n.to+1?n:i.doc.lineAt(t.to-1));let o=e.length-1;o>=0&&e[o].to>n.from?e[o].to=s.to:e.push({from:n.from+/^\s*/.exec(n.text)[0].length,to:s.to})}return e}function rf(i,e,t=e.selection.ranges){let n=t.map(o=>Ll(e,o.from).block);if(!n.every(o=>o))return null;let s=t.map((o,r)=>Kb(e,n[r],o.from,o.to));if(i!=2&&!s.every(o=>o))return{changes:e.changes(t.map((o,r)=>s[r]?[]:[{from:o.from,insert:n[r].open+" "},{from:o.to,insert:" "+n[r].close}]))};if(i!=1&&s.some(o=>o)){let o=[];for(let r=0,l;r<s.length;r++)if(l=s[r]){let a=n[r],{open:h,close:c}=l;o.push({from:h.pos-a.open.length,to:h.pos+h.margin},{from:c.pos-c.margin,to:c.pos+a.close.length})}return{changes:o}}return null}function Ub(i,e,t=e.selection.ranges){let n=[],s=-1;e:for(let{from:o,to:r}of t){let l=n.length,a=1e9,h;for(let c=o;c<=r;){let u=e.doc.lineAt(c);if(h==null&&(h=Ll(e,u.from).line,!h))continue e;if(u.from>s&&(o==r||r>u.from)){s=u.from;let f=/^\s*/.exec(u.text)[0].length,d=f==u.length,p=u.text.slice(f,f+h.length)==h?f:-1;f<u.text.length&&f<a&&(a=f),n.push({line:u,comment:p,token:h,indent:f,empty:d,single:!1})}c=u.to+1}if(a<1e9)for(let c=l;c<n.length;c++)n[c].indent<n[c].line.text.length&&(n[c].indent=a);n.length==l+1&&(n[l].single=!0)}if(i!=2&&n.some(o=>o.comment<0&&(!o.empty||o.single))){let o=[];for(let{line:l,token:a,indent:h,empty:c,single:u}of n)(u||!c)&&o.push({from:l.from+h,insert:a+" "});let r=e.changes(o);return{changes:r,selection:e.selection.map(r,1)}}else if(i!=1&&n.some(o=>o.comment>=0)){let o=[];for(let{line:r,comment:l,token:a}of n)if(l>=0){let h=r.from+l,c=h+a.length;r.text[c-r.from]==" "&&c++,o.push({from:h,to:c})}return{changes:o}}return null}const qr=wt.define(),Gb=wt.define(),Yb=T.define(),lf=T.define({combine(i){return ft(i,{minDepth:100,newGroupDelay:500,joinToEvent:(e,t)=>t},{minDepth:Math.max,newGroupDelay:Math.min,joinToEvent:(e,t)=>(n,s)=>e(n,s)||t(n,s)})}}),af=te.define({create(){return at.empty},update(i,e){let t=e.state.facet(lf),n=e.annotation(qr);if(n){let a=Ae.fromTransaction(e,n.selection),h=n.side,c=h==0?i.undone:i.done;return a?c=Bs(c,c.length,t.minDepth,a):c=cf(c,e.startState.selection),new at(h==0?n.rest:c,h==0?c:n.rest)}let s=e.annotation(Gb);if((s=="full"||s=="before")&&(i=i.isolate()),e.annotation(ie.addToHistory)===!1)return e.changes.empty?i:i.addMapping(e.changes.desc);let o=Ae.fromTransaction(e),r=e.annotation(ie.time),l=e.annotation(ie.userEvent);return o?i=i.addChanges(o,r,l,t,e):e.selection&&(i=i.addSelection(e.startState.selection,r,l,t.newGroupDelay)),(s=="full"||s=="after")&&(i=i.isolate()),i},toJSON(i){return{done:i.done.map(e=>e.toJSON()),undone:i.undone.map(e=>e.toJSON())}},fromJSON(i){return new at(i.done.map(Ae.fromJSON),i.undone.map(Ae.fromJSON))}});function Jb(i={}){return[af,lf.of(i),A.domEventHandlers({beforeinput(e,t){let n=e.inputType=="historyUndo"?Ol:e.inputType=="historyRedo"?Ds:null;return n?(e.preventDefault(),n(t)):!1}})]}function oo(i,e){return function({state:t,dispatch:n}){if(!e&&t.readOnly)return!1;let s=t.field(af,!1);if(!s)return!1;let o=s.pop(i,t,e);return o?(n(o),!0):!1}}const Ol=oo(0,!1),Ds=oo(1,!1),Xb=oo(0,!0),Qb=oo(1,!0);class Ae{constructor(e,t,n,s,o){this.changes=e,this.effects=t,this.mapped=n,this.startSelection=s,this.selectionsAfter=o}setSelAfter(e){return new Ae(this.changes,this.effects,this.mapped,this.startSelection,e)}toJSON(){var e,t,n;return{changes:(e=this.changes)===null||e===void 0?void 0:e.toJSON(),mapped:(t=this.mapped)===null||t===void 0?void 0:t.toJSON(),startSelection:(n=this.startSelection)===null||n===void 0?void 0:n.toJSON(),selectionsAfter:this.selectionsAfter.map(s=>s.toJSON())}}static fromJSON(e){return new Ae(e.changes&&ne.fromJSON(e.changes),[],e.mapped&&ct.fromJSON(e.mapped),e.startSelection&&v.fromJSON(e.startSelection),e.selectionsAfter.map(v.fromJSON))}static fromTransaction(e,t){let n=Ne;for(let s of e.startState.facet(Yb)){let o=s(e);o.length&&(n=n.concat(o))}return!n.length&&e.changes.empty?null:new Ae(e.changes.invert(e.startState.doc),n,void 0,t||e.startState.selection,Ne)}static selection(e){return new Ae(void 0,Ne,void 0,void 0,e)}}function Bs(i,e,t,n){let s=e+1>t+20?e-t-1:0,o=i.slice(s,e);return o.push(n),o}function Zb(i,e){let t=[],n=!1;return i.iterChangedRanges((s,o)=>t.push(s,o)),e.iterChangedRanges((s,o,r,l)=>{for(let a=0;a<t.length;){let h=t[a++],c=t[a++];l>=h&&r<=c&&(n=!0)}}),n}function ey(i,e){return i.ranges.length==e.ranges.length&&i.ranges.filter((t,n)=>t.empty!=e.ranges[n].empty).length===0}function hf(i,e){return i.length?e.length?i.concat(e):i:e}const Ne=[],ty=200;function cf(i,e){if(i.length){let t=i[i.length-1],n=t.selectionsAfter.slice(Math.max(0,t.selectionsAfter.length-ty));return n.length&&n[n.length-1].eq(e)?i:(n.push(e),Bs(i,i.length-1,1e9,t.setSelAfter(n)))}else return[Ae.selection([e])]}function ny(i){let e=i[i.length-1],t=i.slice();return t[i.length-1]=e.setSelAfter(e.selectionsAfter.slice(0,e.selectionsAfter.length-1)),t}function Po(i,e){if(!i.length)return i;let t=i.length,n=Ne;for(;t;){let s=iy(i[t-1],e,n);if(s.changes&&!s.changes.empty||s.effects.length){let o=i.slice(0,t);return o[t-1]=s,o}else e=s.mapped,t--,n=s.selectionsAfter}return n.length?[Ae.selection(n)]:Ne}function iy(i,e,t){let n=hf(i.selectionsAfter.length?i.selectionsAfter.map(l=>l.map(e)):Ne,t);if(!i.changes)return Ae.selection(n);let s=i.changes.map(e),o=e.mapDesc(i.changes,!0),r=i.mapped?i.mapped.composeDesc(o):o;return new Ae(s,N.mapEffects(i.effects,e),r,i.startSelection.map(o),n)}const sy=/^(input\.type|delete)($|\.)/;class at{constructor(e,t,n=0,s=void 0){this.done=e,this.undone=t,this.prevTime=n,this.prevUserEvent=s}isolate(){return this.prevTime?new at(this.done,this.undone):this}addChanges(e,t,n,s,o){let r=this.done,l=r[r.length-1];return l&&l.changes&&!l.changes.empty&&e.changes&&(!n||sy.test(n))&&(!l.selectionsAfter.length&&t-this.prevTime<s.newGroupDelay&&s.joinToEvent(o,Zb(l.changes,e.changes))||n=="input.type.compose")?r=Bs(r,r.length-1,s.minDepth,new Ae(e.changes.compose(l.changes),hf(N.mapEffects(e.effects,l.changes),l.effects),l.mapped,l.startSelection,Ne)):r=Bs(r,r.length,s.minDepth,e),new at(r,Ne,t,n)}addSelection(e,t,n,s){let o=this.done.length?this.done[this.done.length-1].selectionsAfter:Ne;return o.length>0&&t-this.prevTime<s&&n==this.prevUserEvent&&n&&/^select($|\.)/.test(n)&&ey(o[o.length-1],e)?this:new at(cf(this.done,e),this.undone,t,n)}addMapping(e){return new at(Po(this.done,e),Po(this.undone,e),this.prevTime,this.prevUserEvent)}pop(e,t,n){let s=e==0?this.done:this.undone;if(s.length==0)return null;let o=s[s.length-1],r=o.selectionsAfter[0]||(o.startSelection?o.startSelection.map(o.changes.invertedDesc,1):t.selection);if(n&&o.selectionsAfter.length)return t.update({selection:o.selectionsAfter[o.selectionsAfter.length-1],annotations:qr.of({side:e,rest:ny(s),selection:r}),userEvent:e==0?"select.undo":"select.redo",scrollIntoView:!0});if(o.changes){let l=s.length==1?Ne:s.slice(0,s.length-1);return o.mapped&&(l=Po(l,o.mapped)),t.update({changes:o.changes,selection:o.startSelection,effects:o.effects,annotations:qr.of({side:e,rest:l,selection:r}),filter:!1,userEvent:e==0?"undo":"redo",scrollIntoView:!0})}else return null}}at.empty=new at(Ne,Ne);const oy=[{key:"Mod-z",run:Ol,preventDefault:!0},{key:"Mod-y",mac:"Mod-Shift-z",run:Ds,preventDefault:!0},{linux:"Ctrl-Shift-z",run:Ds,preventDefault:!0},{key:"Mod-u",run:Xb,preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:Qb,preventDefault:!0}];function Nn(i,e){return v.create(i.ranges.map(e),i.mainIndex)}function je(i,e){return i.update({selection:e,scrollIntoView:!0,userEvent:"select"})}function Ue({state:i,dispatch:e},t){let n=Nn(i.selection,t);return n.eq(i.selection,!0)?!1:(e(je(i,n)),!0)}function ro(i,e){return v.cursor(e?i.to:i.from)}function uf(i,e){return Ue(i,t=>t.empty?i.moveByChar(t,e):ro(t,e))}function ge(i){return i.textDirectionAt(i.state.selection.main.head)==j.LTR}const ff=i=>uf(i,!ge(i)),df=i=>uf(i,ge(i));function pf(i,e){return Ue(i,t=>t.empty?i.moveByGroup(t,e):ro(t,e))}const ry=i=>pf(i,!ge(i)),ly=i=>pf(i,ge(i));function ay(i,e,t){if(e.type.prop(t))return!0;let n=e.to-e.from;return n&&(n>2||/[^\s,.;:]/.test(i.sliceDoc(e.from,e.to)))||e.firstChild}function lo(i,e,t){let n=me(i).resolveInner(e.head),s=t?H.closedBy:H.openedBy;for(let a=e.head;;){let h=t?n.childAfter(a):n.childBefore(a);if(!h)break;ay(i,h,s)?n=h:a=t?h.to:h.from}let o=n.type.prop(s),r,l;return o&&(r=t?lt(i,n.from,1):lt(i,n.to,-1))&&r.matched?l=t?r.end.to:r.end.from:l=t?n.to:n.from,v.cursor(l,t?-1:1)}const hy=i=>Ue(i,e=>lo(i.state,e,!ge(i))),cy=i=>Ue(i,e=>lo(i.state,e,ge(i)));function mf(i,e){return Ue(i,t=>{if(!t.empty)return ro(t,e);let n=i.moveVertically(t,e);return n.head!=t.head?n:i.moveToLineBoundary(t,e)})}const gf=i=>mf(i,!1),bf=i=>mf(i,!0);function yf(i){let e=i.scrollDOM.clientHeight<i.scrollDOM.scrollHeight-2,t=0,n=0,s;if(e){for(let o of i.state.facet(A.scrollMargins)){let r=o(i);r!=null&&r.top&&(t=Math.max(r==null?void 0:r.top,t)),r!=null&&r.bottom&&(n=Math.max(r==null?void 0:r.bottom,n))}s=i.scrollDOM.clientHeight-t-n}else s=(i.dom.ownerDocument.defaultView||window).innerHeight;return{marginTop:t,marginBottom:n,selfScroll:e,height:Math.max(i.defaultLineHeight,s-5)}}function wf(i,e){let t=yf(i),{state:n}=i,s=Nn(n.selection,r=>r.empty?i.moveVertically(r,e,t.height):ro(r,e));if(s.eq(n.selection))return!1;let o;if(t.selfScroll){let r=i.coordsAtPos(n.selection.main.head),l=i.scrollDOM.getBoundingClientRect(),a=l.top+t.marginTop,h=l.bottom-t.marginBottom;r&&r.top>a&&r.bottom<h&&(o=A.scrollIntoView(s.main.head,{y:"start",yMargin:r.top-a}))}return i.dispatch(je(n,s),{effects:o}),!0}const gh=i=>wf(i,!1),$r=i=>wf(i,!0);function Pt(i,e,t){let n=i.lineBlockAt(e.head),s=i.moveToLineBoundary(e,t);if(s.head==e.head&&s.head!=(t?n.to:n.from)&&(s=i.moveToLineBoundary(e,t,!1)),!t&&s.head==n.from&&n.length){let o=/^\s*/.exec(i.state.sliceDoc(n.from,Math.min(n.from+100,n.to)))[0].length;o&&e.head!=n.from+o&&(s=v.cursor(n.from+o))}return s}const uy=i=>Ue(i,e=>Pt(i,e,!0)),fy=i=>Ue(i,e=>Pt(i,e,!1)),dy=i=>Ue(i,e=>Pt(i,e,!ge(i))),py=i=>Ue(i,e=>Pt(i,e,ge(i))),my=i=>Ue(i,e=>i.moveToLineBoundary(e,!1,!1)),gy=i=>Ue(i,e=>i.moveToLineBoundary(e,!0,!1));function by(i,e,t){let n=!1,s=Nn(i.selection,o=>{let r=lt(i,o.head,-1)||lt(i,o.head,1)||o.head>0&&lt(i,o.head-1,1)||o.head<i.doc.length&&lt(i,o.head+1,-1);if(!r||!r.end)return o;n=!0;let l=r.start.from==o.head?r.end.to:r.end.from;return v.cursor(l)});return n?(e(je(i,s)),!0):!1}const yy=({state:i,dispatch:e})=>by(i,e);function Ve(i,e,t){let n=Nn(i.state.selection,s=>{s.undirectional&&s.head>=s.anchor!=e&&(s=v.range(s.head,s.anchor));let o=t(s);return v.range(s.anchor,o.head,o.goalColumn,o.bidiLevel||void 0,o.assoc)});return n.eq(i.state.selection)?!1:(i.dispatch(je(i.state,n)),!0)}function vf(i,e){return Ve(i,e,t=>i.moveByChar(t,e))}const xf=i=>vf(i,!ge(i)),kf=i=>vf(i,ge(i));function _f(i,e){return Ve(i,e,t=>i.moveByGroup(t,e))}const wy=i=>_f(i,!ge(i)),vy=i=>_f(i,ge(i)),xy=i=>{let e=!ge(i);return Ve(i,e,t=>lo(i.state,t,e))},ky=i=>{let e=ge(i);return Ve(i,e,t=>lo(i.state,t,e))};function Sf(i,e){return Ve(i,e,t=>i.moveVertically(t,e))}const Cf=i=>Sf(i,!1),Af=i=>Sf(i,!0);function Mf(i,e){return Ve(i,e,t=>i.moveVertically(t,e,yf(i).height))}const bh=i=>Mf(i,!1),yh=i=>Mf(i,!0),_y=i=>Ve(i,!0,e=>Pt(i,e,!0)),Sy=i=>Ve(i,!1,e=>Pt(i,e,!1)),Cy=i=>{let e=!ge(i);return Ve(i,e,t=>Pt(i,t,e))},Ay=i=>{let e=ge(i);return Ve(i,e,t=>Pt(i,t,e))},My=i=>Ve(i,!1,e=>v.cursor(i.lineBlockAt(e.head).from)),Ey=i=>Ve(i,!0,e=>v.cursor(i.lineBlockAt(e.head).to)),wh=({state:i,dispatch:e})=>(e(je(i,{anchor:0})),!0),vh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.doc.length})),!0),xh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.selection.main.anchor,head:0})),!0),kh=({state:i,dispatch:e})=>(e(je(i,{anchor:i.selection.main.anchor,head:i.doc.length})),!0),Ty=({state:i,dispatch:e})=>(e(i.update({selection:{anchor:0,head:i.doc.length},userEvent:"select"})),!0),Ly=({state:i,dispatch:e})=>{let t=ao(i).map(({from:n,to:s})=>v.undirectionalRange(n,Math.min(s+1,i.doc.length)));return e(i.update({selection:v.create(t),userEvent:"select"})),!0},Oy=({state:i,dispatch:e})=>{let t=Nn(i.selection,n=>{let s=me(i),o=s.resolveStack(n.from,1);if(n.empty){let r=s.resolveStack(n.from,-1);r.node.from>=o.node.from&&r.node.to<=o.node.to&&(o=r)}for(let r=o;r;r=r.next){let{node:l}=r;if((l.from<n.from&&l.to>=n.to||l.to>n.to&&l.from<=n.from)&&r.next)return v.undirectionalRange(l.from,l.to)}return n});return t.eq(i.selection)?!1:(e(je(i,t)),!0)};function Ef(i,e){let{state:t}=i,n=t.selection,s=t.selection.ranges.slice();for(let o of t.selection.ranges){let r=t.doc.lineAt(o.head);if(e?r.to<i.state.doc.length:r.from>0)for(let l=o;;){let a=i.moveVertically(l,e);if(a.head<r.from||a.head>r.to){s.some(h=>h.head==a.head)||s.push(a);break}else{if(a.head==l.head)break;l=a}}}return s.length==n.ranges.length?!1:(i.dispatch(je(t,v.create(s,s.length-1))),!0)}const Dy=i=>Ef(i,!1),By=i=>Ef(i,!0),Ry=({state:i,dispatch:e})=>{let t=i.selection,n=null;return t.ranges.length>1?n=v.create([t.main]):t.main.empty||(n=v.create([v.cursor(t.main.head)])),n?(e(je(i,n)),!0):!1};function Ci(i,e){if(i.state.readOnly)return!1;let t="delete.selection",{state:n}=i,s=n.changeByRange(o=>{let{from:r,to:l}=o;if(r==l){let a=e(o);a<r?(t="delete.backward",a=ji(i,a,!1)):a>r&&(t="delete.forward",a=ji(i,a,!0)),r=Math.min(r,a),l=Math.max(l,a)}else r=ji(i,r,!1),l=ji(i,l,!0);return r==l?{range:o}:{changes:{from:r,to:l},range:v.cursor(r,r<o.head?-1:1)}});return s.changes.empty?!1:(i.dispatch(n.update(s,{scrollIntoView:!0,userEvent:t,effects:t=="delete.selection"?A.announce.of(n.phrase("Selection deleted")):void 0})),!0)}function ji(i,e,t){if(i instanceof A)for(let n of i.state.facet(A.atomicRanges).map(s=>s(i)))n.between(e,e,(s,o)=>{s<e&&o>e&&(e=t?o:s)});return e}const Tf=(i,e,t)=>Ci(i,n=>{let s=n.from,{state:o}=i,r=o.doc.lineAt(s),l,a;if(t&&!e&&s>r.from&&s<r.from+200&&!/[^ \t]/.test(l=r.text.slice(0,s-r.from))){if(l[l.length-1]=="	")return s-1;let h=In(l,o.tabSize),c=h%Ts(o)||Ts(o);for(let u=0;u<c&&l[l.length-1-u]==" ";u++)s--;a=s}else a=oe(r.text,s-r.from,e,e)+r.from,a==s&&r.number!=(e?o.doc.lines:1)?a+=e?1:-1:!e&&/[\ufe00-\ufe0f]/.test(r.text.slice(a-r.from,s-r.from))&&(a=oe(r.text,a-r.from,!1,!1)+r.from);return a}),zr=i=>Tf(i,!1,!0),Lf=i=>Tf(i,!0,!1),Of=(i,e)=>Ci(i,t=>{let n=t.head,{state:s}=i,o=s.doc.lineAt(n),r=s.charCategorizer(n);for(let l=null;;){if(n==(e?o.to:o.from)){n==t.head&&o.number!=(e?s.doc.lines:1)&&(n+=e?1:-1);break}let a=oe(o.text,n-o.from,e)+o.from,h=o.text.slice(Math.min(n,a)-o.from,Math.max(n,a)-o.from),c=r(h);if(l!=null&&c!=l)break;(h!=" "||n!=t.head)&&(l=c),n=a}return n}),Df=i=>Of(i,!1),Iy=i=>Of(i,!0),Ny=i=>Ci(i,e=>{let t=i.lineBlockAt(e.head).to;return e.head<t?t:Math.min(i.state.doc.length,e.head+1)}),Py=i=>Ci(i,e=>{let t=i.moveToLineBoundary(e,!1).head;return e.head>t?t:Math.max(0,e.head-1)}),Wy=i=>Ci(i,e=>{let t=i.moveToLineBoundary(e,!0).head;return e.head<t?t:Math.min(i.state.doc.length,e.head+1)}),Fy=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=i.changeByRange(n=>({changes:{from:n.from,to:n.to,insert:q.of(["",""])},range:v.cursor(n.from)}));return e(i.update(t,{scrollIntoView:!0,userEvent:"input"})),!0},Hy=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=i.changeByRange(n=>{if(!n.empty||n.from==0||n.from==i.doc.length)return{range:n};let s=n.from,o=i.doc.lineAt(s),r=s==o.from?s-1:oe(o.text,s-o.from,!1)+o.from,l=s==o.to?s+1:oe(o.text,s-o.from,!0)+o.from;return{changes:{from:r,to:l,insert:i.doc.slice(s,l).append(i.doc.slice(r,s))},range:v.cursor(l)}});return t.changes.empty?!1:(e(i.update(t,{scrollIntoView:!0,userEvent:"move.character"})),!0)};function ao(i){let e=[],t=-1;for(let n of i.selection.ranges){let s=i.doc.lineAt(n.from),o=i.doc.lineAt(n.to);if(!n.empty&&n.to==o.from&&(o=i.doc.lineAt(n.to-1)),t>=s.number){let r=e[e.length-1];r.to=o.to,r.ranges.push(n)}else e.push({from:s.from,to:o.to,ranges:[n]});t=o.number+1}return e}function Bf(i,e,t){if(i.readOnly)return!1;let n=[],s=[];for(let o of ao(i)){if(t?o.to==i.doc.length:o.from==0)continue;let r=i.doc.lineAt(t?o.to+1:o.from-1),l=r.length+1;if(t){n.push({from:o.to,to:r.to},{from:o.from,insert:r.text+i.lineBreak});for(let a of o.ranges)s.push(v.range(Math.min(i.doc.length,a.anchor+l),Math.min(i.doc.length,a.head+l)))}else{n.push({from:r.from,to:o.from},{from:o.to,insert:i.lineBreak+r.text});for(let a of o.ranges)s.push(v.range(a.anchor-l,a.head-l))}}return n.length?(e(i.update({changes:n,scrollIntoView:!0,selection:v.create(s,i.selection.mainIndex),userEvent:"move.line"})),!0):!1}const Vy=({state:i,dispatch:e})=>Bf(i,e,!1),qy=({state:i,dispatch:e})=>Bf(i,e,!0);function Rf(i,e,t){if(i.readOnly)return!1;let n=[];for(let o of ao(i))t?n.push({from:o.from,insert:i.doc.slice(o.from,o.to)+i.lineBreak}):n.push({from:o.to,insert:i.lineBreak+i.doc.slice(o.from,o.to)});let s=i.changes(n);return e(i.update({changes:s,selection:i.selection.map(s,t?1:-1),scrollIntoView:!0,userEvent:"input.copyline"})),!0}const $y=({state:i,dispatch:e})=>Rf(i,e,!1),zy=({state:i,dispatch:e})=>Rf(i,e,!0),Ky=i=>{if(i.state.readOnly)return!1;let{state:e}=i,t=e.changes(ao(e).map(({from:s,to:o})=>(s>0?s--:o<e.doc.length&&o++,{from:s,to:o}))),n=Nn(e.selection,s=>{let o;if(i.lineWrapping){let r=i.lineBlockAt(s.head),l=i.coordsAtPos(s.head,s.assoc||1);l&&(o=r.bottom+i.documentTop-l.bottom+i.defaultLineHeight/2)}return i.moveVertically(s,!0,o)}).map(t);return i.dispatch({changes:t,selection:n,scrollIntoView:!0,userEvent:"delete.line"}),!0};function jy(i,e){if(/\(\)|\[\]|\{\}/.test(i.sliceDoc(e-1,e+1)))return{from:e,to:e};let t=me(i).resolveInner(e),n=t.childBefore(e),s=t.childAfter(e),o;return n&&s&&n.to<=e&&s.from>=e&&(o=n.type.prop(H.closedBy))&&o.indexOf(s.name)>-1&&i.doc.lineAt(n.to).from==i.doc.lineAt(s.from).from&&!/\S/.test(i.sliceDoc(n.to,s.from))?{from:n.to,to:s.from}:null}const _h=If(!1),Uy=If(!0);function If(i){return({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=e.changeByRange(s=>{let{from:o,to:r}=s,l=e.doc.lineAt(o),a=!i&&o==r&&jy(e,o);i&&(o=r=(r<=l.to?l:e.doc.lineAt(r)).to);let h=new no(e,{simulateBreak:o,simulateDoubleBreak:!!a}),c=Ml(h,o);for(c==null&&(c=In(/^\s*/.exec(e.doc.lineAt(o).text)[0],e.tabSize));r<l.to&&/\s/.test(l.text[r-l.from]);)r++;a?{from:o,to:r}=a:o>l.from&&o<l.from+100&&!/\S/.test(l.text.slice(0,o))&&(o=l.from);let u=["",fi(e,c)];return a&&u.push(fi(e,h.lineIndent(l.from,-1))),{changes:{from:o,to:r,insert:q.of(u)},range:v.cursor(o+1+u[1].length)}});return t(e.update(n,{scrollIntoView:!0,userEvent:"input"})),!0}}function Dl(i,e){let t=-1;return i.changeByRange(n=>{let s=[];for(let r=n.from;r<=n.to;){let l=i.doc.lineAt(r);l.number>t&&(n.empty||n.to>l.from)&&(e(l,s,n),t=l.number),r=l.to+1}let o=i.changes(s);return{changes:s,range:v.range(o.mapPos(n.anchor,1),o.mapPos(n.head,1))}})}const Gy=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let t=Object.create(null),n=new no(i,{overrideIndentation:o=>{let r=t[o];return r??-1}}),s=Dl(i,(o,r,l)=>{let a=Ml(n,o.from);if(a==null)return;/\S/.test(o.text)||(a=0);let h=/^\s*/.exec(o.text)[0],c=fi(i,a);(h!=c||l.from<o.from+h.length)&&(t[o.from]=a,r.push({from:o.from,to:o.from+h.length,insert:c}))});return s.changes.empty||e(i.update(s,{userEvent:"indent"})),!0},Nf=({state:i,dispatch:e})=>i.readOnly?!1:(e(i.update(Dl(i,(t,n)=>{n.push({from:t.from,insert:i.facet(to)})}),{userEvent:"input.indent"})),!0),Pf=({state:i,dispatch:e})=>i.readOnly?!1:(e(i.update(Dl(i,(t,n)=>{let s=/^\s*/.exec(t.text)[0];if(!s)return;let o=In(s,i.tabSize),r=0,l=fi(i,Math.max(0,o-Ts(i)));for(;r<s.length&&r<l.length&&s.charCodeAt(r)==l.charCodeAt(r);)r++;n.push({from:t.from+r,to:t.from+s.length,insert:l.slice(r)})}),{userEvent:"delete.dedent"})),!0),Yy=i=>(i.setTabFocusMode(),!0),Jy=[{key:"Ctrl-b",run:ff,shift:xf,preventDefault:!0},{key:"Ctrl-f",run:df,shift:kf},{key:"Ctrl-p",run:gf,shift:Cf},{key:"Ctrl-n",run:bf,shift:Af},{key:"Ctrl-a",run:my,shift:My},{key:"Ctrl-e",run:gy,shift:Ey},{key:"Ctrl-d",run:Lf},{key:"Ctrl-h",run:zr},{key:"Ctrl-k",run:Ny},{key:"Ctrl-Alt-h",run:Df},{key:"Ctrl-o",run:Fy},{key:"Ctrl-t",run:Hy},{key:"Ctrl-v",run:$r}],Xy=[{key:"ArrowLeft",run:ff,shift:xf,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:ry,shift:wy,preventDefault:!0},{mac:"Cmd-ArrowLeft",run:dy,shift:Cy,preventDefault:!0},{key:"ArrowRight",run:df,shift:kf,preventDefault:!0},{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:ly,shift:vy,preventDefault:!0},{mac:"Cmd-ArrowRight",run:py,shift:Ay,preventDefault:!0},{key:"ArrowUp",run:gf,shift:Cf,preventDefault:!0},{mac:"Cmd-ArrowUp",run:wh,shift:xh},{mac:"Ctrl-ArrowUp",run:gh,shift:bh},{key:"ArrowDown",run:bf,shift:Af,preventDefault:!0},{mac:"Cmd-ArrowDown",run:vh,shift:kh},{mac:"Ctrl-ArrowDown",run:$r,shift:yh},{key:"PageUp",run:gh,shift:bh},{key:"PageDown",run:$r,shift:yh},{key:"Home",run:fy,shift:Sy,preventDefault:!0},{key:"Mod-Home",run:wh,shift:xh},{key:"End",run:uy,shift:_y,preventDefault:!0},{key:"Mod-End",run:vh,shift:kh},{key:"Enter",run:_h,shift:_h},{key:"Mod-a",run:Ty},{key:"Backspace",run:zr,shift:zr,preventDefault:!0},{key:"Delete",run:Lf,preventDefault:!0},{key:"Mod-Backspace",mac:"Alt-Backspace",run:Df,preventDefault:!0},{key:"Mod-Delete",mac:"Alt-Delete",run:Iy,preventDefault:!0},{mac:"Mod-Backspace",run:Py,preventDefault:!0},{mac:"Mod-Delete",run:Wy,preventDefault:!0}].concat(Jy.map(i=>({mac:i.key,run:i.run,shift:i.shift}))),Qy=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:hy,shift:xy},{key:"Alt-ArrowRight",mac:"Ctrl-ArrowRight",run:cy,shift:ky},{key:"Alt-ArrowUp",run:Vy},{key:"Shift-Alt-ArrowUp",run:$y},{key:"Alt-ArrowDown",run:qy},{key:"Shift-Alt-ArrowDown",run:zy},{key:"Mod-Alt-ArrowUp",run:Dy},{key:"Mod-Alt-ArrowDown",run:By},{key:"Escape",run:Ry},{key:"Mod-Enter",run:Uy},{key:"Alt-l",mac:"Ctrl-l",run:Ly},{key:"Mod-i",run:Oy,preventDefault:!0},{key:"Mod-[",run:Pf},{key:"Mod-]",run:Nf},{key:"Mod-Alt-\\",run:Gy},{key:"Shift-Mod-k",run:Ky},{key:"Shift-Mod-\\",run:yy},{key:"Mod-/",run:Vb},{key:"Alt-A",mac:"Ctrl-A",run:$b},{key:"Ctrl-m",mac:"Shift-Alt-m",run:Yy}].concat(Xy),Sh=typeof String.prototype.normalize=="function"?i=>i.normalize("NFKD"):i=>i;class Rn{constructor(e,t,n=0,s=e.length,o,r){this.test=r,this.value={from:0,to:0,precise:!1},this.done=!1,this.matches=[],this.buffer="",this.bufferPos=0,this.iter=e.iterRange(n,s),this.bufferStart=n,this.normalize=o?l=>o(Sh(l)):Sh,this.query=this.normalize(t)}peek(){if(this.bufferPos==this.buffer.length){if(this.bufferStart+=this.buffer.length,this.iter.next(),this.iter.done)return-1;this.bufferPos=0,this.buffer=this.iter.value}return ke(this.buffer,this.bufferPos)}next(){for(;this.matches.length;)this.matches.pop();return this.nextOverlapping()}nextOverlapping(){for(;;){let e=this.peek();if(e<0)return this.done=!0,this;let t=ll(e),n=this.bufferStart+this.bufferPos;this.bufferPos+=it(e);let s=this.normalize(t);if(s.length)for(let o=0,r=n,l=!0;;o++){let a=s.charCodeAt(o),h=this.match(a,r,l,this.bufferPos+this.bufferStart,o==s.length-1);if(h)return this.value=h,this;if(o==s.length-1)break;l&&o<t.length&&t.charCodeAt(o)==a?r++:l=!1}}}match(e,t,n,s,o){let r=null;for(let l=0;l<this.matches.length;){let a=this.matches[l],h=!1;this.query.charCodeAt(a.index)==e&&(a.index==this.query.length-1?r={from:a.from,to:s,precise:o&&a.precise}:(a.index++,h=!0)),h?l++:this.matches.splice(l,1)}return this.query.charCodeAt(0)==e&&(this.query.length==1?r={from:t,to:s,precise:n&&o}:this.matches.push({from:t,index:1,precise:n})),r&&this.test&&!this.test(r.from,r.to,this.buffer,this.bufferStart)&&(r=null),r}}typeof Symbol<"u"&&(Rn.prototype[Symbol.iterator]=function(){return this});const Wf={from:-1,to:-1,match:/.*/.exec(""),precise:!0},Bl="gm"+(/x/.unicode==null?"":"u");class Ff{constructor(e,t,n,s=0,o=e.length){if(this.text=e,this.to=o,this.curLine="",this.done=!1,this.value=Wf,/\\[sWDnr]|\n|\r|\[\^/.test(t))return new Hf(e,t,n,s,o);this.re=new RegExp(t,Bl+(n!=null&&n.ignoreCase?"i":"")),this.test=n==null?void 0:n.test,this.iter=e.iter();let r=e.lineAt(s);this.curLineStart=r.from,this.matchPos=Rs(e,s),this.getLine(this.curLineStart)}getLine(e){this.iter.next(e),this.iter.lineBreak?this.curLine="":(this.curLine=this.iter.value,this.curLineStart+this.curLine.length>this.to&&(this.curLine=this.curLine.slice(0,this.to-this.curLineStart)),this.iter.next())}nextLine(){this.curLineStart=this.curLineStart+this.curLine.length+1,this.curLineStart>this.to?this.curLine="":this.getLine(0)}next(){for(let e=this.matchPos-this.curLineStart;;){this.re.lastIndex=e;let t=this.matchPos<=this.to&&this.re.exec(this.curLine);if(t){let n=this.curLineStart+t.index,s=n+t[0].length;if(this.matchPos=Rs(this.text,s+(n==s?1:0)),n==this.curLineStart+this.curLine.length&&this.nextLine(),(n<s||n>this.value.to)&&(!this.test||this.test(n,s,t)))return this.value={from:n,to:s,precise:!0,match:t},this;e=this.matchPos-this.curLineStart}else if(this.curLineStart+this.curLine.length<this.to)this.nextLine(),e=0;else return this.done=!0,this}}}const Wo=new WeakMap;class wn{constructor(e,t){this.from=e,this.text=t}get to(){return this.from+this.text.length}static get(e,t,n){let s=Wo.get(e);if(!s||s.from>=n||s.to<=t){let l=new wn(t,e.sliceString(t,n));return Wo.set(e,l),l}if(s.from==t&&s.to==n)return s;let{text:o,from:r}=s;return r>t&&(o=e.sliceString(t,r)+o,r=t),s.to<n&&(o+=e.sliceString(s.to,n)),Wo.set(e,new wn(r,o)),new wn(t,o.slice(t-r,n-r))}}class Hf{constructor(e,t,n,s,o){this.text=e,this.to=o,this.done=!1,this.value=Wf,this.matchPos=Rs(e,s),this.re=new RegExp(t,Bl+(n!=null&&n.ignoreCase?"i":"")),this.test=n==null?void 0:n.test,this.flat=wn.get(e,s,this.chunkEnd(s+5e3))}chunkEnd(e){return e>=this.to?this.to:this.text.lineAt(e).to}next(){for(;;){let e=this.re.lastIndex=this.matchPos-this.flat.from,t=this.re.exec(this.flat.text);if(t&&!t[0]&&t.index==e&&(this.re.lastIndex=e+1,t=this.re.exec(this.flat.text)),t){let n=this.flat.from+t.index,s=n+t[0].length;if((this.flat.to>=this.to||t.index+t[0].length<=this.flat.text.length-10)&&(!this.test||this.test(n,s,t)))return this.value={from:n,to:s,precise:!0,match:t},this.matchPos=Rs(this.text,s+(n==s?1:0)),this}if(this.flat.to==this.to)return this.done=!0,this;this.flat=wn.get(this.text,this.flat.from,this.chunkEnd(this.flat.from+this.flat.text.length*2))}}}typeof Symbol<"u"&&(Ff.prototype[Symbol.iterator]=Hf.prototype[Symbol.iterator]=function(){return this});function Zy(i){try{return new RegExp(i,Bl),!0}catch{return!1}}function Rs(i,e){if(e>=i.length)return e;let t=i.lineAt(e),n;for(;e<t.to&&(n=t.text.charCodeAt(e-t.from))>=56320&&n<57344;)e++;return e}const ew=i=>{let e=g0(i,"cm-goto-line");if(e){let r=e.dom.querySelector("input[type=text]");return r&&r.select(),!0}let{state:t}=i,n=String(t.doc.lineAt(i.state.selection.main.head).number),{close:s,result:o}=m0(i,{class:"cm-goto-line",label:t.phrase("Go to line"),input:{type:"text",name:"line",value:n},focus:!0,submitLabel:t.phrase("go")});return o.then(r=>{let l=r&&/^([+-])?(\d+)?(:\d+)?(%)?$/.exec(r.elements.line.value);if(!l){i.dispatch({effects:s});return}let a=t.doc.lineAt(t.selection.main.head),[,h,c,u,f]=l,d=u?+u.slice(1):0,p=c?+c:a.number;if(c&&f){let b=p/100;h&&(b=b*(h=="-"?-1:1)+a.number/t.doc.lines),p=Math.round(t.doc.lines*b)}else c&&h&&(p=p*(h=="-"?-1:1)+a.number);let m=t.doc.line(Math.max(1,Math.min(t.doc.lines,p))),g=v.cursor(m.from+Math.max(0,Math.min(d,m.length)));i.dispatch({effects:[s,A.scrollIntoView(g.from,{y:"center"})],selection:g})}),!0},tw={highlightWordAroundCursor:!1,minSelectionLength:1,maxMatches:100,wholeWords:!1},nw=T.define({combine(i){return ft(i,tw,{highlightWordAroundCursor:(e,t)=>e||t,minSelectionLength:Math.min,maxMatches:Math.min})}});function iw(i){return[aw,lw]}const sw=L.mark({class:"cm-selectionMatch"}),ow=L.mark({class:"cm-selectionMatch cm-selectionMatch-main"});function Ch(i,e,t,n){return(t==0||i(e.sliceDoc(t-1,t))!=J.Word)&&(n==e.doc.length||i(e.sliceDoc(n,n+1))!=J.Word)}function rw(i,e,t,n){return i(e.sliceDoc(t,t+1))==J.Word&&i(e.sliceDoc(n-1,n))==J.Word}const lw=ee.fromClass(class{constructor(i){this.decorations=this.getDeco(i)}update(i){(i.selectionSet||i.docChanged||i.viewportChanged)&&(this.decorations=this.getDeco(i.view))}getDeco(i){let e=i.state.facet(nw),{state:t}=i,n=t.selection;if(n.ranges.length>1)return L.none;let s=n.main,o,r=null;if(s.empty){if(!e.highlightWordAroundCursor)return L.none;let a=t.wordAt(s.head);if(!a)return L.none;r=t.charCategorizer(s.head),o=t.sliceDoc(a.from,a.to)}else{let a=s.to-s.from;if(a<e.minSelectionLength||a>200)return L.none;if(e.wholeWords){if(o=t.sliceDoc(s.from,s.to),r=t.charCategorizer(s.head),!(Ch(r,t,s.from,s.to)&&rw(r,t,s.from,s.to)))return L.none}else if(o=t.sliceDoc(s.from,s.to),!o)return L.none}let l=[];for(let a of i.visibleRanges){let h=new Rn(t.doc,o,a.from,a.to);for(;!h.next().done;){let{from:c,to:u}=h.value;if((!r||Ch(r,t,c,u))&&(s.empty&&c<=s.from&&u>=s.to?l.push(ow.range(c,u)):(c>=s.to||u<=s.from)&&l.push(sw.range(c,u)),l.length>e.maxMatches))return L.none}}return L.set(l)}},{decorations:i=>i.decorations}),aw=A.baseTheme({".cm-selectionMatch":{backgroundColor:"#99ff7780"},".cm-searchMatch .cm-selectionMatch":{backgroundColor:"transparent"}}),hw=({state:i,dispatch:e})=>{let{selection:t}=i,n=v.create(t.ranges.map(s=>i.wordAt(s.head)||v.cursor(s.head)),t.mainIndex);return n.eq(t)?!1:(e(i.update({selection:n})),!0)};function cw(i,e){let{main:t,ranges:n}=i.selection,s=i.wordAt(t.head),o=s&&s.from==t.from&&s.to==t.to;for(let r=!1,l=new Rn(i.doc,e,n[n.length-1].to);;)if(l.next(),l.done){if(r)return null;l=new Rn(i.doc,e,0,Math.max(0,n[n.length-1].from-1)),r=!0}else{if(r&&n.some(a=>a.from==l.value.from))continue;if(o){let a=i.wordAt(l.value.from);if(!a||a.from!=l.value.from||a.to!=l.value.to)continue}return l.value}}const uw=({state:i,dispatch:e})=>{let{ranges:t}=i.selection;if(t.some(o=>o.from===o.to))return hw({state:i,dispatch:e});let n=i.sliceDoc(t[0].from,t[0].to);if(i.selection.ranges.some(o=>i.sliceDoc(o.from,o.to)!=n))return!1;let s=cw(i,n);return s?(e(i.update({selection:i.selection.addRange(v.range(s.from,s.to),!1),effects:A.scrollIntoView(s.to)})),!0):!1},Pn=T.define({combine(i){return ft(i,{top:!1,caseSensitive:!1,literal:!1,regexp:!1,wholeWord:!1,createPanel:e=>new Cw(e),scrollToMatch:e=>A.scrollIntoView(e)})}});class Vf{constructor(e){this.search=e.search,this.caseSensitive=!!e.caseSensitive,this.literal=!!e.literal,this.regexp=!!e.regexp,this.replace=e.replace||"",this.valid=!!this.search&&(!this.regexp||Zy(this.search)),this.unquoted=this.unquote(this.search),this.wholeWord=!!e.wholeWord,this.test=e.test}unquote(e){return this.literal?e:e.replace(/\\([nrt\\])/g,(t,n)=>n=="n"?`
`:n=="r"?"\r":n=="t"?"	":"\\")}eq(e){return this.search==e.search&&this.replace==e.replace&&this.caseSensitive==e.caseSensitive&&this.regexp==e.regexp&&this.wholeWord==e.wholeWord&&this.test==e.test}create(){return this.regexp?new bw(this):new pw(this)}getCursor(e,t=0,n){let s=e.doc?e:V.create({doc:e});return n==null&&(n=s.doc.length),this.regexp?cn(this,s,t,n):hn(this,s,t,n)}}class qf{constructor(e){this.spec=e}}function fw(i,e,t){return(n,s,o,r)=>{if(t&&!t(n,s,o,r))return!1;let l=n>=r&&s<=r+o.length?o.slice(n-r,s-r):e.doc.sliceString(n,s);return i(l,e,n,s)}}function hn(i,e,t,n){let s;return i.wholeWord&&(s=dw(e.doc,e.charCategorizer(e.selection.main.head))),i.test&&(s=fw(i.test,e,s)),new Rn(e.doc,i.unquoted,t,n,i.caseSensitive?void 0:o=>o.toLowerCase(),s)}function dw(i,e){return(t,n,s,o)=>((o>t||o+s.length<n)&&(o=Math.max(0,t-2),s=i.sliceString(o,Math.min(i.length,n+2))),(e(Is(s,t-o))!=J.Word||e(Ns(s,t-o))!=J.Word)&&(e(Ns(s,n-o))!=J.Word||e(Is(s,n-o))!=J.Word))}class pw extends qf{constructor(e){super(e)}nextMatch(e,t,n){let s=hn(this.spec,e,n,e.doc.length).nextOverlapping();if(s.done){let o=Math.min(e.doc.length,t+this.spec.unquoted.length);s=hn(this.spec,e,0,o).nextOverlapping()}return s.done||s.value.from==t&&s.value.to==n?null:s.value}prevMatchInRange(e,t,n){for(let s=n;;){let o=Math.max(t,s-1e4-this.spec.unquoted.length),r=hn(this.spec,e,o,s),l=null;for(;!r.nextOverlapping().done;)l=r.value;if(l)return l;if(o==t)return null;s-=1e4}}prevMatch(e,t,n){let s=this.prevMatchInRange(e,0,t);return s||(s=this.prevMatchInRange(e,Math.max(0,n-this.spec.unquoted.length),e.doc.length)),s&&(s.from!=t||s.to!=n)?s:null}getReplacement(e){return this.spec.unquote(this.spec.replace)}matchAll(e,t){let n=hn(this.spec,e,0,e.doc.length),s=[];for(;!n.next().done;){if(s.length>=t)return null;s.push(n.value)}return s}highlight(e,t,n,s){let o=hn(this.spec,e,Math.max(0,t-this.spec.unquoted.length),Math.min(n+this.spec.unquoted.length,e.doc.length));for(;!o.next().done;)s(o.value.from,o.value.to)}}function mw(i,e,t){return(n,s,o)=>(!t||t(n,s,o))&&i(o[0],e,n,s)}function cn(i,e,t,n){let s;return i.wholeWord&&(s=gw(e.charCategorizer(e.selection.main.head))),i.test&&(s=mw(i.test,e,s)),new Ff(e.doc,i.search,{ignoreCase:!i.caseSensitive,test:s},t,n)}function Is(i,e){return i.slice(oe(i,e,!1),e)}function Ns(i,e){return i.slice(e,oe(i,e))}function gw(i){return(e,t,n)=>!n[0].length||(i(Is(n.input,n.index))!=J.Word||i(Ns(n.input,n.index))!=J.Word)&&(i(Ns(n.input,n.index+n[0].length))!=J.Word||i(Is(n.input,n.index+n[0].length))!=J.Word)}class bw extends qf{nextMatch(e,t,n){let s=cn(this.spec,e,n,e.doc.length).next();return s.done&&(s=cn(this.spec,e,0,t).next()),s.done?null:s.value}prevMatchInRange(e,t,n){for(let s=1;;s++){let o=Math.max(t,n-s*1e4),r=cn(this.spec,e,o,n),l=null;for(;!r.next().done;)l=r.value;if(l&&(o==t||l.from>o+10))return l;if(o==t)return null}}prevMatch(e,t,n){return this.prevMatchInRange(e,0,t)||this.prevMatchInRange(e,n,e.doc.length)}getReplacement(e){return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g,(t,n)=>{if(n=="&")return e.match[0];if(n=="$")return"$";for(let s=n.length;s>0;s--){let o=+n.slice(0,s);if(o>0&&o<e.match.length)return e.match[o]+n.slice(s)}return t})}matchAll(e,t){let n=cn(this.spec,e,0,e.doc.length),s=[];for(;!n.next().done;){if(s.length>=t)return null;s.push(n.value)}return s}highlight(e,t,n,s){let o=cn(this.spec,e,Math.max(0,t-250),Math.min(n+250,e.doc.length));for(;!o.next().done;)s(o.value.from,o.value.to)}}const di=N.define(),Rl=N.define(),Et=te.define({create(i){return new Fo(Kr(i).create(),null)},update(i,e){for(let t of e.effects)t.is(di)?i=new Fo(t.value.create(),i.panel):t.is(Rl)&&(i=new Fo(i.query,t.value?Il:null));return i},provide:i=>hi.from(i,e=>e.panel)});class Fo{constructor(e,t){this.query=e,this.panel=t}}const yw=L.mark({class:"cm-searchMatch"}),ww=L.mark({class:"cm-searchMatch cm-searchMatch-selected"}),vw=ee.fromClass(class{constructor(i){this.view=i,this.decorations=this.highlight(i.state.field(Et))}update(i){let e=i.state.field(Et);(e!=i.startState.field(Et)||i.docChanged||i.selectionSet||i.viewportChanged)&&(this.decorations=this.highlight(e))}highlight({query:i,panel:e}){if(!e||!i.spec.valid)return L.none;let{view:t}=this,n=new ut;for(let s=0,o=t.visibleRanges,r=o.length;s<r;s++){let{from:l,to:a}=o[s];for(;s<r-1&&a>o[s+1].from-2*250;)a=o[++s].to;i.highlight(t.state,l,a,(h,c)=>{let u=t.state.selection.ranges.some(f=>f.from==h&&f.to==c);n.add(h,c,u?ww:yw)})}return n.finish()}},{decorations:i=>i.decorations});function Ai(i){return e=>{let t=e.state.field(Et,!1);return t&&t.query.spec.valid?i(e,t):Kf(e)}}const Ps=Ai((i,{query:e})=>{let{to:t}=i.state.selection.main,n=e.nextMatch(i.state,t,t);if(!n)return!1;let s=v.single(n.from,n.to),o=i.state.facet(Pn);return i.dispatch({selection:s,effects:[Nl(i,n),o.scrollToMatch(s.main,i)],userEvent:"select.search"}),zf(i),!0}),Ws=Ai((i,{query:e})=>{let{state:t}=i,{from:n}=t.selection.main,s=e.prevMatch(t,n,n);if(!s)return!1;let o=v.single(s.from,s.to),r=i.state.facet(Pn);return i.dispatch({selection:o,effects:[Nl(i,s),r.scrollToMatch(o.main,i)],userEvent:"select.search"}),zf(i),!0}),xw=Ai((i,{query:e})=>{let t=e.matchAll(i.state,1e3);return!t||!t.length?!1:(i.dispatch({selection:v.create(t.map(n=>v.range(n.from,n.to))),userEvent:"select.search.matches"}),!0)}),kw=({state:i,dispatch:e})=>{let t=i.selection;if(t.ranges.length>1||t.main.empty)return!1;let{from:n,to:s}=t.main,o=[],r=0;for(let l=new Rn(i.doc,i.sliceDoc(n,s));!l.next().done;){if(o.length>1e3)return!1;l.value.from==n&&(r=o.length),o.push(v.range(l.value.from,l.value.to))}return e(i.update({selection:v.create(o,r),userEvent:"select.search.matches"})),!0},Ah=Ai((i,{query:e})=>{let{state:t}=i,{from:n,to:s}=t.selection.main;if(t.readOnly)return!1;let o=e.nextMatch(t,n,n);if(!o)return!1;let r=o,l=[],a,h,c=[];r.precise?r.from==n&&r.to==s&&(h=t.toText(e.getReplacement(r)),l.push({from:r.from,to:r.to,insert:h}),r=e.nextMatch(t,r.from,r.to),c.push(A.announce.of(t.phrase("replaced match on line $",t.doc.lineAt(n).number)+"."))):r=e.nextMatch(t,r.from,r.to);let u=i.state.changes(l);return r&&(a=v.single(r.from,r.to).map(u),c.push(Nl(i,r)),c.push(t.facet(Pn).scrollToMatch(a.main,i))),i.dispatch({changes:u,selection:a,effects:c,userEvent:"input.replace"}),!0}),_w=Ai((i,{query:e})=>{if(i.state.readOnly)return!1;let t=[];for(let s of e.matchAll(i.state,1e9)){let{from:o,to:r,precise:l}=s;l&&t.push({from:o,to:r,insert:e.getReplacement(s)})}if(!t.length)return!1;let n=i.state.phrase("replaced $ matches",t.length)+".";return i.dispatch({changes:t,effects:A.announce.of(n),userEvent:"input.replace.all"}),!0});function Il(i){return i.state.facet(Pn).createPanel(i)}function Kr(i,e){var t,n,s,o,r;let l=i.selection.main,a=l.empty||l.to>l.from+100?"":i.sliceDoc(l.from,l.to);if(e&&!a)return e;let h=i.facet(Pn);return new Vf({search:((t=e==null?void 0:e.literal)!==null&&t!==void 0?t:h.literal)?a:a.replace(/\n/g,"\\n"),caseSensitive:(n=e==null?void 0:e.caseSensitive)!==null&&n!==void 0?n:h.caseSensitive,literal:(s=e==null?void 0:e.literal)!==null&&s!==void 0?s:h.literal,regexp:(o=e==null?void 0:e.regexp)!==null&&o!==void 0?o:h.regexp,wholeWord:(r=e==null?void 0:e.wholeWord)!==null&&r!==void 0?r:h.wholeWord})}function $f(i){let e=eo(i,Il);return e&&e.dom.querySelector("[main-field]")}function zf(i){let e=$f(i);e&&e==i.root.activeElement&&e.select()}const Kf=i=>{let e=i.state.field(Et,!1);if(e&&e.panel){let t=$f(i);if(t&&t!=i.root.activeElement){let n=Kr(i.state,e.query.spec);n.valid&&i.dispatch({effects:di.of(n)}),t.focus(),t.select()}}else i.dispatch({effects:[Rl.of(!0),e?di.of(Kr(i.state,e.query.spec)):N.appendConfig.of(Mw)]});return!0},jf=i=>{let e=i.state.field(Et,!1);if(!e||!e.panel)return!1;let t=eo(i,Il);return t&&t.dom.contains(i.root.activeElement)&&i.focus(),i.dispatch({effects:Rl.of(!1)}),!0},Sw=[{key:"Mod-f",run:Kf,scope:"editor search-panel"},{key:"F3",run:Ps,shift:Ws,scope:"editor search-panel",preventDefault:!0},{key:"Mod-g",run:Ps,shift:Ws,scope:"editor search-panel",preventDefault:!0},{key:"Escape",run:jf,scope:"editor search-panel"},{key:"Mod-Shift-l",run:kw},{key:"Mod-Alt-g",run:ew},{key:"Mod-d",run:uw,preventDefault:!0}];class Cw{constructor(e){this.view=e;let t=this.query=e.state.field(Et).query.spec;this.commit=this.commit.bind(this),this.searchField=K("input",{value:t.search,placeholder:Te(e,"Find"),"aria-label":Te(e,"Find"),class:"cm-textfield",name:"search",form:"","main-field":"true",onchange:this.commit,onkeyup:this.commit}),this.replaceField=K("input",{value:t.replace,placeholder:Te(e,"Replace"),"aria-label":Te(e,"Replace"),class:"cm-textfield",name:"replace",form:"",onchange:this.commit,onkeyup:this.commit}),this.caseField=K("input",{type:"checkbox",name:"case",form:"",checked:t.caseSensitive,onchange:this.commit}),this.reField=K("input",{type:"checkbox",name:"re",form:"",checked:t.regexp,onchange:this.commit}),this.wordField=K("input",{type:"checkbox",name:"word",form:"",checked:t.wholeWord,onchange:this.commit});function n(s,o,r){return K("button",{class:"cm-button",name:s,onclick:o,type:"button"},r)}this.dom=K("div",{onkeydown:s=>this.keydown(s),class:"cm-search"},[this.searchField,n("next",()=>Ps(e),[Te(e,"next")]),n("prev",()=>Ws(e),[Te(e,"previous")]),n("select",()=>xw(e),[Te(e,"all")]),K("label",null,[this.caseField,Te(e,"match case")]),K("label",null,[this.reField,Te(e,"regexp")]),K("label",null,[this.wordField,Te(e,"by word")]),...e.state.readOnly?[]:[K("br"),this.replaceField,n("replace",()=>Ah(e),[Te(e,"replace")]),n("replaceAll",()=>_w(e),[Te(e,"replace all")])],K("button",{name:"close",onclick:()=>jf(e),"aria-label":Te(e,"close"),type:"button"},["×"])])}commit(){let e=new Vf({search:this.searchField.value,caseSensitive:this.caseField.checked,regexp:this.reField.checked,wholeWord:this.wordField.checked,replace:this.replaceField.value});e.eq(this.query)||(this.query=e,this.view.dispatch({effects:di.of(e)}))}keydown(e){Cg(this.view,e,"search-panel")?e.preventDefault():e.keyCode==13&&e.target==this.searchField?(e.preventDefault(),(e.shiftKey?Ws:Ps)(this.view)):e.keyCode==13&&e.target==this.replaceField&&(e.preventDefault(),Ah(this.view))}update(e){for(let t of e.transactions)for(let n of t.effects)n.is(di)&&!n.value.eq(this.query)&&this.setQuery(n.value)}setQuery(e){this.query=e,this.searchField.value=e.search,this.replaceField.value=e.replace,this.caseField.checked=e.caseSensitive,this.reField.checked=e.regexp,this.wordField.checked=e.wholeWord}mount(){this.searchField.select()}get pos(){return 80}get top(){return this.view.state.facet(Pn).top}}function Te(i,e){return i.state.phrase(e)}const Ui=30,Gi=/[\s\.,:;?!]/;function Nl(i,{from:e,to:t}){let n=i.state.doc.lineAt(e),s=i.state.doc.lineAt(t).to,o=Math.max(n.from,e-Ui),r=Math.min(s,t+Ui),l=i.state.sliceDoc(o,r);if(o!=n.from){for(let a=0;a<Ui;a++)if(!Gi.test(l[a+1])&&Gi.test(l[a])){l=l.slice(a);break}}if(r!=s){for(let a=l.length-1;a>l.length-Ui;a--)if(!Gi.test(l[a-1])&&Gi.test(l[a])){l=l.slice(0,a);break}}return A.announce.of(`${i.state.phrase("current match")}. ${l} ${i.state.phrase("on line")} ${n.number}.`)}const Aw=A.baseTheme({".cm-panel.cm-search":{padding:"2px 6px 4px",position:"relative","& [name=close]":{position:"absolute",top:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:0,margin:0},"& input, & button, & label":{margin:".2em .6em .2em 0"},"& input[type=checkbox]":{marginRight:".2em"},"& label":{fontSize:"80%",whiteSpace:"pre"}},"&light .cm-searchMatch":{backgroundColor:"#ffff0054"},"&dark .cm-searchMatch":{backgroundColor:"#00ffff8a"},"&light .cm-searchMatch-selected":{backgroundColor:"#ff6a0054"},"&dark .cm-searchMatch-selected":{backgroundColor:"#ff00ff8a"}}),Mw=[Et,yt.low(vw),Aw];class Uf{constructor(e,t,n,s){this.state=e,this.pos=t,this.explicit=n,this.view=s,this.abortListeners=[],this.abortOnDocChange=!1}tokenBefore(e){let t=me(this.state).resolveInner(this.pos,-1);for(;t&&e.indexOf(t.name)<0;)t=t.parent;return t?{from:t.from,to:this.pos,text:this.state.sliceDoc(t.from,this.pos),type:t.type}:null}matchBefore(e){let t=this.state.doc.lineAt(this.pos),n=Math.max(t.from,this.pos-250),s=t.text.slice(n-t.from,this.pos-t.from),o=s.search(Gf(e,!1));return o<0?null:{from:n+o,to:this.pos,text:s.slice(o)}}get aborted(){return this.abortListeners==null}addEventListener(e,t,n){e=="abort"&&this.abortListeners&&(this.abortListeners.push(t),n&&n.onDocChange&&(this.abortOnDocChange=!0))}}function Mh(i){let e=Object.keys(i).join(""),t=/\w/.test(e);return t&&(e=e.replace(/\w/g,"")),`[${t?"\\w":""}${e.replace(/[^\w\s]/g,"\\$&")}]`}function Ew(i){let e=Object.create(null),t=Object.create(null);for(let{label:s}of i){e[s[0]]=!0;for(let o=1;o<s.length;o++)t[s[o]]=!0}let n=Mh(e)+Mh(t)+"*$";return[new RegExp("^"+n),new RegExp(n)]}function Tw(i){let e=i.map(s=>typeof s=="string"?{label:s}:s),[t,n]=e.every(s=>/^\w+$/.test(s.label))?[/\w*$/,/\w+$/]:Ew(e);return s=>{let o=s.matchBefore(n);return o||s.explicit?{from:o?o.from:s.pos,options:e,validFor:t}:null}}class Eh{constructor(e,t,n,s){this.completion=e,this.source=t,this.match=n,this.score=s}}function Jt(i){return i.selection.main.from}function Gf(i,e){var t;let{source:n}=i,s=e&&n[0]!="^",o=n[n.length-1]!="$";return!s&&!o?i:new RegExp(`${s?"^":""}(?:${n})${o?"$":""}`,(t=i.flags)!==null&&t!==void 0?t:i.ignoreCase?"i":"")}const Yf=wt.define();function Lw(i,e,t,n){let{main:s}=i.selection,o=t-s.from,r=n-s.from;return{...i.changeByRange(l=>{if(l!=s&&t!=n&&i.sliceDoc(l.from+o,l.from+r)!=i.sliceDoc(t,n))return{range:l};let a=i.toText(e);return{changes:{from:l.from+o,to:n==s.from?l.to:l.from+r,insert:a},range:v.cursor(l.from+o+a.length)}}),scrollIntoView:!0,userEvent:"input.complete"}}const Th=new WeakMap;function Ow(i){if(!Array.isArray(i))return i;let e=Th.get(i);return e||Th.set(i,e=Tw(i)),e}const Fs=N.define(),pi=N.define();class Dw{constructor(e){this.pattern=e,this.chars=[],this.folded=[],this.any=[],this.precise=[],this.byWord=[],this.score=0,this.matched=[];for(let t=0;t<e.length;){let n=ke(e,t),s=it(n);this.chars.push(n);let o=e.slice(t,t+s),r=o.toUpperCase();this.folded.push(ke(r==o?o.toLowerCase():r,0)),t+=s}this.astral=e.length!=this.chars.length}ret(e,t){return this.score=e,this.matched=t,this}match(e){if(this.pattern.length==0)return this.ret(-100,[]);if(e.length<this.pattern.length)return null;let{chars:t,folded:n,any:s,precise:o,byWord:r}=this;if(t.length==1){let k=ke(e,0),w=it(k),x=w==e.length?0:-100;if(k!=t[0])if(k==n[0])x+=-200;else return null;return this.ret(x,[0,w])}let l=e.indexOf(this.pattern);if(l==0)return this.ret(e.length==this.pattern.length?0:-100,[0,this.pattern.length]);let a=t.length,h=0;if(l<0){for(let k=0,w=Math.min(e.length,200);k<w&&h<a;){let x=ke(e,k);(x==t[h]||x==n[h])&&(s[h++]=k),k+=it(x)}if(h<a)return null}let c=0,u=0,f=!1,d=0,p=-1,m=-1,g=/[a-z]/.test(e),b=!0;for(let k=0,w=Math.min(e.length,200),x=0;k<w&&u<a;){let y=ke(e,k);l<0&&(c<a&&y==t[c]&&(o[c++]=k),d<a&&(y==t[d]||y==n[d]?(d==0&&(p=k),m=k+1,d++):d=0));let _,S=y<255?y>=48&&y<=57||y>=97&&y<=122?2:y>=65&&y<=90?1:0:(_=ll(y))!=_.toLowerCase()?1:_!=_.toUpperCase()?2:0;(!k||S==1&&g||x==0&&S!=0)&&(t[u]==y||n[u]==y&&(f=!0)?r[u++]=k:r.length&&(b=!1)),x=S,k+=it(y)}return u==a&&r[0]==0&&b?this.result(-100+(f?-200:0),r,e):d==a&&p==0?this.ret(-200-e.length+(m==e.length?0:-100),[0,m]):l>-1?this.ret(-700-e.length,[l,l+this.pattern.length]):d==a?this.ret(-900-e.length,[p,m]):u==a?this.result(-100+(f?-200:0)+-700+(b?0:-1100),r,e):t.length==2?null:this.result((s[0]?-700:0)+-200+-1100,s,e)}result(e,t,n){let s=[],o=0;for(let r of t){let l=r+(this.astral?it(ke(n,r)):1);o&&s[o-1]==r?s[o-1]=l:(s[o++]=r,s[o++]=l)}return this.ret(e-n.length,s)}}class Bw{constructor(e){this.pattern=e,this.matched=[],this.score=0,this.folded=e.toLowerCase()}match(e){if(e.length<this.pattern.length)return null;let t=e.slice(0,this.pattern.length),n=t==this.pattern?0:t.toLowerCase()==this.folded?-200:null;return n==null?null:(this.matched=[0,t.length],this.score=n+(e.length==this.pattern.length?0:-100),this)}}const se=T.define({combine(i){return ft(i,{activateOnTyping:!0,activateOnCompletion:()=>!1,activateOnTypingDelay:100,selectOnOpen:!0,override:null,closeOnBlur:!0,maxRenderedOptions:100,defaultKeymap:!0,tooltipClass:()=>"",optionClass:()=>"",aboveCursor:!1,icons:!0,addToOptions:[],positionInfo:Rw,filterStrict:!1,compareCompletions:(e,t)=>(e.sortText||e.label).localeCompare(t.sortText||t.label),interactionDelay:75,updateSyncTime:100},{defaultKeymap:(e,t)=>e&&t,closeOnBlur:(e,t)=>e&&t,icons:(e,t)=>e&&t,tooltipClass:(e,t)=>n=>Lh(e(n),t(n)),optionClass:(e,t)=>n=>Lh(e(n),t(n)),addToOptions:(e,t)=>e.concat(t),filterStrict:(e,t)=>e||t})}});function Lh(i,e){return i?e?i+" "+e:i:e}function Rw(i,e,t,n,s,o){let r=i.textDirection==j.RTL,l=r,a=!1,h="top",c,u,f=e.left-s.left,d=s.right-e.right,p=n.right-n.left,m=n.bottom-n.top;if(l&&f<Math.min(p,d)?l=!1:!l&&d<Math.min(p,f)&&(l=!0),p<=(l?f:d))c=Math.max(s.top,Math.min(t.top,s.bottom-m))-e.top,u=Math.min(400,l?f:d);else{a=!0,u=Math.min(400,(r?e.right:s.right-e.left)-30);let k=s.bottom-e.bottom;k>=m||k>e.top?c=t.bottom-e.top:(h="bottom",c=e.bottom-t.top)}let g=(e.bottom-e.top)/o.offsetHeight,b=(e.right-e.left)/o.offsetWidth;return{style:`${h}: ${c/g}px; max-width: ${u/b}px`,class:"cm-completionInfo-"+(a?r?"left-narrow":"right-narrow":l?"left":"right")}}const Pl=N.define();function Iw(i){let e=i.addToOptions.slice();return i.icons&&e.push({render(t){let n=document.createElement("div");return n.classList.add("cm-completionIcon"),t.type&&n.classList.add(...t.type.split(/\s+/g).map(s=>"cm-completionIcon-"+s)),n.setAttribute("aria-hidden","true"),n},position:20}),e.push({render(t,n,s,o){let r=document.createElement("span");r.className="cm-completionLabel";let l=t.displayLabel||t.label,a=0;for(let h=0;h<o.length;){let c=o[h++],u=o[h++];c>a&&r.appendChild(document.createTextNode(l.slice(a,c)));let f=r.appendChild(document.createElement("span"));f.appendChild(document.createTextNode(l.slice(c,u))),f.className="cm-completionMatchedText",a=u}return a<l.length&&r.appendChild(document.createTextNode(l.slice(a))),r},position:50},{render(t){if(!t.detail)return null;let n=document.createElement("span");return n.className="cm-completionDetail",n.textContent=t.detail,n},position:80}),e.sort((t,n)=>t.position-n.position).map(t=>t.render)}function Ho(i,e,t){if(i<=t)return{from:0,to:i};if(e<0&&(e=0),e<=i>>1){let s=Math.floor(e/t);return{from:s*t,to:(s+1)*t}}let n=Math.ceil((i-e)/t);return{from:i-n*t,to:i-(n-1)*t}}class Nw{constructor(e,t,n){this.view=e,this.stateField=t,this.applyCompletion=n,this.info=null,this.infoDestroy=null,this.placeInfoReq={read:()=>this.measureInfo(),write:a=>this.placeInfo(a),key:this},this.space=null,this.currentClass="";let s=e.state.field(t),{options:o,selected:r}=s.open,l=e.state.facet(se);this.optionContent=Iw(l),this.optionClass=l.optionClass,this.tooltipClass=l.tooltipClass,this.range=Ho(o.length,r,l.maxRenderedOptions),this.dom=document.createElement("div"),this.dom.className="cm-tooltip-autocomplete",this.updateTooltipClass(e.state),this.dom.addEventListener("mousedown",a=>{let{options:h}=e.state.field(t).open;for(let c=a.target,u;c&&c!=this.dom;c=c.parentNode)if(c.nodeName=="LI"&&(u=/-(\d+)$/.exec(c.id))&&+u[1]<h.length){this.applyCompletion(e,h[+u[1]]),a.preventDefault();return}if(a.target==this.list){let c=this.list.classList.contains("cm-completionListIncompleteTop")&&a.clientY<this.list.firstChild.getBoundingClientRect().top?this.range.from-1:this.list.classList.contains("cm-completionListIncompleteBottom")&&a.clientY>this.list.lastChild.getBoundingClientRect().bottom?this.range.to:null;c!=null&&(e.dispatch({effects:Pl.of(c)}),a.preventDefault())}}),this.dom.addEventListener("focusout",a=>{let h=e.state.field(this.stateField,!1);h&&h.tooltip&&e.state.facet(se).closeOnBlur&&a.relatedTarget!=e.contentDOM&&e.dispatch({effects:pi.of(null)})}),this.showOptions(o,s.id)}mount(){this.updateSel()}showOptions(e,t){this.list&&this.list.remove(),this.list=this.dom.appendChild(this.createListBox(e,t,this.range)),this.list.addEventListener("scroll",()=>{this.info&&this.view.requestMeasure(this.placeInfoReq)})}update(e){var t;let n=e.state.field(this.stateField),s=e.startState.field(this.stateField);if(this.updateTooltipClass(e.state),n!=s){let{options:o,selected:r,disabled:l}=n.open;(!s.open||s.open.options!=o)&&(this.range=Ho(o.length,r,e.state.facet(se).maxRenderedOptions),this.showOptions(o,n.id)),this.updateSel(),l!=((t=s.open)===null||t===void 0?void 0:t.disabled)&&this.dom.classList.toggle("cm-tooltip-autocomplete-disabled",!!l)}}updateTooltipClass(e){let t=this.tooltipClass(e);if(t!=this.currentClass){for(let n of this.currentClass.split(" "))n&&this.dom.classList.remove(n);for(let n of t.split(" "))n&&this.dom.classList.add(n);this.currentClass=t}}positioned(e){this.space=e,this.info&&this.view.requestMeasure(this.placeInfoReq)}updateSel(){let e=this.view.state.field(this.stateField),t=e.open;(t.selected>-1&&t.selected<this.range.from||t.selected>=this.range.to)&&(this.range=Ho(t.options.length,t.selected,this.view.state.facet(se).maxRenderedOptions),this.showOptions(t.options,e.id));let n=this.updateSelectedOption(t.selected);if(n){this.destroyInfo();let{completion:s}=t.options[t.selected],{info:o}=s;if(!o)return;let r=typeof o=="string"?document.createTextNode(o):o(s);if(!r)return;"then"in r?r.then(l=>{l&&this.view.state.field(this.stateField,!1)==e&&this.addInfoPane(l,s)}).catch(l=>Ce(this.view.state,l,"completion info")):(this.addInfoPane(r,s),n.setAttribute("aria-describedby",this.info.id))}}addInfoPane(e,t){this.destroyInfo();let n=this.info=document.createElement("div");if(n.className="cm-tooltip cm-completionInfo",n.id="cm-completionInfo-"+Math.floor(Math.random()*65535).toString(16),e.nodeType!=null)n.appendChild(e),this.infoDestroy=null;else{let{dom:s,destroy:o}=e;n.appendChild(s),this.infoDestroy=o||null}this.dom.appendChild(n),this.view.requestMeasure(this.placeInfoReq)}updateSelectedOption(e){let t=null;for(let n=this.list.firstChild,s=this.range.from;n;n=n.nextSibling,s++)n.nodeName!="LI"||!n.id?s--:s==e?n.hasAttribute("aria-selected")||(n.setAttribute("aria-selected","true"),t=n):n.hasAttribute("aria-selected")&&(n.removeAttribute("aria-selected"),n.removeAttribute("aria-describedby"));return t&&Ww(this.list,t),t}measureInfo(){let e=this.dom.querySelector("[aria-selected]");if(!e||!this.info)return null;let t=this.dom.getBoundingClientRect(),n=this.info.getBoundingClientRect(),s=e.getBoundingClientRect(),o=this.space;if(!o){let r=this.dom.ownerDocument.documentElement;o={left:0,top:0,right:r.clientWidth,bottom:r.clientHeight}}return s.top>Math.min(o.bottom,t.bottom)-10||s.bottom<Math.max(o.top,t.top)+10?null:this.view.state.facet(se).positionInfo(this.view,t,s,n,o,this.dom)}placeInfo(e){this.info&&(e?(e.style&&(this.info.style.cssText=e.style),this.info.className="cm-tooltip cm-completionInfo "+(e.class||"")):this.info.style.cssText="top: -1e6px")}createListBox(e,t,n){const s=document.createElement("ul");s.id=t,s.setAttribute("role","listbox"),s.setAttribute("aria-expanded","true"),s.setAttribute("aria-label",this.view.state.phrase("Completions")),s.addEventListener("mousedown",r=>{r.target==s&&r.preventDefault()});let o=null;for(let r=n.from;r<n.to;r++){let{completion:l,match:a}=e[r],{section:h}=l;if(h){let f=typeof h=="string"?h:h.name;if(f!=o&&(r>n.from||n.from==0))if(o=f,typeof h!="string"&&h.header)s.appendChild(h.header(h));else{let d=s.appendChild(document.createElement("completion-section"));d.textContent=f}}const c=s.appendChild(document.createElement("li"));c.id=t+"-"+r,c.setAttribute("role","option");let u=this.optionClass(l);u&&(c.className=u);for(let f of this.optionContent){let d=f(l,this.view.state,this.view,a);d&&c.appendChild(d)}}return n.from&&s.classList.add("cm-completionListIncompleteTop"),n.to<e.length&&s.classList.add("cm-completionListIncompleteBottom"),s}destroyInfo(){this.info&&(this.infoDestroy&&this.infoDestroy(),this.info.remove(),this.info=null)}destroy(){this.destroyInfo()}}function Pw(i,e){return t=>new Nw(t,i,e)}function Ww(i,e){let t=i.getBoundingClientRect(),n=e.getBoundingClientRect(),s=t.height/i.offsetHeight;n.top<t.top?i.scrollTop-=(t.top-n.top)/s:n.bottom>t.bottom&&(i.scrollTop+=(n.bottom-t.bottom)/s)}function Oh(i){return(i.boost||0)*100+(i.apply?10:0)+(i.info?5:0)+(i.type?1:0)}function Fw(i,e){let t=[],n=null,s=null,o=c=>{t.push(c);let{section:u}=c.completion;if(u){n||(n=[]);let f=typeof u=="string"?u:u.name;n.some(d=>d.name==f)||n.push(typeof u=="string"?{name:f}:u)}},r=e.facet(se);for(let c of i)if(c.hasResult()){let u=c.result.getMatch;if(c.result.filter===!1)for(let f of c.result.options)o(new Eh(f,c.source,u?u(f):[],1e9-t.length));else{let f=e.sliceDoc(c.from,c.to),d,p=r.filterStrict?new Bw(f):new Dw(f);for(let m of c.result.options)if(d=p.match(m.label)){let g=m.displayLabel?u?u(m,d.matched):[]:d.matched,b=d.score+(m.boost||0);if(o(new Eh(m,c.source,g,b)),typeof m.section=="object"&&m.section.rank==="dynamic"){let{name:k}=m.section;s||(s=Object.create(null)),s[k]=Math.max(b,s[k]||-1e9)}}}}if(n){let c=Object.create(null),u=0,f=(d,p)=>(d.rank==="dynamic"&&p.rank==="dynamic"?s[p.name]-s[d.name]:0)||(typeof d.rank=="number"?d.rank:1e9)-(typeof p.rank=="number"?p.rank:1e9)||(d.name<p.name?-1:1);for(let d of n.sort(f))u-=1e5,c[d.name]=u;for(let d of t){let{section:p}=d.completion;p&&(d.score+=c[typeof p=="string"?p:p.name])}}let l=[],a=null,h=r.compareCompletions;for(let c of t.sort((u,f)=>f.score-u.score||h(u.completion,f.completion))){let u=c.completion;!a||a.label!=u.label||a.detail!=u.detail||a.type!=null&&u.type!=null&&a.type!=u.type||a.apply!=u.apply||a.boost!=u.boost?l.push(c):Oh(c.completion)>Oh(a)&&(l[l.length-1]=c),a=c.completion}return l}class pn{constructor(e,t,n,s,o,r){this.options=e,this.attrs=t,this.tooltip=n,this.timestamp=s,this.selected=o,this.disabled=r}setSelected(e,t){return e==this.selected||e>=this.options.length?this:new pn(this.options,Dh(t,e),this.tooltip,this.timestamp,e,this.disabled)}static build(e,t,n,s,o,r){if(s&&!r&&e.some(h=>h.isPending))return s.setDisabled();let l=Fw(e,t);if(!l.length)return s&&e.some(h=>h.isPending)?s.setDisabled():null;let a=t.facet(se).selectOnOpen?0:-1;if(s&&s.selected!=a&&s.selected!=-1){let h=s.options[s.selected].completion;for(let c=0;c<l.length;c++)if(l[c].completion==h){a=c;break}}return new pn(l,Dh(n,a),{pos:e.reduce((h,c)=>c.hasResult()?Math.min(h,c.from):h,1e8),create:Kw,above:o.aboveCursor},s?s.timestamp:Date.now(),a,!1)}map(e){return new pn(this.options,this.attrs,{...this.tooltip,pos:e.mapPos(this.tooltip.pos)},this.timestamp,this.selected,this.disabled)}setDisabled(){return new pn(this.options,this.attrs,this.tooltip,this.timestamp,this.selected,!0)}}class Hs{constructor(e,t,n){this.active=e,this.id=t,this.open=n}static start(){return new Hs($w,"cm-ac-"+Math.floor(Math.random()*2e6).toString(36),null)}update(e){let{state:t}=e,n=t.facet(se),o=(n.override||t.languageDataAt("autocomplete",Jt(t)).map(Ow)).map(a=>(this.active.find(c=>c.source==a)||new Pe(a,this.active.some(c=>c.state!=0)?1:0)).update(e,n));o.length==this.active.length&&o.every((a,h)=>a==this.active[h])&&(o=this.active);let r=this.open,l=e.effects.some(a=>a.is(Wl));r&&e.docChanged&&(r=r.map(e.changes)),e.selection||o.some(a=>a.hasResult()&&e.changes.touchesRange(a.from,a.to))||!Hw(o,this.active)||l?r=pn.build(o,t,this.id,r,n,l):r&&r.disabled&&!o.some(a=>a.isPending)&&(r=null),!r&&o.every(a=>!a.isPending)&&o.some(a=>a.hasResult())&&(o=o.map(a=>a.hasResult()?new Pe(a.source,0):a));for(let a of e.effects)a.is(Pl)&&(r=r&&r.setSelected(a.value,this.id));return o==this.active&&r==this.open?this:new Hs(o,this.id,r)}get tooltip(){return this.open?this.open.tooltip:null}get attrs(){return this.open?this.open.attrs:this.active.length?Vw:qw}}function Hw(i,e){if(i==e)return!0;for(let t=0,n=0;;){for(;t<i.length&&!i[t].hasResult();)t++;for(;n<e.length&&!e[n].hasResult();)n++;let s=t==i.length,o=n==e.length;if(s||o)return s==o;if(i[t++].result!=e[n++].result)return!1}}const Vw={"aria-autocomplete":"list"},qw={};function Dh(i,e){let t={"aria-autocomplete":"list","aria-haspopup":"listbox","aria-controls":i};return e>-1&&(t["aria-activedescendant"]=i+"-"+e),t}const $w=[];function Jf(i,e){if(i.isUserEvent("input.complete")){let n=i.annotation(Yf);if(n&&e.activateOnCompletion(n))return 12}let t=i.isUserEvent("input.type");return t&&e.activateOnTyping?5:t?1:i.isUserEvent("delete.backward")?2:i.selection?8:i.docChanged?16:0}class Pe{constructor(e,t,n=!1){this.source=e,this.state=t,this.explicit=n}hasResult(){return!1}get isPending(){return this.state==1}update(e,t){let n=Jf(e,t),s=this;(n&8||n&16&&this.touches(e))&&(s=new Pe(s.source,0)),n&4&&s.state==0&&(s=new Pe(this.source,1)),s=s.updateFor(e,n);for(let o of e.effects)if(o.is(Fs))s=new Pe(s.source,1,o.value);else if(o.is(pi))s=new Pe(s.source,0);else if(o.is(Wl))for(let r of o.value)r.source==s.source&&(s=r);return s}updateFor(e,t){return this.map(e.changes)}map(e){return this}touches(e){return e.changes.touchesRange(Jt(e.state))}}class vn extends Pe{constructor(e,t,n,s,o,r){super(e,3,t),this.limit=n,this.result=s,this.from=o,this.to=r}hasResult(){return!0}updateFor(e,t){var n;if(!(t&3))return this.map(e.changes);let s=this.result;s.map&&!e.changes.empty&&(s=s.map(s,e.changes));let o=e.changes.mapPos(this.from),r=e.changes.mapPos(this.to,1),l=Jt(e.state);if(l>r||!s||t&2&&(Jt(e.startState)==this.from||l<this.limit))return new Pe(this.source,t&4?1:0);let a=e.changes.mapPos(this.limit);return zw(s.validFor,e.state,o,r)?new vn(this.source,this.explicit,a,s,o,r):s.update&&(s=s.update(s,o,r,new Uf(e.state,l,!1)))?new vn(this.source,this.explicit,a,s,s.from,(n=s.to)!==null&&n!==void 0?n:Jt(e.state)):new Pe(this.source,1,this.explicit)}map(e){if(e.empty)return this;let t=this.result.map?this.result.map(this.result,e):this.result;return t?new vn(this.source,this.explicit,e.mapPos(this.limit),t,e.mapPos(this.from),e.mapPos(this.to,1)):new Pe(this.source,0)}touches(e){return e.changes.touchesRange(this.from,this.to)}}function zw(i,e,t,n){if(!i)return!1;let s=e.sliceDoc(t,n);return typeof i=="function"?i(s,t,n,e):Gf(i,!0).test(s)}const Wl=N.define({map(i,e){return i.map(t=>t.map(e))}}),_e=te.define({create(){return Hs.start()},update(i,e){return i.update(e)},provide:i=>[_l.from(i,e=>e.tooltip),A.contentAttributes.from(i,e=>e.attrs)]});function Fl(i,e){const t=e.completion.apply||e.completion.label;let n=i.state.field(_e).active.find(s=>s.source==e.source);return n instanceof vn?(typeof t=="string"?i.dispatch({...Lw(i.state,t,n.from,n.to),annotations:Yf.of(e.completion)}):t(i,e.completion,n.from,n.to),!0):!1}const Kw=Pw(_e,Fl);function Yi(i,e="option"){return t=>{let n=t.state.field(_e,!1);if(!n||!n.open||n.open.disabled||Date.now()-n.open.timestamp<t.state.facet(se).interactionDelay)return!1;let s=1,o;e=="page"&&(o=Iu(t,n.open.tooltip))&&(s=Math.max(2,Math.floor(o.dom.offsetHeight/o.dom.querySelector("li").offsetHeight)-1));let{length:r}=n.open.options,l=n.open.selected>-1?n.open.selected+s*(i?1:-1):i?0:r-1;return l<0?l=e=="page"?0:r-1:l>=r&&(l=e=="page"?r-1:0),t.dispatch({effects:Pl.of(l)}),!0}}const jr=i=>{let e=i.state.field(_e,!1);return i.state.readOnly||!e||!e.open||e.open.selected<0||e.open.disabled||Date.now()-e.open.timestamp<i.state.facet(se).interactionDelay?!1:Fl(i,e.open.options[e.open.selected])},Vo=i=>i.state.field(_e,!1)?(i.dispatch({effects:Fs.of(!0)}),!0):!1,jw=i=>{let e=i.state.field(_e,!1);return!e||!e.active.some(t=>t.state!=0)?!1:(i.dispatch({effects:pi.of(null)}),!0)};class Uw{constructor(e,t){this.active=e,this.context=t,this.time=Date.now(),this.updates=[],this.done=void 0}}const Gw=50,Yw=1e3,Jw=ee.fromClass(class{constructor(i){this.view=i,this.debounceUpdate=-1,this.running=[],this.debounceAccept=-1,this.pendingStart=!1,this.composing=0;for(let e of i.state.field(_e).active)e.isPending&&this.startQuery(e)}update(i){let e=i.state.field(_e),t=i.state.facet(se);if(!i.selectionSet&&!i.docChanged&&i.startState.field(_e)==e)return;let n=i.transactions.some(o=>{let r=Jf(o,t);return r&8||(o.selection||o.docChanged)&&!(r&3)});for(let o=0;o<this.running.length;o++){let r=this.running[o];if(n||r.context.abortOnDocChange&&i.docChanged||r.updates.length+i.transactions.length>Gw&&Date.now()-r.time>Yw){for(let l of r.context.abortListeners)try{l()}catch(a){Ce(this.view.state,a)}r.context.abortListeners=null,this.running.splice(o--,1)}else r.updates.push(...i.transactions)}this.debounceUpdate>-1&&clearTimeout(this.debounceUpdate),i.transactions.some(o=>o.effects.some(r=>r.is(Fs)))&&(this.pendingStart=!0);let s=this.pendingStart?50:t.activateOnTypingDelay;if(this.debounceUpdate=e.active.some(o=>o.isPending&&!this.running.some(r=>r.active.source==o.source))?setTimeout(()=>this.startUpdate(),s):-1,this.composing!=0)for(let o of i.transactions)o.isUserEvent("input.type")?this.composing=2:this.composing==2&&o.selection&&(this.composing=3)}startUpdate(){this.debounceUpdate=-1,this.pendingStart=!1;let{state:i}=this.view,e=i.field(_e);for(let t of e.active)t.isPending&&!this.running.some(n=>n.active.source==t.source)&&this.startQuery(t);this.running.length&&e.open&&e.open.disabled&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(se).updateSyncTime))}startQuery(i){let{state:e}=this.view,t=Jt(e),n=new Uf(e,t,i.explicit,this.view),s=new Uw(i,n);this.running.push(s),Promise.resolve(i.source(n)).then(o=>{s.context.aborted||(s.done=o||null,this.scheduleAccept())},o=>{this.view.dispatch({effects:pi.of(null)}),Ce(this.view.state,o)})}scheduleAccept(){this.running.every(i=>i.done!==void 0)?this.accept():this.debounceAccept<0&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(se).updateSyncTime))}accept(){var i;this.debounceAccept>-1&&clearTimeout(this.debounceAccept),this.debounceAccept=-1;let e=[],t=this.view.state.facet(se),n=this.view.state.field(_e);for(let s=0;s<this.running.length;s++){let o=this.running[s];if(o.done===void 0)continue;if(this.running.splice(s--,1),o.done){let l=Jt(o.updates.length?o.updates[0].startState:this.view.state),a=Math.min(l,o.done.from+(o.active.explicit?0:1)),h=new vn(o.active.source,o.active.explicit,a,o.done,o.done.from,(i=o.done.to)!==null&&i!==void 0?i:l);for(let c of o.updates)h=h.update(c,t);if(h.hasResult()){e.push(h);continue}}let r=n.active.find(l=>l.source==o.active.source);if(r&&r.isPending)if(o.done==null){let l=new Pe(o.active.source,0);for(let a of o.updates)l=l.update(a,t);l.isPending||e.push(l)}else this.startQuery(r)}(e.length||n.open&&n.open.disabled)&&this.view.dispatch({effects:Wl.of(e)})}},{eventHandlers:{blur(i){let e=this.view.state.field(_e,!1);if(e&&e.tooltip&&this.view.state.facet(se).closeOnBlur){let t=e.open&&Iu(this.view,e.open.tooltip);(!t||!t.dom.contains(i.relatedTarget))&&setTimeout(()=>this.view.dispatch({effects:pi.of(null)}),10)}},compositionstart(){this.composing=1},compositionend(){this.composing==3&&setTimeout(()=>this.view.dispatch({effects:Fs.of(!1)}),20),this.composing=0}}}),Xw=typeof navigator=="object"&&/Win/.test(navigator.platform),Qw=yt.highest(A.domEventHandlers({keydown(i,e){let t=e.state.field(_e,!1);if(!t||!t.open||t.open.disabled||t.open.selected<0||!i.key||i.key.length>1||i.ctrlKey&&!(Xw&&i.altKey)||i.metaKey)return!1;let n=t.open.options[t.open.selected],s=t.active.find(r=>r.source==n.source),o=n.completion.commitCharacters||s.result.commitCharacters;return o&&o.indexOf(i.key)>-1&&Fl(e,n),!1}})),Zw=A.baseTheme({".cm-tooltip.cm-tooltip-autocomplete":{"& > ul":{fontFamily:"monospace",whiteSpace:"nowrap",overflow:"hidden auto",maxWidth_fallback:"700px",maxWidth:"min(700px, 95vw)",minWidth:"250px",maxHeight:"10em",height:"100%",listStyle:"none",margin:0,padding:0,"& > li, & > completion-section":{padding:"1px 3px",lineHeight:1.2},"& > li":{overflowX:"hidden",textOverflow:"ellipsis",cursor:"pointer"},"& > completion-section":{display:"list-item",borderBottom:"1px solid silver",paddingLeft:"0.5em",opacity:.7}}},"&light .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#17c",color:"white"},"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#777"},"&dark .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#347",color:"white"},"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#444"},".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after":{content:'"···"',opacity:.5,display:"block",textAlign:"center",cursor:"pointer"},".cm-tooltip.cm-completionInfo":{position:"absolute",padding:"3px 9px",width:"max-content",maxWidth:"400px",boxSizing:"border-box",whiteSpace:"pre-line"},".cm-completionInfo.cm-completionInfo-left":{right:"100%"},".cm-completionInfo.cm-completionInfo-right":{left:"100%"},".cm-completionInfo.cm-completionInfo-left-narrow":{right:"30px"},".cm-completionInfo.cm-completionInfo-right-narrow":{left:"30px"},"&light .cm-snippetField":{backgroundColor:"#00000022"},"&dark .cm-snippetField":{backgroundColor:"#ffffff22"},".cm-snippetFieldPosition":{verticalAlign:"text-top",width:0,height:"1.15em",display:"inline-block",margin:"0 -0.7px -.7em",borderLeft:"1.4px dotted #888"},".cm-completionMatchedText":{textDecoration:"underline"},".cm-completionDetail":{marginLeft:"0.5em",fontStyle:"italic"},".cm-completionIcon":{fontSize:"90%",width:".8em",display:"inline-block",textAlign:"center",paddingRight:".6em",opacity:"0.6",boxSizing:"content-box"},".cm-completionIcon-function, .cm-completionIcon-method":{"&:after":{content:"'ƒ'"}},".cm-completionIcon-class":{"&:after":{content:"'○'"}},".cm-completionIcon-interface":{"&:after":{content:"'◌'"}},".cm-completionIcon-variable":{"&:after":{content:"'𝑥'"}},".cm-completionIcon-constant":{"&:after":{content:"'𝐶'"}},".cm-completionIcon-type":{"&:after":{content:"'𝑡'"}},".cm-completionIcon-enum":{"&:after":{content:"'∪'"}},".cm-completionIcon-property":{"&:after":{content:"'□'"}},".cm-completionIcon-keyword":{"&:after":{content:"'🔑︎'"}},".cm-completionIcon-namespace":{"&:after":{content:"'▢'"}},".cm-completionIcon-text":{"&:after":{content:"'abc'",fontSize:"50%",verticalAlign:"middle"}}}),mi={brackets:["(","[","{","'",'"'],before:")]}:;>",stringPrefixes:[]},jt=N.define({map(i,e){let t=e.mapPos(i,-1,we.TrackAfter);return t??void 0}}),Hl=new class extends Tt{};Hl.startSide=1;Hl.endSide=-1;const Xf=te.define({create(){return P.empty},update(i,e){if(i=i.map(e.changes),e.selection){let t=e.state.doc.lineAt(e.selection.main.head);i=i.update({filter:n=>n>=t.from&&n<=t.to})}for(let t of e.effects)t.is(jt)&&(i=i.update({add:[Hl.range(t.value,t.value+1)]}));return i}});function e1(){return[n1,Xf]}const qo="()[]{}<>«»»«［］｛｝";function Qf(i){for(let e=0;e<qo.length;e+=2)if(qo.charCodeAt(e)==i)return qo.charAt(e+1);return ll(i<128?i:i+1)}function Zf(i,e){return i.languageDataAt("closeBrackets",e)[0]||mi}const t1=typeof navigator=="object"&&/Android\b/.test(navigator.userAgent),n1=A.inputHandler.of((i,e,t,n)=>{if((t1?i.composing:i.compositionStarted)||i.state.readOnly)return!1;let s=i.state.selection.main;if(n.length>2||n.length==2&&it(ke(n,0))==1||e!=s.from||t!=s.to)return!1;let o=o1(i.state,n);return o?(i.dispatch(o),!0):!1}),i1=({state:i,dispatch:e})=>{if(i.readOnly)return!1;let n=Zf(i,i.selection.main.head).brackets||mi.brackets,s=null,o=i.changeByRange(r=>{if(r.empty){let l=r1(i.doc,r.head);for(let a of n)if(a==l&&ho(i.doc,r.head)==Qf(ke(a,0)))return{changes:{from:r.head-a.length,to:r.head+a.length},range:v.cursor(r.head-a.length)}}return{range:s=r}});return s||e(i.update(o,{scrollIntoView:!0,userEvent:"delete.backward"})),!s},s1=[{key:"Backspace",run:i1}];function o1(i,e){let t=Zf(i,i.selection.main.head),n=t.brackets||mi.brackets;for(let s of n){let o=Qf(ke(s,0));if(e==s)return o==s?h1(i,s,n.indexOf(s+s+s)>-1,t):l1(i,s,o,t.before||mi.before);if(e==o&&ed(i,i.selection.main.from))return a1(i,s,o)}return null}function ed(i,e){let t=!1;return i.field(Xf).between(0,i.doc.length,n=>{n==e&&(t=!0)}),t}function ho(i,e){let t=i.sliceString(e,e+2);return t.slice(0,it(ke(t,0)))}function r1(i,e){let t=i.sliceString(e-2,e);return it(ke(t,0))==t.length?t:t.slice(1)}function l1(i,e,t,n){let s=null,o=i.changeByRange(r=>{if(!r.empty)return{changes:[{insert:e,from:r.from},{insert:t,from:r.to}],effects:jt.of(r.to+e.length),range:v.range(r.anchor+e.length,r.head+e.length)};let l=ho(i.doc,r.head);return!l||/\s/.test(l)||n.indexOf(l)>-1?{changes:{insert:e+t,from:r.head},effects:jt.of(r.head+e.length),range:v.cursor(r.head+e.length)}:{range:s=r}});return s?null:i.update(o,{scrollIntoView:!0,userEvent:"input.type"})}function a1(i,e,t){let n=null,s=i.changeByRange(o=>o.empty&&ho(i.doc,o.head)==t?{changes:{from:o.head,to:o.head+t.length,insert:t},range:v.cursor(o.head+t.length)}:n={range:o});return n?null:i.update(s,{scrollIntoView:!0,userEvent:"input.type"})}function h1(i,e,t,n){let s=n.stringPrefixes||mi.stringPrefixes,o=null,r=i.changeByRange(l=>{if(!l.empty)return{changes:[{insert:e,from:l.from},{insert:e,from:l.to}],effects:jt.of(l.to+e.length),range:v.range(l.anchor+e.length,l.head+e.length)};let a=l.head,h=ho(i.doc,a),c;if(h==e){if(Bh(i,a))return{changes:{insert:e+e,from:a},effects:jt.of(a+e.length),range:v.cursor(a+e.length)};if(ed(i,a)){let f=t&&i.sliceDoc(a,a+e.length*3)==e+e+e?e+e+e:e;return{changes:{from:a,to:a+f.length,insert:f},range:v.cursor(a+f.length)}}}else{if(t&&i.sliceDoc(a-2*e.length,a)==e+e&&(c=Rh(i,a-2*e.length,s))>-1&&Bh(i,c))return{changes:{insert:e+e+e+e,from:a},effects:jt.of(a+e.length),range:v.cursor(a+e.length)};if(i.charCategorizer(a)(h)!=J.Word&&Rh(i,a,s)>-1&&!c1(i,a,e,s))return{changes:{insert:e+e,from:a},effects:jt.of(a+e.length),range:v.cursor(a+e.length)}}return{range:o=l}});return o?null:i.update(r,{scrollIntoView:!0,userEvent:"input.type"})}function Bh(i,e){let t=me(i).resolveInner(e+1);return t.parent&&t.from==e}function c1(i,e,t,n){let s=me(i).resolveInner(e,-1),o=n.reduce((r,l)=>Math.max(r,l.length),0);for(let r=0;r<5;r++){let l=i.sliceDoc(s.from,Math.min(s.to,s.from+t.length+o)),a=l.indexOf(t);if(!a||a>-1&&n.indexOf(l.slice(0,a))>-1){let c=s.firstChild;for(;c&&c.from==s.from&&c.to-c.from>t.length+a;){if(i.sliceDoc(c.to-t.length,c.to)==t)return!1;c=c.firstChild}return!0}let h=s.to==e&&s.parent;if(!h)break;s=h}return!1}function Rh(i,e,t){let n=i.charCategorizer(e);if(n(i.sliceDoc(e-1,e))!=J.Word)return e;for(let s of t){let o=e-s.length;if(i.sliceDoc(o,e)==s&&n(i.sliceDoc(o-1,o))!=J.Word)return o}return-1}function td(i={}){return[Qw,_e,se.of(i),Jw,u1,Zw]}const nd=[{key:"Ctrl-Space",run:Vo},{mac:"Alt-`",run:Vo},{mac:"Alt-i",run:Vo},{key:"Escape",run:jw},{key:"ArrowDown",run:Yi(!0)},{key:"ArrowUp",run:Yi(!1)},{key:"PageDown",run:Yi(!0,"page")},{key:"PageUp",run:Yi(!1,"page")},{key:"Enter",run:jr}],u1=yt.highest(On.computeN([se],i=>i.facet(se).defaultKeymap?[nd]:[]));class Ih{constructor(e,t,n){this.from=e,this.to=t,this.diagnostic=n}}class $t{constructor(e,t,n){this.diagnostics=e,this.panel=t,this.selected=n}static init(e,t,n){let s=n.facet(gi).markerFilter;s&&(e=s(e,n));let o=e.slice().sort((d,p)=>d.from-p.from||d.to-p.to),r=new ut,l=[],a=0,h=n.doc.iter(),c=0,u=n.doc.length;for(let d=0;;){let p=d==o.length?null:o[d];if(!p&&!l.length)break;let m,g;if(l.length)m=a,g=l.reduce((w,x)=>Math.min(w,x.to),p&&p.from>m?p.from:1e8);else{if(m=p.from,m>u)break;g=p.to,l.push(p),d++}for(;d<o.length;){let w=o[d];if(w.from==m&&(w.to>w.from||w.to==m))l.push(w),d++,g=Math.min(w.to,g);else{g=Math.min(w.from,g);break}}g=Math.min(g,u);let b=!1;if(l.some(w=>w.from==m&&(w.to==g||g==u))&&(b=m==g,!b&&g-m<10)){let w=m-(c+h.value.length);w>0&&(h.next(w),c=m);for(let x=m;;){if(x>=g){b=!0;break}if(!h.lineBreak&&c+h.value.length>x)break;x=c+h.value.length,c+=h.value.length,h.next()}}let k=S1(l);if(b)r.add(m,m,L.widget({widget:new v1(k),diagnostics:l.slice()}));else{let w=l.reduce((x,y)=>y.markClass?x+" "+y.markClass:x,"");r.add(m,g,L.mark({class:"cm-lintRange cm-lintRange-"+k+w,diagnostics:l.slice(),inclusiveEnd:l.some(x=>x.to>g)}))}if(a=g,a==u)break;for(let w=0;w<l.length;w++)l[w].to<=a&&l.splice(w--,1)}let f=r.finish();return new $t(f,t,It(f))}}function It(i,e=null,t=0){let n=null;return i.between(t,1e9,(s,o,{spec:r})=>{if(!(e&&r.diagnostics.indexOf(e)<0))if(!n)n=new Ih(s,o,e||r.diagnostics[0]);else{if(r.diagnostics.indexOf(n.diagnostic)<0)return!1;n=new Ih(n.from,o,n.diagnostic)}}),n}function f1(i,e){let t=e.pos,n=e.end||t,s=i.state.facet(gi).hideOn(i,t,n);if(s!=null)return s;let o=i.startState.doc.lineAt(e.pos);return!!(i.effects.some(r=>r.is(id))||i.changes.touchesRange(o.from,Math.max(o.to,n)))}function d1(i,e){return i.field(Oe,!1)?e:e.concat(N.appendConfig.of(C1))}const id=N.define(),Vl=N.define(),sd=N.define(),Oe=te.define({create(){return new $t(L.none,null,null)},update(i,e){if(e.docChanged&&i.diagnostics.size){let t=i.diagnostics.map(e.changes),n=null,s=i.panel;if(i.selected){let o=e.changes.mapPos(i.selected.from,1);n=It(t,i.selected.diagnostic,o)||It(t,null,o)}!t.size&&s&&e.state.facet(gi).autoPanel&&(s=null),i=new $t(t,s,n)}for(let t of e.effects)if(t.is(id)){let n=e.state.facet(gi).autoPanel?t.value.length?bi.open:null:i.panel;i=$t.init(t.value,n,e.state)}else t.is(Vl)?i=new $t(i.diagnostics,t.value?bi.open:null,i.selected):t.is(sd)&&(i=new $t(i.diagnostics,i.panel,t.value));return i},provide:i=>[hi.from(i,e=>e.panel),A.decorations.from(i,e=>e.diagnostics)]}),p1=L.mark({class:"cm-lintRange cm-lintRange-active"});function m1(i,e,t){let{diagnostics:n}=i.state.field(Oe),s,o=-1,r=-1;n.between(e-(t<0?1:0),e+(t>0?1:0),(a,h,{spec:c})=>{if(e>=a&&e<=h&&(a==h||(e>a||t>0)&&(e<h||t<0)))return s=c.diagnostics,o=a,r=h,!1});let l=i.state.facet(gi).tooltipFilter;return s&&l&&(s=l(s,i.state)),s?{pos:o,end:r,above:!0,create(){return{dom:g1(i,s)}}}:null}function g1(i,e){return K("ul",{class:"cm-tooltip-lint"},e.map(t=>rd(i,t,!1)))}const b1=i=>{let e=i.state.field(Oe,!1);(!e||!e.panel)&&i.dispatch({effects:d1(i.state,[Vl.of(!0)])});let t=eo(i,bi.open);return t&&t.dom.querySelector(".cm-panel-lint ul").focus(),!0},Nh=i=>{let e=i.state.field(Oe,!1);return!e||!e.panel?!1:(i.dispatch({effects:Vl.of(!1)}),!0)},y1=i=>{let e=i.state.field(Oe,!1);if(!e)return!1;let t=i.state.selection.main,n=It(e.diagnostics,null,t.to+1);return!n&&(n=It(e.diagnostics,null,0),!n||n.from==t.from&&n.to==t.to)?!1:(i.dispatch({selection:{anchor:n.from,head:n.to},scrollIntoView:!0}),d0(i,n.from,1,{tooltip:ld,until:s=>s.docChanged||s.newSelection.main.head<n.from||s.newSelection.main.head>n.to}),!0)},w1=[{key:"Mod-Shift-m",run:b1,preventDefault:!0},{key:"F8",run:y1}],gi=T.define({combine(i){return{sources:i.map(e=>e.source).filter(e=>e!=null),...ft(i.map(e=>e.config),{delay:750,markerFilter:null,tooltipFilter:null,needsRefresh:null,hideOn:()=>null},{delay:Math.max,markerFilter:Ph,tooltipFilter:Ph,needsRefresh:(e,t)=>e?t?n=>e(n)||t(n):e:t,hideOn:(e,t)=>e?t?(n,s,o)=>e(n,s,o)||t(n,s,o):e:t,autoPanel:(e,t)=>e||t})}}});function Ph(i,e){return i?e?(t,n)=>e(i(t,n),n):i:e}function od(i){let e=[];if(i)e:for(let{name:t}of i){for(let n=0;n<t.length;n++){let s=t[n];if(/[a-zA-Z]/.test(s)&&!e.some(o=>o.toLowerCase()==s.toLowerCase())){e.push(s);continue e}}e.push("")}return e}function rd(i,e,t){var n;let s=t?od(e.actions):[];return K("li",{class:"cm-diagnostic cm-diagnostic-"+e.severity},K("span",{class:"cm-diagnosticText"},e.renderMessage?e.renderMessage(i):e.message),(n=e.actions)===null||n===void 0?void 0:n.map((o,r)=>{let l=!1,a=d=>{if(d.preventDefault(),l)return;l=!0;let p=It(i.state.field(Oe).diagnostics,e);p&&o.apply(i,p.from,p.to)},{name:h}=o,c=s[r]?h.indexOf(s[r]):-1,u=c<0?h:[h.slice(0,c),K("u",h.slice(c,c+1)),h.slice(c+1)],f=o.markClass?" "+o.markClass:"";return K("button",{type:"button",class:"cm-diagnosticAction"+f,onclick:a,onmousedown:a,"aria-label":` Action: ${h}${c<0?"":` (access key "${s[r]})"`}.`},u)}),e.source&&K("div",{class:"cm-diagnosticSource"},e.source))}class v1 extends vt{constructor(e){super(),this.sev=e}eq(e){return e.sev==this.sev}toDOM(){return K("span",{class:"cm-lintPoint cm-lintPoint-"+this.sev})}}class Wh{constructor(e,t){this.diagnostic=t,this.id="item_"+Math.floor(Math.random()*4294967295).toString(16),this.dom=rd(e,t,!0),this.dom.id=this.id,this.dom.setAttribute("role","option")}}class bi{constructor(e){this.view=e,this.items=[];let t=s=>{if(!(s.ctrlKey||s.altKey||s.metaKey)){if(s.keyCode==27)Nh(this.view),this.view.focus();else if(s.keyCode==38||s.keyCode==33)this.moveSelection((this.selectedIndex-1+this.items.length)%this.items.length);else if(s.keyCode==40||s.keyCode==34)this.moveSelection((this.selectedIndex+1)%this.items.length);else if(s.keyCode==36)this.moveSelection(0);else if(s.keyCode==35)this.moveSelection(this.items.length-1);else if(s.keyCode==13)this.view.focus();else if(s.keyCode>=65&&s.keyCode<=90&&this.selectedIndex>=0){let{diagnostic:o}=this.items[this.selectedIndex],r=od(o.actions);for(let l=0;l<r.length;l++)if(r[l].toUpperCase().charCodeAt(0)==s.keyCode){let a=It(this.view.state.field(Oe).diagnostics,o);a&&o.actions[l].apply(e,a.from,a.to)}}else return;s.preventDefault()}},n=s=>{for(let o=0;o<this.items.length;o++)this.items[o].dom.contains(s.target)&&this.moveSelection(o)};this.list=K("ul",{tabIndex:0,role:"listbox","aria-label":this.view.state.phrase("Diagnostics"),onkeydown:t,onclick:n}),this.dom=K("div",{class:"cm-panel-lint"},this.list,K("button",{type:"button",name:"close","aria-label":this.view.state.phrase("close"),onclick:()=>Nh(this.view)},"×")),this.update()}get selectedIndex(){let e=this.view.state.field(Oe).selected;if(!e)return-1;for(let t=0;t<this.items.length;t++)if(this.items[t].diagnostic==e.diagnostic)return t;return-1}update(){let{diagnostics:e,selected:t}=this.view.state.field(Oe),n=0,s=!1,o=null,r=new Set;for(e.between(0,this.view.state.doc.length,(l,a,{spec:h})=>{for(let c of h.diagnostics){if(r.has(c))continue;r.add(c);let u=-1,f;for(let d=n;d<this.items.length;d++)if(this.items[d].diagnostic==c){u=d;break}u<0?(f=new Wh(this.view,c),this.items.splice(n,0,f),s=!0):(f=this.items[u],u>n&&(this.items.splice(n,u-n),s=!0)),t&&f.diagnostic==t.diagnostic?f.dom.hasAttribute("aria-selected")||(f.dom.setAttribute("aria-selected","true"),o=f):f.dom.hasAttribute("aria-selected")&&f.dom.removeAttribute("aria-selected"),n++}});n<this.items.length&&!(this.items.length==1&&this.items[0].diagnostic.from<0);)s=!0,this.items.pop();this.items.length==0&&(this.items.push(new Wh(this.view,{from:-1,to:-1,severity:"info",message:this.view.state.phrase("No diagnostics")})),s=!0),o?(this.list.setAttribute("aria-activedescendant",o.id),this.view.requestMeasure({key:this,read:()=>({sel:o.dom.getBoundingClientRect(),panel:this.list.getBoundingClientRect()}),write:({sel:l,panel:a})=>{let h=a.height/this.list.offsetHeight;l.top<a.top?this.list.scrollTop-=(a.top-l.top)/h:l.bottom>a.bottom&&(this.list.scrollTop+=(l.bottom-a.bottom)/h)}})):this.selectedIndex<0&&this.list.removeAttribute("aria-activedescendant"),s&&this.sync()}sync(){let e=this.list.firstChild;function t(){let n=e;e=n.nextSibling,n.remove()}for(let n of this.items)if(n.dom.parentNode==this.list){for(;e!=n.dom;)t();e=n.dom.nextSibling}else this.list.insertBefore(n.dom,e);for(;e;)t()}moveSelection(e){if(this.selectedIndex<0)return;let t=this.view.state.field(Oe),n=It(t.diagnostics,this.items[e].diagnostic);n&&this.view.dispatch({selection:{anchor:n.from,head:n.to},scrollIntoView:!0,effects:sd.of(n)})}static open(e){return new bi(e)}}function x1(i,e='viewBox="0 0 40 40"'){return`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${e}>${encodeURIComponent(i)}</svg>')`}function Ji(i){return x1(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${i}" fill="none" stroke-width=".7"/>`,'width="6" height="3"')}const k1=A.baseTheme({".cm-diagnostic":{padding:"3px 6px 3px 8px",marginLeft:"-1px",display:"block",whiteSpace:"pre-wrap"},".cm-diagnostic-error":{borderLeft:"5px solid #d11"},".cm-diagnostic-warning":{borderLeft:"5px solid orange"},".cm-diagnostic-info":{borderLeft:"5px solid #999"},".cm-diagnostic-hint":{borderLeft:"5px solid #66d"},".cm-diagnosticAction":{font:"inherit",border:"none",padding:"2px 4px",backgroundColor:"#444",color:"white",borderRadius:"3px",marginLeft:"8px",cursor:"pointer"},".cm-diagnosticSource":{fontSize:"70%",opacity:.7},".cm-lintRange":{backgroundPosition:"left bottom",backgroundRepeat:"repeat-x",paddingBottom:"0.7px"},".cm-lintRange-error":{backgroundImage:Ji("#f11")},".cm-lintRange-warning":{backgroundImage:Ji("orange")},".cm-lintRange-info":{backgroundImage:Ji("#999")},".cm-lintRange-hint":{backgroundImage:Ji("#66d")},".cm-lintRange-active":{backgroundColor:"#ffdd9980"},".cm-tooltip-lint":{padding:0,margin:0},".cm-lintPoint":{position:"relative","&:after":{content:'""',position:"absolute",bottom:0,left:"-2px",borderLeft:"3px solid transparent",borderRight:"3px solid transparent",borderBottom:"4px solid #d11"}},".cm-lintPoint-warning":{"&:after":{borderBottomColor:"orange"}},".cm-lintPoint-info":{"&:after":{borderBottomColor:"#999"}},".cm-lintPoint-hint":{"&:after":{borderBottomColor:"#66d"}},".cm-panel.cm-panel-lint":{position:"relative","& ul":{maxHeight:"100px",overflowY:"auto","& [aria-selected]":{backgroundColor:"#ddd","& u":{textDecoration:"underline"}},"&:focus [aria-selected]":{background_fallback:"#bdf",backgroundColor:"Highlight",color_fallback:"white",color:"HighlightText"},"& u":{textDecoration:"none"},padding:0,margin:0},"& [name=close]":{position:"absolute",top:"0",right:"2px",background:"inherit",border:"none",font:"inherit",padding:0,margin:0}},"&dark .cm-lintRange-active":{backgroundColor:"#86714a80"},"&dark .cm-panel.cm-panel-lint ul":{"& [aria-selected]":{backgroundColor:"#2e343e"}}});function _1(i){return i=="error"?4:i=="warning"?3:i=="info"?2:1}function S1(i){let e="hint",t=1;for(let n of i){let s=_1(n.severity);s>t&&(t=s,e=n.severity)}return e}const ld=f0(m1,{hideOn:f1}),C1=[Oe,A.decorations.compute([Oe],i=>{let{selected:e,panel:t}=i.field(Oe);return!e||!t||e.from==e.to?L.none:L.set([p1.range(e.from,e.to)])}),ld,k1],A1=[M0(),L0(),$g(),Jb(),kb(),Og(),Pg(),V.allowMultipleSelections.of(!0),ab(),Sb(Mb,{fallback:!0}),Rb(),e1(),td(),t0(),s0(),Yg(),iw(),On.of([...s1,...Qy,...Sw,...oy,...yb,...nd,...w1])],M1=new RegExp(`^@(?:${jd.join("|")})(?![\\p{L}\\p{N}_])`,"iu");function E1(i){const e=[],t=L.mark({class:"cm-comment"});for(let n=1;n<=i.doc.lines;n++){const s=i.doc.line(n),o=[];let r=!1,l=!1;const a=M1.exec(s.text);if(a){e.push(t.range(s.from,s.from+a[0].length));for(let h=a[0].length;h<s.text.length;h++)if(s.text[h]==='"')l=!l;else if(!l&&s.text[h]==="#"){e.push(t.range(s.from+h,s.to));break}continue}for(let h=0;h<s.text.length;h++){const c=s.text[h];if(!l&&c==="#"){e.push(t.range(s.from+h,s.to));break}if(!l&&c==="@"&&(h===0||/\s/.test(s.text[h-1]))){const u=new RegExp("^@(\\p{L}[\\p{L}\\p{N}_]*)","u").exec(s.text.slice(h));if(u){const f=u[1].toLowerCase(),d=f==="chart"?/^\s+(?:line|bar)\b/i.exec(s.text.slice(h+u[0].length)):null;let p=0;if(f==="note"){const g=s.text.slice(h+u[0].length),b=/^\s*"[^"]*"/.exec(g),k=g.indexOf("#");p=b?b[0].length:k<0?g.trimEnd().length:g.slice(0,k).trimEnd().length}let m=0;if(f==="total"||f==="subtotal"||f==="divide"||f==="filter"){const g=s.text.slice(h+u[0].length),b=g.search(/[#@]/);m=(b<0?g:g.slice(0,b)).trimEnd().length}if(f==="default"){const g=s.text.slice(h+u[0].length);let b=!1,k=0;for(;k<g.length&&(b||g[k]!=="#"&&g[k]!=="@");)g[k]==='"'&&(b=!b),k++;const w=g.slice(0,k);m=/^\s+[\p{L}_][\p{L}\p{N}_]*\s+\S/u.test(w)?w.trimEnd().length:0}if(f==="options"){const g=s.text.slice(h+u[0].length),b=g.search(/[#@]/),k=b<0?g:g.slice(0,b);/^\s+[\p{L}_][\p{L}\p{N}_]*\s+[\p{L}_][\p{L}\p{N}_]*\.[\p{L}_][\p{L}\p{N}_]*\s*$/u.test(k)&&(m=k.trimEnd().length)}if((f==="chart"?d:f==="total"||f==="subtotal"||f==="divide"||f==="filter"||f==="default"?m>0:Kd.includes(f))?o.push(t.range(s.from+h,s.from+h+u[0].length+(d?d[0].length:0)+p+m)):r=!0,h+=u[0].length-1+(d?d[0].length:0)+p+m,f==="options"){let g=!1;for(;h+1<s.text.length&&(g||s.text[h+1]!=="#"&&s.text[h+1]!=="@");)s.text[++h]==='"'&&(g=!g)}continue}}o.length>0&&!/\s/.test(c)&&(r=!0),c==='"'&&(l=!l)}r||e.push(...o)}return L.set(e,!0)}const ql=N.define();function Fh(i){const e=new Set;for(const t of i.lines)t.kind==="error"&&e.add(t.line);return e}function T1(i,e){if(i.lines.length!==e.lines.length)return!1;const t=Fh(i);for(const n of Fh(e))if(!t.has(n))return!0;return!1}function L1(i){const e=i.newDoc,t=new Set;return i.changes.iterChangedRanges((n,s,o,r)=>{const l=e.lineAt(o).number,a=e.lineAt(Math.min(r,e.length)).number;for(let h=l;h<=a;h++)t.add(h)}),t}const Me=te.define({create(i){const e=Yo(i.doc.toString(),Jo());return{latest:e,shown:e,holding:!1,touched:new Set}},update(i,e){if(e.docChanged){const t=Yo(e.state.doc.toString(),Jo());if(T1(i.shown,t)){const n=new Set(i.holding?i.touched:[]);for(const s of L1(e))n.add(s);return{latest:t,shown:i.shown,holding:!0,touched:n}}return{latest:t,shown:t,holding:!1,touched:new Set}}return i.holding&&e.effects.some(t=>t.is(ql))?{latest:i.latest,shown:i.latest,holding:!1,touched:new Set}:i}}),O1=L.mark({class:"cm-keyword"});function D1(i,e){const t=[];for(const n of e){if(n.line<1||n.line>i.lines)continue;const s=i.line(n.line),o=Math.min(s.from+n.to,s.to);n.from<n.to&&s.from+n.from<o&&t.push(O1.range(s.from+n.from,o))}return L.set(t,!0)}function B1(i){return D1(i.doc,i.field(Me).latest.keywords)}const R1=3e3,Ur=N.define(),Gr=te.define({create:()=>null,update(i,e){for(const n of e.effects)if(n.is(Ur))return n.value===null?null:{pos:n.value,n:((i==null?void 0:i.n)??0)+1};if(!i)return null;const t=e.changes.mapPos(i.pos,-1);if(e.docChanged||e.selection){const n=e.state.doc.lineAt(t).number;if(e.state.doc.lineAt(e.state.selection.main.head).number!==n)return null}return{...i,pos:t}}}),I1=A.decorations.compute([Gr],i=>{const e=i.field(Gr);if(!e)return L.none;const t=i.doc.lineAt(e.pos);return L.set([L.line({class:`cm-flash-line cm-flash-${e.n%2}`}).range(t.from)])}),N1=[Gr,I1],fe=i=>i.doc.toString().split(`
`);function P1(i,e){const t=new Map;for(const n of i.lines)(n.kind==="value"||n.kind==="error")&&n.name&&n.line!==e&&!(n.kind==="value"&&n.bare)&&t.set(n.name.toLowerCase(),n.name);return[...t.values()]}const ad=["asc","desc","limit","per","keep","drop","complete","rank","dense","across"],Hh=["rank"],W1=["true","false","inf","pi"],F1=new Set(["and","or","not","where","by","with","sort","limit","per","lookup","of","across","otherwise"]),Ht={operands:!1,words:new Set},H1={operands:!0,words:new Set([...ic,...ad,"prev_or"])},V1=i=>i.replace(/"[^"]*"/g,'""').replace(/#.*$/,""),$l=(i,e)=>new RegExp(`(^|[^\\p{L}\\p{N}_.])(?:${e})(?![\\p{L}\\p{N}_])`,"iu").test(i),rn=i=>/^[\p{L}\p{N}_.%]+$|^""$|^\)$/u.test(i)&&!F1.has(i.toLowerCase()),q1=/""|[\p{L}\p{N}_.%]+|<=|>=|<>|[-+*/^=<>(),]/gu;function $1(i){var d;const e=V1(i),t=/^\s/.test(e);if(e.trim()==="")return Ht;const n=/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*/u.exec(e),s=n?e.slice(n[0].length):void 0;if(s===void 0)return Ht;const o=p=>({sort:!1,limit:!1,per:!1,list:!1,by:!1,across:!1,cell:!1,otherwise:!1,agg:p,running:!1,wper:!1,filtered:!1}),r=[o(!1)],l=s.match(q1)??[];let a;for(const p of l){const m=p.toLowerCase(),g=r[r.length-1];p==="("?r.push(o(a!==void 0&&Xd.has(a.toLowerCase()))):p===")"?r.length>1&&r.pop():m==="sort"?g.sort=!0:m==="limit"?g.limit=!0:m==="per"&&g.limit&&a!==void 0&&rn(a)?g.per=!0:g.agg&&!g.filtered&&m==="running"&&a!==void 0&&rn(a)?g.running=!0:g.agg&&!g.filtered&&m==="per"&&a!==void 0&&rn(a)?g.wper=!0:(m==="keep"||m==="drop"||m==="complete")&&a!==void 0&&rn(a)&&(g.list=!0),["where","by","with","sort","limit"].includes(m)&&(g.list=!1),m==="where"&&g.agg&&(g.filtered=!0),m==="by"?Object.assign(g,{by:!0,across:!1,cell:!1,otherwise:!1}):m==="with"&&g.across&&!g.cell?g.cell=!0:m==="across"&&g.by&&a!==void 0&&rn(a)?g.across=!0:m==="otherwise"&&g.cell?g.otherwise=!0:["where","with","keep","drop","complete","rank","sort","limit"].includes(m)&&Object.assign(g,{by:!1,across:!1,cell:!1,otherwise:!1}),a=p}const h=r[r.length-1],c=(d=l[l.length-1])==null?void 0:d.toLowerCase(),u=new Set;if(c==="table")return l.length===1&&!t?{operands:!1,words:new Set(["of"])}:Ht;if(h.list){if(c==="keep"||c==="drop"||c===",")return{operands:!1,columns:!0,words:u};if(c==="as"||!/\s$/.test(e)||h.sort||h.limit)return Ht;for(const p of["where","by","with","complete",...Hh,"sort","limit"])u.add(p);return{operands:!1,words:u}}if(c===void 0||!rn(c)){u.add("not");const p=c==="="&&l.length>=3&&["with",","].includes(l[l.length-3].toLowerCase());if((c===void 0||c==="("||p)&&u.add("lookup"),c===void 0&&!t&&u.add("table"),$l(s,"with"))for(const g of["row","prev","prev_or"])u.add(g);const m=!t&&h.by&&!h.across?c==="by"||c===",":!t&&h.across&&!h.otherwise&&c==="across";return m?{operands:!0,words:u,keys:m}:{operands:!0,words:u}}if(!/\s$/.test(e))return Ht;if(u.add("and"),u.add("or"),h.agg&&!h.filtered&&!h.wper&&(h.running||u.add("running"),u.add("per")),!h.sort&&!h.limit)for(const p of["where","by","with",...Hh,"sort","limit"])u.add(p);return!t&&h.by&&!h.sort&&!h.limit&&(h.across?h.cell&&!h.otherwise&&u.add("otherwise"):u.add("across")),!h.sort&&!h.limit&&!t&&r.length===1?(u.add("keep"),u.add("drop"),u.add("complete")):h.limit||u.add("limit"),(h.sort||h.limit)&&!t&&r.length===1&&(u.add("keep"),u.add("drop")),h.limit&&!h.per&&c!=="limit"&&u.add("per"),h.sort&&!h.limit&&c!=="asc"&&c!=="desc"&&(u.add("asc"),u.add("desc")),{operands:!1,words:u}}const yi="[\\p{L}_][\\p{L}\\p{N}_]*",hd=new Set(["where","by","with","keep","drop","complete","rank","sort","limit"]),co=i=>i.replace(/"[^"]*"/g,e=>`"${" ".repeat(e.length-2)}"`).replace(/#.*$/,e=>" ".repeat(e.length));function zl(i){const e=[];let t=0,n=!1;for(const s of i.matchAll(new RegExp("[()]|(?<![\\p{L}\\p{N}_.])[\\p{L}_][\\p{L}\\p{N}_.]*","gu"))){const o=s[0].toLowerCase();if(o==="(")t++;else if(o===")")t--;else{if(t!==0)continue;o==="lookup"?n=!0:o==="where"&&n?n=!1:hd.has(o)&&e.push({word:o,from:s.index})}}return e}function cd(i){const e=[""];let t=0;for(const n of i)n==="("?t++:n===")"&&t--,n===","&&t===0?e.push(""):e[e.length-1]+=n;return e}const Yr=i=>{var e;return(e=new RegExp(`^\\s*(${yi})\\s*=`,"u").exec(i))==null?void 0:e[1]},ud=new RegExp(`^\\s*(${yi})\\s*=\\s*(${yi})(?![\\p{L}\\p{N}_.])`,"u");function Jr(i,e,t,n){const s=co(t).slice(0,n),o=ud.exec(s);if(!o)return[];const[,r,l]=o,a=zl(s),c=!(r.toLowerCase()===l.toLowerCase())&&a.some(p=>["by","rank","keep","drop"].includes(p.word)),u=p=>a.flatMap((m,g)=>{var b;return m.word==="with"&&g>=p?cd(s.slice(m.from+4,((b=a[g+1])==null?void 0:b.from)??n)).flatMap(k=>Yr(k)??[]):[]});if(!c){const p=Kl(i,l).map(m=>m.label);return p.length===0?[]:[...p,...u(0)]}const f=fd(e,t.slice(0,n));if(f.length===0)return[];const d=a.reduce((p,m,g)=>["by","keep","drop"].includes(m.word)?g:p,0);return[...f,...u(d).filter(rl)]}function Xr(i,e){const t=new Set(e?[e.toLowerCase()]:[]);return i.filter(n=>!t.has(n.toLowerCase())&&t.add(n.toLowerCase()))}function z1(i,e,t=[]){const n=co(e),s=zl(n),o=s[s.length-1];if(!o)return[];if(o.word!=="with")return Xr(Jr(i,t,e,o.from));const r=cd(n.slice(o.from+4)),l=Yr(r[r.length-1]),a=s[s.length-2],h=(a==null?void 0:a.word)==="by",c=h&&$l(n.slice(a.from,o.from),"across");if(!l&&!c)return[];const u=Jr(i,t,e,h?a.from:o.from);if(u.length===0)return[];const f=r.slice(0,-1).flatMap(d=>Yr(d)??[]);return Xr([...u,...f],l)}function K1(i,e,t=H1,n=[]){const s=new Set(n.map(o=>o.toLowerCase()));return t.columns?n.map(o=>({label:o,type:"property"})):[...t.operands?n.map(o=>({label:o,type:"property",boost:1})):[],...t.operands?P1(i,e).filter(o=>!s.has(o.toLowerCase())).map(o=>({label:o,type:"variable"})):[],...[...Jd].filter(o=>o==="prev_or"?t.words.has(o):t.operands).map(o=>({label:o,type:"function"})),...[...ic,...ad].filter(o=>W1.includes(o)?t.operands:t.words.has(o)).map(o=>({label:o,type:"keyword"}))]}function j1(i,e,t=[]){const n=co(e),s=ud.exec(n);if(!s)return[];const o=[...n.matchAll(new RegExp("(?<![\\p{L}\\p{N}_.])(keep|drop)(?![\\p{L}\\p{N}_])","giu"))];if(o.length!==1)return[];const r=o[0].index,l=n.slice(s[0].length,r),h=["with","by","rank"].some(f=>$l(l,f))?fd(t,e.slice(0,r)):Kl(i,s[2]).map(f=>f.label),c=n.slice(r+o[0][0].length),u=new Set(c.split(",").map(f=>{var d,p;return(p=(d=new RegExp(`^\\s*(${yi})`,"u").exec(f))==null?void 0:d[1])==null?void 0:p.toLowerCase()}));return h.filter(f=>!u.has(f.toLowerCase()))}function fd(i,e){const{lines:t}=Yo([...i,e].join(`
`),Jo()),n=t.find(s=>s.line===i.length+1);return(n==null?void 0:n.kind)!=="value"||!n.table?[]:n.table.columns.filter(s=>s!==""&&!rl(s))}function U1(i,e,t=[]){const n=co(e),s=zl(n).filter(c=>c.word==="by").pop();if(!s)return[];const o=s.from+2,r=new Set;let l=0,a="";const h=()=>{var u;const c=(u=new RegExp(`^\\s*(${yi})`,"u").exec(a))==null?void 0:u[1];c&&r.add(c.toLowerCase()),a=""};for(const c of n.slice(o).replace(/(^|[^\p{L}\p{N}_.])across(?![\p{L}\p{N}_])/giu,"$1,").match(/[(),]|[^(),]+/g)??[])c==="("?l++:c===")"&&l--,c===","&&l===0?h():a+=c;return h(),Xr(Jr(i,t,e,s.from)).filter(c=>!r.has(c.toLowerCase()))}function Kl(i,e){const t=e.toLowerCase();for(const n of i.lines)if(n.kind==="value"&&n.table&&n.name.toLowerCase()===t)return n.table.columns.filter(s=>s!==""&&!rl(s)).map(s=>({label:s,type:"property"}));return[]}function G1(i,e){let t=0,n=0,s=!1;for(let o=0;o<e;o++){const r=i[o];r==='"'?s=!s:r===","&&!s&&(t++,n=o+1)}for(;n<e&&/\s/.test(i[n]);)n++;return{from:n,column:t}}function Y1(i,e,t){if(!He(i,e)||sc(i,e))return null;let n=e;for(;n>0&&/^\s/.test(i[n]);)n--;const s=i.filter((c,u)=>u!==e),o=Sn(s,n);if(typeof o=="string")return null;const{from:r,column:l}=G1(i[e],t),a=new Set,h=[];for(const c of o.rows){const u=c[l];if(!u||u.text===""||!u.quoted&&(sl.test(u.text)||js.test(u.text)||ol.test(u.text)))continue;const f=oc(u);a.has(f)||(a.add(f),h.push({label:f,type:"constant"}))}return h.length>0?{from:r,options:h}:null}function J1(i){const{state:e}=i,t=e.doc.lineAt(i.pos),n=Y1(fe(e),t.number-1,i.pos-t.from);return!n||n.from===i.pos-t.from&&!i.explicit?null:{from:t.from+n.from,options:n.options,validFor:/^[^,]*$/}}function X1(i){const e=i.matchBefore(/[\p{L}_][\p{L}\p{N}_]*\.[\p{L}\p{N}_]*/u);if(!e)return null;const t=e.text.indexOf("."),{state:n}=i,s=n.doc.lineAt(i.pos);if(/(^|\s)#/.test(s.text.slice(0,e.from-s.from))||He(fe(n),s.number-1))return null;const o=Kl(n.field(Me).shown,e.text.slice(0,t));return o.length===0?null:dd(i,e.from+t+1,o)}function dd(i,e,t){const n=i.state.sliceDoc(e,i.pos),s=t.filter(o=>o.label!==n);return s.length>0?{from:e,options:s}:null}function Q1(i,e,t){const n=Ud(i,e);if(!/^\s/.test(t)||t.trim()!==""&&!Ut(t)&&!n)return;const o=Gd(i,e,a=>/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*table\b/iu.test(a)),r=o??Yd(i,e);if(r===void 0)return;const l=o===void 0?{table:!0}:{};return t.trim()===""?{before:`${r} `,atStart:!n,...l}:{before:`${r} ${t.trimStart()}`,atStart:!1,...l}}function Z1(i,e){let t=e;for(;t>0&&!/^[\p{L}_][\p{L}\p{N}_]*\s*=/u.test(i[t]);)t--;return i.slice(0,t)}function ev(i){const e=i.matchBefore(/[\p{L}_][\p{L}\p{N}_]*/u);if(!e||e.from===e.to&&!i.explicit)return null;const{state:t}=i,n=t.doc.lineAt(i.pos);if(/(^|\s)#/.test(n.text.slice(0,e.from-n.from)))return null;const s=fe(t);if(He(s,n.number-1)||e.from>n.from&&n.text[e.from-n.from-1]===".")return null;const o=n.text.slice(0,e.from-n.from),r=t.field(Me).shown,l=Q1(s,n.number-1,o),a=l?l.before:o;let h=$1(a);l!=null&&l.atStart&&(h={operands:!1,words:new Set([...h.words].filter(f=>l.table?f==="with":hd.has(f)))});const c=Z1(s,n.number-1);let u=h.columns?j1(r,a,c):h.operands?z1(r,a,c):[];if(h.keys){const f=U1(r,a,c);f.length>0&&(h={operands:!1,columns:!0,words:new Set},u=f)}return dd(i,e.from,K1(r,n.number,h,u))}const tv=[{label:"@hidden",detail:"the reader doesn't see this line"},{label:"@options",detail:"values a reader can pick, as in @options 2%, 4%"},{label:"@picker",detail:"show this input's choices among the results"},{label:"@chart",detail:"draw the table as a chart: @chart line or @chart bar"},{label:"@note",detail:"free text shown with the line, as in @note What this is"},{label:"@total",detail:"a footer under the table: @total cost, hours:avg"},{label:"@subtotal",detail:"a row at the end of each @divide block: @subtotal cost, hours:avg"},{label:"@filter",detail:"buttons that narrow the table by a column: @filter owner"},{label:"@sticky",detail:"keep the first column in view when the table is scrolled sideways"},{label:"@divide",detail:"a rule between blocks where a column changes: @divide month"}];function nv(i,e,t){const n=i[e];if(He(i,e))return null;const s=/@[\p{L}]*$/u.exec(n.slice(0,t));if(!s)return null;const o=s.index;let r=!1;for(let c=0;c<o;c++)if(n[c]==='"')r=!r;else if(!r&&n[c]==="#")return null;if(r)return null;const l=n.slice(0,o);if(l.trim()===""||!/\s$/.test(l))return null;const a=new Set;for(const c of n.matchAll(new RegExp('(?<![\\p{L}\\p{N}_"])@([\\p{L}]+)',"gu")))c.index!==o&&a.add(`@${c[1]}`);const h=tv.filter(c=>!a.has(c.label)).map(c=>({label:c.label,detail:c.detail,type:"keyword"}));return h.length>0?{from:o,options:h}:null}function iv(i){const{state:e}=i,t=e.doc.lineAt(i.pos),n=nv(fe(e),t.number-1,i.pos-t.from);return n?{from:t.from+n.from,options:n.options,validFor:/^@[\p{L}]*$/u}:null}const sv=[td({override:[iv,J1,X1,ev]}),yt.highest(On.of([{key:"Tab",run:jr},{key:"Enter",run:jr}]))],Vs=1e3,pd=i=>Array.from({length:i},()=>({text:"",quoted:!1}));function ov(i,e,t){const n=i.filter((s,o)=>o!==t).map(s=>s[e]).filter(s=>s.text!=="");return n.length>0&&n.every(s=>s.quoted)}function $o(i,e,t,n){return i.map((s,o)=>{if(o===n)return{text:"",quoted:!1};const r=e==null?void 0:e.find(l=>l.column===s);return r?{text:r.text,quoted:r.quoted}:o===0&&t!==void 0?{text:t,quoted:!1}:{text:"",quoted:!1}})}function Vh(i,e,t,n,s,o,r){if(e>i.length)return i;const l=e===i.length;if(l&&n.trim()==="")return i;const a=i.map(u=>u.slice());l&&a.push(r?r.map(u=>({...u})):pd(s));const h=a[e][t],c=o??(h.text!==""?h.quoted:ov(i,t,e));return a[e][t]={text:n,quoted:c},a}const rv=/^(\d{4})-(\d{2})-(\d{2})$/;function lv(i){const e=rv.exec(i);if(!e)return;const[t,n,s]=[Number(e[1]),Number(e[2]),Number(e[3])],o=new Date(Date.UTC(t,n-1,s));if(!(o.getUTCFullYear()!==t||o.getUTCMonth()!==n-1||o.getUTCDate()!==s))return{day:Math.round(o.getTime()/864e5),y:t,m:n,d:s}}const av=i=>new Date(i*864e5).toISOString().slice(0,10);function Xi(i){if(i.length<2)return;const e=[];for(const a of i){const h=a[0];if(!h||h.quoted)return;e.push(h.text.trim())}if(e.every(a=>/^-?\d+$/.test(a))){const a=e.map(c=>BigInt(c)),h=a[1]-a[0];return h===0n||a.some((c,u)=>u>0&&c-a[u-1]!==h)?void 0:String(a[a.length-1]+h)}const t=e.map(lv);if(t.some(a=>!a))return;const n=t,s=n[n.length-1],o=n.map(a=>a.y*12+a.m-1),r=o[1]-o[0];if(r!==0&&s.d<=28&&n.every((a,h)=>a.d===s.d&&(h===0||o[h]-o[h-1]===r))){const a=o[o.length-1]+r;return`${String(Math.floor(a/12)).padStart(4,"0")}-${String(a%12+1).padStart(2,"0")}-${String(s.d).padStart(2,"0")}`}const l=n[1].day-n[0].day;if(!(l===0||n.some((a,h)=>h>0&&a.day-n[h-1].day!==l)))return av(s.day+l)}function zo(i,e){return e<0||e>=i.length?i:i.filter((t,n)=>n!==e)}function hv(i,e,t){const n=new Set(t.filter(o=>o>=0&&o<i.length));if(n.size===0||n.size>=i.length)return{columns:i,rows:e};const s=(o,r)=>!n.has(r);return{columns:i.filter(s),rows:e.map(o=>o.filter(s))}}function cv(i,e){if(e<0||e>=i.length)return i;const t=i.slice();return t.splice(e+1,0,i[e].map(n=>({...n}))),t}const md=/^(?:true|false)$/i,Qr=["true","false"];function qh(i){return i.length>0&&i.every(e=>!e.quoted&&md.test(e.text.trim()))}function uv(i,e,t=-1){const n=i.map(l=>l[e]).filter(l=>l.text.trim()!==""),s=i.filter((l,a)=>a!==t).map(l=>l[e]).filter(l=>l.text.trim()!=="");if(qh(s)||s.length===0&&qh(n))return Qr.map(l=>({text:l,quoted:!1}));const o=l=>{const a=l.text.trim();return!l.quoted&&(sl.test(a)||ol.test(a)||js.test(a)||md.test(a))};if(s.length===0||s.some(o))return[];const r=new Map;for(const l of s){const a=l.text.trim();r.has(a)||r.set(a,{text:l.text.trim(),quoted:l.quoted})}return new Set(n.map(l=>l.text.trim())).size===n.length?[]:[...r.values()].sort((l,a)=>l.text.localeCompare(a.text,void 0,{sensitivity:"base"})||l.text.localeCompare(a.text))}function fv(i,e){if(e==="")return;const t=e.toLowerCase();return i.find(n=>n.text.length>e.length&&n.text.toLowerCase().startsWith(t))}function dv(i,e,t,n,s,o){const r=i.map(l=>l.slice());return n.forEach((l,a)=>{const h=e+a>=i.length;for(;r.length<=e+a;)r.push(o?o.map(c=>({...c})):pd(s));l.forEach((c,u)=>{var f;h&&c.text===""&&!c.quoted&&((f=o==null?void 0:o[t+u])!=null&&f.text)||t+u<s&&(r[e+a][t+u]=c)})}),r}const gd=i=>sl.test(i)||ol.test(i);function pv(i,e){const t={filled:0,numbers:0,dates:0};for(const n of i){const s=n[e];if(!s||s.quoted||s.text.trim()==="")continue;const o=s.text.trim();t.filled++,gd(o)&&t.numbers++,js.test(o)&&t.dates++}return t}function mv(i,e,t,n,s){var u;const o=(u=e[t])==null?void 0:u[n];if(!o||o.quoted||o.text.trim()==="")return;const r=o.text.trim(),l=i.filled-1;if(l<2)return;const a=gd(r),h=js.test(r);return i.numbers-(a?1:0)===l&&!a||i.dates-(h?1:0)===l&&!h?`This makes \`${s}\` a text column, so it can't be added up or compared as a number or date.`:void 0}function Zr(i,e,t,n){const s=i.slice(e+1,t+1);let o=0;for(;o<s.length&&o<n.length&&s[o]===n[o];)o++;let r=0;for(;r<s.length-o&&r<n.length-o&&s[s.length-1-r]===n[n.length-1-r];)r++;const l=s.length-o-r,a=n.slice(o,n.length-r);if(l===0&&a.length===0)return;const h=e+1+o,c=h+l,u=[];let f=0;for(const m of i)u.push(f),f+=m.length+1;const d=f-1,p=m=>u[m]??d+1;return l>0&&a.length>0?{from:p(h),to:p(c-1)+i[c-1].length,insert:a.join(`
`)}:l>0?c<i.length?{from:p(h),to:p(c),insert:""}:{from:p(h)-1,to:d,insert:""}:h<i.length?{from:p(h),to:p(h),insert:a.join(`
`)+`
`}:{from:d,to:d,insert:`
`+a.join(`
`)}}function gv(i,e,t){const{row:n,col:s}=e,o=i.ctrlKey||i.metaKey,r=t.selectionStart===t.selectionEnd,l=t.skipFirst&&t.cols>1?1:0;if(o&&!i.altKey){const a=i.key.toLowerCase();return a==="z"?{type:i.shiftKey?"redo":"undo"}:a==="y"?{type:"redo"}:(a==="backspace"||a==="delete")&&n<t.rows?{type:"delete-row"}:void 0}if(!i.altKey)switch(i.key){case"ArrowUp":return i.shiftKey||n===0?void 0:{type:"move",to:{row:n-1,col:s}};case"ArrowDown":return i.shiftKey||n>=t.rows?void 0:{type:"move",to:{row:n+1,col:s}};case"ArrowLeft":return i.shiftKey||!r||t.selectionStart!==0||s===0?void 0:{type:"move",to:{row:n,col:s-1}};case"ArrowRight":return i.shiftKey||!r||t.selectionEnd!==t.length||s>=t.cols-1?void 0:{type:"move",to:{row:n,col:s+1}};case"Enter":return{type:"move",to:{row:Math.min(n+1,t.rows),col:Math.min(t.tabStart??s,t.cols-1)}};case"Tab":return i.shiftKey?s>l?{type:"move",to:{row:n,col:s-1}}:n>0?{type:"move",to:{row:n-1,col:t.cols-1}}:void 0:s<t.cols-1?{type:"move",to:{row:n,col:Math.max(s+1,l)}}:n<t.rows?{type:"move",to:{row:n+1,col:l}}:void 0;case"Escape":return{type:"revert"};default:return}}class bv{constructor(e){z(this,"el",document.createElement("div"));z(this,"title",document.createElement("div"));z(this,"desc",document.createElement("div"));z(this,"head",document.createElement("thead"));z(this,"body",document.createElement("tbody"));z(this,"note",document.createElement("div"));z(this,"rows",[]);z(this,"columns",[]);z(this,"columnsKey","");z(this,"computed",[]);z(this,"notes",[]);z(this,"lockedDrawn",!1);z(this,"problem");z(this,"dropped",0);z(this,"model");z(this,"typing",null);z(this,"startValue","");z(this,"pointer",!1);z(this,"tabStart",null);z(this,"selected",new Set);z(this,"anchor",0);z(this,"focusAfter",null);z(this,"pick",document.createElement("button"));z(this,"menu",document.createElement("ul"));z(this,"pickFor",null);z(this,"hover",null);z(this,"menuFor",null);z(this,"filter","");z(this,"shown",[]);z(this,"active",-1);this.handlers=e,this.el.className="tablewidget",this.title.className="tw-title goto",this.title.title="Click to show in the code",this.title.addEventListener("click",()=>e.goto()),this.desc.className="note",this.note.className="tw-note";const t=document.createElement("div");t.className="tw-scroll";const n=document.createElement("table");n.setAttribute("role","grid"),n.append(this.head,this.body),t.append(n),this.pick.type="button",this.pick.className="tw-pick",this.pick.tabIndex=-1,this.pick.hidden=!0,this.pick.textContent="▾",this.pick.title="Pick one of the values already in this column",this.pick.setAttribute("aria-label","Pick one of the values already in this column"),this.pick.setAttribute("aria-haspopup","listbox"),this.menu.className="tw-menu",this.menu.setAttribute("role","listbox"),this.menu.hidden=!0,this.el.append(this.title,this.desc,t,this.note,this.pick,this.menu),this.pick.addEventListener("mousedown",s=>s.preventDefault()),this.menu.addEventListener("mousedown",s=>s.preventDefault()),this.pick.addEventListener("click",()=>{const s=this.pickFor;if(s){if(this.menuFor===s)return this.closeMenu();s.focus(),this.openMenu(s)}}),this.menu.addEventListener("click",s=>{const o=s.target instanceof Element?s.target.closest("li"):null,r=o?this.shown[Number(o.dataset.index)]:void 0;r&&this.choose(r)}),document.addEventListener("pointerdown",s=>{this.menuFor&&s.target instanceof Node&&!this.menu.contains(s.target)&&!this.pick.contains(s.target)&&this.closeMenu()}),t.addEventListener("scroll",()=>{this.closeMenu(),this.syncPick()}),this.body.addEventListener("mouseover",s=>{s.target instanceof HTMLInputElement&&(this.hover=s.target,this.syncPick())}),this.head.addEventListener("click",s=>this.onHeaderClick(s)),this.head.addEventListener("keydown",s=>this.onHeaderKey(s)),this.head.addEventListener("focusout",s=>{s.relatedTarget instanceof Node&&this.head.contains(s.relatedTarget)||this.selectColumns([])}),this.body.addEventListener("focusin",()=>this.selectColumns([])),this.body.addEventListener("input",s=>{const o=!(s instanceof InputEvent)||s.inputType.startsWith("insert")&&!s.isComposing;s.target instanceof HTMLInputElement&&this.onInput(s.target,o)}),this.body.addEventListener("keydown",s=>{s.target instanceof HTMLInputElement&&this.onKeydown(s,s.target)}),this.body.addEventListener("paste",s=>{s.target instanceof HTMLInputElement&&this.onPaste(s,s.target)}),this.body.addEventListener("focusin",s=>{s.target instanceof HTMLInputElement&&(this.startValue=s.target.value,this.pointer||s.target.select(),this.handlers.link(!0),this.menuFor&&this.menuFor!==s.target&&this.closeMenu(),this.syncPick())}),this.body.addEventListener("focusout",s=>{s.target instanceof HTMLInputElement&&(this.commitEmptyRow(s.target),this.closeMenu(),!(s.relatedTarget instanceof Node&&this.el.contains(s.relatedTarget))&&(this.typing=null,this.tabStart=null,this.handlers.left()))}),this.body.addEventListener("pointerdown",()=>{this.pointer=!0,this.tabStart=null}),document.addEventListener("pointerup",()=>this.pointer=!1),this.body.addEventListener("click",s=>{const o=s.target instanceof Element?s.target.closest(".tw-dup"):null;if(o){const a=Number(o.dataset.row);this.typing=null,this.write(cv(this.rows,a),!1),this.focusCell({row:a+1,col:0});return}const r=s.target instanceof Element?s.target.closest(".tw-del"):null;if(!r)return;const l=Number(r.dataset.row);this.typing=null,!this.keepsLastRow()&&(this.write(zo(this.rows,l),!1),this.focusCell({row:Math.min(l,this.rows.length-1),col:0}))}),this.el.addEventListener("mouseenter",()=>this.handlers.link(!0)),this.el.addEventListener("mouseleave",()=>{this.handlers.link(!1),this.hover=null,this.syncPick()})}hasFocus(){return this.el.contains(document.activeElement)}update(e){var f,d;const t=document.activeElement,n=t instanceof HTMLInputElement&&this.hasFocus()?this.posOf(t):void 0;this.model=e,this.rows=e.rows,this.columns=e.columns,this.computed=e.computed??[],this.dropped=e.dropped,this.problem=e.problem,this.title.textContent=e.label,this.desc.textContent=e.note??"",this.el.setAttribute("aria-label",e.label);const s=e.columns.join("\0")+""+this.computed.map(p=>p.name+(p.hidden?"!":"")).join("\0");s!==this.columnsKey&&(this.columnsKey=s,this.head.replaceChildren(...(()=>{const p=document.createElement("tr");for(const m of e.columns){const g=document.createElement("th");g.scope="col",g.textContent=pe(m),g.title=e.columns.length>1?`${m} (click to select the column)`:m,g.dataset.col=String(p.children.length),g.tabIndex=-1,g.classList.add("tw-col"),p.append(g)}for(const m of this.computed){const g=document.createElement("th");g.scope="col",g.className=m.hidden?"tw-calc is-hidden":"tw-calc",g.textContent=pe(m.name),g.title=`${m.name}: computed by the code`,p.append(g)}return p.append(document.createElement("th")),[p]})()),this.body.replaceChildren(),this.selected=new Set);const o=e.rows.length+1;let r=this.body.rows.length;for(;r>o;)this.body.deleteRow(-1),r--;for(;r<o;)this.addRow(r++);const l=Array.from(this.body.rows),a=!!e.keepLastRow&&e.rows.length<=1;if(a||this.lockedDrawn)for(const p of Array.from(this.body.querySelectorAll(".tw-del")))a?p.setAttribute("aria-disabled","true"):p.removeAttribute("aria-disabled"),p.title=a?e.keepLastRow:"Delete this row (Ctrl+Backspace)";this.lockedDrawn=a;const h=e.columns.length<2?void 0:Xi(this.rows),c=e.columns.map((p,m)=>pv(e.rows,m)),u=e.columns.map((p,m)=>Math.min(30,Math.max(6,p.length,...e.rows.map(g=>g[m].text.length))+1));this.el.classList.toggle("sticky-first",e.sticky===!0);for(let p=0;p<o;p++){const m=p===e.rows.length,g=l[p],b=Array.from(g.cells);g.classList.toggle("ghost",m);const k=m?null:((f=e.rowColors)==null?void 0:f[p])??null;g.classList.toggle("divide",!m&&(((d=e.dividers)==null?void 0:d.includes(p))??!1)),g.classList.toggle("row-good",k==="good"),g.classList.toggle("row-warn",k==="warn"),g.classList.toggle("row-bad",k==="bad"),this.computed.forEach((w,x)=>{const y=b[e.columns.length+x];if(!y)return;const _=m?"":w.cells[p]??"";y.textContent=_,y.classList.toggle("err",_.startsWith("⚠"))}),[...e.columns,...this.computed.map(w=>w.name)].forEach((w,x)=>{var _,S,B,R,W;const y=m?null:((S=(_=e.cellColors)==null?void 0:_[w])==null?void 0:S[p])??null;(B=b[x])==null||B.classList.toggle("cell-good",y==="good"),(R=b[x])==null||R.classList.toggle("cell-warn",y==="warn"),(W=b[x])==null||W.classList.toggle("cell-bad",y==="bad")}),e.columns.forEach((w,x)=>{var W,I,O,$;const y=b[x].querySelector("input"),_=m?"":e.rows[p][x].text;y.value!==_&&!(y===this.typing&&document.activeElement===y)&&(y.value=_),y.size=u[x],y.placeholder=m?((I=(W=e.defaults)==null?void 0:W.find(F=>F.column===w))==null?void 0:I.text)??(x===0?h??"new row":""):"",y.setAttribute("aria-label",`${w}, ${m?"new row":`row ${p+1}`}`);const S=(O=e.optionColumns)==null?void 0:O.find(F=>F.column.toLowerCase()===w.toLowerCase()),B=!m&&(($=S==null?void 0:S.outside)!=null&&$.includes(p))?`${e.rows[p][x].text} is not in ${S.source}`:void 0,R=m?void 0:B??mv(c[x],e.rows,p,x,w);y.classList.toggle("invalid",R!==void 0),y.title=R??"",y.setAttribute("aria-invalid",R===void 0?"false":"true")})}if(this.paintSelection(),this.renderNote(),this.focusAfter!==null){const p=this.focusAfter;this.focusAfter=null,this.focusCell({row:0,col:p})}n&&!this.hasFocus()&&this.focusCell(n),this.hover&&!this.body.contains(this.hover)&&(this.hover=null),this.menuFor&&!this.body.contains(this.menuFor)?this.closeMenu():this.menuFor&&this.renderMenu(),this.syncPick()}selectColumns(e){const t=new Set(e);t.size===this.selected.size&&[...t].every(n=>this.selected.has(n))||(this.selected=t,this.paintSelection(),this.renderNote())}paintSelection(){for(const t of Array.from(this.head.querySelectorAll("th.tw-col"))){const n=this.selected.has(Number(t.dataset.col));t.classList.toggle("sel",n),t.setAttribute("aria-selected",String(n))}this.el.classList.toggle("has-col-sel",this.selected.size>0);const e=Array.from(this.body.rows);for(const t of e)Array.from(t.cells).forEach((n,s)=>n.classList.toggle("col-sel",this.selected.has(s)&&s<this.columns.length))}onHeaderClick(e){const t=e.target instanceof Element?e.target.closest("th.tw-col"):null;if(!t)return;const n=Number(t.dataset.col),s=new Set(this.selected);if(e.shiftKey&&this.selected.size>0){s.clear();for(let o=Math.min(this.anchor,n);o<=Math.max(this.anchor,n);o++)s.add(o)}else e.ctrlKey||e.metaKey?(s.delete(n)||s.add(n),this.anchor=n):s.size===1&&s.has(n)?s.clear():(s.clear(),s.add(n),this.anchor=n);this.typing=null,this.selectColumns(s),s.size>0&&t.focus()}onHeaderKey(e){var n;if(this.selected.size===0)return;if(e.key==="Escape"){e.preventDefault(),this.selectColumns([]);return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const s=Math.max(0,Math.min(this.columns.length-1,(e.shiftKey?this.edge():this.anchor)+(e.key==="ArrowLeft"?-1:1)));e.shiftKey?this.selectColumns(Array.from({length:Math.abs(s-this.anchor)+1},(o,r)=>Math.min(s,this.anchor)+r)):(this.anchor=s,this.selectColumns([s])),(n=this.head.querySelector(`th[data-col="${s}"]`))==null||n.focus();return}if(e.key!=="Backspace"&&e.key!=="Delete")return;e.preventDefault();const t=[...this.selected].sort((s,o)=>s-o);t.length>=this.columns.length||(this.focusAfter=Math.min(t[0],this.columns.length-t.length-1),this.selected=new Set,this.typing=null,this.handlers.deleteColumns(t))}edge(){const e=[...this.selected],t=Math.min(...e),n=Math.max(...e);return this.anchor===t?n:t}addRow(e){const t=this.body.insertRow();for(let l=0;l<this.columns.length;l++){const a=document.createElement("input");a.type="text",a.className="tw-cell",a.autocomplete="off",a.spellcheck=!1,a.dataset.row=String(e),a.dataset.col=String(l),t.insertCell().append(a)}for(const l of this.computed){const a=t.insertCell();a.className=l.hidden?"tw-calc is-hidden":"tw-calc"}const n=t.insertCell();n.className="tw-act";const s=document.createElement("span");s.className="tw-acts";const o=document.createElement("button");o.type="button",o.className="tw-dup",o.tabIndex=-1,o.dataset.row=String(e),o.title="Duplicate this row",o.setAttribute("aria-label",`Duplicate row ${e+1}`),o.append(yv());const r=document.createElement("button");r.type="button",r.className="tw-del",r.tabIndex=-1,r.dataset.row=String(e),r.textContent="×",r.title="Delete this row (Ctrl+Backspace)",r.setAttribute("aria-label",`Delete row ${e+1}`),s.append(o,r),n.append(s)}renderNote(){const e=[];if(this.problem&&e.push(["problem",this.problem]),this.dropped>0&&e.push(["warn",`This table has ${this.dropped} ${this.dropped===1?"comment or blank line":"comments and blank lines"} in the code. Editing here removes ${this.dropped===1?"it":"them"}.`]),this.selected.size>0){const t=this.selected.size;e.push(t>=this.columns.length?["info","A table keeps at least one column. Esc to cancel."]:["info",`Delete or Backspace removes ${t===1?"this column":`these ${t} columns`}. Esc to cancel.`])}for(const t of this.notes)e.push(["info",t]);this.note.replaceChildren(...e.map(([t,n])=>{const s=document.createElement("div");return s.className=`tw-${t}`,s.textContent=n,s}))}inputAt(e,t){var n,s;return((s=(n=this.body.rows[e])==null?void 0:n.cells[t])==null?void 0:s.querySelector("input"))??null}posOf(e){return{row:Number(e.dataset.row),col:Number(e.dataset.col)}}focusCell(e){const t=Math.max(0,Math.min(e.row,this.rows.length)),n=Math.max(0,Math.min(e.col,this.columns.length-1)),s=this.inputAt(t,n);s&&(s.focus(),s.select())}keepsLastRow(){var e;return!((e=this.model)!=null&&e.keepLastRow)||this.rows.length>1?!1:(this.notes=[this.model.keepLastRow],this.renderNote(),!0)}write(e,t){if(e!==this.rows){if(e.length>Vs){this.notes=[`A table can have ${Vs} rows here. Edit larger tables in the code.`],this.renderNote();return}this.handlers.change(e,t)}}onInput(e,t=!0){var u;const{row:n,col:s}=this.posOf(e);if(this.typing=e,this.notes=[],this.menuFor===e&&(this.filter=e.value,this.renderMenu()),this.columns.length===1&&e.value.trim()==="")return;const o=n===this.rows.length&&e.value.trim()!=="",r=o&&s!==0&&this.columns.length>=2?Xi(this.rows):void 0,l=o?$o(this.columns,(u=this.model)==null?void 0:u.defaults,r,s):void 0,a=e.value,h=e.selectionStart===a.length&&e.selectionEnd===a.length,c=t&&h&&this.menuFor!==e?fv(this.choicesFor(e),a):void 0;c&&(e.value=c.text,e.setSelectionRange(a.length,c.text.length)),this.write(Vh(this.rows,n,s,e.value,this.columns.length,c==null?void 0:c.quoted,l),!0),c&&document.activeElement===e&&e.setSelectionRange(a.length,c.text.length)}commitEmptyRow(e){const{row:t}=this.posOf(e);return this.columns.length!==1||e.value.trim()!==""||t>=this.rows.length||(this.typing=null,this.keepsLastRow())?!1:(this.write(zo(this.rows,t),!1),!0)}onKeydown(e,t){var o,r;if(e.isComposing)return;if(this.menuFor===t){const l=this.shown.length;if((e.key==="ArrowDown"||e.key==="ArrowUp")&&l>0){e.preventDefault(),this.active=e.key==="ArrowDown"?(this.active+1)%l:(this.active-1+l)%l,this.markActive();return}if(e.key==="Enter"&&this.active>=0){e.preventDefault(),this.choose(this.shown[this.active]);return}if(e.key==="Escape"){e.preventDefault(),this.closeMenu();return}(e.key==="Tab"||e.key==="Enter")&&this.closeMenu()}const n=this.posOf(t),s=gv(e,n,{rows:this.rows.length,cols:this.columns.length,selectionStart:t.selectionStart??0,selectionEnd:t.selectionEnd??0,length:t.value.length,skipFirst:this.columns.length>1&&Xi(this.rows)!==void 0&&!((r=(o=this.model)==null?void 0:o.defaults)!=null&&r.some(l=>l.column===this.columns[0])),...this.tabStart===null?{}:{tabStart:this.tabStart}});if(s)switch(e.preventDefault(),s.type){case"move":{e.key==="Tab"&&!e.shiftKey?this.tabStart??(this.tabStart=n.col):this.tabStart=null;let l=s.to;this.commitEmptyRow(t)&&l.row>n.row&&(l={row:l.row-1,col:l.col}),this.focusCell(l);break}case"delete-row":if(this.typing=null,this.keepsLastRow())break;this.write(zo(this.rows,n.row),!1),this.focusCell(n);break;case"revert":t.value!==this.startValue&&(t.value=this.startValue,this.onInput(t)),t.select();break;case"undo":this.typing=null,this.handlers.undo();break;case"redo":this.typing=null,this.handlers.redo();break}}choicesFor(e){var s;const{row:t,col:n}=this.posOf(e);return((s=this.optionColumn(n))==null?void 0:s.values)??uv(this.rows,n,t)}optionColumn(e){var n,s,o;const t=(n=this.columns[e])==null?void 0:n.toLowerCase();return(o=(s=this.model)==null?void 0:s.optionColumns)==null?void 0:o.find(r=>r.column.toLowerCase()===t)}syncPick(){var f;const e=document.activeElement,t=e instanceof HTMLInputElement&&this.body.contains(e)?e:null,n=this.menuFor??this.hover??t,s=n?this.choicesFor(n):[];if(!n||s.length===0){this.pick.hidden=!0,this.pickFor=null;return}const o=s.length===Qr.length&&s.every((d,p)=>!d.quoted&&d.text===Qr[p]),r=(f=this.optionColumn(this.posOf(n).col))==null?void 0:f.source,l=r?`Pick one of the values of ${r}`:o?"Pick true or false":"Pick one of the values already in this column";this.pick.title=l,this.pick.setAttribute("aria-label",l),this.pickFor=n,this.pick.hidden=!1;const a=this.el.getBoundingClientRect(),h=n.getBoundingClientRect(),c=(this.body.closest(".tw-scroll")??this.el).getBoundingClientRect(),u=Math.min(h.right,c.right);this.pick.style.left=`${u-a.left-22}px`,this.pick.style.top=`${h.top-a.top+2}px`,this.pick.style.height=`${h.height-4}px`}openMenu(e){this.menuFor=e,this.filter="",this.renderMenu()}closeMenu(){this.menuFor=null,this.active=-1,this.shown=[],this.menu.hidden=!0}renderMenu(){const e=this.menuFor;if(!e)return;const t=this.filter.trim().toLowerCase();if(this.shown=this.choicesFor(e).filter(r=>r.text.toLowerCase().includes(t)),this.active=-1,this.shown.length===0){this.menu.hidden=!0;return}const n=e.value.trim();this.menu.replaceChildren(...this.shown.map((r,l)=>{const a=document.createElement("li");return a.setAttribute("role","option"),a.dataset.index=String(l),a.textContent=r.text,a.setAttribute("aria-selected",String(r.text===n)),a}));const s=this.el.getBoundingClientRect(),o=e.getBoundingClientRect();this.menu.style.left=`${o.left-s.left}px`,this.menu.style.top=`${o.bottom-s.top}px`,this.menu.style.minWidth=`${o.width}px`,this.menu.hidden=!1}markActive(){var e,t;Array.from(this.menu.children).forEach((n,s)=>n.classList.toggle("active",s===this.active)),(t=(e=this.menu.children[this.active])==null?void 0:e.scrollIntoView)==null||t.call(e,{block:"nearest"})}choose(e){var l;const t=this.menuFor;if(!t)return;const{row:n,col:s}=this.posOf(t);this.closeMenu(),this.typing=null,this.notes=[];const o=this.columns.length>=2&&s!==0?Xi(this.rows):void 0,r=n===this.rows.length?$o(this.columns,(l=this.model)==null?void 0:l.defaults,o,s):void 0;this.write(Vh(this.rows,n,s,e.text,this.columns.length,e.quoted,r),!1),this.focusCell({row:n,col:s})}onPaste(e,t){var h,c;const n=((h=e.clipboardData)==null?void 0:h.getData("text/plain"))??"",{row:s,col:o}=this.posOf(t);if(/[\t\n]/.test(n.trim())){const u=Qd(n,this.columns);if(!u)return;e.preventDefault(),this.typing=null,this.notes=u.notes,this.write(dv(this.rows,s,o,u.rows,this.columns.length,$o(this.columns,(c=this.model)==null?void 0:c.defaults,void 0,-1)),!1),this.renderNote();return}const r=rc(n);if(r===void 0)return;e.preventDefault();const l=t.selectionStart??t.value.length,a=t.selectionEnd??l;t.setRangeText(r,l,a,"end"),this.onInput(t)}}function yv(){const i="http://www.w3.org/2000/svg",e=document.createElementNS(i,"svg");e.setAttribute("viewBox","0 0 12 12"),e.setAttribute("width","12"),e.setAttribute("height","12"),e.setAttribute("aria-hidden","true");for(const[t,n]of[[4,4],[1,1]]){const s=document.createElementNS(i,"rect");s.setAttribute("x",String(t)),s.setAttribute("y",String(n)),s.setAttribute("width","7"),s.setAttribute("height","7"),s.setAttribute("fill","var(--panel)"),s.setAttribute("stroke","currentColor"),e.append(s)}return e}const bd=["code-results","inputs-results","output"];function uo(i){return i==="split"||i==="code"?"code-results":i==="calculator"||i==="results"?"inputs-results":bd.find(e=>e===i)??"code-results"}function wv(i){const e=/^#view=([a-z-]+)(?:&sheet=.*)?$/.exec(i);return e?bd.find(t=>t===e[1])??null:null}const jl=(i,e)=>`#view=${i}${e===void 0?"":`&sheet=${encodeURIComponent(e)}`}`,yd="  ",vv=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head);if(t.head!==n.to||!(Zd(n.text)||lc(n.text)&&!He(fe(i),n.number-1)||xv(i,n.text,n.number-1)))return!1;const r=`
`+/^\s*/.exec(n.text)[0]+yd;return e(i.update({changes:{from:t.head,insert:r},selection:{anchor:t.head+r.length},scrollIntoView:!0,userEvent:"input"})),!0};function xv(i,e,t){var r;const n=/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*([\p{L}_][\p{L}\p{N}_]*)\s*(#.*)?$/u.exec(e);if(!n||He(fe(i),t))return!1;const s=((r=i.field(Me,!1))==null?void 0:r.shown.lines)??[],o=n[1].toLowerCase();return s.some(l=>l.kind==="value"&&l.name.toLowerCase()===o&&l.valueType==="table"&&l.line!==t+1)}const kv=({state:i,dispatch:e})=>{var c;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from),o=n.text.slice(t.head-n.from);if(!/^[\p{L}_][\p{L}\p{N}_]*\s*=\s*\S/u.exec(s.trimEnd())||/=\s*table\b/i.test(s)||s.includes("#")||(((c=s.match(/"/g))==null?void 0:c.length)??0)%2===1||!(/\s$/.test(s)||/^\s/.test(o))||!Ut(o)||lc(s)||He(fe(i),n.number-1))return!1;const l=t.head-(s.length-s.trimEnd().length),a=t.head+(o.length-o.trimStart().length),h=`
`+yd;return e(i.update({changes:{from:l,to:a,insert:h},selection:{anchor:l+h.length},scrollIntoView:!0,userEvent:"input"})),!0},Ct=i=>i.replace(/"[^"]*"/g,e=>" ".repeat(e.length)).replace(/#.*$/,""),_v=({state:i,dispatch:e})=>{var d;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from),o=n.text.slice(t.head-n.from);if(!/,\s*$/.test(Ct(s))||Ct(s)!==Ct(n.text).slice(0,s.length)||s.includes("#")||(((d=s.match(/"/g))==null?void 0:d.length)??0)%2===1)return!1;const r=fe(i);if(He(r,n.number-1))return!1;let l=n.number-1,a=null;for(;l>=0&&(a=/^\s*with\s+/i.exec(r[l]),!(a&&Ut(r[l])||l===0));){if(!/,\s*$/.test(Ct(r[l-1])))return!1;l--}if(!a||!Ut(r[l]))return!1;const h=`
`+" ".repeat(a[0].length),c=Ct(o).trim()!=="",u=c?t.head-(s.length-s.trimEnd().length):n.to,f=c?t.head+(o.length-o.trimStart().length):n.to;return e(i.update({changes:{from:u,to:f,insert:h},selection:{anchor:u+h.length},scrollIntoView:!0,userEvent:"input"})),!0},Sv=({state:i,dispatch:e})=>{var d;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=fe(i),o=n.number-1;if(o===0||Ut(n.text)||!/,\s*$/.test(Ct(s[o-1]))||He(s,o))return!1;const r=n.text.slice(0,t.head-n.from),l=n.text.slice(t.head-n.from);if(r.includes("#")||(((d=r.match(/"/g))==null?void 0:d.length)??0)%2===1||/,\s*$/.test(Ct(r)))return!1;let a=o-1;for(;a>0&&!(Ut(s[a])&&/^\s*with\s/i.test(s[a]));){if(!/,\s*$/.test(Ct(s[a-1])))return!1;a--}if(!/^\s*with\s/i.test(s[a])||!Ut(s[a]))return!1;const h=/^\s*/.exec(s[a])[0],c=t.head-(r.length-r.trimEnd().length),u=t.head+(l.length-l.trimStart().length),f=`
`+h;return e(i.update({changes:{from:c,to:u,insert:f},selection:{anchor:c+f.length},scrollIntoView:!0,userEvent:"input"})),!0},Cv=new Set("-._!$'()*,;:@/?=");function Av(i){let e="";for(const t of i)t===`
`?e+="~":t===" "?e+="+":t==="~"?e+="%7E":/[A-Za-z0-9]/.test(t)||Cv.has(t)?e+=t:e+=encodeURIComponent(t);return e}function Mv(i){return decodeURIComponent(i.replace(/\+/g," ").replace(/~/g,`
`))}function Ev(i){let e="";for(const t of i)e+=String.fromCharCode(t);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Tv(i){const e=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(e,t=>t.charCodeAt(0))}async function wd(i,e){const t=e.writable.getWriter();return t.write(i).catch(()=>{}),t.close().catch(()=>{}),new Uint8Array(await new Response(e.readable).arrayBuffer())}async function Lv(i){const e=`d=${Av(i)}`;if(typeof CompressionStream>"u")return e;try{const t=await wd(new TextEncoder().encode(i),new CompressionStream("deflate-raw")),n=`z=${Ev(t)}`;return n.length<e.length?n:e}catch{return e}}async function Ov(i){const e=i.replace(/^\?/,"");try{if(e.startsWith("d="))return Mv(e.slice(2));if(e.startsWith("z=")){const t=await wd(Tv(e.slice(2)),new DecompressionStream("deflate-raw"));return new TextDecoder().decode(t)}}catch{}return null}const el=8e3,Dv=/^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*$/u;function Bv(i,e){if(i.selection.ranges.length>1)return;const t=i.selection.main,n=i.doc.lineAt(t.from);if(Dv.test(n.text.slice(0,t.from-n.from))){const u=rc(e);return u===void 0?void 0:{changes:{from:t.from,to:t.to,insert:u},selection:{anchor:t.from+u.length},scrollIntoView:!0,userEvent:"input.paste"}}const s=i.doc.lineAt(t.to),o=s.text.slice(t.to-s.from),r=t.empty?fe(i):(i.doc.sliceString(0,t.from)+i.doc.sliceString(t.to)).split(`
`),l=ep(r,n.number-1,e);if(!l)return;const a=l.lines.join(`
`),h=l.replace?n.from:t.from,c=l.replace?a:`${o}
${a}`;return{changes:{from:h,to:s.to,insert:c},selection:{anchor:h+c.length},scrollIntoView:!0,userEvent:"input.paste"}}function $h(i){const e=[];let t=/^\s*/.exec(i)[0].length,n=i.length;for(const s of i.matchAll(/"[^"]*"?|[,#]/g)){if(s[0]==="#"){n=s.index;break}s[0]===","&&(e.push({from:t,to:s.index}),t=s.index+1)}return e.push({from:t,to:n}),e}function Rv(i,{from:e,to:t}){const n=i.slice(e,t).trimEnd();return n===""?t:e+n.length}const vd=i=>({state:e,dispatch:t})=>{const n=e.selection.main;if(!n.empty||e.selection.ranges.length>1)return!1;const s=e.doc.lineAt(n.head),o=fe(e),r=d=>d>=1&&d<=e.doc.lines&&!/^\s*(#|$)/.test(o[d-1])&&He(o,d-1);if(!r(s.number))return!1;const l=$h(s.text),a=n.head-s.from;let h=l.filter(d=>d.from<=a).length-1;if(h<0&&i<0)return!1;h+=i;let c=s,u=l;if(h<0||h>=u.length){let d=s.number+i;for(;d>=1&&d<=e.doc.lines&&/^\s*(#|$)/.test(o[d-1]);)d+=i;if(!r(d))return!0;c=e.doc.line(d),u=$h(c.text),h=i>0?0:u.length-1}const f=u[h];if(f.from===f.to&&c.text[f.from-1]===","){const d=c.from+f.to,p=e.update({changes:{from:d,insert:" "},selection:{anchor:d+1},userEvent:"input"});return t(p),t(p.state.update({selection:{anchor:p.state.doc.line(c.number).to},scrollIntoView:!0})),!0}return t(e.update({selection:{anchor:c.from+Rv(c.text,f)},scrollIntoView:!0,userEvent:"select"})),!0},Iv=vd(1),Nv=vd(-1),Pv=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head);return n.length===0||n.text.trim()!==""?!1:(e(i.update({changes:{from:n.from,to:n.to,insert:`
`},selection:{anchor:n.from+1},scrollIntoView:!0,userEvent:"input"})),!0)},xd=N.define(),kd=te.define({create:()=>null,update(i,e){if(e.effects.some(t=>t.is(xd))){const{from:t,text:n}=e.state.doc.lineAt(e.state.selection.main.head);return{from:t,text:n}}return e.docChanged?null:i}});function Wv(i,e){let t=/^\s*/.exec(i)[0].length,n=0;for(const s of i.matchAll(/"[^"]*"|,/g)){if(n===e)break;if(s[0]===",")for(n++,t=s.index+1;i[t]===" ";)t++}return t}const zh=i=>({state:e,dispatch:t})=>{var h;const n=e.selection.main;if(!i&&!n.empty||e.selection.ranges.length>1)return!1;const s=e.doc.lineAt(n.head),o=i?s.to:n.head,r=e.field(kd,!1);if(r&&r.from===s.from&&r.text===s.text)return t(e.update({changes:{from:s.from,to:s.to,insert:`
`},selection:{anchor:s.from+1},scrollIntoView:!0,userEvent:"input"})),!0;if(/^\s*(#|$)/.test(s.text)||s.text.slice(o-s.from).trim()!=="")return!1;const l=fe(e),a=s.number-1;if(!He(l,a))return!1;for(const c of e.field(Me).latest.lines){if(c.kind!=="value"||!((h=c.table)!=null&&h.defaults))continue;const u=Sn(l,c.line-1);if(typeof u=="string"||a<=u.header||a>u.last)continue;const{defaults:f}=c.table,d=u.columns.map(x=>{const y=f.find(_=>_.column===x);return y?oc(y):""}),p=d.indexOf(""),m=d.join(", "),g=p<0?m.length:d.slice(0,p).reduce((x,y)=>x+y.length+2,0),b=/^\s*/.exec(s.text)[0],k=`
`+b+m.slice(0,g)+m.slice(g).trimEnd(),w=e.update({changes:{from:s.to,insert:k},selection:{anchor:s.to+1+b.length+g},effects:xd.of(null),scrollIntoView:!0,userEvent:"input"});if(t(w),p>=0){const x=w.state.doc.line(s.number+1);t(w.state.update({selection:{anchor:x.from+Wv(x.text,p)}}))}return!0}return!1},Ko={enter:zh(!1),modEnter:zh(!0),extension:kd},Fv=({state:i,dispatch:e})=>{var r;const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=t.head-n.from;if(n.text[s-1]!==",")return!1;const o=((r=/^ +/.exec(n.text.slice(s)))==null?void 0:r[0].length)??0;return o===0||!He(fe(i),n.number-1)?!1:(e(i.update({selection:{anchor:t.head+o},scrollIntoView:!0})),!0)},Hv=({state:i,dispatch:e})=>{const t=i.selection.main;if(!t.empty||i.selection.ranges.length>1)return!1;const n=i.doc.lineAt(t.head),s=n.text.slice(0,t.head-n.from);return s.trim()===""||/[,\s]$/.test(s)||s.includes("#")||!sc(fe(i),n.number-1)?!1:(e(i.update({changes:{from:t.head,insert:"_"},selection:{anchor:t.head+1},userEvent:"input.type",scrollIntoView:!0})),!0)},Vv=`# only true and false: 1 and 0 are numbers, and text is text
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
`,qv=`# any is \`or\` over many values, all is \`and\`; a blank counts as unknown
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
  with some = any(paid),
       every = all(paid),
       large = any(amount > 200)

# on each row, up to it or for its group
flags = invoices
  with so_far = all(paid running),
       customer_paid = all(paid per customer)
`,$v=`# A line that is just an expression is calculated and shown: it needs no name.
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
`,zv=`expenses = table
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
`,Kv=`# Any step may follow the \`with\` of a \`by\`: complete, where, keep, drop, or sort and limit.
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
`,jv=`a = 10
b = a * (
c = a + 5
d = b + 1
`,Uv=`# \`across\` turns one key into columns: one row per person, one column per category.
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
`,Gv=`expenses = table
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
       n = count(amount),
       food = sum(amount where kind = "food"),
       rows = count(),
       limit = lookup budget.limit where budget.dept = expenses.dept,
       left = limit - total

hr = lookup per_dept where dept = "Hr"
hr_left = hr.left
sales_left = lookup per_dept.left where dept = "Sales"
totals = sum(per_dept.total)
worst = min(per_dept.left)
`,Yv=`sales = table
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
`,Jv=`# A chart draws the first column on the x axis and every other column of numbers as a series.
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
`,Xv=`t = table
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
`,Qv=`# complete: a row for every step of the first column (the index), so a chart's x axis is even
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
`,Zv=`start = 2024-01-31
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
`,ex=`invalid_date = 2023-02-29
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
`,tx=`# Invoices and a payment schedule for what is overdue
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
  with invoiced = sum(amount),
       invoice_count = count()
  sort month desc

# Pay off the overdue amount in five monthly instalments
loan = overdue_total
monthly_rate = 1%
instalments = 5
first_payment = 2024-03-31

schedule = n 1..instalments
  with date = add_months(first_payment, n - 1),
       weekday = weekday_of(date),
       balance_start = if(row = 1, loan, prev.balance_end),
       interest = balance_start * monthly_rate,
       repayment = loan / instalments,
       balance_end = balance_start - repayment,
       payment = repayment + interest

total_paid = sum(schedule.payment)
last_payment = max(schedule.date)
weekend_payments = count(schedule where weekday > 5)
`,nx=`half_month = 1.5 months
no_space = 30days
hours = 2 hours
month_plus_number = 1 month + 1
minus_date = 1 month - 2024-01-01
divided = 2 months / 2
fractional = 1 month * 1.5
compared = 1 month < 30 days
out_of_range = 9999-12-31 + 1 month
`,ix=`start = 2023-01-30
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
`,sx=`# a ( that is never closed is an error on the line that opened it, and says why it stopped; what follows is unaffected.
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
`,ox=`# a ( that is not closed on its line goes on below it, on lines indented more, until it is closed.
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
       size = if(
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
`,rx=`exam = table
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
`,lx=`# A hint can also go on a line of its own, directly above the statement it describes.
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
`,ax=`# @chart draws a table result as a chart, besides the table itself.
# The first column is the x axis; every other visible column of numbers is a line or a set of bars.
start = 10_000
rate = 5%
deposit = 1_000

growth = year 0..3
  with balance = if(row = 1, start, prev * (1 + rate) + deposit),
       interest = if(row = 1, 0, balance - prev.balance),
       note = "text columns are left out",
       _tmp = balance * 2  @chart line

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
`,hx=`# @default says what a new row of a table typed in gets in a column. Only the grid in the Inputs panel uses it, when it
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
`,cx=`# @divide draws a thin rule between two rows where a column changes: blocks per month, say.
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
`,ux=`# @filter puts buttons on a calculated table that narrow the view by one column; the value stays the whole table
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
`,fx=`vat = 25%   @hidden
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
`,dx=`# @note is free text a reader sees with the line: under an input, a result or a table.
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
`,px=`# @picker shows an input's choices among the results, where they matter, not with the other inputs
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
`,mx=`# @sticky keeps the first column of a table in view when it is scrolled sideways.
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
`,gx=`# @subtotal adds a row at the end of each @divide block, with the same cells @total would give for that block's rows.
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
`,bx=`# @total puts a footer under a table: one aggregate for each column named, over the rows shown.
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
`,yx=`# a case that matches nothing is never a silent blank: the last value is for everything else
x = 5
even = if(x < 10, "low", x < 100, "mid")
two = if(x < 10, "low")
one = if(x < 10)
none = if()

# the error of a case that is worked out shows, and one that is not is never looked at
reached = if(x < 3, 1, 1 / 0 > 1, 2, 3)
not_reached = if(x < 10, 1, 1 / 0 > 1, 2, 3)
`,wx=`# if(c1, v1, c2, v2, ..., else) is the cases in order, ending with what is left. It is exactly the nested if.
amounts = table
  n
  5
  50
  500

banded = amounts
  with band = if(n < 10, "low", n < 100, "mid", "high"),
       nested = if(n < 10, "low", if(n < 100, "mid", "high")),
       same = band = nested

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
`,vx=`big = inf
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
`,xx=`a = 0.
b = 
c = -
d = "Sa
e = 1 / 0
f = x + 1
g = 0.05
`,kx=`# After \`sort\` and \`limit\` only \`keep\` or \`drop\` can follow, once. The other steps would filter, regroup or
# reorder the rows that were just chosen, so they go before the \`sort\`.
t = table
  a, b
  1, 2
  3, 4

w = t sort a where b > 1
g = t sort a limit 1 by b
c = t sort a complete
twice = t sort a keep a drop b
`,_x=`# \`keep\` and \`drop\` can come last, after \`sort\` and \`limit\`: the rows are chosen first, then the columns.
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
`,Sx=`t = table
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
`,Cx=`expenses = table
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
`,Ax=`# @key marks the results a reader sees first
price = 400_000
years = 5

yearly = price / years
monthly = yearly / 12  @key

# a table can be key too
costs = table
  item, amount
  Fuel, 12_000
  Tyres, 3_000

summary = costs keep item, amount  @key

# errors
typed_in = 5  @key
hidden_and_key = yearly * 2  @key @hidden
`,Mx=`expenses = table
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
`,Ex=`t = table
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
`,Tx=`t = table
  a, b
  1, 5
  2, 7
  3, 9

no_key = t sort a limit 1 per

text_n = t sort a limit "two" per a

unknown_key = t sort a limit 1 per nope

after_per = t sort a limit 1 per a where a > 1
`,Lx=`t = table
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
`,Ox=`expenses = table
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
`,Dx=`# Sales has a budget row, Marketing does not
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
       left = limit - spent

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
`,Bx=`# Angles are in radians; to_radians and to_degrees convert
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
`,Rx=`t = table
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
`,Ix=`# \`__color_<column>\` colours single cells of that column; \`__color\` the whole row.
today = 2026-11-07

accounts = table
  name, balance, due
  Acme, -50, 2026-10-01
  Bolt, 200, 2026-11-10
  Crow, 10, 2026-12-01
  with __color_balance = if(balance < 0, "bad", if(balance > 100, "good", "ok")),
       __color_due = if(due < today, "bad", if(due - today < 7, "warn", "ok")),
       __color = if(balance < 0 and due < today, "bad", "ok")

# a name that matches no column is an error in every row, never a quiet no-op
typo = accounts with __color_balanc = "bad"

# it rides along, and can be made in a \`with\` too
negative = accounts where balance < 0
flagged = accounts with __color_name = if(balance > 100, "warn", "ok")
`,Nx=`# \`__color\` is a meta column: hidden in every view, and it asks for a colour on the row: "good", "warn" or "bad".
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
`,Px=`# \`__\` names are the tool's. Only \`__color\` is in use; any other is reserved for later.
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
`,Wx=`# mod(m, n): the remainder, with the sign of n (like floor, Excel and Python)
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
`,Fx=`exam = table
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
`,Hx=`today = 2026-03-17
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
       next_day = month_begin + 1 day
`,Vx=`# Mortgage
loan = 8000000
interest = 0.03
mortgage = (loan * 0.02 + loan * interest) / 12
`,qx=`Loan = 100
loan = 200
twice = LOAN * 2

# function names are case-insensitive too
biggest = MAX(Loan, 50)
mean = Avg(Loan, 50, 0)
`,$x=`big = 8_000_000
frac = 0.1 + 0.2
price = 19.99 * 3
sci = 1.3e8
suffix = 3M
unit = 5 USD

# constants
r = 10
area = pi * r ^ 2
half = pi / 2
`,zx=`# @options table.column: the choices are the values of a column, so they follow the table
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
`,Kx=`# @options column table.column: a column of a table typed in takes its values from a column of another table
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
`,jx=`# Mortgage: the reader picks among the values the author offers (the value on the line is one of them)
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
`,Ux=`paid = 30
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
`,Gx=`p1 = 5%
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
  with more = share + share,
       times = share * 2
`,Yx=`# a 200_000 loan at 6% a year over 30 years, paid monthly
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
`,Jx=`a = -2^2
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
`,Xx=`# a private name is only for the lines of a block, and it is not in the table it was made in
t = table
  epic, n
  1, 5
  2, 7

s = t
  with _half = n / 2,
       rest = n - _half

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
`,Qx=`# a block line whose name is _ and a letter is private: a step of the calculation. The lines after it can read it,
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
  with _num_done = count(tickets.done where tickets.epic = id and tickets.done),
       _num_total = count(tickets.epic where tickets.epic = id),
       progress = concat(_num_done, "/", _num_total)

# derived tables have the real columns only; the statement's own view keeps its steps as hidden columns
started = status where progress <> "0/1"
names = status keep title, progress

# in a by block a step can use another, and a sort key can use one
per_epic = tickets by epic
  with _total = count(done),
       _done = count(done where done),
       share = _done / _total
  sort _total desc

# one step on the line, then the chain goes on
doubled = epics with _twice = id * 2 keep title

# a series: the step is hidden and not kept
growth = n 1..3
  with _step = n * 10,
       balance = prev_or(0) + _step

# computed columns of a table literal may have steps too
sums = table
  a, b
  1, 2
  3, 4
  with _sum = a + b,
       double = _sum * 2

big = sums where double > 6

# the counter of a range can be private too, as a step to the first real column (a chart takes that as its axis)
wave = _n 1..3
  with x = _n / 10,
       y = x * 2

drawn = wave keep x, y
`,Zx=`# quarter_of gives the quarter (1 to 4); quarter_start gives the first day of it, marked as a quarter like month_start marks a month.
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
  with quarter_no = quarter_of(date),
       quarter_begin = quarter_start(date)

# errors
bad_text = quarter_of("July")
bad_start = quarter_start(5)
`,ek=`# the columns of a range are a \`with\`, on the line or below it, and more steps can follow
squares = x 1..5 with y = x^2, z = x^3

big = x 1..5
  with y = x^2
  where y > 5
  sort y desc

# a column can read a column below it in the row before
running = n 1..4
  with start = if(row = 1, 100, prev.stop),
       stop = start - n * 10
`,tk=`t = table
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
`,nk=`scores = table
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
`,ik=`# only a blank is replaced: an error is not "no value", and 0, false and empty text are values
t = table
  a, b
  1, 0
  , 2

r = t
  with safe = replace_blank(a / b, -1),
       zero = replace_blank(b, 99)

wrong_count = replace_blank(1)
wrong_count2 = replace_blank(1, 2, 3)
`,sk=`# replace_blank(x, y) is x, or y where x is blank. Only a blank: 0, false, empty text and errors stay.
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
  with paid = replace_blank(amount, 0),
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
`,ok=`by = 5
rate = 2
after = rate * 2
use_by = by + 1
if = 1
MAX = 4
`,rk=`# floor, ceil, round and abs; they also work on the columns of a table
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
`,lk=`# \`running\` and \`per\` are for a \`with\` on a table, they come in that order, and an aggregate on its own is still one value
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
`,ak=`# \`running\` and \`per\` say which rows an aggregate in a \`with\` adds up: those up to this one, and those with the same key.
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
  with spent = sum(amount running per category),
       budget_left = (lookup budget.amount where budget.category = expenses.category) - spent

# the total of the category on every row, so a share of it
shares = expenses
  with category_total = sum(amount per category),
       share = amount / category_total

# over the whole table, and with a filter: a row that fails it still shows what the others add up to
all_rows = expenses
  with so_far = sum(amount running),
       costs_so_far = sum(amount running per category where kind = "cost")

# other aggregates work the same way
others = expenses
  with n = count(amount running per category),
       biggest = max(amount running per category),
       average = avg(amount per category)
`,hk=`start = 10_000
rate = 5%
deposit = 200

# each row builds on the one above it
growth = year 0..3
  with balance = if(row = 1, start, prev * (1 + rate) + deposit),
       interest = if(row = 1, 0, balance - prev.balance)

final = lookup growth.balance where growth.year = 3
total_interest = sum(growth.interest)
best = max(growth.balance)

# the closed formula gives the same answer
closed = start * (1 + rate)^3 + deposit * ((1 + rate)^3 - 1) / rate
`,ck=`backwards = n 5..1
decimals = n 1..2.5
too_many = n 1..100000
text_end = n 1.."three"
no_counter = 1..3
reserved = prev 1..3
outside = prev * 2

# an error in one row follows the rows that read it with prev
gradual = k 1..3
  with d = if(row = 1, 1, 1 / (2 - k)),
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
  with d = 1 / (2 - k),
       acc = if(row = 1, 0, prev) + d
`,uk=`loan = 1200
rate = 1%
months = 3

# prev.balance_end reads a line that is defined further down, in the previous row
schedule = month 1..months
  with balance_start = if(row = 1, loan, prev.balance_end),
       interest = balance_start * rate,
       repayment = loan / months,
       balance_end = balance_start - repayment,
       payment = repayment + interest

total_paid = sum(schedule.payment)
final_balance = lookup schedule.balance_end where schedule.month = months

# a rate that differs per row, looked up by the row's counter
rates = table
  year, rate
  1, 2%
  2, 3%
  3, 4%

savings = year 1..3
  with r = lookup rates where rates.year = savings.year,
       balance = if(row = 1, 1000 * (1 + r.rate), prev * (1 + r.rate))

# the single-value lookup gives the rate directly, without a hidden row line
savings2 = year 1..3
  with rate_value = lookup rates.rate where rates.year = savings2.year,
       balance = if(row = 1, 1000 * (1 + rate_value), prev * (1 + rate_value))
`,fk=`start = 1000
rate = 10%
lag = 1

# row is 1 in the first row, 2 in the second, and so on, wherever the counter starts
loan = year 5..7
  with balance = if(row = 1, start, prev) * (1 + rate),
       row_no = row

# a check for each reference: the earlier row must exist
fibonacci = n 1..8
  with f = if(row < 2, 1, prev) + if(row < 3, 0, prev(2))

# further back than one row; the number of rows back can be any whole-number expression
sales = n 1..6
  with v = n * 10,
       three_back = if(row > 3, prev(3).v, 0),
       difference = v - if(row > 2, prev(2).v, v),
       average = (v + if(row > lag, prev(lag).v, v)) / 2

# prev_or(x) is if(row = 1, x, prev): x in the first row, the previous value after that
savings = year 1..3
  with balance = prev_or(start) * (1 + rate)

# prev_or(x, n) is if(row > n, prev(n), x): x until there are n rows behind
quarters = n 1..6
  with v = n * 10,
       four_ago = v - prev_or(0, 4),
       double = prev_or(v, 2) + v
`,dk=`# a leading comment belongs to the first sheet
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
`,pk=`x = 0
safe = if(x = 0, 0, 1 / x)
guarded = if(x <> 0, 1 / x, -1)
and_ok = x <> 0 and 1 / x > 2
or_ok = x = 0 or 1 / x > 2
unguarded = 1 / x
`,mk=`discount = 1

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
`,gk=`matches = table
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
`,bk=`matches = table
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
`,yk=`# What a step line is not, and what goes wrong with one.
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
`,wk=`# The steps of a chain can go on the lines below a statement, indented, one step on each line.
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
`,vk=`limit = 100

budget = table
  dept, limit
  Sales, 50000

bad = budget where limit > 10
ok = budget where budget.limit > 10
n = count(ok)
`,xk=`orders = table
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
`,kk=`people = table
  name, age, note
  "Smith, John", 41, "has, comma"
  Ann, 3_0, # a comment
  Bob,, 

ages = sum(people.age)
n = count(people)
names = count(people.name)
who = lookup people.age where name = "Smith, John"
eq = people with is_ann = (name = "Ann")
`,_k=`# A row can't follow a \`with\`, a computed column can't reuse a name, one that fails shows in its cell, and it needs the \`with\`.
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
`,Sk=`# Computed columns at the end of a table: \`name = expression\` lines below the rows.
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
`,Ck=`t = table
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
`,Ak=`grams_ethanol = 40
distribution_factor = 0.68
body_weight = 70
elimination_rate = 0.15

bac = hour 0..10
  with bac = max(0, grams_ethanol / (distribution_factor * body_weight) - elimination_rate * hour)

sober_after = first(bac.hour where bac.bac = 0)
`,Mk=`budget = table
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
`,Ek=`# Team expenses against budget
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
  with spent = sum(amount),
       limit = lookup budget.limit where budget.dept = expenses.dept,
       used = spent / limit,
       status = if(used > 1, "over", if(used >= warn_at, "close", "ok"))
  sort used desc

# Spent against the limit: keep leaves out the ratio and the status, which don't fit the scale
spent_vs_limit = per_dept keep dept, spent, limit  @chart bar

total = sum(expenses.amount)
last_30_days = sum(expenses.amount where expenses.date > today - 30 days)
`,Tk=`# across turns values into column names, and column names ignore case: Food and food would be one name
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
`,Lk=`# text is compared exactly: "Sales" and "sales" are two different values everywhere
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
`,Ok=`# text functions are loud about the wrong kind of value; only "no such part" is a blank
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
       safe = replace_blank(upper(note), "-")
`,Dk=`# text functions: building, cutting, cleaning and converting text. All exact: upper and lower are how to ignore case.
people = table
  family, given, code
  Lovelace, Ada, "INV-2026-0042"
  Turing, Alan, "INV-2025-0007"
  Hopper, Grace, "INV-2026-0100"

named = people
  with full = concat(family, ", ", given),
       year = to_number(split(code, "-", 2)),
       serial = to_number(part(code, -4)),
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
       exact = contains(note, "coffee"),
       replaced = replace(note, "coffee", "tea"),
       shout = upper(note)

# converting
n = to_number("1_234.5")
p = to_number("12%")
d = to_date("2026-03-14")
next_month = add_months(to_date("2026-01-31"), 1)

# cutting out of range is a blank, not an error
beyond = part("abc", 5)
piece = split("a-b", "-", 3)
rest = part("abcdef", 3)
`,Bk=`d = today
`,Rk=`# \`today\` is not in the document: the host gives it.
due = 2026-11-20
days_left = due - today
overdue = today > due
next_week = today + 1 week
`,Ik=`# No \`today\` in the document and none from the host: an error line, never the clock.
days_left = 2026-11-20 - today
after = days_left + 1
`,Nk=`# A document that sets \`today\` itself wins over the host's date.
today = 2024-03-15
due = 2024-03-20
days_left = due - today
`,Pk=`# sort and limit work on any table, after where and with as well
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
`,Wk=`# A name followed by ( is not a function the language has: say so, instead of an unexpected bracket
foo(100)
x = 3 + foo(1, 2)
y = sum(1, 2)
`,Fk=`total = price * quantity
price = 10
quantity = 3
after = price * quantity
uses_total = total + 1
`,Hk=`# verify(condition) checks the document. It goes on a line of its own and defines nothing.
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
`,Vk=`# weekday_of gives a day of the week, 1 (Monday) to 7 (Sunday). A view shows it as the day's name;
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
  with weekday = weekday_of(date),
       next_day = weekday + 1,
       double = weekday * 2
`,qk=`incomes = table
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
  with share = salary / salary_total,
       owed = share * total,
       paid = sum(expenses.amount where expenses.person = incomes.person),
       expense_count = count(expenses.amount where expenses.person = incomes.person),
       balance = paid - owed,
       non_negative = max(0, balance)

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
`,$k=`t = table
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
`,zk=`ws = table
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
       pct = share * 100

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
       over = amount > limit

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
  with balance = if(row = 1, amount, prev + amount),
       movement = if(row = 1, 0, amount - prev.amount),
       row_no = row

# several columns after one with, separated by commas: the same as one with each, so a later one sees the earlier
sized = t with half = a / 2, double = a * 2, both = half + double
`,Kk=`# Scenario: a household budget against what was actually spent, month by month: overspend, months without spending, savings.
# KNOWN GAP: no way to count distinct values, so the months a budget has run is counted on a table that has one row per month.
# KNOWN GAP: the running month is compared with its whole budget; a category paid on one day (rent) can't be spread over the days.
# KNOWN GAP: month × category needs every combination of two lists. \`by\` groups on existing values, so a category with no
# spending is missing from the per-category tables. One dimension works from the full list:
# \`budget with spent = sum(spending.amount where spending.category = budget.category)\`; with months too, it needs the
# Cartesian product idea (SPEC, Ideas).

@sheet Plan

@note The date the budget is read at: the month it falls in is still running
today = 2026-11-11  @options 2026-11-25, 2026-12-05

@note What comes in each month
income = 48000  @options 45000, 52000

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
savings_goal = 8000  @options 5000, 10000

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
  with spent = sum(amount),
       cap = lookup budget.cap where budget.category = spending.category,
       over = spent - cap,
       __color = if(over > 0, "bad", over > -cap * 10%, "warn", "ok")

@note The same as a grid: a row per month and a column per category, 0 where nothing was paid
@chart bar
grid = spending by month = month_start(date) across category
  with sum(amount) otherwise 0

@sheet Months

@note Per month: what was spent against what the budget allows, and what is left of the income. The running month is only so far. Over is red, and a month that leaves less than the savings goal is red too
per_month = spending by month = month_start(date)
  with spent = sum(amount),
       allowed = budget_total,
       over = spent - allowed,
       left = income - spent,
       __color_over = if(over > 0, "bad", "ok"),
       __color_left = if(left >= savings_goal, "good", "bad")  @total spent, left

@note What stays of the income, month by month and added up, against the goal for the same months
@chart line
@key
saved = per_month
  with account = sum(left running),
       goal = sum(savings_goal running)
  keep month, account, goal

@sheet Categories

@note How many months the budget has run, the running one included
months_gone = count(per_month.month)

@note Each category over the whole period: spent, what the limit allows for the months so far, and the difference. Biggest overspend first
by_category = spending by category
  with spent = sum(amount),
       allowed = (lookup budget.cap where budget.category = spending.category) * months_gone,
       over = spent - allowed
  sort over desc

@note The three categories furthest over their limit
@key
worst = by_category
  limit 3

@note How many months each category went over its limit
overruns = per_category by category
  with months_over = count(over where over > 0)
  sort months_over desc

@note The categories that stayed within their limit every month
within = overruns where months_over = 0
`,jk=`# What it costs to own a car in a Swedish city (SEK)
# Compare three models side by side, or pick one to see its full breakdown.
# Change any number and everything below recalculates.

# The models: what differs from car to car
cars = table
  model, price, resale_share, l_per_100km, kwh_per_100km, insurance, vehicle_tax, service, tyre_set_price
  Golf, 350_000, 45%, 6.5, 0, 7_000, 1_500, 4_500, 6_500
  "Volvo V60 hybrid", 560_000, 50%, 2, 10, 9_000, 1_000, 5_500, 9_000
  "Polestar 2", 480_000, 50%, 0, 18, 9_500, 360, 3_000, 11_000

# The same for every car
years = 5  @note How long you keep it
capital_rate = 4%  @note What the money would earn elsewhere (or the loan interest), per year
km_per_year = 12_000
fuel_price = 17.5  @note kr per litre
power_price = 2.5  @note kr per kWh, charging at home
congestion_per_year = 1_200  @note Trängselskatt (Stockholm, Göteborg), 0 elsewhere
inspection_per_year = 400  @note Besiktning, averaged over the years
repairs_per_year = 3_000  @note Wear and unplanned repairs
washing_per_year = 1_000

# Parking in the city
garage_per_month = 1_500  @note Garage or reserved spot at home
street_per_month = 300  @note Visitor and street parking elsewhere
parking_per_year = (garage_per_month + street_per_month) * 12

# Tyres: two changeovers a year, a storage place, and the sets wearing out
changeover_price = 600  @note One wheel change at a workshop
changeovers_per_year = 2
tyre_storage = 800  @note Däckhotell, per year
tyre_set_life_years = 8  @note Each set is only on the car half of the year

# Every cost of every model, a year at a time
per_model = cars
  with depreciation = price * (1 - resale_share) / years,
       interest = price * (1 + resale_share) / 2 * capital_rate,
       energy = km_per_year / 100 * (l_per_100km * fuel_price + kwh_per_100km * power_price),
       congestion = congestion_per_year,
       inspection = inspection_per_year,
       repairs = repairs_per_year,
       washing = washing_per_year,
       parking = parking_per_year,
       tyres = changeover_price * changeovers_per_year + tyre_storage + 2 * tyre_set_price / tyre_set_life_years  @hidden

# All models side by side
parts = per_model
  with value_loss = depreciation + interest,
       fixed = insurance + vehicle_tax + inspection + service + repairs + washing + tyres,
       city = parking + congestion
  keep model, value_loss, energy, fixed, city  @chart bar

@key
compare = parts
  with yearly = value_loss + energy + fixed + city,
       monthly = yearly / 12,
       per_km = yearly / km_per_year
  keep model, yearly, monthly, per_km
  sort yearly

# One model in detail
car = "Golf"  @options cars.model  @picker
m = lookup per_model where per_model.model = car

# The cost items (a list, so out of the way)
cost_items = table  @hidden
  item
  Depreciation
  Interest on capital
  Fuel and charging
  Congestion tax
  Insurance
  Vehicle tax
  Inspection
  Service
  Repairs
  Washing
  Parking
  Tyres and tyre changes

costs = cost_items
  with per_year = if(
    item = "Depreciation", m.depreciation,
    item = "Interest on capital", m.interest,
    item = "Fuel and charging", m.energy,
    item = "Congestion tax", m.congestion,
    item = "Insurance", m.insurance,
    item = "Vehicle tax", m.vehicle_tax,
    item = "Inspection", m.inspection,
    item = "Service", m.service,
    item = "Repairs", m.repairs,
    item = "Washing", m.washing,
    item = "Parking", m.parking,
    item = "Tyres and tyre changes", m.tyres,
    "unknown item"
  )

breakdown = costs keep item, per_year sort per_year desc  @total per_year

yearly = sum(costs.per_year)
monthly = yearly / 12
per_km = yearly / km_per_year
total_over_ownership = yearly * years
`,Uk=`# Scenario: a small consultancy: receivables, aging, VAT per quarter, top customer, tiered pricing.
# KNOWN GAP: 'bucket' groups sort alphabetically.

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
open_invoices = invoices
  with gross = net * (1 + vat),
       due = date + 30 days,
       paid = sum(payments.amount where payments.invoice = invoices.number),
       outstanding = gross - paid  @total gross, paid, outstanding  @filter customer

@note The aging buckets: each starts at the number of days overdue given in from_days (0 is not yet due)
buckets = table
  from_days, bucket
  0, not due
  1, 1-30
  31, 31-60
  61, 60+

@note The invoices that still have something to pay, with the days overdue and the bucket they fall in: the last bucket whose start it has passed (the buckets are in order)
aged = open_invoices where outstanding > 0
  with days_overdue = max(today - due, 0),
       bucket = last(buckets.bucket where buckets.from_days <= days_overdue)  @total outstanding

# VAT per quarter
@note The VAT we have charged, per month
vat_per_month = invoices by m = month_start(date)
  with vat_amount = sum(net * vat)  @total vat_amount

@note The VAT we have charged, per quarter
vat_per_quarter = invoices by q = quarter_start(date)
  with vat_amount = sum(net * vat)  @total vat_amount

# top customer
@note Revenue per customer, before VAT
per_customer = invoices by customer
  with revenue = sum(net)  @total revenue

@note The revenue of our biggest customer
largest = max(per_customer.revenue)

@note Who the biggest customer is
top_customer = lookup per_customer.customer where per_customer.revenue = largest  @key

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

@note How many invoices, and how much money, are in each aging bucket
@key
per_bucket = aged by bucket
  with invoice_count = count(),
       outstanding_total = sum(outstanding)  @total invoice_count, outstanding_total
`,Gk=`# Scenario: a couple splits shared costs in proportion to income.
# Also: the budget table is monthly while the expenses span two months (a modelling slip, not a language issue).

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

@note Each person's share of the costs in proportion to their salary, what they paid, and the balance (positive: paid more than their share)
@key
settlement = incomes
  with share = salary / salary_total,
       owed = share * total,
       paid = sum(expenses.amount where expenses.person = incomes.person),
       balance = paid - owed

@note Spending per month and category
per_month = expenses by month = month_start(date), category
  with sum_amount = sum(amount)

@note Spending per category against its limit, the biggest overspend first
vs_budget = expenses by category
  with sum_amount = sum(amount),
       cap = lookup budget.cap where budget.category = expenses.category,
       over = sum_amount - cap
  sort over desc

@note The most anyone is owed: the person who has paid the most beyond their share
largest_balance = max(settlement.balance)

@note Every payment in the order it was made
payments = expenses sort date  @total amount  @filter person
`,Yk=`# Scenario: mortgage with amortisation rules, a rate that changes over time, and a savings goal.
# KNOWN GAP: rates display rounded (4.25% shows as 0.04).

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
  with date = add_months(start, row - 1),
       balance_open = if(row = 1, loan, prev.balance_close),
       ltv = balance_open / property_value,
       required_rate = if(ltv > 0.7, 0.02, if(ltv > 0.5, 0.01, 0)),
       extra_rate = if(debt_to_income > 4.5, 0.01, 0),
       amortisation = loan * (required_rate + extra_rate) / 12,
       applies_from = max(rates.valid_from where rates.valid_from <= date),
       r = lookup rates.rate where rates.valid_from = applies_from,
       interest_cost = balance_open * r / 12,
       balance_close = balance_open - amortisation,
       # interest deduction: 30% up to 100k/year, 21% above; needs interest so far this calendar year
       interest_ytd = if(row = 1, interest_cost, if(year_of(date) = year_of(prev.date), prev + interest_cost, interest_cost)),
       # monthly credit = deduction on the YEAR's interest so far minus what was already credited
       deduction_ytd = if(interest_ytd <= 100000, 0.3 * interest_ytd, 30000 + 0.21 * (interest_ytd - 100000)),
       deduction = if(row = 1, deduction_ytd, if(year_of(date) = year_of(prev.date), deduction_ytd - prev.deduction_ytd, deduction_ytd)),
       cost_after_tax = amortisation + interest_cost - deduction

@note The first month the loan is at most half the value of the home
first_below_50 = min(schedule.month where schedule.ltv <= 0.5)

@note All the interest paid over the life of the loan
total_interest = sum(schedule.interest_cost)  @key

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

@note How many months until the down payment is reached
months_to_goal = min(savings.month where savings.balance >= goal)  @key
`,Jk=`# Scenario: a small project tracker: tasks with owners and estimates, progress, overdue work, workload, budget.

@sheet Plan

@note The date the tracker is read at
today = 2026-11-11  @options 2026-11-18, 2026-11-25

@note What one hour of work costs
hourly_rate = 900  @options 750, 1100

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
  with status = if(done = 100%, "done", due < today, "late", done > 0%, "in progress", "not started"),
       days_left = due - today,
       hours_left = estimate * (1 - done),
       cost_left = hours_left * hourly_rate,
       __color = if(status = "done", "good", status = "late", "bad", "ok"),
       __color_days_left = if(status = "done", "ok", days_left < 0, "bad", days_left <= 3, "warn", "ok")

@note How many tasks, hours and hours left there are in each status
per_status = plan by status
  with tasks = count(),
       hours = sum(estimate),
       left = sum(hours_left)
  sort left desc

@note The unfinished tasks that are late, the most overdue first
late = plan where status = "late"
  keep task, owner, due, days_left
  sort days_left

@note The hours left per person, and how many weeks that is at their weekly hours: over two weeks is amber, over three red
workload = plan by owner
  with hours_left_sum = sum(hours_left),
       weeks = hours_left_sum / (lookup team.hours_per_week where team.person = plan.owner),
       __color_weeks = if(weeks > 3, "bad", weeks > 2, "warn", "ok")
  sort weeks desc

@note The unfinished tasks in the order they are due
open_tasks = plan where hours_left > 0
  sort due  @filter owner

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

@note How much of the project is done, by hours
progress = hours_done / total_hours  @key

@note The busiest person, by weeks of work left
busiest = lookup workload.owner where workload.weeks = max(workload.weeks)

verify(sum(tasks.done) <= count(tasks.id))

@sheet Budget

@note The budget for the whole project
budget = 400_000

@note What the work left costs, per person
cost_per_owner = plan by owner
  with cost = sum(cost_left)
  sort cost desc

@note What all the work left will cost, and what that leaves of the budget
cost_left = sum(plan.cost_left)
budget_left = budget - cost_left  @key

@note Whether the work left fits in the budget
fits = if(budget_left >= 0, "yes", "no")  @key

verify(budget_left >= 0)
`;function _d(i){return Object.entries(i).map(([e,t])=>({name:e.split("/").pop().replace(/\.snurra$/,""),text:t})).sort((e,t)=>e.name.localeCompare(t.name))}const Sd=_d(Object.assign({"../../../examples/any-all-errors.snurra":Vv,"../../../examples/any-all.snurra":qv,"../../../examples/bare-expressions.snurra":$v,"../../../examples/block-after-chain-errors.snurra":zv,"../../../examples/block-after-chain.snurra":Kv,"../../../examples/broken-line.snurra":jv,"../../../examples/by-across.snurra":Uv,"../../../examples/by-block.snurra":Gv,"../../../examples/by-keys.snurra":Yv,"../../../examples/chart-keep-drop.snurra":Jv,"../../../examples/complete-errors.snurra":Xv,"../../../examples/complete.snurra":Qv,"../../../examples/dates-basics.snurra":Zv,"../../../examples/dates-errors.snurra":ex,"../../../examples/dates-invoices.snurra":tx,"../../../examples/dates-units-errors.snurra":nx,"../../../examples/dates-units.snurra":ix,"../../../examples/expression-lines-errors.snurra":sx,"../../../examples/expression-lines.snurra":ox,"../../../examples/first-last.snurra":rx,"../../../examples/hints-above.snurra":lx,"../../../examples/hints-chart.snurra":ax,"../../../examples/hints-default.snurra":hx,"../../../examples/hints-divide.snurra":cx,"../../../examples/hints-filter.snurra":ux,"../../../examples/hints-hidden.snurra":fx,"../../../examples/hints-note.snurra":dx,"../../../examples/hints-picker.snurra":px,"../../../examples/hints-sticky.snurra":mx,"../../../examples/hints-subtotal.snurra":gx,"../../../examples/hints-total.snurra":bx,"../../../examples/if-chain-errors.snurra":yx,"../../../examples/if-chain.snurra":wx,"../../../examples/infinity.snurra":vx,"../../../examples/input-drafts.snurra":xx,"../../../examples/keep-after-sort-errors.snurra":kx,"../../../examples/keep-after-sort.snurra":_x,"../../../examples/keep-drop-errors.snurra":Sx,"../../../examples/keep-drop.snurra":Cx,"../../../examples/key.snurra":Ax,"../../../examples/limit-by.snurra":Mx,"../../../examples/limit-errors.snurra":Ex,"../../../examples/limit-per-errors.snurra":Tx,"../../../examples/limit-per.snurra":Lx,"../../../examples/limit-with.snurra":Ox,"../../../examples/lookup-otherwise.snurra":Dx,"../../../examples/math-functions.snurra":Bx,"../../../examples/median-month-end.snurra":Rx,"../../../examples/meta-color-cell.snurra":Ix,"../../../examples/meta-color.snurra":Nx,"../../../examples/meta-reserved.snurra":Px,"../../../examples/mod.snurra":Wx,"../../../examples/mode.snurra":Fx,"../../../examples/months.snurra":Hx,"../../../examples/mortgage.snurra":Vx,"../../../examples/names-and-case.snurra":qx,"../../../examples/number-literals.snurra":$x,"../../../examples/options-column.snurra":zx,"../../../examples/options-table.snurra":Kx,"../../../examples/options.snurra":jx,"../../../examples/percent-function.snurra":Ux,"../../../examples/percents.snurra":Gx,"../../../examples/pmt-npv.snurra":Yx,"../../../examples/precedence.snurra":Jx,"../../../examples/private-columns-errors.snurra":Xx,"../../../examples/private-columns.snurra":Qx,"../../../examples/quarters.snurra":Zx,"../../../examples/range-with.snurra":ek,"../../../examples/rank-errors.snurra":tk,"../../../examples/rank.snurra":nk,"../../../examples/replace-blank-errors.snurra":ik,"../../../examples/replace-blank.snurra":sk,"../../../examples/reserved-words.snurra":ok,"../../../examples/rounding.snurra":rk,"../../../examples/running-errors.snurra":lk,"../../../examples/running.snurra":ak,"../../../examples/series-compound.snurra":hk,"../../../examples/series-errors.snurra":ck,"../../../examples/series-loan.snurra":uk,"../../../examples/series-prev.snurra":fk,"../../../examples/sheets.snurra":dk,"../../../examples/short-circuit.snurra":pk,"../../../examples/sort-by-block.snurra":mk,"../../../examples/sort-edge-cases.snurra":gk,"../../../examples/sort-errors.snurra":bk,"../../../examples/step-lines-errors.snurra":yk,"../../../examples/step-lines.snurra":wk,"../../../examples/table-ambiguity.snurra":vk,"../../../examples/table-booleans.snurra":xk,"../../../examples/table-cells.snurra":kk,"../../../examples/table-computed-errors.snurra":_k,"../../../examples/table-computed.snurra":Sk,"../../../examples/table-errors.snurra":Ck,"../../../examples/table-named-like-its-column.snurra":Ak,"../../../examples/tables.snurra":Mk,"../../../examples/team-budget.snurra":Ek,"../../../examples/text-case-errors.snurra":Tk,"../../../examples/text-case.snurra":Lk,"../../../examples/text-functions-errors.snurra":Ok,"../../../examples/text-functions.snurra":Dk,"../../../examples/today-bad-host.snurra":Bk,"../../../examples/today-from-host.snurra":Rk,"../../../examples/today-missing.snurra":Ik,"../../../examples/today-pinned.snurra":Nk,"../../../examples/top-n.snurra":Pk,"../../../examples/undefined-function.snurra":Wk,"../../../examples/use-before-define.snurra":Fk,"../../../examples/verify.snurra":Hk,"../../../examples/weekdays.snurra":Vk,"../../../examples/with-cross-table.snurra":qk,"../../../examples/with-errors.snurra":$k,"../../../examples/with.snurra":zk})),Xk=_d(Object.assign({"../../../scenarios/budget-vs-actuals.snurra":Kk,"../../../scenarios/car-ownership.snurra":jk,"../../../scenarios/consultancy.snurra":Uk,"../../../scenarios/household-split.snurra":Gk,"../../../scenarios/mortgage-savings.snurra":Yk,"../../../scenarios/project-tracker.snurra":Jk})),Qk="team-budget";var Qh;const Cd=((Qh=Sd.find(i=>i.name===Qk))==null?void 0:Qh.text)??"";function Zk(i,e){const t=[];let n,s=0,o=0;for(;s<i.length||o<e.length;)if(s<i.length&&o<e.length&&i[s]===e[o])n=void 0,s++,o++;else if(s<i.length&&i[s]===" ")n||t.push(n={from:s,to:s,insert:""}),n.to=++s;else if(o<e.length&&e[o]===" ")n||t.push(n={from:s,to:s,insert:""}),n.insert+=" ",o++;else return;return t}const e_=V.transactionFilter.of(i=>{if(!i.docChanged)return i;const e=i.newDoc,t=new Set;i.changes.iterChangedRanges((l,a,h,c)=>{const u=e.lineAt(h).number,f=e.lineAt(Math.min(c,e.length)).number;for(let d=u;d<=f;d++)t.add(d-1)});const n=e.lineAt(i.newSelection.main.head),s=new Set;i.newSelection.main.head>=n.from+n.text.trimEnd().length&&s.add(n.number-1);const o=tp(e.toString().split(`
`),t,s);if(o.length===0)return i;const r=[];for(const l of o){const a=e.line(l.line+1),h=Zk(a.text,l.text)??[{from:0,to:a.length,insert:l.text}];for(const c of h)r.push({from:a.from+c.from,to:a.from+c.to,insert:c.insert})}return[i,{changes:r,sequential:!0}]});function t_(i,e){if(i==="boolean")return["true","false"].map(t=>({text:t,selected:e===t}))}const Wn=i=>i.sheets.length>1;function Ad(i,e){if(e===null)return 0;const t=e.toLowerCase();return Math.max(0,i.sheets.findIndex(n=>n.toLowerCase()===t))}const Ul=(i,e)=>i.sheetOf[e-1]??0;function Qi(i,e){return Wn(i)?i.lines.filter(t=>Ul(i,t.line)===e):i.lines}function n_(i){const e=/^#view=[a-z-]+&sheet=(.+)$/.exec(i);if(!e)return null;try{return decodeURIComponent(e[1])}catch{return null}}function Kh(i,e,t){if(t(e))return e;for(let n=e-1;n>=0;n--)if(t(n))return n;for(let n=e+1;n<i;n++)if(t(n))return n;return e}const i_=39;function s_(i){return Math.max(0,i_-Math.max(0,i))}function en(i){try{return localStorage.getItem(i)}catch{return null}}function sn(i,e){try{localStorage.setItem(i,e)}catch{}}const Md="snurra:doc",o_=700,jh="snurra:visited";function r_(){const i=en(Md);if(i!==null)return i;const e=en(jh)!==null;return sn(jh,"1"),e?"":Cd}const Ed=N.define(),Gl=te.define({create:()=>null,update(i,e){for(const t of e.effects)if(t.is(Ed))return t.value;return i}});function l_(i){const e=[],t=i.field(Gl);for(const n of i.field(Me).shown.lines){if(n.line>i.doc.lines)continue;const s=i.doc.line(n.line),o={"data-result":""};let r;n.kind==="value"?n.role==="input"?r=n.line===t?"cm-input-line cm-linked-line":"cm-input-line":o["data-result"]=ac(n):n.kind==="error"&&(o["data-result"]=`⚠ ${n.message}`,o.title=n.message,r="cm-error-line");const l=o["data-result"];l&&(o.style=`--result-w: calc(${[...l].length}ch + 24px); --code-w: calc(${[...s.text].length}ch + 6px)`),e.push(L.line({class:r,attributes:o}).range(s.from))}return L.set(e,!0)}const a_=A.decorations.compute([Me,Gl,"doc"],l_),h_=A.decorations.compute(["doc"],E1),c_=A.decorations.compute([Me,"doc"],B1),u_=2;function f_(i){const e=[],t=ip(i.doc.toString().split(`
`));for(let n=1;n<=i.doc.lines;n++){const s=i.doc.line(n);if(t.has(n-1)){e.push(L.line({class:"cm-table-row"}).range(s.from));continue}const o=/^[ \t]*/.exec(s.text)[0].length+u_;e.push(L.line({attributes:{style:`padding-left: calc(6px + ${o}ch); text-indent: -${o}ch`}}).range(s.from))}return L.set(e)}const d_=A.decorations.compute(["doc"],f_),p_=A.theme({"&":{backgroundColor:"var(--surface)",color:"var(--text)",minHeight:"320px"},"&.cm-focused":{outline:"none"},".cm-gutters":{backgroundColor:"var(--surface)",color:"var(--comment)",border:"none"},".cm-activeLine":{backgroundColor:"var(--line-hover)"},".cm-activeLineGutter":{backgroundColor:"var(--hover)"},".cm-cursor":{borderLeftColor:"var(--text)"},".cm-table-row":{whiteSpace:"pre",paddingLeft:"6px"},".cm-comment":{color:"var(--comment)"},".cm-keyword":{color:"var(--keyword)"},".cm-line":{position:"relative",paddingRight:"calc(min(var(--result-col), var(--result-w, 0px)) + 12px)"},".cm-line::after":{content:"attr(data-result)",position:"absolute",top:"0",right:"0",bottom:"0",left:"auto",width:"auto",maxWidth:"max(var(--result-col), 100% - var(--code-w, 100%))",boxSizing:"border-box",padding:"0 12px",textIndent:"0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"var(--comment)"},".cm-error-line::after":{color:"var(--err)"},"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground":{backgroundColor:"var(--sel)"}}),et=document.getElementById("inputs"),zn=document.getElementById("results"),Uh=document.getElementById("keys"),Gh=document.getElementById("problems"),m_=document.getElementById("problems-section"),us=document.getElementById("problems-badge");let fs=[];const Td=(i,e,t)=>{const n=document.getElementById(`show-hidden-${i}`),s=document.getElementById(`hidden-toggle-${i}`),o=document.getElementById(`hidden-count-${i}`),r={on:en(e)==="1",update(l){s.hidden=l===0,o.textContent=`Show ${l} hidden`}};return n.checked=r.on,n.addEventListener("change",()=>{r.on=n.checked,sn(e,r.on?"1":"0"),t()}),r},ds=Td("inputs","snurra:show-hidden-inputs",()=>Ke(D.state)),Yl=Td("results","snurra:show-hidden-results",()=>Ke(D.state));function Zi(i,e){var n,s;let t=0;for(const o of i)o.kind!=="value"||o.bare||o.role!==e||(o.hidden?t++:t+=((s=(n=o.table)==null?void 0:n.hiddenColumns)==null?void 0:s.length)??0);return t}const Ld="snurra:sheet",tt=document.getElementById("sheet-tabs");new ResizeObserver(()=>nn.style.setProperty("--tabs-h",`${tt.hidden?0:tt.offsetHeight}px`)).observe(tt);let qs=n_(location.hash)??en(Ld);function Od(i){i!==qs&&(qs=i,sn(Ld,i),v_(),y_(),Ke(D.state))}let tl=!1;const g_="clamp(320px, calc(100vw - 600px), 60vw)";function b_(){const i=document.querySelector("main").dataset.view;return i==="code-results"||i==="inputs-results"?document.getElementById("pane-outputs"):null}function y_(){const i=b_();i&&(i.style.minWidth=`min(${Math.ceil(i.getBoundingClientRect().width)}px, ${g_})`,tl=!0)}function w_(){document.querySelectorAll("aside, #pane-outputs").forEach(i=>i.style.minWidth="")}function v_(){history.replaceState(null,"",location.pathname+location.search+jl(uo(nn.dataset.view),Jl()))}function Jl(){const i=D.state.field(Me).shown;return Wn(i)?i.sheets[Ad(i,qs)]:void 0}function x_(i,e){const t=Wn(i);if(tt.hidden=!t,tt.parentElement.classList.toggle("has-tabs",t),!t)return tt.replaceChildren();tt.children.length===i.sheets.length&&i.sheets.every((s,o)=>tt.children[o].textContent===s)||tt.replaceChildren(...i.sheets.map(s=>{const o=document.createElement("button");return o.type="button",o.setAttribute("role","tab"),o.textContent=s,o.addEventListener("click",()=>Od(s)),o.addEventListener("keydown",r=>{const l=r.key==="ArrowRight"?1:r.key==="ArrowLeft"?-1:0;if(l===0)return;const a=o.parentElement.children[(i.sheets.indexOf(s)+l+i.sheets.length)%i.sheets.length];a.focus(),a.click()}),o})),Array.from(tt.children).forEach((s,o)=>{s.setAttribute("aria-selected",String(o===e)),s.tabIndex=o===e?0:-1})}function Yh(i){var r;const e=D.scrollDOM;if(e.scrollHeight>e.clientHeight){const l=D.lineBlockAt(i),a=D.documentTop+l.top+l.height/2;e.scrollTop+=a-e.getBoundingClientRect().top-e.clientHeight/2;return}const t=((r=document.querySelector("header"))==null?void 0:r.getBoundingClientRect().bottom)??0,n=D.lineBlockAt(i),s=D.documentTop+window.scrollY+n.top+n.height/2,o=window.innerHeight-t;window.scrollTo(0,Math.max(0,s-t-o/2))}let Jh;function Nt(i){if(i>D.state.doc.lines)return;const e=D.state.field(Me).shown;Wn(e)&&Od(e.sheets[Ul(e,i)]);const t=!un(nn.dataset.view);t&&Zl("code-results",!0);const n=()=>{const s=D.state.doc.line(i).from;D.focus(),D.dispatch({selection:{anchor:s},effects:[Ur.of(s)]}),Yh(s),requestAnimationFrame(()=>Yh(s)),clearTimeout(Jh),Jh=setTimeout(()=>D.dispatch({effects:Ur.of(null)}),R1)};t?requestAnimationFrame(()=>requestAnimationFrame(n)):n()}const $s=new Map,zt=new Map;let xn=null;function ht(i){if(i!==xn){xn=i,D.dispatch({effects:Ed.of(i)});for(const[e,t]of zt)t.classList.toggle("linked",e===i)}}function tn(){for(const[i,e]of $s)if(e===document.activeElement)return i;for(const i of Yn.values())if(i.widget.hasFocus())return i.line;return null}function k_(i){if(!i)return{};const e=new Set(i.hiddenColumns??[]),t=(i.computedColumns??[]).flatMap(n=>{const s=i.columns.indexOf(n),o=e.has(n);return s<0||o&&!ds.on?[]:[{name:n,cells:i.rows.map(r=>r[s]??""),...o?{hidden:!0}:{}}]});return{...t.length>0?{computed:t}:{},...i.rowColors?{rowColors:i.rowColors}:{},...i.cellColors?{cellColors:i.cellColors}:{},...i.dividers?{dividers:i.dividers}:{},...i.sticky?{sticky:!0}:{}}}const Yn=new Map;function __(i,e,t){var f;const n=fe(D.state),s=Sn(n,i-1);if(typeof s=="string")return;const o=/^\s*/.exec(n[s.header+1]??"")[0]||"  ",r=Zr(n,s.header,s.last,Xo(s.columns,e,o,s.formulas));if(!r)return;const l=(f=/^\s*([\p{L}_][\p{L}\p{N}_]*)/u.exec(n[s.header]))==null?void 0:f[1],a=l?lp(n,l,s.columns,s.rows,e):[],h=l?ap(n,l).flatMap(d=>{const p=Sn(n,d.header);return typeof p=="string"?[]:[{...d,columns:p.columns,rows:p.rows,read:p}]}):[],c=hp(s.columns,s.rows,e,h).flatMap(({header:d,rows:p})=>{const m=h.find(b=>b.header===d).read,g=Zr(n,m.header,m.last,Xo(m.columns,p,/^\s*/.exec(n[m.header+1]??"")[0]||"  ",m.formulas));return g?[g]:[]}),u=[r,...a.map(({line:d,text:p})=>Dd(D.state.doc.line(d+1).from,n[d],p)),...c];D.dispatch({changes:u,userEvent:t?"input.type":"input"})}function S_(i,e){const t=fe(D.state),n=Sn(t,i-1);if(typeof n=="string")return;const s=hv(n.columns,n.rows,e);if(s.columns===n.columns)return;const o=/^\s*/.exec(t[n.header+1]??"")[0]||"  ",r=Zr(t,n.header,n.last,Xo(s.columns,s.rows,o,n.formulas));r&&D.dispatch({changes:r,userEvent:"delete"})}function C_(i,e){var o;const t=(o=/^\s*([\p{L}_][\p{L}\p{N}_]*)/u.exec(i[e-1]??""))==null?void 0:o[1],n=t?pp(i,t):[];return n.length===0?void 0:`The last row stays: ${[...new Set(n.map(r=>{var l;return((l=/^\s*([^\s=]+)/.exec(i[r.line]))==null?void 0:l[1])??""}))].join(", ")} picks from this table.`}function Dd(i,e,t){let n=0;for(;n<e.length&&n<t.length&&e[n]===t[n];)n++;let s=0;for(;s<e.length-n&&s<t.length-n&&e[e.length-1-s]===t[t.length-1-s];)s++;return{from:i+n,to:i+e.length-s,insert:t.slice(n,t.length-s)}}function A_(i){const e=i.line,t=new bv({change:(n,s)=>__(e,n,s),undo:()=>void Ol(D),redo:()=>void Ds(D),left:()=>{ht(tn()),_n(),setTimeout(()=>Ke(D.state),0)},link:n=>ht(n?e:tn()),goto:()=>Nt(e),deleteColumns:n=>S_(e,n)});return{line:e,widget:t}}const es=new Map;function wi(i){const e=document.createElement("div");return e.className="note",e.textContent=i,e}function M_(i){const e=document.createElement("div");return e.className="note outside",e.textContent=`${i} is not in the list any more. Pick one.`,e}const E_=document.getElementById("inputs-hint"),T_=document.getElementById("inputs-from"),L_=document.getElementById("results-from");function O_(i,e){if(i>D.state.doc.lines)return;const t=D.state.doc.line(i),n=rp(t.text,e);n===void 0||n===t.text||(D.dispatch({changes:{from:t.from,to:t.to,insert:n},userEvent:"input"}),_n())}function Bd(i){const e=i.options??t_(i.valueType,i.display);return{line:i.line,name:i.name,...i.note?{note:i.note}:{},...e?{options:e}:{},...i.outsideOptions?{outside:i.display}:{}}}const zs=i=>JSON.stringify([i.line,i.name,i.options,i.note,i.outside]);function Rd(i){const e=document.createElement("div");e.className="row options-row",e.addEventListener("mouseenter",()=>ht(i.line)),e.addEventListener("mouseleave",()=>ht(tn()));const t=document.createElement("div");t.className="name goto",t.textContent=pe(i.name),t.title=`${pe(i.name)} (click to show in the code)`,t.addEventListener("click",()=>Nt(i.line));const n=document.createElement("div");n.className="pills",n.setAttribute("role","group"),n.setAttribute("aria-label",pe(i.name));for(const s of i.options){const o=document.createElement("button");o.type="button",o.textContent=s.text.replace(/^"(.*)"$/,"$1"),o.setAttribute("aria-pressed",String(s.selected)),s.selected||o.addEventListener("click",()=>O_(i.line,s.text)),n.append(o)}return e.append(t,n),i.outside!==void 0&&e.append(M_(i.outside)),i.note&&e.append(wi(i.note)),e}function D_(i){const e=document.createElement("div");e.className="row",e.addEventListener("mouseenter",()=>ht(i.line)),e.addEventListener("mouseleave",()=>ht(tn()));const t=document.createElement("input");t.id=`input-${i.line}`,t.type="text",t.autocomplete="off",t.spellcheck=!1,t.setAttribute("aria-label",pe(i.name));const n=document.createElement("div");n.className="name",n.textContent=pe(i.name),n.title=`${pe(i.name)} (click to show in the code)`,n.classList.add("goto"),n.addEventListener("click",()=>Nt(i.line));let s=!1;t.addEventListener("focus",()=>{ht(i.line),t.select(),s=!0,setTimeout(()=>s=!1,400)}),t.addEventListener("mouseup",a=>{s&&(s=!1,a.preventDefault())}),t.addEventListener("blur",()=>{ht(null),_n(),setTimeout(()=>Ke(D.state),0)});let o;t.addEventListener("input",()=>{if(i.line>D.state.doc.lines)return;const a=D.state.doc.line(i.line);o=uc(hc(a.text)??"")??o;const h=yp(t.value,o);if(h===void 0)return;const c=op(a.text,h);c===void 0||c===a.text||D.dispatch({changes:Dd(a.from,a.text,c)})});const r=document.createElement("div");r.className="msg";const l=wi("");return e.append(n,t,l,r),{line:i.line,row:e,field:t,message:r,note:l}}function B_(i,e){const t=r=>`${r.line}:${r.name.toLowerCase()}${r.options?":options":""}`,n=new Set(e.map(t));for(const[r,l]of es)n.has(r)||(l.row.remove(),es.delete(r),$s.delete(l.line),zt.delete(l.line));for(const[r,l]of Yn)n.has(r)||(l.widget.el.remove(),Yn.delete(r),zt.delete(l.line));const s=new Set(e.filter(r=>r.options).map(zs)),o=new Map;et.querySelectorAll(".options-row").forEach(r=>{s.has(r.dataset.sig)&&!o.has(r.dataset.sig)?o.set(r.dataset.sig,r):r.remove()}),e.forEach((r,l)=>{const a=t(r);if(r.options){const u=zs(r),f=o.get(u);o.delete(u);const d=f??Rd(r);d.dataset.sig=u,zt.set(r.line,d),d.classList.toggle("linked",r.line===xn),et.children[l]!==d&&et.insertBefore(d,et.children[l]??null);return}if(r.table){let u=Yn.get(a);u||(u=A_(r),Yn.set(a,u),zt.set(r.line,u.widget.el),r.line===xn&&u.widget.el.classList.add("linked"));const f=et.children[l];f!==u.widget.el&&et.insertBefore(u.widget.el,f??null),u.widget.update({label:pe(r.name),...r.note?{note:r.note}:{},...r.table});return}let h=es.get(a);h||(h=D_(r),es.set(a,h),$s.set(r.line,h.field),zt.set(r.line,h.row),r.line===xn&&h.row.classList.add("linked"));const c=et.children[l];if(c!==h.row&&et.insertBefore(h.row,c??null),h.row.classList.toggle("invalid",r.error!==void 0),h.message.textContent=r.error??"",h.note.textContent=r.note??"",h.field!==document.activeElement&&r.line<=i.doc.lines){const u=hc(i.doc.line(r.line).text),f=u===void 0?void 0:bp(u);f!==void 0&&h.field.value!==f&&(h.field.value=f)}})}const Id="snurra:grids-open",Ks=(()=>{try{const i=JSON.parse(en(Id)??"{}");return new Map(Object.entries(i))}catch{return new Map}})();function R_(i,e=!1){return Ks.get(i.toLowerCase())??!e}const Xl=new Map;function Nd(i){const e=i.toLowerCase();return Xl.get(e)??(Ks.has(e)?cc:mp)}function I_(i){Xl.set(i.toLowerCase(),Nd(i)+cc),Ql(i.toLowerCase(),!0),Ke(D.state)}function N_(i){Xl.set(i.toLowerCase(),1/0),Ql(i.toLowerCase(),!0),Ke(D.state)}function Ql(i,e){Ks.set(i,e),sn(Id,JSON.stringify(Object.fromEntries(Ks)))}const ts=new Map;function P_(i){const e=i.name.toLowerCase(),t=cp(i.filter,ts.get(e)),n=(t==null?void 0:t.table)??i.table,s=t?t.chart:i.chart,o=i.filter?up(i.filter,i.table,ts.get(e),d=>{d===void 0?ts.delete(e):ts.set(e,d),Ke(D.state)}):void 0,r=document.createElement("details");r.className="grid",r.open=R_(i.name,i.chart!==void 0);const l=document.createElement("summary"),a=document.createElement("span");a.className="goto",a.textContent=pe(i.name),a.title=`${pe(i.name)} (click to show in the code)`;const h=document.createElement("span");i.chart||(h.className="count-inert");const c=()=>{const d=t?`${n.rows.length} of ${i.table.rows.length} rows`:i.display;h.textContent=r.open&&!i.chart?"":` ${d}`};if(c(),i.chart&&(l.title="Show or hide the table"),l.append(...i.chart?[h]:[a,h,...i.note?[wi(i.note)]:[]]),r.addEventListener("toggle",c),l.addEventListener("click",d=>{if(d.preventDefault(),d.target===a)return Nt(i.line);!i.chart&&d.clientX>a.getBoundingClientRect().left||(r.open=!r.open,Ql(e,r.open),Ke(D.state))}),r.append(l),o&&!i.chart&&r.append(o),fp(r,n,Yl.on,Nd(i.name),()=>I_(i.name),()=>N_(i.name)),!i.chart)return r;const u=document.createElement("div");u.className="chart-block";const f=document.createElement("div");return f.className="chart-title goto",f.textContent=pe(i.name),f.title=`${pe(i.name)} (click to show in the code)`,f.addEventListener("click",()=>Nt(i.line)),u.append(f,...i.note?[wi(i.note)]:[],...o?[o]:[],...s?[dp(s)]:[],r),u}function W_(i){return i.kind==="value"&&i.role==="derived"&&!i.bare&&(Yl.on||!i.hidden)}function nl(i){return i.kind==="value"&&i.picker===!0||W_(i)}function F_(i,e){const t=i.filter(nl),n=new Map(t.filter(a=>a.picker).map(a=>[a,Bd(a)])),s=new Set([...n.values()].map(zs)),o=new Map;for(const a of Array.from(zn.children)){const h=a.dataset.sig;h!==void 0&&s.has(h)&&!o.has(h)?o.set(h,a):a.remove()}if(Uh.replaceChildren(),t.length===0){if(!e)return;const a=document.createElement("p");a.className="hint",a.textContent="Named calculations appear here, like total = price * 2. A line without a name just shows its answer beside it in the code.",zn.append(a);return}const r=t.filter(a=>a.key),l=a=>a.table?P_(a):H_(a);if(r.length>0){const a=document.createElement("div");a.className="key-results",a.append(...r.map(l)),Uh.append(a)}t.filter(a=>!a.key).forEach((a,h)=>{const c=n.get(a);let u;if(c){const f=zs(c);u=o.get(f)??Rd(c),u.dataset.sig=f,zt.set(a.line,u),u.classList.toggle("linked",a.line===xn)}else u=l(a);zn.children[h]!==u&&zn.insertBefore(u,zn.children[h]??null)})}function H_(i){const e=document.createElement("div");e.className=i.hidden?"row is-hidden":"row";const t=document.createElement("span");t.className="name goto",t.textContent=pe(i.name),t.title=`${pe(i.name)} (click to show in the code)`,t.addEventListener("click",()=>Nt(i.line));const n=document.createElement("span");return n.className="value",n.textContent=ac(i),e.append(t,n),i.note&&e.append(wi(i.note)),e}us.addEventListener("click",()=>{if(fs.length===0)return;const i=D.state.doc.lineAt(D.state.selection.main.head).number;Nt(fs.find(e=>e>i)??fs[0])});function V_(i){const e=i.lines.filter(t=>t.kind==="error");fs=e.map(t=>t.line),us.hidden=e.length===0,us.textContent=`⚠ ${e.length} ${e.length===1?"problem":"problems"}`,us.title="Go to the next line with a problem",m_.hidden=e.length===0,Gh.replaceChildren();for(const t of e){const n=document.createElement("div");n.className="problem";const s=Wn(i)?`${i.sheets[Ul(i,t.line)]}, line`:"Line",o=document.createElement("button");o.type="button",o.className="problem-line",o.textContent=`${s} ${t.line}:`,o.title="Go to this line",o.addEventListener("click",()=>Nt(t.line)),n.append(o,` ${t.message}`),Gh.append(n)}}function Ke(i){tl||w_(),tl=!1;const e=i.field(Me).shown,t=Ad(e,qs);x_(e,t);const n=tn();let s;const o=g=>{const b=[],k=[],w=(x,y,_,S,B)=>{if(S&&S.rows.length>Vs&&!_)return k.push({name:y,count:S.rows.length,noun:"rows"}),!0;s??(s=fe(i));const R=Sn(s,x-1);if(typeof R=="string")return!1;if(R.rows.length>Vs)k.push({name:y,count:R.rows.length,noun:"rows"});else{const W=C_(s,x);b.push({line:x,name:y,...B?{note:B}:{},table:{columns:R.columns,rows:R.rows,dropped:R.dropped,...W?{keepLastRow:W}:{},..._?{problem:_}:{},...k_(S),...S!=null&&S.defaults?{defaults:S.defaults}:{},...S!=null&&S.optionColumns?{optionColumns:S.optionColumns.map(I=>({column:I.column,source:I.source,values:I.values.map(O=>/^".*"$/.test(O)?{text:O.slice(1,-1),quoted:!0}:{text:O,quoted:!1}),...I.outside?{outside:I.outside}:{}}))}:{}}})}return!0};for(const x of g)if(x.kind==="value"&&x.role==="input"&&sp(x.valueType)){if(x.picker||x.hidden&&!ds.on)continue;b.push(Bd(x))}else if(x.kind==="value"&&x.role==="input"&&x.valueType==="table"){if(x.hidden&&!ds.on)continue;w(x.line,x.name,void 0,x.table,x.note)}else if(x.kind==="error"&&x.name!==void 0){if(w(x.line,x.name,x.message))continue;(x.input||x.line===n)&&b.push({line:x.line,name:x.name,error:x.message})}return{items:b,tooLarge:k}},r=new Map,l=g=>{let b=r.get(g);return b||r.set(g,b=o(Qi(e,g))),b},a=Kh(e.sheets.length,t,g=>l(g).items.length+l(g).tooLarge.length>0),h=Kh(e.sheets.length,t,g=>Qi(e,g).some(nl)),c=Qi(e,a),u=Qi(e,h);for(const[g,b]of[[T_,a],[L_,h]])g.hidden=!Wn(e)||b===t,g.textContent=g.hidden?"":`From ${e.sheets[b]}`;const{items:f,tooLarge:d}=l(a),p=f.length===0&&d.length===0&&Zi(e.lines,"input")===0&&!e.lines.some(g=>g.kind==="value"&&g.picker),m=!e.lines.some(nl)&&Zi(e.lines,"derived")===0;et.querySelectorAll(".tw-large").forEach(g=>g.remove()),B_(i,f),E_.hidden=!p;for(const g of d){const b=document.createElement("p");b.className="hint tw-large",b.textContent=`${pe(g.name)} has ${g.count} ${g.noun}, more than can be edited here. Edit it in the code.`,et.append(b)}F_(u,m),V_(e),ds.update(Zi(c,"input")),Yl.update(Zi(u,"derived"))}function q_(i){return V.create({doc:i,extensions:[sv,yt.highest(On.of([{key:"Enter",run:Pv},{key:"Enter",run:_v},{key:"Enter",run:Sv},{key:"Enter",run:vv},{key:"Enter",run:kv},{key:"Enter",run:Ko.enter},{key:"Mod-Enter",run:Ko.modEnter},{key:"Tab",run:Iv,shift:Nv},{key:"Space",run:Fv},{key:"Space",run:Hv}])),to.of("  "),On.of([{key:"Tab",run:e=>e.state.selection.ranges.some(t=>!t.empty)?Nf(e):(e.dispatch(e.state.replaceSelection("  "),{scrollIntoView:!0,userEvent:"input"}),!0),shift:Pf}]),A1,A.lineWrapping,A.scrollMargins.of(e=>({top:s_(e.scrollDOM.getBoundingClientRect().top)})),Me,Gl,Ko.extension,e_,a_,N1,h_,c_,d_,p_,A.domEventHandlers({mousemove(e,t){const n=t.posAtCoords({x:e.clientX,y:e.clientY}),s=n===null?null:t.state.doc.lineAt(n).number;ht(s!==null&&$s.has(s)?s:tn())},mouseleave(){ht(tn())},blur(){_n()},paste(e,t){var o;const n=(o=e.clipboardData)==null?void 0:o.getData("text/plain"),s=n?Bv(t.state,n):void 0;return s?(e.preventDefault(),t.dispatch(s),!0):!1}}),A.updateListener.of(e=>{const t=e.state.field(Me),n=e.transactions.some(s=>s.effects.some(o=>o.is(ql)));if(e.docChanged)sn(Md,e.state.doc.toString()),clearTimeout(Uo),t.holding&&(Uo=setTimeout(_n,o_));else if(t.holding&&e.selectionSet){const s=e.state.doc.lineAt(e.state.selection.main.head).number;t.touched.has(s)||queueMicrotask(_n)}n&&clearTimeout(Uo),document.body.classList.toggle("holding",t.holding),e.docChanged&&queueMicrotask(Wd),(e.docChanged||n)&&Ke(e.state)})]})}const D=new A({parent:document.getElementById("editor"),state:q_(r_())});document.addEventListener(np,()=>{const{selection:i}=D.state;(i.ranges.length>1||!i.main.empty)&&D.dispatch({selection:{anchor:i.main.head}})});Ke(D.state);async function $_(){if(!/^\?[dz]=/.test(location.search))return;const i=await Ov(location.search);if(history.replaceState(null,"",location.pathname+location.hash),i===null)return;const e=D.state.doc.toString();e!==i&&(e.trim()!==""&&e!==Cd&&!confirm("Open the shared document? It replaces the one in the editor.")||D.dispatch({changes:{from:0,to:e.length,insert:i}}))}$_();const kn=document.getElementById("share"),z_=kn.title;let jo="";async function Pd(){return`${location.origin}${location.pathname}?${await Lv(D.state.doc.toString())}${jl(uo(nn.dataset.view),Jl())}`}let Xh;function Wd(){clearTimeout(Xh),Xh=setTimeout(async()=>{jo=await Pd();const i=jo.length>el;kn.disabled=i,kn.title=i?`Too long to share as a link (${jo.length} of ${el} characters)`:z_},300)}kn.addEventListener("click",async()=>{const i=await Pd();if(!(i.length>el)){try{await navigator.clipboard.writeText(i),kn.textContent="Link copied"}catch{prompt("Copy the link:",i)}setTimeout(()=>kn.textContent="Share",1500)}});Wd();let Uo;function _n(){D.state.field(Me).holding&&D.dispatch({effects:ql.of(null)})}const il=document.getElementById("examples-button"),vi=document.getElementById("examples-list"),K_=[{id:"scenarios",label:"Scenarios",items:Xk},{id:"features",label:"Language features and rules",items:Sd}];for(const i of K_){const e=document.createElement("div");e.className="submenu-heading",e.textContent=i.label,vi.append(e);for(const t of i.items){const n=document.createElement("button");n.type="button",n.className="menu-item",n.textContent=t.name,n.addEventListener("click",()=>{fo(),D.dispatch({changes:{from:0,to:D.state.doc.length,insert:t.text},selection:{anchor:0},scrollIntoView:!0}),D.focus()}),vi.append(n)}}il.addEventListener("click",()=>{const i=vi.hidden;vi.hidden=!i,il.setAttribute("aria-expanded",String(i))});const Fd="snurra:view",nn=document.querySelector("main"),Hd=Array.from(document.querySelectorAll(".views button"));function j_(){return uo(en(Fd))}let Go={page:0,editor:0};const un=i=>i==="code-results";function Zl(i,e){const t=nn.dataset.view;un(t)&&!un(i)&&(Go={page:window.scrollY,editor:D.scrollDOM.scrollTop}),nn.dataset.view=i;for(const n of Hd)n.setAttribute("aria-pressed",String(n.dataset.view===i));if(e&&(sn(Fd,i),history.replaceState(null,"",location.pathname+location.search+jl(i,Jl()))),D.requestMeasure(),t!==void 0&&un(t)!==un(i)){const n=()=>{window.scrollTo(0,Go.page),D.scrollDOM.scrollTop=Go.editor};un(i)?(n(),requestAnimationFrame(n)):window.scrollTo(0,0)}}const ea=Array.from(document.querySelectorAll(".menu"));function fo(i){for(const e of ea)e!==i&&(e.querySelector(".menu-popup").hidden=!0,e.querySelector(".menu-button").setAttribute("aria-expanded","false"));vi.hidden=!0,il.setAttribute("aria-expanded","false")}for(const i of ea){const e=i.querySelector(".menu-button"),t=i.querySelector(".menu-popup");e.addEventListener("click",()=>{const n=t.hidden;fo(i),t.hidden=!n,e.setAttribute("aria-expanded",String(n))})}document.addEventListener("mousedown",i=>{i.target instanceof Element&&i.target.closest(".menu")||fo()});document.addEventListener("keydown",i=>{if(i.key!=="Escape")return;const e=ea.find(t=>!t.querySelector(".menu-popup").hidden);e&&(fo(),e.querySelector(".menu-button").focus())});const Vd="snurra:line-numbers",ps=document.getElementById("line-numbers");function qd(i){ps.checked=i,nn.classList.toggle("line-numbers",i),D.requestMeasure()}qd(en(Vd)==="1");ps.addEventListener("change",()=>{qd(ps.checked),sn(Vd,ps.checked?"1":"0")});for(const i of Hd)i.addEventListener("click",()=>Zl(uo(i.dataset.view),!0));Zl(wv(location.hash)??j_(),!1);
