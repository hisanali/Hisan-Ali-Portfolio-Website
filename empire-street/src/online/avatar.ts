import {castLook} from '../gfx/market-cast';
import * as THREE from 'three';
import { CharacterRenderer, PLAYER_LOOK, type Look } from '../gfx/characters';

export const OUTFITS = {
  courier: { name: 'Courier', color: '#34887b', paper: '#d6ece4' },
  varsity: { name: 'Varsity', color: '#235254', paper: '#e2eee6' },
  bistro: { name: 'Bistro', color: '#9c6928', paper: '#f4e7b9' },
  midnight: { name: 'Midnight', color: '#635590', paper: '#e9e2f4' },
};
export type Outfit = keyof typeof OUTFITS;
export interface Profile {
  name: string;
  gender: 'male' | 'female';
  outfit: Outfit;
}

export function avatarLook(profile: Profile): Look {
  const female = profile.gender === 'female';
  const index={courier:0,varsity:1,bistro:2,midnight:3}[profile.outfit]+(female?4:0);
  const base: Look = { ...PLAYER_LOOK, costume:profile.outfit, hairStyle: female ? 1 : 5, hat: 'none', bag: 0, ...castLook(index) };
  switch (profile.outfit) {
    case 'courier':
      return {
        ...base,
        attire: 'knit', shirt: 0x2f9989,
        pants: 0x263c48,
        bag: 0xe5a944,
        hat: 'cap',
        hatColor: 0x286c62,
        hairStyle: female ? 2 : 0,
      };
    case 'varsity':
      return { ...base, woodland:true,hairStyle:4,attire: 'hoodie', shirt: 0x235254, pants: 0x405774, sleeves: true, shoes: 0xffeaca };
    case 'bistro':
      return { ...base, shirt: 0xfff1d8, pants: 0x554439, apron: 0xc58d3b, hairStyle: female ? 3 : 4 };
    case 'midnight':
      return {
        ...base,
        shirt: 0x584872,
        pants: 0x333245,
        hat: 'tie',
        hatColor: 0xf2ca6a,
        skirt: female ? 0x443c5c : 0,
        sleeves: true,
      };
  }
}

// All four portraits use the same meshes, materials and wardrobe as the street.
export function wardrobePhotos(gender: Profile['gender']): Record<string, string> {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(180, 196);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff7ec, 0xf0dece, 2.1));
  const light = new THREE.DirectionalLight(0xffefd6, 2.1);
  light.position.set(-2, 4, 3);
  scene.add(light);
  const camera = new THREE.OrthographicCamera(-0.99, 0.99, 1.08, -1.08, 0.1, 20);
  camera.position.set(1.25, 1.48, 4.2);
  camera.lookAt(0, 0.84, 0);
  const chars = new CharacterRenderer(scene, 1);
  const photos: Record<string, string> = {};
  for (const outfit of Object.keys(OUTFITS) as Outfit[]) {
    chars.begin();
    chars.draw(0, 0, 0, -0.04, avatarLook({ name: '', gender, outfit }), {
      phase: 0.8,
      stride: 0.18,
      carrying: false,
      sitting: false,
      hop: 0,
    });
    chars.end();
    renderer.render(scene, camera);
    photos[outfit] = renderer.domElement.toDataURL();
  }
  scene.traverse((obj) => {
    if (obj instanceof THREE.InstancedMesh) {
      obj.geometry.dispose();
      obj.dispose();
    }
  });
  renderer.dispose();
  renderer.forceContextLoss();
  return photos;
}
