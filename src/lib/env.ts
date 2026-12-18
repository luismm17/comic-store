import "server-only";
import { z } from "zod";

/**
 * Validação das variáveis de ambiente do servidor.
 * Se faltar alguma ou tiver formato inválido, a aplicação falha logo
 * no arranque com uma mensagem clara, em vez de falhar mais tarde
 * num sítio difícil de diagnosticar.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: z.url(),
  NEXT_PUBLIC_APP_URL: z.url(),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "❌ Variáveis de ambiente inválidas:",
    z.flattenError(parsed.error).fieldErrors,
  );
  throw new Error("Variáveis de ambiente inválidas. Verifica o ficheiro .env.");
}

export const env = parsed.data;
