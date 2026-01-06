import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Contacts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "data-astro-cid-qwfq4wri": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section data-astro-cid-qwfq4wri> <h1 data-astro-cid-qwfq4wri>Контакты в Липецк, Тамбов, Ярославль, Рязань, Калуга, Казань, Волгоград</h1> <div class="colorContainer" data-astro-cid-qwfq4wri> <dl data-astro-cid-qwfq4wri> <dt data-astro-cid-qwfq4wri>“Реквием в граните" в Липецк, Тамбов, Ярославль, Рязань, Калуга, Казань, Волгоград</dt> <dd data-astro-cid-qwfq4wri> <strong data-astro-cid-qwfq4wri>Заказ оформляется онлайн</strong> </dd> <dt data-astro-cid-qwfq4wri> <strong data-astro-cid-qwfq4wri>Телефон:</strong> </dt> <dd data-astro-cid-qwfq4wri> <a href="tel:+79137291914" data-astro-cid-qwfq4wri>+7 913 729 1914 </a> </dd> <dt data-astro-cid-qwfq4wri>Адрес:</dt> <dd data-astro-cid-qwfq4wri>г. Москва, ул. 2-я Мелитопольская, 12Ас1</dd> </dl> </div> </section> ` })} `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/contacts.astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/contacts.astro";
const $$url = "/contacts";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Contacts,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
