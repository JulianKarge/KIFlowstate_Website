import * as THREE from 'three';
import { buildLogo } from './logo-model.js?v=performance-20261013';

const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function nearestEquivalent(target, value) {
  return target + Math.round((value - target) / TAU) * TAU;
}

// The studio light, already blurred for every roughness level (three's CubeUV
// layout, rows bottom up). Baking it here saves about half a second of shader
// compilation. Sources: a grey sky gradient with three white softboxes.
const STUDIO = 'data:image/webp;base64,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';

async function studioEnvironment() {
  const image = new Image();
  image.src = STUDIO;
  await image.decode();
  const texture = new THREE.Texture(image);
  texture.mapping = THREE.CubeUVReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.flipY = false;
  texture.needsUpdate = true;
  return texture;
}

export async function mountHeroLogo(container, { backgroundMode = false } = {}) {
  const landingSlot = container.closest('.hero-logo-slot');
  if (!landingSlot) {
    throw new Error('The hero logo requires a .hero-logo-slot landing element.');
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  container.classList.toggle('is-background-mode', backgroundMode);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const cameraDistance = backgroundMode ? 2.3 : 2.48;
  camera.position.set(0, 0, cameraDistance);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'default',
  });
  const gl = renderer.getContext();
  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : '';
  const softwareGpu = /swiftshader|llvmpipe|software|microsoft basic/i.test(gpuName);
  const limitedDevice = softwareGpu ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4);
  let pixelRatio = Math.min(window.devicePixelRatio || 1,
    limitedDevice ? 1 : backgroundMode ? 1.25 : 1.5);
  let simpleLighting = limitedDevice;
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.domElement.className = 'hero-logo-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const environment = await studioEnvironment();
  scene.environment = environment;
  scene.environmentIntensity = 0.62;

  const hemisphere = new THREE.HemisphereLight(0xffffff, 0x8aa6bf, 0.24);
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(2.5, 3, 4);
  const fill = new THREE.DirectionalLight(0xcfe6ff, 0.42);
  fill.position.set(-3, -1, 2);
  const specular = new THREE.PointLight(0xf4fcff, 3.7, 12, 2);
  specular.position.set(-1.8, 1.4, 2.1);
  const accentLight = new THREE.PointLight(0x63cfff, 1.8, 10, 2);
  accentLight.position.set(1.8, -0.8, 1.6);
  const rim = new THREE.DirectionalLight(0xffffff, 1.3);
  rim.position.set(-2.2, 1.6, -2.5);
  scene.add(hemisphere, key, fill, specular, accentLight, rim);

  const logo = buildLogo(THREE, { standing: false, lightweight: true });
  const brandMesh = logo.getObjectByName('flowstate_mark');
  if (brandMesh?.material) {
    brandMesh.material.color.setHex(0x0292f1);
    brandMesh.material.emissive.setHex(0x0067a7);
    brandMesh.material.emissiveIntensity = 0.16;
    brandMesh.material.roughness = 0.24;
    brandMesh.material.clearcoat = 0.72;
    brandMesh.material.clearcoatRoughness = 0.1;
    brandMesh.material.envMapIntensity = 1.05;
  }

  const waveMesh = logo.getObjectByName('wave_insert_1');
  if (waveMesh?.material) {
    waveMesh.material.color.setHex(0xffffff);
    waveMesh.material.emissive.setHex(0xffffff);
    waveMesh.material.emissiveIntensity = 0.2;
    waveMesh.material.roughness = 0.24;
    waveMesh.material.envMapIntensity = 2;
  }

  const fallRoot = new THREE.Group();
  const rotationRoot = new THREE.Group();
  rotationRoot.add(logo);
  fallRoot.add(rotationRoot);
  scene.add(fallRoot);

  const simplifyLighting = () => {
    // Keep the studio reflection and blue/white finish; retire the two moving
    // point lights and clearcoat pass when frame delivery cannot keep up.
    scene.remove(specular, accentLight);
    logo.traverse(object => {
      if (!object.material) return;
      object.material.clearcoat = 0;
      object.material.needsUpdate = true;
    });
    simpleLighting = true;
  };
  if (simpleLighting) simplifyLighting();

  const disposeModel = () => {
    const geometries = new Set();
    const materials = new Set();
    logo.traverse(object => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material) {
        (Array.isArray(object.material) ? object.material : [object.material])
          .forEach(material => materials.add(material));
      }
    });
    geometries.forEach(geometry => geometry.dispose());
    materials.forEach(material => material.dispose());
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
  // Compile before starting the entrance so shader startup cannot skip the
  // drop animation or leave its fixed-position element above the page.
  try {
    await renderer.compileAsync(scene, camera);
  } catch (error) {
    disposeModel();
    throw error;
  }

  const rest = { x: -0.035, y: -0.18, z: 0 };
  const startsAtRest = reducedMotion || backgroundMode;
  const motion = {
    x: startsAtRest ? rest.x : -0.16,
    y: startsAtRest ? rest.y : 0.96,
    z: startsAtRest ? rest.z : -0.12,
    vx: startsAtRest ? 0 : 0.16,
    vy: startsAtRest ? 0 : -0.92,
    vz: startsAtRest ? 0 : 0.18,
  };

  const gravity = 2600;
  const restitution = 0.32;
  let siteOffsetY = 0;
  let siteVelocity = 0;
  let landingDistance = 1;
  let bounceCount = 0;
  let entrySettled = startsAtRest;
  let entryPrepared = false;
  let entryStartsAt = performance.now() + 180;
  let returnStartsAt = performance.now();

  let dragging = false;
  let activePointer = null;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let lastPointerTime = 0;

  let disposed = false;
  let contextLost = false;
  let inView = true;
  let loopRunning = false;
  let previousFrame = performance.now();
  const animationStartedAt = previousFrame;
  let qualityWindowStartedAt = previousFrame;
  let qualityFrames = 0;
  let renderedAt = 0;
  let lastShadow = '';
  // Without a real GPU the logo drops in, can be dragged, and then holds still.
  let adaptiveStatic = softwareGpu;

  function syncLandingRect() {
    if (!entryPrepared || entrySettled) return;
    const rect = landingSlot.getBoundingClientRect();
    container.style.left = `${rect.left}px`;
    container.style.top = `${rect.top}px`;
    container.style.width = `${rect.width}px`;
    container.style.height = `${rect.height}px`;
  }

  function prepareEntry() {
    if (reducedMotion || backgroundMode || entryPrepared) return;
    const rect = landingSlot.getBoundingClientRect();
    landingDistance = Math.max(1, rect.top + rect.height * 0.9);
    siteOffsetY = -landingDistance;
    siteVelocity = 0;
    entryPrepared = true;
    container.classList.add('is-site-dropping');
    document.body.appendChild(container);
    syncLandingRect();
    container.style.transform = `translate3d(0, ${siteOffsetY}px, 0)`;
  }

  function restoreToLandingSlot() {
    if (container.parentElement !== landingSlot) {
      landingSlot.appendChild(container);
    }
    container.classList.remove('is-site-dropping');
    container.style.removeProperty('left');
    container.style.removeProperty('top');
    container.style.removeProperty('width');
    container.style.removeProperty('height');
    container.style.removeProperty('transform');
  }

  function resize() {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || width;
    // Bound fill rate even on Retina/4K displays.
    renderer.setPixelRatio(Math.min(pixelRatio, 800 / Math.max(width, height)));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = cameraDistance / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if ((reducedMotion || adaptiveStatic) && !dragging) updateLoop();
  });
  resizeObserver.observe(container);
  resize();
  prepareEntry();

  function updateShadow() {
    const heightRatio = clamp(Math.abs(siteOffsetY) / landingDistance, 0, 1);
    const hoverLift = entrySettled && !reducedMotion ? 0.03 : 0;
    const opacity = 0.28 - heightRatio * 0.2 - hoverLift;
    const scale = 1 - heightRatio * 0.42;
    const shadow = `${opacity.toFixed(3)},${scale.toFixed(3)}`;
    if (shadow === lastShadow) return;
    lastShadow = shadow;
    landingSlot.style.setProperty('--logo-shadow-opacity', opacity.toFixed(3));
    landingSlot.style.setProperty('--logo-shadow-scale', scale.toFixed(3));
  }

  function settleEntry(now) {
    entrySettled = true;
    siteOffsetY = 0;
    siteVelocity = 0;
    returnStartsAt = now;
    restoreToLandingSlot();
  }

  function updateEntry(now, delta) {
    if (entrySettled || now < entryStartsAt) return;

    siteVelocity += gravity * delta;
    siteOffsetY += siteVelocity * delta;
    motion.x += motion.vx * delta;
    motion.y += motion.vy * delta;
    motion.z += motion.vz * delta;

    const airDrag = Math.exp(-0.42 * delta);
    motion.vx *= airDrag;
    motion.vy *= airDrag;
    motion.vz *= airDrag;

    if (siteOffsetY < 0) return;

    siteOffsetY = 0;
    siteVelocity = -siteVelocity * restitution;
    motion.vx *= 0.68;
    motion.vy *= 0.68;
    motion.vz *= 0.68;
    bounceCount += 1;

    if (bounceCount >= 3 || Math.abs(siteVelocity) < 70) {
      settleEntry(now);
    }
  }

  function springAxis(value, velocity, target, delta) {
    const stiffness = 19;
    const damping = 7.6;
    const acceleration = (target - value) * stiffness - velocity * damping;
    velocity += acceleration * delta;
    value += velocity * delta;
    return [value, velocity];
  }

  function updateRotation(now, delta) {
    if (dragging || !entrySettled) return;

    if (now < returnStartsAt) {
      motion.x += motion.vx * delta;
      motion.y += motion.vy * delta;
      motion.z += motion.vz * delta;
      const inertiaDrag = Math.exp(-3.1 * delta);
      motion.vx *= inertiaDrag;
      motion.vy *= inertiaDrag;
      motion.vz *= inertiaDrag;
      motion.x = clamp(motion.x, -1.18, 1.18);
      return;
    }

    const targetY = nearestEquivalent(rest.y, motion.y);
    [motion.x, motion.vx] = springAxis(motion.x, motion.vx, rest.x, delta);
    [motion.y, motion.vy] = springAxis(motion.y, motion.vy, targetY, delta);
    [motion.z, motion.vz] = springAxis(motion.z, motion.vz, rest.z, delta);

    if (
      Math.abs(motion.x - rest.x) < 0.0005 &&
      Math.abs(motion.y - targetY) < 0.0005 &&
      Math.abs(motion.z - rest.z) < 0.0005 &&
      Math.abs(motion.vx) + Math.abs(motion.vy) + Math.abs(motion.vz) < 0.004
    ) {
      motion.x = rest.x;
      motion.y = rest.y;
      motion.z = rest.z;
      motion.vx = 0;
      motion.vy = 0;
      motion.vz = 0;
    }
  }

  function renderFrame(now) {
    if (disposed || contextLost) return;
    // Idle movement is gentle enough for 30 fps; dragging/entrance stays 60 fps.
    const frameInterval = (dragging || !entrySettled) ? 1000 / 60 : 1000 / 30;
    if (now - renderedAt < frameInterval - 1) return;
    renderedAt = now;
    const delta = Math.min((now - previousFrame) / 1000, 0.1);
    const time = (now - animationStartedAt) / 1000;
    previousFrame = now;
    if (!reducedMotion && !dragging && entrySettled) {
      qualityFrames += 1;
      const sampleMs = now - qualityWindowStartedAt;
      if (sampleMs >= 2500) {
        const fps = qualityFrames * 1000 / sampleMs;
        if (fps < 24 && pixelRatio > 0.75) {
          pixelRatio = Math.max(0.75, pixelRatio - 0.25);
          if (!simpleLighting) simplifyLighting();
          resize();
        } else if (fps < 16 && pixelRatio <= 0.75) {
          // Software/overloaded GPUs still get a fully rendered logo and drag
          // interaction, without a permanently stuttering idle animation.
          adaptiveStatic = true;
        }
        qualityFrames = 0;
        qualityWindowStartedAt = now;
      }
    } else {
      qualityFrames = 0;
      qualityWindowStartedAt = now;
    }

    if (!dragging) {
      updateEntry(now, delta);
      updateRotation(now, delta);
    }

    if (backgroundMode) {
      const mobileMotion = reducedMotion || adaptiveStatic ? 0 : 1;
      fallRoot.position.y = mobileMotion * Math.sin(time * 0.54) * 0.014;
      rotationRoot.rotation.set(
        rest.x + mobileMotion * Math.sin(time * 0.41) * 0.055,
        rest.y + mobileMotion * time * 0.33,
        mobileMotion * Math.sin(time * 0.29) * 0.025
      );
    } else {
      const ambient = entrySettled && !dragging && !reducedMotion && !adaptiveStatic ? 1 : 0;
      const hover = ambient * Math.sin(time * 0.72) * 0.018;
      fallRoot.position.y = hover;
      rotationRoot.rotation.set(
        motion.x + ambient * Math.sin(time * 0.58) * 0.018,
        motion.y + ambient * Math.sin(time * 0.44) * 0.035,
        motion.z + ambient * Math.sin(time * 0.34) * 0.015
      );
    }

    if (!reducedMotion && !adaptiveStatic) {
      scene.environmentRotation.y = time * 0.24;
      key.position.set(
        2.6 * Math.cos(time * 0.38) + 0.5,
        2.8 + Math.sin(time * 0.31) * 0.55,
        3.8
      );
      specular.position.set(
        Math.sin(time * 0.86) * 2.15,
        1.05 + Math.cos(time * 0.67) * 1.05,
        2.15
      );
      specular.intensity = 3.55 + Math.sin(time * 1.12) * 0.65;
      accentLight.position.set(
        Math.cos(time * 0.72) * 1.75,
        -0.65 + Math.sin(time * 0.58) * 0.8,
        1.65
      );
      accentLight.intensity = 1.55 + Math.cos(time * 0.94) * 0.4;
    }

    if (!entrySettled) {
      container.style.transform = `translate3d(0, ${siteOffsetY}px, 0)`;
    }

    updateShadow();
    renderer.render(scene, camera);

    if (!container.classList.contains('is-ready')) {
      container.classList.add('is-ready');
    }
    if (loopRunning && adaptiveStatic && entrySettled && !dragging && now >= returnStartsAt + 1800) updateLoop();
  }

  function updateLoop() {
    if (disposed) return;
    const canRender = inView && !document.hidden && !contextLost;
    const shouldRun = canRender && (dragging || (!reducedMotion &&
      (!adaptiveStatic || !entrySettled || performance.now() < returnStartsAt + 1800)));
    if (shouldRun !== loopRunning) {
      loopRunning = shouldRun;
      previousFrame = performance.now();
      qualityWindowStartedAt = previousFrame;
      qualityFrames = 0;
      renderedAt = 0;
      renderer.setAnimationLoop(shouldRun ? renderFrame : null);
    }
    if (!shouldRun && canRender && (reducedMotion || adaptiveStatic) && !dragging) {
      renderedAt = 0;
      renderFrame(performance.now());
    }
  }

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      updateLoop();
    },
    { rootMargin: '120px 0px' }
  );
  intersectionObserver.observe(landingSlot);

  function onVisibilityChange() {
    updateLoop();
  }

  function onViewportChange() {
    syncLandingRect();
  }

  function onPointerDown(event) {
    if (backgroundMode || contextLost || event.button !== 0) return;
    dragging = true;
    activePointer = event.pointerId;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastPointerTime = performance.now();
    settleEntry(lastPointerTime);
    returnStartsAt = Number.POSITIVE_INFINITY;
    motion.vx = 0;
    motion.vy = 0;
    motion.vz = 0;
    container.setPointerCapture(event.pointerId);
    container.classList.add('is-grabbing', 'is-interacted');
    updateLoop();
  }

  function onPointerMove(event) {
    if (!dragging || event.pointerId !== activePointer) return;

    const now = performance.now();
    const delta = Math.max((now - lastPointerTime) / 1000, 1 / 120);
    const moveX = event.clientX - lastPointerX;
    const moveY = event.clientY - lastPointerY;
    const yaw = moveX * 0.012;
    const pitch = moveY * 0.009;

    motion.y += yaw;
    motion.x = clamp(motion.x + pitch, -1.18, 1.18);
    motion.vy = clamp(yaw / delta, -9, 9);
    motion.vx = clamp(pitch / delta, -7, 7);
    motion.vz = clamp(-moveX * 0.0015 / delta, -2.5, 2.5);

    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastPointerTime = now;
  }

  function endDrag(event) {
    if (!dragging || (event.pointerId != null && event.pointerId !== activePointer)) return;
    dragging = false;
    activePointer = null;
    container.classList.remove('is-grabbing');

    if (reducedMotion) {
      motion.x = rest.x;
      motion.y = rest.y;
      motion.z = rest.z;
      motion.vx = 0;
      motion.vy = 0;
      motion.vz = 0;
      returnStartsAt = performance.now();
    } else {
      returnStartsAt = performance.now() + 360;
    }
    updateLoop();
  }

  function onReducedMotionChange(event) {
    reducedMotion = event.matches;
    if (reducedMotion) {
      settleEntry(performance.now());
      motion.x = rest.x;
      motion.y = rest.y;
      motion.z = rest.z;
      motion.vx = 0;
      motion.vy = 0;
      motion.vz = 0;
    }
    updateLoop();
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    dragging = false;
    activePointer = null;
    container.classList.remove('is-grabbing');
    settleEntry(performance.now());
    container.classList.remove('is-ready');
    container.classList.add('is-fallback');
    updateLoop();
  }

  function onContextRestored() {
    contextLost = false;
    container.classList.remove('is-fallback');
    resize();
    updateLoop();
  }

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);
  container.addEventListener('lostpointercapture', endDrag);
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('resize', onViewportChange);
  window.addEventListener('scroll', onViewportChange, { passive: true });
  reducedMotionQuery.addEventListener('change', onReducedMotionChange);
  updateLoop();

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', endDrag);
      container.removeEventListener('pointercancel', endDrag);
      container.removeEventListener('lostpointercapture', endDrag);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      disposeModel();
      restoreToLandingSlot();
      container.classList.remove(
        'is-ready',
        'is-grabbing',
        'is-interacted',
        'is-background-mode'
      );
      landingSlot.style.removeProperty('--logo-shadow-opacity');
      landingSlot.style.removeProperty('--logo-shadow-scale');
    },
  };
}
