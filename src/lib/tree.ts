/** Render a flat list of paths as an ASCII file tree (like `tree`). */

interface Node {
  name: string;
  children: Map<string, Node>;
}

export interface TreeLine {
  prefix: string;
  name: string;
  isDir: boolean;
  path: string;
}

export function toTreeLines(paths: string[]): TreeLine[] {
  const root: Node = { name: "", children: new Map() };
  for (const p of paths) {
    let node = root;
    for (const seg of p.split("/")) {
      if (!node.children.has(seg)) node.children.set(seg, { name: seg, children: new Map() });
      node = node.children.get(seg)!;
    }
  }

  const lines: TreeLine[] = [];
  const walk = (node: Node, prefix: string, base: string) => {
    // Directories first, then files; each alphabetically (byte order).
    const kids = [...node.children.values()].sort((a, b) => {
      const ad = a.children.size > 0, bd = b.children.size > 0;
      if (ad !== bd) return ad ? -1 : 1;
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
    kids.forEach((kid, i) => {
      const last = i === kids.length - 1;
      const isDir = kid.children.size > 0;
      const path = base ? `${base}/${kid.name}` : kid.name;
      lines.push({ prefix: prefix + (last ? "└── " : "├── "), name: isDir ? `${kid.name}/` : kid.name, isDir, path });
      if (isDir) walk(kid, prefix + (last ? "    " : "│   "), path);
    });
  };
  walk(root, "", "");
  return lines;
}
