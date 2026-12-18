import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Corre em todas as rotas exceto: API, admin (só em PT), ficheiros
  // internos do Next.js/Vercel e ficheiros estáticos (qualquer coisa com ".").
  matcher: "/((?!api|admin|_next|_vercel|.*\\..*).*)",
};
