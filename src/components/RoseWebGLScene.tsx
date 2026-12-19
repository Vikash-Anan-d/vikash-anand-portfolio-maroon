import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { AtmosphereMode } from '../types/portfolio';

interface RoseWebGLSceneProps {
  atmosphere: AtmosphereMode;
  cascadeVersion?: number;
  onEffectiveModeChange?: (effective: Exclude<AtmosphereMode, 'auto'>) => void;
}

const CYCLE_MODES: Array<Exclude<AtmosphereMode, 'auto'>> = [
  'petals',
  'sun',
  'rain',
  'snow',
];

function createRosePetalGeometry(): THREE.BufferGeometry {
  const geom = new THREE.PlaneGeometry(0.46, 0.58, 8, 10);
  const pos = geom.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const deepWine = new THREE.Color('#68424a');
  const damaskRose = new THREE.Color('#a86d78');
  const blushRim = new THREE.Color('#d6abb2');
  const temp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / 0.23;
    const v = pos.getY(i) / 0.29;

    const widthProfile =
      0.28 + 0.72 * Math.sin(((v + 1.0) * 0.5) * Math.PI * 0.86);
    const topNotch =
      v > 0.55 ? 0.055 * Math.exp(-u * u * 16.0) * (v - 0.55) * 2.2 : 0;
    const x = pos.getX(i) * widthProfile;
    const y = pos.getY(i) - topNotch;

    const cup = 0.075 * (1.0 - u * u) - 0.045 * (v * v);
    const tipCurl = v > 0.45 ? -0.06 * Math.pow((v - 0.45) / 0.55, 2) : 0;
    const z = cup + tipCurl;

    pos.setXYZ(i, x, y, z);

    const t = THREE.MathUtils.clamp((v + 1.0) * 0.5, 0, 1);
    const rim = Math.abs(u) * 0.35 + Math.pow(t, 1.5) * 0.65;
    if (rim < 0.55) {
      temp.copy(deepWine).lerp(damaskRose, rim / 0.55);
    } else {
      temp.copy(damaskRose).lerp(blushRim, (rim - 0.55) / 0.45);
    }
    colors[i * 3] = temp.r;
    colors[i * 3 + 1] = temp.g;
    colors[i * 3 + 2] = temp.b;
  }

  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

interface PetalBody {
  x: number;
  y: number;
  z: number;
  groundY: number;
  delay: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  scale: number;
}

export function RoseWebGLScene({
  atmosphere,
  cascadeVersion = 0,
  onEffectiveModeChange,
}: RoseWebGLSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const atmosphereRef = useRef<AtmosphereMode>(atmosphere);
  const onModeChangeRef = useRef(onEffectiveModeChange);
  const resetCascadeRef = useRef<(() => void) | null>(null);

  atmosphereRef.current = atmosphere;
  onModeChangeRef.current = onEffectiveModeChange;

  useEffect(() => {
    if (cascadeVersion > 0) {
      resetCascadeRef.current?.();
    }
  }, [cascadeVersion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight('#ffdce6', 0.92);
    const roseKeyLight = new THREE.DirectionalLight('#ffb6c9', 2.25);
    roseKeyLight.position.set(4, 6, 8);
    const goldRimLight = new THREE.PointLight('#f5ceb2', 3.6, 28);
    goldRimLight.position.set(-5, -2, 6);
    scene.add(ambientLight, roseKeyLight, goldRimLight);

    // 3. Instanced rose petals continuously fall and recycle above the viewport.
    const PETAL_COUNT = window.innerWidth < 768 ? 14 : 24;
    const petalGeom = createRosePetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.08,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const petalMesh = new THREE.InstancedMesh(petalGeom, petalMat, PETAL_COUNT);
    scene.add(petalMesh);

    const makePetalSeed = (i: number): PetalBody => {
      const z = (Math.random() - 0.5) * 6.5 - 1.2;
      // Floor height calibrated inside the bottom edge of the camera frustum so petals visibly rest on the ground
      const visibleBottomAtZ = -(12 - z) * Math.tan(THREE.MathUtils.degToRad(26));
      const groundY = visibleBottomAtZ * 0.91 + (Math.random() * 0.62 - 0.12);

      return {
        x: (Math.random() - 0.5) * 19,
        y: 5.5 + Math.random() * 9.5,
        z,
        groundY,
        delay: (i / PETAL_COUNT) * 1.5 + Math.random() * 0.4,
        speedY: 1.25 + Math.random() * 0.9,
        swayAmp: 0.45 + Math.random() * 0.85,
        swayFreq: 0.8 + Math.random() * 0.8,
        phase: (i / PETAL_COUNT) * Math.PI * 2 + Math.random() * 2,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 1.4,
        vry: (Math.random() - 0.5) * 1.5,
        vrz: (Math.random() - 0.5) * 0.9,
        scale: 0.34 + Math.random() * 0.36,
      };
    };

    const petalSeeds: PetalBody[] = Array.from({ length: PETAL_COUNT }, (_, i) =>
      makePetalSeed(i)
    );
    let cascadeAge = 0;

    resetCascadeRef.current = () => {
      cascadeAge = 0;
      for (let i = 0; i < PETAL_COUNT; i++) {
        petalSeeds[i] = makePetalSeed(i);
      }
    };

    // 4. Atmospheric Motes & Snow (Points)
    const DUST_COUNT = 120;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    const dustMeta = Array.from({ length: DUST_COUNT }, () => ({
      x: (Math.random() - 0.5) * 22,
      y: (Math.random() - 0.5) * 14,
      z: (Math.random() - 0.5) * 10 - 2,
      speed: 0.35 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    }));
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute(
      'position',
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const dustMat = new THREE.PointsMaterial({
      color: '#9a5362',
      size: 0.1,
      transparent: true,
      opacity: 0.62,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
    const snowflakeCanvas = document.createElement('canvas');
    snowflakeCanvas.width = 32;
    snowflakeCanvas.height = 32;
    const snowCtx = snowflakeCanvas.getContext('2d');
    if (snowCtx) {
      snowCtx.translate(16, 16);
      for (let arm = 0; arm < 6; arm++) {
        snowCtx.save();
        snowCtx.rotate((arm * Math.PI) / 3);
        snowCtx.beginPath();
        snowCtx.moveTo(0, 0);
        snowCtx.lineTo(0, -13);
        for (const branch of [6, 9]) {
          snowCtx.moveTo(0, -branch);
          snowCtx.lineTo(-3, -branch - 3);
          snowCtx.moveTo(0, -branch);
          snowCtx.lineTo(3, -branch - 3);
        }
        snowCtx.lineCap = 'round';
        snowCtx.strokeStyle = '#fffaf3';
        snowCtx.lineWidth = 3.2;
        snowCtx.stroke();
        snowCtx.strokeStyle = '#73899a';
        snowCtx.lineWidth = 1.25;
        snowCtx.stroke();
        snowCtx.restore();
      }
    }
    const snowflakeTexture = new THREE.CanvasTexture(snowflakeCanvas);
    snowflakeTexture.magFilter = THREE.LinearFilter;
    const dustPoints = new THREE.Points(dustGeom, dustMat);
    scene.add(dustPoints);

    // 5. Crimson Rain Streaks (LineSegments)
    const RAIN_COUNT = 220;
    const rainPositions = new Float32Array(RAIN_COUNT * 6);
    const rainMeta = Array.from({ length: RAIN_COUNT }, () => ({
      x: (Math.random() - 0.5) * 22,
      y: (Math.random() - 0.5) * 16,
      z: (Math.random() - 0.5) * 9 - 2,
      speed: 6.5 + Math.random() * 4.5,
      len: 0.48 + Math.random() * 0.58,
    }));
    const rainGeom = new THREE.BufferGeometry();
    rainGeom.setAttribute(
      'position',
      new THREE.BufferAttribute(rainPositions, 3)
    );
    const rainMat = new THREE.LineBasicMaterial({
      color: '#71879a',
      transparent: true,
      opacity: 0.0,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
    const rainLines = new THREE.LineSegments(rainGeom, rainMat);
    scene.add(rainLines);

    const dummy = new THREE.Object3D();
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const smoothMouse = new THREE.Vector2(0.5, 0.5);
    let smoothScroll = 0;

    let rafId = 0;
    let lastTime = performance.now();
    let sceneTime = 0;
    let cycleTimer = 0;
    let cycleIndex = 0;
    let lastDustMode: Exclude<AtmosphereMode, 'auto'> = 'petals';
    let currentEffective: Exclude<AtmosphereMode, 'auto'> = 'petals';

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      const rawDt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const dt = reducedMotion.matches ? 0 : rawDt;
      sceneTime += dt;

      if (atmosphereRef.current === 'auto') {
        cycleTimer += dt;
        if (cycleTimer >= 12) {
          cycleTimer = 0;
          cycleIndex = (cycleIndex + 1) % CYCLE_MODES.length;
          if (CYCLE_MODES[cycleIndex] === 'petals') {
            resetCascadeRef.current?.();
          }
        }
        const nextMode = CYCLE_MODES[cycleIndex];
        if (nextMode !== currentEffective) {
          currentEffective = nextMode;
          onModeChangeRef.current?.(nextMode);
        }
      } else {
        cycleTimer = 0;
        if (atmosphereRef.current !== currentEffective) {
          const prev = currentEffective;
          currentEffective = atmosphereRef.current;
          if (currentEffective === 'petals' && prev !== 'petals') {
            resetCascadeRef.current?.();
          }
          onModeChangeRef.current?.(currentEffective);
        }
      }

      smoothMouse.lerp(targetMouse, 0.06);
      const scrollMax = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const targetScroll = window.scrollY / scrollMax;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      const t = sceneTime;
      cascadeAge += dt;
      const camOffsetY = (smoothMouse.y - 0.5) * 0.45 - smoothScroll * 1.4;
      const showPetals =
        currentEffective === 'petals' || currentEffective === 'sun';

      for (let i = 0; i < PETAL_COUNT; i++) {
        const p = petalSeeds[i];

        if (!showPetals) {
          dummy.scale.setScalar(0.0001);
          dummy.updateMatrix();
          petalMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }

        const activeFloorY = p.groundY + camOffsetY;
        if (cascadeAge < p.delay) {
          dummy.position.set(p.x, 12, p.z);
        } else {
          p.y -= p.speedY * dt;
          if (p.y < activeFloorY - 0.5) {
            p.y = 9 + Math.random() * 5;
            p.x = (Math.random() - 0.5) * 19;
            p.phase = Math.random() * Math.PI * 2;
            p.delay = 0;
          }

          const swayX =
            Math.sin(t * p.swayFreq + p.phase) * p.swayAmp +
            Math.sin(t * 0.32 + p.phase) * 0.18;
          p.rx += p.vrx * dt;
          p.ry += p.vry * dt;
          p.rz += p.vrz * dt;
          dummy.position.set(p.x + swayX, p.y, p.z);
          dummy.rotation.set(p.rx, p.ry, p.rz);
        }

        const visibleScale =
          currentEffective === 'sun' && i % 2 === 1 ? 0.0001 : p.scale;
        dummy.scale.setScalar(visibleScale);
        dummy.updateMatrix();
        petalMesh.setMatrixAt(i, dummy.matrix);
      }
      petalMesh.instanceMatrix.needsUpdate = true;

      // Dust / Sun / Snow motes
      const targetDustOpacity =
        currentEffective === 'sun'
          ? 0.62
          : currentEffective === 'snow'
          ? 0.86
          : currentEffective === 'rain'
          ? 0.32
          : 0.4;
      dustMat.opacity += (targetDustOpacity - dustMat.opacity) * 0.035;
      const targetDustSize =
        currentEffective === 'snow'
          ? 0.19
          : currentEffective === 'sun'
          ? 0.1
          : currentEffective === 'rain'
          ? 0.07
          : 0.09;
      dustMat.size += (targetDustSize - dustMat.size) * 0.035;
      const targetDustColor =
        currentEffective === 'sun'
          ? new THREE.Color('#b88758')
          : currentEffective === 'snow'
          ? new THREE.Color('#ffffff')
          : currentEffective === 'rain'
          ? new THREE.Color('#8497a7')
          : new THREE.Color('#9a5362');
      dustMat.color.lerp(targetDustColor, 0.035);
      if (currentEffective !== lastDustMode) {
        dustMat.map = currentEffective === 'snow' ? snowflakeTexture : null;
        dustMat.needsUpdate = true;
        lastDustMode = currentEffective;
      }

      const dAttr = dustGeom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < DUST_COUNT; i++) {
        const d = dustMeta[i];
        if (currentEffective === 'snow') {
          d.y -= d.speed * 1.25 * dt;
          d.x += (Math.sin(t * 0.75 + d.phase) * 0.55 + 0.12) * dt;
          if (d.y < -7.5) d.y = 7.5;
        } else {
          d.y += d.speed * 0.22 * dt;
          d.x += Math.cos(t * 0.4 + d.phase) * 0.18 * dt;
          if (d.y > 7.5) d.y = -7.5;
        }
        dAttr.setXYZ(i, d.x, d.y, d.z);
      }
      dAttr.needsUpdate = true;

      // Rain streaks
      const targetRainOpacity = currentEffective === 'rain' ? 0.62 : 0.0;
      rainMat.opacity += (targetRainOpacity - rainMat.opacity) * 0.035;
      if (rainMat.opacity > 0.01) {
        const rAttr = rainGeom.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < RAIN_COUNT; i++) {
          const r = rainMeta[i];
          r.y -= r.speed * dt;
          r.x -= r.speed * 0.12 * dt;
          if (r.y < -8.5) {
            r.y = 8.5;
            r.x = (Math.random() - 0.5) * 22;
          }
          rAttr.setXYZ(i * 2, r.x, r.y, r.z);
          rAttr.setXYZ(i * 2 + 1, r.x + r.len * 0.18, r.y + r.len, r.z);
        }
        rAttr.needsUpdate = true;
      }

      camera.position.x = (smoothMouse.x - 0.5) * 0.65;
      camera.position.y = camOffsetY;
      camera.lookAt(0, -smoothScroll * 1.4, 0);

      renderer.autoClear = true;
      renderer.clear();
      renderer.render(scene, camera);

      if (!reducedMotion.matches) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!reducedMotion.matches) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      petalGeom.dispose();
      petalMat.dispose();
      dustGeom.dispose();
      dustMat.dispose();
      snowflakeTexture.dispose();
      rainGeom.dispose();
      rainMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="webgl-backdrop"
      aria-hidden="true"
    />
  );
}
