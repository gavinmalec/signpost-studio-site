import type * as T from "three";

/**
 * Shared set-up for the demo 3D scenes: a renderer with soft shadows, filmic tone
 * mapping and real sky lighting from a CC0 HDRI (Poly Haven), sized to its host and
 * paused while off screen. All assets are served from /demo3d on the same origin, so
 * the site's content security policy needs no changes.
 */
export async function createStage(host: HTMLElement) {
  const THREE = await import("three");
  const { RGBELoader } = await import("three/examples/jsm/loaders/RGBELoader.js");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");

  const canvas = document.createElement("canvas");
  if (!(canvas.getContext("webgl2") || canvas.getContext("webgl"))) throw new Error("no webgl");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const hdr = await new RGBELoader().loadAsync("/demo3d/sky.hdr");
  const env = pmrem.fromEquirectangular(hdr).texture;
  scene.environment = env;
  hdr.dispose();

  const texLoader = new THREE.TextureLoader();
  const pbr = (
    name: string,
    repeat: number,
    opts: Partial<T.MeshStandardMaterialParameters> = {},
  ) => {
    const load = (suffix: string, srgb = false) => {
      const t = texLoader.load(`/demo3d/tex/${name}_${suffix}.jpg`);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeat, repeat);
      t.anisotropy = 8;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    return new THREE.MeshStandardMaterial({
      map: load("diff", true),
      normalMap: load("nor"),
      roughnessMap: load("rough"),
      ...opts,
    });
  };

  const gltf = new GLTFLoader();
  const loadModel = async (url: string) => {
    const g = await gltf.loadAsync(url);
    g.scene.traverse((o) => {
      const m = o as T.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    return g.scene;
  };

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting));
  io.observe(host);

  const cameraFit = (camera: T.PerspectiveCamera) => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const run = (camera: T.PerspectiveCamera, tick: (t: number) => void) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ro = new ResizeObserver(() => cameraFit(camera));
    ro.observe(host);
    cameraFit(camera);
    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      tick((now - start) / 1000);
      renderer.render(scene, camera);
    };
    if (still) {
      tick(0);
      // Textures and models arrive a little later; render a few frames once they do.
      let n = 0;
      const settle = () => {
        renderer.render(scene, camera);
        if (++n < 40) raf = requestAnimationFrame(settle);
      };
      raf = requestAnimationFrame(settle);
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => (o as T.Mesh).geometry?.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  };

  const destroy = () => {
    io.disconnect();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    canvas.remove();
  };

  return { THREE, renderer, scene, pbr, loadModel, run, destroy };
}
