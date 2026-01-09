import SwaggerParser from '@apidevtools/swagger-parser';

export async function parseSpec(specPath: string) {
  const api = await SwaggerParser.dereference(specPath);

  return {
    title: api.info.title,
    version: api.info.version || 'v1',
    paths: api.paths
  };
}
