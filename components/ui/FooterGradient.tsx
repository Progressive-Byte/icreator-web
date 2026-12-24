"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const VERTEX_SHADER = `#version 300 es
layout(location = 0) in vec4 a_position;

void main() {
  gl_Position = a_position;
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
  vec3 color1 = c1.rgb * c1.a;
  vec3 color2 = c2.rgb * c2.a;
  vec3 color3 = c3.rgb * c3.a;

  float r1 = smoothstep(0.0 + 0.35 * edgesWidth, 0.7 - 0.35 * edgesWidth + 0.5 * edge_blur, mixer);
  float r2 = smoothstep(0.3 + 0.35 * edgesWidth, 1.0 - 0.35 * edgesWidth + edge_blur, mixer);

  vec3 blended_color_2 = mix(color1, color2, r1);
  float blended_opacity_2 = mix(c1.a, c2.a, r1);

  vec3 c = mix(blended_color_2, color3, r2);
  float o = mix(blended_opacity_2, c3.a, r2);
  return vec4(c, o);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  float t = 0.5 * u_time;

  float noise_scale = 0.0005 + 0.006 * u_scale;

  uv -= 0.5;
  uv *= (noise_scale * u_resolution);
  uv = rotate(uv, u_rotation * 0.5 * PI);
  uv /= u_pixelRatio;
  uv += 0.5;

  float n1 = noise(uv * 1.0 + t);
  float n2 = noise(uv * 2.0 - t);
  float angle = n1 * TWO_PI;
  uv.x += 4.0 * u_distortion * n2 * cos(angle);
  uv.y += 4.0 * u_distortion * n2 * sin(angle);

  float iterations_number = ceil(clamp(u_swirlIterations, 1.0, 30.0));
  for (float i = 1.0; i <= iterations_number; i++) {
    uv.x += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.5 * uv.y);
    uv.y += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.0 * uv.x);
  }

  float proportion = clamp(u_proportion, 0.0, 1.0);

  float shape = 0.0;
  float mixer = 0.0;

  if (u_shape < 0.5) {
    vec2 checks_shape_uv = uv * (0.5 + 3.5 * u_shapeScale);
    shape = 0.5 + 0.5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
    mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);
  } else if (u_shape < 1.5) {
    vec2 stripes_shape_uv = uv * (0.25 + 3.0 * u_shapeScale);
    float f = fract(stripes_shape_uv.y);
    shape = smoothstep(0.0, 0.55, f) * smoothstep(1.0, 0.45, f);
    mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);
  } else {
    float sh = 1.0 - uv.y;
    sh -= 0.5;
    sh /= (noise_scale * u_resolution.y);
    sh += 0.5;
    float shape_scaling = 0.2 * (1.0 - u_shapeScale);
    shape = smoothstep(0.45 - shape_scaling, 0.55 + shape_scaling, sh + 0.3 * (proportion - 0.5));
    mixer = shape;
  }

  vec4 color_mix = blend_colors(
    u_color1,
    u_color2,
    u_color3,
    mixer,
    1.0 - clamp(u_softness, 0.0, 1.0),
    0.01 + 0.01 * u_scale
  );

  fragColor = vec4(color_mix.rgb, color_mix.a);
}
`;

const COLORS = {
  color1: [2 / 255, 12 / 255, 19 / 255, 1],
  color2: [0, 83 / 255, 179 / 255, 1],
  color3: [1, 1, 1, 1],
};

type RGBA = [number, number, number, number];

type FooterGradientProps = {
  className?: string;
  /** Three stops of the wave, darkest first. Defaults to the footer navy → blue → white. */
  colors?: [RGBA, RGBA, RGBA];
  /** Wave angle in degrees (footer: -114). */
  rotation?: number;
  /** Where the bands sit, 0–1 (footer: 0.42). */
  proportion?: number;
  /**
   * Furthest the wave may drift, as a share of the canvas height. Without it the drift is a
   * fixed pixel distance, which a short canvas cannot contain.
   */
  maxDrift?: number;
};

const DEFAULT_COLORS = [COLORS.color1, COLORS.color2, COLORS.color3] as [RGBA, RGBA, RGBA];

export function FooterGradient({
  className,
  colors = DEFAULT_COLORS,
  rotation: rotationDeg = -114,
  proportion: proportionValue = 0.42,
  maxDrift,
}: FooterGradientProps) {
  const colorKey = colors.flat().join(",");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });

    if (!gl) {
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);

      if (!shader) {
        return null;
      }

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("FooterGradient shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertexShader || !fragmentShader) {
      return;
    }

    const program = gl.createProgram();

    if (!program) {
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("FooterGradient program link error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const resolution = uniform("u_resolution");
    const pixelRatio = uniform("u_pixelRatio");
    const time = uniform("u_time");
    const scale = uniform("u_scale");
    const rotation = uniform("u_rotation");
    const color1 = uniform("u_color1");
    const color2 = uniform("u_color2");
    const color3 = uniform("u_color3");
    const proportion = uniform("u_proportion");
    const softness = uniform("u_softness");
    const shape = uniform("u_shape");
    const shapeScale = uniform("u_shapeScale");
    const distortion = uniform("u_distortion");
    const swirl = uniform("u_swirl");
    const swirlIterations = uniform("u_swirlIterations");

    const stops = colorKey.split(",").map(Number);
    if (color1) gl.uniform4fv(color1, new Float32Array(stops.slice(0, 4)));
    if (color2) gl.uniform4fv(color2, new Float32Array(stops.slice(4, 8)));
    if (color3) gl.uniform4fv(color3, new Float32Array(stops.slice(8, 12)));
    if (scale) gl.uniform1f(scale, 0);
    if (rotation) gl.uniform1f(rotation, (rotationDeg * Math.PI) / 180);
    if (proportion) gl.uniform1f(proportion, proportionValue);
    if (softness) gl.uniform1f(softness, 0.56);
    if (shape) gl.uniform1f(shape, 2);
    if (shapeScale) gl.uniform1f(shapeScale, 0);
    if (distortion) gl.uniform1f(distortion, 0.04);
    if (swirl) gl.uniform1f(swirl, 0);
    if (swirlIterations) gl.uniform1f(swirlIterations, 0);

    let frame = 0;
    let visible = false;
    let startedAt = performance.now();
    let elapsed = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      if (resolution) gl.uniform2f(resolution, width, height);
      if (pixelRatio) gl.uniform1f(pixelRatio, ratio);
      // The shader moves the wave by up to 4 × distortion, in units of 1 / 0.0005 CSS pixels.
      if (distortion && maxDrift !== undefined) {
        gl.uniform1f(distortion, (maxDrift * canvas.clientHeight * 0.0005) / 4);
      }
      draw(elapsed);
    };

    const draw = (seconds: number) => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      if (time) gl.uniform1f(time, seconds * 0.34);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      if (!visible || document.hidden) {
        frame = 0;
        return;
      }

      elapsed = (now - startedAt) / 1000;
      draw(elapsed);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame) {
        return;
      }

      startedAt = performance.now() - elapsed * 1000;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    if (reduceMotion) {
      draw(1.2);
      return () => {
        resizeObserver.disconnect();
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
      };
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible && !document.hidden) {
          start();
        } else {
          stop();
        }
      },
      { rootMargin: "200px 0px" },
    );

    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (visible) {
        start();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [reduceMotion, colorKey, rotationDeg, proportionValue, maxDrift]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
