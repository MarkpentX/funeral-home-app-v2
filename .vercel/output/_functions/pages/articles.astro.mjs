import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, r as renderTemplate, k as renderComponent } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
import 'clsx';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$ArticleItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ArticleItem;
  const { picture, title, name } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article${addAttribute(`window.location.href='/articles/${name}'`, "onclick")} data-astro-cid-cgmceoa6> <img${addAttribute(picture, "src")} alt="article-icon" data-astro-cid-cgmceoa6> <div class="cardContent" data-astro-cid-cgmceoa6> <p data-astro-cid-cgmceoa6>${title}</p> <a${addAttribute(`/articles/${name}`, "href")} data-astro-cid-cgmceoa6>Читать статью</a> </div> </article> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/ArticleItem.astro", void 0);

const $$Articles = createComponent(($$result, $$props, $$slots) => {
  const articles = [
    {
      title: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u0438\u0437 \u043C\u0430\u043D\u0441\u0443\u0440\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u0433\u0440\u0430\u043D\u0438\u0442\u0430. \u0412\u0438\u0434\u044B \u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438",
      picture: "/imgs/article1.jpg",
      name: "mansur-granite"
    },
    {
      title: "\u0420\u0430\u0437\u043C\u0435\u0440\u044B \u043E\u0433\u0440\u0430\u0434\u044B \u043D\u0430 \u043C\u043E\u0433\u0438\u043B\u0443: \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u044B, \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B",
      picture: "/imgs/article2.jpg",
      name: "grave-fence-sizes"
    },
    {
      title: "\u041B\u0430\u043C\u043F\u0430\u0434\u0430 \u043D\u0430 \u043C\u043E\u0433\u0438\u043B\u0443: \u0441\u0438\u043C\u0432\u043E\u043B\u0438\u043A\u0430, \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u0438 \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435",
      picture: "/imgs/article3.jpg",
      name: "grave-lamp"
    },
    {
      title: "\u0418\u0437 \u043A\u0430\u043A\u0438\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0441\u043E\u0441\u0442\u043E\u0438\u0442 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A",
      picture: "/imgs/article4.jpg",
      name: "monument-parts"
    },
    {
      title: "\u041D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0435 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u043D\u0430 \u043C\u043E\u0433\u0438\u043B\u0443",
      picture: "/imgs/article5.jpg",
      name: "beautiful-monuments"
    },
    {
      title: "\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u043D\u0430 \u043C\u043E\u0433\u0438\u043B\u0443: \u0432\u0438\u0434\u044B, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u0432\u044B\u0431\u043E\u0440\u0430 \u0438 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438",
      picture: "/imgs/article6.jpg",
      name: "modern-monuments"
    },
    {
      title: "\u041A\u0430\u043A \u0434\u0435\u043B\u0430\u0435\u0442\u0441\u044F \u043C\u0430\u043A\u0435\u0442 \u043C\u0435\u043C\u043E\u0440\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u0430",
      picture: "/imgs/article7.jpg",
      name: "memorial-layout"
    },
    {
      title: "\u041C\u043E\u0433\u0438\u043B\u044B \u0431\u0435\u0437 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0430: \u043A\u0430\u043A \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0442\u0435\u043F\u043B\u043E \u0432\u043E\u0441\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u0439",
      picture: "/imgs/article8.jpeg",
      name: "grave-without-monument"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "data-astro-cid-xvukugm6": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 data-astro-cid-xvukugm6>Статьи</h1> <section data-astro-cid-xvukugm6> ${articles.map((item) => renderTemplate`${renderComponent($$result2, "ArticleItem", $$ArticleItem, { "picture": item.picture, "title": item.title, "name": item.name, "data-astro-cid-xvukugm6": true })}`)} </section> ` })} `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/articles.astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/articles.astro";
const $$url = "/articles";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Articles,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
