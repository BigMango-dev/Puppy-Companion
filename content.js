(function () {
  'use strict';

  var HOST_ID = 'puppy-companion-host';
  if (!document.documentElement || document.getElementById(HOST_ID)) return;

  var SVG_NS = 'http://www.w3.org/2000/svg';

  // Pure DOM & SVG builders (100% Trusted Types safe)
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        var v = attrs[k];
        if (v === undefined || v === null || v === false) continue;
        if (k === 'text') n.textContent = String(v);
        else if (k === 'cls') n.className = String(v);
        else if (k === 'style' && typeof v === 'object') {
          for (var sk in v) n.style[sk] = v[sk];
        } else if (k === 'checked' || k === 'disabled' || k === 'hidden' || k === 'selected' || k === 'value') {
          n[k] = v;
        } else {
          n.setAttribute(k, String(v));
        }
      }
    }
    if (children) {
      for (var i = 0; i < children.length; i++) {
        var c = children[i];
        if (c === null || c === undefined || c === false) continue;
        n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return n;
  }

  function sv(tag, attrs, children) {
    var n = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        var v = attrs[k];
        if (v === undefined || v === null) continue;
        if (k === 'text') n.textContent = String(v);
        else n.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (var i = 0; i < children.length; i++) {
        if (children[i]) n.appendChild(children[i]);
      }
    }
    return n;
  }

  // Mount Shadow DOM on documentElement
  var host = el('div', { id: HOST_ID });
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483640;';
  document.documentElement.appendChild(host);
  var shadow = host.attachShadow({ mode: 'open' });

  var styleTag = document.createElement('style');
  styleTag.textContent = "\n:host { all: initial; }\n#pupLayer { position: fixed; inset: 0; pointer-events: none; z-index: 2147483641; overflow: hidden; }\n#pupFx { position: fixed; inset: 0; pointer-events: none; z-index: 2147483642; overflow: hidden; }\n#pupLayer.off, #pupFx.off, .heroWebSvg.off, .pupToy.off, .pupKennel.off { display: none !important; }\n\n.pup {\n  position: absolute; left: 0; bottom: 2px; width: 86px; height: 54px;\n  will-change: transform; pointer-events: auto; cursor: grab;\n  -webkit-tap-highlight-color: transparent; touch-action: none; user-select: none;\n  --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --accent: #f9a8d4;\n}\n.pup:active { cursor: grabbing; }\n.pup.selected-pet .pupSelDot { display: block; }\n.pupSelDot {\n  display: none; position: absolute; left: 50%; top: -14px; width: 8px; height: 8px;\n  margin-left: -4px; border-radius: 50%; background: #f97316;\n  box-shadow: 0 0 0 2px #fff, 0 0 8px rgba(249,115,22,.9); pointer-events: none;\n  animation: pupFloat 0.8s ease-in-out infinite alternate;\n}\n\n/* Dog breeds (distinct palettes + eye colors) */\n.pup.br-corgi { --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-shiba { --fur: #d68c45; --fur2: #a86528; --ear: #b97233; --belly: #fff7ed; --eye: #1f1f1f; }\n.pup.br-golden { --fur: #e2ab55; --fur2: #b88533; --ear: #c99442; --belly: #fef3c7; --eye: #1f1f1f; }\n.pup.br-husky { --fur: #7c8794; --fur2: #4b5563; --ear: #5c6673; --belly: #ffffff; --eye: #38bdf8; }\n.pup.br-poodle { --fur: #f0b57d; --fur2: #c98c53; --ear: #dfa066; --belly: #fce4cb; --eye: #1f1f1f; }\n.pup.br-dachshund { --fur: #7c3f1d; --fur2: #4d240e; --ear: #5e2d13; --belly: #e6a15c; --eye: #1f1f1f; }\n.pup.br-pug { --fur: #e5cca8; --fur2: #b8986c; --ear: #262626; --belly: #f5e6cf; --eye: #1f1f1f; }\n.pup.br-dalmatian { --fur: #fbfbfb; --fur2: #d1d5db; --ear: #1f1f1f; --belly: #ffffff; --eye: #1f1f1f; }\n\n/* Cat breeds (distinct palettes + eye colors) */\n.pup.br-bsh { --fur: #8d99ae; --fur2: #64748b; --ear: #768396; --belly: #cbd5e1; --accent: #f4a5b8; --eye: #f59e0b; }\n.pup.br-munchkin { --fur: #f4a261; --fur2: #c97332; --ear: #e08743; --belly: #fff8ee; --accent: #fda4af; --eye: #eab308; }\n.pup.br-siamese { --fur: #f5ead6; --fur2: #4a3121; --ear: #4a3121; --belly: #fcf7ee; --accent: #6b4832; --eye: #38bdf8; }\n.pup.br-scottish { --fur: #ddd6ce; --fur2: #a89f96; --ear: #c4bbb2; --belly: #f5f2ee; --accent: #f9a8d4; --eye: #d97706; }\n.pup.br-mainecoon { --fur: #8c6d53; --fur2: #4a3525; --ear: #6b503b; --belly: #efe5d8; --accent: #e8b4b8; --eye: #84cc16; }\n.pup.br-persian { --fur: #f8fafc; --fur2: #cbd5e1; --ear: #e2e8f0; --belly: #ffffff; --accent: #fbcfe8; --eye: #60a5fa; }\n.pup.br-sphynx { --fur: #f2c4b3; --fur2: #d49885; --ear: #e5ad9b; --belly: #fad8cb; --accent: #f4a5ae; --eye: #22c55e; }\n.pup.br-tabby { --fur: #f59e0b; --fur2: #c2410c; --ear: #d97706; --belly: #fffbeb; --accent: #f9a8d4; --eye: #22c55e; }\n.pup.br-calico { --fur: #fffbeb; --fur2: #cbd5e1; --ear: #ea580c; --belly: #ffffff; --accent: #f9a8d4; --eye: #65a30d; }\n\n/* Monkey coats */\n.pup.br-capuchin { --fur: #784421; --fur2: #4a2810; --ear: #5e3418; --belly: #f5d0a9; --accent: #f5d0a9; }\n.pup.br-macaque { --fur: #9c7a54; --fur2: #6e5235; --ear: #7d6040; --belly: #f3dcc4; --accent: #f3dcc4; }\n.pup.br-goldenm { --fur: #d9902b; --fur2: #a16207; --ear: #b45309; --belly: #fde68a; --accent: #fde68a; }\n.pup.br-chimp { --fur: #2e2a27; --fur2: #1c1917; --ear: #3f3834; --belly: #d6b296; --accent: #d6b296; }\n\n/* Elephant coats */\n.pup.br-grey { --fur: #94a3b8; --fur2: #64748b; --ear: #7f8fa6; --belly: #cbd5e1; --accent: #fbcfe8; }\n.pup.br-blueberry { --fur: #7aa7e0; --fur2: #4b79b8; --ear: #6292cf; --belly: #dbeafe; --accent: #bfdbfe; }\n.pup.br-dumbo { --fur: #f2a7be; --fur2: #d67a98; --ear: #e88ca9; --belly: #fce7f3; --accent: #fbcfe8; }\n.pup.br-goldene { --fur: #eab354; --fur2: #b88228; --ear: #d49b3b; --belly: #fef3c7; --accent: #fde68a; }\n\n/* Full-body skin/armor overrides */\n.pup.a-hulk { --fur: #22c55e !important; --fur2: #15803d !important; --ear: #16a34a !important; --belly: #4ade80 !important; --accent: #86efac !important; }\n.pup.a-thanos { --fur: #9333ea !important; --fur2: #6b21a8 !important; --ear: #7e22ce !important; --belly: #c084fc !important; --accent: #d8b4fe !important; }\n.pup.a-ultron { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #cbd5e1 !important; --accent: #e2e8f0 !important; }\n.pup.a-panther { --fur: #18181b !important; --fur2: #09090b !important; --ear: #27272a !important; --belly: #27272a !important; --accent: #3f3f46 !important; }\n.pup.a-moonknight { --fur: #f8fafc !important; --fur2: #cbd5e1 !important; --ear: #e2e8f0 !important; --belly: #ffffff !important; --accent: #f1f5f9 !important; }\n.pup.a-galactus { --fur: #581c87 !important; --fur2: #3b0764 !important; --ear: #7e22ce !important; --belly: #a855f7 !important; --accent: #e879f9 !important; }\n.pup.a-humantorch { --fur: #f97316 !important; --fur2: #dc2626 !important; --ear: #ea580c !important; --belly: #fef08a !important; --accent: #fde047 !important; }\n.pup.a-thing { --fur: #ea580c !important; --fur2: #9a3412 !important; --ear: #c2410c !important; --belly: #fb923c !important; --accent: #fdba74 !important; }\n\n/* Species & Breed-Specific Anatomy Visibility */\n.pup .sp-el, .pup .an-el { display: none; }\n.pup.sp-dog .sp-dog-el { display: inline; }\n.pup.sp-cat .sp-cat-el { display: inline; }\n.pup.sp-monkey .sp-monkey-el { display: inline; }\n.pup.sp-elephant .sp-elephant-el { display: inline; }\n\n/* Short-legged breeds lower torso/head/tail cleanly without breaking poses! */\n.pup.br-corgi .low-shift, .pup.br-munchkin .low-shift, .pup.br-dachshund .low-shift { transform: translateY(7px); }\n.pup.br-corgi .legBF, .pup.br-munchkin .legBF, .pup.br-dachshund .legBF { transform-origin: 34px 64px; }\n.pup.br-corgi .legBN, .pup.br-munchkin .legBN, .pup.br-dachshund .legBN { transform-origin: 38px 64px; }\n.pup.br-corgi .legFF, .pup.br-munchkin .legFF, .pup.br-dachshund .legFF { transform-origin: 72px 64px; }\n.pup.br-corgi .legFN, .pup.br-munchkin .legFN, .pup.br-dachshund .legFN { transform-origin: 76px 64px; }\n.pup.br-corgi.run .legBF, .pup.br-corgi.run .legFN, .pup.br-corgi.run .legBN, .pup.br-corgi.run .legFF,\n.pup.br-munchkin.run .legBF, .pup.br-munchkin.run .legFN, .pup.br-munchkin.run .legBN, .pup.br-munchkin.run .legFF,\n.pup.br-dachshund.run .legBF, .pup.br-dachshund.run .legFN, .pup.br-dachshund.run .legBN, .pup.br-dachshund.run .legFF { animation-duration: .22s; }\n\n/* --- DOG ANATOMY MAPPING --- */\n.pup.sp-dog.br-corgi .an-leg-short, .pup.sp-dog.br-dachshund .an-leg-short { display: inline; }\n.pup.sp-dog.br-poodle .an-leg-poodle { display: inline; }\n.pup.sp-dog.br-pug .an-leg-pug { display: inline; }\n.pup.sp-dog.br-shiba .an-leg-std, .pup.sp-dog.br-golden .an-leg-std, .pup.sp-dog.br-husky .an-leg-std, .pup.sp-dog.br-dalmatian .an-leg-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dtail-nub { display: inline; }\n.pup.sp-dog.br-shiba .an-dtail-curl, .pup.sp-dog.br-pug .an-dtail-curl { display: inline; }\n.pup.sp-dog.br-golden .an-dtail-plume { display: inline; }\n.pup.sp-dog.br-husky .an-dtail-bushy { display: inline; }\n.pup.sp-dog.br-poodle .an-dtail-pom { display: inline; }\n.pup.sp-dog.br-dachshund .an-dtail-slim, .pup.sp-dog.br-dalmatian .an-dtail-slim { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dbody-corgi { display: inline; }\n.pup.sp-dog.br-golden .an-dbody-golden { display: inline; }\n.pup.sp-dog.br-poodle .an-dbody-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dbody-sausage { display: inline; }\n.pup.sp-dog.br-pug .an-dbody-pug { display: inline; }\n.pup.sp-dog.br-shiba .an-dbody-std, .pup.sp-dog.br-husky .an-dbody-std, .pup.sp-dog.br-dalmatian .an-dbody-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dhead-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dhead-shiba { display: inline; }\n.pup.sp-dog.br-husky .an-dhead-husky { display: inline; }\n.pup.sp-dog.br-poodle .an-dhead-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dhead-dachshund { display: inline; }\n.pup.sp-dog.br-pug .an-dhead-pug { display: inline; }\n.pup.sp-dog.br-golden .an-dhead-std, .pup.sp-dog.br-dalmatian .an-dhead-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dear-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dear-shiba { display: inline; }\n.pup.sp-dog.br-golden .an-dear-flop, .pup.sp-dog.br-dalmatian .an-dear-flop { display: inline; }\n.pup.sp-dog.br-husky .an-dear-wolf { display: inline; }\n.pup.sp-dog.br-poodle .an-dear-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dear-longflop { display: inline; }\n.pup.sp-dog.br-pug .an-dear-button { display: inline; }\n\n/* --- CAT ANATOMY MAPPING --- */\n.pup.sp-cat.br-munchkin .an-leg-short { display: inline; }\n.pup.sp-cat.br-bsh .an-leg-plush, .pup.sp-cat.br-scottish .an-leg-plush, .pup.sp-cat.br-mainecoon .an-leg-plush, .pup.sp-cat.br-persian .an-leg-plush { display: inline; }\n.pup.sp-cat.br-siamese .an-leg-siamese { display: inline; }\n.pup.sp-cat.br-sphynx .an-leg-slim { display: inline; }\n.pup.sp-cat.br-tabby .an-leg-std, .pup.sp-cat.br-calico .an-leg-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-ctail-thick, .pup.sp-cat.br-scottish .an-ctail-thick { display: inline; }\n.pup.sp-cat.br-munchkin .an-ctail-perky { display: inline; }\n.pup.sp-cat.br-siamese .an-ctail-slim, .pup.sp-cat.br-sphynx .an-ctail-slim { display: inline; }\n.pup.sp-cat.br-mainecoon .an-ctail-plume, .pup.sp-cat.br-persian .an-ctail-plume { display: inline; }\n.pup.sp-cat.br-tabby .an-ctail-std, .pup.sp-cat.br-calico .an-ctail-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cbody-plush, .pup.sp-cat.br-scottish .an-cbody-plush { display: inline; }\n.pup.sp-cat.br-munchkin .an-cbody-munchkin { display: inline; }\n.pup.sp-cat.br-siamese .an-cbody-sleek { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cbody-mane { display: inline; }\n.pup.sp-cat.br-persian .an-cbody-fluffy { display: inline; }\n.pup.sp-cat.br-sphynx .an-cbody-sphynx { display: inline; }\n.pup.sp-cat.br-tabby .an-cbody-std, .pup.sp-cat.br-calico .an-cbody-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-chead-bsh, .pup.sp-cat.br-scottish .an-chead-bsh { display: inline; }\n.pup.sp-cat.br-siamese .an-chead-siamese { display: inline; }\n.pup.sp-cat.br-mainecoon .an-chead-mainecoon { display: inline; }\n.pup.sp-cat.br-persian .an-chead-persian { display: inline; }\n.pup.sp-cat.br-sphynx .an-chead-sphynx { display: inline; }\n.pup.sp-cat.br-munchkin .an-chead-std, .pup.sp-cat.br-tabby .an-chead-std, .pup.sp-cat.br-calico .an-chead-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cear-small, .pup.sp-cat.br-persian .an-cear-small { display: inline; }\n.pup.sp-cat.br-scottish .an-cear-fold { display: inline; }\n.pup.sp-cat.br-siamese .an-cear-tall { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cear-lynx { display: inline; }\n.pup.sp-cat.br-sphynx .an-cear-bat { display: inline; }\n.pup.sp-cat.br-munchkin .an-cear-std, .pup.sp-cat.br-tabby .an-cear-std, .pup.sp-cat.br-calico .an-cear-std { display: inline; }\n\n/* Coat pattern details & iris eyes */\n.pup .spots, .pup .tabby-stripes, .pup .calico-patches { display: none; }\n.pup.sp-dog.br-dalmatian .spots { display: inline; }\n.pup.sp-cat.br-tabby .tabby-stripes, .pup.sp-cat.br-mainecoon .tabby-stripes { display: inline; }\n.pup.sp-cat.br-calico .calico-patches { display: inline; }\n.pup.hero-active .spots, .pup.hero-active .tabby-stripes, .pup.hero-active .calico-patches { display: none !important; }\n.pup .eyeIris { display: none; }\n.pup.br-bsh .eyeIris, .pup.br-scottish .eyeIris, .pup.br-siamese .eyeIris, .pup.br-mainecoon .eyeIris,\n.pup.br-persian .eyeIris, .pup.br-sphynx .eyeIris, .pup.br-tabby .eyeIris, .pup.br-calico .eyeIris,\n.pup.br-munchkin .eyeIris, .pup.br-husky .eyeIris { display: inline; }\n.pup.nap .eyeIris, .pup.pet .eyeIris, .pup.belly .eyeIris { display: none !important; }\n.pup.a-ironman .eyeIris, .pup.a-spidey .eyeIris, .pup.a-antman .eyeIris, .pup.a-moonknight .eyeIris,\n.pup.a-wolverine .eyeIris, .pup.a-panther .eyeIris, .pup.a-doom .eyeIris, .pup.a-ultron .eyeIris, .pup.a-galactus .eyeIris { display: none !important; }\n.pup.br-pug .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.28); }\n.pup.br-bsh .eyeOpen, .pup.br-scottish .eyeOpen, .pup.br-persian .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.18); }\n\n.pup svg { width: 100%; height: 100%; overflow: visible; display: block; transition: filter 0.2s; }\n.pup .ol { stroke: #1f1f1f; stroke-width: 3.2; stroke-linejoin: round; stroke-linecap: round; }\n.pup .leg, .pup .tail, .pup .head, .pup .body, .pup .ear, .pup .whole, .pup .spinner, .pup .breathe, .pup .trunk { transform-box: view-box; }\n.pup .legBF { transform-origin: 34px 58px; }\n.pup .legBN { transform-origin: 38px 58px; }\n.pup .legFF { transform-origin: 72px 58px; }\n.pup .legFN { transform-origin: 76px 58px; }\n.pup .tail { transform-origin: 22px 42px; }\n.pup .head { transform-origin: 84px 40px; }\n.pup .earB { transform-origin: 90px 18px; }\n.pup .earF { transform-origin: 100px 16px; }\n.pup .trunk { transform-origin: 112px 38px; }\n.pup .whole { transform-origin: 60px 76px; }\n.pup .spinner { transform-origin: 60px 50px; }\n.pup .body { transform-origin: 56px 46px; }\n\n/* Accessories, Heroes, Villains & Mouth items */\n.pup .acc { display: none; }\n.pup.a-santa .acc-santa, .pup.a-party .acc-party, .pup.a-collar .acc-collar, .pup.a-bandana .acc-bandana,\n.pup.a-batik .acc-batik, .pup.a-postman .acc-postman, .pup.a-raincoat .acc-raincoat,\n.pup.a-glasses .acc-glasses, .pup.a-sunglasses .acc-sunglasses, .pup.a-goldcollar .acc-goldcollar,\n.pup.a-ironman .acc-ironman, .pup.a-hulk .acc-hulk, .pup.a-thor .acc-thor,\n.pup.a-cap .acc-cap, .pup.a-spidey .acc-spidey,\n.pup.a-antman .acc-antman, .pup.a-moonknight .acc-moonknight, .pup.a-wolverine .acc-wolverine,\n.pup.a-strange .acc-strange, .pup.a-panther .acc-panther,\n.pup.a-greenlantern .acc-greenlantern, .pup.a-shangchi .acc-shangchi,\n.pup.a-scarletwitch .acc-scarletwitch, .pup.a-mrfantastic .acc-mrfantastic, .pup.a-invisiblewoman .acc-invisiblewoman, .pup.a-humantorch .acc-humantorch, .pup.a-thing .acc-thing,\n.pup.a-doom .acc-doom, .pup.a-ultron .acc-ultron, .pup.a-thanos .acc-thanos, .pup.a-galactus .acc-galactus, .pup.a-loki .acc-loki,\n.pup.m-ball .m-ball, .pup.m-bone .m-bone, .pup.m-trophy .m-trophy, .pup.m-lantern .m-lantern,\n.pup.m-ketupat .m-ketupat, .pup.m-lamp .m-lamp, .pup.m-flag .m-flag,\n.pup.m-cup .m-cup, .pup.m-kopi .m-kopi { display: inline; }\n\n/* Full-mask characters replace base eyes cleanly */\n.pup.a-ironman .eyeOpen, .pup.a-ironman .eyeShut,\n.pup.a-spidey .eyeOpen, .pup.a-spidey .eyeShut,\n.pup.a-antman .eyeOpen, .pup.a-antman .eyeShut,\n.pup.a-moonknight .eyeOpen, .pup.a-moonknight .eyeShut,\n.pup.a-wolverine .eyeOpen, .pup.a-wolverine .eyeShut,\n.pup.a-panther .eyeOpen, .pup.a-panther .eyeShut,\n.pup.a-doom .eyeOpen, .pup.a-doom .eyeShut,\n.pup.a-ultron .eyeOpen, .pup.a-ultron .eyeShut,\n.pup.a-galactus .eyeOpen, .pup.a-galactus .eyeShut { display: none !important; }\n\n/* Flying flames, levitation & hero/villain special states */\n.pup .repulsor-flame { display: none; transform-box: view-box; transform-origin: 50% 0%; }\n.pup.flying .repulsor-flame { display: inline; animation: pupFlame .11s linear infinite alternate; }\n.pup .arc-glow { animation: pupPulse 1.2s ease-in-out infinite alternate; }\n.pup.flying .whole { animation: pupHover 1.05s ease-in-out infinite alternate; }\n.pup.flying .leg { transform: rotate(22deg); }\n.pup.flying .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n\n/* Hulk muscular swelling & dive */\n.pup.a-hulk .body { transform: scale(1.16, 1.24); }\n.pup.a-hulk .leg { transform: scaleX(1.22); }\n.pup.a-hulk.gamma-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #4ade80); }\n.pup.shield-out .cap-shield-mounted { display: none !important; }\n.pup.rings-out .shang-rings-mounted { display: none !important; }\n.pup.a-shangchi.air-dive .whole { transform: rotate(22deg) scale(1.06, 0.94); filter: drop-shadow(0 0 18px #f59e0b); }\n.pup.a-shangchi.smashing .whole { transform: scale(1.24, 0.76) translateY(10px); filter: drop-shadow(0 0 24px #fbbf24); }\n.pup.a-thing .body { transform: scale(1.16, 1.22); }\n.pup.a-thing .leg { transform: scaleX(1.2); }\n.pup.a-thing.clobber-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #f97316); }\n.pup.a-thing.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #fb923c); }\n.pup.a-thing.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #f97316); }\n.pup.a-mrfantastic.elastic-stretch .body { transform: scaleX(1.36) scaleY(0.84); }\n.pup.a-mrfantastic.elastic-stretch .head { transform: translateX(14px) rotate(-10deg); }\n.pup.a-invisiblewoman.invis-phase svg { opacity: 0.24; filter: drop-shadow(0 0 16px #38bdf8) drop-shadow(0 0 6px #e0f2fe); transition: opacity 0.3s; }\n.pup.a-humantorch svg { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.75)); }\n.pup.land-squash .whole { transform: scale(1.22, 0.78) translateY(7px); transition: transform 0.08s ease-out; }\n\n/* Capes & power glows */\n.pup .hero-cape { transform-box: view-box; transform-origin: 76px 36px; animation: pupCape .55s ease-in-out infinite alternate; }\n.pup.power-glow svg { filter: drop-shadow(0 0 14px var(--glow, #38bdf8)); }\n.pup.a-thor.power-glow { --glow: #38bdf8; }\n.pup.a-ironman.power-glow { --glow: #38bdf8; }\n.pup.a-panther.power-glow { --glow: #a855f7; }\n.pup.a-strange.power-glow { --glow: #f97316; }\n.pup.a-moonknight.power-glow { --glow: #f8fafc; }\n.pup.a-wolverine.power-glow { --glow: #facc15; }\n.pup.a-antman.power-glow { --glow: #ef4444; }\n.pup.a-doom.power-glow { --glow: #22c55e; }\n.pup.a-ultron.power-glow { --glow: #ef4444; }\n.pup.a-thanos.power-glow { --glow: #eab308; }\n.pup.a-galactus.power-glow { --glow: #c026d3; }\n.pup.a-loki.power-glow { --glow: #22c55e; }\n.pup.a-greenlantern.power-glow { --glow: #22c55e; }\n.pup.a-shangchi.power-glow { --glow: #f59e0b; }\n.pup.a-scarletwitch.power-glow { --glow: #ef4444; }\n.pup.a-mrfantastic.power-glow { --glow: #3b82f6; }\n.pup.a-invisiblewoman.power-glow { --glow: #38bdf8; }\n.pup.a-humantorch.power-glow { --glow: #f97316; }\n.pup.a-thing.power-glow { --glow: #ea580c; }\n\n.pup.panther-charged .panther-vein { stroke: #c084fc !important; stroke-width: 2.6 !important; filter: drop-shadow(0 0 6px #a855f7); }\n.pup.chubby .body { transform: scale(1.1, 1.14); }\n.pup.a-hulk.chubby .body { transform: scale(1.2, 1.26); }\n\n/* Moving */\n.pup.run .legBF, .pup.run .legFN { animation: pupLegA .32s linear infinite; }\n.pup.run .legBN, .pup.run .legFF { animation: pupLegB .32s linear infinite; }\n.pup.run .whole { animation: pupBob .16s ease-in-out infinite alternate; }\n.pup.run .tail { animation: pupWag .32s ease-in-out infinite alternate; }\n.pup.run .earB { animation: pupEar .32s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .earF, .pup.sp-elephant.walk .earF { animation: pupEleFlap .42s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .trunk, .pup.sp-elephant.walk .trunk { animation: pupTrunk .55s ease-in-out infinite alternate; }\n.pup.zoom .legBF, .pup.zoom .legFN { animation-duration: .2s !important; }\n.pup.zoom .legBN, .pup.zoom .legFF { animation-duration: .2s !important; }\n.pup.walk .legBF, .pup.walk .legFN { animation: pupLegA .6s linear infinite; }\n.pup.walk .legBN, .pup.walk .legFF { animation: pupLegB .6s linear infinite; }\n.pup.walk .tail { animation: pupWag .4s ease-in-out infinite alternate; }\n.pup.a-hulk.run .legBF, .pup.a-hulk.run .legFN, .pup.a-hulk.run .legBN, .pup.a-hulk.run .legFF { animation-duration: .42s; }\n\n/* Poses */\n.pup.sit .whole { transform-origin: 34px 74px; transform: translateY(11px) rotate(-18deg); }\n.pup.sit .legBF, .pup.sit .legBN { transform: rotate(-85deg) scaleY(.5); }\n.pup.sit .legFF, .pup.sit .legFN { transform: rotate(18deg) scaleY(1.27); }\n.pup.sit .tail { animation: pupWag .22s ease-in-out infinite alternate; }\n.pup.sit .head { animation: pupTilt 2.4s ease-in-out infinite; }\n.pup.sit.paw .legFN { transform: rotate(-125deg) scaleY(1.1); animation: pupPaw .5s ease-in-out infinite alternate; }\n.pup.sniff .head, .pup.eat .head { animation: pupSniff .5s ease-in-out infinite alternate; }\n.pup.eat .head { animation-duration: .18s; }\n.pup.sniff .tail, .pup.eat .tail { animation: pupWag .5s ease-in-out infinite alternate; }\n.pup.nap .whole { transform: translateY(10px); }\n.pup.nap .leg { transform: rotate(-80deg) scaleY(.55); }\n.pup.nap .legFF, .pup.nap .legFN { transform: rotate(-95deg) scaleY(.6); }\n.pup.nap .head { transform: rotate(14deg) translate(-2px, 6px); }\n.pup .eyeShut { display: none; }\n.pup.nap .eyeOpen, .pup.pet .eyeOpen { display: none; }\n.pup.nap .eyeShut, .pup.pet .eyeShut { display: inline; }\n.pup.nap .breathe { animation: pupBreathe 1.8s ease-in-out infinite; transform-origin: 55px 56px; }\n.pup.bow .whole, .pup.dig .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.bow .legFF, .pup.bow .legFN { transform: rotate(-11deg) scaleY(.62); }\n.pup.bow .tail, .pup.dig .tail { animation: pupWag .15s ease-in-out infinite alternate; }\n.pup.dig .legFF { animation: pupDig .18s linear infinite; }\n.pup.dig .legFN { animation: pupDig .18s linear infinite reverse; }\n.pup.sad .head { transform: rotate(16deg) translateY(4px); }\n.pup.sad .earB, .pup.sad .earF { transform: rotate(38deg); }\n.pup.sad .tail { transform: rotate(40deg); }\n.pup.tug .whole { transform-origin: 34px 76px; transform: rotate(-9deg); }\n.pup.tug .legFF, .pup.tug .legFN { transform: rotate(-24deg); }\n.pup.tug .head { animation: pupShake .14s linear infinite alternate; }\n.pup.tug .tail { animation: pupWag .12s ease-in-out infinite alternate; }\n.pup.dangle .whole { transform-origin: 60px 30px; animation: pupDangle .35s ease-in-out infinite alternate; }\n.pup.dangle .leg { animation: pupWiggle .18s ease-in-out infinite alternate; }\n.pup.dangle .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n.pup.belly .spinner { transform-origin: 62px 46px; transform: translateY(12px) rotate(180deg); }\n.pup.belly .leg { animation: pupWiggle .25s ease-in-out infinite alternate; }\n.pup.belly .eyeOpen { display: none; }\n.pup.belly .eyeShut { display: inline; }\n.pup.pet .tail { animation: pupWag .12s ease-in-out infinite alternate !important; }\n.pup.pet .head { animation: pupNuzzle .7s ease-in-out infinite alternate !important; }\n.pup.look .head { transform: rotate(-16deg); }\n.pup.look .tail { animation: pupWag .18s ease-in-out infinite alternate; }\n.pup.spin .spinner { animation: pupSpin .7s cubic-bezier(.4, 0, .2, 1) 1; }\n.pup.flipT .spinner { animation: pupSpin .9s cubic-bezier(.4, 0, .2, 1) 1 reverse; }\n.pup.roll .spinner { animation: pupRoll 1s ease-in-out 1; transform-origin: 60px 58px; }\n.pup.stretch .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.stretch .head { animation: pupYawn 1.4s ease-in-out 1; }\n.pup.vibe .head { animation: pupVibe .42s ease-in-out infinite alternate !important; }\n.pup.vibe .tail { animation: pupWag .24s ease-in-out infinite alternate !important; }\n.pup.typing .tail { animation: pupWag .14s ease-in-out infinite alternate !important; }\n.pup.photo *, .pup.photo { animation: none !important; }\n\n/* Bubbles, hearts, notes, zzz */\n.pup .bubble {\n  position: absolute; left: 44px; bottom: 58px; max-width: 240px; padding: 3px 9px; border-radius: 11px; background: #fff;\n  box-shadow: inset 0 0 0 2px #1f1f1f, 0 2px 6px rgba(15, 23, 42, .12);\n  font: 700 12px/17px \"Segoe UI\", system-ui, sans-serif; color: #1f1f1f;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; pointer-events: none; transform-origin: 0 100%;\n}\n.pup.flipped .bubble { left: auto; right: 44px; transform-origin: 100% 100%; }\n.pup .bubble.show { animation: pupBark var(--bt, 1.6s) ease-out 1 forwards; }\n.pup .hearts { position: absolute; left: 54px; top: -10px; pointer-events: none; }\n.pup.flipped .hearts, .pup.flipped .zz { left: auto; right: 54px; }\n.pup .hearts i { position: absolute; font-style: normal; color: #e11d48; font-size: 13px; animation: pupHeart 1s ease-out 1 forwards; }\n.pup .hearts i.note { color: #2563eb; font-weight: 700; }\n.pup .zz { position: absolute; left: 54px; top: -8px; font: 700 13px/1 \"Segoe UI\", system-ui, sans-serif; color: #64748b; opacity: 0; }\n.pup.nap .zz { animation: pupZz 2.4s ease-out infinite; }\n.pup .cloud { position: absolute; left: 40px; top: -30px; font-size: 22px; line-height: 1; opacity: 0; filter: grayscale(1); }\n.pup .cloud::after { content: '\\2602'; position: absolute; left: 4px; top: 14px; font-size: 11px; color: #60a5fa; }\n.pup.sad .cloud { opacity: .85; animation: pupFloat 1.6s ease-in-out infinite alternate; }\n.pupShadow { position: absolute; bottom: 2px; height: 5px; border-radius: 50%; background: rgba(15, 23, 42, .14); }\n\n/* Ball, treats, kennel */\n.pupToy {\n  position: fixed; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; z-index: 2147483642;\n  pointer-events: auto; cursor: grab; touch-action: none;\n  background: radial-gradient(circle at 35% 35%, #fde047, #eab308 70%);\n  box-shadow: inset 0 0 0 2.5px #1f1f1f; will-change: transform;\n}\n.pupToy:active { cursor: grabbing; }\n.pupToy::after { content: ''; position: absolute; inset: 3px 7px; border-left: 2px solid #1f1f1f; border-right: 2px solid #1f1f1f; border-radius: 50%; opacity: .5; }\n.pupToy.carried { display: none; }\n.pupItem { position: fixed; left: 0; top: 0; font-size: 18px; line-height: 1; will-change: transform; pointer-events: none; transition: opacity .4s; }\n.pupItem.fade { opacity: 0; }\n.pupKennel { position: fixed; right: 10px; bottom: 2px; width: 74px; height: 64px; z-index: 2147483640; pointer-events: none; }\n\n/* Effects, Hero & Villain VFX */\n.pupConf { position: absolute; width: 7px; height: 11px; border-radius: 2px; font-style: normal; animation: pupConf 1.8s cubic-bezier(.2, .6, .4, 1) forwards; }\n.pupSpark { position: absolute; width: 5px; height: 5px; border-radius: 50%; font-style: normal; animation: pupSpark 1.2s ease-out forwards; }\n.pupStar { position: absolute; color: #fbbf24; font-size: 10px; font-style: normal; animation: pupTwinkle 2.2s ease-in-out infinite; opacity: .7; }\n.pupFly { position: absolute; font-size: 18px; line-height: 1; will-change: transform; }\n.pupFly.bf { animation: pupFlap .25s ease-in-out infinite alternate; }\n.pupCat { font-size: 24px; }\n.pupGecko {\n  position: fixed; z-index: 2147483642; border: 0; background: none; padding: 2px;\n  font-size: 20px; line-height: 1; cursor: pointer; transform: rotate(-90deg);\n  animation: pupGecko 3s ease-in-out infinite; transition: top .7s ease-in, opacity .7s; pointer-events: auto;\n}\n.pupGecko.away { top: -40px !important; opacity: 0; }\n.pupLaser {\n  position: fixed; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;\n  background: #ef4444; box-shadow: 0 0 8px 3px rgba(239, 68, 68, .6);\n  z-index: 2147483643; pointer-events: none; display: none;\n}\n\n.heroRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.2);\n  animation: heroRing .65s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroArmorPiece {\n  position: absolute; pointer-events: none; border-radius: 6px; border: 2px solid #1f1f1f;\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .85);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .15s;\n}\n.heroBeam {\n  position: absolute; height: 14px; border-radius: 99px; pointer-events: none;\n  background: linear-gradient(90deg, #e0f2fe, #38bdf8 40%, #facc15 100%);\n  box-shadow: 0 0 18px 6px rgba(56, 189, 248, .85);\n  transform-origin: 0 50%;\n  animation: heroBeam .52s ease-out forwards;\n}\n.heroDebris {\n  position: absolute; border-radius: 3px; border: 1.5px solid #1f1f1f; pointer-events: none;\n  animation: pupConf .95s cubic-bezier(.15, .7, .35, 1) forwards;\n}\n.heroTrail {\n  position: absolute; width: 7px; height: 7px; border-radius: 50%; pointer-events: none;\n  animation: heroTrail .42s ease-out forwards;\n}\n.heroBoltSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 14px #38bdf8);\n  animation: heroBolt .55s ease-out forwards;\n}\n.heroBifrost {\n  position: absolute; top: 0; bottom: 0; width: 130px; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(90deg, rgba(239,68,68,.55), rgba(249,115,22,.6), rgba(250,204,21,.65), rgba(34,197,94,.6), rgba(56,189,248,.75), rgba(168,85,247,.6));\n  box-shadow: 0 0 40px 16px rgba(56, 189, 248, .65);\n  animation: heroBifrost .85s ease-out forwards;\n}\n.heroPortal {\n  position: absolute; width: 104px; height: 104px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px dashed #f97316;\n  box-shadow: inset 0 0 24px #fbbf24, 0 0 28px 8px rgba(249, 115, 22, .85);\n  background: radial-gradient(circle, rgba(251, 191, 36, .32), rgba(15, 23, 42, .65) 68%, transparent 74%);\n  animation: heroPortalSpin 1.35s linear forwards;\n}\n.heroMoon {\n  position: absolute; width: 130px; height: 130px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 35% 35%, #ffffff, #e2e8f0 60%, #94a3b8 100%);\n  box-shadow: 0 0 55px 22px rgba(248, 250, 252, .82);\n  animation: heroMoonFade 1.5s ease-out forwards;\n}\n.heroPlanet {\n  position: absolute; width: 92px; height: 92px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 32% 32%, #38bdf8, #1d4ed8 58%, #1e1b4b 100%);\n  box-shadow: inset -12px -12px 24px rgba(0, 0, 0, .55), 0 0 32px 8px rgba(192, 38, 211, .75);\n  border: 2px solid #e0f2fe; overflow: hidden;\n  transition: transform .6s ease-in, opacity .3s;\n}\n.heroPlanet::after {\n  content: ''; position: absolute; left: 16px; top: 18px; width: 32px; height: 22px;\n  border-radius: 40% 60% 50% 45%; background: #22c55e; opacity: .88;\n  box-shadow: 28px 26px 0 4px #16a34a, -8px 34px 0 -2px #4ade80;\n}\n.heroSlashSvg {\n  position: absolute; pointer-events: none; overflow: visible;\n  transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 10px #facc15);\n  animation: heroSlash .65s ease-out forwards;\n}\n.heroPropSpin {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px rgba(56, 189, 248, .75));\n}\n.heroCrater {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  animation: heroCraterFade 4.4s ease-out forwards;\n}\n.heroTenRing {\n  position: absolute; left: 0; top: 0; width: 28px; height: 13px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity; box-sizing: border-box;\n  border: 3.5px solid #fde047;\n  background: radial-gradient(ellipse at center, rgba(254, 240, 138, 0.12), rgba(249, 115, 22, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(249, 115, 22, .92), inset 0 0 6px rgba(254, 240, 138, .9);\n  transition: border-color .25s, box-shadow .25s;\n}\n.heroTenRing.blue {\n  border-color: #7dd3fc;\n  background: radial-gradient(ellipse at center, rgba(186, 230, 253, 0.14), rgba(56, 189, 248, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .92), inset 0 0 6px rgba(224, 242, 254, .9);\n}\n.heroGoldPillar {\n  position: absolute; bottom: 0; width: 126px; height: 62vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(245, 158, 11, .92), rgba(253, 224, 71, .55) 45%, rgba(249, 115, 22, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroGlEmblem {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #22c55e);\n  animation: heroMoonFade 1.35s ease-out forwards;\n}\n.heroGlConstruct {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 16px #22c55e) drop-shadow(0 0 6px #86efac);\n}\n.heroHexMandala {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #ef4444) drop-shadow(0 0 8px #f43f5e);\n  animation: heroPortalSpin 1.85s linear forwards;\n}\n.heroChaosOrb {\n  position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity;\n  background: radial-gradient(circle at 35% 35%, #fecdd3, #ef4444 55%, #881337 100%);\n  box-shadow: 0 0 16px 5px rgba(239, 68, 68, .92), 0 0 28px 8px rgba(217, 70, 239, .55);\n}\n.heroChaosRune {\n  position: absolute; pointer-events: none; font: 900 22px/1 \"Segoe UI\", sans-serif;\n  color: #fda4af; text-shadow: 0 0 12px #ef4444, 0 0 4px #881337;\n  animation: pupHeart 1.35s ease-out forwards;\n}\n.heroForceDome {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 3.5px solid #7dd3fc;\n  background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, .45), rgba(56, 189, 248, .22) 55%, rgba(14, 165, 233, .42) 100%);\n  box-shadow: 0 0 28px 8px rgba(56, 189, 248, .75), inset 0 0 22px rgba(224, 242, 254, .85);\n  animation: heroDomePulse 1.5s ease-out forwards;\n}\n.heroForceHex {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 12px #38bdf8);\n}\n.heroFlameTrail {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  background: radial-gradient(circle, #ffffff, #fef08a 35%, #f97316 70%, rgba(220, 38, 38, 0));\n  box-shadow: 0 0 14px 4px rgba(249, 115, 22, .85);\n  animation: heroTrail .52s ease-out forwards;\n}\n.heroFirePillar {\n  position: absolute; bottom: 0; width: 130px; height: 64vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(239, 68, 68, .92), rgba(249, 115, 22, .68) 45%, rgba(254, 240, 138, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroElasticFist {\n  position: absolute; left: 0; top: 0; width: 38px; height: 38px; border-radius: 50%;\n  pointer-events: none; will-change: transform;\n  background: radial-gradient(circle at 35% 35%, #93c5fd, #2563eb 65%, #1e3a8a 100%);\n  border: 3px solid #ffffff;\n  box-shadow: 0 0 16px 4px rgba(59, 130, 246, .85);\n}\n.heroLokiClone {\n  position: absolute; left: 0; bottom: 2px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 14px #22c55e) drop-shadow(0 0 6px #facc15) saturate(1.3) hue-rotate(-6deg);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .28s ease-out;\n}\n.heroLokiClone svg { width: 100%; height: 100%; overflow: visible; display: block; opacity: 0.72; }\n.heroFF4Flare {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 24px #38bdf8) drop-shadow(0 0 10px #ffffff);\n  animation: heroMoonFade 1.8s ease-out forwards;\n}\n@keyframes heroDomePulse {\n  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }\n  20% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); }\n  80% { opacity: 0.92; transform: translate(-50%, -50%) scale(1.12); }\n  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.28); }\n}\n.heroGammaPillar {\n  position: absolute; bottom: 0; width: 110px; height: 55vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(34, 197, 94, .88), rgba(134, 239, 172, .45) 45%, rgba(34, 197, 94, 0));\n  filter: blur(2px);\n  animation: heroPillar .55s ease-out forwards;\n}\n.heroScreenTint {\n  position: fixed; inset: 0; z-index: 2147483646; pointer-events: none;\n  animation: pupFlash .55s ease-out forwards;\n}\n.heroComicPop {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  font: 900 34px/1 \"Impact\", \"Arial Black\", \"Segoe UI\", sans-serif;\n  letter-spacing: 2px; color: #bef264;\n  text-shadow: -3px -3px 0 #14532d, 3px -3px 0 #14532d, -3px 3px 0 #14532d, 3px 3px 0 #14532d, 0 6px 18px rgba(34, 197, 94, .95);\n  animation: heroComicPop 1.05s cubic-bezier(.15, 1.3, .3, 1) forwards;\n}\n.heroDust {\n  position: absolute; width: 6px; height: 6px; border-radius: 50%; pointer-events: none;\n  animation: heroDust 1.8s ease-out forwards;\n}\n.pupQuake {\n  animation: pupQuake .48s cubic-bezier(.36, .07, .19, .97) both;\n}\n.heroWebSvg {\n  position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2147483640;\n}\n\n/* Paw button, Assemble badge, Hero Power badge & Menu */\n.pupBackdrop {\n  position: fixed; inset: 0; z-index: 2147483644;\n  background: transparent; pointer-events: auto;\n}\n.pupBackdrop[hidden] { display: none !important; }\n.pupDock {\n  position: fixed; left: 12px; bottom: 12px; z-index: 2147483645;\n  display: flex; align-items: center; gap: 6px; pointer-events: none; flex-wrap: wrap;\n}\n.pupToggle {\n  pointer-events: auto; width: 32px; height: 32px;\n  border-radius: 50%; border: 1px solid #e2e8f0; background: rgba(255, 255, 255, .95);\n  display: grid; place-items: center; cursor: pointer; color: #c2410c;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, .16); padding: 0; box-sizing: border-box;\n}\n.pupToggle:hover { background: #fff7ed; }\n.pupToggle.off { color: #94a3b8; }\n.pupFocusBadge {\n  pointer-events: auto; display: none; align-items: center; gap: 4px;\n  padding: 5px 10px; border-radius: 99px; border: 1px solid #fed7aa;\n  background: rgba(255, 247, 237, .96); color: #9a3412;\n  font: 700 11.5px/1 \"Segoe UI\", system-ui, sans-serif; box-shadow: 0 2px 6px rgba(15, 23, 42, .14);\n  cursor: pointer;\n}\n.pupFocusBadge.show { display: inline-flex; }\n.pupHeroBadge {\n  border-color: #93c5fd; background: linear-gradient(135deg, #eff6ff, #fef3c7); color: #1e3a8a;\n}\n.pupHeroBadge:hover { filter: brightness(0.96); }\n\n.pupToggle:focus-visible, .pupMenu button:focus-visible, .pupPhoto a:focus-visible, .pupPhoto button:focus-visible, .pupGecko:focus-visible {\n  outline: 2px solid #f97316; outline-offset: 2px;\n}\n\n.pupMenu {\n  position: fixed; left: 12px; bottom: 52px; z-index: 2147483646;\n  width: min(352px, calc(100vw - 24px)); max-height: min(630px, calc(100vh - 80px)); overflow: auto;\n  background: #fff; border: 1px solid #e2e8f0; border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(15, 23, 42, .24); pointer-events: auto;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; text-align: left; box-sizing: border-box;\n}\n.pupMenu *, .pupMenu *::before, .pupMenu *::after { box-sizing: border-box; }\n.pupMenu[hidden] { display: none !important; }\n.pupMenu .ph { display: flex; align-items: center; gap: 6px; padding: 10px 12px 8px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ph input { flex: 1; min-width: 0; border: 1px solid #e2e8f0; border-radius: 8px; padding: 5px 8px; font: 700 13px/1.2 inherit; color: #0f172a; background: #fff; }\n.pupMenu .ph .visBtn { flex-shrink: 0; white-space: nowrap; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 99px; padding: 4px 10px; font: 700 11.5px/1.3 inherit; cursor: pointer; color: #334155; margin: 0; }\n.pupMenu .ph .visBtn:hover { background: #fff7ed; border-color: #fdba74; color: #9a3412; }\n.pupMenu .ph .visBtn.is-hidden { background: linear-gradient(135deg, #f97316, #ea580c); border-color: #ea580c; color: #fff; }\n.pupMenu .ph .visBtn.is-hidden:hover { filter: brightness(1.06); color: #fff; }\n.pupMenu .ps { padding: 8px 14px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ps:last-child { border-bottom: 0; }\n.pupMenu .pt { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }\n.pupMenu .meter { display: grid; grid-template-columns: 60px 1fr 56px; gap: 6px; align-items: center; margin: 3px 0; font-size: 12px; }\n.pupMenu .bar { height: 7px; border-radius: 99px; background: #f1f5f9; overflow: hidden; }\n.pupMenu .bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #fb923c, #f43f5e); font-style: normal; }\n.pupMenu .btns { display: flex; flex-wrap: wrap; gap: 5px; }\n.pupMenu .btns button { border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 4px 9px; font: 600 11.5px/1.3 inherit; cursor: pointer; color: #0f172a; margin: 0; }\n.pupMenu .btns button:hover { background: #fff7ed; border-color: #fdba74; }\n.pupMenu .btns button.on { background: #ffedd5; border-color: #fb923c; color: #9a3412; }\n.pupMenu .btns button.vil { border-color: #e9d5ff; }\n.pupMenu .btns button.vil.on { background: #f3e8ff; border-color: #a855f7; color: #6b21a8; }\n.pupMenu .btns button.assemble { background: linear-gradient(135deg, #1d4ed8, #dc2626); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.assemble:hover { filter: brightness(1.08); }\n.pupMenu .btns button.ff4 { background: linear-gradient(135deg, #2563eb, #0284c7); color: #fff; border-color: #1e40af; font-weight: 700; }\n.pupMenu .btns button.ff4:hover { filter: brightness(1.08); }\n.pupMenu .btns button.vilassemble { background: linear-gradient(135deg, #581c87, #15803d); color: #fff; border-color: #3b0764; font-weight: 700; }\n.pupMenu .btns button.vilassemble:hover { filter: brightness(1.12); }\n.pupMenu label.row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 5px 0; font-size: 12.5px; color: #0f172a; cursor: pointer; }\n.pupMenu select { border: 1px solid #e2e8f0; border-radius: 8px; padding: 3px 6px; font: 12.5px inherit; max-width: 170px; background: #fff; color: #0f172a; }\n.pupMenu input[type=range] { width: 130px; }\n.pupMenu .small { font-size: 11.5px; color: #64748b; }\n.pupMenu .stepper { display: inline-flex; align-items: center; gap: 6px; }\n.pupMenu .stepper button { width: 24px; height: 24px; border-radius: 50%; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; padding: 0; line-height: 1; color: #0f172a; }\n.pupMenu .stepper button:hover { background: #ffedd5; border-color: #fb923c; }\n.pupMenu kbd { display: inline-block; min-width: 16px; padding: 0 4px; border: 1px solid #cbd5e1; border-bottom-width: 2px; border-radius: 4px; font: 700 11px/16px inherit; text-align: center; background: #f8fafc; color: #0f172a; }\n\n/* Photo booth */\n.pupPhoto {\n  position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2147483647;\n  background: #fff; border-radius: 14px; padding: 18px 20px; text-align: center; pointer-events: auto;\n  box-shadow: 0 16px 40px rgba(15, 23, 42, .32); display: grid; gap: 8px; min-width: 260px;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; box-sizing: border-box;\n}\n.pupPhoto img { width: min(420px, 80vw); height: auto; border-radius: 8px; box-shadow: 0 0 0 1px #e2e8f0; display: block; margin: 0 auto; }\n.pupPhoto .gB { display: flex; gap: 8px; justify-content: center; margin-top: 4px; }\n.pupPhoto .small { font-size: 11.5px; color: #64748b; }\n.pupPhoto a, .pupPhoto button {\n  border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 5px 14px;\n  font: 600 12.5px/1.3 \"Segoe UI\", system-ui, sans-serif; cursor: pointer; color: #0f172a; text-decoration: none;\n}\n.pupPhoto a.pri { background: #f97316; border-color: #f97316; color: #fff; }\n.pupFlash { position: fixed; inset: 0; z-index: 2147483646; background: #fff; pointer-events: none; animation: pupFlash .5s ease-out forwards; }\n\n/* Keyframes */\n@keyframes pupLegA { 0%, 100% { transform: rotate(28deg); } 50% { transform: rotate(-28deg); } }\n@keyframes pupLegB { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(28deg); } }\n@keyframes pupBob { from { transform: translateY(0); } to { transform: translateY(-3px); } }\n@keyframes pupWag { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }\n@keyframes pupEar { from { transform: rotate(0); } to { transform: rotate(-12deg); } }\n@keyframes pupEleFlap { from { transform: rotate(-8deg); } to { transform: rotate(14deg); } }\n@keyframes pupTrunk { from { transform: rotate(-6deg); } to { transform: rotate(12deg); } }\n@keyframes pupTilt { 0%, 40%, 100% { transform: rotate(0); } 55%, 80% { transform: rotate(-12deg); } }\n@keyframes pupSniff { from { transform: rotate(12deg) translateY(3px); } to { transform: rotate(20deg) translateY(6px); } }\n@keyframes pupBreathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.05); } }\n@keyframes pupZz { 0% { opacity: 0; transform: translate(0, 0) scale(.7); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(14px, -22px) scale(1.2); } }\n@keyframes pupHeart { 0% { opacity: 0; transform: translateY(4px) scale(.6); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px) scale(1.15); } }\n@keyframes pupNuzzle { from { transform: rotate(-4deg); } to { transform: rotate(-14deg) translateY(-1px); } }\n@keyframes pupSpin { 0% { transform: rotate(0); } 100% { transform: rotate(-360deg); } }\n@keyframes pupRoll { 0% { transform: rotate(0); } 50% { transform: translateY(6px) rotate(180deg); } 100% { transform: rotate(360deg); } }\n@keyframes pupBark { 0% { opacity: 0; transform: translateY(6px) scale(.7); } 10% { opacity: 1; transform: translateY(0) scale(1.04); } 85% { opacity: 1; } 100% { opacity: 0; transform: translateY(-6px); } }\n@keyframes pupPaw { from { transform: rotate(-125deg) scaleY(1.1); } to { transform: rotate(-140deg) scaleY(1.1); } }\n@keyframes pupDig { 0%, 100% { transform: rotate(-30deg) scaleY(.7); } 50% { transform: rotate(25deg) scaleY(.7); } }\n@keyframes pupShake { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }\n@keyframes pupWiggle { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }\n@keyframes pupDangle { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }\n@keyframes pupVibe { from { transform: rotate(-8deg) translateY(0); } to { transform: rotate(8deg) translateY(-2px); } }\n@keyframes pupYawn { 0%, 100% { transform: rotate(0); } 40%, 70% { transform: rotate(-22deg); } }\n@keyframes pupFloat { from { transform: translateY(0); } to { transform: translateY(-4px); } }\n@keyframes pupHover { from { transform: translateY(0); } to { transform: translateY(-5px); } }\n@keyframes pupFlame { from { transform: scaleY(0.85) scaleX(0.92); opacity: 0.85; } to { transform: scaleY(1.38) scaleX(1.12); opacity: 1; } }\n@keyframes pupPulse { from { opacity: 0.72; } to { opacity: 1; } }\n@keyframes pupGammaShake { from { transform: translate(-3px, 1px) rotate(-3deg); } to { transform: translate(3px, -1px) rotate(3deg); } }\n@keyframes pupCape { from { transform: rotate(-7deg); } to { transform: rotate(10deg); } }\n@keyframes heroRing { 0% { opacity: .95; transform: translate(-50%, -50%) scale(.15); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(2.5); } }\n@keyframes heroBeam { 0% { opacity: 1; transform: scaleX(0.05) scaleY(1.4); } 30% { opacity: 1; transform: scaleX(1) scaleY(1); } 100% { opacity: 0; transform: scaleX(1) scaleY(0.2); } }\n@keyframes heroTrail { 0% { opacity: .92; transform: scale(1); } 100% { opacity: 0; transform: scale(0.1) translateY(14px); } }\n@keyframes heroBolt { 0% { opacity: 1; } 30% { opacity: 0.25; } 55% { opacity: 1; } 100% { opacity: 0; } }\n@keyframes heroBifrost { 0% { opacity: 0; transform: translateX(-50%) scaleX(0.2); } 18% { opacity: .95; transform: translateX(-50%) scaleX(1.15); } 75% { opacity: .8; transform: translateX(-50%) scaleX(1); } 100% { opacity: 0; transform: translateX(-50%) scaleX(0.1); } }\n@keyframes heroPortalSpin { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(0deg); } 18% { opacity: 1; transform: translate(-50%, -50%) scale(1.05) rotate(120deg); } 82% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(480deg); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(600deg); } }\n@keyframes heroMoonFade { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); } 25% { opacity: .95; transform: translate(-50%, -50%) scale(1.05); } 75% { opacity: .9; transform: translate(-50%, -50%) scale(1); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.15); } }\n@keyframes heroSlash { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); } 22% { opacity: 1; transform: translate(-50%, -50%) scale(1.12); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.25); } }\n@keyframes heroDust { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.2); } }\n@keyframes pupConf { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); } }\n@keyframes pupSpark { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }\n@keyframes pupTwinkle { 0%, 100% { opacity: .2; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.15); } }\n@keyframes pupFlap { from { filter: none; } to { filter: brightness(1.15); } }\n@keyframes pupGecko { 0%, 70%, 100% { margin-top: 0; } 80% { margin-top: -6px; } 90% { margin-top: -2px; } }\n@keyframes pupFlash { from { opacity: .85; } to { opacity: 0; } }\n@keyframes pupQuake {\n  0%, 100% { transform: translate(0, 0); }\n  10% { transform: translate(-10px, 7px); }\n  22% { transform: translate(11px, -8px); }\n  34% { transform: translate(-9px, 6px); }\n  46% { transform: translate(8px, -6px); }\n  60% { transform: translate(-6px, 4px); }\n  74% { transform: translate(5px, -3px); }\n  88% { transform: translate(-2px, 2px); }\n}\n@keyframes heroCraterFade {\n  0% { opacity: 0; transform: translateX(-50%) scaleX(0.35); }\n  8% { opacity: 1; transform: translateX(-50%) scaleX(1.04); }\n  75% { opacity: 0.95; transform: translateX(-50%) scaleX(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleX(1); }\n}\n@keyframes heroPillar {\n  0% { opacity: 0.95; transform: translateX(-50%) scaleY(0.15) scaleX(0.6); transform-origin: 50% 100%; }\n  30% { opacity: 0.9; transform: translateX(-50%) scaleY(1.1) scaleX(1.15); transform-origin: 50% 100%; }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(1.25) scaleX(1.5); transform-origin: 50% 100%; }\n}\n@keyframes heroComicPop {\n  0% { opacity: 0; transform: translate(-50%, -20%) scale(0.25) rotate(-14deg); }\n  20% { opacity: 1; transform: translate(-50%, -65%) scale(1.28) rotate(-5deg); }\n  65% { opacity: 1; transform: translate(-50%, -85%) scale(1.05) rotate(-3deg); }\n  100% { opacity: 0; transform: translate(-50%, -115%) scale(0.95) rotate(0deg); }\n}\n\n\n/* Darkseid full-body stone palette & heavy build */\n.pup.a-darkseid { --fur: #64748b !important; --fur2: #334155 !important; --ear: #475569 !important; --belly: #94a3b8 !important; --accent: #cbd5e1 !important; }\n.pup.a-darkseid .body { transform: scale(1.18, 1.24); }\n.pup.a-darkseid .leg { transform: scaleX(1.22); }\n.pup.a-darkseid.chubby .body { transform: scale(1.22, 1.26); }\n.pup.a-darkseid.run .legBF, .pup.a-darkseid.run .legFN, .pup.a-darkseid.run .legBN, .pup.a-darkseid.run .legFF { animation-duration: .42s; }\n.pup.a-darkseid .acc-darkseid { display: inline; }\n.pup.a-darkseid .eyeIris, .pup.a-darkseid .eyeOpen, .pup.a-darkseid .eyeShut { display: none !important; }\n.pup.a-darkseid.power-glow { --glow: #ef4444; }\n\n/* Iron Man Mk 85 wings & Thor Storm aura */\n.pup .im-wings { display: none; }\n.pup.im-overdrive .im-wings { display: inline; filter: drop-shadow(0 0 8px #38bdf8); }\n.pup .thor-storm-aura { display: none; }\n.pup.a-thor.power-glow .thor-storm-aura { display: inline; filter: drop-shadow(0 0 10px #38bdf8); }\n\n/* Darkseid Boom Tube & Omega Beams */\n.heroBoomTube {\n  position: absolute; width: 132px; height: 132px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px solid #f97316;\n  box-shadow: inset 0 0 32px #ef4444, 0 0 38px 12px rgba(239, 68, 68, .85);\n  background: radial-gradient(circle, #fef08a 10%, #ef4444 45%, #450a0a 78%, transparent 100%);\n  animation: heroPortalSpin 1.35s linear forwards;\n}\n.heroOmegaSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 12px #ef4444) drop-shadow(0 0 5px #fca5a5);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #pupLayer *, #pupFx *, .pupGecko { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }\n}\n@media print {\n  :host { display: none !important; }\n}\n";
  shadow.appendChild(styleTag);

  // Base containers
  var fx = el('div', { id: 'pupFx', 'aria-hidden': 'true' });
  var layer = el('div', { id: 'pupLayer', 'aria-hidden': 'true' });
  var webSvg = sv('svg', { 'class': 'heroWebSvg', 'aria-hidden': 'true' });

  var kennelNameEl = sv('text', {
    x: '37', y: '37', 'text-anchor': 'middle', 'font-size': '6', 'font-weight': '700',
    'font-family': 'Segoe UI, sans-serif', fill: '#7c2d12', id: 'pupKennelName', text: 'PUPPY'
  });
  var kennel = sv('svg', { 'class': 'pupKennel off', id: 'pupKennel', viewBox: '0 0 74 64', 'aria-hidden': 'true' }, [
    sv('path', { d: 'M6 30 L37 6 L68 30 Z', fill: '#b45309', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
    sv('rect', { x: '12', y: '28', width: '50', height: '34', fill: '#f59e0b', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
    sv('path', { d: 'M28 62 v-14 a9 9 0 0 1 18 0 v14 z', fill: '#3f2a12' }),
    sv('rect', { x: '25', y: '31', width: '24', height: '7', rx: '2', fill: '#fff7ed', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
    kennelNameEl
  ]);

  var toy = el('div', { cls: 'pupToy off', id: 'pupToy', title: 'Drag and throw me', 'aria-hidden': 'true' });
  var laserEl = el('div', { cls: 'pupLaser', id: 'pupLaser' });

  var pawSvg = sv('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, [
    sv('ellipse', { cx: '12', cy: '16', rx: '5', ry: '4' }),
    sv('circle', { cx: '5.5', cy: '10', r: '2.2' }),
    sv('circle', { cx: '9.5', cy: '6.5', r: '2.2' }),
    sv('circle', { cx: '14.5', cy: '6.5', r: '2.2' }),
    sv('circle', { cx: '18.5', cy: '10', r: '2.2' })
  ]);
  var btn = el('button', {
    type: 'button', cls: 'pupToggle', id: 'pupToggle', title: 'Click: menu · Double-click: hide/show all',
    'aria-label': 'Companion menu', 'aria-expanded': 'false', 'aria-controls': 'pupMenu'
  }, [pawSvg]);

  var heroBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge pupHeroBadge', id: 'pupHeroBadge',
    title: 'Trigger selected character power (or press F)', 'aria-label': 'Trigger character power'
  });
  var focusBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge', id: 'pupFocusBadge',
    title: 'Focus timer (click to open menu)', 'aria-label': 'Focus timer'
  });

  var backdrop = el('div', { cls: 'pupBackdrop', id: 'pupBackdrop', hidden: true, 'aria-hidden': 'true' });
  var dock = el('div', { cls: 'pupDock' }, [btn, heroBadge, focusBadge]);
  var menu = el('div', { cls: 'pupMenu', id: 'pupMenu', role: 'dialog', 'aria-label': 'Companion menu', hidden: true });

  shadow.appendChild(webSvg);
  shadow.appendChild(fx);
  shadow.appendChild(layer);
  shadow.appendChild(kennel);
  shadow.appendChild(toy);
  shadow.appendChild(laserEl);
  shadow.appendChild(backdrop);
  shadow.appendChild(dock);
  shadow.appendChild(menu);

  function setMenuOpen(open) {
    menu.hidden = !open;
    backdrop.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) renderMenu();
  }

  // ---------- Registries: Species, Breeds, 10 Avengers Heroes, 4 Iconic Villains ----------
  var SPECIES_LIST = [
    ['dog', '🐶 Dog'],
    ['cat', '🐱 Cat'],
    ['monkey', '🐒 Monkey'],
    ['elephant', '🐘 Elephant']
  ];
  var SPECIES_BREEDS = {
    dog: [
      ['corgi', 'Corgi'],
      ['shiba', 'Shiba Inu'],
      ['golden', 'Golden Retriever'],
      ['husky', 'Siberian Husky'],
      ['poodle', 'Toy Poodle'],
      ['dachshund', 'Dachshund'],
      ['pug', 'Pug'],
      ['dalmatian', 'Dalmatian']
    ],
    cat: [
      ['bsh', 'British Shorthair'],
      ['munchkin', 'Munchkin'],
      ['siamese', 'Siamese'],
      ['scottish', 'Scottish Fold'],
      ['mainecoon', 'Maine Coon'],
      ['persian', 'Persian'],
      ['sphynx', 'Sphynx'],
      ['tabby', 'Orange Tabby'],
      ['calico', 'Calico']
    ],
    monkey: [['capuchin', 'Capuchin'], ['macaque', 'Macaque'], ['goldenm', 'Golden Monkey'], ['chimp', 'Chimp']],
    elephant: [['grey', 'Baby Grey'], ['blueberry', 'Blueberry'], ['dumbo', 'Pink Dumbo'], ['goldene', 'Golden']]
  };
  var LEGACY_BREED_MAP = { black: 'pug', blue: 'bsh', white: 'persian', tuxedo: 'bsh' };
  function normalizeBreed(sp, br) {
    var list = SPECIES_BREEDS[sp] || SPECIES_BREEDS.dog;
    var mapped = LEGACY_BREED_MAP[br] || br;
    for (var i = 0; i < list.length; i++) if (list[i][0] === mapped) return mapped;
    return list[0][0];
  }
  var SPECIES_META = {
    dog: { label: 'Puppy', hero: 'Pup', emoji: '🐶', calls: ['Woof!', 'Let’s play!', 'Arf arf!'], happyCalls: ['Yip!', 'Woof!', '♥'], snd: 'bark' },
    cat: { label: 'Kitty', hero: 'Cat', emoji: '🐱', calls: ['Meow!', 'Purr~', 'Mrrp!'], happyCalls: ['Purr ♥', 'Mew!', '♥'], snd: 'meow' },
    monkey: { label: 'Monkey', hero: 'Monkey', emoji: '🐒', calls: ['Ooh ooh!', 'Aah aah! 🍌', 'Eeek!'], happyCalls: ['Ooh! 🍌', 'Heehee!', '♥'], snd: 'squeak' },
    elephant: { label: 'Ellie', hero: 'Elephant', emoji: '🐘', calls: ['Pffrrt! 🐘', 'Toot toot!', 'Bwaaah!'], happyCalls: ['Toot! ♥', 'Pffrt!', '♥'], snd: 'trumpet' }
  };

  var HERO_KEYS = ['ironman', 'hulk', 'thor', 'cap', 'spidey', 'antman', 'moonknight', 'wolverine', 'strange', 'panther', 'greenlantern', 'shangchi', 'scarletwitch', 'mrfantastic', 'invisiblewoman', 'humantorch', 'thing'];
  var FF4_KEYS = ['mrfantastic', 'invisiblewoman', 'humantorch', 'thing'];
  var VILLAIN_KEYS = ['doom', 'ultron', 'thanos', 'galactus', 'loki', 'darkseid'];

  var SUPER_OUTFITS = {
    // Heroes
    ironman:    { name: 'Iron Man Mk 85',  short: '🔴 Iron Man',   btn: '⚡ Mk 85 Overdrive', scale: 1,    fly: true,  villain: false },
    hulk:       { name: 'Hulk',            short: '💚 Hulk',       btn: '💥 Smash',     scale: 1.65, fly: false, villain: false },
    thor:       { name: 'Thor',            short: '⚡ Thor',       btn: '⚡ Stormbreaker', scale: 1,    fly: true,  villain: false },
    cap:        { name: 'Capt. America',   short: '🛡️ Cap',        btn: '🛡️ Shield',    scale: 1,    fly: false, villain: false },
    spidey:     { name: 'Spider-Man',      short: '🕸️ Spidey',     btn: '🕸️ Swing',     scale: 1,    fly: false, villain: false },
    antman:     { name: 'Ant-Man',         short: '🐜 Ant-Man',    btn: '🐜 Pym Shift', scale: 1,    fly: false, villain: false },
    moonknight: { name: 'Moon Knight',     short: '🌙 Moon Knt',   btn: '🌙 Crescent',  scale: 1,    fly: false, villain: false },
    wolverine:  { name: 'Wolverine',       short: '⚔️ Wolverine',  btn: '⚔️ Snikt!',    scale: 1,    fly: false, villain: false },
    strange:    { name: 'Doctor Strange',  short: '🔮 Dr Strange', btn: '🌀 Portal',    scale: 1,    fly: true,  villain: false },
    panther:    { name: 'Black Panther',   short: '🐆 Panther',    btn: '💜 Kinetic',   scale: 1,    fly: false, villain: false },
    greenlantern:{ name: 'Green Lantern',  short: '💚 G. Lantern', btn: '💚 Construct', scale: 1,    fly: true,  villain: false },
    shangchi:   { name: 'Shang-Chi',       short: '🟠 Shang-Chi',  btn: '🟠 10 Rings',  scale: 1,    fly: false, villain: false },
    scarletwitch:{ name: 'Scarlet Witch',  short: '🔮 Scarlet W.', btn: '🔴 Chaos Magic',scale: 1,    fly: true,  villain: false },
    mrfantastic:{ name: 'Mr. Fantastic',   short: '4️⃣ Mr. Fant.',  btn: '🌀 Elastic',    scale: 1,    fly: false, villain: false },
    invisiblewoman:{ name: 'Invisible Woman',short: '💠 Invis. Woman',btn: '🛡️ Force Field',scale: 1,   fly: false, villain: false },
    humantorch: { name: 'Human Torch',     short: '🔥 Human Torch',btn: '☀️ Supernova',  scale: 1,    fly: true,  villain: false },
    thing:      { name: 'The Thing',       short: '🪨 The Thing',  btn: '💥 Clobberin\'',scale: 1.58, fly: false, villain: false },
    // Villains
    doom:       { name: 'Doctor Doom',     short: '🟢 Dr Doom',    btn: '⚡ Latveria',  scale: 1.08, fly: true,  villain: true },
    ultron:     { name: 'Ultron',          short: '🤖 Ultron',     btn: '🔴 Drones',    scale: 1.08, fly: true,  villain: true },
    thanos:     { name: 'Thanos',          short: '🟣 Thanos',     btn: '🫰 THE SNAP',  scale: 1.55, fly: false, villain: true },
    galactus:   { name: 'Galactus',        short: '🌌 Galactus',   btn: '🪐 Devour',    scale: 2.05, fly: true,  villain: true },
    loki:       { name: 'Loki',            short: '🐍 Loki',       btn: '✨ Illusions', scale: 1.02, fly: false, villain: true },
    darkseid:   { name: 'Darkseid',        short: '🔴 Darkseid',   btn: '🔴 Omega Beams', scale: 1.62, fly: false, villain: true }
  };

  function spMetaOf(sp) { return SPECIES_META[sp] || SPECIES_META.dog; }
  function isSuper(o) { return !!(o && SUPER_OUTFITS[o]); }

  // ---------- Unified Multi-Animal + 10 Heroes + 4 Villains SVG Builder ----------
  function buildAnimalSvg() {
    return sv('svg', { viewBox: '0 0 128 80' }, [
      sv('g', { 'class': 'spinner' }, [
        sv('g', { 'class': 'whole' }, [
          sv('g', { 'class': 'breathe' }, [

            // === BACK FAR LEG ===
            sv('g', { 'class': 'leg legBF' }, [
              sv('path', { 'class': 'ol sp-el sp-monkey-el', d: 'M30 54 q-2 14 0 22 h9 q1-10 1-20 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-std', d: 'M30 54 q-2 14 0 22 h9 q1-10 1-20 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-short', d: 'M29 62 q-1 8 0 14 h9 q1-6 1-14 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-plush', d: 'M29 55 q-2 13 0 21 h11 q1-10 1-21 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-slim', d: 'M31 54 q-1 13 0 22 h7 q1-10 1-21 z', fill: 'var(--fur2)' }),
              sv('g', { 'class': 'an-el an-leg-siamese' }, [
                sv('path', { 'class': 'ol', d: 'M31 54 q-1 13 0 22 h7 q1-10 1-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M30.8 64 h7.4 l-.2 12 h-7.2 z', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-leg-poodle' }, [
                sv('path', { 'class': 'ol', d: 'M31 54 q-1 13 0 22 h7 q1-10 1-21 z', fill: 'var(--fur2)' }),
                sv('circle', { 'class': 'ol', cx: '34.5', cy: '72', r: '5.2', fill: 'var(--fur2)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-pug' }, [
                sv('path', { 'class': 'ol', d: 'M31 56 q-1 12 0 20 h9 q1-9 1-19 z', fill: 'var(--fur2)' }),
                sv('rect', { x: '31', y: '71', width: '9', height: '5', rx: '2', fill: '#262626' })
              ]),
              sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M27 52 q-2 14 -1 24 h13 q1-12 0-24 z', fill: 'var(--fur2)' }),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 65 h10', stroke: '#facc15', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M32.8 76 L34.5 85 L36.2 76 Z', fill: '#fef08a' })
              ]),
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#16a34a', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#4ade80' })
              ]),
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M30 63 h10 l-1 13 h-9 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-mrfantastic acc-invisiblewoman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 63 h10', stroke: '#ffffff', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 93 L38 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 64 h10', stroke: '#ef4444', 'stroke-width': '2' })
              ])
            ]),

            // === FRONT FAR LEG ===
            sv('g', { 'class': 'leg legFF' }, [
              sv('path', { 'class': 'ol sp-el sp-monkey-el', d: 'M68 54 q-1 13 0 22 h9 q1-10 0-21 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-std', d: 'M68 54 q-1 13 0 22 h9 q1-10 0-21 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-short', d: 'M68 62 q-1 8 0 14 h9 q1-6 0-14 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-plush', d: 'M67 55 q-1 13 0 21 h11 q1-10 0-21 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol an-el an-leg-slim', d: 'M69 54 q-1 13 0 22 h7 q1-10 0-21 z', fill: 'var(--fur2)' }),
              sv('g', { 'class': 'an-el an-leg-siamese' }, [
                sv('path', { 'class': 'ol', d: 'M69 54 q-1 13 0 22 h7 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M68.8 64 h7.4 l-.2 12 h-7.2 z', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-leg-poodle' }, [
                sv('path', { 'class': 'ol', d: 'M69 54 q-1 13 0 22 h7 q1-10 0-21 z', fill: 'var(--fur2)' }),
                sv('circle', { 'class': 'ol', cx: '72.5', cy: '72', r: '5.2', fill: 'var(--fur2)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-pug' }, [
                sv('path', { 'class': 'ol', d: 'M68 56 q-1 12 0 20 h9 q1-9 0-19 z', fill: 'var(--fur2)' }),
                sv('rect', { x: '68', y: '71', width: '9', height: '5', rx: '2', fill: '#262626' })
              ]),
              sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M65 52 q-1 14 0 24 h13 q1-12 0-24 z', fill: 'var(--fur2)' }),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 65 h10', stroke: '#facc15', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M70.8 76 L72.5 85 L74.2 76 Z', fill: '#fef08a' })
              ]),
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#16a34a', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#4ade80' })
              ]),
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M68 60 h10 l-1 16 h-9 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('g', { 'class': 'shang-rings-mounted' }, [
                  sv('path', { d: 'M67 61 h11 M67 64 h11 M67 67 h11 M67 70 h11 M67 73 h11', stroke: '#f59e0b', 'stroke-width': '2.3', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M69 61 h7 M69 64 h7 M69 67 h7 M69 70 h7 M69 73 h7', stroke: '#fef08a', 'stroke-width': '1', 'stroke-linecap': 'round' })
                ])
              ]),
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '73', cy: '74', r: '4.5', fill: 'rgba(239,68,68,0.55)', stroke: '#fda4af', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'acc acc-mrfantastic acc-invisiblewoman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 63 h10', stroke: '#ffffff', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 93 L76 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 64 h10', stroke: '#ef4444', 'stroke-width': '2' })
              ])
            ]),

            // === TAIL (Breed-specific!) ===
            sv('g', { 'class': 'tail' }, [
              sv('g', { 'class': 'low-shift' }, [
                // --- DOG TAILS ---
                sv('g', { 'class': 'an-el an-dtail-nub' }, [
                  sv('ellipse', { 'class': 'ol', cx: '18', cy: '41', rx: '6.5', ry: '5.5', fill: 'var(--fur)' }),
                  sv('ellipse', { cx: '16', cy: '40', rx: '3', ry: '2.5', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dtail-curl' }, [
                  sv('path', { 'class': 'ol', d: 'M25 39 C14 38, 8 24, 17 18 C25 14, 32 22, 26 29 C23 32, 18 30, 19 26', fill: 'var(--fur)' }),
                  sv('path', { d: 'M17 21 q5-2 7 3', fill: 'none', stroke: 'var(--belly)', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-dtail-plume' }, [
                  sv('path', { 'class': 'ol', d: 'M24 41 C12 37, 4 22, 8 15 C14 16, 18 22, 20 26 C24 30, 27 35, 25 42 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M11 22 q3 6 9 11 M13 27 q3 4 7 7', fill: 'none', stroke: 'var(--belly)', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-dtail-bushy' }, [
                  sv('path', { 'class': 'ol', d: 'M25 41 C11 40, 2 22, 13 11 C21 8, 28 16, 23 26 C21 31, 23 36, 26 40 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M12 16 q5-3 9 2 q-4 5-9-2 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dtail-pom' }, [
                  sv('path', { d: 'M24 41 L14 32', stroke: '#1f1f1f', 'stroke-width': '5.5', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M24 41 L14 32', stroke: 'var(--fur)', 'stroke-width': '2.8', 'stroke-linecap': 'round' }),
                  sv('circle', { 'class': 'ol', cx: '12', cy: '29', r: '7.5', fill: 'var(--fur)' }),
                  sv('circle', { cx: '10', cy: '27', r: '2.5', fill: 'var(--belly)', opacity: '0.6' })
                ]),
                sv('g', { 'class': 'an-el an-dtail-slim' }, [
                  sv('path', { 'class': 'ol', d: 'M20 42 C10 38, 4 26, 6 20 C11 24, 17 31, 24 38 Z', fill: 'var(--fur)' }),
                  sv('circle', { 'class': 'spots', cx: '13', cy: '31', r: '2.1', fill: '#1f1f1f' })
                ]),
                // --- CAT TAILS ---
                sv('g', { 'class': 'an-el an-ctail-std' }, [
                  sv('path', { 'class': 'ol', d: 'M24 45 C10 44, 2 26, 12 14 C18 8, 26 14, 20 20 C16 24, 14 34, 24 39 Z', fill: 'var(--fur)' }),
                  sv('path', { 'class': 'tabby-stripes', d: 'M9 28 l5 2 M12 18 l5 2', stroke: 'var(--fur2)', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
                  sv('circle', { 'class': 'calico-patches', cx: '12', cy: '20', r: '4', fill: '#ea580c' }),
                  sv('circle', { 'class': 'calico-patches', cx: '13', cy: '33', r: '3.5', fill: '#262626' })
                ]),
                sv('g', { 'class': 'an-el an-ctail-thick' }, [
                  sv('path', { 'class': 'ol', d: 'M23 46 C8 46, 2 32, 7 21 C11 14, 21 17, 19 26 C17 32, 16 37, 25 39 Z', fill: 'var(--fur)' })
                ]),
                sv('g', { 'class': 'an-el an-ctail-perky' }, [
                  sv('path', { 'class': 'ol', d: 'M23 42 C13 38, 10 20, 16 11 C21 8, 26 13, 22 22 C20 28, 21 34, 25 39 Z', fill: 'var(--fur)' }),
                  sv('circle', { cx: '18', cy: '14', r: '2.5', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-ctail-slim' }, [
                  sv('path', { d: 'M24 43 C9 44, 3 27, 11 15 C16 8, 24 12, 20 19', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '7.4', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M24 43 C9 44, 3 27, 11 15 C16 8, 24 12, 20 19', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '3.8', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-ctail-plume' }, [
                  sv('path', { 'class': 'ol', d: 'M25 44 C6 45, -2 24, 9 10 C18 2, 31 11, 25 24 C23 29, 21 35, 26 39 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M10 24 q4-6 10-4 M12 31 q4-4 8-2', fill: 'none', stroke: 'var(--belly)', 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0.7' })
                ]),
                sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                  sv('path', { d: 'M24 46 C8 48, 2 30, 10 17 C16 8, 26 15, 20 23 C17 27, 11 23, 15 19', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '8.2', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M24 46 C8 48, 2 30, 10 17 C16 8, 26 15, 20 23 C17 27, 11 23, 15 19', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '4.4', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                  sv('path', { d: 'M23 44 q-10 3 -12 13', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M23 44 q-10 3 -12 13', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
                  sv('ellipse', { cx: '10', cy: '59', rx: '3.5', ry: '4.5', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '1.8' })
                ])
              ])
            ]),

            // === BILLOWING CAPES (Behind Body) ===
            sv('g', { 'class': 'low-shift' }, [
            sv('g', { 'class': 'acc acc-thor hero-cape' }, [
              sv('path', { d: 'M74 34 L18 22 Q8 40 15 58 L70 54 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-moonknight hero-cape' }, [
              sv('path', { d: 'M74 32 L14 18 Q4 38 14 60 L70 54 Z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-strange hero-cape' }, [
              sv('path', { d: 'M76 30 L16 18 Q6 38 14 58 L72 54 Z', fill: '#b91c1c', stroke: '#facc15', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M74 28 L80 12 L88 26 Z', fill: '#dc2626', stroke: '#facc15', 'stroke-width': '1.8', 'stroke-linejoin': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-doom hero-cape' }, [
              sv('path', { d: 'M74 32 L16 20 Q6 40 14 59 L72 55 Z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-scarletwitch hero-cape' }, [
              sv('path', { d: 'M74 32 L14 19 Q5 40 14 60 L72 55 Z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M20 26 L68 35 M18 48 L66 49', stroke: '#ef4444', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-loki hero-cape' }, [
              sv('path', { d: 'M74 32 L13 18 Q4 39 14 60 L72 55 Z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M17 24 L69 34 M16 54 L68 51', stroke: '#facc15', 'stroke-width': '2', 'stroke-linecap': 'round' })
            ])
            ]),

            // === BODY (Breed-specific silhouettes!) ===
            sv('g', { 'class': 'body' }, [
              sv('g', { 'class': 'low-shift' }, [
                sv('path', { 'class': 'ol sp-el sp-monkey-el', d: 'M22 46 q0-16 20-18 h30 q16 0 18 16 q2 16-16 18 h-34 q-18 0-18-16z', fill: 'var(--fur)' }),
                sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M18 45 q0-20 22-21 h32 q18 0 20 18 q2 18-18 20 h-36 q-20 0-20-17z', fill: 'var(--fur)' }),

                // --- DOG BODIES ---
                sv('g', { 'class': 'an-el an-dbody-std' }, [
                  sv('path', { 'class': 'ol', d: 'M22 46 q0-16 20-18 h30 q16 0 18 16 q2 16-16 18 h-34 q-18 0-18-16z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M44 60 q12 4 28 0 q-4-8-14-8 q-10 0-14 8z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dbody-corgi' }, [
                  sv('path', { 'class': 'ol', d: 'M18 46 q0-15 19-17 h36 q17 0 18 15 q1 16-17 17 h-38 q-18 0-18-15z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M34 59 q20 5 44 0 q-2-9-16-9 h-12 q-12 0-16 9 z', fill: 'var(--belly)' }),
                  sv('path', { d: 'M78 39 q9 4 9 14 q-4 6-12 6 q3-9 3-20 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dbody-golden' }, [
                  sv('path', { 'class': 'ol', d: 'M22 46 q0-16 20-18 h30 q16 0 19 16 q2 16-16 18 h-35 q-18 0-18-16z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M42 60 q14 5 30 0 q-3-9-15-9 q-11 0-15 9 z', fill: 'var(--belly)' }),
                  sv('path', { d: 'M78 37 q11 4 10 15 l-5 3 l-3 5 q-5-6-2-23 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dbody-poodle' }, [
                  sv('path', { 'class': 'ol', d: 'M24 44 C20 34, 30 24, 42 27 C48 21, 62 21, 68 27 C80 24, 92 34, 90 45 C92 56, 80 63, 70 60 C62 65, 48 65, 40 60 C28 63, 20 54, 24 44 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M44 37 q4-3 8 0 M58 43 q4-3 8 0 M36 48 q4-3 8 0', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '2', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-dbody-sausage' }, [
                  sv('path', { 'class': 'ol', d: 'M14 48 q0-13 16-14 h46 q14 0 15 13 q1 13-15 14 h-46 q-16 0-16-13 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M32 59 q24 4 46 0 q-3-7-22-7 q-18 0-24 7 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dbody-pug' }, [
                  sv('path', { 'class': 'ol', d: 'M27 46 q0-17 18-19 h24 q18 0 20 17 q2 17-18 19 h-26 q-18 0-18-17 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M44 60 q12 4 24 0 q-4-7-12-7 q-8 0-12 7 z', fill: 'var(--belly)' }),
                  sv('path', { d: 'M72 32 q4 8 2 18', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '2', 'stroke-linecap': 'round' })
                ]),

                // --- CAT BODIES ---
                sv('g', { 'class': 'an-el an-cbody-std' }, [
                  sv('path', { 'class': 'ol', d: 'M23 46 q0-15 19-17 h30 q15 0 17 15 q2 15-15 17 h-34 q-17 0-17-15 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M44 59 q12 4 27 0 q-4-7-13-7 q-10 0-14 7 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-plush' }, [
                  sv('path', { 'class': 'ol', d: 'M20 46 q0-19 22-21 h30 q19 0 21 19 q2 19-19 20 h-34 q-20 0-20-18 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M42 62 q14 5 30 0 q-4-9-15-9 q-11 0-15 9 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-munchkin' }, [
                  sv('path', { 'class': 'ol', d: 'M19 47 q0-15 20-17 h34 q16 0 17 15 q1 16-16 17 h-37 q-18 0-18-15 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M34 60 q20 5 42 0 q-2-8-18-8 q-16 0-24 8 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-sleek' }, [
                  sv('path', { 'class': 'ol', d: 'M24 45 q0-14 20-16 h29 q14 0 16 14 q2 13-14 15 h-35 q-16 0-16-13 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M44 56 q12 3 26 0 q-4-5-13-5 q-9 0-13 5 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-mane' }, [
                  sv('path', { 'class': 'ol', d: 'M20 46 q0-17 21-19 h31 q18 0 20 17 q2 17-18 19 h-36 q-18 0-18-17 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M40 61 q16 5 34 0 q-4-9-17-9 q-13 0-17 9 z', fill: 'var(--belly)' }),
                  sv('path', { 'class': 'ol', d: 'M72 30 q12 1 18 12 l-5 4 l4 6 l-9 4 l-4 6 q-8-10-4-32 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-fluffy' }, [
                  sv('path', { 'class': 'ol', d: 'M22 46 C16 35, 28 22, 42 26 C50 19, 64 19, 72 26 C86 23, 95 36, 91 48 C94 59, 82 66, 70 62 C61 67, 47 67, 38 62 C26 65, 16 56, 22 46 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M40 58 q16 5 32 0', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '2', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-cbody-sphynx' }, [
                  sv('path', { 'class': 'ol', d: 'M25 45 q0-14 19-16 h28 q14 0 16 14 q2 13-14 15 h-34 q-15 0-15-13 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M68 32 q3 7 1 15 M73 34 q3 6 1 13 M44 31 q2 6 0 11', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
                ]),

                sv('path', { 'class': 'sp-el sp-monkey-el sp-elephant-el', d: 'M44 60 q12 4 28 0 q-4-8-14-8 q-10 0-14 8z', fill: 'var(--belly)' }),

                sv('g', { 'class': 'spots', fill: '#1f1f1f' }, [
                  sv('circle', { cx: '36', cy: '38', r: '3' }), sv('circle', { cx: '52', cy: '34', r: '2.4' }),
                  sv('circle', { cx: '62', cy: '42', r: '3.2' }), sv('circle', { cx: '44', cy: '48', r: '2.2' }), sv('circle', { cx: '74', cy: '36', r: '2.2' })
                ]),
                sv('g', { 'class': 'tabby-stripes', stroke: 'var(--fur2)', 'stroke-width': '3', 'stroke-linecap': 'round', fill: 'none' }, [
                  sv('path', { d: 'M38 29 q2 6 0 11' }), sv('path', { d: 'M49 28 q2 7 0 12' }), sv('path', { d: 'M60 29 q2 6 0 11' })
                ]),
                sv('g', { 'class': 'calico-patches' }, [
                  sv('ellipse', { cx: '38', cy: '38', rx: '9', ry: '6', fill: '#ea580c' }),
                  sv('ellipse', { cx: '64', cy: '37', rx: '8', ry: '6', fill: '#262626' }),
                  sv('circle', { cx: '52', cy: '48', r: '5', fill: '#f97316' })
                ]),
              sv('g', { 'class': 'acc acc-raincoat' }, [
                sv('path', { d: 'M40 29 h34 q12 2 14 15 q1 14-14 16 h-34 q-14-2-14-16 q2-14 14-15z', fill: '#fde047', stroke: '#1f1f1f', 'stroke-width': '2.4', opacity: '.95' })
              ]),

              // --- 1. IRON MAN MK 85 NANOTECH BODY + DEPLOYABLE WINGS ---
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('g', { 'class': 'im-wings' }, [
                  sv('path', { d: 'M34 32 L10 12 L22 34 L4 28 L26 44 Z', fill: '#b91c1c', stroke: '#facc15', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                  sv('circle', { 'class': 'arc-glow', cx: '14', cy: '16', r: '3.2', fill: '#38bdf8' }),
                  sv('circle', { 'class': 'arc-glow', cx: '10', cy: '29', r: '3.2', fill: '#38bdf8' })
                ]),
                sv('path', { d: 'M24 45 q0-15 18-17 h30 q15 0 17 15 q2 15-15 17 h-32 q-18 0-18-15z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M40 29 h28 l7 10 l-9 14 h-22 l-6-12 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M46 33 h16 l4 7 l-5 8 h-14 l-4-8 z', fill: '#b91c1c', stroke: '#e2e8f0', 'stroke-width': '1.2' }),
                sv('path', { d: 'M27 41 h13 l3 11 h-13 z', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('polygon', { 'class': 'arc-glow', points: '78,41 84,45 84,51 78,55 72,51 72,45', fill: '#38bdf8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '78,44 81.5,46.2 81.5,49.8 78,52 74.5,49.8 74.5,46.2', fill: '#ffffff' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 78 L62 61 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M51 61 L55 71 L59 61 Z', fill: '#ffffff' })
              ]),

              // --- 2. HULK MUSCULAR BODY + PURPLE SHORTS ---
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M42 27 q14-10 30-4 q16 4 19 19 q2 14-12 18 h-24', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M56 32 q8 2 12 8 M66 44 q8-2 14 2 M48 40 q6 4 10 10', fill: 'none', stroke: '#14532d', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M22 45 q0-15 18-17 h12 l-4 8 l5 7 l-5 8 l4 9 h-14 q-16 0-16-15 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M28 40 h14 M26 49 h16', stroke: '#581c87', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
              ]),

              // --- 3. THOR GOD OF THUNDER ARMOR + STORM AURA ---
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M30 30 h46 q10 2 12 14 q1 13-12 16 h-46 q-10-2-10-15 q0-13 10-15 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M36 33 h34', stroke: '#94a3b8', 'stroke-width': '2.4' }),
                sv('circle', { 'class': 'arc-glow', cx: '46', cy: '39', r: '4.4', fill: '#e2e8f0', stroke: '#38bdf8', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '64', cy: '39', r: '4.4', fill: '#e2e8f0', stroke: '#38bdf8', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '46', cy: '51', r: '4.4', fill: '#e2e8f0', stroke: '#38bdf8', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '64', cy: '51', r: '4.4', fill: '#e2e8f0', stroke: '#38bdf8', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'thor-storm-aura', d: 'M26 42 l8-8 l4 10 l10-12 l6 12 l12-10 l8 10', fill: 'none', stroke: '#7dd3fc', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 78 L62 61 Z', fill: '#38bdf8' })
              ]),

              // --- 4. CAPTAIN AMERICA SUIT + SHIELD ---
              sv('g', { 'class': 'acc acc-cap' }, [
                sv('path', { d: 'M30 30 h46 q10 2 12 14 q1 13-12 16 h-46 q-10-2-10-15 q0-13 10-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M34 52 h44', stroke: '#ffffff', 'stroke-width': '5' }),
                sv('path', { d: 'M38 52 h8 M54 52 h8 M70 52 h6', stroke: '#dc2626', 'stroke-width': '5' }),
                sv('path', { d: 'M46 30 v30', stroke: '#78350f', 'stroke-width': '4' }),
                sv('g', { 'class': 'cap-shield-mounted' }, [
                  sv('circle', { cx: '58', cy: '44', r: '12', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                  sv('circle', { cx: '58', cy: '44', r: '8.8', fill: '#ffffff' }),
                  sv('circle', { cx: '58', cy: '44', r: '5.8', fill: '#dc2626' }),
                  sv('circle', { cx: '58', cy: '44', r: '3.4', fill: '#1d4ed8' }),
                  sv('polygon', { points: '58,41 59,43.3 61.3,43.5 59.5,45 60,47.2 58,46 56,47.2 56.5,45 54.7,43.5 57,43.3', fill: '#ffffff' })
                ])
              ]),

              // --- 5. SPIDER-MAN SUIT ---
              sv('g', { 'class': 'acc acc-spidey' }, [
                sv('path', { d: 'M28 30 h48 q10 2 12 14 q1 13-12 16 h-48 q-10-2-10-15 q0-13 10-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M42 30 h34 q10 2 11 12 h-45 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M48 30 v12 M60 30 v12 M72 30 v12 M44 36 h40', stroke: '#1f1f1f', 'stroke-width': '1', opacity: '0.6' }),
                sv('circle', { cx: '62', cy: '46', r: '3', fill: '#111827' }),
                sv('path', { d: 'M59 44 l-4-3 M59 46 l-5 0 M59 48 l-4 3 M65 44 l4-3 M65 46 l5 0 M65 48 l4 3', stroke: '#111827', 'stroke-width': '1.2' })
              ]),

              // --- 6. ANT-MAN PYM SUIT ---
              sv('g', { 'class': 'acc acc-antman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#1f2937', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M36 30 h36 l4 9 h-44 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M48 29 v31', stroke: '#94a3b8', 'stroke-width': '4' }),
                sv('circle', { 'class': 'arc-glow', cx: '48', cy: '45', r: '4.5', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '48', cy: '45', r: '1.8', fill: '#fecaca' })
              ]),

              // --- 7. MOON KNIGHT KHONSHU WRAPS ---
              sv('g', { 'class': 'acc acc-moonknight' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M34 32 l14 26 M48 30 l14 28 M64 30 l12 26', stroke: '#cbd5e1', 'stroke-width': '2.2' }),
                // Silver crescent moon crest on chest
                sv('path', { d: 'M64 38 a7 7 0 1 0 0 12 a5 5 0 1 1 0-12 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '1.4' })
              ]),

              // --- 8. WOLVERINE YELLOW & BLUE X-SUIT ---
              sv('g', { 'class': 'acc acc-wolverine' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M28 48 q6 11 18 12 h10 l-6-12 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Black tiger stripes on ribs
                sv('path', { d: 'M46 31 l5 8 l-5 6 M56 31 l5 8 l-5 6 M66 31 l5 8 l-5 6', fill: 'none', stroke: '#111827', 'stroke-width': '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                // Red X belt
                sv('rect', { x: '43', y: '30', width: '5', height: '30', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '45.5', cy: '45', r: '3.4', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),

              // --- 9. DOCTOR STRANGE SORCERER TUNIC + EYE OF AGAMOTTO ---
              sv('g', { 'class': 'acc acc-strange' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#1e3a8a', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M48 30 v30', stroke: '#92400e', 'stroke-width': '5' }),
                sv('path', { d: 'M36 30 l22 28', stroke: '#3b82f6', 'stroke-width': '3' }),
                // Glowing green Eye of Agamotto!
                sv('ellipse', { 'class': 'arc-glow', cx: '78', cy: '47', rx: '6.5', ry: '4.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '78', cy: '47', r: '2.6', fill: '#22c55e' })
              ]),

              // --- 10. BLACK PANTHER VIBRANIUM SUIT ---
              sv('g', { 'class': 'acc acc-panther' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#18181b', stroke: '#09090b', 'stroke-width': '2.6' }),
                // Glowing purple kinetic energy lines!
                sv('path', { 'class': 'panther-vein', d: 'M36 38 q12-5 24 0 q10 4 18 0 M38 48 q14 5 28 0', fill: 'none', stroke: '#9333ea', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                // Wakandan silver claw necklace
                sv('path', { d: 'M74 33 q5 10 3 22', fill: 'none', stroke: '#cbd5e1', 'stroke-width': '2.6' }),
                sv('path', { d: 'M75 37 l5 1 M76 42 l6 0 M76 47 l6-1 M75 52 l5-2', stroke: '#f8fafc', 'stroke-width': '2', 'stroke-linecap': 'round' })
              ]),

              // --- 11. GREEN LANTERN CORPS SUIT + GLOWING EMBLEM ---
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M38 29 h34 q10 1 13 11 l-8 12 h-32 l-9-11 z', fill: '#16a34a', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M34 38 q18-5 44 0', fill: 'none', stroke: '#4ade80', 'stroke-width': '1.6', opacity: '0.75' }),
                // Glowing Green Lantern Chest Emblem
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '44', r: '7.5', fill: '#ffffff', stroke: '#15803d', 'stroke-width': '1.6' }),
                sv('path', { d: 'M67.5 39.5 h9 M67.5 48.5 h9', stroke: '#16a34a', 'stroke-width': '2.1', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '72', cy: '44', r: '3.2', fill: 'none', stroke: '#16a34a', 'stroke-width': '2.1' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#22c55e' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M51 61 L55 71 L59 61 Z', fill: '#bbf7d0' })
              ]),

              // --- 12. SHANG-CHI DRAGON-SCALE MARTIAL ARTS TUNIC ---
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Crimson-red armored dragon-scale vest across chest & back
                sv('path', { d: 'M40 29 h34 q12 1 14 14 q0 11-11 15 h-31 l-8-14 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Subtle dark dragon-scale chevron lines + collar trim
                sv('path', { d: 'M48 34 l6 5 l6-5 l6 5 l6-5 M48 43 l6 5 l6-5 l6 5 l6-5', fill: 'none', stroke: '#450a0a', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M42 30 v28', stroke: '#111827', 'stroke-width': '4.5' }),
                sv('path', { d: 'M42 30 v28', stroke: '#f59e0b', 'stroke-width': '1.2', 'stroke-dasharray': '3 3' })
              ]),

              // --- 13. SCARLET WITCH CHAOS CORSET & CRIMSON RUNES ---
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M42 29 h28 l6 12 l-8 14 h-22 l-6-13 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M48 35 l16 14 M64 35 l-16 14', stroke: '#fca5a5', 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '56', cy: '42', r: '4.2', fill: '#ef4444', stroke: '#fecdd3', 'stroke-width': '1.3' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#ef4444' })
              ]),

              // --- 14 & 15. FANTASTIC FOUR SUIT (MR. FANTASTIC & INVISIBLE WOMAN) ---
              sv('g', { 'class': 'acc acc-mrfantastic acc-invisiblewoman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Crisp white collar/shoulder yoke & white utility belt
                sv('path', { d: 'M70 30 q12 1 16 11 l-8 7 l-10-14 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M45 29 v31', stroke: '#ffffff', 'stroke-width': '4.5' }),
                sv('path', { d: 'M45 29 v31', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                // Classic Fantastic Four "4" emblem on chest!
                sv('circle', { cx: '65', cy: '44', r: '7.5', fill: '#ffffff', stroke: '#1e3a8a', 'stroke-width': '1.8' }),
                sv('text', { x: '65', y: '48', 'text-anchor': 'middle', 'font-size': '11.5', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#1d4ed8', text: '4' })
              ]),

              // --- 16. HUMAN TORCH BLAZING PLASMA SUIT + "4" EMBLEM ---
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '2.4' }),
                sv('path', { d: 'M32 36 q18-6 48 0 M32 50 q18 6 48 0', fill: 'none', stroke: '#fef08a', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '65', cy: '44', r: '7.5', fill: '#fef08a', stroke: '#dc2626', 'stroke-width': '1.8' }),
                sv('text', { x: '65', y: '48', 'text-anchor': 'middle', 'font-size': '11.5', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#dc2626', text: '4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M46 61 L55 80 L64 61 Z', fill: '#f97316' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M50 61 L55 72 L60 61 Z', fill: '#ffffff' })
              ]),

              // --- 17. THE THING CRAGGY ROCKY HIDE + BLUE "4" TRUNKS ---
              sv('g', { 'class': 'acc acc-thing' }, [
                sv('path', { d: 'M40 27 q16-9 32-3 q16 4 19 19 q2 14-12 18 h-25', fill: '#ea580c', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                // Cobblestone rock plate cracks!
                sv('path', { d: 'M52 30 l6 7 l-4 8 l7 7 M66 29 l5 9 l8 3 M60 44 l12 2', fill: 'none', stroke: '#7c2d12', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                // Blue Fantastic Four trunks + white belt + "4" buckle!
                sv('path', { d: 'M22 45 q0-15 18-17 h13 v32 h-15 q-16 0-16-15 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('rect', { x: '48', y: '29', width: '5', height: '30', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '50.5', cy: '44', r: '5.5', fill: '#ffffff', stroke: '#1d4ed8', 'stroke-width': '1.6' }),
                sv('text', { x: '50.5', y: '47.2', 'text-anchor': 'middle', 'font-size': '9', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#1d4ed8', text: '4' })
              ]),

              // --- VILLAIN 1: DOCTOR DOOM ARMOR + GREEN TUNIC ---
              sv('g', { 'class': 'acc acc-doom' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M48 30 v30', stroke: '#78350f', 'stroke-width': '4.5' }),
                sv('circle', { cx: '74', cy: '36', r: '4.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M30 40 h14 v12 h-14 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '1.6' })
              ]),

              // --- VILLAIN 2: ULTRON CHROME ARMOR + RED CORE ---
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M24 45 q0-15 18-17 h30 q15 0 17 15 q2 15-15 17 h-32 q-18 0-18-15z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M36 33 l12 8 l-12 8 M50 32 l12 10 l-12 10', fill: 'none', stroke: '#334155', 'stroke-width': '2.2' }),
                sv('polygon', { 'class': 'arc-glow', points: '73,41 84,45 79,53 71,49', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 76 L62 61 Z', fill: '#ef4444' })
              ]),

              // --- VILLAIN 3: THANOS TITAN GOLD ARMOR ---
              sv('g', { 'class': 'acc acc-thanos' }, [
                sv('path', { d: 'M24 45 q0-16 18-18 h30 q16 0 18 16 q2 16-16 18 h-34 q-16 0-16-16z', fill: '#1e1b4b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M44 28 h28 q12 1 14 14 l-14 10 h-22 l-8-12 z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M52 33 h16 M50 40 h20', stroke: '#a16207', 'stroke-width': '2' })
              ]),

              // --- VILLAIN 4: GALACTUS COSMIC ARMOR ---
              sv('g', { 'class': 'acc acc-galactus' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17z', fill: '#581c87', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('path', { d: 'M42 29 h24 l8 14 l-8 14 h-24 l-8-14 z', fill: '#3b82f6', stroke: '#e879f9', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '54', cy: '43', r: '6', fill: '#e879f9', stroke: '#ffffff', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M46 62 L55 82 L64 62 Z', fill: '#c026d3' })
              ]),

              // --- VILLAIN 5: LOKI ASGARDIAN EMERALD & GOLD ARMOR ---
              sv('g', { 'class': 'acc acc-loki' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15z', fill: '#064e3b', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Emerald central tunic + gleaming golden Asgardian chest chevrons
                sv('path', { d: 'M42 29 h28 l6 11 l-8 15 h-22 l-6-13 z', fill: '#15803d', stroke: '#facc15', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M48 33 L58 43 L48 53 M58 33 L68 43 L58 53', fill: 'none', stroke: '#facc15', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                // Gold shoulder clasp & waist trim
                sv('circle', { cx: '76', cy: '35', r: '4.2', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M40 30 v29', stroke: '#eab308', 'stroke-width': '3.4' })
              ]),

              // --- VILLAIN 6: DARKSEID APOKOLIPS ARMOR + OMEGA EMBLEM ---
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M24 45 q0-16 18-18 h32 q15 0 17 16 q2 16-16 18 h-35 q-16 0-16-16z', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2.8' }),
                sv('path', { d: 'M38 28 h34 l8 14 l-9 14 h-26 l-7-14 z', fill: '#334155', stroke: '#0f172a', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('rect', { x: '43', y: '29', width: '6', height: '30', fill: '#475569', stroke: '#0f172a', 'stroke-width': '1.5' }),
                sv('circle', { 'class': 'arc-glow', cx: '64', cy: '43', r: '8.2', fill: '#0f172a', stroke: '#ef4444', 'stroke-width': '2' }),
                sv('text', { x: '64', y: '47.5', 'text-anchor': 'middle', 'font-size': '12', 'font-weight': '900', 'font-family': 'Georgia, serif', fill: '#ef4444', text: 'Ω' })
              ])
              ])
            ]),

            // === BACK NEAR LEG ===
            sv('g', { 'class': 'leg legBN' }, [
              sv('path', { 'class': 'ol sp-el sp-monkey-el', d: 'M34 54 q-2 14 0 22 h10 q1-10 1-20 z', fill: 'var(--fur)' }),
              sv('g', { 'class': 'an-el an-leg-std' }, [
                sv('path', { 'class': 'ol', d: 'M34 54 q-2 14 0 22 h10 q1-10 1-20 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M35 72 h8 v3 h-8z', fill: 'var(--belly)' }),
                sv('circle', { 'class': 'spots', cx: '39', cy: '63', r: '2', fill: '#1f1f1f' })
              ]),
              sv('g', { 'class': 'an-el an-leg-short' }, [
                sv('path', { 'class': 'ol', d: 'M33 62 q-1 8 0 14 h10 q1-6 1-14 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M34 72 h8 v3 h-8z', fill: 'var(--belly)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-plush' }, [
                sv('path', { 'class': 'ol', d: 'M33 55 q-2 13 0 21 h12 q1-10 1-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M34 72 h10 v3 h-10z', fill: 'var(--belly)', opacity: '0.7' })
              ]),
              sv('path', { 'class': 'ol an-el an-leg-slim', d: 'M35 54 q-1 13 0 22 h8 q1-10 1-21 z', fill: 'var(--fur)' }),
              sv('g', { 'class': 'an-el an-leg-siamese' }, [
                sv('path', { 'class': 'ol', d: 'M35 54 q-1 13 0 22 h8 q1-10 1-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M34.8 64 h8.4 l-.2 12 h-8.2 z', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-leg-poodle' }, [
                sv('path', { 'class': 'ol', d: 'M35 54 q-1 13 0 22 h8 q1-10 1-21 z', fill: 'var(--fur)' }),
                sv('circle', { 'class': 'ol', cx: '39', cy: '72', r: '5.5', fill: 'var(--fur)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-pug' }, [
                sv('path', { 'class': 'ol', d: 'M35 56 q-1 12 0 20 h10 q1-9 1-19 z', fill: 'var(--fur)' }),
                sv('rect', { x: '35', y: '71', width: '10', height: '5', rx: '2', fill: '#262626' })
              ]),
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M32 52 q-2 14 -1 24 h14 q1-12 0-24 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M33 74 a2.5 2.5 0 0 1 5 0 M39 74 a2.5 2.5 0 0 1 5 0', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 65 h11', stroke: '#facc15', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M37 76 L39 86 L41 76 Z', fill: '#fef08a' })
              ]),
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 93 L43 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#16a34a', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 93 L43 76 Z', fill: '#4ade80' })
              ]),
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M34 62 h11 l-1 14 h-10 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('path', { d: 'M34 69 h10', stroke: '#b91c1c', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-mrfantastic acc-invisiblewoman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 63 h11', stroke: '#ffffff', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M34 60 h11 l-1 16 h-10 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M34 64 h11', stroke: '#ef4444', 'stroke-width': '2.2' })
              ])
            ]),

            // === FRONT NEAR LEG ===
            sv('g', { 'class': 'leg legFN' }, [
              sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                sv('path', { 'class': 'ol', d: 'M72 54 q-1 13 0 22 h10 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M73 72 h8 v3 h-8z', fill: 'var(--belly)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-std' }, [
                sv('path', { 'class': 'ol', d: 'M72 54 q-1 13 0 22 h10 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M73 72 h8 v3 h-8z', fill: 'var(--belly)' }),
                sv('circle', { 'class': 'spots', cx: '77', cy: '63', r: '2', fill: '#1f1f1f' })
              ]),
              sv('g', { 'class': 'an-el an-leg-short' }, [
                sv('path', { 'class': 'ol', d: 'M72 62 q-1 8 0 14 h10 q1-6 0-14 z', fill: 'var(--belly)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-plush' }, [
                sv('path', { 'class': 'ol', d: 'M71 55 q-1 13 0 21 h12 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M72 72 h10 v3 h-10z', fill: 'var(--belly)', opacity: '0.7' })
              ]),
              sv('path', { 'class': 'ol an-el an-leg-slim', d: 'M73 54 q-1 13 0 22 h8 q1-10 0-21 z', fill: 'var(--fur)' }),
              sv('g', { 'class': 'an-el an-leg-siamese' }, [
                sv('path', { 'class': 'ol', d: 'M73 54 q-1 13 0 22 h8 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M72.8 64 h8.4 l-.2 12 h-8.2 z', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-leg-poodle' }, [
                sv('path', { 'class': 'ol', d: 'M73 54 q-1 13 0 22 h8 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('circle', { 'class': 'ol', cx: '77', cy: '72', r: '5.5', fill: 'var(--fur)' })
              ]),
              sv('g', { 'class': 'an-el an-leg-pug' }, [
                sv('path', { 'class': 'ol', d: 'M72 56 q-1 12 0 20 h10 q1-9 0-19 z', fill: 'var(--fur)' }),
                sv('rect', { x: '72', y: '71', width: '10', height: '5', rx: '2', fill: '#262626' })
              ]),
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M70 52 q-1 14 0 24 h14 q1-12 0-24 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M72 74 a2.5 2.5 0 0 1 5 0 M78 74 a2.5 2.5 0 0 1 5 0', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              // Hulk bulging front bicep
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M70 52 q-4 12 -1 24 h13 q3-12 0-24 z', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('path', { d: 'M74 60 q3 3 1 7', fill: 'none', stroke: '#14532d', 'stroke-width': '1.8' })
              ]),
              // Iron Man boot
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 65 h11', stroke: '#facc15', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M75 76 L77 86 L79 76 Z', fill: '#fef08a' })
              ]),
              // Ultron boot
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 93 L81 76 Z', fill: '#ef4444' })
              ]),
              // Wolverine 3 Gleaming Adamantium Claws!
              sv('g', { 'class': 'acc acc-wolverine' }, [
                sv('path', { d: 'M81 66 L96 63 M82 70 L98 69 M81 74 L96 75', stroke: '#e2e8f0', 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M81 66 L96 63 M82 70 L98 69 M81 74 L96 75', stroke: '#1f1f1f', 'stroke-width': '0.9', 'stroke-linecap': 'round' })
              ]),
              // Doctor Strange orange Eldritch Mandala shield on paw!
              sv('g', { 'class': 'acc acc-strange' }, [
                sv('circle', { 'class': 'arc-glow', cx: '84', cy: '68', r: '8', fill: 'rgba(249,115,22,0.28)', stroke: '#f97316', 'stroke-width': '1.8', 'stroke-dasharray': '3 2' }),
                sv('rect', { x: '79.5', y: '63.5', width: '9', height: '9', fill: 'none', stroke: '#fbbf24', 'stroke-width': '1.2', transform: 'rotate(45 84 68)' })
              ]),
              // THANOS GOLDEN INFINITY GAUNTLET WITH ALL 6 GLOWING INFINITY STONES!
              sv('g', { 'class': 'acc acc-thanos' }, [
                sv('path', { d: 'M70 58 h14 q3 9 0 19 h-14 q-2-9 0-19 z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M70 63 h14', stroke: '#a16207', 'stroke-width': '1.6' }),
                // 6 Infinity Stones (Power, Space, Reality, Soul, Time, Mind)
                sv('circle', { 'class': 'arc-glow', cx: '73', cy: '68', r: '1.8', fill: '#a855f7' }),
                sv('circle', { 'class': 'arc-glow', cx: '77', cy: '68', r: '1.8', fill: '#3b82f6' }),
                sv('circle', { 'class': 'arc-glow', cx: '81', cy: '68', r: '1.8', fill: '#ef4444' }),
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '72', r: '1.8', fill: '#f97316' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '73', r: '1.8', fill: '#22c55e' }),
                sv('circle', { 'class': 'arc-glow', cx: '77.5', cy: '73', r: '2.3', fill: '#fde047', stroke: '#a16207', 'stroke-width': '0.8' })
              ]),
              // GREEN LANTERN EMERALD GAUNTLET + GLOWING POWER RING!
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#16a34a', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '72', r: '4.6', fill: '#4ade80', stroke: '#15803d', 'stroke-width': '1.4' }),
                sv('circle', { cx: '83', cy: '72', r: '2.2', fill: '#ffffff' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 93 L81 76 Z', fill: '#4ade80' })
              ]),
              // SHANG-CHI 5 GLOWING GOLDEN RINGS ON NEAR FOREARM (10 TOTAL WITH FAR PAW!)
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M72 59 h11 l-1 17 h-10 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('g', { 'class': 'shang-rings-mounted' }, [
                  sv('path', { 'class': 'arc-glow', d: 'M71 60 h12 M71 63.2 h12 M71 66.4 h12 M71 69.6 h12 M71 72.8 h12', stroke: '#f59e0b', 'stroke-width': '2.5', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M73 60 h8 M73 63.2 h8 M73 66.4 h8 M73 69.6 h8 M73 72.8 h8', stroke: '#fef08a', 'stroke-width': '1.1', 'stroke-linecap': 'round' })
                ])
              ]),
              // SCARLET WITCH GLOWING CHAOS HEX SPHERE ON PAW
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '71', r: '6.2', fill: 'rgba(239,68,68,0.65)', stroke: '#fecdd3', 'stroke-width': '1.5' }),
                sv('circle', { cx: '83', cy: '71', r: '2.5', fill: '#ffffff' })
              ]),
              // MR. FANTASTIC & INVISIBLE WOMAN WHITE GLOVES
              sv('g', { 'class': 'acc acc-mrfantastic acc-invisiblewoman' }, [
                sv('path', { d: 'M72 62 h11 l-1 14 h-10 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 63 h11', stroke: '#1d4ed8', 'stroke-width': '2.4' })
              ]),
              // HUMAN TORCH BLAZING PAW
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#f97316' })
              ]),
              // THE THING CRAGGY ROCKY FIST
              sv('g', { 'class': 'acc acc-thing' }, [
                sv('path', { d: 'M70 52 q-4 12 -1 24 h13 q3-12 0-24 z', fill: '#ea580c', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('path', { d: 'M71 61 h11 M75 61 v8 M71 69 h11', fill: 'none', stroke: '#7c2d12', 'stroke-width': '1.8' })
              ]),
              // DARKSEID APOKOLIPS GAUNTLET
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M72 64 h11', stroke: '#ef4444', 'stroke-width': '2.2' })
              ])
            ]),

            // === HEAD (Breed-specific heads, ears, muzzles & eye colors!) ===
            sv('g', { 'class': 'head' }, [
              sv('g', { 'class': 'low-shift' }, [

              // --- BACK EAR (Breed-specific!) ---
              sv('g', { 'class': 'ear earB' }, [
                sv('path', { 'class': 'ol an-el an-dear-corgi', d: 'M82 22 C74 4, 86 -5, 97 14 Z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-shiba', d: 'M85 21 l-1-15 l12 10 z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-wolf', d: 'M85 21 l-1-20 l13 13 z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-flop', d: 'M82 20 C72 22, 70 36, 77 38 C83 38, 86 28, 86 22 Z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-longflop', d: 'M81 21 C70 25, 68 44, 76 47 C83 47, 86 34, 86 23 Z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-poodle', d: 'M82 22 C72 24, 70 38, 78 41 C84 41, 86 30, 86 24 Z', fill: 'var(--ear)' }),
                sv('path', { 'class': 'ol an-el an-dear-button', d: 'M84 18 C76 16, 74 26, 80 28 C85 28, 87 22, 87 19 Z', fill: '#262626' }),
                sv('g', { 'class': 'an-el an-cear-std' }, [
                  sv('path', { 'class': 'ol', d: 'M82 22 l-3-18 l14 11 z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M83 18 l-1-10 l7 6 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-small' }, [
                  sv('path', { 'class': 'ol', d: 'M82 22 q-3-13 2-14 q6-1 10 9 z', fill: 'var(--ear)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-fold' }, [
                  sv('path', { 'class': 'ol', d: 'M80 22 q-2-8 6-9 q5 0 8 7 q-7 0-14 2 z', fill: 'var(--ear)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-tall' }, [
                  sv('path', { 'class': 'ol', d: 'M82 22 l-5-23 l16 14 z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M83 18 l-2-13 l8 8 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-lynx' }, [
                  sv('path', { 'class': 'ol', d: 'M82 22 l-4-20 l15 12 z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M78 2 l-2-5 M79 3 l2-5', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-cear-bat' }, [
                  sv('path', { 'class': 'ol', d: 'M82 24 C70 10, 68 -4, 78 -4 C86 -3, 93 8, 94 17 Z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M82 20 C75 11, 74 2, 79 2 C84 2, 88 9, 89 15 Z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                  sv('circle', { 'class': 'ol', cx: '82', cy: '25', r: '7.5', fill: 'var(--ear)' }),
                  sv('circle', { cx: '82', cy: '25', r: '4', fill: 'var(--accent)' })
                ]),
                sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M86 18 C72 12, 66 28, 76 38 C82 42, 88 34, 88 26 Z', fill: 'var(--ear)' })
              ]),

              // --- DOG HEADS ---
              sv('g', { 'class': 'an-el an-dhead-std' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-18 18-18 q16 0 18 14 q12 2 12 10 q0 8-12 8 h-14 q-22 0-22-14z', fill: 'var(--fur)' }),
                sv('path', { d: 'M96 18 q-2 10 4 16 q6 4 12 6 q8 0 10 4 q-2 4-10 4 h-14 q-10 0-12-6 q6-6 4-14 q2-6 6-10z', fill: 'var(--belly)' }),
                sv('circle', { 'class': 'spots', cx: '92', cy: '22', r: '2.6', fill: '#1f1f1f' }),
                sv('ellipse', { cx: '121', cy: '38', rx: '3.6', ry: '3', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M110 45 q2 3 5 1', fill: 'none', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-corgi' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-18 19-18 q15 0 18 14 q12 2 12 10 q0 8-13 8 h-14 q-22 0-22-14z', fill: 'var(--fur)' }),
                sv('path', { d: 'M94 28 q8 4 19 8 q9 2 10 5 q-2 5-12 5 h-15 q-12 0-14-8 q4-4 12-10 z', fill: 'var(--belly)' }),
                sv('ellipse', { cx: '122', cy: '38', rx: '3.4', ry: '2.8', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M109 44 q4 4 8 0', fill: 'none', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-shiba' }, [
                sv('path', { 'class': 'ol', d: 'M75 35 q0-19 20-19 q16 0 18 15 q11 2 11 9 q0 9-13 9 h-15 q-21 0-21-14z', fill: 'var(--fur)' }),
                sv('path', { d: 'M86 35 q10-5 24 1 q10 2 12 6 q-2 5-12 5 h-16 q-12 0-14-7 q2-3 6-5 z', fill: 'var(--belly)' }),
                sv('circle', { cx: '102', cy: '23', r: '1.8', fill: 'var(--belly)' }),
                sv('ellipse', { cx: '121', cy: '38', rx: '3.4', ry: '2.8', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M110 44 q3 3 6 0', fill: 'none', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-husky' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-18 19-18 q16 0 18 14 q12 2 12 9 q0 8-13 9 h-14 q-22 0-22-14z', fill: 'var(--fur)' }),
                sv('path', { d: 'M88 33 q7-11 16-10 q8 1 11 11 q9 2 9 6 q-2 6-12 6 h-15 q-11 0-13-7 q2-3 4-6 z', fill: '#ffffff' }),
                sv('path', { d: 'M98 17 l4 9 l5-7 z', fill: 'var(--fur2)' }),
                sv('ellipse', { cx: '122', cy: '37', rx: '3.4', ry: '2.8', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M110 44 q3 3 6 0', fill: 'none', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-poodle' }, [
                sv('path', { 'class': 'ol', d: 'M78 35 q0-16 17-16 q14 0 17 13 q10 2 10 9 q0 7-11 7 h-15 q-18 0-18-13 z', fill: 'var(--fur)' }),
                sv('path', { 'class': 'ol', d: 'M82 22 C79 11, 90 5, 98 10 C105 5, 117 11, 112 22 C104 20, 90 20, 82 22 Z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '119', cy: '38', rx: '3.2', ry: '2.6', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M109 44 q2 3 5 1', fill: 'none', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-dachshund' }, [
                sv('path', { 'class': 'ol', d: 'M77 33 q0-16 17-16 q13 0 17 12 l14 5 q5 3 2 9 q-3 5-13 5 h-19 q-18 0-18-15 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M104 38 q10 0 19 3 q-2 5-11 5 h-12 q-4-3 4-8 z', fill: 'var(--belly)' }),
                sv('circle', { cx: '102', cy: '23', r: '1.8', fill: 'var(--belly)' }),
                sv('ellipse', { cx: '126', cy: '38', rx: '3.3', ry: '2.6', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M113 44 q3 2 6 0', fill: 'none', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'an-el an-dhead-pug' }, [
                sv('path', { 'class': 'ol', d: 'M77 33 q0-18 19-18 q18 0 21 15 q3 7-1 13 q-4 6-15 6 h-8 q-16 0-16-16 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M95 19 q5-2 10 0 M96 22 q4-1 8 0', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M106 31 q9 0 12 6 q1 7-6 10 h-8 q-5-4-3-11 q1-4 5-5 z', fill: '#262626' }),
                sv('path', { d: 'M111 44 q3 7 6 1 q1-2-1-3 z', fill: '#fb7185', stroke: '#1f1f1f', 'stroke-width': '1.3' }),
                sv('ellipse', { cx: '116', cy: '37', rx: '3.2', ry: '2.5', fill: '#111111' })
              ]),

              // --- CAT HEADS ---
              sv('g', { 'class': 'an-el an-chead-std' }, [
                sv('path', { 'class': 'ol', d: 'M78 34 q0-18 19-18 q18 0 21 15 q4 5 1 11 q-4 7-15 7 h-10 q-16 0-16-15 z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '107', cy: '41', rx: '10', ry: '7', fill: 'var(--belly)' }),
                sv('path', { 'class': 'tabby-stripes', d: 'M92 18 v5 M97 17 v6 M102 18 v5', stroke: 'var(--fur2)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                sv('path', { 'class': 'calico-patches', d: 'M82 22 q8-6 15-4 l-3 10 q-8 1-12-6 z', fill: '#262626' }),
                sv('polygon', { points: '112,37 117,37 114.5,41', fill: '#f472b6', stroke: '#1f1f1f', 'stroke-width': '1.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M109 44 q3 3 5.5 0 q2.5 3 4.5 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M102 39 l-12-2 M102 42 l-12 2 M118 39 l10-2 M118 42 l10 2', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'an-el an-chead-bsh' }, [
                sv('path', { 'class': 'ol', d: 'M75 35 C75 16, 94 13, 106 16 C117 19, 122 30, 120 40 C118 49, 108 51, 97 51 C82 51, 75 45, 75 35 Z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '106', cy: '43', rx: '11', ry: '6.5', fill: 'var(--belly)', opacity: '0.65' }),
                sv('polygon', { points: '111,37 116,37 113.5,40.5', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '1.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M108 43.5 q3 3 5.5 0 q2.5 3 4.5 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M101 40 l-11-1 M101 43 l-11 2 M118 39 l9-1 M118 42 l9 2', stroke: '#1f1f1f', 'stroke-width': '1.4', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'an-el an-chead-siamese' }, [
                sv('path', { 'class': 'ol', d: 'M78 33 q1-16 19-16 q17 0 21 15 q5 5 2 10 q-4 6-14 6 h-12 q-16 0-16-15 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M98 25 q14-3 20 8 q4 6 0 11 q-6 4-15 3 q-8-2-9-11 q-1-7 4-11 z', fill: 'var(--fur2)' }),
                sv('polygon', { points: '114,37 119,37 116.5,40.5', fill: '#1f1f1f' }),
                sv('path', { d: 'M110 43 q3 3 5.5 0 q2.5 3 4.5 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.9', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M103 39 l-12-2 M103 42 l-12 2 M120 39 l10-2 M120 42 l10 2', stroke: '#1f1f1f', 'stroke-width': '1.4', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'an-el an-chead-mainecoon' }, [
                sv('path', { 'class': 'ol', d: 'M75 34 q1-18 21-18 q18 0 22 15 q6 5 2 12 q-4 7-16 7 h-12 q-17 0-17-16 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M79 41 l-6 3 l5 3', fill: 'var(--fur)', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('ellipse', { cx: '108', cy: '42', rx: '11', ry: '6.8', fill: 'var(--belly)' }),
                sv('path', { 'class': 'tabby-stripes', d: 'M92 18 v5 M97 17 v6 M102 18 v5', stroke: 'var(--fur2)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                sv('polygon', { points: '113,37 118,37 115.5,41', fill: '#d97777', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                sv('path', { d: 'M109 44 q3 3 6 0 q2.5 3 5 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M102 39 l-13-2 M102 42 l-13 2 M119 39 l11-2 M119 42 l11 2', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'an-el an-chead-persian' }, [
                sv('path', { 'class': 'ol', d: 'M74 35 C72 18, 90 12, 104 15 C117 17, 122 29, 118 40 C120 48, 108 52, 97 51 C82 53, 72 46, 74 35 Z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '112', cy: '34', rx: '2.6', ry: '1.8', fill: '#f472b6', stroke: '#1f1f1f', 'stroke-width': '1.1' }),
                sv('path', { d: 'M107 40 q3 3 5 0 q2 3 4 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.9', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M101 38 l-11-1 M101 41 l-11 2 M117 38 l9-1 M117 41 l9 2', stroke: '#94a3b8', 'stroke-width': '1.3', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'an-el an-chead-sphynx' }, [
                sv('path', { 'class': 'ol', d: 'M78 33 q1-16 19-16 q17 0 21 15 q4 5 1 10 q-4 6-14 6 h-11 q-16 0-16-15 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M95 19 q5-2 10 0 M96 22 q4-1 8 0 M88 34 q3 4 1 8', fill: 'none', stroke: 'var(--fur2)', 'stroke-width': '1.6', 'stroke-linecap': 'round' }),
                sv('polygon', { points: '113,37 118,37 115.5,40.5', fill: '#e08d99', stroke: '#1f1f1f', 'stroke-width': '1.1' }),
                sv('path', { d: 'M110 43 q3 3 5.5 0 q2 3 4 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.9', 'stroke-linecap': 'round' })
              ]),

              sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                sv('path', { 'class': 'ol', d: 'M78 34 q0-18 18-18 q19 0 21 17 q2 15-16 16 h-8 q-15 0-15-15 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M94 16 q3-7 8-4 q-1 3 3 4', fill: 'var(--fur)', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M95 23 q6-5 13 0 q7 4 7 13 q0 11-11 11 q-12 0-12-10 q0-9 3-14 z', fill: 'var(--accent)' }),
                sv('circle', { cx: '110', cy: '37', r: '1.3', fill: '#1f1f1f' }),
                sv('circle', { cx: '114', cy: '37', r: '1.3', fill: '#1f1f1f' }),
                sv('path', { d: 'M105 42 q5 4 10 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-20 20-20 q18 0 20 17 q2 15-16 17 h-9 q-15 0-15-14 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M108 42 q7 4 11 0 q-4 7-11 5 z', fill: '#fefce8', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('g', { 'class': 'trunk' }, [
                  sv('path', { d: 'M112 34 C126 34, 130 48, 122 54 C118 57, 113 53, 116 49', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '11.5', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M112 34 C126 34, 130 48, 122 54 C118 57, 113 53, 116 49', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '6', 'stroke-linecap': 'round' })
                ]),
                sv('path', { d: 'M102 44 q3 2 6 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
              ]),

              // --- FRONT EAR (Breed-specific!) ---
              sv('g', { 'class': 'ear earF' }, [
                sv('g', { 'class': 'an-el an-dear-corgi' }, [
                  sv('path', { 'class': 'ol', d: 'M94 19 C96 0, 108 -5, 112 16 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M99 15 C100 5, 106 3, 108 14 Z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dear-shiba' }, [
                  sv('path', { 'class': 'ol', d: 'M95 19 l4-14 l9 13 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M99 15 l2-7 l4 7 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dear-wolf' }, [
                  sv('path', { 'class': 'ol', d: 'M96 18 l4-19 l10 17 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M100 14 l2-9 l5 8 z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'an-el an-dear-flop' }, [
                  sv('path', { 'class': 'ol', d: 'M94 21 C82 22, 79 39, 88 42 C96 42, 99 30, 99 22 Z', fill: 'var(--ear)' }),
                  sv('circle', { 'class': 'spots', cx: '89', cy: '32', r: '3', fill: '#ffffff' })
                ]),
                sv('g', { 'class': 'an-el an-dear-longflop' }, [
                  sv('path', { 'class': 'ol', d: 'M95 21 C82 24, 79 47, 89 51 C97 51, 101 35, 100 22 Z', fill: 'var(--ear)' })
                ]),
                sv('g', { 'class': 'an-el an-dear-poodle' }, [
                  sv('path', { 'class': 'ol', d: 'M95 22 C83 22, 80 33, 84 39 C81 45, 92 48, 96 42 C100 37, 101 27, 99 22 Z', fill: 'var(--ear)' })
                ]),
                sv('g', { 'class': 'an-el an-dear-button' }, [
                  sv('path', { 'class': 'ol', d: 'M95 19 C85 18, 84 30, 92 31 C98 31, 100 24, 99 19 Z', fill: '#262626' })
                ]),
                sv('g', { 'class': 'an-el an-cear-std' }, [
                  sv('path', { 'class': 'ol', d: 'M97 19 l4-16 l10 14 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M100 15 l2-8 l5 7 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-small' }, [
                  sv('path', { 'class': 'ol', d: 'M96 19 q2-12 7-12 q5 0 7 11 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M99 16 q2-6 4-6 q3 0 4 6 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-fold' }, [
                  sv('path', { 'class': 'ol', d: 'M92 18 q4-7 13-4 q6 2 5 9 q-8-3-18-5 z', fill: 'var(--ear)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-tall' }, [
                  sv('path', { 'class': 'ol', d: 'M96 19 l6-22 l10 19 z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M99 16 l3-13 l5 11 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'an-el an-cear-lynx' }, [
                  sv('path', { 'class': 'ol', d: 'M96 19 l5-19 l10 17 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M99 15 l3-10 l5 9 z', fill: 'var(--accent)' }),
                  sv('path', { d: 'M101 0 l2-5 M102 1 l5-3', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' })
                ]),
                sv('g', { 'class': 'an-el an-cear-bat' }, [
                  sv('path', { 'class': 'ol', d: 'M94 21 C94 6, 102 -5, 111 -3 C118 -1, 116 14, 107 22 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M97 18 C98 8, 103 1, 108 2 C112 3, 111 12, 105 18 Z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                  sv('circle', { 'class': 'ol', cx: '89', cy: '28', r: '6.5', fill: 'var(--fur)' }),
                  sv('circle', { cx: '89', cy: '28', r: '3.4', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                  sv('path', { 'class': 'ol', d: 'M92 22 C76 16, 70 40, 84 48 C94 52, 98 38, 96 26 Z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M90 27 C80 24, 78 39, 85 43 C90 45, 93 36, 92 29 Z', fill: 'var(--accent)', opacity: '0.75' })
                ])
              ]),

              // --- EXPRESSIVE EYES (With breed-specific colored irises!) ---
              sv('ellipse', { 'class': 'eyeOpen eyeIris', cx: '104', cy: '29', rx: '4.1', ry: '4.4', fill: 'var(--eye, #1f1f1f)', stroke: '#1f1f1f', 'stroke-width': '1.3' }),
              sv('ellipse', { 'class': 'eyeOpen', cx: '104', cy: '29', rx: '2.5', ry: '3.2', fill: '#1f1f1f' }),
              sv('circle', { 'class': 'eyeOpen', cx: '105.2', cy: '27.8', r: '1.0', fill: '#fff' }),
              sv('path', { 'class': 'eyeShut ol', d: 'M101 30 q3 2 6 0', fill: 'none', 'stroke-width': '2.4' }),

              // Classic Accessories
              sv('g', { 'class': 'acc acc-collar' }, [
                sv('path', { d: 'M79 34 q3 10 5 18', stroke: '#dc2626', 'stroke-width': '5', fill: 'none', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '85', cy: '53', r: '2.6', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'acc acc-goldcollar' }, [
                sv('path', { d: 'M79 34 q3 10 5 18', stroke: '#eab308', 'stroke-width': '5', fill: 'none', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '85', cy: '53', r: '3', fill: '#fde68a', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'acc acc-bandana' }, [
                sv('path', { d: 'M78 36 l16 6 l-11 13 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '85', cy: '44', r: '1.2', fill: '#fff' }), sv('circle', { cx: '88', cy: '48', r: '1.2', fill: '#fff' })
              ]),
              sv('g', { 'class': 'acc acc-batik' }, [
                sv('path', { d: 'M78 36 l16 6 l-11 13 z', fill: '#92400e', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '84.5', cy: '43', r: '2.2', fill: 'none', stroke: '#fde68a', 'stroke-width': '1' }),
                sv('circle', { cx: '84.5', cy: '43', r: '.8', fill: '#14b8a6' }),
                sv('path', { d: 'M81 48.5 q2-2.4 4 0 q2 2.4 4 0', stroke: '#fbbf24', 'stroke-width': '1', fill: 'none' }),
                sv('circle', { cx: '90', cy: '43', r: '1', fill: '#fde68a' }), sv('circle', { cx: '84', cy: '51.5', r: '.9', fill: '#fde68a' })
              ]),
              sv('g', { 'class': 'acc acc-glasses', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2' }, [
                sv('circle', { cx: '104', cy: '29', r: '5.2' }), sv('path', { d: 'M109 28 h5 M99 28 l-8-3' })
              ]),
              sv('g', { 'class': 'acc acc-sunglasses' }, [
                sv('path', { d: 'M98 25 h13 q0 9-6 9 q-7 0-7-9z', fill: '#111', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M98 26 l-8-3', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-santa' }, [
                sv('path', { d: 'M86 15 q10-18 26-3 q-8-5-12 3 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M84 15 h30', stroke: '#fff', 'stroke-width': '5', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '86', cy: '5', r: '3.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.4' })
              ]),
              sv('g', { 'class': 'acc acc-postman' }, [
                sv('path', { d: 'M85 15 q12-15 27-1 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M108 13 q9-1 13 3 h-13z', fill: '#1e3a8a', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('rect', { x: '94', y: '6', width: '7', height: '4.5', rx: '1', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '.8' })
              ]),
              sv('g', { 'class': 'acc acc-party' }, [
                sv('path', { d: 'M90 15 l8-17 l8 17 z', fill: '#a855f7', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '98', cy: '-3', r: '2.6', fill: '#facc15' }),
                sv('path', { d: 'M93 9 h10', stroke: '#fde047', 'stroke-width': '2' })
              ]),

              // === SUPERHERO & VILLAIN HEADGEAR ===

              // 1. Iron Man
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q8 2 8 9 q0 8-12 8 h-16 q-18 0-18-13 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M96 17 q16 0 19 13 q6 2 6 8 q0 6-9 7 h-14 l-4-11 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M101 38 h13 l4 3', fill: 'none', stroke: '#7f1d1d', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 110,31 101,30', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' }),
                sv('line', { x1: '102', y1: '28.5', x2: '109', y2: '29', stroke: '#ffffff', 'stroke-width': '1.2' })
              ]),

              // 2. Hulk
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M82 18 l5-10 l5 6 l6-9 l5 8 l6-6 l3 10 q-15-3-30 1 z', fill: '#14532d', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 22 l12 4', stroke: '#14532d', 'stroke-width': '3.2', 'stroke-linecap': 'round' }),
                sv('rect', { x: '106', y: '41', width: '10', height: '4.5', rx: '1.5', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M109 41 v4.5 M113 41 v4.5', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),

              // 3. Thor (Glowing Storm Eyes + Winged Helm + Stormbreaker!)
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M80 22 q4-13 18-13 q13 0 16 11 h-34 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M88 18 l-15-13 l5 13 l-10-2 l11 8 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '104', cy: '29', r: '3.2', fill: '#7dd3fc' }),
                sv('g', {}, [
                  sv('path', { d: 'M115 54 L132 25', stroke: '#78350f', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M122 25 L139 18 Q144 29 134 38 L124 32 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                  sv('rect', { x: '119', y: '23', width: '7', height: '10', rx: '1.5', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.5', transform: 'rotate(-24 122 28)' }),
                  sv('path', { 'class': 'arc-glow', d: 'M129 22 l5 6 l-3 6', fill: 'none', stroke: '#38bdf8', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
                ])
              ]),

              // 4. Captain America
              sv('g', { 'class': 'acc acc-cap' }, [
                sv('path', { d: 'M80 23 q4-14 18-14 q14 0 17 13 h-35 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M85 18 l-8-6 l2 8 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                sv('text', { x: '101', y: '19', 'text-anchor': 'middle', 'font-size': '9', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#ffffff', text: 'A' })
              ]),

              // 5. Spider-Man
              sv('g', { 'class': 'acc acc-spidey' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 16 v31 M84 26 h32 M86 38 h28 M88 18 l20 26', stroke: '#1f1f1f', 'stroke-width': '1', opacity: '0.55' }),
                sv('path', { d: 'M99 24 q8-2 13 4 q-3 7-11 5 q-4-2-2-9 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
              ]),

              // 6. Ant-Man Helmet + Red Visor + Silver Antennae
              sv('g', { 'class': 'acc acc-antman' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q8 2 8 9 q0 8-12 8 h-16 q-18 0-18-13 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M88 16 h16 l4 9 h-22 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('ellipse', { 'class': 'arc-glow', cx: '107', cy: '28', rx: '7.5', ry: '4.2', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('rect', { x: '110', y: '37', width: '11', height: '7', rx: '2', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M95 16 q-6-12 4-15 M106 16 q4-12 12-10', fill: 'none', stroke: '#cbd5e1', 'stroke-width': '2.6', 'stroke-linecap': 'round' })
              ]),

              // 7. Moon Knight White Hood + Glowing Eyes + Crescent
              sv('g', { 'class': 'acc acc-moonknight' }, [
                sv('path', { d: 'M74 36 q0-23 23-23 q19 0 21 17 q6 4 4 11 q-3 7-14 7 h-16 q-18 0-18-12 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M95 20 q16 0 19 14 q0 10-12 11 h-8 q-6-10 1-25 z', fill: '#0f172a' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,27 111,26 109,31 101,30', fill: '#ffffff' }),
                sv('path', { d: 'M105 16 a3.5 3.5 0 1 0 0 6 a2.5 2.5 0 1 1 0-6 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '0.9' })
              ]),

              // 8. Wolverine Iconic Pointed Cowl Mask
              sv('g', { 'class': 'acc acc-wolverine' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 7 h-16 q-6 8-14 8 h-14 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                // Pointed black cowl fins sweeping back!
                sv('path', { d: 'M96 22 L76 4 L86 24 L112 28 L108 35 L90 32 Z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '100,26 110,27 109,31 101,30', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('rect', { x: '107', y: '41', width: '10', height: '4', rx: '1.5', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.3' })
              ]),

              // 9. Doctor Strange Silver Temples & Goatee
              sv('g', { 'class': 'acc acc-strange' }, [
                sv('path', { d: 'M82 22 q6-11 20-9 q8 1 11 8 q-12-4-22 1 z', fill: '#1f2937', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M86 20 q4-4 8-2', stroke: '#e2e8f0', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M107 44 q5 4 9 0', fill: 'none', stroke: '#1f2937', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
              ]),

              // 10. Black Panther Sleek Vibranium Mask
              sv('g', { 'class': 'acc acc-panther' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#18181b', stroke: '#09090b', 'stroke-width': '2.6' }),
                sv('path', { d: 'M84 19 l-2-14 l12 9 z M98 18 l4-14 l9 13 z', fill: '#18181b', stroke: '#9333ea', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { 'class': 'panther-vein', d: 'M86 24 l10 4 M88 33 l12 2', stroke: '#9333ea', 'stroke-width': '1.5' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 109,31 101,30', fill: '#e9d5ff' })
              ]),

              // 11. Green Lantern Iconic Emerald Domino Mask + Glowing Eyes
              sv('g', { 'class': 'acc acc-greenlantern' }, [
                sv('path', { d: 'M92 25 q7-3 22 0 q2 4-1 8 q-7 2-18 0 q-4-3-3-8 z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26.5 110,27.2 109,31 101,30.3', fill: '#bbf7d0', stroke: '#14532d', 'stroke-width': '0.9' })
              ]),

              // 12. Shang-Chi Martial Arts Hair Crest & Crimson-Gold Band
              sv('g', { 'class': 'acc acc-shangchi' }, [
                sv('path', { d: 'M82 22 q4-9 14-8 l5-5 l4 5 q7-1 10 6 q-12-4-23-1 q-5 1-10 3 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M81 22 q16-4 32 0', fill: 'none', stroke: '#dc2626', 'stroke-width': '2.8', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M81 22 l-9 3 M82 23 l-7 6', fill: 'none', stroke: '#dc2626', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '101', cy: '20.5', r: '2', fill: '#fde047', stroke: '#9a3412', 'stroke-width': '0.8' })
              ]),

              // 13. Scarlet Witch Iconic Crimson Tiara Crown + Glowing Chaos Eyes
              sv('g', { 'class': 'acc acc-scarletwitch' }, [
                // Auburn-crimson flowing hair crest
                sv('path', { d: 'M76 28 q2-15 20-15 q13 0 18 9 q-16-3-28 5 q-5 4-10 1 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Iconic M-shaped Scarlet Witch Crown!
                sv('path', { d: 'M86 22 L95 7 L102 16 L110 6 L115 21 Q102 18 86 22 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M95 11 L102 17 L109 10', fill: 'none', stroke: '#fca5a5', 'stroke-width': '1.2' }),
                sv('circle', { 'class': 'arc-glow', cx: '104', cy: '29', r: '2.8', fill: '#ef4444' })
              ]),

              // 14. Mr. Fantastic Silver-White Temples
              sv('g', { 'class': 'acc acc-mrfantastic' }, [
                sv('path', { d: 'M82 22 q6-11 20-9 q8 1 11 8 q-12-4-22 1 z', fill: '#1f2937', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M85 20 q5-4 10-2', stroke: '#f8fafc', 'stroke-width': '3.2', 'stroke-linecap': 'round' })
              ]),

              // 15. Invisible Woman Golden-Blonde Hair Sweep
              sv('g', { 'class': 'acc acc-invisiblewoman' }, [
                sv('path', { d: 'M78 25 q3-14 21-13 q11 1 15 9 q-14-4-26 3 q-5 3-10 1 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' })
              ]),

              // 16. Human Torch Blazing Flame Crown + White-Hot Eyes
              sv('g', { 'class': 'acc acc-humantorch' }, [
                sv('path', { 'class': 'arc-glow', d: 'M82 19 Q80 6 89 11 Q93 -2 100 9 Q106 -1 110 11 Q117 7 114 20 Q98 16 82 19 Z', fill: '#fef08a', stroke: '#dc2626', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '104', cy: '29', r: '3', fill: '#ffffff' })
              ]),

              // 17. The Thing Craggy Stone Brow Ridge
              sv('g', { 'class': 'acc acc-thing' }, [
                sv('path', { d: 'M88 21 q10-5 24 1 l-2 5 q-11-3-22-1 z', fill: '#c2410c', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M96 19 v5 M104 19 v5', stroke: '#7c2d12', 'stroke-width': '1.6' })
              ]),

              // VILLAIN 1: Doctor Doom Green Hood + Iron Mask
              sv('g', { 'class': 'acc acc-doom' }, [
                sv('path', { d: 'M74 36 q0-23 23-23 q19 0 21 17 q6 4 4 11 q-3 7-14 7 h-16 q-18 0-18-12 z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M94 19 q17 0 20 14 q2 10-10 12 h-10 q-4-12 0-26 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M106 37 h10 M107 40 h8', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 109,31 101,30', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1.1' })
              ]),

              // VILLAIN 2: Ultron Chrome Mask + Jagged Red Eyes & Grille
              sv('g', { 'class': 'acc acc-ultron' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q8 2 8 9 q0 8-12 8 h-16 q-18 0-18-13 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M82 28 l-8-6 l2 10 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '99,24 112,27 110,32 100,29', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.2' }),
                sv('path', { 'class': 'arc-glow', d: 'M104 37 l4 5 l4-4 l4 4 l3-4', fill: 'none', stroke: '#ef4444', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
              ]),

              // VILLAIN 3: Thanos Gold Helmet + Purple Ridged Chin
              sv('g', { 'class': 'acc acc-thanos' }, [
                sv('path', { d: 'M78 24 q4-15 20-15 q15 0 18 13 h-38 z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 9 v14', stroke: '#a16207', 'stroke-width': '3' }),
                sv('path', { d: 'M97 23 l13 3', stroke: '#581c87', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                // Iconic purple chin ridges!
                sv('path', { d: 'M108 42 v6 M112 42 v6 M116 42 v5', stroke: '#581c87', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
              ]),

              // VILLAIN 4: Galactus Towering Twin-Horned Cosmic Helmet!
              sv('g', { 'class': 'acc acc-galactus' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#a21caf', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Towering twin Galactus horns!
                sv('path', { d: 'M84 22 L72 -14 L84 -14 L92 16 Z', fill: '#c026d3', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M100 18 L108 -14 L120 -14 L112 22 Z', fill: '#c026d3', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('rect', { x: '94', y: '22', width: '22', height: '16', rx: '4', fill: '#f0abfc', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,26 110,31 101,31', fill: '#ffffff', stroke: '#c026d3', 'stroke-width': '1.4' })
              ]),

              // VILLAIN 5: Loki Iconic Sweeping Golden Horned Helmet + Chitauri Scepter!
              sv('g', { 'class': 'acc acc-loki' }, [
                // Sleek jet-black Asgardian hair underneath helmet
                sv('path', { d: 'M75 30 q-2-15 18-16 q14-1 20 8 q-15-4-27 5 q-5 4-11 3 z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Iconic sweeping twin golden horns arching high & forward!
                sv('path', { d: 'M90 16 C79 3, 83 -14, 99 -18 C92 -8, 93 4, 98 14 Z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M102 15 C106 0, 120 -13, 132 -12 C121 -4, 114 6, 111 17 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                // Golden brow crown & cheek guards
                sv('path', { d: 'M82 22 q16-10 33-1 l-2 5 q-15-6-30 1 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '101,15 106,20 101,25 96,20', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                // Glowing Chitauri Scepter with Cyan Mind Stone held at side!
                sv('g', {}, [
                  sv('path', { d: 'M113 55 L127 24', stroke: '#eab308', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M122 28 C126 16, 134 15, 135 23 C133 27, 129 29, 125 29 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linejoin': 'round' }),
                  sv('circle', { 'class': 'arc-glow', cx: '129', cy: '23', r: '3.6', fill: '#38bdf8', stroke: '#e0f2fe', 'stroke-width': '1.2' })
                ])
              ]),

              // VILLAIN 6: Darkseid Ribbed Stone Helm + Blazing Red Omega Eyes!
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M77 34 q0-19 20-19 q17 0 19 15 q6 2 6 9 q0 8-12 8 h-16 q-17 0-17-13 z', fill: '#64748b', stroke: '#0f172a', 'stroke-width': '2.6' }),
                sv('path', { d: 'M77 28 q3-15 21-15 q14 0 18 11 l-6 5 q-10-6-23-2 l-4 14 l-6-3 z', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 20 l4 3 M108 40 h10 M111 43 v4 M115 43 v4', stroke: '#334155', 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,27 110,32 101,31', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.3' }),
                sv('line', { x1: '102', y1: '29', x2: '110', y2: '29.5', stroke: '#fef08a', 'stroke-width': '1.4' })
              ]),

              // --- MOUTH ITEMS ---
              sv('g', { 'class': 'm-ball acc' }, [sv('circle', { cx: '124', cy: '47', r: '5.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })]),
              sv('g', { 'class': 'm-bone acc' }, [
                sv('path', { d: 'M115 46 h12', stroke: '#fff', 'stroke-width': '4', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '115', cy: '44', r: '2.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '115', cy: '48', r: '2.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '127', cy: '44', r: '2.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '127', cy: '48', r: '2.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),
              sv('g', { 'class': 'm-trophy acc' }, [
                sv('path', { d: 'M117 40 h11 v4 q0 6-5.5 6 q-5.5 0-5.5-6z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M122 50 v4 M118 55 h9', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'm-lantern acc' }, [
                sv('path', { d: 'M122 38 v3', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('ellipse', { cx: '122', cy: '47', rx: '6', ry: '6.5', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M118 41 h8 M118 53 h8', stroke: '#facc15', 'stroke-width': '2' }),
                sv('path', { d: 'M122 54 v4', stroke: '#facc15', 'stroke-width': '1.5' })
              ]),
              sv('g', { 'class': 'm-ketupat acc' }, [
                sv('path', { d: 'M122 39 l7 8 l-7 8 l-7-8z', fill: '#65a30d', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M118 43 l8 8 M126 43 l-8 8', stroke: '#d9f99d', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'm-lamp acc' }, [
                sv('path', { d: 'M114 52 q8 6 16 0 z', fill: '#c2410c', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M122 51 q-3-5 0-9 q3 4 0 9z', fill: '#f59e0b' })
              ]),
              sv('g', { 'class': 'm-flag acc' }, [
                sv('path', { d: 'M117 56 v-20', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('rect', { x: '117', y: '36', width: '12', height: '8', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('path', { d: 'M117 37.5 h12 M117 40 h12 M117 42.5 h12', stroke: '#dc2626', 'stroke-width': '1' }),
                sv('rect', { x: '117', y: '36', width: '5', height: '4', fill: '#1d4ed8' }),
                sv('circle', { cx: '119.5', cy: '38', r: '1', fill: '#facc15' })
              ]),
              sv('g', { 'class': 'm-cup acc' }, [
                sv('path', { d: 'M116 40 h12 l-1.6 15 h-8.8z', fill: '#d6a46a', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M116.4 42.6 h11.2', stroke: '#fef3c7', 'stroke-width': '3' }),
                sv('path', { d: 'M119.5 37 q1.2-3 0-5.5 M124 37 q1.2-3 0-5.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
              ]),
              sv('g', { 'class': 'm-kopi acc' }, [
                sv('path', { d: 'M115 44 h12 v7 q0 4-6 4 q-6 0-6-4z', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M127 46 q4 0 4 3 q0 3-4 3', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('ellipse', { cx: '121', cy: '44.6', rx: '5.4', ry: '1.3', fill: '#5b3416' }),
                sv('path', { d: 'M119 41 q1-2.5 0-4.5 M123 41 q1-2.5 0-4.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
              ])
              ])
            ])
          ])
        ])
      ])
    ]);
  }

  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var DAY = 864e5, HOUR = 36e5;
  var STORAGE_KEY = 'puppyCompanion';
  var HOSTNAME = (window.location && window.location.hostname) || 'local';

  // Default friend templates when increasing friend count
  var FRIEND_PRESETS = [
    { name: 'Luna',  species: 'cat',      breed: 'bsh',      outfit: 'auto', size: 95 },
    { name: 'Momo',  species: 'monkey',   breed: 'capuchin', outfit: 'auto', size: 95 },
    { name: 'Dumbo', species: 'elephant', breed: 'grey',     outfit: 'auto', size: 95 },
    { name: 'Max',   species: 'dog',      breed: 'husky',    outfit: 'auto', size: 95 },
    { name: 'Mochi', species: 'cat',      breed: 'calico',   outfit: 'auto', size: 95 }
  ];

  // ---------- state ----------
  var P = {
    on: true, name: '', species: 'dog', breed: 'corgi', outfit: 'auto', size: 100, calm: false, sound: false,
    friend: false, friendCount: 0, friends: [], kennel: false, hydrate: true, sitePrefs: {},
    happy: 75, lastTreat: 0, treatDay: '', treats: 0, plays: 0, learned: [],
    lastSeen: 0, streak: 0, playDay: '', seen: {},
    focusMode: '', focusEnd: 0
  };

  var selectedIdx = 0; // 0 = Main pet, 1..N = Friends

  function ensureFriendsArray() {
    if (!Array.isArray(P.friends)) P.friends = [];
    var cnt = Math.max(0, Math.min(5, Number(P.friendCount) || (P.friend ? 1 : 0)));
    P.friendCount = cnt;
    P.friend = cnt > 0;
    while (P.friends.length < cnt) {
      var pr = FRIEND_PRESETS[P.friends.length % FRIEND_PRESETS.length];
      P.friends.push({ name: pr.name, species: pr.species, breed: pr.breed, outfit: pr.outfit, size: pr.size });
    }
    if (selectedIdx > cnt) selectedIdx = 0;
  }

  function getCfg(idx) {
    if (idx === 0) return P;
    ensureFriendsArray();
    return P.friends[idx - 1] || P;
  }

  function activeDog() {
    return dogs[selectedIdx] || dog;
  }

  function petName(d) {
    if (!d) return 'Puppy';
    var cfg = getCfg(d.cfgIdx);
    return cfg.name ? cfg.name : spMetaOf(cfg.species || 'dog').label;
  }

  function sitePref() {
    if (!P.sitePrefs || typeof P.sitePrefs !== 'object') P.sitePrefs = {};
    return P.sitePrefs[HOSTNAME] || {};
  }
  function isVisibleHere() { return P.on && !sitePref().mute; }
  function isCalmHere() { return !!(P.calm || sitePref().calm || P.focusMode === 'focus'); }

  function loadLocalFallback() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') for (var k0 in saved) P[k0] = saved[k0];
    } catch (e) {}
  }

  var saveT = 0;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          var obj = {}; obj[STORAGE_KEY] = P;
          chrome.storage.local.set(obj);
        }
      } catch (e) {}
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(P)); } catch (e) {}
    }, 300);
  }

  function dayStr(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function ymd(t) { var x = new Date(t); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function level() { return P.plays < 10 ? 1 : P.plays < 30 ? 2 : P.plays < 70 ? 3 : 4; }
  function played(n) {
    P.plays += n || 1; P.happy = Math.min(100, P.happy + 3);
    var today = dayStr();
    if (P.playDay !== today) { P.streak = P.playDay === dayStr(Date.now() - DAY) ? P.streak + 1 : 1; P.playDay = today; }
    save();
  }
  var TRICK_NAMES = { sit: 'Sit', down: 'Lie down', roll: 'Roll over', jump: 'Jump', bow: 'Play bow', highfive: 'High five', spin: 'Spin', backflip: 'Backflip', belly: 'Belly up' };
  function learn(t) { if (P.learned.indexOf(t) < 0) { P.learned.push(t); save(); return true; } return false; }

  // ---------- Sound Synth ----------
  var actx = null;
  function sound(kind) {
    if (!P.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      if (kind === 'squeak') { o.type = 'sine'; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(1700, t + .12); g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.start(t); o.stop(t + .17); }
      else if (kind === 'meow') { o.type = 'triangle'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(940, t + .11); o.frequency.exponentialRampToValueAtTime(560, t + .26); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.start(t); o.stop(t + .29); }
      else if (kind === 'trumpet') { o.type = 'sawtooth'; o.frequency.setValueAtTime(240, t); o.frequency.exponentialRampToValueAtTime(580, t + .16); o.frequency.exponentialRampToValueAtTime(420, t + .3); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .32); o.start(t); o.stop(t + .33); }
      else if (kind === 'crunch') { o.type = 'square'; o.frequency.setValueAtTime(180, t); g.gain.setValueAtTime(.04, t); g.gain.exponentialRampToValueAtTime(.001, t + .08); o.start(t); o.stop(t + .09); }
      else if (kind === 'chime') { o.type = 'sine'; o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + .22); g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.start(t); o.stop(t + .3); }
      else if (kind === 'clang') { o.type = 'square'; o.frequency.setValueAtTime(1150, t); o.frequency.exponentialRampToValueAtTime(340, t + .11); g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .13); o.start(t); o.stop(t + .14); }
      else if (kind === 'snikt') { o.type = 'sawtooth'; o.frequency.setValueAtTime(2200, t); o.frequency.exponentialRampToValueAtTime(750, t + .14); g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.start(t); o.stop(t + .17); }
      else if (kind === 'powerup') { o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1320, t + .38); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .42); o.start(t); o.stop(t + .43); }
      else if (kind === 'laser') { o.type = 'sawtooth'; o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(180, t + .34); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .36); o.start(t); o.stop(t + .37); }
      else if (kind === 'smash') { o.type = 'sawtooth'; o.frequency.setValueAtTime(135, t); o.frequency.exponentialRampToValueAtTime(36, t + .4); g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .44); o.start(t); o.stop(t + .45); }
      else if (kind === 'thunder') { o.type = 'square'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(42, t + .46); g.gain.setValueAtTime(.11, t); g.gain.exponentialRampToValueAtTime(.001, t + .48); o.start(t); o.stop(t + .5); }
      else if (kind === 'snap') { o.type = 'triangle'; o.frequency.setValueAtTime(1600, t); o.frequency.exponentialRampToValueAtTime(90, t + .22); g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + .26); o.start(t); o.stop(t + .27); }
      else if (kind === 'portal') { o.type = 'sine'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(860, t + .22); o.frequency.exponentialRampToValueAtTime(280, t + .42); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.start(t); o.stop(t + .46); }
      else { o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(230, t + .13); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.start(t); o.stop(t + .19); }
    } catch (e) {}
  }

  // ---------- Companion Class ----------
  function Dog(opt) {
    var d = this;
    d.main = !!opt.main; d.cfgIdx = opt.cfgIdx || 0;
    d.W = 86; d.H = 54; d.x = opt.x || 60; d.y = 0; d.vx = 0; d.vy = 0; d.face = 1; d.tilt = 0;
    d.cls = ''; d.until = 0; d.goal = null; d.goalY = null; d.speed = 0; d.onArrive = null; d.hold = false; d.offOk = false;
    d.follow = false; d.followEnd = 0; d.petting = false; d.tugging = false; d.dangling = false;
    d.flying = false; d.suitBusy = false; d.swinging = null; d.scaleMult = 1; d.targetScale = 1; d.antMode = 'normal';
    d.extra = {}; d.mouth = ''; d.hat = ''; d.body = ''; d.collar = ''; d.eyes = ''; d.hero = '';
    d.bub = el('span', { cls: 'bubble' });
    d.hearts = el('span', { cls: 'hearts' });
    d.svg = buildAnimalSvg();
    d.webLine = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#f8fafc', 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0' });
    webSvg.appendChild(d.webLine);
    d.el = el('div', { cls: 'pup' }, [
      el('span', { cls: 'pupSelDot' }),
      d.bub, d.hearts,
      el('span', { cls: 'zz', text: 'z z' }),
      el('span', { cls: 'cloud', text: '\u2601' }),
      d.svg
    ]);
    d.shadow = el('div', { cls: 'pupShadow' });
    layer.appendChild(d.shadow);
    layer.appendChild(d.el);
    d.species = opt.species || 'dog';
    d.breed = opt.breed || 'corgi';
    d.basePct = opt.size || 100;
  }
  Dog.prototype.destroy = function () {
    clearTimeout(this.actT);
    clearTimeout(this.clickWait);
    if (this.el.parentNode) this.el.remove();
    if (this.shadow.parentNode) this.shadow.remove();
    if (this.webLine.parentNode) this.webLine.remove();
  };
  Dog.prototype.size = function (pct) {
    var mult = this.scaleMult || 1;
    this.basePct = pct || 100;
    this.W = Math.round(86 * this.basePct * mult / 100);
    this.H = Math.round(54 * this.basePct * mult / 100);
    this.el.style.width = this.W + 'px';
    this.el.style.height = this.H + 'px';
    if (this.bub) this.bub.style.bottom = (this.H + 8) + 'px';
  };
  Dog.prototype.set = function (cls) { this.cls = cls; this.paint(); };
  Dog.prototype.flag = function (name, on) { if (on) this.extra[name] = 1; else delete this.extra[name]; this.paint(); };
  Dog.prototype.paint = function () {
    var c = 'pup sp-' + (this.species || 'dog') + ' br-' + this.breed + ' ' + this.cls + (this.face < 0 ? ' flipped' : '');
    if (this.flying) c += ' flying';
    if (dogs.length > 1 && this.cfgIdx === selectedIdx) c += ' selected-pet';
    if (this.hero) c += ' hero-active';
    for (var k in this.extra) c += ' ' + k;
    if (this.mouth) c += ' m-' + this.mouth;
    if (this.hat) c += ' a-' + this.hat;
    if (this.body) c += ' a-' + this.body;
    if (this.collar) c += ' a-' + this.collar;
    if (this.eyes) c += ' a-' + this.eyes;
    if (this.hero) c += ' a-' + this.hero;
    if (this.chubby) c += ' chubby';
    if (this.el.className !== c) this.el.className = c;
  };
  Dog.prototype.once = function (cls) {
    var d = this; delete d.extra[cls]; d.paint(); void d.el.offsetWidth; d.flag(cls, true);
    setTimeout(function () { d.flag(cls, false); }, 1100);
  };
  Dog.prototype.say = function (text, ms) {
    var b = this.bub; b.textContent = text; b.style.setProperty('--bt', ((ms || 1700) / 1000) + 's');
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  };
  Dog.prototype.love = function (n, symbol, cls) {
    for (var k = 0; k < (n || 1); k++) {
      var h = el('i', { cls: cls || '', text: symbol || '❤' });
      h.style.left = (Math.random() * 30 - 12) + 'px'; h.style.animationDelay = (k * .16) + 's';
      this.hearts.appendChild(h);
      setTimeout(function (node) { return function () { if (node.parentNode) node.parentNode.removeChild(node); }; }(h), 1400 + k * 160);
    }
  };
  Dog.prototype.goTo = function (x, speed, then, cls) {
    this.goal = x; this.goalY = null; this.speed = speed || 200; this.onArrive = then || null; this.hold = true;
    this.set(cls || (this.speed > 120 ? 'run' : 'walk'));
  };
  Dog.prototype.flyTo = function (x, y, speed, then) {
    this.flying = true;
    this.goal = x; this.goalY = y; this.speed = speed || 290; this.onArrive = then || null; this.hold = true;
    this.set('look');
  };
  Dog.prototype.act = function (cls, ms, then) {
    var d = this; d.goal = null; d.goalY = null; d.hold = true; d.set(cls);
    clearTimeout(d.actT); d.actT = setTimeout(function () { d.hold = false; d.until = 0; if (then) then(); }, ms);
  };
  Dog.prototype.hop = function (v) { if (this.y === 0) this.vy = v || (this.hero === 'hulk' || this.hero === 'thanos' || this.hero === 'darkseid' ? 500 : 330); };
  Dog.prototype.centerX = function () { return this.x + this.W / 2; };
  Dog.prototype.screenCenterY = function () { return window.innerHeight - 2 - this.y - this.H / 2; };
  Dog.prototype.draw = function () {
    this.el.style.transform = 'translate(' + this.x.toFixed(1) + 'px,' + (-this.y).toFixed(1) + 'px)';
    var tf = this.face < 0 ? 'scaleX(-1)' : '';
    if (Math.abs(this.tilt) > 0.4) tf += (tf ? ' ' : '') + 'rotate(' + this.tilt.toFixed(1) + 'deg)';
    this.svg.style.transform = tf;
    this.paint();
    this.shadow.style.transform = 'translateX(' + (this.x + this.W * .2).toFixed(1) + 'px)';
    this.shadow.style.width = Math.max(14, this.W * .58 - this.y * .12) + 'px';
    this.shadow.style.opacity = String(Math.max(0.08, 1 - this.y / 480));
  };

  var dogs = [], dog = null;

  function W() { return window.innerWidth || 800; }
  function H() { return window.innerHeight || 600; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function hourNow() { var t = new Date(); return t.getHours() + t.getMinutes() / 60; }
  function carry(dd, what) { dd.carrying = true; dd.mouth = what; dd.paint(); }
  function unCarry(dd) { dd.carrying = false; dd.mouth = dd.baseMouth || ''; dd.paint(); }

  // ---------- festivals & outfits (works per-pet!) ----------
  function festival() {
    var t = new Date(), m = t.getMonth() + 1, dd = t.getDate(), y = t.getFullYear();
    var md = m * 100 + dd;
    if (md >= 1215 && md <= 1226) return { hat: 'santa', say: 'Merry Christmas!' };
    if (md >= 1231 || md <= 102) return { hat: 'party', say: 'Happy New Year!', fireworks: true };
    if (y === 2027 && md >= 201 && md <= 220) return { mouth: 'lantern', say: 'Gong Xi Fa Cai!' };
    if (y === 2027 && md >= 305 && md <= 320) return { mouth: 'ketupat', say: 'Selamat Hari Raya!' };
    if ((y === 2027 && md >= 1024 && md <= 1031) || (y === 2028 && md >= 1012 && md <= 1019)) return { mouth: 'lamp', say: 'Happy Deepavali!' };
    if (md >= 825 && md <= 831) return { mouth: 'flag', say: 'Selamat Hari Merdeka!' };
    if (md >= 914 && md <= 916) return { mouth: 'flag', say: 'Happy Malaysia Day!' };
    return null;
  }
  function night() { var h = hourNow(); return h >= 19.5 || h < 7; }

  function updateHeroBadge() {
    var ad = activeDog();
    var cfg = ad ? getCfg(ad.cfgIdx) : P;
    if (isSuper(cfg.outfit) && isVisibleHere()) {
      heroBadge.textContent = SUPER_OUTFITS[cfg.outfit].btn;
      heroBadge.classList.add('show');
    } else {
      heroBadge.classList.remove('show');
    }
  }

  function dressPet(d, skipScaleSnap) {
    if (!d) return;
    var cfg = getCfg(d.cfgIdx);
    var out = cfg.outfit || 'auto';
    var f = festival(), dom = new Date().getDate();
    var hat = '', mouth = '', body = '', eyes = '', collar = (d.main && level() >= 4) ? 'goldcollar' : '', hero = '';
    if (isSuper(out)) {
      hero = out;
      collar = '';
    } else if (out === 'auto') {
      if (f) { hat = f.hat || ''; mouth = f.mouth || ''; }
      if (!hat && dom === 1) hat = 'postman';
      if (!f && new Date().getDay() === 5) collar = 'batik';
    } else if (out === 'santa' || out === 'party' || out === 'postman') hat = out;
    else if (out === 'batik') collar = 'batik';
    else if (out === 'raincoat') body = out;
    else if (out === 'bandana') { body = ''; collar = 'bandana'; }
    else if (out === 'collar') collar = collar || 'collar';
    else if (out === 'glasses' || out === 'sunglasses') eyes = out;
    if (P.focusMode === 'focus' && !hero) eyes = 'glasses';

    d.species = cfg.species || 'dog';
    d.breed = normalizeBreed(d.species, cfg.breed);
    cfg.breed = d.breed;
    d.hat = hat; d.body = body; d.eyes = eyes; d.collar = collar; d.hero = hero;
    if (!d.carrying) d.mouth = mouth;
    d.baseMouth = mouth;
    d.chubby = d.main && P.treats > 5;

    var baseScale = hero ? (SUPER_OUTFITS[hero].scale || 1) : (d.species === 'cat' && d.breed === 'mainecoon' ? 1.12 : 1);
    if (hero === 'antman') {
      baseScale = d.antMode === 'tiny' ? 0.42 : d.antMode === 'giant' ? 2.08 : 1;
    } else {
      d.antMode = 'normal';
    }
    d.targetScale = baseScale;
    if (!skipScaleSnap) {
      d.scaleMult = d.targetScale;
      d.size(cfg.size || P.size);
    }
    if (!hero || !SUPER_OUTFITS[hero].fly) {
      if (d.flying && !d.suitBusy) { d.flying = false; d.goalY = null; d.tilt = 0; }
    }
    d.paint();
  }

  function dressUpAll(skipScaleSnap) {
    dogs.forEach(function (d) { dressPet(d, skipScaleSnap); });
    updateHeroBadge();
  }

  // ---------- General & Super VFX Helpers ----------
  function confetti(x, y, n) {
    var cols = ['#f97316', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#a855f7'];
    for (var i = 0; i < (n || 34); i++) {
      var c = el('i', { cls: 'pupConf' });
      c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.background = pick(cols);
      c.style.setProperty('--dx', rnd(-140, 140) + 'px'); c.style.setProperty('--dy', rnd(-160, 40) + 'px'); c.style.setProperty('--rot', rnd(-540, 540) + 'deg');
      c.style.animationDelay = rnd(0, .15) + 's';
      fx.appendChild(c); setTimeout(function (node) { return function () { node.remove(); }; }(c), 2200);
    }
  }
  function fireworks(n) {
    var cols = ['#f97316', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#ef4444'];
    for (var b = 0; b < (n || 4); b++) {
      (function (b) {
        setTimeout(function () {
          var cx = rnd(80, W() - 80), cy = rnd(80, H() * .45), col = pick(cols);
          for (var i = 0; i < 26; i++) {
            var s = el('i', { cls: 'pupSpark' }), a = i / 26 * Math.PI * 2, r = rnd(60, 110);
            s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.background = col;
            s.style.setProperty('--dx', (Math.cos(a) * r) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * r) + 'px');
            fx.appendChild(s); setTimeout(function (node) { return function () { node.remove(); }; }(s), 1400);
          }
        }, b * 450);
      })(b);
    }
  }
  function sparkBurst(x, y, cols, count, radius) {
    for (var i = 0; i < (count || 18); i++) {
      var s = el('i', { cls: 'pupSpark' }), a = rnd(0, Math.PI * 2), r = rnd(24, radius || 95);
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = pick(cols);
      s.style.setProperty('--dx', (Math.cos(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r).toFixed(1) + 'px');
      fx.appendChild(s); setTimeout(function (node) { return function () { node.remove(); }; }(s), 1250);
    }
  }
  function shockwave(x, y, color, sizePx) {
    var r = el('div', { cls: 'heroRing' });
    r.style.left = x + 'px'; r.style.top = y + 'px';
    r.style.width = (sizePx || 120) + 'px'; r.style.height = (sizePx || 120) + 'px';
    r.style.border = '5px solid ' + (color || '#38bdf8');
    r.style.boxShadow = '0 0 16px ' + (color || '#38bdf8');
    fx.appendChild(r);
    setTimeout(function () { r.remove(); }, 700);
  }
  function spawnTrail(x, y, color) {
    var t = el('div', { cls: 'heroTrail' });
    t.style.left = (x - 3.5) + 'px'; t.style.top = (y - 3.5) + 'px';
    t.style.background = color || '#38bdf8';
    t.style.boxShadow = '0 0 8px ' + (color || '#38bdf8');
    fx.appendChild(t);
    setTimeout(function () { t.remove(); }, 440);
  }
  function screenTint(bg) {
    var fl = el('div', { cls: 'heroScreenTint' });
    fl.style.background = bg || 'rgba(255,255,255,0.85)';
    shadow.appendChild(fl);
    setTimeout(function () { fl.remove(); }, 580);
  }
  function comicPop(text, x, y, color, outline) {
    var pop = el('div', { cls: 'heroComicPop', text: text });
    pop.style.left = Math.max(95, Math.min(W() - 95, x)) + 'px';
    pop.style.top = Math.max(70, Math.min(H() - 70, y)) + 'px';
    if (color) pop.style.color = color;
    if (outline) pop.style.textShadow = '-3px -3px 0 ' + outline + ', 3px -3px 0 ' + outline + ', -3px 3px 0 ' + outline + ', 3px 3px 0 ' + outline + ', 0 6px 18px ' + (color || outline);
    fx.appendChild(pop);
    setTimeout(function () { pop.remove(); }, 1100);
  }
  function triggerScreenQuake() {
    [layer, fx].forEach(function (node) {
      node.classList.remove('pupQuake');
      void node.offsetWidth;
      node.classList.add('pupQuake');
      setTimeout(function () { node.classList.remove('pupQuake'); }, 520);
    });
  }
  function spawnLightning(tx, ty, color, widthPx) {
    var pts = [], segs = 8, c = color || '#38bdf8';
    for (var i = 0; i <= segs; i++) {
      var px = (i === 0 || i === segs) ? tx : tx + rnd(-42, 42);
      var py = (ty * i / segs);
      pts.push(px.toFixed(1) + ',' + py.toFixed(1));
    }
    var bolt = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, [
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': String(widthPx || 11), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#ffffff', 'stroke-width': String(Math.max(3, (widthPx || 11) * 0.36)), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
    bolt.style.filter = 'drop-shadow(0 0 14px ' + c + ')';
    fx.appendChild(bolt);
    setTimeout(function () { bolt.remove(); }, 580);
  }
  function spawnBifrost(cx) {
    var bfBeam = el('div', { cls: 'heroBifrost' });
    bfBeam.style.left = cx + 'px';
    fx.appendChild(bfBeam);
    setTimeout(function () { bfBeam.remove(); }, 880);
  }
  function fireBeam(d, grad, glowCol, sayText) {
    d.flag('power-glow', true);
    var cx = d.centerX() + d.face * (d.W * 0.36);
    var cy = d.screenCenterY();
    var beamLen = d.face > 0 ? Math.max(200, W() - cx - 10) : Math.max(200, cx - 10);
    var beam = el('div', { cls: 'heroBeam' });
    beam.style.left = (d.face > 0 ? cx : cx - beamLen) + 'px';
    beam.style.top = (cy - 7) + 'px';
    beam.style.width = beamLen + 'px';
    beam.style.background = grad;
    beam.style.boxShadow = '0 0 20px 7px ' + glowCol;
    if (d.face < 0) beam.style.transformOrigin = '100% 50%';
    fx.appendChild(beam);
    setTimeout(function () { beam.remove(); d.flag('power-glow', false); }, 540);
    var hitX = d.face > 0 ? cx + beamLen : cx - beamLen;
    sparkBurst(hitX, cy, [glowCol, '#ffffff', '#facc15'], 26, 120);
    shockwave(cx, cy, glowCol, 80);
    d.x = Math.max(0, Math.min(W() - d.W, d.x - d.face * 24));
    if (sayText) d.say(sayText, 1800);
    sound('laser');
  }
  function spawnGroundCrater(cx, glowColor) {
    var cr = sv('svg', { 'class': 'heroCrater', width: '260', height: '42', viewBox: '0 0 260 42' }, [
      sv('ellipse', { cx: '130', cy: '36', rx: '96', ry: '7', fill: 'rgba(15, 23, 42, .45)' }),
      sv('path', { d: 'M130 34 L92 28 L66 36 L34 26 M130 34 L168 27 L198 35 L228 24 M130 34 L112 20 L84 18 M130 34 L148 19 L176 16 M130 34 L126 12', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      sv('path', { d: 'M130 34 L92 28 L66 36 M130 34 L168 27 L198 35 M130 34 L112 20 M130 34 L148 19 M130 34 L126 12', fill: 'none', stroke: glowColor || '#4ade80', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
    cr.style.left = Math.max(110, Math.min(W() - 110, cx)) + 'px';
    fx.appendChild(cr);
    setTimeout(function () { cr.remove(); }, 4500);
  }

  // =========================================================================
  // FLAMBOYANT AVENGERS HEROES (10) & ICONIC VILLAINS (4) + AVENGERS ASSEMBLE
  // =========================================================================

  // --- 1. IRON MAN MK 85: NANOTECH SWARM SUIT-UP + HOMING SALVO + UNIBEAM OVERDRIVE ---
  function suitUpIronMan(d) {
    if (!d || !isVisibleHere()) return;
    var cfg = getCfg(d.cfgIdx);
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.hero = ''; d.scaleMult = 1; d.targetScale = 1; d.size(cfg.size || P.size);
    d.set('look');
    d.say('Mark 85 Nanotech... online! 🔴🟡', 2600);
    sound('powerup');

    var targetY = Math.min(H() * 0.56, Math.max(170, H() * 0.45));
    var startY = d.y, launchStart = performance.now(), launchDur = 340;
    d.flying = true;
    function riseUp(now) {
      var p = Math.min(1, (now - launchStart) / launchDur);
      d.y = startY + (targetY - startY) * (1 - Math.pow(1 - p, 3));
      d.tilt = -12 * d.face * (1 - p);
      d.draw();
      if (p < 1) { requestAnimationFrame(riseUp); return; }

      var tx = d.centerX(), ty = d.screenCenterY();
      shockwave(tx, ty, '#38bdf8', 110);
      // 14 rapid Nanotech plates converging from all directions!
      for (var i = 0; i < 14; i++) {
        (function (idx) {
          setTimeout(function () {
            if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') return;
            var ang = (idx / 14) * Math.PI * 2;
            var dist = rnd(150, 260);
            var sx = tx + Math.cos(ang) * dist, sy = ty + Math.sin(ang) * dist;
            var curX = d.centerX() + rnd(-14, 14), curY = d.screenCenterY() + rnd(-10, 10);
            var pEl = el('div', { cls: 'heroArmorPiece' });
            pEl.style.width = (idx % 2 ? '16px' : '12px'); pEl.style.height = '10px';
            pEl.style.background = idx % 3 === 0 ? '#facc15' : idx % 3 === 1 ? '#b91c1c' : '#e2e8f0';
            pEl.style.left = '0'; pEl.style.top = '0';
            pEl.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px) rotate(' + rnd(-90, 90).toFixed(0) + 'deg)';
            fx.appendChild(pEl);
            void pEl.offsetWidth;
            pEl.style.transform = 'translate(' + (curX - 7).toFixed(1) + 'px,' + (curY - 5).toFixed(1) + 'px) rotate(0deg)';
            setTimeout(function () {
              pEl.style.opacity = '0';
              setTimeout(function () { pEl.remove(); }, 150);
              if (idx % 3 === 0) sound('clang');
              sparkBurst(curX, curY, ['#38bdf8', '#facc15', '#ffffff'], 8, 45);
            }, 310);
          }, idx * 55);
        })(i);
      }

      setTimeout(function () {
        if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') { if (d) d.suitBusy = false; return; }
        d.hero = 'ironman'; d.paint();
        d.flag('power-glow', true); d.flag('im-overdrive', true);
        setTimeout(function () { d.flag('power-glow', false); d.flag('im-overdrive', false); }, 1100);
        var cx = d.centerX(), cy = d.screenCenterY();
        shockwave(cx, cy, '#38bdf8', 210);
        shockwave(cx, cy, '#facc15', 130);
        sparkBurst(cx, cy, ['#38bdf8', '#e0f2fe', '#facc15', '#ef4444'], 38, 155);
        comicPop('MARK 85!!', cx, cy - 58, '#fef08a', '#991b1b');
        sound('powerup');
        d.say('I am Iron ' + spMetaOf(d.species).hero + '! ⚡', 2500);
        d.suitBusy = false; d.hold = false;
        d.flyTo(rnd(90, Math.max(120, W() - d.W - 90)), rnd(H() * 0.3, H() * 0.72), 340, function () {
          d.until = performance.now() + 900;
        });
        start();
      }, 1080);
    }
    requestAnimationFrame(riseUp);
  }
  function ironManPower(d) {
    if (!d || !isVisibleHere() || d.suitBusy) return;
    d.flag('im-overdrive', true);
    d.flag('power-glow', true);
    var dir = (d.x > W() * 0.75) ? -1 : (d.x < W() * 0.25) ? 1 : d.face;
    d.face = dir;
    d.say('Mk 85 Micro-Missiles + Unibeam!! 🚀⚡', 2400);
    sound('powerup');

    for (var i = 0; i < 4; i++) {
      (function (idx) {
        setTimeout(function () {
          var m = el('div', { cls: 'heroPropSpin', text: '🚀' });
          m.style.fontSize = '18px';
          m.style.filter = 'drop-shadow(0 0 8px #38bdf8)';
          fx.appendChild(m);
          var sx = d.centerX(), sy = d.screenCenterY() - 10;
          var tx = Math.max(40, Math.min(W() - 40, sx + dir * rnd(260, Math.min(540, W() * 0.6))));
          var ty = Math.max(60, Math.min(H() - 40, sy + (idx - 1.5) * 65));
          var ctrlY = sy - 110 - idx * 18, t0 = performance.now();
          function stepM(now) {
            var p = Math.min(1, (now - t0) / 480);
            var ix = sx + (tx - sx) * p;
            var iy = (1 - p) * (1 - p) * sy + 2 * (1 - p) * p * ctrlY + p * p * ty;
            m.style.transform = 'translate(' + ix.toFixed(1) + 'px,' + iy.toFixed(1) + 'px) rotate(' + (dir > 0 ? 45 : 225) + 'deg)';
            if (Math.random() < 0.7) spawnTrail(ix + 8, iy + 8, idx % 2 ? '#38bdf8' : '#facc15');
            if (p < 1) requestAnimationFrame(stepM);
            else {
              m.remove();
              shockwave(tx, ty, '#facc15', 90);
              sparkBurst(tx, ty, ['#38bdf8', '#facc15', '#ef4444', '#ffffff'], 16, 80);
              sound('smash');
            }
          }
          requestAnimationFrame(stepM);
        }, idx * 75);
      })(i);
    }

    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') return;
      triggerScreenQuake();
      screenTint('radial-gradient(circle, rgba(186, 230, 253, .55), rgba(56, 189, 248, .18) 60%, transparent 90%)');
      comicPop('UNIBEAM!!', d.centerX(), d.screenCenterY() - 56, '#e0f2fe', '#0284c7');
      fireBeam(d, 'linear-gradient(90deg, #ffffff, #38bdf8 35%, #facc15 80%, #ef4444 100%)', '#38bdf8');
      setTimeout(function () { d.flag('im-overdrive', false); d.flag('power-glow', false); }, 580);
    }, 360);
    played(1); start();
  }

  // --- 2. HULK: GAMMA TRANSFORMATION + METEOR EARTHQUAKE DOUBLE SMASH ---
  function hulkSmashImpact(d, isFollowUp) {
    if (!d) return;
    var cx = d.centerX(), cy = H() - 14;
    d.flag('air-dive', false);
    d.flag('smashing', true);
    setTimeout(function () { d.flag('smashing', false); }, 380);
    triggerScreenQuake();
    screenTint('radial-gradient(circle at 50% 88%, rgba(74, 222, 128, .48), rgba(34, 197, 94, .12) 55%, transparent 80%)');
    spawnGroundCrater(cx, '#4ade80');
    var pillar = el('div', { cls: 'heroGammaPillar' });
    pillar.style.left = cx + 'px';
    fx.appendChild(pillar);
    setTimeout(function () { pillar.remove(); }, 580);

    shockwave(cx, cy, '#22c55e', 290);
    setTimeout(function () { shockwave(cx, cy, '#86efac', 210); }, 70);
    setTimeout(function () { shockwave(cx, cy, '#a855f7', 145); }, 140);
    comicPop(isFollowUp ? 'BOOM!!' : 'SMASH!!', cx, cy - d.H - 46, '#bef264', '#14532d');

    sound('smash');
    setTimeout(function () { sound('thunder'); }, 70);
    if (ball.mode === 'rest') {
      ball.mode = 'fly';
      ball.vy = rnd(650, 920);
      ball.vx = (ball.x >= cx ? 1 : -1) * rnd(240, 480);
    }

    var rockCols = ['#475569', '#64748b', '#334155', '#22c55e', '#4ade80', '#15803d', '#a855f7'];
    var count = isFollowUp ? 22 : 36;
    for (var i = 0; i < count; i++) {
      var rk = el('div', { cls: 'heroDebris' });
      var sz = rnd(8, 20);
      rk.style.width = sz.toFixed(0) + 'px'; rk.style.height = (sz * rnd(0.7, 1.15)).toFixed(0) + 'px';
      rk.style.left = (cx + rnd(-26, 26)).toFixed(0) + 'px'; rk.style.top = (cy - 8) + 'px';
      rk.style.background = pick(rockCols);
      rk.style.setProperty('--dx', rnd(-260, 260).toFixed(0) + 'px');
      rk.style.setProperty('--dy', rnd(-290, -45).toFixed(0) + 'px');
      rk.style.setProperty('--rot', rnd(-540, 540).toFixed(0) + 'deg');
      fx.appendChild(rk);
      setTimeout(function (node) { return function () { node.remove(); }; }(rk), 1050);
    }
    sparkBurst(cx, cy - 12, ['#4ade80', '#22c55e', '#bef264', '#ffffff'], 26, 165);

    if (!isFollowUp && d.doubleSmash) {
      d.doubleSmash = false;
      setTimeout(function () {
        if (!d || getCfg(d.cfgIdx).outfit !== 'hulk') return;
        d.vy = 340; d.vx = 0; d.pendingSmash = true; d.smashDiving = true; d.isFollowUpSmash = true;
        d.say('RAWRGH!! 💚💥', 1800);
        start();
      }, 360);
    }
  }
  function suitUpHulk(d) {
    if (!d || !isVisibleHere()) return;
    var cfg = getCfg(d.cfgIdx);
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.hero = 'hulk'; d.scaleMult = 1; d.targetScale = 1.65; d.size(cfg.size || P.size);
    d.set('bow'); d.flag('gamma-charge', true);
    d.say('Grrr... getting ANGRY!! 💚', 1300);
    sound('smash');
    shockwave(d.centerX(), d.screenCenterY(), '#22c55e', 100);
    setTimeout(function () { shockwave(d.centerX(), d.screenCenterY(), '#4ade80', 165); }, 300);
    setTimeout(function () { shockwave(d.centerX(), d.screenCenterY(), '#a855f7', 220); }, 620);
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'hulk') { if (d) { d.flag('gamma-charge', false); d.suitBusy = false; } return; }
      d.flag('gamma-charge', false);
      d.scaleMult = 1.65; d.size(cfg.size || P.size);
      d.vy = 900; d.vx = d.face * 170;
      d.say('HULK SMASH!! 💚💥', 2600);
      d.suitBusy = false; d.hold = false; d.pendingSmash = true; d.smashDiving = false; d.doubleSmash = true; d.isFollowUpSmash = false;
      start();
    }, 880);
  }
  function hulkPower(d) {
    if (!d || !isVisibleHere() || d.suitBusy) return;
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.set('bow'); d.flag('gamma-charge', true); d.flag('smashing', true);
    d.say('HULK... 💚', 1000);
    shockwave(d.centerX(), d.screenCenterY(), '#22c55e', 110);
    sound('smash'); played(1);
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'hulk') { if (d) { d.flag('gamma-charge', false); d.flag('smashing', false); d.suitBusy = false; } return; }
      d.flag('gamma-charge', false); d.flag('smashing', false); d.suitBusy = false; d.hold = false;
      var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
      d.face = dir; d.vy = 940; d.vx = dir * 230;
      d.pendingSmash = true; d.smashDiving = false; d.doubleSmash = true; d.isFollowUpSmash = false;
      d.say('SMASH!! 💚💥', 2400);
      start();
    }, 280);
  }

  // --- 3. THOR: BIFROST ARRIVAL + FLIGHT + STORMBREAKER LIGHTNING STORM ---
  function suitUpThor(d) {
    if (!d || !isVisibleHere()) return;
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    var cx = d.centerX();
    spawnBifrost(cx);
    screenTint('radial-gradient(circle at 50% 40%, rgba(186, 230, 253, .88), rgba(56, 189, 248, .28) 60%, transparent 90%)');
    triggerScreenQuake();
    sound('thunder');
    d.hero = 'thor'; d.paint(); d.flag('power-glow', true);
    comicPop('BRING ME THANOS!!', cx, d.screenCenterY() - 68, '#e0f2fe', '#0369a1');
    d.say('Stormbreaker & Mjölnir!! ⚡🪓', 2800);

    d.flying = true;
    var startY = d.y, liftStart = performance.now();
    function liftThor(now) {
      var p = Math.min(1, (now - liftStart) / 960);
      d.y = startY + Math.sin(p * Math.PI) * 195;
      d.draw();
      if (Math.random() < 0.5) spawnTrail(d.centerX() + rnd(-22, 22), d.screenCenterY() + rnd(-16, 16), '#38bdf8');
      if (p < 1) requestAnimationFrame(liftThor);
      else {
        d.y = 0; d.flying = false; d.suitBusy = false; d.hold = false;
        spawnGroundCrater(d.centerX(), '#38bdf8');
        shockwave(d.centerX(), H() - 14, '#38bdf8', 290);
        shockwave(d.centerX(), H() - 14, '#ffffff', 180);
        triggerScreenQuake();
        sound('smash');
        setTimeout(function () { thorPower(d); }, 180);
      }
    }
    requestAnimationFrame(liftThor);

    [0, 120, 260, 420, 600, 780].forEach(function (delay, idx) {
      setTimeout(function () {
        var bx = d.centerX() + (idx === 0 ? 0 : rnd(-160, 160));
        var by = idx === 0 ? d.screenCenterY() : H() - 14;
        spawnLightning(bx, by, idx % 2 ? '#38bdf8' : '#fef08a', idx === 0 ? 16 : 11);
        shockwave(bx, by, '#38bdf8', 115);
        sparkBurst(bx, by, ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 20, 105);
        if (idx % 2 === 1) sound('thunder');
      }, delay);
    });
    start();
  }
  function thorPower(d) {
    if (!d || !isVisibleHere()) return;
    var cx = d.centerX(), cy = d.screenCenterY();
    var dir = (d.x > W() * 0.75) ? -1 : (d.x < W() * 0.25) ? 1 : d.face;
    d.face = dir;
    spawnLightning(cx, cy, '#38bdf8', 15);
    spawnLightning(cx + dir * 110, H() - 14, '#7dd3fc', 10);
    spawnLightning(cx - dir * 90, H() - 14, '#fef08a', 9);
    screenTint('rgba(56, 189, 248, .32)');
    triggerScreenQuake();
    sound('thunder');
    d.flag('power-glow', true);
    d.say('STORMBREAKER!! ⚡🪓', 2200);
    comicPop('GOD OF THUNDER!!', cx, Math.max(70, cy - 64), '#bae6fd', '#0369a1');

    var axe = sv('svg', { 'class': 'heroPropSpin', width: '52', height: '52', viewBox: '0 0 52 52' }, [
      sv('path', { d: 'M12 46 L36 12', stroke: '#78350f', 'stroke-width': '5.5', 'stroke-linecap': 'round' }),
      sv('path', { d: 'M24 10 L46 4 Q51 20 38 30 L26 22 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
      sv('rect', { x: '17', y: '9', width: '10', height: '14', rx: '2', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2', transform: 'rotate(-26 22 16)' }),
      sv('path', { d: 'M32 10 L40 18 L34 25', fill: 'none', stroke: '#38bdf8', 'stroke-width': '2.6', 'stroke-linecap': 'round' })
    ]);
    fx.appendChild(axe);

    var dist = Math.min(580, Math.max(260, W() * 0.56)), startT = performance.now(), midStruck = false;
    function animStormbreaker(now) {
      var p = (now - startT) / 980;
      if (p >= 1) {
        axe.remove();
        d.flag('power-glow', false);
        sparkBurst(d.centerX(), d.screenCenterY(), ['#38bdf8', '#ffffff', '#facc15'], 22, 85);
        sound('clang');
        return;
      }
      var arc = Math.sin(p * Math.PI);
      var hx = cx + dir * dist * arc;
      var hy = cy - 75 * Math.sin(p * Math.PI);
      axe.style.transform = 'translate(' + (hx - 26).toFixed(1) + 'px,' + (hy - 26).toFixed(1) + 'px) rotate(' + (p * 1620 * dir).toFixed(0) + 'deg)';
      if (Math.random() < 0.7) spawnTrail(hx, hy, Math.random() < 0.7 ? '#38bdf8' : '#fef08a');
      if (!midStruck && p >= 0.48) {
        midStruck = true;
        spawnBifrost(hx);
        spawnLightning(hx, hy, '#38bdf8', 14);
        shockwave(hx, hy, '#38bdf8', 175);
        sparkBurst(hx, hy, ['#38bdf8', '#ffffff', '#facc15'], 28, 125);
        sound('thunder');
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(660, 880); ball.vx = (ball.x >= hx ? 1 : -1) * rnd(260, 460);
        }
      }
      requestAnimationFrame(animStormbreaker);
    }
    requestAnimationFrame(animStormbreaker);
    played(1); start();
  }

  // --- 4. CAPTAIN AMERICA: 3-BOUNCE RICOCHET SHIELD ---
  function suitUpCap(d) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'cap'; d.paint();
    var cx = d.centerX(), cy = d.screenCenterY();
    shockwave(cx, cy, '#1d4ed8', 150);
    sparkBurst(cx, cy, ['#dc2626', '#ffffff', '#1d4ed8'], 28, 120);
    d.hop(380); d.once('spin');
    d.say('I can do this all day! 🛡️', 2400);
    sound('chime');
    capPower(d);
  }
  function capPower(d) {
    if (!d || !isVisibleHere() || d.shieldOut) return;
    d.shieldOut = true; d.flag('shield-out', true); d.once('spin'); d.hop(260);
    var SZ = 42, HALF = 21;
    var sh = sv('svg', { 'class': 'heroPropSpin', width: String(SZ), height: String(SZ), viewBox: '0 0 28 28' }, [
      sv('circle', { cx: '14', cy: '14', r: '12.5', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
      sv('circle', { cx: '14', cy: '14', r: '9.2', fill: '#ffffff' }),
      sv('circle', { cx: '14', cy: '14', r: '6', fill: '#dc2626' }),
      sv('circle', { cx: '14', cy: '14', r: '3.6', fill: '#1d4ed8' }),
      sv('polygon', { points: '14,10.6 15.1,13.1 17.7,13.4 15.7,15.1 16.3,17.6 14,16.2 11.7,17.6 12.3,15.1 10.3,13.4 12.9,13.1', fill: '#ffffff' })
    ]);
    fx.appendChild(sh);
    var throwDir = (d.x > W() * 0.78) ? -1 : (d.x < W() * 0.22) ? 1 : d.face;
    d.face = throwDir;
    var sx = Math.max(HALF + 8, Math.min(W() - HALF - 8, d.centerX() + throwDir * 24));
    var sy = Math.max(HALF + 8, Math.min(H() - HALF - 36, d.screenCenterY() - 14));
    var vx = throwDir * 860, vy = -440, bounces = 0, startT = performance.now(), lastT = startT, lastTrailT = 0, rot = 0;
    sh.style.transform = 'translate(' + (sx - HALF).toFixed(1) + 'px,' + (sy - HALF).toFixed(1) + 'px) rotate(0deg)';
    shockwave(sx, sy, '#1d4ed8', 75); sparkBurst(sx, sy, ['#dc2626', '#ffffff', '#1d4ed8'], 12, 55); sound('clang');
    d.say('Shield throw! 🛡️', 1800);
    function finishShield(caught) {
      if (sh.parentNode) sh.remove();
      d.shieldOut = false; d.flag('shield-out', false);
      if (caught) {
        d.hop(240);
        sparkBurst(d.centerX(), d.screenCenterY(), ['#dc2626', '#ffffff', '#1d4ed8'], 16, 65);
        shockwave(d.centerX(), d.screenCenterY(), '#38bdf8', 70);
        sound('clang');
      }
    }
    function animShield(now) {
      var dt = Math.min(0.04, (now - lastT) / 1000); lastT = now;
      sx += vx * dt; sy += vy * dt; rot += 1100 * dt;
      if (now - lastTrailT > 26) { lastTrailT = now; spawnTrail(sx, sy, pick(['#dc2626', '#ffffff', '#2563eb'])); }
      if (bounces < 3) {
        var hit = false;
        if (sx < HALF + 4) { sx = HALF + 4; vx = Math.abs(vx); hit = true; }
        else if (sx > W() - HALF - 4) { sx = W() - HALF - 4; vx = -Math.abs(vx); hit = true; }
        if (sy < HALF + 4) { sy = HALF + 4; vy = Math.abs(vy); hit = true; }
        else if (sy > H() - HALF - 10) { sy = H() - HALF - 10; vy = -Math.abs(vy); hit = true; }
        if (hit) { bounces++; sound('clang'); sparkBurst(sx, sy, ['#ffffff', '#38bdf8', '#dc2626', '#1d4ed8'], 16, 75); shockwave(sx, sy, bounces % 2 ? '#dc2626' : '#38bdf8', 85); }
      } else {
        var dx = d.centerX() - sx, dy = d.screenCenterY() - sy, dist = Math.hypot(dx, dy);
        if (dist < 36) { finishShield(true); return; }
        vx = (dx / dist) * 920; vy = (dy / dist) * 920;
      }
      sh.style.transform = 'translate(' + (sx - HALF).toFixed(1) + 'px,' + (sy - HALF).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
      if (now - startT < 4500 && getCfg(d.cfgIdx).outfit === 'cap') requestAnimationFrame(animShield);
      else finishShield(false);
    }
    requestAnimationFrame(animShield);
    played(1);
  }

  // --- 5. SPIDER-MAN: PENDULUM WEB SWING ---
  function spideyPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'spidey'; d.paint();
    d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    var goRight = d.x < W() / 2;
    d.face = goRight ? 1 : -1;
    var startX = d.x;
    var endX = goRight ? Math.min(W() - d.W - 40, Math.max(startX + 260, W() * 0.78)) : Math.max(40, Math.min(startX - 260, W() * 0.16));
    var anchorX = (startX + endX) / 2 + d.W / 2;
    d.swinging = { startX: startX, endX: endX, anchorX: anchorX, startT: performance.now(), dur: 1150 };
    d.say(isIntro ? 'Thwip! Friendly hero! 🕸️' : 'Thwip!! 🕸️', 2000);
    sound('squeak'); played(1); start();
  }

  // --- 6. ANT-MAN: PYM PARTICLE TINY <-> GIANT-MAN SHIFT ---
  function antmanPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'antman'; d.paint();
    d.antMode = isIntro ? 'giant' : (d.antMode === 'tiny' ? 'giant' : d.antMode === 'giant' ? 'normal' : 'tiny');
    var cx = d.centerX(), cy = d.screenCenterY();
    d.flag('power-glow', true);
    setTimeout(function () { d.flag('power-glow', false); }, 700);
    // Concentric red & cyan Pym particle rings!
    shockwave(cx, cy, '#ef4444', 140);
    setTimeout(function () { shockwave(d.centerX(), d.screenCenterY(), '#38bdf8', 190); }, 90);
    sparkBurst(cx, cy, ['#ef4444', '#38bdf8', '#ffffff'], 24, 110);
    if (d.antMode === 'tiny') {
      d.targetScale = 0.42;
      sound('squeak');
      comicPop('SHRINK!', cx, cy - 45, '#38bdf8', '#1e3a8a');
      d.say('Tiny Ant-Man! 🐜⚡', 2000);
      d.goTo(rnd(40, Math.max(80, W() - 80)), 440, null, 'run zoom');
    } else if (d.antMode === 'giant') {
      d.targetScale = 2.08;
      sound('smash');
      triggerScreenQuake();
      comicPop('GIANT-MAN!!', cx, cy - 80, '#fca5a5', '#991b1b');
      d.say('GIANT-MAN!! 🐜💥', 2400);
      d.hop(420);
    } else {
      d.targetScale = 1;
      sound('chime');
      d.say('Back to normal size! 🐜', 1800);
    }
    played(1); start();
  }

  // --- 7. MOON KNIGHT: RISING FULL MOON + 3 CRESCENT DARTS ---
  function moonKnightPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'moonknight'; d.paint();
    d.flag('power-glow', true);
    setTimeout(function () { d.flag('power-glow', false); }, 1100);
    var cx = d.centerX(), cy = d.screenCenterY();
    // Luminous Full Moon rises behind Moon Knight!
    var moon = el('div', { cls: 'heroMoon' });
    moon.style.left = cx + 'px';
    moon.style.top = Math.max(90, cy - 110) + 'px';
    fx.appendChild(moon);
    setTimeout(function () { moon.remove(); }, 1550);
    shockwave(cx, cy, '#f8fafc', 165);
    sparkBurst(cx, cy, ['#ffffff', '#e2e8f0', '#94a3b8'], 24, 115);
    d.hop(440); d.once('spin');
    d.say(isIntro ? 'The Fist of Khonshu! 🌙' : 'Random Moon Darts! 🌙✨', 2200);
    sound('snikt');

    // Launch a fan of 3 spinning silver Crescent Darts!
    var dir = d.face;
    [-260, -40, 150].forEach(function (vy0, idx) {
      setTimeout(function () {
        var dart = el('div', { cls: 'heroPropSpin', text: '☾' });
        dart.style.fontSize = '26px';
        dart.style.color = '#f8fafc';
        dart.style.textShadow = '0 0 10px #ffffff, 0 0 2px #0f172a';
        fx.appendChild(dart);
        var dx = cx, dy = cy - 10, vx = dir * 820, vy = vy0, t0 = performance.now(), lt = t0, rot = 0;
        function stepDart(now) {
          var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
          dx += vx * dt; dy += vy * dt; rot += 1350 * dt;
          dart.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
          if (Math.random() < 0.5) spawnTrail(dx + 10, dy + 10, '#f8fafc');
          if (now - t0 < 1200 && dx > -40 && dx < W() + 40 && dy > -40 && dy < H() + 40) requestAnimationFrame(stepDart);
          else { sparkBurst(dx, dy, ['#ffffff', '#cbd5e1'], 8, 45); dart.remove(); }
        }
        requestAnimationFrame(stepDart);
      }, idx * 90);
    });
    played(1); start();
  }

  // --- 8. WOLVERINE: SNIKT! + BERSERKER CLAW X-SLASH DASH ---
  function spawnClawSlash(x, y, flip) {
    var s = sv('svg', { 'class': 'heroSlashSvg', width: '130', height: '130', viewBox: '0 0 130 130' }, [
      sv('path', { d: flip ? 'M115 15 L15 100 M122 30 L28 112 M105 8 L8 88' : 'M15 15 L115 100 M8 30 L102 112 M25 8 L122 88', fill: 'none', stroke: '#facc15', 'stroke-width': '6', 'stroke-linecap': 'round' }),
      sv('path', { d: flip ? 'M115 15 L15 100 M122 30 L28 112 M105 8 L8 88' : 'M15 15 L115 100 M8 30 L102 112 M25 8 L122 88', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
    ]);
    s.style.left = x + 'px'; s.style.top = y + 'px';
    fx.appendChild(s);
    setTimeout(function () { s.remove(); }, 680);
  }
  function wolverinePower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'wolverine'; d.paint();
    d.flag('power-glow', true);
    sound('snikt');
    comicPop('SNIKT!!', d.centerX(), d.screenCenterY() - 50, '#facc15', '#111827');
    d.say(isIntro ? 'SNIKT! Best there is! ⚔️' : 'BERSERKER BARRAGE!! ⚔️', 2200);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var dest = Math.max(30, Math.min(W() - d.W - 30, d.x + dir * Math.min(460, W() * 0.52)));
    d.goTo(dest, 660, function () {
      var cx = d.centerX(), cy = d.screenCenterY();
      spawnClawSlash(cx, cy - 10, false);
      setTimeout(function () { spawnClawSlash(cx, cy - 10, true); sound('snikt'); }, 110);
      sparkBurst(cx, cy, ['#facc15', '#ffffff', '#ef4444'], 28, 120);
      triggerScreenQuake();
      d.hop(380); d.once('spin');
      d.flag('power-glow', false);
    }, 'run zoom');
    // Mid-dash slash trail!
    setTimeout(function () {
      if (d) { spawnClawSlash(d.centerX(), d.screenCenterY() - 8, dir < 0); sound('snikt'); }
    }, 180);
    played(1); start();
  }

  // --- 9. DOCTOR STRANGE: SLING-RING PORTAL TELEPORT + LEVITATION ---
  function strangePower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'strange'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.flag('power-glow', true);
    var x1 = d.centerX(), y1 = d.screenCenterY();
    var destX = (d.x < W() / 2) ? rnd(W() * 0.58, Math.max(W() * 0.62, W() - d.W - 70)) : rnd(70, Math.max(100, W() * 0.35));
    var destY = rnd(H() * 0.22, Math.max(140, H() * 0.68));
    var screenY2 = H() - 2 - destY - d.H / 2;

    var p1 = el('div', { cls: 'heroPortal' }); p1.style.left = x1 + 'px'; p1.style.top = y1 + 'px'; fx.appendChild(p1);
    var p2 = el('div', { cls: 'heroPortal' }); p2.style.left = (destX + d.W / 2) + 'px'; p2.style.top = screenY2 + 'px'; fx.appendChild(p2);
    sound('portal');
    sparkBurst(x1, y1, ['#f97316', '#fbbf24', '#ffffff'], 22, 90);
    d.say(isIntro ? 'Mystic Arts! 🔮🌀' : 'Sling Ring Portal!! 🌀', 2200);

    setTimeout(function () {
      d.el.style.opacity = '0';
      setTimeout(function () {
        d.x = destX; d.y = destY; d.draw();
        d.el.style.opacity = '1';
        sparkBurst(d.centerX(), d.screenCenterY(), ['#f97316', '#fbbf24', '#22c55e', '#ffffff'], 28, 120);
        shockwave(d.centerX(), d.screenCenterY(), '#f97316', 140);
        sound('chime');
        d.suitBusy = false; d.hold = false; d.until = performance.now() + 1400;
        setTimeout(function () { d.flag('power-glow', false); }, 600);
      }, 280);
    }, 360);
    setTimeout(function () { p1.remove(); p2.remove(); }, 1400);
    played(1); start();
  }

  // --- 10. BLACK PANTHER: VIBRANIUM KINETIC ENERGY PULSE ---
  function pantherPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'panther'; d.paint();
    d.flag('panther-charged', true); d.flag('power-glow', true);
    d.act('bow', 520, function () {
      var cx = d.centerX(), cy = d.screenCenterY();
      triggerScreenQuake();
      screenTint('radial-gradient(circle at 50% 80%, rgba(168, 85, 247, .48), transparent 72%)');
      shockwave(cx, cy, '#a855f7', 290);
      setTimeout(function () { shockwave(cx, cy, '#e9d5ff', 190); }, 80);
      sparkBurst(cx, cy, ['#a855f7', '#c084fc', '#e9d5ff', '#ffffff'], 34, 175);
      comicPop('WAKANDA!!', cx, cy - 60, '#e9d5ff', '#581c87');
      sound('smash');
      d.hop(420); d.once('flipT');
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(600, 820); ball.vx = (ball.x >= cx ? 1 : -1) * rnd(260, 440);
      }
      setTimeout(function () { d.flag('panther-charged', false); d.flag('power-glow', false); }, 950);
    });
    d.say(isIntro ? 'Wakanda Forever! 🐆💜' : 'Kinetic Pulse!! 💜💥', 2200);
    played(1); start();
  }

  // --- 11. GREEN LANTERN: EMERALD RING OATH + GIANT HARD-LIGHT CONSTRUCT HAMMER SMASH ---
  function greenLanternPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'greenlantern'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    // Glowing Green Lantern Emblem Hologram behind the pet!
    var emb = sv('svg', { 'class': 'heroGlEmblem', width: '110', height: '110', viewBox: '0 0 110 110' }, [
      sv('circle', { cx: '55', cy: '55', r: '46', fill: 'rgba(34, 197, 94, 0.2)', stroke: '#4ade80', 'stroke-width': '4' }),
      sv('path', { d: 'M31 32 h48 M31 78 h48', stroke: '#bbf7d0', 'stroke-width': '7', 'stroke-linecap': 'round' }),
      sv('circle', { cx: '55', cy: '55', r: '18', fill: 'none', stroke: '#bbf7d0', 'stroke-width': '7' })
    ]);
    emb.style.left = cx + 'px'; emb.style.top = cy + 'px';
    fx.appendChild(emb);
    setTimeout(function () { emb.remove(); }, 1400);

    shockwave(cx, cy, '#22c55e', 160);
    sparkBurst(cx, cy, ['#22c55e', '#4ade80', '#bbf7d0', '#ffffff'], 24, 115);
    d.say(isIntro ? 'In brightest day! 💚💍' : 'Emerald Construct!! 💚🔨', 2400);
    sound('powerup');

    // Lift into emerald flight hover if near ground
    var hoverY = Math.max(d.y, Math.min(H() * 0.42, 170));
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;

    // Build Giant Translucent Emerald Hard-Light Construct Hammer!
    var hammer = sv('svg', { 'class': 'heroGlConstruct', width: '160', height: '190', viewBox: '0 0 160 190' }, [
      // Energy handle
      sv('rect', { x: '72', y: '56', width: '16', height: '126', rx: '6', fill: 'rgba(34, 197, 94, 0.55)', stroke: '#bbf7d0', 'stroke-width': '3' }),
      sv('line', { x1: '80', y1: '62', x2: '80', y2: '174', stroke: '#ffffff', 'stroke-width': '2', opacity: '0.75' }),
      // Giant glowing emerald hammer head!
      sv('rect', { x: '14', y: '10', width: '132', height: '64', rx: '12', fill: 'rgba(34, 197, 94, 0.68)', stroke: '#dcfce7', 'stroke-width': '3.5' }),
      sv('rect', { x: '24', y: '18', width: '112', height: '48', rx: '6', fill: 'rgba(74, 222, 128, 0.35)', stroke: '#86efac', 'stroke-width': '2' }),
      // Lantern emblem etched into hammer face
      sv('path', { d: 'M64 30 h32 M64 54 h32', stroke: '#ffffff', 'stroke-width': '3.5', 'stroke-linecap': 'round' }),
      sv('circle', { cx: '80', cy: '42', r: '8', fill: 'none', stroke: '#ffffff', 'stroke-width': '3.2' })
    ]);
    // Tether line from pet's power ring to hammer construct
    var tether = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#4ade80', 'stroke-width': '4', 'stroke-linecap': 'round', opacity: '0.88' });
    webSvg.appendChild(tether);
    fx.appendChild(hammer);

    var impactX = Math.max(100, Math.min(W() - 100, cx + dir * 135));
    var pivotX = impactX - dir * 55;
    var pivotY = H() - 36;
    var startY = d.y, t0 = performance.now(), hitDone = false;

    function animGL(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'greenlantern') {
        hammer.remove(); tether.remove();
        if (d) { d.suitBusy = false; d.hold = false; d.flag('power-glow', false); }
        return;
      }
      // Smoothly lift pet into hover
      if (elap < 350) {
        var lp = elap / 350;
        d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - lp, 3));
        d.draw();
      }
      // Update emerald tether beam from paw ring to hammer
      var rx = d.centerX() + dir * (d.W * 0.3), ry = d.screenCenterY() + 6;
      tether.setAttribute('x1', rx.toFixed(1));
      tether.setAttribute('y1', ry.toFixed(1));

      if (elap < 460) {
        // Materialize & wind-up overhead!
        var p1 = elap / 460;
        var sc = 0.15 + 0.85 * Math.min(1, p1 * 1.4);
        var ang = dir * (-58 * p1);
        hammer.style.transformOrigin = '80px 175px';
        hammer.style.transform = 'translate(' + (pivotX - 80).toFixed(1) + 'px,' + (pivotY - 175).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
        hammer.style.opacity = String(Math.min(1, p1 * 2.2));
        tether.setAttribute('x2', (pivotX + Math.sin(ang * Math.PI / 180) * 110).toFixed(1));
        tether.setAttribute('y2', (pivotY - Math.cos(ang * Math.PI / 180) * 110).toFixed(1));
        if (Math.random() < 0.45) spawnTrail(rx + rnd(-10, 10), ry + rnd(-10, 10), '#4ade80');
        requestAnimationFrame(animGL);
      } else if (elap < 660) {
        // Blazing downward SLAM!
        var p2 = (elap - 460) / 200;
        var easeIn = p2 * p2 * p2;
        var ang2 = dir * (-58 + 144 * easeIn);
        hammer.style.transformOrigin = '80px 175px';
        hammer.style.transform = 'translate(' + (pivotX - 80).toFixed(1) + 'px,' + (pivotY - 175).toFixed(1) + 'px) rotate(' + ang2.toFixed(1) + 'deg) scale(1.06)';
        tether.setAttribute('x2', (pivotX + Math.sin(ang2 * Math.PI / 180) * 110).toFixed(1));
        tether.setAttribute('y2', (pivotY - Math.cos(ang2 * Math.PI / 180) * 110).toFixed(1));
        requestAnimationFrame(animGL);
      } else {
        if (!hitDone) {
          hitDone = true;
          var hitX = Math.max(85, Math.min(W() - 85, pivotX + dir * 125));
          var hitY = H() - 18;
          triggerScreenQuake();
          screenTint('radial-gradient(circle at 50% 85%, rgba(74, 222, 128, .5), transparent 72%)');
          spawnGroundCrater(hitX, '#22c55e');
          shockwave(hitX, hitY, '#22c55e', 270);
          setTimeout(function () { shockwave(hitX, hitY, '#bbf7d0', 180); }, 70);
          sparkBurst(hitX, hitY - 12, ['#22c55e', '#4ade80', '#bbf7d0', '#ffffff'], 36, 175);
          comicPop('WILLPOWER!!', hitX, hitY - 95, '#86efac', '#14532d');
          sound('smash');
          setTimeout(function () { sound('laser'); }, 60);
          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(660, 900); ball.vx = (ball.x >= hitX ? 1 : -1) * rnd(260, 460);
          }
        }
        var p3 = (elap - 660) / 480;
        if (p3 < 1) {
          var fade = 1 - p3;
          hammer.style.opacity = fade.toFixed(2);
          tether.setAttribute('opacity', (fade * 0.85).toFixed(2));
          requestAnimationFrame(animGL);
        } else {
          hammer.remove(); tether.remove();
          d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
          setTimeout(function () { d.flag('power-glow', false); }, 500);
          // Cruise smoothly across the sky with emerald trail
          d.flyTo(rnd(80, Math.max(120, W() - d.W - 80)), rnd(H() * 0.25, H() * 0.68), 320, function () {
            d.until = performance.now() + 1000;
          });
        }
      }
    }
    requestAnimationFrame(animGL);
    played(1); start();
  }

  // --- 12. SHANG-CHI: 10 RINGS FLYING AROUND IN MIDDLE OF SCREEN -> MOVIE SMASH DOWN! ---
  function shangChiPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'shangchi'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.flying = true; d.vx = 0; d.vy = 0;
    d.flag('rings-out', true);
    d.flag('power-glow', true);
    d.say(isIntro ? 'Power of the Ten Rings! 🟠🐉' : 'TEN RINGS... UNLEASH!! 🟠✨', 2800);
    sound('powerup');

    var startX = d.x, startY = d.y;
    var midX = Math.max(40, Math.min(W() - d.W - 40, W() / 2 - d.W / 2));
    var midY = Math.max(150, Math.min(H() - d.H - 120, H() * 0.45));

    // Spawn all 10 glowing rings! Start brief Wenwu-blue, then flare into radiant Shang-Chi Gold-Orange!
    var rings = [];
    for (var i = 0; i < 10; i++) {
      var rEl = el('div', { cls: 'heroTenRing blue' });
      fx.appendChild(rEl);
      rings.push({
        el: rEl,
        phase: (i / 10) * Math.PI * 2,
        tiltDeg: (i % 5 - 2) * 24,
        orbitRx: 72 + (i % 3) * 22,
        orbitRy: 30 + (i % 4) * 14,
        yOff: ((i % 5) - 2) * 14,
        dir: i % 2 === 0 ? 1 : -1,
        x: d.centerX(), y: d.screenCenterY(),
        bx: 0, by: 0
      });
    }

    var t0 = performance.now();
    var T_RISE = 440;     // 0 -> 440ms: leap smoothly into exact center of screen
    var T_GOLD = 780;     // 780ms: rings flare from blue into blazing Shang-Chi gold-orange!
    var T_ORBIT = 2180;   // 440 -> 2180ms: 10 rings swirl fast around animal in middle of screen & tighten!
    var T_SMASH = 2560;   // 2180 -> 2560ms: meteor comet SMASH straight down to the floor!
    var T_BLAST = 3180;   // 2560 -> 3180ms: massive ground explosion + 10 rings blast outward!
    var T_RETURN = 3680;  // 3180 -> 3680ms: all 10 rings zip back onto Shang-Chi's forearms!

    var flaredGold = false, chargePopped = false, smashed = false, blastInit = false;

    function cleanupRings() {
      rings.forEach(function (r) { if (r.el && r.el.parentNode) r.el.remove(); });
      if (d) {
        d.flying = false; d.suitBusy = false; d.hold = false; d.tilt = 0;
        d.flag('rings-out', false); d.flag('air-dive', false); d.flag('smashing', false);
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animTenRings(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'shangchi') { cleanupRings(); return; }

      var cx, cy;

      if (elap < T_RISE) {
        // PHASE 1: Leap gracefully into the middle of the screen!
        var p = elap / T_RISE;
        var ease = 1 - Math.pow(1 - p, 3);
        d.x = startX + (midX - startX) * ease;
        d.y = startY + (midY - startY) * ease;
        d.face = midX >= startX ? 1 : -1;
        d.tilt = -14 * d.face * (1 - p);
        d.set('look'); d.draw();
        cx = d.centerX(); cy = d.screenCenterY();

        rings.forEach(function (r, idx) {
          var a = r.phase + elap * 0.006 * r.dir;
          var rad = p * r.orbitRx;
          r.x = cx + Math.cos(a) * rad;
          r.y = cy + Math.sin(a) * (r.orbitRy * p) + r.yOff * p;
          var sc = 0.55 + 0.45 * p;
          r.el.style.transform = 'translate(' + (r.x - 14).toFixed(1) + 'px,' + (r.y - 6.5).toFixed(1) + 'px) rotate(' + (r.tiltDeg + Math.cos(a) * 18).toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
        });
        requestAnimationFrame(animTenRings);
      } else if (elap < T_ORBIT) {
        // PHASE 2: Hover in middle of screen while all 10 glowing rings orbit wildly around the animal!
        var pO = (elap - T_RISE) / (T_ORBIT - T_RISE);
        d.x = midX;
        d.y = midY + Math.sin(elap * 0.01) * 7;
        d.tilt = 0;
        d.set('look'); d.draw();
        cx = d.centerX(); cy = d.screenCenterY();

        // Flare from blue -> blazing Shang-Chi gold-orange!
        if (!flaredGold && elap >= T_GOLD) {
          flaredGold = true;
          rings.forEach(function (r) { r.el.classList.remove('blue'); });
          shockwave(cx, cy, '#f59e0b', 190);
          sparkBurst(cx, cy, ['#fde047', '#f59e0b', '#f97316', '#ffffff'], 28, 125);
          sound('chime');
        }
        // Final 320ms: tighten rings into blazing halo before the dive!
        var tighten = pO > 0.78 ? (pO - 0.78) / 0.22 : 0;
        if (tighten > 0.1 && !chargePopped) {
          chargePopped = true;
          shockwave(cx, cy, '#fde047', 135);
          sound('powerup');
        }

        // Accelerating orbital velocity!
        var speedPhase = (elap - T_RISE) * (0.0075 + pO * 0.0095);
        rings.forEach(function (r, idx) {
          var a = r.phase + speedPhase * r.dir;
          var rx = r.orbitRx * (1 - tighten * 0.56);
          var ry = r.orbitRy * (1 - tighten * 0.5);
          var yo = r.yOff * (1 - tighten * 0.7) - tighten * (22 + idx * 3.5);
          r.x = cx + Math.cos(a) * rx;
          r.y = cy + Math.sin(a) * ry + yo;
          var depth = Math.sin(a); // -1 back, +1 front
          var sc = (0.76 + (depth + 1) * 0.26) * (1 + tighten * 0.14);
          var rot = r.tiltDeg * (1 - tighten) + Math.cos(a) * 26;
          r.el.style.opacity = (0.68 + (depth + 1) * 0.16).toFixed(2);
          r.el.style.transform = 'translate(' + (r.x - 14).toFixed(1) + 'px,' + (r.y - 6.5).toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
          if (Math.random() < 0.26) spawnTrail(r.x, r.y, flaredGold ? pick(['#fde047', '#f59e0b', '#f97316']) : '#38bdf8');
        });
        requestAnimationFrame(animTenRings);
      } else if (elap < T_SMASH) {
        // PHASE 3: MOVIE METEOR SMASH STRAIGHT DOWN TO THE FLOOR!
        var pS = (elap - T_ORBIT) / (T_SMASH - T_ORBIT);
        var diveEase = pS * pS * pS;
        d.flag('air-dive', true);
        d.x = midX;
        d.y = midY * (1 - diveEase);
        d.draw();
        cx = d.centerX(); cy = d.screenCenterY();

        // All 10 blazing golden rings plunge downward in a tight corkscrew vortex around the diving pet!
        rings.forEach(function (r, idx) {
          var a = r.phase + elap * 0.024 * r.dir;
          var spread = 32 + idx * 2.5;
          r.x = cx + Math.cos(a) * spread;
          r.y = cy - 18 + Math.sin(a) * 14 - (9 - idx) * 6 * (1 - pS);
          r.el.style.opacity = '1';
          r.el.style.transform = 'translate(' + (r.x - 14).toFixed(1) + 'px,' + (r.y - 6.5).toFixed(1) + 'px) rotate(' + (Math.cos(a) * 20).toFixed(1) + 'deg) scale(1.18)';
          if (Math.random() < 0.45) spawnTrail(r.x, r.y, pick(['#fde047', '#f59e0b', '#ffffff']));
        });
        requestAnimationFrame(animTenRings);
      } else if (elap < T_BLAST) {
        // PHASE 4: MASSIVE GROUND IMPACT + 10 RINGS BLAST OUTWARD!
        if (!smashed) {
          smashed = true;
          d.y = 0; d.flying = false; d.tilt = 0;
          d.flag('air-dive', false);
          d.flag('smashing', true);
          setTimeout(function () { if (d) d.flag('smashing', false); }, 420);
          d.draw();

          cx = d.centerX(); var gy = H() - 16;
          triggerScreenQuake();
          screenTint('radial-gradient(circle at 50% 88%, rgba(251, 191, 36, .62), rgba(249, 115, 22, .22) 55%, transparent 82%)');
          spawnGroundCrater(cx, '#f59e0b');
          var pillar = el('div', { cls: 'heroGoldPillar' });
          pillar.style.left = cx + 'px';
          fx.appendChild(pillar);
          setTimeout(function () { pillar.remove(); }, 650);

          shockwave(cx, gy, '#f59e0b', 310);
          setTimeout(function () { shockwave(cx, gy, '#fde047', 225); }, 70);
          setTimeout(function () { shockwave(cx, gy, '#ffffff', 145); }, 140);
          comicPop('TEN RINGS!!', cx, gy - d.H - 54, '#fde047', '#9a3412');
          sparkBurst(cx, gy - 14, ['#fde047', '#f59e0b', '#f97316', '#ffffff'], 42, 195);
          sound('smash');
          setTimeout(function () { sound('thunder'); }, 75);

          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(680, 940); ball.vx = (ball.x >= cx ? 1 : -1) * rnd(260, 480);
          }
          // Assign explosive outward burst targets in a wide symmetrical fan!
          rings.forEach(function (r, idx) {
            var ang = -Math.PI + ((idx + 0.5) / 10) * Math.PI; // -180deg to 0deg fan above ground
            var dist = 145 + (idx % 2) * 58;
            r.bx = Math.max(30, Math.min(W() - 30, cx + Math.cos(ang) * dist));
            r.by = Math.max(60, Math.min(H() - 28, gy + Math.sin(ang) * dist * 0.78));
          });
          blastInit = true;
        }
        var pB = (elap - T_SMASH) / (T_BLAST - T_SMASH);
        var outEase = 1 - Math.pow(1 - pB, 3);
        cx = d.centerX(); cy = d.screenCenterY();
        if (blastInit) {
          rings.forEach(function (r, idx) {
            r.x = cx + (r.bx - cx) * outEase;
            r.y = cy + (r.by - cy) * outEase;
            r.el.style.transform = 'translate(' + (r.x - 14).toFixed(1) + 'px,' + (r.y - 6.5).toFixed(1) + 'px) rotate(' + (outEase * 540 * r.dir).toFixed(0) + 'deg) scale(' + (1.2 - pB * 0.15).toFixed(2) + ')';
            if (Math.random() < 0.25) spawnTrail(r.x, r.y, '#fde047');
          });
        }
        requestAnimationFrame(animTenRings);
      } else if (elap < T_RETURN) {
        // PHASE 5: All 10 rings zip back gracefully onto Shang-Chi's forearms!
        var pR = (elap - T_BLAST) / (T_RETURN - T_BLAST);
        var backEase = pR * pR;
        cx = d.centerX() + d.face * 12; cy = d.screenCenterY() + 10;
        rings.forEach(function (r, idx) {
          r.x = r.bx + (cx - r.bx) * backEase;
          r.y = r.by + (cy - r.by) * backEase;
          var sc = 1.05 - 0.55 * backEase;
          r.el.style.opacity = (1 - 0.35 * backEase).toFixed(2);
          r.el.style.transform = 'translate(' + (r.x - 14).toFixed(1) + 'px,' + (r.y - 6.5).toFixed(1) + 'px) rotate(' + ((1 - pR) * 360 * r.dir).toFixed(0) + 'deg) scale(' + sc.toFixed(2) + ')';
        });
        requestAnimationFrame(animTenRings);
      } else {
        // Done! Lock rings back onto forearms with a golden glint!
        sound('clang');
        sparkBurst(d.centerX(), d.screenCenterY() + 8, ['#fde047', '#f59e0b', '#ffffff'], 16, 65);
        cleanupRings();
        d.act('bow', 1000);
      }
    }
    requestAnimationFrame(animTenRings);
    played(1); start();
  }

  // --- 13. SCARLET WITCH: LEVITATION + ROTATING CHAOS HEX MANDALA + ORBITING CHAOS ORBS + REALITY BEAM ---
  function scarletWitchPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'scarletwitch'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);
    var startY = d.y, hoverY = Math.max(d.y + 40, Math.min(H() * 0.48, 185));
    var cx = d.centerX(), cy = H() - 2 - hoverY - d.H / 2;

    // Giant Rotating Crimson Chaos Hex Mandala (concentric octagram & arcane rings)
    var mandala = sv('svg', { 'class': 'heroHexMandala', width: '166', height: '166', viewBox: '0 0 166 166' }, [
      sv('circle', { cx: '83', cy: '83', r: '74', fill: 'rgba(239, 68, 68, 0.14)', stroke: '#ef4444', 'stroke-width': '3.5', 'stroke-dasharray': '10 6' }),
      sv('circle', { cx: '83', cy: '83', r: '56', fill: 'none', stroke: '#fda4af', 'stroke-width': '2.4' }),
      sv('rect', { x: '43', y: '43', width: '80', height: '80', fill: 'none', stroke: '#ef4444', 'stroke-width': '3' }),
      sv('rect', { x: '43', y: '43', width: '80', height: '80', fill: 'none', stroke: '#f43f5e', 'stroke-width': '3', transform: 'rotate(45 83 83)' }),
      sv('polygon', { points: '83,22 136,114 30,114', fill: 'none', stroke: '#fecdd3', 'stroke-width': '2' }),
      sv('polygon', { points: '83,144 136,52 30,52', fill: 'none', stroke: '#fecdd3', 'stroke-width': '2' })
    ]);
    mandala.style.left = cx + 'px'; mandala.style.top = cy + 'px';
    fx.appendChild(mandala);
    setTimeout(function () { mandala.remove(); }, 1900);

    // Spawn 6 Orbiting Scarlet Chaos Reality Orbs!
    var orbs = [];
    for (var i = 0; i < 6; i++) {
      var oEl = el('div', { cls: 'heroChaosOrb' });
      fx.appendChild(oEl);
      orbs.push({ el: oEl, phase: (i / 6) * Math.PI * 2 });
    }

    // Floating Chaos Runes
    var runes = ['ᚦ', 'ᛟ', '✦', '◈', 'ᛉ', 'ᚱ'];
    runes.forEach(function (rn, idx) {
      setTimeout(function () {
        var rNode = el('div', { cls: 'heroChaosRune', text: rn });
        rNode.style.left = (cx + rnd(-85, 85)).toFixed(0) + 'px';
        rNode.style.top = (cy + rnd(-65, 55)).toFixed(0) + 'px';
        fx.appendChild(rNode);
        setTimeout(function () { rNode.remove(); }, 1400);
      }, idx * 110);
    });

    shockwave(d.centerX(), d.screenCenterY(), '#ef4444', 180);
    sparkBurst(d.centerX(), d.screenCenterY(), ['#ef4444', '#f43f5e', '#e879f9', '#ffffff'], 28, 125);
    d.say(isIntro ? 'Chaos Magic! 🔮🔴' : 'NO MORE LIMITS!! 🔴✨', 2500);
    sound('portal');

    var t0 = performance.now(), fired = false;
    function animSW(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'scarletwitch') {
        orbs.forEach(function (o) { o.el.remove(); });
        if (d) { d.suitBusy = false; d.hold = false; d.flag('power-glow', false); }
        return;
      }
      var liftP = Math.min(1, elap / 420);
      d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - liftP, 3)) + Math.sin(elap * 0.01) * 6;
      d.draw();
      var curX = d.centerX(), curY = d.screenCenterY();
      mandala.style.left = curX + 'px'; mandala.style.top = curY + 'px';

      if (elap < 1250) {
        var tighten = elap > 850 ? (elap - 850) / 400 : 0;
        var radX = 76 * (1 - tighten * 0.55), radY = 44 * (1 - tighten * 0.55);
        orbs.forEach(function (o, idx) {
          var a = o.phase + elap * 0.011;
          var ox = curX + Math.cos(a) * radX;
          var oy = curY + Math.sin(a) * radY;
          o.el.style.transform = 'translate(' + (ox - 10).toFixed(1) + 'px,' + (oy - 10).toFixed(1) + 'px) scale(' + (0.85 + Math.sin(a) * 0.25).toFixed(2) + ')';
          if (Math.random() < 0.35) spawnTrail(ox, oy, Math.random() < 0.6 ? '#ef4444' : '#e879f9');
        });
        requestAnimationFrame(animSW);
      } else {
        if (!fired) {
          fired = true;
          orbs.forEach(function (o) { o.el.remove(); });
          screenTint('radial-gradient(circle, rgba(239, 68, 68, .45), rgba(192, 38, 211, .28) 60%, transparent 88%)');
          triggerScreenQuake();
          shockwave(curX, curY, '#ef4444', 270);
          setTimeout(function () { shockwave(curX, curY, '#e879f9', 190); }, 70);
          comicPop('CHAOS MAGIC!!', curX, curY - 72, '#fda4af', '#881337');
          fireBeam(d, 'linear-gradient(90deg, #fecdd3, #ef4444 42%, #c026d3 100%)', '#ef4444');
          sparkBurst(curX, curY, ['#ef4444', '#f43f5e', '#e879f9', '#ffffff'], 38, 175);
          d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
          setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
          d.flyTo(rnd(80, Math.max(120, W() - d.W - 80)), rnd(H() * 0.26, H() * 0.68), 310, function () {
            d.until = performance.now() + 1000;
          });
        }
      }
    }
    requestAnimationFrame(animSW);
    played(1); start();
  }

  // --- 14. MR. FANTASTIC: ELASTIC STRETCH + 3-WALL RICOCHET SLINGSHOT FIST ---
  function mrFantasticPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.elasticBusy) return;
    d.hero = 'mrfantastic'; d.paint();
    d.elasticBusy = true; d.flag('power-glow', true); d.flag('elastic-stretch', true);
    var dir = (d.x > W() * 0.75) ? -1 : (d.x < W() * 0.25) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();
    comicPop('STRETCH!!', cx, cy - 55, '#93c5fd', '#1e3a8a');
    d.say(isIntro ? 'Fantastic stretch! 4️⃣🌀' : 'Elastic Slingshot!! 🌀💥', 2200);
    sound('squeak');

    // Create elastic rubber-band arm polyline + giant blue-white Mega-Fist!
    var armPoly = sv('polyline', { points: '', fill: 'none', stroke: '#2563eb', 'stroke-width': '11', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    var armCore = sv('polyline', { points: '', fill: 'none', stroke: '#93c5fd', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    webSvg.appendChild(armPoly); webSvg.appendChild(armCore);
    var fist = el('div', { cls: 'heroElasticFist' });
    fx.appendChild(fist);

    var fxPos = cx + dir * 24, fyPos = cy - 6;
    var vx = dir * 920, vy = -460, bounces = 0, t0 = performance.now(), lt = t0;
    shockwave(fxPos, fyPos, '#3b82f6', 85);

    function cleanupElastic() {
      armPoly.remove(); armCore.remove(); fist.remove();
      if (d) { d.elasticBusy = false; d.flag('elastic-stretch', false); d.flag('power-glow', false); }
    }

    function stepElastic(now) {
      var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
      if (!d || getCfg(d.cfgIdx).outfit !== 'mrfantastic') { cleanupElastic(); return; }
      var ax = d.centerX() + d.face * (d.W * 0.25), ay = d.screenCenterY() + 4;

      if (bounces < 3) {
        fxPos += vx * dt; fyPos += vy * dt;
        var hit = false;
        if (fxPos < 24) { fxPos = 24; vx = Math.abs(vx); hit = true; }
        else if (fxPos > W() - 24) { fxPos = W() - 24; vx = -Math.abs(vx); hit = true; }
        if (fyPos < 24) { fyPos = 24; vy = Math.abs(vy); hit = true; }
        else if (fyPos > H() - 24) { fyPos = H() - 24; vy = -Math.abs(vy); hit = true; }
        if (hit) {
          bounces++;
          sound('chime');
          shockwave(fxPos, fyPos, '#3b82f6', 95);
          sparkBurst(fxPos, fyPos, ['#3b82f6', '#93c5fd', '#ffffff'], 16, 75);
          if (bounces === 2) comicPop('BOING!!', fxPos, Math.max(60, fyPos - 35), '#bfdbfe', '#1d4ed8');
        }
      } else {
        // Snap back like a rubber band into Mr. Fantastic!
        var dx = ax - fxPos, dy = ay - fyPos, dist = Math.hypot(dx, dy);
        if (dist < 32 || now - t0 > 3200) {
          cleanupElastic();
          d.hop(340); d.once('flipT');
          shockwave(ax, ay, '#3b82f6', 90);
          sparkBurst(ax, ay, ['#3b82f6', '#ffffff'], 14, 65);
          sound('squeak');
          return;
        }
        vx = (dx / dist) * 1150; vy = (dy / dist) * 1150;
        fxPos += vx * dt; fyPos += vy * dt;
      }

      // Draw wavy sinusoidal elastic arm from pet to fist
      var pts = [];
      for (var s = 0; s <= 10; s++) {
        var t = s / 10;
        var wave = Math.sin(t * Math.PI * 3 + now * 0.025) * Math.sin(t * Math.PI) * 14;
        var px = ax + (fxPos - ax) * t;
        var py = ay + (fyPos - ay) * t + wave;
        pts.push(px.toFixed(1) + ',' + py.toFixed(1));
      }
      var ptsStr = pts.join(' ');
      armPoly.setAttribute('points', ptsStr);
      armCore.setAttribute('points', ptsStr);
      fist.style.transform = 'translate(' + (fxPos - 19).toFixed(1) + 'px,' + (fyPos - 19).toFixed(1) + 'px) scale(' + (1 + Math.sin(now * 0.02) * 0.14).toFixed(2) + ')';
      requestAnimationFrame(stepElastic);
    }
    requestAnimationFrame(stepElastic);
    played(1); start();
  }

  // --- 15. INVISIBLE WOMAN: PSIONIC INVISIBILITY + NESTED FORCE-FIELD DOMES & HEX SHIELDS ---
  function invisibleWomanPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'invisiblewoman'; d.paint();
    d.flag('power-glow', true);
    d.flag('invis-phase', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'Psionic Force Field! 💠🛡️' : 'INVISIBLE SHIELD BURST!! 🛡️✨', 2400);
    comicPop('FORCE FIELD!!', cx, cy - 68, '#bae6fd', '#0369a1');
    sound('portal');

    // Spawn 2 nested expanding glowing Cyan Psionic Force-Field Domes!
    [150, 235].forEach(function (sz, idx) {
      setTimeout(function () {
        var dome = el('div', { cls: 'heroForceDome' });
        dome.style.left = d.centerX() + 'px';
        dome.style.top = d.screenCenterY() + 'px';
        dome.style.width = sz + 'px'; dome.style.height = sz + 'px';
        fx.appendChild(dome);
        setTimeout(function () { dome.remove(); }, 1550);
      }, idx * 140);
    });

    // Launch ball upward inside an anti-gravity psionic bubble if nearby!
    if (ball.mode === 'rest') {
      ball.mode = 'fly'; ball.vy = rnd(620, 840); ball.vx = (ball.x >= cx ? 1 : -1) * rnd(220, 420);
    }

    // Spawn 4 orbiting Hexagonal Psionic Shield Plates!
    var hexes = [];
    for (var i = 0; i < 4; i++) {
      var hSvg = sv('svg', { 'class': 'heroForceHex', width: '40', height: '40', viewBox: '0 0 40 40' }, [
        sv('polygon', { points: '20,2 36,11 36,29 20,38 4,29 4,11', fill: 'rgba(56, 189, 248, 0.35)', stroke: '#e0f2fe', 'stroke-width': '2.6' }),
        sv('polygon', { points: '20,8 30,14 30,26 20,32 10,26 10,14', fill: 'none', stroke: '#7dd3fc', 'stroke-width': '1.4' })
      ]);
      fx.appendChild(hSvg);
      hexes.push({ el: hSvg, phase: (i / 4) * Math.PI * 2 });
    }

    var t0 = performance.now(), popped = false;
    function animIW(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'invisiblewoman') {
        hexes.forEach(function (h) { h.el.remove(); });
        if (d) { d.flag('invis-phase', false); d.flag('power-glow', false); }
        return;
      }
      var curX = d.centerX(), curY = d.screenCenterY();
      if (elap < 1250) {
        var expand = elap > 900 ? (elap - 900) / 350 : 0;
        var rad = 64 + expand * 160;
        hexes.forEach(function (h) {
          var a = h.phase + elap * 0.008;
          var hx = curX + Math.cos(a) * rad, hy = curY + Math.sin(a) * (rad * 0.65);
          h.el.style.opacity = (1 - expand * 0.85).toFixed(2);
          h.el.style.transform = 'translate(' + (hx - 20).toFixed(1) + 'px,' + (hy - 20).toFixed(1) + 'px) rotate(' + (elap * 0.3).toFixed(0) + 'deg)';
          if (Math.random() < 0.25) spawnTrail(hx, hy, '#7dd3fc');
        });
        requestAnimationFrame(animIW);
      } else if (!popped) {
        popped = true;
        hexes.forEach(function (h) { h.el.remove(); });
        d.flag('invis-phase', false);
        screenTint('radial-gradient(circle, rgba(186, 230, 253, .72), rgba(56, 189, 248, .22) 60%, transparent 88%)');
        shockwave(curX, curY, '#38bdf8', 250);
        sparkBurst(curX, curY, ['#38bdf8', '#7dd3fc', '#e0f2fe', '#ffffff'], 34, 165);
        sound('chime');
        d.hop(340); d.once('spin');
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }
    requestAnimationFrame(animIW);
    played(1); start();
  }

  // --- 16. HUMAN TORCH: FLAME ON! + SUPERSONIC FIRE SPIRAL + SUPERNOVA EXPLOSION ---
  function humanTorchPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'humantorch'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'FLAME ON!! 🔥🚀' : 'SUPERNOVA!! ☀️💥', 2600);
    comicPop('FLAME ON!!', cx, cy - 58, '#fef08a', '#dc2626');
    screenTint('radial-gradient(circle, rgba(254, 240, 138, .65), rgba(249, 115, 22, .32) 55%, transparent 85%)');
    shockwave(cx, cy, '#f97316', 180);
    sparkBurst(cx, cy, ['#fef08a', '#f97316', '#ef4444', '#ffffff'], 30, 130);
    sound('powerup');

    var startX = d.x, startY = d.y;
    var apexX = Math.max(60, Math.min(W() - d.W - 60, W() / 2 - d.W / 2));
    var apexY = Math.max(150, Math.min(H() - d.H - 110, H() * 0.48));
    var t0 = performance.now(), novaDone = false;

    function spawnFlamePuff(x, y, sz) {
      var fp = el('div', { cls: 'heroFlameTrail' });
      fp.style.width = sz + 'px'; fp.style.height = sz + 'px';
      fp.style.left = (x - sz / 2).toFixed(1) + 'px'; fp.style.top = (y - sz / 2).toFixed(1) + 'px';
      fx.appendChild(fp);
      setTimeout(function () { fp.remove(); }, 540);
    }

    function animTorch(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'humantorch') {
        if (d) { d.suitBusy = false; d.hold = false; d.tilt = 0; d.flag('power-glow', false); }
        return;
      }
      if (elap < 1150) {
        // Blazing supersonic figure-8 / loop flight across the screen!
        var p = elap / 1150;
        var baseX = startX + (apexX - startX) * p;
        var baseY = startY + (apexY - startY) * Math.sin(p * Math.PI * 0.5);
        var loopX = Math.sin(p * Math.PI * 2) * Math.min(220, W() * 0.24);
        var loopY = Math.sin(p * Math.PI * 4) * 58;
        var nx = Math.max(20, Math.min(W() - d.W - 20, baseX + loopX));
        var ny = Math.max(30, Math.min(H() - d.H - 30, baseY + loopY));
        d.face = nx >= d.x ? 1 : -1;
        d.tilt = -18 * d.face;
        d.x = nx; d.y = ny; d.draw();
        spawnFlamePuff(d.centerX(), d.screenCenterY(), rnd(14, 24));
        if (Math.random() < 0.55) sparkBurst(d.centerX(), d.screenCenterY(), ['#fef08a', '#f97316', '#ef4444'], 5, 45);
        requestAnimationFrame(animTorch);
      } else if (!novaDone) {
        novaDone = true;
        d.tilt = 0; d.draw();
        var sx = d.centerX(), sy = d.screenCenterY();
        // SUPERNOVA SOLAR DETONATION!
        triggerScreenQuake();
        screenTint('radial-gradient(circle, rgba(255, 255, 255, .95), rgba(254, 240, 138, .65) 45%, rgba(239, 68, 68, .35) 75%, transparent)');
        var pillar = el('div', { cls: 'heroFirePillar' });
        pillar.style.left = sx + 'px';
        fx.appendChild(pillar);
        setTimeout(function () { pillar.remove(); }, 650);

        shockwave(sx, sy, '#ffffff', 320);
        setTimeout(function () { shockwave(sx, sy, '#facc15', 250); }, 65);
        setTimeout(function () { shockwave(sx, sy, '#ef4444', 180); }, 130);
        sparkBurst(sx, sy, ['#ffffff', '#fef08a', '#f97316', '#ef4444'], 46, 215);
        comicPop('SUPERNOVA!!', sx, Math.max(70, sy - 64), '#fef08a', '#b91c1c');
        sound('smash');
        setTimeout(function () { sound('thunder'); }, 70);

        d.suitBusy = false; d.hold = false; d.until = performance.now() + 1100;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 700);
      }
    }
    requestAnimationFrame(animTorch);
    played(1); start();
  }

  // --- 17. THE THING: IT'S CLOBBERIN' TIME! + TRIPLE SEISMIC BOULDER SLAM ---
  function thingPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.suitBusy) return;
    d.hero = 'thing'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.set('bow'); d.flag('clobber-charge', true); d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();
    d.say(isIntro ? 'IT’S CLOBBERIN’ TIME!! 🪨💥' : 'CLOBBERIN’ TIME!! 🪨🔥', 2600);
    comicPop('CLOBBERIN’ TIME!!', cx, cy - 64, '#fdba74', '#7c2d12');
    shockwave(cx, cy, '#ea580c', 140);
    sound('smash');

    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'thing') {
        if (d) { d.flag('clobber-charge', false); d.flag('power-glow', false); d.suitBusy = false; }
        return;
      }
      d.flag('clobber-charge', false);
      // Meteor leap into the air!
      var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
      d.face = dir;
      var leapStart = performance.now(), startX = d.x, targetX = Math.max(40, Math.min(W() - d.W - 40, d.x + dir * 130));
      var slammed = false;
      function animThing(now) {
        var elap = now - leapStart;
        if (!d || getCfg(d.cfgIdx).outfit !== 'thing') {
          if (d) { d.suitBusy = false; d.hold = false; d.flag('air-dive', false); d.flag('smashing', false); d.flag('power-glow', false); }
          return;
        }
        if (elap < 460) {
          var p = elap / 460;
          d.x = startX + (targetX - startX) * p;
          d.y = Math.sin(p * Math.PI) * 195;
          if (p > 0.5) d.flag('air-dive', true);
          d.draw();
          if (Math.random() < 0.45) spawnTrail(d.centerX(), d.screenCenterY(), '#fb923c');
          requestAnimationFrame(animThing);
        } else if (!slammed) {
          slammed = true;
          d.x = targetX; d.y = 0;
          d.flag('air-dive', false); d.flag('smashing', true);
          setTimeout(function () { if (d) d.flag('smashing', false); }, 420);
          d.draw();

          var hx = d.centerX(), hy = H() - 14;
          triggerScreenQuake();
          screenTint('radial-gradient(circle at 50% 88%, rgba(234, 88, 12, .52), rgba(251, 146, 60, .18) 55%, transparent 82%)');
          spawnGroundCrater(hx, '#fb923c');
          shockwave(hx, hy, '#ea580c', 300);
          setTimeout(function () { shockwave(hx, hy, '#fdba74', 215); }, 75);
          setTimeout(function () { shockwave(hx, hy, '#3b82f6', 145); }, 150);
          sparkBurst(hx, hy - 12, ['#ea580c', '#fb923c', '#fde047', '#ffffff'], 34, 180);
          sound('smash');
          setTimeout(function () { sound('thunder'); }, 70);

          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(660, 920); ball.vx = (ball.x >= hx ? 1 : -1) * rnd(260, 480);
          }

          // Flying rocky boulder avalanche!
          var cols = ['#ea580c', '#c2410c', '#9a3412', '#fb923c', '#78350f', '#57534e'];
          for (var i = 0; i < 30; i++) {
            var rk = el('div', { cls: 'heroDebris' });
            var sz = rnd(9, 21);
            rk.style.width = sz.toFixed(0) + 'px'; rk.style.height = (sz * rnd(0.75, 1.15)).toFixed(0) + 'px';
            rk.style.left = (hx + rnd(-28, 28)).toFixed(0) + 'px'; rk.style.top = (hy - 8) + 'px';
            rk.style.background = pick(cols);
            rk.style.setProperty('--dx', rnd(-260, 260).toFixed(0) + 'px');
            rk.style.setProperty('--dy', rnd(-295, -50).toFixed(0) + 'px');
            rk.style.setProperty('--rot', rnd(-540, 540).toFixed(0) + 'deg');
            fx.appendChild(rk);
            setTimeout(function (node) { return function () { node.remove(); }; }(rk), 1050);
          }

          d.suitBusy = false; d.hold = false; d.until = performance.now() + 1000;
          setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
        }
      }
      requestAnimationFrame(animThing);
    }, 340);
    played(1); start();
  }

  // --- 4️⃣ FANTASTIC FOUR SQUAD FORMATION! ---
  function fantasticFourAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    setMenuOpen(false);

    // Ensure at least 4 pets (1 main + 3 friends) for the Fantastic Four!
    ensureFriendsArray();
    if (P.friendCount < 3) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    dog.say('FANTASTIC FOUR... FLAME ON!! 4️⃣🔥', 3000);
    comicPop('FANTASTIC FOUR!!', W() / 2, H() * 0.26, '#93c5fd', '#1d4ed8');
    sound('powerup');

    var n = dogs.length;
    var spacing = Math.min(118, Math.max(76, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    dogs.forEach(function (dd, idx) {
      dd.suitBusy = true; dd.follow = false; dd.petting = false; dd.flying = false; dd.y = 0; dd.tilt = 0;
      dd.hero = ''; dd.scaleMult = 1; dd.targetScale = 1; dd.size(getCfg(dd.cfgIdx).size || P.size);
      var targetX = Math.max(20, Math.min(W() - dd.W - 20, startX + idx * spacing - dd.W / 2));
      dd.goTo(targetX, 340, function () {
        dd.face = (idx < n / 2) ? 1 : -1;
        dd.set('bow');
      }, 'run zoom');
      if (idx > 0) dd.say('4️⃣ Ready!', 1400);
    });
    start();

    setTimeout(function () {
      var midX = W() / 2, midY = H() * 0.34;
      // Giant glowing blue-white "4" Sky-Flare!
      var flare = sv('svg', { 'class': 'heroFF4Flare', width: '160', height: '160', viewBox: '0 0 160 160' }, [
        sv('circle', { cx: '80', cy: '80', r: '66', fill: 'rgba(37, 99, 235, 0.28)', stroke: '#93c5fd', 'stroke-width': '5' }),
        sv('circle', { cx: '80', cy: '80', r: '54', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.5', 'stroke-dasharray': '10 6' }),
        sv('text', { x: '80', y: '108', 'text-anchor': 'middle', 'font-size': '84', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#ffffff', stroke: '#1d4ed8', 'stroke-width': '3', text: '4' })
      ]);
      flare.style.left = midX + 'px'; flare.style.top = midY + 'px';
      fx.appendChild(flare);
      setTimeout(function () { flare.remove(); }, 1850);

      screenTint('radial-gradient(circle, rgba(147, 197, 253, .82), rgba(37, 99, 235, .28) 60%, transparent 90%)');
      triggerScreenQuake();
      sound('thunder');

      dogs.forEach(function (dd, idx) {
        var heroId = FF4_KEYS[idx % FF4_KEYS.length];
        var cfg = getCfg(dd.cfgIdx);
        cfg.outfit = heroId;
        dd.suitBusy = false;
        dressPet(dd, true);
        shockwave(dd.centerX(), H() - 20, '#3b82f6', 165);
        sparkBurst(dd.centerX(), H() - 26, ['#3b82f6', '#93c5fd', '#f97316', '#ffffff'], 22, 130);
        setTimeout(function () {
          triggerSuperSuitUp(dd, heroId);
        }, idx * 220);
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(4);
      setTimeout(function () { assembleBusy = false; }, 1600);
    }, 1250);
  }

  // --- VILLAIN 1: DOCTOR DOOM — EMERALD ARCANE LIGHTNING + PLASMA BEAM ---
  function doomPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'doom'; d.paint(); d.flying = true; d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();
    spawnLightning(cx, cy, '#22c55e', 13);
    screenTint('rgba(34, 197, 94, .25)');
    triggerScreenQuake();
    sound('thunder');
    comicPop('DOOM!!', cx, cy - 64, '#4ade80', '#052e16');
    d.say(isIntro ? 'Bow before DOOM! 🟢⚡' : 'Mystic Doom Beam! 🟢💥', 2400);
    if (d.y < 80) { d.flyTo(d.x, 120, 260, function () { fireBeam(d, 'linear-gradient(90deg, #dcfce7, #22c55e 45%, #15803d 100%)', '#22c55e'); }); }
    else { fireBeam(d, 'linear-gradient(90deg, #dcfce7, #22c55e 45%, #15803d 100%)', '#22c55e'); }
    played(1); start();
  }

  // --- VILLAIN 2: ULTRON — CRIMSON BEAM + 3 SWOOPING ULTRON DRONES ---
  function ultronPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'ultron'; d.paint(); d.flying = true; d.flag('power-glow', true);
    fireBeam(d, 'linear-gradient(90deg, #fee2e2, #ef4444 45%, #991b1b 100%)', '#ef4444', isIntro ? 'No strings on me... 🤖🔴' : 'Ultron Drones, attack! 🤖');
    // Summon 3 swooping Ultron Sentry drones across the screen!
    for (var i = 0; i < 3; i++) {
      (function (idx) {
        setTimeout(function () {
          var dr = el('div', { cls: 'heroPropSpin', text: '🤖' });
          dr.style.fontSize = '22px';
          dr.style.filter = 'drop-shadow(0 0 8px #ef4444)';
          fx.appendChild(dr);
          var left = idx % 2 === 0;
          var x = left ? -30 : W() + 30, vx = (left ? 1 : -1) * rnd(460, 620);
          var baseY = rnd(80, H() * 0.65), t0 = performance.now(), lt = t0;
          function stepDrone(now) {
            var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
            x += vx * dt;
            var y = baseY + Math.sin((now - t0) / 140) * 32;
            dr.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
            if (Math.random() < 0.45) spawnTrail(x + 11, y + 11, '#ef4444');
            if (x > -60 && x < W() + 60) requestAnimationFrame(stepDrone);
            else dr.remove();
          }
          requestAnimationFrame(stepDrone);
        }, idx * 180);
      })(i);
    }
    played(1); start();
  }

  // --- VILLAIN 3: THANOS — ALL 6 INFINITY STONES + THE SNAP! ---
  function thanosPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'thanos'; d.paint(); d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();
    var stones = ['#a855f7', '#3b82f6', '#ef4444', '#f97316', '#22c55e', '#fde047'];
    d.say(isIntro ? 'I am... inevitable. 🟣🫰' : 'THE SNAP!! 🫰✨', 2600);
    // All 6 colored Infinity Stone rings pulse rapidly!
    stones.forEach(function (col, idx) {
      setTimeout(function () {
        shockwave(d.centerX(), d.screenCenterY(), col, 90 + idx * 34);
        sound('chime');
      }, idx * 75);
    });
    // THE SNAP!
    setTimeout(function () {
      var sx = d.centerX(), sy = d.screenCenterY();
      screenTint('radial-gradient(circle, rgba(254, 240, 138, .92), rgba(234, 179, 8, .35) 55%, rgba(147, 51, 234, .2))');
      triggerScreenQuake();
      sound('snap');
      comicPop('SNAP!!', sx, sy - d.H - 32, '#fef08a', '#581c87');
      sparkBurst(sx, sy, stones, 40, 210);
      // 45 swirling cosmic snap-dust particles drifting away across the screen!
      for (var i = 0; i < 45; i++) {
        var dust = el('div', { cls: 'heroDust' });
        dust.style.left = rnd(40, W() - 40).toFixed(0) + 'px';
        dust.style.top = rnd(60, H() - 30).toFixed(0) + 'px';
        dust.style.background = pick(['#a8a29e', '#78716c', '#d6d3d1', '#fde047', '#c084fc']);
        dust.style.setProperty('--dx', rnd(80, 240).toFixed(0) + 'px');
        dust.style.setProperty('--dy', rnd(-180, -30).toFixed(0) + 'px');
        fx.appendChild(dust);
        setTimeout(function (node) { return function () { node.remove(); }; }(dust), 1850);
      }
      setTimeout(function () { d.flag('power-glow', false); }, 800);
    }, 520);
    played(1); start();
  }

  // --- VILLAIN 4: GALACTUS — SUMMON & DEVOUR A MINI EARTH PLANET! ---
  function galactusPower(d, isIntro) {
    if (!d || !isVisibleHere()) return;
    d.hero = 'galactus'; d.paint(); d.flying = true; d.flag('power-glow', true);
    var px = Math.max(90, Math.min(W() - 90, d.centerX() + d.face * 170));
    var py = Math.max(110, Math.min(H() - 120, d.screenCenterY() - 30));
    var planet = el('div', { cls: 'heroPlanet' });
    planet.style.left = px + 'px'; planet.style.top = py + 'px';
    fx.appendChild(planet);
    shockwave(px, py, '#c026d3', 160);
    comicPop('GALACTUS!!', d.centerX(), d.screenCenterY() - d.H * 0.7, '#f0abfc', '#581c87');
    d.say(isIntro ? 'I hunger for worlds! 🌌🪐' : 'DEVOURING PLANET!! 🪐💥', 2600);
    sound('powerup');

    setTimeout(function () {
      fireBeam(d, 'linear-gradient(90deg, #f0abfc, #c026d3 45%, #581c87 100%)', '#c026d3');
      triggerScreenQuake();
      planet.style.transform = 'translate(-50%, -50%) scale(0.08) rotate(320deg)';
      planet.style.opacity = '0';
      setTimeout(function () {
        planet.remove();
        shockwave(px, py, '#e879f9', 260);
        sparkBurst(px, py, ['#38bdf8', '#22c55e', '#c026d3', '#f0abfc', '#ffffff'], 40, 190);
        sound('smash');
        d.flag('power-glow', false);
      }, 560);
    }, 480);
    played(1); start();
  }

  // --- VILLAIN 5: LOKI — EMERALD ILLUSION CLONES + TRICKSTER SWAP + SCEPTER BLAST! ---
  function lokiPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.lokiBusy) return;
    d.hero = 'loki'; d.paint();
    d.lokiBusy = true; d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    shockwave(cx, cy, '#22c55e', 175);
    sparkBurst(cx, cy, ['#22c55e', '#4ade80', '#facc15', '#38bdf8', '#ffffff'], 26, 120);
    comicPop(isIntro ? 'GLORIOUS PURPOSE!!' : 'MISCHIEF!!', cx, cy - 62, '#fde047', '#14532d');
    d.say(isIntro ? 'Kneel before Loki! 🐍✨' : 'Which one is real?! 🐍✨', 2500);
    sound('portal');

    // Phase 1: Spawn 2 shimmering emerald Illusion Clones flanking Loki!
    var leftX = Math.max(24, d.x - 135);
    var rightX = Math.min(W() - d.W - 24, d.x + 135);
    var clonePositions = [
      { x: leftX, face: 1 },
      { x: rightX, face: -1 }
    ];
    var clones = clonePositions.map(function (cp) {
      var wrap = el('div', { cls: 'heroLokiClone ' + d.el.className });
      wrap.style.width = d.W + 'px';
      wrap.style.height = d.H + 'px';
      wrap.style.transform = 'translate(' + d.x.toFixed(1) + 'px,' + (-d.y).toFixed(1) + 'px)';
      wrap.style.opacity = '0.15';
      var cloneSvg = d.svg.cloneNode(true);
      cloneSvg.style.transform = cp.face < 0 ? 'scaleX(-1)' : '';
      wrap.appendChild(cloneSvg);
      fx.appendChild(wrap);
      void wrap.offsetWidth;
      wrap.style.opacity = '0.88';
      wrap.style.transform = 'translate(' + cp.x.toFixed(1) + 'px,' + (-d.y - 14).toFixed(1) + 'px)';
      return { el: wrap, x: cp.x, face: cp.face };
    });

    d.hop(320);

    // Phase 2: Trickster Teleport Swap + Shatter Clones into Emerald Sparks & Daggers!
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'loki') {
        clones.forEach(function (c) { c.el.remove(); });
        if (d) { d.lokiBusy = false; d.flag('power-glow', false); }
        return;
      }
      var targetClone = (d.x < W() / 2) ? clones[1] : clones[0];
      var oldX = d.centerX(), oldY = d.screenCenterY();

      // Shatter decoys + launch spinning emerald trickster daggers!
      clones.forEach(function (c) {
        var bx = c.x + d.W / 2, by = H() - 2 - d.y - d.H / 2;
        sparkBurst(bx, by, ['#22c55e', '#4ade80', '#facc15', '#ffffff'], 18, 90);
        shockwave(bx, by, '#22c55e', 110);
        c.el.style.opacity = '0';
        setTimeout(function () { c.el.remove(); }, 280);
      });
      sparkBurst(oldX, oldY, ['#22c55e', '#facc15', '#38bdf8'], 20, 95);

      // Teleport Loki to the chosen decoy's position & face inward!
      d.x = targetClone.x;
      d.face = targetClone.x > W() / 2 ? -1 : 1;
      d.draw();
      sound('snikt');

      // Launch 2 spinning emerald mischief daggers
      [-1, 1].forEach(function (sg) {
        var dag = el('div', { cls: 'heroPropSpin', text: '🗡️' });
        dag.style.fontSize = '22px';
        dag.style.filter = 'drop-shadow(0 0 8px #22c55e)';
        fx.appendChild(dag);
        var dx = d.centerX(), dy = d.screenCenterY() - 8, vx = d.face * 740, vy = sg * 140, t0 = performance.now(), lt = t0, rot = 0;
        function stepDag(now) {
          var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
          dx += vx * dt; dy += vy * dt; rot += 1400 * dt;
          dag.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
          if (Math.random() < 0.45) spawnTrail(dx + 8, dy + 8, '#22c55e');
          if (now - t0 < 850 && dx > -40 && dx < W() + 40 && dy > -40 && dy < H() + 40) requestAnimationFrame(stepDag);
          else dag.remove();
        }
        requestAnimationFrame(stepDag);
      });

      // Phase 3: Fire Cyan-Emerald Chitauri Mind-Stone Scepter Blast!
      setTimeout(function () {
        if (!d || getCfg(d.cfgIdx).outfit !== 'loki') {
          if (d) { d.lokiBusy = false; d.flag('power-glow', false); }
          return;
        }
        screenTint('radial-gradient(circle, rgba(56, 189, 248, .35), rgba(34, 197, 94, .28) 60%, transparent 88%)');
        fireBeam(d, 'linear-gradient(90deg, #e0f2fe, #38bdf8 38%, #22c55e 78%, #facc15 100%)', '#22c55e', 'Too slow! 🐍⚡');
        d.hop(280); d.once('spin');
        d.lokiBusy = false;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }, 150);
    }, 640);

    played(1); start();
  }

  // --- VILLAIN 6: DARKSEID — BOOM TUBE + TWIN ZIGZAGGING OMEGA BEAMS! ---
  function darkseidPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.omegaBusy) return;
    d.hero = 'darkseid'; d.paint();
    d.omegaBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.75) ? -1 : (d.x < W() * 0.25) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    var bt = el('div', { cls: 'heroBoomTube' });
    bt.style.left = Math.max(70, Math.min(W() - 70, cx - dir * 24)) + 'px';
    bt.style.top = cy + 'px';
    fx.appendChild(bt);
    setTimeout(function () { bt.remove(); }, 1400);

    shockwave(cx, cy, '#ef4444', 190);
    comicPop(isIntro ? 'DARKSEID IS.' : 'OMEGA BEAMS!!', cx, cy - d.H - 24, '#fca5a5', '#7f1d1d');
    d.say(isIntro ? 'I am the New God of Apokolips! 🔴Ω' : 'None escape the Omega Beams!! 🔴⚡', 2600);
    sound('portal');

    var eyeX = cx + dir * (d.W * 0.32), eyeY = cy - d.H * 0.12;
    var targetX = (ball.mode === 'rest' && Math.abs(ball.x - cx) > 90)
      ? ball.x
      : Math.max(70, Math.min(W() - 70, cx + dir * rnd(280, Math.min(560, W() * 0.62))));
    var targetY = H() - 24;

    function buildZigzagPoints(yOffset) {
      var x1 = eyeX + dir * 75, y1 = eyeY + yOffset;
      var x2 = x1 + dir * 85, y2 = Math.max(70, y1 - 115 - yOffset * 1.4);
      var x3 = (x2 + targetX) * 0.52, y3 = y2 + 95;
      var x4 = targetX - dir * 55, y4 = Math.max(85, y3 - 120);
      return [
        [eyeX, eyeY + yOffset * 0.4],
        [x1, y1],
        [x2, y2],
        [x3, y3],
        [x4, y4],
        [targetX, targetY]
      ];
    }

    var paths = [buildZigzagPoints(-12), buildZigzagPoints(14)];
    var omegaSvg = sv('svg', { 'class': 'heroOmegaSvg', width: String(W()), height: String(H()) });
    var lines = paths.map(function () {
      var outer = sv('polyline', { points: '', fill: 'none', stroke: '#dc2626', 'stroke-width': '11', 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
      var mid   = sv('polyline', { points: '', fill: 'none', stroke: '#ef4444', 'stroke-width': '6',  'stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
      var core  = sv('polyline', { points: '', fill: 'none', stroke: '#fef08a', 'stroke-width': '2.4','stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
      omegaSvg.appendChild(outer); omegaSvg.appendChild(mid); omegaSvg.appendChild(core);
      return { outer: outer, mid: mid, core: core };
    });
    fx.appendChild(omegaSvg);

    setTimeout(function () { sound('laser'); }, 180);
    var t0 = performance.now(), hitDone = false;

    function animOmega(now) {
      var elap = now - t0;
      if (!d || getCfg(d.cfgIdx).outfit !== 'darkseid') {
        omegaSvg.remove();
        if (d) { d.omegaBusy = false; d.flag('power-glow', false); }
        return;
      }
      var prog = Math.min(1, elap / 460);
      paths.forEach(function (pts, pi) {
        var totalSegs = pts.length - 1;
        var scaled = prog * totalSegs;
        var fullSegs = Math.floor(scaled);
        var frac = scaled - fullSegs;
        var drawn = [pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1)];
        var tipX = pts[0][0], tipY = pts[0][1];
        for (var s = 0; s < fullSegs; s++) {
          drawn.push(pts[s + 1][0].toFixed(1) + ',' + pts[s + 1][1].toFixed(1));
          tipX = pts[s + 1][0]; tipY = pts[s + 1][1];
        }
        if (fullSegs < totalSegs) {
          tipX = pts[fullSegs][0] + (pts[fullSegs + 1][0] - pts[fullSegs][0]) * frac;
          tipY = pts[fullSegs][1] + (pts[fullSegs + 1][1] - pts[fullSegs][1]) * frac;
          drawn.push(tipX.toFixed(1) + ',' + tipY.toFixed(1));
        }
        var str = drawn.join(' ');
        lines[pi].outer.setAttribute('points', str);
        lines[pi].mid.setAttribute('points', str);
        lines[pi].core.setAttribute('points', str);
        if (prog < 1 && Math.random() < 0.6) spawnTrail(tipX, tipY, '#ef4444');
      });

      if (elap < 460) {
        requestAnimationFrame(animOmega);
      } else if (elap < 960) {
        if (!hitDone) {
          hitDone = true;
          triggerScreenQuake();
          screenTint('radial-gradient(circle at 50% 80%, rgba(239, 68, 68, .58), rgba(127, 29, 29, .22) 60%, transparent 90%)');
          spawnGroundCrater(targetX, '#ef4444');
          shockwave(targetX, targetY, '#ef4444', 280);
          setTimeout(function () { shockwave(targetX, targetY, '#fef08a', 175); }, 70);
          sparkBurst(targetX, targetY - 12, ['#ef4444', '#f97316', '#fef08a', '#ffffff'], 42, 195);
          sound('smash');
          setTimeout(function () { sound('thunder'); }, 75);
          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(720, 960); ball.vx = (ball.x >= targetX ? 1 : -1) * rnd(300, 520);
          }
        }
        omegaSvg.style.opacity = String(Math.max(0, 1 - (elap - 460) / 500));
        requestAnimationFrame(animOmega);
      } else {
        omegaSvg.remove();
        d.omegaBusy = false;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 450);
      }
    }
    requestAnimationFrame(animOmega);
    played(1); start();
  }

  // --- DISPATCHERS FOR ANY PET ---
  function triggerSuperSuitUp(d, outfitId) {
    if (!d) return;
    if (outfitId === 'ironman') suitUpIronMan(d);
    else if (outfitId === 'hulk') suitUpHulk(d);
    else if (outfitId === 'thor') suitUpThor(d);
    else if (outfitId === 'cap') suitUpCap(d);
    else if (outfitId === 'spidey') spideyPower(d, true);
    else if (outfitId === 'antman') antmanPower(d, true);
    else if (outfitId === 'moonknight') moonKnightPower(d, true);
    else if (outfitId === 'wolverine') wolverinePower(d, true);
    else if (outfitId === 'strange') strangePower(d, true);
    else if (outfitId === 'panther') pantherPower(d, true);
    else if (outfitId === 'greenlantern') greenLanternPower(d, true);
    else if (outfitId === 'shangchi') shangChiPower(d, true);
    else if (outfitId === 'scarletwitch') scarletWitchPower(d, true);
    else if (outfitId === 'mrfantastic') mrFantasticPower(d, true);
    else if (outfitId === 'invisiblewoman') invisibleWomanPower(d, true);
    else if (outfitId === 'humantorch') humanTorchPower(d, true);
    else if (outfitId === 'thing') thingPower(d, true);
    else if (outfitId === 'doom') doomPower(d, true);
    else if (outfitId === 'ultron') ultronPower(d, true);
    else if (outfitId === 'thanos') thanosPower(d, true);
    else if (outfitId === 'galactus') galactusPower(d, true);
    else if (outfitId === 'loki') lokiPower(d, true);
    else if (outfitId === 'darkseid') darkseidPower(d, true);
  }

  function triggerSuperPower(d) {
    var target = d || activeDog();
    if (!target || !isVisibleHere() || target.suitBusy) return;
    var out = getCfg(target.cfgIdx).outfit;
    if (out === 'ironman') ironManPower(target);
    else if (out === 'hulk') hulkPower(target);
    else if (out === 'thor') thorPower(target);
    else if (out === 'cap') capPower(target);
    else if (out === 'spidey') spideyPower(target, false);
    else if (out === 'antman') antmanPower(target, false);
    else if (out === 'moonknight') moonKnightPower(target, false);
    else if (out === 'wolverine') wolverinePower(target, false);
    else if (out === 'strange') strangePower(target, false);
    else if (out === 'panther') pantherPower(target, false);
    else if (out === 'greenlantern') greenLanternPower(target, false);
    else if (out === 'shangchi') shangChiPower(target, false);
    else if (out === 'scarletwitch') scarletWitchPower(target, false);
    else if (out === 'mrfantastic') mrFantasticPower(target, false);
    else if (out === 'invisiblewoman') invisibleWomanPower(target, false);
    else if (out === 'humantorch') humanTorchPower(target, false);
    else if (out === 'thing') thingPower(target, false);
    else if (out === 'doom') doomPower(target, false);
    else if (out === 'ultron') ultronPower(target, false);
    else if (out === 'thanos') thanosPower(target, false);
    else if (out === 'galactus') galactusPower(target, false);
    else if (out === 'loki') lokiPower(target, false);
    else if (out === 'darkseid') darkseidPower(target, false);
  }

  function shuffleArr(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // --- ⚡ AVENGERS ASSEMBLE! RANDOM HEROES FOR FRIENDS, KEEP MAIN ANIMAL! ---
  var assembleBusy = false;
  function avengersAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    setMenuOpen(false);

    // If no friends are currently active, automatically call 3 Avengers friends to join!
    ensureFriendsArray();
    if (P.friendCount === 0) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    // 1. Main puppy rallies the squad!
    dog.say('AVENGERS... ASSEMBLE!! ⚡🛡️', 3000);
    comicPop('AVENGERS ASSEMBLE!!', W() / 2, H() * 0.28, '#fef08a', '#1d4ed8');
    sound('powerup');

    // 2. Everyone sprints/flies to line up in hero formation at the center of the screen!
    var n = dogs.length;
    var spacing = Math.min(115, Math.max(72, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    // Keep Main animal's outfit completely untouched; freshly RANDOMIZE distinct heroes for all friends!
    var mainCur = getCfg(0).outfit;
    var heroPool = shuffleArr(HERO_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0) return mainCur;
      return heroPool[(idx - 1) % heroPool.length];
    });

    // Clear suits briefly on friends (and main only if main is a hero/super) so they suit up dramatically on impact!
    dogs.forEach(function (dd, idx) {
      dd.suitBusy = true; dd.follow = false; dd.petting = false; dd.flying = false; dd.y = 0; dd.tilt = 0;
      if (idx > 0 || isSuper(mainCur)) {
        dd.hero = ''; dd.scaleMult = 1; dd.targetScale = 1; dd.size(getCfg(dd.cfgIdx).size || P.size);
      }
      var targetX = Math.max(20, Math.min(W() - dd.W - 20, startX + idx * spacing - dd.W / 2));
      dd.goTo(targetX, 340, function () {
        dd.face = (idx < n / 2) ? 1 : -1;
        dd.set('bow');
      }, 'run zoom');
      if (idx > 0) dd.say('On my way! ⚡', 1400);
    });
    start();

    // 3. HUGE LIGHTNING STORM + BIFROST STRIKES THE MIDDLE -> FRIENDS SUIT UP AS RANDOM HEROES!
    setTimeout(function () {
      var midX = W() / 2;
      spawnBifrost(midX);
      screenTint('rgba(224, 242, 254, .9)');
      triggerScreenQuake();
      sound('thunder');
      setTimeout(function () { sound('smash'); }, 120);

      // Massive multi-bolt lightning barrage across the entire hero line!
      dogs.forEach(function (dd, idx) {
        var bx = dd.centerX();
        spawnLightning(bx, H() - 18, idx % 2 ? '#38bdf8' : '#facc15', 14);
        shockwave(bx, H() - 20, '#38bdf8', 170);
        sparkBurst(bx, H() - 28, ['#38bdf8', '#facc15', '#ef4444', '#22c55e', '#ffffff'], 22, 130);
      });
      spawnLightning(midX, H() - 10, '#ffffff', 18);

      // Commit outfits (main stays unchanged, friends get random heroes) & fire transformations!
      dogs.forEach(function (dd, idx) {
        var outfitId = assigned[idx];
        var cfg = getCfg(dd.cfgIdx);
        if (idx > 0) cfg.outfit = outfitId;
        dd.suitBusy = false;
        dressPet(dd, idx > 0 || isSuper(outfitId));
        if (isSuper(outfitId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, outfitId);
          }, idx * 130);
        } else {
          dd.hop(420); dd.once('spin'); dd.love(3);
        }
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(3);
      setTimeout(function () { assembleBusy = false; }, 1600);
    }, 1350);
  }

  // --- 😈 VILLAINS ASSEMBLE! RANDOM VILLAINS FOR FRIENDS, KEEP MAIN ANIMAL! ---
  function villainsAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    setMenuOpen(false);

    // If no friends are currently active, automatically call 3 friends to form a villain squad!
    ensureFriendsArray();
    if (P.friendCount === 0) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    // 1. Dark cosmic call to arms!
    var mainCur = getCfg(0).outfit;
    var mainIsVil = VILLAIN_KEYS.indexOf(mainCur) >= 0;
    dog.say(mainIsVil ? 'VILLAINS... ASSEMBLE!! 😈⚡' : 'Uh oh... VILLAINS INCOMING!! 😈', 3000);
    comicPop('VILLAINS ASSEMBLE!!', W() / 2, H() * 0.28, '#e9d5ff', '#581c87');
    sound('portal');

    // 2. Squad races into formation!
    var n = dogs.length;
    var spacing = Math.min(115, Math.max(72, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    // Keep Main animal's outfit untouched; freshly RANDOMIZE distinct villains for all friends!
    var vilPool = shuffleArr(VILLAIN_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0) return mainCur;
      return vilPool[(idx - 1) % vilPool.length];
    });

    dogs.forEach(function (dd, idx) {
      dd.suitBusy = true; dd.follow = false; dd.petting = false; dd.flying = false; dd.y = 0; dd.tilt = 0;
      if (idx > 0 || mainIsVil) {
        dd.hero = ''; dd.scaleMult = 1; dd.targetScale = 1; dd.size(getCfg(dd.cfgIdx).size || P.size);
      }
      var targetX = Math.max(20, Math.min(W() - dd.W - 20, startX + idx * spacing - dd.W / 2));
      dd.goTo(targetX, 340, function () {
        dd.face = (idx < n / 2) ? 1 : -1;
        dd.set('bow');
      }, 'run zoom');
      if (idx > 0) dd.say('Muahaha! 😈', 1400);
    });
    start();

    // 3. DARK VIOLET & EMERALD COSMIC LIGHTNING STRIKE -> FRIENDS TRANSFORM INTO RANDOM VILLAINS!
    setTimeout(function () {
      var midX = W() / 2;
      screenTint('radial-gradient(circle, rgba(168, 85, 247, .82), rgba(21, 128, 61, .42) 55%, rgba(15, 23, 42, .65))');
      triggerScreenQuake();
      sound('thunder');
      setTimeout(function () { sound('snap'); }, 130);

      dogs.forEach(function (dd, idx) {
        var bx = dd.centerX();
        var boltCol = idx % 2 === 0 ? '#a855f7' : '#22c55e';
        spawnLightning(bx, H() - 18, boltCol, 15);
        shockwave(bx, H() - 20, boltCol, 185);
        sparkBurst(bx, H() - 28, ['#a855f7', '#22c55e', '#ef4444', '#facc15', '#e879f9'], 24, 140);
      });
      spawnLightning(midX, H() - 10, '#e879f9', 18);

      dogs.forEach(function (dd, idx) {
        var outfitId = assigned[idx];
        var cfg = getCfg(dd.cfgIdx);
        if (idx > 0) cfg.outfit = outfitId;
        dd.suitBusy = false;
        dressPet(dd, idx > 0 || mainIsVil);
        if (idx > 0 || isSuper(outfitId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, outfitId);
          }, idx * 150);
        } else {
          dd.hop(380); dd.once('spin');
        }
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(3);
      setTimeout(function () { assembleBusy = false; }, 1650);
    }, 1350);
  }

  function sky() {
    var old = fx.querySelectorAll('.pupStar'); for (var i = 0; i < old.length; i++) old[i].remove();
    if (!isVisibleHere() || reduced) return;
    var h = window.innerHeight;
    if (night()) {
      for (var s = 0; s < 14; s++) {
        var st = el('i', { cls: 'pupStar', text: '✦' });
        st.style.left = rnd(10, 98) + '%'; st.style.top = (h - rnd(70, 165)) + 'px'; st.style.animationDelay = rnd(0, 2) + 's';
        fx.appendChild(st);
      }
    }
  }

  // ---------- Ball & Treats ----------
  var ball = { x: 68, y: 0, vx: 0, vy: 0, rot: 0, mode: 'rest', fetchToken: 0, fetchTimer: 0, fetcher: null };
  var items = [];
  function floorY() { return window.innerHeight - 6; }
  function placeToy() { toy.style.transform = 'translate(' + (ball.x - 10).toFixed(1) + 'px,' + (floorY() - 20 - ball.y).toFixed(1) + 'px) rotate(' + (ball.rot || 0).toFixed(1) + 'deg)'; }

  function abandonBall(msg) {
    clearTimeout(ball.fetchTimer); ball.fetchTimer = 0; ball.fetchToken++;
    var fd = ball.fetcher || dog;
    if (ball.mode === 'carried') {
      ball.mode = 'rest'; toy.classList.remove('carried');
      if (fd) {
        fd.carrying = false; fd.mouth = fd.baseMouth || '';
        ball.x = Math.max(16, Math.min(W() - 16, fd.centerX() + fd.face * fd.W * .5));
        ball.y = 0; placeToy();
      }
    }
    if (fd && !fd.dangling && !fd.tugging) {
      fd.goal = null; fd.goalY = null; fd.onArrive = null; fd.hold = false; fd.until = 0;
      if (msg) fd.say(msg, 1800);
    }
    ball.fetcher = null;
  }

  function dropItem(kind, x, sp) {
    var icon = sp === 'cat' ? '🐟' : sp === 'monkey' ? '🍌' : sp === 'elephant' ? '🥜' : '🦴';
    var node = el('div', { cls: 'pupItem', text: icon });
    fx.appendChild(node);
    var it = { el: node, x: x === undefined ? rnd(80, W() - 80) : x, y: window.innerHeight * .55, vy: 0, kind: kind, landed: false, createdAt: performance.now(), done: false };
    items.push(it);
    return it;
  }

  function removeItem(it) {
    if (!it || it.done) return;
    it.done = true; it.el.classList.add('fade');
    var idx = items.indexOf(it);
    if (idx >= 0) items.splice(idx, 1);
    setTimeout(function () { if (it.el.parentNode) it.el.remove(); }, 420);
  }

  // ---------- Pomodoro Focus Mode ----------
  function startFocus(mode) {
    var mins = mode === 'break' ? 5 : 25;
    P.focusMode = mode === 'break' ? 'break' : 'focus';
    P.focusEnd = Date.now() + mins * 60000;
    save(); dressUpAll(false); updateFocusBadge();
    dogs.forEach(function (dd) {
      if (P.focusMode === 'focus') {
        dd.follow = false; dd.goal = null; dd.goalY = null; dd.flying = false; dd.y = 0;
        dd.act('nap', 10000);
        if (dd.main) dd.say('Focus time! 25m 📚', 2400);
      } else {
        dd.act('stretch', 2200);
        if (dd.main) dd.say('5m break! Stretch! ☕', 2400);
      }
    });
    sound('chime');
  }
  function stopFocus() { P.focusMode = ''; P.focusEnd = 0; save(); dressUpAll(false); updateFocusBadge(); }
  function updateFocusBadge() {
    if (!isVisibleHere() || !P.focusMode || !P.focusEnd) { focusBadge.classList.remove('show'); return; }
    var rem = Math.max(0, P.focusEnd - Date.now());
    if (rem <= 0) {
      var wasFocus = P.focusMode === 'focus';
      P.focusMode = ''; P.focusEnd = 0; save(); dressUpAll(false);
      focusBadge.classList.remove('show');
      if (dog && isVisibleHere()) {
        if (wasFocus) {
          P.happy = Math.min(100, P.happy + 15); played(3);
          confetti(dog.centerX(), H() - 60, 44);
          dog.hop(420); dog.once('spin');
          dog.say('Focus done! Take a 5m break! 🎉', 3800);
          sound('chime');
        } else {
          dog.act('bow', 1800); dog.say('Break over! Ready? 🐾', 2600); sound(spMetaOf(dog.species).snd);
        }
      }
      if (!menu.hidden) renderMenu();
      return;
    }
    var sec = Math.ceil(rem / 1000), m = Math.floor(sec / 60), s = sec % 60;
    focusBadge.textContent = (P.focusMode === 'focus' ? '📚 ' : '☕ ') + m + ':' + (s < 10 ? '0' : '') + s;
    focusBadge.classList.add('show');
  }

  // ---------- Typing & Music/Audio Vibe Detection ----------
  var keyTimes = [], typingUntil = 0, musicActive = false, lastMediaCheck = 0, lastNoteAt = 0;
  document.addEventListener('keydown', function () {
    if (!isVisibleHere() || isCalmHere() || reduced) return;
    var now = performance.now();
    keyTimes.push(now);
    keyTimes = keyTimes.filter(function (t) { return now - t < 1200; });
    if (keyTimes.length >= 4) typingUntil = now + 1500;
  }, { passive: true });

  function checkMedia(now) {
    if (now - lastMediaCheck < 1500) return;
    lastMediaCheck = now;
    if (isCalmHere() || reduced) { musicActive = false; return; }
    var playing = false;
    try {
      var media = document.querySelectorAll('audio, video');
      for (var i = 0; i < media.length; i++) {
        var m = media[i];
        if (!m.paused && !m.ended && !m.muted && m.readyState > 2) { playing = true; break; }
      }
    } catch (e) {}
    musicActive = playing;
  }

  // ---------- event queue ----------
  var events = [];
  function queueEvent(fn, key) { if (key && events.some(function (e) { return e.key === key; })) return; if (events.length < 8) events.push({ fn: fn, key: key }); }
  function playEvent(d) { if (!events.length) return false; var e = events.shift(); e.fn(d); return true; }

  // ---------- idle life (supports ALL pets + flying heroes/villains!) ----------
  function brain(d) {
    if (d.suitBusy || d.swinging || assembleBusy) return;
    if (d.main && playEvent(d)) return;
    var w = W(), h = hourNow(), calm = isCalmHere(), happy = P.happy;
    d.goal = null; d.goalY = null; d.hold = false; d.offOk = false;
    if (d.hidden) d.hidden = false;
    if (P.focusMode === 'focus') {
      d.flying = false; d.y = 0; d.act('nap', 8000);
      return;
    }

    // FLYING HEROES & VILLAINS (Iron Man, Dr Strange, Dr Doom, Ultron, Galactus)
    if (d.hero && SUPER_OUTFITS[d.hero] && SUPER_OUTFITS[d.hero].fly && !calm && !reduced) {
      var fr = Math.random();
      if (fr < 0.72) {
        var tx = rnd(40, Math.max(80, w - d.W - 40));
        var ty = rnd(H() * 0.16, Math.max(120, H() * 0.76));
        d.flyTo(tx, ty, rnd(210, 340), function () { d.until = performance.now() + rnd(900, 2200); });
        return;
      } else if (fr < 0.86) {
        d.flying = true; d.set('look'); d.until = performance.now() + rnd(1500, 2800);
        if (Math.random() < 0.25) triggerSuperPower(d);
        return;
      } else {
        d.flyTo(rnd(50, Math.max(80, w - d.W - 50)), 0, 300, function () {
          d.flying = false; d.tilt = 0;
          shockwave(d.centerX(), H() - 12, '#38bdf8', 90);
          d.act('bow', 1300);
        });
        return;
      }
    }

    // Autonomous occasional powers for ground heroes/villains
    if (d.hero && !calm && !reduced && Math.random() < 0.11) {
      triggerSuperPower(d);
      return;
    }

    var r = Math.random();
    var sleepy = (h >= 13 && h < 15) || night() ? .18 : 0;
    var other = dogs.length > 1 ? pick(dogs.filter(function (o) { return o !== d; })) : null;
    if (!d.main && other && r < .3) { d.goTo(Math.max(0, Math.min(w - d.W, other.x + rnd(-110, 110))), 210, function () { d.act('bow', 900); d.love(1); }); return; }
    if (bf && r < .45 && !calm) { d.goTo(Math.max(0, Math.min(w - d.W, bf.x - d.W / 2)), 260, function () { d.hop(380); d.say('!'); d.act('look', 900); }); return; }
    if (d.main && P.happy > 25 && Date.now() - P.lastTreat > 4 * HOUR && r < .06) { d.act('sit', 2600); d.say('Treat? 🦴'); return; }
    var mult = (happy < 30 ? .7 : 1) * (d.antMode === 'tiny' ? 1.45 : 1);
    var opts = [
      [calm ? 0 : .26, function () { d.goTo(rnd(0, w - d.W), rnd(150, 230) * mult); }],
      [calm ? .3 : .14, function () { d.goTo(Math.min(w - d.W, Math.max(0, d.x + rnd(-220, 220))), 65 * mult); }],
      [calm ? .25 : .13, function () { d.act('sit', rnd(2500, 5000)); if (Math.random() < .3 && d.main) { d.flag('paw', true); setTimeout(function () { d.flag('paw', false); }, 3000); } }],
      [.1, function () { d.act('sniff', rnd(1800, 3200)); }],
      [.08 + sleepy + (calm ? .1 : 0), function () {
        if (P.kennel && d.main) { var kx = w - 74 - d.W + 10; d.goTo(kx, 120, function () { d.face = 1; d.act('nap', rnd(6000, 10000)); }, 'walk'); }
        else d.act('nap', rnd(5000, 9000));
      }],
      [calm ? 0 : .06, function () { d.act('bow', 900); d.love(1); }],
      [calm ? 0 : .05, function () { d.hop(330); d.goTo(Math.min(w - d.W, Math.max(0, d.x + d.face * rnd(80, 160))), 170); }],
      [calm || !d.main ? 0 : .04, function () {
        var left = d.x < w / 2; d.offOk = true; d.hidden = true;
        d.goTo(left ? -d.W * .65 : w - d.W * .35, 240, function () { d.face = left ? 1 : -1; d.act('sit', 12000, function () { d.hidden = false; d.offOk = false; }); });
      }],
      [calm ? 0 : .03, function () { d.act('dig', 1600, function () { if (d.main) d.say('Nothing here…'); }); }],
      [other ? .08 : 0, function () { d.goTo(Math.max(0, Math.min(w - d.W, other.x + rnd(-80, 80))), 230, function () { d.act('bow', 800); }); }]
    ];
    var tot = opts.reduce(function (a, o) { return a + o[0]; }, 0), q = Math.random() * tot;
    for (var i = 0; i < opts.length; i++) { q -= opts[i][0]; if (q <= 0) { opts[i][1](); return; } }
    d.act('sit', 2000);
  }

  // ---------- Main Animation Loop ----------
  var last = 0, raf = 0, mouseX = null, mouseY = null, mouseMoved = 0, bf = null, bird = null, cat = null, gk = null;
  function step(now) {
    raf = 0;
    if (!isVisibleHere() || document.hidden) return;
    var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    var w = W();

    checkMedia(now);
    if (P.focusMode) updateFocusBadge();

    if (ball.mode === 'fly') {
      var maxBallY = Math.max(20, floorY() - 22);
      ball.vy -= 1950 * dt;
      ball.vx *= Math.pow(0.96, dt); // subtle air drag
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.rot = (ball.rot || 0) + (ball.vx * dt) * 5.73; // realistic spin/roll angle for R=10px

      // Ceiling bounce
      if (ball.y > maxBallY) {
        ball.y = maxBallY;
        ball.vy = -Math.abs(ball.vy) * 0.70;
        ball.vx *= 0.92;
      }
      // Left & right wall bounces
      if (ball.x < 10) {
        ball.x = 10;
        var bWallL = Math.abs(ball.vx);
        ball.vx = bWallL * 0.78;
        if (bWallL > 220) { spawnTrail(8, floorY() - 10 - ball.y, '#cbd5e1'); sound('crunch'); }
      } else if (ball.x > w - 10) {
        ball.x = w - 10;
        var bWallR = Math.abs(ball.vx);
        ball.vx = -bWallR * 0.78;
        if (bWallR > 220) { spawnTrail(w - 8, floorY() - 10 - ball.y, '#cbd5e1'); sound('crunch'); }
      }
      // Floor bounce & realistic rolling friction
      if (ball.y <= 0) {
        ball.y = 0;
        var bImp = Math.abs(ball.vy);
        if (bImp > 95) {
          ball.vy = bImp * 0.72; // lively tennis-ball bounce!
          ball.vx *= 0.90;
          if (bImp > 240) spawnTrail(ball.x, floorY() - 2, '#cbd5e1');
          if (bImp > 380) sound('crunch');
        } else {
          ball.vy = 0;
          ball.vx *= Math.pow(0.45, dt);
          var rollFric = 135 * dt;
          if (Math.abs(ball.vx) <= rollFric) ball.vx = 0;
          else ball.vx -= Math.sign(ball.vx) * rollFric;
        }
      }
      // Only come to rest when BOTH vertical bouncing AND horizontal rolling have finished!
      if (ball.y === 0 && ball.vy === 0 && Math.abs(ball.vx) < 8) {
        ball.mode = 'rest';
        ball.vx = 0;
        ball.vy = 0;
      }
      placeToy();
    }

    items.slice().forEach(function (it) {
      if (now - it.createdAt > 8000) { removeItem(it); return; }
      if (it.landed) return;
      it.vy += 1400 * dt; it.y += it.vy * dt;
      if (it.y >= floorY() - 22) { it.y = floorY() - 22; it.landed = true; }
      it.el.style.transform = 'translate(' + (it.x - 9) + 'px,' + it.y.toFixed(1) + 'px)';
    });

    if (bf) { bf.t += dt; bf.x += bf.v * dt; bf.el.style.transform = 'translate(' + bf.x.toFixed(1) + 'px,' + (H() - 110 + Math.sin(bf.t * 3) * 30).toFixed(1) + 'px)'; if (bf.x < -40 || bf.x > w + 40) { bf.el.remove(); bf = null; } }
    if (bird) { bird.x += bird.v * dt; bird.el.style.transform = 'translate(' + bird.x.toFixed(1) + 'px,' + (H() - 160 + Math.sin(bird.x / 40) * 8).toFixed(1) + 'px)' + (bird.v < 0 ? ' scaleX(-1)' : ''); if (bird.x < -40 || bird.x > w + 40) { bird.el.remove(); bird = null; } }
    stepCat(dt);
    dogs.forEach(function (d) { stepDog(d, now, dt, w); });
    raf = requestAnimationFrame(step);
  }

  function stepDog(d, now, dt, w) {
    if (Math.abs((d.targetScale || 1) - (d.scaleMult || 1)) > 0.01) {
      d.scaleMult += ((d.targetScale || 1) - (d.scaleMult || 1)) * Math.min(1, dt * 6);
      d.size(d.basePct || P.size);
    }

    // Per-pet Spider-Man web swing
    if (d.swinging) {
      var sw = d.swinging, p = Math.min(1, (now - sw.startT) / sw.dur);
      var ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      d.x = sw.startX + (sw.endX - sw.startX) * ease;
      d.y = Math.sin(p * Math.PI) * Math.min(340, H() * 0.56);
      d.tilt = (0.5 - p) * 28 * d.face;
      d.webLine.setAttribute('x1', sw.anchorX.toFixed(1));
      d.webLine.setAttribute('y1', '0');
      d.webLine.setAttribute('x2', d.centerX().toFixed(1));
      d.webLine.setAttribute('y2', (d.screenCenterY() - 8).toFixed(1));
      d.webLine.setAttribute('opacity', p < 0.92 ? '0.92' : '0');
      if (p >= 1) {
        d.swinging = null; d.y = 0; d.tilt = 0; d.hold = false; d.until = now + 900;
        d.webLine.setAttribute('opacity', '0');
        d.once('flipT'); d.act('bow', 900);
      }
      d.draw();
      return;
    }

    // Gravity / toss inertia + Hulk meteor dive (real bounce, wall/ceiling collision & ground skid friction!)
    if (!d.dangling && !d.flying && (d.thrown || d.vy || d.vx || d.y > 0)) {
      if (d.pendingSmash && !d.smashDiving && d.vy < 40 && d.y > 80) {
        d.smashDiving = true; d.vy = -1480; d.vx *= 0.35; d.flag('air-dive', true);
        shockwave(d.centerX(), d.screenCenterY(), '#4ade80', 95);
      }
      var gAcc = d.smashDiving ? 2000 : (d.thrown ? 1850 : 1450);
      if (d.y > 0 || d.vy !== 0) {
        d.vy -= gAcc * dt;
        d.vx *= Math.pow(0.95, dt); // subtle air drag
      }
      d.y += d.vy * dt;
      d.x += d.vx * dt;

      if (d.pendingSmash && now - (d.trailT || 0) > 35) {
        d.trailT = now;
        spawnTrail(d.centerX(), d.screenCenterY(), d.smashDiving ? '#bef264' : '#22c55e');
      }

      // Airborne trajectory tilt while thrown
      if (d.thrown && d.y > 6) {
        var targetTilt = Math.max(-34, Math.min(34, -d.vy * 0.022 * d.face + d.vx * 0.014));
        d.tilt += (targetTilt - d.tilt) * Math.min(1, dt * 14);
      }

      // Ceiling bounce
      var maxPetY = Math.max(40, H() - d.H - 8);
      if (d.y > maxPetY) {
        d.y = maxPetY;
        var ceilImp = Math.abs(d.vy);
        d.vy = -ceilImp * 0.52;
        d.vx *= 0.88;
        if (ceilImp > 240) { spawnTrail(d.centerX(), 8, '#cbd5e1'); sound('squeak'); }
      }

      // Left & right wall bounces
      if (d.x < 0) {
        d.x = 0;
        var wImpL = Math.abs(d.vx);
        d.vx = wImpL * 0.62;
        d.vy *= 0.92;
        if (wImpL > 90) d.face = 1;
        if (wImpL > 220) { spawnTrail(8, d.screenCenterY(), '#cbd5e1'); sound('squeak'); }
      } else if (d.x > w - d.W) {
        d.x = w - d.W;
        var wImpR = Math.abs(d.vx);
        d.vx = -wImpR * 0.62;
        d.vy *= 0.92;
        if (wImpR > 90) d.face = -1;
        if (wImpR > 220) { spawnTrail(w - 8, d.screenCenterY(), '#cbd5e1'); sound('squeak'); }
      }

      // Floor collision: lively decreasing bounces + horizontal skidding friction!
      if (d.y <= 0) {
        d.y = 0;
        if (d.pendingSmash) {
          var fu = !!d.isFollowUpSmash;
          d.pendingSmash = false; d.smashDiving = false; d.isFollowUpSmash = false; d.thrown = false; d.vy = 0; d.vx = 0;
          hulkSmashImpact(d, fu);
        } else {
          var fImp = Math.abs(d.vy);
          if (fImp > 135) {
            // Elastic bounce proportional to drop height / impact speed!
            d.vy = fImp * 0.54;
            d.vx *= 0.78;
            d.flag('land-squash', true);
            setTimeout(function () { d.flag('land-squash', false); }, 140);
            if (fImp > 260) spawnTrail(d.centerX(), H() - 6, '#cbd5e1');
            if (fImp > 560) { sound('squeak'); if (d.thrown && !d.oofed) { d.oofed = true; d.say(pick(['Boing!', 'Whoa!', 'Oof!']), 1100); } }
          } else {
            d.vy = 0;
            // Kinetic sliding friction along the floor (never stops dead!)
            d.vx *= Math.pow(0.22, dt);
            var skidDecel = 560 * dt;
            if (Math.abs(d.vx) <= skidDecel) d.vx = 0;
            else d.vx -= Math.sign(d.vx) * skidDecel;
            if (Math.abs(d.vx) > 35) {
              d.tilt = -Math.sign(d.vx) * 10 * d.face;
              if (now - (d.trailT || 0) > 65) { d.trailT = now; spawnTrail(d.centerX(), H() - 5, '#cbd5e1'); }
            }
          }
          if (d.y === 0 && d.vy === 0 && Math.abs(d.vx) < 10) {
            d.vx = 0; d.vy = 0;
            if (d.thrown) {
              d.thrown = false; d.oofed = false; d.tilt = 0;
              d.set('sit'); d.until = now + 750;
            }
          }
        }
      }
    }

    // Typing, music vibe & flight trails
    d.flag('typing', now < typingUntil && !d.dangling && !d.tugging);
    var vibing = musicActive && !d.dangling && !d.tugging && !d.follow && d.goal === null && d.cls.indexOf('nap') < 0;
    d.flag('vibe', vibing);
    if (d.main && vibing && now - lastNoteAt > 2800) { lastNoteAt = now; d.love(1, pick(['♪', '♫']), 'note'); }

    if (d.flying && now - (d.trailT || 0) > 70) {
      d.trailT = now;
      var tCol = (d.hero === 'ultron' || d.hero === 'scarletwitch') ? '#ef4444' : (d.hero === 'doom' || d.hero === 'greenlantern') ? '#22c55e' : (d.hero === 'strange' || d.hero === 'shangchi' || d.hero === 'humantorch') ? '#f97316' : d.hero === 'galactus' ? '#c026d3' : d.hero === 'thor' ? (Math.random() < 0.7 ? '#38bdf8' : '#e0f2fe') : (Math.random() < 0.65 ? '#38bdf8' : '#fde047');
      spawnTrail(d.centerX() - d.face * 10, d.screenCenterY() + d.H * 0.42, tCol);
    }
    if ((d.hero === 'hulk' || d.antMode === 'giant' || d.hero === 'thanos' || d.hero === 'darkseid') && d.y === 0 && (d.cls === 'run' || d.cls === 'walk') && now - (d.trailT || 0) > 240) {
      d.trailT = now;
      spawnTrail(d.centerX(), H() - 6, '#94a3b8');
    }

    if (d.follow && (now > d.followEnd || now - mouseMoved > 3000) && !laserOn) { d.follow = false; d.say('Bye!'); d.act('sit', 1500); }

    if (d.dangling) {
      d.set('dangle'); d.tilt = 0;
    } else if (d.petting) {
      d.set('sit pet'); d.tilt = 0;
      if (Math.random() < dt * 1.6) d.love(1);
      P.happy = Math.min(100, P.happy + dt * .5);
    } else if (d.tugging) {
      // pointermove
    } else if (d.follow) {
      if (now >= (d.trickUntil || 0)) {
        var goal = Math.max(0, Math.min(w - d.W, mouseX - d.W / 2)), df = goal - d.x;
        var canFly = d.hero && SUPER_OUTFITS[d.hero] && SUPER_OUTFITS[d.hero].fly && !isCalmHere() && mouseY !== null;
        if (canFly) {
          d.flying = true;
          var gY = Math.max(16, Math.min(H() - d.H - 16, H() - mouseY - d.H / 2));
          var dy = gY - d.y, dist = Math.hypot(df, dy);
          if (dist > 14) {
            d.face = df >= 0 ? 1 : -1;
            var spd = Math.min(dist, 390 * dt);
            d.x += (df / dist) * spd; d.y += (dy / dist) * spd;
            d.tilt = Math.max(-22, Math.min(22, -(dy / Math.max(40, dist)) * 22 * d.face));
            d.set('look');
          } else d.tilt *= 0.85;
        } else {
          if (Math.abs(df) > 11) { d.face = df >= 0 ? 1 : -1; d.set(Math.abs(df) > 90 ? 'run' + (laserOn ? ' zoom' : '') : 'walk'); d.x += d.face * Math.min(Math.abs(df), (Math.abs(df) > 90 ? (laserOn ? 420 : 330) : 130) * dt); }
          else if (d.y === 0) d.set(laserOn ? 'bow' : 'sit look');
        }
      }
    } else if (d.goal !== null && d.goal !== undefined) {
      var g = typeof d.goal === 'function' ? d.goal() : d.goal;
      if (d.flying && d.goalY !== null && d.goalY !== undefined) {
        var dxF = g - d.x, dyF = d.goalY - d.y, distF = Math.hypot(dxF, dyF);
        if (distF > 3) {
          d.face = dxF >= 0 ? 1 : -1;
          var mv = Math.min(distF, d.speed * dt);
          d.x += (dxF / distF) * mv; d.y += (dyF / distF) * mv;
          d.tilt = Math.max(-20, Math.min(20, -(dyF / Math.max(40, distF)) * 20 * d.face));
        } else {
          d.x = g; d.y = d.goalY; d.tilt = 0; d.goal = null; d.goalY = null;
          var cbF = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0;
          if (cbF) cbF();
        }
      } else {
        var dd = g - d.x;
        if (Math.abs(dd) > 1) { d.face = dd >= 0 ? 1 : -1; d.x += d.face * Math.min(Math.abs(dd), d.speed * dt); }
        if (Math.abs(g - d.x) <= 1.5 && d.y === 0) { d.goal = null; var cb = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0; if (cb) cb(); }
      }
    } else if (!d.thrown) {
      d.tilt *= 0.88;
    }

    if (!d.offOk) d.x = Math.max(0, Math.min(w - d.W, d.x));
    if (!d.follow && !d.petting && !d.tugging && !d.dangling && !d.thrown && !d.hold && !d.suitBusy && d.goal === null && !d.vx && !d.vy && now >= d.until && (d.y === 0 || d.flying)) brain(d);
    d.draw();
  }
  function start() { if (!raf && isVisibleHere() && !reduced && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } }

  // ---------- Full Interactions for Main Pet AND Every Friend! ----------
  function selectPet(idx) {
    if (idx < 0 || idx >= dogs.length) idx = 0;
    selectedIdx = idx;
    dogs.forEach(function (dd) { dd.paint(); });
    updateHeroBadge();
    if (!menu.hidden) renderMenu();
  }

  function startFollow(d, now) {
    d.follow = true; d.followEnd = now + 10000; mouseMoved = now; d.goal = null; d.goalY = null; d.hold = false;
    if (mouseX === null) mouseX = d.centerX();
    if (mouseY === null) mouseY = d.screenCenterY();
    var m = spMetaOf(d.species);
    d.say(pick(m.calls)); sound(m.snd);
    if (!d.flying) d.hop(300);
  }
  function trick(d, now) {
    if (isSuper(d.hero) && Math.random() < 0.55) { triggerSuperPower(d); return; }
    var lv = level(), opts = ['spin', 'jump'];
    if (lv >= 2) opts.push('roll'); if (lv >= 3) opts.push('backflip');
    var t = pick(opts);
    if (t === 'spin') { d.once('spin'); if (!d.flying) d.hop(360); }
    else if (t === 'roll') { d.set('sit'); d.once('roll'); }
    else if (t === 'backflip') { d.once('flipT'); if (!d.flying) d.hop(470); }
    else if (!d.flying) d.hop(400);
    d.trickUntil = now + 1100; d.love(2); sound('squeak');
    if (learn(t === 'jump' ? 'jump' : t)) d.say('New trick: ' + TRICK_NAMES[t === 'jump' ? 'jump' : t] + '!', 2200);
    else d.say(pick(spMetaOf(d.species).happyCalls));
    played(1);
  }

  function wire(d) {
    var downX = 0, downY = 0, lastClientX = 0, dragMode = '', dragHist = [], clickT = 0, clicks = 0;
    d.el.title = 'Click: select & play · 2× click: belly/power · drag sideways: tug · drag up: pick up';
    d.el.addEventListener('pointerenter', function (ev) {
      if (ev.pointerType === 'mouse' && !d.follow && !d.tugging && !d.dangling && !d.flying && !d.hidden && !d.suitBusy) {
        d.petting = true; d.goal = null; d.hold = false;
      }
    });
    d.el.addEventListener('pointerleave', function () { if (d.petting) { d.petting = false; d.act('sit', 1200); } });
    d.el.addEventListener('pointerdown', function (ev) {
      if (ev.button > 0) return;
      selectPet(d.cfgIdx);
      downX = ev.clientX; downY = ev.clientY; lastClientX = ev.clientX;
      dragMode = ''; dragHist = [[performance.now(), ev.clientX, ev.clientY]];
      d.el.setPointerCapture && d.el.setPointerCapture(ev.pointerId);
      d.pressing = true;
    });
    d.el.addEventListener('pointermove', function (ev) {
      if (!d.pressing) return;
      var dx = ev.clientX - downX, dy = ev.clientY - downY, stepX = ev.clientX - lastClientX;
      lastClientX = ev.clientX;
      if (!dragMode) {
        if (dy < -22 && Math.abs(dy) > Math.abs(dx)) {
          dragMode = 'pickup';
          d.dangling = true; d.tugging = false; d.petting = false; d.follow = false; d.goal = null; d.goalY = null; d.hold = false;
          if (ball.fetcher === d) abandonBall();
          d.say(pick(['Whoa!', 'Weee!', 'Put me down!']), 1400); sound('squeak');
        } else if (Math.abs(dx) > 18 && !d.flying) {
          dragMode = 'tug';
          d.tugging = true; d.dangling = false; d.petting = false; d.follow = false; d.goal = null; d.goalY = null; d.hold = false;
          if (ball.fetcher === d) abandonBall();
          d.say('Grrr! 🐾', 1400); sound(spMetaOf(d.species).snd);
        }
      }
      if (dragMode === 'pickup') {
        d.x = Math.max(0, Math.min(W() - d.W, ev.clientX - d.W / 2));
        d.y = Math.max(0, Math.min(H() - d.H - 12, H() - ev.clientY - d.H / 2));
        if (Math.abs(stepX) > 2) d.face = stepX > 0 ? 1 : -1;
        dragHist.push([performance.now(), ev.clientX, ev.clientY]); if (dragHist.length > 6) dragHist.shift();
        d.set('dangle'); d.draw();
      } else if (dragMode === 'tug') {
        d.face = ev.clientX >= d.centerX() ? 1 : -1;
        d.x = Math.max(0, Math.min(W() - d.W, d.x + stepX * 0.42));
        d.set('tug'); d.draw();
      }
    });
    d.el.addEventListener('pointerup', function (ev) {
      if (!d.pressing) return; d.pressing = false; ev.stopPropagation();
      if (dragMode === 'pickup') {
        dragMode = ''; d.dangling = false;
        var nowRel = performance.now();
        dragHist.push([nowRel, ev.clientX, ev.clientY]);
        var recentP = dragHist.filter(function (pt) { return nowRel - pt[0] <= 130; });
        var tvx = 0, tvy = 0;
        if (recentP.length >= 2) {
          var a = recentP[0], b = recentP[recentP.length - 1], dtt = Math.max(14, b[0] - a[0]) / 1000;
          tvx = Math.max(-1800, Math.min(1800, (b[1] - a[1]) / dtt * 0.85));
          tvy = Math.max(-1600, Math.min(1600, -(b[2] - a[2]) / dtt * 0.85));
        }
        d.flying = false; d.goal = null; d.goalY = null; d.hold = false; d.follow = false;
        d.vx = tvx; d.vy = tvy; d.thrown = true; d.oofed = false;
        if (Math.abs(tvx) > 40) d.face = tvx > 0 ? 1 : -1;
        d.set('look');
        d.love(1); played(1); start(); return;
      }
      if (dragMode === 'tug') {
        dragMode = ''; d.tugging = false; d.hop(360); d.love(2); d.say('I win!'); played(1); d.act('sit', 1200); return;
      }
      var now = performance.now();
      if (now - clickT < 320) clicks++; else clicks = 1;
      clickT = now;
      if (clicks === 2) {
        clearTimeout(d.clickWait); d.follow = false; d.petting = false;
        if (isSuper(d.hero)) { triggerSuperPower(d); return; }
        d.act('belly', 2600, function () { d.hop(250); }); d.love(3); d.say('Belly rub! ♥'); learn('belly'); played(1); sound('squeak');
        return;
      }
      clearTimeout(d.clickWait);
      d.clickWait = setTimeout(function () {
        if (reduced) { d.love(2); d.say(pick(spMetaOf(d.species).calls)); return; }
        if (d.hidden) { d.hidden = false; d.offOk = false; d.say('You found me!'); d.love(3); d.hop(380); played(2); d.goTo(Math.max(0, Math.min(W() - d.W, d.x + (d.x < 0 ? 140 : -140))), 220); return; }
        if (d.extra.paw) { d.flag('paw', false); d.say('High five! ✋'); d.love(2); learn('highfive'); played(1); sound('squeak'); return; }
        d.petting = false;
        if (d.follow) trick(d, performance.now()); else { startFollow(d, performance.now()); played(1); }
        start();
      }, 260);
    });
    d.el.addEventListener('click', function (ev) { ev.stopPropagation(); });
  }

  // Sync friend Dog instances with P.friendCount (0..5)
  function syncFriendDogs() {
    ensureFriendsArray();
    var targetTotal = isVisibleHere() ? (1 + P.friendCount) : 1;
    // Remove extra friends
    while (dogs.length > targetTotal) {
      var rem = dogs.pop();
      if (rem && !rem.main) rem.destroy();
    }
    // Add missing friends
    while (dogs.length < targetTotal) {
      var idx = dogs.length;
      var cfg = getCfg(idx);
      var startX = Math.max(40, Math.min(W() - 120, W() - 110 - idx * 85));
      var fd = new Dog({ main: false, cfgIdx: idx, x: startX, species: cfg.species, breed: cfg.breed, size: cfg.size });
      wire(fd);
      dogs.push(fd);
      dressPet(fd, false);
      fd.set('sit'); fd.until = performance.now() + 1200; fd.draw();
      fd.say('Hi! ' + spMetaOf(fd.species).emoji, 1800);
    }
    if (selectedIdx >= dogs.length) selectedIdx = 0;
  }

  // Mouse follow & shake-for-zoomies
  var shake = [], lastDir = 0;
  document.addEventListener('pointermove', function (ev) {
    var anyFollow = dogs.some(function (dd) { return dd.follow; });
    if (anyFollow || laserOn) { mouseX = ev.clientX; mouseY = ev.clientY; mouseMoved = performance.now(); }
    if (laserOn) { laserEl.style.left = ev.clientX + 'px'; laserEl.style.top = ev.clientY + 'px'; }
    var dir = (ev.movementX || 0) > 6 ? 1 : (ev.movementX || 0) < -6 ? -1 : 0, t = performance.now();
    if (dir && dir !== lastDir) { shake.push(t); lastDir = dir; shake = shake.filter(function (x) { return t - x < 700; }); }
    var ad = activeDog();
    if (shake.length >= 6 && ad && !ad.follow && !ad.tugging && !ad.dangling && !ad.flying && isVisibleHere() && !reduced && !isCalmHere()) {
      shake = []; ad.say('ZOOMIES!', 1400); sound(spMetaOf(ad.species).snd);
      var n = 0, zig = function () { if (n++ > 4) { ad.act('sit look', 1200); return; } ad.goTo(n % 2 ? rnd(0, W() * .3) : rnd(W() * .6, W() - ad.W), 420, zig, 'run zoom'); };
      zig(); played(1);
    }
  }, { passive: true });
  document.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType !== 'mouse' && !host.contains(ev.target)) { mouseX = ev.clientX; mouseY = ev.clientY; mouseMoved = performance.now(); }
  }, { passive: true });

  // Yellow fetch ball (active/selected pet chases it, 8s auto-abandon!)
  var tdown = false, tLast = [];
  toy.addEventListener('pointerdown', function (ev) {
    if (!isVisibleHere()) return; ev.preventDefault(); ev.stopPropagation();
    tdown = true; ball.mode = 'held'; tLast = [[performance.now(), ev.clientX, ev.clientY]];
    clearTimeout(ball.fetchTimer);
    toy.setPointerCapture && toy.setPointerCapture(ev.pointerId);
  });
  toy.addEventListener('pointermove', function (ev) {
    if (!tdown) return;
    ball.x = ev.clientX; ball.y = Math.max(0, floorY() - 10 - ev.clientY); placeToy();
    tLast.push([performance.now(), ev.clientX, ev.clientY]); if (tLast.length > 6) tLast.shift();
  });
  toy.addEventListener('pointerup', function (ev) {
    if (!tdown) return; tdown = false; ev.stopPropagation();
    var nowUp = performance.now();
    tLast.push([nowUp, ev.clientX, ev.clientY]);
    var recentB = tLast.filter(function (pt) { return nowUp - pt[0] <= 130; });
    if (recentB.length >= 2) {
      var a = recentB[0], b = recentB[recentB.length - 1], dtt = Math.max(14, b[0] - a[0]) / 1000;
      ball.vx = Math.max(-2000, Math.min(2000, (b[1] - a[1]) / dtt));
      ball.vy = Math.max(-1800, Math.min(1800, -(b[2] - a[2]) / dtt));
    } else {
      ball.vx = 0; ball.vy = 0;
    }
    // Only pop the ball automatically if tapped while resting on the ground; if held high, let pure gravity drop & bounce it!
    if (ball.y <= 14 && Math.abs(ball.vx) < 55 && Math.abs(ball.vy) < 55) {
      ball.vx = rnd(-460, 460); ball.vy = 580;
    }
    ball.mode = 'fly'; var home = ev.clientX;
    var fd = activeDog();
    if (!fd || P.focusMode === 'focus') return;

    var token = ++ball.fetchToken;
    ball.fetcher = fd;
    clearTimeout(ball.fetchTimer);
    ball.fetchTimer = setTimeout(function () { if (ball.fetchToken === token) abandonBall('Maybe later…'); }, 8000);

    fd.flying = false; fd.goalY = null; fd.follow = false; fd.petting = false; fd.say('Ball!!'); sound(spMetaOf(fd.species).snd);
    fd.goTo(function () { return ball.x - fd.W / 2; }, 300, function fetchIt() {
      if (ball.fetchToken !== token) return;
      if (ball.mode === 'held') { abandonBall('Hey, throw it!'); return; }
      if (ball.mode !== 'rest') { fd.goTo(function () { return ball.x - fd.W / 2; }, 300, fetchIt); return; }
      ball.mode = 'carried'; toy.classList.add('carried'); fd.carrying = true; fd.mouth = 'ball'; fd.paint();
      fd.goTo(Math.max(0, Math.min(W() - fd.W, home - fd.W / 2)), 220, function () {
        if (ball.fetchToken !== token) return;
        clearTimeout(ball.fetchTimer); ball.fetchTimer = 0; ball.fetcher = null;
        fd.carrying = false; fd.mouth = fd.baseMouth || ''; toy.classList.remove('carried');
        ball.x = Math.max(10, Math.min(W() - 10, fd.centerX() + fd.face * fd.W * .55)); ball.y = 0; ball.mode = 'rest'; placeToy();
        fd.act('sit look', 1800); fd.say('Again!'); fd.love(2); P.happy = Math.min(100, P.happy + 6); played(2);
      });
    });
    start();
  });

  // Treats (targets active pet!)
  function giveTreat(target) {
    var td = target || activeDog();
    if (!td || !isVisibleHere()) return;
    var it = dropItem('treat', undefined, td.species);
    P.treats++; P.lastTreat = Date.now(); P.happy = Math.min(100, P.happy + 8); save(); dressUpAll(true);
    td.flying = false; td.goalY = null; td.follow = false; td.petting = false; td.say('Treat!!'); sound(spMetaOf(td.species).snd);
    var go = function () {
      if (it.done) return;
      td.goTo(function () { return it.x - td.W / 2 - (td.face > 0 ? 6 : -6); }, 280, function () {
        if (it.done) return;
        if (!it.landed) { go(); return; }
        removeItem(it);
        td.act('eat', 1300, function () { td.say(P.treats > 5 ? 'So full…' : 'Yum! ♥'); td.love(2); });
        sound('crunch'); setTimeout(function () { sound('crunch'); }, 250);
      });
    };
    go(); start();
  }

  // Laser pointer (ALL pets chase the laser!)
  var laserOn = false, laserT = 0;
  function laser(on) {
    laserOn = on; laserEl.style.display = on ? 'block' : 'none';
    clearTimeout(laserT);
    if (on) {
      mouseMoved = performance.now();
      dogs.forEach(function (dd) { dd.follow = true; dd.followEnd = performance.now() + 20000; dd.say('!!!'); });
      laserT = setTimeout(function () { laser(false); renderMenu(); }, 20000);
    } else {
      dogs.forEach(function (dd) { dd.follow = false; dd.act('sit', 1200); });
    }
  }

  // Keyboard commands (controls currently selected pet + A for Avengers Assemble!)
  document.addEventListener('keydown', function (ev) {
    if (!isVisibleHere() || !dog || ev.ctrlKey || ev.metaKey || ev.altKey || reduced || P.focusMode === 'focus') return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    var k = (ev.key || '').toLowerCase();
    if (k === 'a') { avengersAssemble(); return; }
    if (k === 'v') { villainsAssemble(); return; }
    var td = activeDog();
    if (!td) return;
    if (k === 'f' && isSuper(getCfg(td.cfgIdx).outfit)) { triggerSuperPower(td); return; }
    var cmd = { s: 'sit', d: 'down', r: 'roll', j: 'jump', b: 'bow', h: 'highfive' }[k];
    if (!cmd) return;
    td.follow = false; td.petting = false; td.flying = false; td.goalY = null;
    if (cmd === 'sit') td.act('sit look', 2500);
    else if (cmd === 'down') td.act('nap', 3500);
    else if (cmd === 'roll') { td.act('sit', 1200); td.once('roll'); }
    else if (cmd === 'jump') { td.hop(420); td.act('look', 900); }
    else if (cmd === 'bow') td.act('bow', 1200);
    else if (cmd === 'highfive') { td.act('sit', 3000); td.flag('paw', true); setTimeout(function () { td.flag('paw', false); }, 3000); }
    td.love(1);
    if (learn(cmd)) td.say('New trick: ' + TRICK_NAMES[cmd] + '!', 2200); else td.say(TRICK_NAMES[cmd] + '!');
    played(1); start();
  });

  // ---------- visitors ----------
  function butterfly() {
    if (bf || !isVisibleHere() || reduced || isCalmHere()) return;
    var node = el('div', { cls: 'pupFly bf', text: '🦋' }); fx.appendChild(node);
    var left = Math.random() < .5; bf = { el: node, x: left ? -30 : W() + 30, v: (left ? 1 : -1) * rnd(70, 110), t: 0 };
  }
  function birdBy() {
    if (bird || !isVisibleHere() || reduced || isCalmHere()) return;
    var node = el('div', { cls: 'pupFly', text: '🐦' }); fx.appendChild(node);
    var left = Math.random() < .5; bird = { el: node, x: left ? -30 : W() + 30, v: (left ? 1 : -1) * rnd(160, 220) };
    if (dog && !dog.follow && !dog.hold) { dog.act('look', 1600); dog.say(pick(spMetaOf(dog.species).calls)); sound(spMetaOf(dog.species).snd); }
  }
  function snack() {
    queueEvent(function (dd) {
      var drink = Math.random() < .5 ? { m: 'cup', n: 'Teh tarik' } : { m: 'kopi', n: 'Kopi' }, left = Math.random() < .5;
      dd.flying = false; dd.y = 0; dd.offOk = true; dd.x = left ? -dd.W : W(); carry(dd, drink.m);
      dd.goTo(W() / 2 - dd.W / 2 + rnd(-120, 120), 200, function () {
        dd.offOk = false; dd.face = left ? 1 : -1;
        dd.act('sit', 2600, function () {
          unCarry(dd); dd.act('stretch', 1700, function () { dd.say('Ahh… back to work! 🐾', 1800); dd.love(1); });
        });
        dd.say('☕ ' + drink.n + ' break! Stand up and stretch 🙆', 3600); sound('squeak');
      }, 'walk');
    }, 'snack');
    start();
  }
  function snackTick() {
    var t = new Date(), hm = t.getHours() * 100 + t.getMinutes();
    if ((hm >= 1000 && hm < 1003) || (hm >= 1500 && hm < 1503)) {
      var k = dayStr() + (hm < 1200 ? 'am' : 'pm');
      if (P.seen.snack !== k) { P.seen.snack = k; save(); snack(); }
    }
  }
  var lastHydrate = Date.now();
  function hydrateNudge() {
    if (!P.hydrate || !isVisibleHere() || P.focusMode === 'focus' || !dog) return;
    queueEvent(function (dd) {
      dd.flying = false; dd.y = 0; carry(dd, 'cup');
      dd.act('stretch', 2200, function () { unCarry(dd); });
      dd.say('💧 Sip water & relax your shoulders!', 3800); sound('chime');
    }, 'hydrate');
    start();
  }
  function catBy() {
    if (cat || !dog || !isVisibleHere() || reduced || isCalmHere()) return;
    var node = el('div', { cls: 'pupFly pupCat', text: '🐈' }); fx.appendChild(node);
    var left = Math.random() < .5; cat = { el: node, x: left ? -40 : W() + 40, v: (left ? 1 : -1) * rnd(250, 300) };
    if (dog.follow || dog.tugging || dog.petting || dog.dangling || dog.flying) return;
    dog.act('look', 600); dog.say('Meow?!', 1500); sound(spMetaOf(dog.species).snd);
    setTimeout(function () {
      if (!cat) return;
      dog.goTo(function () { return cat ? cat.x - dog.W / 2 - (cat.v > 0 ? 60 : -60) : dog.x; }, 300, function () {
        dog.act('sit look', 1600); dog.say(pick(['It got away! 😤', 'Next time…', 'Too fast!']), 1800);
      });
    }, 600);
  }
  function stepCat(dt) {
    if (!cat) return;
    cat.x += cat.v * dt;
    cat.el.style.transform = 'translate(' + cat.x.toFixed(1) + 'px,' + (floorY() - 26) + 'px)' + (cat.v > 0 ? ' scaleX(-1)' : '');
    if (cat.x < -60 || cat.x > W() + 60) { cat.el.remove(); cat = null; }
  }
  function gecko() {
    if (gk || !dog || !isVisibleHere() || reduced || isCalmHere()) return;
    var node = el('button', { type: 'button', cls: 'pupGecko', title: 'Cicak!', 'aria-label': 'A gecko on the wall', text: '🦎' });
    var xp = rnd(8, 88); node.style.left = xp + '%'; node.style.top = rnd(20, 55) + '%';
    shadow.appendChild(node); gk = node;
    var bye = function (fast) { if (gk !== node) return; gk = null; node.classList.add('away'); setTimeout(function () { node.remove(); }, fast ? 700 : 1500); };
    node.addEventListener('click', function () { bye(true); if (dog) { dog.say('Cicak lari! 🦎💨', 1800); dog.hop(300); } });
    setTimeout(bye, 25000);
    if (!dog.follow && !dog.tugging && !dog.petting && !dog.dangling && !dog.flying) dog.goTo(Math.max(0, Math.min(W() - dog.W, W() * xp / 100 - dog.W / 2)), 200, function () { dog.act('look', 2600); dog.say('Cicak! 👀', 2000); });
  }
  function visitorTick() { if (!isCalmHere() && Math.random() < .012) catBy(); if (!isCalmHere() && Math.random() < .015) gecko(); }

  // ---------- photo booth (photographs currently selected companion!) ----------
  var OUTFIT_NAMES = {
    santa: 'Santa hat', party: 'Party hat', postman: 'Postman cap', raincoat: 'Raincoat', bandana: 'Bandana',
    batik: 'Batik bandana', collar: 'Collar', goldcollar: 'Gold collar', glasses: 'Glasses', sunglasses: 'Sunglasses',
    ironman: 'Iron Man Mk 85', hulk: 'Hulk', thor: 'Thor (Stormbreaker)', cap: 'Captain America', spidey: 'Spider-Man',
    antman: 'Ant-Man', moonknight: 'Moon Knight', wolverine: 'Wolverine', strange: 'Doctor Strange', panther: 'Black Panther',
    greenlantern: 'Green Lantern', shangchi: 'Shang-Chi (10 Rings)',
    scarletwitch: 'Scarlet Witch', mrfantastic: 'Mr. Fantastic', invisiblewoman: 'Invisible Woman', humantorch: 'Human Torch', thing: 'The Thing',
    doom: 'Doctor Doom', ultron: 'Ultron', thanos: 'Thanos', galactus: 'Galactus', loki: 'Loki (God of Mischief)', darkseid: 'Darkseid (Apokolips)',
    lantern: 'Lantern', ketupat: 'Ketupat', lamp: 'Pelita', flag: 'Jalur Gemilang', cup: 'Teh tarik', kopi: 'Kopi', bone: 'Bone', trophy: 'Trophy', ball: 'Ball'
  };
  function photo() {
    var td = activeDog();
    if (!td || !isVisibleHere()) return;
    setMenuOpen(false);
    td.goal = null; td.goalY = null; td.follow = false; td.petting = false; td.act('photo', 2400); td.say('Cheese! 📸', 1500); start();
    setTimeout(function () {
      var src = td.svg, clone = src.cloneNode(true), a = src.querySelectorAll('*'), b = clone.querySelectorAll('*');
      for (var i = 0; i < a.length; i++) {
        var cs = getComputedStyle(a[i]), st = 'display:' + cs.display + ';fill:' + cs.fill + ';stroke:' + cs.stroke + ';stroke-width:' + cs.strokeWidth + ';opacity:' + cs.opacity + (cs.transform && cs.transform !== 'none' ? ';transform:' + cs.transform : '');
        b[i].setAttribute('style', st); b[i].removeAttribute('class');
      }
      clone.setAttribute('xmlns', SVG_NS); clone.setAttribute('viewBox', '-10 -22 154 114'); clone.setAttribute('width', '438'); clone.setAttribute('height', '320'); clone.removeAttribute('style');
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 640; c.height = 520;
        x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 520);
        var gr = x.createLinearGradient(0, 30, 0, 400); gr.addColorStop(0, night() ? '#1e293b' : '#bae6fd'); gr.addColorStop(1, night() ? '#475569' : '#fff7ed');
        x.fillStyle = gr; x.fillRect(30, 30, 580, 370);
        x.fillStyle = '#d6d3d1'; x.fillRect(30, 352, 580, 48);
        x.fillStyle = 'rgba(15,23,42,.15)'; x.beginPath(); x.ellipse(320, 356, 120, 9, 0, 0, Math.PI * 2); x.fill();
        x.drawImage(img, 101, 60, 438, 320);
        var wear = [td.hero, td.hat, td.body, td.collar, td.eyes, td.mouth].filter(Boolean).map(function (k) { return OUTFIT_NAMES[k] || k; });
        x.fillStyle = '#0f172a'; x.textAlign = 'center'; x.font = '700 30px "Segoe UI", system-ui, sans-serif'; x.fillText(petName(td), 320, 446);
        x.fillStyle = '#64748b'; x.font = '15px "Segoe UI", system-ui, sans-serif';
        x.fillText((wear.length ? wear.join(' · ') : 'No outfit') + ' · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), 320, 476);
        x.fillText('Pet Companion · Lv ' + level() + ' · 🐾 ' + P.streak + '-day streak', 320, 500);
        showPhoto(c.toDataURL('image/png'), td);
      };
      img.onerror = function () { td.say('The camera jammed… 📷', 2000); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
      screenTint('rgba(255,255,255,.85)');
    }, 450);
  }
  function showPhoto(url, td) {
    var old = shadow.getElementById('pupPhoto'); if (old) old.remove();
    var file = (td.species || 'puppy') + '-' + petName(td).replace(/[^\w-]+/g, '_').toLowerCase() + '-' + ymd(Date.now()) + '.png';
    var dlLink = el('a', { cls: 'pri', download: file, href: url, text: 'Save picture' });
    var closeBtn = el('button', { type: 'button', text: 'Close' });
    var card = el('div', { cls: 'pupPhoto', id: 'pupPhoto', role: 'dialog', 'aria-label': 'Companion photo' }, [
      el('img', { alt: 'A photo of ' + petName(td), src: url }),
      el('div', { cls: 'gB' }, [dlLink, closeBtn]),
      el('div', { cls: 'small', text: 'Tip: right-click the picture → Save image as… if download is blocked.' })
    ]);
    closeBtn.addEventListener('click', function () { card.remove(); });
    shadow.appendChild(card); dlLink.focus(); td.love(2);
  }
  document.addEventListener('keydown', function (ev) { var p = shadow.getElementById('pupPhoto'); if (ev.key === 'Escape' && p) p.remove(); });

  // ---------- clockTick (every 60s) ----------
  function clockTick() {
    updateFocusBadge();
    if (!dog || !isVisibleHere()) return;
    snackTick(); visitorTick();
    if (P.hydrate && Date.now() - lastHydrate >= 45 * 60000) { lastHydrate = Date.now(); hydrateNudge(); }
    if (!isCalmHere() && Math.random() < .08) butterfly();
    if (!isCalmHere() && Math.random() < .04) birdBy();
    P.lastSeen = Date.now(); save();
    dressUpAll(true); sky();
  }

  // ---------- Menu (Full Control Over Main Pet + All Friends!) ----------
  function makeMeter(label, v, txt) {
    var fill = el('i'); fill.style.width = Math.round(Math.max(0, Math.min(100, v))) + '%';
    return el('div', { cls: 'meter' }, [el('span', { text: label }), el('span', { cls: 'bar' }, [fill]), el('span', { cls: 'small', text: txt })]);
  }
  function makeSelect(id, cur, opts) {
    return el('select', { id: id }, opts.map(function (o) { return el('option', { value: o[0], selected: cur === o[0], text: o[1] }); }));
  }
  function makeCheckRow(label, id, checked) {
    return el('label', { cls: 'row' }, [label, el('input', { type: 'checkbox', id: id, checked: !!checked })]);
  }

  function selectOutfitForActive(val) {
    var ad = activeDog();
    if (!ad) return;
    var cfg = getCfg(ad.cfgIdx);
    cfg.outfit = val;
    save();
    if (isSuper(val)) {
      dressPet(ad, true);
      triggerSuperSuitUp(ad, val);
    } else {
      dressPet(ad, false);
    }
    updateHeroBadge();
  }

  function renderMenu() {
    if (menu.hidden) return;
    while (menu.firstChild) menu.removeChild(menu.firstChild);
    ensureFriendsArray();

    var ad = activeDog() || dog;
    var cfg = getCfg(selectedIdx);
    var curSp = cfg.species || 'dog';
    var curOut = cfg.outfit || 'auto';
    var breedOpts = SPECIES_BREEDS[curSp] || SPECIES_BREEDS.dog;
    var hungerH = P.lastTreat ? (Date.now() - P.lastTreat) / HOUR : 6;
    var full = Math.max(0, 100 - hungerH / 6 * 100), lv = level(), nextAt = [10, 30, 70, 0][lv - 1];
    var sp = sitePref();

    // Header: pet name + prominent Hide/Show All button right at the top of the menu
    var visNow = isVisibleHere();
    var nameInput = el('input', { id: 'pupName', maxlength: '16', placeholder: selectedIdx === 0 ? 'Name your main pet' : 'Name friend #' + selectedIdx, value: cfg.name || '', 'aria-label': 'Companion name' });
    menu.appendChild(el('div', { cls: 'ph' }, [
      el('span', { style: { fontSize: '18px' }, text: spMetaOf(curSp).emoji }),
      nameInput,
      el('button', {
        type: 'button',
        'data-a': 'onoff',
        cls: 'visBtn' + (visNow ? '' : ' is-hidden'),
        title: 'Hide or show all pets, ball & effects (or double-click paw icon)',
        text: visNow ? '🙈 Hide All' : '👀 Show All'
      })
    ]));

    // === SQUAD & FRIEND CONTROL ===
    var squadPills = dogs.map(function (dd, idx) {
      var c = getCfg(idx);
      var lbl = spMetaOf(c.species || 'dog').emoji + ' ' + (idx === 0 ? (c.name || 'Main') : (c.name || ('Friend ' + idx)));
      return el('button', { type: 'button', 'data-sel': String(idx), cls: idx === selectedIdx ? 'on' : '', text: lbl });
    });
    var stepper = el('span', { cls: 'stepper' }, [
      el('button', { type: 'button', 'data-a': 'friendMinus', 'aria-label': 'Remove friend', text: '−' }),
      el('strong', { text: String(P.friendCount) }),
      el('button', { type: 'button', 'data-a': 'friendPlus', 'aria-label': 'Add friend', text: '+' })
    ]);
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt' }, [el('span', { text: '🐾 Squad & Friends (click to control)' }), stepper]),
      el('div', { cls: 'btns' }, squadPills),
      el('div', { cls: 'btns', style: { marginTop: '7px' } }, [
        el('button', { type: 'button', 'data-a': 'assemble', cls: 'assemble', text: '⚡ AVENGERS ASSEMBLE!' }),
        el('button', { type: 'button', 'data-a': 'vilassemble', cls: 'vilassemble', text: '😈 VILLAINS ASSEMBLE!' }),
        el('button', { type: 'button', 'data-a': 'ff4assemble', cls: 'ff4', text: '4️⃣ FANTASTIC FOUR!' })
      ]),
      el('div', { cls: 'small', style: { marginTop: '4px' } }, ['Select any pet above (or click them on screen) to customize & control them! Press ', el('kbd', { text: 'A' }), ' Avengers · ', el('kbd', { text: 'V' }), ' Villains.'])
    ]));

    // === 10 AVENGERS HEROES ===
    var heroBtns = HERO_KEYS.map(function (hk) {
      return el('button', { type: 'button', 'data-hero': hk, cls: curOut === hk ? 'on' : '', text: SUPER_OUTFITS[hk].short });
    });
    if (isSuper(curOut)) {
      heroBtns.push(el('button', { type: 'button', 'data-a': 'heroPower', cls: 'on', text: SUPER_OUTFITS[curOut].btn }));
      heroBtns.push(el('button', { type: 'button', 'data-a': 'heroOff', text: '✕ Normal' }));
    }
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: '🦸 Superheroes (for ' + petName(ad) + ')' }),
      el('div', { cls: 'btns' }, heroBtns)
    ]));

    // === 4 ICONIC MARVEL VILLAINS ===
    var vilBtns = VILLAIN_KEYS.map(function (vk) {
      return el('button', { type: 'button', 'data-hero': vk, cls: 'vil' + (curOut === vk ? ' on' : ''), text: SUPER_OUTFITS[vk].short });
    });
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: '😈 Iconic Villains (for ' + petName(ad) + ')' }),
      el('div', { cls: 'btns' }, vilBtns),
      el('div', { cls: 'small', style: { marginTop: '4px' } }, ['Press ', el('kbd', { text: 'F' }), ' or double-click a hero/villain to fire their power!'])
    ]));

    // === ANIMAL & LOOKS (for currently selected pet!) ===
    var allOutfitOpts = [
      ['auto', 'Auto'], ['none', 'None'], ['bandana', 'Bandana'], ['batik', 'Batik bandana'],
      ['postman', 'Postman cap'], ['collar', 'Collar'], ['glasses', 'Glasses'], ['sunglasses', 'Sunglasses'],
      ['raincoat', 'Raincoat'], ['santa', 'Santa hat'], ['party', 'Party hat']
    ];
    HERO_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🦸 ' + SUPER_OUTFITS[k].name]); });
    VILLAIN_KEYS.forEach(function (k) { allOutfitOpts.push([k, '😈 ' + SUPER_OUTFITS[k].name]); });

    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Animal & Looks (' + petName(ad) + ')' }),
      el('label', { cls: 'row' }, ['Animal', makeSelect('pupSpecies', curSp, SPECIES_LIST)]),
      el('label', { cls: 'row' }, ['Style / Breed', makeSelect('pupBreed', cfg.breed || breedOpts[0][0], breedOpts)]),
      el('label', { cls: 'row' }, ['Outfit', makeSelect('pupOutfit', curOut, allOutfitOpts)]),
      el('label', { cls: 'row' }, ['Size', el('input', { type: 'range', id: 'pupSize', min: '70', max: '130', step: '5', value: String(cfg.size || P.size) })])
    ]));

    // === PLAY ===
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Play & Stats' }),
      makeMeter('Happy', P.happy, Math.round(P.happy) + '%'),
      makeMeter('Full', full, P.treats + ' today'),
      makeMeter('Friends', lv === 4 ? 100 : P.plays / nextAt * 100, 'Lv ' + lv),
      el('div', { cls: 'btns', style: { marginTop: '6px' } }, [
        el('button', { type: 'button', 'data-a': 'treat', text: '🦴 Treat' }),
        el('button', { type: 'button', 'data-a': 'laser', cls: laserOn ? 'on' : '', text: '🔴 Laser' }),
        el('button', { type: 'button', 'data-a': 'party', text: '🎉 Party' }),
        el('button', { type: 'button', 'data-a': 'snack', text: '☕ Snack' }),
        el('button', { type: 'button', 'data-a': 'photo', text: '📸 Photo' })
      ]),
      el('div', { cls: 'small', style: { marginTop: '5px' } }, [
        'Keys: ', el('kbd', { text: 'A' }), ' heroes · ', el('kbd', { text: 'V' }), ' villains · ', el('kbd', { text: 'F' }), ' power · ',
        el('kbd', { text: 'S' }), ' ', el('kbd', { text: 'D' }), ' ', el('kbd', { text: 'R' }), ' ',
        el('kbd', { text: 'J' }), ' ', el('kbd', { text: 'B' }), ' ', el('kbd', { text: 'H' })
      ])
    ]));

    // === FOCUS & WELLNESS ===
    var focusBtns = P.focusMode
      ? [el('button', { type: 'button', 'data-a': 'focusStop', cls: 'on', text: '⏹ Stop timer' })]
      : [
          el('button', { type: 'button', 'data-a': 'focus25', text: '📚 Focus 25m' }),
          el('button', { type: 'button', 'data-a': 'break5', text: '☕ Break 5m' }),
          el('button', { type: 'button', 'data-a': 'hydrateNow', text: '💧 Stretch now' })
        ];
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Focus & Wellness' }),
      el('div', { cls: 'btns' }, focusBtns),
      makeCheckRow('Hydration & posture nudges (45m)', 'pupHydrate', P.hydrate),
      makeCheckRow('Calm mode on ' + HOSTNAME, 'pupSiteCalm', !!sp.calm),
      makeCheckRow('Mute on ' + HOSTNAME, 'pupSiteMute', !!sp.mute)
    ]));

    // === SETTINGS ===
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Settings' }),
      makeCheckRow('Calm mode (everywhere)', 'pupCalm', P.calm),
      makeCheckRow('Sounds', 'pupSound', P.sound),
      makeCheckRow('Kennel', 'pupKen', P.kennel),
      el('div', { cls: 'btns', style: { marginTop: '6px' } }, [
        el('button', { type: 'button', 'data-a': 'onoff', text: visNow ? '🙈 Hide everywhere' : '👀 Show everywhere' })
      ])
    ]));
  }

  function applyAll() {
    var vis = isVisibleHere();
    layer.className = vis ? '' : 'off';
    fx.className = vis ? '' : 'off';
    webSvg.setAttribute('class', 'heroWebSvg' + (vis ? '' : ' off'));
    toy.className = 'pupToy' + (vis ? '' : ' off') + (ball.mode === 'carried' ? ' carried' : '');
    kennel.setAttribute('class', 'pupKennel' + (vis && P.kennel ? '' : ' off'));
    kennelNameEl.textContent = (P.name || spMetaOf(P.species).label).toUpperCase().slice(0, 10);
    btn.className = 'pupToggle' + (vis ? '' : ' off');
    if (!vis) {
      if (laserOn) laser(false);
      if (gk) { gk.remove(); gk = null; }
      var ph = shadow.getElementById('pupPhoto'); if (ph) ph.remove();
    }
    syncFriendDogs();
    dressUpAll(false);
    sky(); placeToy(); updateFocusBadge(); updateHeroBadge();
    if (vis) { if (reduced && dog) { dogs.forEach(function (dd) { dd.set('sit'); dd.draw(); }); } else start(); }
  }

  var pawClickT = 0;
  var lastPawClickT = 0;
  function toggleHideAll(keepMenuOpen) {
    clearTimeout(pawClickT); pawClickT = 0;
    if (!keepMenuOpen) setMenuOpen(false);
    if (isVisibleHere()) {
      P.on = false;
    } else {
      P.on = true;
      if (P.sitePrefs && P.sitePrefs[HOSTNAME] && P.sitePrefs[HOSTNAME].mute) {
        P.sitePrefs[HOSTNAME].mute = false;
      }
    }
    save();
    applyAll();
    if (keepMenuOpen && !menu.hidden) renderMenu();
  }

  btn.addEventListener('pointerdown', function (ev) {
    ev.stopPropagation();
  });

  btn.addEventListener('click', function (ev) {
    ev.stopPropagation();
    var now = performance.now();
    // Deterministic double-click detection (works reliably on mouse, trackpad & Electron desktop)
    if (lastPawClickT && (now - lastPawClickT) <= 380) {
      clearTimeout(pawClickT); pawClickT = 0;
      lastPawClickT = 0;
      toggleHideAll(false);
      return;
    }
    lastPawClickT = now;
    clearTimeout(pawClickT); pawClickT = 0;
    if (!menu.hidden) {
      setMenuOpen(false);
      return;
    }
    pawClickT = setTimeout(function () {
      pawClickT = 0;
      setMenuOpen(true);
    }, 280);
  });
  focusBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    setMenuOpen(menu.hidden);
  });
  heroBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    triggerSuperPower(activeDog());
  });

  menu.addEventListener('click', function (ev) {
    ev.stopPropagation();
    var selBtn = ev.target.closest && ev.target.closest('[data-sel]');
    if (selBtn) {
      selectPet(Number(selBtn.getAttribute('data-sel')) || 0);
      var ad = activeDog();
      if (ad) { ad.hop(260); ad.say('Ready! ' + spMetaOf(ad.species).emoji, 1300); }
      return;
    }
    var hBtn = ev.target.closest && ev.target.closest('[data-hero]');
    if (hBtn) {
      var heroId = hBtn.getAttribute('data-hero');
      setMenuOpen(false);
      selectOutfitForActive(heroId);
      return;
    }
    var a = ev.target.closest && ev.target.closest('[data-a]'); if (!a) return;
    var act = a.getAttribute('data-a');
    if (act === 'assemble') { avengersAssemble(); return; }
    else if (act === 'vilassemble') { villainsAssemble(); return; }
    else if (act === 'ff4assemble') { fantasticFourAssemble(); return; }
    else if (act === 'friendPlus') {
      ensureFriendsArray();
      if (P.friendCount < 5) { P.friendCount++; P.friend = true; ensureFriendsArray(); save(); applyAll(); selectPet(P.friendCount); }
    } else if (act === 'friendMinus') {
      ensureFriendsArray();
      if (P.friendCount > 0) { P.friendCount--; P.friend = P.friendCount > 0; save(); applyAll(); }
    }
    else if (act === 'treat') giveTreat(activeDog());
    else if (act === 'laser') laser(!laserOn);
    else if (act === 'party') { fireworks(4); dogs.forEach(function (dd) { confetti(dd.centerX(), H() - 60, 28); dd.hop(450); dd.once('spin'); dd.say('Party! 🎉'); }); }
    else if (act === 'snack') { setMenuOpen(false); snack(); return; }
    else if (act === 'heroPower') { setMenuOpen(false); triggerSuperPower(activeDog()); return; }
    else if (act === 'heroOff') { selectOutfitForActive('auto'); }
    else if (act === 'focus25') { setMenuOpen(false); startFocus('focus'); return; }
    else if (act === 'break5') { setMenuOpen(false); startFocus('break'); return; }
    else if (act === 'focusStop') { stopFocus(); }
    else if (act === 'hydrateNow') { setMenuOpen(false); hydrateNudge(); return; }
    else if (act === 'onoff') { toggleHideAll(true); return; }
    else if (act === 'photo') { photo(); return; }
    renderMenu();
  });

  menu.addEventListener('input', function (ev) {
    var id = ev.target.id;
    var cfg = getCfg(selectedIdx), ad = activeDog();
    if (id === 'pupName') {
      cfg.name = ev.target.value.trim(); save();
      if (selectedIdx === 0) kennelNameEl.textContent = (P.name || spMetaOf(P.species).label).toUpperCase().slice(0, 10);
      return;
    }
    if (id === 'pupSize') {
      cfg.size = Number(ev.target.value); save();
      if (ad) ad.size(cfg.size);
      return;
    }
  });

  menu.addEventListener('change', function (ev) {
    var id = ev.target.id, t = ev.target;
    var cfg = getCfg(selectedIdx), ad = activeDog();
    if (id === 'pupSpecies') {
      cfg.species = t.value;
      var list = SPECIES_BREEDS[cfg.species] || SPECIES_BREEDS.dog;
      cfg.breed = list[0][0];
      save(); if (ad) dressPet(ad, false); renderMenu();
      if (ad) { ad.hop(340); ad.say(pick(spMetaOf(cfg.species).calls)); sound(spMetaOf(cfg.species).snd); }
      return;
    }
    if (id === 'pupBreed') { cfg.breed = t.value; save(); if (ad) dressPet(ad, false); renderMenu(); return; }
    if (id === 'pupOutfit') {
      var val = t.value;
      if (isSuper(val)) { setMenuOpen(false); }
      selectOutfitForActive(val); renderMenu(); return;
    }
    if (id === 'pupCalm') P.calm = t.checked;
    else if (id === 'pupSound') { P.sound = t.checked; if (P.sound) sound(spMetaOf(P.species).snd); }
    else if (id === 'pupKen') P.kennel = t.checked;
    else if (id === 'pupHydrate') P.hydrate = t.checked;
    else if (id === 'pupSiteCalm' || id === 'pupSiteMute') {
      if (!P.sitePrefs || typeof P.sitePrefs !== 'object') P.sitePrefs = {};
      var cur = Object.assign({}, P.sitePrefs[HOSTNAME] || {});
      if (id === 'pupSiteCalm') cur.calm = t.checked;
      if (id === 'pupSiteMute') cur.mute = t.checked;
      P.sitePrefs[HOSTNAME] = cur;
    } else return;
    save(); applyAll(); renderMenu();
  });

  btn.addEventListener('dblclick', function (ev) {
    ev.stopPropagation();
    ev.preventDefault();
  });

  // Transparent full-screen backdrop closes the menu immediately on press anywhere (Chrome & Electron desktop!)
  backdrop.addEventListener('pointerdown', function (ev) {
    ev.stopPropagation();
    setMenuOpen(false);
  });
  backdrop.addEventListener('click', function (ev) {
    ev.stopPropagation();
    setMenuOpen(false);
  });

  function closeMenuIfOutside(ev) {
    if (menu.hidden) return;
    var path = ev.composedPath ? ev.composedPath() : [];
    if (path.indexOf(menu) < 0 && path.indexOf(btn) < 0 && path.indexOf(focusBadge) < 0 && path.indexOf(heroBadge) < 0) {
      setMenuOpen(false);
    }
  }
  window.addEventListener('pointerdown', closeMenuIfOutside, true);
  window.addEventListener('mousedown', closeMenuIfOutside, true);
  window.addEventListener('touchstart', closeMenuIfOutside, true);
  window.addEventListener('click', closeMenuIfOutside, true);
  window.addEventListener('blur', function () {
    if (!menu.hidden) setMenuOpen(false);
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { setMenuOpen(false); btn.focus(); } });

  // ---------- boot ----------
  function boot() {
    var nowMs = Date.now();
    if (P.lastSeen) P.happy = Math.max(20, P.happy - 3 * (nowMs - P.lastSeen) / HOUR);
    var away = P.lastSeen ? nowMs - P.lastSeen : 0;
    if (P.treatDay !== dayStr()) { P.treatDay = dayStr(); P.treats = 0; }
    if (!P.seen || typeof P.seen !== 'object') P.seen = {};
    if (!Array.isArray(P.learned)) P.learned = [];
    if (!SPECIES_BREEDS[P.species]) P.species = 'dog';
    ensureFriendsArray();

    dog = new Dog({ main: true, cfgIdx: 0, x: 60, species: P.species, breed: P.breed, size: P.size });
    wire(dog); dogs.push(dog);
    ball.x = 68; placeToy();
    applyAll();
    dog.set('sit'); dog.until = performance.now() + 1500; dog.draw();

    var h0 = hourNow();
    if (isVisibleHere() && !reduced && P.focusMode !== 'focus') {
      if (P.outfit === 'ironman') {
        setTimeout(function () { suitUpIronMan(dog); }, 600);
      } else if (away > 2 * DAY) {
        setTimeout(function () { dog.say((P.name ? P.name : 'I') + ' missed you!', 2600); dog.hop(420); dog.love(4); sound(spMetaOf(dog.species).snd); }, 900);
      } else if (away > HOUR) {
        setTimeout(function () { dog.say('You’re back! ♥', 2200); dog.hop(380); dog.love(2); }, 900);
      } else if (h0 >= 7 && h0 < 10) {
        setTimeout(function () { dog.act('stretch', 1500); dog.say('Good morning!'); }, 900);
      }
      var f = festival(); if (f && !isSuper(P.outfit)) setTimeout(function () { dog.say(f.say, 2600); if (f.fireworks) fireworks(4); }, 3500);
    }
    P.lastSeen = Date.now(); save();
    setInterval(clockTick, 60000);
    setInterval(updateFocusBadge, 1000);
    document.addEventListener('visibilitychange', start);
    window.addEventListener('resize', function () { dogs.forEach(function (d) { d.x = Math.min(d.x, Math.max(0, W() - d.W)); }); sky(); placeToy(); });

    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
        chrome.storage.onChanged.addListener(function (changes, area) {
          if (area === 'local' && changes[STORAGE_KEY] && changes[STORAGE_KEY].newValue) {
            var nv = changes[STORAGE_KEY].newValue;
            for (var k in nv) P[k] = nv[k];
            applyAll(); renderMenu();
          }
        });
      }
    } catch (e) {}

    window.puppyCompanion = {
      treat: giveTreat, party: function () { fireworks(4); }, snack: snack, cat: catBy, gecko: gecko,
      butterfly: butterfly, bird: birdBy, photo: photo, focus: startFocus, hydrate: hydrateNudge,
      hero: selectOutfitForActive, power: triggerSuperPower, assemble: avengersAssemble, villainsAssemble: villainsAssemble, fantasticFour: fantasticFourAssemble,
      select: selectPet, P: P, events: events, dog: dog, dogs: dogs
    };
  }

  var booted = false;
  function startOnce() { if (!booted) { booted = true; boot(); } }
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([STORAGE_KEY], function (res) {
        try {
          var saved = res && res[STORAGE_KEY];
          if (saved && typeof saved === 'object') for (var k in saved) P[k] = saved[k];
          else loadLocalFallback();
        } catch (e) {}
        startOnce();
      });
    } else {
      loadLocalFallback(); startOnce();
    }
  } catch (e) {
    loadLocalFallback(); startOnce();
  }
})();
