import fs from 'fs';

const gltf = JSON.parse(fs.readFileSync('./public/scooterModel/scene.gltf', 'utf8'));

let out = "MATERIALS:\n";
gltf.materials?.forEach((m, i) => { out += `[${i}] ${m.name}\n`; });

out += "\nMESHES:\n";
gltf.meshes?.forEach((m, i) => {
  out += `[${i}] ${m.name}\n`;
  m.primitives.forEach((p, j) => {
     out += `  Primitive ${j} - Material Index: ${p.material}\n`;
  });
});

fs.writeFileSync('gltf_info.txt', out);
