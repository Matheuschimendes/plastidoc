import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

const envPath = new URL("../.env.local", import.meta.url);
const existing = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";

if (/^\s*(DEMO_AUTH_EMAIL|DEMO_AUTH_PASSWORD_HASH|AUTH_SECRET)\s*=/m.test(existing)) {
  console.log("O acesso já está configurado em .env.local. Nenhuma credencial foi alterada.");
  process.exit(0);
}

let muted = false;
const output = new Writable({
  write(chunk, encoding, callback) {
    if (!muted) process.stdout.write(chunk, encoding);
    callback();
  },
});
const prompt = createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY) });

try {
  const email = (await prompt.question("E-mail [admin@plastidoc.com.br]: ")).trim().toLowerCase() || "admin@plastidoc.com.br";
  process.stdout.write("Senha de demonstração (mínimo 12 caracteres; entrada oculta): ");
  muted = true;
  const password = await prompt.question("");
  muted = false;
  process.stdout.write("\n");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("Informe um e-mail válido.");
  }
  if (password.length < 12 || password.length > 128) {
    throw new Error("A senha deve ter entre 12 e 128 caracteres.");
  }

  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64, {
    N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024,
  }).toString("hex");
  const separator = existing && !existing.endsWith("\n") ? "\n" : "";
  writeFileSync(envPath, `${existing}${separator}DEMO_AUTH_EMAIL=${email}\nDEMO_AUTH_PASSWORD_HASH=${salt}:${hash}\nAUTH_SECRET=${randomBytes(48).toString("hex")}\n`, { mode: 0o600 });
  chmodSync(envPath, 0o600);
  console.log("Acesso de demonstração configurado. Reinicie o servidor para carregar as credenciais.");
} catch (error) {
  muted = false;
  console.error(error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
}
