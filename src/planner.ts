export function planGeneration(parsed: any) {
  const outputDir = `tests/api/${parsed.title}_${parsed.version}`.replace(/\s+/g, '_');

  const endpoints = [];

  for (const path in parsed.paths) {
    for (const method in parsed.paths[path]) {
      endpoints.push({
        path,
        method,
        operation: parsed.paths[path][method]
      });
    }
  }

  return { outputDir, endpoints };
}
