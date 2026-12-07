import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                const materials = Array.isArray(mesh.material)
                  ? mesh.material
                  : [mesh.material];
                const hsl = { h: 0, s: 0, l: 0 };

                materials.forEach((mat: any) => {
                  if (!mat) return;
                  if (mat.color instanceof THREE.Color) {
                    mat.color.getHSL(hsl);
                    if (hsl.s > 0.12 && hsl.h >= 0.58 && hsl.h <= 0.92) {
                      mat.color.setHSL(0.08, 0.06, Math.min(hsl.l, 0.45));
                    }
                  }
                  if (mat.emissive instanceof THREE.Color) {
                    mat.emissive.getHSL(hsl);
                    if (hsl.s > 0.1 && hsl.h >= 0.58 && hsl.h <= 0.92) {
                      mat.emissive.setHSL(0.08, 0.08, hsl.l);
                    }
                  }
                });
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
