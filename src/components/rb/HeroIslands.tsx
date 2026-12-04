/**
 * The homepage hero's animated pieces, built on React Bits components
 * (https://reactbits.dev): Aurora, ShinyText and RotatingText. Each is a
 * small island; the headline, lede and buttons stay plain Astro HTML.
 */
import { useEffect, useState } from 'react';
import Aurora from './Aurora';
import RotatingText from './RotatingText';
import ShinyText from './ShinyText';
import { useT } from './useLang';

/**
 * True when WebGL runs on a real GPU. Software WebGL (SwiftShader, llvmpipe:
 * old phones, some VMs, GPU-less browsers) renders the aurora so slowly that
 * the page stalls, so those get a still gradient instead.
 */
function hasFastGL(): boolean {
  try {
    const c = document.createElement('canvas');
    // the aurora needs WebGL2; WebGL1 alone gets the still gradient
    const gl = c.getContext('webgl2');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software/i.test(renderer);
  } catch {
    return false;
  }
}

/** the background: a soft aurora in the site's blurple, violet and sky */
export function HeroAurora() {
  const [gpu, setGpu] = useState<boolean | null>(null);
  // bumped to remount the aurora after its WebGL context was lost
  const [run, setRun] = useState(0);
  useEffect(() => setGpu(hasFastGL()), []);

  // context lost: show the still gradient now, try the aurora again shortly
  // (a few times at most, so a broken GPU doesn't loop)
  const onFail = () => {
    setGpu(false);
    if (run < 3) setTimeout(() => {
      if (hasFastGL()) {
        setRun((n) => n + 1);
        setGpu(true);
      }
    }, 3000);
  };

  if (gpu === null) return <div className="aurora-still" />;
  if (!gpu) return <div className="aurora-still" />;
  return (
    <Aurora
      key={run}
      onFail={onFail}
      colorStops={['#635bff', '#a960ee', '#00d4ff']}
      lightMode
      amplitude={1.1}
      blend={0.6}
      speed={0.6}
      height={0.55}
      mouseInteraction
      // a soft blur: device resolution buys nothing but GPU time
      dpr={1}
    />
  );
}

/** the offer pill: shimmering text, links to the Talk to Lawyer page */
export function OfferPill({ href }: { href: string }) {
  const t = useT();
  return (
    <a className="offer" href={href}>
      <span className="offer__tag">{t('hd.promoNew', 'Offer')}</span>
      <ShinyText
        text={t('hd.promoPrice', 'First 15 minutes FREE')}
        color="#0a2540"
        shineColor="#a960ee"
        speed={2.6}
        className="offer__text"
      />
      <span className="offer__arrow" aria-hidden="true">→</span>
    </a>
  );
}

const WORDS: [string, string][] = [
  ['hr.w0', 'Property & RERA'],
  ['hr.w1', 'Family matters'],
  ['hr.w2', 'Legal notices'],
  ['hr.w3', 'Agreements'],
  ['hr.w4', 'Startups'],
  ['hr.w5', 'Cheque bounce'],
];

/** "Ask about [Property & RERA]" - the matter cycles in a blurple pill */
export function MatterRotator() {
  const t = useT();
  const texts = WORDS.map(([k, en]) => t(k, en));
  return (
    <p className="ask-about">
      <span>{t('hr.on', 'Ask about')}</span>
      <RotatingText
        key={texts[0]}
        texts={texts}
        highlight
        highlightColor="#635bff"
        effect="slide"
        splitBy="words"
        staggerDuration={0.03}
        rotationInterval={2400}
        mainClassName="ask-about__pill"
      />
    </p>
  );
}
