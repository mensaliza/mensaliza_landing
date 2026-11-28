import { OG_SIZE, renderBlogOgImage } from "@/lib/blog-og";

export const alt = "Mensaliza para professores de tênis e beach tennis";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Share card for the Instagram/WhatsApp link previews of the tennis page. */
export default async function Image() {
  return renderBlogOgImage({
    title: "Você dá aula. O Mensaliza cobra seus alunos.",
    label: "Tênis e beach tennis",
    footer: "mensaliza.com/professores-de-tenis",
    titleSize: 62,
  });
}
