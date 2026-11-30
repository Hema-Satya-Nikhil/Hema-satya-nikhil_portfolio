const hero = document.querySelector('.hero');
const canvas = document.querySelector('#heroThreeScene');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reactiveButtons = document.querySelectorAll(
    '.cta-primary, .cta-secondary, #contact a[href^="mailto"], #contact a:not([href^="mailto"])'
);

reactiveButtons.forEach((button) => {
    button.addEventListener('pointermove', (event) => {
        const bounds = button.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        button.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
        button.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    });
});

if (hero && canvas && !reduceMotion && 'ResizeObserver' in window) {
    import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js')
        .then((THREE) => {
            let renderer;
            try {
                renderer = new THREE.WebGLRenderer({
                    canvas,
                    alpha: true,
                    antialias: true,
                    powerPreference: 'low-power'
                });
            } catch (error) {
                console.warn('Three.js effects are unavailable; the CSS glass styling remains active.', error);
                return;
            }

            const scene = new THREE.Scene();
            const camera = new THREE.OrthographicCamera(0, 1, 1, 0, 0.1, 100);
            camera.position.z = 10;

            const vertexShader = `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `;

            const backgroundMaterial = new THREE.ShaderMaterial({
                transparent: true,
                depthWrite: false,
                uniforms: {
                    uResolution: { value: new THREE.Vector2(1, 1) },
                    uPointer: { value: new THREE.Vector2(-2, -2) },
                    uTime: { value: 0 }
                },
                vertexShader,
                fragmentShader: `
                    uniform vec2 uResolution;
                    uniform vec2 uPointer;
                    uniform float uTime;
                    varying vec2 vUv;

                    void main() {
                        vec2 scaledDelta = (vUv - uPointer) * vec2(uResolution.x / uResolution.y, 1.0);
                        float distanceToPointer = length(scaledDelta);
                        float glow = exp(-distanceToPointer * 5.0);
                        float ripple = sin(distanceToPointer * 38.0 - uTime * 2.2)
                            * exp(-distanceToPointer * 4.0);
                        float alpha = (glow * 0.035 + max(ripple, 0.0) * 0.012);
                        gl_FragColor = vec4(vec3(0.16, 0.16, 0.15), alpha);
                    }
                `
            });
            const background = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backgroundMaterial);
            background.position.z = -5;
            scene.add(background);

            const buttonMeshes = Array.from(hero.querySelectorAll('.cta-primary, .cta-secondary')).map((button) => {
                const material = new THREE.ShaderMaterial({
                    transparent: true,
                    depthTest: false,
                    depthWrite: false,
                    uniforms: {
                        uSize: { value: new THREE.Vector2(1, 1) },
                        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
                        uColor: {
                            value: new THREE.Color(button.classList.contains('cta-primary') ? '#171717' : '#92928c')
                        },
                        uHover: { value: 0 },
                        uTime: { value: 0 }
                    },
                    vertexShader,
                    fragmentShader: `
                        uniform vec2 uSize;
                        uniform vec2 uPointer;
                        uniform vec3 uColor;
                        uniform float uHover;
                        uniform float uTime;
                        varying vec2 vUv;

                        float roundedBox(vec2 point, vec2 halfSize, float radius) {
                            vec2 q = abs(point) - (halfSize - vec2(radius));
                            return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
                        }

                        void main() {
                            vec2 point = (vUv - 0.5) * uSize;
                            float shape = roundedBox(point, uSize * 0.5, 14.0);
                            float coverage = 1.0 - smoothstep(-1.0, 1.0, shape);
                            float edge = 1.0 - smoothstep(0.0, 1.5, abs(shape));
                            vec2 pointerDelta = (vUv - uPointer) * vec2(uSize.x / uSize.y, 1.0);
                            float glint = exp(-dot(pointerDelta, pointerDelta) * 36.0) * (0.08 + uHover * 0.18);
                            float sweep = exp(-pow(vUv.x - fract(uTime * 0.08), 2.0) * 180.0)
                                * (0.02 + uHover * 0.04);
                            vec3 color = uColor + vec3(edge * 0.14 + glint + sweep);
                            float alpha = coverage * (0.12 + edge * 0.2 + glint * 0.35 + sweep);
                            gl_FragColor = vec4(color, alpha);
                        }
                    `
                });
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
                mesh.renderOrder = 1;
                scene.add(mesh);

                button.addEventListener('pointerenter', () => {
                    material.uniforms.uHover.value = 1;
                });
                button.addEventListener('pointerleave', () => {
                    material.uniforms.uHover.value = 0;
                });
                button.addEventListener('pointermove', (event) => {
                    const bounds = button.getBoundingClientRect();
                    if (!bounds.width || !bounds.height) return;
                    material.uniforms.uPointer.value.set(
                        (event.clientX - bounds.left) / bounds.width,
                        1 - (event.clientY - bounds.top) / bounds.height
                    );
                });

                return { button, mesh, material };
            });

            const targetPointer = new THREE.Vector2(-2, -2);
            const currentPointer = new THREE.Vector2(-2, -2);
            let isVisible = true;
            let frameId = 0;

            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
            renderer.setClearColor(0x000000, 0);

            const layoutScene = () => {
                const width = hero.clientWidth;
                const height = hero.clientHeight;
                if (!width || !height) return;

                renderer.setSize(width, height, false);
                camera.left = 0;
                camera.right = width;
                camera.top = height;
                camera.bottom = 0;
                camera.updateProjectionMatrix();

                background.scale.set(width, height, 1);
                background.position.set(width / 2, height / 2, -5);
                backgroundMaterial.uniforms.uResolution.value.set(width, height);

                const heroBounds = hero.getBoundingClientRect();
                buttonMeshes.forEach(({ button, mesh, material }) => {
                    const bounds = button.getBoundingClientRect();
                    mesh.position.set(
                        bounds.left - heroBounds.left + bounds.width / 2,
                        height - (bounds.top - heroBounds.top + bounds.height / 2),
                        0
                    );
                    mesh.scale.set(bounds.width, bounds.height, 1);
                    material.uniforms.uSize.value.set(bounds.width, bounds.height);
                });
            };

            const render = (time) => {
                frameId = 0;
                if (!isVisible || document.hidden) return;

                currentPointer.lerp(targetPointer, 0.12);
                backgroundMaterial.uniforms.uPointer.value.copy(currentPointer);
                backgroundMaterial.uniforms.uTime.value = time * 0.001;
                buttonMeshes.forEach(({ material }) => {
                    material.uniforms.uTime.value = time * 0.001;
                });
                renderer.render(scene, camera);
                frameId = window.requestAnimationFrame(render);
            };

            const startRendering = () => {
                if (isVisible && !document.hidden && !frameId) {
                    frameId = window.requestAnimationFrame(render);
                }
            };

            const stopRendering = () => {
                if (frameId) {
                    window.cancelAnimationFrame(frameId);
                    frameId = 0;
                }
            };

            hero.addEventListener('pointermove', (event) => {
                const bounds = hero.getBoundingClientRect();
                targetPointer.set(
                    (event.clientX - bounds.left) / bounds.width,
                    1 - (event.clientY - bounds.top) / bounds.height
                );
            });
            hero.addEventListener('pointerleave', () => targetPointer.set(-2, -2));

            const resizeObserver = new ResizeObserver(layoutScene);
            resizeObserver.observe(hero);
            const ctaContainer = hero.querySelector('.cta-container');
            if (ctaContainer) {
                resizeObserver.observe(ctaContainer);
                ctaContainer.addEventListener('transitionend', (event) => {
                    if (event.propertyName === 'transform') {
                        window.requestAnimationFrame(layoutScene);
                    }
                });
            }

            const intersectionObserver = new IntersectionObserver(([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible) startRendering();
                else stopRendering();
            });
            intersectionObserver.observe(hero);

            document.addEventListener('visibilitychange', () => {
                if (document.hidden) stopRendering();
                else startRendering();
            });

            layoutScene();
            startRendering();
        })
        .catch((error) => {
            console.warn('Three.js effects could not be loaded; the CSS glass styling remains active.', error);
        });
}
