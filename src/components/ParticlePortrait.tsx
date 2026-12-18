import { useEffect, useRef, useState } from 'react';

type Particle = {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  color: string;
  radius: number;
  delay: number;
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

export default function ParticlePortrait() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !section || !context) return;

    const image = new Image();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let frame = 0;
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetRect = { x: 0, y: 0, width: 0, height: 0 };
    let lastPercent = -1;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buildParticles = () => {
      if (!image.complete || !image.naturalWidth) return;
      const sample = document.createElement('canvas');
      const sampleContext = sample.getContext('2d', { willReadFrequently: true });
      if (!sampleContext) return;

      const sampleWidth = 150;
      const sampleHeight = Math.round(sampleWidth * (image.naturalHeight / image.naturalWidth));
      sample.width = sampleWidth;
      sample.height = sampleHeight;
      sampleContext.drawImage(image, 0, 0, sampleWidth, sampleHeight);
      const pixels = sampleContext.getImageData(0, 0, sampleWidth, sampleHeight).data;

      const imageRatio = image.naturalWidth / image.naturalHeight;
      const drawWidth = Math.min(width * (width < 720 ? 0.78 : 0.43), height * 0.76 * imageRatio);
      const drawHeight = drawWidth / imageRatio;
      const centerX = width < 720 ? width * 0.5 : width * 0.72;
      targetRect = {
        x: centerX - drawWidth / 2,
        y: (height - drawHeight) / 2 + height * 0.015,
        width: drawWidth,
        height: drawHeight,
      };

      const next: Particle[] = [];
      const step = 3;
      for (let y = 0; y < sampleHeight; y += step) {
        for (let x = 0; x < sampleWidth; x += step) {
          const index = (y * sampleWidth + x) * 4;
          const alpha = pixels[index + 3];
          if (alpha < 50) continue;
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          next.push({
            startX: Math.random() * width,
            startY: Math.random() * height,
            targetX: targetRect.x + (x / sampleWidth) * targetRect.width,
            targetY: targetRect.y + (y / sampleHeight) * targetRect.height,
            color: `rgb(${red}, ${green}, ${blue})`,
            radius: 1.05 + Math.random() * 1.25,
            delay: Math.random(),
          });
        }
      }
      particles = next;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      draw();
    };

    const draw = () => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const progress = reduceMotion ? 1 : scrollProgress;
      const mouseShiftX = pointerX * 9 * (1 - progress);
      const mouseShiftY = pointerY * 9 * (1 - progress);

      for (const particle of particles) {
        const local = clamp((progress - particle.delay * 0.12) / (1 - particle.delay * 0.12));
        const eased = smoothstep(local);
        const x = particle.startX + (particle.targetX - particle.startX) * eased + mouseShiftX;
        const y = particle.startY + (particle.targetY - particle.startY) * eased + mouseShiftY;
        const alpha = 0.12 + eased * 0.88;
        const radius = particle.radius * (0.75 + eased * 0.3);
        context.globalAlpha = alpha;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }

      // The final few scroll percent blend in the original pixels for a truly crisp portrait.
      const photoAlpha = smoothstep(clamp((progress - 0.87) / 0.13));
      if (photoAlpha > 0 && image.complete && image.naturalWidth) {
        context.globalAlpha = photoAlpha;
        context.drawImage(
          image,
          targetRect.x + mouseShiftX,
          targetRect.y + mouseShiftY,
          targetRect.width,
          targetRect.height,
        );
      }
      context.globalAlpha = 1;
    };

    const updateProgress = () => {
      const range = Math.max(1, section.offsetHeight - window.innerHeight);
      const bounds = section.getBoundingClientRect();
      scrollProgress = clamp(-bounds.top / range);
      const rounded = Math.round(scrollProgress * 100);
      if (rounded !== lastPercent) {
        lastPercent = rounded;
        setPercent(rounded);
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    image.onload = () => {
      resize();
      updateProgress();
    };
    image.src = '/images/bipin-beach.webp';
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    updateProgress();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
      image.onload = null;
    };
  }, []);

  return (
    <section className="portrait-section" id="portrait" ref={sectionRef} aria-label="Scroll-driven portrait reveal">
      <div className="portrait-sticky">
        <div className="portrait-grid" aria-hidden="true" />
        <div className="portrait-copy">
          <p className="eyebrow"><span className="eyebrow-index">00 / 01</span> THE PERSON BEHIND THE CODE</p>
          <h2>Not just<br />lines of <span>code.</span><br />A point of view.</h2>
          <p className="portrait-description">Every project starts with curiosity. Scroll to bring the picture together.</p>
          <div className="portrait-progress" aria-live="polite">
            <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
            <div className="progress-meta"><span>PIECES COMING TOGETHER</span><strong>{String(percent).padStart(2, '0')}%</strong></div>
          </div>
        </div>
        <div className="portrait-canvas-wrap">
          <canvas ref={canvasRef} className="portrait-canvas" aria-label="A portrait of Bipin assembling from particles as you scroll" />
          <img className="portrait-accessible-image" src="/images/bipin-beach.webp" alt="Bipin Kumar Nepak standing on a beach in a white shirt and dark trousers." />
          <div className="portrait-caption"><span>BERHAMPUR, ODISHA</span><span>INDIA · 2026</span></div>
        </div>
        <div className="portrait-bottom-note"><span>SCROLL TO REVEAL</span><span className="scroll-line" /></div>
      </div>
    </section>
  );
}
