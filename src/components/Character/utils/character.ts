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

                if (mesh.material) {
                  const materials = Array.isArray(mesh.material) 
                    ? mesh.material 
                    : [mesh.material];

                  materials.forEach((mat: THREE.Material) => {
                    const material = mat as THREE.MeshStandardMaterial;
                    
                    // CUTE BUMBLEBEE ROBOT PALETTE
                    const name = child.name.toLowerCase();
                    
                    // Body / Torso / Arms / Legs → Bright Bumblebee Yellow
                    if (name.includes("skin") || name.includes("body") || name.includes("torso") || name.includes("arm") || name.includes("leg") || name.includes("hand")) {
                      material.color.setHex(0xffcc00); // Bumblebee yellow
                      material.metalness = 0.6;
                      material.roughness = 0.3;
                    }
                    
                    // Hair / Head top → Black matte (helmet look)
                    else if (name.includes("hair") || name.includes("head")) {
                      material.color.setHex(0x1a1a1a); // Soft black
                      material.metalness = 0.4;
                      material.roughness = 0.5;
                    }
                    
                    // Eyes → Friendly glowing cyan-blue
                    else if (name.includes("eye") || name.includes("pupil") || name.includes("iris")) {
                      material.color.setHex(0x00e5ff); // Bright cyan
                      material.emissive.setHex(0x00e5ff);
                      material.emissiveIntensity = 1.5;
                      material.metalness = 0.8;
                      material.roughness = 0.1;
                    }
                    
                    // Screen / Light parts → Warm orange glow
                    else if (name.includes("screen") || name.includes("light") || name.includes("glow")) {
                      material.color.setHex(0xff9500); // Orange
                      material.emissive.setHex(0xff9500);
                      material.emissiveIntensity = 1.2;
                      material.metalness = 0.5;
                    }
                    
                    // Face → Lighter yellow (cute friendly face)
                    else if (name.includes("face") || name.includes("cheek") || name.includes("nose")) {
                      material.color.setHex(0xffdd44); // Lighter yellow
                      material.metalness = 0.3;
                      material.roughness = 0.4;
                    }
                    
                    // Default: Silver/chrome joints
                    else {
                      material.color.setHex(0xcccccc);
                      material.metalness = 0.9;
                      material.roughness = 0.2;
                    }

                    if ((material as any).precision) {
                      (material as any).precision = 'mediump';
                    }
                  });
                }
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