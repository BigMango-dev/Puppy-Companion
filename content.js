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
  styleTag.textContent = "\n:host { all: initial; }\n#pupLayer { position: fixed; inset: 0; pointer-events: none; z-index: 2147483641; overflow: hidden; }\n#pupFx { position: fixed; inset: 0; pointer-events: none; z-index: 2147483642; overflow: hidden; }\n#pupLayer.off, #pupFx.off, .pupToy.off, .pupKennel.off { display: none !important; }\n\n.pup {\n  position: absolute; left: 0; bottom: 2px; width: 86px; height: 54px;\n  will-change: transform; pointer-events: auto; cursor: grab;\n  -webkit-tap-highlight-color: transparent; touch-action: none; user-select: none;\n  --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; --accent: #f9a8d4;\n}\n.pup:active { cursor: grabbing; }\n\n/* Dog breeds */\n.pup.br-corgi { --fur: #e2742a; --fur2: #b8541a; --ear: #c9611f; --belly: #ffffff; }\n.pup.br-shiba { --fur: #d08a46; --fur2: #a86a30; --ear: #b97a3b; --belly: #fff7ed; }\n.pup.br-husky { --fur: #8b95a1; --fur2: #646d78; --ear: #737d89; --belly: #ffffff; }\n.pup.br-black { --fur: #3b3b3b; --fur2: #232323; --ear: #2c2c2c; --belly: #e5e7eb; }\n.pup.br-golden { --fur: #e2ab55; --fur2: #b88533; --ear: #c99442; --belly: #fef3c7; }\n.pup.br-dalmatian { --fur: #fbfbfb; --fur2: #d9dde3; --ear: #2b2b2b; --belly: #ffffff; }\n\n/* Cat coats */\n.pup.br-tabby { --fur: #f59e0b; --fur2: #c2410c; --ear: #d97706; --belly: #fffbeb; --accent: #f9a8d4; }\n.pup.br-tuxedo { --fur: #262626; --fur2: #171717; --ear: #1f1f1f; --belly: #ffffff; --accent: #f9a8d4; }\n.pup.br-calico { --fur: #fffbeb; --fur2: #e5e7eb; --ear: #ea580c; --belly: #ffffff; --accent: #f9a8d4; }\n.pup.br-siamese { --fur: #f5e6cc; --fur2: #78553a; --ear: #5c3d28; --belly: #fffaf0; --accent: #e5a9a9; }\n.pup.br-blue { --fur: #7c8b9a; --fur2: #52606d; --ear: #64748b; --belly: #cbd5e1; --accent: #fda4af; }\n.pup.br-white { --fur: #f8fafc; --fur2: #cbd5e1; --ear: #e2e8f0; --belly: #ffffff; --accent: #fbcfe8; }\n\n/* Monkey coats */\n.pup.br-capuchin { --fur: #784421; --fur2: #4a2810; --ear: #5e3418; --belly: #f5d0a9; --accent: #f5d0a9; }\n.pup.br-macaque { --fur: #9c7a54; --fur2: #6e5235; --ear: #7d6040; --belly: #f3dcc4; --accent: #f3dcc4; }\n.pup.br-goldenm { --fur: #d9902b; --fur2: #a16207; --ear: #b45309; --belly: #fde68a; --accent: #fde68a; }\n.pup.br-chimp { --fur: #2e2a27; --fur2: #1c1917; --ear: #3f3834; --belly: #d6b296; --accent: #d6b296; }\n\n/* Elephant coats */\n.pup.br-grey { --fur: #94a3b8; --fur2: #64748b; --ear: #7f8fa6; --belly: #cbd5e1; --accent: #fbcfe8; }\n.pup.br-blueberry { --fur: #7aa7e0; --fur2: #4b79b8; --ear: #6292cf; --belly: #dbeafe; --accent: #bfdbfe; }\n.pup.br-dumbo { --fur: #f2a7be; --fur2: #d67a98; --ear: #e88ca9; --belly: #fce7f3; --accent: #fbcfe8; }\n.pup.br-goldene { --fur: #eab354; --fur2: #b88228; --ear: #d49b3b; --belly: #fef3c7; --accent: #fde68a; }\n\n/* Hulk overrides coat to bright gamma green! */\n.pup.a-hulk { --fur: #22c55e !important; --fur2: #15803d !important; --ear: #16a34a !important; --belly: #4ade80 !important; --accent: #86efac !important; }\n\n/* Species visibility */\n.pup .sp-el { display: none; }\n.pup.sp-dog .sp-dog-el { display: inline; }\n.pup.sp-cat .sp-cat-el { display: inline; }\n.pup.sp-monkey .sp-monkey-el { display: inline; }\n.pup.sp-elephant .sp-elephant-el { display: inline; }\n\n/* Coat pattern details */\n.pup .spots, .pup .tabby-stripes, .pup .calico-patches { display: none; }\n.pup.sp-dog.br-dalmatian .spots { display: inline; }\n.pup.sp-cat.br-tabby .tabby-stripes { display: inline; }\n.pup.sp-cat.br-calico .calico-patches { display: inline; }\n.pup.a-hulk .spots, .pup.a-hulk .tabby-stripes, .pup.a-hulk .calico-patches { display: none !important; }\n.pup.a-ironman .spots, .pup.a-ironman .tabby-stripes, .pup.a-ironman .calico-patches { display: none !important; }\n\n.pup svg { width: 100%; height: 100%; overflow: visible; display: block; transition: filter 0.2s; }\n.pup .ol { stroke: #1f1f1f; stroke-width: 3.2; stroke-linejoin: round; stroke-linecap: round; }\n.pup .leg, .pup .tail, .pup .head, .pup .body, .pup .ear, .pup .whole, .pup .spinner, .pup .breathe, .pup .trunk { transform-box: view-box; }\n.pup .legBF { transform-origin: 34px 58px; }\n.pup .legBN { transform-origin: 38px 58px; }\n.pup .legFF { transform-origin: 72px 58px; }\n.pup .legFN { transform-origin: 76px 58px; }\n.pup .tail { transform-origin: 22px 42px; }\n.pup .head { transform-origin: 84px 40px; }\n.pup .earB { transform-origin: 90px 18px; }\n.pup .earF { transform-origin: 100px 16px; }\n.pup .trunk { transform-origin: 112px 38px; }\n.pup .whole { transform-origin: 60px 76px; }\n.pup .spinner { transform-origin: 60px 50px; }\n.pup .body { transform-origin: 56px 46px; }\n\n/* Accessories, Avengers armor & mouth items */\n.pup .acc { display: none; }\n.pup.a-santa .acc-santa, .pup.a-party .acc-party, .pup.a-collar .acc-collar, .pup.a-bandana .acc-bandana,\n.pup.a-batik .acc-batik, .pup.a-postman .acc-postman, .pup.a-raincoat .acc-raincoat,\n.pup.a-glasses .acc-glasses, .pup.a-sunglasses .acc-sunglasses, .pup.a-goldcollar .acc-goldcollar,\n.pup.a-ironman .acc-ironman, .pup.a-hulk .acc-hulk, .pup.a-thor .acc-thor,\n.pup.a-cap .acc-cap, .pup.a-spidey .acc-spidey,\n.pup.m-ball .m-ball, .pup.m-bone .m-bone, .pup.m-trophy .m-trophy, .pup.m-lantern .m-lantern,\n.pup.m-ketupat .m-ketupat, .pup.m-lamp .m-lamp, .pup.m-flag .m-flag,\n.pup.m-cup .m-cup, .pup.m-kopi .m-kopi { display: inline; }\n\n/* Iron Man & Spider-Man masks replace base eyes cleanly */\n.pup.a-ironman .eyeOpen, .pup.a-ironman .eyeShut,\n.pup.a-spidey .eyeOpen, .pup.a-spidey .eyeShut { display: none !important; }\n\n/* Iron Man flying flames & glow */\n.pup .repulsor-flame { display: none; transform-box: view-box; transform-origin: 50% 0%; }\n.pup.a-ironman.flying .repulsor-flame { display: inline; animation: pupFlame .11s linear infinite alternate; }\n.pup.a-ironman .arc-glow { animation: pupPulse 1.4s ease-in-out infinite alternate; }\n.pup.a-ironman.flying .whole { animation: pupHover 1.1s ease-in-out infinite alternate; }\n.pup.a-ironman.flying .leg { transform: rotate(22deg); }\n.pup.a-ironman.flying .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n\n/* Hulk muscular swelling & rage shake */\n.pup.a-hulk .body { transform: scale(1.16, 1.24); }\n.pup.a-hulk .leg { transform: scaleX(1.22); }\n.pup.a-hulk.gamma-charge .spinner { animation: pupGammaShake .09s linear infinite alternate; filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.air-dive .whole { transform: rotate(24deg) scale(1.08, 0.94); filter: drop-shadow(0 0 18px #22c55e); }\n.pup.a-hulk.smashing .whole { transform: scale(1.28, 0.74) translateY(11px); filter: drop-shadow(0 0 22px #4ade80); }\n.pup.shield-out .cap-shield-mounted { display: none !important; }\n\n/* Thor cape flutter & lightning aura */\n.pup.a-thor .thor-cape { transform-box: view-box; transform-origin: 76px 36px; animation: pupCape .55s ease-in-out infinite alternate; }\n.pup.a-thor.power-glow svg { filter: drop-shadow(0 0 10px #38bdf8); }\n.pup.a-ironman.power-glow svg { filter: drop-shadow(0 0 12px #38bdf8); }\n\n.pup.chubby .body { transform: scale(1.1, 1.14); }\n.pup.a-hulk.chubby .body { transform: scale(1.2, 1.26); }\n\n/* Moving */\n.pup.run .legBF, .pup.run .legFN { animation: pupLegA .32s linear infinite; }\n.pup.run .legBN, .pup.run .legFF { animation: pupLegB .32s linear infinite; }\n.pup.run .whole { animation: pupBob .16s ease-in-out infinite alternate; }\n.pup.run .tail { animation: pupWag .32s ease-in-out infinite alternate; }\n.pup.run .earB { animation: pupEar .32s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .earF, .pup.sp-elephant.walk .earF { animation: pupEleFlap .42s ease-in-out infinite alternate; }\n.pup.sp-elephant.run .trunk, .pup.sp-elephant.walk .trunk { animation: pupTrunk .55s ease-in-out infinite alternate; }\n.pup.zoom .legBF, .pup.zoom .legFN { animation-duration: .2s !important; }\n.pup.zoom .legBN, .pup.zoom .legFF { animation-duration: .2s !important; }\n.pup.walk .legBF, .pup.walk .legFN { animation: pupLegA .6s linear infinite; }\n.pup.walk .legBN, .pup.walk .legFF { animation: pupLegB .6s linear infinite; }\n.pup.walk .tail { animation: pupWag .4s ease-in-out infinite alternate; }\n.pup.a-hulk.run .legBF, .pup.a-hulk.run .legFN, .pup.a-hulk.run .legBN, .pup.a-hulk.run .legFF { animation-duration: .42s; }\n\n/* Poses */\n.pup.sit .whole { transform-origin: 34px 74px; transform: translateY(11px) rotate(-18deg); }\n.pup.sit .legBF, .pup.sit .legBN { transform: rotate(-85deg) scaleY(.5); }\n.pup.sit .legFF, .pup.sit .legFN { transform: rotate(18deg) scaleY(1.27); }\n.pup.sit .tail { animation: pupWag .22s ease-in-out infinite alternate; }\n.pup.sit .head { animation: pupTilt 2.4s ease-in-out infinite; }\n.pup.sit.paw .legFN { transform: rotate(-125deg) scaleY(1.1); animation: pupPaw .5s ease-in-out infinite alternate; }\n.pup.sniff .head, .pup.eat .head { animation: pupSniff .5s ease-in-out infinite alternate; }\n.pup.eat .head { animation-duration: .18s; }\n.pup.sniff .tail, .pup.eat .tail { animation: pupWag .5s ease-in-out infinite alternate; }\n.pup.nap .whole { transform: translateY(10px); }\n.pup.nap .leg { transform: rotate(-80deg) scaleY(.55); }\n.pup.nap .legFF, .pup.nap .legFN { transform: rotate(-95deg) scaleY(.6); }\n.pup.nap .head { transform: rotate(14deg) translate(-2px, 6px); }\n.pup .eyeShut { display: none; }\n.pup.nap .eyeOpen, .pup.pet .eyeOpen { display: none; }\n.pup.nap .eyeShut, .pup.pet .eyeShut { display: inline; }\n.pup.nap .breathe { animation: pupBreathe 1.8s ease-in-out infinite; transform-origin: 55px 56px; }\n.pup.bow .whole, .pup.dig .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.bow .legFF, .pup.bow .legFN { transform: rotate(-11deg) scaleY(.62); }\n.pup.bow .tail, .pup.dig .tail { animation: pupWag .15s ease-in-out infinite alternate; }\n.pup.dig .legFF { animation: pupDig .18s linear infinite; }\n.pup.dig .legFN { animation: pupDig .18s linear infinite reverse; }\n.pup.sad .head { transform: rotate(16deg) translateY(4px); }\n.pup.sad .earB, .pup.sad .earF { transform: rotate(38deg); }\n.pup.sad .tail { transform: rotate(40deg); }\n.pup.tug .whole { transform-origin: 34px 76px; transform: rotate(-9deg); }\n.pup.tug .legFF, .pup.tug .legFN { transform: rotate(-24deg); }\n.pup.tug .head { animation: pupShake .14s linear infinite alternate; }\n.pup.tug .tail { animation: pupWag .12s ease-in-out infinite alternate; }\n.pup.dangle .whole { transform-origin: 60px 30px; animation: pupDangle .35s ease-in-out infinite alternate; }\n.pup.dangle .leg { animation: pupWiggle .18s ease-in-out infinite alternate; }\n.pup.dangle .tail { animation: pupWag .2s ease-in-out infinite alternate; }\n.pup.belly .spinner { transform-origin: 62px 46px; transform: translateY(12px) rotate(180deg); }\n.pup.belly .leg { animation: pupWiggle .25s ease-in-out infinite alternate; }\n.pup.belly .eyeOpen { display: none; }\n.pup.belly .eyeShut { display: inline; }\n.pup.pet .tail { animation: pupWag .12s ease-in-out infinite alternate !important; }\n.pup.pet .head { animation: pupNuzzle .7s ease-in-out infinite alternate !important; }\n.pup.look .head { transform: rotate(-16deg); }\n.pup.look .tail { animation: pupWag .18s ease-in-out infinite alternate; }\n.pup.spin .spinner { animation: pupSpin .7s cubic-bezier(.4, 0, .2, 1) 1; }\n.pup.flipT .spinner { animation: pupSpin .9s cubic-bezier(.4, 0, .2, 1) 1 reverse; }\n.pup.roll .spinner { animation: pupRoll 1s ease-in-out 1; transform-origin: 60px 58px; }\n.pup.stretch .whole { transform-origin: 38px 76px; transform: rotate(11deg); }\n.pup.stretch .head { animation: pupYawn 1.4s ease-in-out 1; }\n.pup.vibe .head { animation: pupVibe .42s ease-in-out infinite alternate !important; }\n.pup.vibe .tail { animation: pupWag .24s ease-in-out infinite alternate !important; }\n.pup.typing .tail { animation: pupWag .14s ease-in-out infinite alternate !important; }\n.pup.photo *, .pup.photo { animation: none !important; }\n\n/* Bubbles, hearts, notes, zzz */\n.pup .bubble {\n  position: absolute; left: 44px; bottom: 58px; max-width: 240px; padding: 3px 9px; border-radius: 11px; background: #fff;\n  box-shadow: inset 0 0 0 2px #1f1f1f, 0 2px 6px rgba(15, 23, 42, .12);\n  font: 700 12px/17px \"Segoe UI\", system-ui, sans-serif; color: #1f1f1f;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; pointer-events: none; transform-origin: 0 100%;\n}\n.pup.flipped .bubble { left: auto; right: 44px; transform-origin: 100% 100%; }\n.pup .bubble.show { animation: pupBark var(--bt, 1.6s) ease-out 1 forwards; }\n.pup .hearts { position: absolute; left: 54px; top: -10px; pointer-events: none; }\n.pup.flipped .hearts, .pup.flipped .zz { left: auto; right: 54px; }\n.pup .hearts i { position: absolute; font-style: normal; color: #e11d48; font-size: 13px; animation: pupHeart 1s ease-out 1 forwards; }\n.pup .hearts i.note { color: #2563eb; font-weight: 700; }\n.pup .zz { position: absolute; left: 54px; top: -8px; font: 700 13px/1 \"Segoe UI\", system-ui, sans-serif; color: #64748b; opacity: 0; }\n.pup.nap .zz { animation: pupZz 2.4s ease-out infinite; }\n.pup .cloud { position: absolute; left: 40px; top: -30px; font-size: 22px; line-height: 1; opacity: 0; filter: grayscale(1); }\n.pup .cloud::after { content: '\\\\2602'; position: absolute; left: 4px; top: 14px; font-size: 11px; color: #60a5fa; }\n.pup.sad .cloud { opacity: .85; animation: pupFloat 1.6s ease-in-out infinite alternate; }\n.pupShadow { position: absolute; bottom: 2px; height: 5px; border-radius: 50%; background: rgba(15, 23, 42, .14); }\n\n/* Ball, treats, kennel */\n.pupToy {\n  position: fixed; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; z-index: 2147483642;\n  pointer-events: auto; cursor: grab; touch-action: none;\n  background: radial-gradient(circle at 35% 35%, #fde047, #eab308 70%);\n  box-shadow: inset 0 0 0 2.5px #1f1f1f; will-change: transform;\n}\n.pupToy:active { cursor: grabbing; }\n.pupToy::after { content: ''; position: absolute; inset: 3px 7px; border-left: 2px solid #1f1f1f; border-right: 2px solid #1f1f1f; border-radius: 50%; opacity: .5; }\n.pupToy.carried { display: none; }\n.pupItem { position: fixed; left: 0; top: 0; font-size: 18px; line-height: 1; will-change: transform; pointer-events: none; transition: opacity .4s; }\n.pupItem.fade { opacity: 0; }\n.pupKennel { position: fixed; right: 10px; bottom: 2px; width: 74px; height: 64px; z-index: 2147483640; pointer-events: none; }\n\n/* Effects, Hero VFX & visitors */\n.pupConf { position: absolute; width: 7px; height: 11px; border-radius: 2px; font-style: normal; animation: pupConf 1.8s cubic-bezier(.2, .6, .4, 1) forwards; }\n.pupSpark { position: absolute; width: 5px; height: 5px; border-radius: 50%; font-style: normal; animation: pupSpark 1.2s ease-out forwards; }\n.pupStar { position: absolute; color: #fbbf24; font-size: 10px; font-style: normal; animation: pupTwinkle 2.2s ease-in-out infinite; opacity: .7; }\n.pupFly { position: absolute; font-size: 18px; line-height: 1; will-change: transform; }\n.pupFly.bf { animation: pupFlap .25s ease-in-out infinite alternate; }\n.pupCat { font-size: 24px; }\n.pupGecko {\n  position: fixed; z-index: 2147483642; border: 0; background: none; padding: 2px;\n  font-size: 20px; line-height: 1; cursor: pointer; transform: rotate(-90deg);\n  animation: pupGecko 3s ease-in-out infinite; transition: top .7s ease-in, opacity .7s; pointer-events: auto;\n}\n.pupGecko.away { top: -40px !important; opacity: 0; }\n.pupLaser {\n  position: fixed; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;\n  background: #ef4444; box-shadow: 0 0 8px 3px rgba(239, 68, 68, .6);\n  z-index: 2147483643; pointer-events: none; display: none;\n}\n\n/* Superhero VFX */\n.heroRing {\n  position: absolute; border-radius: 50%; pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.2);\n  animation: heroRing .65s cubic-bezier(.15, .8, .3, 1) forwards;\n}\n.heroArmorPiece {\n  position: absolute; pointer-events: none; border-radius: 6px; border: 2px solid #1f1f1f;\n  box-shadow: 0 0 12px 3px rgba(56, 189, 248, .85);\n  transition: transform .36s cubic-bezier(.22, 1.15, .36, 1), opacity .15s;\n}\n.heroBeam {\n  position: absolute; height: 14px; border-radius: 99px; pointer-events: none;\n  background: linear-gradient(90deg, #e0f2fe, #38bdf8 40%, #facc15 100%);\n  box-shadow: 0 0 18px 6px rgba(56, 189, 248, .85);\n  transform-origin: 0 50%;\n  animation: heroBeam .48s ease-out forwards;\n}\n.heroDebris {\n  position: absolute; border-radius: 3px; border: 1.5px solid #1f1f1f; pointer-events: none;\n  animation: pupConf .95s cubic-bezier(.15, .7, .35, 1) forwards;\n}\n.heroTrail {\n  position: absolute; width: 7px; height: 7px; border-radius: 50%; pointer-events: none;\n  animation: heroTrail .42s ease-out forwards;\n}\n.heroBoltSvg {\n  position: absolute; top: 0; pointer-events: none; overflow: visible;\n  filter: drop-shadow(0 0 12px #38bdf8);\n  animation: heroBolt .45s ease-out forwards;\n}\n.heroPropSpin {\n  position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform;\n  filter: drop-shadow(0 0 8px rgba(56, 189, 248, .75));\n}\n.heroCrater {\n  position: absolute; bottom: 0; pointer-events: none; overflow: visible;\n  transform: translateX(-50%);\n  animation: heroCraterFade 4.4s ease-out forwards;\n}\n.heroGammaPillar {\n  position: absolute; bottom: 0; width: 110px; height: 55vh; pointer-events: none;\n  transform: translateX(-50%);\n  background: linear-gradient(to top, rgba(34, 197, 94, .88), rgba(134, 239, 172, .45) 45%, rgba(34, 197, 94, 0));\n  filter: blur(2px);\n  animation: heroPillar .55s ease-out forwards;\n}\n.heroGammaFlash {\n  position: fixed; inset: 0; z-index: 2147483646; pointer-events: none;\n  background: radial-gradient(circle at 50% 88%, rgba(74, 222, 128, .48), rgba(34, 197, 94, .12) 55%, transparent 80%);\n  animation: pupFlash .45s ease-out forwards;\n}\n.heroComicPop {\n  position: absolute; pointer-events: none; transform: translate(-50%, -50%);\n  font: 900 34px/1 \"Impact\", \"Arial Black\", \"Segoe UI\", sans-serif;\n  letter-spacing: 2px; color: #bef264;\n  text-shadow: -3px -3px 0 #14532d, 3px -3px 0 #14532d, -3px 3px 0 #14532d, 3px 3px 0 #14532d, 0 6px 18px rgba(34, 197, 94, .95);\n  animation: heroComicPop 1.05s cubic-bezier(.15, 1.3, .3, 1) forwards;\n}\n.pupQuake {\n  animation: pupQuake .48s cubic-bezier(.36, .07, .19, .97) both;\n}\n.heroWebSvg {\n  position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2147483640;\n}\n\n/* Paw button, Focus badge, Hero Power badge & Menu */\n.pupDock {\n  position: fixed; left: 12px; bottom: 12px; z-index: 2147483643;\n  display: flex; align-items: center; gap: 6px; pointer-events: none;\n}\n.pupToggle {\n  pointer-events: auto; width: 32px; height: 32px;\n  border-radius: 50%; border: 1px solid #e2e8f0; background: rgba(255, 255, 255, .95);\n  display: grid; place-items: center; cursor: pointer; color: #c2410c;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, .16); padding: 0; box-sizing: border-box;\n}\n.pupToggle:hover { background: #fff7ed; }\n.pupToggle.off { color: #94a3b8; }\n.pupFocusBadge {\n  pointer-events: auto; display: none; align-items: center; gap: 4px;\n  padding: 4px 10px; border-radius: 99px; border: 1px solid #fed7aa;\n  background: rgba(255, 247, 237, .96); color: #9a3412;\n  font: 700 11.5px/1 \"Segoe UI\", system-ui, sans-serif; box-shadow: 0 2px 6px rgba(15, 23, 42, .12);\n  cursor: pointer;\n}\n.pupFocusBadge.show { display: inline-flex; }\n.pupHeroBadge {\n  border-color: #93c5fd; background: linear-gradient(135deg, #eff6ff, #fef3c7); color: #1e3a8a;\n}\n.pupHeroBadge:hover { filter: brightness(0.97); }\n\n.pupToggle:focus-visible, .pupMenu button:focus-visible, .pupPhoto a:focus-visible, .pupPhoto button:focus-visible, .pupGecko:focus-visible {\n  outline: 2px solid #f97316; outline-offset: 2px;\n}\n\n.pupMenu {\n  position: fixed; left: 12px; bottom: 52px; z-index: 2147483645;\n  width: min(326px, calc(100vw - 24px)); max-height: min(600px, calc(100vh - 80px)); overflow: auto;\n  background: #fff; border: 1px solid #e2e8f0; border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(15, 23, 42, .24); pointer-events: auto;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; text-align: left; box-sizing: border-box;\n}\n.pupMenu *, .pupMenu *::before, .pupMenu *::after { box-sizing: border-box; }\n.pupMenu[hidden] { display: none !important; }\n.pupMenu .ph { display: flex; align-items: center; gap: 8px; padding: 11px 14px 8px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ph input { flex: 1; min-width: 0; border: 1px solid #e2e8f0; border-radius: 8px; padding: 5px 8px; font: 700 13px/1.2 inherit; color: #0f172a; background: #fff; }\n.pupMenu .ps { padding: 8px 14px; border-bottom: 1px solid #f1f5f9; }\n.pupMenu .ps:last-child { border-bottom: 0; }\n.pupMenu .pt { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 6px; }\n.pupMenu .meter { display: grid; grid-template-columns: 60px 1fr 56px; gap: 6px; align-items: center; margin: 3px 0; font-size: 12px; }\n.pupMenu .bar { height: 7px; border-radius: 99px; background: #f1f5f9; overflow: hidden; }\n.pupMenu .bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #fb923c, #f43f5e); font-style: normal; }\n.pupMenu .btns { display: flex; flex-wrap: wrap; gap: 5px; }\n.pupMenu .btns button { border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 4px 9px; font: 600 12px/1.3 inherit; cursor: pointer; color: #0f172a; margin: 0; }\n.pupMenu .btns button:hover { background: #fff7ed; border-color: #fdba74; }\n.pupMenu .btns button.on { background: #ffedd5; border-color: #fb923c; color: #9a3412; }\n.pupMenu label.row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 5px 0; font-size: 12.5px; color: #0f172a; cursor: pointer; }\n.pupMenu select { border: 1px solid #e2e8f0; border-radius: 8px; padding: 3px 6px; font: 12.5px inherit; max-width: 158px; background: #fff; color: #0f172a; }\n.pupMenu input[type=range] { width: 130px; }\n.pupMenu .small { font-size: 11.5px; color: #64748b; }\n.pupMenu kbd { display: inline-block; min-width: 16px; padding: 0 4px; border: 1px solid #cbd5e1; border-bottom-width: 2px; border-radius: 4px; font: 700 11px/16px inherit; text-align: center; background: #f8fafc; color: #0f172a; }\n\n/* Photo booth */\n.pupPhoto {\n  position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2147483647;\n  background: #fff; border-radius: 14px; padding: 18px 20px; text-align: center; pointer-events: auto;\n  box-shadow: 0 16px 40px rgba(15, 23, 42, .32); display: grid; gap: 8px; min-width: 260px;\n  font: 13px/1.4 \"Segoe UI\", system-ui, sans-serif; color: #0f172a; box-sizing: border-box;\n}\n.pupPhoto img { width: min(420px, 80vw); height: auto; border-radius: 8px; box-shadow: 0 0 0 1px #e2e8f0; display: block; margin: 0 auto; }\n.pupPhoto .gB { display: flex; gap: 8px; justify-content: center; margin-top: 4px; }\n.pupPhoto .small { font-size: 11.5px; color: #64748b; }\n.pupPhoto a, .pupPhoto button {\n  border: 1px solid #e2e8f0; background: #fff; border-radius: 99px; padding: 5px 14px;\n  font: 600 12.5px/1.3 \"Segoe UI\", system-ui, sans-serif; cursor: pointer; color: #0f172a; text-decoration: none;\n}\n.pupPhoto a.pri { background: #f97316; border-color: #f97316; color: #fff; }\n.pupFlash { position: fixed; inset: 0; z-index: 2147483646; background: #fff; pointer-events: none; animation: pupFlash .5s ease-out forwards; }\n\n/* Keyframes */\n@keyframes pupLegA { 0%, 100% { transform: rotate(28deg); } 50% { transform: rotate(-28deg); } }\n@keyframes pupLegB { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(28deg); } }\n@keyframes pupBob { from { transform: translateY(0); } to { transform: translateY(-3px); } }\n@keyframes pupWag { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }\n@keyframes pupEar { from { transform: rotate(0); } to { transform: rotate(-12deg); } }\n@keyframes pupEleFlap { from { transform: rotate(-8deg); } to { transform: rotate(14deg); } }\n@keyframes pupTrunk { from { transform: rotate(-6deg); } to { transform: rotate(12deg); } }\n@keyframes pupTilt { 0%, 40%, 100% { transform: rotate(0); } 55%, 80% { transform: rotate(-12deg); } }\n@keyframes pupSniff { from { transform: rotate(12deg) translateY(3px); } to { transform: rotate(20deg) translateY(6px); } }\n@keyframes pupBreathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.05); } }\n@keyframes pupZz { 0% { opacity: 0; transform: translate(0, 0) scale(.7); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(14px, -22px) scale(1.2); } }\n@keyframes pupHeart { 0% { opacity: 0; transform: translateY(4px) scale(.6); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px) scale(1.15); } }\n@keyframes pupNuzzle { from { transform: rotate(-4deg); } to { transform: rotate(-14deg) translateY(-1px); } }\n@keyframes pupSpin { 0% { transform: rotate(0); } 100% { transform: rotate(-360deg); } }\n@keyframes pupRoll { 0% { transform: rotate(0); } 50% { transform: translateY(6px) rotate(180deg); } 100% { transform: rotate(360deg); } }\n@keyframes pupBark { 0% { opacity: 0; transform: translateY(6px) scale(.7); } 10% { opacity: 1; transform: translateY(0) scale(1.04); } 85% { opacity: 1; } 100% { opacity: 0; transform: translateY(-6px); } }\n@keyframes pupPaw { from { transform: rotate(-125deg) scaleY(1.1); } to { transform: rotate(-140deg) scaleY(1.1); } }\n@keyframes pupDig { 0%, 100% { transform: rotate(-30deg) scaleY(.7); } 50% { transform: rotate(25deg) scaleY(.7); } }\n@keyframes pupShake { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }\n@keyframes pupWiggle { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }\n@keyframes pupDangle { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }\n@keyframes pupVibe { from { transform: rotate(-8deg) translateY(0); } to { transform: rotate(8deg) translateY(-2px); } }\n@keyframes pupYawn { 0%, 100% { transform: rotate(0); } 40%, 70% { transform: rotate(-22deg); } }\n@keyframes pupFloat { from { transform: translateY(0); } to { transform: translateY(-4px); } }\n@keyframes pupHover { from { transform: translateY(0); } to { transform: translateY(-5px); } }\n@keyframes pupFlame { from { transform: scaleY(0.85) scaleX(0.92); opacity: 0.85; } to { transform: scaleY(1.38) scaleX(1.12); opacity: 1; } }\n@keyframes pupPulse { from { opacity: 0.78; } to { opacity: 1; } }\n@keyframes pupGammaShake { from { transform: translate(-3px, 1px) rotate(-3deg); } to { transform: translate(3px, -1px) rotate(3deg); } }\n@keyframes pupCape { from { transform: rotate(-7deg); } to { transform: rotate(10deg); } }\n@keyframes heroRing { 0% { opacity: .95; transform: translate(-50%, -50%) scale(.15); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(2.4); } }\n@keyframes heroBeam { 0% { opacity: 1; transform: scaleX(0.05) scaleY(1.3); } 30% { opacity: 1; transform: scaleX(1) scaleY(1); } 100% { opacity: 0; transform: scaleX(1) scaleY(0.2); } }\n@keyframes heroTrail { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(0.1) translateY(14px); } }\n@keyframes heroBolt { 0% { opacity: 1; } 35% { opacity: 0.25; } 55% { opacity: 1; } 100% { opacity: 0; } }\n@keyframes pupConf { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); } }\n@keyframes pupSpark { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }\n@keyframes pupTwinkle { 0%, 100% { opacity: .2; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.15); } }\n@keyframes pupFlap { from { filter: none; } to { filter: brightness(1.15); } }\n@keyframes pupGecko { 0%, 70%, 100% { margin-top: 0; } 80% { margin-top: -6px; } 90% { margin-top: -2px; } }\n@keyframes pupFlash { from { opacity: .85; } to { opacity: 0; } }\n@keyframes pupQuake {\n  0%, 100% { transform: translate(0, 0); }\n  10% { transform: translate(-10px, 7px); }\n  22% { transform: translate(11px, -8px); }\n  34% { transform: translate(-9px, 6px); }\n  46% { transform: translate(8px, -6px); }\n  60% { transform: translate(-6px, 4px); }\n  74% { transform: translate(5px, -3px); }\n  88% { transform: translate(-2px, 2px); }\n}\n@keyframes heroCraterFade {\n  0% { opacity: 0; transform: translateX(-50%) scaleX(0.35); }\n  8% { opacity: 1; transform: translateX(-50%) scaleX(1.04); }\n  75% { opacity: 0.95; transform: translateX(-50%) scaleX(1); }\n  100% { opacity: 0; transform: translateX(-50%) scaleX(1); }\n}\n@keyframes heroPillar {\n  0% { opacity: 0.95; transform: translateX(-50%) scaleY(0.15) scaleX(0.6); transform-origin: 50% 100%; }\n  30% { opacity: 0.9; transform: translateX(-50%) scaleY(1.1) scaleX(1.15); transform-origin: 50% 100%; }\n  100% { opacity: 0; transform: translateX(-50%) scaleY(1.25) scaleX(1.5); transform-origin: 50% 100%; }\n}\n@keyframes heroComicPop {\n  0% { opacity: 0; transform: translate(-50%, -20%) scale(0.25) rotate(-14deg); }\n  20% { opacity: 1; transform: translate(-50%, -65%) scale(1.28) rotate(-5deg); }\n  65% { opacity: 1; transform: translate(-50%, -85%) scale(1.05) rotate(-3deg); }\n  100% { opacity: 0; transform: translate(-50%, -115%) scale(0.95) rotate(0deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #pupLayer *, #pupFx *, .pupGecko { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }\n}\n@media print {\n  :host { display: none !important; }\n}\n";
  shadow.appendChild(styleTag);

  // Base containers
  var fx = el('div', { id: 'pupFx', 'aria-hidden': 'true' });
  var layer = el('div', { id: 'pupLayer', 'aria-hidden': 'true' });

  var webLineEl = sv('line', { x1: '0', y1: '0', x2: '0', y2: '0', stroke: '#f8fafc', 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0' });
  var webSvg = sv('svg', { 'class': 'heroWebSvg', 'aria-hidden': 'true' }, [webLineEl]);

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
    type: 'button', cls: 'pupToggle', id: 'pupToggle', title: 'Companion menu',
    'aria-label': 'Companion menu', 'aria-expanded': 'false', 'aria-controls': 'pupMenu'
  }, [pawSvg]);

  var focusBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge', id: 'pupFocusBadge',
    title: 'Focus timer (click to open menu)', 'aria-label': 'Focus timer'
  });

  // Uses pupFocusBadge class so Electron index.html click-through already recognizes it!
  var heroBadge = el('button', {
    type: 'button', cls: 'pupFocusBadge pupHeroBadge', id: 'pupHeroBadge',
    title: 'Trigger superhero power (or press F)', 'aria-label': 'Trigger superhero power'
  });

  var dock = el('div', { cls: 'pupDock' }, [btn, heroBadge, focusBadge]);
  var menu = el('div', { cls: 'pupMenu', id: 'pupMenu', role: 'dialog', 'aria-label': 'Companion menu', hidden: true });

  shadow.appendChild(webSvg);
  shadow.appendChild(fx);
  shadow.appendChild(layer);
  shadow.appendChild(kennel);
  shadow.appendChild(toy);
  shadow.appendChild(laserEl);
  shadow.appendChild(dock);
  shadow.appendChild(menu);

  // ---------- Species & Breeds Registry ----------
  var SPECIES_LIST = [
    ['dog', '🐶 Dog'],
    ['cat', '🐱 Cat'],
    ['monkey', '🐒 Monkey'],
    ['elephant', '🐘 Elephant']
  ];
  var SPECIES_BREEDS = {
    dog: [['corgi', 'Corgi'], ['shiba', 'Shiba'], ['golden', 'Golden'], ['husky', 'Husky'], ['dalmatian', 'Dalmatian'], ['black', 'Black']],
    cat: [['tabby', 'Orange Tabby'], ['tuxedo', 'Tuxedo'], ['calico', 'Calico'], ['siamese', 'Siamese'], ['blue', 'Russian Blue'], ['white', 'White']],
    monkey: [['capuchin', 'Capuchin'], ['macaque', 'Macaque'], ['goldenm', 'Golden Monkey'], ['chimp', 'Chimp']],
    elephant: [['grey', 'Baby Grey'], ['blueberry', 'Blueberry'], ['dumbo', 'Pink Dumbo'], ['goldene', 'Golden']]
  };
  var SPECIES_META = {
    dog: { label: 'Puppy', hero: 'Pup', emoji: '🐶', calls: ['Woof!', 'Let’s play!', 'Arf arf!'], happyCalls: ['Yip!', 'Woof!', '♥'], snd: 'bark' },
    cat: { label: 'Kitty', hero: 'Cat', emoji: '🐱', calls: ['Meow!', 'Purr~', 'Mrrp!'], happyCalls: ['Purr ♥', 'Mew!', '♥'], snd: 'meow' },
    monkey: { label: 'Monkey', hero: 'Monkey', emoji: '🐒', calls: ['Ooh ooh!', 'Aah aah! 🍌', 'Eeek!'], happyCalls: ['Ooh! 🍌', 'Heehee!', '♥'], snd: 'squeak' },
    elephant: { label: 'Ellie', hero: 'Elephant', emoji: '🐘', calls: ['Pffrrt! 🐘', 'Toot toot!', 'Bwaaah!'], happyCalls: ['Toot! ♥', 'Pffrt!', '♥'], snd: 'trumpet' }
  };
  var HERO_OUTFITS = {
    ironman: { name: 'Iron Man', btn: '⚡ Unibeam', icon: '🔴' },
    hulk: { name: 'Hulk', btn: '💥 Smash', icon: '💚' },
    thor: { name: 'Thor', btn: '⚡ Mjölnir', icon: '🔨' },
    cap: { name: 'Capt. America', btn: '🛡️ Shield', icon: '🛡️' },
    spidey: { name: 'Spider-Man', btn: '🕸️ Swing', icon: '🕸️' }
  };

  function spMeta() { return SPECIES_META[P.species] || SPECIES_META.dog; }
  function isHero(o) { return !!(o && HERO_OUTFITS[o]); }

  // ---------- Unified Multi-Animal + Avengers Articulated SVG Builder ----------
  function buildAnimalSvg() {
    return sv('svg', { viewBox: '0 0 128 80' }, [
      sv('g', { 'class': 'spinner' }, [
        sv('g', { 'class': 'whole' }, [
          sv('g', { 'class': 'breathe' }, [

            // === BACK FAR LEG ===
            sv('g', { 'class': 'leg legBF' }, [
              sv('path', { 'class': 'ol sp-el sp-dog-el sp-cat-el sp-monkey-el', d: 'M30 54 q-2 14 0 22 h9 q1-10 1-20 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M27 52 q-2 14 -1 24 h13 q1-12 0-24 z', fill: 'var(--fur2)' }),
              // Iron Man boot + flame
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M30 62 h10 l-1 14 h-9 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M30 65 h10', stroke: '#facc15', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M31 76 L34.5 92 L38 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M32.8 76 L34.5 85 L36.2 76 Z', fill: '#fef08a' })
              ])
            ]),

            // === FRONT FAR LEG ===
            sv('g', { 'class': 'leg legFF' }, [
              sv('path', { 'class': 'ol sp-el sp-dog-el sp-cat-el sp-monkey-el', d: 'M68 54 q-1 13 0 22 h9 q1-10 0-21 z', fill: 'var(--fur2)' }),
              sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M65 52 q-1 14 0 24 h13 q1-12 0-24 z', fill: 'var(--fur2)' }),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M68 62 h10 l-1 14 h-9 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M68 65 h10', stroke: '#facc15', 'stroke-width': '2.4' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M69 76 L72.5 92 L76 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M70.8 76 L72.5 85 L74.2 76 Z', fill: '#fef08a' })
              ])
            ]),

            // === TAIL (Species-specific!) ===
            sv('g', { 'class': 'tail' }, [
              // Dog tail
              sv('g', { 'class': 'sp-el sp-dog-el' }, [
                sv('path', { 'class': 'ol', d: 'M24 42 q-12-6-16-18 q10 2 15 6 q4 4 6 10 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M10 26 q5 1 8 4 q-5 0-8-4z', fill: 'var(--belly)' })
              ]),
              // Cat graceful S-curve tail
              sv('g', { 'class': 'sp-el sp-cat-el' }, [
                sv('path', { 'class': 'ol', d: 'M24 45 C10 44, 2 26, 12 14 C18 8, 26 14, 20 20 C16 24, 14 34, 24 39 Z', fill: 'var(--fur)' }),
                sv('path', { 'class': 'tabby-stripes', d: 'M9 28 l5 2 M12 18 l5 2', stroke: 'var(--fur2)', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
              ]),
              // Monkey curly spiral prehensile tail
              sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                sv('path', { d: 'M24 46 C8 48, 2 30, 10 17 C16 8, 26 15, 20 23 C17 27, 11 23, 15 19', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '8.2', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M24 46 C8 48, 2 30, 10 17 C16 8, 26 15, 20 23 C17 27, 11 23, 15 19', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '4.4', 'stroke-linecap': 'round' })
              ]),
              // Elephant tufted tail
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { d: 'M23 44 q-10 3 -12 13', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '4.8', 'stroke-linecap': 'round' }),
                sv('path', { d: 'M23 44 q-10 3 -12 13', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
                sv('ellipse', { cx: '10', cy: '59', rx: '3.5', ry: '4.5', fill: 'var(--fur2)', stroke: '#1f1f1f', 'stroke-width': '1.8' })
              ])
            ]),

            // === THOR CAPE (behind body) ===
            sv('g', { 'class': 'acc acc-thor thor-cape' }, [
              sv('path', { d: 'M74 34 L20 24 Q10 40 16 58 L70 54 Z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
            ]),

            // === BODY ===
            sv('g', { 'class': 'body' }, [
              // Base torso (dog/cat/monkey)
              sv('path', { 'class': 'ol sp-el sp-dog-el sp-cat-el sp-monkey-el', d: 'M22 46 q0-16 20-18 h30 q16 0 18 16 q2 16-16 18 h-34 q-18 0-18-16z', fill: 'var(--fur)' }),
              // Chubby elephant torso
              sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M18 45 q0-20 22-21 h32 q18 0 20 18 q2 18-18 20 h-36 q-20 0-20-17z', fill: 'var(--fur)' }),
              // Belly patch
              sv('path', { d: 'M44 60 q12 4 28 0 q-4-8-14-8 q-10 0-14 8z', fill: 'var(--belly)' }),

              // Coat patterns
              sv('g', { 'class': 'spots', fill: '#1f1f1f' }, [
                sv('circle', { cx: '36', cy: '38', r: '3' }),
                sv('circle', { cx: '52', cy: '34', r: '2.4' }),
                sv('circle', { cx: '62', cy: '42', r: '3.2' }),
                sv('circle', { cx: '44', cy: '48', r: '2.2' }),
                sv('circle', { cx: '74', cy: '36', r: '2.2' })
              ]),
              sv('g', { 'class': 'tabby-stripes', stroke: 'var(--fur2)', 'stroke-width': '3', 'stroke-linecap': 'round', fill: 'none' }, [
                sv('path', { d: 'M40 29 q2 6 0 11' }),
                sv('path', { d: 'M51 28 q2 7 0 12' }),
                sv('path', { d: 'M62 29 q2 6 0 11' })
              ]),
              sv('g', { 'class': 'calico-patches' }, [
                sv('ellipse', { cx: '38', cy: '38', rx: '9', ry: '6', fill: '#ea580c' }),
                sv('ellipse', { cx: '64', cy: '37', rx: '8', ry: '6', fill: '#262626' }),
                sv('circle', { cx: '52', cy: '48', r: '5', fill: '#f97316' })
              ]),

              // Classic Raincoat
              sv('g', { 'class': 'acc acc-raincoat' }, [
                sv('path', { d: 'M40 29 h34 q12 2 14 15 q1 14-14 16 h-34 q-14-2-14-16 q2-14 14-15z', fill: '#fde047', stroke: '#1f1f1f', 'stroke-width': '2.4', opacity: '.95' })
              ]),

              // === IRON MAN MK 42 ARMOR BODY ===
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M24 45 q0-15 18-17 h30 q15 0 17 15 q2 15-15 17 h-32 q-18 0-18-15z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2.6' }),
                // Gold Mk 42 chest & shoulder panels
                sv('path', { d: 'M42 29 h24 l6 9 l-8 14 h-20 l-6-12 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M26 42 h14 l3 11 h-14 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                // Glowing cyan Arc Reactor
                sv('circle', { 'class': 'arc-glow', cx: '78', cy: '48', r: '6.2', fill: '#38bdf8', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                sv('circle', { cx: '78', cy: '48', r: '3.2', fill: '#e0f2fe' }),
                // Belly jet thruster when flying
                sv('path', { 'class': 'repulsor-flame', d: 'M48 61 L55 76 L62 61 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M51 61 L55 70 L59 61 Z', fill: '#fef08a' })
              ]),

              // === HULK MUSCULAR GREEN TORSO + PURPLE SHORTS ===
              sv('g', { 'class': 'acc acc-hulk' }, [
                // Bulging muscular upper back & shoulder traps
                sv('path', { d: 'M42 27 q14-10 30-4 q16 4 19 19 q2 14-12 18 h-24', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '3', 'stroke-linejoin': 'round' }),
                // Muscle contour lines & veins
                sv('path', { d: 'M56 32 q8 2 12 8 M66 44 q8-2 14 2 M48 40 q6 4 10 10', fill: 'none', stroke: '#14532d', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                // Tattered Purple Shorts!
                sv('path', { d: 'M22 45 q0-15 18-17 h12 l-4 8 l5 7 l-5 8 l4 9 h-14 q-16 0-16-15 z', fill: '#7e22ce', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M28 40 h14 M26 49 h16', stroke: '#581c87', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
              ]),

              // === THOR ASGARDIAN ARMOR ===
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M32 30 h44 q10 2 12 14 q1 13-12 16 h-44 q-10-2-10-15 q0-13 10-15 z', fill: '#334155', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('circle', { cx: '46', cy: '39', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '64', cy: '39', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '46', cy: '51', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('circle', { cx: '64', cy: '51', r: '4.2', fill: '#cbd5e1', stroke: '#1f1f1f', 'stroke-width': '1.4' })
              ]),

              // === CAPTAIN AMERICA SUIT + SHIELD ===
              sv('g', { 'class': 'acc acc-cap' }, [
                sv('path', { d: 'M30 30 h46 q10 2 12 14 q1 13-12 16 h-46 q-10-2-10-15 q0-13 10-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M34 52 h44', stroke: '#ffffff', 'stroke-width': '5' }),
                sv('path', { d: 'M38 52 h8 M54 52 h8 M70 52 h6', stroke: '#dc2626', 'stroke-width': '5' }),
                // Brown tactical strap
                sv('path', { d: 'M46 30 v30', stroke: '#78350f', 'stroke-width': '4' }),
                // Vibranium Shield mounted on side (hidden while mid-throw!)
                sv('g', { 'class': 'cap-shield-mounted' }, [
                  sv('circle', { cx: '58', cy: '44', r: '12', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
                  sv('circle', { cx: '58', cy: '44', r: '8.8', fill: '#ffffff' }),
                  sv('circle', { cx: '58', cy: '44', r: '5.8', fill: '#dc2626' }),
                  sv('circle', { cx: '58', cy: '44', r: '3.4', fill: '#1d4ed8' }),
                  sv('polygon', { points: '58,41 59,43.3 61.3,43.5 59.5,45 60,47.2 58,46 56,47.2 56.5,45 54.7,43.5 57,43.3', fill: '#ffffff' })
                ])
              ]),

              // === SPIDER-MAN SUIT ===
              sv('g', { 'class': 'acc acc-spidey' }, [
                sv('path', { d: 'M28 30 h48 q10 2 12 14 q1 13-12 16 h-48 q-10-2-10-15 q0-13 10-15 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.4' }),
                sv('path', { d: 'M42 30 h34 q10 2 11 12 h-45 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '1.6' }),
                sv('path', { d: 'M48 30 v12 M60 30 v12 M72 30 v12 M44 36 h40', stroke: '#1f1f1f', 'stroke-width': '1', opacity: '0.6' }),
                // Mini spider emblem
                sv('circle', { cx: '62', cy: '46', r: '3', fill: '#111827' }),
                sv('path', { d: 'M59 44 l-4-3 M59 46 l-5 0 M59 48 l-4 3 M65 44 l4-3 M65 46 l5 0 M65 48 l4 3', stroke: '#111827', 'stroke-width': '1.2' })
              ])
            ]),

            // === BACK NEAR LEG ===
            sv('g', { 'class': 'leg legBN' }, [
              sv('path', { 'class': 'ol sp-el sp-dog-el sp-cat-el sp-monkey-el', d: 'M34 54 q-2 14 0 22 h10 q1-10 1-20 z', fill: 'var(--fur)' }),
              sv('path', { 'class': 'sp-el sp-dog-el sp-cat-el', d: 'M35 72 h8 v3 h-8z', fill: 'var(--belly)' }),
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M32 52 q-2 14 -1 24 h14 q1-12 0-24 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M33 74 a2.5 2.5 0 0 1 5 0 M39 74 a2.5 2.5 0 0 1 5 0', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M34 61 h11 l-1 15 h-10 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M34 65 h11', stroke: '#facc15', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M35 76 L39 94 L43 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M37 76 L39 86 L41 76 Z', fill: '#fef08a' })
              ])
            ]),

            // === FRONT NEAR LEG ===
            sv('g', { 'class': 'leg legFN' }, [
              sv('path', { 'class': 'ol sp-el sp-dog-el', d: 'M72 54 q-1 13 0 22 h10 q1-10 0-21 z', fill: 'var(--belly)' }),
              sv('g', { 'class': 'sp-el sp-cat-el sp-monkey-el' }, [
                sv('path', { 'class': 'ol', d: 'M72 54 q-1 13 0 22 h10 q1-10 0-21 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M73 72 h8 v3 h-8z', fill: 'var(--belly)' })
              ]),
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M70 52 q-1 14 0 24 h14 q1-12 0-24 z', fill: 'var(--fur)' }),
                sv('path', { d: 'M72 74 a2.5 2.5 0 0 1 5 0 M78 74 a2.5 2.5 0 0 1 5 0', fill: '#fef9c3', stroke: '#1f1f1f', 'stroke-width': '1.2' })
              ]),
              // Hulk bulging front bicep!
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M70 52 q-4 12 -1 24 h13 q3-12 0-24 z', fill: '#22c55e', stroke: '#1f1f1f', 'stroke-width': '2.8' }),
                sv('path', { d: 'M74 60 q3 3 1 7', fill: 'none', stroke: '#14532d', 'stroke-width': '1.8' })
              ]),
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M72 61 h11 l-1 15 h-10 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2' }),
                sv('path', { d: 'M72 65 h11', stroke: '#facc15', 'stroke-width': '2.6' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M73 76 L77 94 L81 76 Z', fill: '#38bdf8' }),
                sv('path', { 'class': 'repulsor-flame', d: 'M75 76 L77 86 L79 76 Z', fill: '#fef08a' })
              ])
            ]),

            // === HEAD ===
            sv('g', { 'class': 'head' }, [

              // --- BACK EAR (per species) ---
              sv('g', { 'class': 'ear earB' }, [
                sv('path', { 'class': 'ol sp-el sp-dog-el', d: 'M84 22 l-2-20 l14 13 z', fill: 'var(--ear)' }),
                sv('g', { 'class': 'sp-el sp-cat-el' }, [
                  sv('path', { 'class': 'ol', d: 'M82 22 l-3-18 l14 11 z', fill: 'var(--ear)' }),
                  sv('path', { d: 'M83 18 l-1-10 l7 6 z', fill: 'var(--accent)' })
                ]),
                sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                  sv('circle', { 'class': 'ol', cx: '82', cy: '25', r: '7.5', fill: 'var(--ear)' }),
                  sv('circle', { cx: '82', cy: '25', r: '4', fill: 'var(--accent)' })
                ]),
                sv('path', { 'class': 'ol sp-el sp-elephant-el', d: 'M86 18 C72 12, 66 28, 76 38 C82 42, 88 34, 88 26 Z', fill: 'var(--ear)' })
              ]),

              // --- DOG HEAD BASE ---
              sv('g', { 'class': 'sp-el sp-dog-el' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-18 18-18 q16 0 18 14 q12 2 12 10 q0 8-12 8 h-14 q-22 0-22-14z', fill: 'var(--fur)' }),
                sv('path', { d: 'M96 18 q-2 10 4 16 q6 4 12 6 q8 0 10 4 q-2 4-10 4 h-14 q-10 0-12-6 q6-6 4-14 q2-6 6-10z', fill: 'var(--belly)' }),
                sv('ellipse', { cx: '121', cy: '38', rx: '3.6', ry: '3', fill: '#1f1f1f' }),
                sv('path', { 'class': 'ol', d: 'M110 45 q2 3 5 1', fill: 'none', 'stroke-width': '2.2' })
              ]),

              // --- CAT HEAD BASE ---
              sv('g', { 'class': 'sp-el sp-cat-el' }, [
                sv('path', { 'class': 'ol', d: 'M78 34 q0-18 19-18 q18 0 21 15 q4 5 1 11 q-4 7-15 7 h-10 q-16 0-16-15 z', fill: 'var(--fur)' }),
                sv('ellipse', { cx: '107', cy: '41', rx: '10', ry: '7', fill: 'var(--belly)' }),
                sv('path', { 'class': 'tabby-stripes', d: 'M92 18 v5 M97 17 v6 M102 18 v5', stroke: 'var(--fur2)', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                // Petite pink triangle nose + :3 mouth
                sv('polygon', { points: '112,37 117,37 114.5,41', fill: '#f472b6', stroke: '#1f1f1f', 'stroke-width': '1.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M109 44 q3 3 5.5 0 q2.5 3 4.5 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                // Cat whiskers
                sv('path', { d: 'M102 39 l-12-2 M102 42 l-12 2 M118 39 l10-2 M118 42 l10 2', stroke: '#1f1f1f', 'stroke-width': '1.5', 'stroke-linecap': 'round' })
              ]),

              // --- MONKEY HEAD BASE ---
              sv('g', { 'class': 'sp-el sp-monkey-el' }, [
                sv('path', { 'class': 'ol', d: 'M78 34 q0-18 18-18 q19 0 21 17 q2 15-16 16 h-8 q-15 0-15-15 z', fill: 'var(--fur)' }),
                // Hair tuft
                sv('path', { d: 'M94 16 q3-7 8-4 q-1 3 3 4', fill: 'var(--fur)', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' }),
                // Peach monkey face mask
                sv('path', { d: 'M95 23 q6-5 13 0 q7 4 7 13 q0 11-11 11 q-12 0-12-10 q0-9 3-14 z', fill: 'var(--accent)' }),
                sv('circle', { cx: '110', cy: '37', r: '1.3', fill: '#1f1f1f' }),
                sv('circle', { cx: '114', cy: '37', r: '1.3', fill: '#1f1f1f' }),
                sv('path', { d: 'M105 42 q5 4 10 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linecap': 'round' })
              ]),

              // --- ELEPHANT HEAD BASE (with cute curved trunk & tusks!) ---
              sv('g', { 'class': 'sp-el sp-elephant-el' }, [
                sv('path', { 'class': 'ol', d: 'M76 34 q0-20 20-20 q18 0 20 17 q2 15-16 17 h-9 q-15 0-15-14 z', fill: 'var(--fur)' }),
                // Cute ivory tusk
                sv('path', { d: 'M108 42 q7 4 11 0 q-4 7-11 5 z', fill: '#fefce8', stroke: '#1f1f1f', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
                // Articulated Trunk
                sv('g', { 'class': 'trunk' }, [
                  sv('path', { d: 'M112 34 C126 34, 130 48, 122 54 C118 57, 113 53, 116 49', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '11.5', 'stroke-linecap': 'round' }),
                  sv('path', { d: 'M112 34 C126 34, 130 48, 122 54 C118 57, 113 53, 116 49', fill: 'none', stroke: 'var(--fur)', 'stroke-width': '6', 'stroke-linecap': 'round' })
                ]),
                sv('path', { d: 'M102 44 q3 2 6 0', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
              ]),

              // --- FRONT EAR (per species) ---
              sv('g', { 'class': 'ear earF' }, [
                sv('g', { 'class': 'sp-el sp-dog-el' }, [
                  sv('path', { 'class': 'ol', d: 'M96 18 l4-18 l10 16 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M100 6 l5 8 h-6z', fill: 'var(--belly)' })
                ]),
                sv('g', { 'class': 'sp-el sp-cat-el' }, [
                  sv('path', { 'class': 'ol', d: 'M97 19 l4-16 l10 14 z', fill: 'var(--fur)' }),
                  sv('path', { d: 'M100 15 l2-8 l5 7 z', fill: 'var(--accent)' })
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

              // --- SHARED EXPRESSIVE EYES ---
              sv('ellipse', { 'class': 'eyeOpen', cx: '104', cy: '29', rx: '2.8', ry: '3.4', fill: '#1f1f1f' }),
              sv('circle', { 'class': 'eyeOpen', cx: '105', cy: '28', r: '.9', fill: '#fff' }),
              sv('path', { 'class': 'eyeShut ol', d: 'M101 30 q3 2 6 0', fill: 'none', 'stroke-width': '2.4' }),

              // --- CLASSIC HEAD ACCESSORIES ---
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
                sv('circle', { cx: '85', cy: '44', r: '1.2', fill: '#fff' }),
                sv('circle', { cx: '88', cy: '48', r: '1.2', fill: '#fff' })
              ]),
              sv('g', { 'class': 'acc acc-batik' }, [
                sv('path', { d: 'M78 36 l16 6 l-11 13 z', fill: '#92400e', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                sv('circle', { cx: '84.5', cy: '43', r: '2.2', fill: 'none', stroke: '#fde68a', 'stroke-width': '1' }),
                sv('circle', { cx: '84.5', cy: '43', r: '.8', fill: '#14b8a6' }),
                sv('path', { d: 'M81 48.5 q2-2.4 4 0 q2 2.4 4 0', stroke: '#fbbf24', 'stroke-width': '1', fill: 'none' }),
                sv('circle', { cx: '90', cy: '43', r: '1', fill: '#fde68a' }),
                sv('circle', { cx: '84', cy: '51.5', r: '.9', fill: '#fde68a' })
              ]),
              sv('g', { 'class': 'acc acc-glasses', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '2' }, [
                sv('circle', { cx: '104', cy: '29', r: '5.2' }),
                sv('path', { d: 'M109 28 h5 M99 28 l-8-3' })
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

              // === AVENGERS HEADGEAR ===

              // IRON MAN MK 42 HELMET + GLOWING CYAN EYES
              sv('g', { 'class': 'acc acc-ironman' }, [
                sv('path', { d: 'M78 34 q0-19 19-19 q17 0 19 15 q8 2 8 9 q0 8-12 8 h-16 q-18 0-18-13 z', fill: '#b91c1c', stroke: '#1f1f1f', 'stroke-width': '2.8', 'stroke-linejoin': 'round' }),
                // Gold faceplate
                sv('path', { d: 'M96 17 q16 0 19 13 q6 2 6 8 q0 6-9 7 h-14 l-4-11 z', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                // Jaw seam
                sv('path', { d: 'M101 38 h13 l4 3', fill: 'none', stroke: '#7f1d1d', 'stroke-width': '1.6' }),
                // Glowing cyan LED eye slit
                sv('polygon', { 'class': 'arc-glow', points: '100,26 111,27 110,31 101,30', fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': '1.2' }),
                sv('line', { x1: '102', y1: '28.5', x2: '109', y2: '29', stroke: '#ffffff', 'stroke-width': '1.2' })
              ]),

              // HULK ANGRY BROWS + SPIKY HAIR + FIERCE GRIN
              sv('g', { 'class': 'acc acc-hulk' }, [
                sv('path', { d: 'M82 18 l5-10 l5 6 l6-9 l5 8 l6-6 l3 10 q-15-3-30 1 z', fill: '#14532d', stroke: '#1f1f1f', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                // Furrowed angry brow
                sv('path', { d: 'M98 22 l12 4', stroke: '#14532d', 'stroke-width': '3.2', 'stroke-linecap': 'round' }),
                // Clenched fierce teeth
                sv('rect', { x: '106', y: '41', width: '10', height: '4.5', rx: '1.5', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.4' }),
                sv('path', { d: 'M109 41 v4.5 M113 41 v4.5', stroke: '#1f1f1f', 'stroke-width': '1' })
              ]),

              // THOR WINGED HELMET + MJÖLNIR
              sv('g', { 'class': 'acc acc-thor' }, [
                sv('path', { d: 'M80 22 q4-13 18-13 q13 0 16 11 h-34 z', fill: '#94a3b8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                // Silver Helmet Wing
                sv('path', { d: 'M88 18 l-14-12 l4 12 l-9-2 l10 8 z', fill: '#f8fafc', stroke: '#1f1f1f', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                // Mjölnir held in mouth!
                sv('g', {}, [
                  sv('path', { d: 'M116 44 l12-2', stroke: '#78350f', 'stroke-width': '3.2', 'stroke-linecap': 'round' }),
                  sv('rect', { x: '123', y: '34', width: '11', height: '15', rx: '2', fill: '#64748b', stroke: '#1f1f1f', 'stroke-width': '1.8' }),
                  sv('path', { d: 'M126 37 h5 M126 42 h5', stroke: '#38bdf8', 'stroke-width': '1.4' })
                ])
              ]),

              // CAPTAIN AMERICA HELMET
              sv('g', { 'class': 'acc acc-cap' }, [
                sv('path', { d: 'M80 23 q4-14 18-14 q14 0 17 13 h-35 z', fill: '#1d4ed8', stroke: '#1f1f1f', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
                sv('path', { d: 'M85 18 l-8-6 l2 8 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '1.2' }),
                sv('text', { x: '101', y: '19', 'text-anchor': 'middle', 'font-size': '9', 'font-weight': '900', 'font-family': 'Segoe UI, sans-serif', fill: '#ffffff', text: 'A' })
              ]),

              // SPIDER-MAN WEBBED MASK + WHITE LENSES
              sv('g', { 'class': 'acc acc-spidey' }, [
                sv('path', { d: 'M78 34 q0-18 19-18 q17 0 19 15 q6 2 6 8 q0 8-12 8 h-16 q-16 0-16-13 z', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2.6', 'stroke-linejoin': 'round' }),
                // Webbing lines
                sv('path', { d: 'M98 16 v31 M84 26 h32 M86 38 h28 M88 18 l20 26', stroke: '#1f1f1f', 'stroke-width': '1', opacity: '0.55' }),
                // Iconic Spidey white eye lens
                sv('path', { d: 'M99 24 q8-2 13 4 q-3 7-11 5 q-4-2-2-9 z', fill: '#ffffff', stroke: '#1f1f1f', 'stroke-width': '2.4', 'stroke-linejoin': 'round' })
              ]),

              // --- MOUTH ITEMS ---
              sv('g', { 'class': 'm-ball acc' }, [
                sv('circle', { cx: '124', cy: '47', r: '5.5', fill: '#facc15', stroke: '#1f1f1f', 'stroke-width': '2' })
              ]),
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
    ]);
  }

  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var DAY = 864e5, HOUR = 36e5;
  var STORAGE_KEY = 'puppyCompanion';
  var HOSTNAME = (window.location && window.location.hostname) || 'local';

  // ---------- state ----------
  var P = {
    on: true, name: '', species: 'dog', breed: 'corgi', outfit: 'auto', size: 100, calm: false, sound: false,
    friend: false, kennel: false, hydrate: true, sitePrefs: {},
    happy: 75, lastTreat: 0, treatDay: '', treats: 0, plays: 0, learned: [],
    lastSeen: 0, streak: 0, playDay: '', seen: {},
    focusMode: '', focusEnd: 0
  };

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
  function nm() { return P.name ? P.name : spMeta().label; }
  function level() { return P.plays < 10 ? 1 : P.plays < 30 ? 2 : P.plays < 70 ? 3 : 4; }
  function played(n) {
    P.plays += n || 1; P.happy = Math.min(100, P.happy + 3);
    var today = dayStr();
    if (P.playDay !== today) { P.streak = P.playDay === dayStr(Date.now() - DAY) ? P.streak + 1 : 1; P.playDay = today; }
    save();
  }
  var TRICK_NAMES = { sit: 'Sit', down: 'Lie down', roll: 'Roll over', jump: 'Jump', bow: 'Play bow', highfive: 'High five', spin: 'Spin', backflip: 'Backflip', belly: 'Belly up' };
  function learn(t) { if (P.learned.indexOf(t) < 0) { P.learned.push(t); save(); return true; } return false; }

  // ---------- sound effects (Web Audio API synth, species + superhero sounds) ----------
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
      else if (kind === 'powerup') { o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1320, t + .38); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .42); o.start(t); o.stop(t + .43); }
      else if (kind === 'laser') { o.type = 'sawtooth'; o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(180, t + .34); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .36); o.start(t); o.stop(t + .37); }
      else if (kind === 'smash') { o.type = 'sawtooth'; o.frequency.setValueAtTime(135, t); o.frequency.exponentialRampToValueAtTime(36, t + .4); g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .44); o.start(t); o.stop(t + .45); }
      else if (kind === 'thunder') { o.type = 'square'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(42, t + .46); g.gain.setValueAtTime(.11, t); g.gain.exponentialRampToValueAtTime(.001, t + .48); o.start(t); o.stop(t + .5); }
      else { o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(230, t + .13); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.start(t); o.stop(t + .19); }
    } catch (e) {}
  }

  // ---------- Companion Class ----------
  function Dog(opt) {
    var d = this;
    d.main = !!opt.main; d.W = 86; d.H = 54; d.x = opt.x || 60; d.y = 0; d.vx = 0; d.vy = 0; d.face = 1; d.tilt = 0;
    d.cls = ''; d.until = 0; d.goal = null; d.goalY = null; d.speed = 0; d.onArrive = null; d.hold = false; d.offOk = false;
    d.follow = false; d.followEnd = 0; d.petting = false; d.tugging = false; d.dangling = false;
    d.flying = false; d.suitBusy = false; d.swinging = null; d.scaleMult = 1; d.targetScale = 1;
    d.extra = {}; d.mouth = ''; d.hat = ''; d.body = ''; d.collar = ''; d.eyes = ''; d.hero = '';
    d.bub = el('span', { cls: 'bubble' });
    d.hearts = el('span', { cls: 'hearts' });
    d.svg = buildAnimalSvg();
    d.el = el('div', { cls: 'pup' }, [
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
  }
  Dog.prototype.size = function (pct) {
    var mult = this.scaleMult || 1;
    this.basePct = pct;
    this.W = Math.round(86 * pct * mult / 100);
    this.H = Math.round(54 * pct * mult / 100);
    this.el.style.width = this.W + 'px';
    this.el.style.height = this.H + 'px';
    if (this.bub) this.bub.style.bottom = (this.H + 8) + 'px';
  };
  Dog.prototype.set = function (cls) { this.cls = cls; this.paint(); };
  Dog.prototype.flag = function (name, on) { if (on) this.extra[name] = 1; else delete this.extra[name]; this.paint(); };
  Dog.prototype.paint = function () {
    var c = 'pup sp-' + (this.species || 'dog') + ' br-' + this.breed + ' ' + this.cls + (this.face < 0 ? ' flipped' : '');
    if (this.flying) c += ' flying';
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
  Dog.prototype.hop = function (v) { if (this.y === 0) this.vy = v || (this.hero === 'hulk' ? 500 : 330); };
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

  var dogs = [], dog = null, buddy = null;

  function W() { return window.innerWidth || 800; }
  function H() { return window.innerHeight || 600; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function hourNow() { var t = new Date(); return t.getHours() + t.getMinutes() / 60; }
  function carry(dd, what) { dd.carrying = true; dd.mouth = what; dd.paint(); }
  function unCarry(dd) { dd.carrying = false; dd.mouth = dd.baseMouth || ''; dd.paint(); }

  // ---------- festivals & outfits ----------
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
    if (isHero(P.outfit) && isVisibleHere()) {
      heroBadge.textContent = HERO_OUTFITS[P.outfit].btn;
      heroBadge.classList.add('show');
    } else {
      heroBadge.classList.remove('show');
    }
  }

  function dressUp(skipScaleSnap) {
    var f = festival(), dom = new Date().getDate();
    var hat = '', mouth = '', body = '', eyes = '', collar = level() >= 4 ? 'goldcollar' : '', hero = '';
    if (isHero(P.outfit)) {
      hero = P.outfit;
      collar = '';
    } else if (P.outfit === 'auto') {
      if (f) { hat = f.hat || ''; mouth = f.mouth || ''; }
      if (!hat && dom === 1) hat = 'postman';
      if (!f && new Date().getDay() === 5) collar = 'batik';
    } else if (P.outfit === 'santa' || P.outfit === 'party' || P.outfit === 'postman') hat = P.outfit;
    else if (P.outfit === 'batik') collar = 'batik';
    else if (P.outfit === 'raincoat') body = P.outfit;
    else if (P.outfit === 'bandana') { body = ''; collar = 'bandana'; }
    else if (P.outfit === 'collar') collar = collar || 'collar';
    else if (P.outfit === 'glasses' || P.outfit === 'sunglasses') eyes = P.outfit;
    if (P.focusMode === 'focus' && !hero) eyes = 'glasses';

    if (!dog) return;
    dog.hat = hat; dog.body = body; dog.eyes = eyes; dog.collar = collar; dog.hero = hero;
    if (!dog.carrying) dog.mouth = mouth;
    dog.baseMouth = mouth;
    dog.chubby = P.treats > 5;
    dog.targetScale = (hero === 'hulk') ? 1.62 : 1;
    if (!skipScaleSnap) {
      dog.scaleMult = dog.targetScale;
      dog.size(P.size);
    }
    if (hero !== 'ironman') {
      dog.flying = false;
      dog.goalY = null;
      dog.tilt = 0;
    }
    dog.paint();
    updateHeroBadge();
  }

  // ---------- effects & Superhero VFX ----------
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
          var cx = rnd(80, window.innerWidth - 80), cy = rnd(80, window.innerHeight * .45), col = pick(cols);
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
  function spawnLightning(tx, ty) {
    var pts = [];
    var segs = 7;
    for (var i = 0; i <= segs; i++) {
      var px = (i === 0 || i === segs) ? tx : tx + rnd(-34, 34);
      var py = (ty * i / segs);
      pts.push(px.toFixed(1) + ',' + py.toFixed(1));
    }
    var bolt = sv('svg', { 'class': 'heroBoltSvg', width: String(W()), height: String(H()) }, [
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#38bdf8', 'stroke-width': '9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      sv('polyline', { points: pts.join(' '), fill: 'none', stroke: '#ffffff', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
    fx.appendChild(bolt);
    setTimeout(function () { bolt.remove(); }, 480);
  }

  // ---------- FLAMBOYANT AVENGERS SUIT-UP & HERO POWERS ----------

  // 1. IRON MAN 3 ICONIC MK 42 SUIT-UP + FULL-SCREEN FLIGHT
  function suitUpIronMan() {
    if (!dog || !isVisibleHere()) return;
    dog.suitBusy = true; dog.follow = false; dog.goal = null; dog.goalY = null; dog.flying = false; dog.hold = true;
    // Temporarily show base animal while armor flies in!
    dog.hero = ''; dog.scaleMult = 1; dog.targetScale = 1; dog.size(P.size); dog.set('look'); dog.draw();
    dog.say('Mark 42... Suit up! 🔴🟡', 2200);
    sound('powerup');

    var tx = dog.centerX(), ty = dog.screenCenterY();
    var pieces = [
      { sx: -60, sy: ty + 30, w: 18, h: 12, bg: '#b91c1c', dx: -16, dy: 14, delay: 0 },
      { sx: W() + 60, sy: ty + 20, w: 18, h: 12, bg: '#b91c1c', dx: 14, dy: 14, delay: 190 },
      { sx: -60, sy: ty - 160, w: 22, h: 14, bg: '#facc15', dx: -12, dy: -2, delay: 380 },
      { sx: W() + 60, sy: ty - 140, w: 22, h: 14, bg: '#facc15', dx: 14, dy: -2, delay: 560 },
      { sx: tx + rnd(-120, 120), sy: -50, w: 28, h: 18, bg: '#b91c1c', dx: 0, dy: 0, delay: 760 },
      { sx: tx + 180, sy: -60, w: 22, h: 20, bg: '#facc15', dx: 18, dy: -12, delay: 980 }
    ];

    pieces.forEach(function (pc) {
      setTimeout(function () {
        if (!dog || P.outfit !== 'ironman') return;
        var curX = dog.centerX() + pc.dx, curY = dog.screenCenterY() + pc.dy;
        var pEl = el('div', { cls: 'heroArmorPiece' });
        pEl.style.width = pc.w + 'px'; pEl.style.height = pc.h + 'px'; pEl.style.background = pc.bg;
        pEl.style.left = '0'; pEl.style.top = '0';
        pEl.style.transform = 'translate(' + pc.sx + 'px,' + pc.sy + 'px) rotate(' + rnd(-55, 55).toFixed(0) + 'deg)';
        fx.appendChild(pEl);
        void pEl.offsetWidth;
        pEl.style.transform = 'translate(' + (curX - pc.w / 2).toFixed(1) + 'px,' + (curY - pc.h / 2).toFixed(1) + 'px) rotate(0deg)';

        setTimeout(function () {
          pEl.style.opacity = '0';
          setTimeout(function () { pEl.remove(); }, 160);
          sound('clang');
          sparkBurst(curX, curY, ['#38bdf8', '#facc15', '#ffffff'], 12, 55);
          if (dog) dog.hop(170);
        }, 350);
      }, pc.delay);
    });

    // Final faceplate lock + takeoff!
    setTimeout(function () {
      if (!dog || P.outfit !== 'ironman') { if (dog) dog.suitBusy = false; return; }
      dog.hero = 'ironman'; dog.paint();
      dog.flag('power-glow', true);
      setTimeout(function () { if (dog) dog.flag('power-glow', false); }, 1100);
      var cx = dog.centerX(), cy = dog.screenCenterY();
      shockwave(cx, cy, '#38bdf8', 150);
      sparkBurst(cx, cy, ['#38bdf8', '#e0f2fe', '#facc15', '#ef4444'], 30, 120);
      sound('powerup');
      dog.say('I am Iron ' + spMeta().hero + '! ⚡', 2600);
      dog.suitBusy = false;
      dog.hold = false;
      // Blast off into full-screen flight!
      dog.flyTo(rnd(90, Math.max(120, W() - dog.W - 90)), rnd(H() * 0.35, H() * 0.72), 340, function () {
        dog.until = performance.now() + 900;
      });
      start();
    }, 1380);
  }

  function ironManUnibeam() {
    if (!dog || !isVisibleHere()) return;
    dog.flag('power-glow', true);
    var cx = dog.centerX() + dog.face * (dog.W * 0.36);
    var cy = dog.screenCenterY();
    var beamLen = dog.face > 0 ? Math.max(180, W() - cx - 10) : Math.max(180, cx - 10);
    var beam = el('div', { cls: 'heroBeam' });
    beam.style.left = (dog.face > 0 ? cx : cx - beamLen) + 'px';
    beam.style.top = (cy - 7) + 'px';
    beam.style.width = beamLen + 'px';
    if (dog.face < 0) beam.style.transformOrigin = '100% 50%';
    fx.appendChild(beam);
    setTimeout(function () { beam.remove(); if (dog) dog.flag('power-glow', false); }, 520);
    // Impact explosion at screen edge
    var hitX = dog.face > 0 ? cx + beamLen : cx - beamLen;
    sparkBurst(hitX, cy, ['#38bdf8', '#facc15', '#ffffff', '#ef4444'], 24, 110);
    shockwave(cx, cy, '#38bdf8', 70);
    // Slight recoil
    dog.x = Math.max(0, Math.min(W() - dog.W, dog.x - dog.face * 24));
    dog.say('Unibeam!! ⚡💥', 1600);
    sound('laser');
    played(1);
  }

  // 2. HULK GAMMA TRANSFORMATION + CATACLYSMIC EARTHQUAKE HULK SMASH
  function triggerScreenQuake() {
    var targets = [layer, fx];
    targets.forEach(function (node) {
      node.classList.remove('pupQuake');
      void node.offsetWidth;
      node.classList.add('pupQuake');
      setTimeout(function () { node.classList.remove('pupQuake'); }, 520);
    });
  }

  function spawnGroundCrater(cx) {
    var cr = sv('svg', { 'class': 'heroCrater', width: '260', height: '42', viewBox: '0 0 260 42' }, [
      sv('ellipse', { cx: '130', cy: '36', rx: '96', ry: '7', fill: 'rgba(15, 23, 42, .45)' }),
      // Jagged stone fracture cracks
      sv('path', { d: 'M130 34 L92 28 L66 36 L34 26 M130 34 L168 27 L198 35 L228 24 M130 34 L112 20 L84 18 M130 34 L148 19 L176 16 M130 34 L126 12', fill: 'none', stroke: '#1f1f1f', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      // Glowing green gamma energy veins inside the cracks!
      sv('path', { d: 'M130 34 L92 28 L66 36 M130 34 L168 27 L198 35 M130 34 L112 20 M130 34 L148 19 M130 34 L126 12', fill: 'none', stroke: '#4ade80', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
    cr.style.left = Math.max(110, Math.min(W() - 110, cx)) + 'px';
    fx.appendChild(cr);
    setTimeout(function () { cr.remove(); }, 4500);
  }

  function hulkSmashImpact(isFollowUp) {
    if (!dog) return;
    var cx = dog.centerX(), cy = H() - 14;
    dog.flag('air-dive', false);
    dog.flag('smashing', true);
    setTimeout(function () { if (dog) dog.flag('smashing', false); }, 380);

    // 1. Whole-screen earthquake + green gamma flash
    triggerScreenQuake();
    var gf = el('div', { cls: 'heroGammaFlash' });
    shadow.appendChild(gf);
    setTimeout(function () { gf.remove(); }, 480);

    // 2. Ground fissure crater + gamma energy pillar + triple shockwave rings
    spawnGroundCrater(cx);
    var pillar = el('div', { cls: 'heroGammaPillar' });
    pillar.style.left = cx + 'px';
    fx.appendChild(pillar);
    setTimeout(function () { pillar.remove(); }, 580);

    shockwave(cx, cy, '#22c55e', 290);
    setTimeout(function () { shockwave(cx, cy, '#86efac', 210); }, 70);
    setTimeout(function () { shockwave(cx, cy, '#a855f7', 145); }, 140);

    // 3. Comic-book "SMASH!!" impact burst text!
    var pop = el('div', { cls: 'heroComicPop', text: isFollowUp ? 'BOOM!!' : 'SMASH!!' });
    pop.style.left = Math.max(90, Math.min(W() - 90, cx)) + 'px';
    pop.style.top = Math.max(90, cy - dog.H - 46) + 'px';
    fx.appendChild(pop);
    setTimeout(function () { pop.remove(); }, 1100);

    // 4. Heavy rumble sound + bounce the yellow ball sky-high from the shockwave!
    sound('smash');
    setTimeout(function () { sound('thunder'); }, 70);
    if (ball.mode === 'rest') {
      ball.mode = 'fly';
      ball.vy = rnd(650, 920);
      ball.vx = (ball.x >= cx ? 1 : -1) * rnd(240, 480);
    }

    // 5. Erupting chunky boulders + bright gamma shards
    var rockCols = ['#475569', '#64748b', '#334155', '#22c55e', '#4ade80', '#15803d', '#a855f7'];
    var count = isFollowUp ? 24 : 38;
    for (var i = 0; i < count; i++) {
      var rk = el('div', { cls: 'heroDebris' });
      var sz = rnd(8, 20);
      rk.style.width = sz.toFixed(0) + 'px';
      rk.style.height = (sz * rnd(0.7, 1.15)).toFixed(0) + 'px';
      rk.style.left = (cx + rnd(-26, 26)).toFixed(0) + 'px';
      rk.style.top = (cy - 8) + 'px';
      rk.style.background = pick(rockCols);
      rk.style.setProperty('--dx', rnd(-260, 260).toFixed(0) + 'px');
      rk.style.setProperty('--dy', rnd(-290, -45).toFixed(0) + 'px');
      rk.style.setProperty('--rot', rnd(-540, 540).toFixed(0) + 'deg');
      fx.appendChild(rk);
      setTimeout(function (node) { return function () { node.remove(); }; }(rk), 1050);
    }
    sparkBurst(cx, cy - 12, ['#4ade80', '#22c55e', '#bef264', '#ffffff'], 28, 165);

    // 6. Follow-up raging double fist-pound!
    if (!isFollowUp && dog.doubleSmash) {
      dog.doubleSmash = false;
      setTimeout(function () {
        if (!dog || P.outfit !== 'hulk') return;
        dog.vy = 340;
        dog.vx = 0;
        dog.pendingSmash = true;
        dog.smashDiving = true;
        dog.isFollowUpSmash = true;
        dog.say('RAWRGH!! 💚💥', 1800);
        start();
      }, 360);
    }
  }

  function transformHulk() {
    if (!dog || !isVisibleHere()) return;
    dog.suitBusy = true; dog.follow = false; dog.goal = null; dog.goalY = null; dog.flying = false; dog.hold = true;
    dog.y = 0; dog.vy = 0; dog.vx = 0;
    dog.hero = 'hulk'; dog.scaleMult = 1; dog.targetScale = 1.65; dog.size(P.size);
    dog.set('bow'); dog.flag('gamma-charge', true);
    dog.say('Grrr... getting ANGRY!! 💚', 1300);
    sound('smash');

    var cx = dog.centerX(), cy = dog.screenCenterY();
    shockwave(cx, cy, '#22c55e', 100);
    setTimeout(function () { if (dog) shockwave(dog.centerX(), dog.screenCenterY(), '#4ade80', 165); }, 300);
    setTimeout(function () { if (dog) shockwave(dog.centerX(), dog.screenCenterY(), '#a855f7', 220); }, 620);

    setTimeout(function () {
      if (!dog || P.outfit !== 'hulk') { if (dog) { dog.flag('gamma-charge', false); dog.suitBusy = false; } return; }
      dog.flag('gamma-charge', false);
      dog.scaleMult = 1.65; dog.size(P.size);
      dog.vy = 900; // Sky-high gamma leap!
      dog.vx = dog.face * 170;
      dog.say('HULK SMASH!! 💚💥', 2600);
      dog.suitBusy = false;
      dog.hold = false;
      dog.pendingSmash = true;
      dog.smashDiving = false;
      dog.doubleSmash = true;
      dog.isFollowUpSmash = false;
      start();
    }, 880);
  }

  function hulkPowerSmash() {
    if (!dog || !isVisibleHere() || dog.suitBusy) return;
    dog.suitBusy = true; dog.follow = false; dog.goal = null; dog.goalY = null; dog.hold = true;
    dog.y = 0; dog.vy = 0; dog.vx = 0;
    dog.set('bow'); dog.flag('gamma-charge', true); dog.flag('smashing', true);
    dog.say('HULK... 💚', 1000);
    shockwave(dog.centerX(), dog.screenCenterY(), '#22c55e', 110);
    sound('smash');
    played(1);

    setTimeout(function () {
      if (!dog || P.outfit !== 'hulk') { if (dog) { dog.flag('gamma-charge', false); dog.flag('smashing', false); dog.suitBusy = false; } return; }
      dog.flag('gamma-charge', false); dog.flag('smashing', false);
      dog.suitBusy = false; dog.hold = false;
      // Launch sky-high toward center/forward, then meteor-slam down!
      var dir = (dog.x > W() * 0.72) ? -1 : (dog.x < W() * 0.28) ? 1 : dog.face;
      dog.face = dir;
      dog.vy = 940;
      dog.vx = dir * 230;
      dog.pendingSmash = true;
      dog.smashDiving = false;
      dog.doubleSmash = true;
      dog.isFollowUpSmash = false;
      dog.say('SMASH!! 💚💥', 2400);
      start();
    }, 280);
  }

  // 3. THOR LIGHTNING STRIKE SUIT-UP + MJÖLNIR THROW
  function suitUpThor() {
    if (!dog || !isVisibleHere()) return;
    dog.suitBusy = true; dog.follow = false; dog.goal = null; dog.flying = false;
    var cx = dog.centerX(), cy = dog.screenCenterY();
    spawnLightning(cx, cy);
    var fl = el('div', { cls: 'pupFlash' }); shadow.appendChild(fl); setTimeout(function () { fl.remove(); }, 480);
    sound('thunder');
    dog.hero = 'thor'; dog.paint(); dog.flag('power-glow', true);
    shockwave(cx, cy, '#38bdf8', 170);
    sparkBurst(cx, cy, ['#38bdf8', '#e0f2fe', '#facc15'], 26, 120);
    dog.hop(400);
    dog.say('Bring me treats!! ⚡🔨', 2400);
    setTimeout(function () {
      if (dog) { dog.flag('power-glow', false); dog.suitBusy = false; }
    }, 900);
    start();
  }

  function thorPower() {
    if (!dog || !isVisibleHere()) return;
    var cx = dog.centerX(), cy = dog.screenCenterY();
    spawnLightning(cx, cy);
    sound('thunder');
    dog.flag('power-glow', true);
    dog.say('For Asgard!! ⚡🔨', 2000);
    // Launch spinning Mjölnir boomerang across screen
    var hm = el('div', { cls: 'heroPropSpin', text: '🔨' });
    hm.style.fontSize = '24px';
    fx.appendChild(hm);
    var dir = dog.face, dist = Math.min(460, Math.max(200, W() * 0.45)), startT = performance.now();
    function animHammer(now) {
      var p = (now - startT) / 920;
      if (p >= 1) {
        hm.remove();
        if (dog) { dog.flag('power-glow', false); sparkBurst(dog.centerX(), dog.screenCenterY(), ['#38bdf8', '#fff'], 10, 50); }
        return;
      }
      var arc = Math.sin(p * Math.PI);
      var hx = cx + dir * dist * arc;
      var hy = cy - 45 * Math.sin(p * Math.PI);
      hm.style.transform = 'translate(' + hx.toFixed(1) + 'px,' + hy.toFixed(1) + 'px) rotate(' + (p * 1080 * dir).toFixed(0) + 'deg)';
      if (Math.random() < 0.45) spawnTrail(hx + 12, hy + 12, '#38bdf8');
      requestAnimationFrame(animHammer);
    }
    requestAnimationFrame(animHammer);
    played(1);
  }

  // 4. CAPTAIN AMERICA SUIT-UP + RICOCHET VIBRANIUM SHIELD
  function suitUpCap() {
    if (!dog || !isVisibleHere()) return;
    dog.hero = 'cap'; dog.paint();
    var cx = dog.centerX(), cy = dog.screenCenterY();
    shockwave(cx, cy, '#1d4ed8', 140);
    sparkBurst(cx, cy, ['#dc2626', '#ffffff', '#1d4ed8'], 28, 120);
    dog.hop(380); dog.once('spin');
    dog.say('Avengers... Assemble! 🛡️', 2400);
    sound('chime');
    capPower();
  }

  function capPower() {
    if (!dog || !isVisibleHere() || dog.shieldOut) return;
    dog.shieldOut = true;
    dog.flag('shield-out', true);
    dog.once('spin');
    dog.hop(260);

    var SZ = 42, HALF = 21;
    var sh = sv('svg', { 'class': 'heroPropSpin', width: String(SZ), height: String(SZ), viewBox: '0 0 28 28' }, [
      sv('circle', { cx: '14', cy: '14', r: '12.5', fill: '#dc2626', stroke: '#1f1f1f', 'stroke-width': '2' }),
      sv('circle', { cx: '14', cy: '14', r: '9.2', fill: '#ffffff' }),
      sv('circle', { cx: '14', cy: '14', r: '6', fill: '#dc2626' }),
      sv('circle', { cx: '14', cy: '14', r: '3.6', fill: '#1d4ed8' }),
      sv('polygon', { points: '14,10.6 15.1,13.1 17.7,13.4 15.7,15.1 16.3,17.6 14,16.2 11.7,17.6 12.3,15.1 10.3,13.4 12.9,13.1', fill: '#ffffff' })
    ]);
    fx.appendChild(sh);

    var throwDir = (dog.x > W() * 0.78) ? -1 : (dog.x < W() * 0.22) ? 1 : dog.face;
    dog.face = throwDir;
    var sx = Math.max(HALF + 8, Math.min(W() - HALF - 8, dog.centerX() + throwDir * 24));
    var sy = Math.max(HALF + 8, Math.min(H() - HALF - 36, dog.screenCenterY() - 14));
    var vx = throwDir * 860, vy = -440;
    var bounces = 0, startT = performance.now(), lastT = startT, lastTrailT = 0, rot = 0;

    sh.style.transform = 'translate(' + (sx - HALF).toFixed(1) + 'px,' + (sy - HALF).toFixed(1) + 'px) rotate(0deg)';
    shockwave(sx, sy, '#1d4ed8', 75);
    sparkBurst(sx, sy, ['#dc2626', '#ffffff', '#1d4ed8'], 12, 55);
    sound('clang');
    dog.say('Shield throw! 🛡️', 1800);

    function finishShield(caught) {
      if (sh.parentNode) sh.remove();
      if (dog) {
        dog.shieldOut = false;
        dog.flag('shield-out', false);
        if (caught) {
          dog.hop(240);
          sparkBurst(dog.centerX(), dog.screenCenterY(), ['#dc2626', '#ffffff', '#1d4ed8'], 16, 65);
          shockwave(dog.centerX(), dog.screenCenterY(), '#38bdf8', 70);
          sound('clang');
        }
      }
    }

    function animShield(now) {
      var dt = Math.min(0.04, (now - lastT) / 1000); lastT = now;
      sx += vx * dt; sy += vy * dt; rot += 1100 * dt;

      if (now - lastTrailT > 26) {
        lastTrailT = now;
        spawnTrail(sx, sy, pick(['#dc2626', '#ffffff', '#2563eb']));
      }

      if (bounces < 3) {
        var hit = false;
        if (sx < HALF + 4) { sx = HALF + 4; vx = Math.abs(vx); hit = true; }
        else if (sx > W() - HALF - 4) { sx = W() - HALF - 4; vx = -Math.abs(vx); hit = true; }
        if (sy < HALF + 4) { sy = HALF + 4; vy = Math.abs(vy); hit = true; }
        else if (sy > H() - HALF - 10) { sy = H() - HALF - 10; vy = -Math.abs(vy); hit = true; }
        if (hit) {
          bounces++;
          sound('clang');
          sparkBurst(sx, sy, ['#ffffff', '#38bdf8', '#dc2626', '#1d4ed8'], 16, 75);
          shockwave(sx, sy, bounces % 2 ? '#dc2626' : '#38bdf8', 85);
        }
      } else if (dog) {
        var dx = dog.centerX() - sx, dy = dog.screenCenterY() - sy, dist = Math.hypot(dx, dy);
        if (dist < 36) { finishShield(true); return; }
        vx = (dx / dist) * 920; vy = (dy / dist) * 920;
      }

      sh.style.transform = 'translate(' + (sx - HALF).toFixed(1) + 'px,' + (sy - HALF).toFixed(1) + 'px) rotate(' + rot.toFixed(0) + 'deg)';
      if (now - startT < 4500 && P.outfit === 'cap') requestAnimationFrame(animShield);
      else finishShield(false);
    }
    requestAnimationFrame(animShield);
    played(1);
  }

  // 5. SPIDER-MAN SUIT-UP + PENDULUM WEB-SWING ACROSS SCREEN
  function spideyWebSwing(isIntro) {
    if (!dog || !isVisibleHere()) return;
    dog.hero = 'spidey'; dog.paint();
    dog.follow = false; dog.goal = null; dog.goalY = null; dog.hold = true;
    var goRight = dog.x < W() / 2;
    dog.face = goRight ? 1 : -1;
    var startX = dog.x;
    var endX = goRight ? Math.min(W() - dog.W - 40, Math.max(startX + 260, W() * 0.78)) : Math.max(40, Math.min(startX - 260, W() * 0.16));
    var anchorX = (startX + endX) / 2 + dog.W / 2;
    dog.swinging = { startX: startX, endX: endX, anchorX: anchorX, startT: performance.now(), dur: 1150 };
    dog.say(isIntro ? 'Thwip! Friendly pet! 🕸️' : 'Thwip!! 🕸️', 2000);
    sound('squeak');
    played(1);
    start();
  }

  function triggerHeroSuitUp(heroId) {
    if (heroId === 'ironman') suitUpIronMan();
    else if (heroId === 'hulk') transformHulk();
    else if (heroId === 'thor') suitUpThor();
    else if (heroId === 'cap') suitUpCap();
    else if (heroId === 'spidey') spideyWebSwing(true);
  }

  function triggerHeroPower() {
    if (!dog || !isVisibleHere() || dog.suitBusy) return;
    if (P.outfit === 'ironman') ironManUnibeam();
    else if (P.outfit === 'hulk') hulkPowerSmash();
    else if (P.outfit === 'thor') thorPower();
    else if (P.outfit === 'cap') capPower();
    else if (P.outfit === 'spidey') spideyWebSwing(false);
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

  // ---------- ball & treats (with 8s auto-abandon timeouts!) ----------
  var ball = { x: 68, y: 0, vx: 0, vy: 0, mode: 'rest', fetchToken: 0, fetchTimer: 0 };
  var items = [];
  function floorY() { return window.innerHeight - 6; }
  function placeToy() { toy.style.transform = 'translate(' + (ball.x - 10).toFixed(1) + 'px,' + (floorY() - 20 - ball.y).toFixed(1) + 'px)'; }

  function abandonBall(msg) {
    clearTimeout(ball.fetchTimer);
    ball.fetchTimer = 0;
    ball.fetchToken++;
    if (ball.mode === 'carried') {
      ball.mode = 'rest';
      toy.classList.remove('carried');
      if (dog) {
        dog.carrying = false;
        dog.mouth = dog.baseMouth || '';
        ball.x = Math.max(16, Math.min(W() - 16, dog.centerX() + dog.face * dog.W * .5));
        ball.y = 0;
        placeToy();
      }
    }
    if (dog && !dog.dangling && !dog.tugging) {
      dog.goal = null; dog.goalY = null; dog.onArrive = null; dog.hold = false; dog.until = 0;
      if (msg) dog.say(msg, 1800);
    }
  }

  function dropItem(kind, x) {
    var icon = P.species === 'cat' ? '🐟' : P.species === 'monkey' ? '🍌' : P.species === 'elephant' ? '🥜' : '🦴';
    var node = el('div', { cls: 'pupItem', text: icon });
    fx.appendChild(node);
    var it = { el: node, x: x === undefined ? rnd(80, W() - 80) : x, y: window.innerHeight * .55, vy: 0, kind: kind, landed: false, createdAt: performance.now(), done: false };
    items.push(it);
    return it;
  }

  function removeItem(it) {
    if (!it || it.done) return;
    it.done = true;
    it.el.classList.add('fade');
    var idx = items.indexOf(it);
    if (idx >= 0) items.splice(idx, 1);
    setTimeout(function () { if (it.el.parentNode) it.el.remove(); }, 420);
  }

  // ---------- Pomodoro Focus Mode ----------
  function startFocus(mode) {
    var mins = mode === 'break' ? 5 : 25;
    P.focusMode = mode === 'break' ? 'break' : 'focus';
    P.focusEnd = Date.now() + mins * 60000;
    save();
    dressUp();
    updateFocusBadge();
    if (dog) {
      if (P.focusMode === 'focus') {
        dog.follow = false; dog.goal = null; dog.goalY = null; dog.flying = false; dog.y = 0;
        dog.act('nap', 10000);
        dog.say('Focus time! 25m 📚', 2400);
      } else {
        dog.act('stretch', 2200);
        dog.say('5m break! Stretch! ☕', 2400);
      }
      sound('chime');
    }
  }
  function stopFocus() {
    P.focusMode = ''; P.focusEnd = 0;
    save(); dressUp(); updateFocusBadge();
  }
  function updateFocusBadge() {
    if (!P.focusMode || !P.focusEnd) {
      focusBadge.classList.remove('show');
      return;
    }
    var rem = Math.max(0, P.focusEnd - Date.now());
    if (rem <= 0) {
      var wasFocus = P.focusMode === 'focus';
      P.focusMode = ''; P.focusEnd = 0; save(); dressUp();
      focusBadge.classList.remove('show');
      if (dog && isVisibleHere()) {
        if (wasFocus) {
          P.happy = Math.min(100, P.happy + 15); played(3);
          confetti(dog.centerX(), window.innerHeight - 60, 44);
          dog.hop(420); dog.once('spin');
          dog.say('Focus done! Take a 5m break! 🎉', 3800);
          sound('chime');
        } else {
          dog.act('bow', 1800);
          dog.say('Break over! Ready? 🐾', 2600);
          sound(spMeta().snd);
        }
      }
      if (!menu.hidden) renderMenu();
      return;
    }
    var sec = Math.ceil(rem / 1000);
    var m = Math.floor(sec / 60), s = sec % 60;
    focusBadge.textContent = (P.focusMode === 'focus' ? '📚 ' : '☕ ') + m + ':' + (s < 10 ? '0' : '') + s;
    focusBadge.classList.add('show');
  }

  // ---------- Typing & Music/Audio Vibe Detection ----------
  var keyTimes = [], typingUntil = 0, musicActive = false, lastMediaCheck = 0, lastNoteAt = 0;
  document.addEventListener('keydown', function (ev) {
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

  // ---------- idle life (includes Iron Man full-screen flight + Hulk stomps!) ----------
  function brain(d) {
    if (d.suitBusy || d.swinging) return;
    if (d === dog && playEvent(d)) return;
    var w = W(), h = hourNow(), calm = isCalmHere(), happy = P.happy;
    d.goal = null; d.goalY = null; d.hold = false; d.offOk = false;
    if (d.hidden) d.hidden = false;
    if (P.focusMode === 'focus' && d === dog) {
      d.flying = false; d.y = 0;
      d.act('nap', 8000);
      return;
    }

    // IRON MAN FULL-SCREEN FLIGHT AI!
    if (d === dog && d.hero === 'ironman' && !calm && !reduced) {
      var fr = Math.random();
      if (fr < 0.72) {
        var tx = rnd(40, Math.max(80, w - d.W - 40));
        var ty = rnd(H() * 0.14, Math.max(120, H() * 0.8));
        d.flyTo(tx, ty, rnd(240, 360), function () {
          d.until = performance.now() + rnd(900, 2200);
        });
        return;
      } else if (fr < 0.86) {
        // Hover and occasionally fire a quick repulsor spark
        d.flying = true; d.set('look');
        d.until = performance.now() + rnd(1500, 2800);
        if (Math.random() < 0.35) ironManUnibeam();
        return;
      } else {
        // Superhero landing on the floor!
        d.flyTo(rnd(50, Math.max(80, w - d.W - 50)), 0, 320, function () {
          d.flying = false; d.tilt = 0;
          shockwave(d.centerX(), H() - 12, '#38bdf8', 95);
          d.act('bow', 1400);
          d.say('Superhero landing! 🔴🟡', 1800);
        });
        return;
      }
    }

    // HULK OCCASIONAL BIG LEAP!
    if (d === dog && d.hero === 'hulk' && !calm && Math.random() < 0.18) {
      hulkPowerSmash();
      return;
    }
    // SPIDEY OCCASIONAL WEB SWING!
    if (d === dog && d.hero === 'spidey' && !calm && Math.random() < 0.16) {
      spideyWebSwing(false);
      return;
    }

    var r = Math.random();
    var sleepy = (h >= 13 && h < 15) || night() ? .18 : 0;
    var friend = (d === dog ? buddy : dog);
    if (d === buddy && friend && r < .35) { d.goTo(Math.max(0, Math.min(w - d.W, friend.x + rnd(-120, 120))), 230, function () { d.act('bow', 900); d.love(1); }); return; }
    if (bf && r < .5 && !calm) { d.goTo(Math.max(0, Math.min(w - d.W, bf.x - d.W / 2)), 260, function () { d.hop(380); d.say('!'); d.act('look', 900); }); return; }
    if (d === dog && P.happy > 25 && Date.now() - P.lastTreat > 4 * HOUR && r < .06) { d.act('sit', 2600); d.say('Treat? 🦴'); return; }
    var mult = (happy < 30 ? .7 : 1);
    var opts = [
      [calm ? 0 : .26, function () { d.goTo(rnd(0, w - d.W), rnd(150, 230) * mult); }],
      [calm ? .3 : .14, function () { d.goTo(Math.min(w - d.W, Math.max(0, d.x + rnd(-220, 220))), 60); }],
      [calm ? .25 : .13, function () { d.act('sit', rnd(2500, 5000)); if (Math.random() < .3 && d === dog) { d.flag('paw', true); setTimeout(function () { d.flag('paw', false); }, 3000); } }],
      [.1, function () { d.act('sniff', rnd(1800, 3200)); }],
      [.08 + sleepy + (calm ? .1 : 0), function () {
        if (P.kennel && d === dog) { var kx = w - 74 - d.W + 10; d.goTo(kx, 120, function () { d.face = 1; d.act('nap', rnd(6000, 10000)); }, 'walk'); }
        else d.act('nap', rnd(5000, 9000));
      }],
      [calm ? 0 : .06, function () { d.act('bow', 900); d.love(1); }],
      [calm ? 0 : .05, function () { d.hop(330); d.goTo(Math.min(w - d.W, Math.max(0, d.x + d.face * rnd(80, 160))), 170); }],
      [calm || d !== dog ? 0 : .04, function () {
        var left = d.x < w / 2; d.offOk = true; d.hidden = true;
        d.goTo(left ? -d.W * .65 : w - d.W * .35, 240, function () { d.face = left ? 1 : -1; d.act('sit', 12000, function () { d.hidden = false; d.offOk = false; }); });
      }],
      [calm ? 0 : .03, function () { d.act('dig', 1600, function () { if (d === dog) d.say('Nothing here…'); }); }],
      [d === dog && friend ? .08 : 0, function () { d.goTo(Math.max(0, Math.min(w - d.W, friend.x + rnd(-80, 80))), 240, function () { d.act('bow', 800); }); }]
    ];
    var tot = opts.reduce(function (a, o) { return a + o[0]; }, 0), q = Math.random() * tot;
    for (var i = 0; i < opts.length; i++) { q -= opts[i][0]; if (q <= 0) { opts[i][1](); return; } }
    d.act('sit', 2000);
  }

  // ---------- main animation loop ----------
  var last = 0, raf = 0, mouseX = null, mouseY = null, mouseMoved = 0, bf = null, bird = null, cat = null, gk = null, trailT = 0;
  function step(now) {
    raf = 0;
    if (!isVisibleHere() || document.hidden) return;
    var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    var w = W();

    checkMedia(now);
    if (P.focusMode) updateFocusBadge();

    // Ball physics
    if (ball.mode === 'fly') {
      ball.vy -= 1800 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.y <= 0) { ball.y = 0; ball.vy = -ball.vy * .45; ball.vx *= .8; if (Math.abs(ball.vy) < 60) ball.vy = 0; }
      if (ball.x < 10) { ball.x = 10; ball.vx = -ball.vx * .6; }
      if (ball.x > w - 10) { ball.x = w - 10; ball.vx = -ball.vx * .6; }
      if (ball.y === 0) ball.vx *= Math.pow(.35, dt);
      if (ball.y === 0 && Math.abs(ball.vx) < 15) { ball.mode = 'rest'; ball.vx = 0; }
      placeToy();
    }

    // Falling treats + 8s auto-abandon
    items.slice().forEach(function (it) {
      if (now - it.createdAt > 8000) { removeItem(it); return; }
      if (it.landed) return;
      it.vy += 1400 * dt; it.y += it.vy * dt;
      if (it.y >= floorY() - 22) { it.y = floorY() - 22; it.landed = true; }
      it.el.style.transform = 'translate(' + (it.x - 9) + 'px,' + it.y.toFixed(1) + 'px)';
    });

    if (bf) { bf.t += dt; bf.x += bf.v * dt; bf.el.style.transform = 'translate(' + bf.x.toFixed(1) + 'px,' + (window.innerHeight - 110 + Math.sin(bf.t * 3) * 30).toFixed(1) + 'px)'; if (bf.x < -40 || bf.x > w + 40) { bf.el.remove(); bf = null; } }
    if (bird) { bird.x += bird.v * dt; bird.el.style.transform = 'translate(' + bird.x.toFixed(1) + 'px,' + (window.innerHeight - 160 + Math.sin(bird.x / 40) * 8).toFixed(1) + 'px)' + (bird.v < 0 ? ' scaleX(-1)' : ''); if (bird.x < -40 || bird.x > w + 40) { bird.el.remove(); bird = null; } }
    stepCat(dt);
    dogs.forEach(function (d) { stepDog(d, now, dt, w); });
    raf = requestAnimationFrame(step);
  }

  function stepDog(d, now, dt, w) {
    // Smooth scale animation (e.g. Hulk growing huge!)
    if (Math.abs((d.targetScale || 1) - (d.scaleMult || 1)) > 0.01) {
      d.scaleMult += ((d.targetScale || 1) - (d.scaleMult || 1)) * Math.min(1, dt * 6);
      d.size(d.basePct || P.size);
    }

    // Spider-Man pendulum web swing
    if (d.swinging) {
      var sw = d.swinging, p = Math.min(1, (now - sw.startT) / sw.dur);
      var ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      d.x = sw.startX + (sw.endX - sw.startX) * ease;
      d.y = Math.sin(p * Math.PI) * Math.min(340, H() * 0.56);
      d.tilt = (0.5 - p) * 28 * d.face;
      webLineEl.setAttribute('x1', sw.anchorX.toFixed(1));
      webLineEl.setAttribute('y1', '0');
      webLineEl.setAttribute('x2', d.centerX().toFixed(1));
      webLineEl.setAttribute('y2', (d.screenCenterY() - 8).toFixed(1));
      webLineEl.setAttribute('opacity', p < 0.92 ? '0.92' : '0');
      if (p >= 1) {
        d.swinging = null; d.y = 0; d.tilt = 0; d.hold = false; d.until = now + 900;
        webLineEl.setAttribute('opacity', '0');
        d.once('flipT'); d.act('bow', 900);
      }
      d.draw();
      return;
    }

    // Gravity / toss inertia + Hulk meteor power-dive!
    if (!d.dangling && !d.flying && (d.vy || d.vx || d.y > 0)) {
      if (d.pendingSmash && !d.smashDiving && d.vy < 40 && d.y > 80) {
        // Reached apex -> slam straight down like a green meteor!
        d.smashDiving = true;
        d.vy = -1480;
        d.vx *= 0.35;
        d.flag('air-dive', true);
        shockwave(d.centerX(), d.screenCenterY(), '#4ade80', 95);
      }
      d.vy -= (d.smashDiving ? 1900 : 1250) * dt;
      d.y += d.vy * dt;
      d.x += d.vx * dt;
      if (d.pendingSmash && now - trailT > 35) {
        trailT = now;
        spawnTrail(d.centerX(), d.screenCenterY(), d.smashDiving ? '#bef264' : '#22c55e');
      }
      if (d.x < 0) { d.x = 0; d.vx = -d.vx * .5; }
      if (d.x > w - d.W) { d.x = w - d.W; d.vx = -d.vx * .5; }
      if (d.y <= 0) {
        d.y = 0;
        if (d.pendingSmash) {
          var followUp = !!d.isFollowUpSmash;
          d.pendingSmash = false;
          d.smashDiving = false;
          d.isFollowUpSmash = false;
          d.vy = 0; d.vx = 0;
          hulkSmashImpact(followUp);
        } else if (Math.abs(d.vy) > 190) {
          d.vy = -d.vy * .36;
          d.vx *= .65;
        } else {
          d.vy = 0; d.vx = 0;
        }
      }
    }

    // Typing & music vibe flags
    if (d === dog) {
      d.flag('typing', now < typingUntil && !d.dangling && !d.tugging);
      var vibing = musicActive && !d.dangling && !d.tugging && !d.follow && d.goal === null && d.cls.indexOf('nap') < 0;
      d.flag('vibe', vibing);
      if (vibing && now - lastNoteAt > 2800) {
        lastNoteAt = now;
        d.love(1, pick(['♪', '♫']), 'note');
      }
      // Repulsor exhaust trail while Iron Man flies!
      if (d.flying && now - trailT > 65) {
        trailT = now;
        spawnTrail(d.centerX() - d.face * 10, d.screenCenterY() + d.H * 0.42, Math.random() < 0.65 ? '#38bdf8' : '#fde047');
      }
      // Hulk stomp dust while running on floor
      if (d.hero === 'hulk' && d.y === 0 && (d.cls === 'run' || d.cls === 'walk') && now - trailT > 240) {
        trailT = now;
        spawnTrail(d.centerX(), H() - 6, '#94a3b8');
      }
    }

    if (d === dog && d.follow && (now > d.followEnd || now - mouseMoved > 3000) && !laserOn) { d.follow = false; d.say('Bye!'); d.act('sit', 1500); }

    if (d.dangling) {
      d.set('dangle'); d.tilt = 0;
    } else if (d.petting) {
      d.set('sit pet'); d.tilt = 0;
      if (Math.random() < dt * 1.6) d.love(1);
      P.happy = Math.min(100, P.happy + dt * .5);
    } else if (d.tugging) {
      // Controlled by pointermove
    } else if (d.follow) {
      if (now >= (d.trickUntil || 0)) {
        var goal = Math.max(0, Math.min(w - d.W, mouseX - d.W / 2)), df = goal - d.x;
        // Iron Man follows cursor in full 2D flight!
        if (d.hero === 'ironman' && !isCalmHere() && mouseY !== null) {
          d.flying = true;
          var gY = Math.max(16, Math.min(H() - d.H - 16, H() - mouseY - d.H / 2));
          var dy = gY - d.y, dist = Math.hypot(df, dy);
          if (dist > 14) {
            d.face = df >= 0 ? 1 : -1;
            var spd = Math.min(dist, 390 * dt);
            d.x += (df / dist) * spd; d.y += (dy / dist) * spd;
            d.tilt = Math.max(-22, Math.min(22, -(dy / Math.max(40, dist)) * 22 * d.face));
            d.set('look');
          } else {
            d.tilt *= 0.85;
          }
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
          d.x = g; d.y = d.goalY; d.tilt = 0;
          d.goal = null; d.goalY = null;
          var cbF = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0;
          if (cbF) cbF();
        }
      } else {
        var dd = g - d.x;
        if (Math.abs(dd) > 1) { d.face = dd >= 0 ? 1 : -1; d.x += d.face * Math.min(Math.abs(dd), d.speed * dt); }
        if (Math.abs(g - d.x) <= 1.5 && d.y === 0) { d.goal = null; var cb = d.onArrive; d.onArrive = null; d.hold = false; d.until = 0; if (cb) cb(); }
      }
    } else {
      d.tilt *= 0.88;
    }

    if (!d.offOk) d.x = Math.max(0, Math.min(w - d.W, d.x));
    if (!d.follow && !d.petting && !d.tugging && !d.dangling && !d.hold && !d.suitBusy && d.goal === null && now >= d.until && (d.y === 0 || d.flying)) brain(d);
    d.draw();
  }
  function start() { if (!raf && isVisibleHere() && !reduced && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } }

  // ---------- interactions (Fixed Tug-of-War + Pick-up & Drop with Inertia) ----------
  var downX = 0, downY = 0, lastClientX = 0, dragMode = '', dragHist = [], clickT = 0, clicks = 0;

  function startFollow(d, now) {
    d.follow = true; d.followEnd = now + 10000; mouseMoved = now; d.goal = null; d.goalY = null; d.hold = false;
    if (mouseX === null) mouseX = d.centerX();
    if (mouseY === null) mouseY = d.screenCenterY();
    d.say(pick(spMeta().calls)); sound(spMeta().snd);
    if (!d.flying) d.hop(300);
  }
  function trick(d, now) {
    if (isHero(d.hero) && Math.random() < 0.5) { triggerHeroPower(); return; }
    var lv = level(), opts = ['spin', 'jump'];
    if (lv >= 2) opts.push('roll'); if (lv >= 3) opts.push('backflip');
    var t = pick(opts);
    if (t === 'spin') { d.once('spin'); if (!d.flying) d.hop(360); }
    else if (t === 'roll') { d.set('sit'); d.once('roll'); }
    else if (t === 'backflip') { d.once('flipT'); if (!d.flying) d.hop(470); }
    else if (!d.flying) d.hop(400);
    d.trickUntil = now + 1100; d.love(2); sound('squeak');
    if (learn(t === 'jump' ? 'jump' : t)) d.say('New trick: ' + TRICK_NAMES[t === 'jump' ? 'jump' : t] + '!', 2200);
    else d.say(pick(spMeta().happyCalls));
    played(1);
  }

  function onDogDown(d, ev) {
    if (ev.button > 0) return;
    downX = ev.clientX; downY = ev.clientY; lastClientX = ev.clientX;
    dragMode = ''; dragHist = [[performance.now(), ev.clientX, ev.clientY]];
    d.el.setPointerCapture && d.el.setPointerCapture(ev.pointerId);
    d.pressing = true;
  }

  function onDogMove(d, ev) {
    if (!d.pressing) return;
    var dx = ev.clientX - downX, dy = ev.clientY - downY;
    var stepX = ev.clientX - lastClientX;
    lastClientX = ev.clientX;

    if (!dragMode) {
      if (dy < -22 && Math.abs(dy) > Math.abs(dx)) {
        dragMode = 'pickup';
        d.dangling = true; d.tugging = false; d.petting = false; d.follow = false; d.goal = null; d.goalY = null; d.hold = false;
        abandonBall();
        d.say(pick(['Whoa!', 'Weee!', 'Put me down!']), 1400);
        sound('squeak');
      } else if (Math.abs(dx) > 18 && !d.flying) {
        dragMode = 'tug';
        d.tugging = true; d.dangling = false; d.petting = false; d.follow = false; d.goal = null; d.goalY = null; d.hold = false;
        abandonBall();
        d.say('Grrr! 🐾', 1400);
        sound(spMeta().snd);
      }
    }

    if (dragMode === 'pickup') {
      d.x = Math.max(0, Math.min(W() - d.W, ev.clientX - d.W / 2));
      d.y = Math.max(0, Math.min(H() - d.H - 12, H() - ev.clientY - d.H / 2));
      if (Math.abs(stepX) > 2) d.face = stepX > 0 ? 1 : -1;
      dragHist.push([performance.now(), ev.clientX, ev.clientY]);
      if (dragHist.length > 6) dragHist.shift();
      d.set('dangle');
      d.draw();
    } else if (dragMode === 'tug') {
      d.face = ev.clientX >= d.centerX() ? 1 : -1;
      d.x = Math.max(0, Math.min(W() - d.W, d.x + stepX * 0.42));
      d.set('tug');
      d.draw();
    }
  }

  function onDogUp(d, ev) {
    if (!d.pressing) return; d.pressing = false;
    if (dragMode === 'pickup') {
      dragMode = ''; d.dangling = false;
      var a = dragHist[0], b = dragHist[dragHist.length - 1], dtt = Math.max(16, b[0] - a[0]) / 1000;
      if (d.hero === 'ironman' && !isCalmHere()) {
        d.flying = true; d.set('look');
      } else {
        d.vx = Math.max(-750, Math.min(750, (b[1] - a[1]) / dtt * 0.55));
        d.vy = Math.max(-300, Math.min(650, -(b[2] - a[2]) / dtt * 0.55));
        d.set('look');
      }
      d.love(1); played(1);
      start();
      return;
    }
    if (dragMode === 'tug') {
      dragMode = ''; d.tugging = false; d.hop(360); d.love(2); d.say('I win!'); played(1); d.act('sit', 1200);
      return;
    }
    var now = performance.now();
    if (now - clickT < 320) clicks++; else clicks = 1;
    clickT = now;
    if (clicks === 2) {
      clearTimeout(d.clickWait); d.follow = false; d.petting = false;
      if (d.flying) { triggerHeroPower(); return; }
      d.act('belly', 2600, function () { d.hop(250); }); d.love(3); d.say('Belly rub! ♥'); learn('belly'); played(1); sound('squeak');
      return;
    }
    clearTimeout(d.clickWait);
    d.clickWait = setTimeout(function () { single(d, performance.now()); }, 260);
  }

  function single(d, now) {
    if (d !== dog) { d.say(pick(spMeta().happyCalls)); d.hop(320); d.love(1); return; }
    if (reduced) { d.love(2); d.say(pick(spMeta().calls)); return; }
    if (d.hidden) { d.hidden = false; d.offOk = false; d.say('You found me!'); d.love(3); d.hop(380); played(2); d.goTo(Math.max(0, Math.min(W() - d.W, d.x + (d.x < 0 ? 140 : -140))), 220); return; }
    if (d.extra.paw) { d.flag('paw', false); d.say('High five! ✋'); d.love(2); learn('highfive'); played(1); sound('squeak'); return; }
    d.petting = false;
    if (d.follow) trick(d, now); else { startFollow(d, now); played(1); }
    start();
  }

  function wire(d) {
    d.el.title = 'Click: play · double-click: belly rub · drag sideways: tug · drag up: pick up';
    d.el.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse' && !d.follow && !d.tugging && !d.dangling && !d.flying && d === dog && !d.hidden) { d.petting = true; d.goal = null; d.hold = false; } });
    d.el.addEventListener('pointerleave', function () { if (d.petting) { d.petting = false; d.act('sit', 1200); } });
    d.el.addEventListener('pointerdown', function (ev) { onDogDown(d, ev); });
    d.el.addEventListener('pointermove', function (ev) { onDogMove(d, ev); });
    d.el.addEventListener('pointerup', function (ev) { ev.stopPropagation(); onDogUp(d, ev); });
    d.el.addEventListener('click', function (ev) { ev.stopPropagation(); });
  }

  // Mouse follow & shake-for-zoomies
  var shake = [], lastDir = 0;
  document.addEventListener('pointermove', function (ev) {
    if (!dog) return;
    if (dog.follow || laserOn) { mouseX = ev.clientX; mouseY = ev.clientY; mouseMoved = performance.now(); }
    if (laserOn) { laserEl.style.left = ev.clientX + 'px'; laserEl.style.top = ev.clientY + 'px'; }
    var dir = (ev.movementX || 0) > 6 ? 1 : (ev.movementX || 0) < -6 ? -1 : 0, t = performance.now();
    if (dir && dir !== lastDir) { shake.push(t); lastDir = dir; shake = shake.filter(function (x) { return t - x < 700; }); }
    if (shake.length >= 6 && !dog.follow && !dog.tugging && !dog.dangling && !dog.flying && isVisibleHere() && !reduced && !isCalmHere()) {
      shake = []; dog.say('ZOOMIES!', 1400); sound(spMeta().snd);
      var n = 0, zig = function () { if (n++ > 4) { dog.act('sit look', 1200); return; } dog.goTo(n % 2 ? rnd(0, W() * .3) : rnd(W() * .6, W() - dog.W), 420, zig, 'run zoom'); };
      zig(); played(1);
    }
  }, { passive: true });
  document.addEventListener('pointerdown', function (ev) {
    if (dog && dog.follow && ev.pointerType !== 'mouse' && !host.contains(ev.target)) { mouseX = ev.clientX; mouseY = ev.clientY; mouseMoved = performance.now(); }
  }, { passive: true });

  // Yellow fetch ball (with pointer-events: auto & 8s auto-abandon)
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
    var a = tLast[0], b = tLast[tLast.length - 1], dtt = Math.max(16, b[0] - a[0]) / 1000;
    ball.vx = Math.max(-1600, Math.min(1600, (b[1] - a[1]) / dtt)); ball.vy = Math.max(-200, Math.min(1500, -(b[2] - a[2]) / dtt));
    if (Math.abs(ball.vx) < 40 && ball.vy < 60) { ball.vx = rnd(-500, 500); ball.vy = 500; }
    ball.mode = 'fly'; var home = ev.clientX;
    if (!dog || P.focusMode === 'focus') return;

    var token = ++ball.fetchToken;
    clearTimeout(ball.fetchTimer);
    ball.fetchTimer = setTimeout(function () {
      if (ball.fetchToken === token) abandonBall('Maybe later…');
    }, 8000);

    dog.flying = false; dog.goalY = null; dog.follow = false; dog.petting = false; dog.say('Ball!!'); sound(spMeta().snd);
    dog.goTo(function () { return ball.x - dog.W / 2; }, 300, function fetchIt() {
      if (ball.fetchToken !== token) return;
      if (ball.mode === 'held') { abandonBall('Hey, throw it!'); return; }
      if (ball.mode !== 'rest') { dog.goTo(function () { return ball.x - dog.W / 2; }, 300, fetchIt); return; }
      ball.mode = 'carried'; toy.classList.add('carried'); dog.carrying = true; dog.mouth = 'ball'; dog.paint();
      dog.goTo(Math.max(0, Math.min(W() - dog.W, home - dog.W / 2)), 220, function () {
        if (ball.fetchToken !== token) return;
        clearTimeout(ball.fetchTimer); ball.fetchTimer = 0;
        dog.carrying = false; dog.mouth = dog.baseMouth || ''; toy.classList.remove('carried');
        ball.x = Math.max(10, Math.min(W() - 10, dog.centerX() + dog.face * dog.W * .55)); ball.y = 0; ball.mode = 'rest'; placeToy();
        dog.act('sit look', 1800); dog.say('Again!'); dog.love(2); P.happy = Math.min(100, P.happy + 6); played(2);
      });
    });
    start();
  });

  // Treats (species-aware snack icon + 8s auto-abandon)
  function giveTreat() {
    if (!dog || !isVisibleHere()) return;
    var it = dropItem('treat');
    P.treats++; P.lastTreat = Date.now(); P.happy = Math.min(100, P.happy + 8); save(); dressUp(true);
    dog.flying = false; dog.goalY = null; dog.follow = false; dog.petting = false; dog.say('Treat!!'); sound(spMeta().snd);
    var go = function () {
      if (it.done) return;
      dog.goTo(function () { return it.x - dog.W / 2 - (dog.face > 0 ? 6 : -6); }, 280, function () {
        if (it.done) return;
        if (!it.landed) { go(); return; }
        removeItem(it);
        dog.act('eat', 1300, function () { dog.say(P.treats > 5 ? 'So full…' : 'Yum! ♥'); dog.love(2); });
        sound('crunch'); setTimeout(function () { sound('crunch'); }, 250);
      });
    };
    go(); start();
  }

  // Laser pointer
  var laserOn = false, laserT = 0;
  function laser(on) {
    laserOn = on; laserEl.style.display = on ? 'block' : 'none';
    clearTimeout(laserT);
    if (on && dog) { dog.follow = true; dog.followEnd = performance.now() + 20000; mouseMoved = performance.now(); dog.say('!!!'); laserT = setTimeout(function () { laser(false); renderMenu(); }, 20000); }
    else if (dog) { dog.follow = false; dog.act('sit', 1200); }
  }

  // Keyboard commands (S/D/R/J/B/H + F for Hero Power!)
  document.addEventListener('keydown', function (ev) {
    if (!isVisibleHere() || !dog || ev.ctrlKey || ev.metaKey || ev.altKey || reduced || P.focusMode === 'focus') return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    var k = (ev.key || '').toLowerCase();
    if (k === 'f' && isHero(P.outfit)) { triggerHeroPower(); return; }
    var cmd = { s: 'sit', d: 'down', r: 'roll', j: 'jump', b: 'bow', h: 'highfive' }[k];
    if (!cmd) return;
    dog.follow = false; dog.petting = false; dog.flying = false; dog.goalY = null;
    if (cmd === 'sit') dog.act('sit look', 2500);
    else if (cmd === 'down') dog.act('nap', 3500);
    else if (cmd === 'roll') { dog.act('sit', 1200); dog.once('roll'); }
    else if (cmd === 'jump') { dog.hop(420); dog.act('look', 900); }
    else if (cmd === 'bow') dog.act('bow', 1200);
    else if (cmd === 'highfive') { dog.act('sit', 3000); dog.flag('paw', true); setTimeout(function () { dog.flag('paw', false); }, 3000); }
    dog.love(1);
    if (learn(cmd)) dog.say('New trick: ' + TRICK_NAMES[cmd] + '!', 2200); else dog.say(TRICK_NAMES[cmd] + '!');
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
    if (dog && !dog.follow && !dog.hold) { dog.act('look', 1600); dog.say(pick(spMeta().calls)); sound(spMeta().snd); }
  }
  function friendVisit(ms) {
    if (buddy || !dog) return;
    var fSp = P.species === 'dog' ? 'cat' : 'dog';
    var fBr = fSp === 'cat' ? 'tabby' : 'corgi';
    buddy = new Dog({ x: W() - 120, species: fSp, breed: fBr });
    buddy.size(P.size * .92); wire(buddy); dogs.push(buddy);
    buddy.say('Hi ' + nm() + '!'); dog.say('A friend!');
    if (ms) setTimeout(function () { if (!P.friend) removeBuddy(); }, ms);
  }
  function removeBuddy() { if (!buddy) return; buddy.el.remove(); buddy.shadow.remove(); dogs.splice(dogs.indexOf(buddy), 1); buddy = null; }

  // Snack break at 10:00 and 15:00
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
      dd.flying = false; dd.y = 0;
      carry(dd, 'cup');
      dd.act('stretch', 2200, function () { unCarry(dd); });
      dd.say('💧 Sip water & relax your shoulders!', 3800);
      sound('chime');
    }, 'hydrate');
    start();
  }

  function catBy() {
    if (cat || !dog || !isVisibleHere() || reduced || isCalmHere()) return;
    var node = el('div', { cls: 'pupFly pupCat', text: '🐈' }); fx.appendChild(node);
    var left = Math.random() < .5; cat = { el: node, x: left ? -40 : W() + 40, v: (left ? 1 : -1) * rnd(250, 300) };
    if (dog.follow || dog.tugging || dog.petting || dog.dangling || dog.flying) return;
    dog.act('look', 600); dog.say('Meow?!', 1500); sound(spMeta().snd);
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

  // ---------- photo booth ----------
  var OUTFIT_NAMES = {
    santa: 'Santa hat', party: 'Party hat', postman: 'Postman cap', raincoat: 'Raincoat', bandana: 'Bandana',
    batik: 'Batik bandana', collar: 'Collar', goldcollar: 'Gold collar', glasses: 'Glasses', sunglasses: 'Sunglasses',
    ironman: 'Iron Man Mk 42', hulk: 'Hulk', thor: 'Thor', cap: 'Captain America', spidey: 'Spider-Man',
    lantern: 'Lantern', ketupat: 'Ketupat', lamp: 'Pelita', flag: 'Jalur Gemilang', cup: 'Teh tarik', kopi: 'Kopi', bone: 'Bone', trophy: 'Trophy', ball: 'Ball'
  };
  function photo() {
    if (!dog || !isVisibleHere()) return;
    menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
    dog.goal = null; dog.goalY = null; dog.follow = false; dog.petting = false; dog.act('photo', 2400); dog.say('Cheese! 📸', 1500); start();
    setTimeout(function () {
      var src = dog.svg, clone = src.cloneNode(true), a = src.querySelectorAll('*'), b = clone.querySelectorAll('*');
      for (var i = 0; i < a.length; i++) {
        var cs = getComputedStyle(a[i]), st = 'display:' + cs.display + ';fill:' + cs.fill + ';stroke:' + cs.stroke + ';stroke-width:' + cs.strokeWidth + ';opacity:' + cs.opacity;
        b[i].setAttribute('style', st); b[i].removeAttribute('class');
      }
      clone.setAttribute('xmlns', SVG_NS); clone.setAttribute('viewBox', '-10 -16 154 108'); clone.setAttribute('width', '438'); clone.setAttribute('height', '306'); clone.removeAttribute('style');
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 640; c.height = 520;
        x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 520);
        var gr = x.createLinearGradient(0, 30, 0, 400); gr.addColorStop(0, night() ? '#1e293b' : '#bae6fd'); gr.addColorStop(1, night() ? '#475569' : '#fff7ed');
        x.fillStyle = gr; x.fillRect(30, 30, 580, 370);
        x.fillStyle = '#d6d3d1'; x.fillRect(30, 352, 580, 48);
        x.fillStyle = 'rgba(15,23,42,.15)'; x.beginPath(); x.ellipse(320, 356, 120, 9, 0, 0, Math.PI * 2); x.fill();
        x.drawImage(img, 101, 72, 438, 306);
        var wear = [dog.hero, dog.hat, dog.body, dog.collar, dog.eyes, dog.mouth].filter(Boolean).map(function (k) { return OUTFIT_NAMES[k] || k; });
        x.fillStyle = '#0f172a'; x.textAlign = 'center'; x.font = '700 30px "Segoe UI", system-ui, sans-serif'; x.fillText(nm(), 320, 446);
        x.fillStyle = '#64748b'; x.font = '15px "Segoe UI", system-ui, sans-serif';
        x.fillText((wear.length ? wear.join(' · ') : 'No outfit') + ' · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), 320, 476);
        x.fillText('Pet Companion · Lv ' + level() + ' · 🐾 ' + P.streak + '-day streak', 320, 500);
        showPhoto(c.toDataURL('image/png'));
      };
      img.onerror = function () { if (dog) dog.say('The camera jammed… 📷', 2000); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
      var fl = el('div', { cls: 'pupFlash' }); shadow.appendChild(fl); setTimeout(function () { fl.remove(); }, 600);
    }, 450);
  }
  function showPhoto(url) {
    var old = shadow.getElementById('pupPhoto'); if (old) old.remove();
    var file = (P.species || 'puppy') + '-' + (P.name || 'companion').replace(/[^\w-]+/g, '_').toLowerCase() + '-' + ymd(Date.now()) + '.png';
    var dlLink = el('a', { cls: 'pri', download: file, href: url, text: 'Save picture' });
    var closeBtn = el('button', { type: 'button', text: 'Close' });
    var card = el('div', { cls: 'pupPhoto', id: 'pupPhoto', role: 'dialog', 'aria-label': 'Companion photo' }, [
      el('img', { alt: 'A photo of ' + nm(), src: url }),
      el('div', { cls: 'gB' }, [dlLink, closeBtn]),
      el('div', { cls: 'small', text: 'Tip: right-click the picture → Save image as… if download is blocked.' })
    ]);
    closeBtn.addEventListener('click', function () { card.remove(); });
    shadow.appendChild(card);
    dlLink.focus();
    if (dog) dog.love(2);
  }
  document.addEventListener('keydown', function (ev) { var p = shadow.getElementById('pupPhoto'); if (ev.key === 'Escape' && p) p.remove(); });

  // ---------- clockTick (every 60s) ----------
  function clockTick() {
    updateFocusBadge();
    if (!dog || !isVisibleHere()) return;
    snackTick();
    visitorTick();
    if (P.hydrate && Date.now() - lastHydrate >= 45 * 60000) {
      lastHydrate = Date.now();
      hydrateNudge();
    }
    if (!isCalmHere() && Math.random() < .08) butterfly();
    if (!isCalmHere() && Math.random() < .04) birdBy();
    P.lastSeen = Date.now(); save();
    dressUp(true); sky();
  }

  // ---------- menu ----------
  function makeMeter(label, v, txt) {
    var fill = el('i');
    fill.style.width = Math.round(Math.max(0, Math.min(100, v))) + '%';
    return el('div', { cls: 'meter' }, [
      el('span', { text: label }),
      el('span', { cls: 'bar' }, [fill]),
      el('span', { cls: 'small', text: txt })
    ]);
  }
  function makeSelect(id, cur, opts) {
    return el('select', { id: id }, opts.map(function (o) {
      return el('option', { value: o[0], selected: cur === o[0], text: o[1] });
    }));
  }
  function makeCheckRow(label, id, checked) {
    return el('label', { cls: 'row' }, [label, el('input', { type: 'checkbox', id: id, checked: !!checked })]);
  }

  function selectOutfit(val) {
    P.outfit = val;
    save();
    if (isHero(val)) {
      dressUp(true);
      triggerHeroSuitUp(val);
    } else {
      dressUp(false);
    }
  }

  function renderMenu() {
    if (menu.hidden) return;
    while (menu.firstChild) menu.removeChild(menu.firstChild);

    var hungerH = P.lastTreat ? (Date.now() - P.lastTreat) / HOUR : 6;
    var full = Math.max(0, 100 - hungerH / 6 * 100), lv = level(), nextAt = [10, 30, 70, 0][lv - 1];
    var tricks = P.learned.map(function (t) { return TRICK_NAMES[t] || t; }).join(', ') || 'none yet';
    var sp = sitePref();
    var breedOpts = SPECIES_BREEDS[P.species] || SPECIES_BREEDS.dog;

    var nameInput = el('input', { id: 'pupName', maxlength: '16', placeholder: 'Name your companion', value: P.name || '', 'aria-label': 'Companion name' });
    menu.appendChild(el('div', { cls: 'ph' }, [el('span', { style: { fontSize: '18px' }, text: spMeta().emoji }), nameInput]));

    // Stats section
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'How ' + nm() + ' feels' }),
      makeMeter('Happy', P.happy, Math.round(P.happy) + '%'),
      makeMeter('Full', full, P.treats + ' today'),
      makeMeter('Friends', lv === 4 ? 100 : P.plays / nextAt * 100, 'Lv ' + lv),
      el('div', { cls: 'small', style: { marginTop: '4px' }, text: '🐾'.repeat(Math.min(7, P.streak)) + ' ' + P.streak + '-day streak' }),
      el('div', { cls: 'small', text: 'Tricks: ' + tricks + (lv < 4 ? ' · next unlocks ' + ['roll-over', 'backflip', 'gold collar'][lv - 1] : '') })
    ]));

    // Avengers Superhero Quick Bar!
    var heroBtns = [
      el('button', { type: 'button', 'data-hero': 'ironman', cls: P.outfit === 'ironman' ? 'on' : '', text: '🔴 Iron Man' }),
      el('button', { type: 'button', 'data-hero': 'hulk', cls: P.outfit === 'hulk' ? 'on' : '', text: '💚 Hulk' }),
      el('button', { type: 'button', 'data-hero': 'thor', cls: P.outfit === 'thor' ? 'on' : '', text: '⚡ Thor' }),
      el('button', { type: 'button', 'data-hero': 'cap', cls: P.outfit === 'cap' ? 'on' : '', text: '🛡️ Cap' }),
      el('button', { type: 'button', 'data-hero': 'spidey', cls: P.outfit === 'spidey' ? 'on' : '', text: '🕸️ Spidey' })
    ];
    if (isHero(P.outfit)) {
      heroBtns.push(el('button', { type: 'button', 'data-a': 'heroPower', cls: 'on', text: HERO_OUTFITS[P.outfit].btn }));
      heroBtns.push(el('button', { type: 'button', 'data-a': 'heroOff', text: '✕ Normal' }));
    }
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: '🦸 Avengers Heroes' }),
      el('div', { cls: 'btns' }, heroBtns),
      el('div', { cls: 'small', style: { marginTop: '5px' } }, [
        'Iron Man suits up & flies everywhere · Hulk grows huge & green · Press ', el('kbd', { text: 'F' }), ' for Hero Power!'
      ])
    ]));

    // Play section
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Play' }),
      el('div', { cls: 'btns' }, [
        el('button', { type: 'button', 'data-a': 'treat', text: '🦴 Treat' }),
        el('button', { type: 'button', 'data-a': 'laser', cls: laserOn ? 'on' : '', text: '🔴 Laser' }),
        el('button', { type: 'button', 'data-a': 'friend', cls: P.friend ? 'on' : '', text: '🐾 Friend' }),
        el('button', { type: 'button', 'data-a': 'party', text: '🎉 Party' }),
        el('button', { type: 'button', 'data-a': 'snack', text: '☕ Snack' }),
        el('button', { type: 'button', 'data-a': 'photo', text: '📸 Photo' })
      ]),
      el('div', { cls: 'small', style: { marginTop: '6px' } }, [
        'Hover = pet · click = follow/trick · 2× click = belly · drag sideways = tug · drag up = pick up · keys ',
        el('kbd', { text: 'S' }), ' ', el('kbd', { text: 'D' }), ' ', el('kbd', { text: 'R' }), ' ',
        el('kbd', { text: 'J' }), ' ', el('kbd', { text: 'B' }), ' ', el('kbd', { text: 'H' }), ' ', el('kbd', { text: 'F' })
      ])
    ]));

    // Looks section (Animal + Breed + Outfit + Size)
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Animal & Looks' }),
      el('label', { cls: 'row' }, ['Animal', makeSelect('pupSpecies', P.species, SPECIES_LIST)]),
      el('label', { cls: 'row' }, ['Style / Breed', makeSelect('pupBreed', P.breed, breedOpts)]),
      el('label', { cls: 'row' }, ['Outfit', makeSelect('pupOutfit', P.outfit, [
        ['auto', 'Auto'], ['none', 'None'], ['bandana', 'Bandana'], ['batik', 'Batik bandana'],
        ['postman', 'Postman cap'], ['collar', 'Collar'], ['glasses', 'Glasses'], ['sunglasses', 'Sunglasses'],
        ['raincoat', 'Raincoat'], ['santa', 'Santa hat'], ['party', 'Party hat'],
        ['ironman', '🦸 Iron Man (Mk 42)'], ['hulk', '🦸 Hulk (Gamma)'],
        ['thor', '🦸 Thor (Thunder)'], ['cap', '🦸 Captain America'], ['spidey', '🦸 Spider-Man']
      ])]),
      el('label', { cls: 'row' }, ['Size', el('input', { type: 'range', id: 'pupSize', min: '70', max: '130', step: '5', value: String(P.size) })])
    ]));

    // Focus & Wellness section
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

    // Settings section
    menu.appendChild(el('div', { cls: 'ps' }, [
      el('div', { cls: 'pt', text: 'Settings' }),
      makeCheckRow('Calm mode (everywhere)', 'pupCalm', P.calm),
      makeCheckRow('Sounds', 'pupSound', P.sound),
      makeCheckRow('Kennel', 'pupKen', P.kennel),
      el('div', { cls: 'btns', style: { marginTop: '6px' } }, [
        el('button', { type: 'button', 'data-a': 'onoff', text: P.on ? 'Hide everywhere' : 'Show everywhere' })
      ])
    ]));
  }

  function applyAll() {
    var vis = isVisibleHere();
    layer.className = vis ? '' : 'off';
    fx.className = vis ? '' : 'off';
    toy.className = 'pupToy' + (vis ? '' : ' off') + (ball.mode === 'carried' ? ' carried' : '');
    kennel.setAttribute('class', 'pupKennel' + (vis && P.kennel ? '' : ' off'));
    kennelNameEl.textContent = (P.name || spMeta().label).toUpperCase().slice(0, 10);
    btn.className = 'pupToggle' + (vis ? '' : ' off');
    dogs.forEach(function (d) { d.size(d === buddy ? P.size * .92 : P.size); });
    if (dog) { dog.species = P.species || 'dog'; dog.breed = P.breed; dressUp(false); }
    if (P.friend && !buddy && dog && vis) friendVisit(0);
    if ((!P.friend || !vis) && buddy) removeBuddy();
    sky(); placeToy(); updateFocusBadge(); updateHeroBadge();
    if (vis) { if (reduced && dog) { dog.set('sit'); dog.draw(); } else start(); }
  }

  btn.addEventListener('click', function (ev) {
    ev.stopPropagation();
    menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true'); renderMenu();
  });
  focusBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true'); renderMenu();
  });
  heroBadge.addEventListener('click', function (ev) {
    ev.stopPropagation();
    triggerHeroPower();
  });

  menu.addEventListener('click', function (ev) {
    ev.stopPropagation();
    var hBtn = ev.target.closest && ev.target.closest('[data-hero]');
    if (hBtn) {
      var heroId = hBtn.getAttribute('data-hero');
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
      selectOutfit(heroId);
      return;
    }
    var a = ev.target.closest && ev.target.closest('[data-a]'); if (!a) return;
    var act = a.getAttribute('data-a');
    if (act === 'treat') giveTreat();
    else if (act === 'laser') laser(!laserOn);
    else if (act === 'friend') { P.friend = !P.friend; save(); applyAll(); }
    else if (act === 'party') { fireworks(4); if (dog) { confetti(dog.centerX(), window.innerHeight - 60, 50); dog.hop(450); dog.once('spin'); dog.say('Party! 🎉'); } }
    else if (act === 'snack') { menu.hidden = true; snack(); return; }
    else if (act === 'heroPower') { menu.hidden = true; triggerHeroPower(); return; }
    else if (act === 'heroOff') { selectOutfit('auto'); }
    else if (act === 'focus25') { menu.hidden = true; startFocus('focus'); return; }
    else if (act === 'break5') { menu.hidden = true; startFocus('break'); return; }
    else if (act === 'focusStop') { stopFocus(); }
    else if (act === 'hydrateNow') { menu.hidden = true; hydrateNudge(); return; }
    else if (act === 'onoff') { P.on = !P.on; save(); applyAll(); }
    else if (act === 'photo') { photo(); return; }
    renderMenu();
  });
  menu.addEventListener('input', function (ev) {
    var id = ev.target.id;
    if (id === 'pupName') { P.name = ev.target.value.trim(); save(); kennelNameEl.textContent = (P.name || spMeta().label).toUpperCase().slice(0, 10); return; }
    if (id === 'pupSize') { P.size = Number(ev.target.value); save(); applyAll(); return; }
  });
  menu.addEventListener('change', function (ev) {
    var id = ev.target.id, t = ev.target;
    if (id === 'pupSpecies') {
      P.species = t.value;
      var list = SPECIES_BREEDS[P.species] || SPECIES_BREEDS.dog;
      P.breed = list[0][0];
      save(); applyAll(); renderMenu();
      if (dog) { dog.hop(340); dog.say(pick(spMeta().calls)); sound(spMeta().snd); }
      return;
    }
    if (id === 'pupBreed') P.breed = t.value;
    else if (id === 'pupOutfit') {
      var val = t.value;
      if (isHero(val)) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
      selectOutfit(val);
      renderMenu();
      return;
    }
    else if (id === 'pupCalm') P.calm = t.checked;
    else if (id === 'pupSound') { P.sound = t.checked; if (P.sound) sound(spMeta().snd); }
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
  document.addEventListener('click', function (ev) {
    var path = ev.composedPath ? ev.composedPath() : [];
    if (!menu.hidden && path.indexOf(menu) < 0 && path.indexOf(btn) < 0 && path.indexOf(focusBadge) < 0 && path.indexOf(heroBadge) < 0) {
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { menu.hidden = true; btn.focus(); } });

  // ---------- boot ----------
  function boot() {
    var nowMs = Date.now();
    if (P.lastSeen) P.happy = Math.max(20, P.happy - 3 * (nowMs - P.lastSeen) / HOUR);
    var away = P.lastSeen ? nowMs - P.lastSeen : 0;
    if (P.treatDay !== dayStr()) { P.treatDay = dayStr(); P.treats = 0; }
    if (!P.seen || typeof P.seen !== 'object') P.seen = {};
    if (!Array.isArray(P.learned)) P.learned = [];
    if (!SPECIES_BREEDS[P.species]) P.species = 'dog';

    dog = new Dog({ main: true, x: 60, species: P.species, breed: P.breed }); wire(dog); dogs.push(dog);
    ball.x = 68; placeToy();
    dog.size(P.size); dressUp(false);
    applyAll();
    dog.set('sit'); dog.until = performance.now() + 1500; dog.draw();

    var h0 = hourNow();
    if (isVisibleHere() && !reduced && P.focusMode !== 'focus') {
      if (P.outfit === 'ironman') {
        setTimeout(function () { suitUpIronMan(); }, 600);
      } else if (away > 2 * DAY) {
        setTimeout(function () { dog.say((P.name ? P.name : 'I') + ' missed you!', 2600); dog.hop(420); dog.love(4); sound(spMeta().snd); }, 900);
      } else if (away > HOUR) {
        setTimeout(function () { dog.say('You’re back! ♥', 2200); dog.hop(380); dog.love(2); }, 900);
      } else if (h0 >= 7 && h0 < 10) {
        setTimeout(function () { dog.act('stretch', 1500); dog.say('Good morning!'); }, 900);
      }
      var f = festival(); if (f && !isHero(P.outfit)) setTimeout(function () { dog.say(f.say, 2600); if (f.fireworks) fireworks(4); }, 3500);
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
            applyAll();
            renderMenu();
          }
        });
      }
    } catch (e) {}

    window.puppyCompanion = {
      treat: giveTreat, party: function () { fireworks(4); }, snack: snack, cat: catBy, gecko: gecko,
      butterfly: butterfly, bird: birdBy, photo: photo, focus: startFocus, hydrate: hydrateNudge,
      hero: selectOutfit, power: triggerHeroPower,
      P: P, events: events, dog: dog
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
      loadLocalFallback();
      startOnce();
    }
  } catch (e) {
    loadLocalFallback();
    startOnce();
  }
})();
