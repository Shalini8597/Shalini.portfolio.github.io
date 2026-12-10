import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {detectSoftwareWebGL, scheduleAfterDraw} from '../three/webglUtils';

const GALAXY_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uParallax;

  attribute float aScale;
  attribute float aRandomness;
  attribute float aOrbitSpeed;
  attribute float aPhase;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;

    // Gentle differential galactic rotation around Y axis
    float angle = uTime * aOrbitSpeed;
    float c = cos(angle);
    float s = sin(angle);

    vec3 pos = position;
    float rx = pos.x * c - pos.z * s;
    float rz = pos.x * s + pos.z * c;
    pos.x = rx;
    pos.z = rz;

    // Subtle vertical wave breathe
    pos.y += sin(uTime * 0.45 + aPhase) * 0.045 * aRandomness;

    // Subtle pointer parallax weighted by depth
    pos.x += uParallax.x * 0.35;
    pos.y += uParallax.y * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.84 + 0.16 * sin(uTime * 1.6 + aPhase);
    vAlpha = twinkle;

    float dist = max(1.5, -mvPosition.z);
    gl_PointSize = clamp(aScale * uPixelRatio * (56.0 / dist), 1.2, 34.0);
  }
`;

const GALAXY_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft glowing corona + pinpoint star core
    float core = exp(-dist * 11.0);
    float halo = pow(max(0.0, 1.0 - dist * 2.0), 2.4) * 0.62;
    float strength = clamp(core + halo, 0.0, 1.0);

    vec3 finalColor = mix(vColor, vec3(1.0), core * 0.45);
    gl_FragColor = vec4(finalColor, strength * vAlpha);
  }
`;

const STARFIELD_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uParallax;
  uniform float uScrollOffset;

  attribute float aScale;
  attribute float aParallaxDepth;
  attribute float aPhase;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;

    vec3 pos = position;
    // Deep cosmic starfield parallax based on pointer & scroll depth layers
    pos.x += uParallax.x * aParallaxDepth * 2.4;
    pos.y += uParallax.y * aParallaxDepth * 1.6 + uScrollOffset * aParallaxDepth * 0.9;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.72 + 0.28 * sin(uTime * 1.9 + aPhase);
    vAlpha = twinkle;

    float dist = max(2.0, -mvPosition.z);
    gl_PointSize = clamp(aScale * uPixelRatio * (48.0 / dist), 1.0, 16.0);
  }
`;

const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float glow = pow(max(0.0, 1.0 - dist * 2.0), 2.8);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

export function CosmicGalaxyBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 140);
    camera.position.set(-1.6, 5.4, 13.5);
    camera.lookAt(1.8, -0.4, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // -----------------------------------------------------------------------
    // 1. Milky Way Spiral Galaxy (Spiral Star Arms + Warm Core + Nebula Haze)
    // -----------------------------------------------------------------------
    const galaxyGroup = new THREE.Group();
    galaxyGroup.position.set(2.8, 0.45, -2.5);
    galaxyGroup.rotation.set(0.42, 0.2, -0.26);
    scene.add(galaxyGroup);

    const galaxyCount = 18000;
    const armCount = 4;
    const maxRadius = 11.5;

    const gPositions = new Float32Array(galaxyCount * 3);
    const gColors = new Float32Array(galaxyCount * 3);
    const gScales = new Float32Array(galaxyCount);
    const gRandomness = new Float32Array(galaxyCount);
    const gOrbitSpeed = new Float32Array(galaxyCount);
    const gPhase = new Float32Array(galaxyCount);

    const colorCore = new THREE.Color('#FFF3D6');
    const colorInnerWarm = new THREE.Color('#FBBF24');
    const colorMidLavender = new THREE.Color('#818CF8');
    const colorOuterCyan = new THREE.Color('#38BDF8');
    const colorOuterDeep = new THREE.Color('#1D4ED8');
    const tempColor = new THREE.Color();

    for (let i = 0; i < galaxyCount; i++) {
      const i3 = i * 3;
      const isCoreBulge = i < galaxyCount * 0.16;
      const isNebulaDust = !isCoreBulge && i < galaxyCount * 0.28;

      const u = Math.random();
      const radius = isCoreBulge
        ? Math.pow(u, 1.8) * 2.2
        : Math.pow(u, 1.15) * maxRadius;

      const armIndex = i % armCount;
      const armAngle = (armIndex / armCount) * Math.PI * 2;
      const spinAngle = radius * 1.18;

      const radialSpread = (0.18 + (radius / maxRadius) * 0.95) * (isNebulaDust ? 1.5 : 1.0);
      const randX =
        Math.pow(Math.random(), 2.6) * (Math.random() < 0.5 ? 1 : -1) * radialSpread * 1.35;
      const randY =
        Math.pow(Math.random(), 2.4) *
        (Math.random() < 0.5 ? 1 : -1) *
        (isCoreBulge ? 0.85 : 0.28 + (radius / maxRadius) * 0.35);
      const randZ =
        Math.pow(Math.random(), 2.6) * (Math.random() < 0.5 ? 1 : -1) * radialSpread * 1.35;

      const angle = armAngle + spinAngle;
      gPositions[i3] = Math.cos(angle) * radius + randX;
      gPositions[i3 + 1] = randY;
      gPositions[i3 + 2] = Math.sin(angle) * radius + randZ;

      const normR = Math.min(1, radius / maxRadius);
      if (normR < 0.16) {
        tempColor.copy(colorCore).lerp(colorInnerWarm, normR / 0.16);
      } else if (normR < 0.45) {
        tempColor.copy(colorInnerWarm).lerp(colorMidLavender, (normR - 0.16) / 0.29);
      } else if (normR < 0.8) {
        tempColor.copy(colorMidLavender).lerp(colorOuterCyan, (normR - 0.45) / 0.35);
      } else {
        tempColor.copy(colorOuterCyan).lerp(colorOuterDeep, (normR - 0.8) / 0.2);
      }

      // Bright blue-white star knots along spiral ridge
      if (!isNebulaDust && normR > 0.22 && Math.random() < 0.12) {
        tempColor.lerp(colorCore, 0.55);
      }

      const intensity = isNebulaDust ? 0.52 : 0.92;
      gColors[i3] = tempColor.r * intensity;
      gColors[i3 + 1] = tempColor.g * intensity;
      gColors[i3 + 2] = tempColor.b * intensity;

      gScales[i] = isNebulaDust
        ? 4.6 + Math.random() * 4.5
        : isCoreBulge
          ? 1.4 + Math.random() * 2.0
          : 0.9 + Math.pow(Math.random(), 3.0) * 3.1;
      gRandomness[i] = 0.4 + Math.random() * 0.8;
      // Faster angular velocity closer to core, slower in outer spiral arms
      gOrbitSpeed[i] = 0.032 + 0.055 / (1.0 + radius * 0.65);
      gPhase[i] = Math.random() * Math.PI * 2;
    }

    const galaxyGeometry = new THREE.BufferGeometry();
    galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(gPositions, 3));
    galaxyGeometry.setAttribute('color', new THREE.BufferAttribute(gColors, 3));
    galaxyGeometry.setAttribute('aScale', new THREE.BufferAttribute(gScales, 1));
    galaxyGeometry.setAttribute('aRandomness', new THREE.BufferAttribute(gRandomness, 1));
    galaxyGeometry.setAttribute('aOrbitSpeed', new THREE.BufferAttribute(gOrbitSpeed, 1));
    galaxyGeometry.setAttribute('aPhase', new THREE.BufferAttribute(gPhase, 1));

    const galaxyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: {value: 0},
        uPixelRatio: {value: pixelRatio},
        uParallax: {value: new THREE.Vector2(0, 0)},
      },
      vertexShader: GALAXY_VERTEX_SHADER,
      fragmentShader: GALAXY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
    galaxyPoints.frustumCulled = false;
    galaxyGroup.add(galaxyPoints);

    // -----------------------------------------------------------------------
    // 2. Deep Cosmic Starfield Parallax (Near, Mid & Far Depth Layers)
    // -----------------------------------------------------------------------
    const starCount = 3400;
    const sPositions = new Float32Array(starCount * 3);
    const sColors = new Float32Array(starCount * 3);
    const sScales = new Float32Array(starCount);
    const sDepths = new Float32Array(starCount);
    const sPhases = new Float32Array(starCount);

    const starPalette = [
      new THREE.Color('#F8FAFC'),
      new THREE.Color('#BAE6FD'),
      new THREE.Color('#93C5FD'),
      new THREE.Color('#FDE68A'),
      new THREE.Color('#DDD6FE'),
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const layer = i % 3;
      const depthFactor = layer === 0 ? 0.25 : layer === 1 ? 0.65 : 1.35;

      // Distribute across wide cosmic frustum at varying Z distances
      const spreadX = 46;
      const spreadY = 34;
      sPositions[i3] = (Math.random() - 0.5) * spreadX;
      sPositions[i3 + 1] = (Math.random() - 0.5) * spreadY;
      sPositions[i3 + 2] =
        layer === 0
          ? -32 - Math.random() * 24
          : layer === 1
            ? -18 - Math.random() * 14
            : -6 + Math.random() * 11;

      const paletteColor = starPalette[i % starPalette.length];
      const brightness = layer === 0 ? 0.55 : layer === 1 ? 0.8 : 1.0;
      sColors[i3] = paletteColor.r * brightness;
      sColors[i3 + 1] = paletteColor.g * brightness;
      sColors[i3 + 2] = paletteColor.b * brightness;

      sScales[i] =
        (layer === 0 ? 0.8 : layer === 1 ? 1.25 : 1.75) +
        Math.pow(Math.random(), 4.0) * 2.4;
      sDepths[i] = depthFactor;
      sPhases[i] = Math.random() * Math.PI * 2;
    }

    const starfieldGeometry = new THREE.BufferGeometry();
    starfieldGeometry.setAttribute('position', new THREE.BufferAttribute(sPositions, 3));
    starfieldGeometry.setAttribute('color', new THREE.BufferAttribute(sColors, 3));
    starfieldGeometry.setAttribute('aScale', new THREE.BufferAttribute(sScales, 1));
    starfieldGeometry.setAttribute('aParallaxDepth', new THREE.BufferAttribute(sDepths, 1));
    starfieldGeometry.setAttribute('aPhase', new THREE.BufferAttribute(sPhases, 1));

    const starfieldMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: {value: 0},
        uPixelRatio: {value: pixelRatio},
        uParallax: {value: new THREE.Vector2(0, 0)},
        uScrollOffset: {value: 0},
      },
      vertexShader: STARFIELD_VERTEX_SHADER,
      fragmentShader: STARFIELD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const starfieldPoints = new THREE.Points(starfieldGeometry, starfieldMaterial);
    starfieldPoints.frustumCulled = false;
    scene.add(starfieldPoints);

    // -----------------------------------------------------------------------
    // 3. Interactive Pointer Parallax, Drag Spin & Scroll Depth Tracking
    // -----------------------------------------------------------------------
    const targetParallax = {x: 0, y: 0};
    const currentParallax = {x: 0, y: 0};
    let targetScrollRatio = 0;
    let currentScrollRatio = 0;
    let targetDragYaw = 0;
    let currentDragYaw = 0;
    let targetDragPitch = 0;
    let currentDragPitch = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRatio = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    updateScrollTarget();

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      targetParallax.x = nx;
      targetParallax.y = ny;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        targetDragYaw += dx * 0.0032;
        targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.0022, -0.45, 0.45);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (
        target?.closest(
          'a, button, input, textarea, select, [role="dialog"], [role="button"], [role="tab"]'
        )
      ) {
        return;
      }
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('pointerdown', handlePointerDown, {passive: true});
    window.addEventListener('pointerup', handlePointerUp, {passive: true});
    window.addEventListener('pointercancel', handlePointerUp, {passive: true});
    window.addEventListener('scroll', updateScrollTarget, {passive: true});

    const handleResize = () => {
      if (!container) return;
      const nextWidth = container.clientWidth || window.innerWidth;
      const nextHeight = container.clientHeight || window.innerHeight;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      const nextRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(nextRatio);
      galaxyMaterial.uniforms.uPixelRatio.value = nextRatio;
      starfieldMaterial.uniforms.uPixelRatio.value = nextRatio;
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleResize())
        : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) isVisible = entry.isIntersecting;
            },
            {threshold: 0}
          )
        : null;
    intersectionObserver?.observe(container);

    // WebGL Context Loss / Restore Safety
    let contextLost = false;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      renderer.render(scene, camera);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // -----------------------------------------------------------------------
    // 4. Animation Loop (Zero GC, Elapsed-Time Driven, Software-WebGL Paced)
    // -----------------------------------------------------------------------
    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const baseCamX = -1.6;
    const baseCamY = 5.4;
    const baseCamZ = 13.5;

    const renderFrame = () => {
      if (disposed || contextLost || !isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      currentParallax.x = THREE.MathUtils.damp(currentParallax.x, targetParallax.x, 4.2, delta);
      currentParallax.y = THREE.MathUtils.damp(currentParallax.y, targetParallax.y, 4.2, delta);
      currentScrollRatio = THREE.MathUtils.damp(currentScrollRatio, targetScrollRatio, 4.5, delta);
      currentDragYaw = THREE.MathUtils.damp(currentDragYaw, targetDragYaw, 5.0, delta);
      currentDragPitch = THREE.MathUtils.damp(currentDragPitch, targetDragPitch, 5.0, delta);

      galaxyMaterial.uniforms.uTime.value = elapsed;
      galaxyMaterial.uniforms.uParallax.value.set(currentParallax.x, currentParallax.y);

      starfieldMaterial.uniforms.uTime.value = elapsed;
      starfieldMaterial.uniforms.uParallax.value.set(currentParallax.x, currentParallax.y);
      starfieldMaterial.uniforms.uScrollOffset.value = currentScrollRatio * 5.2;

      // Smooth galaxy orientation + interactive tilt
      galaxyGroup.rotation.x = 0.42 + currentParallax.y * 0.12 + currentDragPitch + currentScrollRatio * 0.18;
      galaxyGroup.rotation.y = 0.2 + currentParallax.x * 0.14 + currentDragYaw + elapsed * 0.028;
      galaxyGroup.rotation.z = -0.26 - currentScrollRatio * 0.08;

      // Subtle 3D camera parallax & scroll depth drift
      camera.position.x = baseCamX + currentParallax.x * 0.95;
      camera.position.y = baseCamY + currentParallax.y * 0.65 - currentScrollRatio * 1.9;
      camera.position.z = baseCamZ - currentScrollRatio * 2.2;
      camera.lookAt(1.8 + currentParallax.x * 0.2, -0.4 - currentScrollRatio * 0.6, 0);

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      renderFrame();
      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        scheduleAfterDraw(
          renderer.getContext(),
          tick,
          (id) => {
            timerId = id;
          },
          () => disposed
        );
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('scroll', updateScrollTarget);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      galaxyGeometry.dispose();
      galaxyMaterial.dispose();
      starfieldGeometry.dispose();
      starfieldMaterial.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#040711]"
    >
      {/* Cosmic fallback & atmospheric depth gradient behind WebGL canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 68% 36%, rgba(56, 189, 248, 0.14), rgba(99, 102, 241, 0.08) 42%, rgba(4, 7, 17, 0.96) 80%)',
        }}
      />

      {/* Interactive 3D Milky Way & Parallax Starfield Mount */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Left contrast vignette & smooth bottom fade into lower sections (#070D19) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 25% 35%, rgba(4, 7, 17, 0.36), transparent 68%), linear-gradient(180deg, rgba(4, 7, 17, 0.12) 0%, rgba(4, 7, 17, 0.24) 72%, rgba(7, 13, 25, 0.85) 92%, #070D19 100%)',
        }}
      />
    </div>
  );
}
