import OpenAI from 'openai';

const useAzure = !!process.env.AZURE_OPENAI_ENDPOINT;

const client = useAzure
  ? new OpenAI({
      apiKey: process.env.AZURE_OPENAI_API_KEY!,
      baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}`,
      defaultQuery: { 'api-version': process.env.AZURE_OPENAI_API_VERSION },
      defaultHeaders: { 'api-key': process.env.AZURE_OPENAI_API_KEY }
    })
  : new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!
    });

export async function generateTests(plan: any) {
  const files = [];

  for (const ep of plan.endpoints) {
    const prompt = buildPrompt(ep);

    const aiOutput = await callLLM(prompt);

    files.push({
      path: `${plan.outputDir}/${ep.method}-${ep.path
        .replace(/[\/{}]/g, '_')
        .toLowerCase()}.spec.ts`,
      content: aiOutput
    });
  }

  return files;
}

async function callLLM(prompt: string): Promise<string> {
  const response = await client.chat.completions.create({
    model: useAzure
      ? process.env.AZURE_OPENAI_DEPLOYMENT!
      : process.env.OPENAI_MODEL || 'gpt-4.1-mini',
    temperature: 0,                // 🔒 deterministic
    max_tokens: 800,
    messages: [
      {
        role: 'system',
        content: `
You are a STRICT code generator.

Rules:
- Output ONLY valid TypeScript code
- Follow the provided Playwright framework
- Do NOT explain anything
- Do NOT add helpers, imports, or comments
- Do NOT modify existing structure
        `.trim()
      },
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  return response.choices[0].message.content!.trim();
}

function buildPrompt(endpoint: any) {
  return `
Generate a Playwright API test using the EXISTING framework templates.

Endpoint:
- Path: ${endpoint.path}
- Method: ${endpoint.method.toUpperCase()}
- Expected status: 200

Rules:
- Use getApiContext()
- Use existing request + assertion pattern
- One test only
- Output code ONLY

Framework template:
import { test, expect } from '@playwright/test';
<PASTE YOUR TEMPLATE HERE>

Fill the placeholders correctly.
`.trim();
}
