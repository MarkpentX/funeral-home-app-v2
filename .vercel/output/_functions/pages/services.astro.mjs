import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$ServiceItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ServiceItem;
  const { title, picture } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "CardWithModal", null, { "client:only": "react", "title": title, "picture": picture, "client:component-hydration": "only", "client:component-path": "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/CardWithModal.jsx", "client:component-export": "default" })}`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/ServiceItem.astro", void 0);

const prerender = false;
const $$Services = createComponent(($$result, $$props, $$slots) => {
  const services = [
    {
      title: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0430 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service1.png"
    },
    {
      title: "\u041C\u0435\u043C\u043E\u0440\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service2.png"
    },
    {
      title: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C \u0421\u0412\u041E \u0438 \u0431\u043E\u0435\u0432\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service3.png"
    },
    {
      title: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0434\u043B\u044F \u0432\u0435\u0442\u0435\u0440\u0430\u043D\u0430 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service4.png"
    },
    {
      title: "\u041E\u0431\u043B\u0438\u0446\u043E\u0432\u043A\u0430 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service5.png"
    },
    {
      title: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u0438\u0437 \u0433\u0440\u0430\u043D\u0438\u0442\u0430 \u043E\u043F\u0442\u043E\u043C \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service6.png"
    },
    {
      title: "\u0420\u0435\u0441\u0442\u0430\u0432\u0440\u0430\u0446\u0438\u044F \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0432 \u041B\u0438\u043F\u0435\u0446\u043A, \u0422\u0430\u043C\u0431\u043E\u0432, \u042F\u0440\u043E\u0441\u043B\u0430\u0432\u043B\u044C, \u0420\u044F\u0437\u0430\u043D\u044C, \u041A\u0430\u043B\u0443\u0433\u0430, \u041A\u0430\u0437\u0430\u043D\u044C, \u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434",
      picture: "/imgs/service7.png"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "data-astro-cid-ucd2ps2b": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 data-astro-cid-ucd2ps2b>Услуги</h1> <section data-astro-cid-ucd2ps2b> ${services.map((item) => renderTemplate`${renderComponent($$result2, "ServiceItem", $$ServiceItem, { "title": item.title, "picture": item.picture, "data-astro-cid-ucd2ps2b": true })}`)} </section> ` })} `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/services.astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/services.astro";
const $$url = "/services";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Services,
    file: $$file,
    prerender,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
