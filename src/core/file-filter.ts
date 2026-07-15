export function filterSourceFiles(paths: string[]): string[] {
  return paths.filter((filePath) => {
    if (!filePath.endsWith(".ts")) return false;

    const segments = filePath.split("/");
    if (segments.includes("node_modules")) return false;
    if (segments.includes("dist")) return false;
    if (segments.includes("build")) return false;
    if (segments.includes("test")) return false;
    if (segments.includes("tests")) return false;

    if (filePath.endsWith(".test.ts")) return false;
    if (filePath.endsWith(".spec.ts")) return false;
    if (filePath.endsWith(".d.ts")) return false;

    const filename = segments[segments.length - 1];
    if (filename.endsWith(".config.ts")) return false;
    if (filename.endsWith(".conf.ts")) return false;

    return true;
  });
}
