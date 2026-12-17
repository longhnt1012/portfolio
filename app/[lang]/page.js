import Portfolio from "../../components/Portfolio";
import { locales, content } from "../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <Portfolio c={content[lang]} />;
}
