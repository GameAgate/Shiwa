import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  float auroraRibbon(vec2 uv, float time, float offset, float freq, float spread) {
    float wave = sin(uv.x * freq + time * 0.35 + offset) * 0.16;
    wave += cos(uv.x * (freq * 1.7) - time * 0.22 + offset * 1.5) * 0.08;
    float n = fbm(vec2(uv.x * 2.1 + time * 0.09 + offset, uv.y * 1.4 - time * 0.06));
    float dist = abs(uv.y - (0.56 + wave + (n - 0.5) * 0.38));
    float core = exp(-dist * spread);
    float verticalVeil = smoothstep(-0.25, 0.92, uv.y) * smoothstep(1.15, 0.32, uv.y);
    float curtainRays = 0.65 + 0.35 * sin(uv.x * 26.0 + n * 7.5 + time * 0.5);
    return core * verticalVeil * curtainRays * (0.65 + 0.55 * n);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv;
    p.x = (p.x - 0.5) * aspect + 0.5;

    // Gentle parallax offset from pointer
    vec2 pointer = (u_mouse - 0.5) * 0.06;
    p += pointer;

    float t = u_time;

    // Deep obsidian midnight sky base
    vec3 abyssBlack = vec3(0.014, 0.020, 0.050);
    vec3 midnightBlue = vec3(0.032, 0.068, 0.175);
    vec3 sky = mix(abyssBlack, midnightBlue, smoothstep(0.0, 1.1, uv.y) * 0.68);

    // Subtle atmospheric horizon glow
    float horizonGlow = exp(-abs(uv.y - 0.25) * 3.8);
    sky += vec3(0.025, 0.055, 0.140) * horizonGlow * 0.55;

    // Aurora curtains: Deep Electric Blue, Twilight Indigo, Mystic Violet
    float r1 = auroraRibbon(p, t * 0.85, 0.0, 2.3, 6.2);
    float r2 = auroraRibbon(p + vec2(0.18, -0.06), t * 1.05, 2.4, 3.1, 7.6);
    float r3 = auroraRibbon(p + vec2(-0.14, 0.08), t * 0.72, 4.9, 1.85, 5.2);

    vec3 glacialBlue = vec3(0.11, 0.42, 0.95);
    vec3 royalIndigo = vec3(0.24, 0.27, 0.88);
    vec3 mysticPurple = vec3(0.56, 0.20, 0.92);
    vec3 deepAmethyst = vec3(0.36, 0.12, 0.68);

    vec3 color = sky;
    color += mix(royalIndigo, glacialBlue, clamp(uv.x * 0.85 + 0.15, 0.0, 1.0)) * r1 * 0.92;
    color += mix(mysticPurple, glacialBlue, sin(t * 0.2 + uv.x * 2.5) * 0.5 + 0.5) * r2 * 0.85;
    color += mix(deepAmethyst, mysticPurple, uv.y) * r3 * 0.72;

    // Soft starlight field in high sky
    vec2 starGrid = floor(p * vec2(140.0, 140.0));
    vec2 starLocal = fract(p * vec2(140.0, 140.0)) - 0.5;
    float starRand = hash(starGrid);
    if (starRand > 0.986) {
      float starDist = length(starLocal);
      float twinkle = 0.55 + 0.45 * sin(t * (1.2 + starRand * 3.0) + starRand * 40.0);
      float star = smoothstep(0.18, 0.0, starDist) * twinkle * smoothstep(0.18, 0.85, uv.y);
      color += vec3(0.72, 0.82, 1.0) * star * 0.65;
    }

    // Center & edge vignette scrim to guarantee crisp text legibility
    float vignette = smoothstep(1.35, 0.28, length((uv - 0.5) * vec2(1.25, 1.05)));
    color *= mix(0.45, 1.0, vignette);

    // Subtle film dither to avoid banding in dark blues/blacks
    float dither = (hash(gl_FragCoord.xy + fract(t)) - 0.5) * 0.008;
    color += dither;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });

    if (gl) {
      const compileShader = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

      if (vs && fs) {
        const program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);

          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);

            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW
            );

            const positionLocation = gl.getAttribLocation(program, 'a_position');
            gl.enableVertexAttribArray(positionLocation);
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

            const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
            const timeLocation = gl.getUniformLocation(program, 'u_time');
            const mouseLocation = gl.getUniformLocation(program, 'u_mouse');

            const resize = () => {
              const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
              canvas.width = Math.floor(window.innerWidth * dpr);
              canvas.height = Math.floor(window.innerHeight * dpr);
              gl.viewport(0, 0, canvas.width, canvas.height);
            };

            resize();
            window.addEventListener('resize', resize);

            let animationFrameId = 0;
            const start = performance.now();

            const render = (now: number) => {
              pointer.x += (pointer.targetX - pointer.x) * 0.04;
              pointer.y += (pointer.targetY - pointer.y) * 0.04;

              const elapsed = prefersReducedMotion ? 12.0 : (now - start) * 0.001;
              gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
              gl.uniform1f(timeLocation, elapsed);
              gl.uniform2f(mouseLocation, pointer.x, pointer.y);
              gl.drawArrays(gl.TRIANGLES, 0, 6);

              if (!prefersReducedMotion) {
                animationFrameId = requestAnimationFrame(render);
              }
            };

            animationFrameId = requestAnimationFrame(render);

            return () => {
              cancelAnimationFrame(animationFrameId);
              window.removeEventListener('resize', resize);
              window.removeEventListener('pointermove', handlePointerMove);
              gl.deleteProgram(program);
              gl.deleteShader(vs);
              gl.deleteShader(fs);
              gl.deleteBuffer(buffer);
            };
          }
        }
      }
    }

    // Graceful 2D Canvas fallback if WebGL is unavailable
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
      };
    }

    const resize2D = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize2D();
    window.addEventListener('resize', resize2D);

    let frame2D = 0;
    const draw2D = (now: number) => {
      const t = prefersReducedMotion ? 0 : now * 0.0004;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = '#04060E';
      ctx.fillRect(0, 0, w, h);

      const ribbons = [
        { cx: 0.3 + Math.sin(t) * 0.12, cy: 0.42, r: w * 0.55, color: 'rgba(37, 99, 235, 0.28)' },
        { cx: 0.65 + Math.cos(t * 0.8) * 0.14, cy: 0.36, r: w * 0.5, color: 'rgba(124, 58, 237, 0.24)' },
        { cx: 0.5 + Math.sin(t * 1.2) * 0.1, cy: 0.58, r: w * 0.6, color: 'rgba(67, 56, 202, 0.22)' },
      ];

      ctx.globalCompositeOperation = 'screen';
      for (const ribbon of ribbons) {
        const grad = ctx.createRadialGradient(
          ribbon.cx * w,
          ribbon.cy * h,
          0,
          ribbon.cx * w,
          ribbon.cy * h,
          ribbon.r
        );
        grad.addColorStop(0, ribbon.color);
        grad.addColorStop(1, 'rgba(4, 6, 14, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalCompositeOperation = 'source-over';

      if (!prefersReducedMotion) {
        frame2D = requestAnimationFrame(draw2D);
      }
    };

    frame2D = requestAnimationFrame(draw2D);

    return () => {
      cancelAnimationFrame(frame2D);
      window.removeEventListener('resize', resize2D);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04060E]" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full block" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(4, 6, 14, 0.12) 0%, rgba(4, 6, 14, 0.55) 75%, rgba(4, 6, 14, 0.86) 100%)',
        }}
      />
    </div>
  );
}
