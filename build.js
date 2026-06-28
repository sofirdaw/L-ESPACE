const fs = require("fs");
const path = require("path");

const root = __dirname;
const dist = path.join(root, "dist");

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (fs.existsSync(dist)) {
  fs.rmSync(dist, { recursive: true, force: true });
}
fs.mkdirSync(dist);

for (const file of fs.readdirSync(root)) {
  if (file.endsWith(".html")) {
    fs.copyFileSync(path.join(root, file), path.join(dist, file));
  }
}

for (const dir of ["js", "css", "images"]) {
  copyRecursive(path.join(root, dir), path.join(dist, dir));
}

console.log("Build terminé → dist/");
