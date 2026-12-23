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
  styleTag.textContent = "\n:host { all: initial; }\n#pupLayer { position: fixed; inset: 0; pointer-events: none; z-index: 2147483641; overflow: hidden; }\n#pupFx { position: fixed; inset: 0; pointer-events: none; z-index: 2147483642; overflow: hidden; }\n#pupLayer.off, #pupFx.off, .heroWebSvg.off, .pupToy.off, .pupKennel.off { display: none !important; }\n\n.pup {\n  position: absolute; left: 0; bottom: 2px; width: 86px; height: 54px;\n  will-change: transform; pointer-events: auto; cursor: grab;\n  -webkit-tap-highlight-color: transparent; touch-action: none; user-select: none;\n  --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --accent: #f9a8d4;\n}\n.pup:active { cursor: grabbing; }\n.pup.selected-pet .pupSelDot { display: block; }\n.pupSelDot {\n  display: none; position: absolute; left: 50%; top: -14px; width: 8px; height: 8px;\n  margin-left: -4px; border-radius: 50%; background: #f97316;\n  box-shadow: 0 0 0 2px #fff, 0 0 8px rgba(249,115,22,.9); pointer-events: none;\n  animation: pupFloat 0.8s ease-in-out infinite alternate;\n}\n\n/* Dog breeds (distinct palettes + eye colors) */\n.pup.br-corgi { --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-shiba { --fur: #d68c45; --fur2: #a86528; --ear: #b97233; --belly: #fff7ed; --eye: #1f1f1f; }\n.pup.br-golden { --fur: #e2ab55; --fur2: #b88533; --ear: #c99442; --belly: #fef3c7; --eye: #1f1f1f; }\n.pup.br-husky { --fur: #7c8794; --fur2: #4b5563; --ear: #5c6673; --belly: #ffffff; --eye: #38bdf8; }\n.pup.br-malamute { --fur: #374151; --fur2: #1f2937; --ear: #27303f; --belly: #ffffff; --eye: #78350f; }\n.pup.br-jackrussell { --fur: #ffffff; --fur2: #e2e8f0; --ear: #b45309; --belly: #ffffff; --eye: #451a03; }\n.pup.br-poodle { --fur: #f0b57d; --fur2: #c98c53; --ear: #dfa066; --belly: #fce4cb; --eye: #1f1f1f; }\n.pup.br-dachshund { --fur: #7c3f1d; --fur2: #4d240e; --ear: #5e2d13; --belly: #e6a15c; --eye: #1f1f1f; }\n.pup.br-pug { --fur: #e5cca8; --fur2: #b8986c; --ear: #262626; --belly: #f5e6cf; --eye: #1f1f1f; }\n.pup.br-dalmatian { --fur: #fbfbfb; --fur2: #d1d5db; --ear: #1f1f1f; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-samoyed { --fur: #ffffff; --fur2: #e2e8f0; --ear: #f1f5f9; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-collie { --fur: #1e293b; --fur2: #0f172a; --ear: #0f172a; --belly: #ffffff; --eye: #92400e; }\n.pup.br-beagle { --fur: #d97706; --fur2: #b45309; --ear: #92400e; --belly: #ffffff; --eye: #1f1f1f; }\n.pup.br-gsd { --fur: #d99b43; --fur2: #9a6b24; --ear: #1e293b; --belly: #f5d7a3; --eye: #451a03; }\n.pup.br-frenchie { --fur: #e7d3b4; --fur2: #bda482; --ear: #262626; --belly: #f7ebd7; --eye: #1f1f1f; }\n.pup.br-chihuahua { --fur: #e9b872; --fur2: #c58f45; --ear: #d9a055; --belly: #fef3c7; --eye: #1f1f1f; }\n\n/* Cat breeds (distinct palettes + eye colors) */\n.pup.br-bsh { --fur: #8d99ae; --fur2: #64748b; --ear: #768396; --belly: #cbd5e1; --accent: #f4a5b8; --eye: #f59e0b; }\n.pup.br-munchkin { --fur: #f4a261; --fur2: #c97332; --ear: #e08743; --belly: #fff8ee; --accent: #fda4af; --eye: #eab308; }\n.pup.br-siamese { --fur: #f5ead6; --fur2: #4a3121; --ear: #4a3121; --belly: #fcf7ee; --accent: #6b4832; --eye: #38bdf8; }\n.pup.br-scottish { --fur: #ddd6ce; --fur2: #a89f96; --ear: #c4bbb2; --belly: #f5f2ee; --accent: #f9a8d4; --eye: #d97706; }\n.pup.br-mainecoon { --fur: #8c6d53; --fur2: #4a3525; --ear: #6b503b; --belly: #efe5d8; --accent: #e8b4b8; --eye: #84cc16; }\n.pup.br-persian { --fur: #f8fafc; --fur2: #cbd5e1; --ear: #e2e8f0; --belly: #ffffff; --accent: #fbcfe8; --eye: #60a5fa; }\n.pup.br-sphynx { --fur: #f2c4b3; --fur2: #d49885; --ear: #e5ad9b; --belly: #fad8cb; --accent: #f4a5ae; --eye: #22c55e; }\n.pup.br-tabby { --fur: #f59e0b; --fur2: #c2410c; --ear: #d97706; --belly: #fffbeb; --accent: #f9a8d4; --eye: #22c55e; }\n.pup.br-calico { --fur: #fffbeb; --fur2: #cbd5e1; --ear: #ea580c; --belly: #ffffff; --accent: #f9a8d4; --eye: #65a30d; }\n.pup.br-blackscarf { --fur: #18181b; --fur2: #09090b; --ear: #27272a; --belly: #27272a; --accent: #f43f5e; --eye: #facc15; }\n.pup.br-tuxedo { --fur: #18181b; --fur2: #09090b; --ear: #18181b; --belly: #ffffff; --accent: #fda4af; --eye: #22c55e; }\n.pup.br-ragdoll { --fur: #f8fafc; --fur2: #64748b; --ear: #64748b; --belly: #ffffff; --accent: #94a3b8; --eye: #3b82f6; }\n.pup.br-bengal { --fur: #e09132; --fur2: #5c2d0c; --ear: #b45309; --belly: #fef3c7; --accent: #f59e0b; --eye: #16a34a; }\n.pup.br-russianblue { --fur: #64748b; --fur2: #475569; --ear: #475569; --belly: #94a3b8; --accent: #94a3b8; --eye: #10b981; }\n.pup.br-snowshoe { --fur: #f5e6d3; --fur2: #4a3121; --ear: #4a3121; --belly: #ffffff; --accent: #a87b5e; --eye: #38bdf8; }\n\n/* Monkey coats */\n.pup.br-capuchin { --fur: #784421; --fur2: #4a2810; --ear: #5e3418; --belly: #f5d0a9; --accent: #f5d0a9; }\n.pup.br-macaque { --fur: #9c7a54; --fur2: #6e5235; --ear: #7d6040; --belly: #f3dcc4; --accent: #f3dcc4; }\n.pup.br-goldenm { --fur: #d9902b; --fur2: #a16207; --ear: #b45309; --belly: #fde68a; --accent: #fde68a; }\n.pup.br-chimp { --fur: #2e2a27; --fur2: #1c1917; --ear: #3f3834; --belly: #d6b296; --accent: #d6b296; }\n\n/* Elephant coats */\n.pup.br-grey { --fur: #94a3b8; --fur2: #64748b; --ear: #7f8fa6; --belly: #cbd5e1; --accent: #fbcfe8; }\n.pup.br-blueberry { --fur: #7aa7e0; --fur2: #4b79b8; --ear: #6292cf; --belly: #dbeafe; --accent: #bfdbfe; }\n.pup.br-dumbo { --fur: #f2a7be; --fur2: #d67a98; --ear: #e88ca9; --belly: #fce7f3; --accent: #fbcfe8; }\n.pup.br-goldene { --fur: #eab354; --fur2: #b88228; --ear: #d49b3b; --belly: #fef3c7; --accent: #fde68a; }\n\n/* Tortoise varieties */\n.pup.br-tgreen { --fur: #86c57a; --fur2: #5d9b52; --ear: #5d9b52; --belly: #fef3c7; --accent: #f9a8d4; --shell: #2f7d4a; --shell2: #1f5c34; --scute: #65b878; --eye: #1f1f1f; }\n.pup.br-sulcata { --fur: #e9c46a; --fur2: #c49a3f; --ear: #c49a3f; --belly: #fef9c3; --accent: #fda4af; --shell: #b46d2c; --shell2: #7c4616; --scute: #eab354; --eye: #1f1f1f; }\n.pup.br-cherry { --fur: #52525b; --fur2: #3f3f46; --ear: #3f3f46; --belly: #fde68a; --accent: #fb7185; --shell: #3b2820; --shell2: #231610; --scute: #ef4444; --eye: #1f1f1f; }\n.pup.br-star { --fur: #d6b67c; --fur2: #a88850; --ear: #a88850; --belly: #fef3c7; --accent: #f9a8d4; --shell: #292524; --shell2: #1c1917; --scute: #facc15; --eye: #1f1f1f; }\n.pup.br-tmint { --fur: #99e2d0; --fur2: #5ebfa8; --ear: #5ebfa8; --belly: #fffbeb; --accent: #fbcfe8; --shell: #2a9d8f; --shell2: #1d7066; --scute: #a7f3d0; --eye: #1f1f1f; }\n\n/* Full-body skin/armor overrides */\n.pup.a-hulk { --fur: #22c55e !important; --fur2: #15803d !important; --ear: #16a34a !important; --belly: #4ade80 !important; --accent: #86efac !important; }\n.pup.a-thanos { --fur: #9333ea !important; --fur2: #6b21a8 !important; --ear: #7e22ce !important; --belly: #c084fc !important; --accent: #d8b4fe !important; }\n.pup.a-ultron { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #cbd5e1 !important; --accent: #e2e8f0 !important; }\n.pup.a-panther { --fur: #18181b !important; --fur2: #09090b !important; --ear: #27272a !important; --belly: #27272a !important; --accent: #3f3f46 !important; }\n.pup.a-moonknight { --fur: #f8fafc !important; --fur2: #cbd5e1 !important; --ear: #e2e8f0 !important; --belly: #ffffff !important; --accent: #f1f5f9 !important; }\n.pup.a-galactus { --fur: #581c87 !important; --fur2: #3b0764 !important; --ear: #7e22ce !important; --belly: #a855f7 !important; --accent: #e879f9 !important; }\n.pup.a-humantorch { --fur: #f97316 !important; --fur2: #dc2626 !important; --ear: #ea580c !important; --belly: #fef08a !important; --accent: #fde047 !important; }\n.pup.a-thing { --fur: #ea580c !important; --fur2: #9a3412 !important; --ear: #c2410c !important; --belly: #fb923c !important; --accent: #fdba74 !important; }\n.pup.a-cyborg { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-darkseid { --fur: #475569 !important; --fur2: #334155 !important; --ear: #334155 !important; --belly: #64748b !important; --accent: #ef4444 !important; }\n.pup.a-doomsday { --fur: #64748b !important; --fur2: #475569 !important; --ear: #475569 !important; --belly: #94a3b8 !important; --accent: #fef3c7 !important; }\n.pup.a-joker { --fur: #f8fafc !important; --fur2: #e2e8f0 !important; --ear: #f1f5f9 !important; --belly: #ffffff !important; --accent: #22c55e !important; }\n.pup.a-surtur { --fur: #b91c1c !important; --fur2: #450a0a !important; --ear: #dc2626 !important; --belly: #f97316 !important; --accent: #fef08a !important; }\n.pup.a-venom { --fur: #09090b !important; --fur2: #000000 !important; --ear: #18181b !important; --belly: #18181b !important; --accent: #ffffff !important; }\n.pup.a-carnage { --fur: #b91c1c !important; --fur2: #18181b !important; --ear: #991b1b !important; --belly: #dc2626 !important; --accent: #09090b !important; }\n.pup.a-ulthumungousaur { --fur: #4d7c0f !important; --fur2: #365314 !important; --ear: #475569 !important; --belly: #84cc16 !important; --accent: #64748b !important; }\n.pup.a-ultswampfire { --fur: #3f2e21 !important; --fur2: #261a12 !important; --ear: #38bdf8 !important; --belly: #5c4033 !important; --accent: #38bdf8 !important; }\n.pup.a-ultechoecho { --fur: #1d4ed8 !important; --fur2: #1e3a8a !important; --ear: #2563eb !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-ultbigchill { --fur: #991b1b !important; --fur2: #18181b !important; --ear: #dc2626 !important; --belly: #ef4444 !important; --accent: #fb923c !important; }\n.pup.a-ultspidermonkey { --fur: #312e81 !important; --fur2: #1e1b4b !important; --ear: #4338ca !important; --belly: #4f46e5 !important; --accent: #22c55e !important; }\n.pup.a-ultcannonbolt { --fur: #64748b !important; --fur2: #334155 !important; --ear: #94a3b8 !important; --belly: #e2e8f0 !important; --accent: #38bdf8 !important; }\n.pup.a-ultwaybig { --fur: #dc2626 !important; --fur2: #1d4ed8 !important; --ear: #f8fafc !important; --belly: #f8fafc !important; --accent: #38bdf8 !important; }\n.pup.a-ultwildmutt { --fur: #991b1b !important; --fur2: #450a0a !important; --ear: #7f1d1d !important; --belly: #b91c1c !important; --accent: #fef3c7 !important; }\n.pup.a-optimus { --fur: #dc2626 !important; --fur2: #1d4ed8 !important; --ear: #1d4ed8 !important; --belly: #cbd5e1 !important; --accent: #38bdf8 !important; }\n.pup.a-bumblebee { --fur: #facc15 !important; --fur2: #18181b !important; --ear: #eab308 !important; --belly: #27272a !important; --accent: #38bdf8 !important; }\n.pup.a-arcee { --fur: #2563eb !important; --fur2: #1e3a8a !important; --ear: #ec4899 !important; --belly: #cbd5e1 !important; --accent: #f472b6 !important; }\n.pup.a-bulkhead { --fur: #4d7c0f !important; --fur2: #365314 !important; --ear: #3f6212 !important; --belly: #334155 !important; --accent: #a3e635 !important; }\n.pup.a-megatron { --fur: #94a3b8 !important; --fur2: #475569 !important; --ear: #64748b !important; --belly: #334155 !important; --accent: #a855f7 !important; }\n.pup.a-starscream { --fur: #cbd5e1 !important; --fur2: #64748b !important; --ear: #dc2626 !important; --belly: #475569 !important; --accent: #ef4444 !important; }\n.pup.a-soundwave { --fur: #1e1b4b !important; --fur2: #0f172a !important; --ear: #312e81 !important; --belly: #1e293b !important; --accent: #a855f7 !important; }\n\n/* Species & Breed-Specific Anatomy Visibility */\n.pup .sp-el, .pup .an-el { display: none; }\n.pup.sp-dog .sp-dog-el { display: inline; }\n.pup.sp-cat .sp-cat-el { display: inline; }\n.pup.sp-monkey .sp-monkey-el { display: inline; }\n.pup.sp-elephant .sp-elephant-el { display: inline; }\n.pup.sp-tortoise .sp-tortoise-el { display: inline; }\n.pup.sp-tortoise.hero-active .tort-shell-only { display: none !important; }\n.pup .tort-cherry-dot { display: none; }\n.pup.sp-tortoise.br-cherry .tort-cherry-dot { display: inline; }\n.pup.sp-tortoise .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.22); }\n.pup.sp-tortoise.walk .whole { animation: pupBob .28s ease-in-out infinite alternate; }\n\n/* Short-legged breeds lower torso/head/tail cleanly without breaking poses! */\n.pup.br-corgi .low-shift, .pup.br-munchkin .low-shift, .pup.br-dachshund .low-shift { transform: translateY(7px); }\n.pup.br-corgi .legBF, .pup.br-munchkin .legBF, .pup.br-dachshund .legBF { transform-origin: 34px 64px; }\n.pup.br-corgi .legBN, .pup.br-munchkin .legBN, .pup.br-dachshund .legBN { transform-origin: 38px 64px; }\n.pup.br-corgi .legFF, .pup.br-munchkin .legFF, .pup.br-dachshund .legFF { transform-origin: 72px 64px; }\n.pup.br-corgi .legFN, .pup.br-munchkin .legFN, .pup.br-dachshund .legFN { transform-origin: 76px 64px; }\n.pup.br-corgi.run .legBF, .pup.br-corgi.run .legFN, .pup.br-corgi.run .legBN, .pup.br-corgi.run .legFF,\n.pup.br-munchkin.run .legBF, .pup.br-munchkin.run .legFN, .pup.br-munchkin.run .legBN, .pup.br-munchkin.run .legFF,\n.pup.br-dachshund.run .legBF, .pup.br-dachshund.run .legFN, .pup.br-dachshund.run .legBN, .pup.br-dachshund.run .legFF { animation-duration: .22s; }\n\n/* --- DOG ANATOMY MAPPING --- */\n.pup.sp-dog.br-corgi .an-leg-short, .pup.sp-dog.br-dachshund .an-leg-short { display: inline; }\n.pup.sp-dog.br-poodle .an-leg-poodle { display: inline; }\n.pup.sp-dog.br-pug .an-leg-pug, .pup.sp-dog.br-frenchie .an-leg-pug { display: inline; }\n.pup.sp-dog.br-samoyed .an-leg-plush, .pup.sp-dog.br-malamute .an-leg-plush { display: inline; }\n.pup.sp-dog.br-chihuahua .an-leg-slim { display: inline; }\n.pup.sp-dog.br-shiba .an-leg-std, .pup.sp-dog.br-golden .an-leg-std, .pup.sp-dog.br-husky .an-leg-std, .pup.sp-dog.br-dalmatian .an-leg-std,\n.pup.sp-dog.br-collie .an-leg-std, .pup.sp-dog.br-beagle .an-leg-std, .pup.sp-dog.br-gsd .an-leg-std, .pup.sp-dog.br-jackrussell .an-leg-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dtail-nub, .pup.sp-dog.br-frenchie .an-dtail-nub { display: inline; }\n.pup.sp-dog.br-shiba .an-dtail-curl, .pup.sp-dog.br-pug .an-dtail-curl { display: inline; }\n.pup.sp-dog.br-golden .an-dtail-plume, .pup.sp-dog.br-collie .an-dtail-plume { display: inline; }\n.pup.sp-dog.br-husky .an-dtail-bushy, .pup.sp-dog.br-samoyed .an-dtail-bushy, .pup.sp-dog.br-gsd .an-dtail-bushy, .pup.sp-dog.br-malamute .an-dtail-bushy { display: inline; }\n.pup.sp-dog.br-poodle .an-dtail-pom { display: inline; }\n.pup.sp-dog.br-dachshund .an-dtail-slim, .pup.sp-dog.br-dalmatian .an-dtail-slim, .pup.sp-dog.br-beagle .an-dtail-slim, .pup.sp-dog.br-chihuahua .an-dtail-slim, .pup.sp-dog.br-jackrussell .an-dtail-slim { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dbody-corgi { display: inline; }\n.pup.sp-dog.br-golden .an-dbody-golden, .pup.sp-dog.br-collie .an-dbody-golden, .pup.sp-dog.br-malamute .an-dbody-golden { display: inline; }\n.pup.sp-dog.br-poodle .an-dbody-poodle, .pup.sp-dog.br-samoyed .an-dbody-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dbody-sausage { display: inline; }\n.pup.sp-dog.br-pug .an-dbody-pug, .pup.sp-dog.br-frenchie .an-dbody-pug { display: inline; }\n.pup.sp-dog.br-shiba .an-dbody-std, .pup.sp-dog.br-husky .an-dbody-std, .pup.sp-dog.br-dalmatian .an-dbody-std,\n.pup.sp-dog.br-beagle .an-dbody-std, .pup.sp-dog.br-gsd .an-dbody-std, .pup.sp-dog.br-chihuahua .an-dbody-std, .pup.sp-dog.br-jackrussell .an-dbody-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dhead-corgi, .pup.sp-dog.br-chihuahua .an-dhead-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dhead-shiba, .pup.sp-dog.br-samoyed .an-dhead-shiba { display: inline; }\n.pup.sp-dog.br-husky .an-dhead-husky, .pup.sp-dog.br-collie .an-dhead-husky, .pup.sp-dog.br-malamute .an-dhead-husky { display: inline; }\n.pup.sp-dog.br-poodle .an-dhead-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dhead-dachshund { display: inline; }\n.pup.sp-dog.br-pug .an-dhead-pug, .pup.sp-dog.br-frenchie .an-dhead-pug { display: inline; }\n.pup.sp-dog.br-golden .an-dhead-std, .pup.sp-dog.br-dalmatian .an-dhead-std, .pup.sp-dog.br-beagle .an-dhead-std, .pup.sp-dog.br-gsd .an-dhead-std, .pup.sp-dog.br-jackrussell .an-dhead-std { display: inline; }\n\n.pup.sp-dog.br-corgi .an-dear-corgi, .pup.sp-dog.br-frenchie .an-dear-corgi, .pup.sp-dog.br-chihuahua .an-dear-corgi { display: inline; }\n.pup.sp-dog.br-shiba .an-dear-shiba, .pup.sp-dog.br-samoyed .an-dear-shiba, .pup.sp-dog.br-malamute .an-dear-shiba { display: inline; }\n.pup.sp-dog.br-golden .an-dear-flop, .pup.sp-dog.br-dalmatian .an-dear-flop, .pup.sp-dog.br-collie .an-dear-flop, .pup.sp-dog.br-jackrussell .an-dear-flop { display: inline; }\n.pup.sp-dog.br-husky .an-dear-wolf, .pup.sp-dog.br-gsd .an-dear-wolf { display: inline; }\n.pup.sp-dog.br-poodle .an-dear-poodle { display: inline; }\n.pup.sp-dog.br-dachshund .an-dear-longflop, .pup.sp-dog.br-beagle .an-dear-longflop { display: inline; }\n.pup.sp-dog.br-pug .an-dear-button { display: inline; }\n\n/* --- CAT ANATOMY MAPPING --- */\n.pup.sp-cat.br-munchkin .an-leg-short { display: inline; }\n.pup.sp-cat.br-bsh .an-leg-plush, .pup.sp-cat.br-scottish .an-leg-plush, .pup.sp-cat.br-mainecoon .an-leg-plush, .pup.sp-cat.br-persian .an-leg-plush, .pup.sp-cat.br-ragdoll .an-leg-plush { display: inline; }\n.pup.sp-cat.br-siamese .an-leg-siamese { display: inline; }\n.pup.sp-cat.br-sphynx .an-leg-slim, .pup.sp-cat.br-russianblue .an-leg-slim { display: inline; }\n.pup.sp-cat.br-tabby .an-leg-std, .pup.sp-cat.br-calico .an-leg-std, .pup.sp-cat.br-blackscarf .an-leg-std, .pup.sp-cat.br-tuxedo .an-leg-std, .pup.sp-cat.br-bengal .an-leg-std, .pup.sp-cat.br-snowshoe .an-leg-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-ctail-thick, .pup.sp-cat.br-scottish .an-ctail-thick { display: inline; }\n.pup.sp-cat.br-munchkin .an-ctail-perky { display: inline; }\n.pup.sp-cat.br-siamese .an-ctail-slim, .pup.sp-cat.br-sphynx .an-ctail-slim, .pup.sp-cat.br-russianblue .an-ctail-slim { display: inline; }\n.pup.sp-cat.br-mainecoon .an-ctail-plume, .pup.sp-cat.br-persian .an-ctail-plume, .pup.sp-cat.br-ragdoll .an-ctail-plume { display: inline; }\n.pup.sp-cat.br-tabby .an-ctail-std, .pup.sp-cat.br-calico .an-ctail-std, .pup.sp-cat.br-blackscarf .an-ctail-std, .pup.sp-cat.br-tuxedo .an-ctail-std, .pup.sp-cat.br-bengal .an-ctail-std, .pup.sp-cat.br-snowshoe .an-ctail-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cbody-plush, .pup.sp-cat.br-scottish .an-cbody-plush { display: inline; }\n.pup.sp-cat.br-munchkin .an-cbody-munchkin { display: inline; }\n.pup.sp-cat.br-siamese .an-cbody-sleek, .pup.sp-cat.br-russianblue .an-cbody-sleek, .pup.sp-cat.br-bengal .an-cbody-sleek { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cbody-mane, .pup.sp-cat.br-ragdoll .an-cbody-mane { display: inline; }\n.pup.sp-cat.br-persian .an-cbody-fluffy { display: inline; }\n.pup.sp-cat.br-sphynx .an-cbody-sphynx { display: inline; }\n.pup.sp-cat.br-tabby .an-cbody-std, .pup.sp-cat.br-calico .an-cbody-std, .pup.sp-cat.br-blackscarf .an-cbody-std, .pup.sp-cat.br-tuxedo .an-cbody-std, .pup.sp-cat.br-snowshoe .an-cbody-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-chead-bsh, .pup.sp-cat.br-scottish .an-chead-bsh { display: inline; }\n.pup.sp-cat.br-siamese .an-chead-siamese, .pup.sp-cat.br-ragdoll .an-chead-siamese, .pup.sp-cat.br-snowshoe .an-chead-siamese { display: inline; }\n.pup.sp-cat.br-mainecoon .an-chead-mainecoon { display: inline; }\n.pup.sp-cat.br-persian .an-chead-persian { display: inline; }\n.pup.sp-cat.br-sphynx .an-chead-sphynx { display: inline; }\n.pup.sp-cat.br-munchkin .an-chead-std, .pup.sp-cat.br-tabby .an-chead-std, .pup.sp-cat.br-calico .an-chead-std, .pup.sp-cat.br-blackscarf .an-chead-std, .pup.sp-cat.br-tuxedo .an-chead-std, .pup.sp-cat.br-bengal .an-chead-std, .pup.sp-cat.br-russianblue .an-chead-std { display: inline; }\n\n.pup.sp-cat.br-bsh .an-cear-small, .pup.sp-cat.br-persian .an-cear-small { display: inline; }\n.pup.sp-cat.br-scottish .an-cear-fold { display: inline; }\n.pup.sp-cat.br-siamese .an-cear-tall, .pup.sp-cat.br-russianblue .an-cear-tall { display: inline; }\n.pup.sp-cat.br-mainecoon .an-cear-lynx, .pup.sp-cat.br-ragdoll .an-cear-lynx { display: inline; }\n.pup.sp-cat.br-sphynx .an-cear-bat { display: inline; }\n.pup.sp-cat.br-munchkin .an-cear-std, .pup.sp-cat.br-tabby .an-cear-std, .pup.sp-cat.br-calico .an-cear-std, .pup.sp-cat.br-blackscarf .an-cear-std, .pup.sp-cat.br-tuxedo .an-cear-std, .pup.sp-cat.br-bengal .an-cear-std, .pup.sp-cat.br-snowshoe .an-cear-std { display: inline; }\n\n/* Coat pattern details & iris eyes */\n.pup .spots, .pup .tabby-stripes, .pup .calico-patches, .pup .cat-redscarf, .pup .dog-saddle, .pup .bengal-rosettes, .pup .tuxedo-bib, .pup .mal-coat, .pup .jr-patches { display: none; }\n.pup.sp-dog.br-dalmatian .spots { display: inline; }\n.pup.sp-cat.br-tabby .tabby-stripes, .pup.sp-cat.br-mainecoon .tabby-stripes { display: inline; }\n.pup.sp-cat.br-calico .calico-patches { display: inline; }\n.pup.sp-cat.br-blackscarf .cat-redscarf { display: inline; }\n.pup.sp-cat.br-bengal .bengal-rosettes { display: inline; }\n.pup.sp-cat.br-tuxedo .tuxedo-bib { display: inline; }\n.pup.sp-dog.br-beagle .dog-saddle, .pup.sp-dog.br-gsd .dog-saddle { display: inline; }\n.pup.sp-dog.br-malamute .mal-coat { display: inline; }\n.pup.sp-dog.br-jackrussell .jr-patches { display: inline; }\n.pup.hero-active .spots, .pup.hero-active .tabby-stripes, .pup.hero-active .calico-patches,\n.pup.hero-active .cat-redscarf, .pup.hero-active .dog-saddle, .pup.hero-active .bengal-rosettes, .pup.hero-active .tuxedo-bib, .pup.hero-active .mal-coat, .pup.hero-active .jr-patches { display: none !important; }\n.pup .eyeIris { display: none; }\n.pup.br-bsh .eyeIris, .pup.br-scottish .eyeIris, .pup.br-siamese .eyeIris, .pup.br-mainecoon .eyeIris,\n.pup.br-persian .eyeIris, .pup.br-sphynx .eyeIris, .pup.br-tabby .eyeIris, .pup.br-calico .eyeIris,\n.pup.br-munchkin .eyeIris, .pup.br-husky .eyeIris, .pup.br-malamute .eyeIris,\n.pup.br-blackscarf .eyeIris, .pup.br-tuxedo .eyeIris, .pup.br-ragdoll .eyeIris, .pup.br-bengal .eyeIris,\n.pup.br-russianblue .eyeIris, .pup.br-snowshoe .eyeIris { display: inline; }\n.pup.nap .eyeIris, .pup.pet .eyeIris, .pup.belly .eyeIris { display: none !important; }\n.pup.a-ironman .eyeIris, .pup.a-spidey .eyeIris, .pup.a-antman .eyeIris, .pup.a-moonknight .eyeIris,\n.pup.a-wolverine .eyeIris, .pup.a-panther .eyeIris, .pup.a-doom .eyeIris, .pup.a-ultron .eyeIris, .pup.a-galactus .eyeIris,\n.pup.a-batman .eyeIris, .pup.a-flash .eyeIris, .pup.a-cyborg .eyeIris, .pup.a-darkseid .eyeIris, .pup.a-doomsday .eyeIris, .pup.a-surtur .eyeIris,\n.pup.a-venom .eyeIris, .pup.a-carnage .eyeIris, .pup.a-ulthumungousaur .eyeIris,\n.pup.a-ultswampfire .eyeIris, .pup.a-ultechoecho .eyeIris, .pup.a-ultbigchill .eyeIris,\n.pup.a-ultspidermonkey .eyeIris, .pup.a-ultcannonbolt .eyeIris, .pup.a-ultwaybig .eyeIris, .pup.a-ultwildmutt .eyeIris,\n.pup.a-optimus .eyeIris, .pup.a-bumblebee .eyeIris, .pup.a-arcee .eyeIris, .pup.a-bulkhead .eyeIris,\n.pup.a-megatron .eyeIris, .pup.a-starscream .eyeIris, .pup.a-soundwave .eyeIris { display: none !important; }\n.pup.br-pug .eyeOpen, .pup.br-chihuahua .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.26); }\n.pup.br-bsh .eyeOpen, .pup.br-scottish .eyeOpen, .pup.br-persian .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.18); }\n\n.pup svg { width: 100%; height: 100%; overflow: visible; display: block; transition: filter 0.2s; }\n.pup .ol { stroke: #1f1f1f; stroke-width: 3.2; stroke-linejoin: round; stroke-linecap: round; }\n.pup .leg, .pup .tail, .pup .head, .pup .body, .pup .ear, .pup .whole, .pup .spinner, .pup .breathe, .pup .trunk { transform-box: view-box; }\n.pup .legBF { transform-origin: 34px 58px; }\n.pup .legBN { transform-origin: 38px 58px; }\n.pup .legFF { transform-origin: 72px 58px; }\n.pup .legFN { transform-origin: 76px 58px; }\n.pup .tail { transform-origin: 22px 42px; }\n.pup .head { transform-origin: 84px 40px; }\n.pup .earB { transform-origin: 90px 18px; }\n.pup .earF { transform-origin: 100px 16px; }\n.pup .trunk { transform-origin: 112px 38px; }\n.pup .whole { transform-origin: 60px 76px; }\n.pup .spinner { transform-origin: 60px 50px; }\n.pup .body { transform-origin: 56px 46px; }\n\n/* Accessories, Heroes, Villains & Mouth items */\n.pup .acc { display: none; }\n.pup.a-santa .acc-santa, .pup.a-party .acc-party, .pup.a-collar .acc-collar, .pup.a-bandana .acc-bandana,\n.pup.a-batik .acc-batik, .pup.a-postman .acc-postman, .pup.a-raincoat .acc-raincoat,\n.pup.a-glasses .acc-glasses, .pup.a-sunglasses .acc-sunglasses, .pup.a-goldcollar .acc-goldcollar,\n.pup.a-ironman .acc-ironman, .pup.a-hulk .acc-hulk, .pup.a-thor .acc-thor,\n.pup.a-cap .acc-cap, .pup.a-spidey .acc-spidey,\n.pup.a-antman .acc-antman, .pup.a-moonknight .acc-moonknight, .pup.a-wolverine .acc-wolverine,\n.pup.a-strange .acc-strange, .pup.a-panther .acc-panther,\n.pup.a-greenlantern .acc-greenlantern, .pup.a-shangchi .acc-shangchi,\n.pup.a-scarletwitch .acc-scarletwitch, .pup.a-mrfantastic .acc-mrfantastic, .pup.a-invisiblewoman .acc-invisiblewoman, .pup.a-humantorch .acc-humantorch, .pup.a-thing .acc-thing,\n.pup.a-doom .acc-doom, .pup.a-ultron .acc-ultron, .pup.a-thanos .acc-thanos, .pup.a-galactus .acc-galactus, .pup.a-loki .acc-loki,\n.pup.a-hawkeye .acc-hawkeye, .pup.a-blackwidow .acc-blackwidow,\n.pup.a-batman .acc-batman, .pup.a-flash .acc-flash, .pup.a-wonderwoman .acc-wonderwoman, .pup.a-cyborg .acc-cyborg, .pup.a-superman .acc-superman, .pup.a-aquaman .acc-aquaman,\n.pup.a-joker .acc-joker, .pup.a-darkseid .acc-darkseid, .pup.a-doomsday .acc-doomsday,\n.pup.a-falcon .acc-falcon, .pup.a-surtur .acc-surtur,\n.pup.a-venom .acc-venom, .pup.a-carnage .acc-carnage,\n.pup.a-ulthumungousaur .acc-ulthumungousaur, .pup.a-ultswampfire .acc-ultswampfire,\n.pup.a-ultechoecho .acc-ultechoecho, .pup.a-ultbigchill .acc-ultbigchill,\n.pup.a-ultspidermonkey .acc-ultspidermonkey, .pup.a-ultcannonbolt .acc-ultcannonbolt,\n.pup.a-ultwaybig .acc-ultwaybig, .pup.a-ultwildmutt .acc-ultwildmutt,\n.pup.a-optimus .acc-optimus, .pup.a-bumblebee .acc-bumblebee, .pup.a-arcee .acc-arcee, .pup.a-bulkhead .acc-bulkhead,\n.pup.a-megatron .acc-megatron, .pup.a-starscream .acc-starscream, .pup.a-soundwave .acc-soundwave,\n.pup.m-ball .m-ball, .pup.m-bone .m-bone, .pup.m-trophy .m-trophy, .pup.m-lantern .m-lantern,\n.pup.m-ketupat .m-ketupat, .pup.m-lamp .m-lamp, .pup.m-flag .m-flag,\n.pup.m-cup .m-cup, .pup.m-kopi .m-kopi { display: inline; }\n\n/* Full-mask characters replace base eyes cleanly */\n.pup.a-ironman .eyeOpen, .pup.a-ironman .eyeShut,\n.pup.a-spidey .eyeOpen, .pup.a-spidey .eyeShut,\n.pup.a-antman .eyeOpen, .pup.a-antman .eyeShut,\n.pup.a-moonknight .eyeOpen, .pup.a-moonknight .eyeShut,\n.pup.a-wolverine .eyeOpen, .pup.a-wolverine .eyeShut,\n.pup.a-panther .eyeOpen, .pup.a-panther .eyeShut,\n.pup.a-doom .eyeOpen, .pup.a-doom .eyeShut,\n.pup.a-ultron .eyeOpen, .pup.a-ultron .eyeShut,\n.pup.a-galactus .eyeOpen, .pup.a-galactus .eyeShut,\n.pup.a-batman .eyeOpen, .pup.a-batman .eyeShut,\n.pup.a-flash .eyeOpen, .pup.a-flash .eyeShut,\n.pup.a-cyborg .eyeOpen, .pup.a-cyborg .eyeShut,\n.pup.a-darkseid .eyeOpen, .pup.a-darkseid .eyeShut,\n.pup.a-doomsday .eyeOpen, .pup.a-doomsday .eyeShut,\n.pup.a-surtur .eyeOpen, .pup.a-surtur .eyeShut,\n.pup.a-venom .eyeOpen, .pup.a-venom .eyeShut, .pup.a-carnage .eyeOpen, .pup.a-carnage .eyeShut,\n.pup.a-ulthumungousaur .eyeOpen, .pup.a-ulthumungousaur .eyeShut, .pup.a-ultswampfire .eyeOpen, .pup.a-ultswampfire .eyeShut,\n.pup.a-ultechoecho .eyeOpen, .pup.a-ultechoecho .eyeShut, .pup.a-ultbigchill .eyeOpen, .pup.a-ultbigchill .eyeShut,\n.pup.a-ultspidermonkey .eyeOpen, .pup.a-ultspidermonkey .eyeShut, .pup.a-ultcannonbolt .eyeOpen, .pup.a-ultcannonbolt .eyeShut,\n.pup.a-ultwaybig .eyeOpen, .pup.a-ultwaybig .eyeShut, .pup.a-ultwildmutt .eyeOpen, .pup.a-ultwildmutt .eyeShut,\n.pup.a-optimus .eyeOpen, .pup.a-optimus .eyeShut, .pup.a-bumblebee .eyeOpen, .pup.a-bumblebee .eyeShut,\n.pup.a-arcee .eyeOpen, .pup.a-arcee .eyeShut, .pup.a-bulkhead .eyeOpen, .pup.a-bulkhead .eyeShut,\n.pup.a-megatron .eyeOpen, .pup.a-megatron .eyeShut, .pup.a-starscream .eyeOpen, .pup.a-starscream .eyeShut,\n.pup.a-soundwave .eyeOpen, .pup.a-soundwave .eyeShut { display: none !important; }\n\n/* Flying flames, levitation & hero/villain special states */\n.pup .repulsor-flame { display: none; transform-box: view-box; transform-origin: 50% 0%; }\n.pup.flying .repulsor-flame { display: inline; animation: pupFlame .11s linear infinite alternate; }\n.pup .arc-glow { animation: pupPulse 1.2s ease-in-out infinite alternate; }\n.pup.flying .whole { animation: pupHover 1.05s ease-in-out infinite alternate; }\n.pup.flying .leg { transform: rotate(22deg); }\n.pup.flying .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n\n/* Hulk muscular swelling & dive */\n.pup.a-hulk .body { transform: scale(1.16, 1.24); }\n.pup.a-hulk .leg { transform: scaleX(1.22); }\n.pup.a-hulk.gamma-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #4ade80); }\n.pup.shield-out .cap-shield-mounted { display: none !important; }\n.pup.rings-out .shang-rings-mounted { display: none !important; }\n.pup.a-shangchi.air-dive .whole { transform: rotate(22deg) scale(1.06, 0.94); filter: drop-shadow(0 0 18px #f59e0b); }\n.pup.a-shangchi.smashing .whole { transform: scale(1.24, 0.76) translateY(10px); filter: drop-shadow(0 0 24px #fbbf24); }\n.pup.a-thing .body { transform: scale(1.16, 1.22); }\n.pup.a-thing .leg { transform: scaleX(1.2); }\n.pup.a-thing.clobber-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #f97316); }\n.pup.a-thing.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #fb923c); }\n.pup.a-thing.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #f97316); }\n.pup.a-mrfantastic.elastic-stretch .body { transform: scaleX(1.36) scaleY(0.84); }\n.pup.a-mrfantastic.elastic-stretch .head { transform: translateX(14px) rotate(-10deg); }\n.pup.a-invisiblewoman.invis-phase svg { opacity: 0.24; filter: drop-shadow(0 0 16px #38bdf8) drop-shadow(0 0 6px #e0f2fe); transition: opacity 0.3s; }\n.pup.a-humantorch svg { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.75)); }\n.pup.land-squash .whole { transform: scale(1.22, 0.78) translateY(7px); transition: transform 0.08s ease-out; }\n\n/* Capes & power glows */\n.pup .hero-cape { transform-box: view-box; transform-origin: 76px 36px; animation: pupCape .55s ease-in-out infinite alternate; }\n.pup.power-glow svg { filter: drop-shadow(0 0 14px var(--glow, #38bdf8)); }\n.pup.a-thor.power-glow { --glow: #38bdf8; }\n.pup.a-ironman.power-glow { --glow: #38bdf8; }\n.pup.a-panther.power-glow { --glow: #a855f7; }\n.pup.a-strange.power-glow { --glow: #f97316; }\n.pup.a-moonknight.power-glow { --glow: #f8fafc; }\n.pup.a-wolverine.power-glow { --glow: #facc15; }\n.pup.a-antman.power-glow { --glow: #ef4444; }\n.pup.a-doom.power-glow { --glow: #22c55e; }\n.pup.a-ultron.power-glow { --glow: #ef4444; }\n.pup.a-thanos.power-glow { --glow: #eab308; }\n.pup.a-galactus.power-glow { --glow: #c026d3; }\n.pup.a-loki.power-glow { --glow: #22c55e; }\n.pup.a-greenlantern.power-glow { --glow: #22c55e; }\n.pup.a-shangchi.power-glow { --glow: #f59e0b; }\n.pup.a-scarletwitch.power-glow { --glow: #ef4444; }\n.pup.a-mrfantastic.power-glow { --glow: #3b82f6; }\n.pup.a-invisiblewoman.power-glow { --glow: #38bdf8; }\n.pup.a-humantorch.power-glow { --glow: #f97316; }\n.pup.a-thing.power-glow { --glow: #ea580c; }\n.pup.a-hawkeye.power-glow { --glow: #a855f7; }\n.pup.a-blackwidow.power-glow { --glow: #38bdf8; }\n.pup.a-batman.power-glow { --glow: #facc15; }\n.pup.a-flash.power-glow { --glow: #facc15; }\n.pup.a-wonderwoman.power-glow { --glow: #fbbf24; }\n.pup.a-cyborg.power-glow { --glow: #38bdf8; }\n.pup.a-superman.power-glow { --glow: #ef4444; }\n.pup.a-aquaman.power-glow { --glow: #06b6d4; }\n.pup.a-joker.power-glow { --glow: #a855f7; }\n.pup.a-darkseid.power-glow { --glow: #ef4444; }\n.pup.a-doomsday.power-glow { --glow: #ef4444; }\n.pup.a-doomsday .body, .pup.a-darkseid .body { transform: scale(1.16, 1.22); }\n.pup.a-doomsday .leg, .pup.a-darkseid .leg { transform: scaleX(1.2); }\n.pup.a-doomsday.gamma-charge .spinner { animation: pupGammaShake .08s linear infinite alternate; filter: drop-shadow(0 0 22px #ef4444); }\n.pup.a-doomsday.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 20px #ef4444); }\n.pup.a-doomsday.smashing .whole { transform: scale(1.3, 0.72) translateY(11px); filter: drop-shadow(0 0 24px #f97316); }\n.pup.widow-shock svg { filter: drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 8px #e0f2fe); }\n.pup.supes-heat svg { filter: drop-shadow(0 0 18px #ef4444); }\n\n.pup.panther-charged .panther-vein { stroke: #c084fc !important; stroke-width: 2.6 !important; filter: drop-shadow(0 0 6px #a855f7); }\n.pup.chubby .body { transform: scale(1.1, 1.14); }\n.pup.a-hulk.chubby .body { transform: scale(1.2, 1.26); }\n\n/* Moving */\n.pup.run .legBF, .pup.run .legFN { animation: pupLegA .32s linear infinite; }\n.pup.run .legBN, .pup.run .legFF { animation: pupLegB .32s linear infinite; }\n.pup.run .whole { animation: pupBob .16s ease-in-out infinite alternate; }\n.pup.run .tail { animation: pupWag .32s ease-in-out infinite alternate; }\n.pup.run .earB { animation: pupEar .32s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .earF, .pup.sp-elephant.walk .earF { animation: pupEleFlap .42s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .trunk, .pup.sp-elephant.walk .trunk { animation: pupTrunk .55s ease-in-out infinite alternate; }\n.pup.zoom .legBF, .pup.zoom .legFN { animation-duration: .2s !important; }\n.pup.zoom .legBN, .pup.zoom .legFF { animation-duration: .2s !important; }\n.pup.walk .legBF, .pup.walk .legFN { animation: pupLegA .6s linear infinite; }\n.pup.walk .legBN, .pup.walk .legFF { animation: pupLegB .6s linear infinite; }\n.pup.walk .tail { animation: pupWag .4s ease-in-out infinite alternate; }\n.pup.a-hulk.run .legBF, .pup.a-hulk.run .legFN, .pup.a-hulk.run .legBN, .pup.a-hulk.run .legFF { animation-duration: .42s; }\n\n/* Poses */\n.pup.sit .whole { transform-origin: 34px 74px; transform: translateY(11px) rotate(-18deg); }\n.pup.sit .legBF, .pup.sit .legBN { transform: rotate(-85deg) scaleY(.5); }\n.pup.sit .legFF, .pup.sit .legFN { transform: rotate(18deg) scaleY(1.27); }\n.pup.sit .tail { animation: pupWag .22s ease-in-out infinite alternate; }\n.pup.sit .head { animation: pupTilt 2.4s ease-in-out infinite; }\n.pup.sit.paw .legFN { transform: rotate(-125deg) scaleY(1.1); animation: pupPaw .5s ease-in-out infinite alternate; }\n.pup.sniff .head, .pup.eat .head { animation: pupSniff .5s ease-in-out infinite alternate; }\n.pup.eat .head { animation-duration: .18s; }\n.pup.sniff .tail, .pup.eat .tail { animation: pupWag .5s ease-in-out infinite alternate; }\n.pup.nap .whole { transform: translateY(10px); }\n.pup.nap .leg { transform: rotate(-80deg) scaleY(.55); }\n.pup.nap .legFF, .pup.nap .legFN { transform: rotate(-95deg) scaleY(.6); }\n.pup.nap .head { transform: rotate(14deg) translate(-2px, 6px); }\n.pup .eyeShut { display: none; }\n.pup.nap .eyeOpen, .pup.pet .eyeOpen { display: none; }\n.pup.nap .eyeShut, .pup.pet .eyeShut { display: inline; }\n.pup.nap .breathe { animation: pupBreathe 1.8s ease-in-out infinite; transform-origin: 55px 56px; }\n.pup.bow .whole, .pup.dig .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.bow .legFF, .pup.bow .legFN { transform: rotate(-11deg) scaleY(.62); }\n.pup.bow .tail, .pup.dig .tail { animation: pupWag .15s ease-in-out infinite alternate; }\n.pup.dig .legFF { animation: pupDig .18s linear infinite; }\n.pup.dig .legFN { animation: pupDig .18s linear infinite reverse; }\n.pup.sad .head { transform: rotate(16deg) translateY(4px); }\n.pup.sad .earB, .pup.sad .earF { transform: rotate(38deg); }\n.pup.sad .tail { transform: rotate(40deg); }\n.pup.tug .whole { transform-origin: 34px 76px; transform: rotate(-9deg); }\n.pup.tug .legFF, .pup.tug .legFN { transform: rotate(-24deg); }\n.pup.tug .head { animation: pupShake .14s linear infinite alternate; }\n.pup.tug .tail { animation: pupWag .12s ease-in-out infinite alternate; }\n.pup.dangle .whole { transform-origin: 60px 30px; animation: pupDangle .35s ease-in-out infinite alternate; }\n.pup.dangle .leg { animation: pupWiggle .18s ease-in-out infinite alternate; }\n.pup.dangle .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n.pup.belly .spinner { transform-origin: 62px 46px; transform: translateY(12px) rotate(180deg); }\n.pup.belly .leg { animation: pupWiggle .25s ease-in-out infinite alternate; }\n.pup.belly .eyeOpen { display: none; }\n.pup.belly .eyeShut { display: inline; }\n.pup.pet .tail { animation: pupWag .12s ease-in-out infinite alternate !important; }\n.pup.pet .head { animation: pupNuzzle .7s ease-in-out infinite alternate !important; }\n.pup.look .head { transform: rotate(-16deg); }\n.pup.look .tail { animation: pupWag .18s ease-in-out infinite alternate; }\n.pup.spin .spinner { animation: pupSpin .7s cubic-bezier(.4, 0, .2, 1) 1; }\n.pup.flipT .spinner { animation: pupSpin .9s cubic-bezier(.4, 0, .2, 1) 1 reverse; }\n.pup.roll .spinner { animation: pupRoll 1s ease-in-out 1; transform-origin: 60px 58px; }\n.pup.stretch .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.stretch .head { animation: pupYawn 1.4s ease-in-out 1; }\n.pup.vibe .head { animation: pupVibe .42s ease-in-out infinite alternate !important; }\n.pup.vibe .tail { animation: pupWag .24s ease-in-out infinite alternate !important; }\n.pup.typing .tail { animation: pupWag .14s ease-in-out infinite alternate !important; }\n.pup.photo *, .pup.photo { animation: none !important; }\n\n/* Bubbles, hearts, notes, zzz */\n.pup .bubble {\n  position: absolute; left: 44px; bottom: 58px; max-width: 240px; padding: 3px 9px; border-radius: 11px; background: #fff;\n  box-shadow: inset 0 0 0 2px #1f1f1f, 0 2px 6px rgba(15, 23, 42, .12);\n  font: 700 12px/17px \"Segoe UI\", system-ui, sans-serif; color: #1f1f1f;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; pointer-events: none; transform-origin: 0 100%;\n}\n.pup.flipped .bubble { left: auto; right: 44px; transform-origin: 100% 100%; }\n.pup .bubble.show { animation: pupBark var(--bt, 1.6s) ease-out 1 forwards; }\n.pup .hearts { position: absolute; left: 54px; top: -10px; pointer-events: none; }\n.pup.flipped .hearts, .pup.flipped .zz { left: auto; right: 54px; }\n.pup .hearts i { position: absolute; font-style: normal; color: #e11d48; font-size: 13px; animation: pupHeart 1s ease-out 1 forwards; }\n.pup .hearts i.note { color: #2563eb; font-weight: 700; }\n.pup .zz { position: absolute; left: 54px; top: -8px; font: 700 13px/1 \"Segoe UI\", system-ui, sans-serif; color: #64748b; opacity: 0; }\n.pup.nap .zz { animation: pupZz 2.4s ease-out infinite; }\n.pup .cloud { position: absolute; left: 40px; top: -30px; font-size: 22px; line-height: 1; opacity: 0; filter: grayscale(1); }\n.pup .cloud::after { content: '\\2602'; position: absolute; left: 4px; top: 14px; font-size: 11px; color: #60a5fa; }\n.pup.sad .cloud { opacity: .85; animation: pupFloat 1.6s ease-in-out infinite alternate; }\n.pupShadow { position: absolute; bottom: 2px; height: 5px; border-radius: 50%; background: rgba(15, 23, 42, .14); }\n\n/* Ball, treats, kennel */\n.pupToy {\n  position: fixed; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; z-index: 2147483642;\n  pointer-events: auto; cursor: grab; touch-action: none;\n  background: radial-gradient(circle at 35% 35%, #fde047, #eab308 70%);\n  box-shadow: inset 0 0 0 2.5px #1f1f1f; will-change: transform;\n}\n.pupToy:active { cursor: grabbing; }\n.pupToy::after { content: ''; position: absolute; inset: 3px 7px; border-left: 2px solid #1f1f1f; border-right: 2px solid #1f1f1f; border-radius: 50%; opacity: .5; }\n.pupToy.carried { display: none; }\n.pupItem { position: fixed; left: 0; top: 0; font-size: 18px; line-height: 1; will-change: transform; pointer-events: none; transition: opacity .4s; }\n.pupItem.fade { opacity: 0; }\n.pupKennel { position: fixed; right: 10px; bottom: 2px; width: 74px; height: 64px; z-index: 2147483640; pointer-events: none; }\n\n/* Effects, Hero & Villain VFX */\n.pupConf { position: absolute; width: 7px; height: 11px; border-radius: 2px; font-style: normal; animation: pupConf 1.8s cubic-bezier(.2, .6, .4, 1) forwards; }\n.pupSpark { position: absolute; width: 5px; height: 5px; border-radius: 50%; font-style: normal; animation: pupSpark 1.2s ease-out forwards; }\n.pupStar { position: absolute; color: #fbbf24; font-size: 10px; font-style: normal; animation: pupTwinkle 2.2s ease-in-out infinite; opacity: .7; }\n.pupFly { position: absolute; font-size: 18px; line-height: 1; will-change: transform; }\n.pupFly.bf { animation: pupFlap .25s ease-in-out infinite alternate; }\n.pupCat { font-size: 24px; }\n.pupGecko {\n  position: fixed; z-index: 2147483642; border: 0; background: none; padding: 2px;\n  font-size: 20px; line-height: 1; cursor: pointer; transform: rotate(-90deg);\n  animation: pupGecko 3s ease-in-out infinite; transition: top .7s ease-in, opacity .7s; pointer-events: auto;\n}\n.pupGecko.away { top: -40px !important; opacity: 0; }\n.pupLaser {\n  position: fixed; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;\n  background: #ef4444; box-shadow: 0 0 8px 3px rgba(239, 68, 68, .6);\n  z-index: 2147483643; pointer-events: none; display: none;\n}\n\n.heroRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.2);\n  animation: heroRing .65s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroArmorPiece {\n  position: absolute; pointer-events: none; border-radius: 6px; border: 2px solid #1f1f1f;\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .85);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .15s;\n}\n.heroBeam {\n  position: absolute; height: 14px; border-radius: 99px; pointer-events: none;\n  background: linear-gradient(90deg, #e0f2fe, #38bdf8 40%, #facc15 100%);\n  box-shadow: 0 0 18px 6px rgba(56, 189, 248, .85);\n  transform-origin: 0 50%;\n  animation: heroBeam .52s ease-out forwards;\n}\n.heroDebris {\n  position: absolute; border-radius: 3px; border: 1.5px solid #1f1f1f; pointer-events: none;\n  animation: pupConf .95s cubic-bezier(.15, .7, .35, 1) forwards;\n}\n.heroTrail {\n  position: absolute; width: 7px; height: 7px; border-radius: 50%; pointer-events: none;\n  animation: heroTrail .42s ease-out forwards;\n}\n.heroBoltSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 14px #38bdf8);\n  animation: heroBolt .55s ease-out forwards;\n}\n.heroBifrost {\n  position: absolute; top: 0; bottom: 0; width: 130px; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(90deg, rgba(239,68,68,.55), rgba(249,115,22,.6), rgba(250,204,21,.65), rgba(34,197,94,.6), rgba(56,189,248,.75), rgba(168,85,247,.6));\n  box-shadow: 0 0 40px 16px rgba(56, 189, 248, .65);\n  animation: heroBifrost .85s ease-out forwards;\n}\n.heroPortal {\n  position: absolute; width: 104px; height: 104px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px dashed #f97316;\n  box-shadow: inset 0 0 24px #fbbf24, 0 0 28px 8px rgba(249, 115, 22, .85);\n  background: radial-gradient(circle, rgba(251, 191, 36, .32), rgba(15, 23, 42, .65) 68%, transparent 74%);\n  animation: heroPortalSpin 1.35s linear forwards;\n}\n.heroMoon {\n  position: absolute; width: 130px; height: 130px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 35% 35%, #ffffff, #e2e8f0 60%, #94a3b8 100%);\n  box-shadow: 0 0 55px 22px rgba(248, 250, 252, .82);\n  animation: heroMoonFade 1.5s ease-out forwards;\n}\n.heroPlanet {\n  position: absolute; width: 92px; height: 92px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  background: radial-gradient(circle at 32% 32%, #38bdf8, #1d4ed8 58%, #1e1b4b 100%);\n  box-shadow: inset -12px -12px 24px rgba(0, 0, 0, .55), 0 0 32px 8px rgba(192, 38, 211, .75);\n  border: 2px solid #e0f2fe; overflow: hidden;\n  transition: transform .6s ease-in, opacity .3s;\n}\n.heroPlanet::after {\n  content: ''; position: absolute; left: 16px; top: 18px; width: 32px; height: 22px;\n  border-radius: 40% 60% 50% 45%; background: #22c55e; opacity: .88;\n  box-shadow: 28px 26px 0 4px #16a34a, -8px 34px 0 -2px #4ade80;\n}\n.heroSlashSvg {\n  position: absolute; pointer-events: none; overflow: visible;\n  transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 10px #facc15);\n  animation: heroSlash .65s ease-out forwards;\n}\n.heroPropSpin {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px rgba(56, 189, 248, .75));\n}\n.heroCrater {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  animation: heroCraterFade 4.4s ease-out forwards;\n}\n.heroTenRing {\n  position: absolute; left: 0; top: 0; width: 28px; height: 13px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity; box-sizing: border-box;\n  border: 3.5px solid #fde047;\n  background: radial-gradient(ellipse at center, rgba(254, 240, 138, 0.12), rgba(249, 115, 22, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(249, 115, 22, .92), inset 0 0 6px rgba(254, 240, 138, .9);\n  transition: border-color .25s, box-shadow .25s;\n}\n.heroTenRing.blue {\n  border-color: #7dd3fc;\n  background: radial-gradient(ellipse at center, rgba(186, 230, 253, 0.14), rgba(56, 189, 248, 0.35) 75%, transparent);\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .92), inset 0 0 6px rgba(224, 242, 254, .9);\n}\n.heroGoldPillar {\n  position: absolute; bottom: 0; width: 126px; height: 62vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(245, 158, 11, .92), rgba(253, 224, 71, .55) 45%, rgba(249, 115, 22, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroGlEmblem {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #22c55e);\n  animation: heroMoonFade 1.35s ease-out forwards;\n}\n.heroGlConstruct {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 16px #22c55e) drop-shadow(0 0 6px #86efac);\n}\n.heroHexMandala {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 18px #ef4444) drop-shadow(0 0 8px #f43f5e);\n  animation: heroPortalSpin 1.85s linear forwards;\n}\n.heroChaosOrb {\n  position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%;\n  pointer-events: none; will-change: transform, opacity;\n  background: radial-gradient(circle at 35% 35%, #fecdd3, #ef4444 55%, #881337 100%);\n  box-shadow: 0 0 16px 5px rgba(239, 68, 68, .92), 0 0 28px 8px rgba(217, 70, 239, .55);\n}\n.heroChaosRune {\n  position: absolute; pointer-events: none; font: 900 22px/1 \"Segoe UI\", sans-serif;\n  color: #fda4af; text-shadow: 0 0 12px #ef4444, 0 0 4px #881337;\n  animation: pupHeart 1.35s ease-out forwards;\n}\n.heroForceDome {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 3.5px solid #7dd3fc;\n  background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, .45), rgba(56, 189, 248, .22) 55%, rgba(14, 165, 233, .42) 100%);\n  box-shadow: 0 0 28px 8px rgba(56, 189, 248, .75), inset 0 0 22px rgba(224, 242, 254, .85);\n  animation: heroDomePulse 1.5s ease-out forwards;\n}\n.heroForceHex {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 12px #38bdf8);\n}\n.heroFlameTrail {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  background: radial-gradient(circle, #ffffff, #fef08a 35%, #f97316 70%, rgba(220, 38, 38, 0));\n  box-shadow: 0 0 14px 4px rgba(249, 115, 22, .85);\n  animation: heroTrail .52s ease-out forwards;\n}\n.heroFirePillar {\n  position: absolute; bottom: 0; width: 130px; height: 64vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(239, 68, 68, .92), rgba(249, 115, 22, .68) 45%, rgba(254, 240, 138, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroElasticFist {\n  position: absolute; left: 0; top: 0; width: 38px; height: 38px; border-radius: 50%;\n  pointer-events: none; will-change: transform;\n  background: radial-gradient(circle at 35% 35%, #93c5fd, #2563eb 65%, #1e3a8a 100%);\n  border: 3px solid #ffffff;\n  box-shadow: 0 0 16px 4px rgba(59, 130, 246, .85);\n}\n.heroLokiClone {\n  position: absolute; left: 0; bottom: 2px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 14px #22c55e) drop-shadow(0 0 6px #facc15) saturate(1.3) hue-rotate(-6deg);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .28s ease-out;\n}\n.heroLokiClone svg { width: 100%; height: 100%; overflow: visible; display: block; opacity: 0.72; }\n.heroSpeedClone {\n  position: absolute; left: 0; bottom: 2px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 16px #facc15) drop-shadow(0 0 8px #ef4444) brightness(1.35) saturate(1.5);\n  transition: opacity .35s ease-out;\n}\n.heroSpeedClone svg { width: 100%; height: 100%; overflow: visible; display: block; opacity: 0.65; }\n.heroBatSignal {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 28px #facc15) drop-shadow(0 0 12px #fef08a);\n  animation: heroMoonFade 1.85s ease-out forwards;\n}\n.heroTidalWave {\n  position: absolute; left: 0; bottom: 0; width: 340px; height: 155px; pointer-events: none;\n  will-change: transform, opacity;\n  filter: drop-shadow(0 -6px 18px rgba(6, 182, 212, 0.85));\n}\n.heroSonicRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  border: 6px solid #38bdf8;\n  box-shadow: 0 0 22px 6px rgba(56, 189, 248, .85), inset 0 0 14px rgba(224, 242, 254, .9);\n  transform: translate(-50%, -50%) scale(0.15);\n  animation: heroRing .58s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroBoneSpike {\n  position: absolute; bottom: 0; pointer-events: none; transform-origin: 50% 100%;\n  filter: drop-shadow(0 0 10px rgba(239, 68, 68, 0.75));\n  animation: heroSpikeRise 1.6s cubic-bezier(.15, 1.2, .3, 1) forwards;\n}\n.heroJokerSmoke {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  animation: heroDomePulse 1.65s ease-out forwards;\n}\n.heroBullseye {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 14px #a855f7);\n  animation: heroPortalSpin 1.25s linear forwards;\n}\n.heroOmegaSvg {\n  position: absolute; top: 0; left: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 14px #ef4444) drop-shadow(0 0 6px #fca5a5);\n}\n@keyframes heroSpikeRise {\n  0% { opacity: 0; transform: translateX(-50%) scaleY(0.05); }\n  16% { opacity: 1; transform: translateX(-50%) scaleY(1.12); }\n  75% { opacity: 1; transform: translateX(-50%) scaleY(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(0.75); }\n}\n.heroFF4Flare {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 24px #38bdf8) drop-shadow(0 0 10px #ffffff);\n  animation: heroMoonFade 1.8s ease-out forwards;\n}\n@keyframes heroDomePulse {\n  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }\n  20% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); }\n  80% { opacity: 0.92; transform: translate(-50%, -50%) scale(1.12); }\n  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.28); }\n}\n.heroGammaPillar {\n  position: absolute; bottom: 0; width: 110px; height: 55vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(34, 197, 94, .88), rgba(134, 239, 172, .45) 45%, rgba(34, 197, 94, 0));\n  filter: blur(2px);\n  animation: heroPillar .55s ease-out forwards;\n}\n.heroScreenTint {\n  position: fixed; inset: 0; z-index: 2147483646; pointer-events: none;\n  animation: pupFlash .55s ease-out forwards;\n}\n.heroComicPop {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  font: 900 34px/1 \"Impact\", \"Arial Black\", \"Segoe UI\", sans-serif;\n  letter-spacing: 2px; color: #bef264;\n  text-shadow: -3px -3px 0 #14532d, 3px -3px 0 #14532d, -3px 3px 0 #14532d, 3px 3px 0 #14532d, 0 6px 18px rgba(34, 197, 94, .95);\n  animation: heroComicPop 1.05s cubic-bezier(.15, 1.3, .3, 1) forwards;\n}\n.heroDust {\n  position: absolute; width: 6px; height: 6px; border-radius: 50%; pointer-events: none;\n  animation: heroDust 1.8s ease-out forwards;\n}\n.pupQuake {\n  animation: pupQuake .48s cubic-bezier(.36, .07, .19, .97) both;\n}\n.heroWebSvg {\n  position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2147483640;\n}\n\n/* Paw button, Assemble badge, Hero Power badge & Menu */\n.pupBackdrop {\n  position: fixed; inset: 0; z-index: 2147483644;\n  background: transparent; pointer-events: auto;\n}\n.pupBackdrop[hidden] { display: none !important; }\n.pupDock {\n  position: fixed; left: 12px; bottom: 12px; z-index: 2147483645;\n  display: flex; align-items: center; gap: 6px; pointer-events: none; flex-wrap: wrap;\n}\n.pupToggle {\n  pointer-events: auto; width: 32px; height: 32px;\n  border-radius: 50%; border: 1px solid #e2e8f0; background: rgba(255, 255, 255, .95);\n  display: grid; place-items: center; cursor: pointer; color: #c2410c;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, .16); padding: 0; box-sizing: border-box;\n}\n.pupToggle:hover { background: #fff7ed; }\n.pupToggle.off { color: #94a3b8; }\n.pupFocusBadge {\n  pointer-events: auto; display: none; align-items: center; gap: 4px;\n  padding: 5px 10px; border-radius: 99px; border: 1px solid #fed7aa;\n  background: rgba(255, 247, 237, .96); color: #9a3412;\n  font: 700 11.5px/1 \"Segoe UI\", system-ui, sans-serif; box-shadow: 0 2px 6px rgba(15, 23, 42, .14);\n  cursor: pointer;\n}\n.pupFocusBadge.show { display: inline-flex; }\n.pupHeroBadge {\n  border-color: #93c5fd; background: linear-gradient(135deg, #eff6ff, #fef3c7); color: #1e3a8a;\n}\n.pupHeroBadge:hover { filter: brightness(0.96); }\n.pupNormalBadge { border-color: #cbd5e1; background: rgba(255, 255, 255, .96); color: #334155; }\n.pupNormalBadge:hover { background: #fee2e2; border-color: #fca5a5; color: #991b1b; }\n.pupTransformBadge { border-color: #7dd3fc; background: linear-gradient(135deg, #e0f2fe, #f3e8ff); color: #0c4a6e; }\n.pupTransformBadge:hover { filter: brightness(0.95); }\n.pupTransformBadge.is-alt { border-color: #38bdf8; background: linear-gradient(135deg, #0284c7, #7c3aed); color: #ffffff; }\n.pupMenu .btns button.normBtn { border-color: #cbd5e1; background: #f8fafc; color: #334155; }\n.pupMenu .btns button.normBtn.active { border-color: #fca5a5; background: #fef2f2; color: #991b1b; font-weight: 700; }\n.pupMenu .btns button.normBtn:hover { background: #fee2e2; border-color: #f87171; color: #991b1b; }\n\n.pupToggle:focus-visible, .pupMenu button:focus-visible, .pupPhoto a:focus-visible, .pupPhoto button:focus-visible, .pupGecko:focus-visible {\n  outline: 2px solid #f97316; outline-offset: 2px;\n}\n\n.pupMenu {\n  position: fixed; left: 12px; bottom: 52px; z-index: 2147483646;\n  width: min(352px, calc(100vw - 24px)); max-height: min(630px, calc(100vh - 80px)); overflow: auto;\n  background: #fff; border: 1px solid #e2e8f0; border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(15, 23, 42, .24); pointer-events: auto;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; text-align: left; box-sizing: border-box;\n}\n.pupMenu *, .pupMenu *::before, .pupMenu *::after { box-sizing: border-box; }\n.pupMenu[hidden] { display: none !important; }\n.pupMenu .ph { display: flex; align-items: center; gap: 6px; padding: 10px 12px 8px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ph input { flex: 1; min-width: 0; border: 1px solid #e2e8f0; border-radius: 8px; padding: 5px 8px; font: 700 13px/1.2 inherit; color: #0f172a; background: #fff; }\n.pupMenu .ph .visBtn { flex-shrink: 0; white-space: nowrap; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 99px; padding: 4px 10px; font: 700 11.5px/1.3 inherit; cursor: pointer; color: #334155; margin: 0; }\n.pupMenu .ph .visBtn:hover { background: #fff7ed; border-color: #fdba74; color: #9a3412; }\n.pupMenu .ph .visBtn.is-hidden { background: linear-gradient(135deg, #f97316, #ea580c); border-color: #ea580c; color: #fff; }\n.pupMenu .ph .visBtn.is-hidden:hover { filter: brightness(1.06); color: #fff; }\n.pupMenu .ps { padding: 8px 14px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ps:last-child { border-bottom: 0; }\n.pupMenu .pt { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }\n.pupMenu .meter { display: grid; grid-template-columns: 60px 1fr 56px; gap: 6px; align-items: center; margin: 3px 0; font-size: 12px; }\n.pupMenu .bar { height: 7px; border-radius: 99px; background: #f1f5f9; overflow: hidden; }\n.pupMenu .bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #fb923c, #f43f5e); font-style: normal; }\n.pupMenu .btns { display: flex; flex-wrap: wrap; gap: 5px; }\n.pupMenu .btns button { border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 4px 9px; font: 600 11.5px/1.3 inherit; cursor: pointer; color: #0f172a; margin: 0; }\n.pupMenu .btns button:hover { background: #fff7ed; border-color: #fdba74; }\n.pupMenu .btns button.on { background: #ffedd5; border-color: #fb923c; color: #9a3412; }\n.pupMenu .btns button.vil { border-color: #e9d5ff; }\n.pupMenu .btns button.vil.on { background: #f3e8ff; border-color: #a855f7; color: #6b21a8; }\n.pupMenu .btns button.assemble { background: linear-gradient(135deg, #1d4ed8, #dc2626); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.assemble:hover { filter: brightness(1.08); }\n.pupMenu .btns button.ff4 { background: linear-gradient(135deg, #2563eb, #0284c7); color: #fff; border-color: #1e40af; font-weight: 700; }\n.pupMenu .btns button.ff4:hover { filter: brightness(1.08); }\n.pupMenu .btns button.vilassemble { background: linear-gradient(135deg, #581c87, #15803d); color: #fff; border-color: #3b0764; font-weight: 700; }\n.pupMenu .btns button.vilassemble:hover { filter: brightness(1.12); }\n.pupMenu .btns button.dcassemble { background: linear-gradient(135deg, #0f172a, #1d4ed8, #eab308); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.dcassemble:hover { filter: brightness(1.1); }\n.pupMenu .btns button.dc { border-color: #bfdbfe; }\n.pupMenu .btns button.dc.on { background: #dbeafe; border-color: #2563eb; color: #1e3a8a; }\n.pupMenu label.row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 5px 0; font-size: 12.5px; color: #0f172a; cursor: pointer; }\n.pupMenu select { border: 1px solid #e2e8f0; border-radius: 8px; padding: 3px 6px; font: 12.5px inherit; max-width: 170px; background: #fff; color: #0f172a; }\n.pupMenu input[type=range] { width: 130px; }\n.pupMenu .small { font-size: 11.5px; color: #64748b; }\n.pupMenu .stepper { display: inline-flex; align-items: center; gap: 6px; }\n.pupMenu .stepper button { width: 24px; height: 24px; border-radius: 50%; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; padding: 0; line-height: 1; color: #0f172a; }\n.pupMenu .stepper button:hover { background: #ffedd5; border-color: #fb923c; }\n.pupMenu kbd { display: inline-block; min-width: 16px; padding: 0 4px; border: 1px solid #cbd5e1; border-bottom-width: 2px; border-radius: 4px; font: 700 11px/16px inherit; text-align: center; background: #f8fafc; color: #0f172a; }\n\n/* Photo booth */\n.pupPhoto {\n  position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2147483647;\n  background: #fff; border-radius: 14px; padding: 18px 20px; text-align: center; pointer-events: auto;\n  box-shadow: 0 16px 40px rgba(15, 23, 42, .32); display: grid; gap: 8px; min-width: 260px;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; box-sizing: border-box;\n}\n.pupPhoto img { width: min(420px, 80vw); height: auto; border-radius: 8px; box-shadow: 0 0 0 1px #e2e8f0; display: block; margin: 0 auto; }\n.pupPhoto .gB { display: flex; gap: 8px; justify-content: center; margin-top: 4px; }\n.pupPhoto .small { font-size: 11.5px; color: #64748b; }\n.pupPhoto a, .pupPhoto button {\n  border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 5px 14px;\n  font: 600 12.5px/1.3 \"Segoe UI\", system-ui, sans-serif; cursor: pointer; color: #0f172a; text-decoration: none;\n}\n.pupPhoto a.pri { background: #f97316; border-color: #f97316; color: #fff; }\n.pupFlash { position: fixed; inset: 0; z-index: 2147483646; background: #fff; pointer-events: none; animation: pupFlash .5s ease-out forwards; }\n\n/* Keyframes */\n@keyframes pupLegA { 0%, 100% { transform: rotate(28deg); } 50% { transform: rotate(-28deg); } }\n@keyframes pupLegB { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(28deg); } }\n@keyframes pupBob { from { transform: translateY(0); } to { transform: translateY(-3px); } }\n@keyframes pupWag { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }\n@keyframes pupEar { from { transform: rotate(0); } to { transform: rotate(-12deg); } }\n@keyframes pupEleFlap { from { transform: rotate(-8deg); } to { transform: rotate(14deg); } }\n@keyframes pupTrunk { from { transform: rotate(-6deg); } to { transform: rotate(12deg); } }\n@keyframes pupTilt { 0%, 40%, 100% { transform: rotate(0); } 55%, 80% { transform: rotate(-12deg); } }\n@keyframes pupSniff { from { transform: rotate(12deg) translateY(3px); } to { transform: rotate(20deg) translateY(6px); } }\n@keyframes pupBreathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.05); } }\n@keyframes pupZz { 0% { opacity: 0; transform: translate(0, 0) scale(.7); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(14px, -22px) scale(1.2); } }\n@keyframes pupHeart { 0% { opacity: 0; transform: translateY(4px) scale(.6); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px) scale(1.15); } }\n@keyframes pupNuzzle { from { transform: rotate(-4deg); } to { transform: rotate(-14deg) translateY(-1px); } }\n@keyframes pupSpin { 0% { transform: rotate(0); } 100% { transform: rotate(-360deg); } }\n@keyframes pupRoll { 0% { transform: rotate(0); } 50% { transform: translateY(6px) rotate(180deg); } 100% { transform: rotate(360deg); } }\n@keyframes pupBark { 0% { opacity: 0; transform: translateY(6px) scale(.7); } 10% { opacity: 1; transform: translateY(0) scale(1.04); } 85% { opacity: 1; } 100% { opacity: 0; transform: translateY(-6px); } }\n@keyframes pupPaw { from { transform: rotate(-125deg) scaleY(1.1); } to { transform: rotate(-140deg) scaleY(1.1); } }\n@keyframes pupDig { 0%, 100% { transform: rotate(-30deg) scaleY(.7); } 50% { transform: rotate(25deg) scaleY(.7); } }\n@keyframes pupShake { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }\n@keyframes pupWiggle { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }\n@keyframes pupDangle { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }\n@keyframes pupVibe { from { transform: rotate(-8deg) translateY(0); } to { transform: rotate(8deg) translateY(-2px); } }\n@keyframes pupYawn { 0%, 100% { transform: rotate(0); } 40%, 70% { transform: rotate(-22deg); } }\n@keyframes pupFloat { from { transform: translateY(0); } to { transform: translateY(-4px); } }\n@keyframes pupHover { from { transform: translateY(0); } to { transform: translateY(-5px); } }\n@keyframes pupFlame { from { transform: scaleY(0.85) scaleX(0.92); opacity: 0.85; } to { transform: scaleY(1.38) scaleX(1.12); opacity: 1; } }\n@keyframes pupPulse { from { opacity: 0.72; } to { opacity: 1; } }\n@keyframes pupGammaShake { from { transform: translate(-3px, 1px) rotate(-3deg); } to { transform: translate(3px, -1px) rotate(3deg); } }\n@keyframes pupCape { from { transform: rotate(-7deg); } to { transform: rotate(10deg); } }\n@keyframes heroRing { 0% { opacity: .95; transform: translate(-50%, -50%) scale(.15); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(2.5); } }\n@keyframes heroBeam { 0% { opacity: 1; transform: scaleX(0.05) scaleY(1.4); } 30% { opacity: 1; transform: scaleX(1) scaleY(1); } 100% { opacity: 0; transform: scaleX(1) scaleY(0.2); } }\n@keyframes heroTrail { 0% { opacity: .92; transform: scale(1); } 100% { opacity: 0; transform: scale(0.1) translateY(14px); } }\n@keyframes heroBolt { 0% { opacity: 1; } 30% { opacity: 0.25; } 55% { opacity: 1; } 100% { opacity: 0; } }\n@keyframes heroBifrost { 0% { opacity: 0; transform: translateX(-50%) scaleX(0.2); } 18% { opacity: .95; transform: translateX(-50%) scaleX(1.15); } 75% { opacity: .8; transform: translateX(-50%) scaleX(1); } 100% { opacity: 0; transform: translateX(-50%) scaleX(0.1); } }\n@keyframes heroPortalSpin { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(0deg); } 18% { opacity: 1; transform: translate(-50%, -50%) scale(1.05) rotate(120deg); } 82% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(480deg); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.1) rotate(600deg); } }\n@keyframes heroMoonFade { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); } 25% { opacity: .95; transform: translate(-50%, -50%) scale(1.05); } 75% { opacity: .9; transform: translate(-50%, -50%) scale(1); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.15); } }\n@keyframes heroSlash { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); } 22% { opacity: 1; transform: translate(-50%, -50%) scale(1.12); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.25); } }\n@keyframes heroDust { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.2); } }\n@keyframes pupConf { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); } }\n@keyframes pupSpark { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }\n@keyframes pupTwinkle { 0%, 100% { opacity: .2; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.15); } }\n@keyframes pupFlap { from { filter: none; } to { filter: brightness(1.15); } }\n@keyframes pupGecko { 0%, 70%, 100% { margin-top: 0; } 80% { margin-top: -6px; } 90% { margin-top: -2px; } }\n@keyframes pupFlash { from { opacity: .85; } to { opacity: 0; } }\n@keyframes pupQuake {\n  0%, 100% { transform: translate(0, 0); }\n  10% { transform: translate(-10px, 7px); }\n  22% { transform: translate(11px, -8px); }\n  34% { transform: translate(-9px, 6px); }\n  46% { transform: translate(8px, -6px); }\n  60% { transform: translate(-6px, 4px); }\n  74% { transform: translate(5px, -3px); }\n  88% { transform: translate(-2px, 2px); }\n}\n@keyframes heroCraterFade {\n  0% { opacity: 0; transform: translateX(-50%) scaleX(0.35); }\n  8% { opacity: 1; transform: translateX(-50%) scaleX(1.04); }\n  75% { opacity: 0.95; transform: translateX(-50%) scaleX(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleX(1); }\n}\n@keyframes heroPillar {\n  0% { opacity: 0.95; transform: translateX(-50%) scaleY(0.15) scaleX(0.6); transform-origin: 50% 100%; }\n  30% { opacity: 0.9; transform: translateX(-50%) scaleY(1.1) scaleX(1.15); transform-origin: 50% 100%; }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(1.25) scaleX(1.5); transform-origin: 50% 100%; }\n}\n@keyframes heroComicPop {\n  0% { opacity: 0; transform: translate(-50%, -20%) scale(0.25) rotate(-14deg); }\n  20% { opacity: 1; transform: translate(-50%, -65%) scale(1.28) rotate(-5deg); }\n  65% { opacity: 1; transform: translate(-50%, -85%) scale(1.05) rotate(-3deg); }\n  100% { opacity: 0; transform: translate(-50%, -115%) scale(0.95) rotate(0deg); }\n}\n\n/* Sky Tracker Badges (Off-screen upward throws) & Enhanced Iron Man / Thor VFX */\n.pupSkyBadge {\n  position: fixed; top: 6px; left: 0; pointer-events: none; z-index: 2147483643;\n  display: none; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 99px;\n  background: rgba(15, 23, 42, .86); color: #f8fafc; border: 1.5px solid #38bdf8;\n  box-shadow: 0 4px 14px rgba(15, 23, 42, .32), 0 0 10px rgba(56, 189, 248, .45);\n  font: 700 11px/1.1 \"Segoe UI\", system-ui, sans-serif; white-space: nowrap;\n  transform: translateX(-50%); will-change: transform;\n}\n.pupSkyBadge.show { display: inline-flex; }\n.pupSkyBadge.ball { border-color: #facc15; color: #fef08a; box-shadow: 0 4px 14px rgba(15, 23, 42, .32), 0 0 10px rgba(250, 204, 21, .5); }\n.heroJarvisHud {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 5px #facc15);\n  animation: heroPortalSpin 1.4s linear forwards;\n}\n.heroMissile {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px #f97316) drop-shadow(0 0 4px #fef08a);\n}\n.heroBifrostRune {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 6px #e0f2fe);\n  animation: heroCraterFade 4.6s ease-out forwards;\n}\n.heroStormCloud {\n  position: fixed; top: -18px; pointer-events: none; border-radius: 50%;\n  background: radial-gradient(ellipse at center, rgba(15, 23, 42, .82), rgba(30, 58, 138, .48) 55%, transparent 78%);\n  box-shadow: 0 0 36px 12px rgba(56, 189, 248, .35);\n  transform: translateX(-50%);\n  animation: heroDomePulse 1.65s ease-out forwards;\n}\n.heroMjolnirSvg {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #38bdf8) drop-shadow(0 0 5px #ffffff);\n}\n.pup.a-ironman.iron-charge .arc-glow { filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 6px #ffffff); }\n.pup.a-thor.air-dive .whole { transform: rotate(22deg) scale(1.06, 0.94); filter: drop-shadow(0 0 22px #38bdf8); }\n.pup.a-thor.smashing .whole { transform: scale(1.26, 0.74) translateY(10px); filter: drop-shadow(0 0 26px #7dd3fc); }\n\n/* Falcon (EXO-7 Wings & Redwing) + Surtur (Eternal Flame & Twilight Sword) */\n.pup.a-falcon.power-glow { --glow: #ef4444; }\n.pup.a-surtur.power-glow { --glow: #f97316; }\n.pup.a-surtur .body { transform: scale(1.18, 1.24); }\n.pup.a-surtur .leg { transform: scaleX(1.22); }\n.pup.a-surtur svg { filter: drop-shadow(0 0 12px rgba(239, 68, 68, 0.82)); }\n.pup.a-surtur.gamma-charge .spinner { animation: pupGammaShake .08s linear infinite alternate; filter: drop-shadow(0 0 24px #f97316); }\n.pup.a-surtur.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 28px #fb923c); }\n.pup .falcon-wing { transform-box: view-box; transform-origin: 64px 36px; animation: pupFalconWing .48s ease-in-out infinite alternate; }\n.pup.flying .falcon-wing { animation-duration: .18s; }\n@keyframes pupFalconWing { from { transform: rotate(-9deg) scaleY(0.93); } to { transform: rotate(11deg) scaleY(1.07); } }\n.heroTwilightSword {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 18px #f97316) drop-shadow(0 0 8px #fef08a);\n}\n.heroRedwing {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 10px #ef4444) drop-shadow(0 0 4px #ffffff);\n}\n.heroFalconReticle {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 12px #ef4444) drop-shadow(0 0 5px #facc15);\n  animation: heroPortalSpin 1.25s linear forwards;\n}\n\n/* Collapsible Hero/Villain/Ben10 Roster Sections */\n.pupMenu .rosterWrap { border-bottom: 1px solid #f1f5f9; }\n.pupMenu .rosterToggle {\n  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px;\n  padding: 8px 14px; border: 0; background: #f8fafc; cursor: pointer; text-align: left;\n  font: 700 11.5px/1.3 \"Segoe UI\", system-ui, sans-serif; color: #334155;\n  text-transform: uppercase; letter-spacing: .04em; transition: background .15s;\n}\n.pupMenu .rosterToggle:hover { background: #f1f5f9; }\n.pupMenu .rosterToggle.open { background: #fff; border-bottom: 1px dashed #e2e8f0; }\n.pupMenu .rosterToggle.rt-marvel { border-left: 4px solid #dc2626; }\n.pupMenu .rosterToggle.rt-dc { border-left: 4px solid #2563eb; }\n.pupMenu .rosterToggle.rt-vil { border-left: 4px solid #9333ea; }\n.pupMenu .rosterToggle.rt-ben10 { border-left: 4px solid #16a34a; }\n.pupMenu .rosterToggle .rtMeta { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; }\n.pupMenu .rosterToggle .rtCount { font-size: 10.5px; padding: 1px 6px; border-radius: 99px; background: #e2e8f0; color: #334155; }\n.pupMenu .rosterToggle .rtActive { font-size: 10.5px; padding: 1px 7px; border-radius: 99px; background: #ffedd5; color: #9a3412; text-transform: none; letter-spacing: 0; max-width: 112px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pupMenu .rosterToggle.rt-dc .rtActive { background: #dbeafe; color: #1e3a8a; }\n.pupMenu .rosterToggle.rt-vil .rtActive { background: #f3e8ff; color: #6b21a8; }\n.pupMenu .rosterToggle.rt-ben10 .rtActive { background: #dcfce7; color: #166534; }\n.pupMenu .rosterToggle .rtChev { font-size: 12px; color: #64748b; transition: transform .18s; display: inline-block; }\n.pupMenu .rosterToggle.open .rtChev { transform: rotate(90deg); color: #0f172a; }\n.pupMenu .rosterBody { padding: 8px 14px 10px; background: #ffffff; }\n.pupMenu .rosterSub { font-size: 10.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin: 7px 0 4px; }\n.pupMenu .rosterSub:first-child { margin-top: 0; }\n.pupMenu .btns button.ben10 { border-color: #86efac; }\n.pupMenu .btns button.ben10:hover { background: #f0fdf4; border-color: #22c55e; }\n.pupMenu .btns button.ben10.on { background: #dcfce7; border-color: #16a34a; color: #14532d; }\n.pupMenu .btns button.ben10assemble { background: linear-gradient(135deg, #15803d, #16a34a, #0f172a); color: #fff; border-color: #14532d; font-weight: 700; }\n.pupMenu .btns button.ben10assemble:hover { filter: brightness(1.1); }\n.pupMenu .activeHeroBar { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 14px; background: linear-gradient(90deg, #eff6ff, #fef3c7); border-bottom: 1px solid #e2e8f0; }\n.pupMenu .activeHeroBar .ahName { font-size: 11.5px; font-weight: 700; color: #1e293b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n\n/* Venom, Carnage & Ben 10 Ultimate Aliens Visuals & VFX */\n.pup.a-venom .body, .pup.a-ulthumungousaur .body, .pup.a-ultspidermonkey .body, .pup.a-ultwaybig .body { transform: scale(1.16, 1.22); }\n.pup.a-venom .leg, .pup.a-ulthumungousaur .leg, .pup.a-ultspidermonkey .leg, .pup.a-ultwaybig .leg { transform: scaleX(1.2); }\n.pup.a-venom.power-glow { --glow: #e2e8f0; }\n.pup.a-carnage.power-glow { --glow: #ef4444; }\n.pup.a-ulthumungousaur.power-glow { --glow: #22c55e; }\n.pup.a-ultswampfire.power-glow { --glow: #38bdf8; }\n.pup.a-ultechoecho.power-glow { --glow: #38bdf8; }\n.pup.a-ultbigchill.power-glow { --glow: #f97316; }\n.pup.a-ultspidermonkey.power-glow { --glow: #a855f7; }\n.pup.a-ultcannonbolt.power-glow { --glow: #38bdf8; }\n.pup.a-ultwaybig.power-glow { --glow: #38bdf8; }\n.pup.a-ultwildmutt.power-glow { --glow: #ef4444; }\n.pup.a-venom.smashing .whole, .pup.a-ulthumungousaur.smashing .whole, .pup.a-ultspidermonkey.smashing .whole { transform: scale(1.26, 0.74) translateY(10px); }\n.pup.a-ultbigchill svg { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.72)); }\n.pup .bigchill-wing { transform-box: view-box; transform-origin: 64px 36px; animation: pupFalconWing .45s ease-in-out infinite alternate; }\n.pup.flying .bigchill-wing { animation-duration: .17s; }\n.heroUltimatrix {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  filter: drop-shadow(0 0 22px #22c55e) drop-shadow(0 0 8px #bbf7d0);\n  animation: heroMoonFade 1.15s ease-out forwards;\n}\n.heroSonicDisk {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 10px #38bdf8) drop-shadow(0 0 4px #e0f2fe);\n}\n.heroBlueFirePillar {\n  position: absolute; bottom: 0; width: 126px; height: 64vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(37, 99, 235, .94), rgba(56, 189, 248, .72) 45%, rgba(224, 242, 254, 0));\n  filter: blur(2px);\n  animation: heroPillar .62s ease-out forwards;\n}\n.heroCannonSphere {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 14px #38bdf8) drop-shadow(0 0 5px #cbd5e1);\n}\n\n/* Transformers: Prime Section, Buttons & Cybertronian VFX */\n.pupMenu .rosterToggle.rt-tfp { border-left: 4px solid #0284c7; }\n.pupMenu .rosterToggle.rt-tfp .rtActive { background: #e0f2fe; color: #075985; }\n.pupMenu .btns button.tfp { border-color: #7dd3fc; }\n.pupMenu .btns button.tfp:hover { background: #f0f9ff; border-color: #0284c7; }\n.pupMenu .btns button.tfp.on { background: #e0f2fe; border-color: #0284c7; color: #0c4a6e; }\n.pupMenu .btns button.tfpcon { border-color: #d8b4fe; }\n.pupMenu .btns button.tfpcon:hover { background: #faf5ff; border-color: #9333ea; }\n.pupMenu .btns button.tfpcon.on { background: #f3e8ff; border-color: #9333ea; color: #581c87; }\n.pupMenu .btns button.tfpassemble { background: linear-gradient(135deg, #dc2626, #1d4ed8, #7e22ce); color: #fff; border-color: #1e3a8a; font-weight: 700; }\n.pupMenu .btns button.tfpassemble:hover { filter: brightness(1.1); }\n.pup.a-optimus .body, .pup.a-bulkhead .body, .pup.a-megatron .body { transform: scale(1.14, 1.2); }\n.pup.a-optimus .leg, .pup.a-bulkhead .leg, .pup.a-megatron .leg { transform: scaleX(1.18); }\n.pup.a-optimus.power-glow { --glow: #38bdf8; }\n.pup.a-bumblebee.power-glow { --glow: #facc15; }\n.pup.a-arcee.power-glow { --glow: #38bdf8; }\n.pup.a-bulkhead.power-glow { --glow: #84cc16; }\n.pup.a-megatron.power-glow { --glow: #a855f7; }\n.pup.a-starscream.power-glow { --glow: #ef4444; }\n.pup.a-soundwave.power-glow { --glow: #a855f7; }\n.pup.a-bulkhead.smashing .whole, .pup.a-optimus.smashing .whole { transform: scale(1.25, 0.75) translateY(10px); }\n.heroStarSaber {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 8px #ffffff);\n}\n.heroEnergonWave {\n  position: absolute; left: 0; bottom: 8px; width: 110px; height: 190px; pointer-events: none; will-change: transform, opacity;\n  filter: drop-shadow(0 0 22px #38bdf8) drop-shadow(0 0 10px #e0f2fe);\n}\n.heroWreckBall {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #84cc16) drop-shadow(0 0 4px #1f1f1f);\n}\n.heroLaserbeak {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 12px #a855f7) drop-shadow(0 0 4px #e879f9);\n}\n.heroGroundBridge {\n  position: absolute; width: 112px; height: 112px; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%);\n  border: 6px dashed #22c55e;\n  box-shadow: inset 0 0 28px #38bdf8, 0 0 32px 10px rgba(34, 197, 94, .85);\n  background: radial-gradient(circle, rgba(186, 230, 253, .65), rgba(34, 197, 94, .55) 48%, rgba(15, 23, 42, .7) 75%, transparent 82%);\n  animation: heroPortalSpin 1.45s linear forwards;\n}\n\n/* Transformers: Prime Vehicle & Plane Alt-Modes */\n.pup .tfp-alt-wrap, .pup .tfp-alt { display: none; }\n.pup.tfp-alt .whole { display: none !important; }\n.pup.tfp-alt .tfp-alt-wrap { display: inline; transform-box: view-box; transform-origin: 64px 72px; }\n.pup.tfp-alt.a-optimus .alt-optimus,\n.pup.tfp-alt.a-bumblebee .alt-bumblebee,\n.pup.tfp-alt.a-arcee .alt-arcee,\n.pup.tfp-alt.a-bulkhead .alt-bulkhead,\n.pup.tfp-alt.a-megatron .alt-megatron,\n.pup.tfp-alt.a-starscream .alt-starscream,\n.pup.tfp-alt.a-soundwave .alt-soundwave { display: inline; }\n.pup.tfp-alt.run .tfp-alt-wrap, .pup.tfp-alt.walk .tfp-alt-wrap { animation: pupCarBounce .14s ease-in-out infinite alternate; }\n.pup.tfp-alt.flying .tfp-alt-wrap { animation: pupHover .82s ease-in-out infinite alternate; }\n.pup.tfp-alt .tfp-wheel { transform-box: fill-box; transform-origin: center; }\n.pup.tfp-alt.run .tfp-wheel, .pup.tfp-alt.walk .tfp-wheel { animation: pupWheelSpin .24s linear infinite; }\n.pup.tfp-alt.zoom .tfp-wheel { animation-duration: .12s !important; }\n.pup .tfp-jet-flame { display: none; transform-box: fill-box; transform-origin: right center; }\n.pup.tfp-alt.flying .tfp-jet-flame, .pup.tfp-alt.run .tfp-jet-flame { display: inline; animation: pupJetBurn .09s linear infinite alternate; }\n.pup.tfp-shifting .spinner { animation: pupTransformShift .34s cubic-bezier(.22, 1.35, .36, 1); filter: drop-shadow(0 0 22px #38bdf8) drop-shadow(0 0 8px #ffffff); }\n@keyframes pupWheelSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n@keyframes pupCarBounce { from { transform: translateY(0); } to { transform: translateY(-2.2px); } }\n@keyframes pupJetBurn { from { transform: scaleX(0.82) scaleY(0.92); opacity: 0.86; } to { transform: scaleX(1.38) scaleY(1.12); opacity: 1; } }\n@keyframes pupTransformShift {\n  0% { transform: scale(1, 1) rotate(0deg); }\n  30% { transform: scale(1.24, 0.62) rotate(-10deg); }\n  65% { transform: scale(0.82, 1.24) rotate(8deg); }\n  100% { transform: scale(1, 1) rotate(0deg); }\n}\n\n\n/* Dino varieties (3D high-res transparent sprite sheet poses!) */\n.pup.br-dinoyellow { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinopout { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinoderp { --fur: #facc15; --fur2: #eab308; --ear: #eab308; --belly: #fef3c7; --accent: #fb7185; --eye: #15803d; --claw: #5c2c0c; }\n.pup.br-dinomint { --fur: #6ee7b7; --fur2: #34d399; --ear: #34d399; --belly: #ecfdf5; --accent: #fda4af; --eye: #0f766e; --claw: #3f6212; }\n.pup.br-dinopink { --fur: #fda4af; --fur2: #fb7185; --ear: #fb7185; --belly: #fff1f2; --accent: #f43f5e; --eye: #15803d; --claw: #881337; }\n\n.pup.sp-dino .sp-dino-el { display: inline; }\n.pup.sp-dino .eyeIris { display: inline; }\n.pup.sp-dino .eyeOpen { transform-box: view-box; transform-origin: 104px 29px; transform: scale(1.24); }\n\n/* Show 3D Dino sprite rig when Dino is active (outside superhero/TFP costumes) */\n.pup .dino-upright-wrap { display: none; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .whole { display: none !important; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .dino-upright-wrap { display: inline; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .bubble { margin-bottom: 12px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .pupSelDot { top: -22px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .hearts { top: -18px; }\n.pup.sp-dino:not(.hero-active):not(.tfp-alt) .zz { top: -12px; }\n.pup.sp-dino.nap:not(.hero-active):not(.tfp-alt) .zz { top: 8px; }\n\n/* Color tints for Mint & Strawberry Dino variants */\n.pup.sp-dino.br-dinomint .dino-sprite-img { filter: hue-rotate(108deg) saturate(0.86) brightness(1.04); }\n.pup.sp-dino.br-dinopink .dino-sprite-img { filter: hue-rotate(-52deg) saturate(0.96) brightness(1.06); }\n\n/* 6-Pose State Switching (Pout, Walk, Tongue, Wave, Sit, Nap) */\n.pup .dino-pose { display: none; transform-box: view-box; transform-origin: 64px 77px; }\n.pup .dino-stage { transform-box: view-box; transform-origin: 64px 77px; }\n.pup .dino-accs { transform-box: view-box; transform-origin: 64px 77px; }\n\n/* Default idle pose: Pouty (Iconic Photo 1) */\n.pup.sp-dino .dino-p-pout { display: inline; }\n.pup.sp-dino.br-dinoderp .dino-p-pout { display: none; }\n.pup.sp-dino.br-dinoderp .dino-p-tongue { display: inline; }\n\n/* Walking / Running / Zooming -> Walking pose (Top-Center) */\n.pup.sp-dino.walk .dino-pose, .pup.sp-dino.run .dino-pose { display: none; }\n.pup.sp-dino.walk .dino-p-walk, .pup.sp-dino.run .dino-p-walk { display: inline; }\n\n/* Sitting -> Sitting pose (Bottom-Center) \u2014 Pouty/Derp variants keep their signature faces! */\n.pup.sp-dino.sit:not(.br-dinopout):not(.br-dinoderp) .dino-pose { display: none; }\n.pup.sp-dino.sit:not(.br-dinopout):not(.br-dinoderp) .dino-p-sit { display: inline; }\n\n/* Playful / Goofy / Eating / Tugging / Dangling / Belly / Zoom -> Tongue-Out pose (Top-Right) */\n.pup.sp-dino.bow .dino-pose, .pup.sp-dino.dig .dino-pose, .pup.sp-dino.tug .dino-pose,\n.pup.sp-dino.eat .dino-pose, .pup.sp-dino.look .dino-pose, .pup.sp-dino.dangle .dino-pose,\n.pup.sp-dino.belly .dino-pose, .pup.sp-dino.zoom .dino-pose { display: none; }\n.pup.sp-dino.bow .dino-p-tongue, .pup.sp-dino.dig .dino-p-tongue, .pup.sp-dino.tug .dino-p-tongue,\n.pup.sp-dino.eat .dino-p-tongue, .pup.sp-dino.look .dino-p-tongue, .pup.sp-dino.dangle .dino-p-tongue,\n.pup.sp-dino.belly .dino-p-tongue, .pup.sp-dino.zoom .dino-p-tongue { display: inline; }\n\n/* Petting / High-Five (paw) / Vibing / Typing / Photo -> Happy Waving pose (Bottom-Left) */\n.pup.sp-dino.pet .dino-pose, .pup.sp-dino.paw .dino-pose, .pup.sp-dino.vibe .dino-pose,\n.pup.sp-dino.typing .dino-pose, .pup.sp-dino.photo .dino-pose { display: none !important; }\n.pup.sp-dino.pet .dino-p-wave, .pup.sp-dino.paw .dino-p-wave, .pup.sp-dino.vibe .dino-p-wave,\n.pup.sp-dino.typing .dino-p-wave, .pup.sp-dino.photo .dino-p-wave { display: inline !important; }\n\n/* Sad -> Pouty pose (Top-Left) */\n.pup.sp-dino.sad .dino-pose { display: none !important; }\n.pup.sp-dino.sad .dino-p-pout { display: inline !important; }\n\n/* Sleeping -> Curled-up Sleeping pose (Bottom-Right) & hide upright hats during nap */\n.pup.sp-dino.nap .dino-pose { display: none !important; }\n.pup.sp-dino.nap .dino-p-nap { display: inline !important; }\n.pup.sp-dino.nap .dino-accs { display: none !important; }\n\n/* Lively Sprite Animations (Bouncy waddle, joyful sway, squishy idle, gentle breathing) */\n.pup.sp-dino .dino-stage { animation: dinoIdleBreathe 2.6s ease-in-out infinite; }\n.pup.sp-dino.walk .dino-stage { animation: dinoSpriteWalk .48s ease-in-out infinite; }\n.pup.sp-dino.run .dino-stage { animation: dinoSpriteRun .26s ease-in-out infinite; }\n.pup.sp-dino.zoom .dino-stage { animation: dinoSpriteRun .18s ease-in-out infinite !important; }\n.pup.sp-dino.sit .dino-stage { animation: dinoIdleBreathe 2.2s ease-in-out infinite; }\n.pup.sp-dino.nap .dino-stage { animation: pupBreathe 2.1s ease-in-out infinite; }\n.pup.sp-dino.pet .dino-stage, .pup.sp-dino.paw .dino-stage, .pup.sp-dino.vibe .dino-stage { animation: dinoSpriteWave .45s ease-in-out infinite alternate !important; }\n.pup.sp-dino.bow .dino-stage, .pup.sp-dino.eat .dino-stage, .pup.sp-dino.dig .dino-stage { animation: dinoSpritePlay .26s ease-in-out infinite alternate; }\n.pup.sp-dino.tug .dino-stage { animation: pupShake .14s linear infinite alternate; }\n.pup.sp-dino.dangle .dino-stage { transform-origin: 64px 8px; animation: pupDangle .34s ease-in-out infinite alternate; }\n.pup.sp-dino.stretch .dino-stage { animation: none; transform: scale(0.93, 1.09); }\n.pup.sp-dino.chubby .dino-stage { transform: scale(1.07, 1.02); }\n.pup.sp-dino.land-squash .dino-stage { animation: none; transform: scale(1.22, 0.78) translateY(5px); transition: transform 0.08s ease-out; }\n.pup.sp-dino.photo .dino-stage { animation: none !important; transform: none !important; }\n\n@keyframes dinoIdleBreathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.022, 0.982); } }\n@keyframes dinoSpriteWalk {\n  0%, 100% { transform: translateY(0px) rotate(-3.2deg) scale(1.02, 0.98); }\n  25% { transform: translateY(-4.2px) rotate(0.5deg) scale(0.98, 1.03); }\n  50% { transform: translateY(0px) rotate(3.2deg) scale(1.02, 0.98); }\n  75% { transform: translateY(-4.2px) rotate(-0.5deg) scale(0.98, 1.03); }\n}\n@keyframes dinoSpriteRun {\n  0%, 100% { transform: translateY(0px) rotate(-5.5deg) scale(1.05, 0.95); }\n  50% { transform: translateY(-6.5px) rotate(5.5deg) scale(0.96, 1.05); }\n}\n@keyframes dinoSpriteWave {\n  from { transform: rotate(-4deg) translateY(0px) scale(1.01, 0.99); }\n  to { transform: rotate(4.5deg) translateY(-3.5px) scale(0.99, 1.03); }\n}\n@keyframes dinoSpritePlay {\n  from { transform: translateY(0px) scale(1.05, 0.95) rotate(-3deg); }\n  to { transform: translateY(-5px) scale(0.96, 1.04) rotate(3deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #pupLayer *, #pupFx *, .pupGecko { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }\n}\n@media print {\n  :host { display: none !important; }\n}\n";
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
    ['dino', '🦖 Dino']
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
    dino: { label: 'Dino', hero: 'Dino', emoji: '🦖', calls: ['Rawr~ 🦖', 'Bleh! 😛', 'Hungry~ 🍗', 'Hehe! 💛'], happyCalls: ['Yay! 💛', 'Bleh! 😛♥', 'Rawr ♥'], snd: 'dino' }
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

  // Embedded high-res 3D transparent Dino sprites (all 6 poses from reference sheet!)
  var DINO_SPRITES = {"pout": "data:image/webp;base64,UklGRkQgAABXRUJQVlA4WAoAAAAQAAAAhwAA2wAAQUxQSN4JAAABsIb/nyFJ0u8fkT220ePF2bZt39q2h2fbtm9tDda27R0se3rV0/GP/+9FYyqiIup1REwA2lN84wCga97bdlj68/+ced6Fl1y0+vi//PC4nd66qAsDGy8ov2sAYPp7jvn/zU8at9Z6bjn5G5/sBoDGFc57AK8++twnOGhU1TioqmrkoM9c/s13jgLES7m8ANuvuo4kLWg0br1FDZEk7/jhmwB4KZMT4J3/fI5kUGNK02Ak1+02HvBSHvHAR1eTDJE5xkDynuUzAV8aD7ztPNLUmK0q+ehxkyCuKA2m/CQwKvOOgbxnJ8CXQxw+fA+pzN+UPO/lcFIIB6wwBmNbRmXvgYArgsf4fzNGtq2S/5wIXwCPuZczGNvYAm9YBN92HotvZ2CbBz7wcjRt5rHkbga2vXLjq+HbymH6bQwsoHLDq+DbSNzoSxlYROWjS+DaRjz+w8BCKm+fLK5dPA5jYDEDT4RvE4dXb1ErBwOPgm8L8V1XU1lQ0y2vhGsHj6MYWFTlFd5Jfk66e6KVhYH7wbcB/kllYaM9MlEkN4/XaLTSULkUTX4nUVlcsw2TRfLyeGUwFlh5NJrcfslQomj3jhbJSTD5MVqJqPwCmpwafInKMtl5cDk5nGWFMvZtA5ePw9xnaWVi4GFo8mmwO5WFVq6By8fjRAulMvbOhctFMH49rVRUfhFNLh7vZWSxA3+TT4PvMZQr8lqRXASXUstlfKYbLg+H2Ztp5WLkh+Hz8PggjQUPXI4mjwYrGUqmPAEuD4cTqCWLvNVDchB03c5YMuOz8+Dy6O6llYzGd8Hn4PEOGoseuC+aHBrsTi3dz3P5DkPZlOfB5eDxb2rZIu8ZAclAcHHpjH2L4dIJuu5kLBsj3w+fw9RNtMIFHoImncOSvgr8LgeP17H4ytWQHN7NWLrIu0dAMvg0tXTGZ+fBJWuwa/lofAt8BgcxFE+5cxZHVSBwBZoMllbh7/AZLK+Aci0kg5UViLzVQ9J9pQLG9RNyWFmF3jk5rKjClm3h0h1bBXt5DodWga/OYW9qDV6Vww5ViC9L5/FJxgr0Lcnh3bQKPD4Fku7NLH/kbT6dw6uMVjrlGXBIt31/+QK/hSaDRc+Xz/g++Ay6e4sXuWkiJJlg+hPFC/Y/eGQwZWPxIj+Rx9RNpYt2/1iRTiDwOHjkMKV0MW6YKpLFtCcKF3gAPLKY01M25aWNR44OS14omsVnXwqXyUtjySzw8/DI0uONLHngKjTI5TPUYlk/f4ZGMmmwD0OxlL+GF2TzzWKZ8ZtwglwdTqYWKm7ZD06Qq2Dk3YxlMr4wxzlk6/AqMysTlbtKk0+DoxlYrAvh8xFcTi0VI7+EJheP91hkuWzjQvhsVlPLxcjrxsFl4fFJRpY88JwRTjIQP/J2KxsD/wEv6Rr8iMrCB/4UXlJ5fIJqpWPgMjSJHLZ7yiKLb4G7o0kibtzVVFbQYv/74BNIg38xsIqRj8+Ha12DpQyspPLixkurPN4X1WrBwJ/Dt8hJ9wZG1jPwE/Ct8TibyopGe3iqk1Z47MvAqgb+Db4FTub1xFgXKt8P3wKcQmV1bh7pZGs83kdldQMPht8KcSOvrVG0jdNEhtdgVyorrPwa/LBERt5msUZmT80SNxyPHaissnIV/HBELrNKRVs/SWQoj3cxstLKQ+CHcjiBoVbRbuuSIRy27zOrFSM/CD+Yx7cYWO3A4+EGERl1F2O9jL1zIQM8PsjIiisPQDPYXyzUbS0cAMGkDYw1M+t/KRzg8VFGVj1wGZoBv7dQN+VFIhB03cVYN+PzC+E8XqvGyiv3QNPgcIbaBR4P73F8/SIfGg2MuoexdjR7I7BtoFUv8ADgk4zsAP4M/IihfpHXeaym1s/45NzRdzHWj7S3L+yhdQCRO77d2AkqV+7A2Bn8/mhqZ3DqDzuDyMv+3BkY7z6esTN4+JROYdOpncJjp3UK6/9H7Qzu/XNnEHnjjzqF84/tDJS/25HWGRzzpshO0PjhmRtp9TP2dMuV1PopLxb8laF+gd8A9qPWz+yNwKvMrHZq13jB6PsZq8c90Hj83kLl1O4aLeLxLsba8bPwEBl5i8WqKX8BD6DB/tRKxUhS7Sx4ASAy/n6LdRpUuSMaDPT4EkONjOtupEXbNEVkEHj8jaFCyrcfGfv7uT88Bhc3Zh3jIGr1MIYpx1D5R3gM7TCjN8YBNY28F9s+tPnn3skw0OAQBpJbTnuaVgvlacDkOYBguOJxDkPkPTiDWovAlegCnGD4Tmbfzxf0Uvk3Qy0iPwgvDlvt8dIHyb/hZ9Uw9s6BoJUe8/581ouwrBqRNzi02GHg3tRKKE+EbxGcd134dDUCf4mmVQA83kqrxneSOLxEabVYlmjW0/U4OImguZ2xDsq9kkBwMbUWX4JP4fHfWkR+IE2D7zHUgXw9XJpDK2HUF6X6DLUSPXPSeLyJVoXI9RMgKRwW9dHqcGdXGsG4hxlroLwcgqSCa6h1OAMujcfJdQj8B3yqXzLU4Ydo0jQ4rBZLU3l8krEGyj3TvY5Wh4/Cp3GY9xytAuQbUgnGPMhYPmP/9nBpAFxZh56ZkEQeJzKUL/KB0cka/KwO10sGR9dAuQYOyb5MrcE/0aTyeActE9MQgmocaHGgaghBLYfAH6VzeInSsohs58ClOczenIfxyf/97k//Onnd9bff+9D6Desfuf+O6y8+818/Oe6gx2k57JdOMP5Rxgwib1qIwf3IcRMnTRw/2mPwddR0yi/n0NyRg9kLL0eX994JhivON6OaXzHk8En4VACuyUF5BhoMLkNjYIO9qTl8JoOuZh01XeCxMtTWOryXlsMeaJKNG3VqDspPwrdIsGAzLVngcRlMGfuPDIzxZXAt67qNMYOfZzB+8q+yeGZey+BwNjWZ8r/wqdzCWd/IYuNUSKs8fmk5nA6XSuZ2H8aYLPLGBi33+AxjBsfDp8Ko7XZmeuXFkJYJJm+0mCrwV2iSYeSbe2jpToBvGTyOY78liry2EUklGH8VY6rA76NpHbxbzRgtiTFsD5cKDX7MkO6wJA6vOTeSMVorLGgYyLfBJ/N4DdUSWXwpXAIIuj533vMkNZpFVTNTjWbGyCEfnimSDE5OZF8a5flwSOqAEe/47jV9bKH+bNWKH/38lyvmQZDD3PtoKSz2viIVxAMY+87lN/b1P3jWHq9+9av2O/2qzS/0b7n6AxhSkKPD/L8ENZKmqtGGiBo0BNU+vQIOycV5AG7egnEYclb3giWj0fhmoCBPB/yGISoHt2hkjBzmd8WnAyDeA4BrnHNeBAMdMm/8i24mGTetXn3RQ70c/Po/HbjXAUv/cuafdugSyQKAOCcYUpxzgjYc+9699339DACT5+1w+uMx3HSUoOhWUDggQBYAADBjAJ0BKogA3AA+MRaJQ6IhIRP5jfggAwSzIjwoABjfIZ9Hpl/zP5T+zbYf7h/aP05/dPdB3W9WeZ/zp/w/um+X3/K9Zv6p/6XuF/rJ+xfrh+wD9zfUf+xn7ce6x/p/1791n7OewB/TP836Xfsi/tx7CP84/rXppfuH8F/7e/uP8CP81/wP/j6wD1AP4B1uf0AfLHpp+Rn7Ed4f7u9ossb+z/uekHfkH84/2GTMfVf93+pflfa2ffDzRP+N5OXi1/aP9f7An8k/tH/b9mD+y/7v+f/KL3AfnH+X/7/+X+AP+S/03/ef3b97P834HP3J9jr9XWsyN98s5b9FL3rDqZeOyxnQnRG+1sdNwT1bVuyfHGQ1H5ZmfTShJNB0hhI5z+O0AJjcOKkFu++w4twb53IFJpTKsr/AF9veRcdsl2+4v9e6BYrRXMwcqpSEFgmJmCtNSV11EObhszuACYYUwX/j3GsSrsV+/QugiSMBf5S/Ka7uPopdDuuEAo7YNem1RYSVluUlsCG70pqWKCNxFVqXVq6kKLJ2nkJ9+IEsAOjTp/CDi53pyB3FxjIVm+1SkBICzvjOV20F0Wt+h00bx1OiYf1W7PyOZdwboOTvday6FsUC3yLvcghZmJWnrcFfrNpUdEXPCHpVNl/RgwhUk/o4mUmtbX53cdfbZ3SzB4PuCOZ5iSFIMSYGJoV0ThO21tXAvQPxJidGkQVStpauvM51gmElqr2/Gu77w6c6SQGKCzzw2ScGsaeymGkly4l0RemtLts7ghhgmSGCnHjA8fHfkP1hVEUnJqqhAIECiNnDFKQ9LCg+jjFfBat5FQK7MtP95voEu291B4e+FzWMGquioXZoWiUtv6kADyUtSShJx0zjC3PMcBYawtVPb51/Ly/qRD6/zGTmGfnwjGEZVzHmaNA44513elAizkHzrltj+lUojr/8J2BWP3r9Mt7t/OhUkp0yQksMh1mV9/liazi1DLE4KM4ky6xLXVwJML+MW3LQ0XCeSquzz/NOm4rWOLbqnVhBMneFrcDPEbc2Ydnlg3tlyPkr+eUri7mhkB7kxQAA/vaRsDd1YEVOQkIPRonY3xCzT/7iTYWi3Fb/DpI0K88in0RTXHCsNCzcl03fDeTZPzp4bfrQUdc5acYeJboHMn4KxBpqUYnvAyluQW+y019itar82z3ZHgaVK05QhKv6K/h6gJT5KuyIc/lcU/eAtWErFyHQKn8UPbgSWjEANZKx3tTbUmM/nGpqBtuiFYBeV4xVxvo7M1a6nFf10lVD7HnrwqhpWKob7yEcISGPKaqmFH6eIhPJEGTFc9COS0VZOyCYDScHsS1Z/nUEf03NAidZFhm3Hjh4VpPwtxHyj0ufHr78EV7q2IlMKuyICOOg1TGXDGSdY3fqkEgKbZYhC12HhdlNOgagPk1tZX4em0uxdl5CmLg0kDlDzikzC9D/3QaoswFcBE/+I8Kag41NI6cT+G2/v0FPkRDS5QaCHNYZ1jbreGoWt+JyKL2rfVqbKW22TEaVYXP0rZ4Pf537gssPCsfAOJEpHk/4tmXy0Q7Y8j7FnDpOUGK0GkFyvk3YMuCSGtPY0uaHaAg7m7Wju4A0aaxhnsNZLOcbgbeIKPNJQFAXcv1acvMb/dmAABVHoRd8sktaWrWIMIsgQlV3ohhlziRJj9wPNtMImscVSOfbtt2ODdje/yhtmGGgxZb8CF+03HhKrGYzmeD4DmonqEjzwRVQgKZ3zng8Tgqw5nIDDGbD1ylWScEDw21alw45DzepLhoJpGbP7plyzUrRCq1Df5cWpZLOcGzAWsuLzCU25v46ZkhCf9nIUX8Swanehl9fxwkBRUCG0RAi1H+SEdrARWc4wwY/+48gWUPPRlZM9lKXmalNIvzaeabk8dZzfJYOYgl6M1+PS1Ik6ljVjjd0DrQNMvyqsZRkf1OLgw9EmjihuuFz1YJlU5XG+w1IB8XZsnBi4bBLEYIQEmUBoM8JKodXKjlS9gomBWTDDvvM5CrVVhN6mP8q8dbNPXAAQbusoBWcW/BdeoUNaEEuyzzabtfF7zva6nvhQMqnMKapZT+YyeA1+4qPvyY2G1fyS2D70dUYY5sVdFx1yV1sarDtJZ2Fk2UjwdnXswJiXjHRkd33E+Y5FsUrfx2ZwU14NnvMVeuMboWlzNP3fTos+DehGG/PcM/Ai8LeLhGp6AUWhPMfiNU6Uy3rvnIpaaoCCqPMkzz1xC7KgwAdD7mb7Po60SlmS8e9LcxIKFrnlhYpzSHLHQhQ9TkMU72MPT0O5CjEu7cQ4C27VnUz9okx1UYVVr4eLctwO9UYtKaprgKU5AAfAIMosQn8thh/kP+8jenKnqHqvUo+8Du4Gcf0x8Px8L92aRnFBfiK6+rvtr8H4iWSoZE27E26pWACN/qXzWiBlAEp3Ry4eGsDUx6NlAV2k9m7DObWpPaNdjlo1cN2e1ewcUvK7QQXkhc+Fb8z0NgJT+0Q0eKLap6PiFZmrgd61fiJyf5/ryOg0wjnZ+P4qeS9PPh48DSYZqQhCoWGu6hlAR6r7oYAvh/K+9jgXeoS9baCU9vCYJEV3q3SVO/M7ptMcfa5b/O8imHoiMKd+rqoCPuAvZZnU/VWVuUyOOEgdO1E/2pPkA3pYvOrjokttD4mzOpBuYOngrXb/IxvOCaeeMJrDa87VuZw2yG4YkdEYLaDERNosTJpmNB+o03au6p++GxYC3kQVo3OHTLNRXJ1D6XxOLbZcSnqq0CxYW0BSq1Ij/mYKEIpDw0jsMXZOKsWWoaWekoeIv7o8I0pTB/k3ml6y9iCRInGV9eHOYhA/uEs/L7cyDe42/pDzVgRfC4wUl2fccpRNnSn8vW6+MhQwr1/W8zJg4cb7zzebpKSaCyvXwOUApKytFK6EaybToaTOQ/Dyv5CvPwndQYp4QSf1cI/doZQBtxT/qZ75CKzOpmCiLxB7KRzoLOC5V6eKdYVCQJ0nf0Mr+TfIUfRw+xu4EH09PZoKjHDLAW5OsuASdSOqFtufapQLXel3Z87+CX5cD/i3irfgdj32fi+txEJSPqvn2BFEDGiYTHbDXnu8kM9ptJiZiKAcKQNcMxGP0a9no589RoN30daMN4vN9bWPp0Rk0ZY1CVr96EAat6TxeUzDxEQgHPDKiQg2c33OOpM7bBH0ZAcFPnkN0xFrJU9MuNCFd2XbO2vR+/70hhHkvUy14hWFIw3i4mpuq7QzMXNr0d//C3MoOo9zx2MIUlNe05tUFSQhCiVnkYUVk2IWeqswvVDtvilgFXXbolxamtcRWN1eOa5RFBdH8DVYDovzMwgRrcGvexHPYFe3J21nR4KflyawcA/86j/gWdpL/RVxe4Lc3DEFjO+2Vyp3XmJGp2hMBnpoXevGYJe4gnyzhnzwzUr5HeoTTAySvTxNch3sA3LAoPEaA3hejZFUIjTCjR9KT/50PZw4C9I/ylmzW6op2XqEVs9NurodVtHcQPFDp1IxpElSUVl7IVW6QC7DURv9FKaI+6OyfqU66gA0tDERdCxc7V5MaEB4QiTRIc3c/OCbJJwQXw5OEGsyhTNP2N2h3HGva/zmRwA0uT0shotA+ad15fCk5wOifq3B82cqbEBCuNhCqtFdRmuCT6XiOynJSOYicSweg0kW2Qee9luiTlB4wfc6jkHaaA0ovCu1jllHxRB3LX/mREhSAHbwb5kL9vRXlb4HzGWFEXpTbHZZ1r3iXiUKKmFGztD12gtc/HCBVd/hfcn+cPhJNM2Oth2YRDwhfhxauAbIaaco47DEXN65rQ2/9kkVU5+lRtJpkyTvP5NKifqsflwri4ipw2x5EHQx0fv2tT5FSMJC/8wrezOOWOnaQ68cqQl+u2WULzcq4u1mOdhL3xWYaI6zPnQHegWkLIqsk5oQs1Z72QWFjMe0DjrQZX+liqxYGBMvm01dYYaxsa6/zMWK5E84CPhk0JXltxO6XY3XhsJj84ZXIZwUlNMzi7MzR0Q3Q2n/Fjf/jKhQO50OVWIbdZ78+GGKLorKn2keeHcWW77T7scMvMNpuXrBOsBpKRtZNNyLHbFtjF9Xf1BoA66ENNFF4qZ9sCsQPNFIdi1W8Bev5o0Nm8+X8R4IYX0xjJOfgcGtzgN6aNgqiwvhFmrxD1QmmOwZNUSDXpNO7glcw3FAkMRITZ1mxmVvJ0Qb0DnkX/oiQ4XqMwnRohauviZhcCNcBmfwhsSpZS3CIBVAmFdjGT9RlWWtr0F1/Bz3xk+yVmmWiq5VfVP2etAMNHzac6KsUF6ejyoL23q3V7ZGqv9kZBtkfjw7D10SsxNFS9RZrjXBTb/PkCxtb5lianY2TGKC8CQ9Vy5k8Qa1AKU7LKcFDxR81WR0eJjTInMNpi8+W4zWjxbIpZJ04JO+nHDPZND9uSD/uiO6I9fLvbUnVAD4zhlsuklTCKY/2PWDE5qn4cuzkOAYC+xMFl7reS7+JPWRB+8N30fwXLGykriuwkiyDqnyyjopSwAKbRmDPzshFIQCS1zUMxiolMJMcsyiXNmmMrpw9bu1XNQm4ooV7OtBN+ox0F5fcv10dRWrQ5BM+LXu3sFJmbrkBQnU65+Hy71HgwgHF30vjJoPjm7hN056XTe0wl6XAMp43I9tpwqUY7THdsli1mKgG9gyErmx+kyo9xieGnFq+oum9u23PsyBA/c7u3Mggj8DW0NfW9+DLa7Co1vxSNjnqqS3MhCu5e7v5wgBvfbsg2hEJLvRFqYaFS9xvkHAlJEOb1dv5w1NPvNSGfy/QtTuvVCLGd1y18yOcv8uVYeMzti3oOUm2jir9i25R3EZdn73jTlC1swbTmkAIe8RBxxeWgWC0ODLxldS8A0BK1vspgC0peier2+bsDEInlS6o33wYsqLKhyKtXbq2hcjODBvxbJrvMB7BFub1v5QV+YCd2wzj4Mw/LcEHI7Jpcb96sGSylCDiu/JaR1RuYYbNevDqG9FTOgwRvsGQpx/ln4qkHq74YYBvB6DJh6z54tvTV2E0BcJBfEGTAi+L7TTVLP0imITjoZLfq7SZwDZZQQ1SCsk+MKIs/gU05TNqEKvvp1yXPDxBKNQ3gxQuB78yFVWRI136KxmJVinF/oWpXxrBNspf6nUvPe3HE4gtw73pDAlTJMpao7HPA4Y1immetTqCGMS4vI0XD7Dj+5A87PlZOExEZHxYj5AmgA/4AWH1eBRslpmmmz+CJbqpjJLzkXClUT+baebXQKL7WFl5O/RorkZJMT+9vow+P9dlhx26zTZcGMY/Vci5az3uT9eHCFsSWgMGU6kHlkxGQYsq5YR8Fvjtv4Tf6fkGfApbRJJGbiG+P3bJq+2mpghXoD1KEs6TwhkFY8/Jo4qIre0xV7Ad5Ml816kViGcSoy63h68940R0jpKAh0Gdi9oWI08DHSSrZN+stF6PgOr8zgS3dGObsVwX0KaA8+Ia8trQZp8OT9V13m/WhjX4jTnjtD72AK3XAZ4RrWXNi6z9HVhxLDuvuiU9/VCu6UEQYjKNSvmz5bV94mJS7DR7RTIzSiNvZyZdtUXxkjUjexzzeRMYn+Pfgk9721Epr8OXAMsXRqiDWTQRkrLVgCMrHiS3CW9Xx0ZIi2SAF+qpuJpJDoJxIppe86G7MxZ6VxuQEwExTCPLdTXV3WN8cSeFSB1aCNWxXxS1geAj2uaWAFwN2iA/7eeHiTneOl6lH3htiECsskzhFZH3bWEhI4tRhx6v8HiEEydP27cxFueQ3GeD34snqWKOvEUbPdDC0SQRoudZe29E5sCs/CxqKWnKbRZbH9AmKAJsh2q89t/TtBe4zt42kA7nqw+COH+7mpAtMcCcRJJRZUT/y96GGTvm+Kzhm66sD2thFcBrU8m+yvbWyEjoCSnhrWbaA/Yzx6YzFVd4LwfPFHK2MX1XzeeZ34nEzrdrdIqK7tIOdL5cZdxy8a1ews3c0YMJLxX8L3S7o4k6v+EW4dW2kgkU9phsSnQ2rqnw31f+3B+UjcXDOpUqDHfUprP3hdkOqq7WQIL71AR0qXQ9zn05WESqkV4PZU2hRGHWAXXu0aZ4gKa0SMwC2RcNVz6iP1cdHUWp6OqMeb1GdJYLbMeE9e9s7U5slEAzHcInnUZOw4xaEvzjsJ4INfFSv7nXLpyb2lQBCSMlsOuckCWIlAFlV3CO3dbImaDXYtb3tbZpMaUNGyjHp2yf6GvazisDt86bQ/peI8xMHIgTjisccuoMzB9qJK0qsDD2z42svKIczQBrzbe7EGpCBPJCo7opgoheQM+TqmTq2HQxX/X5E+mtlSCxkXVBX8hW+xnnXx+2jG8Q+Se2RBEyE8zKwfHOTXzverk9Iz30sDds2N2F5DxD7FcMuX691Sz8D+yujQrqs+fGlHPZAzCNtmdmHfXn4duLfbl2qxFTjBSDmRByHMmjhCSa4eP/Omugs0S3eIh3GSdutzR5t7QRc+tdiB6/wDPwbzcFz38edL7gZ8SDV/PyzGqcXdl4kTGHv59aYiZJgjQn3uv7Ljux+r/M5/CcrozqQ4tcrMqdPJtZ2v4rBwr6j/zmPM1nH8iaizYVBllD/D8BsdP4fqapxIHxJZUp29HpGGNfgqG8tYzXltPWoLCtJNO5V96F583bCX/gtc+4DscLdn4fAy+uIQZ7Ie/YTluEePiQZa3Cnie59ik2/PYgoUWbSZ1Do6Fw9Z6vepGhPG1kbTzekWx+Mu/kWXWYiZITBx/6ux5VOtha9aKeF9Fvq+mBShuaytjmAACm/+OWQ6Q5dSPZek8HyqyAcbCKm7xl+gwUxAPfxPXuqWpNU6mLKn6VJ0PEpnBmmqZnGDGbylJ5IZ4l83JhB3aY0ObMOVQNu3YoUZ0yDzYSzIXP3D3lKH/NZC6pspW8ed/bEiMnvBpU6R903UJnA9nn5aQuk6184jcMw2AYyJFFyeHVy+pPjDwi12NrRfFLCaNI+WrF5krN0Rh/LmympbiZqO/6HKW17mnh6Uhi/Uzpm+nLC8io10eRnnd+SZGGk+7q93H84jDyTmMc17zP2pz7fV27DdsXYOhWzuU0ARfHh/enbOsfI+BazQiat25TohgQM88Wh5mtc4/QY38xVIqkZRf6wmMkMuXeaETxY5JHcK8cLN8jJaKjS79XerwQgEylLfNjV5HMAof0LQAEPAK3F0wRcGj3ynVEthlhdTuWLaZ6XhdiyFTL0FwTOw2Jx8jcm41JRkA8Q8iFXG9Pf48jPcgZFlKcjWtUTKRPsgtNJVnu1ZgxPvNV5jGYJGYbHJ7naCEOLpavwLr3qsmGyjY83HzptB4m/7sPFdps2Ia7hOzrIm/Ljcww9MPprUQsOJVlkq5JFzv6DrkZVWbSwN9Zm906AdxQLrma8lbF/uHkBf0rf1EG8WMxehMLurzCc8Equ6iRWJpGw/YCbwm/4C7symIFNUj9Jye0haFZS4K5m1wnXdTC7WjCe9M++xNu0LG2T+8MyF9AapfRYf88HOspC8QP7QmUQXOVwPfmifOTk/GPk09r07rnKB6jyNecStG04atE6blQcJbmD+eN4qKCNI29eNiSt+Enr/7raFWdUhiHXHjVhkNOXsEltqAim/Hx4AAAAA", "walk": "data:image/webp;base64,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", "tongue": "data:image/webp;base64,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", "wave": "data:image/webp;base64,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", "sit": "data:image/webp;base64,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", "nap": "data:image/webp;base64,UklGRowbAABXRUJQVlA4WAoAAAAQAAAAwgAAewAAQUxQSGoIAAABoEVtmyFJ+iL+GGNt27Zt2+Zgbdu2bdscrW0N12PPdMcf/3dR1VVZ2dVxHRETgA7eSQCAsOhmx1x294sffvb1Vx+989St5x20yQIOAHzwDpnrAwAse/Bd305i3eO/fOjEDeYAgOBzxgsg61/1aWRlUk3VVTWx6tg3TlrFA05cpngBljjnW5LUmIx1W9JoJO3bq1YFIC5DnACr3jeJtJiMxZtGkjrgsF5AcLnhgSXvaSFjYsMtRZJDz5sHEJcVgq7nTyTVWE5TJf86YzZA8sEJ1vqcVGOJUySHHSMQlwkeOHEmo7HkpuSQTQHJAo/O95LKdpiUvGk2hAwQzPE2o7F9qvGnDeBdRydY6GtGtt/IeALgOzbB4r8xsj0n4/3dIR2ZYImhVLZvixw0D6Tj8pjvV0a2+8gfF4d0VN71/JyRTTByxGKQjskJnmdkU4z8eWFIhxRwFSObpPL7ueA7IME+jNYsGDmgq3cdjscyk5KxebbyQYSOxkn4hMpmGtkPoYMRXMLIpmpp+qrwHYpgA1NrLkz8sYd3TcE5L6FGEe9cIc53+YHKZht5M6S9OR+CR5E+BHH1CM6lsuma6jqQ9uSDR2XneVbeYr9+51x2xVWXnX/yIbtvvtycHlUleNeWxwoz1ZoPlR/CtxsfHIAeqx52wzu/j2edccz3r11/1PrzoFKCdxWCN6lsxsq9EdqFEw9g6aOeH8HqSWObqsbq4z6++4hVOgGAD6EL9qeyKSf+3MW78rkAYOmTB8wkSY2azFi7WdKoRpL206PHrjMLAMz5T0rNicojEcrmBOi1zyvTSKomYwNNo7Lyn9evOXb/N5nYpJP93Nm5cgkw54m/kVQ1ltCSKqsbm7Zyb4QyeYeep/1FqhpLbBpVE5uYvQ9fIgEO/Y3UxKw0a1kZUhbvsMY7pBpzM/IShJII/PkzqYn5mfiVuHIIlv2AVOaosWVJlNF57D+e0ZinyiPK4IErSGWuRt5XAo9uT1KN2Zr4hTRM0Pt9Rmascdz8jfKYbTAj89Y2a5DHHEMYmbeJBzfGuZ6D2MrMVV7cEOfldUbmz0MNCbiPrczexFcbEXAyI3NocAMEW5paFn1ZnHfz/8PELPq6OMFLVObRt4UJjmBkJn1VlHcLjEuWS0OKEjxDZS69WpBgZyozWflwMc53/81SPl1bjOBsKvOpfyHeLTI5WTYZty9EcD+VuWycsXwRgjU1WTYlDu1ZiAygMpuVb6PAgD5U5nPktQV4LDIhpYxK3Ks+F9w7VOazsXWZ+gIupDKjE3/pXJdgO6rlVOSTkDo8FvrPEvPqJITanMgHVGa1cSNIbQHXMzKrjePnga8pYH9GyyvlZ6hdsMKUZMytpyG1ODfLj0zM7MgLEWoJeIbK3E7cG1JDwFmMzPA14dsSbGZq2WWcsXgN3s07kokZ9u9scG0EPE9lfif+2qktwbGMzHDlZ3Co6t1SU1LKs7fgqwlepTLPHoNUEexOZZZHXo9Q4XyvYZZyrX81wblU5nnijhAAzs0zPlmeGVuXhQcguJTKPE8c0Q0OcJjjP7NMU74IDyCgL5WZHtkPAYDzn1quGVuWhAeAVZIx09XehkfluYzZxl0hVd6jZpry887OVSw8gZZtm0BQuReNeR55JwRVr6TmWeI3Pb2r9jpTlpmNXRIe1b/NNNq09Zy08Rctz5QD4NsYm2tM3ApSbUK2KYd4V218tjFxa0iV//It8sk2huebcfy88BUfM+UaE3eCVDxCzbZolyFUnJ5xyqcgFRsoM+4D5yp6/M7UALPM+TjAAcDNjIVZSrkzyFdby1JhtJaUOS/DAYDHW9RidOaUiWNi1kS7FlIhWCcVYpz0+CNH7DadljGJ+yNUQHA7YwFM/OAU32ViR2RWFuP4ReGqON/rB2oBNH64y5xjO6LyKh+BR3WPFccxFcBkl3UdzlQusw7EtGVV1xYEW06nFsG/ej1ILVfdZu3BShN5FQQ1Bmw7ibE+Kk9eljGVxjjhr9HjJ02f2dIaVVMyM1Lbg1o5Ir/o5l0tEKz6E1OqzwbhIjKmcpjZlF9+G/nnv/+PGTN69Ogxo/8ZMXToVMbyTZk4oxSRvy8Mj9oFve8kNdWROGJ2nDaVTFGtcZUv3dK3T99+ffv0OeaYo/psudpqK6/6Ji2VrWXUyPEzZqQGmfLzRSGo1wNbfkpatFqifRwEy906kiRT1GSNmJ6M9/RAgReR0UplHD7w40HvT2uEmZH3B3jU7wSdDv+CpKkmq0zkLhABem514TtjWJli1GRWi6WkqhrTj1ddcP5CkNq9995hq09JtVJNenPAO+9pMivGUiI5+VYHQaECYOPb/2GNk/rAAV4AYPbNLnhruLG6aoxRU4qJbT8VADgUGNDlxBFkMiuHmSX74O0B7ylJSylpW5ZS0mQkdejD28M7FOwEwNxbnvvcp/+Nbpkx/tfL4VHpJHgA6Lr8NqfdO/CXaa2scdQHz9127hUn9z1oNhfEoVAB5rhxOkmalaDqK/dcftm5gyZNmTKtlWSq1MTq07+995Al0GARAPBzzrvJZpst0klclUonwaNqp/kX32W/A6964vlfvnr2kPk8Gu8CsNG9w1tJ0iobocOHjvxt97l6AJhzi9NO2X6HXfqyzWmjfvn8nuv6bDYnAEhjACfiUbTzEsSj7c4OALwECSG4BgBOgJUvH/DXDFY3q8OMTJVq3w54disAznm0ed7Qn78Z8uyFRyzRvXNApRePUjrnRMS7uqo77yWEIAKIOIdyeg/Mvc3Rt7393d8TZyQWH0/YYR6IcwCcVIdDjSIiDs3VOZTZOwDoOe/mO/W/9Y7Hv/ll2Mg//x09ZszYMWP+/2v4H98/8+RzL79w2ZYAPOr0AOBC8M45FA5WUDgg/BIAAJBXAJ0BKsMAfAA+MRaIQqIhIRYqbeAgAwSyB1AUSIIZxQP8zzv2F/G/k7+M3ygVn/Af3D9PflJ8quyHrvzDeiP+z6LPV/+o/YK/VP9hewf+5Hql/X/9p/dl/4PrR/s3qAfzv/adZt+5nsH/s76tn/T/bf4O/3C/b74Cf2I/8fsAegBwM34RfpR5rf7/8iP238zH2X+n/LnIW8avyRyg/6HHqf7Pj/7lX/hcmp517A38o/qX+x9TD/e/z/5ge4b6Z/8H+W+Af+Uf0r/cf4L95v8R4Ov2g9kn9dUa7aiOx+6pcvEZyOk3QhqmHx8s0bBQJntyED4/JFwr+BgmlZ7AgWC2IEC7auoJTfnkr6AdWDSmXqZ1m3jESXGm80kF/54q6tLiFDO3XHoRE4GBOirOFrwU8eStcIcBi6QlEDKlNRgzamcngPXfXgO0dvXXH9AtP9IKr+coM1KHnRybgsoYRggl7/Ugj2avdDsmv0Fx7kjxi39V2Q+SE6mAAqnK5XDDRhe3/bMiec97scK657z140YO1fd4StNmbj4lTOU0WW5bOHUoYKxsJQn5PgbqIuz1cQE0ZfeUNTPNeuvXdna0MBKwTfbeua/CfFQ0KzMDAqk+09issQqiT2ZufuUrJzXpdZbf7lop/dL5+0Qmya+waPx0TVqVNtfU37HZcELI2Hv02M6vTjwmZ9J/HdzC606mKMO/IFNs+u30mRVuvphwfH3WS+sWf4l1YJVWVvfhjkV2CkW/OZyN03CxhObmwmLZeNynzLfHR7Wg2bg0ee+zdbIoB/zVe8Ql456XBaCBpej3gg3X8RCA2Uq0ugAT8OtBjRQa0HUb3jzZXuzjgHbAK8MhpHXkbXtBCcR378miGvDWeuh7rkjwjGvXaEFylGzC/FNrGl4Cmq7l/roSo8UNWaXkYtjaMchJES/t0bq49Hnk1QdndsAA/v8NZAAEb/U7wY/HsvTQfx78ntKsLJVrm0dwxz74372SrBwdh2NrBOAieD+0FstKFN8ZCqG5iPJxB70OBCvZT6FIKai5TYFUB6uLQm57s63nby7PDBgIZsY88gEb8Tc+AOwffVlo2LKmLvMCB8VddqH+7VtK+pox8ctc1rG/TtXYYHS7vVSSPelaTDZ58ulFVufGY04vbpRZTWV1LVbYhw+Pb9M3zGnyx5/NBTAlyrr84ZN1WBKp+5XSCJaKrHW8RGnloQi2y/lEbjPhFF60ClEiAgcVLZOfeFwypbK+HzXPZHv0+02pKkDrRo3lnnoHL81W1+v/dgLgYwps18L4QuAiMC/dYNgu9jsj+OTAXK6OgCQsfzp6XMnGYjogP8XUtzp/VcPIZgGGCPMNh+HmV5CTidD3dyGInmQAAO3+wgRKAwrNXgB+cWiQp12JfxWn9B45auLIeTMf8w3H+T9+VkONZjDNSYC9ND7FOVt2r/n+uvIHPeZWHD5GMl6yhJJSMntUteYINFtjnsX02ntOxB7g2nYAxVPVWtPYwghsUiLyYMC6ftgyisJ4YcoZArVbQQPX/D+bRis5TZZBYP5ty8eoqGyOLnuUW68W6RrtFmHoxbS8W2c8GcC66BNar8T9xPq44DLv6PWzOUhCmoT9+kGVpCSZwWga1a2k8GOyLcDBGFAKw8HDMtX4YYvDf4i26RnS+gAsQ82Gm85o6R4ESoaodfwIQ/3mz2GQ2H84UusOgyeTp0itPwgXb0sCGvB2j9P19O7CKt30hV7GDFtqX0oX9hXEBhBRnnpiWcFmuSkw8CpmArKEX2Erb2oRlUDscdBf1cb/fiFtVQZLaLdhuBMnYk4LvusdbRIF+B8EikjveR6Z7nC4/jboYiC/uT6F1NKAOyqxkFXx/M9413Wu+H4+l48vUz3ZXN6DiNeiB0KVMCQ2aHku3ADkQQXTuPS59CVDu4MKqG6cxu7T+ErQb3WNtylE7UoZBG/XZv//9rIKYnSTjj7r2957N3Kjf1Qv5gPb02x8ern00oX8cP/TH5KRfiJahewND1IfoGAN39DprtMYRvsPJRxDquqjuDtd+4TiO6C4YeiLXLIMtXn/3lrmFiu3/yUHq4HxvwZ8I8AdtZdWQv5y/7ah0ol091mRiauOGxAvcLZTOlIQ+EcoNK9xypkME55k/6gLc2a9CUrTE8Zoez/jQIn9fSQoL3plh/MDooanOMtXs+taBEnh2+sEebvpa0ZkMPTBR9/PdAAe9in7NmW/Ey6jchK6KDNiX0qBNDJim3E+qSkCmrHpY5qEtNG9D+9AR/8R+yIcMFAXHzsDZr3MSs0FfvjnT/jxl7FFIZKk+yitAc7M+droKWFNvfNnUsvEbzvcX5C9uCbfQVoq8b45mP/csRlfg5MLWow4YP8zAYzjG0z/WQn6eYEW423P/xDeskdn82uGhF9d8oNPzcwNdwauyF+SahJBvdpR9Bvf+FTEr0VeXeqhAmh6VVfVD6EO029OC+BlEHlktXlaQZ99f9sOuGdJuKBa8HISHmV1hYwNoAuVOp7JcnzRE4YopfIKEavec+MIiTVfRcSZ6unSjkK+6FJ9KEf/0X3d5dtmFX94I9Iwo+klfdIzrjEKB0Cjm+jbb1kY88z4hbFw08tvselzjQtNaG20vSb/TOVSZmQdSyyAiEU1dliBRB20S+utthNUXFJUIfs+lnBw+IQJiICwRnhJCk0k8KLdiSbExNyBWl758CgeN1t8GAwwUKaTb3kQc6WwJFpUGL3FlwR6mpFvH3ts9V3TRwiKbzbWZAWrB8XLA8mkpyqSuYfbyypZCsAxnI8PLdfjsfjNtZ5x4hyp5qAiWdRTiNJd6fXR70+l3xxv4hYfq9l4tOSKewSVcYi/1/Za9UU8/OS4Dm1DphfYMtlZrN+7H/54+1+KsXznjEZiIQdPdWKRSOIg0ZcassmXw/fWwn7QY7IAlX55DrHBcwKCD4BAd/bDacKuovixYsO7DWz75LC6jIHwbb/6dIsYYOJoGp/FX4y8kWNVXJoqR8wsiyrT/1PkzTBeCRafewXMil92wEX4XAywjGaJj/lcPKn8slPt/q9Gry8LOQ5/OW14zZ3+OsqeU5RNzkKkemuhVSGMW9O1ok601uCyfTaphylv8Wn5Rr/3QEPY4UqdNAgZIZWiJ0zi0fB1zyTZB0ixq9PNjomJsX3KEFxm0EvcwvxlpaRT9+kdoNfexUkS16veUswx3fh7xom+l8rZppE7rfgBQb4spqkWZB5umtU1TBa4Z8jfoeyGnUE/+MnDtekrVGUYcTfcoYIiAftl/kCd0w0LyzkGw/PIhDoOU/xfzVdaj7ZbcKWntVpySfWKI/2riXZfmA3YjFJwIT4WHh5sNQqCtXToh3sDQ0/fR1LuesXIMx5OR7OAH6PdZcopd1qCXHa2wWmpQtCVF6ADKKbhF0BJy+ZefW5/E96RRHOmS3fzvn3/ynLJY5xN2ckx6ZAchM/4oZM1+BQdKisNQ0+DKNlx+TZhFSdZjvNfmxP/uqT9f5rcYt4GBIu+nQfI5ZpoZZHBrurWPxOl5gnOfwTDBXouRNZxAYVV+3YZjtZugsHDhLBbp7mQNZBKR/sQLz6XcvZBZ0btz7EC1B++VVDNBKmEO6M01DDzYWCBa/Qu8OPQBePozjH7aBYGvoP3kjoBgOzt8J/e7iZ6flD3uotwBIx2gT92osmU1AF+FKyfd3nqsSR3H+zJU3KwMBcqTUIlP2jwTM/hOVA+efffTmu2BgLZcNyMkW1cUTgRFR7AcQcW/cNSNBEPWihJ4eHXUR73ODpZQl37ii8SgK/DQuHANaHtbP39QLLUqVhu5GgEfgb7LP7TfaD5NIgVvW9YOUkqKzsanhA52ptDNQ87iqgp/p/7ok2h3AqFhHD3sbHS9kX1Q4KAewiTTGQTitWOTJsDsEiO3mp6X7/oIUG57jEf5bN6UFXET0teXQuNcsfDNA/K45YzwHVDytYEIe3uQ6LguCDoXmLJszK8SLJhDUXnKViBdZhbJVp4I+TnQQfKX5saFvsKQshtpVUIYUJOp5qHnAjXze7S5kHNlvtOap/mZPQzp70vJZbRNSdZKNj65hsrI5f5yaG7ZvmbTMK6nRFmyZNcVNPzrUGmyu4BA0zP1pTVjmwDSOeMvoYvYjwkCfcvlocsJ9aP6lXT9Gbgn05T6UvHw2oG4DML+nIzUUGWgcLyLmdutGTwmRzOKgtoJGZExJIvA1ro5Bb6S9XLcqvDV7IUKoCLo+pS1xHXrf/zI5///moDd7tZ9juuPBfmja5mJ0GojPH+SqPGNEdBBzUMP2/eq4uGrYfEoedrJU+f4zQswSsdF8wpGPleXQ0/u5hLQBUHI5YiQPRhynOXt4yMfudiGZyJ9OyTtnh9y6QYmR/Pc6FjiUSIt7QSV4zFNGTiRzkn1K0rX8NNHqP653YlY5r7jflc7Zmlr9FSiYteW4YETtZc+vYexzykGs7hEpAC5DfS2elQbBypIdgMtlRZfG1t9ijuUoYDdWAOA0l42+vr16Rq5JgDRbroapkqjZ+u8O+L+kzuc9CFoWatududoZqYB29RmduFo0NDdt3Fjp4AWxX9IpWf8oQbhNsPcJ4Mktj6T/2iTywFSkb43DVQjgYNrD1pp7UXqROC+jAp2A1pIKhaTrmFtI8/TKr3zcxt69ghdGOabHgLTY6mdVxbNlv2qiviN6OJivIaIQ0IeTCUVInMZ1NfsPXjyXJlO6tmpay9v3Ls7Z88FsC9rlvlaMgoZ9TmzL8NGWIMn4is3kpRSpwXGGzEJJn/6ABU/t7L4GyjT+rXJy2yA/1/kaVlaJRi/JXeKrzguwhSb8D5ENuhLQhhiXnPdcV9hxNblgb7m0wHF2c4Ux/AJGIX4P/ZnlZ9SkUvNbZHPXQYKE7AiYElDcnrGw8sjpcn0RzHJgE+0POpkEEUxsVzkxMdHlB+xDDruzoG4tUoE24C4GORB9oGqgPVlkZPolid8XD98ntjndUiwS1zg4et/lHFG8osOQZfQbwnx1FQ/ZdVwjiVcA5lDc+SWTDPstd8HulH+gLe0AUKbL43T/HOlhw2/kcbIeqcdQf6RQV9XDF+iyP/288X2ajyqTi9Ro3M9/Qv0nUz2akX2ps2Lm9e8/hUhME1nxHk0eizJ/Iftf4sQIQIyoHleJGUrhMLfnLrrtosstZfzdHM/9Ga5etph6HVbj+VMPXumQ/MvYKfxaSBdaj57xBBJ9P5n/jpN6dQk7mGXJ81KKejE3L62X7PWacYfdzR6IJuGROJY+ngJAZ4tGd39XRgtg0b9ewKp/9wiIWOKa5Y+KqJC4MqbkrAkNn1wKjT73iIFN3d6644c4Px5XJb3bso9VVXHIu9aYZsTGk/nt8IDoxeJjkknukNqXe3hdp7G9AD3BPgxn4z/tHTFQB44kdRwENZd4NC4ORHvtt0ECf/t0Hbt5PxxtlKSp/PM/zz0fZ9QXW0Zm2fdx0XxZBYQXXDDDpsMQiSdm13xsOni9w7eTLrQPtsAPiP4L45pih5bLDQnTh7w8fCEXMcp2uK/Tludl5xlR1JOolLKjEc1qbNwRPeDVljSgJL5wnGHv3eWnEbFCNMBpdnVQVXePHEoP94C9Bbj1YIw5fUwcGvv+R/PjkGd/yqkE/i89O8BfiTsXLOHFixUMZ91OL6QFIa+rKRt+ZYvC2mrKmKqbWWivtIOcZKOskxsDCiZnaczG5fWYmVE/0+DykapCdAB1WNXs4eMBFB5Qt75v/t5V8x5hw4I7cE8KWr/3TGwjb7OwaOKadBJX7CQm5jTmnI2OA8cT1rYF36U3Ps5EzPPBoUuELnuykz2Ev1GGKNZgNN+zE1KbuoypE7azAHDKyXUtj6n+JKbiY3bsf0sqT7XPssL7JWntm1JjKSCLAJmZUJPW1eX/2RehykoBHxu+UdjW3/ZZ+rzPmgIJuXGQP5/NmYJK40MF2v6mRVJsHq37YctSGpPao9Dyfhk7ZQLhWH6hU35xqbeFqJWmfAWEKIKFTb1ihHDLwqmkVT/IFAyvuUCIFhpefPsjQFGz+8ZS+BuYWpI098Sz0dW7vdqhv5NK5OlaLkmlxy3ffl1Sb4K/PSph4ztoYTTvFzdiTjm1ujy+IOLqvzfodq3j7yNuaLJT4OvWFTXwh1N3Hf34uct0ZdzAhZBV4pQzZyQDom2w7FoY6Iet6fdA67DqRBh1UgIkGNcC0xDZ1wuDQvAJnR/6KYk60/lDzwhOvCF+9xfqbkSIbU/iPYv/DDc5htXWOL98pIfb7HuOgDk6PaJUieM60pJlCdkl3n+OT9IEM5HIgLVIUqDP1stEklMa5SC4ZvP6K9gK5+kmTVlgzK2ySzs82T2b23yQruXogpTT3rSvxPkuvwV8eDEZJEgm5VGiuCZQeFFMvIy/z1M7eC1sNqz/XgLBvqRbKkq+kQ4SiPk/Fpv7/VufmIGUTV7bhwwlfBIBqmXpCgWnmPv0I+GfCAbT9G8TK5NcSVcoA2JsXnAkQCMUTBQsgHllZtQAAAAA=="};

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

        // === UPRIGHT 3D CHUBBY DINO (All 6 Reference Sheet Poses!) ===
        sv('g', { 'class': 'dino-upright-wrap' }, [
          sv('g', { 'class': 'dino-stage' }, [
              sv('image', { 'class': 'dino-pose dino-p-pout dino-sprite-img', href: DINO_SPRITES.pout, x: '35.72', y: '-14.87', width: '56.56', height: '91.87', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-walk dino-sprite-img', href: DINO_SPRITES.walk, x: '29.94', y: '-14.75', width: '68.12', height: '91.75', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-tongue dino-sprite-img', href: DINO_SPRITES.tongue, x: '36.66', y: '-15.25', width: '54.67', height: '92.25', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-wave dino-sprite-img', href: DINO_SPRITES.wave, x: '29.62', y: '-13.49', width: '68.75', height: '90.49', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-sit dino-sprite-img', href: DINO_SPRITES.sit, x: '29.31', y: '-9.97', width: '69.38', height: '86.97', preserveAspectRatio: 'xMidYMax meet' }),
              sv('image', { 'class': 'dino-pose dino-p-nap dino-sprite-img', href: DINO_SPRITES.nap, x: '23.41', y: '25.22', width: '81.19', height: '51.78', preserveAspectRatio: 'xMidYMax meet' })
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
    var icon = sp === 'cat' ? '🐟' : sp === 'monkey' ? '🍌' : sp === 'elephant' ? '🥜' : sp === 'tortoise' ? '🥬' : sp === 'dino' ? '🍗' : '🦴';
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
      el('div', { cls: 'small', style: { marginTop: '4px' } }, ['Keys: ', el('kbd', { text: 'A' }), ' Marvel · ', el('kbd', { text: 'L' }), ' DC · ', el('kbd', { text: 'V' }), ' Villains · ', el('kbd', { text: 'U' }), ' Ben 10 · ', el('kbd', { text: 'T' }), ' TFP · ', el('kbd', { text: 'X' }), ' Transform · ', el('kbd', { text: 'F' }), ' Power · ', el('kbd', { text: 'Alt+Space' }), ' Hide/Show (v18)'])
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
      el('div', { cls: 'small', style: { marginTop: '5px' } }, ['Press ', el('kbd', { text: 'X' }), ' to switch Vehicle/Robot · ', el('kbd', { text: 'F' }), ' or double-click for power! (v18)'])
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
