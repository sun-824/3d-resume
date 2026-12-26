import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

// 程序化户外天空环境（IBL），复刻原版 env.hdr 的色调分布：
// 蓝色天顶 → 明亮微暖的地平线 → 偏暗蓝绿地面，外加一轮暖色太阳高光。
// 冷色环境光压住肤色的橙、让头发保持深棕；不依赖任何外部 HDR 文件。
function buildSkyEnvScene() {
  const scene = new THREE.Scene()

  // 天空渐变球（内侧）：颜色取自原 HDR 各高度带的平均色调
  const skyGeo = new THREE.SphereGeometry(50, 32, 32)
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE.Color(0.17, 0.4, 0.78) }, // 天顶深蓝（原 HDR 实测中位）
      uHorizon: { value: new THREE.Color(0.51, 0.69, 0.8) }, // 地平线（原 HDR 实测中位）
      uGround: { value: new THREE.Color(0.1, 0.21, 0.36) }, // 地面偏暗蓝绿（原 HDR 实测中位）
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vDir;
      void main() {
        float h = vDir.y;
        vec3 col = h > 0.0
          ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(uHorizon, uGround, pow(clamp(-h, 0.0, 1.0), 0.6));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
  scene.add(new THREE.Mesh(skyGeo, skyMat))

  // 暖色太阳：原 HDR 实测太阳在右前方、地平线略上方（u≈0.60, v≈0.51），
  // 核心极亮且偏红橙，周围有大面积暖辉光（x 0.51–0.74, y 0.31–0.62）。
  // 用「大辉光盘 + 小亮核」两层复刻：辉光给脸右侧暖意，亮核给头发/皮衣高光与轮廓光。
  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(17, 32),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 1.35, 0.72) })
  )
  glow.position.set(32, 5, 24)
  glow.lookAt(0, 0, 0)
  scene.add(glow)

  const sun = new THREE.Mesh(
    new THREE.CircleGeometry(3.6, 32),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(26, 11, 3.4) })
  )
  sun.position.set(32, 5, 24)
  sun.lookAt(0, 0, 0)
  scene.add(sun)

  // 地平线附近的柔和亮带（天空最亮带），让侧面受光通透
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(46, 46, 10, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.35, 0.5, 0.75),
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  )
  band.position.y = 3
  scene.add(band)

  return scene
}

export default function Env({ intensity }: { intensity: number }) {
  const scene = useThree((s) => s.scene)
  const gl = useThree((s) => s.gl)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const envScene = buildSkyEnvScene()
    const rt = pmrem.fromScene(envScene, 0.04)
    scene.environment = rt.texture
    return () => {
      scene.environment = null
      rt.dispose()
      pmrem.dispose()
    }
  }, [scene, gl])

  useEffect(() => {
    scene.environmentIntensity = intensity
  }, [scene, intensity])

  return null
}
