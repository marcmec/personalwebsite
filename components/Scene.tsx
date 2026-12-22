'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

export interface SceneModel {
  path: string
  /** Direção de onde a câmera olha para o centro do modelo. */
  view: [x: number, y: number, z: number]
  /** Fração da altura a manter. A sala de aula é fechada: o corte remove o teto e revela o interior. */
  cutAt?: number
}

interface SceneProps {
  model: SceneModel
  label: string
  hint: string
  errorText: string
}

type Status = 'loading' | 'ready' | 'error'

/** O JavaScript não libera memória da GPU sozinho: geometrias, materiais e texturas precisam de dispose(). */
function disposeModel(root: THREE.Object3D) {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return
    node.geometry.dispose()
    const materials: THREE.Material[] = Array.isArray(node.material) ? node.material : [node.material]
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) value.dispose()
      }
      material.dispose()
    }
  })
}

export default function Scene({ model: { path, view, cutAt }, label, hint, errorText }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [viewX, viewY, viewZ] = view
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      // Sem WebGL a página continua útil: só a cena vira uma mensagem.
      queueMicrotask(() => setStatus('error'))
      return
    }

    // O navegador pode tomar o contexto WebGL de volta quando falta memória de vídeo.
    const onContextLost = () => setStatus('error')
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)

    let disposed = false
    let model: THREE.Object3D | null = null

    // Acima de 2 o ganho visual é imperceptível e o custo por quadro cresce ao quadrado.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.add(new THREE.AmbientLight(0xffffff, 1.8))
    const sun = new THREE.DirectionalLight(0xffffff, 2.5)
    sun.position.set(5, 8, 6)
    scene.add(sun)

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(viewX, viewY, viewZ)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enableZoom = false
    controls.enablePan = false
    controls.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    controls.autoRotateSpeed = 0.8
    // No celular, o gesto vertical continua rolando a página; só o horizontal gira o modelo.
    renderer.domElement.style.touchAction = 'pan-y'

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = container
      if (!width || !height) return
      camera.aspect = width / height
      // Com o modelo normalizado para raio 1, esta distância o enquadra em qualquer proporção.
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2)
      const narrowest = Math.min(halfFov, Math.atan(Math.tan(halfFov) * camera.aspect))
      camera.position.setLength(0.92 / Math.sin(narrowest))
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    // Fora da tela não há por que gastar bateria desenhando.
    const visibility = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(
        entry.isIntersecting
          ? () => {
              controls.update()
              renderer.render(scene, camera)
            }
          : null,
      )
    })
    visibility.observe(container)

    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(
      path,
      (gltf) => {
        if (disposed) {
          disposeModel(gltf.scene)
          return
        }
        // Cada modelo vem em uma escala: centraliza e normaliza pela esfera que o envolve.
        const box = new THREE.Box3().setFromObject(gltf.scene)
        if (cutAt !== undefined) box.max.y = THREE.MathUtils.lerp(box.min.y, box.max.y, cutAt)
        const sphere = box.getBoundingSphere(new THREE.Sphere())
        if (cutAt !== undefined) {
          const ceiling = (box.max.y - sphere.center.y) / sphere.radius
          renderer.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, -1, 0), ceiling)]
        }
        const pivot = new THREE.Group()
        gltf.scene.position.sub(sphere.center)
        pivot.add(gltf.scene)
        pivot.scale.setScalar(1 / sphere.radius)
        scene.add(pivot)
        model = pivot
        setStatus('ready')
      },
      undefined,
      () => {
        if (!disposed) setStatus('error')
      },
    )

    return () => {
      disposed = true
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.setAnimationLoop(null)
      visibility.disconnect()
      resizeObserver.disconnect()
      controls.dispose()
      if (model) disposeModel(model)
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [path, viewX, viewY, viewZ, cutAt])

  return (
    <figure className="w-full min-w-0" data-scene={status}>
      <div
        ref={containerRef}
        role="img"
        aria-label={label}
        className={`h-80 w-full cursor-grab transition-opacity duration-500 active:cursor-grabbing sm:h-112 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <figcaption className="text-center text-sm text-muted">{status === 'error' ? errorText : hint}</figcaption>
    </figure>
  )
}
