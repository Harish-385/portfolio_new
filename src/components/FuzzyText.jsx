import React, { useEffect, useRef } from 'react';

const INTRO_PEAK = 2;
const BURST_ATTACK = 70;
const BURST_DECAY = 240;

const followsText = value => !value || /^(currentcolor|inherit)$/i.test(value);

let colorProbe = null;

const toRgb = value => {
  if (!colorProbe) {
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    colorProbe = probe.getContext('2d', { willReadFrequently: true });
  }
  if (!colorProbe) return [255, 255, 255];
  colorProbe.clearRect(0, 0, 1, 1);
  colorProbe.fillStyle = '#000';
  colorProbe.fillStyle = value;
  colorProbe.fillRect(0, 0, 1, 1);
  const [r, g, b] = colorProbe.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
};

const channelColor = (rgb, channel, additive) =>
  `rgb(${rgb.map((value, index) => (index === channel ? value : additive ? 0 : 255)).join(',')})`;

const FuzzyText = ({
  children,
  isHovered = undefined,
  fontSize = 'clamp(2rem, 8vw, 8rem)',
  fontWeight = 900,
  fontFamily = 'inherit',
  color = 'currentColor',
  enableHover = true,
  baseIntensity = 0,
  hoverIntensity = 0.5,
  fuzzRange = 30,
  fps = 60,
  direction = 'horizontal',
  transitionDuration = 120,
  clickEffect = false,
  glitchMode = false,
  glitchInterval = 2000,
  glitchDuration = 200,
  gradient = null,
  letterSpacing = 0,
  sliceSize = 1,
  trigger = 'hover',
  intro = false,
  introDuration = 1400,
  colorSplit = 0,
  className = ''
}) => {
  const canvasRef = useRef(null);
  const glitchRef = useRef(false);
  const introRef = useRef({ start: 0, done: !intro });
  const wakeRef = useRef(null);
  const tuningRef = useRef({
    isHovered, enableHover, baseIntensity, hoverIntensity, fps, transitionDuration,
    clickEffect, sliceSize, trigger, intro, introDuration, colorSplit
  });
  const text = React.Children.toArray(children).join('');
  const gradientKey = Array.isArray(gradient) && gradient.length >= 2 ? gradient.join('|') : '';
  const splitOn = colorSplit > 0;

  useEffect(() => {
    tuningRef.current = {
      isHovered, enableHover, baseIntensity, hoverIntensity, fps, transitionDuration,
      clickEffect, sliceSize, trigger, intro, introDuration, colorSplit
    };
    if (wakeRef.current) {
      wakeRef.current();
    }
  }, [isHovered, enableHover, baseIntensity, hoverIntensity, fps, transitionDuration,
    clickEffect, sliceSize, trigger, intro, introDuration, colorSplit]);

  useEffect(() => {
    if (!glitchMode || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let startTimer, endTimer;
    const schedule = () => {
      startTimer = setTimeout(() => {
        glitchRef.current = true;
        if (wakeRef.current) wakeRef.current();
        endTimer = setTimeout(() => {
          glitchRef.current = false;
          if (wakeRef.current) wakeRef.current();
          schedule();
        }, glitchDuration);
      }, glitchInterval);
    };
    schedule();
    return () => { clearTimeout(startTimer); clearTimeout(endTimer); glitchRef.current = false; };
  }, [glitchMode, glitchInterval, glitchDuration]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const source = document.createElement('canvas');
    const sourceCtx = source.getContext('2d');
    const scratch = document.createElement('canvas');
    const scratchCtx = scratch.getContext('2d');
    const channels = splitOn
      ? [0, 1, 2].map(() => { const l = document.createElement('canvas'); return { canvas: l, ctx: l.getContext('2d') }; })
      : [];
    if (!canvas || !ctx || !sourceCtx || !scratchCtx || channels.some(c => !c.ctx)) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const usesInk = followsText(color) && !gradientKey;
    const splitPad = splitOn ? Math.ceil(fuzzRange * 0.5) + 4 : 0;
    const padX = fuzzRange + 20 + (direction === 'vertical' ? 0 : splitPad);
    const padY = direction === 'horizontal' ? 0 : fuzzRange + 10 + (direction === 'vertical' ? splitPad : 0);
    const inset = 5;
    let cancelled = false, built = false, visible = true;
    let frame = 0, resizeFrame = 0, lastFrame = 0, lastInkCheck = 0, clickTimer;
    let hovering = false, clicking = false, burstAt = 0;
    let eased = reduceMotion ? 0 : tuningRef.current.baseIntensity;
    let intensity = eased, coarse = 1, drawn = -1, ink = '', blend = 'lighter';
    let dpr = 1, fontPx = 16;
    let rows = new Int32Array(1), cols = new Int32Array(1);
    let box = { left: 0, ascent: 0, width: 0, height: 0, cssWidth: 0, cssHeight: 0 };

    const family = () => (fontFamily === 'inherit' ? getComputedStyle(canvas).fontFamily || 'sans-serif' : fontFamily);
    const font = () => `${fontWeight} ${fontPx}px ${family()}`;
    const resolveInk = () => (usesInk ? getComputedStyle(canvas).color || '#000' : color);
    const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
    const introPending = () => !introRef.current.done && tuningRef.current.intro && !reduceMotion;

    const measureFontSize = () => {
      if (typeof fontSize === 'number') return fontSize;
      const probe = document.createElement('span');
      probe.style.fontSize = fontSize;
      (canvas.parentElement || document.body).appendChild(probe);
      const size = parseFloat(getComputedStyle(probe).fontSize);
      probe.remove();
      return Number.isFinite(size) && size > 0 ? size : 16;
    };

    const paintText = (target, targetCtx, tone) => {
      target.width = source.width;
      target.height = source.height;
      targetCtx.setTransform(1, 0, 0, 1, 0, 0);
      targetCtx.clearRect(0, 0, target.width, target.height);
      targetCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      targetCtx.font = font();
      targetCtx.textBaseline = 'alphabetic';
      if (gradientKey) {
        const stops = gradientKey.split('|');
        const fill = targetCtx.createLinearGradient(0, 0, box.width + inset * 2, 0);
        stops.forEach((stop, i) => fill.addColorStop(i / (stops.length - 1), tone(stop)));
        targetCtx.fillStyle = fill;
      } else {
        targetCtx.fillStyle = tone(ink);
      }
      if (letterSpacing !== 0) {
        let x = inset;
        for (const char of text) {
          targetCtx.fillText(char, x, box.ascent);
          x += targetCtx.measureText(char).width + letterSpacing;
        }
      } else {
        targetCtx.fillText(text, inset + box.left, box.ascent);
      }
    };

    const paintSource = () => {
      paintText(source, sourceCtx, v => v);
      if (!splitOn) return;
      const tones = (gradientKey ? gradientKey.split('|') : [ink]).map(toRgb);
      const light = tones.reduce((s, [r, g, b]) => s + (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, 0) / tones.length >= 0.5;
      blend = light ? 'lighter' : 'multiply';
      channels.forEach((ch, i) => paintText(ch.canvas, ch.ctx, v => channelColor(toRgb(v), i, light)));
    };

    const fuzz = (image, shift, jitter, step, amp) => {
      const sw = image.width, sh = image.height;
      const ox = Math.round(padX * dpr), oy = Math.round(padY * dpr);
      const sx = direction === 'vertical' ? 0 : shift;
      const sy = direction === 'vertical' ? shift : 0;
      const wobble = () => (jitter ? Math.round((Math.random() - 0.5) * jitter) : 0);
      if (amp < 0.5) { ctx.drawImage(image, ox + sx, oy + sy); return; }
      if (direction === 'vertical') {
        for (let x = 0, i = 0; x < sw; x += step, i++) {
          const w = Math.min(step, sw - x);
          ctx.drawImage(image, x, 0, w, sh, ox + x, oy + cols[i] + wobble() + sy, w, sh);
        }
        return;
      }
      const both = direction === 'both';
      const target = both ? scratchCtx : ctx;
      if (both) scratchCtx.clearRect(0, 0, scratch.width, scratch.height);
      for (let y = 0, i = 0; y < sh; y += step, i++) {
        const h = Math.min(step, sh - y);
        target.drawImage(image, 0, y, sw, h, ox + rows[i] + wobble() + sx, both ? y : oy + y, sw, h);
      }
      if (!both) return;
      const reach = Math.ceil(amp / 2 + Math.abs(sx) + jitter / 2) + 1;
      const from = Math.max(0, Math.floor((ox - reach) / step) * step);
      const to = Math.min(scratch.width, ox + sw + reach);
      for (let x = from; x < to; x += step) {
        const w = Math.min(step, to - x);
        ctx.drawImage(scratch, x, 0, w, sh, x, oy + cols[x / step], w, sh);
      }
    };

    const draw = () => {
      const tuning = tuningRef.current;
      const step = Math.max(1, Math.round(Math.max(1, tuning.sliceSize) * coarse * dpr));
      const amp = intensity * fuzzRange * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawn = intensity;
      if (amp >= 0.5) {
        if (direction === 'vertical') {
          for (let i = 0; i * step < source.width; i++) cols[i] = Math.round((Math.random() - 0.5) * amp);
        } else {
          for (let i = 0; i * step < source.height; i++) rows[i] = Math.round((Math.random() - 0.5) * amp);
          if (direction === 'both') for (let i = 0; i * step < canvas.width; i++) cols[i] = Math.round((Math.random() - 0.5) * amp * 0.5);
        }
      }
      const split = splitOn ? Math.round(tuning.colorSplit * (2 + intensity * fuzzRange * 0.18) * dpr) : 0;
      if (split < 1) { fuzz(source, 0, 0, step, amp); return; }
      const jitter = tuning.colorSplit * amp * 0.2;
      ctx.globalCompositeOperation = blend;
      fuzz(channels[0].canvas, -split, jitter, step, amp);
      fuzz(channels[1].canvas, 0, 0, step, amp);
      fuzz(channels[2].canvas, split, jitter, step, amp);
      ctx.globalCompositeOperation = 'source-over';
    };

    const build = () => {
      dpr = pixelRatio();
      fontPx = measureFontSize();
      sourceCtx.setTransform(1, 0, 0, 1, 0, 0);
      sourceCtx.font = font();
      const metrics = sourceCtx.measureText(text);
      const left = metrics.actualBoundingBoxLeft ?? 0;
      let width = left + (metrics.actualBoundingBoxRight ?? metrics.width);
      if (letterSpacing !== 0) {
        width = -letterSpacing;
        for (const char of text) width += sourceCtx.measureText(char).width + letterSpacing;
      }
      const ascent = metrics.actualBoundingBoxAscent ?? fontPx;
      const descent = metrics.actualBoundingBoxDescent ?? fontPx * 0.2;
      const textWidth = Math.max(1, Math.ceil(width));
      const textHeight = Math.max(1, Math.ceil(ascent + descent));
      box = {
        left, ascent, width: textWidth, height: textHeight,
        cssWidth: textWidth + inset * 2 + padX * 2,
        cssHeight: textHeight + padY * 2
      };
      source.width = Math.ceil((textWidth + inset * 2) * dpr);
      source.height = Math.ceil(textHeight * dpr);
      canvas.width = Math.ceil(box.cssWidth * dpr);
      canvas.height = Math.ceil(box.cssHeight * dpr);
      scratch.width = canvas.width;
      scratch.height = source.height;
      rows = new Int32Array(source.height + 1);
      cols = new Int32Array(canvas.width + 1);
      canvas.style.width = `${box.cssWidth}px`;
      canvas.style.height = `${box.cssHeight}px`;
      if (introPending() && !introRef.current.start) canvas.style.opacity = '0';
      ink = resolveInk();
      paintSource();
      built = true;
      draw();
    };

    const tick = now => {
      frame = 0;
      if (cancelled || !visible) return;
      frame = requestAnimationFrame(tick);
      const tuning = tuningRef.current;
      const interval = 1000 / Math.max(1, tuning.fps);
      if (now - lastFrame < interval - 1) return;
      lastFrame = Math.max(lastFrame + interval, now - interval);
      if (usesInk && now - lastInkCheck > 250) {
        lastInkCheck = now;
        const next = resolveInk();
        if (next !== ink) { ink = next; paintSource(); drawn = -1; }
      }
      const isCurrentlyHovered = tuning.isHovered !== undefined ? tuning.isHovered : hovering;
      const base = reduceMotion ? 0 : tuning.baseIntensity;
      const active = tuning.trigger === 'always'
        ? reduceMotion ? base : tuning.hoverIntensity
        : tuning.trigger !== 'click' && isCurrentlyHovered && tuning.enableHover ? tuning.hoverIntensity : base;
      const goal = clicking || glitchRef.current ? 1 : active;
      if (tuning.transitionDuration > 0) {
        eased += (goal - eased) * (1 - Math.pow(0.05, 1 / tuning.transitionDuration));
        if (Math.abs(goal - eased) < 0.002) eased = goal;
      } else { eased = goal; }
      let level = eased, energy = 0;
      if (burstAt) {
        const age = now - burstAt;
        const envelope = age < BURST_ATTACK
          ? 1 - Math.pow(1 - age / BURST_ATTACK, 2)
          : Math.exp(-(age - BURST_ATTACK) / BURST_DECAY);
        if (age >= BURST_ATTACK && envelope < 0.004) { burstAt = 0; }
        else {
          const peak = Math.min(2, 0.6 + tuning.hoverIntensity * 1.4);
          level += (Math.max(peak, level) - level) * envelope;
          energy = envelope;
        }
      }
      const introState = introRef.current;
      if (!introState.done) {
        if (!tuning.intro || reduceMotion) { introState.done = true; canvas.style.opacity = ''; }
        else {
          if (!introState.start) introState.start = now;
          const progress = Math.min(1, (now - introState.start) / Math.max(1, tuning.introDuration));
          const envelope = Math.pow(1 - progress, 2.5);
          level += (INTRO_PEAK - level) * envelope;
          energy = Math.max(energy, envelope);
          canvas.style.opacity = progress < 0.3 ? (1 - Math.pow(1 - progress / 0.3, 2)).toFixed(3) : '';
          if (progress >= 1) introState.done = true;
        }
      }
      intensity = level;
      coarse = 1 + 3 * energy * energy;
      if (intensity === 0 && drawn === 0 && !isCurrentlyHovered && !burstAt) {
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      draw();
    };

    const wake = () => {
      if (visible && !frame && !cancelled && built) {
        frame = requestAnimationFrame(tick);
      }
    };
    wakeRef.current = wake;

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && built && !frame && !cancelled) frame = requestAnimationFrame(tick);
      })
      : null;
    observer?.observe(canvas);

    const isOverText = event => {
      const rect = canvas.getBoundingClientRect();
      if (!built || !rect.width || !rect.height) return false;
      const x = ((event.clientX - rect.left) * box.cssWidth) / rect.width;
      const y = ((event.clientY - rect.top) * box.cssHeight) / rect.height;
      const left = padX + inset;
      return x >= left && x <= left + box.width && y >= padY && y <= padY + box.height;
    };

    const handlePointerMove = e => {
      const was = hovering;
      hovering = isOverText(e);
      if (hovering !== was) wake();
    };
    const handlePointerUp = e => {
      if (e.pointerType !== 'mouse') hovering = false;
      wake();
    };
    const handlePointerLeave = () => {
      if (hovering) {
        hovering = false;
        wake();
      }
    };
    const handleClick = () => {
      const tuning = tuningRef.current;
      if (tuning.trigger === 'click') { burstAt = performance.now(); wake(); return; }
      if (!tuning.clickEffect) return;
      clicking = true;
      clearTimeout(clickTimer);
      wake();
      clickTimer = setTimeout(() => { clicking = false; wake(); }, 150);
    };
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (built && (measureFontSize() !== fontPx || pixelRatio() !== dpr)) build();
      });
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerdown', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointercancel', handlePointerLeave);
    canvas.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    const start = async () => {
      fontPx = measureFontSize();
      try { await document.fonts?.load(font()); } catch { await document.fonts?.ready; }
      if (cancelled) return;
      build();
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };
    start();

    return () => {
      cancelled = true;
      wakeRef.current = null;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      clearTimeout(clickTimer);
      observer?.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointercancel', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [text, fontSize, fontWeight, fontFamily, color, gradientKey, letterSpacing, fuzzRange, direction, splitOn]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        pointerEvents: isHovered !== undefined ? 'none' : 'auto',
        cursor: trigger === 'click' ? 'pointer' : undefined
      }}
      role="img"
      aria-label={text}
    />
  );
};

export default FuzzyText;
