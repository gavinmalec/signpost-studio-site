/**
 * Reads a secret on the server. On Cloudflare the Worker passes its bindings (Lovable
 * Secrets) to fetch(); src/server.ts keeps them here. In local dev, process.env is used.
 * Never import this from browser code.
 */
type Env = Record<string, unknown>;

export function rememberWorkerEnv(env: unknown) {
  if (env && typeof env === "object")
    (globalThis as { __workerEnv?: Env }).__workerEnv = env as Env;
}

export function getSecret(name: string): string | undefined {
  const fromWorker = (globalThis as { __workerEnv?: Env }).__workerEnv?.[name];
  if (typeof fromWorker === "string" && fromWorker) return fromWorker;
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const fromProcess = proc?.env?.[name];
  return fromProcess || undefined;
}
