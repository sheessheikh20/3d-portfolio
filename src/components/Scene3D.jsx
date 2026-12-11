import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive Three.js background scene featuring a multi-layered geometric core,
 * orbital rings, satellite nodes, and a 3D starfield that reacts to pointer and scroll.
 */
export default function Scene3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050814, 0.045)

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 9)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const keyLight = new THREE.PointLight(0x38bdf8, 35, 30)
    keyLight.position.set(5, 4, 5)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x818cf8, 30, 30)
    rimLight.position.set(-5, -4, 3)
    scene.add(rimLight)

    const cursorLight = new THREE.PointLight(0x34d399, 18, 20)
    cursorLight.position.set(0, 0, 4)
    scene.add(cursorLight)

    // Main 3D Sculpture Group
    const coreGroup = new THREE.Group()
    coreGroup.position.set(2.2, 0, 0)
    scene.add(coreGroup)

    // Inner glowing crystal
    const innerGeo = new THREE.IcosahedronGeometry(1.35, 1)
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.85,
      flatShading: true,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    coreGroup.add(innerMesh)

    // Outer wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(1.75, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    coreGroup.add(wireMesh)

    // Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.45, 0.018, 16, 120)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.55,
    })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.x = Math.PI / 3
    coreGroup.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(2.95, 0.014, 16, 120)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.35,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.y = Math.PI / 2.5
    coreGroup.add(ring2)

    // Orbiting Satellite Nodes
    const satellites = []
    const satGeo = new THREE.OctahedronGeometry(0.11, 0)
    const satColors = [0x38bdf8, 0x818cf8, 0x34d399, 0xf472b6]
    for (let i = 0; i < 6; i++) {
      const satMat = new THREE.MeshStandardMaterial({
        color: satColors[i % satColors.length],
        emissive: satColors[i % satColors.length],
        emissiveIntensity: 0.8,
      })
      const sat = new THREE.Mesh(satGeo, satMat)
      const angle = (i / 6) * Math.PI * 2
      const radius = 2.45 + (i % 2) * 0.5
      sat.userData = { angle, radius, speed: 0.35 + i * 0.08, yAmp: 0.4 + (i % 3) * 0.2 }
      coreGroup.add(sat)
      satellites.push(sat)
    }

    // 3D Starfield Particles
    const particleCount = 1400
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0x34d399),
      new THREE.Color(0xe2e8f0),
    ]

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4

      const col = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Pointer & Scroll State
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let scrollProgress = 0

    const onPointerMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let frameId = 0

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      mouse.x += (mouse.targetX - mouse.x) * 0.06
      mouse.y += (mouse.targetY - mouse.y) * 0.06

      // Smoothly move core based on scroll & screen width
      const isNarrow = window.innerWidth < 900
      const baseX = isNarrow ? 0 : 2.1 - scrollProgress * 4.2
      const baseY = isNarrow ? 1.1 : Math.sin(scrollProgress * Math.PI) * 0.5
      coreGroup.position.x += (baseX - coreGroup.position.x) * 0.05
      coreGroup.position.y += (baseY - coreGroup.position.y) * 0.05

      coreGroup.rotation.y = elapsed * 0.22 + mouse.x * 0.55 + scrollProgress * 2.2
      coreGroup.rotation.x = mouse.y * 0.35 + scrollProgress * 0.8

      innerMesh.rotation.z = -elapsed * 0.18
      wireMesh.rotation.y = -elapsed * 0.14
      const pulse = 1 + Math.sin(elapsed * 2) * 0.03
      wireMesh.scale.set(pulse, pulse, pulse)

      ring1.rotation.z = elapsed * 0.28
      ring2.rotation.x = elapsed * 0.22

      satellites.forEach((sat) => {
        const { angle, radius, speed, yAmp } = sat.userData
        const a = angle + elapsed * speed
        sat.position.set(
          Math.cos(a) * radius,
          Math.sin(a * 1.5) * yAmp,
          Math.sin(a) * radius
        )
        sat.rotation.x += 0.02
        sat.rotation.y += 0.02
      })

      cursorLight.position.x = mouse.x * 5
      cursorLight.position.y = mouse.y * 4

      particles.rotation.y = elapsed * 0.02 + mouse.x * 0.05
      particles.rotation.x = mouse.y * 0.04 - scrollProgress * 0.25

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="scene-canvas" aria-hidden="true" />
}
