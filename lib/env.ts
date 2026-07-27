export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    const error = `Missing required environment variable: ${name}`;
    console.error(`[ENV] ${error}`);
    if (process.stderr?.write) {
      process.stderr.write(`[ENV] ERROR ${error}\n`);
    }
    throw new Error(error);
  }
  return value;
}
