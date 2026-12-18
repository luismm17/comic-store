import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold text-terracotta">{t("title")}</h1>
      <p className="text-lg text-green">{t("subtitle")}</p>
    </main>
  );
}
