import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../LanguageContext';

const SHAFT_FLOORS = ['6', '5', '4', '3', '2', '1'];

export default function ElevatorIntro({ onComplete }) {
  const { t } = useLanguage();
  const introRef = useRef(null);
  const elevatorRef = useRef(null);
  const interiorRef = useRef(null);
  const logoRef = useRef(null);
  const shineRef = useRef(null);
  const floorRef = useRef(null);
  const indicatorRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const gapGlowRef = useRef(null);
  const ringRef = useRef(null);
  const captionRef = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(false);
  const skipRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.add('intro-active');

    const markSeen = () => {
      document.body.classList.remove('intro-active');
      try {
        sessionStorage.setItem('royalIntroSeen', '1');
      } catch (e) {
        /* ignore */
      }
    };

    const finish = (instant) => {
      if (doneRef.current) return;
      doneRef.current = true;
      markSeen();
      if (instant) {
        gsap.to(introRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          onComplete
        });
      } else {
        onComplete();
      }
    };

    // Safety net: never trap the visitor behind the intro overlay.
    const fallback = window.setTimeout(() => {
      if (doneRef.current) return;
      if (tlRef.current) tlRef.current.kill();
      doneRef.current = true;
      markSeen();
      onComplete();
    }, 12000);

    skipRef.current = () => {
      if (tlRef.current) tlRef.current.kill();
      gsap.to(introRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => finish(true)
      });
    };

    if (reduce) {
      finish(true);
      return () => {
        document.body.classList.remove('intro-active');
      };
    }

    const ctx = gsap.context(() => {
      gsap.set(elevatorRef.current, { yPercent: 42, opacity: 0, scale: 0.94 });
      gsap.set([doorLeftRef.current, doorRightRef.current], { xPercent: 0 });
      gsap.set(interiorRef.current, { opacity: 0, scale: 1.08 });
      gsap.set(logoRef.current, { opacity: 0, y: 26, filter: 'blur(6px)' });
      gsap.set([shineRef.current, gapGlowRef.current], { opacity: 0 });
      gsap.set(ringRef.current, { opacity: 0, scale: 0.7 });
      gsap.set(captionRef.current, { opacity: 0, y: 18 });

      if (floorRef.current) floorRef.current.textContent = '1';

      const counter = { value: 1 };
      const setFloorText = () => {
        if (floorRef.current) floorRef.current.textContent = String(Math.round(counter.value));
      };

      const tl = gsap.timeline({ onComplete: () => finish(false) });
      tlRef.current = tl;

      tl.to(elevatorRef.current, {
        opacity: 1,
        yPercent: 0,
        scale: 1,
        duration: 1.15,
        ease: 'power3.out'
      })
        .to(
          captionRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.7'
        )
        // cabin travel rumble
        .to(
          elevatorRef.current,
          { y: 7, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 5 },
          '-=0.6'
        )
        .to(
          counter,
          { value: 4, duration: 2.5, ease: 'power1.inOut', onUpdate: setFloorText },
          '-=2.5'
        )
        // arrival settle
        .to(elevatorRef.current, { y: 0, duration: 0.5, ease: 'back.out(2.2)' })
        .to(
          indicatorRef.current,
          {
            keyframes: [
              { scale: 1.12, boxShadow: '0 0 26px rgba(232,200,116,0.85)' },
              { scale: 1, boxShadow: '0 0 0 rgba(232,200,116,0)' }
            ],
            duration: 0.8,
            ease: 'power2.out'
          },
          '<'
        )
        .to(
          ringRef.current,
          {
            opacity: 0.9,
            scale: 1,
            duration: 0.5,
            ease: 'power2.out'
          },
          '<'
        )
        .to(ringRef.current, { opacity: 0, scale: 1.22, duration: 0.9, ease: 'power2.out' })
        // doors open
        .to(gapGlowRef.current, { opacity: 1, duration: 0.5 }, '-=0.7')
        .to(
          doorLeftRef.current,
          { xPercent: -104, duration: 1.35, ease: 'power4.inOut' },
          '-=0.2'
        )
        .to(
          doorRightRef.current,
          { xPercent: 104, duration: 1.35, ease: 'power4.inOut' },
          '<'
        )
        .to(gapGlowRef.current, { opacity: 0, duration: 0.6 }, '-=0.5')
        // interior reveal
        .to(interiorRef.current, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }, '-=0.9')
        .to(
          logoRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
          '-=0.7'
        )
        .to(shineRef.current, { opacity: 1, duration: 0.2 }, '-=0.4')
        .fromTo(
          shineRef.current,
          { xPercent: -130 },
          { xPercent: 130, duration: 1.4, ease: 'power2.inOut' },
          '<'
        )
        .to(shineRef.current, { opacity: 0, duration: 0.4 })
        // cinematic push-in and reveal
        .to(
          elevatorRef.current,
          { scale: 1.45, yPercent: -2, duration: 1.4, ease: 'power2.in' },
          '+=0.35'
        )
        .to(introRef.current, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, '-=0.7');
    }, introRef);

    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
      document.body.classList.remove('intro-active');
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (skipRef.current) skipRef.current();
  };

  return (
    <div className="intro" ref={introRef} role="dialog" aria-modal="true" aria-label={t('intro.aria')}>
      <div className="intro-atmosphere" aria-hidden="true">
        <div className="intro-beam" />
        <div className="intro-shaft">
          <div className="shaft-rail shaft-left" />
          <div className="shaft-rail shaft-right" />
          <div className="shaft-cables" />
          <div className="shaft-floors">
            {SHAFT_FLOORS.map((f) => (
              <span key={f} className={f === '4' ? 'is-dest' : ''}>
                {f}
              </span>
            ))}
          </div>
        </div>
        <div className="intro-particles">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animationDelay: `${(i % 6) * 0.9}s`,
                animationDuration: `${6 + (i % 5) * 1.7}s`
              }}
            />
          ))}
        </div>
      </div>

      <button className="intro-skip" type="button" onClick={handleSkip}>
        <span className="intro-skip-dot" />
        {t('intro.skip')}
      </button>

      <div className="intro-stage">
        <div className="intro-elevator" ref={elevatorRef}>
          <div className="elevator-indicator" ref={indicatorRef} aria-hidden="true">
            <span className="ind-arrow">▲</span>
            <span className="ind-digits">
              <span ref={floorRef}>1</span>
            </span>
            <span className="ind-dot" />
          </div>

          <div className="elevator-frame">
            <div className="elevator-cabin">
              <div className="cabin-interior" ref={interiorRef}>
                <div className="interior-light" />
                <div className="interior-wall">
                  <span className="interior-handrail" />
                  <span className="interior-handrail lower" />
                </div>
                <div className="interior-emblem" ref={logoRef}>
                  <img src="/assets/img/logo.png" alt="" width="433" height="577" />
                  <span className="interior-name">ROYAL ELEVATOR</span>
                  <span className="interior-sub">&amp; ESCALATOR LTD</span>
                </div>
                <div className="interior-shine" ref={shineRef} />
              </div>

              <div className="cabin-door left" ref={doorLeftRef}>
                <span className="door-ridge" />
              </div>
              <div className="cabin-door right" ref={doorRightRef}>
                <span className="door-ridge" />
              </div>
              <div className="door-gap-glow" ref={gapGlowRef} aria-hidden="true" />
            </div>

            <div className="frame-trim" aria-hidden="true" />
            <div className="arrival-ring" ref={ringRef} aria-hidden="true" />
          </div>

          <div className="elevator-plate" aria-hidden="true">
            <span className="plate-mark" />
            <span>{t('hero.tagline')}</span>
            <span className="plate-mark" />
          </div>
        </div>
      </div>

      <div className="intro-caption" ref={captionRef}>
        <span className="caption-kicker">MOGADISHU · SOMALIA</span>
        <span className="caption-title">{t('hero.tagline')}</span>
      </div>
    </div>
  );
}
