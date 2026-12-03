import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const indexPath = path.join(root, "packages/ui/src/index.ts");
const exampleDir = path.join(root, "apps/example");

/** @type {Set<string>} */
const EXPLICIT_IGNORE = new Set([
  "PACKAGE_NAME",
  "CHART_COLORS",
  "iconSizes",
  "usePresence",
  "cn",
  "cva",
  "VariantProps",
  "Slot",
  "composeAsChild",
]);

const SUFFIX_IGNORE = /(?:Props|Variant|Status|Side)$/;

/**
 * @param {string} id
 */
function shouldInclude(id) {
  if (EXPLICIT_IGNORE.has(id)) {
    return false;
  }
  if (id === "toast") {
    return true;
  }
  if (!/^[A-Z]/.test(id)) {
    return false;
  }
  if (SUFFIX_IGNORE.test(id)) {
    return false;
  }
  return true;
}

/**
 * @param {string} source
 * @returns {Set<string>}
 */
function extractPublicValueExports(source) {
  /** @type {Set<string>} */
  const names = new Set();

  let body = source.replace(/export\s+type\s+\{[\s\S]*?\}\s+from\s+[^;]+;/g, "");
  body = body.replace(/^\s*export\s+type\s+.+$/gm, "");

  const constMatch = body.match(/export\s+const\s+(\w+)/);
  if (constMatch && shouldInclude(constMatch[1])) {
    names.add(constMatch[1]);
  }

  const exportBlocks = body.matchAll(/export\s*\{([\s\S]*?)\}\s+from/g);
  for (const match of exportBlocks) {
    const block = match[1];
    for (const part of block.split(",")) {
      const token = part.trim();
      if (!token) continue;
      if (/^type\s/.test(token)) {
        continue;
      }
      const named = token.replace(/^type\s+/, "").trim();
      const asParts = named.split(/\s+as\s+/);
      const id = asParts[asParts.length - 1].trim();
      if (id && shouldInclude(id)) {
        names.add(id);
      }
    }
  }

  return names;
}

/**
 * @param {string} dir
 * @returns {string[]}
 */
function listTsxFiles(dir) {
  /** @type {string[]} */
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "dist") continue;
      files.push(...listTsxFiles(full));
    } else if (entry.name.endsWith(".tsx")) {
      files.push(full);
    }
  }
  return files;
}

const indexSource = fs.readFileSync(indexPath, "utf8");
const required = [...extractPublicValueExports(indexSource)].sort();

const tsxFiles = listTsxFiles(exampleDir);
const corpus = tsxFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");

const missing = required.filter((name) => {
  const pattern = new RegExp(`\\b${name}\\b`);
  return !pattern.test(corpus);
});

if (missing.length > 0) {
  console.error("Catalog coverage missing in apps/example/**/*.tsx:");
  for (const name of missing) {
    console.error(`  - ${name}`);
  }
  process.exit(1);
}

console.log(`Catalog covers all ${required.length} public component exports.`);
process.exit(0);