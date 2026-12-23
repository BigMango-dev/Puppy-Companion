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
  styleTag.textContent = "\n:host { all: initial; }\n#pupLayer { position: fixed; inset: 0; pointer-events: none; z-index: 2147483641; overflow: hidden; }\n#pupFx { position: fixed; inset: 0; pointer-events: none; z-index: 2147483642; overflow: hidden; }\n#pupLayer.off, #pupFx.off, .heroWebSvg.off, .pupToy.off, .pupKennel.off { display: none !important; }\n\n.pup {\n  position: absolute; left: 0; bottom: 2px; width: 86px; height: 54px;\n  will-change: transform; pointer-events: auto; cursor: grab;\n  -webkit-tap-highlight-color: transparent; touch-action: none; user-select: none;\n  --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --accent: #f9a8d4;\n}\n.pup:active { cursor: grabbing; }\n.pup.selected-pet .pupSelDot { display: block; }\n.pupSelDot {\n  display: none; position: absolute; left: 50%; top: -14px; width: 8px; height: 8px;\n  margin-left: -4px; border-radius: 50%; background: #f97316;\n  box-shadow: 0 0 0 2px #fff, 0 0 8px rgba(249,115,22,.9); pointer-events: none;\n  animation: pupFloat 0.8s ease-in-out infinite alternate;\n}\n\n/* Dog breeds (distinct palettes + eye colors) */\n.pup.br-corgi { --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-shiba { --fur: #d68c45; --fur2: #a86528; --ear: #b97233; --belly: #fff7ed; --eye: #1f1f1f; }\n.pup.br-golden { --fur: #e2ab55; --fur2: #b88533; --ear: #c99442; --belly: #fef3c7; --eye: #1f1f1f; }\n.pup.br-husky { --fur: #7c8794; --fur2: #4b5563; --ear: #5c6673; --belly: #ffffff; --eye: #38bdf8; }\n.pup.br-malamute { --fur: #374151; --fur2: #1f2937; --ear: #27303f; --belly: #ffffff; --eye: #78350f; }\n.pup.br-jackrussell { --fur: #ffffff; --fur2: #e2e8f0; --ear: #b45309; --belly: #ffffff; --eye: #451a03; }\n.pup.br-poodle { --fur: #f0b57d; --fur2: #c98c53; --ear: #dfa066; --belly: #fce4cb; --eye: #1f1f1f; }\n.pup.br-dachshund { --fur: #7c3f1d; --fur2: #4d240e; --ear: #5e2d13; --belly: #e6a15c; --eye: #1f1f1f; }\n.pup.br-pug { --fur: #e5cca8; --fur2: #b8986c; --ear: #262626; --belly: #f5e6cf; --eye: #1f1f1f; }\n.pup.br-dalmatian { --fur: #fbfbfb; --fur2: #d1d5db; --ear: #1f1f1f; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-samoyed { --fur: #ffffff; --fur2: #e2e8f0; --ear: #f1f5f9; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-collie { --fur: #1e293b; --fur2: #0f172a; --ear: #0f172a; --belly: #ffffff; --eye: #92400e; }\n.pup.br-beagle { --fur: #d97706; --fur2: #b45309; --ear: #92400e; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-gsd { --fur: #d99b43; --fur2: #9a6b24; --ear: #1e293b; --belly: #f5d7a3; --eye: #451a03; }\n.pup.br-frenchie { --fur: #e7d3b4; --fur2: #bda482; --ear: #262626; --belly: #f7ebd7; --eye: #1f1f1f; }\n.pup.br-chihuahua { --fur: #e9b872; --fur2: #c58f45; --ear: #d9a055; --belly: #fef3c7; --eye: #1f1f1f; }\n\n/* Cat breeds (distinct palettes + eye colors) */\n.pup.br-bsh { --fur: #8d99ae; --fur2: #64748b; --ear: #768396; --belly: #cbd5e1; --accent: #f4a5b8; --eye: #f59e0b; }\n.pup.br-munchkin { --fur: #f4a261; --fur2: #c97332; --ear: #e08743; --belly: #fff8ee; --accent: #fda4af; --eye: #eab308; }\n.pup.br-siamese { --fur: #f5ead6; --fur2: #4a3121; --ear: #4a3121; --belly: #fcf7ee; --accent: #6b4832; --eye: #38bdf8; }\n.pup.br-scottish { --fur: #ddd6ce; --fur2: #a89f96; --ear: #c4bbb2; --belly: #f5f2ee; --accent: #f9a8d4; --eye: #d97706; }\n.pup.br-mainecoon { --fur: #8c6d53; --fur2: #4a3525; --ear: #6b503b; --belly: #efe5d8; --accent: #e8b4b8; --eye: #84cc16; }\n.pup.br-persian { --fur: #f8fafc; --fur2: #cbd5e1; --ear: #e2e8f0; --belly: #ffffff; --accent: #fbcfe8; --eye: #60a5fa; }\n.pup.br-sphynx { --fur: #f2c4b3; --fur2: #d49885; --ear: #e5ad9b; --belly: #fad8cb; --accent: #f4a5ae; --eye: #22c55e; }\n.pup.br-tabby { --fur: #f59e0b; --fur2: #c2410c; --ear: #d97706; --belly: #fffbeb; --accent: #f9a8d4; --eye: #22c55e; }\n.pup.br-calico { --fur: #fffbeb; --fur2: #cbd5e1; --ear: #ea580c; --belly: #ffffff; --accent: #f9a8d4; --eye: #65a30d; }\n.pup.br-blackscarf { --fur: #18181b; --fur2: #09090b; --ear: #27272a; --belly: #27272a; --accent: #f43f5e; --eye: #facc15; }\n.pup.br-tuxedo { --fur: #18181b; --fur2: #09090b; --ear: #18181b; --belly: #ffffff; --accent: #fda4af; --eye: #22c55e; }\n.pup.br-ragdoll { --fur: #f8fafc; --fur2: #64748b; --ear: #64748b; --belly: #ffffff; --accent: #94a3b8; --eye: #3b82f6; }\n.pup.br-bengal { --fur: #e09132; --fur2: #5c2d0c; --ear: #b45309; --belly: #fef3c7; --accent: #f59e0b; --eye: #16a34a; }\n.pup.br-russianblue { --fur: #64748b; --fur2: #475569; --ear: #475569; --belly: #94a3b8; --accent: #94a3b8; --eye: #10b981; }\n.pup.br-snowshoe { --fur: #f5e6d3; --fur2: #4a3121; --ear: #4a3121; --belly: #ffffff; --accent: #a87b5e; --eye: #38bdf8; }\n\n/* Monkey coats */\n.pup.br-capuchin { --fur: #784421; --fur2: #4a2810; --ear: #5e3418; --belly: #f5d0a9; --accent: #f5d0a9; }\n.pup.br-macaque { --fur: #9c7a54; --fur2: #6e5235; --ear: #7d6040; --belly: #f3dcc4; --accent: #f3dcc4; }\n.pup.br-goldenm { --fur: #d9902b; --fur2: #a16207; --ear: #b45309; --belly: #fde68a; --accent: #fde68a; }\n.pup.br-chimp { --fur: #2e2a27; --fur2: #1c1917; --ear: #3f3834; --belly: #d6b296; --accent: #d6b296; }\n\n/* Elephant coats */\n.pup.br-grey { --fur: #94a3b8; --fur2: #64748b; --ear: #7f8fa6; --belly: #cbd5e1; --accent: #fbcfe8; }\n.pup.br-blueberry { --fur: #7aa7e0; --fur2: #4b79b8; --ear: #6292cf; --belly: #dbeafe; --accent: #bfdbfe; }\n.pup.br-dumbo { --fur: #f2a7be; --fur2: #d67a98; --ear: #e88ca9; --belly: #fce7f3; --accent: #fbcfe8; }\n.pup.br-goldene { --fur: #eab354; --fur2: #b88228; --ear: #d49b3b; --belly: #fef3c7; --accent: #fde68a; }\n\n/* Tortoise varieties */\n.pup.br-tgreen { --fur: #86c57a; --fur2: #5d9b52; --ear: #5d9b52; --belly: #fef3c7; --accent: #f9a8d4; --shell: #2f7d4a; --shell2: #1f5c34; --scute: #65b878; --eye: #1f1f1f; }\n.pup.br-sulcata { --fur: #e9c46a; --fur2: #c49a3f; --ear: #c49a3f; --belly: #fef9c3; --accent: #fda4af; --shell: #b46d2c; --shell2: #7c4616; --scute: #eab354; --eye: #1f1f1f; }\n.pup.br-cherry { --fur: #52525b; --fur2: #3f3f46; --ear: #3f3f46; --belly: #fde68a; --accent: #fb7185; --shell: #3b2820; --shell2: #231610; --scute: #ef4444; --eye: #1f1f1f; }\n.pup.br-star { --fur: #d6b67c; --fur2: #a88850; --ear: #a88850; --belly: #fef3c7; --accent: #f9a8d4; --shell: #292524; --shell2: #1c1917; --scute: #facc15; --eye: #1f1f1f; }\n.pup.br-tmint { --fur: #99e2d0; --fur2: #5ebfa8; --ear: #5ebfa8; --belly: #fffbeb; --accent: #fbcfe8; --shell: #2a9d8f; --shell2: #1d7066; --scute: #a7f3d0; --eye: #1f1f1f; }\n\n/* Full-body skin/armor overrides */\n.pup.a-hulk { --fur: #22c55e !important; --fur2: #15803d !important; --ear: #16a34a !important; --belly: #4ade80 !important; --accent: #86efac !important; }\n.pup.a-thanos { --fur: #9333ea !important; --fur2: #6b21a8 !important; --ear: #7e22ce !important; --belly: #c084fc !important; --accent: #d8b4fe !important; }\n.pup.a-ultron { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #cbd5e1 !important; --accent: #e2e8f0 !important; }\n.pup.a-panther { --fur: #18181b !important; --fur2: #09090b !important; --ear: #27272a !important; --belly: #27272a !important; --accent: #3f3f46 !important; }\n.pup.a-moonknight { --fur: #f8fafc !important; --fur2: #cbd5e1 !important; --ear: #e2e8f0 !important; --belly: #ffffff !important; --accent: #f1f5f9 !important; }\n.pup.a-galactus { --fur: #581c87 !important; --fur2: #3b0764 !important; --ear: #7e22ce !important; --belly: #a855f7 !important; --accent: #e879f9 !important; }\n.pup.a-humantorch { --fur: #f97316 !important; --fur2: #dc2626 !important; --ear: #ea580c !important; --belly: #fef08a !important; --accent: #fde047 !important; }\n.pup.a-thing { --fur: #ea580c !important; --fur2: #9a3412 !important; --ear: #c2410c !important; --belly: #fb923c !important; --accent: #fdba74 !important; }\n.pup.a-cyborg { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-darkseid { --fur: #475569 !important; --fur2: #334155 !important; --ear: #334155 !important; --belly: #64748b !important; --accent: #ef4444 !important; }\n.pup.a-doomsday { --fur: #64748b !important; --fur2: #475569 !important; --ear: #475569 !important; --belly: #94a3b8 !important; --accent: #fef3c7 !important; }\n.pup.a-joker { --fur: #f8fafc !important; --fur2: #e2e8f0 !important; --ear: #f1f5f9 !important; --belly: #ffffff !important; --accent: #22c55e !important; }\n.pup.a-surtur { --fur: #b91c1c !important; --fur2: #450a0a !important; --ear: #dc2626 !important; --belly: #f97316 !important; --accent: #fef08a !important; }\n.pup.a-venom { --fur: #09090b !important; --fur2: #000000 !important; --ear: #18181b !important; --belly: #18181b !important; --accent: #ffffff !important; }\n.pup.a-carnage { --fur: #b91c1c !important; --fur2: #18181b !important; --ear: #991b1b !important; --belly: #dc2626 !important; --accent: #09090b !important; }\n.pup.a-ulthumungousaur { --fur: #4d7c0f !important; --fur2: #365314 !important; --ear: #475569 !important; --belly: #84cc16 !important; --accent: #64748b !important; }\n.pup.a-ultswampfire { --fur: #3f2e21 !important; --fur2: #261a12 !important; --ear: #38bdf8 !important; --belly: #5c4033 !important; --accent: #38bdf8 !important; }\n.pup.a-ultechoecho { --fur: #1d4ed8 !important; --fur2: #1e3a8a !important; --ear: #2563eb !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-ultbigchill { --fur: #991b1b !important; --fur2: #18181b !important; --ear: #dc2626 !important; --belly: #ef4444 !important; --accent: #fb923c !important; }\n.pup.a-ultspidermonkey { --fur: #312e81 !important; --fur2: #1e1b4b !important; --ear: #4338ca !important; --belly: #4f46e5 !important; --accent: #22c55e !important; }\n.pup.a-ultcannonbolt { --fur: #64748b !important; --fur2: #334155 !important; --ear: #94a3b8 !important; --belly: #e2e8f0 !important; --accent: #38bdf8 !important; }\n.pup.a-ultwaybig { --fur: #dc2626 !important; --fur2: #1d4ed8 !important; --ear: #f8fafc !important; --belly: #f8fafc !important; --accent: #38bdf8 !important; }\n.pup.a-ultwildmutt { --fur: #991b1b !important; --fur2: #450a0a !important; --ear: #7f1d1d !important; --belly: #b91c1c !important; --accent: #fef3c7 !important; }\n.pup.a-optimus { --fur: #dc2626 !important; --fur2: #1d4ed8 !important; --ear: #1d4ed8 !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-bumblebee { --fur: #facc15 !important; --fur2: #18181b !important; --ear: #eab308 !important; --belly: #27272a !important; --accent: #38bdf8 !important; }\n.pup.a-arcee { --fur: #2563eb !important; --fur2: #1e3a8a !important; --ear: #ec4899 !important; --belly: #cbd5e1 !important; --accent: #f472b6 !important; }\n.pup.a-bulkhead { --fur: #4d7c0f !important; --fur2: #365314 !important; --ear: #3f6212 !important; --belly: #334155 !important; --accent: #a3e635 !important; }\n.pup.a-megatron { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #334155 !important; --accent: #a855f7 !important; }\n.pup.a-starscream { --fur: #cbd5e1 !important; --fur2: #64748b !important; --ear: #dc2626 !important; --belly: #475569 !important; --accent: #ef4444 !important; }\n.pup.a-soundwave { --fur: #1e1b4b !important; --fur2: #0f172a !important; --ear: #312e81 !important; --belly: #1e293b !important; --accent: #a855f7 !important; }\n\n/* Species & Breed-Specific Anatomy Visibility */\n.pup .sp-el, .pup .an-el { display: none; }\n.pup.sp-dog .sp-dog-el { display: inline; }\n.pup.sp-cat .sp-cat-el { display: inline; }\n.pup.sp-monkey .sp-monkey-el { display: inline; }\n.pup.sp-elephant .sp-elephant-el { display: inline; }\n.pup.sp-tortoise .sp-tortoise-el { display: inline; }\n.pup.sp-tortoise.hero-active .tort-shell-only { display: none !important; }\n.pup .tort-cherry-dot { display: none; }\n.pup.sp-tortoise.br-cherry .tort-cherry-dot { display: inline; }\n.pup.sp-tortoise .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.22); }\n.pup.sp-tortoise.walk .whole { animation: pupBob .28s ease-in-out infinite alternate; }\n\n/* Short-legged breeds lower torso/head/tail cleanly without breaking poses! */\n.pup.br-corgi .low-shift, .pup.br-munchkin .low-shift, .pup.br-dachshund .low-shift { transform: translateY(7px); }\n.pup.br-corgi .legBF, .pup.br-munchkin .legBF, .pup.br-dachshund .legBF { transform-origin: 34px 64px; }\n.pup.br-corgi .legBN, .pup.br-munchkin .legBN, .pup.br-dachshund .legBN { transform-origin: 38px 64px; }\n.pup.br-corgi .legFF, .pup.br-munchkin .legFF, .pup.br-dachshund .legFF { transform-origin: 72px 64px; }\n.pup.br-corgi .legFN, .pup.br-munchkin .legFN, .pup.br-dachshund .legFN { transform-origin: 76px 64px; }\n.pup.br-corgi.run .legBF, .pup.br-corgi.run .legFN, .pup.br-corgi.run .legBN, .pup.br-corgi.run .legFF,\n.pup.br-munchkin.run .legBF, .pup.br-munchkin.run .legFN, .pup.br-munchkin.run .legBN, .pup.br-munchkin.run .legFF,\n.pup.br-dachshund.run .legBF, .pup.br-dachshund.run .legFN, .pup.br-dachshund.run .legBN, .pup.br-dachshund.run .legFF { animation-duration: .22s; }\n\n/* --- DOG ANATOMY MAPPING --- */\n.pup.sp-dog.br-corgi .an-leg-short, .pup.sp-dog.br-dachshund .an-leg-short { display: inline; }\n.pup.sp-dog.br-poodle .an-leg-poodle { display: inline; }\n.pup.sp-dog.br-pug .an-leg-pug, .pup.sp-dog.br-frenchie .an-leg-pug { display: inline; }\n.pup.sp-dog.br-samoyed .an-leg-plush, .pup.sp-dog.br-malamute .an-leg-plush { display: inline; }\n.pup.sp-dog.br-chihuahua .an-leg-slim { display: inline; }\n.pup.sp-dog.br-shiba .an-leg-std, .pup.sp-dog.br-golden .an-leg-std, .pup.sp-dog.br-husky .an-leg-std, .pup.sp-dog.br-dalmatian .an-leg-std,\n.pup.sp-dog.br-collie .an-leg-std, .pup.sp-dog.br-beagle .an-leg-std, .pup.sp-dog.br-gsd .an-leg-std, .pup.sp-dog.br-jackrussell .an-leg-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dtail-nub, .pup.sp-dog.br-frenchie .an-dtail-nub { display: inline; }\n.pup.sp-dog.br-shiba .an-dtail-curl, .pup.sp-dog.br-pug .an-dtail-curl { display: inline; }\n.pup.sp-dog.br-golden .an-dtail-plume, .pup.sp-dog.br-collie .an-dtail-plume { display: inline; }\n.pup.sp-dog.br-husky .an-dtail-bushy, .pup.sp-dog.br-samoyed .an-dtail-bushy, .pup.sp-dog.br-gsd .an-dtail-bushy, .pup.sp-dog.br-malamute .an-dtail-bushy { display: inline; }\n.pup.sp-dog.br-poodle .an-dtail-pom { display: inline; }\n.pup.sp-dog.br-dachshund .an-dtail-slim, .pup.sp-dog.br-dalmatian .an-dtail-slim, .pup.sp-dog.br-beagle .an-dtail-slim, .pup.sp-dog.br-chihuahua .an-dtail-slim, .pup.sp-dog.br-jackrussell .an-dtail-slim { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dbody-corgi { display: inline; }\n.pup.sp-dog.br-golden .an-dbody-golden, .pup.sp-dog.br-collie .an-dbody-golden, .pup.sp-dog.br-malamute .an-dbody-golden { display: inline; }\n.pup.sp-dog.br-poodle .an-dbody-poodle, .pup.sp-dog.br-samoyed .an-dbody-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dbody-sausage { display: inline; }\n.pup.sp-dog.br-pug .an-dbody-pug, .pup.sp-dog.br-frenchie .an-dbody-pug { display: inline; }\n.pup.sp-dog.br-shiba .an-dbody-std, .pup.sp-dog.br-husky .an-dbody-std, .pup.sp-dog.br-dalmatian .an-dbody-std,\n.pup.sp-dog.br-beagle .an-dbody-std, .pup.sp-dog.br-gsd .an-dbody-std, .pup.sp-dog.br-chihuahua .an-dbody-std, .pup.sp-dog.br-jackrussell .an-dbody-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dhead-corgi, .pup.sp-dog.br-chihuahua .an-dhead-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dhead-shiba, .pup.sp-dog.br-samoyed .an-dhead-shiba { display: inline; }\n.pup.sp-dog.br-husky .an-dhead-husky, .pup.sp-dog.br-collie .an-dhead-husky, .pup.sp-dog.br-malamute .an-dhead-husky { display: inline; }\n.pup.sp-dog.br-poodle .an-dhead-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dhead-dachshund { display: inline; }\n.pup.sp-dog.br-pug .an-dhead-pug, .pup.sp-dog.br-frenchie .an-dhead-pug { display: inline; }\n.pup.sp-dog.br-golden .an-dhead-std, .pup.sp-dog.br-dalmatian .an-dhead-std, .pup.sp-dog.br-beagle .an-dhead-std, .pup.sp-dog.br-gsd .an-dhead-std, .pup.sp-dog.br-jackrussell .an-dhead-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dear-corgi, .pup.sp-dog.br-frenchie .an-dear-corgi, .pup.sp-dog.br-chihuahua .an-dear-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dear-shiba, .pup.sp-dog.br-samoyed .an-dear-shiba, .pup.sp-dog.br-malamute .an-dear-shiba { display: inline; }\n.pup.sp-dog.br-golden .an-dear-flop, .pup.sp-dog.br-dalmatian .an-dear-flop, .pup.sp-dog.br-collie .an-dear-flop, .pup.sp-dog.br-jackrussell .an-dear-flop { display: inline; }\n.pup.sp-dog.br-husky .an-dear-wolf, .pup.sp-dog.br-gsd .an-dear-wolf { display: inline; }\n.pup.sp-dog.br-poodle .an-dear-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dear-longflop, .pup.sp-dog.br-beagle .an-dear-longflop { display: inline; }\n.pup.sp-dog.br-pug .an-dear-button { display: inline; }\n\n/* --- CAT ANATOMY MAPPING --- */\n.pup.sp-cat.br-munchkin .an-leg-short { display: inline; }\n.pup.sp-cat.br-bsh .an-leg-plush, .pup.sp-cat.br-scottish .an-leg-plush, .pup.sp-cat.br-mainecoon .an-leg-plush, .pup.sp-cat.br-persian .an-leg-plush, .pup.sp-cat.br-ragdoll .an-leg-plush { display: inline; }\n.pup.sp-cat.br-siamese .an-leg-siamese { display: inline; }\n.pup.sp-cat.br-sphynx .an-leg-slim, .pup.sp-cat.br-russianblue .an-leg-slim { display: inline; }\n.pup.sp-cat.br-tabby .an-leg-std, .pup.sp-cat.br-calico .an-leg-std, .pup.sp-cat.br-blackscarf .an-leg-std, .pup.sp-cat.br-tuxedo .an-leg-std, .pup.sp-cat.br-bengal .an-leg-std, .pup.sp-cat.br-snowshoe .an-leg-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-ctail-thick, .pup.sp-cat.br-scottish .an-ctail-thick { display: inline; }\n.pup.sp-cat.br-munchkin .an-ctail-perky { display: inline; }\n.pup.sp-cat.br-siamese .an-ctail-slim, .pup.sp-cat.br-sphynx .an-ctail-slim, .pup.sp-cat.br-russianblue .an-ctail-slim { display: inline; }\n.pup.sp-cat.br-mainecoon .an-ctail-plume, .pup.sp-cat.br-persian .an-ctail-plume, .pup.sp-cat.br-ragdoll .an-ctail-plume { display: inline; }\n.pup.sp-cat.br-tabby .an-ctail-std, .pup.sp-cat.br-calico .an-ctail-std, .pup.sp-cat.br-blackscarf .an-ctail-std, .pup.sp-cat.br-tuxedo .an-ctail-std, .pup.sp-cat.br-bengal .an-ctail-std, .pup.sp-cat.br-snowshoe .an-ctail-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cbody-plush, .pup.sp-cat.br-scottish .an-cbody-plush { display: inline; }\n.pup.sp-cat.br-munchkin .an-cbody-munchkin { display: inline; }\n.pup.sp-cat.br-siamese .an-cbody-sleek, .pup.sp-cat.br-russianblue .an-cbody-sleek, .pup.sp-cat.br-bengal .an-cbody-sleek { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cbody-mane, .pup.sp-cat.br-ragdoll .an-cbody-mane { display: inline; }\n.pup.sp-cat.br-persian .an-cbody-fluffy { display: inline; }\n.pup.sp-cat.br-sphynx .an-cbody-sphynx { display: inline; }\n.pup.sp-cat.br-tabby .an-cbody-std, .pup.sp-cat.br-calico .an-cbody-std, .pup.sp-cat.br-blackscarf .an-cbody-std, .pup.sp-cat.br-tuxedo .an-cbody-std, .pup.sp-cat.br-snowshoe .an-cbody-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-chead-bsh, .pup.sp-cat.br-scottish .an-chead-bsh { display: inline; }\n.pup.sp-cat.br-siamese .an-chead-siamese, .pup.sp-cat.br-ragdoll .an-chead-siamese, .pup.sp-cat.br-snowshoe .an-chead-siamese { display: inline; }\n.pup.sp-cat.br-mainecoon .an-chead-mainecoon { display: inline; }\n.pup.sp-cat.br-persian .an-chead-persian { display: inline; }\n.pup.sp-cat.br-sphynx .an-chead-sphynx { display: inline; }\n.pup.sp-cat.br-munchkin .an-chead-std, .pup.sp-cat.br-tabby .an-chead-std, .pup.sp-cat.br-calico .an-chead-std, .pup.sp-cat.br-blackscarf .an-chead-std, .pup.sp-cat.br-tuxedo .an-chead-std, .pup.sp-cat.br-bengal .an-chead-std, .pup.sp-cat.br-russianblue .an-chead-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cear-small, .pup.sp-cat.br-persian .an-cear-small { display: inline; }\n.pup.sp-cat.br-scottish .an-cear-fold { display: inline; }\n.pup.sp-cat.br-siamese .an-cear-tall, .pup.sp-cat.br-russianblue .an-cear-tall { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cear-lynx, .pup.sp-cat.br-ragdoll .an-cear-lynx { display: inline; }\n.pup.sp-cat.br-sphynx .an-cear-bat { display: inline; }\n.pup.sp-cat.br-munchkin .an-cear-std, .pup.sp-cat.br-tabby .an-cear-std, .pup.sp-cat.br-calico .an-cear-std, .pup.sp-cat.br-blackscarf .an-cear-std, .pup.sp-cat.br-tuxedo .an-cear-std, .pup.sp-cat.br-bengal .an-cear-std, .pup.sp-cat.br-snowshoe .an-cear-std { display: inline; }\n\n/* Coat pattern details & iris eyes */\n.pup .spots, .pup .tabby-stripes, .pup .calico-patches, .pup .cat-redscarf, .pup .dog-saddle, .pup .bengal-rosettes, .pup .tuxedo-bib, .pup .mal-coat, .pup .jr-patches { display: none; }\n.pup.sp-dog.br-dalmatian .spots { display: inline; }\n.pup.sp-cat.br-tabby .tabby-stripes, .pup.sp-cat.br-mainecoon .tabby-stripes { display: inline; }\n.pup.sp-cat.br-calico .calico-patches { display: inline; }\n.pup.sp-cat.br-blackscarf .cat-redscarf { display: inline; }\n.pup.sp-cat.br-bengal .bengal-rosettes { display: inline; }\n.pup.sp-cat.br-tuxedo .tuxedo-bib { display: inline; }\n.pup.sp-dog.br-beagle .dog-saddle, .pup.sp-dog.br-gsd .dog-saddle { display: inline; }\n.pup.sp-dog.br-malamute .mal-coat { display: inline; }\n.pup.sp-dog.br-jackrussell .jr-patches { display: inline; }\n.pup.hero-active .spots, .pup.hero-active .tabby-stripes, .pup.hero-active .calico-patches,\n.pup.hero-active .cat-redscarf, .pup.hero-active .dog-saddle, .pup.hero-active .bengal-rosettes, .pup.hero-active .tuxedo-bib, .pup.hero-active .mal-coat, .pup.hero-active .jr-patches { display: none !important; }\n.pup .eyeIris { display: none; }\n.pup.br-bsh .eyeIris, .pup.br-scottish .eyeIris, .pup.br-siamese .eyeIris, .pup.br-mainecoon .eyeIris,\n.pup.br-persian .eyeIris, .pup.br-sphynx .eyeIris, .pup.br-tabby .eyeIris, .pup.br-calico .eyeIris,\n.pup.br-munchkin .eyeIris, .pup.br-husky .eyeIris, .pup.br-malamute .eyeIris,\n.pup.br-blackscarf .eyeIris, .pup.br-tuxedo .eyeIris, .pup.br-ragdoll .eyeIris, .pup.br-bengal .eyeIris,\n.pup.br-russianblue .eyeIris, .pup.br-snowshoe .eyeIris { display: inline; }\n.pup.nap .eyeIris, .pup.pet .eyeIris, .pup.belly .eyeIris { display: none !important; }\n.pup.a-ironman .eyeIris, .pup.a-spidey .eyeIris, .pup.a-antman .eyeIris, .pup.a-moonknight .eyeIris,\n.pup.a-wolverine .eyeIris, .pup.a-panther .eyeIris, .pup.a-doom .eyeIris, .pup.a-ultron .eyeIris, .pup.a-galactus .eyeIris,\n.pup.a-batman .eyeIris, .pup.a-flash .eyeIris, .pup.a-cyborg .eyeIris, .pup.a-darkseid .eyeIris, .pup.a-doomsday .eyeIris, .pup.a-surtur .eyeIris,\n.pup.a-venom .eyeIris, .pup.a-carnage .eyeIris, .pup.a-ulthumungousaur .eyeIris,\n.pup.a-ultswampfire .eyeIris, .pup.a-ultechoecho .eyeIris, .pup.a-ultbigchill .eyeIris,\n.pup.a-ultspidermonkey .eyeIris, .pup.a-ultcannonbolt .eyeIris, .pup.a-ultwaybig .eyeIris, .pup.a-ultwildmutt .eyeIris,\n.pup.a-optimus .eyeIris, .pup.a-bumblebee .eyeIris, .pup.a-arcee .eyeIris, .pup.a-bulkhead .eyeIris,\n.pup.a-megatron .eyeIris, .pup.a-starscream .eyeIris, .pup.a-soundwave .eyeIris { display: none !important; }\n.pup.br-pug .eyeOpen, .pup.br-chihuahua .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.26); }\n.pup.br-bsh .eyeOpen, .pup.br-scottish .eyeOpen, .pup.br-persian .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.18); }\n\n.pup svg { width: 100%; height: 100%; overflow: visible; display: block; transition: filter 0.2s; }\n.pup .ol { stroke: #1f1f1f; stroke-width: 3.2; stroke-linejoin: round; stroke-linecap: round; }\n.pup .leg, .pup .tail, .pup .head, .pup .body, .pup .ear, .pup .whole, .pup .spinner, .pup .breathe, .pup .trunk { transform-box: view-box; }\n.pup .legBF { transform-origin: 34px 58px; }\n.pup .legBN { transform-origin: 38px 58px; }\n.pup .legFF { transform-origin: 72px 58px; }\n.pup .legFN { transform-origin: 76px 58px; }\n.pup .tail { transform-origin: 22px 42px; }\n.pup .head { transform-origin: 84px 40px; }\n.pup .earB { transform-origin: 90px 18px; }\n.pup .earF { transform-origin: 100px 16px; }\n.pup .trunk { transform-origin: 112px 38px; }\n.pup .whole { transform-origin: 60px 76px; }\n.pup .spinner { transform-origin: 60px 50px; }\n.pup .body { transform-origin: 56px 46px; }\n\n/* Accessories, Heroes, Villains & Mouth items */\n.pup .acc { display: none; }\n.pup.a-santa .acc-santa, .pup.a-party .acc-party, .pup.a-collar .acc-collar, .pup.a-bandana .acc-bandana,\n.pup.a-batik .acc-batik, .pup.a-postman .acc-postman, .pup.a-raincoat .acc-raincoat,\n.pup.a-glasses .acc-glasses, .pup.a-sunglasses .acc-sunglasses, .pup.a-goldcollar .acc-goldcollar,\n.pup.a-ironman .acc-ironman, .pup.a-hulk .acc-hulk, .pup.a-thor .acc-thor,\n.pup.a-cap .acc-cap, .pup.a-spidey .acc-spidey,\n.pup.a-antman .acc-antman, .pup.a-moonknight .acc-moonknight, .pup.a-wolverine .acc-wolverine,\n.pup.a-strange .acc-strange, .pup.a-panther .acc-panther,\n.pup.a-greenlantern .acc-greenlantern, .pup.a-shangchi .acc-shangchi,\n.pup.a-scarletwitch .acc-scarletwitch, .pup.a-mrfantastic .acc-mrfantastic, .pup.a-invisiblewoman .acc-invisiblewoman, .pup.a-humantorch .acc-humantorch, .pup.a-thing .acc-thing,\n.pup.a-doom .acc-doom, .pup.a-ultron .acc-ultron, .pup.a-thanos .acc-thanos, .pup.a-galactus .acc-galactus, .pup.a-loki .acc-loki,\n.pup.a-hawkeye .acc-hawkeye, .pup.a-blackwidow .acc-blackwidow,\n.pup.a-batman .acc-batman, .pup.a-flash .acc-flash, .pup.a-wonderwoman .acc-wonderwoman, .pup.a-cyborg .acc-cyborg, .pup.a-superman .acc-superman, .pup.a-aquaman .acc-aquaman,\n.pup.a-joker .acc-joker, .pup.a-darkseid .acc-darkseid, .pup.a-doomsday .acc-doomsday,\n.pup.a-falcon .acc-falcon, .pup.a-surtur .acc-surtur,\n.pup.a-venom .acc-venom, .pup.a-carnage .acc-carnage,\n.pup.a-ulthumungousaur .acc-ulthumungousaur, .pup.a-ultswampfire .acc-ultswampfire,\n.pup.a-ultechoecho .acc-ultechoecho, .pup.a-ultbigchill .acc-ultbigchill,\n.pup.a-ultspidermonkey .acc-ultspidermonkey, .pup.a-ultcannonbolt .acc-ultcannonbolt,\n.pup.a-ultwaybig .acc-ultwaybig, .pup.a-ultwildmutt .acc-ultwildmutt,\n.pup.a-optimus .acc-optimus, .pup.a-bumblebee .acc-bumblebee, .pup.a-arcee .acc-arcee, .pup.a-bulkhead .acc-bulkhead,\n.pup.a-megatron .acc-megatron, .pup.a-starscream .acc-starscream, .pup.a-soundwave .acc-soundwave,\n.pup.m-ball .m-ball, .pup.m-bone .m-bone, .pup.m-trophy .m-trophy, .pup.m-lantern .m-lantern,\n.pup.m-ketupat .m-ketupat, .pup.m-lamp .m-lamp, .pup.m-flag .m-flag,\n.pup.m-cup .m-cup, .pup.m-kopi .m-kopi { display: inline; }\n\n/* Full-mask characters replace base eyes cleanly */\n.pup.a-ironman .eyeOpen, .pup.a-ironman .eyeShut,\n.pup.a-spidey .eyeOpen, .pup.a-spidey .eyeShut,\n.pup.a-antman .eyeOpen, .pup.a-antman .eyeShut,\n.pup.a-moonknight .eyeOpen, .pup.a-moonknight .eyeShut,\n.pup.a-wolverine .eyeOpen, .pup.a-wolverine .eyeShut,\n.pup.a-panther .eyeOpen, .pup.a-panther .eyeShut,\n.pup.a-doom .eyeOpen, .pup.a-doom .eyeShut,\n.pup.a-ultron .eyeOpen, .pup.a-ultron .eyeShut,\n.pup.a-galactus .eyeOpen, .pup.a-galactus .eyeShut,\n.pup.a-batman .eyeOpen, .pup.a-batman .eyeShut,\n.pup.a-flash .eyeOpen, .pup.a-flash .eyeShut,\n.pup.a-cyborg .eyeOpen, .pup.a-cyborg .eyeShut,\n.pup.a-darkseid .eyeOpen, .pup.a-darkseid .eyeShut,\n.pup.a-doomsday .eyeOpen, .pup.a-doomsday .eyeShut,\n.pup.a-surtur .eyeOpen, .pup.a-surtur .eyeShut,\n.pup.a-venom .eyeOpen, .pup.a-venom .eyeShut, .pup.a-carnage .eyeOpen, .pup.a-carnage .eyeShut,\n.pup.a-ulthumungousaur .eyeOpen, .pup.a-ulthumungousaur .eyeShut, .pup.a-ultswampfire .eyeOpen, .pup.a-ultswampfire .eyeShut,\n.pup.a-ultechoecho .eyeOpen, .pup.a-ultechoecho .eyeShut, .pup.a-ultbigchill .eyeOpen, .pup.a-ultbigchill .eyeShut,\n.pup.a-ultspidermonkey .eyeOpen, .pup.a-ultspidermonkey .eyeShut, .pup.a-ultcannonbolt .eyeOpen, .pup.a-ultcannonbolt .eyeShut,\n.pup.a-ultwaybig .eyeOpen, .pup.a-ultwaybig .eyeShut, .pup.a-ultwildmutt .eyeOpen, .pup.a-ultwildmutt .eyeShut,\n.pup.a-optimus .eyeOpen, .pup.a-optimus .eyeShut, .pup.a-bumblebee .eyeOpen, .pup.a-bumblebee .eyeShut,\n.pup.a-arcee .eyeOpen, .pup.a-arcee .eyeShut, .pup.a-bulkhead .eyeOpen, .pup.a-bulkhead .eyeShut,\n.pup.a-megatron .eyeOpen, .pup.a-megatron .eyeShut, .pup.a-starscream .eyeOpen, .pup.a-starscream .eyeShut,\n.pup.a-soundwave .eyeOpen, .pup.a-soundwave .eyeShut { display: none !important; }\n\n/* Flying flames, levitation & hero/villain special states */\n.pup .repulsor-flame { display: none; transform-box: view-box; transform-origin: 50% 0%; }\n.pup.flying .repulsor-flame { display: inline; animation: pupFlame .11s linear infinite alternate; }\n.pup .arc-glow { animation: pupPulse 1.2s ease-in-out infinite alternate; }\n.pup.flying .whole { animation: pupHover 1.05s ease-in-out infinite alternate; }\n.pup.flying .leg { transform: rotate(22deg); }\n.pup.flying .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n\n/* Hulk muscular swelling & dive */\n.pup.a-hulk .body { transform: scale(1.16, 1.24); }\n.pup.a-hulk .leg { transform: scaleX(1.22); }\n.pup.a-hulk.gamma-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #4ade80); }\n.pup.shield-out .cap-shield-mounted { display: none !important; }\n.pup.rings-out .shang-rings-mounted { display: none !important; }\n.pup.a-shangchi.air-dive .whole { transform: rotate(22deg) scale(1.06, 0.94); filter: drop-shadow(0 0 18px #f59e0b); }\n.pup.a-shangchi.smashing .whole { transform: scale(1.24, 0.76) translateY(10px); filter: drop-shadow(0 0 24px #fbbf24); }\n.pup.a-thing .body { transform: scale(1.16, 1.22); }\n.pup.a-thing .leg { transform: scaleX(1.2); }\n.pup.a-thing.clobber-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #f97316); }\n.pup.a-thing.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #fb923c); }\n.pup.a-thing.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #f97316); }\n.pup.a-mrfantastic.elastic-stretch .body { transform: scaleX(1.36) scaleY(0.84); }\n.pup.a-mrfantastic.elastic-stretch .head { transform: translateX(14px) rotate(-10deg); }\n.pup.a-invisiblewoman.invis-phase svg { opacity: 0.24; filter: drop-shadow(0 0 16px #38bdf8) drop-shadow(0 0 6px #e0f2fe); transition: opacity 0.3s; }\n.pup.a-humantorch svg { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.75)); }\n.pup.land-squash .whole { transform: scale(1.22, 0.78) translateY(7px); transition: transform 0.08s ease-out; }\n\n/* Capes & power glows */\n.pup .hero-cape { transform-box: view-box; transform-origin: 76px 36px; animation: pupCape .55s ease-in-out infinite alternate; }\n.pup.power-glow svg { filter: drop-shadow(0 0 14px var(--glow, #38bdf8)); }\n.pup.a-thor.power-glow { --glow: #38bdf8; }\n.pup.a-ironman.power-glow { --glow: #38bdf8; }\n.pup.a-panther.power-glow { --glow: #a855f7; }\n.pup.a-strange.power-glow { --glow: #f97316; }\n.pup.a-moonknight.power-glow { --glow: #f8fafc; }\n.pup.a-wolverine.power-glow { --glow: #facc15; }\n.pup.a-antman.power-glow { --glow: #ef4444; }\n.pup.a-doom.power-glow { --glow: #22c55e; }\n.pup.a-ultron.power-glow { --glow: #ef4444; }\n.pup.a-thanos.power-glow { --glow: #eab308; }\n.pup.a-galactus.power-glow { --glow: #c026d3; }\n.pup.a-loki.power-glow { --glow: #22c55e; }\n.pup.a-greenlantern.power-glow { --glow: #22c55e; }\n.pup.a-shangchi.power-glow { --glow: #f59e0b; }\n.pup.a-scarletwitch.power-glow { --glow: #ef4444; }\n.pup.a-mrfantastic.power-glow { --glow: #3b82f6; }\n.pup.a-invisiblewoman.power-glow { --glow: #38bdf8; }\n.pup.a-humantorch.power-glow { --glow: #f97316; }\n.pup.a-thing.power-glow { --glow: #ea580c; }\n.pup.a-hawkeye.power-glow { --glow: #a855f7; }\n.pup.a-blackwidow.power-glow { --glow: #38bdf8; }\n.pup.a-batman.power-glow { --glow: #facc15; }\n.pup.a-flash.power-glow { --glow: #facc15; }\n.pup.a-wonderwoman.power-glow { --glow: #fbbf24; }\n.pup.a-cyborg.power-glow { --glow: #38bdf8; }\n.pup.a-superman.power-glow { --glow: #ef4444; }\n.pup.a-aquaman.power-glow { --glow: #06b6d4; }\n.pup.a-joker.power-glow { --glow: #a855f7; }\n.pup.a-darkseid.power-glow { --glow: #ef4444; }\n.pup.a-doomsday.power-glow { --glow: #ef4444; }\n.pup.a-doomsday .body, .pup.a-darkseid .body { transform: scale(1.16, 1.22); }\n.pup.a-doomsday .leg, .pup.a-darkseid .leg { transform: scaleX(1.2); }\n.pup.a-doomsday.gamma-charge .spinner { animation: pupGammaShake .08s linear infinite alternate; filter: drop-shadow(0 0 22px #ef4444); }\n.pup.a-doomsday.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 20px #ef4444); }\n.pup.a-doomsday.smashing .whole { transform: scale(1.3, 0.72) translateY(11px); filter: drop-shadow(0 0 24px #f97316); }\n.pup.widow-shock svg { filter: drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 8px #e0f2fe); }\n.pup.supes-heat svg { filter: drop-shadow(0 0 18px #ef4444); }\n\n.pup.panther-charged .panther-vein { stroke: #c084fc !important; stroke-width: 2.6 !important; filter: drop-shadow(0 0 6px #a855f7); }\n.pup.chubby .body { transform: scale(1.1, 1.14); }\n.pup.a-hulk.chubby .body { transform: scale(1.2, 1.26); }\n\n/* Moving */\n.pup.run .legBF, .pup.run .legFN { animation: pupLegA .32s linear infinite; }\n.pup.run .legBN, .pup.run .legFF { animation: pupLegB .32s linear infinite; }\n.pup.run .whole { animation: pupBob .16s ease-in-out infinite alternate; }\n.pup.run .tail { animation: pupWag .32s ease-in-out infinite alternate; }\n.pup.run .earB { animation: pupEar .32s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .earF, .pup.sp-elephant.walk .earF { animation: pupEleFlap .42s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .trunk, .pup.sp-elephant.walk .trunk { animation: pupTrunk .55s ease-in-out infinite alternate; }\n.pup.zoom .legBF, .pup.zoom .legFN { animation-duration: .2s !important; }\n.pup.zoom .legBN, .pup.zoom .legFF { animation-duration: .2s !important; }\n.pup.walk .legBF, .pup.walk .legFN { animation: pupLegA .6s linear infinite; }\n.pup.walk .legBN, .pup.walk .legFF { animation: pupLegB .6s linear infinite; }\n.pup.walk .tail { animation: pupWag .4s ease-in-out infinite alternate; }\n.pup.a-hulk.run .legBF, .pup.a-hulk.run .legFN, .pup.a-hulk.run .legBN, .pup.a-hulk.run .legFF { animation-duration: .42s; }\n\n/* Poses */\n.pup.sit .whole { transform-origin: 34px 74px; transform: translateY(11px) rotate(-18deg); }\n.pup.sit .legBF, .pup.sit .legBN { transform: rotate(-85deg) scaleY(.5); }\n.pup.sit .legFF, .pup.sit .legFN { transform: rotate(18deg) scaleY(1.27); }\n.pup.sit .tail { animation: pupWag .22s ease-in-out infinite alternate; }\n.pup.sit .head { animation: pupTilt 2.4s ease-in-out infinite; }\n.pup.sit.paw .legFN { transform: rotate(-125deg) scaleY(1.1); animation: pupPaw .5s ease-in-out infinite alternate; }\n.pup.sniff .head, .pup.eat .head { animation: pupSniff .5s ease-in-out infinite alternate; }\n.pup.eat .head { animation-duration: .18s; }\n.pup.sniff .tail, .pup.eat .tail { animation: pupWag .5s ease-in-out infinite alternate; }\n.pup.nap .whole { transform: translateY(10px); }\n.pup.nap .leg { transform: rotate(-80deg) scaleY(.55); }\n.pup.nap .legFF, .pup.nap .legFN { transform: rotate(-95deg) scaleY(.6); }\n.pup.nap .head { transform: rotate(14deg) translate(-2px, 6px); }\n.pup .eyeShut { display: none; }\n.pup.nap .eyeOpen, .pup.pet .eyeOpen { display: none; }\n.pup.nap .eyeShut, .pup.pet .eyeShut { display: inline; }\n.pup.nap .breathe { animation: pupBreathe 1.8s ease-in-out infinite; transform-origin: 55px 56px; }\n.pup.bow .whole, .pup.dig .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.bow .legFF, .pup.bow .legFN { transform: rotate(-11deg) scaleY(.62); }\n.pup.bow .tail, .pup.dig .tail { animation: pupWag .15s ease-in-out infinite alternate; }\n.pup.dig .legFF { animation: pupDig .18s linear infinite; }\n.pup.dig .legFN { animation: pupDig .18s linear infinite reverse; }\n.pup.sad .head { transform: rotate(16deg) translateY(4px); }\n.pup.sad .earB, .pup.sad .earF { transform: rotate(38deg); }\n.pup.sad .tail { transform: rotate(40deg); }\n.pup.tug .whole { transform-origin: 34px 76px; transform: rotate(-9deg); }\n.pup.tug .legFF, .pup.tug .legFN { transform: rotate(-24deg); }\n.pup.tug .head { animation: pupShake .14s linear infinite alternate; }\n.pup.tug .tail { animation: pupWag .12s ease-in-out infinite alternate; }\n.pup.dangle .whole { transform-origin: 60px 30px; animation: pupDangle .35s ease-in-out infinite alternate; }\n.pup.dangle .leg { animation: pupWiggle .18s ease-in-out infinite alternate; }\n.pup.dangle .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n.pup.belly .spinner { transform-origin: 62px 46px; transform: translateY(12px) rotate(180deg); }\n.pup.belly .leg { animation: pupWiggle .25s ease-in-out infinite alternate; }\n.pup.belly .eyeOpen { display: none; }\n.pup.belly .eyeShut { display: inline; }\n.pup.pet .tail { animation: pupWag .12s ease-in-out infinite alternate !important; }\n.pup.pet .head { animation: pupNuzzle .7s ease-in-out infinite alternate !important; }\n.pup.look .head { transform: rotate(-16deg); }\n.pup.look .tail { animation: pupWag .18s ease-in-out infinite alternate; }\n.pup.spin .spinner { animation: pupSpin .7s cubic-bezier(.4, 0, .2, 1) 1; }\n.pup.flipT .spinner { animation: pupSpin .9s cubic-bezier(.4, 0, .2, 1) 1 reverse; }\n.pup.roll .spinner { animation: pupRoll 1s ease-in-out 1; transform-origin: 60px 58px; }\n.pup.stretch .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.stretch .head { animation: pupYawn 1.4s ease-in-out 1; }\n.pup.vibe .head { animation: pupVibe .42s ease-in-out infinite alternate !important; }\n.pup.vibe .tail { animation: pupWag .24s ease-in-out infinite alternate !important; }\n.pup.typing .tail { animation: pupWag .14s ease-in-out infinite alternate !important; }\n.pup.photo *, .pup.photo { animation: none !important; }\n\n/* Bubbles, hearts, notes, zzz */\n.pup .bubble {\n  position: absolute; left: 44px; bottom: 58px; max-width: 240px; padding: 3px 9px; border-radius: 11px; background: #fff;\n  box-shadow: inset 0 0 0 2px #1f1f1f, 0 2px 6px rgba(15, 23, 42, .12);\n  font: 700 12px/17px \"Segoe UI\", system-ui, sans-serif; color: #1f1f1f;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; pointer-events: none; transform-origin: 0 100%;\n}\n.pup.flipped .bubble { left: auto; right: 44px; transform-origin: 100% 100%; }\n.pup .bubble.show { animation: pupBark var(--bt, 1.6s) ease-out 1 forwards; }\n.pup .hearts { position: absolute; left: 54px; top: -10px; pointer-events: none; }\n.pup.flipped .hearts, .pup.flipped .zz { left: auto; right: 54px; }\n.pup .hearts i { position: absolute; font-style: normal; color: #e11d48; font-size: 13px; animation: pupHeart 1s ease-out 1 forwards; }\n.pup .hearts i.note { color: #2563eb; font-weight: 700; }\n.pup .zz { position: absolute; left: 54px; top: -8px; font: 700 13px/1 \"Segoe UI\", system-ui, sans-serif; color: #64748b; opacity: 0; }\n.pup.nap .zz { animation: pupZz 2.4s ease-out infinite; }\n.pup .cloud { position: absolute; left: 40px; top: -30px; font-size: 22px; line-height: 1; opacity: 0; filter: grayscale(1); }\n.pup .cloud::after { content: '\\2602'; position: absolute; left: 4px; top: 14px; font-size: 11px; color: #60a5fa; }\n.pup.sad .cloud { opacity: .85; animation: pupFloat 1.6s ease-in-out infinite alternate; }\n.pupShadow { position: absolute; bottom: 2px; height: 5px; border-radius: 50%; background: rgba(15, 23, 42, .14); }\n\n/* Ball, treats, kennel */\n.pupToy {\n  position: fixed; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; z-index: 2147483642;\n  pointer-events: auto; cursor: grab; touch-action: none;\n  background: radial-gradient(circle at 35% 35%, #fde047, #eab308 70%);\n  box-shadow: inset 0 0 0 2.5px #1f1f1f; will-change: transform;\n}\n.pupToy:active { cursor: grabbing; }\n.pupToy::after { content: ''; position: absolute; inset: 3px 7px; border-left: 2px solid #1f1f1f; border-right: 2px solid #1f1f1f; border-radius: 50%; opacity: .5; }\n.pupToy.carried { display: none; }\n.pupItem { position: fixed; left: 0; top: 0; font-size: 18px; line-height: 1; will-change: transform; pointer-events: none; transition: opacity .4s; }\n.pupItem.fade { opacity: 0; }\n.pupKennel { position: fixed; right: 10px; bottom: 2px; width: 74px; height: 64px; z-index: 2147483640; pointer-events: none; }\n\n/* Effects, Hero & Villain VFX */\n.pupConf { position: absolute; width: 7px; height: 11px; border-radius: 2px; font-style: normal; animation: pupConf 1.8s cubic-bezier(.2, .6, .4, 1) forwards; }\n.pupSpark { position: absolute; width: 5px; height: 5px; border-radius: 50%; font-style: normal; animation: pupSpark 1.2s ease-out forwards; }\n.pupStar { position: absolute; color: #fbbf24; font-size: 10px; font-style: normal; animation: pupTwinkle 2.2s ease-in-out infinite; opacity: .7; }\n.pupFly { position: absolute; font-size: 18px; line-height: 1; will-change: transform; }\n.pupFly.bf { animation: pupFlap .25s ease-in-out infinite alternate; }\n.pupCat { font-size: 24px; }\n.pupGecko {\n  position: fixed; z-index: 2147483642; border: 0; background: none; padding: 2px;\n  font-size: 20px; line-height: 1; cursor: pointer; transform: rotate(-90deg);\n  animation: pupGecko 3s ease-in-out infinite; transition: top .7s ease-in, opacity .7s; pointer-events: auto;\n}\n.pupGecko.away { top: -40px !important; opacity: 0; }\n.pupLaser {\n  position: fixed; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;\n  background: #ef4444; box-shadow: 0 0 8px 3px rgba(239, 68, 68, .6);\n  z-index: 2147483643; pointer-events: none; display: none;\n}\n\n.heroRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.2);\n  animation: heroRing .65s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroArmorPiece {\n  position: absolute; pointer-events: none; border-radius: 6px; border: 2px solid #1f1f1f;\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .85);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .15s;\n}\n.heroBeam {\n  position: absolute; height: 14px; border-radius: 99px; pointer-events: none;\n  background: linear-gradient(90deg, #e0f2fe, #38bdf8 40%, #facc15 100%);\n  box-shadow: 0 0 18px 6px rgba(56, 189, 248, .85);\n  transform-origin: 0 50%;\n  animation: heroBeam .52s ease-out forwards;\n}\n.heroDebris {\n  position: absolute; border-radius: 3px; border: 1.5px solid #1f1f1f; pointer-events: none;\n  animation: pupConf .95s cubic-bezier(.15, .7, .35, 1) forwards;\n}\n.heroTrail {\n  position: absolute; width: 7px; height: 7px; border-radius: 50%; pointer-events: none;\n  animation: heroTrail .42s ease-out forwards;\n}\n.heroBoltSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 14px #38bdf8);\n  animation: heroBolt .55s ease-out forwards;\n}\n.heroBifrost {\n  position: absolute; top: 0; bottom: 0; width: 130px; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(90deg, rgba(239,68,68,.55), rgba(249,115,22,.6), rgba(250,204,21,.65), rgba(34,197,94,.6), rgba(56,189,248,.75), rgba(168,85,247,.6));\n  box-shadow: 0 0 40px 16px rgba(56, 189, 248, .65);\n  animation: heroBifrost .85s ease-out forwards;\n}\n.heroPortal {\n  position: absolute; width: 104px; height: 104px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px dashed #f97316;\n  box-shadow: inset 0 0 24px #fbbf24, 0 0 28px 8px rgba(249, 115, 22, .85);\n  background: radial-gradient(circle, rgba(251, 191, 36, .32), rgba(15, 23, 42, .65) 68%, transparent 74%);\n  animation: heroPortalSpin 1.35s linear forwards;\n}\n.heroMoon {\n  position: absolute; width: 130px; height: 130px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 35% 35%, #ffffff, #e2e8f0 60%, #94a3b8 100%);\n  box-shadow: 0 0 55px 22px rgba(248, 250, 252, .82);\n  animation: heroMoonFade 1.5s ease-out forwards;\n}\n.heroPlanet {\n  position: absolute; width: 92px; height: 92px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 32% 32%, #38bdf8, #1d4ed8 58%, #1e1b4b 100%);\n  box-shadow: inset -12px -12px 24px rgba(0, 0, 0, .55), 0 0 32px 8px rgba(192, 38, 211, .75);\n  border: 2px solid #e0f2fe; overflow: hidden;\n  transition: transform .6s ease-in, opacity .3s;\n}\n.heroPlanet::after {\n  content: ''; position: absolute; left: 16px; top: 18px; width: 32px; height: 22px;\n  border-radius: 40% 60% 50% 45%; background: #22c55e; opacity: .88;\n  box-shadow: 28px 26px 0 4px #16a34a, -8px 34px 0 -2px #4ade80;\n}\n.heroSlashSvg {\n  position: absolute; pointer-events: none; overflow: visible;\n  transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 10px #facc15);\n  animation: heroSlash .65s ease-out forwards;\n}\n.heroPropSpin {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px rgba(56, 189, 248, .75));\n}\n.heroCrater {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  animation: heroCraterFade 4.4s ease-out forwards;\n}\n.heroTenRing {\n  position: absolute; left: 0; top: 0; width: 28px; height: 13px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity; box-sizing: border-box;\n  border: 3.5px solid #fde047;\n  background: radial-gradient(ellipse at center, rgba(254, 240, 138, 0.12), rgba(249, 115, 22, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(249, 115, 22, .92), inset 0 0 6px rgba(254, 240, 138, .9);\n  transition: border-color .25s, box-shadow .25s;\n}\n.heroTenRing.blue {\n  border-color: #7dd3fc;\n  background: radial-gradient(ellipse at center, rgba(186, 230, 253, 0.14), rgba(56, 189, 248, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .92), inset 0 0 6px rgba(224, 242, 254, .9);\n}\n.heroGoldPillar {\n  position: absolute; bottom: 0; width: 126px; height: 62vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(245, 158, 11, .92), rgba(253, 224, 71, .55) 45%, rgba(249, 115, 22, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroGlEmblem {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #22c55e);\n  animation: heroMoonFade 1.35s ease-out forwards;\n}\n.heroGlConstruct {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 16px #22c55e) drop-shadow(0 0 6px #86efac);\n}\n.heroHexMandala {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #ef4444) drop-shadow(0 0 8px #f43f5e);\n  animation: heroPortalSpin 1.85s linear forwards;\n}\n.heroChaosOrb {\n  position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity;\n  background: radial-gradient(circle at 35% 35%, #fecdd3, #ef4444 55%, #881337 100%);\n  box-shadow: 0 0 16px 5px rgba(239, 68, 68, .92), 0 0 28px 8px rgba(217, 70, 239, .55);\n}\n.heroChaosRune {\n  position: absolute; pointer-events: none; font: 900 22px/1 \"Segoe UI\", sans-serif;\n  color: #fda4af; text-shadow: 0 0 12px #ef4444, 0 0 4px #881337;\n  animation: pupHeart 1.35s ease-out forwards;\n}\n.heroForceDome {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 3.5px solid #7dd3fc;\n  background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, .45), rgba(56, 189, 248, .22) 55%, rgba(14, 165, 233, .42) 100%);\n  box-shadow: 0 0 28px 8px rgba(56, 189, 248, .75), inset 0 0 22px rgba(224, 242, 254, .85);\n  animation: heroDomePulse 1.5s ease-out forwards;\n}\n.heroForceHex {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 12px #38bdf8);\n}\n.heroFlameTrail {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  background: radial-gradient(circle, #ffffff, #fef08a 35%, #f97316 70%, rgba(220, 38, 38, 0));\n  box-shadow: 0 0 14px 4px rgba(249, 115, 22, .85);\n  animation: heroTrail .52s ease-out forwards;\n}\n.heroFirePillar {\n  position: absolute; bottom: 0; width: 130px; height: 64vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(239, 68, 68, .92), rgba(249, 115, 22, .68) 45%, rgba(254, 240, 138, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroElasticFist {\n  position: absolute; left: 0; top: 0; width: 38px; height: 38px; border-radius: 50%;\n  pointer-events: none; will-change: transform;\n  background: radial-gradient(circle at 35% 35%, #93c5fd, #2563eb 65%, #1e3a8a 100%);\n  border: 3px solid #ffffff;\n  box-shadow: 0 0 16px 4px rgba(59, 130, 246, .85);\n}\n.heroLokiClone {\n  position: absolute; left: 0; bottom: 2px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 14px #22c55e) drop-shadow(0 0 6px #facc15) saturate(1.3) hue-rotate(-6deg);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .28s ease-out;\n}\n.heroLokiClone svg { width: 100%; height: 100%; overflow: visible; display: block; opacity: 0.72; }\n.heroSpeedClone {\n  position: absolute; left: 0; bottom: 2px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 16px #facc15) drop-shadow(0 0 8px #ef4444) brightness(1.35) saturate(1.5);\n  transition: opacity .35s ease-out;\n}\n.heroSpeedClone svg { width: 100%; height: 100%; overflow: visible; display: block; opacity: 0.65; }\n.heroBatSignal {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 28px #facc15) drop-shadow(0 0 12px #fef08a);\n  animation: heroMoonFade 1.85s ease-out forwards;\n}\n.heroTidalWave {\n  position: absolute; left: 0; bottom: 0; width: 340px; height: 155px; pointer-events: none;\n  will-change: transform, opacity;\n  filter: drop-shadow(0 -6px 18px rgba(6, 182, 212, 0.85));\n}\n.heroSonicRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  border: 6px solid #38bdf8;\n  box-shadow: 0 0 22px 6px rgba(56, 189, 248, .85), inset 0 0 14px rgba(224, 242, 254, .9);\n  transform: translate(-50%, -50%) scale(0.15);\n  animation: heroRing .58s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroBoneSpike {\n  position: absolute; bottom: 0; pointer-events: none; transform-origin: 50% 100%;\n  filter: drop-shadow(0 0 10px rgba(239, 68, 68, 0.75));\n  animation: heroSpikeRise 1.6s cubic-bezier(.15, 1.2, .3, 1) forwards;\n}\n.heroJokerSmoke {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  animation: heroDomePulse 1.65s ease-out forwards;\n}\n.heroBullseye {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 14px #a855f7);\n  animation: heroPortalSpin 1.25s linear forwards;\n}\n.heroOmegaSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 14px #ef4444) drop-shadow(0 0 6px #fca5a5);\n}\n@keyframes heroSpikeRise {\n  0% { opacity: 0; transform: translateX(-50%) scaleY(0.05); }\n  16% { opacity: 1; transform: translateX(-50%) scaleY(1.12); }\n  75% { opacity: 1; transform: translateX(-50%) scaleY(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(0.75); }\n}\n.heroFF4Flare {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 24px #38bdf8) drop-shadow(0 0 10px #ffffff);\n  animation: heroMoonFade 1.8s ease-out forwards;\n}\n@keyframes heroDomePulse {\n  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }\n  20% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); }\n  80% { opacity: 0.92; transform: translate(-50%, -50%) scale(1.12); }\n  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.28); }\n}\n.heroGammaPillar {\n  position: absolute; bottom: 0; width: 110px; height: 55vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(34, 197, 94, .88), rgba(134, 239, 172, .45) 45%, rgba(34, 197, 94, 0));\n  filter: blur(2px);\n  animation: heroPillar .55s ease-out forwards;\n}\n.heroScreenTint {\n  position: fixed; inset: 0; z-index: 2147483646; pointer-events: none;\n  animation: pupFlash .55s ease-out forwards;\n}\n.heroComicPop {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  font: 900 34px/1 \"Impact\", \"Arial Black\", \"Segoe UI\", sans-serif;\n  letter-spacing: 2px; color: #bef264;\n  text-shadow: -3px -3px 0 #14532d, 3px -3px 0 #14532d, -3px 3px 0 #14532d, 3px 3px 0 #14532d, 0 6px 18px rgba(34, 197, 94, .95);\n  animation: heroComicPop 1.05s cubic-bezier(.15, 1.3, .3, 1) forwards;\n}\n.heroDust {\n  position: absolute; width: 6px; height: 6px; border-radius: 50%; pointer-events: none;\n  animation: heroDust 1.8s ease-out forwards;\n}\n.pupQuake {\n  animation: pupQuake .48s cubic-bezier(.36, .07, .19, .97) both;\n}\n.heroWebSvg {\n  position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2147483640;\n}\n\n/* Paw button, Assemble badge, Hero Power badge & Menu */\n.pupBackdrop {\n  position: fixed; inset: 0; z-index: 2147483644;\n  background: transparent; pointer-events: auto;\n}\n.pupBackdrop[hidden] { display: none !important; }\n.pupDock {\n  position: fixed; left: 12px; bottom: 12px; z-index: 2147483645;\n  display: flex; align-items: center; gap: 6px; pointer-events: none; flex-wrap: wrap;\n}\n.pupToggle {\n  pointer-events: auto; width: 32px; height: 32px;\n  border-radius: 50%; border: 1px solid #e2e8f0; background: rgba(255, 255, 255, .95);\n  display: grid; place-items: center; cursor: pointer; color: #c2410c;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, .16); padding: 0; box-sizing: border-box;\n}\n.pupToggle:hover { background: #fff7ed; }\n.pupToggle.off { color: #94a3b8; }\n.pupFocusBadge {\n  pointer-events: auto; display: none; align-items: center; gap: 4px;\n  padding: 5px 10px; border-radius: 99px; border: 1px solid #fed7aa;\n  background: rgba(255, 247, 237, .96); color: #9a3412;\n  font: 700 11.5px/1 \"Segoe UI\", system-ui, sans-serif; box-shadow: 0 2px 6px rgba(15, 23, 42, .14);\n  cursor: pointer;\n}\n.pupFocusBadge.show { display: inline-flex; }\n.pupHeroBadge {\n  border-color: #93c5fd; background: linear-gradient(135deg, #eff6ff, #fef3c7); color: #1e3a8a;\n}\n.pupHeroBadge:hover { filter: brightness(0.96); }\n.pupNormalBadge { border-color: #cbd5e1; background: rgba(255, 255, 255, .96); color: #334155; }\n.pupNormalBadge:hover { background: #fee2e2; border-color: #fca5a5; color: #991b1b; }\n.pupTransformBadge { border-color: #7dd3fc; background: linear-gradient(135deg, #e0f2fe, #f3e8ff); color: #0c4a6e; }\n.pupTransformBadge:hover { filter: brightness(0.95); }\n.pupTransformBadge.is-alt { border-color: #38bdf8; background: linear-gradient(135deg, #0284c7, #7c3aed); color: #ffffff; }\n.pupMenu .btns button.normBtn { border-color: #cbd5e1; background: #f8fafc; color: #334155; }\n.pupMenu .btns button.normBtn.active { border-color: #fca5a5; background: #fef2f2; color: #991b1b; font-weight: 700; }\n.pupMenu .btns button.normBtn:hover { background: #fee2e2; border-color: #f87171; color: #991b1b; }\n\n.pupToggle:focus-visible, .pupMenu button:focus-visible, .pupPhoto a:focus-visible, .pupPhoto button:focus-visible, .pupGecko:focus-visible {\n  outline: 2px solid #f97316; outline-offset: 2px;\n}\n\n.pupMenu {\n  position: fixed; left: 12px; bottom: 52px; z-index: 2147483646;\n  width: min(352px, calc(100vw - 24px)); max-height: min(630px, calc(100vh - 80px)); overflow: auto;\n  background: #fff; border: 1px solid #e2e8f0; border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(15, 23, 42, .24); pointer-events: auto;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; text-align: left; box-sizing: border-box;\n}\n.pupMenu *, .pupMenu *::before, .pupMenu *::after { box-sizing: border-box; }\n.pupMenu[hidden] { display: none !important; }\n.pupMenu .ph { display: flex; align-items: center; gap: 6px; padding: 10px 12px 8px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ph input { flex: 1; min-width: 0; border: 1px solid #e2e8f0; border-radius: 8px; padding: 5px 8px; font: 700 13px/1.2 inherit; color: #0f172a; background: #fff; }\n.pupMenu .ph .visBtn { flex-shrink: 0; white-space: nowrap; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 99px; padding: 4px 10px; font: 700 11.5px/1.3 inherit; cursor: pointer; color: #334155; margin: 0; }\n.pupMenu .ph .visBtn:hover { background: #fff7ed; border-color: #fdba74; color: #9a3412; }\n.pupMenu .ph .visBtn.is-hidden { background: linear-gradient(135deg, #f97316, #ea580c); border-color: #ea580c; color: #fff; }\n.pupMenu .ph .visBtn.is-hidden:hover { filter: brightness(1.06); color: #fff; }\n.pupMenu .ps { padding: 8px 14px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ps:last-child { border-bottom: 0; }\n.pupMenu .pt { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }\n.pupMenu .meter { display: grid; grid-template-columns: 60px 1fr 56px; gap: 6px; align-items: center; margin: 3px 0; font-size: 12px; }\n.pupMenu .bar { height: 7px; border-radius: 99px; background: #f1f5f9; overflow: hidden; }\n.pupMenu .bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #fb923c, #f43f5e); font-style: normal; }\n.pupMenu .btns { display: flex; flex-wrap: wrap; gap: 5px; }\n.pupMenu .btns button { border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 4px 9px; font: 600 11.5px/1.3 inherit; cursor: pointer; color: #0f172a; margin: 0; }\n.pupMenu .btns button:hover { background: #fff7ed; border-color: #fdba74; }\n.pupMenu .btns button.on { background: #ffedd5; border-color: #fb923c; color: #9a3412; }\n.pupMenu .btns button.vil { border-color: #e9d5ff; }\n.pupMenu .btns button.vil.on { background: #f3e8ff; border-color: #a855f7; color: #6b21a8; }\n.pupMenu .btns button.assemble { background: linear-gradient(135deg, #1d4ed8, #dc2626); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.assemble:hover { filter: brightness(1.08); }\n.pupMenu .btns button.ff4 { background: linear-gradient(135deg, #2563eb, #0284c7); color: #fff; border-color: #1e40af; font-weight: 700; }\n.pupMenu .btns button.ff4:hover { filter: brightness(1.08); }\n.pupMenu .btns button.vilassemble { background: linear-gradient(135deg, #581c87, #15803d); color: #fff; border-color: #3b0764; font-weight: 700; }\n.pupMenu .btns button.vilassemble:hover { filter: brightness(1.12); }\n.pupMenu .btns button.dcassemble { background: linear-gradient(135deg, #0f172a, #1d4ed8, #eab308); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.dcassemble:hover { filter: brightness(1.1); }\n.pupMenu .btns button.dc { border-color: #bfdbfe; }\n.pupMenu .btns button.dc.on { background: #dbeafe; border-color: #2563eb; color: #1e3a8a; }\n.pupMenu label.row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 5px 0; font-size: 12.5px; color: #0f172a; cursor: pointer; }\n.pupMenu select { border: 1px solid #e2e8f0; border-radius: 8px; padding: 3px 6px; font: 12.5px inherit; max-width: 170px; background: #fff; color: #0f172a; }\n.pupMenu input[type=range] { width: 130px; }\n.pupMenu .small { font-size: 11.5px; color: #64748b; }\n.pupMenu .stepper { display: inline-flex; align-items: center; gap: 6px; }\n.pupMenu .stepper button { width: 24px; height: 24px; border-radius: 50%; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; padding: 0; line-height: 1; color: #0f172a; }\n.pupMenu .stepper button:hover { background: #ffedd5; border-color: #fb923c; }\n.pupMenu kbd { display: inline-block; min-width: 16px; padding: 0 4px; border: 1px solid #cbd5e1; border-bottom-width: 2px; border-radius: 4px; font: 700 11px/16px inherit; text-align: center; background: #f8fafc; color: #0f172a; }\n\n/* Photo booth */\n.pupPhoto {\n  position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2147483647;\n  background: #fff; border-radius: 14px; padding: 18px 20px; text-align: center; pointer-events: auto;\n  box-shadow: 0 16px 40px rgba(15, 23, 42, .32); display: grid; gap: 8px; min-width: 260px;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; box-sizing: border-box;\n}\n.pupPhoto img { width: min(420px, 80vw); height: auto; border-radius: 8px; box-shadow: 0 0 0 1px #e2e8f0; display: block; margin: 0 auto; }\n.pupPhoto .gB { display: flex; gap: 8px; justify-content: center; margin-top: 4px; }\n.pupPhoto .small { font-size: 11.5px; color: #64748b; }\n.pupPhoto a, .pupPhoto button {\n  border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 5px 14px;\n  font: 600 12.5px/1.3 \"Segoe UI\", system-ui, sans-serif; cursor: pointer; color: #0f172a; text-decoration: none;\n}\n.pupPhoto a.pri { background: #f97316; border-color: #f97316; color: #fff; }\n.pupFlash { position: fixed; inset: 0; z-index: 2147483646; background: #fff; pointer-events: none; animation: pupFlash .5s ease-out forwards; }\n\n/* Keyframes */\n@keyframes pupLegA { 0%, 100% { transform: rotate(28deg); } 50% { transform: rotate(-28deg); } }\n@keyframes pupLegB { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(28deg); } }\n@keyframes pupBob { from { transform: translateY(0); } to { transform: translateY(-3px); } }\n@keyframes pupWag { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }\n@keyframes pupEar { from { transform: rotate(0); } to { transform: rotate(-12deg); } }\n@keyframes pupEleFlap { from { transform: rotate(-8deg); } to { transform: rotate(14deg); } }\n@keyframes pupTrunk { from { transform: rotate(-6deg); } to { transform: rotate(12deg); } }\n@keyframes pupTilt { 0%, 40%, 100% { transform: rotate(0); } 55%, 80% { transform: rotate(-12deg); } }\n@keyframes pupSniff { from { transform: rotate(12deg) translateY(3px); } to { transform: rotate(20deg) translateY(6px); } }\n@keyframes pupBreathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.05); } }\n@keyframes pupZz { 0% { opacity: 0; transform: translate(0, 0) scale(.7); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(14px, -22px) scale(1.2); } }\n@keyframes pupHeart { 0% { opacity: 0; transform: translateY(4px) scale(.6); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px) scale(1.15); } }\n@keyframes pupNuzzle { from { transform: rotate(-4deg); } to { transform: rotate(-14deg) translateY(-1px); } }\n@keyframes pupSpin { 0% { transform: rotate(0); } 100% { transform: rotate(-360deg); } }\n@keyframes pupRoll { 0% { transform: rotate(0); } 50% { transform: translateY(6px) rotate(180deg); } 100% { transform: rotate(360deg); } }\n@keyframes pupBark { 0% { opacity: 0; transform: translateY(6px) scale(.7); } 10% { opacity: 1; transform: translateY(0) scale(1.04); } 85% { opacity: 1; } 100% { opacity: 0; transform: translateY(-6px); } }\n@keyframes pupPaw { from { transform: rotate(-125deg) scaleY(1.1); } to { transform: rotate(-140deg) scaleY(1.1); } }\n@keyframes pupDig { 0%, 100% { transform: rotate(-30deg) scaleY(.7); } 50% { transform: rotate(25deg) scaleY(.7); } }\n@keyframes pupShake { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }\n@keyframes pupWiggle { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }\n@keyframes pupDangle { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }\n@keyframes pupVibe { from { transform: rotate(-8deg) translateY(0); } to { transform: rotate(8deg) translateY(-2px); } }\n@keyframes pupYawn { 0%, 100% { transform: rotate(0); } 40%, 70% { transform: rotate(-22deg); } }\n@keyframes pupFloat { from { transform: translateY(0); } to { transform: translateY(-4px); } }\n@keyframes pupHover { from { transform: translateY(0); } to { transform: translateY(-5px); } }\n@keyframes pupFlame { from { transform: scaleY(0.85) scaleX(0.92); opacity: 0.85; } to { transform: scaleY(1.38) scaleX(1.12); opacity: 1; } }\n@keyframes pupPulse { from { opacity: 0.72; } to { opacity: 1; } }\n@keyframes pupGammaShake { from { transform: translate(-3px, 1px) rotate(-3deg); } to { transform: translate(3px, -1px) rotate(3deg); } }\n@keyframes pupCape { from { transform: rotate(-7deg); } to { transform: rotate(10deg); } }\n@keyframes heroRing { 0% { opacity: .95; transform: translate(-50%, -50%) scale(.15); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(2.5); } }\n@keyframes heroBeam { 0% { opacity: 1; transform: scaleX(0.05) scaleY(1.4); } 30% { opacity: 1; transform: scaleX(1) scaleY(1); } 100% { opacity: 0; transform: scaleX(1) scaleY(0.2); } }\n@keyframes heroTrail { 0% { opacity: .92; transform: scale(1); } 100% { opacity: 0; transform: scale(0.1) translateY(14px); } }\n@keyframes heroBolt { 0% { opacity: 1; } 30% { opacity: 0.25; } 55% { opacity: 1; } 100% { opacity: 0; } }\n@keyframes heroBifrost { 0% { opacity: 0; transform: translateX(-50%) scaleX(0.2); } 18% { opacity: .95; transform: translateX(-50%) scaleX(1.15); } 75% { opacity: .8; transform: translateX(-50%) scaleX(1); } 100% { opacity: 0; transform: translateX(-50%) scaleX(0.1); } }\n@keyframes heroPortalSpin { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(0deg); } 18% { opacity: 1; transform: translate(-50%, -50%) scale(1.05) rotate(120deg); } 82% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(480deg); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(600deg); } }\n@keyframes heroMoonFade { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); } 25% { opacity: .95; transform: translate(-50%, -50%) scale(1.05); } 75% { opacity: .9; transform: translate(-50%, -50%) scale(1); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.15); } }\n@keyframes heroSlash { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); } 22% { opacity: 1; transform: translate(-50%, -50%) scale(1.12); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.25); } }\n@keyframes heroDust { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.2); } }\n@keyframes pupConf { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); } }\n@keyframes pupSpark { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }\n@keyframes pupTwinkle { 0%, 100% { opacity: .2; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.15); } }\n@keyframes pupFlap { from { filter: none; } to { filter: brightness(1.15); } }\n@keyframes pupGecko { 0%, 70%, 100% { margin-top: 0; } 80% { margin-top: -6px; } 90% { margin-top: -2px; } }\n@keyframes pupFlash { from { opacity: .85; } to { opacity: 0; } }\n@keyframes pupQuake {\n  0%, 100% { transform: translate(0, 0); }\n  10% { transform: translate(-10px, 7px); }\n  22% { transform: translate(11px, -8px); }\n  34% { transform: translate(-9px, 6px); }\n  46% { transform: translate(8px, -6px); }\n  60% { transform: translate(-6px, 4px); }\n  74% { transform: translate(5px, -3px); }\n  88% { transform: translate(-2px, 2px); }\n}\n@keyframes heroCraterFade {\n  0% { opacity: 0; transform: translateX(-50%) scaleX(0.35); }\n  8% { opacity: 1; transform: translateX(-50%) scaleX(1.04); }\n  75% { opacity: 0.95; transform: translateX(-50%) scaleX(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleX(1); }\n}\n@keyframes heroPillar {\n  0% { opacity: 0.95; transform: translateX(-50%) scaleY(0.15) scaleX(0.6); transform-origin: 50% 100%; }\n  30% { opacity: 0.9; transform: translateX(-50%) scaleY(1.1) scaleX(1.15); transform-origin: 50% 100%; }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(1.25) scaleX(1.5); transform-origin: 50% 100%; }\n}\n@keyframes heroComicPop {\n  0% { opacity: 0; transform: translate(-50%, -20%) scale(0.25) rotate(-14deg); }\n  20% { opacity: 1; transform: translate(-50%, -65%) scale(1.28) rotate(-5deg); }\n  65% { opacity: 1; transform: translate(-50%, -85%) scale(1.05) rotate(-3deg); }\n  100% { opacity: 0; transform: translate(-50%, -115%) scale(0.95) rotate(0deg); }\n}\n\n/* Sky Tracker Badges (Off-screen upward throws) & Enhanced Iron Man / Thor VFX */\n.pupSkyBadge {\n  position: fixed; top: 6px; left: 0; pointer-events: none; z-index: 2147483643;\n  display: none; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 99px;\n  background: rgba(15, 23, 42, .86); color: #f8fafc; border: 1.5px solid #38bdf8;\n  box-shadow: 0 4px 14px rgba(15, 23, 42, .32), 0 0 10px rgba(56, 189, 248, .45);\n  font: 700 11px/1.1 \"Segoe UI\", system-ui, sans-serif; white-space: nowrap;\n  transform: translateX(-50%); will-change: transform;\n}\n.pupSkyBadge.show { display: inline-flex; }\n.pupSkyBadge.ball { border-color: #facc15; color: #fef08a; box-shadow: 0 4px 14px rgba(15, 23, 42, .32), 0 0 10px rgba(250, 204, 21, .5); }\n.heroJarvisHud {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 5px #facc15);\n  animation: heroPortalSpin 1.4s linear forwards;\n}\n.heroMissile {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px #f97316) drop-shadow(0 0 4px #fef08a);\n}\n.heroBifrostRune {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 6px #e0f2fe);\n  animation: heroCraterFade 4.6s ease-out forwards;\n}\n.heroStormCloud {\n  position: fixed; top: -18px; pointer-events: none; border-radius: 50%;\n  background: radial-gradient(ellipse at center, rgba(15, 23, 42, .82), rgba(30, 58, 138, .48) 55%, transparent 78%);\n  box-shadow: 0 0 36px 12px rgba(56, 189, 248, .35);\n  transform: translateX(-50%);\n  animation: heroDomePulse 1.65s ease-out forwards;\n}\n.heroMjolnirSvg {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #38bdf8) drop-shadow(0 0 5px #ffffff);\n}\n.pup.a-ironman.iron-charge .arc-glow { filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 6px #ffffff); }\n.pup.a-thor.air-dive .whole { transform: rotate(22deg) scale(1.06, 0.94); filter: drop-shadow(0 0 22px #38bdf8); }\n.pup.a-thor.smashing .whole { transform: scale(1.26, 0.74) translateY(10px); filter: drop-shadow(0 0 26px #7dd3fc); }\n\n/* Falcon (EXO-7 Wings & Redwing) + Surtur (Eternal Flame & Twilight Sword) */\n.pup.a-falcon.power-glow { --glow: #ef4444; }\n.pup.a-surtur.power-glow { --glow: #f97316; }\n.pup.a-surtur .body { transform: scale(1.18, 1.24); }\n.pup.a-surtur .leg { transform: scaleX(1.22); }\n.pup.a-surtur svg { filter: drop-shadow(0 0 12px rgba(239, 68, 68, 0.82)); }\n.pup.a-surtur.gamma-charge .spinner { animation: pupGammaShake .08s linear infinite alternate; filter: drop-shadow(0 0 24px #f97316); }\n.pup.a-surtur.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 28px #fb923c); }\n.pup .falcon-wing { transform-box: view-box; transform-origin: 64px 36px; animation: pupFalconWing .48s ease-in-out infinite alternate; }\n.pup.flying .falcon-wing { animation-duration: .18s; }\n@keyframes pupFalconWing { from { transform: rotate(-9deg) scaleY(0.93); } to { transform: rotate(11deg) scaleY(1.07); } }\n.heroTwilightSword {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 18px #f97316) drop-shadow(0 0 8px #fef08a);\n}\n.heroRedwing {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 10px #ef4444) drop-shadow(0 0 4px #ffffff);\n}\n.heroFalconReticle {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 12px #ef4444) drop-shadow(0 0 5px #facc15);\n  animation: heroPortalSpin 1.25s linear forwards;\n}\n\n/* Collapsible Hero/Villain/Ben10 Roster Sections */\n.pupMenu .rosterWrap { border-bottom: 1px solid #f1f5f9; }\n.pupMenu .rosterToggle {\n  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px;\n  padding: 8px 14px; border: 0; background: #f8fafc; cursor: pointer; text-align: left;\n  font: 700 11.5px/1.3 \"Segoe UI\", system-ui, sans-serif; color: #334155;\n  text-transform: uppercase; letter-spacing: .04em; transition: background .15s;\n}\n.pupMenu .rosterToggle:hover { background: #f1f5f9; }\n.pupMenu .rosterToggle.open { background: #fff; border-bottom: 1px dashed #e2e8f0; }\n.pupMenu .rosterToggle.rt-marvel { border-left: 4px solid #dc2626; }\n.pupMenu .rosterToggle.rt-dc { border-left: 4px solid #2563eb; }\n.pupMenu .rosterToggle.rt-vil { border-left: 4px solid #9333ea; }\n.pupMenu .rosterToggle.rt-ben10 { border-left: 4px solid #16a34a; }\n.pupMenu .rosterToggle .rtMeta { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; }\n.pupMenu .rosterToggle .rtCount { font-size: 10.5px; padding: 1px 6px; border-radius: 99px; background: #e2e8f0; color: #334155; }\n.pupMenu .rosterToggle .rtActive { font-size: 10.5px; padding: 1px 7px; border-radius: 99px; background: #ffedd5; color: #9a3412; text-transform: none; letter-spacing: 0; max-width: 112px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pupMenu .rosterToggle.rt-dc .rtActive { background: #dbeafe; color: #1e3a8a; }\n.pupMenu .rosterToggle.rt-vil .rtActive { background: #f3e8ff; color: #6b21a8; }\n.pupMenu .rosterToggle.rt-ben10 .rtActive { background: #dcfce7; color: #166534; }\n.pupMenu .rosterToggle .rtChev { font-size: 12px; color: #64748b; transition: transform .18s; display: inline-block; }\n.pupMenu .rosterToggle.open .rtChev { transform: rotate(90deg); color: #0f172a; }\n.pupMenu .rosterBody { padding: 8px 14px 10px; background: #ffffff; }\n.pupMenu .rosterSub { font-size: 10.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin: 7px 0 4px; }\n.pupMenu .rosterSub:first-child { margin-top: 0; }\n.pupMenu .btns button.ben10 { border-color: #86efac; }\n.pupMenu .btns button.ben10:hover { background: #f0fdf4; border-color: #22c55e; }\n.pupMenu .btns button.ben10.on { background: #dcfce7; border-color: #16a34a; color: #14532d; }\n.pupMenu .btns button.ben10assemble { background: linear-gradient(135deg, #15803d, #16a34a, #0f172a); color: #fff; border-color: #14532d; font-weight: 700; }\n.pupMenu .btns button.ben10assemble:hover { filter: brightness(1.1); }\n.pupMenu .activeHeroBar { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 14px; background: linear-gradient(90deg, #eff6ff, #fef3c7); border-bottom: 1px solid #e2e8f0; }\n.pupMenu .activeHeroBar .ahName { font-size: 11.5px; font-weight: 700; color: #1e293b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n\n/* Venom, Carnage & Ben 10 Ultimate Aliens Visuals & VFX */\n.pup.a-venom .body, .pup.a-ulthumungousaur .body, .pup.a-ultspidermonkey .body, .pup.a-ultwaybig .body { transform: scale(1.16, 1.22); }\n.pup.a-venom .leg, .pup.a-ulthumungousaur .leg, .pup.a-ultspidermonkey .leg, .pup.a-ultwaybig .leg { transform: scaleX(1.2); }\n.pup.a-venom.power-glow { --glow: #e2e8f0; }\n.pup.a-carnage.power-glow { --glow: #ef4444; }\n.pup.a-ulthumungousaur.power-glow { --glow: #22c55e; }\n.pup.a-ultswampfire.power-glow { --glow: #38bdf8; }\n.pup.a-ultechoecho.power-glow { --glow: #38bdf8; }\n.pup.a-ultbigchill.power-glow { --glow: #f97316; }\n.pup.a-ultspidermonkey.power-glow { --glow: #a855f7; }\n.pup.a-ultcannonbolt.power-glow { --glow: #38bdf8; }\n.pup.a-ultwaybig.power-glow { --glow: #38bdf8; }\n.pup.a-ultwildmutt.power-glow { --glow: #ef4444; }\n.pup.a-venom.smashing .whole, .pup.a-ulthumungousaur.smashing .whole, .pup.a-ultspidermonkey.smashing .whole { transform: scale(1.26, 0.74) translateY(10px); }\n.pup.a-ultbigchill svg { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.72)); }\n.pup .bigchill-wing { transform-box: view-box; transform-origin: 64px 36px; animation: pupFalconWing .45s ease-in-out infinite alternate; }\n.pup.flying .bigchill-wing { animation-duration: .17s; }\n.heroUltimatrix {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 22px #22c55e) drop-shadow(0 0 8px #bbf7d0);\n  animation: heroMoonFade 1.15s ease-out forwards;\n}\n.heroSonicDisk {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 10px #38bdf8) drop-shadow(0 0 4px #e0f2fe);\n}\n.heroBlueFirePillar {\n  position: absolute; bottom: 0; width: 126px; height: 64vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(37, 99, 235, .94), rgba(56, 189, 248, .72) 45%, rgba(224, 242, 254, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroCannonSphere {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 5px #cbd5e1);\n}\n\n/* Transformers: Prime Section, Buttons & Cybertronian VFX */\n.pupMenu .rosterToggle.rt-tfp { border-left: 4px solid #0284c7; }\n.pupMenu .rosterToggle.rt-tfp .rtActive { background: #e0f2fe; color: #075985; }\n.pupMenu .btns button.tfp { border-color: #7dd3fc; }\n.pupMenu .btns button.tfp:hover { background: #f0f9ff; border-color: #0284c7; }\n.pupMenu .btns button.tfp.on { background: #e0f2fe; border-color: #0284c7; color: #0c4a6e; }\n.pupMenu .btns button.tfpcon { border-color: #d8b4fe; }\n.pupMenu .btns button.tfpcon:hover { background: #faf5ff; border-color: #9333ea; }\n.pupMenu .btns button.tfpcon.on { background: #f3e8ff; border-color: #9333ea; color: #581c87; }\n.pupMenu .btns button.tfpassemble { background: linear-gradient(135deg, #dc2626, #1d4ed8, #7e22ce); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.tfpassemble:hover { filter: brightness(1.1); }\n.pup.a-optimus .body, .pup.a-bulkhead .body, .pup.a-megatron .body { transform: scale(1.14, 1.2); }\n.pup.a-optimus .leg, .pup.a-bulkhead .leg, .pup.a-megatron .leg { transform: scaleX(1.18); }\n.pup.a-optimus.power-glow { --glow: #38bdf8; }\n.pup.a-bumblebee.power-glow { --glow: #facc15; }\n.pup.a-arcee.power-glow { --glow: #38bdf8; }\n.pup.a-bulkhead.power-glow { --glow: #84cc16; }\n.pup.a-megatron.power-glow { --glow: #a855f7; }\n.pup.a-starscream.power-glow { --glow: #ef4444; }\n.pup.a-soundwave.power-glow { --glow: #a855f7; }\n.pup.a-bulkhead.smashing .whole, .pup.a-optimus.smashing .whole { transform: scale(1.25, 0.75) translateY(10px); }\n.heroStarSaber {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 8px #ffffff);\n}\n.heroEnergonWave {\n  position: absolute; left: 0; bottom: 8px; width: 110px; height: 190px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 22px #38bdf8) drop-shadow(0 0 10px #e0f2fe);\n}\n.heroWreckBall {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #84cc16) drop-shadow(0 0 4px #1f1f1f);\n}\n.heroLaserbeak {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #a855f7) drop-shadow(0 0 4px #e879f9);\n}\n.heroGroundBridge {\n  position: absolute; width: 112px; height: 112px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px dashed #22c55e;\n  box-shadow: inset 0 0 28px #38bdf8, 0 0 32px 10px rgba(34, 197, 94, .85);\n  background: radial-gradient(circle, rgba(186, 230, 253, .65), rgba(34, 197, 94, .55) 48%, rgba(15, 23, 42, .7) 75%, transparent 82%);\n  animation: heroPortalSpin 1.45s linear forwards;\n}\n\n/* Transformers: Prime Vehicle & Plane Alt-Modes */\n.pup .tfp-alt-wrap, .pup .tfp-alt { display: none; }\n.pup.tfp-alt .whole { display: none !important; }\n.pup.tfp-alt .tfp-alt-wrap { display: inline; transform-box: view-box; transform-origin: 64px 72px; }\n.pup.tfp-alt.a-optimus .alt-optimus,\n.pup.tfp-alt.a-bumblebee .alt-bumblebee,\n.pup.tfp-alt.a-arcee .alt-arcee,\n.pup.tfp-alt.a-bulkhead .alt-bulkhead,\n.pup.tfp-alt.a-megatron .alt-megatron,\n.pup.tfp-alt.a-starscream .alt-starscream,\n.pup.tfp-alt.a-soundwave .alt-soundwave { display: inline; }\n.pup.tfp-alt.run .tfp-alt-wrap, .pup.tfp-alt.walk .tfp-alt-wrap { animation: pupCarBounce .14s ease-in-out infinite alternate; }\n.pup.tfp-alt.flying .tfp-alt-wrap { animation: pupHover .82s ease-in-out infinite alternate; }\n.pup.tfp-alt .tfp-wheel { transform-box: fill-box; transform-origin: center; }\n.pup.tfp-alt.run .tfp-wheel, .pup.tfp-alt.walk .tfp-wheel { animation: pupWheelSpin .24s linear infinite; }\n.pup.tfp-alt.zoom .tfp-wheel { animation-duration: .12s !important; }\n.pup .tfp-jet-flame { display: none; transform-box: fill-box; transform-origin: right center; }\n.pup.tfp-alt.flying .tfp-jet-flame, .pup.tfp-alt.run .tfp-jet-flame { display: inline; animation: pupJetBurn .09s linear infinite alternate; }\n.pup.tfp-shifting .spinner { animation: pupTransformShift .34s cubic-bezier(.22, 1.35, .36, 1); filter: drop-shadow(0 0 22px #38bdf8) drop-shadow(0 0 8px #ffffff); }\n@keyframes pupWheelSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n@keyframes pupCarBounce { from { transform: translateY(0); } to { transform: translateY(-2.2px); } }\n@keyframes pupJetBurn { from { transform: scaleX(0.82) scaleY(0.92); opacity: 0.86; } to { transform: scaleX(1.38) scaleY(1.12); opacity: 1; } }\n@keyframes pupTransformShift {\n  0% { transform: scale(1, 1) rotate(0deg); }\n  30% { transform: scale(1.24, 0.62) rotate(-10deg); }\n  65% { transform: scale(0.82, 1.24) rotate(8deg); }\n  100% { transform: scale(1, 1) rotate(0deg); }\n}\n\n\n/* Dino varieties (13-Frame 3D Movie-Style Animation Sprite Rig!) */\n.pup.br-dinoyellow { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinopout { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinoderp { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinomint { --fur: #6ee7b7; --fur2: #34d399; --ear: #34d399; --belly: #ecfdf5; --accent: #fda4af; --eye: #0f766e; --claw: #3f6212; }\n.pup.br-dinopink { --fur: #fda4af; --fur2: #fb7185; --ear: #fb7185; --belly: #fff1f2; --accent: #f43f5e; --eye: #15803d; --claw: #881337; }\n\n.pup.sp-dino .sp-dino-el { display: inline; }\n.pup.sp-dino .eyeIris { display: inline; }\n.pup.sp-dino .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.24); }\n\n/* Show 3D Dino sprite rig when Dino is active (outside superhero/TFP costumes) */\n.pup .dino-upright-wrap { display: none; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .whole { display: none !important; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .dino-upright-wrap { display: inline; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .bubble { margin-bottom: 12px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .pupSelDot { top: -22px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .hearts { top: -18px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .zz { top: -12px; }\n.pup.sp-dino.nap:not(.hero-active):not(.tfp-alt) .zz { top: 8px; }\n\n/* Color tints for Mint & Strawberry Dino variants */\n.pup.sp-dino.br-dinomint .dino-sprite-img { filter: hue-rotate(108deg) saturate(0.86) brightness(1.04); }\n.pup.sp-dino.br-dinopink .dino-sprite-img { filter: hue-rotate(-52deg) saturate(0.96) brightness(1.06); }\n\n/* 13-Frame Pre-Decoded Zero-Flicker Flipbook Visibility */\n.pup .dino-pose { display: none; transform-box: view-box; transform-origin: 64px 77px; }\n.pup .dino-stage { transform-box: view-box; transform-origin: 64px 77px; }\n.pup .dino-accs { transform-box: view-box; transform-origin: 64px 77px; }\n.pup.sp-dino .dino-stage.df-pout .dino-p-pout,\n.pup.sp-dino .dino-stage.df-tongue .dino-p-tongue,\n.pup.sp-dino .dino-stage.df-wave .dino-p-wave,\n.pup.sp-dino .dino-stage.df-sit .dino-p-sit,\n.pup.sp-dino .dino-stage.df-nap .dino-p-nap,\n.pup.sp-dino .dino-stage.df-w0 .dino-p-w0,\n.pup.sp-dino .dino-stage.df-w1 .dino-p-w1,\n.pup.sp-dino .dino-stage.df-w2 .dino-p-w2,\n.pup.sp-dino .dino-stage.df-w3 .dino-p-w3,\n.pup.sp-dino .dino-stage.df-w4 .dino-p-w4,\n.pup.sp-dino .dino-stage.df-w5 .dino-p-w5,\n.pup.sp-dino .dino-stage.df-w6 .dino-p-w6,\n.pup.sp-dino .dino-stage.df-w7 .dino-p-w7 { display: inline; }\n.pup.sp-dino.nap .dino-accs { display: none !important; }\n\n/* Smooth Secondary Cinema Squash-and-Stretch (real 3D limbs handle the walk stride!) */\n.pup.sp-dino .dino-stage { animation: dinoIdleBreathe 2.6s ease-in-out infinite; }\n.pup.sp-dino.walk .dino-stage { animation: dinoMovieWalk .56s ease-in-out infinite; }\n.pup.sp-dino.run .dino-stage { animation: dinoMovieRun .32s ease-in-out infinite; }\n.pup.sp-dino.zoom .dino-stage { animation: dinoMovieRun .22s ease-in-out infinite !important; }\n.pup.sp-dino.sit .dino-stage { animation: dinoIdleBreathe 2.3s ease-in-out infinite; }\n.pup.sp-dino.nap .dino-stage { animation: pupBreathe 2.2s ease-in-out infinite; }\n.pup.sp-dino.pet .dino-stage, .pup.sp-dino.paw .dino-stage, .pup.sp-dino.vibe .dino-stage { animation: dinoSpriteWave .52s ease-in-out infinite alternate !important; }\n.pup.sp-dino.bow .dino-stage, .pup.sp-dino.eat .dino-stage, .pup.sp-dino.dig .dino-stage { animation: dinoSpritePlay .32s ease-in-out infinite alternate; }\n.pup.sp-dino.tug .dino-stage { animation: pupShake .14s linear infinite alternate; }\n.pup.sp-dino.dangle .dino-stage { transform-origin: 64px 8px; animation: pupDangle .34s ease-in-out infinite alternate; }\n.pup.sp-dino.stretch .dino-stage { animation: none; transform: scale(0.93, 1.09); }\n.pup.sp-dino.chubby .dino-stage { transform: scale(1.07, 1.02); }\n.pup.sp-dino.land-squash .dino-stage { animation: none; transform: scale(1.20, 0.80) translateY(4px); transition: transform 0.08s ease-out; }\n.pup.sp-dino.photo .dino-stage { animation: none !important; transform: none !important; }\n\n@keyframes dinoIdleBreathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.022, 0.982); } }\n@keyframes dinoMovieWalk {\n  0%, 100% { transform: scale(1.015, 0.988) translateY(0px); }\n  50% { transform: scale(0.988, 1.016) translateY(-1.6px); }\n}\n@keyframes dinoMovieRun {\n  0%, 100% { transform: scale(1.03, 0.97) translateY(0px) rotate(1.5deg); }\n  50% { transform: scale(0.975, 1.03) translateY(-2.8px) rotate(3.2deg); }\n}\n@keyframes dinoSpriteWave {\n  from { transform: rotate(-2.5deg) translateY(0px) scale(1.01, 0.99); }\n  to { transform: rotate(2.8deg) translateY(-2.4px) scale(0.99, 1.025); }\n}\n@keyframes dinoSpritePlay {\n  from { transform: translateY(0px) scale(1.04, 0.96) rotate(-2deg); }\n  to { transform: translateY(-4px) scale(0.97, 1.035) rotate(2deg); }\n}\n\n/* Cartoon Animated Cute Dino (60fps Articulated Vector Style from Reference Images!) */\n.pup.br-cdclassic { --fur: #8bd866; --fur2: #68b848; --ear: #68b848; --hi: #c4f0a8; --belly: #fef3a8; --belly2: #ebd075; --spike: #ff9c42; --spike-hi: #ffd199; --cheek: #ff7c98; --ink: #1a241b; --accent: #ff7c98; --eye: #15181c; }\n.pup.br-cdmint    { --fur: #74c258; --fur2: #529c42; --ear: #529c42; --hi: #b5ea9a; --belly: #b7e49c; --belly2: #9ad47c; --spike: #84d066; --spike-hi: #c2f2ab; --cheek: #ff7e98; --ink: #1b3b20; --accent: #ff7e98; --eye: #15181c; }\n.pup.br-cdblue    { --fur: #74c8f8; --fur2: #4aa3df; --ear: #4aa3df; --hi: #bae6fd; --belly: #fff6cc; --belly2: #f5d87e; --spike: #ffd166; --spike-hi: #fef08a; --cheek: #ff85a1; --ink: #172554; --accent: #ff85a1; --eye: #15181c; }\n.pup.br-cdpink    { --fur: #ff9eb5; --fur2: #eb6f8e; --ear: #eb6f8e; --hi: #ffd6e0; --belly: #fff0f5; --belly2: #fbcfe8; --spike: #ff6b8b; --spike-hi: #fecdd3; --cheek: #f43f5e; --ink: #4c0519; --accent: #f43f5e; --eye: #15181c; }\n.pup.br-cdlavender { --fur: #b89cf8; --fur2: #906ee6; --ear: #906ee6; --hi: #ddd6fe; --belly: #f5f0ff; --belly2: #d8b4fe; --spike: #5eead4; --spike-hi: #ccfbf1; --cheek: #f472b6; --ink: #2e1065; --accent: #f472b6; --eye: #15181c; }\n\n.pup.sp-cdino .sp-dino-el { display: inline; }\n.pup .cdino-wrap { display: none; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .whole { display: none !important; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .cdino-wrap { display: inline; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .bubble { margin-bottom: 12px; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .pupSelDot { top: -20px; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .hearts { top: -16px; }\n.pup.sp-cdino:not(.hero-active):not(.tfp-alt) .zz { top: -10px; }\n.pup.sp-cdino.nap:not(.hero-active):not(.tfp-alt) .zz { top: 14px; }\n\n/* Cartoon Dino sub-part visibility & variant switching */\n.pup .cd-nap, .pup .cd-tail-curly, .pup .cd-arm-thumb,\n.pup .cd-eyes-happy, .pup .cd-eyes-sleep, .pup .cd-brows-sad,\n.pup .cd-mouth-uwu, .pup .cd-mouth-tongue, .pup .cd-mouth-sad { display: none; }\n\n/* Kawaii :3 Mint style (Image 2: curly tail, smooth belly, :3 smile, soft oval cheeks) */\n.pup.sp-cdino.br-cdmint .cd-tail-classic,\n.pup.sp-cdino.br-cdmint .cd-belly-stripes,\n.pup.sp-cdino.br-cdmint .cd-cheek-lines,\n.pup.sp-cdino.br-cdmint .cd-mouth-happy { display: none; }\n.pup.sp-cdino.br-cdmint .cd-tail-curly,\n.pup.sp-cdino.br-cdmint .cd-mouth-uwu { display: inline; }\n\n/* Expression & Pose overrides */\n.pup.sp-cdino.pet .cd-arm-back-norm, .pup.sp-cdino.paw .cd-arm-back-norm,\n.pup.sp-cdino.vibe .cd-arm-back-norm, .pup.sp-cdino.typing .cd-arm-back-norm,\n.pup.sp-cdino.photo .cd-arm-back-norm { display: none !important; }\n.pup.sp-cdino.pet .cd-arm-thumb, .pup.sp-cdino.paw .cd-arm-thumb,\n.pup.sp-cdino.vibe .cd-arm-thumb, .pup.sp-cdino.typing .cd-arm-thumb,\n.pup.sp-cdino.photo .cd-arm-thumb { display: inline !important; }\n\n.pup.sp-cdino.pet .cd-eyes-open, .pup.sp-cdino.vibe .cd-eyes-open,\n.pup.sp-cdino.belly .cd-eyes-open { display: none !important; }\n.pup.sp-cdino.pet .cd-eyes-happy, .pup.sp-cdino.vibe .cd-eyes-happy,\n.pup.sp-cdino.belly .cd-eyes-happy { display: inline !important; }\n\n.pup.sp-cdino.bow .cd-mouth-happy, .pup.sp-cdino.bow .cd-mouth-uwu,\n.pup.sp-cdino.dig .cd-mouth-happy, .pup.sp-cdino.dig .cd-mouth-uwu,\n.pup.sp-cdino.eat .cd-mouth-happy, .pup.sp-cdino.eat .cd-mouth-uwu,\n.pup.sp-cdino.tug .cd-mouth-happy, .pup.sp-cdino.tug .cd-mouth-uwu,\n.pup.sp-cdino.zoom .cd-mouth-happy, .pup.sp-cdino.zoom .cd-mouth-uwu,\n.pup.sp-cdino.dangle .cd-mouth-happy, .pup.sp-cdino.dangle .cd-mouth-uwu,\n.pup.sp-cdino.belly .cd-mouth-happy, .pup.sp-cdino.belly .cd-mouth-uwu { display: none !important; }\n.pup.sp-cdino.bow .cd-mouth-tongue, .pup.sp-cdino.dig .cd-mouth-tongue,\n.pup.sp-cdino.eat .cd-mouth-tongue, .pup.sp-cdino.tug .cd-mouth-tongue,\n.pup.sp-cdino.zoom .cd-mouth-tongue, .pup.sp-cdino.dangle .cd-mouth-tongue,\n.pup.sp-cdino.belly .cd-mouth-tongue { display: inline !important; }\n\n.pup.sp-cdino.sad .cd-mouth-happy, .pup.sp-cdino.sad .cd-mouth-uwu, .pup.sp-cdino.sad .cd-mouth-tongue { display: none !important; }\n.pup.sp-cdino.sad .cd-mouth-sad, .pup.sp-cdino.sad .cd-brows-sad { display: inline !important; }\n\n.pup.sp-cdino.nap .cd-upright { display: none !important; }\n.pup.sp-cdino.nap .cd-nap { display: inline !important; }\n\n/* Articulated Pivot Origins */\n.pup .cd-upright { transform-box: view-box; transform-origin: 64px 77px; }\n.pup .cd-head { transform-box: view-box; transform-origin: 64px 39px; }\n.pup .cd-tail { transform-box: view-box; transform-origin: 45px 60px; }\n.pup .cd-leg-front { transform-box: view-box; transform-origin: 53px 61px; }\n.pup .cd-leg-back { transform-box: view-box; transform-origin: 73px 61px; }\n.pup .cd-arm-front { transform-box: view-box; transform-origin: 51px 46px; }\n.pup .cd-arm-back { transform-box: view-box; transform-origin: 78px 48px; }\n.pup .cd-eyes-open { transform-box: view-box; transform-origin: 70px 24.5px; }\n.pup .cd-nap { transform-box: view-box; transform-origin: 64px 75px; }\n.pup .cd-nap-head { transform-box: view-box; transform-origin: 82px 70px; }\n\n/* Smooth 60fps Cartoon Movie Animations (Overlapping Action + Squash & Stretch!) */\n.pup.sp-cdino .cd-upright { animation: cdBreathe 2.4s ease-in-out infinite; }\n.pup.sp-cdino .cd-head { animation: cdHeadIdle 2.4s ease-in-out -0.25s infinite; }\n.pup.sp-cdino .cd-tail { animation: cdTailWag 1.35s ease-in-out infinite alternate; }\n.pup.sp-cdino .cd-eyes-open { animation: cdBlink 3.9s ease-in-out infinite; }\n.pup.sp-cdino .cd-arm-front { animation: cdArmIdle 2.4s ease-in-out infinite; }\n\n/* Smooth Walking Cycle */\n.pup.sp-cdino.walk .cd-upright { animation: cdWalkBody .52s ease-in-out infinite; }\n.pup.sp-cdino.walk .cd-head { animation: cdWalkHead .52s ease-in-out -0.07s infinite; }\n.pup.sp-cdino.walk .cd-leg-front { animation: cdLegSwingA .52s ease-in-out infinite; }\n.pup.sp-cdino.walk .cd-leg-back { animation: cdLegSwingB .52s ease-in-out infinite; }\n.pup.sp-cdino.walk .cd-arm-front { animation: cdArmSwingA .52s ease-in-out infinite; }\n.pup.sp-cdino.walk .cd-arm-back { animation: cdArmSwingB .52s ease-in-out infinite; }\n.pup.sp-cdino.walk .cd-tail { animation: cdTailFast .32s ease-in-out infinite alternate; }\n\n/* Energetic Running & Zoomie Cycle */\n.pup.sp-cdino.run .cd-upright { animation: cdRunBody .30s ease-in-out infinite; }\n.pup.sp-cdino.run .cd-head { animation: cdRunHead .30s ease-in-out -0.05s infinite; }\n.pup.sp-cdino.run .cd-leg-front { animation: cdLegRunA .30s ease-in-out infinite; }\n.pup.sp-cdino.run .cd-leg-back { animation: cdLegRunB .30s ease-in-out infinite; }\n.pup.sp-cdino.run .cd-arm-front { animation: cdArmSwingA .30s ease-in-out infinite; }\n.pup.sp-cdino.run .cd-arm-back { animation: cdArmSwingB .30s ease-in-out infinite; }\n.pup.sp-cdino.run .cd-tail { animation: cdTailFast .19s ease-in-out infinite alternate; }\n.pup.sp-cdino.zoom .cd-upright, .pup.sp-cdino.zoom .cd-head,\n.pup.sp-cdino.zoom .cd-leg-front, .pup.sp-cdino.zoom .cd-leg-back,\n.pup.sp-cdino.zoom .cd-arm-front, .pup.sp-cdino.zoom .cd-arm-back { animation-duration: .20s !important; }\n\n/* Sitting Pose (plops down happily with stubby legs kicked slightly forward!) */\n.pup.sp-cdino.sit .cd-upright { animation: cdSitBreathe 2.3s ease-in-out infinite; }\n.pup.sp-cdino.sit .cd-leg-front { transform: translate(3px, 1px) rotate(-42deg); }\n.pup.sp-cdino.sit .cd-leg-back { transform: translate(2px, 1px) rotate(-32deg); }\n.pup.sp-cdino.sit .cd-head { animation: cdHeadTilt 2.8s ease-in-out infinite; }\n.pup.sp-cdino.sit .cd-tail { animation: cdTailWag 0.9s ease-in-out infinite alternate; }\n\n/* Petted / High-Five Thumbs-Up / Vibing */\n.pup.sp-cdino.pet .cd-upright, .pup.sp-cdino.paw .cd-upright, .pup.sp-cdino.vibe .cd-upright { animation: cdHappyBounce .44s ease-in-out infinite alternate !important; }\n.pup.sp-cdino.pet .cd-arm-back, .pup.sp-cdino.paw .cd-arm-back, .pup.sp-cdino.vibe .cd-arm-back { animation: cdThumbWave .34s ease-in-out infinite alternate !important; }\n.pup.sp-cdino.pet .cd-tail, .pup.sp-cdino.paw .cd-tail, .pup.sp-cdino.vibe .cd-tail { animation: cdTailFast .18s ease-in-out infinite alternate !important; }\n\n/* Playful / Eating / Bow / Dig / Tug / Dangle / Belly / Sad / Nap */\n.pup.sp-cdino.bow .cd-upright, .pup.sp-cdino.eat .cd-upright, .pup.sp-cdino.dig .cd-upright { animation: cdPlayHop .28s ease-in-out infinite alternate; }\n.pup.sp-cdino.eat .cd-head { animation: cdChomp .20s ease-in-out infinite alternate; }\n.pup.sp-cdino.dig .cd-arm-front { animation: cdArmSwingA .18s linear infinite; }\n.pup.sp-cdino.dig .cd-arm-back { animation: cdArmSwingB .18s linear infinite; }\n.pup.sp-cdino.tug .cd-upright { animation: pupShake .14s linear infinite alternate; }\n.pup.sp-cdino.dangle .cd-upright { transform-origin: 64px 12px; animation: pupDangle .34s ease-in-out infinite alternate; }\n.pup.sp-cdino.dangle .cd-leg-front { animation: cdLegRunA .22s ease-in-out infinite; }\n.pup.sp-cdino.dangle .cd-leg-back { animation: cdLegRunB .22s ease-in-out infinite; }\n.pup.sp-cdino.dangle .cd-arm-front { animation: cdArmSwingA .22s ease-in-out infinite; }\n.pup.sp-cdino.belly .cd-upright { transform-origin: 64px 44px; transform: translateY(10px) rotate(180deg); animation: none; }\n.pup.sp-cdino.belly .cd-leg-front { animation: cdLegRunA .26s ease-in-out infinite; }\n.pup.sp-cdino.belly .cd-leg-back { animation: cdLegRunB .26s ease-in-out infinite; }\n.pup.sp-cdino.sad .cd-head { animation: none; transform: rotate(9deg) translateY(2px); }\n.pup.sp-cdino.sad .cd-tail { animation: none; transform: rotate(16deg); }\n.pup.sp-cdino.nap .cd-nap { animation: cdNapBreathe 2.3s ease-in-out infinite; }\n.pup.sp-cdino.nap .cd-nap-head { animation: cdNapHead 2.3s ease-in-out -0.3s infinite; }\n.pup.sp-cdino.stretch .cd-upright { animation: none; transform: scale(0.92, 1.10); }\n.pup.sp-cdino.chubby .cd-upright { transform: scale(1.08, 1.02); }\n.pup.sp-cdino.land-squash .cd-upright { animation: none; transform: scale(1.24, 0.76) translateY(5px); transition: transform 0.08s ease-out; }\n.pup.sp-cdino.photo .cd-upright, .pup.sp-cdino.photo .cd-head, .pup.sp-cdino.photo .cd-tail,\n.pup.sp-cdino.photo .cd-arm-back, .pup.sp-cdino.photo .cd-eyes-open { animation: none !important; transform: none !important; }\n\n@keyframes cdBreathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.026, 0.978); } }\n@keyframes cdSitBreathe { 0%, 100% { transform: translateY(4px) scale(1.02, 0.98); } 50% { transform: translateY(4.5px) scale(1.045, 0.96); } }\n@keyframes cdHeadIdle { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(1.1px) rotate(1.6deg); } }\n@keyframes cdHeadTilt { 0%, 42%, 100% { transform: rotate(0deg); } 58%, 82% { transform: rotate(-7.5deg); } }\n@keyframes cdArmIdle { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-6deg); } }\n@keyframes cdTailWag { from { transform: rotate(-8deg); } to { transform: rotate(10deg); } }\n@keyframes cdTailFast { from { transform: rotate(-16deg); } to { transform: rotate(17deg); } }\n@keyframes cdBlink { 0%, 91%, 100% { transform: scaleY(1); } 94.5% { transform: scaleY(0.08); } 97.5% { transform: scaleY(1); } }\n@keyframes cdWalkBody {\n  0%, 100% { transform: translateY(0px) scale(1.03, 0.97) rotate(-1.5deg); }\n  25% { transform: translateY(-4.2px) scale(0.975, 1.035) rotate(1.5deg); }\n  50% { transform: translateY(0px) scale(1.03, 0.97) rotate(2.2deg); }\n  75% { transform: translateY(-4.2px) scale(0.975, 1.035) rotate(-0.8deg); }\n}\n@keyframes cdWalkHead {\n  0%, 100% { transform: translateY(0.8px) rotate(-2deg); }\n  50% { transform: translateY(-1.8px) rotate(3deg); }\n}\n@keyframes cdRunBody {\n  0%, 100% { transform: translateY(0px) scale(1.06, 0.94) rotate(5deg); }\n  50% { transform: translateY(-6.2px) scale(0.95, 1.06) rotate(8.5deg); }\n}\n@keyframes cdRunHead {\n  0%, 100% { transform: translateY(0px) rotate(-2deg); }\n  50% { transform: translateY(-2.4px) rotate(4deg); }\n}\n@keyframes cdLegSwingA {\n  0%, 100% { transform: rotate(-25deg) translateY(-1.5px); }\n  50% { transform: rotate(24deg) translateY(0px); }\n}\n@keyframes cdLegSwingB {\n  0%, 100% { transform: rotate(24deg) translateY(0px); }\n  50% { transform: rotate(-25deg) translateY(-1.5px); }\n}\n@keyframes cdLegRunA {\n  0%, 100% { transform: rotate(-36deg) translateY(-2.5px); }\n  50% { transform: rotate(34deg) translateY(0px); }\n}\n@keyframes cdLegRunB {\n  0%, 100% { transform: rotate(34deg) translateY(0px); }\n  50% { transform: rotate(-36deg) translateY(-2.5px); }\n}\n@keyframes cdArmSwingA {\n  0%, 100% { transform: rotate(22deg); }\n  50% { transform: rotate(-22deg); }\n}\n@keyframes cdArmSwingB {\n  0%, 100% { transform: rotate(-20deg); }\n  50% { transform: rotate(22deg); }\n}\n@keyframes cdHappyBounce {\n  from { transform: translateY(0px) scale(1.03, 0.97) rotate(-2.5deg); }\n  to { transform: translateY(-4.5px) scale(0.98, 1.03) rotate(3deg); }\n}\n@keyframes cdThumbWave {\n  from { transform: rotate(-9deg); }\n  to { transform: rotate(11deg); }\n}\n@keyframes cdPlayHop {\n  from { transform: translateY(0px) scale(1.06, 0.94) rotate(-3deg); }\n  to { transform: translateY(-5.5px) scale(0.96, 1.05) rotate(3.5deg); }\n}\n@keyframes cdChomp {\n  from { transform: rotate(4deg) translateY(1px); }\n  to { transform: rotate(15deg) translateY(4px); }\n}\n@keyframes cdNapBreathe {\n  0%, 100% { transform: scale(1, 1); }\n  50% { transform: scale(1.028, 0.972); }\n}\n@keyframes cdNapHead {\n  0%, 100% { transform: translateY(0px); }\n  50% { transform: translateY(1.2px); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #pupLayer *, #pupFx *, .pupGecko { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }\n}\n@media print {\n  :host { display: none !important; }\n}\n";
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
  var transformBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge pupTransformBadge', id: 'pupTransformBadge',
    title: 'Transform between Vehicle/Jet mode & Robot mode (or press X)', 'aria-label': 'Transform vehicle mode', text: '🔄 Transform'
  });
  var normalBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge pupNormalBadge', id: 'pupNormalBadge',
    title: 'Turn selected pet back to normal', 'aria-label': 'Turn back to normal', text: '✕ Normal'
  });
  var focusBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge', id: 'pupFocusBadge',
    title: 'Focus timer (click to open menu)', 'aria-label': 'Focus timer'
  });

  var backdrop = el('div', { cls: 'pupBackdrop', id: 'pupBackdrop', hidden: true, 'aria-hidden': 'true' });
  var dock = el('div', { cls: 'pupDock' }, [btn, heroBadge, transformBadge, normalBadge, focusBadge]);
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
    ['elephant', '🐘 Elephant'],
    ['tortoise', '🐢 Tortoise'],
    ['dino', '🦖 Dino (3D)'],
    ['cdino', '🦕 Cartoon Dino']
  ];
  var SPECIES_BREEDS = {
    dog: [
      ['corgi', 'Corgi'],
      ['shiba', 'Shiba Inu'],
      ['golden', 'Golden Retriever'],
      ['husky', 'Siberian Husky'],
      ['malamute', 'Alaskan Malamute'],
      ['samoyed', 'Samoyed (Fluffy White)'],
      ['collie', 'Border Collie'],
      ['beagle', 'Beagle (Tricolor)'],
      ['jackrussell', 'Jack Russell Terrier'],
      ['gsd', 'German Shepherd'],
      ['frenchie', 'French Bulldog'],
      ['chihuahua', 'Chihuahua'],
      ['poodle', 'Toy Poodle'],
      ['dachshund', 'Dachshund'],
      ['pug', 'Pug'],
      ['dalmatian', 'Dalmatian']
    ],
    cat: [
      ['bsh', 'British Shorthair'],
      ['blackscarf', 'Black Cat (Red Scarf) 🧣'],
      ['tuxedo', 'Tuxedo Cat'],
      ['munchkin', 'Munchkin'],
      ['siamese', 'Siamese'],
      ['ragdoll', 'Ragdoll'],
      ['bengal', 'Bengal Leopard'],
      ['russianblue', 'Russian Blue'],
      ['snowshoe', 'Snowshoe'],
      ['scottish', 'Scottish Fold'],
      ['mainecoon', 'Maine Coon'],
      ['persian', 'Persian'],
      ['sphynx', 'Sphynx'],
      ['tabby', 'Orange Tabby'],
      ['calico', 'Calico']
    ],
    monkey: [['capuchin', 'Capuchin'], ['macaque', 'Macaque'], ['goldenm', 'Golden Monkey'], ['chimp', 'Chimp']],
    elephant: [['grey', 'Baby Grey'], ['blueberry', 'Blueberry'], ['dumbo', 'Pink Dumbo'], ['goldene', 'Golden']],
    tortoise: [
      ['tgreen', 'Leafy Green 🐢'],
      ['sulcata', 'Golden Sulcata'],
      ['cherry', 'Cherry-Head'],
      ['star', 'Indian Star'],
      ['tmint', 'Pastel Mint']
    ],
    dino: [
      ['dinoyellow', 'Classic Yellow 🦖'],
      ['dinopout', 'Pouty Dino 🥺'],
      ['dinoderp', 'Silly Tongue 😛'],
      ['dinomint', 'Pastel Mint Dino'],
      ['dinopink', 'Strawberry Dino']
    ],
    cdino: [
      ['cdclassic', 'Classic Green 🦕'],
      ['cdmint', 'Kawaii Mint :3 🦖'],
      ['cdblue', 'Sky Blue Dino 💙'],
      ['cdpink', 'Peach Pink Dino 🌸'],
      ['cdlavender', 'Lavender Dino 💜']
    ]
  };
  var LEGACY_BREED_MAP = { black: 'pug', blue: 'bsh', white: 'persian' };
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
    elephant: { label: 'Ellie', hero: 'Elephant', emoji: '🐘', calls: ['Pffrrt! 🐘', 'Toot toot!', 'Bwaaah!'], happyCalls: ['Toot! ♥', 'Pffrt!', '♥'], snd: 'trumpet' },
    tortoise: { label: 'Torty', hero: 'Tortoise', emoji: '🐢', calls: ['Slow & steady! 🐢', 'Lettuce? 🥬', 'Boop!'], happyCalls: ['Happy shell ♥', 'Boop! ♥', '🥬✨'], snd: 'squeak' },
    dino: { label: 'Dino', hero: 'Dino', emoji: '🦖', calls: ['Rawr~ 🦖', 'Bleh! 😛', 'Hungry~ 🍗', 'Hehe! 💛'], happyCalls: ['Yay! 💛', 'Bleh! 😛♥', 'Rawr ♥'], snd: 'dino' },
    cdino: { label: 'Dino', hero: 'Dino', emoji: '🦕', calls: ['Rawr! 🦕', 'Yay! 👍', 'Chomp~ 🍉', 'Hehe! 💚'], happyCalls: ['👍💚', 'Yay! ✨', 'Rawr ♥'], snd: 'dino' }
  };

  var MARVEL_HERO_KEYS = ['ironman', 'hulk', 'thor', 'cap', 'spidey', 'venom', 'falcon', 'hawkeye', 'blackwidow', 'antman', 'moonknight', 'wolverine', 'strange', 'panther', 'shangchi', 'scarletwitch', 'mrfantastic', 'invisiblewoman', 'humantorch', 'thing'];
  var DC_HERO_KEYS = ['superman', 'batman', 'wonderwoman', 'flash', 'aquaman', 'cyborg', 'greenlantern'];
  var BEN10_KEYS = ['ulthumungousaur', 'ultswampfire', 'ultechoecho', 'ultbigchill', 'ultspidermonkey', 'ultcannonbolt', 'ultwaybig', 'ultwildmutt'];
  var TFP_AUTOBOT_KEYS = ['optimus', 'bumblebee', 'arcee', 'bulkhead'];
  var TFP_DECEPTICON_KEYS = ['megatron', 'starscream', 'soundwave'];
  var TFP_KEYS = TFP_AUTOBOT_KEYS.concat(TFP_DECEPTICON_KEYS);
  var HERO_KEYS = MARVEL_HERO_KEYS.concat(DC_HERO_KEYS);
  var FF4_KEYS = ['mrfantastic', 'invisiblewoman', 'humantorch', 'thing'];
  var MARVEL_VILLAIN_KEYS = ['doom', 'ultron', 'thanos', 'galactus', 'loki', 'surtur', 'carnage'];
  var DC_VILLAIN_KEYS = ['joker', 'darkseid', 'doomsday'];
  var VILLAIN_KEYS = MARVEL_VILLAIN_KEYS.concat(DC_VILLAIN_KEYS);

  var SUPER_OUTFITS = {
    // Marvel Heroes
    ironman:       { name: 'Iron Man',        short: '🔴 Iron Man',     btn: '⚡ Unibeam',     scale: 1,    fly: true,  villain: false, dc: false },
    hulk:          { name: 'Hulk',            short: '💚 Hulk',         btn: '💥 Smash',       scale: 1.65, fly: false, villain: false, dc: false },
    thor:          { name: 'Thor',            short: '⚡ Thor',         btn: '⚡ Bifrost',     scale: 1,    fly: false, villain: false, dc: false },
    cap:           { name: 'Capt. America',   short: '🛡️ Cap',          btn: '🛡️ Shield',      scale: 1,    fly: false, villain: false, dc: false },
    spidey:        { name: 'Spider-Man',      short: '🕸️ Spidey',       btn: '🕸️ Swing',       scale: 1,    fly: false, villain: false, dc: false },
    venom:         { name: 'Venom',           short: '🕷️ Venom',        btn: '🕷️ Symbiote',    scale: 1.52, fly: false, villain: false, dc: false },
    falcon:        { name: 'Falcon',          short: '🦅 Falcon',       btn: '🦅 Redwing Dive',scale: 1,    fly: true,  villain: false, dc: false },
    hawkeye:       { name: 'Hawkeye',         short: '🏹 Hawkeye',      btn: '🏹 Trick Arrows',scale: 1,    fly: false, villain: false, dc: false },
    blackwidow:    { name: 'Black Widow',     short: '🕷️ B. Widow',     btn: '⚡ Widow Bite',  scale: 1,    fly: false, villain: false, dc: false },
    antman:        { name: 'Ant-Man',         short: '🐜 Ant-Man',      btn: '🐜 Pym Shift',   scale: 1,    fly: false, villain: false, dc: false },
    moonknight:    { name: 'Moon Knight',     short: '🌙 Moon Knt',     btn: '🌙 Crescent',    scale: 1,    fly: false, villain: false, dc: false },
    wolverine:     { name: 'Wolverine',       short: '⚔️ Wolverine',    btn: '⚔️ Snikt!',      scale: 1,    fly: false, villain: false, dc: false },
    strange:       { name: 'Doctor Strange',  short: '🔮 Dr Strange',   btn: '🌀 Portal',      scale: 1,    fly: true,  villain: false, dc: false },
    panther:       { name: 'Black Panther',   short: '🐆 Panther',      btn: '💜 Kinetic',     scale: 1,    fly: false, villain: false, dc: false },
    shangchi:      { name: 'Shang-Chi',       short: '🟠 Shang-Chi',    btn: '🟠 10 Rings',    scale: 1,    fly: false, villain: false, dc: false },
    scarletwitch:  { name: 'Scarlet Witch',   short: '🔮 Scarlet W.',   btn: '🔴 Chaos Magic', scale: 1,    fly: true,  villain: false, dc: false },
    mrfantastic:   { name: 'Mr. Fantastic',   short: '4️⃣ Mr. Fant.',    btn: '🌀 Elastic',     scale: 1,    fly: false, villain: false, dc: false },
    invisiblewoman:{ name: 'Invisible Woman', short: '💠 Invis. Woman', btn: '🛡️ Force Field', scale: 1,    fly: false, villain: false, dc: false },
    humantorch:    { name: 'Human Torch',     short: '🔥 Human Torch',  btn: '☀️ Supernova',   scale: 1,    fly: true,  villain: false, dc: false },
    thing:         { name: 'The Thing',       short: '🪨 The Thing',    btn: '💥 Clobberin\'',scale: 1.58, fly: false, villain: false, dc: false },
    // DC Heroes (Justice League)
    superman:      { name: 'Superman',        short: '🦸 Superman',     btn: '🔥 Heat Vision', scale: 1.06, fly: true,  villain: false, dc: true },
    batman:        { name: 'Batman',          short: '🦇 Batman',       btn: '🦇 Bat-Swarm',   scale: 1.02, fly: false, villain: false, dc: true },
    wonderwoman:   { name: 'Wonder Woman',    short: '⭐ Wonder W.',    btn: '✨ Golden Lasso', scale: 1.02, fly: false, villain: false, dc: true },
    flash:         { name: 'The Flash',       short: '⚡ The Flash',    btn: '⚡ Speed Force', scale: 1,    fly: false, villain: false, dc: true },
    aquaman:       { name: 'Aquaman',         short: '🔱 Aquaman',      btn: '🌊 Tidal Wave',  scale: 1.04, fly: false, villain: false, dc: true },
    cyborg:        { name: 'Cyborg',          short: '🦾 Cyborg',       btn: '🔊 Sonic Cannon',scale: 1.08, fly: true,  villain: false, dc: true },
    greenlantern:  { name: 'Green Lantern',   short: '💚 G. Lantern',   btn: '💚 Construct',   scale: 1,    fly: true,  villain: false, dc: true },
    // Marvel Villains
    doom:          { name: 'Doctor Doom',     short: '🟢 Dr Doom',      btn: '⚡ Latveria',    scale: 1.08, fly: true,  villain: true,  dc: false },
    ultron:        { name: 'Ultron',          short: '🤖 Ultron',       btn: '🔴 Drones',      scale: 1.08, fly: true,  villain: true,  dc: false },
    thanos:        { name: 'Thanos',          short: '🟣 Thanos',       btn: '🫰 THE SNAP',    scale: 1.55, fly: false, villain: true,  dc: false },
    galactus:      { name: 'Galactus',        short: '🌌 Galactus',     btn: '🪐 Devour',      scale: 2.05, fly: true,  villain: true,  dc: false },
    loki:          { name: 'Loki',            short: '🐍 Loki',         btn: '✨ Illusions',   scale: 1.02, fly: false, villain: true,  dc: false },
    surtur:        { name: 'Surtur',          short: '🔥 Surtur',       btn: '🗡️ Ragnarok',    scale: 1.92, fly: false, villain: true,  dc: false },
    carnage:       { name: 'Carnage',         short: '🩸 Carnage',      btn: '🩸 Max Carnage', scale: 1.32, fly: false, villain: true,  dc: false },
    // DC Villains
    joker:         { name: 'The Joker',       short: '🃏 Joker',        btn: '🃏 Laugh Bomb',  scale: 1.02, fly: false, villain: true,  dc: true },
    darkseid:      { name: 'Darkseid',        short: 'Ω Darkseid',      btn: '🔴 Omega Beams', scale: 1.72, fly: true,  villain: true,  dc: true },
    doomsday:      { name: 'Doomsday',        short: '🦴 Doomsday',     btn: '🌋 Extinction',  scale: 1.75, fly: false, villain: true,  dc: true },
    // Ben 10: Ultimate Aliens (All 8 Iconic Ultimatrix Forms!)
    ulthumungousaur: { name: 'Ultimate Humungousaur', short: '🦖 Ult. Humung.',   btn: '🚀 Bio-Missiles',  scale: 1.88, fly: false, villain: false, dc: false, ben10: true },
    ultswampfire:    { name: 'Ultimate Swampfire',    short: '💙 Ult. Swampfire', btn: '🔥 Blue Napalm',   scale: 1.18, fly: false, villain: false, dc: false, ben10: true },
    ultechoecho:     { name: 'Ultimate Echo Echo',    short: '🔊 Ult. Echo Echo', btn: '💿 Sonic Doom',    scale: 1.0,  fly: true,  villain: false, dc: false, ben10: true },
    ultbigchill:     { name: 'Ultimate Big Chill',    short: '🦋 Ult. Big Chill', btn: '❄️🔥 Freeze Flame',scale: 1.06, fly: true,  villain: false, dc: false, ben10: true },
    ultspidermonkey: { name: 'Ultimate Spidermonkey', short: '🦍 Ult. Spiderm.',  btn: '🕸️ Quad-Web Slam', scale: 1.48, fly: false, villain: false, dc: false, ben10: true },
    ultcannonbolt:   { name: 'Ultimate Cannonbolt',   short: '⚙️ Ult. Cannonbolt',btn: '⚡ Spiked Pinball',scale: 1.32, fly: false, villain: false, dc: false, ben10: true },
    ultwaybig:       { name: 'Ultimate Way Big',      short: '🌟 Ult. Way Big',   btn: '⚡ Cosmic Ray',    scale: 2.15, fly: false, villain: false, dc: false, ben10: true },
    ultwildmutt:     { name: 'Ultimate Wildmutt',     short: '🐺 Ult. Wildmutt',  btn: '🔊 Feral Roar',    scale: 1.24, fly: false, villain: false, dc: false, ben10: true },
    // Transformers: Prime (7 Iconic Autobots & Decepticons with Car & Plane Alt-Modes!)
    optimus:         { name: 'Optimus Prime',         short: '🚛 Optimus Prime',  btn: '🗡️ Star Saber',    scale: 1.56, fly: false, villain: false, dc: false, tfp: true, decepticon: false, altMode: 'car',   altLabel: '🚛 Truck Mode' },
    bumblebee:       { name: 'Bumblebee',             short: '🐝 Bumblebee',      btn: '⚡ Stinger Drift', scale: 1.04, fly: false, villain: false, dc: false, tfp: true, decepticon: false, altMode: 'car',   altLabel: '🚗 Car Mode' },
    arcee:           { name: 'Arcee',                 short: '🏍️ Arcee',          btn: '⚔️ Energon Dash',  scale: 0.96, fly: false, villain: false, dc: false, tfp: true, decepticon: false, altMode: 'car',   altLabel: '🏍️ Bike Mode' },
    bulkhead:        { name: 'Bulkhead',              short: '🟢 Bulkhead',       btn: '⛓️ Wrecking Ball', scale: 1.62, fly: false, villain: false, dc: false, tfp: true, decepticon: false, altMode: 'car',   altLabel: '🚙 SUV Mode' },
    megatron:        { name: 'Megatron',              short: '🟣 Megatron',       btn: '☄️ Fusion Cannon', scale: 1.68, fly: true,  villain: false, dc: false, tfp: true, decepticon: true,  altMode: 'plane', altLabel: '🛸 Jet Mode' },
    starscream:      { name: 'Starscream',            short: '✈️ Starscream',     btn: '🚀 Null-Ray Dive', scale: 1.12, fly: true,  villain: false, dc: false, tfp: true, decepticon: true,  altMode: 'plane', altLabel: '✈️ Jet Mode' },
    soundwave:       { name: 'Soundwave',             short: '📡 Soundwave',      btn: '🌀 GroundBridge',  scale: 1.10, fly: true,  villain: false, dc: false, tfp: true, decepticon: true,  altMode: 'plane', altLabel: '📡 UAV Mode' }
  };

  function spMetaOf(sp) { return SPECIES_META[sp] || SPECIES_META.dog; }
  function isSuper(o) { return !!(o && SUPER_OUTFITS[o]); }

  // Embedded high-res 3D transparent Dino sprites (5 core poses + 8-frame smooth movie walk cycle!)
  var DINO_SPRITES = {"pout": "data:image/webp;base64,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", "tongue": "data:image/webp;base64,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", "wave": "data:image/webp;base64,UklGRqQhAABXRUJQVlA4WAoAAAAQAAAAnQAAzwAAQUxQSDsLAAABoEVteynK+f4kY3tq27Zt27Zt27Ztd1y7XbY7qN0OT/7kuziYnb2TXkfEBKCJxhm07r/gBvucct09Tw4fPfKZB24875BtlhmK1s4Kim2cAOi+2AE3vjJ+KqdXf3n71gMXsQCsKZJYA2CefR/6jm3GoKqhtaqGyNbxk6vW6wEYWxyxAGY/5IUpJKleY+R0x+A9SX535dIAbFksYDZ44D+SqiGy+hh8IMOwTQAx5bCCLru8SVI1Mn3wJF/dArBSBrHAth+RQSPrqoEctgRgSmCBVceQGljrEDjt7K5w+XPof12kBtZeyfeWhJW8icF6nzMqmxg9J+4JIzkzwPGkZ1OVvAAi+bLoegdjYHOj8i4nJlcWQ1+mj2x0Cx+xRvJkMden9Gx6C++FlRwZzPk1PZvveR1chowM/JyeOfQ8Di47Yt0oemYx+rgebG4srmELMxniLzOJyYvF7vTMpueTsFkxmGdiiPmg5y6wGRFrX6QyoyH8PNCYfDjsS8+sKi+FzYYxg34KIS8xTJlfbC4czqIys8q7kQuRIb/HkBsGv6jYPDicRGV2lXchD4Ie42LIT4yT54DJgcP2VGbY8xzYHBiMiFkKHN8T0jyD2SYz5oiB28A1z2F/KrOs8SnY5hk8k6vIKXPCNE0w4DfGPNHzaLimWazHyEwr3zHSNIcz6HPFGBaBaZjBcGq2PE+Ea5agxziGbCnfMtIsg4U9Y7YY/YIwjbLYnIH59jwKrlEOx9NnTDkcplEWd2QtctJsME0SvEjNGJW7wDVI4D5nyJmPd8I2atDvjDkLHNsd0hyD+TVvjFwZtjkWyzHznufANWldhrwpX4M0aWtq3iKnzAXTGIc9c0fljnANOoQ+c543wjbouOwFfurQoNOzFzltPpjmnJM9KneEa86F+fO8ukkX5U/5MuR/TOSvfSEJjJXSxcVgOmasNe0Yg6QOF+SPgZvBdkgAQNqwwNxrd4UkOK8AnofAdUQw353XzQwDMRZLPDSRz3dJcXYRLuqQSO9vyS+HwAE4eAqpXBm2utOLcDtsBywO59RpHG3Qc+YzSR817ARX3clFuL9DYt6KysBXRn4/kSGSyr1THFcA5WMdEen7OyMZSDKQZOBmsNUdUYQHO+KwIQNJqoZIkpE6j7HWWWcqOaAAnrd3wGDucbGNDgbdBpU77EktwEVwbRkz6DMGTg9/X2rQZmfdfcXcFVhsXYSD27N4mp7THTnpN5L8oJJ1GLIXuCFsGxa707PCSAbv/a+VLM+Yu8iW+WBaGRnyWwhVMEZS+WQFBvMrY+YCv+sKaWVxN5WVB25QyaA/suf5KCwAWKxDZeXKN20FAvc5Q/YOhQMgttMHKUJcHVUaDKdmji3zwwBwOJPKypXXw1bhcBl93jS+CgFgsZJqrC5wHaloe2rmuD8cYKT/twxMuTRMFQZzTmPMWYy/9oNArBlOZfWBP/aCVAEx7zDkzPNcOIjD9fRMqBwBg0odzqbPWAi/DxERi3PomdLzDLhqLJYIMWOeB8GKxVn0TBq5Emw1MPJy1Gwpn7fWAVfQM2ngF10gFTlsyWzFMHkB6Yxe91OZ1vNcOFQsxr0dNVPKvSBY8UN6Jo5+YdiqYLEBM6W8BuhznqcysXIYDKo3GEXNUuBRg/b+kgxMHbgubJIFpmrMEcnfSI1MrXzJGKS0OJE+U9TA9IHrwiYRKyPp8xRZQ+UIGKQ1MuNYhizVMeq0xWETwWKZSYxlUl4Ci+QOG00KsUQhjutpJB0cnqaWyHNzWKQXdPqAoUCeN8GiFkP+YSyP8p1uVurgZBMGFjeEf+aFQR0tnqaWx3MrWNTRYfUQWNwWngaHOhr0+ZLlaeFdcKijkU7DqCyt57DOVupgYB6kZ2k9X+whBjU06PQAPUvbwtf7wqCGBj2fpWdpPV8ZAIMaGvR/nZ6l9RzeGwY1NOj7Fj0LG5V3doZBDY10f4WehQ2BFwAGNRRrnqBnYZXxEBhBDcXhOnoW1vOvzWAFdXQ4k56F9Xx3QTjU0mFHepY1Ku/pDYdaWiz2XwhlCeSZgEUtxfT+nIFFVf65FYygluLwGD2LqvxsEVjU1OFYehbVc8xgONTUYAWvsSjKUV1hUVMxvT5nYEkD3+kNi7o6XEPPkobw8xywqKvFutGzLNwGDnUV0/MbalGUL8CithYXUFmY7cTVxmJpr7Eokf/MAKmNcS9TWdTA90x9LHagsqzKkTCoqZhuX8RQnGH1cTiYyuI8D6mJSO/xMZQm8F1A6uFwGJWljRzXoyYiXb+JoUBT5oCphcX2VJY3ck3YWhj7aiyR535wdbBYnYFFurwut9CXSDkKpgaCAb8ylihwbHdIOofNGVhmXQgmncXt0ZdJuR1cOnQbx1Amz4trsVyMLLNyFKQGR9IXKvCHXpB0D1ELFamLwiTr9ClDoajcEy7ZPP8xlsrz8hqszXIrR8Ak252hkliEwK+6QFKdQq2kjJETZ4FJdXlFE6eUgJErwaa6vpIYr/q3CMpt091YhfLxbRlK4HksXKrrK4ghzH8yfRmuSHdBBcrb8TS1BMr7YVMdOn0x/D2zvMtQhtGQVBszTo/n8Rj4A2MZ3kTyBSczdszzrS4y18QyBH5sIInchwwdCvx1TmD+qaX4uksynEvfEeX4hdEJK7KMgWN7pFucsQORU1aHs9iQoRATeiUznV6hthPCT2vDwWKr/w8Ol9OTjEoqt0InwGIbaiHG9qzB4W2QQcOf/Y202oqhEN90TWaxFgNj/O1uktfCotWmxfjMJRMM/CNGz4NxxE/PDRBpY4NivIv0Bo9wEscYi76CNi3WZCyC8mVIMitLtfDbmcVYQNpZsRjPwiSDYL1zZoYBRNCmweJkLMM9sOkgAAQdNZjfl8HzylrAOoPpmH1yKU6Fq8N0C4b+WYpDG9J7AkMJlLs2pOs3pdgCthHu0zIErtMQ+aAMkas2AsA71BKQy8I0QfBKESK5aDMMRhXCz9+UZwsxefZmWDxQiL+HQppxM30RfunXDIdLihA4rmdTTirEV52bsj+1CO9LMyy2K4LyFQiasT5DEYbBNMJgGZZQeT9sQ+aaypg/zxsbIhjwaxkugGuI/ZShBMc3BIIXqCXYuykWD5QgcHPYZjhcQp8/chmYphxWgMiJszbFYgtqHUKI1cQYNNZifE9IU1ZkrEEkGYN6r6qhtar3XiNrGviuoKEG83vGdBw/YSornfbjR4+PZ0ymHAbTEMHgP9IFftyn91zLb37gqVc/OPK1dz94/923Xh522yXH7bzqPH0ctqcm87wBtjGdv2RI5XkCqhfbYzxDutPgGgLgLWqqyJXFGWuds9ZIG2Ksc84agcXD1FTK/ZpjMDpZ5KRZYdBBEXTY4RT6dJvBNufZZIHfdId0ZHotdqKmilytSU8lU76OlBarMKZbOW9PwiQwWNAzJluxScOTeV4Gl0DQ7+carNykZ5NpPCiNmHcYEpHLN+nhZJGrwiaAxU3Rp4nUhWCaYnEDfZoQx/YVSbMWQ6pf+kGa4nAgNY3nyXBIatwYahLlixA01WDeiYwplN/3M5JEZNADU2NM4XkaXGMEvccyVBc9p64Bi7TS+bzvQgwxQTy6QQZLRt/ivarX0E4MqjGSVPKPjWCRCt33fTuQSjKqaojtqA8hqJ/CqxokMuQLth8iY1C2HTVywsVzwaKOs+11yy9kYNtRQ2Rg+y0bim0MBINPvei8c3bd5vhLP2Pbv77+3Is/TCP5+CDAoIZiAMz+iGf4/fURo17/i23fc+TqK6+22xmnLQJBgwXt973im5bfX7xopZkBDJ5/66M2BJxBPY21wKI7LTEjAMy++RkjPp384S5oX1BHAFZQOCBCFgAAsGEAnQEqngDQAD49HIpDoiGhISrTTEBAB4lmDbSqAAhO5E3LvQf3T9uvZtr/95/Ev9o5a+sfMc5z/6P3b/Cr1neYV+tH7BetL68fMt+y/7O+7N/pfVr/W/xs/xnyAfzb/JdZh+4vsAfyr/E/+z12v2/+C7+t/8b90PgL/nf9y/+HsAegB/2/YA/gHWjfhh+p/g+/GP9sPZPz2e8ZtNOXj34x7YPgM18v6v/yfDl1vO/n/B5rXxQfr3+y9gD+c/0v/z/5P2Cf+X/U+gP85/zP/l/zvwB/yn+pf8f/C+2p7Kv3C9h79aUSjAeXOqh/EdTGvoe6bDA98KBrfMJE/6Oy6EQPCU8BZxXS9bFMv+Ry7HX9CV9LsV4tIK0QVkD4/8Ahvpv+U7dU8TSseH+UjBV/MRUEFJTDu04cbVqcQfgkPTyNPGX2UL8ljl2i0jyGxctwcUxOVIcr78SiQVftzv7yGWYxjV2J/EwrZdBheBaaL3GAlH9M9vZYNhEv4dquSeHunv1RRNamRx387/IBXC9/sGvw2J28fUhjt9GTI8SZDvNhsDhRWMr3fdMB+OtewljjnKODLL5qV1wE4frVRK+O9qbvOmgPmI7OKzLOwPpTqFXRY+znzeDQ/FDnZmV6E77hzrqO60hgljJ16BnZzblgRm6gCgQKTU3+dMFZPsJ+OItlYSoEQYaDDkpBqe/p2Ro2oNYcoB0qshuEiW1FTnteTxJnMF0VmIz2XMMDMzWgL3Yj0dEpP3fN4W0G+QjcMhXiziYH2LYIE/12nfW5QZL4JbYzleqjLQ8bvWnalhCt0SsanoBZH5YMXvkYAboMaHFyBxG3HXtC7DxTJitKZaN0BJC8vb85P0SAyqqY/dhz+3aZ3VasB7BS+nZh9u0zr3MeDIPnTP526ZPb/be+A3uf+JDOpuix2BdkFHbfzMQXHEHQWGdBWDzWjcqglJae/V3VKFGGzRbZaTNMxxU+/vKWG0//Y34aA8NONTl4W3PfbpL86hmQ2lqGZAboEfVo/STmyi6Le+zDTdzO+esgtsCthdzR/rzTAAD+/tAdj/t1Y4UQIEt8W/mN/PO/4Mlsv8fzrJRchu6DctP1xq8rewrnN6cZF0DU1Hh/Hv8Tucz8/9/38E9j4ndvmRPtG8oXPx+zbmLbqpj/+NV1oGB1TV/6TbtafWesMfl84SKyJ/wAlf2pHJ5sJ/Yu36EgM65/4ul8co3yJgt1ud8tAEhAF9j9CTg6R7tIkLsTe+OCPulqOyQSk0F3d2j6CNsVy/K3UWv85tP3nS29SE/J7OgxCHQJVo5Np/t6plKLar43u9eKnM2qOSMDtuDBwn9Zv0p1v2dJ+FbYohlGtuQdtmHt3hcKYMkxc/yKIgV+3VD/sT2ucpl6B2FLJKnB0CT6aCZf4LwDPnsYcnGacJro0tsFqFUabj/OqZGgCDUMcd5s7HumzE0i3cgiOA9V/3MbpvxFHsQr5TUp8P14+GkfSJyQ/uB4asOQAE1w4exEYhpRt6KWvlIrIFMl9wvDHS94APZSO7lfHwmd96caeYR0Y+W/fFIs8zvWJ13wKYn1cPZZc3tB1EM+X1Xqhvu+twEpUTkS2pEJ3AaB/Z9/mGECZef7hpcRml4QJHadrveUDW9CGo5g4h6++mEobKw6QA+NdMVix44ARctxALJb/UOGQcVpTYqBPE702iW1gl7S0p659LvEKHBHeLqCp8ghni0vYsh97wK8fq7KNr4HakPrrPXX3Js6p6e/xUI/k5Kt/gopfEq+MRmNoCbTkqPJrSmAC4V7xbpc89ksZ/Mgui4orgoiWKESSyEM3iWxzA+NbLUmoY8zbGWEVCoq2aPsCVove+Ua1ZyT4+uNPh/IFGr6687gwJtLk17kEkdALHhD8EgkRdmqSvr9WrrDpVcAE6LEyXRcz4Dp8Sg0zcEidElvzSiUc4RAvjFmdir6YJn/TmN608e85ucDt5BPWpoLoyEc59otg2ih/fvz+PeFGJF6nEBNClOxDkQ84uP0IRwLsr3ynd57ivpXY3cNbdZ/lpyrlfNy33+UFcc+f8awfelzU/3PKJxF5E6IvLpUzh4nXRN58QJbEx2ggbORi3hTZv+e5BYsH3eM0SntpHKu+GDh8tZ82pwzRZZ5ZT7/whSnl3GcwCwhZ2Oc9uhR0bw3OTgMvZNfi4U+yf7i77moPsPLjQ+HcpNAHuG5f65phVfr9zZCmxqX+Xk++F2VcMcF+Ayi2fb3YNibc91qcMKaJ1/3cSVFDqVXzEG7xGbRnjE7/G1N3yKjrJmxLTw/0yVHC7zdBY03iA3S2eXnn5FVUnBOeyWrkKyKmPH7SF6BDkn/hyt+nuSzu2VLjmUjt5MxaHuEWtpo8HwOBGLvEkYNDEWru7Tu3eTlGmHYWOZc2GJ2xlwcnoL7PgCa/0QnaP+nY4UIkARAWbT2vKkyFiCLITboXq3DfClxHlmI6HZz+vL7zxmDY9nOSKKUjOZwQpSMzoVkwE/t+teJa9pj+0C+3WVVCg2gPPgzKNjIO+uyCfKigCEObAo2tCGnniJINyAZhu+skIIfAxByOZUVIsI30ki3xAAdstcLPYsOXIg1QRV0rhpH8R9SBEqg5vPlTnHZdFdjhqqKXQyyabaqfjcOjbbiIgLL+KAnh2Eqh4k4eFKCYiO8Tu+W6MEy0maqydOXoQpWrqqtVGD1pHgVFymk8qf4y8IBXeVoW9UVoABFJB6EqXNt3lqztG98BZeqGvpovDO9ygVsNmBF23B1yHj5rp7dJkkTLC6zTCLadQp2SnyZ+vVPEpIN9xV63Cu8IfZTL7r88KeTz15C9DTSVl3aIs0xFVGE0osLzaza45wJyAo50ydMReZ/kPLuT67LqUcAF+Ajvyg89QG94K79ZmaVxjX538sk5hc3v6lzqwBAmBMtH1zLtwdxKEf30EWzRCyJtHCXt8Pi/LFG0zH8Gj4orHozuPyB2Elgu+RK+Vjq/hJ62A2+XcKxvPPIfmu/pJ+PcbEL7POPW9mAa/iXIa6grb42FfUDou/+UfA8bclp8kXC7XL8Kh1y3XNAxnrc6GDDyQWVV5oT6VN+VGYP8VQzfBjsm+EDsE3eZ3jH9C2cBlOj0nXuHmGwjuIKm2OreVRxo2g2oTwSe+f00hRQbosAI8nnLpwXxPLXbHaX6f6Vbhcgbmk+JesXJ8Hh5FW0xsT9ZgEqwqidla6mMOTDM1zy9jEx9/ytex1uAki5Bm5EH5JegtJUGbXGw3ZWKFZ6Gn5QnH/5fmSfRYt8u3+h768Fy/OU5TG7bKyQ5aTUGe3RD5Fg4Ohx74XiIDtByRFGmEKsJw0MB3GCZGTlr3Tc2qb/n54QJtDP93L9kZR4XH7E7cAAMHat9SLcT2AGH4fVEp74BLjnnjsGs7voIn/3G2zXSB0fpeLrHy0tDlZP8bzq2/DdB6uCHzvVZgGtW6P0sTUIv3NoeHcm6r07gOpmnSMzf885spr6x8QZojBYeOn9t5kuWBpgdkkXl1T38fbChJ9680sQ0X6pcXt7hCnMG614chBunpnJ6acqAAObRlp+Zi9GJuwWz1k626b8DB0QioSPuFOrA9IcBKD/QkcZHBbPrZnaAyR92G0TfQP7xUZTlUHSTZGoxD9t/wkqea6Ppowg+UhvosAMa9VjBjq3urmTOBgq84iUbUfVKQoXo8o73rfdaouDaWSccqAaayxu86qzS9SgL4dm4f7uK/JAYnv2iYrPo1tiRgNCY9AKHyh9A+C+AG1h8iMUifgyTIPlF6FFzhoLCQxOD+PsXns4Roe876oB4fmn//mLDickU7gMSOlJ0iNOY8YJfb4q203fgoDzwYTeywlBjjg692c1nhnCXVoql6zDs4iKLQM/9bzee/ema8Jq+d4sQBYOOcDM6ZlRX5fdhoIW97IDLNUw77//rUpxyfyZkdPFygUkd8IMuH1DsxjZNZADa5x/UMYvqP6Anm5stlyczJMOf3bObBHClSBUAAvCeGPUQKBKy1WJYTmrKKY4i0pwVGTWT3b3UW7ojw5E6N8T8f3H/CHmdLcmUPk4AqX3m9DByl51dVHn9QnR0fg8g2yZ1C85MQI4Zofb6SGPrumDgfnM3ebozZWN8zQ9N+QQiy2vZYnwtNKVCtm5ps5m6GIzl9R3rWZ7ZQSzn+PRxXczwbqZ8f2ejC40Ili3GUpZUBTimHBkuadoNnl+nS9VVrT3ZtXOkMUfth/wlwReOEzsVZq8ZdxgjuSwClVKeufN2/d01gKOkDLoIN0YM2SklDnDC2fa/yVMPoPem2v2+SMt+BwrKpq2O25W7JuAi3QlQQ/cVIOScXg30VH6yZXmHAq2IsToQN/sKztZ29IOK7NPMJXjxxRItlufsTt7UyyvZAFfw26tsMGOwgJMTtpHb9sdo3HKsY7hR8Rd8NzRCp0VTEg6y21GAMghW/Frt+74PMaYV0WmvAyEthbKZk4CE/bQuRDjkbMwKX7iLGtUI2u+2X38x/7FreZIgmS6Tk9TuXgB0jaBPPJ9sQTBa9ehNaPPudZPeuvbO4JcNb+KGbfDOQ0qT5IXtOSJOsvTfny2Bnb69H0LQ+tQK0SO/XZeazgT9lBxKP64neqrMYkGFLQAeBuSP7Aa1blNEPJTfefNsrAva+zj7/0FX2Ki7pNKobfHVA5RBvd2N4bCafyOz0lLGvz/2qwx/sP35UJNpmTMAdbDKeFuAUsf8y852an0A632HZAhVbZTCGyhl+T31jmdpAYWv8mSYU328o5sfK67kz9KVwWLwzVS97zP3Fuk1BF29mTbV2xwakfu+7pJ6yyEYkRWlF/MoVbvhHEzL9uT+ETrNXMGmd5im6ApdjhBbfznUd9FEpKYmDKCzjG/OOr7r72HoesOEUPYSer5/uPOgrZs2Uig15vOwGr+zzBr6KYBTpHd496RKctol7xJ3/RTSwW1UhP31H0YY/kEy1lgR/s3rjLZDIBjgZfyGOJHyHm1CrzMpOyYko8+vNEkoe6wsg7UrsZWgnFHqmInbNy4BQdDStS6AmBCm7wIla2/PYS+bZJrjMSFdwwY1CFE5orUqC3G7DFKzly4nxR8y9nZTstk2EP3H1fT1anBZq5OUKfzDtJfcwucEeBMPBAt22OoQPjnWrMvQArSGCcC1kdDEwwOZIGcaYr7q+PWYw+YyoYoxXA0HYrqmO6VZ0QRaJ9H69v9wL//9+rf/35G//99sYCVRUu/iAk/xmQCyWgAa6Mosli1Up7ObCLw3JJPEMCKQnGnIn57yIFQU12OWQuUvCxcNGCjlXMAvs4vFMqF0C1YywoQpzA6bAFCemQYh7VR4dzg57riBlmcCWVCbMV6D4yI5UwgroiwqpNEsQtL1EfN0MObdhqE0qeRwVAl7Pqq1Yi/JQ5hx5qbWKqeq/OXC/eukZYeKrD9gNx3pRMuiYnU+Cudtc40YSxrIx246AZu4+6+inLrToXwbBfPLghpeFFIcNkxF5ySq+hVc4NK2LCm4j1ueeE527FCpLQWXK1J5I9F7ntp5HH1nUUS2tydhSLiOudOYcm6BpMvKfotgS/pk4AAqC+NxhhuGBThbboGbfBo4q6yk9la6KV+8e8AX+iGLP1MqfgVlKNWDbXtCCM2VjwlCvcNRluMGnyOLA74SXg2iZ0qz9DQ9HPPqryo1RJpkg/5Je6NBPK9DycpRtVUMeD0WmyX1CWrdYmRZ79+FwnJQWiNGsw8HmJQqHsg7E3CJ8jFAfrAIQR8f7dF8BsKSZyN8Gps6ojPYrcJIaAhuvbOT0C1G8CcwT6qF00yKxvRF8DAuiJ/QBAI0PeklQcVF/4cOZEMYm1DI2GDC8scirBUHFAwN5g+oez2/PBhr6GVeV75aTEMQt+yv9+wLhdhT/Ic4G+zXk4eqfj8Nrviswmuhmp5OGpSc5pQr6KELoeJisXWOsn8Dy+/87JHrZBr4L3EmEUaeXBHpWLFXUI6N9uV6Bm6usAo9Z/Bfj+3spx26Cru++DCOcimNzQPFjonoKtAbSBivpnN/nrJcsocIXcyQgDwDRvma+ufcO67T+TQJY+Ax8z8bNlYQf7uiSbbf9qdy6E7sZBTFuAyHH3IcdanemqQkoaxUO8uq3h8dcjpBzRWEMzl24/C+HQJdcYmxuioZdXsh1OTIXIqnytaoM2f3H87GIe33rrYYmNiJbCmGnPcitjx5Y3zfiKBLUuiU0v15unvrup28rp4/utiSEwG7pcM7KJEgT8HTgt9c8byqTcnxages13gUXejpwZongXgywdGoO3cHk6Gpy64d2aoFNPaXc4OxeFlyJ7IJ7CkdsU8WQi0GiYtoJRewYloMtRbj6H8SB9Ff8Cgt4VewrVAAAPLDW9hPVRhnhYb2zLelNyUCkemhprbXR1HjntTfqTFmxJ64ctyETEqUbmiB6CQDfILZBCBYACzBU2v7iQZljzUN2rhuar8aE31kDxZh65nJUs+TsfNnrrQHYQEE3YCs/MJwXEpMx1mvy1zGzJcbfjuQZLkQJPv8qToIqYf8eaYmRbmjbPC+y8B/Z/fZo12xh07wPQ8iBQbIZyDW0GMxYxXM3yC63YhDrSfhZlA4oB09aCA9Zp8L83N1F7TOEJXhsDKWR8rfKBsPKkgnUsxBc82pmKPsYq8M5UPpaZ54mwBysgYY9N+BGLov6AyYW0V9n8brrUs1915PuCxTIXrN4ivB6RaXzSktjvxnZwTy6TS5YGRUb33vb65lSFzVfSvaR7/bmtkkwo4uxt6j5Ln0yIaIEBFMDQOxEzaZGJUUg4gDsHdLrQGUpopj4V2dHPuV1FY7HQGpq7fKGE5JNynrG0aW+QMxmw2kgPblsuNt3GHC//MAqy/dj6vUmSNrbHkdBLLs0xRAw8z2BB8t+RwOfn6J6okC/kuul7wflLAtrDjEB0IP2mXzjGd1C+4hvSohxiDmIQxumY6sr99i3F6nqdwn32N1hSHCvYhgTz5TEA8DiHqtXVXKFWEo2/0ZgeK65PgE++KczQ4nINRlfv3XOF7heoI8NspVBisWtg7YH0YhrzTCTd+/fBw6rMQUXJBr5BBBvDJ0hslxP1Duaw9ON0Jjoav2+DjbW/2Cz7vJM8H6LZzVs++GP7CBukaGBn+XgmL89124ttFMzMFoocSOCoMUNS62pd+WfpsdQju+glvKN3Zu8mda8qTi3vmzJEMw+ToIYrMI3rNA8ACwOpl24DM4eY9E3NhOIqUCjBJnSPfMPsXHpDQM2z+yrz0vMxyUPzl5xrTbM/bkkwemtvwIBXln31YSsfZ/5VtFjuyVq1wqRfOHsKEmQrT4k4g6/QyHMqoy+SnkCoYnCg+TjtdlwjLBz4rSzsxfcRK30B59gmXE4//gRbOzfOCz66eWu7X5kIzyoJqcN3myOu42DWMxdqylC+TblcL83Faq/VEvxU3QStnwDSvzuCiq+As9EK4BHt136jNyhgYtXPpSWY8IOsIOG1T9OT/a1EXMY0O3pVYqGrgby+yelgdTRvTX07MueCvh+6c5nHrodq809K9CMg1WsKcZZ39qMbZN6qhl9h+L99nDfOHfdXjhY897/ow34/TIEJqqFELIC+J1otKAsz5EoSPhIA1mk+/j0RKDgAAAA==", "sit": "data:image/webp;base64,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", "nap": "data:image/webp;base64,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", "w0": "data:image/webp;base64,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", "w1": "data:image/webp;base64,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", "w2": "data:image/webp;base64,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", "w3": "data:image/webp;base64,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", "w4": "data:image/webp;base64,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", "w5": "data:image/webp;base64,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", "w6": "data:image/webp;base64,UklGRpYhAABXRUJQVlA4WAoAAAAQAAAAlAAA1AAAQUxQSDELAAABsIb9t2m71X+MufYJi6B2+9juVVjbdqNr31vbtm3btm0ktY3wnD3G+H84yNlrzZXPETEBqL6khC4HLrTyHzbYatcxe+2529br/27pQYLOKSlqVzQBwBxrjjnl1ucnfjfN2HXH5M9fffDcv4+cGwCS1olISgAG/vbv101qstsIdw92//Ud+w6bE4BqbWgC+g474ZXpJBlu5h4R7BwRbmZBkh2vn7luH0C1DkQbwKL/eM5JmgV7PbxJki/usxSQUv4SsPCJn5B0C7Y4zEh+de7KQJK8qWDuAz4nzVlSN3LKGUsDKV8CBXZ/hzRnid3Irw+eDUmypVjyVtKCJQ8jX9oQSHkSYOcvGc4KurP9mL5I+REk9D2FNFbUyYeXQMqNIGHwTXRnZcP4yUikzKDAgk+xyUobf9oOKSuSsMgrbLLixhl7oMiJYq7n2WTlg+3bIeVDte9dbDKDzqkbIeUDp7LJLDq/WhGaBUHCHjRm0vj8IJEsJCz/bXguaDwfKQta3EtjPs22gWZA8Rd6ZMT5/lCRyqks9mU4c2o8Flo1EZxNY1bDf14BWrGE1adE5IXOSyqneg2NuYkpqyBVKmGtqRG5ofF0aKUU59GYXedXC0EqpJj/a0Z+6PwTtDqSMIGRpbhXpULS9yEaMxz8cWloZRJWm8LIEYNjUFRG8X8as2y8SiAVEaTHw/MU/HReaEUUy05m5InBjaoiDYxn5Mp5UlWguIjGbD2TUE3BgOdy9s3i0EokLPMjI1dB2wSpEgU2ZzDbxv0qsy8tZ9cKpAoJl9HzFXx/cDVUnswZaatDKyAY/DEjY85dKqFY+ufMHV+JhFEdmXtERaqwMzP32XzQ8jXwNzozHmwfhVSFQ2k5o/E/KMqXcC6bWWvyBhUpneLazAW/nAelE8FttKwxuC60fOme3DlPRCodivvz9+oAqcADuQvOGI5Uukb2aNyvAum+Gri/gJRN785e8KfFoGXDHdljcMeyQXEjm7lzHouiZAmX18FN0JIVOL8OXmqDlO1EWv4+mLt8B9bBl0tAy/Y3ev6+W65sDezFyN83S5etwHZkZO+LxcuWsJHXwMQhkHIVGNFRA0+nsinWmlYD10JLt9qUGjgABcq20uTsBddHKt1yv+Qu+OnckJIJlvwxd8aLRFByzV+EbYGifEv/nDmPl/pBy7dM9rg3kpRv5cl5M740QLUCv5metTDbFAVKnzCqI2vG81GgCltFzowvDpZUgQIT6My287tVUaASh9Ky5TF1EySpQsL5bObK2bEzEqoo0Luz1eTkHZBQkTlepmcpjF9vhIRqKhb9Ok/ufGVlJFRmhAfzG0ZeNhgJVU34Ky07YeSnewGKyirOpWcmPNh+4SJQRYX7P5EdkrcPBwpUWLHoV4zMdNy2nkBVpDqiMrojL84PfwNAIYKqikgbxtOZ04ifDm1DoYIqFxh4f2Y637UgGlohSVjyfgYzG8Y3fodCKpOATT6iM79N/rQ7VKshCUPOatKZY6cfBNEqJGCDN8lgnoM8pw+0fIq2oztowVxHk1e0QUsmimUfJp05N940B7RUKtj1W1ow703e3h9aogaKI4LG7Dd5Y39oaRIGXU931mCTVzegJSmw5As01qPxioZoKRSrvk9jTUaT54umlqkUWO0jNlmfzjNVpUUiBdb4gs4ajSZPRqGtQcJiH9BYq+E8GiotUZnzCRprNowHopAWSJIraKzdcP4VDZFeEkn4E4017OHj0dDeUqz0U0QdMaI5HoX2jmq/x+msZ6ePQWNmpJFERHEUjXUd0T4OSUR6lARQjG561Bad8Sc0Uo8gENU5XqKzxiPsr9Ak0gMIEg6msdY9eACKhB4rlv05ot4YwUOh0jO9lsa6D+P+KHpSYPQMj9pjOP+GJN2oyl00zgJGdGyJBqSLhPUtOEsY/HZFKDqrFvfTZg1ofG6gqgpQYP12j1kEGo9CIQIIrqZxVjF86ppIgGKRnzgLabxVRFDgH4xZiIj2YUgicnfYLASNl0ESFviQPisR/GlBFBjZwZiVYHAsChlLYx2H95rFFVCcymYtkdZrfKoN83zBqKHgFx+T3jvOiQthAoM1bLx7qctJ65Xgz2v0eTysl4LTcub8cAi2epnhvWKjhk1j9I7zhncZ+QpOWxEYdAppM0fndv+jsVeNL/7m25wxuC4awLaf033mYs+Lm+3mvRDx6zIbM3Lm3BmqCYtfR9pMRAe3Poa96h674990Zu0vUECBPT4mrUfkp0vMf+jxY/4/jTET5IHQ09nM276doIJFLibNuwl+vs8q6DzgPXoXbp3Cp+0BadxHy9thXQAJ2OhJkmFB0ngtIKJFmm9iF95kl87zkTDnG/S8Hd4NVNFv9yfaSQbpPC21AVDMN6mTkx8/ZEG6DdMCi37PyNtB3QEKFKvtfP6PDHocitTFvBPpNL6yz2Jtd9CNz/RHwurOrDv36QkkAcDvP6EFt4V2MefbYcYbBwNYc7o1Y0+klDagZ+6/PQJEiz5YdzL5wWAIIEWj8QCDV8+GhiY5iXypv6QG/pa9P88EIFJgbPv3G0IBAYAt2qec0IYiicqgM1/cQBUYNjEic9vNFADBWktDAGCOLfY7/vBLdkNnTYVidgCrnDSZwawHR/YGBBAAWOB5kpzy6qV/3nSZ/uhy4a1vmkEGsx6cvmqvQAWdz6O7B0k2v3zxjsvPPeOShz8m6cG8Oz9bsHe6fd2DJMOcPQxj9p0vzw5pwcvsgmS4mZmbeTD/xlu0JdfTu6lX45FIaOHujKihIHdpzUIf02rpu6VagwtryfmgirRktRlRSwchoZWKi2i1EzFtTWiLFv0mvG6MT/QVaQkUf6TVjXMfJLRWktxEq5eIrxeFtggqi31CrxXn2VCRFkGx/vSIGon4dRUUgpYnjKNHfRgvEEUJRXEQPerC44dlUApIgYMZURPGfaAohwAHk14Lxsf7p5IAovhnk1YDEd+vhoTSimC9j2mRPec/0UCZCiz/OOmZC/66gmg5pBMgDfQ7fBrds2Z8agCkHD1MwO8fI92zdgoSSi2AJLTt9Qbpli3GtmWDqKgCg//9PhnukaPgl/NCSgYBRBMwaMwjJNm0yI7xRggqKIAq0GeDsz8Mku4emRkjWgUAAikADNrstCfbSdIz4vxqEVSls6gC6L/m3he8+B0jH8arRKRCACQlAEhLncPIBm1jJFReVFWQXqdnwuPV/pDqdVlg+3zwr1BkUjQ9SMuCx9tDJBtI2CgiB2EcC0U+Re6jZ8B5T5sgo4ph0z0q5/xiCWhORHEdrWrhvg0UWVWsMT0qFs5DoMis4mp6pdx4OlRykzDaokpGHq8iyK1I/6dplXHnr3+CCPJb4MjKuJFPrgUVZDhhfWdUwYP8/H99oIIcC4Z+VQ3y1UMWBRLyrNAX6OWL9ovWGwgkQZ5FBDdWgdNXApIi1yKKY2jlM97aRwUZTxhXhYiOUUh524pePjZ5NDRvI8gon/PpApKxAmtZFeg8LankK+F3Xolw/hkpZ8NYCW/au3NDMrZms0wR3ZC0NaAZW6u9HGEe4SQZ7t7xxYcTH50LKvla4Wd6CWawy8m/Ojt/tNpC8/ZDxhULfFCC4KT9733726m3r7jKiK3+cuRR/1sXACRjIo1Ho9kyWsfumP+3GwxB96oqyHmBQ9jRuuCUZQFARDWllBS5Fwx5gx0WLaLxUilUUJ+CpZ8hSTfz6ElEN9HJ47OhENSpYra9bvmaXbpZBMPNIszc3Y1dvzCgZiAABo3a/4YXvjT25ufbbrLtDttvNDcENSsJnQcuu852Y0576rNfvnv0pHGbb/a/ky+74YYLjx6JnAIAVlA4ID4WAACQZgCdASqVANUAPj0aikOiIaEWSjX4IAPEsgbi/EADI+wFa3ml+T/J32gbI/fP7f+p/Zb3l9ceZhzd/xv8V+ZHw/9a36s/6PuDfqp07fMr+1H7fe7H/rf2c92n9k9QD+jf4v/2+uL7GH7aewR/N/8L6t//S/cX4Lv6p/vP3C/93yF/zr+5f/L2APQA9Rr+AdbX+G/6u+aH+d/Hb9ofMz9k/nvzKyyD731I9x/AO9ea53xwvqf+5/rfj6a1vhL0Wf0jxpvFr8X/wHuBfyf+4f8z+7/lJ9Lf9t/5P87+RXt0/Nv8t/2/8T8Av8g/pf+x/uf5N/Nj7I/3C9hv9TkiICp/He+AaxDIomzFiNW96NU0mqnhkrIXvGduxmg+DE5POszGmGkc5efJsnOxzXIWKuc6yRr6HCnUSvVR5e+7U9IbiCOThyIxvBEFZlU52SymDh6MlL6nHV2YmkN1MSZ3p3Gkn/dPvetYZd7l2Lzi8Q01v2Vll6aeAy/zkL+h1RmeEmZAYZsBgX5VkanoMlId2vHy5NCnwuoQs72wQmRKm1F3+YHnT9pmZbk75badwx3zXcZDiGj3M2TKT/fP4jnwg6Qnb/evvoZ9DSWPTptX5vWPEsppe6XuF+8KMW1wTuleINgN/PTZ2ltpX9NCNADpcI3yaubB2B95cImYy6hzudFpGPidNLdmCudg3gWKjjN7Htlm8s3Ak5UaX+zVawqquYqWRVTKJHWiREufNJjmu+Ku8UqO3gh9miz7aoF4KwatYMjLdWKoanIvnQzFze3N2jgXxpcAnuWCo7S5aXBoo1f7WR6NKkM5df72BvJ+93dLGgbCU7vXc+JLY6fgMpI7qn+Pj7W+u4FP6+usfLt5tEBnrFtirQXLMNL8zU/3iGhRLM1OGXEJsWyZ1IVtuxv27LADENBUxKxty6wrH7axy/PcBkseDor2Pvz/JKum3eTmMZquvN1HlkN0n/RqpqvNrgACY1/5g9iyU1LMQA8ZMF14gVNMyHcOhZ3wQM5JOiZ3RvVqZ0i90LxyCAydjkQeoMk1fvLehimqcGkpG6OFlXjDdL8KbbexC8IFJnhHOr/CA1Eawi2KiwRT0krQXgWgAP7uekP/990utNtepkyMSYL7Se85D8+EAjIIrqskCD8HLM4kzPUx3jxCrBczaIj3yCAAJCsYX4zfFxbrIUclPMusZsjfRy/wjBuLSQJZSK36R+U/klXXJBow2ZCrJ5phCIienqpBjWgrGGUdFmfxNHfzQMKglymvvuO+R1A66GggggnvZ3gChoVlkxiAx4HWTMYBCqQ+ajtF4y5t5KEYMKWa0D+7UnZr9ia18AjklNEBGR/XN8ZseuSCz7gmrCZeRBhYAYGfjQrgVCRPnznJwGJI70cgg3bPfv4ZSbaAZGXsKWNc1uJ+ZoqKF6sxa1x4AzLqGO5mZotWmyNj+RbBAXOJXyT4pjiNO7kpAZJG4+jTYnwbKz//+6A//6ZM//+Z9vM7HcPzOv46Dj5njuB76cI9WHAx1af228HF2TgihNMqn7xYGaglZHh/+6VekVgNoDa9gsYNMgEvSdHvK5ZF1INOVV42MZbG/G5J3mRyXVVFG9fWZ4Go1y3Lu4bZd9bM54hLyYWk8dshBN0tuy2/BeA2gvD0Ov0KJZ6xWOaDXM/RVH3b4/bubV9tJGJHnJG/GRhR1+OlU2F1DT4ZIjRvy6AQLU+nBXaResUGz+G5Xs6iL/omfcc1BxWdLX2+T6y8tyaN1ahn4O0nDsohUBaLMK+UiNMUsFD67w03YISADQBIpAed2TuqyJZVojqlccAuXQXiZOImcnrhqbEmpqka/ur2SPeV8odHeY+SKgoAB6LzE4+lGnsn+/toC5n14KGHuRLGhhkxiaoy9jooGWPxYRhRIIEstLXc25yOd5A9/JLt1iLFD1/BdYebude4H0QFifZ2pPE+Lv0SzUuJnVPfppw/7fR55H1RpYVeiOwLKPui2dLRP0/FnS15v6AkdiYKa8zjRv9sVuuqx2+vhx5KkFH/TwW5Ynrd96wZVTqefcyJDSYU+XiP3B73+BUE/wY3zWERd+JEOz49Fg/bx52o8g2bnZLOyEI6/vmEfl3RvwPNSQeC2pNsfH/9hY26ZMxT0P54qEJPY31tMYQaV5j+J9SW/cnHdbqghJSO27Mufcju7rRYpkmic07eo4++/78nDOAvhngnGL5gm89kOX3zJZddOr8G927H6o2h4PVbM1C/d3/cHnmBnD0Ybc4aB7Ktgr+BMM+lDONorgbXqQYNcC6VK3GLZ+LGiJv3vYRjJOSpC3PdxdS1SJi511Km3bt16MpfjTms+3odzf2mVYpFChHPR0YTHgvRliqpp+0UzYi4PMq+aAve6c4uXUKvGfJNF6TeKmRa5q0vtWeBgGJYHc+4PLDU8O/J3M5BmU2LgLlqc1f014m3OQ9ta41qnsJ4h7/7+yVw74P93Ka0S2D3iaWuI9NKvqKw88PrFq2SQegD9JZhaTXSUsNPypgyxxfO0VjyEfchSRe9NHeS7iFAF329ldC0M3DwACxS8Y8BGYR0jRWN5b/LdFK58+0IWbWBqgvlUt/sNnNyFYfsNqtFCiGJgkAmJfiz7YxyGtdwYylT9LKXYhEJk/H9UTwlUIvAfmLlpIuLcCker3RA2MnGJY3jmOishxfIKM0UwKVNWzlYERK3G2vMnKO5yzs8drIbN5p0TwtCFN6tloH1pg0AYOiD+3wOfyOubOrUN/D3ci8+bS1kKIBsOAzIX0kNVi812W5Vl/AiTedJ9LCKSVYryVRJ4aZj3JX/FjFZAlw0XKuP40h0GZ+6gUQAHvBQbzP2eO6J8uSh6237/Xc4iMWM8duEcOTrwEMpdFylK0foe2/D7FAZ51YP8vxRJKwQRoU/FGmceWlWeVNL1HaVLug5LdypkbWImUtUAgJPtcGBqxCheY7gktEiz+lcIpmdCFy2jR9xGnGACF8y7AhDJ9RvTbf5jFQ/hwj5s5zFDIyau538SvW24NnKHe8d0VfrGxNQm0rMjXM+CUbJVgH93GYoHgLTqegOyWRAqCP95XWR2O0kG1A0EMBVnHFwrJ45+mcyTgB8Mdzv0zxcTZ4QkGLoHaKX7Q0Py+xDiGWLxQwBVnUtksHE28NuR4L7/BVT5nHOhamDCR4TiKWIYwMBqF1aLuB2H+RCp9ifASo9ScQTSK/nOKNdtrU6SzXfoe4P2V7tSzX6an5V5X2z4l5wES60efz9Ak7CDizJ2QLKNshNwK73jbPrDVWpKUHh28LtQ5IDRAxP8RzqtLCihn+4cEyMHJI+sgRvx+oXgNsF4MM2tjfEwphylP8Evaauk+1m6/wcSpEIpPt5fbo+RHNeYmAqnhxnF1j+N90qNkm+Vj7sQZfKlFytbMjP85qTqvHUgncxVoUc667uHIVN9GDNGDlcIxcG3sIE8AX66Lng2PvI6Ws426Cxtuu9K1Ro12/CnjPml7pQHNK0y/CoITWl6CEX/VHmVUL6PuLbw0L6kci6cc8KmS5qkXlowWYRQnjY9/6etq+8Xcvk6mFFQYRzARq1GuMbyGhTW/xg7kLP2U+y0qxbfPVwTBp4dRNV9oY39+yr7tEzdrUMZHlATXf+HY/QzVmFIxnFGmqRUV+XKHyavXjJWMADseonboIOo57rEydmwakWPP3LKGgx6usKVERvWfTRvdWWE0nDF9/9BlgAdf7aTSVrKA9dWNlEb3//5IdFx75tuW/8Mjxs/dHH/4L7ecx9OfyAPrceYmG+U6AZCImhtquZQ+g+6FT98TqelbzwOXP88j7hH/1CUeDmREi/wumOi4ugpTDdydPXaykY/YFRC5CEOWbaz6Am/MuaGGYacnae1u01JyO+zEV8vHq2xTBQKnjNzOLakdBEhv7kVk9pdzpjrBN6hyUfFdgXfthReisH/eFgmaOjeYvBonLFXVBVncXAieSuqjWMftIZ2fkMaWkz3VBvixS4eT0XTmwGJODr0rkcQmSKPBq+XnbIYgu127TKqu6qqDPHhJ5j3Hao9o8QCz3JE3A1JY4s4II6xDqOtRa/mqNRlwCPl2DaS/PFNyPFbqsVG1Y7Tfe4YDeMAjLinm2I5Rc1n0hAi3YdVJTLz/bIFJGfXEugPCqMkguaWM655t5FxnGchhHtgxFEkJwvNKtnTNU5bo70GnKRpQ0nWHsWjdFzMaUt3ianQD+Y0+IK1RRcK90Z2Ikfmf77XzK25zkelxgzYWYsJe7TGMP+dMUYREAxZApfHrRQxaBJSV3FwnHll3gunV3q5XxkPn9ZNVLpQm8CsH8H7xfNG5yp/U3sRM1OhpD9NedfWjOHhzJOrLrXDf7sRyJbsZCQdMznm0qJD00NFw9WwGgwE6Y7ESNQCRURlecY89c1of/JCDdmmJlXuH623Xrh49WEM0nd9WeXqiHATweXhX6bzmQRc46G0jG4TgTEEWMuE41Sd3FGsw1FNpxrfjUWfdOFF4C1WOz4qubtzJmizYiAHabB+IJ3v5B6WQmjB25VrL63/SOxhvMZePO7+wBSBt1SSHFQNQiy9e9tmjyqcbj/Swyry0iL9IBHThxmy+XNbXJOuCGeclR1mtND0ipnWN1t70vS3Eztv/BJQK5gCm2PL8W00Im/u6Rde4uqn4hCTil0ch9M70eV2cK/6oF/bZWN6N07vbkV76eA6VaS4vW0t/aW4L4mCFfWrxCzvuWuvHkV+Dczv/25ZqDjm+x/MD06w0MJJtfN3O85BxjUv8k80e2jQd656FSnJAeIOrCPyBFFJzJ34hIGLYGHfwQTFTI/9MwCWyetGH5eqHBdW8M+b299vI2vPKnO5X25gmfiThgpNvA0BmHdHebSWjHCj7d1Xfi7Kwz75h0+PR8nu6i/S3v1A+npihIaEpSah56grU/2qO89I9wbz0/73bQWAQU9V19S5qqsqPtKTBresLW+MK/kbchm8eB4W03qnA+CaKt/RNn7NUEP17jB82HQZ/XhstpH6fRv/mH9sz4vWc4zIzCM0GcwYBJcgWqih6hpJ5p7Ej7k5RthARTQGJC2onFHzVpgGL+cj/Yfy8QbWSvnbu7hnl2inBxIoakyOT01na1xXeFcxk5faNVbFCOzCY/zQTfcZtGZrZgRDGjn7aL6tC4lXNFYRbWNykPMRntUfelGlpX/khlwqi7A3Ypt70XbM2/PiWyS0k9zsirJmp3RHYT1SVlMdqAeaVcd2QvZ2CRrXqd65CET8k29JI6ZvfGKVDS88UQGSvRZ3q2bhFVo7cMkiCMVVPB8+zPyWt+5Cx8zcYPeX5DKyeXdZWnbh5s0LtBZQQfurDkTJikPvifMUis/1yNfAEUWfDcVlznqCFp4aG6Ffp2NSORWwimiNXjI0ZJKpzZ/uWdXxSdzZxbzz3IorL/sHxTRCZ5Vpu/aav3Off+dpt3xNlttu/sQP/g5QfIu7+lb87uX5g0Xire/NwZ/m2B/ayOpIUXULHaTbhNHrhgX8Iq/X6oDWXqmyA4R5sCsht4KgkWcWDeOHSBLsr6lZNa/tVeKFeQEz/k326Gz+8IzaZYC9LDJh+tEcCIHHnKcTKN6w8nXKLxpFzLifVpI2Uha7O0JsgCCQ1jnwTdExo2C7KT0UeNqGWrHynnabV+/Nx2ErdEh9pyGsu8W9f37rK9SEVlH1HENAQ95BweEk2G3dcZgiDmQ5aqUedMnJ3OTcznvfh/SHhTUlFGpKZ7CIc8j+nyQRE+ElTJUAXXSOZb+njd73v5ZtLHuP5cyjgVbuIcjOIYxSTHYEP7yGTyiaz2dx9Wk5AbDrPbmAUX5XIvP8X/4rOqya87TF7LX8roslQ8RsRJ+2JGPhgSgQ4jaLUNMQhItBIpD+2PJql2YeCCnl/RreiwPHR1NPvEojHp60PcDVsyVCznj6tX6zRfNzZd/GgDttv7DIvb+V46d3Lx6+mOKFd/lV8qLgS4UPj/zy/oHlw42tCOyvBNsQSc2oMtkHy+RB8Wl9UGZ+9w4o8wQXDLbYrhrwAiQLNMmolTDEunQ0lMXmTgDeSFZwX34OBD8OjZcv5fNqbwmaPvMgwDoIXO2mbyvwUwpPVSUr8kMeTzH5agxl2NGRzw9pCTDKUEIIYhjB24XySS12+erDTWBvKNEQjRNjpCodMeTo/F3HcHMsORDujBw0bEU1A9TKkMgAKjs7OFUUJorhQs1+FjYTZgqbw/rKPUiDNRkgh6Xanx6oow8zJ+BVGfmPkVkMMWe+X35OBqFuoBezljsEcnXs1q7kDL9bcW5v53cMAl9GWPy4DltBBpq/QI8ci1zEVI3Kan40YEsuuKp7TJ3eXz3kMZKF+arCov4WNApHPA/ku/nRjQNU7BDnRU0q0ajmhAAIX8FTqHfGxn6D1iWwOGVIXks9NYME7zVuWnd+Q2yQ4CToHNpb+lLtLkI0MOFN9uPA0oa7QpWnUCfcU+gdqj7u42nLCMNLmx43CLb7EdixNPsEqsR2UJrICO28gKDBsxaUZiGyysBXx460jl//6Ab0N3APr83bwNOQ9C7/t0fPzB7UX4JhuOeihT1YdfFQNjQLTs0VnhdP/ulGaVI6jAAgNLEHlgIKRa8lflvftyzDu4yzbWmX23cuAxWNJs5rAmmunDhyxv8Rrumvbd8irv108ReuMiz9TzloRDdsrZElWNc8IHxS4PSKdEyYpXhv3IVb/yPtHQeOrEyuhVKB0J1ehiCNGBDvV8WFWNAG9uyGxU9urHV7RSL35c+08j8Bzpuz9at2gb/wmy88iY8Df3YnL2IYatvHWaAaUqTiV4L8OuagpKXadjSZ3fb7gCfbd6lwsacRTcn1EZ8LuFeBw0YAACYXxOS/+Ku5aJ9v5bVf40K/sB822Q1MvDdlHSvvTNzHn/gobTPHiu9AvimPPvC0PMewnDEgYaG3si2ZAsa3HyB0Y4Km8Ve4Y49FoCVpHqh500nFk4tilLZP5iRcrdrVEjmibH86QZkXRSZVsACbMzbwYbafcUqPOO2WYhzBtEu3aG3pWs0cj5HzEjcWuuYDSmfXgktceFvma5MO8OqmyhAWhAVJZXqzKddRsLG4Mm4pfTzdUnnr2zUMUOX0CUqWIbd2HpuZClAk5xONLoo0mt/dBzCav5a4QvSVaDmsUTxDQnKX6nG/0k63NHkfNfqnBP85rOfkbh4TkF64qoTJXqkRcE8a1gaq4IpxNyBrlVCLZ/VogUnOM7jbiM15/lnHe+a41kf7V8N6mWy3w23ZxXgwjKgkGW0DKi+XNUem1+6Uwzc8pbZDujrl+Ad/rp1GpBHWzdJ69lTPj8tjFvTBwpig+kHw0wAAGzCjn+DBxI4AVAcUrmOwMTffIm6jR/x2vwHdxKhzsZ9ynXEe8wHpTbpjTr7Z0wVdOtx4N3Nm+0/cTsUlDx9nEqQhiX1GR3RLzbXl5GyTVPxoD+y3IDjfILh/07P2B68A2tm2trbIo3S+oct7DjiQK+7deS9DMsWtGZJ9YHVDCAWypWa9vJsVMqYy9eAiIaLb1f5i3WhoSFvKfqdU7ZAsmuNxtPoE2CXNSEXvtJdPBi1UFckRlOkeNj4Baa46vQEDl3TidVigLCmaf9kX6YYgAAAAAA=", "w7": "data:image/webp;base64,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"};
  var DINO_WALK_SEQ = ['w0', 'w1', 'w2', 'w3', 'w2', 'w1', 'w4', 'w5', 'w6', 'w7', 'w6', 'w5'];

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
              sv('path', { 'class': 'ol sp-el sp-tortoise-el sp-dino-el', d: 'M28 57 q-2 9 -1 16 q0 3 4 3 h8 q3 0 3-3 q1-7 0-16 z', fill: 'var(--fur2)' }),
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
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-batman acc-blackwidow acc-hawkeye' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#dc2626', stroke: '#facc15', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#15803d', stroke: '#facc15', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#6b21a8', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M30 60 h10 l-1 16 h-9 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 65 h10', stroke: '#dc2626', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-surtur' }, [
                sv('path', { d: 'M29 59 h11 l-1 17 h-10 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M32 63 l4 5 l-3 6', fill: 'none', stroke: '#f97316', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M29 58 h11 l-1 18 h-10 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M32 63 l4 6', stroke: '#e2e8f0', 'stroke-width': '1.2', opacity: '0.6' })
              ]),
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M30 60 h10 l-1 16 h-9 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2' }),
                sv('path', { d: 'M32 62 l4 7 l-3 6', fill: 'none', stroke: '#09090b', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#fb923c' })
              ]),
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M29 58 h11 l-1 18 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M30 65 h10', stroke: '#f8fafc', 'stroke-width': '2.6' })
              ]),
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M29 59 h11 l-1 17 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M30 63 h10', stroke: '#cbd5e1', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 67 h10', stroke: '#18181b', 'stroke-width': '3' })
              ]),
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 66 h10', stroke: '#f472b6', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M29 58 h11 l-1 18 h-10 z', fill: '#3f6212', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M30 70 h10', stroke: '#334155', 'stroke-width': '3' })
              ]),
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M29 58 h11 l-1 18 h-10 z', fill: '#475569', stroke: '#0f172a', 'stroke-width': '2.2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#a855f7' })
              ]),
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 65 h10', stroke: '#dc2626', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M30 61 h10 l-1 15 h-9 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2' }),
                sv('path', { d: 'M30 66 h10', stroke: '#a855f7', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 91 L38 76 Z', fill: '#a855f7' })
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
              sv('path', { 'class': 'ol sp-el sp-tortoise-el sp-dino-el', d: 'M65 57 q-1 9 0 16 q0 3 4 3 h8 q3 0 3-3 q0-7 0-16 z', fill: 'var(--fur2)' }),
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
              sv('g', { 'class': 'acc acc-blackwidow' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '73', cy: '74', r: '5.5', fill: 'rgba(56,189,248,0.55)', stroke: '#e0f2fe', 'stroke-width': '1.3' }),
                sv('path', { 'class': 'arc-glow', d: 'M68 70 l4 3 l-3 3 l5 2', fill: 'none', stroke: '#38bdf8', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-batman acc-hawkeye' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#cbd5e1', stroke: '#facc15', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#15803d', stroke: '#facc15', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#6b21a8', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M68 60 h10 l-1 16 h-9 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 65 h10', stroke: '#dc2626', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-surtur' }, [
                sv('path', { d: 'M67 59 h11 l-1 17 h-10 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M71 63 l3 6 l-3 5', fill: 'none', stroke: '#f97316', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M67 58 h11 l-1 18 h-10 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M68 60 h10 l-1 16 h-9 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2' }),
                sv('path', { d: 'M70 62 l4 7 l-3 6', fill: 'none', stroke: '#09090b', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#fb923c' })
              ]),
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M67 58 h11 l-1 18 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M68 65 h10', stroke: '#f8fafc', 'stroke-width': '2.6' })
              ]),
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M67 59 h11 l-1 17 h-10 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M68 64 h10', stroke: '#1d4ed8', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 67 h10', stroke: '#18181b', 'stroke-width': '3' })
              ]),
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 66 h10', stroke: '#f472b6', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M67 58 h11 l-1 18 h-10 z', fill: '#3f6212', stroke: '#1f1f1f', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M67 58 h11 l-1 18 h-10 z', fill: '#475569', stroke: '#0f172a', 'stroke-width': '2.2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#a855f7' })
              ]),
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 65 h10', stroke: '#dc2626', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M68 61 h10 l-1 15 h-9 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2' }),
                sv('path', { d: 'M68 66 h10', stroke: '#a855f7', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 91 L76 76 Z', fill: '#a855f7' })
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
                ]),
                sv('g', { 'class': 'sp-el sp-tortoise-el' }, [
                  sv('path', { 'class': 'ol', d: 'M22 50 q-10 1 -13 7 q5 5 15 1 z', fill: 'var(--fur)' })
                ]),
                sv('g', { 'class': 'sp-el sp-dino-el' }, [
                  sv('path', { 'class': 'ol', d: 'M26 48 C13 50, 5 42, 6 33 C12 36, 17 40, 27 40 Z', fill: 'var(--fur)' })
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
            ]),
            sv('g', { 'class': 'acc acc-batman hero-cape' }, [
              sv('path', { d: 'M74 32 L10 18 Q6 33 14 44 L8 56 Q20 52 28 59 Q40 53 52 58 L72 54 Z', fill: '#111827', stroke: '#030712', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M24 30 L68 38 M20 46 L68 48', stroke: '#334155', 'stroke-width': '1.4', 'stroke-linecap': 'round' })
            ]),
            sv('g', { 'class': 'acc acc-superman hero-cape' }, [
              sv('path', { d: 'M75 32 L13 18 Q4 39 13 60 L72 55 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('polygon', { points: '34,34 45,34 48,39 39.5,47 31,39', fill: '#facc15', stroke: '#991b1b', 'stroke-width': '1.2' })
            ]),
            sv('g', { 'class': 'cat-redscarf hero-cape' }, [
              sv('path', { d: 'M76 36 C60 28, 42 22, 32 30 C42 36, 56 38, 72 44 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M74 42 C58 38, 42 40, 36 48 C48 51, 60 48, 74 49 Z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' })
            ]),
            // FALCON EXO-7 MECHANICAL JET WINGS (Articulated Feathered Blades!)
            sv('g', { 'class': 'acc acc-falcon falcon-wing' }, [
              // Upper primary wing blade (silver + crimson leading edge)
              sv('path', { d: 'M62 34 L12 4 L4 13 L26 24 L8 24 L28 34 L14 38 L58 46 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M62 34 L12 4 L8 10 L54 37 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M26 24 L56 38 M28 34 L56 42', stroke: '#475569', 'stroke-width': '1.6', 'stroke-linecap': 'round' }),
              // Secondary far wing silhouette peeking higher
              sv('path', { d: 'M66 31 L24 -4 L18 5 L58 34 Z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M66 31 L24 -4 L21 1 L60 32 Z', fill: '#b91c1c' })
            ]),
            // SURTUR ROARING ETERNAL FLAME MANTLE (Behind Body!)
            sv('g', { 'class': 'acc acc-surtur hero-cape' }, [
              sv('path', { 'class': 'arc-glow', d: 'M72 32 Q50 8 28 16 Q16 26 6 20 Q16 38 4 46 Q20 52 12 62 Q42 60 72 56 Z', fill: '#ea580c', stroke: '#991b1b', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { 'class': 'arc-glow', d: 'M68 36 Q48 20 26 28 Q20 38 14 48 Q40 52 68 50 Z', fill: '#fde047', opacity: '0.82' })
            ]),
            // VENOM WRITHING SYMBIOTE TENDRILS (Behind Body)
            sv('g', { 'class': 'acc acc-venom hero-cape' }, [
              sv('path', { d: 'M62 32 Q36 8 10 18 Q28 24 38 35 M56 42 Q26 28 6 42 Q24 44 40 48 M50 50 Q24 52 12 64 Q30 58 46 55', fill: 'none', stroke: '#09090b', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M56 32 Q34 15 16 20 M52 44 Q28 36 14 42', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '1.2', opacity: '0.55', 'stroke-linecap': 'round' })
            ]),
            // CARNAGE CHAOTIC CRIMSON-BLACK SYMBIOTE TENDRILS (Behind Body)
            sv('g', { 'class': 'acc acc-carnage hero-cape' }, [
              sv('path', { d: 'M64 31 Q38 6 8 16 Q26 26 38 34 M58 40 Q24 24 4 38 Q22 44 38 47 M54 50 Q26 54 10 66 Q28 58 44 54', fill: 'none', stroke: '#dc2626', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M62 31 Q36 10 12 18 M56 41 Q26 30 10 39 M52 51 Q28 56 16 64', fill: 'none', stroke: '#09090b', 'stroke-width': '2', 'stroke-linecap': 'round' })
            ]),
            // ULTIMATE BIG CHILL FIERY CRYO-PLASMA MOTH WINGS
            sv('g', { 'class': 'acc acc-ultbigchill bigchill-wing' }, [
              sv('path', { 'class': 'arc-glow', d: 'M64 34 C44 2, 10 -4, 4 16 C2 28, 16 34, 24 36 C10 42, 6 58, 22 60 C38 62, 54 52, 64 46 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M54 34 C38 14, 18 10, 14 22 C18 28, 30 32, 50 38 Z', fill: '#fb923c', opacity: '0.9' }),
              sv('circle', { 'class': 'arc-glow', cx: '26', cy: '20', r: '5', fill: '#fef08a', stroke: '#991b1b', 'stroke-width': '1.4' }),
              sv('circle', { 'class': 'arc-glow', cx: '26', cy: '48', r: '4', fill: '#38bdf8', stroke: '#991b1b', 'stroke-width': '1.2' })
            ]),
            // ULTIMATE SPIDERMONKEY 4 ARTICULATED SPIDER LEGS
            sv('g', { 'class': 'acc acc-ultspidermonkey hero-cape' }, [
              sv('path', { d: 'M60 32 L38 6 L12 18 M54 36 L28 16 L4 34 M48 42 L24 32 L6 52 M42 46 L22 48 L10 66', fill: 'none', stroke: '#111827', 'stroke-width': '4.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M60 32 L38 6 L12 18 M54 36 L28 16 L4 34', fill: 'none', stroke: '#6366f1', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
            ]),
            // ULTIMATE HUMUNGOUSAUR SPIKED MACE TAIL
            sv('g', { 'class': 'acc acc-ulthumungousaur' }, [
              sv('path', { d: 'M24 46 Q10 48 2 38', fill: 'none', stroke: '#4d7c0f', 'stroke-width': '8', 'stroke-linecap': 'round' }),
              sv('circle', { cx: '2', cy: '37', r: '7.5', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2' }),
              sv('polygon', { points: '-5,37 -12,33 -5,31', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
              sv('polygon', { points: '2,30 0,22 6,30', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' })
            ]),
            // TFP OPTIMUS PRIME TWIN CHROME EXHAUST SMOKESTACKS
            sv('g', { 'class': 'acc acc-optimus' }, [
              sv('rect', { x: '62', y: '2', width: '5.5', height: '30', rx: '2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2', transform: 'rotate(-16 65 28)' }),
              sv('rect', { x: '52', y: '6', width: '5.5', height: '28', rx: '2', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2', transform: 'rotate(-20 55 28)' })
            ]),
            // TFP BUMBLEBEE ANGLED YELLOW-BLACK DOOR WINGS
            sv('g', { 'class': 'acc acc-bumblebee' }, [
              sv('path', { d: 'M62 32 L26 6 L18 16 L50 38 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M56 32 L26 11', stroke: '#18181b', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M68 29 L38 2 L32 10 L58 32 Z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' })
            ]),
            // TFP ARCEE SLEEK BLUE MOTORCYCLE BACK FINS
            sv('g', { 'class': 'acc acc-arcee' }, [
              sv('path', { d: 'M62 32 L22 10 L18 18 L52 38 Z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M56 32 L24 14', stroke: '#f472b6', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
            ]),
            // TFP STARSCREAM RAZOR SWEPT SEEKER JET WINGS (Articulated!)
            sv('g', { 'class': 'acc acc-starscream falcon-wing' }, [
              sv('path', { d: 'M62 34 L12 -2 L4 12 L24 30 L56 44 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M56 34 L14 4 L10 10 L50 37 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
              sv('polygon', { points: '25,18 32,20 28,26', fill: '#7e22ce' }),
              sv('path', { d: 'M66 30 L28 -8 L20 2 L58 32 Z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' })
            ]),
            // TFP SOUNDWAVE STEALTH DRONE SWEPT UAV WINGS (Articulated!)
            sv('g', { 'class': 'acc acc-soundwave falcon-wing' }, [
              sv('path', { d: 'M64 34 L8 6 L2 16 L28 36 L58 46 Z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
              sv('path', { 'class': 'arc-glow', d: 'M58 34 L10 10 M52 40 L20 24', stroke: '#a855f7', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M66 30 L22 -4 L16 6 L58 32 Z', fill: '#0f172a', stroke: '#a855f7', 'stroke-width': '1.6', 'stroke-linejoin': 'round' })
            ])
            ]),

            // === BODY (Breed-specific silhouettes!) ===
            sv('g', { 'class': 'body' }, [
              sv('g', { 'class': 'low-shift' }, [
                sv('path', { 'class': 'ol sp-el sp-monkey-el sp-dino-el', d: 'M22 46 q0-16 20-18 h30 q16 0 18 16 q2 16-16 18 h-34 q-18 0-18-16z', fill: 'var(--fur)' }),
                sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M18 45 q0-20 22-21 h32 q18 0 20 18 q2 18-18 20 h-36 q-20 0-20-17z', fill: 'var(--fur)' }),
                sv('g', { 'class': 'sp-el sp-tortoise-el' }, [
                  // Warm cream underbelly plastron
                  sv('path', { 'class': 'ol', d: 'M20 55 q2 8 34 8 q32 0 36-8 q-18-3-36-3 q-18 0-34 3 z', fill: 'var(--belly)' }),
                  // Adorable domed tortoise shell with scute mosaic & shine (hidden cleanly under full superhero armor)
                  sv('g', { 'class': 'tort-shell-only' }, [
                    sv('path', { 'class': 'ol', d: 'M16 55 C16 26, 33 17, 54 17 C75 17, 91 27, 91 55 Q54 61 16 55 Z', fill: 'var(--shell)' }),
                    sv('path', { d: 'M18 52 Q54 58 89 52', fill: 'none', stroke: 'var(--shell2)', 'stroke-width': '4.4', 'stroke-linecap': 'round' }),
                    // Central & side hexagonal scutes
                    sv('polygon', { points: '44,28 62,28 68,39 60,48 46,48 38,39', fill: 'var(--scute)', opacity: '0.68', stroke: 'var(--shell2)', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                    sv('path', { d: 'M44 28 L35 21 M62 28 L71 21 M38 39 L20 40 M68 39 L86 40 M46 48 L35 54 M60 48 L72 54', fill: 'none', stroke: 'var(--shell2)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                    // Glossy kawaii highlight curve
                    sv('path', { d: 'M30 30 Q41 21 54 22', fill: 'none', stroke: '#ffffff', opacity: '0.42', 'stroke-width': '3.2', 'stroke-linecap': 'round' })
                  ])
                ]),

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

                sv('path', { 'class': 'sp-el sp-monkey-el sp-elephant-el sp-dino-el', d: 'M44 60 q12 4 28 0 q-4-8-14-8 q-10 0-14 8z', fill: 'var(--belly)' }),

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
                sv('g', { 'class': 'dog-saddle' }, [
                  sv('path', { d: 'M34 29 h30 q6 6 4 16 q-14 4-36 0 q-4-8 2-16 z', fill: '#18181b', opacity: '0.92' })
                ]),
                sv('g', { 'class': 'mal-coat' }, [
                  sv('path', { d: 'M30 29 h42 q8 5 6 14 q-20 4-48 0 q-6-6 0-14 z', fill: '#1f2937', opacity: '0.72' }),
                  sv('path', { d: 'M72 34 q11 2 15 15 l-6 3 l-2 6 q-8-7-7-24 z', fill: '#ffffff' })
                ]),
                sv('g', { 'class': 'jr-patches' }, [
                  sv('ellipse', { cx: '45', cy: '36', rx: '10.5', ry: '7.2', fill: '#b45309' }),
                  sv('ellipse', { cx: '29', cy: '40', rx: '5.5', ry: '4.4', fill: '#d97706' })
                ]),
                sv('g', { 'class': 'bengal-rosettes' }, [
                  sv('ellipse', { cx: '38', cy: '38', rx: '5', ry: '3.6', fill: '#b45309', stroke: '#451a03', 'stroke-width': '2' }),
                  sv('ellipse', { cx: '54', cy: '35', rx: '5.4', ry: '3.8', fill: '#b45309', stroke: '#451a03', 'stroke-width': '2' }),
                  sv('ellipse', { cx: '67', cy: '43', rx: '4.6', ry: '3.5', fill: '#b45309', stroke: '#451a03', 'stroke-width': '2' }),
                  sv('ellipse', { cx: '46', cy: '48', rx: '4.4', ry: '3.2', fill: '#b45309', stroke: '#451a03', 'stroke-width': '2' })
                ]),
                sv('g', { 'class': 'tuxedo-bib' }, [
                  sv('path', { d: 'M72 34 q11 2 14 14 q-4 8-14 10 q-6-8 0-24 z', fill: '#ffffff' })
                ]),
                sv('g', { 'class': 'cat-redscarf' }, [
                  sv('path', { d: 'M72 31 q8 6 12 22 l-8 4 q-6-10-10-20 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                  sv('path', { d: 'M74 37 l15 6 l-10 13 z', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                  sv('path', { d: 'M77 41 l7 3 M76 46 l6 2', stroke: '#fecaca', 'stroke-width': '1.3', 'stroke-linecap': 'round' })
                ]),
              sv('g', { 'class': 'acc acc-raincoat' }, [
                sv('path', { d: 'M40 29 h34 q12 2 14 15 q1 14-14 16 h-34 q-14-2-14-16 q2-14 14-15z', fill: '#fde047', stroke: '#1f1f1f', 'stroke-width': '2.4', opacity: '.95' })
              ]),

              // --- 1. IRON MAN MK 42 BODY ---
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M24 45 q0-15 18-17 h30 q15 0 17 15 q2 15-15 17 h-32 q-18 0-18-15z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M42 29 h24 l6 9 l-8 14 h-20 l-6-12 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M26 42 h14 l3 11 h-14 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '78', cy: '48', r: '6.2', fill: '#38bdf8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('circle', { cx: '78', cy: '48', r: '3.2', fill: '#e0f2fe' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 76 L62 61 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M51 61 L55 70 L59 61 Z', fill: '#fef08a' })
              ]),

              // --- 2. HULK MUSCULAR BODY + PURPLE SHORTS ---
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M42 27 q14-10 30-4 q16 4 19 19 q2 14-12 18 h-24', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M56 32 q8 2 12 8 M66 44 q8-2 14 2 M48 40 q6 4 10 10', fill: 'none', stroke: '#14532d', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M22 45 q0-15 18-17 h12 l-4 8 l5 7 l-5 8 l4 9 h-14 q-16 0-16-15 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M28 40 h14 M26 49 h16', stroke: '#581c87', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
              ]),

              // --- 3. THOR ASGARDIAN ARMOR ---
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M32 30 h44 q10 2 12 14 q1 13-12 16 h-44 q-10-2-10-15 q0-13 10-15 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('circle', { cx: '46', cy: '39', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '64', cy: '39', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '46', cy: '51', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '64', cy: '51', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' })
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
                sv('path', { d: 'M42 29 h28 l6 11 l-8 15 h-22 l-6-13 z', fill: '#15803d', stroke: '#facc15', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M48 33 L58 43 L48 53 M58 33 L68 43 L58 53', fill: 'none', stroke: '#facc15', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '76', cy: '35', r: '4.2', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M40 30 v29', stroke: '#eab308', 'stroke-width': '3.4' })
              ]),

              // --- MARVEL HERO: HAWKEYE TACTICAL VEST + QUIVER OF ARROWS ---
              sv('g', { 'class': 'acc acc-hawkeye' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M44 29 h28 l6 11 l-8 14 h-20 l-6-13 z', fill: '#581c87', stroke: '#a855f7', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M50 34 l12 10 l-12 10 M60 34 l12 10 l-12 10', fill: 'none', stroke: '#c084fc', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                // Arrow Quiver strapped across back with feathered tips!
                sv('path', { d: 'M28 24 L48 48 L41 53 L22 29 Z', fill: '#3f3f46', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('path', { d: 'M22 23 l6 6 M26 20 l6 6 M30 18 l6 6', stroke: '#e879f9', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
              ]),

              // --- MARVEL HERO: BLACK WIDOW STEALTH SUIT + RED HOURGLASS BELT ---
              sv('g', { 'class': 'acc acc-blackwidow' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#111827', stroke: '#030712', 'stroke-width': '2.6' }),
                sv('path', { d: 'M36 37 q18-5 44 0 M38 50 q16 5 40 0', fill: 'none', stroke: '#38bdf8', 'stroke-width': '1.5', opacity: '0.7' }),
                sv('rect', { x: '44', y: '30', width: '4.5', height: '29', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '1.3' }),
                // Iconic Crimson Red Hourglass Emblem!
                sv('polygon', { points: '42,39 50.5,39 46.2,44.5 50.5,50 42,50 46.2,44.5', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),

              // --- DC HERO: SUPERMAN ROYAL BLUE SUIT + RED TRUNKS + "S" SHIELD ---
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Red trunks & yellow belt
                sv('path', { d: 'M24 45 q0-14 16-15 h10 v30 h-12 q-14 0-14-15 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('rect', { x: '48', y: '30', width: '4.5', height: '29', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.3' }),
                // Iconic Diamond S-Shield on chest!
                sv('polygon', { points: '63,36 74,36 77,42 68.5,51 60,42', fill: '#facc15', stroke: '#dc2626', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('text', { x: '68.5', y: '46', 'text-anchor': 'middle', 'font-size': '10.5', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#dc2626', text: 'S' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#38bdf8' })
              ]),

              // --- DC HERO: BATMAN ARMORED BATSUIT + UTILITY BELT + BAT EMBLEM ---
              sv('g', { 'class': 'acc acc-batman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#334155', stroke: '#0f172a', 'stroke-width': '2.6' }),
                sv('path', { d: 'M25 45 q0-13 15-15 h9 v30 h-11 q-13 0-13-15 z', fill: '#111827', stroke: '#030712', 'stroke-width': '2' }),
                // Golden Utility Belt with pouches!
                sv('rect', { x: '46', y: '29', width: '5.5', height: '31', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M46 36 h5.5 M46 44 h5.5 M46 52 h5.5', stroke: '#854d0e', 'stroke-width': '1.4' }),
                // Classic Yellow Oval Bat-Emblem on chest!
                sv('ellipse', { cx: '68', cy: '44', rx: '9', ry: '6', fill: '#facc15', stroke: '#111827', 'stroke-width': '1.6' }),
                sv('path', { d: 'M61 44 q3-4 5-1 l2-3 l2 3 q2-3 5 1 q-3 2-5 1 l-2 2 l-2-2 q-2 1-5-1 z', fill: '#111827' })
              ]),

              // --- DC HERO: WONDER WOMAN AMAZONIAN BREASTPLATE + STAR SKIRT + LASSO ---
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Royal blue star-spangled battle skirt
                sv('path', { d: 'M24 45 q0-14 16-15 h12 v30 h-14 q-14 0-14-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('circle', { cx: '34', cy: '39', r: '1.8', fill: '#ffffff' }),
                sv('circle', { cx: '41', cy: '49', r: '1.8', fill: '#ffffff' }),
                sv('circle', { cx: '33', cy: '51', r: '1.5', fill: '#ffffff' }),
                // Golden W Eagle Trim & Glowing Lasso of Truth coiled at hip!
                sv('path', { d: 'M52 30 v29', stroke: '#facc15', 'stroke-width': '4' }),
                sv('path', { d: 'M60 33 L66 41 L72 33 L78 41 L84 33', fill: 'none', stroke: '#facc15', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('ellipse', { 'class': 'arc-glow', cx: '52', cy: '51', rx: '5.5', ry: '4', fill: 'none', stroke: '#fde047', 'stroke-width': '2.6' })
              ]),

              // --- DC HERO: THE FLASH CRIMSON SPEED FORCE SUIT + LIGHTNING BOLT ---
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Golden lightning bolt waist belt
                sv('path', { d: 'M46 30 l4 8 l-4 7 l4 7 l-4 7', fill: 'none', stroke: '#facc15', 'stroke-width': '3.4', 'stroke-linejoin': 'round' }),
                // White circle + golden lightning emblem on chest!
                sv('circle', { 'class': 'arc-glow', cx: '68', cy: '44', r: '8', fill: '#ffffff', stroke: '#facc15', 'stroke-width': '1.8' }),
                sv('polygon', { points: '70,37 64,44.5 68.5,44.5 66,51 73,43 68.5,43', fill: '#eab308', stroke: '#991b1b', 'stroke-width': '0.8' })
              ]),

              // --- DC HERO: AQUAMAN ORANGE-GOLD ATLANTEAN SCALE ARMOR ---
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#f59e0b', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Sea-green Atlantean trunks + golden scale pattern
                sv('path', { d: 'M24 45 q0-14 16-15 h11 v30 h-13 q-14 0-14-15 z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M56 35 q4 3 8 0 q4 3 8 0 M56 44 q4 3 8 0 q4 3 8 0 M56 53 q4 3 8 0 q4 3 8 0', fill: 'none', stroke: '#b45309', 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
                sv('rect', { x: '48', y: '30', width: '5', height: '29', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('polygon', { points: '50.5,39 54,48 50.5,46 47,48', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),

              // --- DC HERO: CYBORG TITANIUM ARMOR + GLOWING BLUE CORE ---
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M40 30 v29 M56 30 v29 M30 44 h54', stroke: '#475569', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '44', r: '6.5', fill: '#38bdf8', stroke: '#0f172a', 'stroke-width': '1.8' }),
                sv('circle', { cx: '72', cy: '44', r: '2.8', fill: '#e0f2fe' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#38bdf8' })
              ]),

              // --- DC VILLAIN: THE JOKER PURPLE TUXEDO + GREEN VEST + ACID FLOWER ---
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Emerald vest + orange bow tie + lapel squirting flower!
                sv('path', { d: 'M54 30 h22 l5 13 l-6 14 h-21 z', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M72 34 l8 4 l-8 4 z M84 34 l-8 4 l8 4 z', fill: '#f97316', stroke: '#1f1f1f', 'stroke-width': '1.3' }),
                sv('circle', { cx: '64', cy: '38', r: '3.6', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                sv('circle', { cx: '64', cy: '38', r: '1.4', fill: '#ef4444' })
              ]),

              // --- DC VILLAIN: DARKSEID APOKOLIPS ARMOR + CRIMSON OMEGA CREST ---
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M23 45 q0-17 19-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-17 0-17-17z', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2.8' }),
                sv('path', { d: 'M44 29 h28 l8 14 l-8 14 h-28 l-6-14 z', fill: '#1d4ed8', stroke: '#94a3b8', 'stroke-width': '2' }),
                sv('text', { 'class': 'arc-glow', x: '62', y: '48', 'text-anchor': 'middle', 'font-size': '15', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#ef4444', text: 'Ω' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M46 62 L55 82 L64 62 Z', fill: '#ef4444' })
              ]),

              // --- DC VILLAIN: DOOMSDAY SPIKED KRYPTONIAN BEHEMOTH ---
              sv('g', { 'class': 'acc acc-doomsday' }, [
                sv('path', { d: 'M40 27 q16-9 32-3 q16 4 19 19 q2 14-12 18 h-25', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                // Tattered green containment shorts
                sv('path', { d: 'M22 45 q0-15 18-17 h12 l-4 8 l5 7 l-5 8 l4 9 h-14 q-16 0-16-15 z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                // Protruding jagged ivory bone spikes along back & shoulders!
                sv('polygon', { points: '48,27 52,14 58,26', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '60,25 66,11 72,26', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '73,28 83,16 84,31', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '56,42 63,36 65,45', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.4' })
              ]),

              // --- MARVEL HERO: FALCON EXO-7 FLIGHT SUIT + JETPACK ---
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M26 45 q0-15 16-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-16 0-16-15z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Crimson tactical chest vest & V-wing stripes
                sv('path', { d: 'M46 29 h28 l6 12 l-8 14 h-22 l-6-13 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M52 34 L63 42 L74 34 M52 43 L63 51 L74 43', fill: 'none', stroke: '#f8fafc', 'stroke-width': '2.3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                // EXO-7 Backpack Thruster Unit + Flame
                sv('rect', { x: '32', y: '25', width: '16', height: '14', rx: '3', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('circle', { 'class': 'arc-glow', cx: '37', cy: '32', r: '2.6', fill: '#ef4444' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M32 39 L20 49 L35 45 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M33 40 L25 46 L35 44 Z', fill: '#fef08a' })
              ]),

              // --- MARVEL VILLAIN: SURTUR MOLTEN MUSPELHEIM DEMON ARMOR ---
              sv('g', { 'class': 'acc acc-surtur' }, [
                sv('path', { d: 'M24 45 q0-17 18-18 h32 q16 0 18 17 q2 16-18 18 h-32 q-18 0-18-17 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Charred volcanic obsidian shoulder & rib plates
                sv('path', { d: 'M36 29 h38 l8 14 l-9 15 h-34 l-6-14 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Glowing molten magma veins & Eternal Flame core!
                sv('path', { 'class': 'arc-glow', d: 'M42 35 l10 7 l12-6 l11 8 M44 48 l12-5 l10 6 l11-4', fill: 'none', stroke: '#f97316', 'stroke-width': '2.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('path', { 'class': 'arc-glow', d: 'M42 35 l10 7 l12-6 l11 8', fill: 'none', stroke: '#fef08a', 'stroke-width': '1.2', 'stroke-linecap': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '61,34 68,43 61,52 54,43', fill: '#fef08a', stroke: '#ea580c', 'stroke-width': '1.8' })
              ]),

              // --- MARVEL HERO: VENOM LIVING SYMBIOTE BODY + ICONIC WHITE SPIDER EMBLEM ---
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M23 45 q0-17 19-18 h32 q16 0 18 17 q2 16-18 18 h-32 q-18 0-19-17 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Iconic White Venom Spider Emblem wrapping across torso!
                sv('ellipse', { cx: '64', cy: '44', rx: '6.5', ry: '4.5', fill: '#ffffff' }),
                sv('circle', { cx: '72', cy: '44', r: '3.2', fill: '#ffffff' }),
                sv('path', { d: 'M62 41 L50 32 L40 35 M64 42 L52 38 L42 43 M64 46 L52 50 L42 54 M62 47 L50 56 L42 58 M68 41 L78 33 L86 35 M68 47 L78 55 L86 53', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),

              // --- MARVEL VILLAIN: CARNAGE CRIMSON & BLACK CHAOTIC SYMBIOTE BODY ---
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M24 45 q0-16 18-17 h32 q15 0 17 16 q2 15-16 17 h-33 q-18 0-18-16 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2.6' }),
                // Chaotic pitch-black symbiote veins!
                sv('path', { d: 'M32 35 q14 6 24-4 q10 8 22 2 M30 48 q16-6 28 5 q10-7 22-1 M46 30 l8 14 l-6 14 M64 30 l-5 15 l9 13', fill: 'none', stroke: '#09090b', 'stroke-width': '2.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),

              // --- BEN 10 #1: ULTIMATE HUMUNGOUSAUR ARMORED DINO SHELL + ULTIMATRIX ---
              sv('g', { 'class': 'acc acc-ulthumungousaur' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Metallic spiked dorsal carapace shell!
                sv('path', { d: 'M26 37 q16-14 48-6 l-6 14 q-18-6-40 2 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '38,28 43,16 49,27', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { points: '54,26 59,14 65,27', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Spiked green Ultimatrix dial on chest!
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '47', r: '6.8', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.8' }),
                sv('polygon', { points: '68,42 76,42 72,47 76,52 68,52 72,47', fill: '#22c55e' })
              ]),

              // --- BEN 10 #2: ULTIMATE SWAMPFIRE CHARRED WOOD + BLUE NAPALM PODS ---
              sv('g', { 'class': 'acc acc-ultswampfire' }, [
                sv('path', { d: 'M24 45 q0-16 18-17 h32 q15 0 17 16 q2 15-16 17 h-33 q-18 0-18-16 z', fill: '#3f2e21', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M34 32 l8 14 l-6 14 M52 30 l6 15 l-4 14', fill: 'none', stroke: '#1c1917', 'stroke-width': '2' }),
                // Glowing Cobalt-Blue Napalm Gel Pods!
                sv('circle', { 'class': 'arc-glow', cx: '42', cy: '40', r: '5.2', fill: '#38bdf8', stroke: '#1d4ed8', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '58', cy: '36', r: '4.6', fill: '#7dd3fc', stroke: '#1d4ed8', 'stroke-width': '1.6' }),
                // Ultimatrix chest dial
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '46', r: '6.2', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,41.5 75.5,41.5 72,46 75.5,50.5 68.5,50.5 72,46', fill: '#22c55e' })
              ]),

              // --- BEN 10 #3: ULTIMATE ECHO ECHO COBALT SONIC BODY + SONIC DISKS ---
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Silver speaker chassis + detachable sonic disks
                sv('circle', { cx: '42', cy: '42', r: '6.5', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.8' }),
                sv('circle', { cx: '42', cy: '42', r: '2.5', fill: '#38bdf8' }),
                sv('circle', { cx: '56', cy: '37', r: '5.5', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.6' }),
                sv('circle', { cx: '56', cy: '37', r: '2', fill: '#38bdf8' }),
                // Ultimatrix chest dial
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '45', r: '6.2', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,40.5 75.5,40.5 72,45 75.5,49.5 68.5,49.5 72,45', fill: '#22c55e' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#38bdf8' })
              ]),

              // --- BEN 10 #4: ULTIMATE BIG CHILL CRIMSON-BLACK CRYO-FLAME BODY ---
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M36 33 l14 12 l-14 12 M50 32 l14 13 l-14 13', fill: 'none', stroke: '#18181b', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'arc-glow', d: 'M36 38 h30 M38 48 h26', stroke: '#fb923c', 'stroke-width': '1.6', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '45', r: '6.2', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,40.5 75.5,40.5 72,45 75.5,49.5 68.5,49.5 72,45', fill: '#22c55e' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#fb923c' })
              ]),

              // --- BEN 10 #5: ULTIMATE SPIDERMONKEY BULKY GORILLA BODY ---
              sv('g', { 'class': 'acc acc-ultspidermonkey' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#312e81', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('path', { d: 'M44 33 q12 10 28 2 M46 47 q12 8 24 0', fill: 'none', stroke: '#1e1b4b', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '45', r: '6.5', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,40.5 75.5,40.5 72,45 75.5,49.5 68.5,49.5 72,45', fill: '#22c55e' })
              ]),

              // --- BEN 10 #6: ULTIMATE CANNONBOLT SPIKED METALLIC ARMOR SHELL ---
              sv('g', { 'class': 'acc acc-ultcannonbolt' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Segmented steel armor shell + gleaming spikes!
                sv('path', { d: 'M28 38 q16-14 48-6 l-6 14 q-18-6-40 2 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('polygon', { points: '34,29 38,15 44,28', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { points: '48,26 53,12 59,26', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { points: '62,28 68,15 73,29', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '46', r: '6.2', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,41.5 75.5,41.5 72,46 75.5,50.5 68.5,50.5 72,46', fill: '#22c55e' })
              ]),

              // --- BEN 10 #7: ULTIMATE WAY BIG COLOSSAL TOKUSTAR COSMIC ARMOR ---
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Cobalt blue & crimson Tokustar armor bands
                sv('path', { d: 'M28 30 h22 l6 14 l-6 16 h-22 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('path', { d: 'M52 29 h24 l10 14 l-10 15 h-24 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '44', r: '6.8', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.8' }),
                sv('polygon', { points: '68,39 76,39 72,44 76,49 68,49 72,44', fill: '#22c55e' })
              ]),

              // --- BEN 10 #8: ULTIMATE WILDMUTT MAROON BEAST + DORSAL SHARK FINS ---
              sv('g', { 'class': 'acc acc-ultwildmutt' }, [
                sv('path', { d: 'M23 45 q0-16 19-17 h32 q15 0 17 16 q2 15-16 17 h-34 q-18 0-18-16 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Towering ivory shark-fin dorsal spikes!
                sv('polygon', { points: '34,29 44,11 50,28', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '52,28 63,9 70,29', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '72', cy: '45', r: '6.2', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.6' }),
                sv('polygon', { points: '68.5,40.5 75.5,40.5 72,45 75.5,49.5 68.5,49.5 72,45', fill: '#22c55e' })
              ]),

              // --- TFP AUTOBOT #1: OPTIMUS PRIME RED-BLUE ARMOR + MATRIX OF LEADERSHIP ---
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Crimson-red upper cab chest armor + silver abs grille!
                sv('path', { d: 'M34 28 h42 q12 1 14 14 l-10 10 h-38 l-10-12 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Angled glowing cyan truck windshield chest plates + Matrix core!
                sv('polygon', { points: '48,32 61,32 58,42 46,42', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.6' }),
                sv('polygon', { points: '65,32 78,32 80,42 68,42', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '63', cy: '45', r: '4.8', fill: '#e0f2fe', stroke: '#38bdf8', 'stroke-width': '2' }),
                sv('rect', { x: '44', y: '48', width: '16', height: '10', rx: '2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.5' })
              ]),

              // --- TFP AUTOBOT #2: BUMBLEBEE YELLOW & BLACK RACING STRIPE ARMOR ---
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M24 45 q0-16 18-17 h32 q15 0 17 16 q2 15-16 17 h-33 q-18 0-18-16 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M34 29 h42 q10 1 13 13 l-10 14 h-36 l-10-14 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Iconic TFP twin black racing stripes!
                sv('path', { d: 'M48 30 v26 M60 30 v26', stroke: '#18181b', 'stroke-width': '4.5' }),
                sv('circle', { 'class': 'arc-glow', cx: '74', cy: '44', r: '4', fill: '#38bdf8', stroke: '#1f1f1f', 'stroke-width': '1.3' })
              ]),

              // --- TFP AUTOBOT #3: ARCEE COBALT & NEON-PINK MOTORCYCLE ARMOR ---
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M42 29 h28 l8 12 l-9 15 h-22 l-7-14 z', fill: '#1d4ed8', stroke: '#cbd5e1', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M48 36 L62 44 L76 36 M50 47 L62 53 L74 47', fill: 'none', stroke: '#f472b6', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),

              // --- TFP AUTOBOT #4: BULKHEAD HEAVY OLIVE-GREEN WRECKER CHASSIS ---
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M21 45 q0-18 20-19 h34 q16 0 18 18 q2 17-18 18 h-36 q-18 0-18-17 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                // Heavy gunmetal armored truck front bumper & headlights!
                sv('rect', { x: '44', y: '31', width: '36', height: '24', rx: '5', fill: '#3f6212', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('rect', { x: '50', y: '37', width: '24', height: '12', rx: '2', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '55', cy: '43', r: '2.5', fill: '#fef08a' }),
                sv('circle', { 'class': 'arc-glow', cx: '69', cy: '43', r: '2.5', fill: '#fef08a' })
              ]),

              // --- TFP DECEPTICON #1: MEGATRON JAGGED SILVER ARMOR + DARK ENERGON VEINS ---
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M22 45 q0-17 20-18 h32 q16 0 18 17 q2 16-18 18 h-34 q-18 0-18-17 z', fill: '#64748b', stroke: '#0f172a', 'stroke-width': '2.8' }),
                sv('path', { d: 'M36 28 h38 l12 14 l-10 15 h-34 l-8-14 z', fill: '#94a3b8', stroke: '#0f172a', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Glowing Violet Dark Energon veins & Decepticon emblem!
                sv('path', { 'class': 'arc-glow', d: 'M42 36 l12 8 l10-6 l12 9 M44 49 l14-5 l10 6', fill: 'none', stroke: '#a855f7', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '63,34 70,39 63,50 56,39', fill: '#9333ea', stroke: '#e9d5ff', 'stroke-width': '1.5' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M46 62 L55 82 L64 62 Z', fill: '#a855f7' })
              ]),

              // --- TFP DECEPTICON #2: STARSCREAM SLEEK SILVER & CRIMSON SEEKER ARMOR ---
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M44 29 h28 l8 12 l-9 15 h-22 l-7-14 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M46 34 h30 M48 48 h26', stroke: '#dc2626', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                sv('polygon', { points: '61,36 66,40 61,47 56,40', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#ef4444' })
              ]),

              // --- TFP DECEPTICON #3: SOUNDWAVE STEALTH INDIGO ARMOR + LASERBEAK CHEST ---
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M25 45 q0-15 17-16 h32 q14 0 16 15 q2 14-14 16 h-34 q-17 0-17-15 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2.6' }),
                // Laserbeak stealth silhouette nested directly across Soundwave's chest!
                sv('polygon', { points: '42,43 60,31 78,43 60,55', fill: '#312e81', stroke: '#a855f7', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { 'class': 'arc-glow', d: 'M48 43 L60 36 L72 43 L60 50 Z', fill: 'none', stroke: '#e879f9', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 77 L62 61 Z', fill: '#a855f7' })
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
              sv('g', { 'class': 'sp-el sp-tortoise-el' }, [
                sv('path', { 'class': 'ol', d: 'M32 57 q-2 9 -1 16 q0 3 4 3 h9 q3 0 3-3 q1-7 0-16 z', fill: 'var(--fur)' }),
                sv('circle', { cx: '45.5', cy: '74', r: '1.8', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '42', cy: '74.5', r: '1.6', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { 'class': 'tort-cherry-dot', cx: '38', cy: '66', r: '2.2', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'sp-el sp-dino-el' }, [
                sv('path', { 'class': 'ol', d: 'M32 56 q-2 10 -1 18 q0 2 4 2 h9 q3 0 3-2 q1-8 0-18 z', fill: 'var(--fur)' }),
                sv('circle', { cx: '45.5', cy: '74.5', r: '1.7', fill: 'var(--claw, #5c2c0c)' }),
                sv('circle', { cx: '42', cy: '75', r: '1.6', fill: 'var(--claw, #5c2c0c)' })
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
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-batman acc-blackwidow acc-hawkeye' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#dc2626', stroke: '#facc15', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#15803d', stroke: '#facc15', 'stroke-width': '1.6' })
              ]),
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M34 60 h11 l-1 16 h-10 z', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 65 h11', stroke: '#dc2626', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 92 L43 76 Z', fill: '#f97316' })
              ]),
              sv('g', { 'class': 'acc acc-surtur' }, [
                sv('path', { d: 'M33 58 h12 l-1 18 h-11 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M36 62 l4 6 l-3 6', fill: 'none', stroke: '#f97316', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M33 58 h12 l-1 18 h-11 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M34 60 h11 l-1 16 h-10 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2' }),
                sv('path', { d: 'M36 62 l4 7 l-3 6', fill: 'none', stroke: '#09090b', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 92 L43 76 Z', fill: '#38bdf8' })
              ]),
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 92 L43 76 Z', fill: '#fb923c' })
              ]),
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M33 58 h12 l-1 18 h-11 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M34 65 h11', stroke: '#f8fafc', 'stroke-width': '2.6' })
              ]),
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M33 59 h12 l-1 17 h-11 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('path', { d: 'M34 64 h11', stroke: '#cbd5e1', 'stroke-width': '2.4' })
              ]),
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 67 h11', stroke: '#18181b', 'stroke-width': '3' })
              ]),
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 66 h11', stroke: '#f472b6', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M33 58 h12 l-1 18 h-11 z', fill: '#3f6212', stroke: '#1f1f1f', 'stroke-width': '2.2' })
              ]),
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M33 58 h12 l-1 18 h-11 z', fill: '#475569', stroke: '#0f172a', 'stroke-width': '2.2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#a855f7' })
              ]),
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 65 h11', stroke: '#dc2626', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 92 L43 76 Z', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2' }),
                sv('path', { d: 'M34 66 h11', stroke: '#a855f7', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 92 L43 76 Z', fill: '#a855f7' })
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
              sv('g', { 'class': 'sp-el sp-tortoise-el' }, [
                sv('path', { 'class': 'ol', d: 'M70 57 q-1 9 0 16 q0 3 4 3 h9 q3 0 3-3 q0-7 0-16 z', fill: 'var(--fur)' }),
                sv('circle', { cx: '84', cy: '74', r: '1.8', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '80.5', cy: '74.5', r: '1.6', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { 'class': 'tort-cherry-dot', cx: '76', cy: '66', r: '2.2', fill: '#ef4444' })
              ]),
              sv('g', { 'class': 'sp-el sp-dino-el' }, [
                sv('path', { 'class': 'ol', d: 'M70 56 q-1 10 0 18 q0 2 4 2 h9 q3 0 3-2 q0-8 0-18 z', fill: 'var(--fur)' }),
                sv('circle', { cx: '84', cy: '74.5', r: '1.7', fill: 'var(--claw, #5c2c0c)' }),
                sv('circle', { cx: '80.5', cy: '75', r: '1.6', fill: 'var(--claw, #5c2c0c)' })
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
              // BLACK WIDOW ELECTRIC SHOCK HAND (WIDOW'S BITE WRIST STINGERS + CRACKLING CYAN LIGHTNING!)
              sv('g', { 'class': 'acc acc-blackwidow' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2' }),
                // Glowing Widow's Bite stinger cuff
                sv('rect', { 'class': 'arc-glow', x: '71', y: '62', width: '12.5', height: '4.5', rx: '2', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' }),
                // Crackling Electric Shock Hand Aura + Lightning Bolts!
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '72', r: '7.5', fill: 'rgba(56,189,248,0.45)', stroke: '#e0f2fe', 'stroke-width': '1.5' }),
                sv('path', { 'class': 'arc-glow', d: 'M77 68 l5-3 l-2 5 l7-2 M79 75 l6 2 l-3 4 l7-1', fill: 'none', stroke: '#7dd3fc', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),
              // HAWKEYE PURPLE ARCHER GAUNTLET
              sv('g', { 'class': 'acc acc-hawkeye' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#581c87', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 64 h11', stroke: '#c084fc', 'stroke-width': '2.2' })
              ]),
              // SUPERMAN RED BOOT
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#38bdf8' })
              ]),
              // BATMAN SCALLOPED FIN GAUNTLET
              sv('g', { 'class': 'acc acc-batman' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#111827', stroke: '#030712', 'stroke-width': '2' }),
                sv('path', { d: 'M71 63 l-4-2 l4-1 M71 68 l-4-2 l4-1', fill: '#334155', stroke: '#030712', 'stroke-width': '1' })
              ]),
              // FLASH GOLDEN SPEED BOOT + LIGHTNING WING
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 64 l-7-3 l5 6', fill: '#fde047', stroke: '#991b1b', 'stroke-width': '1.2' })
              ]),
              // WONDER WOMAN SILVER BRACELET OF SUBMISSION
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 63 h11 M72 72 h11', stroke: '#facc15', 'stroke-width': '2.2' })
              ]),
              // AQUAMAN SEA-GREEN FINNED GAUNTLET
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#15803d', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M71 65 l-5-3 l5 7', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              // CYBORG WHITE-NOISE SONIC CANNON PAW!
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M70 59 h15 q4 8 0 17 h-15 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('circle', { 'class': 'arc-glow', cx: '85', cy: '68', r: '5.5', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.5' }),
                sv('circle', { cx: '85', cy: '68', r: '2.5', fill: '#ffffff' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#38bdf8' })
              ]),
              // JOKER PURPLE GLOVE + PLAYING CARD
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('rect', { x: '81', y: '64', width: '8', height: '11', rx: '1.5', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.3', transform: 'rotate(14 85 69)' })
              ]),
              // DARKSEID HEAVY ARMORED GAUNTLET
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M70 57 h14 q3 9 0 19 h-14 z', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#ef4444' })
              ]),
              // DOOMSDAY BONE-SPIKED MONSTROUS FIST
              sv('g', { 'class': 'acc acc-doomsday' }, [
                sv('path', { d: 'M70 52 q-4 12 -1 24 h14 q3-12 0-24 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('polygon', { points: '82,61 93,58 83,66', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('polygon', { points: '83,68 95,69 83,73', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.5' })
              ]),
              // FALCON ARMORED RED-SILVER FLIGHT BOOT
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 65 h11', stroke: '#cbd5e1', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 92 L81 76 Z', fill: '#f97316' })
              ]),
              // SURTUR MOLTEN MAGMA CLAW GAUNTLET
              sv('g', { 'class': 'acc acc-surtur' }, [
                sv('path', { d: 'M69 54 q-4 11 -1 22 h14 q3-11 0-22 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'arc-glow', d: 'M72 60 l7 5 l-5 6 l6 4', fill: 'none', stroke: '#fb923c', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
              ]),
              // VENOM CLAWED SYMBIOTE PAW
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M69 54 q-4 11 -1 22 h14 q3-11 0-22 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('rect', { x: '73', y: '64', width: '5', height: '5', rx: '1', fill: '#ffffff' })
              ]),
              // CARNAGE SYMBIOTE BATTLE-AXE PAW!
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M70 58 h13 l-1 18 h-12 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2.2' }),
                sv('path', { d: 'M82 61 Q96 58 96 71 Q89 77 82 74 Z', fill: '#dc2626', stroke: '#09090b', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M84 65 l8 2 M84 70 l8 1', stroke: '#09090b', 'stroke-width': '1.6' })
              ]),
              // ULTIMATE HUMUNGOUSAUR BIO-GATLING ROCKET GAUNTLET!
              sv('g', { 'class': 'acc acc-ulthumungousaur' }, [
                sv('path', { d: 'M69 55 h15 q3 10 0 21 h-15 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('circle', { cx: '85', cy: '63', r: '3', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.2' }),
                sv('circle', { cx: '85', cy: '70', r: '3', fill: '#111827', stroke: '#94a3b8', 'stroke-width': '1.2' })
              ]),
              // ULTIMATE ECHO ECHO SONIC GAUNTLET + BOOT
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '68', r: '4.5', fill: '#cbd5e1', stroke: '#38bdf8', 'stroke-width': '1.5' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 92 L81 76 Z', fill: '#38bdf8' })
              ]),
              // ULTIMATE BIG CHILL FLAME BOOT
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#7f1d1d', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 92 L81 76 Z', fill: '#fb923c' })
              ]),
              // ULTIMATE WAY BIG COSMIC BLADE FIN GAUNTLET
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M70 57 h14 l-1 19 h-13 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('polygon', { points: '70,62 60,57 60,72 70,70', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' })
              ]),
              // TFP OPTIMUS PRIME RED GAUNTLET + GLOWING ORANGE-CYAN ENERGON BLADE!
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M70 58 h13 l-1 18 h-12 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
                sv('polygon', { 'class': 'arc-glow', points: '82,63 102,59 99,67 82,70', fill: '#f97316', stroke: '#fef08a', 'stroke-width': '1.5', 'stroke-linejoin': 'round' })
              ]),
              // TFP BUMBLEBEE PLASMA STINGER CANNON PAW!
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('rect', { x: '80', y: '64', width: '10', height: '7', rx: '2', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('circle', { 'class': 'arc-glow', cx: '90', cy: '67.5', r: '3.2', fill: '#38bdf8' })
              ]),
              // TFP ARCEE ENERGON WRIST BLADE!
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('polygon', { 'class': 'arc-glow', points: '82,64 101,60 97,68 82,70', fill: '#38bdf8', stroke: '#e0f2fe', 'stroke-width': '1.4', 'stroke-linejoin': 'round' })
              ]),
              // TFP BULKHEAD MASSIVE WRECKING BALL FIST!
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M70 55 h13 l-1 17 h-12 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('circle', { cx: '83', cy: '71', r: '9.5', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('circle', { cx: '80', cy: '68', r: '2.5', fill: '#94a3b8' })
              ]),
              // TFP MEGATRON ICONIC DARK-ENERGON FUSION CANNON!
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M70 57 h13 l-1 19 h-12 z', fill: '#64748b', stroke: '#0f172a', 'stroke-width': '2.2' }),
                sv('rect', { x: '76', y: '58', width: '24', height: '11', rx: '3', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2' }),
                sv('line', { 'class': 'arc-glow', x1: '80', y1: '63.5', x2: '97', y2: '63.5', stroke: '#a855f7', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                sv('circle', { 'class': 'arc-glow', cx: '99', cy: '63.5', r: '3.4', fill: '#ef4444' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#a855f7' })
              ]),
              // TFP STARSCREAM CRIMSON NULL-RAY MISSILE POD!
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M79 63 h16 l4 3 l-4 3 h-16 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 92 L81 76 Z', fill: '#ef4444' })
              ]),
              // TFP SOUNDWAVE STEALTH GAUNTLET + VIOLET SONIC PULSE
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M72 60 h11 l-1 16 h-10 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2' }),
                sv('circle', { 'class': 'arc-glow', cx: '83', cy: '70', r: '4.8', fill: 'rgba(168,85,247,0.55)', stroke: '#e879f9', 'stroke-width': '1.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 92 L81 76 Z', fill: '#a855f7' })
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
                sv('g', { 'class': 'jr-patches' }, [
                  sv('path', { d: 'M82 22 q8-7 20-4 q7 4 7 13 q-3 7-12 7 q-11-1-15-9 q-2-4 0-7 z', fill: '#b45309' }),
                  sv('ellipse', { cx: '103', cy: '29', rx: '7.5', ry: '6.2', fill: '#b45309' })
                ]),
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
                sv('g', { 'class': 'mal-coat' }, [
                  sv('path', { d: 'M84 20 q12-5 24 0 l-4 8 q-8-6-16 0 z', fill: '#1f2937' }),
                  sv('path', { d: 'M80 34 q-3 7 4 11 l4-4 l-1-6 z', fill: '#ffffff' }),
                  sv('circle', { cx: '103', cy: '23.5', r: '1.7', fill: '#f8fafc', opacity: '0.85' })
                ]),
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
              sv('g', { 'class': 'sp-el sp-tortoise-el' }, [
                // Smooth arched neck + plump kawaii tortoise head aligned to base eyes (104, 29)!
                sv('path', { 'class': 'ol', d: 'M78 48 q2-12 7-19 q4-13 17-13 q17 0 19 15 q1 12-11 16 q-8 2-15 1 q-4 5-17 0 z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '110', cy: '36.5', rx: '4', ry: '2.3', fill: 'var(--accent)', opacity: '0.72' }),
                sv('ellipse', { 'class': 'tort-cherry-dot', cx: '98', cy: '20', rx: '5.5', ry: '2.5', fill: '#ef4444' }),
                sv('circle', { cx: '116.5', cy: '33', r: '1.1', fill: '#1f1f1f' }),
                sv('path', { d: 'M108 41 q5 4 10-1', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'sp-el sp-dino-el' }, [
                // Plump smooth yellow Dino head aligned for superhero costumes!
                sv('path', { 'class': 'ol', d: 'M76 34 q0-19 20-19 q19 0 22 16 q2 15-16 17 h-10 q-16 0-16-14 z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '108', cy: '36.5', rx: '4.2', ry: '2.4', fill: 'var(--accent)', opacity: '0.62' }),
                sv('path', { d: 'M106 41 q5 4 10-1', fill: 'none', stroke: '#78350f', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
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

              // 3. Thor
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M80 22 q4-13 18-13 q13 0 16 11 h-34 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M88 18 l-14-12 l4 12 l-9-2 l10 8 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('g', {}, [
                  sv('path', { d: 'M116 44 l12-2', stroke: '#78350f', 'stroke-width': '3.2', 'stroke-linecap': 'round' }),
                  sv('rect', { x: '123', y: '34', width: '11', height: '15', rx: '2', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                  sv('path', { d: 'M126 37 h5 M126 42 h5', stroke: '#38bdf8', 'stroke-width': '1.4' })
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

              // MARVEL HERO: Hawkeye Purple Tactical Shades + Recurve Bow!
              sv('g', { 'class': 'acc acc-hawkeye' }, [
                sv('path', { d: 'M82 21 q7-9 18-8 l4-4 l3 4 q6 0 9 7 q-13-4-24-1 z', fill: '#78350f', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('path', { d: 'M97 25 h15 q1 7-6 8 q-8 0-9-8 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M97 26 l-9-3', stroke: '#1f1f1f', 'stroke-width': '2' }),
                // Drawn Recurve Bow held beside face!
                sv('path', { d: 'M117 14 Q134 34 117 56', fill: 'none', stroke: '#581c87', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                sv('line', { x1: '117', y1: '15', x2: '117', y2: '55', stroke: '#e2e8f0', 'stroke-width': '1.2' }),
                sv('path', { d: 'M112 35 h18 l-4-3 M130 35 l-4 3', stroke: '#c084fc', 'stroke-width': '2', 'stroke-linecap': 'round' })
              ]),

              // MARVEL HERO: Black Widow Fiery Auburn Spy Hair
              sv('g', { 'class': 'acc acc-blackwidow' }, [
                sv('path', { d: 'M74 33 C72 14, 92 10, 108 15 C115 17, 118 23, 116 27 C104 20, 88 22, 82 36 C78 39, 74 37, 74 33 Z', fill: '#c2410c', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M82 20 q10-4 22-1', fill: 'none', stroke: '#fb923c', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
              ]),

              // DC HERO: Superman Jet-Black Hair + Iconic Spit-Curl!
              sv('g', { 'class': 'acc acc-superman' }, [
                sv('path', { d: 'M78 24 q4-13 21-12 q11 0 16 9 q-14-4-27 3 q-5 2-10 0 z', fill: '#0f172a', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Iconic S-shaped spit curl on forehead!
                sv('path', { d: 'M108 18 q4 4-1 7 q-3 1-2-2', fill: 'none', stroke: '#0f172a', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
              ]),

              // DC HERO: Batman Pointed Bat-Cowl + Fierce Glowing White Eyes!
              sv('g', { 'class': 'acc acc-batman' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q5 2 5 6 h-15 q-6 7-14 7 h-14 z', fill: '#111827', stroke: '#030712', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
                // Tall pointed Bat-ears!
                sv('path', { d: 'M83 20 L80 -4 L93 16 Z M99 18 L104 -5 L111 18 Z', fill: '#111827', stroke: '#030712', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 109,31 101,30', fill: '#ffffff' })
              ]),

              // DC HERO: Wonder Woman Golden Star Tiara + Flowing Dark Hair
              sv('g', { 'class': 'acc acc-wonderwoman' }, [
                sv('path', { d: 'M73 34 C71 15, 91 10, 108 15 C115 17, 117 22, 115 26 C103 19, 86 22, 80 37 Z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('path', { d: 'M84 22 L101 12 L116 22 L114 26 L101 19 L86 26 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '101,15 102.5,18.2 106,18.5 103.3,20.5 104,23.8 101,22 98,23.8 98.7,20.5 96,18.5 99.5,18.2', fill: '#dc2626' })
              ]),

              // DC HERO: The Flash Crimson Cowl + Golden Lightning Ear-Wings!
              sv('g', { 'class': 'acc acc-flash' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q5 2 5 6 h-15 q-6 7-14 7 h-14 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                // Golden lightning ear-wings sweeping back!
                sv('path', { d: 'M92 26 L72 13 L84 26 L75 29 L92 32 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 110,31 101,30', fill: '#fef08a', stroke: '#991b1b', 'stroke-width': '1' })
              ]),

              // DC HERO: Aquaman Flowing Blonde Hair + Golden Trident of Poseidon!
              sv('g', { 'class': 'acc acc-aquaman' }, [
                sv('path', { d: 'M74 32 C72 14, 92 10, 108 15 C115 17, 117 22, 115 26 C103 20, 88 22, 81 35 Z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('path', { d: 'M105 44 q6 4 11 0', fill: 'none', stroke: '#ca8a04', 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
                // Gleaming Golden Trident of Poseidon!
                sv('g', {}, [
                  sv('path', { d: 'M116 58 L126 12', stroke: '#eab308', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M118 16 L121 3 M126 14 L128 -2 M132 18 L136 5', stroke: '#facc15', 'stroke-width': '2.8', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M118 16 Q126 22 132 18', fill: 'none', stroke: '#facc15', 'stroke-width': '2.8', 'stroke-linecap': 'round' })
                ])
              ]),

              // DC HERO: Cyborg Titanium Faceplate + Glowing Crimson Cyber-Eye!
              sv('g', { 'class': 'acc acc-cyborg' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M92 17 v30 M82 32 h38', stroke: '#475569', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '105', cy: '29', r: '4.6', fill: '#ef4444', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('circle', { cx: '105', cy: '29', r: '1.8', fill: '#ffffff' })
              ]),

              // DC VILLAIN: The Joker Wild Green Hair + Sinister Red Grin!
              sv('g', { 'class': 'acc acc-joker' }, [
                sv('path', { d: 'M75 26 L71 14 L82 17 L86 5 L96 14 L105 4 L110 15 L118 12 L114 23 Q98 17 75 26 Z', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Wide crimson Joker smile!
                sv('path', { d: 'M102 41 Q112 51 122 39', fill: 'none', stroke: '#dc2626', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M105 42 Q112 48 119 41', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
              ]),

              // DC VILLAIN: Darkseid Apokolips Helmet + Blazing Red Omega Eyes!
              sv('g', { 'class': 'acc acc-darkseid' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#334155', stroke: '#0f172a', 'stroke-width': '2.6' }),
                sv('path', { d: 'M82 22 h32 l-2 15 h-28 z', fill: '#475569', stroke: '#0f172a', 'stroke-width': '1.8' }),
                sv('path', { d: 'M88 37 l4 6 M98 37 l2 8 M110 38 l-3 7', stroke: '#1e293b', 'stroke-width': '1.8' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,27 110,32 101,31', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.2' })
              ]),

              // DC VILLAIN: Doomsday Bone-Spiked Skull Crest + Blazing Red Rage Eyes!
              sv('g', { 'class': 'acc acc-doomsday' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Jagged bone spikes bursting from brow & chin!
                sv('polygon', { points: '84,18 78,4 92,15', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '96,16 101,0 107,16', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '109,18 119,6 116,22', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('polygon', { points: '108,45 114,55 118,45', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,27 110,32 101,31', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.2' })
              ]),

              // MARVEL HERO: Falcon Red Tactical Flight Goggles + Silver Comm-Frame!
              sv('g', { 'class': 'acc acc-falcon' }, [
                sv('path', { d: 'M95 24 h18 q2 8-7 9 q-10 0-11-9 z', fill: '#ef4444', stroke: '#e2e8f0', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M99 26 h10', stroke: '#fef08a', 'stroke-width': '1.5', 'stroke-linecap': 'round', opacity: '0.85' }),
                sv('path', { d: 'M95 26 l-14-3', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '82', cy: '24', r: '2.8', fill: '#dc2626', stroke: '#e2e8f0', 'stroke-width': '1.2' })
              ]),

              // MARVEL VILLAIN: Surtur Twin Sweeping Demon Horns + Eternal Flame Crown + Twilight Sword!
              sv('g', { 'class': 'acc acc-surtur' }, [
                // Charred obsidian demon skull mask
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#292524', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Massive iconic twin curved demon horns forming Surtur's fiery crown!
                sv('path', { d: 'M86 19 C70 6, 70 -16, 86 -20 C82 -6, 86 5, 96 15 Z', fill: '#1c1917', stroke: '#f97316', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M101 16 C106 -4, 122 -18, 134 -14 C122 -4, 116 6, 112 18 Z', fill: '#1c1917', stroke: '#f97316', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                // Blazing Eternal Flame roaring between the horns!
                sv('path', { 'class': 'arc-glow', d: 'M88 16 Q93 -8 100 6 Q105 -12 110 15 Q99 12 88 16 Z', fill: '#fef08a', stroke: '#ea580c', 'stroke-width': '1.6' }),
                // Blazing molten gold-white demon eyes & roaring lava jaw!
                sv('polygon', { 'class': 'arc-glow', points: '100,25 113,27 110,32 101,31', fill: '#fef08a', stroke: '#ea580c', 'stroke-width': '1.2' }),
                sv('path', { 'class': 'arc-glow', d: 'M104 38 l4 5 l4-4 l4 4 l3-4', fill: 'none', stroke: '#f97316', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
                // Flaming Twilight Sword held at side!
                sv('g', {}, [
                  sv('path', { d: 'M116 56 L124 38', stroke: '#451a03', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M117 41 L130 46', stroke: '#facc15', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                  sv('polygon', { 'class': 'arc-glow', points: '122,42 135,4 139,8 127,44', fill: '#f97316', stroke: '#fef08a', 'stroke-width': '1.5', 'stroke-linejoin': 'round' })
                ])
              ]),

              // MARVEL HERO: Venom Pitch-Black Symbiote Head + Jagged White Eyes + Long Crimson Tongue!
              sv('g', { 'class': 'acc acc-venom' }, [
                sv('path', { d: 'M76 34 q0-19 21-19 q18 0 20 16 q6 2 6 8 q0 9-13 9 h-16 q-18 0-18-14 z', fill: '#09090b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Iconic jagged white curved Venom eyes!
                sv('path', { 'class': 'arc-glow', d: 'M94 23 Q106 18 114 27 Q108 35 97 31 Q101 27 94 23 Z', fill: '#ffffff', stroke: '#000000', 'stroke-width': '1.4', 'stroke-linejoin': 'round' }),
                // Jagged toothy Venom jaws + long flicking crimson tongue!
                sv('path', { d: 'M102 38 l3 5 l3-4 l3 5 l3-4 l4 4', fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M113 43 C124 44, 131 53, 125 59 C121 62, 117 57, 121 54', fill: 'none', stroke: '#ef4444', 'stroke-width': '4.4', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M113 43 C124 44, 131 53, 125 59', fill: 'none', stroke: '#fca5a5', 'stroke-width': '1.3', 'stroke-linecap': 'round' })
              ]),

              // MARVEL VILLAIN: Carnage Crimson Symbiote Head + Black Tendrils + Wicked Grin!
              sv('g', { 'class': 'acc acc-carnage' }, [
                sv('path', { d: 'M77 34 q0-18 20-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-17 0-17-13 z', fill: '#b91c1c', stroke: '#09090b', 'stroke-width': '2.6' }),
                sv('path', { d: 'M82 22 l10 6 l-6 10 M92 17 l6 8 M80 34 l12-3', fill: 'none', stroke: '#09090b', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                sv('path', { 'class': 'arc-glow', d: 'M95 23 Q107 19 114 27 Q107 34 98 30 Z', fill: '#ffffff', stroke: '#09090b', 'stroke-width': '1.5' }),
                sv('path', { d: 'M102 39 l3 4 l3-4 l3 4 l3-4 l4 4', fill: 'none', stroke: '#09090b', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),

              // BEN 10 #1: Ultimate Humungousaur Spiked Armored Helmet + Glowing Green Eyes!
              sv('g', { 'class': 'acc acc-ulthumungousaur' }, [
                sv('path', { d: 'M76 34 q0-18 20-18 q18 0 20 15 q7 2 7 9 q0 8-13 8 h-16 q-18 0-18-14 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Blue-grey spiked armored war helmet!
                sv('path', { d: 'M76 28 q4-16 22-16 q16 0 20 14 l-10 3 q-14-6-32-1 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '94,13 98,1 104,13', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,27 110,32 101,31', fill: '#22c55e', stroke: '#14532d', 'stroke-width': '1.2' }),
                sv('path', { d: 'M107 40 l3 4 l3-4 l3 4', fill: 'none', stroke: '#ffffff', 'stroke-width': '2' })
              ]),

              // BEN 10 #2: Ultimate Swampfire Charred Bark Head + Blazing Blue Flame Crown!
              sv('g', { 'class': 'acc acc-ultswampfire' }, [
                sv('path', { d: 'M77 34 q0-18 20-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-17 0-17-13 z', fill: '#3f2e21', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Blazing Cobalt-Blue Flame Crest!
                sv('path', { 'class': 'arc-glow', d: 'M82 19 Q82 4 91 10 Q96 -6 102 8 Q109 -4 113 11 Q120 7 116 21 Q99 16 82 19 Z', fill: '#38bdf8', stroke: '#1d4ed8', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { 'class': 'arc-glow', d: 'M90 17 Q96 4 102 12 Q107 4 111 16 Z', fill: '#e0f2fe' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 109,32 101,31', fill: '#7dd3fc', stroke: '#1d4ed8', 'stroke-width': '1.2' })
              ]),

              // BEN 10 #3: Ultimate Echo Echo Sleek Cobalt Sonic Head + Glowing Green Eyes!
              sv('g', { 'class': 'acc acc-ultechoecho' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-12 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                sv('path', { d: 'M86 18 h18 l4 6 h-24 z', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.4' }),
                sv('circle', { cx: '85', cy: '31', r: '5', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.5' }),
                sv('circle', { cx: '85', cy: '31', r: '2', fill: '#38bdf8' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,26 110,32 101,31', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1.2' })
              ]),

              // BEN 10 #4: Ultimate Big Chill Crimson Cryo-Moth Hood + Blazing Orange Eyes!
              sv('g', { 'class': 'acc acc-ultbigchill' }, [
                sv('path', { d: 'M74 36 q0-23 23-23 q19 0 21 17 q6 4 4 11 q-3 7-14 7 h-16 q-18 0-18-12 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M94 20 q16 0 19 14 q0 10-12 11 h-8 q-6-10 1-25 z', fill: '#18181b' }),
                sv('path', { d: 'M93 15 q-6-12 4-14 M106 15 q5-11 12-9', fill: 'none', stroke: '#fb923c', 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '99,26 112,26 110,32 100,31', fill: '#fef08a', stroke: '#ea580c', 'stroke-width': '1.2' })
              ]),

              // BEN 10 #5: Ultimate Spidermonkey Gorilla Brow + 4 Glowing Green Spider Eyes!
              sv('g', { 'class': 'acc acc-ultspidermonkey' }, [
                sv('path', { d: 'M76 34 q0-18 20-18 q18 0 20 15 q6 2 6 9 q0 8-13 8 h-16 q-17 0-17-14 z', fill: '#312e81', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M82 18 l5-7 l6 4 l6-6 l5 7 l6-4 l3 8', fill: '#1e1b4b', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                // 4 Glowing Emerald Spider Eyes!
                sv('circle', { 'class': 'arc-glow', cx: '101', cy: '26', r: '3.2', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1.1' }),
                sv('circle', { 'class': 'arc-glow', cx: '109', cy: '27', r: '3.2', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1.1' }),
                sv('circle', { 'class': 'arc-glow', cx: '104', cy: '32', r: '2.2', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1' }),
                sv('circle', { 'class': 'arc-glow', cx: '111', cy: '32', r: '2.2', fill: '#4ade80', stroke: '#14532d', 'stroke-width': '1' })
              ]),

              // BEN 10 #6: Ultimate Cannonbolt Spiked Armored Dome + Green Eyes!
              sv('g', { 'class': 'acc acc-ultcannonbolt' }, [
                sv('path', { d: 'M77 34 q0-18 20-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-17 0-17-13 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M78 24 q6-12 22-12 q14 0 18 11 z', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('polygon', { points: '94,13 99,1 105,13', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 109,32 101,31', fill: '#22c55e', stroke: '#14532d', 'stroke-width': '1.2' })
              ]),

              // BEN 10 #7: Ultimate Way Big Colossal Triple-Crest Cosmic Tokustar Head!
              sv('g', { 'class': 'acc acc-ultwaybig' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Towering Central Crest Fin + Twin Swept Side Horns!
                sv('path', { d: 'M92 17 L101 -16 L112 17 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M84 20 L74 -4 L90 15 Z M108 18 L122 -2 L114 22 Z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,26 110,32 101,31', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' })
              ]),

              // BEN 10 #8: Ultimate Wildmutt Eyeless Maroon Vulpimancer + Shark-Fin Crest + Gill Slits!
              sv('g', { 'class': 'acc acc-ultwildmutt' }, [
                sv('path', { d: 'M76 34 q0-18 20-18 q17 0 19 15 q7 2 7 9 q0 8-13 8 h-16 q-17 0-17-14 z', fill: '#991b1b', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Ivory head shark-fin spike!
                sv('polygon', { points: '86,18 98,-4 108,18', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Iconic Vulpimancer Breathing Gill Slits (No eyes!)
                sv('path', { d: 'M84 27 v8 M89 26 v10 M94 27 v8', stroke: '#450a0a', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                // Feral fanged jaws!
                sv('path', { d: 'M105 40 l3 5 l3-4 l3 5 l3-4', fill: 'none', stroke: '#fef3c7', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),

              // TFP AUTOBOT #1: Optimus Prime Blue Crested Helmet + Silver Battle Mask + Cyan Optics!
              sv('g', { 'class': 'acc acc-optimus' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-12 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                // Iconic blue side antenna horns & central crest!
                sv('path', { d: 'M85 18 L81 -2 L91 15 Z M96 16 L101 2 L106 16 Z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                // Silver metallic battle faceplate!
                sv('path', { d: 'M98 34 h22 l-3 12 h-16 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M104 38 h10 M106 42 h7', stroke: '#475569', 'stroke-width': '1.4' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,26 110,31 101,31', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' })
              ]),

              // TFP AUTOBOT #2: Bumblebee Yellow & Black Horned Helm + Battle Visor + Cyan Optics!
              sv('g', { 'class': 'acc acc-bumblebee' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                sv('path', { d: 'M84 19 L78 4 L92 16 Z M100 16 L108 3 L112 18 Z', fill: '#eab308', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M96 22 h19 l2 19 h-17 z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('circle', { 'class': 'arc-glow', cx: '105', cy: '29', r: '3.8', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' }),
                sv('circle', { cx: '112', cy: '38', r: '2.6', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),

              // TFP AUTOBOT #3: Arcee Sleek Winged Cobalt-Blue & Pink Helm Crest!
              sv('g', { 'class': 'acc acc-arcee' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Swept wing-like blue-pink head crest!
                sv('path', { d: 'M88 22 L72 6 L84 26 Z M96 17 L104 2 L109 19 Z', fill: '#1d4ed8', stroke: '#f472b6', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 25 h19 l1 16 h-17 z', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,27 111,27 110,32 101,31', fill: '#38bdf8', stroke: '#1d4ed8', 'stroke-width': '1.1' })
              ]),

              // TFP AUTOBOT #4: Bulkhead Heavy Olive-Green Jaw-Guard Helmet!
              sv('g', { 'class': 'acc acc-bulkhead' }, [
                sv('path', { d: 'M76 34 q0-18 20-18 q18 0 20 15 q7 2 7 9 q0 9-13 9 h-18 q-16 0-16-15 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Prominent armored Bulkhead chin guard!
                sv('path', { d: 'M96 36 h26 v10 q-8 5-24 2 z', fill: '#3f6212', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 112,27 110,32 101,31', fill: '#a3e635', stroke: '#14532d', 'stroke-width': '1.2' })
              ]),

              // TFP DECEPTICON #1: Megatron Spiked Silver Gladiator Helmet + Blazing Crimson Optics!
              sv('g', { 'class': 'acc acc-megatron' }, [
                sv('path', { d: 'M76 34 q0-19 21-19 q18 0 20 16 q6 2 6 8 q0 9-13 9 h-16 q-18 0-18-14 z', fill: '#94a3b8', stroke: '#0f172a', 'stroke-width': '2.6' }),
                // Jagged TFP Decepticon crown spikes!
                sv('path', { d: 'M84 18 L78 2 L92 15 L98 0 L105 15 L114 3 L114 20 Z', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 24 h19 l1 18 h-17 z', fill: '#475569', stroke: '#0f172a', 'stroke-width': '1.6' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,26 113,27 111,32 101,31', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.2' }),
                sv('path', { d: 'M103 38 l5 2 l5-2 l4 2', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '1.8' })
              ]),

              // TFP DECEPTICON #2: Starscream Pointed Seeker Crown Crest + Sly Crimson Optics!
              sv('g', { 'class': 'acc acc-starscream' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
                // Iconic tall TFP Starscream central forehead crest!
                sv('polygon', { points: '96,17 104,-6 111,18', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M98 25 h18 l1 16 h-16 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('polygon', { 'class': 'arc-glow', points: '100,27 112,26 110,31 101,31', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': '1.1' })
              ]),

              // TFP DECEPTICON #3: Soundwave Iconic Blank Glossy Purple Visor Faceplate + Audio Waveform!
              sv('g', { 'class': 'acc acc-soundwave' }, [
                sv('path', { d: 'M77 34 q0-19 20-19 q17 0 20 15 q6 3 5 10 q-2 7-13 7 h-15 q-17 0-17-13 z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2.6' }),
                sv('path', { d: 'M86 18 L78 4 L95 16 Z', fill: '#312e81', stroke: '#a855f7', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                // Full smooth blank violet-tinted stealth visor (classic silent TFP Soundwave!)
                sv('path', { d: 'M95 20 q17-1 23 11 q3 8-4 14 h-16 q-6-10-3-25 z', fill: '#3b0764', stroke: '#a855f7', 'stroke-width': '2' }),
                // Glowing neon violet audio waveform pulsing across visor!
                sv('path', { 'class': 'arc-glow', d: 'M98 33 l3-5 l3 9 l3-10 l3 8 l3-4 l3 2', fill: 'none', stroke: '#e879f9', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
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
        ]),

        // === TRANSFORMERS: PRIME VEHICLE & PLANE ALT-MODES (Shown when .tfp-alt is active!) ===
        sv('g', { 'class': 'tfp-alt-wrap' }, [

          // 1. OPTIMUS PRIME — LONG-NOSE RED & BLUE SEMI-TRUCK!
          sv('g', { 'class': 'tfp-alt alt-optimus' }, [
            // Twin Chrome Exhaust Smokestacks behind sleeper cab
            sv('rect', { x: '48', y: '8', width: '5', height: '32', rx: '2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2' }),
            sv('rect', { x: '55', y: '11', width: '4.5', height: '29', rx: '2', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
            // Blue Rear Chassis & Flatbed Deck
            sv('path', { d: 'M8 52 h44 v15 h-44 q-3 0-3-4 v-7 q0-4 3-4 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
            // Crimson-Red Sleeper Cab & Long Tractor Hood
            sv('path', { d: 'M46 24 h36 q6 0 9 14 l26 4 q5 1 5 7 v18 h-76 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
            // Blue Lower Cab Skirt & Chrome Side Fuel Tank
            sv('path', { d: 'M46 54 h76 v13 h-76 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2' }),
            sv('rect', { x: '56', y: '56', width: '24', height: '9', rx: '4', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            // Silver Speed Stripe & Glowing Cyan Windshield
            sv('path', { d: 'M48 48 h72', stroke: '#e2e8f0', 'stroke-width': '3' }),
            sv('polygon', { points: '68,28 84,28 89,40 68,40', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.8' }),
            // Chrome Front Grille, Heavy Bumper & Glowing Cyan Headlight
            sv('rect', { x: '116', y: '44', width: '7', height: '18', rx: '2', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
            sv('rect', { x: '114', y: '60', width: '11', height: '7', rx: '2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
            sv('circle', { 'class': 'arc-glow', cx: '121', cy: '53', r: '3.2', fill: '#fef08a', stroke: '#1f1f1f', 'stroke-width': '1' }),
            // Exhaust Turbo Jet Puff
            sv('path', { 'class': 'tfp-jet-flame', d: 'M4 58 L-12 61 L4 65 Z', fill: '#38bdf8' }),
            // 3 Spinning Armored Semi-Truck Wheels
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '22', cy: '67', r: '10', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '22', cy: '67', r: '4.8', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
              sv('path', { d: 'M22 62.5 v9 M17.5 67 h9', stroke: '#475569', 'stroke-width': '1.4' })
            ]),
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '45', cy: '67', r: '10', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '45', cy: '67', r: '4.8', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
              sv('path', { d: 'M45 62.5 v9 M40.5 67 h9', stroke: '#475569', 'stroke-width': '1.4' })
            ]),
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '101', cy: '67', r: '10', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '101', cy: '67', r: '4.8', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
              sv('path', { d: 'M101 62.5 v9 M96.5 67 h9', stroke: '#475569', 'stroke-width': '1.4' })
            ])
          ]),

          // 2. BUMBLEBEE — URBANA 500 YELLOW & BLACK MUSCLE CAR!
          sv('g', { 'class': 'tfp-alt alt-bumblebee' }, [
            // Black Racing Rear Spoiler
            sv('path', { d: 'M10 43 L4 34 L16 34 L20 43 Z', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
            // Sleek Yellow Sports Coupe Body
            sv('path', { d: 'M10 53 L14 42 L38 40 L54 27 L82 27 L98 40 L120 45 Q125 48 124 57 L122 65 H10 Q6 64 10 53 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
            // Iconic TFP Black Racing Stripes along hood, roof & side skirt!
            sv('path', { d: 'M14 55 h108', stroke: '#18181b', 'stroke-width': '4.5' }),
            sv('path', { d: 'M98 42 l20 4', stroke: '#18181b', 'stroke-width': '3.5', 'stroke-linecap': 'round' }),
            // Sleek Tinted Sports Cockpit Windows
            sv('polygon', { points: '56,31 80,31 92,40 44,40', fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': '1.4' }),
            // Headlight & Red Taillight
            sv('ellipse', { 'class': 'arc-glow', cx: '120', cy: '51', rx: '3.8', ry: '2.5', fill: '#38bdf8', stroke: '#1f1f1f', 'stroke-width': '1' }),
            sv('rect', { x: '9', y: '47', width: '4.5', height: '5', rx: '1', fill: '#ef4444' }),
            // Nitro Turbo Boost Flame
            sv('path', { 'class': 'tfp-jet-flame', d: 'M7 58 L-14 61 L7 64 Z', fill: '#38bdf8' }),
            // 2 Spinning Yellow-Trimmed Muscle Wheels
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '32', cy: '66', r: '10.5', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '32', cy: '66', r: '5.2', fill: '#facc15', stroke: '#18181b', 'stroke-width': '1.4' }),
              sv('path', { d: 'M32 61 v10 M27 66 h10', stroke: '#18181b', 'stroke-width': '1.6' })
            ]),
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '97', cy: '66', r: '10.5', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '97', cy: '66', r: '5.2', fill: '#facc15', stroke: '#18181b', 'stroke-width': '1.4' }),
              sv('path', { d: 'M97 61 v10 M92 66 h10', stroke: '#18181b', 'stroke-width': '1.6' })
            ])
          ]),

          // 3. ARCEE — COBALT-BLUE & NEON-PINK SUPERBIKE MOTORCYCLE!
          sv('g', { 'class': 'tfp-alt alt-arcee' }, [
            // Silver Rear Exhaust Pipe
            sv('path', { d: 'M24 58 L10 52 L13 48 L30 54 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
            // Spinning Rear & Front Sport Bike Wheels
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '29', cy: '64', r: '12', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '29', cy: '64', r: '6.2', fill: '#2563eb', stroke: '#f472b6', 'stroke-width': '1.6' }),
              sv('path', { d: 'M29 58 v12 M23 64 h12', stroke: '#e0f2fe', 'stroke-width': '1.5' })
            ]),
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '100', cy: '64', r: '12', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
              sv('circle', { cx: '100', cy: '64', r: '6.2', fill: '#2563eb', stroke: '#f472b6', 'stroke-width': '1.6' }),
              sv('path', { d: 'M100 58 v12 M94 64 h12', stroke: '#e0f2fe', 'stroke-width': '1.5' })
            ]),
            // Aerodynamic Blue Superbike Fairing, Seat & Neon-Pink Accent Stripe
            sv('path', { d: 'M22 44 L44 48 L64 46 L76 34 L106 38 L116 52 L88 62 L44 62 Z', fill: '#2563eb', stroke: '#1f1f1f', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M42 48 L64 46 L74 37', fill: 'none', stroke: '#18181b', 'stroke-width': '5', 'stroke-linecap': 'round' }),
            sv('path', { d: 'M78 36 L98 26 L106 38 Z', fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': '1.5', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M36 52 L86 48 L108 45', fill: 'none', stroke: '#f472b6', 'stroke-width': '3', 'stroke-linecap': 'round' }),
            sv('circle', { 'class': 'arc-glow', cx: '112', cy: '45', r: '3.2', fill: '#38bdf8', stroke: '#ffffff', 'stroke-width': '1' }),
            sv('path', { 'class': 'tfp-jet-flame', d: 'M9 50 L-10 53 L10 56 Z', fill: '#f472b6' })
          ]),

          // 4. BULKHEAD — HEAVY OLIVE-GREEN ARMORED TACTICAL SUV!
          sv('g', { 'class': 'tfp-alt alt-bulkhead' }, [
            // Roof Rack
            sv('path', { d: 'M22 22 h58 M28 22 v5 M74 22 v5', stroke: '#334155', 'stroke-width': '3', 'stroke-linecap': 'round' }),
            // Heavy Boxy Military Olive-Green Tactical SUV Chassis
            sv('path', { d: 'M10 34 q0-8 10-8 h66 q8 0 12 13 l22 3 q5 1 5 7 v16 h-115 z', fill: '#4d7c0f', stroke: '#1f1f1f', 'stroke-width': '2.8', 'stroke-linejoin': 'round' }),
            // Dark Armored Side Windows & Lower Trim
            sv('rect', { x: '20', y: '31', width: '24', height: '13', rx: '2', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            sv('rect', { x: '48', y: '31', width: '22', height: '13', rx: '2', fill: '#1e293b', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            sv('polygon', { points: '74,31 86,31 93,44 74,44', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            sv('rect', { x: '10', y: '56', width: '115', height: '9', fill: '#365314', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
            // Heavy Front Bullbar & Glowing Yellow Headlights
            sv('path', { d: 'M122 44 v22 M116 48 h8 M116 56 h8', stroke: '#334155', 'stroke-width': '3', 'stroke-linecap': 'round' }),
            sv('circle', { 'class': 'arc-glow', cx: '119', cy: '49', r: '3.2', fill: '#fef08a', stroke: '#1f1f1f', 'stroke-width': '1' }),
            sv('path', { 'class': 'tfp-jet-flame', d: 'M8 58 L-10 61 L8 64 Z', fill: '#a3e635' }),
            // 2 Oversized Rugged Off-Road Tires
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '32', cy: '66', r: '12', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
              sv('circle', { cx: '32', cy: '66', r: '5.5', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
              sv('path', { d: 'M32 60.5 v11 M26.5 66 h11', stroke: '#1f1f1f', 'stroke-width': '1.8' })
            ]),
            sv('g', { 'class': 'tfp-wheel' }, [
              sv('circle', { cx: '97', cy: '66', r: '12', fill: '#18181b', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
              sv('circle', { cx: '97', cy: '66', r: '5.5', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
              sv('path', { d: 'M97 60.5 v11 M91.5 66 h11', stroke: '#1f1f1f', 'stroke-width': '1.8' })
            ])
          ]),

          // 5. MEGATRON — CYBERTRONIAN DARK-ENERGON STEALTH JET!
          sv('g', { 'class': 'tfp-alt alt-megatron' }, [
            // Blazing Violet Dark-Energon Jet Afterburner
            sv('path', { 'class': 'tfp-jet-flame', d: 'M18 39 L-22 44 L18 49 Z', fill: '#a855f7' }),
            sv('path', { 'class': 'tfp-jet-flame', d: 'M18 41 L-8 44 L18 47 Z', fill: '#fae8ff' }),
            // Far Jagged Cybertronian Wing
            sv('polygon', { points: '24,36 44,12 72,34', fill: '#475569', stroke: '#0f172a', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
            // Main Alien Gunmetal-Silver Starfighter Hull with Twin Pincer Nose Blades!
            sv('path', { d: 'M16 40 L40 28 L92 31 L126 39 L102 44 L122 50 L82 54 L26 52 L14 46 Z', fill: '#94a3b8', stroke: '#0f172a', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
            // Underside Fusion Cannon Barrel
            sv('rect', { x: '68', y: '51', width: '34', height: '7', rx: '2', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '1.8' }),
            // Glowing Purple Dark-Energon Core Canopy & Veins!
            sv('polygon', { 'class': 'arc-glow', points: '56,35 84,36 74,44 50,43', fill: '#9333ea', stroke: '#e9d5ff', 'stroke-width': '1.6' }),
            sv('path', { 'class': 'arc-glow', d: 'M24 44 h72 M42 22 L62 34', stroke: '#a855f7', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
            // Near Swept Wing Blade
            sv('polygon', { points: '20,46 58,44 34,64 16,58', fill: '#64748b', stroke: '#0f172a', 'stroke-width': '2.2', 'stroke-linejoin': 'round' })
          ]),

          // 6. STARSCREAM — SLEEK SILVER & CRIMSON F-16 SEEKER FIGHTER JET!
          sv('g', { 'class': 'tfp-alt alt-starscream' }, [
            // Blazing Red-Yellow Supersonic Jet Afterburner
            sv('path', { 'class': 'tfp-jet-flame', d: 'M14 40 L-24 45 L14 50 Z', fill: '#ef4444' }),
            sv('path', { 'class': 'tfp-jet-flame', d: 'M14 42 L-8 45 L14 48 Z', fill: '#fef08a' }),
            // Tall Swept Seeker Vertical Tailfin with Crimson Tip!
            sv('polygon', { points: '18,40 12,12 26,12 40,38', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
            sv('polygon', { points: '12,12 26,12 29,19 14,19', fill: '#dc2626' }),
            // Sleek Aerodynamic Fighter Fuselage + Sharp Needle Nosecone
            sv('path', { d: 'M12 42 L44 34 L94 37 L128 45 L94 52 L16 51 Z', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
            // Gold-Tinted Fighter Cockpit Canopy
            sv('path', { 'class': 'arc-glow', d: 'M72 36 Q86 28 98 37 L74 39 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            // Crimson Seeker Fuselage Stripe & Underside Null-Ray Missile
            sv('path', { d: 'M24 44 h78', stroke: '#dc2626', 'stroke-width': '3.4', 'stroke-linecap': 'round' }),
            sv('path', { d: 'M54 54 h24 l5 2.5 l-5 2.5 h-24 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
            // Swept Near Delta Wing with Red Leading Edge
            sv('polygon', { points: '34,46 72,46 42,65 26,61', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M72 46 L42 65', stroke: '#dc2626', 'stroke-width': '2.8' })
          ]),

          // 7. SOUNDWAVE — MQ-9 PREDATOR STEALTH UAV DRONE!
          sv('g', { 'class': 'tfp-alt alt-soundwave' }, [
            // Glowing Violet Stealth Thruster Plume
            sv('path', { 'class': 'tfp-jet-flame', d: 'M16 40 L-18 44 L16 48 Z', fill: '#a855f7' }),
            sv('path', { 'class': 'tfp-jet-flame', d: 'M16 42 L-4 44 L16 46 Z', fill: '#e879f9' }),
            // Iconic V-Tail Stealth Stabilizers
            sv('polygon', { points: '18,41 8,18 19,20 30,41', fill: '#1e1b4b', stroke: '#a855f7', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
            // Far Ultra-Long Predator Recon Wing
            sv('polygon', { points: '48,40 30,14 40,14 66,38', fill: '#0f172a', stroke: '#a855f7', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
            // Sleek Bulbous Indigo-Black Predator UAV Fuselage
            sv('path', { d: 'M14 43 L48 39 L94 37 Q118 35 124 44 Q118 51 96 50 L18 48 Z', fill: '#1e1b4b', stroke: '#0f172a', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
            // Glowing Neon-Violet Sensor Dome & Recon Stripe
            sv('path', { 'class': 'arc-glow', d: 'M92 38 Q106 33 116 41 L92 42 Z', fill: '#581c87', stroke: '#e879f9', 'stroke-width': '1.6' }),
            sv('path', { 'class': 'arc-glow', d: 'M24 44 h86', stroke: '#a855f7', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
            // Near Ultra-Long Swept Stealth Wing
            sv('polygon', { points: '44,46 72,46 36,68 24,65', fill: '#312e81', stroke: '#a855f7', 'stroke-width': '1.8', 'stroke-linejoin': 'round' })
          ])
        ]),

        // === UPRIGHT 3D CHUBBY DINO (13-Frame Smooth Movie Animation Rig!) ===
        sv('g', { 'class': 'dino-upright-wrap' }, [
          sv('g', { 'class': 'dino-stage df-pout' }, [
              sv('image', { 'class': 'dino-pose dino-p-pout dino-sprite-img', href: DINO_SPRITES.pout, x: '34.01', y: '-14.87', width: '56.56', height: '91.87', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-tongue dino-sprite-img', href: DINO_SPRITES.tongue, x: '38.25', y: '-15.25', width: '54.67', height: '92.25', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-wave dino-sprite-img', href: DINO_SPRITES.wave, x: '32.57', y: '-13.49', width: '68.75', height: '90.49', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-sit dino-sprite-img', href: DINO_SPRITES.sit, x: '29.31', y: '-9.97', width: '69.38', height: '86.97', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-nap dino-sprite-img', href: DINO_SPRITES.nap, x: '23.41', y: '25.22', width: '81.19', height: '51.78', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w0 dino-sprite-img', href: DINO_SPRITES.w0, x: '25.19', y: '-15.09', width: '63.22', height: '91.8', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w1 dino-sprite-img', href: DINO_SPRITES.w1, x: '25.48', y: '-13.36', width: '61.2', height: '89.78', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w2 dino-sprite-img', href: DINO_SPRITES.w2, x: '27.37', y: '-15.67', width: '66.68', height: '92.67', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w3 dino-sprite-img', href: DINO_SPRITES.w3, x: '23.99', y: '-18.56', width: '71.59', height: '92.67', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w4 dino-sprite-img', href: DINO_SPRITES.w4, x: '25.09', y: '-15.09', width: '63.51', height: '91.51', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w5 dino-sprite-img', href: DINO_SPRITES.w5, x: '25.5', y: '-13.06', width: '61.2', height: '88.91', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w6 dino-sprite-img', href: DINO_SPRITES.w6, x: '28.03', y: '-15.96', width: '64.95', height: '92.67', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-w7 dino-sprite-img', href: DINO_SPRITES.w7, x: '22.84', y: '-18.26', width: '73.32', height: '93.53', preserveAspectRatio: 'xMidYMax meet' })
            // Holiday hats & carried items layered cleanly onto 3D Dino!
            ,sv('g', { 'class': 'dino-accs' }, [
              sv('g', { 'class': 'acc acc-santa' }, [
                sv('path', { d: 'M48 -10 q14-18 33-2 q-10-4-14 4 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M47 -10 h35', stroke: '#fff', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '49', cy: '-19', r: '3.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.3' })
              ]),
              sv('g', { 'class': 'acc acc-postman' }, [
                sv('path', { d: 'M48 -10 q15-14 32 0 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M74 -11 q10-1 14 3 h-14 z', fill: '#1e3a8a', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linejoin': 'round' }),
                sv('rect', { x: '61', y: '-18', width: '7', height: '4.2', rx: '1', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '.8' })
              ]),
              sv('g', { 'class': 'acc acc-party' }, [
                sv('path', { d: 'M54 -11 l10-17 l10 17 z', fill: '#a855f7', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '64', cy: '-29', r: '2.6', fill: '#facc15' }),
                sv('path', { d: 'M59 -17 h10', stroke: '#fde047', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'm-ball acc' }, [sv('circle', { cx: '86', cy: '30', r: '5.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })]),
              sv('g', { 'class': 'm-bone acc' }, [
                sv('path', { d: 'M80 29 h12', stroke: '#fff', 'stroke-width': '4', 'stroke-linecap': 'round' }),
                sv('circle', { cx: '80', cy: '27', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '80', cy: '31', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '92', cy: '27', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('circle', { cx: '92', cy: '31', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),
              sv('g', { 'class': 'm-trophy acc' }, [
                sv('path', { d: 'M82 25 h11 v4 q0 6-5.5 6 q-5.5 0-5.5-6 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M87.5 35 v4 M83 40 h9', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
              sv('g', { 'class': 'm-lantern acc' }, [
                sv('path', { d: 'M90 25 v3', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                sv('ellipse', { cx: '90', cy: '34', rx: '6', ry: '6.5', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M86 28 h8 M86 40 h8', stroke: '#facc15', 'stroke-width': '2' }),
                sv('path', { d: 'M90 41 v4', stroke: '#facc15', 'stroke-width': '1.5' })
              ]),
              sv('g', { 'class': 'm-ketupat acc' }, [
                sv('path', { d: 'M90 27 l7 8 l-7 8 l-7-8 z', fill: '#65a30d', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M86 31 l8 8 M94 31 l-8 8', stroke: '#d9f99d', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'm-lamp acc' }, [
                sv('path', { d: 'M82 39 q8 6 16 0 z', fill: '#c2410c', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M90 38 q-3-5 0-9 q3 4 0 9 z', fill: '#f59e0b' })
              ]),
              sv('g', { 'class': 'm-flag acc' }, [
                sv('path', { d: 'M86 45 v-20', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('rect', { x: '86', y: '25', width: '12', height: '8', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                sv('path', { d: 'M86 26.5 h12 M86 29 h12 M86 31.5 h12', stroke: '#dc2626', 'stroke-width': '1' }),
                sv('rect', { x: '86', y: '25', width: '5', height: '4', fill: '#1d4ed8' }),
                sv('circle', { cx: '88.5', cy: '27', r: '1', fill: '#facc15' })
              ]),
              sv('g', { 'class': 'm-cup acc' }, [
                sv('path', { d: 'M84 27 h12 l-1.6 15 h-8.8 z', fill: '#d6a46a', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M84.4 29.6 h11.2', stroke: '#fef3c7', 'stroke-width': '3' }),
                sv('path', { d: 'M87.5 24 q1.2-3 0-5.5 M92 24 q1.2-3 0-5.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
              ]),
              sv('g', { 'class': 'm-kopi acc' }, [
                sv('path', { d: 'M83 31 h12 v7 q0 4-6 4 q-6 0-6-4 z', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M95 33 q4 0 4 3 q0 3-4 3', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('ellipse', { cx: '89', cy: '31.6', rx: '5.4', ry: '1.3', fill: '#5b3416' }),
                sv('path', { d: 'M87 28 q1-2.5 0-4.5 M91 28 q1-2.5 0-4.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
              ])
            ])
          ])
        ]),

        // === CARTOON ANIMATED CUTE DINO (60fps Articulated Vector Style!) ===
        sv('g', { 'class': 'cdino-wrap' }, [
          // Upright Cartoon Dino (Idle, Walk, Run, Sit, Thumbs-Up/Wave, Play, Sad, Dangle)
          sv('g', { 'class': 'cd-upright' }, [
            // Articulated Wagging Tail
            sv('g', { 'class': 'cd-tail' }, [
              sv('g', { 'class': 'cd-tail-classic' }, [
                sv('path', { d: 'M27 56 q-3-7 3-7 q4 0 4 5 z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M19 59 q-2-6 3-5 q3 1 3 5 z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M44 54 C32 58, 22 61, 13 55 C16 66, 28 71, 46 66 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M16 59 C22 66, 33 67, 44 64 L44 61 C33 64, 24 63, 18 58 Z', fill: 'var(--belly)' })
              ]),
              sv('g', { 'class': 'cd-tail-curly' }, [
                sv('path', { d: 'M31 54 q-3-7 3-7 q4 0 4 6 z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M22 57 q-3-6 2-6 q4 0 4 5 z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M46 53 C34 57, 25 58, 22 47 C20 39, 25 32, 17 30 C23 35, 13 44, 15 55 C17 67, 32 71, 48 65 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M18 46 C18 57, 29 63, 44 60', fill: 'none', stroke: 'var(--hi)', 'stroke-width': '2.6', 'stroke-linecap': 'round', opacity: '0.65' })
              ])
            ]),

            // Far Stubby Leg
            sv('g', { 'class': 'cd-leg-back' }, [
              sv('path', { d: 'M67 59 L66 72 C66 76, 70 77, 75 77 C79 77, 81 75, 80 71 L79 59 Z', fill: 'var(--fur2)' }),
              sv('path', { d: 'M67 62 L66 72 C66 76, 70 77, 75 77 C79 77, 81 75, 80 71 L79 62', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
            ]),

            // Far Arm (Normal Swing + Iconic Raised Thumbs-Up Paw!)
            sv('g', { 'class': 'cd-arm-back' }, [
              sv('g', { 'class': 'cd-arm-back-norm' }, [
                sv('path', { d: 'M77 45 C84 44, 92 47, 92 52 C92 56, 85 57, 77 54 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.9', 'stroke-linejoin': 'round' })
              ]),
              sv('g', { 'class': 'cd-arm-thumb' }, [
                sv('path', { d: 'M76 47 C84 45, 92 40, 96 35 C97 31, 95 27, 97 27 C100 27, 100 32, 100 34 C104 34, 105 38, 104 42 C102 46, 97 47, 93 48 C87 51, 82 54, 76 53 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.9', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M97 38 C99 38, 101 38, 102 38 M97 41.5 C99 41.5, 101 41.5, 102 41.5', stroke: 'var(--ink)', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.55' })
              ])
            ]),

            // Chubby Torso + Dorsal Back Spikes + Striped Belly
            sv('g', { 'class': 'cd-torso' }, [
              sv('path', { d: 'M40 37 C32 37, 31 45, 39 47 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M39 46 C31 47, 30 55, 39 56 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M40 55 C33 56, 33 63, 41 63 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M44 37 C37 46, 37 64, 50 68 C58 70, 70 70, 77 67 C86 63, 87 47, 81 37 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3.1', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M43 44 C41 53, 42 62, 50 66 C46 61, 46 51, 48 44 Z', fill: 'var(--fur2)', opacity: '0.55' }),
              sv('path', { d: 'M46 40 C54 44, 72 44, 80 40 C78 44, 52 46, 46 40 Z', fill: 'var(--fur2)', opacity: '0.72' }),
              sv('ellipse', { cx: '66', cy: '55.5', rx: '13.5', ry: '12', fill: 'var(--belly)' }),
              sv('g', { 'class': 'cd-belly-stripes', stroke: 'var(--belly2)', 'stroke-width': '1.9', 'stroke-linecap': 'round', fill: 'none' }, [
                sv('path', { d: 'M55 50.5 Q66 52.5 77 50.5' }),
                sv('path', { d: 'M53.5 55.5 Q66 57.8 78.5 55.5' }),
                sv('path', { d: 'M55 60.5 Q66 62.5 77 60.5' }),
                sv('path', { d: 'M58.5 64.5 Q66 66 73.5 64.5' })
              ]),
              sv('path', { d: 'M44 37 C37 46, 37 64, 50 68 C58 70, 70 70, 77 67 C86 63, 87 47, 81 37', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '3.1', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
            ]),

            // Near Seamless-Hip Stubby Leg
            sv('g', { 'class': 'cd-leg-front' }, [
              sv('path', { d: 'M46 59 L46 72 C46 76, 49 77, 55 77 C59 77, 61 75, 60 71 L59 59 Z', fill: 'var(--fur)' }),
              sv('path', { d: 'M46 63 L46 72 C46 76, 49 77, 55 77 C59 77, 61 75, 60 71 L59 63', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
            ]),

            // Near Chubby Arm
            sv('g', { 'class': 'cd-arm-front' }, [
              sv('path', { d: 'M49 44 C45 48, 46 57, 54 58 C59 58.5, 62 54, 59 49 C57 46, 54 44, 51 44', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M50 47 C48 51, 50 55, 55 55.5', fill: 'none', stroke: 'var(--hi)', 'stroke-width': '1.8', 'stroke-linecap': 'round', opacity: '0.55' })
            ]),

            // Big Kawaii Articulated Head + Expressions + Hats/Items
            sv('g', { 'class': 'cd-head' }, [
              sv('path', { d: 'M51 3 C51 -9, 64 -13, 69 -1 C64 2, 56 3, 51 3 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.9', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M56 -2 C57 -7, 62 -8, 64 -4', fill: 'none', stroke: 'var(--spike-hi)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M42 9 C40 -2, 49 -6, 55 2 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.8', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M37 18 C33 10, 40 4, 46 10 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.7', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M38 28 C31 22, 35 15, 42 19 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M41 21 C41 4, 55 -2, 69 1 C82 3, 90 13, 90 23 C94 29, 91 39, 81 42 C69 46, 50 44, 43 35 C40 31, 40 26, 41 21 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3.2', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M44 33 C51 41, 69 43, 81 40 C86 38, 89 35, 90 31 C88 39, 77 44, 61 43 C51 43, 45 38, 44 33 Z', fill: 'var(--fur2)', opacity: '0.45' }),
              sv('path', { d: 'M74 6 C79 8, 83 11, 85 15', fill: 'none', stroke: '#ffffff', 'stroke-width': '3.2', 'stroke-linecap': 'round', opacity: '0.72' }),
              sv('circle', { cx: '86.5', cy: '19.5', r: '1.5', fill: '#ffffff', opacity: '0.72' }),
              sv('ellipse', { cx: '51.5', cy: '31.5', rx: '4.5', ry: '2.5', fill: 'var(--cheek)', opacity: '0.88' }),
              sv('ellipse', { cx: '86.5', cy: '30.5', rx: '4.1', ry: '2.3', fill: 'var(--cheek)', opacity: '0.88' }),
              sv('g', { 'class': 'cd-cheek-lines', stroke: '#e11d48', 'stroke-width': '1', 'stroke-linecap': 'round', opacity: '0.55' }, [
                sv('path', { d: 'M49.5 32.5 l1.2-2.2 M51.6 32.5 l1.2-2.2 M53.6 32.5 l1.2-2.2' }),
                sv('path', { d: 'M84.6 31.5 l1.1-2 M86.6 31.5 l1.1-2 M88.4 31.5 l1.1-2' })
              ]),
              sv('circle', { cx: '71.5', cy: '27.2', r: '1.15', fill: 'var(--ink)' }),
              sv('circle', { cx: '76.2', cy: '27.2', r: '1.15', fill: 'var(--ink)' }),
              // Sparkly blinking open eyes
              sv('g', { 'class': 'cd-eyes-open' }, [
                sv('circle', { cx: '59.5', cy: '24.5', r: '5.6', fill: '#15181c' }),
                sv('circle', { cx: '57.7', cy: '22.4', r: '2.1', fill: '#ffffff' }),
                sv('circle', { cx: '61.6', cy: '26.3', r: '1.05', fill: '#ffffff' }),
                sv('circle', { cx: '61.8', cy: '23.2', r: '0.65', fill: '#ffffff' }),
                sv('circle', { cx: '82.2', cy: '24.0', r: '5.1', fill: '#15181c' }),
                sv('circle', { cx: '80.6', cy: '22.1', r: '1.95', fill: '#ffffff' }),
                sv('circle', { cx: '84.0', cy: '25.7', r: '0.95', fill: '#ffffff' }),
                sv('circle', { cx: '84.2', cy: '22.9', r: '0.6', fill: '#ffffff' })
              ]),
              sv('g', { 'class': 'cd-eyes-happy' }, [
                sv('path', { d: 'M54.5 25.5 Q59.5 19.5 64.5 25.5', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M77.8 25.0 Q82.2 19.5 86.6 25.0', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '3', 'stroke-linecap': 'round' })
              ]),
              sv('g', { 'class': 'cd-brows-sad' }, [
                sv('path', { d: 'M55 18.5 L63 16.2', stroke: 'var(--ink)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M86 18.2 L79 16.0', stroke: 'var(--ink)', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
              ]),
              // Expressions
              sv('g', { 'class': 'cd-mouth-happy' }, [
                sv('path', { d: 'M68.2 31.2 Q74.5 32.2 80.8 31.2 C80.8 37.8, 77.8 40.0, 74.5 40.0 C71.2 40.0, 68.2 37.8, 68.2 31.2 Z', fill: '#18181b', stroke: 'var(--ink)', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M70.6 36.8 Q74.5 33.8 78.4 36.8 Q74.5 40.0 70.6 36.8 Z', fill: '#ff8ba7' })
              ]),
              sv('g', { 'class': 'cd-mouth-uwu' }, [
                sv('path', { d: 'M67.2 32.0 Q70.8 36.2 74.2 32.4 Q77.6 36.2 81.2 32.0', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
              ]),
              sv('g', { 'class': 'cd-mouth-tongue' }, [
                sv('path', { d: 'M67.5 30.8 Q74.5 32.0 81.5 30.8 C81.5 37.5, 78.2 40.2, 74.5 40.2 C70.8 40.2, 67.5 37.5, 67.5 30.8 Z', fill: '#18181b', stroke: 'var(--ink)', 'stroke-width': '1.6' }),
                sv('path', { d: 'M71.0 34.5 C71.0 42.5, 78.0 42.5, 78.0 34.5 Q74.5 33.5 71.0 34.5 Z', fill: '#ff85a1', stroke: '#be185d', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'cd-mouth-sad' }, [
                sv('path', { d: 'M70.2 36.2 Q74.5 32.5 78.8 36.2', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.5', 'stroke-linecap': 'round' })
              ]),
              // Holiday Hats & Accessories on Cartoon Dino!
              sv('g', { 'class': 'cd-accs' }, [
                sv('g', { 'class': 'acc acc-santa' }, [
                  sv('path', { d: 'M52 -3 q14-18 33-2 q-10-4-14 4 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                  sv('path', { d: 'M51 -3 h35', stroke: '#fff', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
                  sv('circle', { cx: '53', cy: '-12', r: '3.4', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.3' })
                ]),
                sv('g', { 'class': 'acc acc-postman' }, [
                  sv('path', { d: 'M52 -3 q15-14 32 0 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                  sv('path', { d: 'M78 -4 q10-1 14 3 h-14 z', fill: '#1e3a8a', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linejoin': 'round' }),
                  sv('rect', { x: '65', y: '-11', width: '7', height: '4.2', rx: '1', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '.8' })
                ]),
                sv('g', { 'class': 'acc acc-party' }, [
                  sv('path', { d: 'M58 -4 l10-17 l10 17 z', fill: '#a855f7', stroke: '#1f1f1f', 'stroke-width': '2.1', 'stroke-linejoin': 'round' }),
                  sv('circle', { cx: '68', cy: '-22', r: '2.6', fill: '#facc15' }),
                  sv('path', { d: 'M63 -10 h10', stroke: '#fde047', 'stroke-width': '1.8' })
                ]),
                sv('g', { 'class': 'acc acc-glasses', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2.1' }, [
                  sv('circle', { cx: '59.5', cy: '24.5', r: '7.5' }),
                  sv('circle', { cx: '82.2', cy: '24.0', r: '6.8' }),
                  sv('path', { d: 'M67 24.3 h8.4 M52 24 l-9-2' })
                ]),
                sv('g', { 'class': 'acc acc-sunglasses' }, [
                  sv('path', { d: 'M51 20 h17 q0 10-8.5 10 q-8.5 0-8.5-10 z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M74 20 h15 q0 9.5-7.5 9.5 q-7.5 0-7.5-9.5 z', fill: '#111827', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M68 23 h6 M51 22 l-9-2', stroke: '#1f1f1f', 'stroke-width': '2' })
                ]),
                sv('g', { 'class': 'm-ball acc' }, [sv('circle', { cx: '92', cy: '44', r: '5.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })]),
                sv('g', { 'class': 'm-bone acc' }, [
                  sv('path', { d: 'M86 43 h12', stroke: '#fff', 'stroke-width': '4', 'stroke-linecap': 'round' }),
                  sv('circle', { cx: '86', cy: '41', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                  sv('circle', { cx: '86', cy: '45', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                  sv('circle', { cx: '98', cy: '41', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                  sv('circle', { cx: '98', cy: '45', r: '2.3', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' })
                ]),
                sv('g', { 'class': 'm-trophy acc' }, [
                  sv('path', { d: 'M88 37 h11 v4 q0 6-5.5 6 q-5.5 0-5.5-6 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M93.5 47 v4 M89 52 h9', stroke: '#1f1f1f', 'stroke-width': '2' })
                ]),
                sv('g', { 'class': 'm-lantern acc' }, [
                  sv('path', { d: 'M95 36 v3', stroke: '#1f1f1f', 'stroke-width': '1.5' }),
                  sv('ellipse', { cx: '95', cy: '45', rx: '6', ry: '6.5', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M91 39 h8 M91 51 h8', stroke: '#facc15', 'stroke-width': '2' }),
                  sv('path', { d: 'M95 52 v4', stroke: '#facc15', 'stroke-width': '1.5' })
                ]),
                sv('g', { 'class': 'm-ketupat acc' }, [
                  sv('path', { d: 'M95 38 l7 8 l-7 8 l-7-8 z', fill: '#65a30d', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M91 42 l8 8 M99 42 l-8 8', stroke: '#d9f99d', 'stroke-width': '1.2' })
                ]),
                sv('g', { 'class': 'm-lamp acc' }, [
                  sv('path', { d: 'M87 50 q8 6 16 0 z', fill: '#c2410c', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M95 49 q-3-5 0-9 q3 4 0 9 z', fill: '#f59e0b' })
                ]),
                sv('g', { 'class': 'm-flag acc' }, [
                  sv('path', { d: 'M92 56 v-20', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                  sv('rect', { x: '92', y: '36', width: '12', height: '8', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1' }),
                  sv('path', { d: 'M92 37.5 h12 M92 40 h12 M92 42.5 h12', stroke: '#dc2626', 'stroke-width': '1' }),
                  sv('rect', { x: '92', y: '36', width: '5', height: '4', fill: '#1d4ed8' }),
                  sv('circle', { cx: '94.5', cy: '38', r: '1', fill: '#facc15' })
                ]),
                sv('g', { 'class': 'm-cup acc' }, [
                  sv('path', { d: 'M89 38 h12 l-1.6 15 h-8.8 z', fill: '#d6a46a', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                  sv('path', { d: 'M89.4 40.6 h11.2', stroke: '#fef3c7', 'stroke-width': '3' }),
                  sv('path', { d: 'M92.5 35 q1.2-3 0-5.5 M97 35 q1.2-3 0-5.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
                ]),
                sv('g', { 'class': 'm-kopi acc' }, [
                  sv('path', { d: 'M88 42 h12 v7 q0 4-6 4 q-6 0-6-4 z', fill: '#fff', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                  sv('path', { d: 'M100 44 q4 0 4 3 q0 3-4 3', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                  sv('ellipse', { cx: '94', cy: '42.6', rx: '5.4', ry: '1.3', fill: '#5b3416' }),
                  sv('path', { d: 'M92 39 q1-2.5 0-4.5 M96 39 q1-2.5 0-4.5', stroke: '#94a3b8', 'stroke-width': '1', fill: 'none' })
                ])
              ])
            ])
          ]),

          // Curled-Up Cozy Sleeping Cartoon Dino (for .nap!)
          sv('g', { 'class': 'cd-nap' }, [
            sv('path', { d: 'M35 61 C22 61, 14 55, 16 48 C22 52, 27 52, 37 54 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.9', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M32 49 C29 42, 36 39, 40 46 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M41 45 C40 38, 48 36, 51 44 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M51 44 C52 37, 60 37, 61 45 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
            sv('path', { d: 'M31 61 C31 46, 44 43, 58 45 C68 46, 74 52, 74 63 C74 72, 65 75, 51 75 C37 75, 31 70, 31 61 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3.1', 'stroke-linejoin': 'round' }),
            sv('ellipse', { cx: '52', cy: '70', rx: '14', ry: '4.5', fill: 'var(--belly)' }),
            sv('ellipse', { cx: '42', cy: '73', rx: '6.5', ry: '4', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.7' }),
            sv('g', { 'class': 'cd-nap-head' }, [
              sv('path', { d: 'M69 44 C70 36, 79 34, 83 42 Z', fill: 'var(--spike)', stroke: 'var(--ink)', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M62 56 C62 42, 75 37, 88 40 C99 42, 106 50, 106 59 C106 69, 98 75, 84 75 C71 75, 62 68, 62 56 Z', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '3.1', 'stroke-linejoin': 'round' }),
              sv('path', { d: 'M90 44 C95 45, 99 48, 101 52', fill: 'none', stroke: '#ffffff', 'stroke-width': '3', 'stroke-linecap': 'round', opacity: '0.72' }),
              sv('path', { d: 'M74 58 Q79 62.5 84 58', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.7', 'stroke-linecap': 'round' }),
              sv('path', { d: 'M93 58 Q97.5 62 102 58', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.7', 'stroke-linecap': 'round' }),
              sv('ellipse', { cx: '73', cy: '64', rx: '4.2', ry: '2.3', fill: 'var(--cheek)', opacity: '0.82' }),
              sv('ellipse', { cx: '101.5', cy: '63.5', rx: '3.8', ry: '2.1', fill: 'var(--cheek)', opacity: '0.82' }),
              sv('path', { d: 'M86 64.5 Q89.5 67 93 64.5', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.3', 'stroke-linecap': 'round' }),
              sv('ellipse', { cx: '78', cy: '73.5', rx: '7', ry: '4', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.7' }),
              sv('ellipse', { cx: '94', cy: '73.5', rx: '6.5', ry: '3.8', fill: 'var(--fur)', stroke: 'var(--ink)', 'stroke-width': '2.7' })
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
    friend: false, friendCount: 0, friends: [], followMainCostume: false, autoBall: false, kennel: false, hydrate: true, sitePrefs: {},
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
      P.friends.push({ name: pr.name, species: pr.species, breed: pr.breed, outfit: P.followMainCostume ? (P.outfit || 'auto') : pr.outfit, size: pr.size });
    }
    if (P.followMainCostume) {
      for (var fi = 0; fi < P.friends.length; fi++) {
        P.friends[fi].outfit = P.outfit || 'auto';
      }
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
      else if (kind === 'dino') { o.type = 'triangle'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(840, t + .08); o.frequency.exponentialRampToValueAtTime(640, t + .15); o.frequency.exponentialRampToValueAtTime(1020, t + .23); g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .26); o.start(t); o.stop(t + .27); }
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
      else if (kind === 'transform') { o.type = 'sawtooth'; [680, 320, 820, 260, 560].forEach(function (fr, idx) { o.frequency.setValueAtTime(fr, t + idx * .055); }); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .32); o.start(t); o.stop(t + .33); }
      else { o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(230, t + .13); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.start(t); o.stop(t + .19); }
    } catch (e) {}
  }

  // ---------- Companion Class ----------
  function Dog(opt) {
    var d = this;
    d.main = !!opt.main; d.cfgIdx = opt.cfgIdx || 0;
    d.W = 86; d.H = 54; d.x = opt.x || 60; d.y = 0; d.vx = 0; d.vy = 0; d.face = 1; d.tilt = 0; d.omega = 0; d.sx = 1; d.sy = 1; d.peakY = 0;
    d.cls = ''; d.until = 0; d.goal = null; d.goalY = null; d.speed = 0; d.onArrive = null; d.hold = false; d.offOk = false;
    d.follow = false; d.followEnd = 0; d.petting = false; d.tugging = false; d.dangling = false;
    d.flying = false; d.suitBusy = false; d.swinging = null; d.fighting = null; d.fightSession = null; d.scaleMult = 1; d.targetScale = 1; d.dpiScale = 1; d.antMode = 'normal'; d.altForm = false;
    d.extra = {}; d.mouth = ''; d.hat = ''; d.body = ''; d.collar = ''; d.eyes = ''; d.hero = '';
    d.bub = el('span', { cls: 'bubble' });
    d.hearts = el('span', { cls: 'hearts' });
    d.svg = buildAnimalSvg();
    d.dinoStage = d.svg.querySelector('.dino-stage');
    d.dinoPhase = 0; d.dinoAnimT = 0; d.dinoFrame = 'pout';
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
    d.skyBadge = el('div', { cls: 'pupSkyBadge' });
    fx.appendChild(d.skyBadge);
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
    if (this.skyBadge && this.skyBadge.parentNode) this.skyBadge.remove();
  };
  Dog.prototype.size = function (pct) {
    var mult = (this.scaleMult || 1) * (this.dpiScale || 1);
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
    if (this.altForm) c += ' tfp-alt';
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
    if (this.species === 'dino' && !this.hero && !this.altForm && this.dinoStage) {
      this.syncDinoFrame(0, 0);
    }
  };
  Dog.prototype.syncDinoFrame = function (dt, dxMoved) {
    if (!this.dinoStage) return;
    var cl = ' ' + (this.cls || '') + ' ';
    var br = this.breed || 'dinoyellow';
    var frame = 'pout';
    if (cl.indexOf(' nap ') >= 0) {
      frame = 'nap';
    } else if (cl.indexOf(' photo ') >= 0) {
      frame = 'wave';
    } else if (cl.indexOf(' sad ') >= 0) {
      frame = 'pout';
    } else if (cl.indexOf(' pet ') >= 0 || cl.indexOf(' paw ') >= 0 || cl.indexOf(' vibe ') >= 0 || cl.indexOf(' typing ') >= 0) {
      if (dt > 0) this.dinoAnimT += dt * 3.1;
      var wBeat = Math.floor(this.dinoAnimT) % 4;
      frame = (wBeat === 0) ? 'w2' : 'wave';
    } else if (cl.indexOf(' bow ') >= 0 || cl.indexOf(' dig ') >= 0 || cl.indexOf(' tug ') >= 0 || cl.indexOf(' eat ') >= 0 || cl.indexOf(' look ') >= 0 || cl.indexOf(' dangle ') >= 0 || cl.indexOf(' belly ') >= 0) {
      if (dt > 0) this.dinoAnimT += dt * 3.6;
      var pBeat = Math.floor(this.dinoAnimT) % 4;
      frame = (pBeat === 0 && cl.indexOf(' belly ') < 0) ? 'w3' : 'tongue';
    } else if (cl.indexOf(' walk ') >= 0 || cl.indexOf(' run ') >= 0 || cl.indexOf(' zoom ') >= 0) {
      if (dt > 0) {
        var minFps = cl.indexOf(' zoom ') >= 0 ? 22 : (cl.indexOf(' run ') >= 0 ? 16 : 11);
        var stepInc = Math.max(dt * minFps, Math.abs(dxMoved || 0) * 0.115);
        this.dinoPhase = (this.dinoPhase + stepInc) % DINO_WALK_SEQ.length;
      }
      frame = DINO_WALK_SEQ[Math.floor(this.dinoPhase) % DINO_WALK_SEQ.length];
    } else if (cl.indexOf(' sit ') >= 0) {
      if (br === 'dinopout') frame = 'pout';
      else if (br === 'dinoderp') frame = 'tongue';
      else frame = 'sit';
    } else {
      frame = (br === 'dinoderp') ? 'tongue' : 'pout';
    }
    if (this.dinoFrame !== frame) {
      this.dinoFrame = frame;
      this.dinoStage.setAttribute('class', 'dino-stage df-' + frame);
    }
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
  Dog.prototype.hop = function (v) { if (this.y === 0) this.vy = v || (this.hero === 'hulk' || this.hero === 'thanos' ? 500 : 330); };
  // Multi-monitor display layout (maps Windows physical screen coordinates to exact live CSS pixels!)
  var displayRects = null;
  var lastLayoutPayload = null;
  function displayRectAt(px) {
    if (!displayRects || !displayRects.length) return null;
    var x = (px === undefined || px === null) ? 60 : px;
    var best = displayRects[0], bestDist = Infinity;
    for (var i = 0; i < displayRects.length; i++) {
      var r = displayRects[i];
      if (x >= r.x && x <= r.x + r.width) return r;
      var dist = x < r.x ? (r.x - x) : (x - (r.x + r.width));
      if (dist < bestDist) { bestDist = dist; best = r; }
    }
    return best || null;
  }
  function floorOffsetAt(px) {
    var r = displayRectAt(px);
    return r ? (r.bottomGap || 0) : 0;
  }
  function displayScaleAt(px) {
    if (!displayRects || displayRects.length <= 1) return 1;
    var r = displayRectAt(px);
    var winDpr = window.devicePixelRatio || 1;
    var monScale = (r && r.scaleFactor) ? r.scaleFactor : winDpr;
    if (!winDpr || !monScale) return 1;
    return Math.max(0.45, Math.min(2.25, monScale / winDpr));
  }
  function applyDisplayLayout(payload) {
    if (!payload) return;
    lastLayoutPayload = payload;
    var vw = W(), vh = H();
    var rects = null;

    if (payload.winPhys && Array.isArray(payload.displays) && payload.displays.length) {
      var wp = payload.winPhys;
      if (wp.width > 0 && wp.height > 0 && vw > 0 && vh > 0) {
        var sx = vw / wp.width;
        var sy = vh / wp.height;
        rects = payload.displays.map(function (d) {
          var cx = (d.x - wp.x) * sx;
          var cy = (d.y - wp.y) * sy;
          var cw = d.width * sx;
          var ch = d.height * sy;
          var bGap = Math.max(0, Math.min(Math.max(0, vh - 80), vh - (cy + ch)));
          return { x: cx, y: cy, width: cw, height: ch, bottomGap: bGap, scaleFactor: d.scaleFactor || 1, primary: !!d.primary };
        });
      }
    } else if (Array.isArray(payload) && payload.length) {
      // Legacy fallback: clamp safely inside live viewport so dock can never jump to middle of screen
      rects = payload.map(function (d) {
        var bGap = Math.max(0, Math.min(Math.max(0, vh - 80), d.bottomGap || 0));
        return { x: d.x || 0, y: d.y || 0, width: d.width || vw, height: d.height || vh, bottomGap: bGap, scaleFactor: d.scaleFactor || 1, primary: !!d.primary };
      });
    }

    if (!rects || !rects.length) return;
    displayRects = rects;

    var pri = rects[0];
    for (var i = 0; i < rects.length; i++) {
      if (rects[i].primary) { pri = rects[i]; break; }
    }

    var visLeft = Math.max(0, Math.min(Math.max(0, vw - 80), pri.x));
    var visBottom = Math.max(0, Math.min(Math.max(0, vh - 80), pri.bottomGap || 0));
    var visRight = Math.max(visLeft + 90, Math.min(vw, pri.x + pri.width));

    dock.style.left = Math.round(visLeft + 12) + 'px';
    dock.style.bottom = Math.round(visBottom + 12) + 'px';
    menu.style.left = Math.round(visLeft + 12) + 'px';
    menu.style.bottom = Math.round(visBottom + 52) + 'px';
    menu.style.maxHeight = Math.min(630, Math.max(220, Math.round((pri.height || vh) - 80))) + 'px';
    kennel.style.right = 'auto';
    kennel.style.left = Math.round(Math.max(10, visRight - 84)) + 'px';
    kennel.style.bottom = Math.round(visBottom + 2) + 'px';

    dogs.forEach(function (dd) {
      dd.dpiScale = displayScaleAt(dd.centerX());
      dd.size(dd.basePct || P.size);
      dd.x = Math.max(0, Math.min(Math.max(0, vw - dd.W), dd.x));
      if (dd.flying) dd.y = Math.max(0, Math.min(Math.max(0, vh - dd.H), dd.y));
      if (typeof dd.goal === 'number') dd.goal = Math.max(0, Math.min(Math.max(0, vw - dd.W), dd.goal));
      dd.draw();
    });
    ball.x = Math.max(10, Math.min(Math.max(20, vw - 10), ball.x));
    placeToy();
  }

  Dog.prototype.centerX = function () { return this.x + this.W / 2; };
  Dog.prototype.screenCenterY = function () { return window.innerHeight - 2 - floorOffsetAt(this.centerX()) - this.y - this.H / 2; };
  Dog.prototype.draw = function () {
    var fOff = floorOffsetAt(this.centerX());
    this.el.style.transform = 'translate(' + this.x.toFixed(1) + 'px,' + (-(this.y + fOff)).toFixed(1) + 'px)';
    var tf = this.face < 0 ? 'scaleX(-1)' : '';
    if (Math.abs(this.tilt) > 0.4) tf += (tf ? ' ' : '') + 'rotate(' + this.tilt.toFixed(1) + 'deg)';
    var sx = this.sx || 1, sy = this.sy || 1;
    if (Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01) {
      tf += (tf ? ' ' : '') + 'scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
    }
    this.svg.style.transform = tf;
    this.paint();
    var shW = Math.max(12, this.W * .58 - Math.min(this.y, 420) * .1);
    this.shadow.style.transform = 'translate(' + (this.x + (this.W - shW) / 2).toFixed(1) + 'px,' + (-fOff).toFixed(1) + 'px)';
    this.shadow.style.width = shW.toFixed(1) + 'px';
    this.shadow.style.opacity = String(Math.max(0.06, 1 - this.y / 620));
    if (this.skyBadge) {
      var above = (this.y + fOff) - (H() - this.H * 0.25);
      if (above > 10) {
        var bx = Math.max(46, Math.min(W() - 46, this.centerX()));
        var meters = Math.max(0.1, above / 160).toFixed(1);
        this.skyBadge.textContent = '▲ ' + spMetaOf(this.species).emoji + ' ' + meters + 'm';
        this.skyBadge.style.left = bx.toFixed(1) + 'px';
        this.skyBadge.classList.add('show');
      } else {
        this.skyBadge.classList.remove('show');
      }
    }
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
      var so = SUPER_OUTFITS[cfg.outfit];
      heroBadge.textContent = so.btn;
      heroBadge.classList.add('show');
      normalBadge.classList.add('show');
      if (so.tfp) {
        transformBadge.textContent = (ad && ad.altForm) ? '🤖 Robot Mode' : ('🔄 ' + (so.altLabel || 'Transform'));
        transformBadge.classList.toggle('is-alt', !!(ad && ad.altForm));
        transformBadge.classList.add('show');
      } else {
        transformBadge.classList.remove('show');
      }
    } else {
      heroBadge.classList.remove('show');
      transformBadge.classList.remove('show');
      normalBadge.classList.remove('show');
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

    var baseScale = hero ? (SUPER_OUTFITS[hero].scale || 1) : (d.species === 'cat' && d.breed === 'mainecoon' ? 1.12 : d.species === 'dog' && d.breed === 'malamute' ? 1.14 : d.species === 'dog' && d.breed === 'samoyed' ? 1.08 : d.species === 'dog' && d.breed === 'jackrussell' ? 0.9 : d.species === 'dog' && d.breed === 'chihuahua' ? 0.84 : 1);
    if (hero === 'antman') {
      baseScale = d.antMode === 'tiny' ? 0.42 : d.antMode === 'giant' ? 2.08 : 1;
    } else {
      d.antMode = 'normal';
    }
    if (!hero || !SUPER_OUTFITS[hero] || !SUPER_OUTFITS[hero].tfp) {
      d.altForm = false;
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

  // --- 1. IRON MAN: CINEMATIC MK-85 SUIT-UP + JARVIS HUD + MISSILE SALVO + SWEEPING UNIBEAM ---
  function spawnJarvisHud(x, y, sizePx) {
    var sz = sizePx || 126;
    var hud = sv('svg', { 'class': 'heroJarvisHud', width: String(sz), height: String(sz), viewBox: '0 0 120 120' }, [
      sv('circle', { cx: '60', cy: '60', r: '52', fill: 'rgba(56, 189, 248, 0.1)', stroke: '#38bdf8', 'stroke-width': '2.6', 'stroke-dasharray': '14 8' }),
      sv('circle', { cx: '60', cy: '60', r: '38', fill: 'none', stroke: '#facc15', 'stroke-width': '2', 'stroke-dasharray': '6 10' }),
      sv('circle', { cx: '60', cy: '60', r: '22', fill: 'none', stroke: '#e0f2fe', 'stroke-width': '1.6' }),
      sv('path', { d: 'M60 4 v12 M60 104 v12 M4 60 h12 M104 60 h12', stroke: '#38bdf8', 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
      sv('polygon', { points: '60,46 72,60 60,74 48,60', fill: 'none', stroke: '#facc15', 'stroke-width': '1.8' })
    ]);
    hud.style.left = x + 'px';
    hud.style.top = y + 'px';
    fx.appendChild(hud);
    setTimeout(function () { hud.remove(); }, 1420);
    return hud;
  }

  function suitUpIronMan(d) {
    if (!d || !isVisibleHere()) return;
    var cfg = getCfg(d.cfgIdx);
    d.suitBusy = true; d.ironBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.vx = 0; d.vy = 0; d.thrown = false;
    d.hero = ''; d.scaleMult = 1; d.targetScale = 1; d.size(cfg.size || P.size);
    d.set('look');
    d.say('Mark 85... Nanotech suit up! 🔴🟡', 2800);
    sound('powerup');

    var targetY = Math.min(H() * 0.56, Math.max(175, H() * 0.46));
    var startY = d.y;
    var launchStart = performance.now(), launchDur = 360;
    d.flying = true;
    shockwave(d.centerX(), d.screenCenterY(), '#38bdf8', 110);

    function riseUp(now) {
      var p = Math.max(0, Math.min(1, (now - launchStart) / launchDur));
      var ease = 1 - Math.pow(1 - p, 3);
      d.y = startY + (targetY - startY) * ease;
      d.tilt = -14 * d.face * (1 - p);
      d.draw();
      if (Math.random() < 0.6) spawnTrail(d.centerX(), d.screenCenterY() + 18, Math.random() < 0.6 ? '#38bdf8' : '#facc15');
      if (p < 1) {
        requestAnimationFrame(riseUp);
      } else {
        var tx = d.centerX(), ty = d.screenCenterY();
        spawnJarvisHud(tx, ty, 138);
        shockwave(tx, ty, '#facc15', 110);

        var pieces = [
          { sx: -80, sy: ty + 160, w: 18, h: 12, bg: '#b91c1c', dx: -18, dy: 16, delay: 0 },
          { sx: W() + 80, sy: ty + 150, w: 18, h: 12, bg: '#b91c1c', dx: 16, dy: 16, delay: 110 },
          { sx: -90, sy: ty + 10, w: 20, h: 12, bg: '#facc15', dx: -16, dy: 4, delay: 220 },
          { sx: W() + 90, sy: ty + 10, w: 20, h: 12, bg: '#facc15', dx: 18, dy: 4, delay: 330 },
          { sx: -70, sy: ty - 170, w: 24, h: 15, bg: '#b91c1c', dx: -6, dy: -4, delay: 440 },
          { sx: W() + 70, sy: ty - 165, w: 24, h: 15, bg: '#b91c1c', dx: 8, dy: -4, delay: 560 },
          { sx: tx + rnd(-90, 90), sy: -70, w: 16, h: 16, bg: '#38bdf8', dx: 10, dy: 2, delay: 690, round: true },
          { sx: tx + 180 * d.face, sy: -80, w: 24, h: 20, bg: '#facc15', dx: 18 * d.face, dy: -12, delay: 840 }
        ];
        pieces.forEach(function (pc) {
          setTimeout(function () {
            if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') return;
            var curX = d.centerX() + pc.dx, curY = d.screenCenterY() + pc.dy;
            var pEl = el('div', { cls: 'heroArmorPiece' });
            pEl.style.width = pc.w + 'px'; pEl.style.height = pc.h + 'px'; pEl.style.background = pc.bg;
            if (pc.round) pEl.style.borderRadius = '50%';
            pEl.style.left = '0'; pEl.style.top = '0';
            pEl.style.transform = 'translate(' + pc.sx + 'px,' + pc.sy + 'px) rotate(' + rnd(-75, 75).toFixed(0) + 'deg)';
            fx.appendChild(pEl);
            void pEl.offsetWidth;
            pEl.style.transform = 'translate(' + (curX - pc.w / 2).toFixed(1) + 'px,' + (curY - pc.h / 2).toFixed(1) + 'px) rotate(0deg)';
            spawnTrail((pc.sx + curX) * 0.5, (pc.sy + curY) * 0.5, pc.round ? '#38bdf8' : '#facc15');
            setTimeout(function () {
              pEl.style.opacity = '0';
              setTimeout(function () { pEl.remove(); }, 160);
              sound('clang');
              sparkBurst(curX, curY, ['#38bdf8', '#facc15', '#ffffff'], 14, 65);
            }, 310);
          }, pc.delay);
        });

        setTimeout(function () {
          if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') { if (d) { d.suitBusy = false; d.ironBusy = false; } return; }
          d.hero = 'ironman'; d.paint();
          d.flag('power-glow', true); d.flag('iron-charge', true);
          var cx = d.centerX(), cy = d.screenCenterY();
          screenTint('radial-gradient(circle, rgba(56, 189, 248, .55), rgba(250, 204, 21, .24) 55%, transparent 86%)');
          triggerScreenQuake();
          shockwave(cx, cy, '#38bdf8', 210);
          setTimeout(function () { shockwave(cx, cy, '#facc15', 140); }, 65);
          sparkBurst(cx, cy, ['#38bdf8', '#e0f2fe', '#facc15', '#ef4444', '#ffffff'], 38, 165);
          comicPop('MARK 85 ONLINE!!', cx, Math.max(70, cy - 62), '#7dd3fc', '#991b1b');
          sound('powerup');
          d.say('I am Iron ' + spMetaOf(d.species).hero + '! 🔴⚡', 2600);

          var f0 = performance.now(), fDur = 920;
          var baseX = Math.max(100, Math.min(W() - d.W - 100, d.x)), baseY = d.y;
          function swoopFly(now2) {
            var fp = Math.max(0, Math.min(1, (now2 - f0) / fDur));
            if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') {
              if (d) { d.suitBusy = false; d.ironBusy = false; d.hold = false; d.tilt = 0; d.flag('iron-charge', false); d.flag('power-glow', false); }
              return;
            }
            var nx = Math.max(24, Math.min(W() - d.W - 24, baseX + Math.sin(fp * Math.PI * 2) * Math.min(240, W() * 0.28)));
            var ny = Math.max(40, Math.min(H() - d.H - 40, baseY + Math.sin(fp * Math.PI * 4) * 54));
            d.face = nx >= d.x ? 1 : -1;
            d.tilt = -18 * d.face;
            d.x = nx; d.y = ny; d.draw();
            if (Math.random() < 0.72) spawnTrail(d.centerX() - d.face * 14, d.screenCenterY() + 12, Math.random() < 0.6 ? '#38bdf8' : '#facc15');
            if (fp < 1) {
              requestAnimationFrame(swoopFly);
            } else {
              d.tilt = 0; d.suitBusy = false; d.ironBusy = false; d.hold = false;
              d.until = performance.now() + 900;
              setTimeout(function () { if (d) { d.flag('iron-charge', false); d.flag('power-glow', false); } }, 500);
            }
          }
          requestAnimationFrame(swoopFly);
          start();
        }, 1220);
      }
    }
    requestAnimationFrame(riseUp);
  }

  function ironManPower(d) {
    if (!d || !isVisibleHere() || d.ironBusy) return;
    d.hero = 'ironman'; d.paint();
    d.ironBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true); d.flag('iron-charge', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    var startY = d.y, hoverY = Math.max(d.y, Math.min(H() * 0.48, 165));
    var targetX = Math.max(70, Math.min(W() - 70, d.centerX() + dir * Math.min(420, W() * 0.44)));
    var targetY = Math.max(95, Math.min(H() - 55, H() - 2 - hoverY - d.H * 0.3 + 45));

    d.say('JARVIS, lock on! Micro-missiles + Unibeam! 🔴⚡', 2600);
    spawnJarvisHud(targetX, targetY, 108);
    sound('powerup');

    var tRise = performance.now(), riseDur = 240;
    function liftFire(now) {
      var p = Math.max(0, Math.min(1, (now - tRise) / riseDur));
      d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - p, 3));
      d.tilt = -10 * dir * (1 - p);
      d.draw();
      if (p < 1) {
        requestAnimationFrame(liftFire);
      } else {
        var arcs = [-120, -65, 65, 115];
        arcs.forEach(function (arcOffset, idx) {
          setTimeout(function () {
            if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') return;
            var sx = d.centerX() + dir * 12, sy = d.screenCenterY() - 8;
            var mx = (sx + targetX) * 0.5, my = Math.max(30, (sy + targetY) * 0.5 + arcOffset);
            var mis = sv('svg', { 'class': 'heroMissile', width: '28', height: '12', viewBox: '0 0 28 12' }, [
              sv('path', { d: 'M2 6 L10 2 L24 4 L27 6 L24 8 L10 10 Z', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
              sv('polygon', { points: '21,3.8 27,6 21,8.2', fill: '#dc2626' }),
              sv('circle', { cx: '3', cy: '6', r: '3', fill: '#facc15' })
            ]);
            fx.appendChild(mis);
            sound('snikt');
            var mt0 = performance.now(), mDur = 360;
            function stepMis(tNow) {
              var mp = Math.max(0, Math.min(1, (tNow - mt0) / mDur));
              var u = 1 - mp;
              var px = u * u * sx + 2 * u * mp * mx + mp * mp * targetX;
              var py = u * u * sy + 2 * u * mp * my + mp * mp * targetY;
              var txD = 2 * u * (mx - sx) + 2 * mp * (targetX - mx);
              var tyD = 2 * u * (my - sy) + 2 * mp * (targetY - my);
              var ang = Math.atan2(tyD, txD) * 180 / Math.PI;
              mis.style.transform = 'translate(' + (px - 14).toFixed(1) + 'px,' + (py - 6).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg)';
              if (Math.random() < 0.75) spawnTrail(px, py, Math.random() < 0.55 ? '#f97316' : '#e2e8f0');
              if (mp < 1) {
                requestAnimationFrame(stepMis);
              } else {
                mis.remove();
                shockwave(targetX + rnd(-22, 22), targetY + rnd(-18, 18), '#f97316', 92);
                sparkBurst(targetX, targetY, ['#f97316', '#facc15', '#ef4444', '#ffffff'], 14, 75);
                sound('clang');
              }
            }
            requestAnimationFrame(stepMis);
          }, idx * 75);
        });

        setTimeout(function () {
          if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') {
            if (d) { d.ironBusy = false; d.suitBusy = false; d.hold = false; d.flag('iron-charge', false); d.flag('power-glow', false); }
            return;
          }
          var sx = d.centerX() + dir * (d.W * 0.34), sy = d.screenCenterY() + 2;
          shockwave(sx, sy, '#38bdf8', 150);
          comicPop('UNIBEAM!!', sx, Math.max(70, sy - 64), '#e0f2fe', '#0284c7');
          screenTint('radial-gradient(circle, rgba(56, 189, 248, .55), rgba(250, 204, 21, .22) 55%, transparent 86%)');
          triggerScreenQuake();
          sound('laser');
          setTimeout(function () { sound('smash'); }, 80);

          var uOuter = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#38bdf8', 'stroke-width': '22', 'stroke-linecap': 'round', opacity: '0.88' });
          var uMid = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#facc15', 'stroke-width': '11', 'stroke-linecap': 'round', opacity: '0.92' });
          var uCore = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#ffffff', 'stroke-width': '5', 'stroke-linecap': 'round' });
          webSvg.appendChild(uOuter); webSvg.appendChild(uMid); webSvg.appendChild(uCore);

          var startFireX = d.x;
          var bt0 = performance.now(), bDur = 560, lastSp = 0;
          function sweepUnibeam(bNow) {
            var bp = Math.max(0, Math.min(1, (bNow - bt0) / bDur));
            if (!d || getCfg(d.cfgIdx).outfit !== 'ironman') {
              uOuter.remove(); uMid.remove(); uCore.remove();
              if (d) { d.ironBusy = false; d.suitBusy = false; d.hold = false; d.flag('iron-charge', false); d.flag('power-glow', false); }
              return;
            }
            d.x = Math.max(12, Math.min(W() - d.W - 12, startFireX - dir * 36 * Math.sin(bp * Math.PI * 0.6)));
            d.tilt = 12 * dir * (1 - bp);
            d.draw();

            var ox = d.centerX() + dir * (d.W * 0.34), oy = d.screenCenterY() + 2;
            var sweepX = Math.max(18, Math.min(W() - 18, targetX + dir * (bp - 0.35) * 180));
            var sweepY = Math.min(H() - 12, targetY + (bp - 0.25) * 140);
            var pulseW = (1 - bp * 0.45) * (20 + Math.sin(bNow * 0.06) * 5);

            [uOuter, uMid, uCore].forEach(function (ln) {
              ln.setAttribute('x1', ox.toFixed(1)); ln.setAttribute('y1', oy.toFixed(1));
              ln.setAttribute('x2', sweepX.toFixed(1)); ln.setAttribute('y2', sweepY.toFixed(1));
            });
            uOuter.setAttribute('stroke-width', pulseW.toFixed(1));
            uMid.setAttribute('stroke-width', (pulseW * 0.5).toFixed(1));
            uCore.setAttribute('stroke-width', (pulseW * 0.25).toFixed(1));

            if (bNow - lastSp > 48) {
              lastSp = bNow;
              sparkBurst(sweepX, sweepY, ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 9, 75);
            }

            if (bp < 1) {
              requestAnimationFrame(sweepUnibeam);
            } else {
              uOuter.remove(); uMid.remove(); uCore.remove();
              shockwave(sweepX, sweepY, '#38bdf8', 195);
              if (sweepY > H() - 60) spawnGroundCrater(sweepX, '#38bdf8');
              if (ball.mode === 'rest') {
                ball.mode = 'fly';
                ball.vy = rnd(720, 1080);
                ball.vx = dir * rnd(340, 620);
                ball.omega = dir * rnd(520, 920);
              }
              d.tilt = 0; d.ironBusy = false; d.suitBusy = false; d.hold = false;
              d.until = performance.now() + 900;
              setTimeout(function () { if (d) { d.flag('iron-charge', false); d.flag('power-glow', false); } }, 500);
            }
          }
          requestAnimationFrame(sweepUnibeam);
        }, 420);
      }
    }
    requestAnimationFrame(liftFire);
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

  // --- 3. THOR: ASGARDIAN BIFROST RUNES + STORM CLOUDS + THUNDER SLAM + CUSTOM SVG MJÖLNIR ---
  function spawnBifrostRune(cx) {
    var rune = sv('svg', { 'class': 'heroBifrostRune', width: '270', height: '54', viewBox: '0 0 270 54' }, [
      sv('ellipse', { cx: '135', cy: '36', rx: '122', ry: '14', fill: 'rgba(56, 189, 248, 0.16)', stroke: '#38bdf8', 'stroke-width': '3' }),
      sv('ellipse', { cx: '135', cy: '36', rx: '90', ry: '10', fill: 'none', stroke: '#e0f2fe', 'stroke-width': '2', 'stroke-dasharray': '10 6' }),
      sv('ellipse', { cx: '135', cy: '36', rx: '46', ry: '6', fill: 'none', stroke: '#facc15', 'stroke-width': '2.2' }),
      sv('path', { d: 'M42 36 L228 36 M88 26 L182 46 M182 26 L88 46 M135 22 L135 50', stroke: '#7dd3fc', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
    ]);
    rune.style.left = Math.max(125, Math.min(W() - 125, cx)) + 'px';
    fx.appendChild(rune);
    setTimeout(function () { rune.remove(); }, 4650);
  }

  function spawnBranchLightning(x1, y1, x2, y2, color, widthPx) {
    var pts = [], segs = 7, c = color || '#38bdf8';
    for (var i = 0; i <= segs; i++) {
      var t = i / segs;
      var jit = (i === 0 || i === segs) ? 0 : rnd(-34, 34);
      pts.push((x1 + (x2 - x1) * t + jit).toFixed(1) + ',' + (y1 + (y2 - y1) * t + (i === 0 || i === segs ? 0 : rnd(-16, 16))).toFixed(1));
    }
    var children = [
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': String(widthPx || 11), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#ffffff', 'stroke-width': String(Math.max(3, (widthPx || 11) * 0.36)), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ];
    var midParts = pts[3].split(',');
    var mx = parseFloat(midParts[0]), my = parseFloat(midParts[1]);
    var bPts = [mx.toFixed(1) + ',' + my.toFixed(1), (mx + rnd(-65, 65)).toFixed(1) + ',' + (my + rnd(20, 65)).toFixed(1), (mx + rnd(-95, 95)).toFixed(1) + ',' + (my + rnd(55, 110)).toFixed(1)];
    children.push(sv('polyline', { points: bPts.join(' '), fill: 'none', stroke: c, 'stroke-width': String(Math.max(4, (widthPx || 11) * 0.5)), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    children.push(sv('polyline', { points: bPts.join(' '), fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));

    var bolt = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, children);
    bolt.style.filter = 'drop-shadow(0 0 16px ' + c + ')';
    fx.appendChild(bolt);
    setTimeout(function () { bolt.remove(); }, 560);
  }

  function buildMjolnirSvg() {
    return sv('svg', { 'class': 'heroMjolnirSvg', width: '44', height: '44', viewBox: '0 0 44 44' }, [
      sv('path', { d: 'M18 37 Q22 43 26 37', fill: 'none', stroke: '#78350f', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
      sv('rect', { x: '19.5', y: '20', width: '5', height: '18', rx: '2', fill: '#92400e', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
      sv('path', { d: 'M19.5 24 h5 M19.5 28 h5 M19.5 32 h5', stroke: '#451a03', 'stroke-width': '1.2' }),
      sv('polygon', { points: '7,6 37,6 40,10 40,18 37,22 7,22 4,18 4,10', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '9,8 35,8 37,11 7,11', fill: '#cbd5e1' }),
      sv('path', { d: 'M13 13 h18 M16 17 h12 M22 10 v9', stroke: '#38bdf8', 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
      sv('circle', { cx: '22', cy: '14', r: '2.2', fill: '#ffffff' })
    ]);
  }

  function suitUpThor(d) {
    if (!d || !isVisibleHere()) return;
    d.suitBusy = true; d.thorBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.vx = 0; d.vy = 0; d.thrown = false;
    var cx = d.centerX();

    spawnBifrost(cx);
    spawnBifrostRune(cx);
    [cx - 150, cx, cx + 150].forEach(function (sx, idx) {
      var cl = el('div', { cls: 'heroStormCloud' });
      cl.style.left = Math.max(80, Math.min(W() - 80, sx)) + 'px';
      cl.style.width = (220 + idx * 35) + 'px';
      cl.style.height = '76px';
      fx.appendChild(cl);
      setTimeout(function () { cl.remove(); }, 1700);
    });

    screenTint('radial-gradient(circle at 50% 35%, rgba(186, 230, 253, .88), rgba(56, 189, 248, .28) 58%, transparent 90%)');
    triggerScreenQuake();
    sound('thunder');
    d.hero = 'thor'; d.paint(); d.flag('power-glow', true);
    comicPop('GOD OF THUNDER!!', cx, Math.max(76, d.screenCenterY() - 64), '#e0f2fe', '#0369a1');
    d.say('By Odin’s beard!! ⚡🔨', 2800);

    d.flying = true;
    var startY = d.y, liftStart = performance.now(), apexY = Math.min(H() * 0.56, 225);
    var diveStarted = false;
    function liftThor(now) {
      var elap = now - liftStart;
      if (!d || getCfg(d.cfgIdx).outfit !== 'thor') {
        if (d) { d.flying = false; d.suitBusy = false; d.thorBusy = false; d.hold = false; d.flag('air-dive', false); d.flag('smashing', false); d.flag('power-glow', false); }
        return;
      }
      if (elap < 680) {
        var p = elap / 680;
        d.y = startY + (apexY - startY) * (1 - Math.pow(1 - p, 3));
        d.draw();
        if (Math.random() < 0.5) sparkBurst(d.centerX(), d.screenCenterY(), ['#38bdf8', '#e0f2fe', '#ffffff'], 5, 65);
        requestAnimationFrame(liftThor);
      } else if (elap < 960) {
        if (!diveStarted) {
          diveStarted = true;
          d.flag('air-dive', true);
          spawnBranchLightning(d.centerX(), 0, d.centerX(), d.screenCenterY(), '#38bdf8', 15);
          sound('thunder');
        }
        var pD = (elap - 680) / 280;
        d.y = apexY * (1 - pD * pD * pD);
        d.draw();
        if (Math.random() < 0.7) spawnTrail(d.centerX(), d.screenCenterY(), Math.random() < 0.6 ? '#38bdf8' : '#ffffff');
        requestAnimationFrame(liftThor);
      } else {
        d.y = 0; d.flying = false; d.suitBusy = false; d.thorBusy = false; d.hold = false;
        d.flag('air-dive', false); d.flag('smashing', true);
        setTimeout(function () { if (d) d.flag('smashing', false); }, 380);
        d.draw();

        var hx = d.centerX(), hy = H() - 14;
        spawnGroundCrater(hx, '#38bdf8');
        shockwave(hx, hy, '#38bdf8', 310);
        setTimeout(function () { shockwave(hx, hy, '#ffffff', 210); }, 65);
        setTimeout(function () { shockwave(hx, hy, '#facc15', 140); }, 130);
        sparkBurst(hx, hy - 14, ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 38, 185);
        triggerScreenQuake();
        sound('smash');
        setTimeout(function () { sound('thunder'); }, 70);
        if (ball.mode === 'rest') {
          ball.mode = 'fly';
          ball.vy = rnd(760, 1120);
          ball.vx = (ball.x >= hx ? 1 : -1) * rnd(260, 520);
          ball.omega = (ball.x >= hx ? 1 : -1) * rnd(480, 880);
        }
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
        thorPower(d);
      }
    }
    requestAnimationFrame(liftThor);

    [0, 150, 320, 520].forEach(function (delay, idx) {
      setTimeout(function () {
        var bx = d.centerX() + (idx === 0 ? 0 : rnd(-150, 150));
        var by = idx === 0 ? d.screenCenterY() : H() - 14;
        spawnBranchLightning(bx + rnd(-30, 30), 0, bx, by, idx % 2 ? '#38bdf8' : '#7dd3fc', idx === 0 ? 16 : 11);
        shockwave(bx, by, '#38bdf8', 120);
        sparkBurst(bx, by, ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 18, 100);
        if (idx % 2 === 1) sound('thunder');
      }, delay);
    });
    start();
  }

  function thorPower(d) {
    if (!d || !isVisibleHere() || d.thorBusy) return;
    d.hero = 'thor'; d.paint();
    d.thorBusy = true; d.flag('power-glow', true);

    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var hm = buildMjolnirSvg();
    fx.appendChild(hm);

    var tetherOuter = sv('polyline', { points: '', fill: 'none', stroke: '#38bdf8', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.85' });
    var tetherCore = sv('polyline', { points: '', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.95' });
    webSvg.appendChild(tetherOuter); webSvg.appendChild(tetherCore);

    d.say(pick(['BRING ME THANOS!! ⚡🔨', 'For Asgard!! ⚡🔨', 'Mjölnir, strike!! ⚡']), 2300);
    sound('powerup');
    d.hop(300);

    var startT = performance.now(), T_WINDUP = 340, T_OUT = 860, T_BACK = 1320;
    var apexTriggered = false, ballHit = false;
    var dist = Math.min(580, Math.max(250, W() * 0.54));
    var launchX = d.centerX(), launchY = d.screenCenterY();
    var apexX = Math.max(40, Math.min(W() - 40, launchX + dir * dist));
    var apexY = Math.max(70, launchY - 75);

    function drawLightningTether(x1, y1, x2, y2) {
      var pts = [];
      for (var s = 0; s <= 6; s++) {
        var f = s / 6;
        var jx = (s === 0 || s === 6) ? 0 : rnd(-16, 16);
        var jy = (s === 0 || s === 6) ? 0 : rnd(-16, 16);
        pts.push((x1 + (x2 - x1) * f + jx).toFixed(1) + ',' + (y1 + (y2 - y1) * f + jy).toFixed(1));
      }
      var ps = pts.join(' ');
      tetherOuter.setAttribute('points', ps);
      tetherCore.setAttribute('points', ps);
    }

    function cleanupThor() {
      hm.remove(); tetherOuter.remove(); tetherCore.remove();
      if (d) { d.thorBusy = false; d.flag('power-glow', false); }
    }

    function animMjolnir(now) {
      var elap = now - startT;
      if (!d || getCfg(d.cfgIdx).outfit !== 'thor') { cleanupThor(); return; }
      var tx = d.centerX(), ty = d.screenCenterY();
      var hx, hy, rot;

      if (elap < T_WINDUP) {
        var pw = elap / T_WINDUP;
        var ang = pw * Math.PI * 4.5 * dir;
        hx = tx + Math.cos(ang) * 34;
        hy = ty - 14 + Math.sin(ang) * 26;
        rot = elap * 2.4 * dir;
        drawLightningTether(tx, ty, hx, hy);
        if (Math.random() < 0.6) spawnTrail(hx, hy, '#38bdf8');
      } else if (elap < T_OUT) {
        var po = (elap - T_WINDUP) / (T_OUT - T_WINDUP);
        var easeOut = 1 - Math.pow(1 - po, 2.4);
        hx = launchX + (apexX - launchX) * easeOut;
        hy = launchY + (apexY - launchY) * easeOut - Math.sin(po * Math.PI) * 48;
        rot = elap * 2.1 * dir;
        drawLightningTether(tx, ty, hx, hy);
        if (Math.random() < 0.72) spawnTrail(hx, hy, Math.random() < 0.65 ? '#38bdf8' : '#ffffff');

        if (!ballHit && (ball.mode === 'rest' || ball.mode === 'fly')) {
          var bScreenY = floorY() - 10 - ball.y;
          if (Math.hypot(hx - ball.x, hy - bScreenY) < 62) {
            ballHit = true;
            ball.mode = 'fly';
            ball.vx = dir * rnd(760, 1180);
            ball.vy = rnd(950, 1450);
            ball.omega = dir * 1100;
            sound('clang');
            sparkBurst(ball.x, bScreenY, ['#38bdf8', '#facc15', '#ffffff'], 20, 95);
          }
        }
      } else if (elap < T_BACK) {
        if (!apexTriggered) {
          apexTriggered = true;
          spawnBranchLightning(apexX, 0, apexX, apexY, '#38bdf8', 15);
          spawnBranchLightning(apexX, apexY, apexX, H() - 12, '#7dd3fc', 13);
          spawnBranchLightning(apexX + dir * 65, 0, apexX + dir * 65, H() - 14, '#e0f2fe', 9);
          screenTint('radial-gradient(circle, rgba(186, 230, 253, .6), rgba(56, 189, 248, .22) 55%, transparent 86%)');
          triggerScreenQuake();
          shockwave(apexX, apexY, '#38bdf8', 220);
          shockwave(apexX, H() - 14, '#ffffff', 160);
          sparkBurst(apexX, apexY, ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 32, 155);
          comicPop('THUNDER!!', apexX, Math.max(70, apexY - 46), '#e0f2fe', '#0284c7');
          sound('thunder');
          setTimeout(function () { sound('smash'); }, 60);
        }
        var pb = (elap - T_OUT) / (T_BACK - T_OUT);
        var easeIn = pb * pb;
        hx = apexX + (tx - apexX) * easeIn;
        hy = apexY + (ty - apexY) * easeIn + Math.sin(pb * Math.PI) * 42;
        rot = elap * 2.3 * -dir;
        drawLightningTether(tx, ty, hx, hy);
        if (Math.random() < 0.65) spawnTrail(hx, hy, '#7dd3fc');
      } else {
        cleanupThor();
        d.hop(250);
        sound('clang');
        shockwave(tx, ty, '#38bdf8', 110);
        sparkBurst(tx, ty, ['#38bdf8', '#ffffff', '#facc15'], 22, 90);
        return;
      }

      hm.style.transform = 'translate(' + (hx - 22).toFixed(1) + 'px,' + (hy - 22).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
      requestAnimationFrame(animMjolnir);
    }
    requestAnimationFrame(animMjolnir);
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
    dogs.forEach(cancelPlayFight);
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

      var mainCurFF4 = getCfg(0).outfit;
      dogs.forEach(function (dd, idx) {
        var heroId = P.followMainCostume ? mainCurFF4 : FF4_KEYS[idx % FF4_KEYS.length];
        var cfg = getCfg(dd.cfgIdx);
        cfg.outfit = heroId;
        dd.suitBusy = false;
        dressPet(dd, true);
        shockwave(dd.centerX(), H() - 20, '#3b82f6', 165);
        sparkBurst(dd.centerX(), H() - 26, ['#3b82f6', '#93c5fd', '#f97316', '#ffffff'], 22, 130);
        if (isSuper(heroId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, heroId);
          }, idx * 220);
        } else {
          dd.hop(420); dd.once('spin'); dd.love(3);
        }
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

  // --- MARVEL HERO: HAWKEYE — BULLSEYE LOCK-ON + 3-TRICK-ARROW VOLLEY! ---
  function hawkeyePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.hawkBusy) return;
    d.hero = 'hawkeye'; d.paint();
    d.hawkBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();
    var targetX = Math.max(80, Math.min(W() - 80, cx + dir * Math.min(460, W() * 0.48)));
    var targetY = Math.max(110, Math.min(H() - 95, cy - 35));

    // Glowing Purple Bullseye Target Reticle!
    var bull = sv('svg', { 'class': 'heroBullseye', width: '92', height: '92', viewBox: '0 0 92 92' }, [
      sv('circle', { cx: '46', cy: '46', r: '38', fill: 'rgba(168,85,247,0.16)', stroke: '#a855f7', 'stroke-width': '3.5', 'stroke-dasharray': '8 5' }),
      sv('circle', { cx: '46', cy: '46', r: '22', fill: 'none', stroke: '#e879f9', 'stroke-width': '2.5' }),
      sv('circle', { cx: '46', cy: '46', r: '6', fill: '#facc15' }),
      sv('path', { d: 'M46 2 v16 M46 74 v16 M2 46 h16 M74 46 h16', stroke: '#c084fc', 'stroke-width': '2.5' })
    ]);
    bull.style.left = targetX + 'px'; bull.style.top = targetY + 'px';
    fx.appendChild(bull);
    setTimeout(function () { bull.remove(); }, 1350);

    d.hop(300);
    d.say(isIntro ? 'Never miss a shot! 🏹' : 'TRICK ARROW VOLLEY!! 🏹⚡', 2400);
    sound('squeak');

    var arrowTypes = [
      { col: '#38bdf8', pop: 'SHOCK!', delay: 90, arc: -45, snd: 'thunder' },
      { col: '#c084fc', pop: 'SONIC!', delay: 250, arc: -15, snd: 'chime' },
      { col: '#f97316', pop: 'BULLSEYE!!', delay: 430, arc: -65, snd: 'smash' }
    ];
    arrowTypes.forEach(function (at, idx) {
      setTimeout(function () {
        if (!d || getCfg(d.cfgIdx).outfit !== 'hawkeye') return;
        var sx = d.centerX() + dir * 22, sy = d.screenCenterY() - 8;
        var arr = sv('svg', { 'class': 'heroPropSpin', width: '44', height: '14', viewBox: '0 0 44 14' }, [
          sv('line', { x1: '4', y1: '7', x2: '36', y2: '7', stroke: '#e2e8f0', 'stroke-width': '3', 'stroke-linecap': 'round' }),
          sv('polygon', { points: '34,2 44,7 34,12', fill: at.col }),
          sv('path', { d: 'M2 3 L10 7 L2 11', fill: 'none', stroke: '#a855f7', 'stroke-width': '2.4' })
        ]);
        arr.style.filter = 'drop-shadow(0 0 8px ' + at.col + ')';
        fx.appendChild(arr);
        sound('snikt');
        var t0 = performance.now(), dur = 320;
        function flyArrow(now) {
          var p = Math.max(0, Math.min(1, (now - t0) / dur));
          var ax = sx + (targetX - sx) * p;
          var ay = sy + (targetY - sy) * p + Math.sin(p * Math.PI) * at.arc;
          var dx = (targetX - sx), dy = (targetY - sy) + Math.cos(p * Math.PI) * Math.PI * at.arc;
          var ang = Math.atan2(dy, dx) * 180 / Math.PI;
          arr.style.transform = 'translate(' + (ax - 22).toFixed(1) + 'px,' + (ay - 7).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg)';
          if (Math.random() < 0.7) spawnTrail(ax, ay, at.col);
          if (p < 1) {
            requestAnimationFrame(flyArrow);
          } else {
            arr.remove();
            shockwave(targetX, targetY, at.col, idx === 2 ? 220 : 120);
            sparkBurst(targetX, targetY, [at.col, '#ffffff', '#facc15'], idx === 2 ? 32 : 16, idx === 2 ? 155 : 85);
            sound(at.snd);
            if (idx === 0) spawnLightning(targetX, targetY, '#38bdf8', 9);
            if (idx === 2) {
              triggerScreenQuake();
              screenTint('radial-gradient(circle, rgba(168,85,247,.38), rgba(249,115,22,.22) 60%, transparent 88%)');
              comicPop('BULLSEYE!!', targetX, Math.max(70, targetY - 46), '#fde047', '#581c87');
              d.hawkBusy = false;
              setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
            }
          }
        }
        requestAnimationFrame(flyArrow);
      }, at.delay);
    });
    played(1); start();
  }

  // --- MARVEL HERO: BLACK WIDOW — ACROBATIC DASH + ELECTRIC SHOCK HANDS (WIDOW'S BITE!) ---
  function blackWidowPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.widowBusy) return;
    d.hero = 'blackwidow'; d.paint();
    d.widowBusy = true; d.flag('power-glow', true); d.flag('widow-shock', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var dest = Math.max(40, Math.min(W() - d.W - 40, d.x + dir * Math.min(340, W() * 0.38)));

    d.say(isIntro ? 'Widow’s Bite! ⚡🕷️' : 'ELECTRIC SHOCK!! ⚡💥', 2400);
    comicPop('WIDOW’S BITE!!', d.centerX(), d.screenCenterY() - 56, '#7dd3fc', '#0c4a6e');
    d.once('flipT');
    sound('snikt');

    // Acrobatic spy dash leaving cyan-red electric sparks!
    var dashTrail = setInterval(function () {
      if (!d) return;
      spawnTrail(d.centerX(), d.screenCenterY(), Math.random() < 0.7 ? '#38bdf8' : '#ef4444');
    }, 32);

    d.goTo(dest, 580, function () {
      clearInterval(dashTrail);
      if (!d || getCfg(d.cfgIdx).outfit !== 'blackwidow') {
        if (d) { d.widowBusy = false; d.flag('widow-shock', false); d.flag('power-glow', false); }
        return;
      }
      var cx = d.centerX(), cy = d.screenCenterY();
      // Massive Dual Electric Shock-Hand Discharge!
      triggerScreenQuake();
      screenTint('radial-gradient(circle, rgba(56,189,248,.52), rgba(14,165,233,.2) 55%, transparent 85%)');
      shockwave(cx, cy, '#38bdf8', 260);
      setTimeout(function () { shockwave(cx, cy, '#e0f2fe', 175); }, 80);
      sparkBurst(cx, cy, ['#38bdf8', '#7dd3fc', '#e0f2fe', '#ef4444', '#ffffff'], 36, 170);
      sound('thunder');
      setTimeout(function () { sound('laser'); }, 75);

      // 4 Branching High-Voltage Electric Arcs snapping outward from her shock hands!
      [-150, -65, 65, 150].forEach(function (ox, idx) {
        var pts = [cx.toFixed(1) + ',' + cy.toFixed(1)];
        var tx = Math.max(20, Math.min(W() - 20, cx + ox * 1.45));
        var ty = Math.max(40, Math.min(H() - 12, cy + (idx % 2 === 0 ? -90 : 22)));
        for (var s = 1; s <= 5; s++) {
          var t = s / 5;
          var px = cx + (tx - cx) * t + (s < 5 ? rnd(-24, 24) : 0);
          var py = cy + (ty - cy) * t + (s < 5 ? rnd(-24, 24) : 0);
          pts.push(px.toFixed(1) + ',' + py.toFixed(1));
        }
        var arcSvg = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, [
          sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#38bdf8', 'stroke-width': '9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
          sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#ffffff', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
        ]);
        fx.appendChild(arcSvg);
        setTimeout(function (node) { return function () { node.remove(); }; }(arcSvg), 560);
      });

      d.hop(340); d.once('spin');
      d.widowBusy = false;
      setTimeout(function () { if (d) { d.flag('widow-shock', false); d.flag('power-glow', false); } }, 650);
    }, 'run zoom');
    played(1); start();
  }

  // --- DC HERO: BATMAN — BAT-SIGNAL + SMOKE VANISH + BAT SWARM + 3 RICOCHET BATARANGS! ---
  function batmanPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.batBusy) return;
    d.hero = 'batman'; d.paint();
    d.batBusy = true; d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    // 1. Iconic Golden Bat-Signal beams into the night sky!
    var sig = sv('svg', { 'class': 'heroBatSignal', width: '150', height: '150', viewBox: '0 0 150 150' }, [
      sv('circle', { cx: '75', cy: '75', r: '62', fill: 'rgba(250, 204, 21, 0.34)', stroke: '#fde047', 'stroke-width': '4' }),
      sv('path', { d: 'M32 76 C44 54, 58 62, 65 72 L70 57 L75 68 L80 57 L85 72 C92 62, 106 54, 118 76 C104 82, 92 78, 86 90 C81 84, 77 88, 75 95 C73 88, 69 84, 64 90 C58 78, 46 82, 32 76 Z', fill: '#0f172a' })
    ]);
    sig.style.left = Math.max(90, Math.min(W() - 90, cx)) + 'px';
    sig.style.top = Math.max(95, H() * 0.24) + 'px';
    fx.appendChild(sig);
    setTimeout(function () { sig.remove(); }, 1900);

    d.say(isIntro ? 'I am Batman! 🦇' : 'GOTHAM JUSTICE!! 🦇💥', 2500);
    comicPop('I AM BATMAN!!', cx, cy - 64, '#facc15', '#0f172a');
    sound('portal');

    // 2. Smoke-bomb ninja vanish + 7 flapping bats erupting!
    var smoke = el('div', { cls: 'heroJokerSmoke' });
    smoke.style.left = cx + 'px'; smoke.style.top = cy + 'px';
    smoke.style.width = '145px'; smoke.style.height = '145px';
    smoke.style.background = 'radial-gradient(circle, rgba(30,41,59,.88), rgba(15,23,42,.45) 55%, transparent 80%)';
    fx.appendChild(smoke);
    setTimeout(function () { smoke.remove(); }, 1600);

    for (var b = 0; b < 7; b++) {
      (function (idx) {
        var bat = el('div', { cls: 'heroPropSpin', text: '🦇' });
        bat.style.fontSize = rnd(18, 28).toFixed(0) + 'px';
        fx.appendChild(bat);
        var bx = cx, by = cy, vx = rnd(-420, 420), vy = rnd(-340, -110), t0 = performance.now(), lt = t0;
        function flyBat(now) {
          var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
          bx += vx * dt; by += vy * dt + Math.sin((now - t0) / 80 + idx) * 2.4;
          bat.style.transform = 'translate(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px) scaleX(' + (vx < 0 ? -1 : 1) + ')';
          if (now - t0 < 1200 && bx > -40 && bx < W() + 40 && by > -40) requestAnimationFrame(flyBat);
          else bat.remove();
        }
        requestAnimationFrame(flyBat);
      })(b);
    }

    // 3. Vanish & drop-land across screen, then launch 3 spinning Golden Batarangs!
    d.el.style.opacity = '0.12';
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'batman') {
        if (d) { d.el.style.opacity = '1'; d.batBusy = false; d.flag('power-glow', false); }
        return;
      }
      var nx = (d.x < W() / 2) ? Math.min(W() - d.W - 60, d.x + 190) : Math.max(60, d.x - 190);
      d.x = nx; d.y = 140; d.vy = -520; d.vx = 0; d.el.style.opacity = '1';
      d.face = d.x > W() / 2 ? -1 : 1;
      d.draw();
      sparkBurst(d.centerX(), d.screenCenterY(), ['#facc15', '#334155', '#ffffff'], 20, 100);
      sound('snikt');

      // Throw 3 spinning razor Batarangs!
      [-180, -20, 120].forEach(function (vy0, idx) {
        setTimeout(function () {
          var br = sv('svg', { 'class': 'heroPropSpin', width: '34', height: '20', viewBox: '0 0 34 20' }, [
            sv('path', { d: 'M2 10 Q10 2 14 8 L17 3 L20 8 Q24 2 32 10 Q24 14 20 12 L17 17 L14 12 Q10 14 2 10 Z', fill: '#111827', stroke: '#facc15', 'stroke-width': '1.8' })
          ]);
          fx.appendChild(br);
          var sx = d.centerX(), sy = d.screenCenterY() - 6, vx = d.face * 860, vy = vy0, t0 = performance.now(), lt = t0, rot = 0, bnc = 0;
          function stepBr(now) {
            var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
            sx += vx * dt; sy += vy * dt; rot += 1500 * dt;
            if (bnc < 2) {
              if (sx < 18) { sx = 18; vx = Math.abs(vx); bnc++; sound('clang'); sparkBurst(sx, sy, ['#facc15', '#ffffff'], 10, 50); }
              else if (sx > W() - 18) { sx = W() - 18; vx = -Math.abs(vx); bnc++; sound('clang'); sparkBurst(sx, sy, ['#facc15', '#ffffff'], 10, 50); }
              if (sy < 18) { sy = 18; vy = Math.abs(vy); bnc++; sound('clang'); }
              else if (sy > H() - 18) { sy = H() - 18; vy = -Math.abs(vy); bnc++; sound('clang'); }
            }
            br.style.transform = 'translate(' + (sx - 17).toFixed(1) + 'px,' + (sy - 10).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
            if (Math.random() < 0.5) spawnTrail(sx, sy, '#facc15');
            if (now - t0 < 1250) requestAnimationFrame(stepBr);
            else br.remove();
          }
          requestAnimationFrame(stepBr);
        }, idx * 100);
      });

      setTimeout(function () { if (d) { d.batBusy = false; d.flag('power-glow', false); } }, 650);
    }, 340);
    played(1); start();
  }

  // --- DC HERO: THE FLASH — MACH-10 SPEED FORCE BLITZ + AFTERIMAGES + LIGHTNING VORTEX! ---
  function flashPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.flashBusy) return;
    d.hero = 'flash'; d.paint();
    d.flashBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'Fastest pet alive! ⚡💨' : 'SPEED FORCE BLITZ!! ⚡🔥', 2500);
    comicPop('SPEED FORCE!!', cx, cy - 62, '#fde047', '#991b1b');
    shockwave(cx, cy, '#facc15', 180);
    sound('powerup');

    var waypoints = [
      Math.max(30, W() * 0.1),
      Math.min(W() - d.W - 30, W() * 0.88),
      Math.max(30, W() * 0.16),
      Math.min(W() - d.W - 30, W() * 0.82),
      Math.max(40, Math.min(W() - d.W - 40, W() * 0.5 - d.W / 2))
    ];
    var seg = 0, segStart = performance.now(), fromX = d.x, segDur = 210, lastGhost = 0;

    function spawnGhost(gx, gy, gface) {
      var wrap = el('div', { cls: 'heroSpeedClone ' + d.el.className });
      wrap.style.width = d.W + 'px'; wrap.style.height = d.H + 'px';
      wrap.style.transform = 'translate(' + gx.toFixed(1) + 'px,' + (-gy).toFixed(1) + 'px)';
      var cs = d.svg.cloneNode(true);
      cs.style.transform = gface < 0 ? 'scaleX(-1)' : '';
      wrap.appendChild(cs);
      fx.appendChild(wrap);
      requestAnimationFrame(function () { wrap.style.opacity = '0'; });
      setTimeout(function () { wrap.remove(); }, 360);
    }

    function stepFlash(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'flash') {
        if (d) { d.flashBusy = false; d.suitBusy = false; d.hold = false; d.flag('power-glow', false); }
        return;
      }
      var p = Math.max(0, Math.min(1, (now - segStart) / segDur));
      var toX = waypoints[seg];
      d.face = toX >= fromX ? 1 : -1;
      d.x = fromX + (toX - fromX) * p;
      d.y = Math.sin(p * Math.PI) * 18;
      d.set('run zoom'); d.draw();

      if (now - lastGhost > 42) {
        lastGhost = now;
        spawnGhost(d.x, d.y, d.face);
        spawnTrail(d.centerX(), d.screenCenterY(), pick(['#facc15', '#fde047', '#ef4444']));
      }

      if (p < 1) {
        requestAnimationFrame(stepFlash);
      } else {
        // Wall-turn lightning burst!
        shockwave(d.centerX(), d.screenCenterY(), '#facc15', 110);
        sparkBurst(d.centerX(), d.screenCenterY(), ['#facc15', '#fde047', '#ef4444', '#ffffff'], 14, 80);
        sound('snikt');
        seg++;
        if (seg < waypoints.length) {
          fromX = d.x; segStart = now;
          requestAnimationFrame(stepFlash);
        } else {
          // Final Speed Force Lightning Vortex Finale!
          d.y = 0; d.draw();
          var fxX = d.centerX(), fxY = d.screenCenterY();
          spawnLightning(fxX, H() - 14, '#facc15', 16);
          spawnLightning(fxX - 85, H() - 14, '#fde047', 10);
          spawnLightning(fxX + 85, H() - 14, '#fde047', 10);
          triggerScreenQuake();
          screenTint('radial-gradient(circle, rgba(254,240,138,.65), rgba(239,68,68,.24) 55%, transparent 85%)');
          shockwave(fxX, H() - 16, '#facc15', 290);
          sparkBurst(fxX, fxY, ['#facc15', '#fde047', '#ef4444', '#ffffff'], 38, 195);
          sound('thunder');
          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(660, 900); ball.vx = (ball.x >= fxX ? 1 : -1) * rnd(300, 520);
          }
          d.hop(380); d.once('spin');
          d.flashBusy = false; d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
          setTimeout(function () { if (d) d.flag('power-glow', false); }, 600);
        }
      }
    }
    requestAnimationFrame(stepFlash);
    played(1); start();
  }

  // --- DC HERO: WONDER WOMAN — BRACELET AEGIS CLASH + GOLDEN LASSO OF TRUTH WHIP! ---
  function wonderWomanPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.wwBusy) return;
    d.hero = 'wonderwoman'; d.paint();
    d.wwBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    // Phase 1: Bracelets of Submission Clash -> Blinding Golden Aegis Shockwave!
    d.say(isIntro ? 'For Themyscira! ⭐✨' : 'GOLDEN LASSO OF TRUTH!! ✨💥', 2500);
    comicPop('AMAZON!!', cx, cy - 64, '#fde047', '#991b1b');
    triggerScreenQuake();
    screenTint('radial-gradient(circle, rgba(254,240,138,.78), rgba(245,158,11,.28) 55%, transparent 85%)');
    shockwave(cx, cy, '#facc15', 280);
    setTimeout(function () { shockwave(cx, cy, '#ffffff', 190); }, 70);
    sparkBurst(cx, cy, ['#fde047', '#facc15', '#ef4444', '#3b82f6', '#ffffff'], 34, 170);
    sound('clang');
    setTimeout(function () { sound('smash'); }, 75);

    // Phase 2: Whip out the luminous Golden Lasso of Truth across the screen!
    var lassoPoly = sv('polyline', { points: '', fill: 'none', stroke: '#facc15', 'stroke-width': '6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    var lassoCore = sv('polyline', { points: '', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    var lassoLoop = sv('ellipse', { cx: '0', cy: '0', rx: '26', ry: '14', fill: 'rgba(254,240,138,0.18)', stroke: '#fde047', 'stroke-width': '4' });
    webSvg.appendChild(lassoPoly); webSvg.appendChild(lassoCore); webSvg.appendChild(lassoLoop);

    var t0 = performance.now(), dur = 1050;
    function animLasso(now) {
      var p = Math.max(0, Math.min(1, (now - t0) / dur));
      if (!d || getCfg(d.cfgIdx).outfit !== 'wonderwoman') {
        lassoPoly.remove(); lassoCore.remove(); lassoLoop.remove();
        if (d) { d.wwBusy = false; d.flag('power-glow', false); }
        return;
      }
      var ax = d.centerX() + dir * (d.W * 0.28), ay = d.screenCenterY();
      var ext = Math.sin(p * Math.PI);
      var tipX = Math.max(40, Math.min(W() - 40, ax + dir * ext * Math.min(390, W() * 0.44)));
      var tipY = Math.max(60, Math.min(H() - 30, ay - Math.sin(p * Math.PI * 2) * 70 - ext * 40));

      var pts = [];
      for (var s = 0; s <= 12; s++) {
        var t = s / 12;
        var whip = Math.sin(t * Math.PI * 2.5 - now * 0.024) * Math.sin(t * Math.PI) * 24 * ext;
        pts.push((ax + (tipX - ax) * t).toFixed(1) + ',' + (ay + (tipY - ay) * t + whip).toFixed(1));
      }
      var ps = pts.join(' ');
      lassoPoly.setAttribute('points', ps);
      lassoCore.setAttribute('points', ps);
      lassoLoop.setAttribute('cx', tipX.toFixed(1));
      lassoLoop.setAttribute('cy', tipY.toFixed(1));
      lassoLoop.setAttribute('rx', (10 + 24 * ext).toFixed(1));
      lassoLoop.setAttribute('ry', (6 + 14 * ext).toFixed(1));
      if (Math.random() < 0.55) spawnTrail(tipX, tipY, '#fde047');
      if (Math.abs(p - 0.5) < 0.03) {
        shockwave(tipX, tipY, '#fde047', 140);
        sparkBurst(tipX, tipY, ['#fde047', '#facc15', '#ffffff'], 20, 95);
        sound('chime');
      }
      if (p < 1) {
        requestAnimationFrame(animLasso);
      } else {
        lassoPoly.remove(); lassoCore.remove(); lassoLoop.remove();
        d.hop(380); d.once('flipT');
        d.wwBusy = false;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
      }
    }
    requestAnimationFrame(animLasso);
    played(1); start();
  }

  // --- DC HERO: CYBORG — HOLOGRAPHIC HUD LOCK-ON + WHITE-NOISE SONIC CANNON! ---
  function cyborgPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.cybBusy) return;
    d.hero = 'cyborg'; d.paint();
    d.cybBusy = true; d.flying = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'BOOYAH!! 🦾⚡' : 'WHITE-NOISE SONIC CANNON!! 🔊💥', 2500);
    comicPop('BOOYAH!!', cx, cy - 62, '#7dd3fc', '#0c4a6e');
    sound('powerup');

    // Cyan HUD targeting reticle ahead of Cyborg
    var hud = sv('svg', { 'class': 'heroBullseye', width: '96', height: '96', viewBox: '0 0 96 96' }, [
      sv('circle', { cx: '48', cy: '48', r: '40', fill: 'rgba(56,189,248,0.12)', stroke: '#38bdf8', 'stroke-width': '3', 'stroke-dasharray': '12 6' }),
      sv('polygon', { points: '48,14 78,48 48,82 18,48', fill: 'none', stroke: '#e0f2fe', 'stroke-width': '2' }),
      sv('circle', { cx: '48', cy: '48', r: '6', fill: '#ef4444' })
    ]);
    var tx = Math.max(70, Math.min(W() - 70, cx + dir * 240));
    hud.style.left = tx + 'px'; hud.style.top = cy + 'px';
    fx.appendChild(hud);
    setTimeout(function () { hud.remove(); }, 1100);

    // Fire sustained Sonic Cannon beam + 5 expanding concentric sonic rings traveling downrange!
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'cyborg') {
        if (d) { d.cybBusy = false; d.flag('power-glow', false); }
        return;
      }
      var sx = d.centerX() + dir * (d.W * 0.4), sy = d.screenCenterY();
      triggerScreenQuake();
      screenTint('radial-gradient(circle, rgba(56,189,248,.48), rgba(224,242,254,.2) 55%, transparent 85%)');
      fireBeam(d, 'linear-gradient(90deg, #ffffff, #7dd3fc 32%, #0284c7 75%, #38bdf8 100%)', '#38bdf8');
      sound('smash');

      for (var i = 0; i < 5; i++) {
        (function (idx) {
          setTimeout(function () {
            var ring = el('div', { cls: 'heroSonicRing' });
            ring.style.left = Math.max(30, Math.min(W() - 30, sx + dir * (idx * 95 + 40))) + 'px';
            ring.style.top = sy + 'px';
            ring.style.width = (70 + idx * 36) + 'px';
            ring.style.height = (70 + idx * 36) + 'px';
            fx.appendChild(ring);
            setTimeout(function () { ring.remove(); }, 620);
          }, idx * 75);
        })(i);
      }

      d.cybBusy = false;
      setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
    }, 340);
    played(1); start();
  }

  // --- DC HERO: SUPERMAN — SONIC BOOM ASCENT + DUAL SWEEPING CRIMSON HEAT VISION + FLYBY! ---
  function supermanPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.supesBusy) return;
    d.hero = 'superman'; d.paint();
    d.supesBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true); d.flag('supes-heat', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var startY = d.y, targetY = Math.min(H() * 0.56, Math.max(195, H() * 0.48));

    d.say(isIntro ? 'Up, up, and away! 🦸🚀' : 'HEAT VISION!! 🔥👀', 2700);
    comicPop(isIntro ? 'UP, UP & AWAY!!' : 'HEAT VISION!!', d.centerX(), d.screenCenterY() - 62, '#fef08a', '#dc2626');
    shockwave(d.centerX(), d.screenCenterY(), '#38bdf8', 180);
    sound('powerup');

    // Phase 1: Sonic Boom Ascent into mid-air hover!
    var tRise = performance.now(), riseDur = 360;
    function riseSupes(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'superman') {
        if (d) { d.supesBusy = false; d.suitBusy = false; d.hold = false; d.flag('supes-heat', false); d.flag('power-glow', false); }
        return;
      }
      var p = Math.max(0, Math.min(1, (now - tRise) / riseDur));
      d.y = startY + (targetY - startY) * (1 - Math.pow(1 - p, 3));
      d.tilt = -14 * dir * (1 - p);
      d.draw();
      if (Math.random() < 0.6) spawnTrail(d.centerX(), d.screenCenterY() + 18, pick(['#38bdf8', '#dc2626', '#ffffff']));
      if (p < 1) {
        requestAnimationFrame(riseSupes);
      } else {
        // Phase 2: Dual Sweeping Crimson Heat Vision Laser Beams scorching the floor!
        var beamA = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#ef4444', 'stroke-width': '10', 'stroke-linecap': 'round' });
        var beamCore = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#fef08a', 'stroke-width': '4', 'stroke-linecap': 'round' });
        webSvg.appendChild(beamA); webSvg.appendChild(beamCore);
        sound('laser');
        triggerScreenQuake();
        screenTint('radial-gradient(circle, rgba(239,68,68,.38), rgba(254,240,138,.18) 55%, transparent 88%)');

        var tLaser = performance.now(), laserDur = 820, lastSpark = 0;
        function sweepHeat(now2) {
          var p2 = Math.max(0, Math.min(1, (now2 - tLaser) / laserDur));
          if (!d || getCfg(d.cfgIdx).outfit !== 'superman') {
            beamA.remove(); beamCore.remove();
            if (d) { d.supesBusy = false; d.suitBusy = false; d.hold = false; d.flag('supes-heat', false); d.flag('power-glow', false); }
            return;
          }
          var ex = d.centerX() + dir * (d.W * 0.34), ey = d.screenCenterY() - d.H * 0.14;
          var gx = Math.max(20, Math.min(W() - 20, ex + dir * (90 + p2 * Math.min(440, W() * 0.5))));
          var gy = H() - 10;
          beamA.setAttribute('x1', ex.toFixed(1)); beamA.setAttribute('y1', ey.toFixed(1));
          beamA.setAttribute('x2', gx.toFixed(1)); beamA.setAttribute('y2', gy.toFixed(1));
          beamCore.setAttribute('x1', ex.toFixed(1)); beamCore.setAttribute('y1', ey.toFixed(1));
          beamCore.setAttribute('x2', gx.toFixed(1)); beamCore.setAttribute('y2', gy.toFixed(1));

          if (now2 - lastSpark > 55) {
            lastSpark = now2;
            sparkBurst(gx, gy - 4, ['#ef4444', '#f97316', '#fef08a', '#ffffff'], 9, 65);
          }
          if (p2 < 1) {
            requestAnimationFrame(sweepHeat);
          } else {
            beamA.remove(); beamCore.remove();
            shockwave(gx, gy, '#ef4444', 180);
            spawnGroundCrater(gx, '#ef4444');
            sound('smash');
            // Phase 3: Supersonic heroic flyby!
            d.supesBusy = false; d.suitBusy = false; d.hold = false;
            setTimeout(function () { if (d) { d.flag('supes-heat', false); d.flag('power-glow', false); } }, 500);
            d.flyTo(rnd(80, Math.max(120, W() - d.W - 80)), rnd(H() * 0.25, H() * 0.72), 420, function () {
              d.until = performance.now() + 950;
            });
          }
        }
        requestAnimationFrame(sweepHeat);
      }
    }
    requestAnimationFrame(riseSupes);
    played(1); start();
  }

  // --- DC HERO: AQUAMAN — TRIDENT HYDRO-LIGHTNING + GIANT CRASHING OCEAN TIDAL WAVE! ---
  function aquamanPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.aquaBusy) return;
    d.hero = 'aquaman'; d.paint();
    d.aquaBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'King of Atlantis! 🔱🌊' : 'TIDAL WAVE!! 🌊🐬', 2600);
    comicPop('ATLANTIS!!', cx, cy - 64, '#67e8f9', '#0e7490');
    spawnLightning(cx, cy, '#06b6d4', 14);
    shockwave(cx, cy, '#06b6d4', 210);
    triggerScreenQuake();
    screenTint('radial-gradient(circle at 50% 85%, rgba(6,182,212,.48), rgba(56,189,248,.16) 60%, transparent 88%)');
    sound('thunder');
    setTimeout(function () { sound('smash'); }, 80);
    d.hop(380);

    // Giant Crashing Translucent Ocean Tidal Wave surging across the screen!
    var wave = sv('svg', { 'class': 'heroTidalWave', viewBox: '0 0 340 155' }, [
      sv('path', { d: 'M0 155 Q50 35 160 32 Q240 28 295 72 Q255 68 238 92 Q285 95 340 155 Z', fill: 'rgba(6, 182, 212, 0.72)', stroke: '#cffafe', 'stroke-width': '4' }),
      sv('path', { d: 'M24 155 Q72 68 168 62 Q232 60 278 96 Q245 96 232 114 Q268 118 312 155 Z', fill: 'rgba(14, 116, 144, 0.62)' }),
      sv('path', { d: 'M125 36 Q190 22 265 55 Q286 64 295 72', fill: 'none', stroke: '#ffffff', 'stroke-width': '7', 'stroke-linecap': 'round' })
    ]);
    fx.appendChild(wave);

    // Spawn 3 leaping ocean friends riding the wave!
    ['🐬', '🐟', '🐠'].forEach(function (em, idx) {
      setTimeout(function () {
        var fNode = el('div', { cls: 'heroPropSpin', text: em });
        fNode.style.fontSize = '24px';
        fx.appendChild(fNode);
        var sx = Math.max(40, Math.min(W() - 40, cx + dir * (90 + idx * 110)));
        var t0 = performance.now(), dur = 760;
        function leapFish(now) {
          var p = Math.max(0, Math.min(1, (now - t0) / dur));
          var fxP = sx + dir * 130 * p;
          var fyP = H() - 30 - Math.sin(p * Math.PI) * 145;
          fNode.style.transform = 'translate(' + fxP.toFixed(1) + 'px,' + fyP.toFixed(1) + 'px) rotate(' + ((p - 0.5) * 70 * dir).toFixed(0) + 'deg)';
          if (Math.random() < 0.45) spawnTrail(fxP + 10, fyP + 10, '#67e8f9');
          if (p < 1) requestAnimationFrame(leapFish);
          else { sparkBurst(fxP, H() - 18, ['#67e8f9', '#ffffff', '#06b6d4'], 10, 55); fNode.remove(); }
        }
        requestAnimationFrame(leapFish);
      }, 150 + idx * 160);
    });

    var startWX = dir > 0 ? -340 : W();
    var endWX = dir > 0 ? W() + 60 : -400;
    var tW = performance.now(), durW = 1280;
    function surfWave(now) {
      var p = Math.max(0, Math.min(1, (now - tW) / durW));
      var wx = startWX + (endWX - startWX) * p;
      wave.style.transform = 'translateX(' + wx.toFixed(1) + 'px)' + (dir < 0 ? ' scaleX(-1)' : '');
      wave.style.opacity = p > 0.8 ? ((1 - p) / 0.2).toFixed(2) : '0.95';
      if (Math.random() < 0.55) {
        sparkBurst(Math.max(20, Math.min(W() - 20, wx + 170)), H() - 42, ['#67e8f9', '#e0f2fe', '#06b6d4', '#ffffff'], 4, 55);
      }
      if (p < 1) {
        requestAnimationFrame(surfWave);
      } else {
        wave.remove();
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(600, 820); ball.vx = dir * rnd(320, 540);
        }
        d.aquaBusy = false;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
      }
    }
    requestAnimationFrame(surfWave);
    played(1); start();
  }

  // --- DC VILLAIN: THE JOKER — MANIACAL HA-HA-HA + 5 RAZOR CARDS + LAUGHING GAS BOMB! ---
  function jokerPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.jokerBusy) return;
    d.hero = 'joker'; d.paint();
    d.jokerBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'Why so serious?! 🃏😈' : 'HA HA HA HA!! 🃏💣', 2600);
    d.hop(360); d.once('spin');
    sound('squeak');

    // Staggered maniacal comic HA-HA-HA pops across the screen!
    [
      { txt: 'HA HA!!', dx: -70, dy: -68, col: '#4ade80', out: '#581c87', ms: 0 },
      { txt: 'HEE HEE!!', dx: 95, dy: -115, col: '#e879f9', out: '#14532d', ms: 200 },
      { txt: 'HAHAHAHA!!', dx: dir * 165, dy: -75, col: '#fde047', out: '#581c87', ms: 420 }
    ].forEach(function (hp) {
      setTimeout(function () {
        comicPop(hp.txt, Math.max(90, Math.min(W() - 90, cx + hp.dx)), Math.max(70, cy + hp.dy), hp.col, hp.out);
      }, hp.ms);
    });

    // Fan of 5 Spinning Razor Playing Cards!
    ['🃏', '♠️', '♥️', '♣️', '♦️'].forEach(function (cardEm, idx) {
      setTimeout(function () {
        var cEl = el('div', { cls: 'heroPropSpin', text: cardEm });
        cEl.style.fontSize = '24px';
        cEl.style.filter = 'drop-shadow(0 0 8px #a855f7)';
        fx.appendChild(cEl);
        var sx = cx, sy = cy - 10, vx = dir * rnd(680, 900), vy = -240 + idx * 85, t0 = performance.now(), lt = t0, rot = 0;
        function stepCard(now) {
          var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
          sx += vx * dt; sy += vy * dt; rot += 1300 * dt;
          cEl.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
          if (Math.random() < 0.4) spawnTrail(sx + 10, sy + 10, idx % 2 ? '#a855f7' : '#22c55e');
          if (now - t0 < 1050 && sx > -40 && sx < W() + 40 && sy > -40 && sy < H() + 40) requestAnimationFrame(stepCard);
          else cEl.remove();
        }
        requestAnimationFrame(stepCard);
      }, idx * 70);
    });

    // Bouncing Laughing Gas Bomb -> Explodes into Purple & Toxic-Green Smoke + Confetti!
    var bomb = el('div', { cls: 'heroPropSpin', text: '💣' });
    bomb.style.fontSize = '28px';
    fx.appendChild(bomb);
    var bx = cx, by = cy - 14, bvx = dir * 420, bvy = -480, tB = performance.now(), ltB = tB;
    function stepBomb(now) {
      var dt = Math.min(0.04, (now - ltB) / 1000); ltB = now;
      bvy += 1550 * dt; bx += bvx * dt; by += bvy * dt;
      if (by > H() - 28) { by = H() - 28; bvy = -Math.abs(bvy) * 0.55; bvx *= 0.8; sound('clang'); }
      if (bx < 20) { bx = 20; bvx = Math.abs(bvx); }
      else if (bx > W() - 20) { bx = W() - 20; bvx = -Math.abs(bvx); }
      bomb.style.transform = 'translate(' + (bx - 14).toFixed(1) + 'px,' + (by - 14).toFixed(1) + 'px) rotate(' + ((now - tB) * 0.8).toFixed(0) + 'deg)';
      if (now - tB < 780) {
        requestAnimationFrame(stepBomb);
      } else {
        bomb.remove();
        triggerScreenQuake();
        sound('smash');
        screenTint('radial-gradient(circle, rgba(168,85,247,.52), rgba(34,197,94,.32) 55%, transparent 88%)');
        // Billowing purple & toxic green laughing gas clouds!
        [{ dx: 0, dy: -20, sz: 195, bg: 'radial-gradient(circle, rgba(168,85,247,.82), rgba(147,51,234,.25) 60%, transparent 82%)' },
         { dx: -60, dy: -45, sz: 150, bg: 'radial-gradient(circle, rgba(34,197,94,.78), rgba(21,128,61,.22) 60%, transparent 82%)' },
         { dx: 65, dy: -40, sz: 160, bg: 'radial-gradient(circle, rgba(192,38,211,.78), rgba(34,197,94,.22) 60%, transparent 82%)' }].forEach(function (cl) {
          var sm = el('div', { cls: 'heroJokerSmoke' });
          sm.style.left = Math.max(40, Math.min(W() - 40, bx + cl.dx)) + 'px';
          sm.style.top = Math.max(60, by + cl.dy) + 'px';
          sm.style.width = cl.sz + 'px'; sm.style.height = cl.sz + 'px';
          sm.style.background = cl.bg;
          fx.appendChild(sm);
          setTimeout(function () { sm.remove(); }, 1680);
        });
        shockwave(bx, by, '#22c55e', 230);
        confetti(bx, by - 20, 38);
        d.jokerBusy = false;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 600);
      }
    }
    requestAnimationFrame(stepBomb);
    played(1); start();
  }

  // --- DC VILLAIN: DARKSEID — FIXED & UPGRADED 90-DEGREE ZIG-ZAGGING TWIN OMEGA BEAMS! ---
  function darkseidPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.darkBusy) return;
    d.hero = 'darkseid'; d.paint();
    d.darkBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var startY = d.y;
    var hoverY = Math.max(d.y, Math.min(H() * 0.38, 125));
    var ex0 = d.centerX() + dir * (d.W * 0.32);
    var ey0 = H() - 2 - hoverY - d.H * 0.62;

    d.say(isIntro ? 'DARKSEID IS!! Ω🔴' : 'OMEGA SANCTION!! Ω💥', 2600);
    comicPop('OMEGA BEAMS!!', d.centerX(), Math.max(72, d.screenCenterY() - d.H * 0.72), '#fca5a5', '#7f1d1d');
    shockwave(d.centerX() + dir * (d.W * 0.32), d.screenCenterY() - d.H * 0.12, '#ef4444', 150);
    sound('powerup');

    // Build iconic sharp 90-degree zig-zagging Omega Beam path across the screen!
    var stepX = dir * Math.min(165, Math.max(85, W() * 0.17));
    var p0 = [ex0, ey0];
    var p1 = [Math.max(40, Math.min(W() - 40, ex0 + stepX)), ey0];
    var p2 = [p1[0], Math.max(64, ey0 - 140)];
    var p3 = [Math.max(40, Math.min(W() - 40, p2[0] + stepX * 1.15)), p2[1]];
    var p4 = [p3[0], Math.min(H() - 36, ey0 + 85)];
    var p5 = [Math.max(50, Math.min(W() - 50, p4[0] + stepX * 0.95)), p4[1]];
    var p6 = [p5[0], H() - 14];
    var nodes = [p0, p1, p2, p3, p4, p5, p6];

    var omegaSvg = sv('svg', { 'class': 'heroOmegaSvg', width: String(W()), height: String(H()) });
    var glowLine = sv('polyline', { points: '', fill: 'none', stroke: 'rgba(239, 68, 68, 0.42)', 'stroke-width': '22', 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
    var outerLine = sv('polyline', { points: '', fill: 'none', stroke: '#ef4444', 'stroke-width': '11', 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
    var innerLine = sv('polyline', { points: '', fill: 'none', stroke: '#fef08a', 'stroke-width': '4', 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' });
    omegaSvg.appendChild(glowLine); omegaSvg.appendChild(outerLine); omegaSvg.appendChild(innerLine);
    fx.appendChild(omegaSvg);

    var t0 = performance.now(), dur = 820;
    var beamRemoved = false;
    sound('laser');

    function cleanupDarkseid() {
      if (!beamRemoved) { beamRemoved = true; if (omegaSvg.parentNode) omegaSvg.remove(); }
      if (d) {
        d.darkBusy = false; d.suitBusy = false; d.hold = false;
        d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animOmega(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'darkseid') { cleanupDarkseid(); return; }
      // CRITICAL FIX: clamp p to [0, 1] so negative frame delta on frame 1 never causes nodes[-1] crash!
      var p = Math.max(0, Math.min(1, (now - t0) / dur));

      // Smoothly lift Darkseid into Apokolips hover while firing
      var liftP = Math.min(1, p * 3.2);
      d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - liftP, 3));
      d.draw();

      // Keep beam origin locked to Darkseid's live eyes
      nodes[0] = [d.centerX() + dir * (d.W * 0.32), d.screenCenterY() - d.H * 0.12];
      nodes[1][1] = nodes[0][1];

      var totalSegs = nodes.length - 1;
      var prog = p * totalSegs;
      var fullIdx = Math.max(0, Math.min(totalSegs, Math.floor(prog)));
      var frac = prog - fullIdx;
      var pts = [];
      for (var i = 0; i <= fullIdx; i++) {
        pts.push(nodes[i][0].toFixed(1) + ',' + nodes[i][1].toFixed(1));
      }
      var tipX = nodes[totalSegs][0], tipY = nodes[totalSegs][1];
      if (fullIdx < totalSegs) {
        tipX = nodes[fullIdx][0] + (nodes[fullIdx + 1][0] - nodes[fullIdx][0]) * frac;
        tipY = nodes[fullIdx][1] + (nodes[fullIdx + 1][1] - nodes[fullIdx][1]) * frac;
        pts.push(tipX.toFixed(1) + ',' + tipY.toFixed(1));
      }
      var ps = pts.join(' ');
      glowLine.setAttribute('points', ps);
      outerLine.setAttribute('points', ps);
      innerLine.setAttribute('points', ps);
      if (Math.random() < 0.72) sparkBurst(tipX, tipY, ['#ef4444', '#f97316', '#fef08a'], 5, 55);

      if (p < 1) {
        requestAnimationFrame(animOmega);
      } else {
        // Massive Apokolips Omega Explosion!
        triggerScreenQuake();
        screenTint('radial-gradient(circle, rgba(239,68,68,.75), rgba(127,29,29,.35) 55%, transparent 88%)');
        spawnGroundCrater(tipX, '#ef4444');
        shockwave(tipX, tipY, '#ef4444', 310);
        setTimeout(function () { shockwave(tipX, tipY, '#facc15', 210); }, 75);
        sparkBurst(tipX, tipY - 10, ['#ef4444', '#f97316', '#fef08a', '#ffffff'], 44, 210);
        comicPop('Ω!!', tipX, Math.max(70, tipY - 82), '#ef4444', '#0f172a');
        sound('smash');
        setTimeout(function () { sound('thunder'); }, 70);
        if (ball.mode === 'rest') {
          ball.mode = 'fly';
          ball.vy = rnd(720, 1060);
          ball.vx = (ball.x >= tipX ? 1 : -1) * rnd(280, 540);
          ball.omega = (ball.x >= tipX ? 1 : -1) * 760;
        }
        setTimeout(function () {
          if (!beamRemoved) { beamRemoved = true; if (omegaSvg.parentNode) omegaSvg.remove(); }
        }, 360);
        d.darkBusy = false; d.suitBusy = false; d.hold = false;
        d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 600);
      }
    }
    requestAnimationFrame(animOmega);
    played(1); start();
  }

  // --- MARVEL HERO: FALCON — EXO-7 JET SWOOP + REDWING DRONE STRIKE + SUPERSONIC DIVE! ---
  function buildRedwingSvg() {
    return sv('svg', { 'class': 'heroRedwing', width: '42', height: '24', viewBox: '0 0 42 24' }, [
      sv('polygon', { points: '2,12 18,3 40,12 18,21', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '12,12 22,7 36,12 22,17', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
      sv('circle', { cx: '28', cy: '12', r: '2.4', fill: '#38bdf8' }),
      sv('circle', { cx: '6', cy: '12', r: '2.5', fill: '#fef08a' })
    ]);
  }

  function falconPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.falconBusy) return;
    d.hero = 'falcon'; d.paint();
    d.falconBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.vx = 0; d.vy = 0; d.thrown = false;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var startX = d.x, startY = d.y;
    var cruiseY = Math.max(150, Math.min(H() * 0.56, 220));
    var targetX = Math.max(85, Math.min(W() - 85, d.centerX() + dir * Math.min(440, W() * 0.46)));
    var targetY = H() - 28;

    d.say(isIntro ? 'On your left!! 🦅💨' : 'REDWING, LOCK ON!! 🦅🎯', 2600);
    comicPop(isIntro ? 'ON YOUR LEFT!!' : 'REDWING!!', d.centerX(), Math.max(72, d.screenCenterY() - 62), '#fca5a5', '#991b1b');
    shockwave(d.centerX(), d.screenCenterY(), '#ef4444', 145);
    sound('powerup');

    // Red aerial targeting reticle on ground target
    var ret = sv('svg', { 'class': 'heroFalconReticle', width: '96', height: '96', viewBox: '0 0 96 96' }, [
      sv('circle', { cx: '48', cy: '48', r: '38', fill: 'rgba(239,68,68,0.14)', stroke: '#ef4444', 'stroke-width': '3', 'stroke-dasharray': '10 6' }),
      sv('polygon', { points: '48,14 82,48 48,82 14,48', fill: 'none', stroke: '#facc15', 'stroke-width': '2' }),
      sv('circle', { cx: '48', cy: '48', r: '5.5', fill: '#ef4444' })
    ]);
    ret.style.left = targetX + 'px'; ret.style.top = (targetY - 22) + 'px';
    fx.appendChild(ret);
    setTimeout(function () { ret.remove(); }, 1350);

    // Launch sleek Redwing Recon Drone ahead of Falcon!
    var rw = buildRedwingSvg();
    fx.appendChild(rw);
    var rwFired = false, diveBoom = false;
    var t0 = performance.now();
    var T_LAUNCH = 340;
    var T_REDWING = 820;
    var T_DIVE = 1280;

    function cleanupFalcon() {
      if (rw.parentNode) rw.remove();
      if (d) {
        d.falconBusy = false; d.suitBusy = false; d.hold = false; d.tilt = 0;
        d.until = performance.now() + 950;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animFalcon(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'falcon') { cleanupFalcon(); return; }
      var elap = Math.max(0, now - t0);

      if (elap < T_LAUNCH) {
        // Phase 1: Jetpack boost into high aerial altitude + Redwing deploys!
        var p1 = elap / T_LAUNCH;
        var e1 = 1 - Math.pow(1 - p1, 3);
        d.y = startY + (cruiseY - startY) * e1;
        d.tilt = -16 * dir * (1 - p1 * 0.5);
        d.draw();
        var rwx = d.centerX() + dir * (28 + p1 * 120);
        var rwy = d.screenCenterY() - 18 - Math.sin(p1 * Math.PI) * 32;
        rw.style.transform = 'translate(' + (rwx - 21).toFixed(1) + 'px,' + (rwy - 12).toFixed(1) + 'px)' + (dir < 0 ? ' scaleX(-1)' : '');
        if (Math.random() < 0.7) spawnTrail(d.centerX() - dir * 16, d.screenCenterY() + 14, Math.random() < 0.6 ? '#ef4444' : '#e2e8f0');
        requestAnimationFrame(animFalcon);
      } else if (elap < T_REDWING) {
        // Phase 2: Redwing zips over target and fires twin laser bursts while Falcon banks for the dive!
        var p2 = (elap - T_LAUNCH) / (T_REDWING - T_LAUNCH);
        var rwx2 = d.centerX() + dir * 148 + (targetX - (d.centerX() + dir * 148)) * p2;
        var rwy2 = Math.max(55, (H() - cruiseY - 50) + Math.sin(p2 * Math.PI) * -35);
        rw.style.transform = 'translate(' + (rwx2 - 21).toFixed(1) + 'px,' + (rwy2 - 12).toFixed(1) + 'px)' + (dir < 0 ? ' scaleX(-1)' : '');
        if (Math.random() < 0.65) spawnTrail(rwx2, rwy2, '#ef4444');

        if (!rwFired && p2 > 0.55) {
          rwFired = true;
          sound('laser');
          // Twin rapid Redwing pulse lasers striking down to the reticle!
          [-16, 16].forEach(function (ox, idx) {
            setTimeout(function () {
              var lSvg = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, [
                sv('line', { x1: String(rwx2), y1: String(rwy2), x2: String(targetX + ox), y2: String(targetY - 12), stroke: '#ef4444', 'stroke-width': '7', 'stroke-linecap': 'round' }),
                sv('line', { x1: String(rwx2), y1: String(rwy2), x2: String(targetX + ox), y2: String(targetY - 12), stroke: '#fef08a', 'stroke-width': '2.6', 'stroke-linecap': 'round' })
              ]);
              fx.appendChild(lSvg);
              setTimeout(function () { lSvg.remove(); }, 340);
              shockwave(targetX + ox, targetY - 12, '#ef4444', 110);
              sparkBurst(targetX + ox, targetY - 12, ['#ef4444', '#facc15', '#ffffff'], 14, 75);
              sound('clang');
            }, idx * 95);
          });
        }
        d.y = cruiseY + Math.sin(p2 * Math.PI * 2) * 14;
        d.draw();
        requestAnimationFrame(animFalcon);
      } else if (elap < T_DIVE) {
        // Phase 3: Supersonic EXO-7 Wing-Dive straight across the target & pull up!
        if (rw.parentNode) rw.remove();
        var p3 = (elap - T_REDWING) / (T_DIVE - T_REDWING);
        var nx = Math.max(20, Math.min(W() - d.W - 20, startX + (targetX - d.W / 2 - startX) * p3));
        var ny = Math.max(12, cruiseY * (1 - Math.sin(p3 * Math.PI) * 0.92));
        d.face = nx >= d.x ? 1 : -1;
        d.tilt = (p3 < 0.5 ? 24 : -22) * d.face;
        d.x = nx; d.y = ny; d.draw();
        if (Math.random() < 0.85) spawnTrail(d.centerX() - d.face * 16, d.screenCenterY(), pick(['#ef4444', '#ffffff', '#f97316']));

        if (!diveBoom && p3 > 0.5) {
          diveBoom = true;
          triggerScreenQuake();
          screenTint('radial-gradient(circle, rgba(239,68,68,.36), rgba(248,250,252,.22) 55%, transparent 86%)');
          shockwave(d.centerX(), H() - 22, '#ef4444', 240);
          shockwave(d.centerX(), H() - 22, '#f8fafc', 160);
          sparkBurst(d.centerX(), H() - 22, ['#ef4444', '#f97316', '#facc15', '#ffffff'], 28, 150);
          comicPop('SONIC DIVE!!', d.centerX(), Math.max(70, H() - 120), '#fef08a', '#b91c1c');
          sound('smash');
          d.once('spin');
          if (ball.mode === 'rest') {
            ball.mode = 'fly';
            ball.vy = rnd(720, 1080);
            ball.vx = dir * rnd(380, 680);
            ball.omega = dir * 920;
          }
        }
        requestAnimationFrame(animFalcon);
      } else {
        cleanupFalcon();
        d.flyTo(rnd(80, Math.max(120, W() - d.W - 80)), rnd(H() * 0.28, H() * 0.68), 340, function () {
          d.until = performance.now() + 950;
        });
      }
    }
    requestAnimationFrame(animFalcon);
    played(1); start();
  }

  // --- MARVEL VILLAIN: SURTUR — ETERNAL FLAME SURGE + GIANT TWILIGHT SWORD RAGNAROK CLEAVE! ---
  function buildTwilightSwordSvg() {
    return sv('svg', { 'class': 'heroTwilightSword', width: '130', height: '240', viewBox: '0 0 130 240' }, [
      // Pommel & volcanic hilt
      sv('circle', { cx: '65', cy: '226', r: '9', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.5' }),
      sv('rect', { x: '59', y: '182', width: '12', height: '42', rx: '4', fill: '#451a03', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
      // Swept demon-horn crossguard
      sv('path', { d: 'M24 176 Q46 192 65 184 Q84 192 106 176 Q88 172 65 174 Q42 172 24 176 Z', fill: '#292524', stroke: '#f97316', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
      // Towering flaming obsidian-and-magma greatsword blade!
      sv('polygon', { points: '50,174 44,44 65,6 86,44 80,174', fill: '#ea580c', stroke: '#fef08a', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '57,172 54,48 65,18 76,48 73,172', fill: '#fde047' }),
      sv('line', { x1: '65', y1: '24', x2: '65', y2: '166', stroke: '#ffffff', 'stroke-width': '4', 'stroke-linecap': 'round' })
    ]);
  }

  function surturPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.surturBusy) return;
    d.hero = 'surtur'; d.paint();
    d.surturBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.set('bow'); d.flag('gamma-charge', true); d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    // Eternal Flame size surge!
    d.targetScale = 2.18;
    d.say(isIntro ? 'I AM ASGARD’S DOOM!! 🔥👑' : 'RAGNAROK!! 🗡️🌋', 2800);
    comicPop(isIntro ? 'ETERNAL FLAME!!' : 'RAGNAROK!!', cx, Math.max(76, cy - d.H * 0.85), '#fef08a', '#991b1b');
    shockwave(cx, cy, '#f97316', 180);
    sound('powerup');

    var sword = buildTwilightSwordSvg();
    fx.appendChild(sword);

    var pivotX = Math.max(100, Math.min(W() - 100, cx + dir * 75));
    var pivotY = H() - 32;
    var t0 = performance.now(), cleaved = false;

    function cleanupSurtur() {
      if (sword.parentNode) sword.remove();
      if (d) {
        d.surturBusy = false; d.suitBusy = false; d.hold = false;
        d.flag('gamma-charge', false); d.flag('smashing', false);
        d.targetScale = 1.92;
        d.until = performance.now() + 1000;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
      }
    }

    function animSurtur(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'surtur') { cleanupSurtur(); return; }
      var elap = Math.max(0, now - t0);
      if (elap < 480) {
        // Phase 1: Raise the blazing Twilight Sword high overhead!
        var p1 = elap / 480;
        var sc = 0.25 + 0.85 * Math.min(1, p1 * 1.3);
        var ang = dir * (-62 * p1);
        sword.style.transformOrigin = '65px 220px';
        sword.style.transform = 'translate(' + (pivotX - 65).toFixed(1) + 'px,' + (pivotY - 220).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
        sword.style.opacity = String(Math.min(1, p1 * 2.2));
        if (Math.random() < 0.65) sparkBurst(pivotX + Math.sin(ang * Math.PI / 180) * 140, pivotY - Math.cos(ang * Math.PI / 180) * 140, ['#fef08a', '#f97316', '#ef4444'], 4, 55);
        requestAnimationFrame(animSurtur);
      } else if (elap < 680) {
        // Phase 2: Cataclysmic downward RAGNAROK CLEAVE!
        d.flag('gamma-charge', false);
        var p2 = (elap - 480) / 200;
        var easeIn = p2 * p2 * p2;
        var ang2 = dir * (-62 + 150 * easeIn);
        sword.style.transformOrigin = '65px 220px';
        sword.style.transform = 'translate(' + (pivotX - 65).toFixed(1) + 'px,' + (pivotY - 220).toFixed(1) + 'px) rotate(' + ang2.toFixed(1) + 'deg) scale(1.12)';
        requestAnimationFrame(animSurtur);
      } else {
        // Phase 3: Ragnarok Fire Pillars + Volcanic Crater + Lava Avalanche!
        if (!cleaved) {
          cleaved = true;
          d.flag('smashing', true);
          var hx = Math.max(85, Math.min(W() - 85, pivotX + dir * 135));
          var hy = H() - 14;
          triggerScreenQuake();
          setTimeout(triggerScreenQuake, 240);
          screenTint('radial-gradient(circle at 50% 85%, rgba(254, 240, 138, .85), rgba(249, 115, 22, .45) 50%, rgba(153, 27, 27, .35) 85%)');
          spawnGroundCrater(hx, '#f97316');

          // Triple Volcanic Fire Pillars erupting across the ground!
          [-110, 0, 110].forEach(function (ox, idx) {
            setTimeout(function () {
              var pil = el('div', { cls: 'heroFirePillar' });
              pil.style.left = Math.max(50, Math.min(W() - 50, hx + ox)) + 'px';
              fx.appendChild(pil);
              setTimeout(function () { pil.remove(); }, 660);
            }, idx * 70);
          });

          shockwave(hx, hy, '#f97316', 340);
          setTimeout(function () { shockwave(hx, hy, '#fef08a', 240); }, 65);
          setTimeout(function () { shockwave(hx, hy, '#ef4444', 170); }, 130);
          sparkBurst(hx, hy - 16, ['#fef08a', '#f97316', '#ef4444', '#ffffff'], 48, 225);
          comicPop('RAGNAROK!!', hx, Math.max(76, hy - 125), '#fef08a', '#7f1d1d');
          sound('smash');
          setTimeout(function () { sound('thunder'); }, 75);

          // Erupting molten lava boulders!
          var lavaCols = ['#292524', '#450a0a', '#ea580c', '#f97316', '#facc15', '#dc2626'];
          for (var i = 0; i < 34; i++) {
            var rk = el('div', { cls: 'heroDebris' });
            var sz = rnd(9, 22);
            rk.style.width = sz.toFixed(0) + 'px'; rk.style.height = (sz * rnd(0.75, 1.15)).toFixed(0) + 'px';
            rk.style.left = (hx + rnd(-34, 34)).toFixed(0) + 'px'; rk.style.top = (hy - 10) + 'px';
            rk.style.background = pick(lavaCols);
            rk.style.setProperty('--dx', rnd(-290, 290).toFixed(0) + 'px');
            rk.style.setProperty('--dy', rnd(-320, -60).toFixed(0) + 'px');
            rk.style.setProperty('--rot', rnd(-540, 540).toFixed(0) + 'deg');
            fx.appendChild(rk);
            setTimeout(function (node) { return function () { node.remove(); }; }(rk), 1080);
          }

          if (ball.mode === 'rest') {
            ball.mode = 'fly';
            ball.vy = rnd(820, 1240);
            ball.vx = (ball.x >= hx ? 1 : -1) * rnd(320, 600);
            ball.omega = (ball.x >= hx ? 1 : -1) * 960;
          }
        }
        var p3 = (elap - 680) / 520;
        if (p3 < 1) {
          sword.style.opacity = (1 - p3).toFixed(2);
          requestAnimationFrame(animSurtur);
        } else {
          cleanupSurtur();
        }
      }
    }
    requestAnimationFrame(animSurtur);
    played(1); start();
  }

  // --- DC VILLAIN: DOOMSDAY — EXTINCTION METEOR SLAM + ERUPTING IVORY BONE SPIKES! ---
  function doomsdayPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.suitBusy) return;
    d.hero = 'doomsday'; d.paint();
    d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.set('bow'); d.flag('gamma-charge', true); d.flag('power-glow', true);
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'DOOMSDAY HAS ARRIVED!! 🦴🌋' : 'EXTINCTION SLAM!! 🦴💥', 2600);
    comicPop('DOOMSDAY!!', cx, cy - 72, '#fca5a5', '#450a0a');
    shockwave(cx, cy, '#ef4444', 165);
    sound('smash');

    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'doomsday') {
        if (d) { d.flag('gamma-charge', false); d.flag('power-glow', false); d.suitBusy = false; }
        return;
      }
      d.flag('gamma-charge', false);
      var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
      d.face = dir;
      var tLeap = performance.now(), startX = d.x, targetX = Math.max(50, Math.min(W() - d.W - 50, d.x + dir * 135));
      var slammed = false;

      function animDoomsday(now) {
        var elap = now - tLeap;
        if (!d || getCfg(d.cfgIdx).outfit !== 'doomsday') {
          if (d) { d.suitBusy = false; d.hold = false; d.flag('air-dive', false); d.flag('smashing', false); d.flag('power-glow', false); }
          return;
        }
        if (elap < 480) {
          var p = elap / 480;
          d.x = startX + (targetX - startX) * p;
          d.y = Math.sin(p * Math.PI) * 225;
          if (p > 0.5) d.flag('air-dive', true);
          d.draw();
          if (Math.random() < 0.5) spawnTrail(d.centerX(), d.screenCenterY(), pick(['#ef4444', '#fef3c7', '#f97316']));
          requestAnimationFrame(animDoomsday);
        } else if (!slammed) {
          slammed = true;
          d.x = targetX; d.y = 0;
          d.flag('air-dive', false); d.flag('smashing', true);
          setTimeout(function () { if (d) d.flag('smashing', false); }, 450);
          d.draw();

          var hx = d.centerX(), hy = H() - 14;
          triggerScreenQuake();
          setTimeout(triggerScreenQuake, 260);
          screenTint('radial-gradient(circle at 50% 88%, rgba(239,68,68,.65), rgba(249,115,22,.28) 55%, transparent 85%)');
          spawnGroundCrater(hx, '#ef4444');
          shockwave(hx, hy, '#ef4444', 330);
          setTimeout(function () { shockwave(hx, hy, '#f97316', 240); }, 70);
          setTimeout(function () { shockwave(hx, hy, '#fef3c7', 165); }, 140);
          sparkBurst(hx, hy - 12, ['#ef4444', '#f97316', '#fef3c7', '#ffffff'], 44, 210);
          comicPop('EXTINCTION!!', hx, hy - d.H - 58, '#fef08a', '#7f1d1d');
          sound('smash');
          setTimeout(function () { sound('thunder'); }, 80);

          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(700, 960); ball.vx = (ball.x >= hx ? 1 : -1) * rnd(280, 500);
          }

          // Erupt 6 Giant Jagged Ivory Bone-Spike Pillars along the floor left & right!
          [-210, -135, -68, 68, 135, 210].forEach(function (ox, idx) {
            setTimeout(function () {
              var sx = Math.max(24, Math.min(W() - 24, hx + ox));
              var sh = 68 + (2 - Math.abs(idx - 2.5)) * 22;
              var spk = sv('svg', { 'class': 'heroBoneSpike', width: '44', height: String(Math.round(sh)), viewBox: '0 0 44 100' }, [
                sv('polygon', { points: '4,100 22,4 40,100', fill: '#fef3c7', stroke: '#1f1f1f', 'stroke-width': '3.5', 'stroke-linejoin': 'round' }),
                sv('polygon', { points: '14,100 22,22 30,100', fill: '#fde68a' })
              ]);
              spk.style.left = sx + 'px';
              fx.appendChild(spk);
              sparkBurst(sx, H() - 14, ['#fef3c7', '#ef4444', '#64748b'], 10, 60);
              setTimeout(function () { spk.remove(); }, 1650);
            }, Math.abs(ox) * 0.7);
          });

          d.suitBusy = false; d.hold = false; d.until = performance.now() + 1000;
          setTimeout(function () { if (d) d.flag('power-glow', false); }, 650);
        }
      }
      requestAnimationFrame(animDoomsday);
    }, 360);
    played(1); start();
  }

  // --- MARVEL HERO: VENOM — LIVING SYMBIOTE TENDRIL WHIP + FEROCIOUS SLAM! ---
  function venomPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.venomBusy) return;
    d.hero = 'venom'; d.paint();
    d.venomBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'WE ARE VENOM!! 🕷️🖤' : 'SYMBIOTE SURGE!! 🕷️💥', 2600);
    comicPop('WE ARE VENOM!!', cx, Math.max(74, cy - 68), '#ffffff', '#09090b');
    shockwave(cx, cy, '#09090b', 180);
    shockwave(cx, cy, '#ffffff', 120);
    sound('smash');

    // 4 writhing black-and-white symbiote tendrils lashing out across the screen!
    var tendrils = [];
    var angles = [-0.55, -0.18, 0.14, 0.42];
    for (var i = 0; i < 4; i++) {
      var tOut = sv('polyline', { points: '', fill: 'none', stroke: '#09090b', 'stroke-width': '9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      var tIn = sv('polyline', { points: '', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.7' });
      webSvg.appendChild(tOut); webSvg.appendChild(tIn);
      tendrils.push({ out: tOut, inn: tIn, ang: angles[i], phase: i * 1.4 });
    }

    var startX = d.x, targetX = Math.max(36, Math.min(W() - d.W - 36, d.x + dir * 150));
    var t0 = performance.now(), dur = 980, slammed = false;

    function cleanupVenom() {
      tendrils.forEach(function (td) { td.out.remove(); td.inn.remove(); });
      if (d) {
        d.venomBusy = false; d.suitBusy = false; d.hold = false;
        d.flag('smashing', false);
        d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animVenom(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'venom') { cleanupVenom(); return; }
      var p = Math.max(0, Math.min(1, (now - t0) / dur));
      var ext = Math.sin(p * Math.PI);
      d.x = startX + (targetX - startX) * p;
      d.y = Math.sin(p * Math.PI) * 140;
      d.draw();

      var ax = d.centerX(), ay = d.screenCenterY();
      var reach = Math.min(360, W() * 0.4) * ext;
      tendrils.forEach(function (td) {
        var tx = ax + dir * Math.cos(td.ang) * reach;
        var ty = Math.max(24, Math.min(H() - 12, ay + Math.sin(td.ang) * reach));
        var pts = [];
        for (var s = 0; s <= 10; s++) {
          var f = s / 10;
          var wave = Math.sin(f * Math.PI * 2.5 - now * 0.022 + td.phase) * Math.sin(f * Math.PI) * 26 * ext;
          pts.push((ax + (tx - ax) * f).toFixed(1) + ',' + (ay + (ty - ay) * f + wave).toFixed(1));
        }
        var ps = pts.join(' ');
        td.out.setAttribute('points', ps);
        td.inn.setAttribute('points', ps);
        if (ext > 0.7 && Math.random() < 0.35) spawnTrail(tx, ty, '#09090b');
      });

      if (p < 1) {
        requestAnimationFrame(animVenom);
      } else if (!slammed) {
        slammed = true;
        d.y = 0; d.flag('smashing', true); d.draw();
        var hx = d.centerX(), hy = H() - 14;
        triggerScreenQuake();
        spawnGroundCrater(hx, '#e2e8f0');
        shockwave(hx, hy, '#09090b', 280);
        shockwave(hx, hy, '#ffffff', 190);
        sparkBurst(hx, hy - 12, ['#09090b', '#334155', '#ffffff', '#ef4444'], 34, 170);
        sound('smash');
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(700, 1020); ball.vx = dir * rnd(320, 580); ball.omega = dir * 820;
        }
        cleanupVenom();
      }
    }
    requestAnimationFrame(animVenom);
    played(1); start();
  }

  // --- MARVEL VILLAIN: CARNAGE — BERSERKER BLADE STORM + CRIMSON SYMBIOTE SLASHES! ---
  function carnagePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.carnBusy) return;
    d.hero = 'carnage'; d.paint();
    d.carnBusy = true; d.flag('power-glow', true);

    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'LET THERE BE CARNAGE!! 🩸😈' : 'MAXIMUM CARNAGE!! 🩸⚔️', 2600);
    comicPop('CARNAGE!!', cx, Math.max(72, cy - 62), '#ef4444', '#09090b');
    shockwave(cx, cy, '#dc2626', 175);
    sound('snikt');

    // Launch 4 spinning crimson symbiote blades!
    [-220, -70, 60, 175].forEach(function (vy0, idx) {
      setTimeout(function () {
        var bSvg = sv('svg', { 'class': 'heroPropSpin', width: '34', height: '34', viewBox: '0 0 34 34' }, [
          sv('path', { d: 'M17 2 L22 12 L32 17 L22 22 L17 32 L12 22 L2 17 L12 12 Z', fill: '#dc2626', stroke: '#09090b', 'stroke-width': '2' })
        ]);
        bSvg.style.filter = 'drop-shadow(0 0 8px #ef4444)';
        fx.appendChild(bSvg);
        var sx = d.centerX(), sy = d.screenCenterY() - 6, vx = dir * 860, vy = vy0, t0 = performance.now(), lt = t0, rot = 0;
        function stepBlade(now) {
          var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
          sx += vx * dt; sy += vy * dt; rot += 1450 * dt;
          bSvg.style.transform = 'translate(' + (sx - 17).toFixed(1) + 'px,' + (sy - 17).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
          if (Math.random() < 0.5) spawnTrail(sx, sy, Math.random() < 0.7 ? '#dc2626' : '#09090b');
          if (now - t0 < 980 && sx > -40 && sx < W() + 40 && sy > -40 && sy < H() + 40) requestAnimationFrame(stepBlade);
          else { sparkBurst(sx, sy, ['#dc2626', '#09090b', '#fca5a5'], 8, 50); bSvg.remove(); }
        }
        requestAnimationFrame(stepBlade);
      }, idx * 75);
    });

    // High-speed berserker dash with crimson claw X-slashes!
    var dest = Math.max(30, Math.min(W() - d.W - 30, d.x + dir * Math.min(440, W() * 0.48)));
    var trailInt = setInterval(function () {
      if (d) spawnTrail(d.centerX(), d.screenCenterY(), Math.random() < 0.65 ? '#dc2626' : '#09090b');
    }, 30);

    d.goTo(dest, 660, function () {
      clearInterval(trailInt);
      var hx = d.centerX(), hy = d.screenCenterY();
      spawnClawSlash(hx, hy - 10, false);
      setTimeout(function () { spawnClawSlash(hx, hy - 10, true); sound('snikt'); }, 100);
      triggerScreenQuake();
      screenTint('radial-gradient(circle, rgba(220,38,38,.52), rgba(9,9,11,.28) 60%, transparent 88%)');
      shockwave(hx, hy, '#dc2626', 250);
      sparkBurst(hx, hy, ['#dc2626', '#ef4444', '#09090b', '#ffffff'], 34, 165);
      sound('smash');
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(660, 960); ball.vx = dir * rnd(360, 620); ball.omega = dir * 920;
      }
      d.hop(380); d.once('spin');
      d.carnBusy = false;
      setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
    }, 'run zoom');
    played(1); start();
  }

  // =========================================================================
  // BEN 10: ULTIMATE ALIENS (ALL 8 ICONIC ULTIMATRIX FORMS + ULTIMATRIX FLASH)
  // =========================================================================
  function triggerUltimatrixFlash(d, label) {
    if (!d) return;
    var cx = d.centerX(), cy = d.screenCenterY();
    var dial = sv('svg', { 'class': 'heroUltimatrix', width: '132', height: '132', viewBox: '0 0 132 132' }, [
      sv('circle', { cx: '66', cy: '66', r: '56', fill: 'rgba(15, 23, 42, 0.72)', stroke: '#94a3b8', 'stroke-width': '5' }),
      sv('circle', { cx: '66', cy: '66', r: '46', fill: '#0f172a', stroke: '#22c55e', 'stroke-width': '4' }),
      sv('polygon', { points: '38,32 94,32 66,66 94,100 38,100 66,66', fill: '#22c55e', stroke: '#bbf7d0', 'stroke-width': '2.5', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '66,4 74,18 58,18', fill: '#e2e8f0' }),
      sv('polygon', { points: '66,128 74,114 58,114', fill: '#e2e8f0' }),
      sv('polygon', { points: '4,66 18,58 18,74', fill: '#e2e8f0' }),
      sv('polygon', { points: '128,66 114,58 114,74', fill: '#e2e8f0' })
    ]);
    dial.style.left = cx + 'px'; dial.style.top = cy + 'px';
    fx.appendChild(dial);
    setTimeout(function () { dial.remove(); }, 1200);
    screenTint('radial-gradient(circle, rgba(74, 222, 128, .72), rgba(22, 163, 74, .26) 55%, transparent 88%)');
    shockwave(cx, cy, '#22c55e', 210);
    sparkBurst(cx, cy, ['#22c55e', '#4ade80', '#bbf7d0', '#ffffff'], 28, 130);
    comicPop(label || 'ULTIMATE!!', cx, Math.max(74, cy - 72), '#86efac', '#14532d');
  }

  // --- BEN 10 #1: ULTIMATE HUMUNGOUSAUR — BIO-GATLING ROCKET BARRAGE + DINO METEOR STOMP! ---
  function ultHumungousaurPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ulthumungousaur'; d.paint();
    d.benBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. HUMUNGOUSAUR!!');
    d.say(isIntro ? 'ULTIMATE HUMUNGOUSAUR!! 🦖🚀' : 'BIO-GATLING BARRAGE!! 🚀💥', 2600);
    sound('powerup');

    var targetX = Math.max(85, Math.min(W() - 85, d.centerX() + dir * Math.min(440, W() * 0.45)));
    var targetY = H() - 24;

    // Fire 5 Bio-Gatling Missiles from gauntlets!
    for (var i = 0; i < 5; i++) {
      (function (idx) {
        setTimeout(function () {
          if (!d || getCfg(d.cfgIdx).outfit !== 'ulthumungousaur') return;
          var sx = d.centerX() + dir * (d.W * 0.35), sy = d.screenCenterY() + rnd(-12, 12);
          var tx = Math.max(40, Math.min(W() - 40, targetX + rnd(-75, 75)));
          var mis = sv('svg', { 'class': 'heroMissile', width: '32', height: '14', viewBox: '0 0 32 14' }, [
            sv('path', { d: 'M2 7 L12 2 L28 4 L31 7 L28 10 L12 12 Z', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
            sv('polygon', { points: '23,3.5 31,7 23,10.5', fill: '#22c55e' }),
            sv('circle', { cx: '4', cy: '7', r: '3.2', fill: '#facc15' })
          ]);
          fx.appendChild(mis);
          sound('snikt');
          var t0 = performance.now(), dur = 340;
          function stepR(now) {
            var p = Math.max(0, Math.min(1, (now - t0) / dur));
            var rx = sx + (tx - sx) * p;
            var ry = sy + (targetY - sy) * p - Math.sin(p * Math.PI) * (50 + idx * 14);
            mis.style.transform = 'translate(' + (rx - 16).toFixed(1) + 'px,' + (ry - 7).toFixed(1) + 'px) rotate(' + (dir > 0 ? 10 : 170) + 'deg)';
            if (Math.random() < 0.75) spawnTrail(rx, ry, Math.random() < 0.6 ? '#f97316' : '#84cc16');
            if (p < 1) requestAnimationFrame(stepR);
            else {
              mis.remove();
              shockwave(tx, targetY, '#f97316', 120);
              sparkBurst(tx, targetY, ['#f97316', '#facc15', '#84cc16', '#ffffff'], 16, 85);
              sound('smash');
            }
          }
          requestAnimationFrame(stepR);
        }, idx * 95);
      })(i);
    }

    // Follow-up giant Dino Stomp!
    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ulthumungousaur') { if (d) { d.benBusy = false; d.flag('power-glow', false); } return; }
      d.flag('smashing', true);
      setTimeout(function () { if (d) d.flag('smashing', false); }, 400);
      var hx = d.centerX(), hy = H() - 14;
      triggerScreenQuake();
      spawnGroundCrater(hx, '#84cc16');
      shockwave(hx, hy, '#84cc16', 290);
      sparkBurst(hx, hy - 10, ['#84cc16', '#22c55e', '#facc15', '#ffffff'], 34, 175);
      sound('smash');
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(780, 1140); ball.vx = dir * rnd(320, 580); ball.omega = dir * 900;
      }
      d.benBusy = false;
      setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
    }, 640);
    played(1); start();
  }

  // --- BEN 10 #2: ULTIMATE SWAMPFIRE — BLUE NAPALM FIRESTORM + COBALT FIRE PILLARS! ---
  function ultSwampfirePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultswampfire'; d.paint();
    d.benBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. SWAMPFIRE!!');
    d.say(isIntro ? 'ULTIMATE SWAMPFIRE!! 💙🔥' : 'BLUE NAPALM INFERNO!! 🔥💙', 2600);
    sound('powerup');

    // Launch 3 glowing blue napalm bombs that erupt into towering cobalt fire pillars!
    [130, 250, 370].forEach(function (dist, idx) {
      setTimeout(function () {
        if (!d || getCfg(d.cfgIdx).outfit !== 'ultswampfire') return;
        var sx = d.centerX() + dir * 20, sy = d.screenCenterY() - 8;
        var tx = Math.max(44, Math.min(W() - 44, sx + dir * dist));
        var orb = el('div', { cls: 'heroPropSpin', text: '🔵' });
        orb.style.fontSize = '22px';
        orb.style.filter = 'drop-shadow(0 0 12px #38bdf8)';
        fx.appendChild(orb);
        sound('laser');
        var t0 = performance.now(), dur = 360;
        function flyOrb(now) {
          var p = Math.max(0, Math.min(1, (now - t0) / dur));
          var ox = sx + (tx - sx) * p;
          var oy = sy + (H() - 18 - sy) * p - Math.sin(p * Math.PI) * 115;
          orb.style.transform = 'translate(' + (ox - 11).toFixed(1) + 'px,' + (oy - 11).toFixed(1) + 'px)';
          if (Math.random() < 0.7) spawnTrail(ox, oy, '#38bdf8');
          if (p < 1) requestAnimationFrame(flyOrb);
          else {
            orb.remove();
            var pil = el('div', { cls: 'heroBlueFirePillar' });
            pil.style.left = tx + 'px';
            fx.appendChild(pil);
            setTimeout(function () { pil.remove(); }, 660);
            shockwave(tx, H() - 14, '#38bdf8', 210);
            sparkBurst(tx, H() - 18, ['#38bdf8', '#2563eb', '#e0f2fe', '#ffffff'], 24, 140);
            sound('smash');
            if (idx === 1) {
              triggerScreenQuake();
              screenTint('radial-gradient(circle at 50% 85%, rgba(56,189,248,.62), rgba(37,99,235,.26) 55%, transparent 88%)');
              spawnGroundCrater(tx, '#38bdf8');
              if (ball.mode === 'rest') {
                ball.mode = 'fly'; ball.vy = rnd(760, 1120); ball.vx = dir * rnd(300, 560); ball.omega = dir * 840;
              }
            }
          }
        }
        requestAnimationFrame(flyOrb);
      }, idx * 120);
    });

    setTimeout(function () {
      if (d) { d.benBusy = false; d.flag('power-glow', false); }
    }, 950);
    played(1); start();
  }

  // --- BEN 10 #3: ULTIMATE ECHO ECHO — 6 FLOATING SONIC DISKS -> SONIC DOOM!! ---
  function ultEchoEchoPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultechoecho'; d.paint();
    d.benBusy = true; d.suitBusy = true; d.flying = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. ECHO ECHO!!');
    d.say(isIntro ? 'ULTIMATE ECHO ECHO!! 🔊💿' : 'SONIC DOOM!! 💿💥', 2800);
    sound('powerup');

    var centerX = Math.max(130, Math.min(W() - 130, d.centerX() + dir * Math.min(260, W() * 0.3)));
    var centerY = Math.max(120, Math.min(H() - 110, H() * 0.48));
    var disks = [];
    for (var i = 0; i < 6; i++) {
      var dk = sv('svg', { 'class': 'heroSonicDisk', width: '32', height: '32', viewBox: '0 0 32 32' }, [
        sv('circle', { cx: '16', cy: '16', r: '13', fill: '#1d4ed8', stroke: '#cbd5e1', 'stroke-width': '3' }),
        sv('circle', { cx: '16', cy: '16', r: '6', fill: '#38bdf8', stroke: '#0f172a', 'stroke-width': '1.6' }),
        sv('circle', { cx: '16', cy: '16', r: '2.4', fill: '#ffffff' })
      ]);
      fx.appendChild(dk);
      disks.push({ el: dk, ang: (i / 6) * Math.PI * 2 });
    }

    var sx = d.centerX(), sy = d.screenCenterY(), startY = d.y, hoverY = Math.max(d.y, Math.min(H() * 0.45, 165));
    var t0 = performance.now(), doomFired = false;

    function cleanupEcho() {
      disks.forEach(function (dk) { if (dk.el.parentNode) dk.el.remove(); });
      if (d) {
        d.benBusy = false; d.suitBusy = false; d.hold = false;
        d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animEcho(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ultechoecho') { cleanupEcho(); return; }
      var elap = Math.max(0, now - t0);
      if (elap < 460) {
        var p1 = elap / 460;
        var e1 = 1 - Math.pow(1 - p1, 3);
        d.y = startY + (hoverY - startY) * e1;
        d.draw();
        disks.forEach(function (dk) {
          var tx = centerX + Math.cos(dk.ang) * 92;
          var ty = centerY + Math.sin(dk.ang) * 76;
          var px = sx + (tx - sx) * e1, py = sy + (ty - sy) * e1;
          dk.el.style.transform = 'translate(' + (px - 16).toFixed(1) + 'px,' + (py - 16).toFixed(1) + 'px) rotate(' + (elap * 1.1).toFixed(0) + 'deg)';
        });
        requestAnimationFrame(animEcho);
      } else if (elap < 1260) {
        var p2 = (elap - 460) / 800;
        if (!doomFired) {
          doomFired = true;
          comicPop('SONIC DOOM!!', centerX, Math.max(70, centerY - 90), '#7dd3fc', '#1e3a8a');
          triggerScreenQuake();
          screenTint('radial-gradient(circle, rgba(56,189,248,.58), rgba(29,78,216,.24) 60%, transparent 88%)');
          sound('laser');
          setTimeout(function () { sound('thunder'); }, 150);
          setTimeout(function () { sound('smash'); triggerScreenQuake(); }, 340);
          [0, 140, 280, 420].forEach(function (dl, idx) {
            setTimeout(function () {
              var ring = el('div', { cls: 'heroSonicRing' });
              ring.style.left = centerX + 'px'; ring.style.top = centerY + 'px';
              ring.style.width = (120 + idx * 55) + 'px'; ring.style.height = (120 + idx * 55) + 'px';
              fx.appendChild(ring);
              setTimeout(function () { ring.remove(); }, 620);
              sparkBurst(centerX, centerY, ['#38bdf8', '#e0f2fe', '#22c55e', '#ffffff'], 12, 115);
            }, dl);
          });
          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(760, 1100); ball.vx = dir * rnd(320, 560); ball.omega = dir * 950;
          }
        }
        disks.forEach(function (dk) {
          var a = dk.ang + p2 * Math.PI * 2.5;
          var px = centerX + Math.cos(a) * (92 - p2 * 18);
          var py = centerY + Math.sin(a) * (76 - p2 * 14);
          dk.el.style.transform = 'translate(' + (px - 16).toFixed(1) + 'px,' + (py - 16).toFixed(1) + 'px) rotate(' + (elap * 1.8).toFixed(0) + 'deg)';
          if (Math.random() < 0.35) spawnTrail(px, py, '#38bdf8');
        });
        requestAnimationFrame(animEcho);
      } else {
        cleanupEcho();
      }
    }
    requestAnimationFrame(animEcho);
    played(1); start();
  }

  // --- BEN 10 #4: ULTIMATE BIG CHILL — FREEZE-FLAME BLIZZARD BREATH! ---
  function ultBigChillPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultbigchill'; d.paint();
    d.benBusy = true; d.suitBusy = true; d.flying = true; d.follow = false; d.goal = null; d.goalY = null; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. BIG CHILL!!');
    d.say(isIntro ? 'Fire so cold... IT BURNS!! ❄️🔥' : 'FREEZE FLAME!! 🦋❄️🔥', 2700);
    sound('portal');

    var startY = d.y, hoverY = Math.max(d.y, Math.min(H() * 0.52, 195));
    var t0 = performance.now(), breathFired = false;

    function animBigChill(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ultbigchill') {
        if (d) { d.benBusy = false; d.suitBusy = false; d.hold = false; d.tilt = 0; d.flag('power-glow', false); }
        return;
      }
      var elap = Math.max(0, now - t0);
      if (elap < 360) {
        var p1 = elap / 360;
        d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - p1, 3));
        d.tilt = -12 * dir * (1 - p1);
        d.draw();
        if (Math.random() < 0.6) spawnTrail(d.centerX(), d.screenCenterY(), Math.random() < 0.5 ? '#fb923c' : '#38bdf8');
        requestAnimationFrame(animBigChill);
      } else if (!breathFired) {
        breathFired = true;
        var ox = d.centerX() + dir * (d.W * 0.34), oy = d.screenCenterY();
        var gx = Math.max(40, Math.min(W() - 40, ox + dir * Math.min(340, W() * 0.38)));
        var gy = H() - 14;
        var bOuter = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: gx.toFixed(1), y2: gy.toFixed(1), stroke: '#f97316', 'stroke-width': '24', 'stroke-linecap': 'round', opacity: '0.82' });
        var bIce = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: gx.toFixed(1), y2: gy.toFixed(1), stroke: '#38bdf8', 'stroke-width': '12', 'stroke-linecap': 'round', opacity: '0.92' });
        var bCore = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: gx.toFixed(1), y2: gy.toFixed(1), stroke: '#ffffff', 'stroke-width': '4', 'stroke-linecap': 'round' });
        webSvg.appendChild(bOuter); webSvg.appendChild(bIce); webSvg.appendChild(bCore);

        screenTint('radial-gradient(circle, rgba(56,189,248,.48), rgba(249,115,22,.32) 55%, transparent 88%)');
        triggerScreenQuake();
        sound('laser');
        comicPop('ICE FIRE!!', gx, Math.max(72, gy - 88), '#bae6fd', '#c2410c');
        spawnGroundCrater(gx, '#38bdf8');
        shockwave(gx, gy, '#38bdf8', 240);
        shockwave(gx, gy, '#f97316', 175);
        sparkBurst(gx, gy - 12, ['#38bdf8', '#e0f2fe', '#f97316', '#fef08a', '#ffffff'], 40, 185);
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(700, 1020); ball.vx = dir * rnd(300, 560); ball.omega = dir * 820;
        }
        setTimeout(function () {
          bOuter.remove(); bIce.remove(); bCore.remove();
          if (d) {
            d.tilt = 0; d.benBusy = false; d.suitBusy = false; d.hold = false;
            d.until = performance.now() + 900;
            setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
          }
        }, 560);
      }
    }
    requestAnimationFrame(animBigChill);
    played(1); start();
  }

  // --- BEN 10 #5: ULTIMATE SPIDERMONKEY — QUAD-WEB BARRAGE + GORILLA GROUND POUND! ---
  function ultSpidermonkeyPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultspidermonkey'; d.paint();
    d.benBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. SPIDERMONKEY!!');
    d.say(isIntro ? 'ULTIMATE SPIDERMONKEY!! 🦍🕸️' : 'QUAD-WEB SLAM!! 🕸️💥', 2600);
    sound('squeak');

    // Shoot 4 sticky white silk web strands to screen edges!
    var webs = [];
    var anchors = [[W() * 0.15, 0], [W() * 0.85, 0], [dir > 0 ? W() : 0, H() * 0.35], [dir > 0 ? W() : 0, H() * 0.68]];
    anchors.forEach(function (an) {
      var ln = sv('line', { x1: d.centerX().toFixed(1), y1: d.screenCenterY().toFixed(1), x2: an[0].toFixed(1), y2: an[1].toFixed(1), stroke: '#f8fafc', 'stroke-width': '3.4', 'stroke-linecap': 'round', opacity: '0.88' });
      webSvg.appendChild(ln);
      webs.push(ln);
    });

    var startX = d.x, targetX = Math.max(40, Math.min(W() - d.W - 40, d.x + dir * 150));
    var t0 = performance.now(), dur = 520;
    function animSM(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ultspidermonkey') {
        webs.forEach(function (w) { w.remove(); });
        if (d) { d.benBusy = false; d.suitBusy = false; d.hold = false; d.flag('smashing', false); d.flag('power-glow', false); }
        return;
      }
      var p = Math.max(0, Math.min(1, (now - t0) / dur));
      d.x = startX + (targetX - startX) * p;
      d.y = Math.sin(p * Math.PI) * 185;
      d.draw();
      webs.forEach(function (ln) {
        ln.setAttribute('x1', d.centerX().toFixed(1));
        ln.setAttribute('y1', d.screenCenterY().toFixed(1));
      });
      if (p < 1) {
        requestAnimationFrame(animSM);
      } else {
        webs.forEach(function (ln) { ln.remove(); });
        d.y = 0; d.flag('smashing', true); d.draw();
        var hx = d.centerX(), hy = H() - 14;
        triggerScreenQuake();
        spawnGroundCrater(hx, '#a855f7');
        shockwave(hx, hy, '#6366f1', 280);
        shockwave(hx, hy, '#22c55e', 180);
        sparkBurst(hx, hy - 12, ['#6366f1', '#a855f7', '#22c55e', '#ffffff'], 34, 175);
        sound('smash');
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(740, 1080); ball.vx = dir * rnd(320, 580); ball.omega = dir * 880;
        }
        setTimeout(function () { if (d) d.flag('smashing', false); }, 380);
        d.benBusy = false; d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }
    requestAnimationFrame(animSM);
    played(1); start();
  }

  // --- BEN 10 #6: ULTIMATE CANNONBOLT — SPIKED STEEL PINBALL RICOCHET ROLL! ---
  function ultCannonboltPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultcannonbolt'; d.paint();
    d.benBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. CANNONBOLT!!');
    d.say(isIntro ? 'ULTIMATE CANNONBOLT!! ⚙️⚡' : 'SPIKED PINBALL!! ⚙️💥', 2600);
    sound('powerup');

    // Morph pet into spinning spiked steel wrecking sphere!
    var sphere = sv('svg', { 'class': 'heroCannonSphere', width: '76', height: '76', viewBox: '0 0 76 76' }, [
      sv('circle', { cx: '38', cy: '38', r: '26', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '3' }),
      sv('circle', { cx: '38', cy: '38', r: '18', fill: '#475569', stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '8 6' }),
      sv('polygon', { points: '38,2 44,14 32,14', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
      sv('polygon', { points: '38,74 44,62 32,62', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
      sv('polygon', { points: '2,38 14,32 14,44', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
      sv('polygon', { points: '74,38 62,32 62,44', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
      sv('polygon', { points: '12,12 24,18 18,24', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
      sv('polygon', { points: '64,64 52,58 58,52', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
      sv('polygon', { points: '64,12 58,24 52,18', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
      sv('polygon', { points: '12,64 18,52 24,58', fill: '#e2e8f0', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
      sv('circle', { cx: '38', cy: '38', r: '7', fill: '#22c55e', stroke: '#0f172a', 'stroke-width': '2' })
    ]);
    fx.appendChild(sphere);
    d.el.style.opacity = '0';

    var sx = d.centerX(), sy = d.screenCenterY();
    var vx = dir * 920, vy = -540, rot = 0, bounces = 0, t0 = performance.now(), lt = t0;

    function finishCannon() {
      if (sphere.parentNode) sphere.remove();
      if (d) {
        d.x = Math.max(20, Math.min(W() - d.W - 20, sx - d.W / 2));
        d.y = 0; d.el.style.opacity = '1'; d.draw();
        d.hop(320); d.once('spin');
        shockwave(d.centerX(), H() - 18, '#38bdf8', 180);
        sparkBurst(d.centerX(), H() - 18, ['#cbd5e1', '#38bdf8', '#22c55e', '#ffffff'], 24, 120);
        sound('clang');
        d.benBusy = false; d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function stepCannon(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ultcannonbolt') { finishCannon(); return; }
      var dt = Math.min(0.04, (now - lt) / 1000); lt = now;
      vy += 1550 * dt;
      sx += vx * dt; sy += vy * dt; rot += 1350 * dt * (vx >= 0 ? 1 : -1);
      var hit = false;
      if (sx < 38) { sx = 38; vx = Math.abs(vx) * 0.94; hit = true; }
      else if (sx > W() - 38) { sx = W() - 38; vx = -Math.abs(vx) * 0.94; hit = true; }
      if (sy < 38) { sy = 38; vy = Math.abs(vy) * 0.9; hit = true; }
      else if (sy > H() - 38) { sy = H() - 38; vy = -Math.max(460, Math.abs(vy) * 0.84); hit = true; }
      if (hit) {
        bounces++;
        triggerScreenQuake();
        sound('clang');
        shockwave(sx, sy, '#38bdf8', 120);
        sparkBurst(sx, sy, ['#cbd5e1', '#38bdf8', '#22c55e', '#ffffff'], 14, 80);
      }
      if (ball.mode === 'rest' && Math.hypot(sx - ball.x, sy - (floorY() - 10)) < 58) {
        ball.mode = 'fly'; ball.vx = vx * 0.95; ball.vy = rnd(780, 1180); ball.omega = vx * 1.6;
        sound('clang');
      }
      sphere.style.transform = 'translate(' + (sx - 38).toFixed(1) + 'px,' + (sy - 38).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
      if (Math.random() < 0.6) spawnTrail(sx, sy, Math.random() < 0.6 ? '#38bdf8' : '#cbd5e1');
      if (bounces < 5 && now - t0 < 1550) requestAnimationFrame(stepCannon);
      else finishCannon();
    }
    requestAnimationFrame(stepCannon);
    played(1); start();
  }

  // --- BEN 10 #7: ULTIMATE WAY BIG — COLOSSAL COSMIC RAY MEGA-BEAM! ---
  function ultWayBigPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultwaybig'; d.paint();
    d.benBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. WAY BIG!!');
    d.say(isIntro ? 'ULTIMATE WAY BIG!! 🌟⚡' : 'COSMIC RAY!! 🌟💥', 2800);
    sound('powerup');

    var ox = d.centerX() + dir * (d.W * 0.36), oy = d.screenCenterY();
    var ex = dir > 0 ? W() - 10 : 10;

    setTimeout(function () {
      if (!d || getCfg(d.cfgIdx).outfit !== 'ultwaybig') {
        if (d) { d.benBusy = false; d.suitBusy = false; d.hold = false; d.flag('power-glow', false); }
        return;
      }
      triggerScreenQuake();
      setTimeout(triggerScreenQuake, 220);
      screenTint('radial-gradient(circle, rgba(224,242,254,.9), rgba(56,189,248,.42) 55%, rgba(29,78,216,.24) 88%)');
      comicPop('COSMIC RAY!!', d.centerX(), Math.max(76, oy - d.H * 0.72), '#e0f2fe', '#1d4ed8');
      sound('laser');
      setTimeout(function () { sound('thunder'); }, 80);

      var bOut = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: oy.toFixed(1), stroke: '#2563eb', 'stroke-width': '34', 'stroke-linecap': 'round', opacity: '0.85' });
      var bMid = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: oy.toFixed(1), stroke: '#38bdf8', 'stroke-width': '20', 'stroke-linecap': 'round', opacity: '0.95' });
      var bIn = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: oy.toFixed(1), stroke: '#ffffff', 'stroke-width': '9', 'stroke-linecap': 'round' });
      webSvg.appendChild(bOut); webSvg.appendChild(bMid); webSvg.appendChild(bIn);

      shockwave(ox, oy, '#38bdf8', 190);
      shockwave(ex, oy, '#38bdf8', 260);
      sparkBurst(ex, oy, ['#ffffff', '#e0f2fe', '#38bdf8', '#2563eb', '#22c55e'], 44, 210);
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(820, 1260); ball.vx = dir * rnd(420, 740); ball.omega = dir * 1050;
      }
      setTimeout(function () {
        bOut.remove(); bMid.remove(); bIn.remove();
        if (d) {
          d.benBusy = false; d.suitBusy = false; d.hold = false; d.until = performance.now() + 900;
          setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
        }
      }, 620);
    }, 260);
    played(1); start();
  }

  // --- BEN 10 #8: ULTIMATE WILDMUTT — FERAL CLAW DASH + SONIC BEAST ROAR! ---
  function ultWildmuttPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.benBusy) return;
    d.hero = 'ultwildmutt'; d.paint();
    d.benBusy = true; d.flag('power-glow', true);
    var dir = (d.x > W() * 0.72) ? -1 : (d.x < W() * 0.28) ? 1 : d.face;
    d.face = dir;
    if (isIntro) triggerUltimatrixFlash(d, 'ULT. WILDMUTT!!');
    d.say(isIntro ? 'ULTIMATE WILDMUTT!! 🐺🔊' : 'FERAL ROAR!! 🐺💥', 2500);
    sound('smash');

    var dest = Math.max(30, Math.min(W() - d.W - 30, d.x + dir * Math.min(400, W() * 0.44)));
    d.goTo(dest, 620, function () {
      var hx = d.centerX(), hy = d.screenCenterY();
      spawnClawSlash(hx, hy - 8, dir < 0);
      triggerScreenQuake();
      sound('thunder');
      // 3 expanding Crimson-Emerald Sonic Feral Roar Rings!
      [0, 110, 220].forEach(function (dl, idx) {
        setTimeout(function () {
          shockwave(hx + dir * (35 + idx * 45), hy, idx % 2 === 0 ? '#ef4444' : '#22c55e', 160 + idx * 65);
        }, dl);
      });
      sparkBurst(hx, hy, ['#ef4444', '#fef3c7', '#22c55e', '#ffffff'], 30, 155);
      comicPop('ROAAAR!!', hx, Math.max(70, hy - 68), '#fef3c7', '#991b1b');
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(680, 980); ball.vx = dir * rnd(360, 620); ball.omega = dir * 880;
      }
      d.hop(380); d.once('spin');
      d.benBusy = false;
      setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
    }, 'run zoom');
    played(1); start();
  }

  // --- ⌚ BEN 10: ULTIMATRIX ASSEMBLE! RANDOM ULTIMATE ALIENS FOR SQUAD! ---
  function ben10Assemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    dogs.forEach(cancelPlayFight);
    setMenuOpen(false);

    ensureFriendsArray();
    if (P.friendCount === 0) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    dog.say('IT’S HERO TIME!! GOING ULTIMATE!! ⌚💚', 3000);
    comicPop('GOING ULTIMATE!!', W() / 2, H() * 0.28, '#86efac', '#14532d');
    sound('powerup');

    var n = dogs.length;
    var spacing = Math.min(115, Math.max(72, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    var mainCur = getCfg(0).outfit;
    var benPool = shuffleArr(BEN10_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0 || P.followMainCostume) return mainCur;
      return benPool[(idx - 1) % benPool.length];
    });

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
      if (idx > 0) dd.say('Ultimatrix! ⌚', 1400);
    });
    start();

    setTimeout(function () {
      screenTint('radial-gradient(circle, rgba(74, 222, 128, .88), rgba(22, 163, 74, .36) 55%, rgba(15, 23, 42, .4))');
      triggerScreenQuake();
      sound('thunder');
      setTimeout(function () { sound('powerup'); }, 120);

      dogs.forEach(function (dd, idx) {
        var outfitId = assigned[idx];
        var cfg = getCfg(dd.cfgIdx);
        cfg.outfit = outfitId;
        dd.suitBusy = false;
        dressPet(dd, isSuper(outfitId));
        if (isSuper(outfitId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, outfitId);
          }, idx * 150);
        } else {
          dd.hop(420); dd.once('spin'); dd.love(3);
        }
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(3);
      setTimeout(function () { assembleBusy = false; }, 1650);
    }, 1350);
  }

  // =========================================================================
  // TRANSFORMERS: PRIME (7 ICONIC AUTOBOTS & DECEPTICONS + ROLL OUT ASSEMBLE)
  // =========================================================================

  // --- TRANSFORMERS: PRIME VEHICLE / PLANE ALT-MODE TRANSFORMATION ENGINE! ---
  function toggleTransform(d, forceAlt, silent) {
    var target = d || activeDog();
    if (!target || !isVisibleHere()) return;
    var cfg = getCfg(target.cfgIdx);
    var out = cfg.outfit;
    var meta = SUPER_OUTFITS[out];
    if (!meta || !meta.tfp) {
      // If user clicks Car/Plane Mode before picking a Transformer, auto-equip Optimus Prime!
      if (forceAlt === true) {
        cfg.outfit = 'optimus';
        save();
        dressPet(target, false);
        out = 'optimus';
        meta = SUPER_OUTFITS[out];
      } else {
        return;
      }
    }

    var nextAlt = (typeof forceAlt === 'boolean') ? forceAlt : !target.altForm;
    if (nextAlt === target.altForm && silent) return;

    // Cancel any running suit-up/power animation so transforming responds immediately
    target.suitBusy = false; target.tfpBusy = false; target.hold = false;
    target.flag('smashing', false); target.flag('power-glow', false);

    target.altForm = nextAlt;
    target.flag('tfp-shifting', true);
    setTimeout(function () { if (target) target.flag('tfp-shifting', false); }, 360);

    var cx = target.centerX(), cy = target.screenCenterY();
    var glowCol = meta.decepticon ? '#a855f7' : '#38bdf8';
    shockwave(cx, cy, glowCol, 155);
    sparkBurst(cx, cy, [glowCol, '#facc15', '#ffffff'], 20, 95);
    sound('transform');

    if (nextAlt) {
      if (meta.altMode === 'plane') {
        target.flying = true;
        target.goal = null; target.goalY = null; target.hold = false;
        var flyX = rnd(60, Math.max(100, W() - target.W - 60));
        var flyY = Math.max(target.y, rnd(H() * 0.34, Math.max(170, H() * 0.72)));
        if (!silent) {
          target.say(out === 'soundwave' ? '... 📡✈️' : (meta.altLabel + '!! ✈️💨'), 2200);
          comicPop('JET MODE!!', cx, Math.max(70, cy - 64), meta.decepticon ? '#e879f9' : '#7dd3fc', '#0f172a');
        }
        target.flyTo(flyX, flyY, 430, function () { target.until = performance.now() + 900; });
      } else {
        target.flying = false; target.y = 0; target.vy = 0; target.tilt = 0;
        var dir = (target.x > W() * 0.65) ? -1 : (target.x < W() * 0.35) ? 1 : target.face;
        target.face = dir;
        var driveX = Math.max(24, Math.min(W() - target.W - 24, target.x + dir * Math.min(480, W() * 0.52)));
        if (!silent) {
          target.say(out === 'optimus' ? 'ROLL OUT!! 🚛💨' : out === 'bumblebee' ? '*VROOOM-BEEP!* 🚗💨' : (meta.altLabel + '!! 💨'), 2200);
          comicPop('ROLL OUT!!', cx, Math.max(70, cy - 64), '#fef08a', '#1e3a8a');
        }
        target.goTo(driveX, 420, function () { target.set('sit'); target.until = performance.now() + 1400; }, 'run zoom');
      }
    } else {
      target.goal = null; target.goalY = null; target.hold = false; target.tilt = 0;
      if (meta.altMode === 'plane' && !meta.fly) { target.flying = false; }
      target.hop(300);
      if (!silent) {
        target.say(out === 'soundwave' ? '... 🤖📡' : 'Robot Mode! 🤖', 1900);
        comicPop('TRANSFORM!!', cx, Math.max(70, cy - 64), '#e0f2fe', '#1e293b');
      }
      target.until = performance.now() + 900;
    }

    target.paint();
    target.draw();
    updateHeroBadge();
    if (!menu.hidden) renderMenu();
    played(1); start();
  }

  function transformAllTfp(toAlt) {
    var any = false;
    dogs.forEach(function (dd, idx) {
      var o = getCfg(dd.cfgIdx).outfit;
      if (SUPER_OUTFITS[o] && SUPER_OUTFITS[o].tfp) {
        any = true;
        setTimeout(function () { toggleTransform(dd, !!toAlt, false); }, idx * 90);
      }
    });
    if (!any && toAlt) {
      toggleTransform(activeDog(), true, false);
    }
  }

  // --- TFP #1: OPTIMUS PRIME — MATRIX FLASH + STAR SABER ENERGON WAVE! ---
  function buildStarSaberSvg() {
    return sv('svg', { 'class': 'heroStarSaber', width: '116', height: '226', viewBox: '0 0 116 226' }, [
      sv('rect', { x: '52', y: '176', width: '12', height: '42', rx: '4', fill: '#1e3a8a', stroke: '#1f1f1f', 'stroke-width': '2.2' }),
      sv('circle', { cx: '58', cy: '218', r: '7', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' }),
      // Golden Autobot-winged Star Saber hilt guard
      sv('path', { d: 'M18 172 L58 184 L98 172 L86 160 L58 168 L30 160 Z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
      sv('circle', { cx: '58', cy: '174', r: '6', fill: '#38bdf8', stroke: '#ffffff', 'stroke-width': '1.6' }),
      // Radiant cyan-white Star Saber blade!
      sv('polygon', { points: '44,166 40,42 58,6 76,42 72,166', fill: '#38bdf8', stroke: '#e0f2fe', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '51,164 49,46 58,18 67,46 65,164', fill: '#e0f2fe' }),
      sv('line', { x1: '58', y1: '24', x2: '58', y2: '158', stroke: '#ffffff', 'stroke-width': '4', 'stroke-linecap': 'round' })
    ]);
  }

  function optimusPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'optimus'; d.paint();
    d.tfpBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'Autobots, ROLL OUT!! 🚛💙' : 'STAR SABER!! 🗡️⚡', 2700);
    comicPop(isIntro ? 'ROLL OUT!!' : 'STAR SABER!!', cx, Math.max(76, cy - d.H * 0.8), '#7dd3fc', '#1e3a8a');
    shockwave(cx, cy, '#38bdf8', 190);
    sparkBurst(cx, cy, ['#38bdf8', '#e0f2fe', '#dc2626', '#ffffff'], 28, 130);
    sound('powerup');

    var saber = buildStarSaberSvg();
    fx.appendChild(saber);
    var pivotX = Math.max(95, Math.min(W() - 95, cx + dir * 64));
    var pivotY = H() - 30;
    var t0 = performance.now(), waveFired = false;

    function cleanupOptimus() {
      if (saber.parentNode) saber.remove();
      if (d) {
        d.tfpBusy = false; d.suitBusy = false; d.hold = false;
        d.flag('smashing', false);
        d.until = performance.now() + 950;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animOptimus(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'optimus') { cleanupOptimus(); return; }
      var elap = Math.max(0, now - t0);
      if (elap < 420) {
        var p1 = elap / 420;
        var ang = dir * (-58 * p1);
        var sc = 0.3 + 0.78 * Math.min(1, p1 * 1.4);
        saber.style.transformOrigin = '58px 206px';
        saber.style.transform = 'translate(' + (pivotX - 58).toFixed(1) + 'px,' + (pivotY - 206).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
        saber.style.opacity = String(Math.min(1, p1 * 2.4));
        requestAnimationFrame(animOptimus);
      } else if (elap < 600) {
        var p2 = (elap - 420) / 180;
        var ang2 = dir * (-58 + 148 * (p2 * p2 * p2));
        saber.style.transformOrigin = '58px 206px';
        saber.style.transform = 'translate(' + (pivotX - 58).toFixed(1) + 'px,' + (pivotY - 206).toFixed(1) + 'px) rotate(' + ang2.toFixed(1) + 'deg) scale(1.08)';
        requestAnimationFrame(animOptimus);
      } else {
        if (!waveFired) {
          waveFired = true;
          d.flag('smashing', true);
          triggerScreenQuake();
          screenTint('radial-gradient(circle, rgba(186,230,253,.8), rgba(56,189,248,.34) 55%, transparent 88%)');
          sound('laser');
          setTimeout(function () { sound('smash'); }, 65);

          // Unleash a towering crescent Star Saber Energon Wave sweeping across the screen!
          var wave = sv('svg', { 'class': 'heroEnergonWave', viewBox: '0 0 110 190' }, [
            sv('path', { d: 'M18 10 Q98 95 18 180 Q62 95 18 10 Z', fill: '#38bdf8', stroke: '#e0f2fe', 'stroke-width': '4' }),
            sv('path', { d: 'M32 28 Q84 95 32 162 Q62 95 32 28 Z', fill: '#ffffff', opacity: '0.92' })
          ]);
          fx.appendChild(wave);
          var wx0 = pivotX + dir * 70;
          var wxEnd = dir > 0 ? W() + 120 : -140;
          var wt0 = performance.now(), wDur = 620, ballHit = false;
          function stepWave(wNow) {
            var wp = Math.max(0, Math.min(1, (wNow - wt0) / wDur));
            var wx = wx0 + (wxEnd - wx0) * wp;
            wave.style.transform = 'translateX(' + (wx - 55).toFixed(1) + 'px)' + (dir < 0 ? ' scaleX(-1)' : '');
            wave.style.opacity = wp > 0.78 ? ((1 - wp) / 0.22).toFixed(2) : '1';
            if (Math.random() < 0.7) sparkBurst(wx, H() - rnd(20, 150), ['#38bdf8', '#e0f2fe', '#facc15', '#ffffff'], 4, 60);
            if (!ballHit && ball.mode === 'rest' && Math.abs(wx - ball.x) < 75) {
              ballHit = true;
              ball.mode = 'fly'; ball.vy = rnd(840, 1240); ball.vx = dir * rnd(460, 780); ball.omega = dir * 1040;
              sound('clang');
            }
            if (wp < 1) requestAnimationFrame(stepWave);
            else wave.remove();
          }
          requestAnimationFrame(stepWave);
        }
        var p3 = (elap - 600) / 420;
        if (p3 < 1) {
          saber.style.opacity = (1 - p3).toFixed(2);
          requestAnimationFrame(animOptimus);
        } else {
          cleanupOptimus();
        }
      }
    }
    requestAnimationFrame(animOptimus);
    played(1); start();
  }

  // --- TFP #2: BUMBLEBEE — URBANA 500 TURBO DRIFT + TWIN PLASMA STINGER BARRAGE! ---
  function bumblebeePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'bumblebee'; d.paint();
    d.tfpBusy = true; d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? '*BEEP-BOOP-BZZT!* 🐝⚡' : '*WHIRR-BEEP!* STINGERS!! ⚡💥', 2500);
    comicPop('BZZT-BEEP!!', cx, Math.max(72, cy - 60), '#fde047', '#18181b');
    shockwave(cx, cy, '#facc15', 145);
    sound('powerup');

    var dest = Math.max(36, Math.min(W() - d.W - 36, d.x + dir * Math.min(380, W() * 0.42)));
    var driftInt = setInterval(function () {
      if (d) spawnTrail(d.centerX(), H() - 10, Math.random() < 0.65 ? '#facc15' : '#18181b');
    }, 28);

    d.goTo(dest, 640, function () {
      clearInterval(driftInt);
      if (!d || getCfg(d.cfgIdx).outfit !== 'bumblebee') {
        if (d) { d.tfpBusy = false; d.flag('power-glow', false); }
        return;
      }
      d.once('spin'); d.hop(340); updateHeroBadge();
      var fDir = d.x > W() / 2 ? -1 : 1;
      d.face = fDir;
      // Fire 4 rapid Plasma Stinger bolts!
      [0, 110, 220, 330].forEach(function (dl, idx) {
        setTimeout(function () {
          if (!d || getCfg(d.cfgIdx).outfit !== 'bumblebee') return;
          var sx = d.centerX() + fDir * (d.W * 0.35), sy = d.screenCenterY() + (idx % 2 === 0 ? -8 : 6);
          var tx = Math.max(30, Math.min(W() - 30, sx + fDir * Math.min(360, W() * 0.42)));
          var ty = Math.max(45, Math.min(H() - 16, sy + rnd(-45, 35)));
          var bolt = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, [
            sv('line', { x1: sx.toFixed(1), y1: sy.toFixed(1), x2: tx.toFixed(1), y2: ty.toFixed(1), stroke: '#38bdf8', 'stroke-width': '9', 'stroke-linecap': 'round' }),
            sv('line', { x1: sx.toFixed(1), y1: sy.toFixed(1), x2: tx.toFixed(1), y2: ty.toFixed(1), stroke: '#fef08a', 'stroke-width': '3.5', 'stroke-linecap': 'round' })
          ]);
          fx.appendChild(bolt);
          setTimeout(function () { bolt.remove(); }, 320);
          shockwave(tx, ty, '#38bdf8', 110);
          sparkBurst(tx, ty, ['#facc15', '#38bdf8', '#ffffff'], 14, 80);
          sound('laser');
          if (idx === 3) {
            if (ball.mode === 'rest') {
              ball.mode = 'fly'; ball.vy = rnd(680, 980); ball.vx = fDir * rnd(360, 620); ball.omega = fDir * 880;
            }
            d.tfpBusy = false;
            setTimeout(function () { if (d) d.flag('power-glow', false); }, 450);
          }
        }, dl);
      });
    }, 'run zoom');
    played(1); start();
  }

  // --- TFP #3: ARCEE — ACROBATIC ENERGON BLADE DUAL-DASH! ---
  function arceePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'arcee'; d.paint();
    d.tfpBusy = true; d.flag('power-glow', true);

    var dir = (d.x > W() * 0.68) ? -1 : (d.x < W() * 0.32) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'Let’s ride! 🏍️💙' : 'ENERGON BLADES!! ⚔️💙', 2400);
    comicPop('ENERGON SLASH!!', cx, Math.max(72, cy - 58), '#7dd3fc', '#9d174d');
    d.once('flipT');
    sound('snikt');

    var dest1 = Math.max(36, Math.min(W() - d.W - 36, d.x + dir * Math.min(380, W() * 0.42)));
    var tr = setInterval(function () {
      if (d) spawnTrail(d.centerX(), d.screenCenterY(), Math.random() < 0.6 ? '#38bdf8' : '#f472b6');
    }, 28);

    d.goTo(dest1, 680, function () {
      clearInterval(tr);
      if (!d || getCfg(d.cfgIdx).outfit !== 'arcee') {
        if (d) { d.tfpBusy = false; d.flag('power-glow', false); }
        return;
      }
      var hx = d.centerX(), hy = d.screenCenterY();
      spawnClawSlash(hx, hy - 8, false);
      setTimeout(function () { spawnClawSlash(hx, hy - 8, true); sound('snikt'); }, 95);
      triggerScreenQuake();
      shockwave(hx, hy, '#38bdf8', 220);
      shockwave(hx, hy, '#f472b6', 145);
      sparkBurst(hx, hy, ['#38bdf8', '#f472b6', '#e0f2fe', '#ffffff'], 32, 155);
      sound('clang');
      if (ball.mode === 'rest') {
        ball.mode = 'fly'; ball.vy = rnd(680, 960); ball.vx = dir * rnd(360, 620); ball.omega = dir * 920;
      }
      d.hop(380); d.once('spin');
      d.tfpBusy = false;
      setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
    }, 'run zoom');
    played(1); start();
  }

  // --- TFP #4: BULKHEAD — WRECK 'N' RULE GIANT CHAINED WRECKING BALL SLAM! ---
  function bulkheadPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'bulkhead'; d.paint();
    d.tfpBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = false; d.hold = true;
    d.y = 0; d.vy = 0; d.vx = 0;
    d.set('bow'); d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var cx = d.centerX(), cy = d.screenCenterY();

    d.say(isIntro ? 'WRECK ’N’ RULE!! 🟢⛓️' : 'WRECKING BALL SMASH!! ⛓️💥', 2600);
    comicPop('WRECK ’N’ RULE!!', cx, Math.max(76, cy - d.H * 0.8), '#bef264', '#365314');
    sound('powerup');

    var chain = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#94a3b8', 'stroke-width': '6', 'stroke-dasharray': '8 5', 'stroke-linecap': 'round' });
    webSvg.appendChild(chain);
    var wball = sv('svg', { 'class': 'heroWreckBall', width: '68', height: '68', viewBox: '0 0 68 68' }, [
      sv('circle', { cx: '34', cy: '34', r: '27', fill: '#475569', stroke: '#1f1f1f', 'stroke-width': '3.4' }),
      sv('circle', { cx: '26', cy: '25', r: '8', fill: '#94a3b8', opacity: '0.75' }),
      sv('path', { d: 'M14 34 h40 M34 14 v40', stroke: '#1e293b', 'stroke-width': '2.4' }),
      sv('circle', { cx: '34', cy: '34', r: '5', fill: '#84cc16' })
    ]);
    fx.appendChild(wball);

    var pivotX = cx + dir * (d.W * 0.25), pivotY = cy;
    var radius = Math.min(200, Math.max(130, W() * 0.2));
    var t0 = performance.now(), slammed = false;

    function cleanupBulkhead() {
      chain.remove(); if (wball.parentNode) wball.remove();
      if (d) {
        d.tfpBusy = false; d.suitBusy = false; d.hold = false;
        d.flag('smashing', false);
        d.until = performance.now() + 950;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }
    }

    function animBulkhead(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'bulkhead') { cleanupBulkhead(); return; }
      var elap = Math.max(0, now - t0);
      if (elap < 640) {
        // Wind up & slam the chained wrecking ball in a full arc overhead into the ground!
        var p = elap / 640;
        var ang = dir > 0 ? (-Math.PI * 1.15 + p * Math.PI * 1.25) : (Math.PI * 0.15 - p * Math.PI * 1.25);
        var bx = Math.max(40, Math.min(W() - 40, pivotX + Math.cos(ang) * radius));
        var by = Math.min(H() - 34, pivotY + Math.sin(ang) * radius);
        chain.setAttribute('x1', pivotX.toFixed(1)); chain.setAttribute('y1', pivotY.toFixed(1));
        chain.setAttribute('x2', bx.toFixed(1)); chain.setAttribute('y2', by.toFixed(1));
        wball.style.transform = 'translate(' + (bx - 34).toFixed(1) + 'px,' + (by - 34).toFixed(1) + 'px) rotate(' + (elap * 0.8 * dir).toFixed(0) + 'deg)';
        if (Math.random() < 0.5) spawnTrail(bx, by, '#84cc16');
        requestAnimationFrame(animBulkhead);
      } else if (!slammed) {
        slammed = true;
        var hx = Math.max(60, Math.min(W() - 60, pivotX + dir * radius));
        var hy = H() - 16;
        d.flag('smashing', true);
        triggerScreenQuake();
        screenTint('radial-gradient(circle at 50% 88%, rgba(163, 230, 53, .55), rgba(77, 124, 15, .24) 55%, transparent 82%)');
        spawnGroundCrater(hx, '#84cc16');
        shockwave(hx, hy, '#84cc16', 310);
        setTimeout(function () { shockwave(hx, hy, '#cbd5e1', 210); }, 70);
        sparkBurst(hx, hy - 14, ['#84cc16', '#bef264', '#cbd5e1', '#facc15', '#ffffff'], 38, 195);
        sound('smash');
        setTimeout(function () { sound('clang'); }, 65);
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(800, 1200); ball.vx = (ball.x >= hx ? 1 : -1) * rnd(320, 620); ball.omega = dir * 980;
        }
        setTimeout(cleanupBulkhead, 360);
      }
    }
    requestAnimationFrame(animBulkhead);
    played(1); start();
  }

  // --- TFP #5: MEGATRON — DARK ENERGON HOVER + FUSION CANNON MEGA-BEAM! ---
  function megatronPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'megatron'; d.paint();
    d.tfpBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var startY = d.y, hoverY = Math.max(d.y, Math.min(H() * 0.42, 150));

    d.say(isIntro ? 'DECEPTICONS, ATTACK!! 🟣⚔️' : 'FUSION CANNON!! 🟣☄️', 2700);
    comicPop(isIntro ? 'ALL HAIL MEGATRON!!' : 'FUSION CANNON!!', d.centerX(), Math.max(76, d.screenCenterY() - d.H * 0.72), '#e879f9', '#3b0764');
    shockwave(d.centerX(), d.screenCenterY(), '#a855f7', 190);
    sound('powerup');

    var t0 = performance.now(), fired = false;
    function animMegatron(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'megatron') {
        if (d) { d.tfpBusy = false; d.suitBusy = false; d.hold = false; d.flag('power-glow', false); }
        return;
      }
      var elap = Math.max(0, now - t0);
      if (elap < 360) {
        var p = elap / 360;
        d.y = startY + (hoverY - startY) * (1 - Math.pow(1 - p, 3));
        d.draw();
        if (Math.random() < 0.65) sparkBurst(d.centerX(), d.screenCenterY(), ['#a855f7', '#e879f9', '#ef4444'], 4, 65);
        requestAnimationFrame(animMegatron);
      } else if (!fired) {
        fired = true;
        var ox = d.centerX() + dir * (d.W * 0.4), oy = d.screenCenterY() + 4;
        var ex = dir > 0 ? W() - 10 : 10;
        var ey = H() - 18;
        triggerScreenQuake();
        setTimeout(triggerScreenQuake, 220);
        screenTint('radial-gradient(circle, rgba(168,85,247,.72), rgba(220,38,38,.3) 55%, transparent 88%)');
        sound('laser');
        setTimeout(function () { sound('smash'); }, 75);

        var bOut = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: '#7e22ce', 'stroke-width': '30', 'stroke-linecap': 'round', opacity: '0.88' });
        var bMid = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: '#ef4444', 'stroke-width': '16', 'stroke-linecap': 'round' });
        var bIn = sv('line', { x1: ox.toFixed(1), y1: oy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: '#fae8ff', 'stroke-width': '7', 'stroke-linecap': 'round' });
        webSvg.appendChild(bOut); webSvg.appendChild(bMid); webSvg.appendChild(bIn);

        spawnGroundCrater(Math.max(100, Math.min(W() - 100, ex - dir * 60)), '#a855f7');
        shockwave(ox, oy, '#a855f7', 165);
        shockwave(ex, ey, '#ef4444', 250);
        sparkBurst(ex - dir * 30, ey - 10, ['#a855f7', '#e879f9', '#ef4444', '#ffffff'], 42, 200);
        if (ball.mode === 'rest') {
          ball.mode = 'fly'; ball.vy = rnd(800, 1220); ball.vx = dir * rnd(400, 720); ball.omega = dir * 980;
        }
        setTimeout(function () {
          bOut.remove(); bMid.remove(); bIn.remove();
          if (d) {
            d.tfpBusy = false; d.suitBusy = false; d.hold = false;
            d.until = performance.now() + 900;
            setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
          }
        }, 580);
      }
    }
    requestAnimationFrame(animMegatron);
    played(1); start();
  }

  // --- TFP #6: STARSCREAM — SEEKER JET SWOOP + TWIN NULL-RAY MISSILES! ---
  function starscreamPower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'starscream'; d.paint();
    d.tfpBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true); updateHeroBadge();

    var dir = (d.x > W() * 0.65) ? -1 : (d.x < W() * 0.35) ? 1 : d.face;
    d.face = dir;
    var startX = d.x, startY = d.y;
    var cruiseY = Math.max(155, Math.min(H() * 0.56, 220));
    var targetX = Math.max(85, Math.min(W() - 85, d.centerX() + dir * Math.min(430, W() * 0.45)));

    d.say(isIntro ? 'ALL HAIL STARSCREAM!! ✈️🔴' : 'NULL-RAY STRIKE!! 🚀💥', 2600);
    comicPop('NULL-RAY!!', d.centerX(), Math.max(72, d.screenCenterY() - 60), '#fca5a5', '#7f1d1d');
    shockwave(d.centerX(), d.screenCenterY(), '#ef4444', 145);
    sound('powerup');

    var t0 = performance.now(), missilesFired = false, boomDone = false;
    function animStarscream(now) {
      if (!d || getCfg(d.cfgIdx).outfit !== 'starscream') {
        if (d) { d.tfpBusy = false; d.suitBusy = false; d.hold = false; d.tilt = 0; d.flag('power-glow', false); }
        return;
      }
      var elap = Math.max(0, now - t0);
      if (elap < 380) {
        var p1 = elap / 380;
        d.y = startY + (cruiseY - startY) * (1 - Math.pow(1 - p1, 3));
        d.tilt = -18 * dir * (1 - p1 * 0.5);
        d.draw();
        if (Math.random() < 0.7) spawnTrail(d.centerX() - dir * 16, d.screenCenterY() + 10, '#ef4444');
        requestAnimationFrame(animStarscream);
      } else if (elap < 880) {
        if (!missilesFired) {
          missilesFired = true;
          [-24, 24].forEach(function (ox, idx) {
            setTimeout(function () {
              if (!d || getCfg(d.cfgIdx).outfit !== 'starscream') return;
              var sx = d.centerX() + dir * 20, sy = d.screenCenterY() + 4;
              var tx = Math.max(40, Math.min(W() - 40, targetX + ox));
              var ty = H() - 16;
              var mis = sv('svg', { 'class': 'heroMissile', width: '30', height: '12', viewBox: '0 0 30 12' }, [
                sv('path', { d: 'M2 6 L10 2 L26 4 L29 6 L26 8 L10 10 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '3', cy: '6', r: '3', fill: '#fef08a' })
              ]);
              fx.appendChild(mis);
              sound('laser');
              var mt0 = performance.now(), mDur = 320;
              function flyM(mNow) {
                var mp = Math.max(0, Math.min(1, (mNow - mt0) / mDur));
                var mx = sx + (tx - sx) * mp, my = sy + (ty - sy) * mp;
                var ang = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI;
                mis.style.transform = 'translate(' + (mx - 15).toFixed(1) + 'px,' + (my - 6).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg)';
                if (Math.random() < 0.75) spawnTrail(mx, my, '#ef4444');
                if (mp < 1) requestAnimationFrame(flyM);
                else {
                  mis.remove();
                  shockwave(tx, ty, '#ef4444', 155);
                  sparkBurst(tx, ty, ['#ef4444', '#facc15', '#a855f7', '#ffffff'], 20, 110);
                  sound('smash');
                }
              }
              requestAnimationFrame(flyM);
            }, idx * 110);
          });
        }
        var p2 = (elap - 380) / 500;
        var nx = Math.max(20, Math.min(W() - d.W - 20, startX + (targetX - d.W / 2 - startX) * p2));
        var ny = Math.max(18, cruiseY * (1 - Math.sin(p2 * Math.PI) * 0.85));
        d.face = nx >= d.x ? 1 : -1;
        d.tilt = (p2 < 0.5 ? 22 : -22) * d.face;
        d.x = nx; d.y = ny; d.draw();
        if (Math.random() < 0.8) spawnTrail(d.centerX() - d.face * 16, d.screenCenterY(), pick(['#ef4444', '#cbd5e1', '#a855f7']));
        if (!boomDone && p2 > 0.52) {
          boomDone = true;
          triggerScreenQuake();
          shockwave(d.centerX(), H() - 22, '#ef4444', 230);
          if (ball.mode === 'rest') {
            ball.mode = 'fly'; ball.vy = rnd(720, 1080); ball.vx = dir * rnd(380, 680); ball.omega = dir * 920;
          }
        }
        requestAnimationFrame(animStarscream);
      } else {
        d.tilt = 0; d.tfpBusy = false; d.suitBusy = false; d.hold = false;
        d.paint(); updateHeroBadge();
        d.until = performance.now() + 900;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 500);
        d.flyTo(rnd(80, Math.max(120, W() - d.W - 80)), rnd(H() * 0.28, H() * 0.68), 360, function () {
          d.until = performance.now() + 950;
        });
      }
    }
    requestAnimationFrame(animStarscream);
    played(1); start();
  }

  // --- TFP #7: SOUNDWAVE — SILENT GROUNDBRIDGE TELEPORT + LASERBEAK STEALTH DRONE! ---
  function buildLaserbeakSvg() {
    return sv('svg', { 'class': 'heroLaserbeak', width: '48', height: '26', viewBox: '0 0 48 26' }, [
      sv('polygon', { points: '2,13 18,2 46,13 18,24', fill: '#1e1b4b', stroke: '#a855f7', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
      sv('polygon', { points: '12,13 22,7 40,13 22,19', fill: '#312e81', stroke: '#e879f9', 'stroke-width': '1.2' }),
      sv('circle', { cx: '34', cy: '13', r: '2.5', fill: '#ef4444' })
    ]);
  }

  function soundwavePower(d, isIntro) {
    if (!d || !isVisibleHere() || d.tfpBusy) return;
    d.hero = 'soundwave'; d.paint();
    d.tfpBusy = true; d.suitBusy = true; d.follow = false; d.goal = null; d.goalY = null; d.flying = true; d.hold = true;
    d.flag('power-glow', true);

    var x1 = d.centerX(), y1 = d.screenCenterY();
    var destX = (d.x < W() / 2) ? rnd(W() * 0.58, Math.max(W() * 0.62, W() - d.W - 70)) : rnd(70, Math.max(100, W() * 0.35));
    var destY = rnd(H() * 0.24, Math.max(140, H() * 0.66));
    var screenY2 = H() - 2 - destY - d.H / 2;

    // Classic silent Transformers: Prime Soundwave!
    d.say(isIntro ? '... 📡🟣' : '*STATIC* ... 🌀📡', 2400);
    comicPop('GROUNDBRIDGE!!', x1, Math.max(72, y1 - 66), '#86efac', '#3b0764');

    var p1 = el('div', { cls: 'heroGroundBridge' }); p1.style.left = x1 + 'px'; p1.style.top = y1 + 'px'; fx.appendChild(p1);
    var p2 = el('div', { cls: 'heroGroundBridge' }); p2.style.left = (destX + d.W / 2) + 'px'; p2.style.top = screenY2 + 'px'; fx.appendChild(p2);
    sound('portal');
    sparkBurst(x1, y1, ['#22c55e', '#38bdf8', '#a855f7', '#ffffff'], 24, 100);

    // Deploy Laserbeak stealth drone swooping across the screen firing violet pulses!
    var lb = buildLaserbeakSvg();
    fx.appendChild(lb);
    var lbDir = d.x < W() / 2 ? 1 : -1;
    var lbx = x1, lby = y1 - 14, lbt0 = performance.now(), lbPulse = false;
    function stepLaserbeak(now) {
      var lp = Math.max(0, Math.min(1, (now - lbt0) / 1050));
      var nx = x1 + lbDir * Math.min(540, W() * 0.58) * lp;
      var ny = Math.max(48, y1 - 36 - Math.sin(lp * Math.PI * 2) * 44);
      lb.style.transform = 'translate(' + (nx - 24).toFixed(1) + 'px,' + (ny - 13).toFixed(1) + 'px)' + (lbDir < 0 ? ' scaleX(-1)' : '');
      if (Math.random() < 0.6) spawnTrail(nx, ny, '#a855f7');
      if (!lbPulse && lp > 0.45) {
        lbPulse = true;
        shockwave(nx, ny, '#a855f7', 160);
        sparkBurst(nx, ny, ['#a855f7', '#e879f9', '#38bdf8', '#ffffff'], 20, 105);
        sound('laser');
      }
      if (lp < 1) requestAnimationFrame(stepLaserbeak);
      else lb.remove();
    }
    requestAnimationFrame(stepLaserbeak);

    setTimeout(function () {
      d.el.style.opacity = '0';
      setTimeout(function () {
        if (!d) return;
        d.x = destX; d.y = destY; d.face = destX > W() / 2 ? -1 : 1; d.draw();
        d.el.style.opacity = '1';
        sparkBurst(d.centerX(), d.screenCenterY(), ['#22c55e', '#38bdf8', '#a855f7', '#ffffff'], 30, 130);
        shockwave(d.centerX(), d.screenCenterY(), '#22c55e', 170);
        sound('chime');
        d.tfpBusy = false; d.suitBusy = false; d.hold = false; d.until = performance.now() + 1200;
        setTimeout(function () { if (d) d.flag('power-glow', false); }, 550);
      }, 280);
    }, 360);
    setTimeout(function () { p1.remove(); p2.remove(); }, 1480);
    played(1); start();
  }

  // --- 🤖 TRANSFORMERS: PRIME — ROLL OUT!! SQUAD ASSEMBLE! ---
  function transformersAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    dogs.forEach(cancelPlayFight);
    setMenuOpen(false);

    ensureFriendsArray();
    if (P.friendCount === 0) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    dog.say('AUTOBOTS, ROLL OUT!! 🚛🤖', 3000);
    comicPop('ROLL OUT!!', W() / 2, H() * 0.28, '#7dd3fc', '#1e3a8a');
    sound('powerup');

    var n = dogs.length;
    var spacing = Math.min(115, Math.max(72, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    var mainCur = getCfg(0).outfit;
    var mainIsTfp = !!(SUPER_OUTFITS[mainCur] && SUPER_OUTFITS[mainCur].tfp);
    var mainOutfit = (P.followMainCostume || mainIsTfp) ? mainCur : 'optimus';
    var tfpPool = shuffleArr(TFP_KEYS.filter(function (k) { return k !== mainOutfit; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0) return mainOutfit;
      if (P.followMainCostume) return mainOutfit;
      return tfpPool[(idx - 1) % tfpPool.length];
    });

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
      if (idx > 0) dd.say('Roll out! 🤖', 1400);
    });
    start();

    setTimeout(function () {
      var gb = el('div', { cls: 'heroGroundBridge' });
      gb.style.left = (W() / 2) + 'px'; gb.style.top = (H() * 0.55) + 'px';
      fx.appendChild(gb);
      setTimeout(function () { gb.remove(); }, 1500);

      screenTint('radial-gradient(circle, rgba(56, 189, 248, .82), rgba(34, 197, 94, .32) 55%, rgba(168, 85, 247, .24))');
      triggerScreenQuake();
      sound('portal');
      setTimeout(function () { sound('thunder'); }, 120);

      dogs.forEach(function (dd, idx) {
        var outfitId = assigned[idx];
        var cfg = getCfg(dd.cfgIdx);
        if (idx > 0) cfg.outfit = outfitId;
        dd.suitBusy = false;
        dressPet(dd, idx > 0 || isSuper(outfitId));
        if (isSuper(outfitId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, outfitId);
          }, idx * 160);
        } else {
          dd.hop(420); dd.once('spin'); dd.love(3);
        }
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(3);
      setTimeout(function () { assembleBusy = false; }, 1650);
    }, 1350);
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
    else if (outfitId === 'hawkeye') hawkeyePower(d, true);
    else if (outfitId === 'blackwidow') blackWidowPower(d, true);
    else if (outfitId === 'superman') supermanPower(d, true);
    else if (outfitId === 'batman') batmanPower(d, true);
    else if (outfitId === 'wonderwoman') wonderWomanPower(d, true);
    else if (outfitId === 'flash') flashPower(d, true);
    else if (outfitId === 'aquaman') aquamanPower(d, true);
    else if (outfitId === 'cyborg') cyborgPower(d, true);
    else if (outfitId === 'joker') jokerPower(d, true);
    else if (outfitId === 'darkseid') darkseidPower(d, true);
    else if (outfitId === 'doomsday') doomsdayPower(d, true);
    else if (outfitId === 'falcon') falconPower(d, true);
    else if (outfitId === 'surtur') surturPower(d, true);
    else if (outfitId === 'venom') venomPower(d, true);
    else if (outfitId === 'carnage') carnagePower(d, true);
    else if (outfitId === 'ulthumungousaur') ultHumungousaurPower(d, true);
    else if (outfitId === 'ultswampfire') ultSwampfirePower(d, true);
    else if (outfitId === 'ultechoecho') ultEchoEchoPower(d, true);
    else if (outfitId === 'ultbigchill') ultBigChillPower(d, true);
    else if (outfitId === 'ultspidermonkey') ultSpidermonkeyPower(d, true);
    else if (outfitId === 'ultcannonbolt') ultCannonboltPower(d, true);
    else if (outfitId === 'ultwaybig') ultWayBigPower(d, true);
    else if (outfitId === 'ultwildmutt') ultWildmuttPower(d, true);
    else if (outfitId === 'optimus') optimusPower(d, true);
    else if (outfitId === 'bumblebee') bumblebeePower(d, true);
    else if (outfitId === 'arcee') arceePower(d, true);
    else if (outfitId === 'bulkhead') bulkheadPower(d, true);
    else if (outfitId === 'megatron') megatronPower(d, true);
    else if (outfitId === 'starscream') starscreamPower(d, true);
    else if (outfitId === 'soundwave') soundwavePower(d, true);
  }

  function triggerSuperPower(d) {
    cancelPlayFight(d);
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
    else if (out === 'hawkeye') hawkeyePower(target, false);
    else if (out === 'blackwidow') blackWidowPower(target, false);
    else if (out === 'superman') supermanPower(target, false);
    else if (out === 'batman') batmanPower(target, false);
    else if (out === 'wonderwoman') wonderWomanPower(target, false);
    else if (out === 'flash') flashPower(target, false);
    else if (out === 'aquaman') aquamanPower(target, false);
    else if (out === 'cyborg') cyborgPower(target, false);
    else if (out === 'joker') jokerPower(target, false);
    else if (out === 'darkseid') darkseidPower(target, false);
    else if (out === 'doomsday') doomsdayPower(target, false);
    else if (out === 'falcon') falconPower(target, false);
    else if (out === 'surtur') surturPower(target, false);
    else if (out === 'venom') venomPower(target, false);
    else if (out === 'carnage') carnagePower(target, false);
    else if (out === 'ulthumungousaur') ultHumungousaurPower(target, false);
    else if (out === 'ultswampfire') ultSwampfirePower(target, false);
    else if (out === 'ultechoecho') ultEchoEchoPower(target, false);
    else if (out === 'ultbigchill') ultBigChillPower(target, false);
    else if (out === 'ultspidermonkey') ultSpidermonkeyPower(target, false);
    else if (out === 'ultcannonbolt') ultCannonboltPower(target, false);
    else if (out === 'ultwaybig') ultWayBigPower(target, false);
    else if (out === 'ultwildmutt') ultWildmuttPower(target, false);
    else if (out === 'optimus') optimusPower(target, false);
    else if (out === 'bumblebee') bumblebeePower(target, false);
    else if (out === 'arcee') arceePower(target, false);
    else if (out === 'bulkhead') bulkheadPower(target, false);
    else if (out === 'megatron') megatronPower(target, false);
    else if (out === 'starscream') starscreamPower(target, false);
    else if (out === 'soundwave') soundwavePower(target, false);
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
    dogs.forEach(cancelPlayFight);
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

    // Keep Main animal's outfit untouched; if Follow Main Costume is ON, match main's costume instead of randomizing!
    var mainCur = getCfg(0).outfit;
    var heroPool = shuffleArr(MARVEL_HERO_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0 || P.followMainCostume) return mainCur;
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

  // --- 🦇 JUSTICE LEAGUE / DC HEROES ASSEMBLE! RANDOM DC HEROES FOR FRIENDS, KEEP MAIN ANIMAL! ---
  function justiceLeagueAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    dogs.forEach(cancelPlayFight);
    setMenuOpen(false);

    ensureFriendsArray();
    if (P.friendCount === 0) {
      P.friendCount = 3;
      P.friend = true;
      ensureFriendsArray();
      save();
      syncFriendDogs();
    }

    // 1. Main animal calls the Justice League!
    dog.say('JUSTICE LEAGUE... UNITE!! 🦇⚡', 3000);
    comicPop('JUSTICE LEAGUE!!', W() / 2, H() * 0.28, '#fef08a', '#0f172a');
    sound('powerup');

    var n = dogs.length;
    var spacing = Math.min(115, Math.max(72, (W() - 160) / Math.max(1, n)));
    var startX = W() / 2 - ((n - 1) * spacing) / 2;

    // Keep Main animal's outfit untouched; if Follow Main Costume is ON, copy main's costume; otherwise freshly RANDOMIZE DC heroes!
    var mainCur = getCfg(0).outfit;
    var dcPool = shuffleArr(DC_HERO_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0 || P.followMainCostume) return mainCur;
      return dcPool[(idx - 1) % dcPool.length];
    });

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
      if (idx > 0) dd.say('League ready! 🦇', 1400);
    });
    start();

    // 3. GOLDEN BAT-SIGNAL + SPEED FORCE LIGHTNING BARRAGE -> DC HEROES TRANSFORM!
    setTimeout(function () {
      var midX = W() / 2;
      var sig = sv('svg', { 'class': 'heroBatSignal', width: '165', height: '165', viewBox: '0 0 150 150' }, [
        sv('circle', { cx: '75', cy: '75', r: '62', fill: 'rgba(250, 204, 21, 0.36)', stroke: '#fde047', 'stroke-width': '4.5' }),
        sv('path', { d: 'M32 76 C44 54, 58 62, 65 72 L70 57 L75 68 L80 57 L85 72 C92 62, 106 54, 118 76 C104 82, 92 78, 86 90 C81 84, 77 88, 75 95 C73 88, 69 84, 64 90 C58 78, 46 82, 32 76 Z', fill: '#0f172a' })
      ]);
      sig.style.left = midX + 'px'; sig.style.top = (H() * 0.25) + 'px';
      fx.appendChild(sig);
      setTimeout(function () { sig.remove(); }, 1850);

      screenTint('radial-gradient(circle, rgba(254, 240, 138, .85), rgba(29, 78, 216, .35) 55%, rgba(15, 23, 42, .4))');
      triggerScreenQuake();
      sound('thunder');
      setTimeout(function () { sound('smash'); }, 120);

      dogs.forEach(function (dd, idx) {
        var bx = dd.centerX();
        var col = idx % 2 === 0 ? '#facc15' : '#38bdf8';
        spawnLightning(bx, H() - 18, col, 15);
        shockwave(bx, H() - 20, col, 175);
        sparkBurst(bx, H() - 28, ['#facc15', '#38bdf8', '#ef4444', '#22c55e', '#ffffff'], 24, 135);
      });
      spawnLightning(midX, H() - 10, '#fde047', 18);

      dogs.forEach(function (dd, idx) {
        var outfitId = assigned[idx];
        var cfg = getCfg(dd.cfgIdx);
        if (idx > 0) cfg.outfit = outfitId;
        dd.suitBusy = false;
        dressPet(dd, idx > 0 || isSuper(outfitId));
        if (isSuper(outfitId)) {
          setTimeout(function () {
            triggerSuperSuitUp(dd, outfitId);
          }, idx * 140);
        } else {
          dd.hop(420); dd.once('spin'); dd.love(3);
        }
      });
      save();
      updateHeroBadge();
      if (!menu.hidden) renderMenu();
      played(3);
      setTimeout(function () { assembleBusy = false; }, 1650);
    }, 1350);
  }

  // --- 😈 VILLAINS ASSEMBLE! RANDOM VILLAINS FOR FRIENDS, KEEP MAIN ANIMAL! ---
  function villainsAssemble() {
    if (!dog || !isVisibleHere() || assembleBusy) return;
    assembleBusy = true;
    dogs.forEach(cancelPlayFight);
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

    // Keep Main animal's outfit untouched; if Follow Main Costume is ON, match main's costume instead of randomizing!
    var vilPool = shuffleArr(VILLAIN_KEYS.filter(function (k) { return k !== mainCur; }));
    var assigned = dogs.map(function (dd, idx) {
      if (idx === 0 || P.followMainCostume) return mainCur;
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

  // ---------- Ball & Treats (Full Physics + Upward Off-Screen Sky Tracker) ----------
  var AUTO_BALL_IDLE_MS = 15 * 60000;
  var ball = { x: 68, y: 0, vx: 0, vy: 0, rot: 0, omega: 0, sx: 1, sy: 1, peakY: 0, mode: 'rest', fetchToken: 0, fetchTimer: 0, fetcher: null, chasers: [], fetchHome: 68, thrownAt: 0, restSince: 0, hitCd: 0, autoApproach: false, autoApproachAt: 0, nextAutoAt: 0 };
  var ballSkyBadge = el('div', { cls: 'pupSkyBadge ball' });
  fx.appendChild(ballSkyBadge);
  var items = [];
  function floorY(px) { return window.innerHeight - 6 - floorOffsetAt(px === undefined ? ball.x : px); }
  function computeThrowVel(hist, nowRel, scale, maxVx, maxVy) {
    var recent = hist.filter(function (pt) { return nowRel - pt[0] <= 120; });
    if (recent.length < 2) return { vx: 0, vy: 0 };
    var a = recent[0], b = recent[recent.length - 1];
    var dtAll = Math.max(14, b[0] - a[0]) / 1000;
    var vxAll = (b[1] - a[1]) / dtAll;
    var vyAll = -(b[2] - a[2]) / dtAll;
    var prev = recent[recent.length - 2];
    var dtLast = Math.max(10, b[0] - prev[0]) / 1000;
    var vxLast = (b[1] - prev[1]) / dtLast;
    var vyLast = -(b[2] - prev[2]) / dtLast;
    var vx = (vxAll * 0.55 + vxLast * 0.45) * scale;
    var vy = (vyAll * 0.55 + vyLast * 0.45) * scale;
    return {
      vx: Math.max(-maxVx, Math.min(maxVx, vx)),
      vy: Math.max(-maxVy, Math.min(maxVy, vy))
    };
  }
  function placeToy() {
    var sx = ball.sx || 1, sy = ball.sy || 1;
    var screenTop = floorY() - 20 - ball.y;
    toy.style.transform = 'translate(' + (ball.x - 10).toFixed(1) + 'px,' + screenTop.toFixed(1) + 'px) rotate(' + (ball.rot || 0).toFixed(1) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
    if (ball.mode !== 'carried' && screenTop < -16) {
      var bx = Math.max(46, Math.min(W() - 46, ball.x));
      var meters = Math.max(0.1, (-screenTop) / 160).toFixed(1);
      ballSkyBadge.textContent = '▲ 🎾 ' + meters + 'm';
      ballSkyBadge.style.left = bx.toFixed(1) + 'px';
      ballSkyBadge.classList.add('show');
    } else {
      ballSkyBadge.classList.remove('show');
    }
  }

  function isChasingBall(d) {
    return !!(d && (d === ball.fetcher || (ball.chasers && ball.chasers.indexOf(d) >= 0)));
  }

  function removeBallChaser(d) {
    if (!d) return;
    if (ball.chasers && ball.chasers.length) {
      var idx = ball.chasers.indexOf(d);
      if (idx >= 0) ball.chasers.splice(idx, 1);
    }
    if (ball.fetcher === d) {
      if (ball.mode === 'carried' || ball.autoApproach || !ball.chasers || !ball.chasers.length) {
        abandonBall();
      } else {
        ball.fetcher = ball.chasers[0] || null;
      }
    }
  }

  function abandonBall(msg) {
    clearTimeout(ball.fetchTimer); ball.fetchTimer = 0; ball.fetchToken++;
    var fd = ball.fetcher || dog;
    var allChasers = (ball.chasers || []).slice();
    if (fd && allChasers.indexOf(fd) < 0) allChasers.push(fd);
    if (ball.mode === 'carried') {
      ball.mode = 'rest'; toy.classList.remove('carried');
      if (fd) {
        fd.carrying = false; fd.mouth = fd.baseMouth || '';
        ball.x = Math.max(16, Math.min(W() - 16, fd.centerX() + fd.face * fd.W * .5));
        ball.y = 0; placeToy();
      }
    }
    allChasers.forEach(function (ch) {
      if (ch && !ch.dangling && !ch.tugging) {
        ch.goal = null; ch.goalY = null; ch.onArrive = null; ch.hold = false; ch.until = 0;
        if (ch === fd && msg) ch.say(msg, 1800);
      }
    });
    ball.fetcher = null;
    ball.chasers = [];
    ball.autoApproach = false;
    ball.autoApproachAt = 0;
    ball.restSince = 0;
    if (P.autoBall) ball.nextAutoAt = performance.now() + AUTO_BALL_IDLE_MS;
  }

  function canPetFly(d) {
    if (!d || !d.hero || !SUPER_OUTFITS[d.hero]) return false;
    var so = SUPER_OUTFITS[d.hero];
    return !!(so.fly || (d.altForm && so.altMode === 'plane'));
  }

  function completeBallCatch(fd, token, homeX, wasMidAir) {
    if (!fd || ball.fetchToken !== token || ball.mode === 'carried' || ball.mode === 'held') return;
    clearTimeout(ball.fetchTimer); ball.fetchTimer = 0; ball.restSince = 0;
    var losers = (ball.chasers || []).filter(function (o) { return o && o !== fd; });
    var hadRace = losers.length > 0;
    ball.fetcher = fd;
    ball.chasers = [];
    ball.mode = 'carried'; ball.vx = 0; ball.vy = 0; ball.omega = 0; ball.peakY = 0;
    toy.classList.add('carried');
    fd.carrying = true; fd.mouth = 'ball'; fd.paint();
    var dropX = Math.max(16, Math.min(W() - fd.W - 16, (homeX === undefined ? fd.x : homeX) - fd.W / 2));

    // Other racers react to losing the sprint!
    losers.forEach(function (loser, li) {
      if (!loser || loser.dangling || loser.tugging || loser.suitBusy) return;
      loser.goal = null; loser.goalY = null; loser.onArrive = null; loser.hold = false; loser.tilt = 0;
      if (loser.flying && !canPetFly(loser)) { loser.flying = false; loser.y = 0; }
      loser.face = fd.centerX() >= loser.centerX() ? 1 : -1;
      loser.act(li % 2 === 0 ? 'sit' : 'bow', rnd(1100, 1700));
      if (li < 2) {
        loser.say(pick(['Hey, my turn! 😤', 'So close!! 🎾', 'Next time! 🐾', 'No fair! 😜', 'Rematch!! 💥']), 1600);
      }
    });

    function dropOffBall() {
      if (ball.fetchToken !== token) return;
      clearTimeout(ball.fetchTimer); ball.fetchTimer = 0; ball.fetcher = null; ball.chasers = []; ball.restSince = 0;
      fd.carrying = false; fd.mouth = fd.baseMouth || ''; toy.classList.remove('carried');
      fd.tilt = 0;
      if (fd.flying) {
        fd.y = 0;
        if (!canPetFly(fd)) fd.flying = false;
      }
      ball.x = Math.max(10, Math.min(W() - 10, fd.centerX() + fd.face * fd.W * .55));
      ball.y = 0; ball.mode = 'rest'; placeToy();
      if (P.autoBall) ball.nextAutoAt = performance.now() + AUTO_BALL_IDLE_MS;
      fd.act('sit look', 1800);
      fd.say(wasMidAir ? 'Sky catch! Again! 🎾' : (hadRace ? 'I won! Again! 🏆🎾' : 'Again!'));
      fd.love(2); P.happy = Math.min(100, P.happy + 6); played(2);
    }

    if (wasMidAir || fd.flying) {
      if (wasMidAir) {
        shockwave(fd.centerX(), fd.screenCenterY(), '#38bdf8', 115);
        sparkBurst(fd.centerX(), fd.screenCenterY(), ['#fde047', '#38bdf8', '#ffffff'], 18, 85);
        fd.say(hadRace ? 'Sky catch! First!! 🏆🎾' : 'Mid-air catch!! 🎾✨', 1700);
        sound('chime');
      } else if (hadRace) {
        fd.say(pick(['Got it first! 🏆🎾', 'I win!! 🎾', 'Mine!! 🏆']), 1600);
        sound('chime');
      }
      fd.flying = true;
      fd.flyTo(dropX, 0, 250, dropOffBall);
    } else {
      if (hadRace) {
        fd.say(pick(['Got it first! 🏆🎾', 'I win!! 🎾', 'Mine!! 🏆']), 1600);
        fd.hop(260);
        sound('chime');
      }
      fd.goTo(dropX, 230, dropOffBall);
    }
  }

  function chaseBall(fd, homeX, isAuto) {
    if (P.focusMode === 'focus') { start(); return; }
    var racers = [];
    if (dogs.length > 1) {
      dogs.forEach(function (dd) {
        if (!dd || dd.dangling || dd.tugging || dd.suitBusy || dd.swinging || dd.thrown || dd.carrying) return;
        cancelPlayFight(dd);
        racers.push(dd);
      });
    }
    if (!racers.length && fd && !fd.dangling && !fd.tugging && !fd.suitBusy) {
      cancelPlayFight(fd);
      racers.push(fd);
    }
    if (!racers.length) { start(); return; }

    var token = ++ball.fetchToken;
    ball.chasers = racers;
    ball.fetcher = (fd && racers.indexOf(fd) >= 0) ? fd : racers[0];
    ball.autoApproach = false;
    ball.autoApproachAt = 0;
    ball.fetchHome = homeX;
    ball.restSince = 0;
    clearTimeout(ball.fetchTimer); ball.fetchTimer = 0;

    var isRace = racers.length > 1;
    var raceLines = ['Mine!! 🎾', 'Race ya!! 🏃', 'I got it!! 🎾', 'First!! ⚡', 'Outta my way! 🐾'];
    var flyRaceLines = ['Aerial race!! ✈️🎾', 'Sky catch is MINE!! 🚀🎾', 'First in the sky!! ⚡🎾'];

    racers.forEach(function (r, ri) {
      r.follow = false; r.petting = false; r.suitBusy = false;
      var aerial = canPetFly(r);
      var spdBoost = isRace ? rnd(0.92, 1.16) : 1;
      if (aerial) {
        r.flying = true;
        if (!isAuto || isRace) {
          if (ri === 0) r.say(isRace ? pick(flyRaceLines) : (ball.vy > 1150 ? 'Sky catch incoming!! 🚀🎾' : 'Aerial fetch!! ✈️🎾'), 1800);
          else if (ri < 3) r.say(pick(flyRaceLines), 1600);
        }
        if (ri === 0) sound(spMetaOf(r.species).snd);
        var chaseSpd = Math.max(430, Math.min(660, (Math.hypot(ball.vx, ball.vy) * 0.55 + 340) * spdBoost));
        r.flyTo(
          function () { return Math.max(0, Math.min(W() - r.W, ball.x - r.W / 2)); },
          function () { return Math.max(0, Math.min(H() - r.H - 12 - floorOffsetAt(ball.x), ball.y)); },
          chaseSpd,
          function fetchFly() {
            if (ball.fetchToken !== token) return;
            if (ball.mode === 'held') { abandonBall('Hey, throw it!'); return; }
            if (ball.mode === 'rest') { completeBallCatch(r, token, homeX, false); }
          }
        );
      } else {
        r.flying = false; r.goalY = null; r.tilt = 0;
        if (!isAuto || isRace) {
          if (ri === 0) r.say(isRace ? pick(raceLines) : (ball.vy > 1150 ? 'Whoa! High ball!! ☁️🎾' : 'Ball!!'), 1700);
          else if (ri < 3) r.say(pick(raceLines), 1500);
        }
        if (ri === 0) sound(spMetaOf(r.species).snd);
        var baseSpd = r.species === 'tortoise' && !r.hero ? 245 : 325;
        var runSpd = baseSpd * spdBoost;
        r.goTo(function () { return Math.max(0, Math.min(W() - r.W, ball.x - r.W / 2)); }, runSpd, function fetchIt() {
          if (ball.fetchToken !== token) return;
          if (ball.mode === 'held') { abandonBall('Hey, throw it!'); return; }
          if (ball.mode === 'rest') { completeBallCatch(r, token, homeX, false); }
        }, isRace ? 'run zoom' : 'run');
      }
    });
    start();
  }

  // ---------- Multi-Pet Play Together (Play-Fighting / Hitting + Tag Chase!) ----------
  var nextSocialPlayAt = 0;

  function cancelPlayFight(d) {
    if (!d || !d.fightSession) return;
    var sess = d.fightSession;
    sess.active = false;
    if (sess.timers) {
      sess.timers.forEach(function (tid) { clearTimeout(tid); });
      sess.timers = [];
    }
    [sess.a, sess.b].forEach(function (p) {
      if (!p) return;
      p.fighting = null;
      p.fightSession = null;
      if (!p.dangling && !p.tugging && !p.suitBusy) {
        p.goal = null; p.goalY = null; p.onArrive = null; p.hold = false; p.until = 0; p.tilt = 0;
      }
    });
  }

  function isPetFreeForSocial(dd) {
    return !!(dd && !dd.dangling && !dd.tugging && !dd.petting && !dd.follow && !dd.suitBusy && !dd.swinging && !dd.thrown && !dd.carrying && !dd.fighting && !isChasingBall(dd));
  }

  function startPlayFight(a, b) {
    if (!a || !b || a === b || !isVisibleHere() || reduced || isCalmHere() || P.focusMode === 'focus' || assembleBusy || laserOn) return false;
    if (!isPetFreeForSocial(a) || !isPetFreeForSocial(b)) return false;

    var sess = { a: a, b: b, active: true, timers: [] };
    a.fightSession = sess; b.fightSession = sess;
    a.fighting = b; b.fighting = a;
    a.follow = false; b.follow = false; a.petting = false; b.petting = false;
    a.hold = true; b.hold = true;

    function sched(fn, ms) {
      var tid = setTimeout(function () {
        if (!sess.active) return;
        if (dogs.indexOf(a) < 0 || dogs.indexOf(b) < 0) { cancelPlayFight(a); return; }
        fn();
      }, ms);
      sess.timers.push(tid);
      return tid;
    }

    var leftPet = a.x <= b.x ? a : b;
    var rightPet = leftPet === a ? b : a;
    var meetX = Math.max(100, Math.min(W() - 100, (a.centerX() + b.centerX()) / 2));
    var gap = Math.max(34, (leftPet.W + rightPet.W) * 0.36);
    var lx = Math.max(12, Math.min(W() - leftPet.W - gap - 12, meetX - gap - leftPet.W / 2));
    var rx = Math.max(lx + leftPet.W * 0.65, Math.min(W() - rightPet.W - 12, meetX + gap - rightPet.W / 2));

    a.say(pick(['Hey! Wanna spar? 🥊', 'Fight me! 💥', 'Come at me! 🐾', 'Play fight!! 🥊']), 1500);
    sched(function () {
      b.say(pick(['Bring it!! 😤', 'Oh it’s ON! 🥊', 'You’re on! 🐾', 'Try me!! 💥']), 1500);
    }, 260);

    var clashStarted = false;
    var arrived = 0;
    function beginClash() {
      if (clashStarted || !sess.active) return;
      clashStarted = true;
      [a, b].forEach(function (p) {
        p.goal = null; p.goalY = null; p.onArrive = null; p.flying = false; p.y = 0; p.tilt = 0; p.hold = true;
      });
      var rounds = Math.floor(rnd(3, 6));
      var anyHero = !!(a.hero || b.hero);
      for (var ri = 0; ri < rounds; ri++) {
        (function (rIdx) {
          sched(function () {
            var att = (rIdx % 2 === 0) ? a : b;
            var def = (att === a) ? b : a;
            var dir = def.centerX() >= att.centerX() ? 1 : -1;
            att.face = dir; def.face = -dir;

            // Lunge forward & smack!
            var lungeX = Math.max(8, Math.min(W() - att.W - 8, def.x - dir * (att.W * 0.56)));
            att.x = lungeX;
            att.sx = 1.26; att.sy = 0.8;
            att.hop(240);
            att.set(rIdx % 2 === 0 ? 'bow' : 'dig');

            var ix = (att.centerX() + def.centerX()) / 2;
            var iy = Math.min(att.screenCenterY(), def.screenCenterY());

            // Knockback & squash on hit!
            def.vx = dir * rnd(185, 295);
            def.vy = rnd(195, 290);
            def.sx = 0.78; def.sy = 1.26;
            def.tilt = dir * 18;
            if (rIdx === rounds - 1) def.once(Math.random() < 0.5 ? 'roll' : 'spin');

            sound(anyHero ? pick(['clang', 'snikt', 'smash']) : pick(['crunch', 'squeak', spMetaOf(att.species).snd]));
            sparkBurst(ix, iy, anyHero ? ['#facc15', '#38bdf8', '#ef4444', '#ffffff'] : ['#facc15', '#fb923c', '#ffffff'], 15, 75);
            shockwave(ix, iy, anyHero ? '#facc15' : '#fb923c', 82);
            if (rIdx === rounds - 1 || (anyHero && rIdx === 0)) {
              comicPop(pick(['BONK!', 'POW!', 'WHACK!', 'BAM!', 'BOOP!']), ix, Math.max(60, iy - 46), '#fde047', '#9a3412');
            }
            att.say(pick(['Bonk! 🐾', 'Pow! 💥', 'Boop! 🥊', 'Take that! 😜', 'Whack! 💥']), 1050);
            sched(function () {
              def.say(pick(['Hey!! 😤', 'Oof! 💫', 'My turn! 🥊', 'Ow! 🐾', 'Haha! 💥']), 1050);
            }, 130);
          }, rIdx * 500);
        })(ri);
      }

      // Finish & make up with hearts!
      sched(function () {
        a.face = b.centerX() >= a.centerX() ? 1 : -1;
        b.face = -a.face;
        a.love(2); b.love(2);
        a.say(pick(['Haha truce! ♥', 'Good match! 🐾', 'Besties! ♥']), 1800);
        sched(function () {
          b.say(pick(['Rematch later! 😄', 'Haha GG! ♥', 'Friends! 🐾']), 1800);
        }, 220);
        a.fighting = null; b.fighting = null;
        a.fightSession = null; b.fightSession = null;
        sess.active = false;
        a.act('sit', 1400); b.act('sit', 1400);
        played(1);
      }, rounds * 500 + 480);
    }

    function onReachMeet() {
      arrived++;
      if (arrived >= 2) beginClash();
    }

    if (leftPet.flying) leftPet.flyTo(lx, 0, 320, onReachMeet);
    else leftPet.goTo(lx, rnd(280, 340), onReachMeet, 'run zoom');

    if (rightPet.flying) rightPet.flyTo(rx, 0, 320, onReachMeet);
    else rightPet.goTo(rx, rnd(280, 340), onReachMeet, 'run zoom');

    sched(beginClash, 2600);
    start();
    return true;
  }

  function startPlayTag(chaser, runner) {
    if (!chaser || !runner || chaser === runner || !isVisibleHere() || reduced || isCalmHere() || P.focusMode === 'focus' || assembleBusy || laserOn) return false;
    if (!isPetFreeForSocial(chaser) || !isPetFreeForSocial(runner)) return false;

    var sess = { a: chaser, b: runner, active: true, timers: [] };
    chaser.fightSession = sess; runner.fightSession = sess;
    chaser.fighting = runner; runner.fighting = chaser;
    chaser.follow = false; runner.follow = false; chaser.petting = false; runner.petting = false;
    chaser.flying = false; runner.flying = false; chaser.y = 0; runner.y = 0;

    function sched(fn, ms) {
      var tid = setTimeout(function () {
        if (!sess.active) return;
        if (dogs.indexOf(chaser) < 0 || dogs.indexOf(runner) < 0) { cancelPlayFight(chaser); return; }
        fn();
      }, ms);
      sess.timers.push(tid);
    }

    var farX = runner.x < W() * 0.5 ? rnd(W() * 0.62, Math.max(W() * 0.68, W() - runner.W - 36)) : rnd(36, Math.max(70, W() * 0.32));
    runner.say(pick(['Catch me!! 😜', 'Can’t catch me! 🏃', 'Race!! 🐾']), 1800);
    chaser.say(pick(['Tag! You’re it! 🏃', 'Wait up!! 🐾', 'Gonna getcha! 😜']), 1800);
    sound(spMetaOf(chaser.species).snd);

    runner.goTo(farX, 340, function () {
      if (!sess.active) return;
      runner.face = chaser.centerX() >= runner.centerX() ? 1 : -1;
      runner.hop(300);
    }, 'run zoom');

    var tagged = false;
    function finishTag() {
      if (tagged || !sess.active) return;
      tagged = true;
      var ix = (chaser.centerX() + runner.centerX()) / 2;
      var iy = runner.screenCenterY();
      sparkBurst(ix, iy, ['#fde047', '#38bdf8', '#ffffff'], 12, 60);
      sound('squeak');
      runner.hop(320); chaser.hop(280);
      chaser.say('Tag!! Boop! 🐾', 1500);
      runner.say('Haha got me! ♥', 1500);
      chaser.love(2); runner.love(2);
      chaser.fighting = null; runner.fighting = null;
      chaser.fightSession = null; runner.fightSession = null;
      sess.active = false;
      chaser.act('bow', 1000); runner.act('bow', 1000);
      played(1);
    }

    chaser.goTo(function () { return Math.max(0, Math.min(W() - chaser.W, runner.x)); }, 370, function () {
      if (Math.abs(chaser.centerX() - runner.centerX()) < Math.max(54, (chaser.W + runner.W) * 0.55)) finishTag();
    }, 'run zoom');

    sched(finishTag, 2600);
    start();
    return true;
  }

  function triggerPlayFightNow() {
    if (dogs.length < 2) {
      var adOnly = activeDog();
      if (adOnly) adOnly.say('Add a friend (+) to play together! 🐾', 2200);
      return;
    }
    var a = activeDog() || dogs[0];
    var others = dogs.filter(function (dd) { return dd && dd !== a; });
    if (!others.length) return;
    var b = pick(others);
    cancelPlayFight(a); cancelPlayFight(b);
    removeBallChaser(a); removeBallChaser(b);
    a.suitBusy = false; b.suitBusy = false; a.hold = false; b.hold = false; a.thrown = false; b.thrown = false;
    startPlayFight(a, b);
    nextSocialPlayAt = performance.now() + rnd(18000, 30000);
  }

  function kickAutoBall(pd, token) {
    if (!pd || ball.fetchToken !== token || !ball.autoApproach || ball.mode !== 'rest') return;
    ball.autoApproach = false;
    ball.autoApproachAt = 0;
    var nowKick = performance.now();
    var kickDir = ball.x < W() * 0.28 ? 1 : (ball.x > W() * 0.72 ? -1 : (Math.random() < 0.5 ? 1 : -1));
    ball.mode = 'fly';
    ball.vx = kickDir * rnd(300, 680);
    ball.vy = rnd(600, 1020);
    ball.omega = ball.vx * 2.5;
    ball.peakY = 0;
    ball.sx = 1.28; ball.sy = 0.74;
    ball.thrownAt = nowKick;
    ball.hitCd = nowKick + 260;
    pd.face = kickDir;
    pd.flying = false; pd.y = 0; pd.tilt = 0;
    pd.sx = 1.16; pd.sy = 0.86;
    pd.hop(280);
    sound('crunch');
    sparkBurst(ball.x, floorY(ball.x) - 10, ['#fde047', '#ffffff'], 10, 52);
    pd.say(pick(['Boop! 🎾', 'Boink! 🎾', 'Wheee! 🎾', 'Catch! 🎾']), 1400);
    chaseBall(pd, pd.centerX(), true);
  }

  function startAutoBallPlay(pd, now) {
    if (!pd || ball.mode !== 'rest' || ball.fetcher) return;
    var token = ++ball.fetchToken;
    ball.fetcher = pd;
    ball.autoApproach = true;
    ball.autoApproachAt = now;
    ball.restSince = 0;
    ball.nextAutoAt = now + AUTO_BALL_IDLE_MS;
    clearTimeout(ball.fetchTimer); ball.fetchTimer = 0;

    pd.follow = false; pd.petting = false; pd.suitBusy = false;
    pd.say(pick(['Ooh, ball! 🎾', 'Ball time! 🎾', 'Play time! 🎾']), 1500);
    var targetXFn = function () { return Math.max(0, Math.min(W() - pd.W, ball.x - pd.W / 2)); };
    var onReach = function () { kickAutoBall(pd, token); };
    if (pd.flying) {
      pd.flyTo(targetXFn, 0, 300, onReach);
    } else {
      var runSpd = pd.species === 'tortoise' && !pd.hero ? 220 : 280;
      pd.goTo(targetXFn, runSpd, onReach);
    }
    start();
  }

  function dropItem(kind, x, sp) {
    var icon = sp === 'cat' ? '🐟' : sp === 'monkey' ? '🍌' : sp === 'elephant' ? '🥜' : sp === 'tortoise' ? '🥬' : sp === 'dino' ? '🍗' : sp === 'cdino' ? '🍉' : '🦴';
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
        cancelPlayFight(dd); removeBallChaser(dd);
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
    if (d.suitBusy || d.swinging || d.fighting || isChasingBall(d) || assembleBusy) return;
    if (d.main && playEvent(d)) return;
    var w = W(), h = hourNow(), calm = isCalmHere(), happy = P.happy;
    d.goal = null; d.goalY = null; d.hold = false; d.offOk = false;
    if (d.hidden) d.hidden = false;
    if (P.focusMode === 'focus') {
      d.flying = false; d.y = 0; d.act('nap', 8000);
      return;
    }

    // TRANSFORMERS: PRIME VEHICLE / PLANE ALT-MODE CRUISING!
    if (d.altForm && d.hero && SUPER_OUTFITS[d.hero] && SUPER_OUTFITS[d.hero].tfp && !calm && !reduced) {
      var tfMeta = SUPER_OUTFITS[d.hero];
      if (tfMeta.altMode === 'plane') {
        var goRightJet = d.x < w * 0.5;
        var jx = goRightJet ? rnd(w * 0.68, Math.max(w * 0.72, w - d.W - 40)) : rnd(40, Math.max(80, w * 0.28));
        var jy = rnd(H() * 0.28, Math.max(150, H() * 0.76));
        d.flyTo(jx, jy, rnd(88, 138), function () {
          d.until = performance.now() + rnd(900, 1900);
        });
        return;
      } else {
        d.flying = false; d.y = 0;
        var cr = Math.random();
        if (cr < 0.76) {
          var cxTarget = rnd(16, Math.max(60, w - d.W - 16));
          d.goTo(cxTarget, rnd(290, 440), function () {
            d.set('sit');
            d.until = performance.now() + rnd(900, 2200);
          }, 'run zoom');
        } else {
          d.act('sit', rnd(1400, 2600));
        }
        return;
      }
    }

    // FLYING HEROES & VILLAINS — Slow, graceful scenic cruise across the screen!
    if (d.hero && SUPER_OUTFITS[d.hero] && SUPER_OUTFITS[d.hero].fly && !calm && !reduced) {
      var fr = Math.random();
      if (fr < 0.78) {
        var goRightFly = d.x < w * 0.5;
        var tx = goRightFly ? rnd(w * 0.66, Math.max(w * 0.7, w - d.W - 40)) : rnd(40, Math.max(80, w * 0.3));
        var ty = rnd(H() * 0.24, Math.max(130, H() * 0.76));
        d.flyTo(tx, ty, rnd(58, 104), function () { d.until = performance.now() + rnd(1100, 2400); });
        return;
      } else if (fr < 0.9) {
        d.flying = true; d.set('look'); d.until = performance.now() + rnd(1600, 2800);
        if (Math.random() < 0.22) triggerSuperPower(d);
        return;
      } else {
        d.flyTo(rnd(50, Math.max(80, w - d.W - 50)), 0, 125, function () {
          d.flying = false; d.tilt = 0;
          shockwave(d.centerX(), H() - 12 - floorOffsetAt(d.centerX()), '#38bdf8', 90);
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
    var mult = (happy < 30 ? .7 : 1) * (d.antMode === 'tiny' ? 1.45 : 1) * (d.species === 'tortoise' && !d.hero ? .62 : 1);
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
      var skyCapBall = Math.max(2400, H() * 4.2);
      ball.vy -= 1950 * dt;
      ball.vx *= Math.pow(0.95, dt);
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      if (ball.y > ball.peakY) ball.peakY = ball.y;

      // Soft stratosphere cap — NO ceiling wall, freely arcs above top of screen and returns!
      if (ball.y > skyCapBall) {
        ball.y = skyCapBall;
        if (ball.vy > 0) ball.vy = 0;
      }

      ball.sx += (1 - ball.sx) * Math.min(1, dt * 16);
      ball.sy += (1 - ball.sy) * Math.min(1, dt * 16);

      if (ball.y > 1) {
        ball.rot = (ball.rot || 0) + (ball.omega || ball.vx * 2.8) * dt;
      } else {
        ball.omega = ball.vx * 5.73;
        ball.rot = (ball.rot || 0) + ball.omega * dt;
      }

      if (ball.peakY > H() + 60 && ball.vy < -650 && ball.y < H() - 20 && ball.y > 20 && Math.random() < 0.45) {
        spawnTrail(ball.x, floorY() - 10 - ball.y, '#fef08a');
      }

      // Left & right wall bounces (even while above viewport so ball always returns in view)
      if (ball.x < 10) {
        ball.x = 10;
        var bWallL = Math.abs(ball.vx);
        ball.vx = bWallL * 0.78;
        ball.omega = -ball.omega * 0.65 + ball.vy * 0.4;
        ball.sx = 0.74; ball.sy = 1.26;
        if (bWallL > 220 && ball.y < H()) { spawnTrail(8, floorY() - 10 - ball.y, '#cbd5e1'); sound('crunch'); }
      } else if (ball.x > w - 10) {
        ball.x = w - 10;
        var bWallR = Math.abs(ball.vx);
        ball.vx = -bWallR * 0.78;
        ball.omega = -ball.omega * 0.65 - ball.vy * 0.4;
        ball.sx = 0.74; ball.sy = 1.26;
        if (bWallR > 220 && ball.y < H()) { spawnTrail(w - 8, floorY() - 10 - ball.y, '#cbd5e1'); sound('crunch'); }
      }

      // Elastic Ball-to-Pet Collision (pets boink / headbutt bouncing & thrown balls back up!)
      if (now > (ball.hitCd || 0) && ball.y < H() + 20) {
        var bScrY = floorY(ball.x) - 10 - ball.y;
        for (var bi = 0; bi < dogs.length; bi++) {
          var pd = dogs[bi];
          if (!pd || pd.dangling || pd.suitBusy) continue;
          var pdChasing = isChasingBall(pd);
          if (pdChasing) {
            if (pd.flying && (now - (ball.thrownAt || 0)) > 200) continue;
            if (!pd.flying && ball.y < 18 && Math.abs(ball.vy) < 140 && Math.abs(ball.vx) < 180) continue;
          }
          var dxB = ball.x - pd.centerX();
          var dyB = bScrY - pd.screenCenterY();
          var hitRx = pd.W * 0.48 + 11, hitRy = pd.H * 0.48 + 11;
          var normD = Math.hypot(dxB / hitRx, dyB / hitRy);
          var petRunVx = (pd.goal !== null && !pd.flying && (pd.cls.indexOf('run') >= 0 || pd.cls.indexOf('walk') >= 0)) ? pd.face * (pd.speed || 0) : (pd.vx || 0);
          if (normD < 1 && (Math.hypot(ball.vx, ball.vy) > 150 || Math.hypot(petRunVx, pd.vy) > 150)) {
            ball.hitCd = now + 180;
            var distB = Math.max(1, Math.hypot(dxB, dyB));
            var nx = dxB / distB;
            var nyUp = -(dyB / distB);
            var relSpd = Math.hypot(ball.vx - petRunVx, ball.vy - pd.vy);
            var kick = Math.max(320, relSpd * 0.85);
            ball.vx = nx * kick + petRunVx * 0.45;
            ball.vy = Math.max(dyB <= 4 ? 420 : 280, nyUp * kick + pd.vy * 0.45);
            ball.omega = (ball.vx >= 0 ? 1 : -1) * Math.min(1200, relSpd * 1.15);
            ball.sx = 1.28; ball.sy = 0.74;
            sound('crunch');
            sparkBurst(ball.x, bScrY, ['#fde047', '#ffffff'], 10, 52);
            if (!pd.flying && !pd.swinging) {
              pd.sx = 1.16; pd.sy = 0.86;
              if (Math.abs(ball.vy) > 380) {
                if (!pdChasing) pd.vx = (pd.vx || 0) - nx * 160;
                if (pd.y === 0) pd.vy = Math.max(pd.vy, 230);
                pd.say(pick(['Bonk! 🎾', 'Boop!', 'Boink! 🎾', 'Heads up!']), 1100);
              }
            }
            break;
          }
        }
      }

      // Floor bounce, spin-coupled restitution & realistic rolling friction
      if (ball.y <= 0) {
        ball.y = 0;
        var bImp = Math.abs(ball.vy);
        if (bImp > 85) {
          var restit = ball.peakY > H() + 80 ? 0.74 : 0.72;
          ball.vy = bImp * restit;
          ball.vx = ball.vx * 0.89 + (ball.omega || 0) * 0.04;
          ball.omega = ball.vx * 5.2;
          var sq = Math.min(0.36, bImp / 2400);
          ball.sx = 1 + sq; ball.sy = 1 - sq;
          if (bImp > 220) spawnTrail(ball.x, floorY() - 2, '#cbd5e1');
          if (bImp > 850 && ball.peakY > H() + 80) {
            sparkBurst(ball.x, floorY() - 4, ['#fde047', '#cbd5e1', '#ffffff'], 12, 65);
            ball.peakY = 0;
          }
          if (bImp > 320) sound('crunch');
        } else {
          ball.vy = 0;
          ball.peakY = 0;
          ball.vx *= Math.pow(0.45, dt);
          var rollFric = 130 * dt;
          if (Math.abs(ball.vx) <= rollFric) ball.vx = 0;
          else ball.vx -= Math.sign(ball.vx) * rollFric;
        }
      }
      if (ball.y === 0 && ball.vy === 0 && Math.abs(ball.vx) < 8) {
        ball.mode = 'rest';
        ball.vx = 0;
        ball.vy = 0;
        ball.omega = 0;
        ball.sx = 1; ball.sy = 1; ball.peakY = 0;
        if (P.autoBall && !ball.fetcher) ball.nextAutoAt = now + AUTO_BALL_IDLE_MS;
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
    if (P.autoBall && !reduced && !isCalmHere() && P.focusMode !== 'focus' && !assembleBusy && !laserOn) {
      if (ball.mode === 'rest' && !ball.fetcher && (!ball.chasers || !ball.chasers.length)) {
        if (!ball.nextAutoAt) {
          ball.nextAutoAt = now + AUTO_BALL_IDLE_MS;
        } else if (now >= ball.nextAutoAt) {
          var avail = dogs.filter(function (dd) {
            return isPetFreeForSocial(dd);
          });
          if (avail.length) {
            var ad = activeDog();
            var chosen = (ad && avail.indexOf(ad) >= 0 && (avail.length === 1 || Math.random() < 0.65)) ? ad : pick(avail);
            startAutoBallPlay(chosen, now);
          } else {
            ball.nextAutoAt = now + 4000;
          }
        }
      }
    }

    // Autonomous Multi-Pet Play Together (Play-Fighting / Hitting + Tag Chase when 2+ pets!)
    if (dogs.length >= 2 && !reduced && !isCalmHere() && P.focusMode !== 'focus' && !assembleBusy && !laserOn && !ball.fetcher && (!ball.chasers || !ball.chasers.length)) {
      if (!nextSocialPlayAt) {
        nextSocialPlayAt = now + rnd(9000, 16000);
      } else if (now >= nextSocialPlayAt) {
        var freePets = dogs.filter(isPetFreeForSocial);
        if (freePets.length >= 2) {
          var pA = pick(freePets);
          var restPets = freePets.filter(function (dd) { return dd !== pA; });
          var pB = pick(restPets);
          if (Math.random() < 0.65) startPlayFight(pA, pB);
          else startPlayTag(pA, pB);
          nextSocialPlayAt = now + rnd(18000, 32000);
        } else {
          nextSocialPlayAt = now + 5000;
        }
      }
    }

    stepCat(dt);
    dogs.forEach(function (d) { stepDog(d, now, dt, w); });
    raf = requestAnimationFrame(step);
  }

  function stepDog(d, now, dt, w) {
    var prevDinoX = d.x;
    var wantDpi = displayScaleAt(d.centerX());
    var curDpi = d.dpiScale || 1;
    var sizeDirty = false;
    if (Math.abs(wantDpi - curDpi) > 0.01) {
      d.dpiScale = curDpi + (wantDpi - curDpi) * Math.min(1, dt * 8);
      sizeDirty = true;
    }
    if (Math.abs((d.targetScale || 1) - (d.scaleMult || 1)) > 0.01) {
      d.scaleMult += ((d.targetScale || 1) - (d.scaleMult || 1)) * Math.min(1, dt * 6);
      sizeDirty = true;
    }
    if (sizeDirty) d.size(d.basePct || P.size);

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

    // Smooth spring recovery for pet squash & stretch
    if (Math.abs((d.sx || 1) - 1) > 0.005 || Math.abs((d.sy || 1) - 1) > 0.005) {
      d.sx = (d.sx || 1) + (1 - (d.sx || 1)) * Math.min(1, dt * 13);
      d.sy = (d.sy || 1) + (1 - (d.sy || 1)) * Math.min(1, dt * 13);
    }

    // Gravity / Ballistic Toss Physics + Upward Off-Screen Launch + Pet/Ball Collisions!
    if (!d.dangling && !d.flying && (d.thrown || d.vy || d.vx || d.y > 0)) {
      if (d.pendingSmash && !d.smashDiving && d.vy < 40 && d.y > 80) {
        d.smashDiving = true; d.vy = -1480; d.vx *= 0.35; d.flag('air-dive', true);
        shockwave(d.centerX(), d.screenCenterY(), '#4ade80', 95);
      }
      var gAcc = d.smashDiving ? 2000 : (d.thrown ? 1850 : 1450);
      if (d.y > 0 || d.vy !== 0) {
        d.vy -= gAcc * dt;
        d.vx *= Math.pow(0.95, dt);
      }
      d.y += d.vy * dt;
      d.x += d.vx * dt;
      if (d.y > (d.peakY || 0)) d.peakY = d.y;

      // Soft upper stratosphere cap (NO ceiling wall — freely leaves top of screen!)
      var skyCapPet = Math.max(2200, H() * 3.8);
      if (d.y > skyCapPet) {
        d.y = skyCapPet;
        if (d.vy > 0) d.vy = 0;
      }

      if (d.pendingSmash && now - (d.trailT || 0) > 35) {
        d.trailT = now;
        spawnTrail(d.centerX(), d.screenCenterY(), d.smashDiving ? '#bef264' : '#22c55e');
      }

      if (d.thrown && (d.peakY || 0) > H() + 60 && d.vy < -650 && d.y < H() && d.y > 24 && now - (d.trailT || 0) > 40) {
        d.trailT = now;
        spawnTrail(d.centerX() + rnd(-16, 16), d.screenCenterY() - 10, '#e2e8f0');
      }

      if (d.thrown && d.y > 6) {
        if (Math.abs(d.omega || 0) > 25) {
          d.tilt = (d.tilt || 0) + d.omega * dt;
          d.omega *= Math.pow(0.88, dt);
        } else {
          var targetTilt = Math.max(-38, Math.min(38, -d.vy * 0.022 * d.face + d.vx * 0.015));
          d.tilt += (targetTilt - d.tilt) * Math.min(1, dt * 14);
        }
        var spdY = Math.abs(d.vy);
        if (spdY > 550) {
          var st = Math.min(0.18, (spdY - 550) / 3800);
          d.sx = 1 - st * 0.7; d.sy = 1 + st;
        }
      }

      // Left & right wall bounces (works even while soaring above screen so pet always returns in view)
      if (d.x < 0) {
        d.x = 0;
        var wImpL = Math.abs(d.vx);
        d.vx = wImpL * 0.66;
        d.vy *= 0.92;
        d.omega = -(d.omega || 0) * 0.65;
        if (wImpL > 90) d.face = 1;
        if (wImpL > 180) {
          d.sx = 0.78; d.sy = 1.22;
          if (d.y < H()) { spawnTrail(8, d.screenCenterY(), '#cbd5e1'); sound('squeak'); }
        }
      } else if (d.x > w - d.W) {
        d.x = w - d.W;
        var wImpR = Math.abs(d.vx);
        d.vx = -wImpR * 0.66;
        d.vy *= 0.92;
        d.omega = -(d.omega || 0) * 0.65;
        if (wImpR > 90) d.face = -1;
        if (wImpR > 180) {
          d.sx = 0.78; d.sy = 1.22;
          if (d.y < H()) { spawnTrail(w - 8, d.screenCenterY(), '#cbd5e1'); sound('squeak'); }
        }
      }

      // Thrown Pet-to-Ball Kick & Pet-to-Pet Playful Bump
      if (d.thrown && d.y < H() + 20) {
        if ((ball.mode === 'rest' || (ball.mode === 'fly' && now > (ball.hitCd || 0))) && Math.hypot(d.centerX() - ball.x, d.screenCenterY() - (floorY(ball.x) - 10 - ball.y)) < d.W * 0.58) {
          ball.hitCd = now + 180;
          ball.mode = 'fly';
          ball.vx = (d.vx || d.face * 260) * 1.15 + rnd(-120, 120);
          ball.vy = Math.max(460, Math.abs(d.vy) * 0.75 + 260);
          ball.omega = ball.vx * 1.4;
          sound('crunch');
          sparkBurst(ball.x, floorY() - 12, ['#fde047', '#ffffff'], 10, 55);
        }
        if (now > (d.bumpCd || 0) && Math.hypot(d.vx, d.vy) > 220) {
          for (var pi = 0; pi < dogs.length; pi++) {
            var ot = dogs[pi];
            if (!ot || ot === d || ot.dangling || ot.suitBusy || ot.y > H()) continue;
            var dxP = ot.centerX() - d.centerX(), dyP = ot.screenCenterY() - d.screenCenterY();
            if (Math.hypot(dxP, dyP) < (d.W + ot.W) * 0.36) {
              d.bumpCd = now + 260; ot.bumpCd = now + 260;
              var dirP = dxP >= 0 ? 1 : -1;
              ot.vx = dirP * Math.max(240, Math.abs(d.vx) * 0.65);
              ot.vy = Math.max(280, Math.abs(d.vy) * 0.42);
              ot.thrown = true; ot.flying = false; ot.goal = null; ot.goalY = null; ot.hold = false;
              ot.sx = 1.2; ot.sy = 0.82;
              d.vx = -dirP * Math.max(160, Math.abs(d.vx) * 0.45);
              d.vy = Math.max(200, Math.abs(d.vy) * 0.38);
              d.sx = 0.84; d.sy = 1.18;
              sound('squeak');
              ot.say(pick(['Boing!', 'Hey! 🐾', 'Oof!']), 1100);
              sparkBurst((d.centerX() + ot.centerX()) * 0.5, (d.screenCenterY() + ot.screenCenterY()) * 0.5, ['#fb923c', '#ffffff'], 10, 55);
              break;
            }
          }
        }
      }

      // Floor collision: elastic squash-and-stretch bounces + kinetic skidding friction
      if (d.y <= 0) {
        d.y = 0;
        if (d.pendingSmash) {
          var fu = !!d.isFollowUpSmash;
          d.pendingSmash = false; d.smashDiving = false; d.isFollowUpSmash = false; d.thrown = false; d.vy = 0; d.vx = 0; d.omega = 0; d.peakY = 0;
          hulkSmashImpact(d, fu);
        } else {
          var fImp = Math.abs(d.vy);
          if (fImp > 125) {
            var fromSky = (d.peakY || 0) > H() + 80;
            d.vy = fImp * 0.54;
            d.vx *= 0.80;
            d.omega = (d.omega || 0) * 0.42;
            var sqP = Math.min(0.36, fImp / 2300);
            d.sx = 1 + sqP; d.sy = 1 - sqP;
            d.flag('land-squash', true);
            setTimeout(function () { d.flag('land-squash', false); }, 140);
            if (fImp > 240) spawnTrail(d.centerX(), H() - 6, '#cbd5e1');
            if (fromSky && fImp > 780) {
              triggerScreenQuake();
              shockwave(d.centerX(), H() - 10, '#cbd5e1', 120);
              sparkBurst(d.centerX(), H() - 10, ['#cbd5e1', '#facc15', '#ffffff'], 16, 85);
              d.say(pick(['What a view!! ☁️', 'Sky pup!! 🚀', 'Wheeee!!']), 1600);
              d.oofed = true;
              d.peakY = 0;
              sound('smash');
            } else if (fImp > 520) {
              sound('squeak');
              if (d.thrown && !d.oofed) { d.oofed = true; d.say(pick(['Boing!', 'Whoa!', 'Oof!']), 1100); }
            }
          } else {
            d.vy = 0;
            d.omega = 0;
            d.peakY = 0;
            d.tilt = ((d.tilt % 360) + 540) % 360 - 180;
            d.vx *= Math.pow(0.24, dt);
            var skidDecel = 540 * dt;
            if (Math.abs(d.vx) <= skidDecel) d.vx = 0;
            else d.vx -= Math.sign(d.vx) * skidDecel;
            if (Math.abs(d.vx) > 35) {
              var skidTilt = -Math.sign(d.vx) * 11 * d.face;
              d.tilt += (skidTilt - d.tilt) * Math.min(1, dt * 16);
              if (now - (d.trailT || 0) > 60) { d.trailT = now; spawnTrail(d.centerX(), H() - 5, '#cbd5e1'); }
            } else {
              d.tilt *= 0.72;
            }
          }
          if (d.y === 0 && d.vy === 0 && Math.abs(d.vx) < 10) {
            d.vx = 0; d.vy = 0; d.omega = 0; d.peakY = 0;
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
      var tCol = (d.hero === 'ultron' || d.hero === 'scarletwitch' || d.hero === 'darkseid' || d.hero === 'falcon' || d.hero === 'carnage' || d.hero === 'starscream') ? '#ef4444' : (d.hero === 'doom' || d.hero === 'greenlantern') ? '#22c55e' : (d.hero === 'strange' || d.hero === 'shangchi' || d.hero === 'humantorch' || d.hero === 'ultbigchill') ? '#f97316' : (d.hero === 'galactus' || d.hero === 'megatron' || d.hero === 'soundwave') ? '#c026d3' : (d.hero === 'superman' || d.hero === 'cyborg' || d.hero === 'ultechoecho') ? '#38bdf8' : (Math.random() < 0.65 ? '#38bdf8' : '#fde047');
      spawnTrail(d.centerX() - d.face * 10, d.screenCenterY() + d.H * 0.42, tCol);
    }
    if (d.altForm && d.y === 0 && (d.cls.indexOf('run') >= 0 || d.cls.indexOf('walk') >= 0) && now - (d.trailT || 0) > 55) {
      d.trailT = now;
      var exCol = d.hero === 'bumblebee' ? '#facc15' : d.hero === 'arcee' ? '#f472b6' : d.hero === 'bulkhead' ? '#a3e635' : '#38bdf8';
      spawnTrail(d.centerX() - d.face * (d.W * 0.44), H() - 10, Math.random() < 0.55 ? exCol : '#cbd5e1');
      if (ball.mode === 'rest' && Math.abs(d.centerX() - ball.x) < d.W * 0.55) {
        ball.mode = 'fly';
        ball.vx = d.face * rnd(460, 760);
        ball.vy = rnd(580, 920);
        ball.omega = d.face * 920;
        sound('clang');
      }
    } else if ((d.hero === 'hulk' || d.antMode === 'giant' || d.hero === 'thanos' || d.hero === 'darkseid' || d.hero === 'doomsday' || d.hero === 'thing' || d.hero === 'surtur' || d.hero === 'venom' || d.hero === 'ulthumungousaur' || d.hero === 'ultspidermonkey' || d.hero === 'ultwaybig' || d.hero === 'optimus' || d.hero === 'bulkhead' || d.hero === 'megatron') && d.y === 0 && (d.cls === 'run' || d.cls === 'walk') && now - (d.trailT || 0) > 240) {
      d.trailT = now;
      spawnTrail(d.centerX(), H() - 6, d.hero === 'surtur' ? '#f97316' : '#94a3b8');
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
        var gYTarget = typeof d.goalY === 'function' ? d.goalY() : d.goalY;
        var dxF = g - d.x, dyF = gYTarget - d.y, distF = Math.hypot(dxF, dyF);
        if (distF > 4) {
          if (Math.abs(dxF) > 2) d.face = dxF >= 0 ? 1 : -1;
          var mv = Math.min(distF, d.speed * dt);
          d.x += (dxF / distF) * mv; d.y += (dyF / distF) * mv;
          var maxTilt = d.speed < 150 ? 9 : 20;
          var wantTilt = Math.max(-maxTilt, Math.min(maxTilt, -(dyF / Math.max(55, distF)) * maxTilt * d.face));
          d.tilt += (wantTilt - d.tilt) * Math.min(1, dt * 8);
        } else {
          d.x = g; d.y = gYTarget; d.tilt = 0;
          if (typeof d.goal !== 'function' && typeof d.goalY !== 'function') {
            d.goal = null; d.goalY = null;
            var cbF = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0;
            if (cbF) cbF();
          } else {
            var cbFDyn = d.onArrive;
            if (cbFDyn) cbFDyn();
          }
        }
      } else {
        var dd = g - d.x;
        if (Math.abs(dd) > 2) {
          d.face = dd >= 0 ? 1 : -1;
          d.x += d.face * Math.min(Math.abs(dd), d.speed * dt);
          if (isChasingBall(d) && d.cls === 'look') d.set('run');
        } else if (isChasingBall(d) && ball.mode === 'fly' && ball.y > 28) {
          d.set('look');
        }
        if (Math.abs(g - d.x) <= 2.5 && d.y === 0) {
          if (typeof d.goal !== 'function') {
            d.goal = null; var cb = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0; if (cb) cb();
          } else {
            var cbDyn = d.onArrive;
            if (cbDyn) cbDyn();
          }
        }
      }
    } else if (!d.thrown) {
      d.tilt *= 0.88;
    }

    if (d === ball.fetcher && ball.autoApproach) {
      if (ball.mode !== 'rest' || d.dangling || d.tugging || d.follow || d.suitBusy || (now - (ball.autoApproachAt || 0)) > 12000) {
        abandonBall();
      } else if (Math.abs(d.centerX() - ball.x) < Math.max(42, d.W * 0.54) && d.y <= 14) {
        kickAutoBall(d, ball.fetchToken);
      }
    } else if (isChasingBall(d) && !ball.autoApproach && !d.dangling && !d.tugging && !d.suitBusy) {
      if (d === ball.fetcher) {
        if (ball.mode === 'fly') {
          ball.restSince = 0;
        } else if (ball.mode === 'rest') {
          if (!ball.restSince) ball.restSince = now;
          else if (now - ball.restSince > 18000) abandonBall('Maybe later…');
        }
      }
      if (ball.mode === 'fly' || ball.mode === 'rest') {
        var elapsedThrow = now - (ball.thrownAt || 0);
        var dxCatch = Math.abs(d.centerX() - ball.x);
        if (d.flying) {
          var dyCatch = Math.abs((d.y + d.H * 0.45) - ball.y);
          var catchRad = Math.max(46, d.W * 0.56);
          if (elapsedThrow > 170 && ball.y <= H() - 8 && Math.hypot(dxCatch, dyCatch) < catchRad) {
            completeBallCatch(d, ball.fetchToken, ball.fetchHome, ball.y > 24);
          }
        } else if (d.y === 0) {
          var lowEnough = ball.mode === 'rest' || (elapsedThrow > 260 && ball.y <= 14 && Math.abs(ball.vy) < 120 && Math.abs(ball.vx) < 160);
          if (lowEnough && dxCatch < Math.max(40, d.W * 0.52)) {
            completeBallCatch(d, ball.fetchToken, ball.fetchHome, false);
          }
        }
      }
    }

    if (!d.offOk) d.x = Math.max(0, Math.min(w - d.W, d.x));
    if (!d.follow && !d.petting && !d.tugging && !d.dangling && !d.thrown && !d.hold && !d.suitBusy && !d.fighting && !isChasingBall(d) && d.goal === null && !d.vx && !d.vy && now >= d.until && (d.y === 0 || d.flying)) brain(d);
    if (d.species === 'dino' && !d.hero && !d.altForm) d.syncDinoFrame(dt, d.x - prevDinoX);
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
      if (ev.pointerType === 'mouse' && !d.follow && !d.tugging && !d.dangling && !d.flying && !d.hidden && !d.suitBusy && !d.fighting && !isChasingBall(d)) {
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
          cancelPlayFight(d); removeBallChaser(d);
          d.say(pick(['Whoa!', 'Weee!', 'Put me down!']), 1400); sound('squeak');
        } else if (Math.abs(dx) > 18 && !d.flying) {
          dragMode = 'tug';
          d.tugging = true; d.dangling = false; d.petting = false; d.follow = false; d.goal = null; d.goalY = null; d.hold = false;
          cancelPlayFight(d); removeBallChaser(d);
          d.say('Grrr! 🐾', 1400); sound(spMetaOf(d.species).snd);
        }
      }
      if (dragMode === 'pickup') {
        d.x = Math.max(0, Math.min(W() - d.W, ev.clientX - d.W / 2));
        d.y = Math.max(0, H() - floorOffsetAt(ev.clientX) - ev.clientY - d.H / 2);
        if (Math.abs(stepX) > 2) d.face = stepX > 0 ? 1 : -1;
        dragHist.push([performance.now(), ev.clientX, ev.clientY]); if (dragHist.length > 8) dragHist.shift();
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
        var vel = computeThrowVel(dragHist, nowRel, 1.08, 2200, 3400);
        var tvx = vel.vx, tvy = vel.vy;
        d.flying = false; d.goal = null; d.goalY = null; d.hold = false; d.follow = false;
        d.vx = tvx; d.vy = tvy; d.thrown = true; d.oofed = false; d.peakY = d.y;
        var launchSpd = Math.hypot(tvx, tvy);
        d.omega = launchSpd > 680 ? Math.max(-900, Math.min(900, (tvx * 0.55) + (tvy > 900 ? d.face * 320 : 0))) : 0;
        if (Math.abs(tvx) > 40) d.face = tvx > 0 ? 1 : -1;
        if (tvy > 1100) { d.say(pick(['To the moon!! 🚀', 'Weeeee!! ☁️', 'Blast off!!']), 1600); sound('squeak'); }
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
        clearTimeout(d.clickWait); cancelPlayFight(d); d.follow = false; d.petting = false;
        if (isSuper(d.hero)) { triggerSuperPower(d); return; }
        d.act('belly', 2600, function () { d.hop(250); }); d.love(3); d.say('Belly rub! ♥'); learn('belly'); played(1); sound('squeak');
        return;
      }
      clearTimeout(d.clickWait);
      d.clickWait = setTimeout(function () {
        if (reduced) { d.love(2); d.say(pick(spMetaOf(d.species).calls)); return; }
        if (d.hidden) { d.hidden = false; d.offOk = false; d.say('You found me!'); d.love(3); d.hop(380); played(2); d.goTo(Math.max(0, Math.min(W() - d.W, d.x + (d.x < 0 ? 140 : -140))), 220); return; }
        if (d.extra.paw) { d.flag('paw', false); d.say('High five! ✋'); d.love(2); learn('highfive'); played(1); sound('squeak'); return; }
        cancelPlayFight(d); d.petting = false;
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
      if (rem) { cancelPlayFight(rem); removeBallChaser(rem); }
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
    tdown = true; ball.mode = 'held'; ball.autoApproach = false; ball.autoApproachAt = 0;
    if (P.autoBall) ball.nextAutoAt = performance.now() + AUTO_BALL_IDLE_MS;
    tLast = [[performance.now(), ev.clientX, ev.clientY]];
    clearTimeout(ball.fetchTimer);
    toy.setPointerCapture && toy.setPointerCapture(ev.pointerId);
  });
  toy.addEventListener('pointermove', function (ev) {
    if (!tdown) return;
    ball.x = ev.clientX; ball.y = Math.max(0, floorY(ev.clientX) - 10 - ev.clientY); ball.sx = 1; ball.sy = 1; placeToy();
    tLast.push([performance.now(), ev.clientX, ev.clientY]); if (tLast.length > 8) tLast.shift();
  });
  toy.addEventListener('pointerup', function (ev) {
    if (!tdown) return; tdown = false; ev.stopPropagation();
    var nowUp = performance.now();
    tLast.push([nowUp, ev.clientX, ev.clientY]);
    var bVel = computeThrowVel(tLast, nowUp, 1.15, 2400, 3600);
    ball.vx = bVel.vx;
    ball.vy = bVel.vy;
    ball.omega = ball.vx * 2.4 + (ball.vy > 1000 ? (ball.vx >= 0 ? 450 : -450) : 0);
    ball.peakY = ball.y;
    ball.sx = 1; ball.sy = 1;
    // Only pop the ball automatically if tapped while resting on the ground; if held high, let pure gravity drop & bounce it!
    if (ball.y <= 14 && Math.abs(ball.vx) < 55 && Math.abs(ball.vy) < 55) {
      ball.vx = rnd(-460, 460); ball.vy = 620; ball.omega = ball.vx * 2.5;
    }
    ball.mode = 'fly'; var home = ev.clientX;
    ball.thrownAt = nowUp; ball.restSince = 0; ball.fetchHome = home;
    if (P.autoBall) ball.nextAutoAt = nowUp + AUTO_BALL_IDLE_MS;
    chaseBall(activeDog(), home, false);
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
      dogs.forEach(function (dd) { cancelPlayFight(dd); dd.follow = true; dd.followEnd = performance.now() + 20000; dd.say('!!!'); });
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
    if (k === 'l') { justiceLeagueAssemble(); return; }
    if (k === 'v') { villainsAssemble(); return; }
    if (k === 'u') { ben10Assemble(); return; }
    if (k === 't') { transformersAssemble(); return; }
    var td = activeDog();
    if (!td) return;
    if (k === 'f' && isSuper(getCfg(td.cfgIdx).outfit)) { triggerSuperPower(td); return; }
    if (k === 'x' && isSuper(getCfg(td.cfgIdx).outfit) && SUPER_OUTFITS[getCfg(td.cfgIdx).outfit].tfp) { toggleTransform(td); return; }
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
    ironman: 'Iron Man Mk 42', hulk: 'Hulk', thor: 'Thor', cap: 'Captain America', spidey: 'Spider-Man',
    antman: 'Ant-Man', moonknight: 'Moon Knight', wolverine: 'Wolverine', strange: 'Doctor Strange', panther: 'Black Panther',
    greenlantern: 'Green Lantern', shangchi: 'Shang-Chi (10 Rings)',
    scarletwitch: 'Scarlet Witch', mrfantastic: 'Mr. Fantastic', invisiblewoman: 'Invisible Woman', humantorch: 'Human Torch', thing: 'The Thing',
    hawkeye: 'Hawkeye', blackwidow: 'Black Widow',
    superman: 'Superman', batman: 'Batman', wonderwoman: 'Wonder Woman', flash: 'The Flash', aquaman: 'Aquaman', cyborg: 'Cyborg',
    falcon: 'Falcon (EXO-7)',
    venom: 'Venom (Symbiote)', carnage: 'Carnage (Symbiote)',
    doom: 'Doctor Doom', ultron: 'Ultron', thanos: 'Thanos', galactus: 'Galactus', loki: 'Loki (God of Mischief)', surtur: 'Surtur (Eternal Flame)',
    ulthumungousaur: 'Ultimate Humungousaur', ultswampfire: 'Ultimate Swampfire', ultechoecho: 'Ultimate Echo Echo', ultbigchill: 'Ultimate Big Chill',
    ultspidermonkey: 'Ultimate Spidermonkey', ultcannonbolt: 'Ultimate Cannonbolt', ultwaybig: 'Ultimate Way Big', ultwildmutt: 'Ultimate Wildmutt',
    optimus: 'Optimus Prime (TFP)', bumblebee: 'Bumblebee (TFP)', arcee: 'Arcee (TFP)', bulkhead: 'Bulkhead (TFP)',
    megatron: 'Megatron (TFP)', starscream: 'Starscream (TFP)', soundwave: 'Soundwave (TFP)',
    joker: 'The Joker', darkseid: 'Darkseid', doomsday: 'Doomsday',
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
        var cs = getComputedStyle(a[i]), st = 'display:' + cs.display + ';fill:' + cs.fill + ';stroke:' + cs.stroke + ';stroke-width:' + cs.strokeWidth + ';opacity:' + cs.opacity + (cs.filter && cs.filter !== 'none' ? ';filter:' + cs.filter : '') + (cs.transform && cs.transform !== 'none' ? ';transform:' + cs.transform : '');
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

  var openRoster = { marvel: false, dc: false, villains: false, ben10: false, tfp: false };

  function selectOutfitForActive(val) {
    var ad = activeDog();
    if (!ad) return;
    var cfg = getCfg(ad.cfgIdx);
    cfg.outfit = val;
    if (ad.cfgIdx === 0 && P.followMainCostume) {
      ensureFriendsArray();
      dogs.forEach(function (dd, idx) {
        if (idx > 0) {
          getCfg(idx).outfit = val;
          dressPet(dd, false);
        }
      });
    }
    save();
    if (isSuper(val)) {
      dressPet(ad, true);
      triggerSuperSuitUp(ad, val);
    } else {
      ad.flying = false; ad.goalY = null; ad.tilt = 0; ad.suitBusy = false; ad.hold = false; ad.altForm = false;
      ad.flag('power-glow', false);
      dressPet(ad, false);
      if (ad.y > 0) start();
    }
    updateHeroBadge();
  }

  function resetAllPetsToNormal() {
    ensureFriendsArray();
    dogs.forEach(function (dd, idx) {
      getCfg(idx).outfit = 'auto';
      dd.flying = false; dd.goalY = null; dd.tilt = 0; dd.suitBusy = false; dd.hold = false; dd.altForm = false;
      dd.flag('power-glow', false);
      dressPet(dd, false);
    });
    save();
    updateHeroBadge();
    start();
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
        el('button', {
          type: 'button',
          'data-a': 'followMainCostume',
          cls: P.followMainCostume ? 'on' : '',
          title: 'Friends copy the main animal’s costume and assemble won’t pick random heroes or villains',
          text: P.followMainCostume ? '🔗 Follow Main Costume: ON' : '🔗 Follow Main Costume'
        }),
        el('button', {
          type: 'button',
          'data-a': 'heroOff',
          cls: 'normBtn' + (isSuper(curOut) || (curOut && curOut !== 'auto' && curOut !== 'none') ? ' active' : ''),
          title: 'Turn ' + petName(ad) + ' back to normal',
          text: '✕ Back to Normal'
        }),
        dogs.length > 1 ? el('button', {
          type: 'button',
          'data-a': 'heroOffAll',
          cls: 'normBtn' + (dogs.some(function (dd) { return isSuper(getCfg(dd.cfgIdx).outfit); }) ? ' active' : ''),
          title: 'Turn every pet in the squad back to normal',
          text: '✕ All Normal'
        }) : null
      ]),
      el('div', { cls: 'btns', style: { marginTop: '6px' } }, [
        el('button', { type: 'button', 'data-a': 'assemble', cls: 'assemble', text: '⚡ AVENGERS ASSEMBLE!' }),
        el('button', { type: 'button', 'data-a': 'dcassemble', cls: 'dcassemble', text: '🦇 DC HEROES ASSEMBLE!' }),
        el('button', { type: 'button', 'data-a': 'ff4assemble', cls: 'ff4', text: '4️⃣ FANTASTIC FOUR!' }),
        el('button', { type: 'button', 'data-a': 'vilassemble', cls: 'vilassemble', text: '😈 VILLAINS ASSEMBLE!' }),
        el('button', { type: 'button', 'data-a': 'ben10assemble', cls: 'ben10assemble', text: '⌚ ULTIMATRIX!' }),
        el('button', { type: 'button', 'data-a': 'tfpassemble', cls: 'tfpassemble', text: '🤖 ROLL OUT!' })
      ]),
      el('div', { cls: 'small', style: { marginTop: '4px' } }, ['Keys: ', el('kbd', { text: 'A' }), ' Marvel · ', el('kbd', { text: 'L' }), ' DC · ', el('kbd', { text: 'V' }), ' Villains · ', el('kbd', { text: 'U' }), ' Ben 10 · ', el('kbd', { text: 'T' }), ' TFP · ', el('kbd', { text: 'X' }), ' Transform · ', el('kbd', { text: 'F' }), ' Power · ', el('kbd', { text: 'Alt+Space' }), ' Hide/Show (v20)'])
    ]));

    // Quick active costume power bar (visible even while roster sections are collapsed!)
    if (isSuper(curOut)) {
      var actObj = SUPER_OUTFITS[curOut];
      var pBtnCls = actObj.tfp ? (actObj.decepticon ? 'tfpcon on' : 'tfp on') : actObj.ben10 ? 'ben10 on' : actObj.villain ? 'vil on' : actObj.dc ? 'dc on' : 'on';
      menu.appendChild(el('div', { cls: 'activeHeroBar' }, [
        el('span', { cls: 'ahName', text: petName(ad) + ': ' + actObj.short }),
        el('div', { cls: 'btns' }, [
          el('button', { type: 'button', 'data-a': 'heroPower', cls: pBtnCls, text: actObj.btn }),
          actObj.tfp ? el('button', { type: 'button', 'data-a': 'tfpToAlt', cls: 'tfp' + (ad && ad.altForm ? ' on' : ''), text: actObj.altLabel || '🚛 Vehicle' }) : null,
          actObj.tfp ? el('button', { type: 'button', 'data-a': 'tfpToRobot', cls: 'tfpcon' + (ad && !ad.altForm ? ' on' : ''), text: '🤖 Robot' }) : null,
          el('button', { type: 'button', 'data-a': 'heroOff', text: '✕ Normal' })
        ])
      ]));
    }

    // Helper for collapsible hero / villain / alien roster sections
    function appendRosterSection(secKey, themeCls, titleText, countNum, activeLabel, bodyChildren) {
      var isOpen = !!openRoster[secKey];
      var metaNodes = [
        activeLabel ? el('span', { cls: 'rtActive', text: activeLabel }) : null,
        el('span', { cls: 'rtCount', text: String(countNum) }),
        el('span', { cls: 'rtChev', text: '▸' })
      ];
      var hdrBtn = el('button', {
        type: 'button',
        'data-roster': secKey,
        'aria-expanded': isOpen ? 'true' : 'false',
        cls: 'rosterToggle ' + themeCls + (isOpen ? ' open' : '')
      }, [
        el('span', { text: titleText }),
        el('span', { cls: 'rtMeta' }, metaNodes)
      ]);
      var wrapChildren = [hdrBtn];
      if (isOpen) {
        wrapChildren.push(el('div', { cls: 'rosterBody' }, bodyChildren));
      }
      menu.appendChild(el('div', { cls: 'rosterWrap' }, wrapChildren));
    }

    // === 1. MARVEL HEROES (Collapsible) ===
    var marvelActive = (isSuper(curOut) && !SUPER_OUTFITS[curOut].dc && !SUPER_OUTFITS[curOut].villain && !SUPER_OUTFITS[curOut].ben10 && !SUPER_OUTFITS[curOut].tfp) ? SUPER_OUTFITS[curOut].name : '';
    var marvelHeroBtns = MARVEL_HERO_KEYS.map(function (hk) {
      return el('button', { type: 'button', 'data-hero': hk, cls: curOut === hk ? 'on' : '', text: SUPER_OUTFITS[hk].short });
    });
    appendRosterSection('marvel', 'rt-marvel', '🦸 Marvel Heroes', MARVEL_HERO_KEYS.length, marvelActive, [
      el('div', { cls: 'btns' }, marvelHeroBtns)
    ]);

    // === 2. DC HEROES / JUSTICE LEAGUE (Collapsible) ===
    var dcActive = (isSuper(curOut) && SUPER_OUTFITS[curOut].dc && !SUPER_OUTFITS[curOut].villain) ? SUPER_OUTFITS[curOut].name : '';
    var dcHeroBtns = DC_HERO_KEYS.map(function (hk) {
      return el('button', { type: 'button', 'data-hero': hk, cls: 'dc' + (curOut === hk ? ' on' : ''), text: SUPER_OUTFITS[hk].short });
    });
    appendRosterSection('dc', 'rt-dc', '🦇 DC Heroes / Justice League', DC_HERO_KEYS.length, dcActive, [
      el('div', { cls: 'btns' }, dcHeroBtns)
    ]);

    // === 3. VILLAINS — MARVEL & DC (Collapsible, neatly differentiated inside!) ===
    var vilActive = (isSuper(curOut) && SUPER_OUTFITS[curOut].villain) ? SUPER_OUTFITS[curOut].name : '';
    var mVilBtns = MARVEL_VILLAIN_KEYS.map(function (vk) {
      return el('button', { type: 'button', 'data-hero': vk, cls: 'vil' + (curOut === vk ? ' on' : ''), text: SUPER_OUTFITS[vk].short });
    });
    var dcVilBtns = DC_VILLAIN_KEYS.map(function (vk) {
      return el('button', { type: 'button', 'data-hero': vk, cls: 'vil' + (curOut === vk ? ' on' : ''), text: SUPER_OUTFITS[vk].short });
    });
    appendRosterSection('villains', 'rt-vil', '😈 Villains (Marvel & DC)', VILLAIN_KEYS.length, vilActive, [
      el('div', { cls: 'rosterSub', text: 'Marvel Villains' }),
      el('div', { cls: 'btns' }, mVilBtns),
      el('div', { cls: 'rosterSub', text: 'DC Villains' }),
      el('div', { cls: 'btns' }, dcVilBtns)
    ]);

    // === 4. BEN 10: ULTIMATE ALIENS (Collapsible) ===
    var ben10Active = (isSuper(curOut) && SUPER_OUTFITS[curOut].ben10) ? SUPER_OUTFITS[curOut].name : '';
    var ben10Btns = BEN10_KEYS.map(function (bk) {
      return el('button', { type: 'button', 'data-hero': bk, cls: 'ben10' + (curOut === bk ? ' on' : ''), text: SUPER_OUTFITS[bk].short });
    });
    appendRosterSection('ben10', 'rt-ben10', '⌚ Ben 10: Ultimate Aliens', BEN10_KEYS.length, ben10Active, [
      el('div', { cls: 'btns' }, ben10Btns)
    ]);

    // === 5. TRANSFORMERS: PRIME (Collapsible, split into Autobots & Decepticons + Mode Switcher!) ===
    var curIsTfp = !!(isSuper(curOut) && SUPER_OUTFITS[curOut].tfp);
    var tfpActive = curIsTfp ? (SUPER_OUTFITS[curOut].name + (ad && ad.altForm ? ' · Alt' : '')) : '';
    var tfpAutoBtns = TFP_AUTOBOT_KEYS.map(function (tk) {
      return el('button', { type: 'button', 'data-hero': tk, cls: 'tfp' + (curOut === tk ? ' on' : ''), text: SUPER_OUTFITS[tk].short });
    });
    var tfpConBtns = TFP_DECEPTICON_KEYS.map(function (tk) {
      return el('button', { type: 'button', 'data-hero': tk, cls: 'tfpcon' + (curOut === tk ? ' on' : ''), text: SUPER_OUTFITS[tk].short });
    });
    var altBtnLabel = curIsTfp ? ('🔄 ' + SUPER_OUTFITS[curOut].altLabel) : '🚛 Car / Plane Mode';
    var tfpModeBtns = [
      el('button', { type: 'button', 'data-a': 'tfpToAlt', cls: 'tfp' + (curIsTfp && ad && ad.altForm ? ' on' : ''), text: altBtnLabel }),
      el('button', { type: 'button', 'data-a': 'tfpToRobot', cls: 'tfpcon' + (curIsTfp && ad && !ad.altForm ? ' on' : ''), text: '🤖 Robot Mode' })
    ];
    if (dogs.length > 1) {
      tfpModeBtns.push(el('button', { type: 'button', 'data-a': 'tfpAllAlt', cls: 'tfp', text: '🚗✈️ All Vehicles' }));
      tfpModeBtns.push(el('button', { type: 'button', 'data-a': 'tfpAllRobot', cls: 'tfpcon', text: '🤖 All Robots' }));
    }
    appendRosterSection('tfp', 'rt-tfp', '🤖 Transformers: Prime (Car/Jet)', TFP_KEYS.length, tfpActive, [
      el('div', { cls: 'rosterSub', text: 'Transform Mode (Key: X)' }),
      el('div', { cls: 'btns' }, tfpModeBtns),
      el('div', { cls: 'rosterSub', text: 'Autobots (Truck · Car · Bike · SUV)' }),
      el('div', { cls: 'btns' }, tfpAutoBtns),
      el('div', { cls: 'rosterSub', text: 'Decepticons (Jets · Stealth UAV)' }),
      el('div', { cls: 'btns' }, tfpConBtns),
      el('div', { cls: 'small', style: { marginTop: '5px' } }, ['Press ', el('kbd', { text: 'X' }), ' to switch Vehicle/Robot · ', el('kbd', { text: 'F' }), ' or double-click for power! (v20)'])
    ]);

    // === ANIMAL & LOOKS (for currently selected pet!) ===
    var allOutfitOpts = [
      ['auto', 'Auto'], ['none', 'None'], ['bandana', 'Bandana'], ['batik', 'Batik bandana'],
      ['postman', 'Postman cap'], ['collar', 'Collar'], ['glasses', 'Glasses'], ['sunglasses', 'Sunglasses'],
      ['raincoat', 'Raincoat'], ['santa', 'Santa hat'], ['party', 'Party hat']
    ];
    MARVEL_HERO_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🦸 Marvel: ' + SUPER_OUTFITS[k].name]); });
    DC_HERO_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🦇 DC: ' + SUPER_OUTFITS[k].name]); });
    MARVEL_VILLAIN_KEYS.forEach(function (k) { allOutfitOpts.push([k, '😈 Marvel: ' + SUPER_OUTFITS[k].name]); });
    DC_VILLAIN_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🃏 DC: ' + SUPER_OUTFITS[k].name]); });
    BEN10_KEYS.forEach(function (k) { allOutfitOpts.push([k, '⌚ Ben 10: ' + SUPER_OUTFITS[k].name]); });
    TFP_AUTOBOT_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🤖 Autobot: ' + SUPER_OUTFITS[k].name]); });
    TFP_DECEPTICON_KEYS.forEach(function (k) { allOutfitOpts.push([k, '🟣 Decepticon: ' + SUPER_OUTFITS[k].name]); });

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
        el('button', {
          type: 'button',
          'data-a': 'autoBall',
          cls: P.autoBall ? 'on' : '',
          title: 'When ON, your pet will run over, toss/boink the ball, and play with it by itself after 15 mins idle',
          text: P.autoBall ? '🎾 Auto Ball: ON' : '🎾 Auto Ball: OFF'
        }),
        dogs.length >= 2 ? el('button', { type: 'button', 'data-a': 'playFight', title: 'Make two pets run together and play-fight!', text: '🥊 Play Fight' }) : null,
        el('button', { type: 'button', 'data-a': 'laser', cls: laserOn ? 'on' : '', text: '🔴 Laser' }),
        el('button', { type: 'button', 'data-a': 'party', text: '🎉 Party' }),
        el('button', { type: 'button', 'data-a': 'snack', text: '☕ Snack' }),
        el('button', { type: 'button', 'data-a': 'photo', text: '📸 Photo' })
      ]),
      el('div', { cls: 'small', style: { marginTop: '5px' } }, [
        'Keys: ', el('kbd', { text: 'A' }), ' Marvel · ', el('kbd', { text: 'L' }), ' DC · ', el('kbd', { text: 'V' }), ' villains · ', el('kbd', { text: 'F' }), ' power · ',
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
  transformBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    toggleTransform(activeDog());
  });
  normalBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    selectOutfitForActive('auto');
    if (!menu.hidden) renderMenu();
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
    var rBtn = ev.target.closest && ev.target.closest('[data-roster]');
    if (rBtn) {
      var rk = rBtn.getAttribute('data-roster');
      openRoster[rk] = !openRoster[rk];
      renderMenu();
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
    if (act === 'followMainCostume') {
      P.followMainCostume = !P.followMainCostume;
      if (P.followMainCostume) {
        ensureFriendsArray();
        dogs.forEach(function (dd, idx) {
          if (idx > 0) getCfg(idx).outfit = P.outfit || 'auto';
        });
      }
      save(); applyAll(); renderMenu(); return;
    }
    else if (act === 'assemble') { avengersAssemble(); return; }
    else if (act === 'dcassemble') { justiceLeagueAssemble(); return; }
    else if (act === 'vilassemble') { villainsAssemble(); return; }
    else if (act === 'ff4assemble') { fantasticFourAssemble(); return; }
    else if (act === 'ben10assemble') { ben10Assemble(); return; }
    else if (act === 'tfpassemble') { transformersAssemble(); return; }
    else if (act === 'friendPlus') {
      ensureFriendsArray();
      if (P.friendCount < 5) { P.friendCount++; P.friend = true; ensureFriendsArray(); save(); applyAll(); selectPet(P.friendCount); }
    } else if (act === 'friendMinus') {
      ensureFriendsArray();
      if (P.friendCount > 0) { P.friendCount--; P.friend = P.friendCount > 0; save(); applyAll(); }
    }
    else if (act === 'treat') giveTreat(activeDog());
    else if (act === 'autoBall') {
      P.autoBall = !P.autoBall;
      var adBall = activeDog();
      if (P.autoBall) {
        ball.nextAutoAt = performance.now() + AUTO_BALL_IDLE_MS;
        if (adBall) adBall.say('Auto ball ON (15m)! 🎾', 1600);
        start();
      } else {
        ball.nextAutoAt = 0;
        if (ball.autoApproach) abandonBall();
        if (adBall) adBall.say('Auto ball OFF', 1400);
      }
      save(); renderMenu(); return;
    }
    else if (act === 'playFight') { setMenuOpen(false); triggerPlayFightNow(); return; }
    else if (act === 'laser') laser(!laserOn);
    else if (act === 'party') { fireworks(4); dogs.forEach(function (dd) { confetti(dd.centerX(), H() - 60, 28); dd.hop(450); dd.once('spin'); dd.say('Party! 🎉'); }); }
    else if (act === 'snack') { setMenuOpen(false); snack(); return; }
    else if (act === 'heroPower') { setMenuOpen(false); triggerSuperPower(activeDog()); return; }
    else if (act === 'tfpTransform') { setMenuOpen(false); toggleTransform(activeDog()); return; }
    else if (act === 'tfpToAlt') { setMenuOpen(false); toggleTransform(activeDog(), true); return; }
    else if (act === 'tfpToRobot') { setMenuOpen(false); toggleTransform(activeDog(), false); return; }
    else if (act === 'tfpAllAlt') { setMenuOpen(false); transformAllTfp(true); return; }
    else if (act === 'tfpAllRobot') { setMenuOpen(false); transformAllTfp(false); return; }
    else if (act === 'heroOff') { selectOutfitForActive('auto'); }
    else if (act === 'heroOffAll') { resetAllPetsToNormal(); }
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
    if (path.indexOf(menu) < 0 && path.indexOf(btn) < 0 && path.indexOf(focusBadge) < 0 && path.indexOf(heroBadge) < 0 && path.indexOf(transformBadge) < 0 && path.indexOf(normalBadge) < 0) {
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
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !menu.hidden) { setMenuOpen(false); btn.focus(); return; }
    var isSpace = ev.code === 'Space' || ev.key === ' ';
    if (isSpace && (ev.altKey || ev.ctrlKey) && !(ev.altKey && ev.ctrlKey) && !ev.shiftKey && !ev.metaKey) {
      var t = ev.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
      ev.preventDefault();
      toggleHideAll(false);
    }
  });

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
    window.addEventListener('resize', function () {
      if (lastLayoutPayload) applyDisplayLayout(lastLayoutPayload);
      dogs.forEach(function (d) { d.x = Math.max(0, Math.min(Math.max(0, W() - d.W), d.x)); if (typeof d.goal === 'number') d.goal = Math.max(0, Math.min(Math.max(0, W() - d.W), d.goal)); d.draw(); });
      ball.x = Math.max(10, Math.min(Math.max(20, W() - 10), ball.x));
      sky(); placeToy();
      if (window.desktopApi && window.desktopApi.getDisplayLayout) {
        window.desktopApi.getDisplayLayout().then(applyDisplayLayout).catch(function () {});
      }
    });
    if (window.desktopApi) {
      if (window.desktopApi.getDisplayLayout) {
        window.desktopApi.getDisplayLayout().then(applyDisplayLayout).catch(function () {});
      }
      if (window.desktopApi.onDisplayLayout) {
        window.desktopApi.onDisplayLayout(applyDisplayLayout);
      }
      if (window.desktopApi.onSetAnimalsVisible) {
        window.desktopApi.onSetAnimalsVisible(function (vis) {
          if (vis && !isVisibleHere()) toggleHideAll(false);
          else if (!vis && isVisibleHere()) toggleHideAll(false);
        });
      }
      if (window.desktopApi.onToggleAnimals) {
        window.desktopApi.onToggleAnimals(function () { toggleHideAll(false); });
      }
    }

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
      hero: selectOutfitForActive, power: triggerSuperPower, assemble: avengersAssemble, dcAssemble: justiceLeagueAssemble, villainsAssemble: villainsAssemble, fantasticFour: fantasticFourAssemble,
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
