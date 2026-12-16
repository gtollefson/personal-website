/**
 * Intro DNA — visual reference: Decoded Biology short (glassy helix, magenta rungs, bokeh).
 * Custom WebGL recreation (~2s); not the copyrighted clip itself.
 */
(function (global) {
  function DnaHelixIntro(canvas) {
    this.canvas = canvas;
    this.duration = 2000;
    this.running = false;
    this.onComplete = null;
    this.startTime = 0;
    this.raf = 0;

    if (!global.THREE) return;
    this.init();
    window.addEventListener("resize", () => this.onResize());
  }

  DnaHelixIntro.prototype.glassMaterial = function (THREE, opts) {
    const mat = new THREE.MeshPhongMaterial({
      color: opts.color || 0xb8ecff,
      specular: 0xffffff,
      shininess: 90,
      transparent: true,
      opacity: opts.opacity ?? 0.72,
      emissive: opts.emissive || 0x224466,
      emissiveIntensity: opts.emissiveIntensity ?? 0.35,
      depthWrite: false,
    });
    return mat;
  };

  DnaHelixIntro.prototype.init = function () {
    const THREE = global.THREE;
    const w = window.innerWidth;
    const h = window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    if (THREE.ACESFilmicToneMapping) {
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.35;
    }
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 120);
    this.camera.position.set(0.2, 0.15, 6.8);

    this.scene.add(new THREE.AmbientLight(0x334466, 0.45));
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(5, 8, 10);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xff6699, 0.55);
    rim.position.set(-8, 2, -4);
    this.scene.add(rim);
    const cool = new THREE.PointLight(0x66ccff, 1.2, 40);
    cool.position.set(2, -3, 6);
    this.scene.add(cool);

    this.bokehGroup = new THREE.Group();
    const bokehMat = new THREE.MeshBasicMaterial({
      color: 0xff4466,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
  for (let i = 0; i < 55; i++) {
      const s = 0.15 + Math.random() * 1.4;
      const m = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 12), bokehMat.clone());
      m.material.opacity = 0.08 + Math.random() * 0.2;
      m.position.set(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 14,
        -4 - Math.random() * 12
      );
      this.bokehGroup.add(m);
    }
    this.scene.add(this.bokehGroup);

    this.helixRoot = new THREE.Group();
    this.strandLeft = new THREE.Group();
    this.strandRight = new THREE.Group();
    this.basePairs = [];
    this.helixRoot.add(this.strandLeft);
    this.helixRoot.add(this.strandRight);
    this.scene.add(this.helixRoot);

    this.buildHelix(THREE);
    this.onResize();
  };

  DnaHelixIntro.prototype.buildHelix = function (THREE) {
    const steps = 110;
    const rise = 0.19;
    const radius = 1.05;
    const twist = (Math.PI * 2) / 11;
    const backboneMat = this.glassMaterial(THREE, {
      color: 0xc8f4ff,
      opacity: 0.8,
      emissive: 0x3399cc,
      emissiveIntensity: 0.4,
    });
    const nodeMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      specular: 0xffffff,
      shininess: 100,
      transparent: true,
      opacity: 0.95,
    });
    const rungMat = this.glassMaterial(THREE, {
      color: 0xff88bb,
      opacity: 0.78,
      emissive: 0xff3388,
      emissiveIntensity: 0.55,
    });

    const leftPts = [];
    const rightPts = [];

    for (let i = 0; i < steps; i++) {
      const y = (i - steps / 2) * rise;
      const ang = i * twist;
      const lx = Math.cos(ang) * radius;
      const lz = Math.sin(ang) * radius;
      const rx = Math.cos(ang + Math.PI) * radius;
      const rz = Math.sin(ang + Math.PI) * radius;
      leftPts.push(new THREE.Vector3(lx, y, lz));
      rightPts.push(new THREE.Vector3(rx, y, rz));

      const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
      const nl = new THREE.Mesh(nodeGeo, nodeMat.clone());
      nl.position.set(lx, y, lz);
      const nr = new THREE.Mesh(nodeGeo, nodeMat.clone());
      nr.position.set(rx, y, rz);
      this.strandLeft.add(nl);
      this.strandRight.add(nr);

      const mid = new THREE.Vector3((lx + rx) / 2, y, (lz + rz) / 2);
      const dir = new THREE.Vector3(rx - lx, 0, rz - lz);
      const len = dir.length();
      dir.normalize();
      const rung = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, len * 0.88, 10),
        rungMat.clone()
      );
      rung.position.copy(mid);
      rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      const pair = new THREE.Group();
      pair.add(rung);
      pair.userData = { y: y };
      this.helixRoot.add(pair);
      this.basePairs.push(pair);
    }

    const tubeMat = backboneMat.clone();
    [leftPts, rightPts].forEach((pts, idx) => {
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), steps * 3, 0.055, 14, false),
        tubeMat
      );
      (idx === 0 ? this.strandLeft : this.strandRight).add(tube);
    });
  };

  DnaHelixIntro.prototype.onResize = function () {
    if (!this.renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  DnaHelixIntro.prototype.easeOutCubic = function (t) {
    return 1 - Math.pow(1 - t, 3);
  };

  DnaHelixIntro.prototype.drawFrame = function (p) {
    const t = this.easeOutCubic(p);
    const spin = p * Math.PI * 0.9;
    const unzip = Math.max(0, (p - 0.12) / 0.88);
    const unzipE = this.easeOutCubic(unzip);
    const fork = -3 + unzipE * 6.5;

    this.helixRoot.rotation.y = spin;
    this.strandLeft.position.x = -unzipE * 3.2;
    this.strandRight.position.x = unzipE * 3.2;
    const pull = t * 5.5;
    this.helixRoot.position.z = -pull;
    this.helixRoot.scale.setScalar(1 - t * 0.42);

    const fade = 1 - t * 0.92;
    this.basePairs.forEach((g) => {
      const open = g.userData.y > fork;
      g.visible = !open || unzipE < 0.95;
      g.children.forEach((m) => {
        if (m.material) m.material.opacity = 0.88 * fade;
      });
    });
    [this.strandLeft, this.strandRight].forEach((grp) => {
      grp.traverse((o) => {
        if (o.material && o.material.opacity !== undefined) {
          o.material.opacity = 0.9 * fade;
        }
      });
    });

    this.bokehGroup.rotation.z = spin * 0.08;
    this.bokehGroup.children.forEach((m, i) => {
      m.material.opacity = (0.06 + (i % 5) * 0.03) * (1 - t * 0.5);
    });

    const camZ = 6.8 + t * 16;
    this.camera.position.set(0.2 + Math.sin(spin * 0.5) * 0.4, 0.12 + t * 0.5, camZ);
    this.camera.lookAt(0, fork * 0.05, -pull * 0.3);
    this.renderer.render(this.scene, this.camera);
  };

  DnaHelixIntro.prototype.frame = function (now) {
    if (!this.running || !this.renderer) return;
    if (!this.startTime) this.startTime = now;
    const p = Math.min(1, (now - this.startTime) / this.duration);
    this.drawFrame(p);
    if (p < 1) this.raf = requestAnimationFrame((n) => this.frame(n));
    else {
      this.running = false;
      if (this.onComplete) this.onComplete();
    }
  };

  DnaHelixIntro.prototype.start = function () {
    if (!this.renderer) {
      if (this.onComplete) this.onComplete();
      return;
    }
    this.running = true;
    this.startTime = 0;
    this.raf = requestAnimationFrame((n) => this.frame(n));
  };

  DnaHelixIntro.prototype.stop = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.renderer) this.renderer.dispose();
  };

  global.DnaHelixIntro = DnaHelixIntro;
})(window);