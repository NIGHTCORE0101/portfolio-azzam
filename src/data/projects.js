import anvil from '../assets/anvil.png'
import backMainChar from '../assets/backmain-character.png'
import enemyr from '../assets/enemyr.png'
import itulah from '../assets/itulah.png'
import kapal from '../assets/kapal.png'
import m4 from '../assets/m4.png'
import mainChar from '../assets/main-character.png'
import paluGelas from '../assets/palu-gelas.png'
import pisang from '../assets/pisang.png'
import pisangDoang from '../assets/pisang-doang.png'
import untitled from '../assets/untitled.png'

export const projects = [
  // ===== GAME PROJECTS =====
  {
    id: 0,
    title: "Main Character",
    category: ["game", "character"],
    tags: ["Game Asset", "Character Design", "3D"],
    role: "Game Character Artist",
    year: "2024",
    description:
      "Main playable character design for a 3D action game. Full character model with rigging-ready topology, PBR textures, and multiple expression/pose variants.",
    thumb: mainChar,
  },
  {
    id: 1,
    title: "Enemy Character",
    category: ["game", "character"],
    tags: ["Enemy Design", "Game Asset", "3D"],
    role: "3D Character Artist",
    year: "2024",
    description:
      "Antagonist enemy character designed for a 3D game. Includes high-poly sculpt, game-ready retopology, and full texture set optimized for real-time rendering.",
    thumb: enemyr,
  },
  {
    id: 2,
    title: "Back Main Character",
    category: ["game", "character"],
    tags: ["Character Design", "Game Asset"],
    role: "3D Character Artist",
    year: "2024",
    description:
      "Back view and alternate angle of the main character design, showcasing the full costume detail, armor plating, and cape simulation setup.",
    thumb: backMainChar,
  },
  {
    id: 3,
    title: "M4 Weapon Model",
    category: ["game", "3d"],
    tags: ["Weapon Asset", "Hard Surface", "Game Ready"],
    role: "Hard Surface Artist",
    year: "2023",
    description:
      "High-fidelity M4 assault rifle model built for first-person shooter games. Includes full PBR texture set, LODs, and attachment socket setup.",
    thumb: m4,
  },
  {
    id: 4,
    title: "Kapal (Ship) Scene",
    category: ["game", "environment"],
    tags: ["Environment", "Naval", "3D Scene"],
    role: "Environment Artist",
    year: "2023",
    description:
      "A detailed ship environment scene built for a naval adventure game. Features modular deck assets, rigging details, and atmospheric lighting setup.",
    thumb: kapal,
  },
  // ===== 3D ART PROJECTS =====
  {
    id: 5,
    title: "Anvil",
    category: ["3d"],
    tags: ["Hard Surface", "Blender", "PBR"],
    role: "3D Modeler",
    year: "2024",
    description:
      "Stylized anvil prop model created in Blender. Showcases hard surface modeling techniques with hand-painted PBR textures and Marmoset Toolbag presentation render.",
    thumb: anvil,
  },
  {
    id: 6,
    title: "Palu Gelas",
    category: ["3d"],
    tags: ["Prop Design", "Blender", "Stylized"],
    role: "3D Prop Artist",
    year: "2024",
    description:
      "A stylized hammer and glass prop set. Designed as part of a fantasy tavern environment kit, with hand-crafted textures and optimized polygon count.",
    thumb: paluGelas,
  },
  {
    id: 7,
    title: "Pisang",
    category: ["3d"],
    tags: ["Organic", "Blender", "Stylized"],
    role: "3D Artist",
    year: "2023",
    description:
      "Stylized banana prop with subsurface scattering material. Created as a food asset for a mobile game environment, optimized for real-time rendering.",
    thumb: pisang,
  },
  {
    id: 8,
    title: "Pisang Doang",
    category: ["3d"],
    tags: ["Organic", "Blender", "Render Study"],
    role: "3D Artist",
    year: "2023",
    description:
      "Render study focusing on organic material shading and lighting. Explores different lighting setups and material properties for food visualization.",
    thumb: pisangDoang,
  },
  {
    id: 9,
    title: "Itulah",
    category: ["3d", "environment"],
    tags: ["3D Scene", "Blender", "Lighting"],
    role: "3D Artist",
    year: "2024",
    description:
      "A personal 3D scene exploration focusing on composition, lighting, and atmosphere. Built entirely in Blender with Cycles rendering.",
    thumb: itulah,
  },
  {
    id: 10,
    title: "Untitled Scene",
    category: ["3d"],
    tags: ["3D", "Blender", "Personal Work"],
    role: "3D Artist",
    year: "2024",
    description:
      "An experimental 3D piece exploring form, texture, and light. Part of a personal series of render studies pushing creative boundaries.",
    thumb: untitled,
  },
]

export const filters = ["all", "game", "3d", "environment", "character"]
