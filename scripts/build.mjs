import { cpSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDirectory = join(projectRoot, "_site");

mkdirSync(outputDirectory, { recursive: true });

for (const file of ["index.html", "accessories.html", "laptop-repair.html", "software-installation.html", "favicon.svg"]) {
    cpSync(join(projectRoot, file), join(outputDirectory, file));
}

cpSync(join(projectRoot, "assets"), join(outputDirectory, "assets"), { recursive: true });
cpSync(join(projectRoot, "dist"), join(outputDirectory, "dist"), { recursive: true });
