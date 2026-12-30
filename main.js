"use strict";var $=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var ye=Object.getOwnPropertyNames;var be=Object.prototype.hasOwnProperty;var we=(s,i)=>{for(var e in i)$(s,e,{get:i[e],enumerable:!0})},ve=(s,i,e,t)=>{if(i&&typeof i=="object"||typeof i=="function")for(let o of ye(i))!be.call(s,o)&&o!==e&&$(s,o,{get:()=>i[o],enumerable:!(t=ge(i,o))||t.enumerable});return s};var Te=s=>ve($({},"__esModule",{value:!0}),s);var Ce={};we(Ce,{default:()=>B});module.exports=Te(Ce);var se=require("obsidian");var Z=`MIT License

Copyright (c) 2020-2026 Pawe\u0142 Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;var ee=`
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.`;var te=`    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE
`;var k="fluent-emoji",N=[{prefix:"tabler",name:"Tabler Icons",author:"Pawe\u0142 Kuna",license:"MIT",text:Z,url:"https://github.com/tabler/tabler-icons"},{prefix:"material-symbols",name:"Material Symbols",author:"Google",license:"Apache-2.0",text:ee,url:"https://github.com/google/material-design-icons"},{prefix:k,name:"Fluent Emoji",author:"Microsoft Corporation",license:"MIT",text:te,url:"https://github.com/microsoft/fluentui-emoji"}],re="http://www.w3.org/2000/svg",ae=new Set(["g","path","circle","ellipse","rect","line","polyline","polygon"]),xe=new Set("cx cy r rx ry x y x1 y1 x2 y2 width height opacity fill-opacity stroke-width stroke-opacity stroke-miterlimit".split(" "));function ke(s,i){return xe.has(s)?/^[0-9.+-]+$/.test(i):s==="d"||s==="points"?/^[MmZzLlHhVvCcSsQqTtAa0-9eE., +\-]+$/.test(i):s==="fill"||s==="stroke"?/^(currentColor|none)$/.test(i):["stroke-linecap","stroke-linejoin","fill-rule","clip-rule"].includes(s)&&/^(round|square|butt|miter|bevel|evenodd|nonzero)$/.test(i)}function Ae(s){if(typeof s!="string"||!s||s.length>32e3||/[&!?]|<(?!\/?(?:g|path|circle|ellipse|rect|line|polyline|polygon)\b)/.test(s))return null;let e=new DOMParser().parseFromString(`<svg xmlns="${re}">${s}</svg>`,"image/svg+xml").documentElement;if(e.localName!=="svg"||!e.childElementCount||e.textContent?.trim())return null;for(let t of Array.from(e.querySelectorAll("*"))){if(!ae.has(t.localName))return null;for(let o of Array.from(t.attributes))if(!ke(o.name,o.value))return null}return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.setAttribute("class","ati-vector"),e}var K=new WeakMap,Ne=new Set("defs linearGradient radialGradient stop clipPath mask filter feBlend feColorMatrix feComposite feFlood feGaussianBlur feOffset feMerge feMergeNode feDropShadow feMorphology".split(" "));function Le(s){if(K.has(s))return!0;let i=s.body;if(typeof i!="string"||!i||i.length>15e4||/[&!?]|<\/?(?:svg|script|image|style|foreignObject)\b/i.test(i))return!1;let e=`<svg xmlns="${re}" width="32" height="32" viewBox="0 0 32 32">${i}</svg>`,t=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;if(t.localName!=="svg"||!t.childElementCount||t.textContent?.trim())return!1;for(let o of Array.from(t.querySelectorAll("*"))){if(!ae.has(o.localName)&&!Ne.has(o.localName))return!1;for(let{name:n,value:h}of Array.from(o.attributes))if(/^(on|style|href|xmlns)|:/i.test(n)||!/^(?:url\(#[\w.-]+\)|[\w #.,%+\-]*|(?:(?:matrix|translate|rotate|scale|skewX|skewY)\([0-9.eE,+ \-]+\)\s*)+)$/.test(h))return!1}return K.set(s,"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e)),!0}var _=new WeakMap;function W(s,i){let e=N.find(o=>s.startsWith(o.prefix+":"));if(!e||!/^[a-z-]+:[a-z0-9-]+$/.test(s)||!i||i.license!==e.license)return!1;if(e.prefix===k)return Le(i);if(_.has(i))return!0;let t=Ae(i.body);return t?(_.set(i,t),!0):!1}function R(s,i,e){if(e&&W(i,e)){s.empty();let t=K.get(e);if(t){let o=s.createEl("img",{cls:"ati-vector ati-emoji"});o.alt="",o.src=t;return}s.appendChild(s.ownerDocument.importNode(_.get(e),!0))}}var ie={\uC6C3\uC74C:"smile",\uD558\uD2B8:"heart",\uC5BC\uAD74:"face",\uACE0\uC591\uC774:"cat",\uAC15\uC544\uC9C0:"dog",\uC0AC\uC9C4:"photo",\uC774\uBBF8\uC9C0:"image",\uADF8\uB9BC:"image",\uBB38\uC11C:"document",\uACC4\uC57D\uC11C:"contract",\uC5D1\uC140:"table",\uD45C:"table",\uC601\uC0C1:"video",\uB3D9\uC601\uC0C1:"video",\uC601\uD654:"movie",\uC74C\uC545:"music",\uC624\uB514\uC624:"audio",\uB179\uC74C:"mic",\uC555\uCD95:"zip",\uC804\uC790\uCC45:"book",\uCC45:"book",\uC5F0\uAD6C:"science",\uD3F4\uB354:"folder",\uD30C\uC77C:"file",\uB178\uD2B8:"note",\uBA54\uBAA8:"note",\uC601\uC218\uC99D:"receipt",\uB3C4\uBA74:"architecture",\uC911\uC694:"star",\uBCC4:"star",\uCE74\uBA54\uB77C:"camera",\uAC1C\uBC1C:"code",\uCF54\uB4DC:"code",\uC77C\uC815:"calendar",\uCCA8\uBD80:"attachment",\uB9C1\uD06C:"link",\uBC1C\uD45C:"slideshow"};function X(s){let i=s.trim().toLowerCase().replace(/^\./,"");return Object.hasOwn(ie,i)?ie[i]:i}async function V(s){let i=await(0,se.requestUrl)({url:"https://api.iconify.design/"+s,throw:!1});if(i.status!==200)throw new Error("Iconify unavailable");return i.json}var q;async function oe(s,i){let e=new Map;if(!q){let r=await V("collection?prefix=fluent-emoji&info=true");if(r.prefix!==k||r.info?.license?.spdx!=="MIT"||!Array.isArray(r.uncategorized))return e;q=r.uncategorized.filter(d=>typeof d=="string"&&/^[a-z0-9-]{1,100}$/.test(d))}let t=s.replace(/\s+/g,"-"),o=new Map([["photo","camera"],["image","picture"],["document","page"],["smile","smiling"]]),n=q.filter(r=>r.includes(t)||r.includes(o.get(t)??t)).sort((r,d)=>r.length-d.length).slice(0,i);if(!n.length)return e;let h=await V(`${k}.json?icons=${n.join(",")}`);if(h.prefix!==k)return e;for(let r of n){let d=h.icons?.[r];if(!d||(d.width??h.width)!==32||(d.height??h.height)!==32)continue;let c=k+":"+r,a={body:d.body,license:"MIT",lastUsed:0};W(c,a)&&e.set(c,a)}return e}async function ce(s,i){if(!s)return new Map;if(i===k)return oe(s,48);if(i)return ne(s,i);let t=(await Promise.allSettled(N.map(n=>n.prefix===k?oe(s,16):ne(s,n.prefix)))).flatMap(n=>n.status==="fulfilled"?[[...n.value]]:[]);if(!t.length)throw new Error("Iconify unavailable");let o=new Map;for(let n=0;n<48&&o.size<48;n++)for(let h of t){let r=h[n];if(r&&o.set(r[0],r[1]),o.size===48)break}return o}async function ne(s,i){let e=N.find(r=>r.prefix!==k&&r.prefix===i),t=new Map;if(!e||!s)return t;let o=await V(`search?query=${encodeURIComponent(s)}&prefixes=${i}&limit=48`);if(!Array.isArray(o.icons))throw new Error("Invalid search response");let n=[];for(let r of o.icons.slice(0,48))typeof r=="string"&&r.startsWith(i+":")&&/^[a-z-]+:[a-z0-9-]{1,100}$/.test(r)&&n.push(r.split(":")[1]);if(!n.length||o.collections?.[i]?.license?.spdx!==e.license)return t;let h=await V(`${i}.json?icons=${n.join(",")}`);if(h.prefix!==i)return t;for(let r of n){let d=h.icons?.[r];if(!d||(d.width??h.width)!==24||(d.height??h.height)!==24)continue;let c=i+":"+r,a={body:d.body,license:e.license,lastUsed:0};W(c,a)&&t.set(c,a)}return t}function F(s,i,e){let t=e.iconPosition,o=`attachment-type-icons-icon is-${t} ati-size-${e.iconSize??"normal"} ati-gap-${e.iconGap??"normal"}`,n=s.createSpan({cls:o,text:i});R(n,i,e.savedIcons?.[i]),t==="after"?s.append(n):s.prepend(n)}function le(s){return s.replace(/\\/g,"/").replace(/^\/+|\/+$/g,"").toLowerCase()}function Re(s,i){return!s.folders.length||!i.folders.length?!0:s.folders.some(e=>i.folders.some(t=>{let o=le(e)+"/",n=le(t)+"/";return o.startsWith(n)||n.startsWith(o)}))}function de(s,i,e){if(!i.enabled)return[];let t=[],o=new Set(i.extensions.map(n=>n.toLowerCase()));for(let n of s){if(!n.enabled||n===i)continue;let h=n.extensions.filter(c=>o.has(c.toLowerCase()));if(!h.length||!Re(i,n))continue;(!!n.folders.length!=!!i.folders.length?n.folders.length?n:i:s.indexOf(n)<s.indexOf(i)?n:i)===n&&t.push(`${h.join(", ")} \u2192 ${e(n)}`)}return t}var S=require("obsidian");var z=require("obsidian"),he=[["\uC0AC\uC9C4 \uC774\uBBF8\uC9C0 \uADF8\uB9BC \uCE74\uBA54\uB77C","Photos & images","jpg jpeg png gif webp svg heic avif bmp tiff camera picture","\u{1F5BC}\uFE0F \u{1F4F8} \u{1F4F7} \u{1F304} \u{1F3A8} \u{1F305} \u{1F3DE}\uFE0F"],["\uBB38\uC11C \uACC4\uC57D\uC11C \uBCF4\uACE0\uC11C \uC885\uC774","Documents","pdf doc docx hwp hwpx txt rtf odt paper report","\u{1F4C4} \u{1F4C3} \u{1F4D1} \u{1F4DC} \u{1F5D2}\uFE0F \u{1F4CB} \u{1F9FE}"],["\uCC45 \uC804\uC790\uCC45 \uB3C5\uC11C","Books","epub mobi azw3 pdf ebook reading","\u{1F4DA} \u{1F4D6} \u{1F4D5} \u{1F4D8} \u{1F4D7} \u{1F4D9} \u{1F516}"],["\uD45C \uD1B5\uACC4 \uC5D1\uC140 \uC2A4\uD504\uB808\uB4DC\uC2DC\uD2B8","Spreadsheets","xlsx xls csv ods tsv excel chart data","\u{1F4CA} \u{1F4C8} \u{1F4C9} \u{1F9EE}"],["\uC74C\uC545 \uC624\uB514\uC624 \uC18C\uB9AC \uB179\uC74C","Audio & music","mp3 m4a wav ogg flac aac sound voice","\u{1F50A} \u{1F3A7} \u{1F3B5} \u{1F3B6} \u{1F399}\uFE0F \u{1F3A4} \u{1F3B8}"],["\uC601\uC0C1 \uBE44\uB514\uC624 \uC601\uD654","Video & movies","mp4 mov webm mkv avi film cinema","\u{1F3AC} \u{1F3A5} \u{1F4FD}\uFE0F \u{1F39E}\uFE0F \u{1F4FA}"],["\uC555\uCD95 \uBC31\uC5C5 \uBCF4\uAD00","Archives","zip 7z rar tar gz backup package","\u{1F4E6} \u{1F5DC}\uFE0F \u{1F5C3}\uFE0F \u{1F4BE} \u{1F4BF}"],["\uB178\uD2B8 \uBA54\uBAA8 \uD544\uAE30","Notes","md markdown writing memo","\u{1F4DD} \u{1F4D3} \u{1F4D4} \u270F\uFE0F \u{1F58A}\uFE0F \u{1F4A1}"],["\uD30C\uC77C \uD3F4\uB354 \uCCA8\uBD80 \uB9C1\uD06C","Files & folders","attachment link folder","\u{1F4CE} \u{1F587}\uFE0F \u{1F4C1} \u{1F4C2} \u{1F5C2}\uFE0F \u{1F517}"],["\uAC1C\uBC1C \uCF54\uB4DC \uCEF4\uD4E8\uD130","Code & software","js ts css html json py java programming computer","\u{1F4BB} \u{1F5A5}\uFE0F \u2328\uFE0F \u2699\uFE0F \u{1F6E0}\uFE0F"],["\uC5F0\uAD6C \uACFC\uD559 \uC2E4\uD5D8 \uB17C\uBB38","Science & research","lab study paper","\u{1F52C} \u{1F9EA} \u{1F9EC} \u{1F52D} \u{1F393}"],["\uC5C5\uBB34 \uBC1C\uD45C \uD68C\uC758 \uC77C\uC815","Work & slides","ppt pptx odp presentation calendar meeting","\u{1F4BC} \u{1F4C6} \u{1F5D3}\uFE0F \u{1F4C5} \u{1F4CC} \u{1F5E3}\uFE0F"],["\uC911\uC694 \uBCC4 \uC990\uACA8\uCC3E\uAE30 \uCCB4\uD06C \uD45C\uC2DC","Stars & symbols","favorite important check flag","\u2B50 \u{1F31F} \u2764\uFE0F \u2705 \u{1F534} \u{1F7E2} \u{1F535} \u{1F6A9} \u{1F512}"]];function J(s,i,e,t){let o=new z.Modal(s.app);o.titleEl.setText(i?"\uC544\uC774\uCF58 \uCC3E\uAE30":"Find an icon");let n=(m,p)=>i?m:p,h=o.contentEl.createDiv({cls:"ati-tabs"}),r=new z.TextComponent(o.contentEl).setPlaceholder(i?"\uC0AC\uC9C4, \uC74C\uC545, PDF \uB4F1\uC73C\uB85C \uAC80\uC0C9":"Search photos, music, PDF\u2026");r.inputEl.className+=" ati-search",r.inputEl.setAttribute("aria-label",o.titleEl.textContent??"");let d=o.contentEl.createDiv({cls:"ati-online"});d.createDiv({text:n("\uAC80\uC0C9\uC744 \uB204\uB974\uBA74 \uAC80\uC0C9\uC5B4\uC640 \uC544\uC774\uCF58 \uC694\uCCAD\uC774 Iconify\uB85C \uC804\uC1A1\uB429\uB2C8\uB2E4. \uC120\uD0DD\uD55C \uC544\uC774\uCF58\uB9CC \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4.","Search sends the query and icon requests to Iconify. Only selected icons are saved.")});let c=d.createDiv({cls:"ati-tabs"}),a=c.createEl("select");a.setAttribute("aria-label",n("\uCEEC\uB809\uC158","Collection")),a.createEl("option",{text:n("\uD5C8\uC6A9\uB41C \uCEEC\uB809\uC158 \uC804\uCCB4","All approved sets")}).value="";for(let m of N)a.createEl("option",{text:m.name}).value=m.prefix;let l=c.createEl("button",{cls:"mod-cta",text:n("\uAC80\uC0C9","Search")}),f=o.contentEl.createDiv({cls:"ati-results"}),M=new Set(e.map(m=>m.toLowerCase())),H=m=>{f.empty();let p=m.trim().toLowerCase().replace(/^\./,""),g=(y,I)=>{f.createEl("strong",{text:y});let T=f.createDiv({cls:"ati-grid"});for(let x of I){let O=T.createEl("button",{text:x});O.onclick=()=>{t(x),o.close()}}};if(!p){let y=he.filter(I=>I[2].split(" ").some(T=>M.has(T))).flatMap(I=>I[3].split(" ").slice(0,3));y.length&&g(i?"\uCD94\uCC9C":"Suggested",y)}for(let y of he)y.join(" ").toLowerCase().includes(p)&&g(y[i?0:1],y[3].split(" "));f.childElementCount||f.setText(i?"\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uB2E8\uC5B4\uB97C \uC785\uB825\uD574 \uBCF4\uC138\uC694.":"No matches. Try another word."),f.scrollTop=0},v=0,u=0,w=s.settings,L=(m,p)=>{f.empty(),m.length||f.setText(n("\uD45C\uC2DC\uD560 \uC544\uC774\uCF58\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.","No matching icons."));for(let g of N){let y=m.filter(([T])=>T.startsWith(g.prefix+":"));if(!y.length)continue;f.createEl("strong",{text:g.name+" \xB7 "+g.license});let I=f.createDiv({cls:"ati-grid ati-library"});for(let[T,x]of y){let O=I.createDiv(),Y=O.createEl("button",{cls:"ati-pick"});if(Y.title=T,Y.setAttribute("aria-label",T),R(Y,T,x),Y.onclick=()=>{let C=w.savedIcons??={};C[T]={...x,lastUsed:Date.now(),favorite:C[T]?.favorite??!1},t(T),s.saveSettings(),o.close()},p){let C=O.createEl("button",{text:x.favorite?"\u2605":"\u2606"});C.title=n("\uC990\uACA8\uCC3E\uAE30","Favorite"),C.onclick=()=>{x.favorite=!x.favorite,s.scheduleSave(!1),E()};let D=O.createEl("button",{text:"\xD7"});D.disabled=w.noteIcon===T||w.rules.some(me=>me.icon===T)||!!x.favorite,D.title=D.disabled?n("\uC0AC\uC6A9 \uC911\uC774\uAC70\uB098 \uC990\uACA8\uCC3E\uAE30\uC5D0 \uB4F1\uB85D\uB428","In use or starred"):n("\uBCF4\uAD00\uD568\uC5D0\uC11C \uC81C\uAC70","Remove from library"),D.onclick=()=>{w.savedIcons&&!D.disabled&&delete w.savedIcons[T],s.scheduleSave(!1),E()}}}}},E=()=>{u++,d.hidden=v!==2,r.inputEl.hidden=v===3,l.disabled=!1,f.empty(),f.scrollTop=0;let m=X(r.getValue()||"");if(v===0&&H(r.getValue()||""),v===1){let p=Object.entries(w.savedIcons??{}).filter(([g])=>g.includes(m));p.sort((g,y)=>+!!y[1].favorite-+!!g[1].favorite||y[1].lastUsed-g[1].lastUsed),L(p,!0)}if(v===3){f.createEl("p",{text:n("Iconify \uC81C\uACF5 \xB7 \uC544\uC774\uCF58\uC744 \uB2E8\uC0C9 \uB610\uB294 \uCEEC\uB7EC SVG\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.","Via Iconify. Adapted for monochrome or color SVG display.")});for(let p of N){let g=f.createEl("details",{cls:"ati-license-item"}),y=g.createEl("summary");y.createSpan({text:p.name}),y.createSpan({cls:"ati-license-type",text:p.license}),y.createSpan({cls:"ati-author",text:p.author});let I=g.createEl("a",{text:n("\uB77C\uC774\uC120\uC2A4 \uC6D0\uBB38 \uBCF4\uAE30 \u2197","View original license \u2197")});I.href=p.url+(p.prefix==="fluent-emoji"?"/blob/main/LICENSE":"/blob/master/LICENSE"),I.target="_blank",I.rel="noopener noreferrer",g.createDiv({cls:"ati-license",text:p.text})}}};l.onclick=async()=>{let m=X(r.getValue()||"");if(v!==2||l.disabled||!m)return;let p=++u;l.disabled=!0,f.setText(n("\uAC80\uC0C9 \uC911\u2026","Searching\u2026"));try{let g=await ce(m,a.value||"");p===u&&L([...g],!1)}catch{p===u&&f.setText(n("\uAC80\uC0C9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uAC70\uB098 \uB0B4 \uC544\uC774\uCF58\uC744 \uC774\uC6A9\uD558\uC138\uC694.","Search failed. Check your connection or use saved icons."))}finally{p===u&&(l.disabled=!1)}},a.onchange=E,r.inputEl.onkeydown=m=>{v===2&&m.key==="Enter"&&!m.isComposing&&(m.preventDefault(),l.click())};let j=[n("\uC774\uBAA8\uC9C0","Emoji"),n("\uB0B4 \uC544\uC774\uCF58","Saved"),n("\uC628\uB77C\uC778","Online"),n("\uB77C\uC774\uC120\uC2A4","Licenses")].map((m,p)=>{let g=h.createEl("button",{text:m});return g.setAttribute("aria-pressed",String(p===v)),g.onclick=()=>{v=p,j.forEach((y,I)=>y.setAttribute("aria-pressed",String(I===v))),r.setValue(""),E()},g});r.onChange(E),E(),o.open(),r.inputEl.focus()}var b=require("obsidian"),P={en:{display:"Display",description:"Description (optional)",find:"Find icon",enable:"Show note icons",size:"Icon size",gap:"Icon spacing",normal:"Default",small:"Small",large:"Large",tight:"Narrow",wide:"Wide",preview:"Preview",sample:"Project notes",reset:"Restore defaults",cancel:"Cancel",add:"Add folder",remove:"Remove folder",resetInfo:"Restore this type\u2019s name, description, icon, extensions and enabled state, and clear its folder restrictions. Other types and list order stay unchanged.",deleteInfo:"Only this rule will be deleted. Your files will stay in place.",priority:"When both rules match, these take priority",off:"Off",folderHelp:"Select a suggestion or enter one path and press Add folder. Commas are part of the folder name.",iconPosition:"Icon position",iconPositionDesc:"Choose where icons appear and adjust their size and spacing.",before:"Before link text",after:"After link text",fileTypes:"File types",priorityHelp:"Folder-specific types take priority over types that match every folder. Within each group, the first matching type in this list is used.",unnamedType:"Unnamed file type",moveUp:"Move up",moveDown:"Move down",deleteType:"Delete file type",name:"Name",icon:"Icon",extensions:"Extensions",folders:"Folders (optional)",folderPlaceholder:"Any folder \u2014 type to browse vault folders",addType:"Add file type",addTypeDesc:"Create a custom type with its own name, icon, extensions, and optional folders.",newType:"New file type",customType:"Custom file type",noteLinks:"Note links",noteLinksDesc:"Optionally show an icon for links to Markdown notes."},ko:{display:"\uD45C\uC2DC",description:"\uC124\uBA85 (\uC120\uD0DD \uC0AC\uD56D)",find:"\uC544\uC774\uCF58 \uCC3E\uAE30",enable:"\uB178\uD2B8 \uC544\uC774\uCF58 \uD45C\uC2DC",size:"\uC544\uC774\uCF58 \uD06C\uAE30",gap:"\uC544\uC774\uCF58 \uAC04\uACA9",normal:"\uAE30\uBCF8",small:"\uC791\uAC8C",large:"\uD06C\uAC8C",tight:"\uC881\uAC8C",wide:"\uB113\uAC8C",preview:"\uBBF8\uB9AC\uBCF4\uAE30",sample:"\uD504\uB85C\uC81D\uD2B8 \uB178\uD2B8",reset:"\uAE30\uBCF8\uAC12 \uBCF5\uC6D0",cancel:"\uCDE8\uC18C",add:"\uD3F4\uB354 \uCD94\uAC00",remove:"\uD3F4\uB354 \uC81C\uAC70",resetInfo:"\uC774 \uC720\uD615\uC758 \uC774\uB984, \uC124\uBA85, \uC544\uC774\uCF58, \uD655\uC7A5\uC790, \uD65C\uC131 \uC0C1\uD0DC\uB97C \uCC98\uC74C \uC0C1\uD0DC\uB85C \uB418\uB3CC\uB9AC\uACE0 \uD3F4\uB354 \uC81C\uD55C\uC744 \uD574\uC81C\uD569\uB2C8\uB2E4. \uB2E4\uB978 \uC720\uD615\uACFC \uBAA9\uB85D \uC21C\uC11C\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4.",deleteInfo:"\uC774 \uC720\uD615\uC758 \uC124\uC815\uB9CC \uC0AD\uC81C\uB429\uB2C8\uB2E4. \uC2E4\uC81C \uCCA8\uBD80\uD30C\uC77C\uC740 \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",priority:"\uC870\uAC74\uC774 \uACB9\uCE60 \uB54C \uBA3C\uC800 \uC801\uC6A9\uB418\uB294 \uC720\uD615",off:"\uAEBC\uC9D0",folderHelp:"\uCD94\uCC9C \uD3F4\uB354\uB97C \uC120\uD0DD\uD558\uAC70\uB098 \uACBD\uB85C\uB97C \uD558\uB098\uC529 \uC785\uB825\uD55C \uB4A4 \u2018\uD3F4\uB354 \uCD94\uAC00\u2019\uB97C \uB204\uB974\uC138\uC694. \uC27C\uD45C\uB3C4 \uD3F4\uB354 \uC774\uB984\uC5D0 \uD3EC\uD568\uB429\uB2C8\uB2E4.",iconPosition:"\uC544\uC774\uCF58 \uC704\uCE58",iconPositionDesc:"\uCCA8\uBD80\uD30C\uC77C \uB9C1\uD06C\uC5D0 \uD45C\uC2DC\uD560 \uC544\uC774\uCF58\uC758 \uC704\uCE58, \uD06C\uAE30, \uAC04\uACA9\uC744 \uC870\uC808\uD569\uB2C8\uB2E4.",before:"\uB9C1\uD06C \uD14D\uC2A4\uD2B8 \uC55E",after:"\uB9C1\uD06C \uD14D\uC2A4\uD2B8 \uB4A4",fileTypes:"\uD30C\uC77C \uC720\uD615",priorityHelp:"\uD3F4\uB354\uAC00 \uC9C0\uC815\uB41C \uC720\uD615\uC740 \uBAA8\uB4E0 \uD3F4\uB354\uC5D0 \uC801\uC6A9\uB418\uB294 \uC720\uD615\uBCF4\uB2E4 \uC6B0\uC120\uD569\uB2C8\uB2E4. \uAC01 \uADF8\uB8F9\uC5D0\uC11C\uB294 \uC774 \uBAA9\uB85D\uC5D0\uC11C \uBA3C\uC800 \uC77C\uCE58\uD558\uB294 \uC720\uD615\uC774 \uC801\uC6A9\uB429\uB2C8\uB2E4.",unnamedType:"\uC774\uB984 \uC5C6\uB294 \uD30C\uC77C \uC720\uD615",moveUp:"\uC704\uB85C \uC774\uB3D9",moveDown:"\uC544\uB798\uB85C \uC774\uB3D9",deleteType:"\uD30C\uC77C \uC720\uD615 \uC0AD\uC81C",name:"\uC774\uB984",icon:"\uC544\uC774\uCF58",extensions:"\uD655\uC7A5\uC790",folders:"\uD3F4\uB354(\uC120\uD0DD \uC0AC\uD56D)",folderPlaceholder:"\uBAA8\uB4E0 \uD3F4\uB354 \u2014 \uC785\uB825\uD558\uC5EC \uBCF4\uAD00\uD568 \uD3F4\uB354 \uCC3E\uAE30",addType:"\uD30C\uC77C \uC720\uD615 \uCD94\uAC00",addTypeDesc:"\uC774\uB984, \uC544\uC774\uCF58, \uD655\uC7A5\uC790\uC640 \uC120\uD0DD\uC801 \uD3F4\uB354 \uC870\uAC74\uC744 \uAC00\uC9C4 \uC0AC\uC6A9\uC790 \uC720\uD615\uC744 \uB9CC\uB4ED\uB2C8\uB2E4.",newType:"\uC0C8 \uD30C\uC77C \uC720\uD615",customType:"\uC0AC\uC6A9\uC790 \uD30C\uC77C \uC720\uD615",noteLinks:"\uB178\uD2B8 \uB9C1\uD06C",noteLinksDesc:"Markdown \uB178\uD2B8 \uB9C1\uD06C\uC5D0\uB3C4 \uC120\uD0DD\uC801\uC73C\uB85C \uC544\uC774\uCF58\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4."}},pe={images:{en:{name:"Images",description:"Image attachments"},ko:{name:"\uC774\uBBF8\uC9C0",description:"\uC774\uBBF8\uC9C0 \uCCA8\uBD80\uD30C\uC77C"}},documents:{en:{name:"PDF & documents",description:"Documents and text files"},ko:{name:"PDF \uBC0F \uBB38\uC11C",description:"\uBB38\uC11C\uC640 \uD14D\uC2A4\uD2B8 \uD30C\uC77C"}},spreadsheets:{en:{name:"Spreadsheets",description:"Spreadsheet and CSV files"},ko:{name:"\uC2A4\uD504\uB808\uB4DC\uC2DC\uD2B8",description:"\uC2A4\uD504\uB808\uB4DC\uC2DC\uD2B8\uC640 CSV \uD30C\uC77C"}},audio:{en:{name:"Audio",description:"Audio attachments"},ko:{name:"\uC624\uB514\uC624",description:"\uC624\uB514\uC624 \uCCA8\uBD80\uD30C\uC77C"}},video:{en:{name:"Video",description:"Video attachments"},ko:{name:"\uBE44\uB514\uC624",description:"\uBE44\uB514\uC624 \uCCA8\uBD80\uD30C\uC77C"}},archives:{en:{name:"Archives",description:"Compressed files"},ko:{name:"\uC555\uCD95 \uD30C\uC77C",description:"\uC555\uCD95\uB41C \uD30C\uC77C"}}},A={rules:[{id:"images",name:"Images",description:"Image attachments",enabled:!0,icon:"\u{1F5BC}\uFE0F",extensions:["jpg","jpeg","png","gif","webp","svg","heic"],folders:[]},{id:"documents",name:"PDF & documents",description:"Documents and text files",enabled:!0,icon:"\u{1F4C4}",extensions:["pdf","doc","docx","hwp","txt","rtf"],folders:[]},{id:"spreadsheets",name:"Spreadsheets",description:"Spreadsheet and CSV files",enabled:!0,icon:"\u{1F4CA}",extensions:["xlsx","xls","csv","ods"],folders:[]},{id:"audio",name:"Audio",description:"Audio attachments",enabled:!0,icon:"\u{1F50A}",extensions:["mp3","m4a","wav","ogg","flac"],folders:[]},{id:"video",name:"Video",description:"Video attachments",enabled:!0,icon:"\u{1F3AC}",extensions:["mp4","mov","webm","mkv"],folders:[]},{id:"archives",name:"Archives",description:"Compressed files",enabled:!0,icon:"\u{1F4E6}",extensions:["zip","7z","rar","tar","gz"],folders:[]}],showNoteLinks:!1,noteIcon:"\u{1F4DD}",iconPosition:"before"};function Oe(s){return[...new Set(s.split(",").map(i=>i.trim().replace(/^\.+/,"").toLowerCase()).filter(Boolean))]}var Q=class extends b.AbstractInputSuggest{constructor(e,t,o,n){super(e,t);this.rule=o;this.add=n;this.limit=50}getSuggestions(e){let t=e.trim().replace(/\\/g,"/").toLowerCase(),o=new Set(this.rule.folders.map(n=>n.toLowerCase()));return this.app.vault.getAllFolders(!1).map(n=>n.path).filter(n=>!o.has(n.toLowerCase())&&n.toLowerCase().includes(t)).sort((n,h)=>n.localeCompare(h))}renderSuggestion(e,t){t.setText(e)}selectSuggestion(e){this.close(),this.add(e)}},U=class extends b.PluginSettingTab{constructor(e,t){super(e,t);this.plugin=t}locale="en";expanded=new Set;preview;rows=new Map;hide(){this.plugin.flushSettings()}display(){let{containerEl:e}=this,{settings:t}=this.plugin;if(e.empty(),this.rows.clear(),this.plugin.readOnly){e.createEl("p",{text:this.plugin.recoveryMessage});return}this.locale=(0,b.getLanguage)().toLowerCase().startsWith("ko")?"ko":"en";let o=(a,l)=>{e.createEl("h3",{cls:"ati-heading",text:this.t(a)});let f=e.createDiv({cls:"ati-box"});return f.createDiv({cls:"ati-help",text:this.t(l)}),f},n=o("display","iconPositionDesc");this.preview=n.createDiv({cls:"ati-preview"}),new b.Setting(n).setName(this.t("iconPosition")).addDropdown(a=>a.addOption("before",this.t("before")).addOption("after",this.t("after")).setValue(t.iconPosition).onChange(l=>{t.iconPosition=l,this.changed()})),new b.Setting(n).setName(this.t("size")).addDropdown(a=>a.addOption("small",this.t("small")).addOption("normal",this.t("normal")).addOption("large",this.t("large")).setValue(t.iconSize??"normal").onChange(l=>{t.iconSize=l,this.changed()})),new b.Setting(n).setName(this.t("gap")).addDropdown(a=>a.addOption("tight",this.t("tight")).addOption("normal",this.t("normal")).addOption("wide",this.t("wide")).setValue(t.iconGap??"normal").onChange(l=>{t.iconGap=l,this.changed()}));let h=o("fileTypes","priorityHelp");t.rules.forEach((a,l)=>this.renderRule(h,a,l)),new b.Setting(h).setName(this.t("addType")).setDesc(this.t("addTypeDesc")).addButton(a=>a.setButtonText(this.t("addType")).setCta().onClick(()=>{let l=`custom-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;t.rules.push({id:l,name:this.t("newType"),description:this.t("customType"),enabled:!0,icon:"\u{1F4CE}",extensions:[],folders:[],custom:!0}),this.expanded.add(l),this.rebuild()}));let r=o("noteLinks","noteLinksDesc");new b.Setting(r).setName(this.t("enable")).addToggle(a=>a.setValue(t.showNoteLinks).onChange(l=>{t.showNoteLinks=l,this.changed()}));let d,c=a=>{t.noteIcon=a.trim(),this.changed()};new b.Setting(r).setName(this.t("icon")).addText(a=>{d=a.setPlaceholder("\u{1F4DD}").setValue(t.noteIcon).onChange(c)}).addButton(a=>a.setButtonText(this.t("find")).onClick(()=>J(this.plugin,this.locale==="ko",["md"],l=>{d.setValue(l),c(l)}))),this.updatePreview()}changed(e=!0){this.updatePreview(),this.plugin.scheduleSave(e)}rebuild(){this.plugin.saveSettings(),this.display()}updatePreview(){let e=this.plugin.settings;this.preview.empty(),this.preview.createEl("strong",{text:this.t("preview")});let t=o=>this.localizedRuleName(o)||this.t("unnamedType");for(let[o,{title:n,hint:h}]of this.rows){n.empty();let r=n.createSpan({cls:"ati-symbol",text:o.icon||"\xB7"});R(r,o.icon,e.savedIcons?.[o.icon]);let d=n.createSpan({cls:"ati-label"});d.createSpan({text:t(o)});let c=[o.enabled?"":this.t("off"),o.extensions.join(", ")].filter(Boolean).join(" \xB7 ");d.createSpan({cls:"ati-meta",text:c});let a=de(e.rules,o,t);if(h.setText(a.length?this.t("priority")+" \xB7 "+a.join(" / "):""),o.enabled&&o.extensions.length){let l=this.preview.createSpan({text:t(o)});o.icon&&F(l,o.icon,e)}}if(e.showNoteLinks){let o=this.preview.createSpan({text:this.t("sample")});e.noteIcon&&F(o,e.noteIcon,e)}}renderRule(e,t,o){let n=e.createDiv({cls:"ati-rule"}),h=n.createDiv({cls:"ati-head"}),r=h.createEl("button",{cls:"ati-title"}),d=n.createDiv({cls:"ati-body"}),c=u=>{d.hidden=!u,r.setAttribute("aria-expanded",String(u)),u?this.expanded.add(t.id):this.expanded.delete(t.id)};c(this.expanded.has(t.id)),r.onclick=()=>c(d.hidden);let a=d.createDiv({cls:"ati-hint"});this.rows.set(t,{title:r,hint:a});let l=this.plugin.settings.rules,f=new b.Setting(h).addToggle(u=>u.setValue(t.enabled).onChange(w=>{t.enabled=w,this.changed()}));for(let u of[-1,1]){let w=o+u;f.addExtraButton(L=>L.setIcon(u<0?"arrow-up":"arrow-down").setTooltip(this.t(u<0?"moveUp":"moveDown")).setDisabled(!l[w]).onClick(()=>{l[w]&&([l[o],l[w]]=[l[w],l[o]],this.rebuild())}))}let M=A.rules.find(u=>u.id===t.id),H=d.createDiv({cls:"attachment-type-icons-rule-fields"}),v=(u,w,L)=>{let E=H.createDiv({cls:"attachment-type-icons-field is-"+u});E.createEl("label",{text:this.t(u)});let j=E.createDiv({cls:"ati-input"}),m=new b.TextComponent(j).setPlaceholder(L).setValue(w).onChange(p=>{u==="extensions"?t.extensions=Oe(p):t[u]=p.trim(),this.changed(u!=="name"&&u!=="description")});m.inputEl.setAttribute("aria-label",this.t(u)),u==="icon"&&(j.createEl("button",{text:this.t("find")}).onclick=()=>J(this.plugin,this.locale==="ko",t.extensions,p=>{m.setValue(p),t.icon=p,this.changed()}))};if(v("name",this.localizedRuleName(t),"Ebooks"),v("icon",t.icon,"\u{1F4DA}"),v("extensions",t.extensions.join(", "),"epub, mobi, pdf"),v("description",this.localizedRuleDescription(t),""),this.addFolderField(H,t),t.custom||M){let w=d.createDiv({cls:"ati-footer"}).createEl("button",{cls:t.custom?"ati-delete":"ati-reset",text:this.t(t.custom?"deleteType":"reset")});w.onclick=()=>this.confirmRule(t,M)}}confirmRule(e,t){let o=new b.Modal(this.app),n=this.t(e.custom?"deleteType":"reset");o.titleEl.setText(n+" \xB7 "+(this.localizedRuleName(e)||this.t("unnamedType"))),o.contentEl.createEl("p",{text:this.t(e.custom?"deleteInfo":"resetInfo")}),o.contentEl.createEl("p",{text:[e.extensions.join(", "),...e.folders].join(" \xB7 ")}),new b.Setting(o.contentEl).addButton(h=>h.setButtonText(this.t("cancel")).onClick(()=>o.close())).addButton(h=>h.setButtonText(n).setWarning().onClick(()=>{o.close();let r=this.plugin.settings.rules,d=r.indexOf(e);d<0||(e.custom?(r.splice(d,1),this.expanded.delete(e.id)):t&&(r[d]={...e,...t,extensions:[...t.extensions],folders:[]}),this.rebuild())})),o.open()}addFolderField(e,t){let o=e.createDiv({cls:"attachment-type-icons-field is-folders"});o.createEl("label",{text:this.t("folders")});let n=o.createDiv({cls:"ati-chips"}),h=()=>{n.empty(),t.folders.forEach((a,l)=>{let f=n.createEl("button",{text:a+" \xD7"});f.setAttribute("aria-label",this.t("remove")+" "+a),f.onclick=()=>{t.folders.splice(l,1),h(),this.changed()}})};h();let r=o.createDiv({cls:"ati-entry"}),d=new b.TextComponent(r).setPlaceholder(this.t("folderPlaceholder"));d.inputEl.setAttribute("aria-label",this.t("folders"));let c=a=>{let l=a.trim().replace(/\\/g,"/").replace(/^\/+|\/+$/g,"");l&&(d.setValue(""),!t.folders.some(f=>f.toLowerCase()===l.toLowerCase())&&(t.folders.push(l),h(),this.changed()))};new Q(this.app,d.inputEl,t,c),r.createEl("button",{text:this.t("add")}).onclick=()=>c(d.getValue()),o.createEl("small",{text:this.t("folderHelp")})}localizedRuleName(e){let t=pe[e.id];return t&&(e.name===t.en.name||e.name===t.ko.name)?t[this.locale].name:e.custom&&(e.name===P.en.newType||e.name===P.ko.newType)?this.t("newType"):e.name}localizedRuleDescription(e){let t=pe[e.id];return t&&[t.en.description,t.ko.description].includes(e.description)?t[this.locale].description:e.custom&&(e.description===P.ko.customType||e.description===P.en.customType)?this.t("customType"):e.description}t(e){return P[this.locale][e]}};function G(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function ue(s){let i=s!=null&&!G(s),e=G(s)?s:{};function t(c,a){return c===void 0?a:typeof c==typeof a?c:(i=!0,a)}function o(c,a){return c===void 0?[...a]:Array.isArray(c)&&c.every(l=>typeof l=="string")?[...c]:(i=!0,[...a])}let n=e.iconPosition??A.iconPosition;n!=="before"&&n!=="after"&&(i=!0),e.rules!==void 0&&!Array.isArray(e.rules)&&(i=!0);let h=Array.isArray(e.rules)?e.rules:A.rules,r=[];for(let c of h){if(!G(c)||typeof c.id!="string"){i=!0;continue}let a=A.rules.find(l=>l.id===c.id);if(c.folders!==void 0&&(!Array.isArray(c.folders)||!c.folders.every(l=>typeof l=="string"))){i=!0;continue}r.push({...c,id:c.id,name:t(c.name,a?.name??""),description:t(c.description,a?.description??""),enabled:t(c.enabled,a?.enabled??!0),icon:t(c.icon,a?.icon??"\u{1F4CE}"),extensions:o(c.extensions,a?.extensions??[]),folders:o(c.folders,[]),...c.custom===void 0?{}:{custom:t(c.custom,!1)}})}let d={...e,rules:r,iconPosition:n==="after"?"after":"before",showNoteLinks:t(e.showNoteLinks,A.showNoteLinks),noteIcon:t(e.noteIcon,A.noteIcon)};if(e.iconSize!==void 0&&(typeof e.iconSize!="string"||!["small","normal","large"].includes(e.iconSize))&&(i=!0,delete d.iconSize),e.iconGap!==void 0&&(typeof e.iconGap!="string"||!["tight","normal","wide"].includes(e.iconGap))&&(i=!0,delete d.iconGap),e.savedIcons!==void 0)if(d.savedIcons={},!G(e.savedIcons))i=!0;else for(let[c,a]of Object.entries(e.savedIcons)){let l=a;W(c,l)&&Number.isFinite(l.lastUsed)?d.savedIcons[c]=l:i=!0}return{settings:d,damaged:i}}var fe="attachment-type-icons-icon",B=class extends S.Plugin{settings=A;byExtension=new Map;timer;dirty=!1;needsRefresh=!1;pending=Promise.resolve();stopped=!1;readOnly=!1;async onload(){let i;try{i=await this.loadData()}catch{this.readOnly=!0}if(this.stopped)return;let e=ue(i);this.settings=e.settings,this.readOnly||=e.damaged,this.readOnly&&new S.Notice(this.recoveryMessage,1e4),this.indexRules(),this.addSettingTab(new U(this.app,this)),this.registerMarkdownPostProcessor((t,o)=>this.addIcons(t,o.sourcePath)),this.app.workspace.onLayoutReady(()=>{this.stopped||this.refreshVisibleIcons()})}get recoveryMessage(){return(0,S.getLanguage)().startsWith("ko")?"Attachment Type Icons \uC124\uC815\uC744 \uC77C\uBD80 \uC77D\uC9C0 \uBABB\uD574 \uC800\uC7A5\uC744 \uC911\uC9C0\uD588\uC2B5\uB2C8\uB2E4. data.json\uC744 \uBC31\uC5C5\uD558\uACE0 \uBCF5\uAD6C\uD55C \uB4A4 \uD50C\uB7EC\uADF8\uC778\uC744 \uB2E4\uC2DC \uCF1C\uC138\uC694.":"Attachment Type Icons could not read all settings. Saving is disabled. Back up and repair data.json, then reload the plugin."}scheduleSave(i=!0){this.readOnly||this.stopped||(this.dirty=!0,this.needsRefresh||=i,window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>void this.flushSettings(),350))}saveSettings(){return this.scheduleSave(),this.flushSettings()}flushSettings(){if(window.clearTimeout(this.timer),!this.dirty)return this.pending;this.dirty=!1;let i=JSON.parse(JSON.stringify(this.settings));return this.pending=this.pending.then(()=>this.saveData(i)).catch(()=>{new S.Notice((0,S.getLanguage)().startsWith("ko")?"\uC544\uC774\uCF58 \uC124\uC815 \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.":"Could not save icon settings.")}),this.needsRefresh&&!this.stopped&&(this.indexRules(),this.refreshVisibleIcons()),this.needsRefresh=!1,this.pending}onunload(){this.stopped=!0,this.flushSettings();let i=new Set([document]);this.forEachView(e=>i.add(e.contentEl.ownerDocument));for(let e of i)this.removeIcons(e)}forEachView(i){for(let e of this.app.workspace.getLeavesOfType("markdown"))e.view instanceof S.MarkdownView&&i(e.view)}removeIcons(i){i.querySelectorAll(`.${fe}`).forEach(e=>e.remove())}refreshVisibleIcons(){this.forEachView(i=>{this.removeIcons(i.contentEl),this.addIcons(i.contentEl,i.file?.path??"")})}indexRules(){this.byExtension.clear();for(let i of this.settings.rules)if(i.enabled)for(let e of i.extensions){let t=e.toLowerCase(),o=this.byExtension.get(t)??[];o.push(i),this.byExtension.set(t,o)}}addIcons(i,e){for(let t of Array.from(i.querySelectorAll("a.internal-link:not(.internal-embed)"))){if(t.closest(".internal-embed")||t.querySelector(`.${fe}`))continue;let o=t.dataset.href;if(!o)continue;let n=this.iconForTarget(o,e);n&&F(t,n,this.settings)}}iconForTarget(i,e){let t=i.split("#",1)[0].split("?",1)[0],o=this.app.metadataCache.getFirstLinkpathDest(t,e),n=o?.extension.toLowerCase()??t.match(/\.([^.\\/]+)$/)?.[1]?.toLowerCase();return!n||n==="md"?this.settings.showNoteLinks?this.settings.noteIcon:null:this.matchRule(n,o?.path??t)?.icon||null}matchRule(i,e){let t=this.byExtension.get(i)??[];return t.find(o=>o.folders.length>0&&this.matchesFolder(e,o.folders))??t.find(o=>o.folders.length===0)}matchesFolder(i,e){let t=i.replace(/\\/g,"/").replace(/^\/+/,"").toLowerCase();return e.some(o=>{let n=o.replace(/\\/g,"/").replace(/^\/+|\/+$/g,"").toLowerCase();return n.length>0&&t.startsWith(`${n}/`)})}};
