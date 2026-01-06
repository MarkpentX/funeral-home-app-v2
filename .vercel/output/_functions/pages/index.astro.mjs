import { e as createComponent, f as createAstro, m as maybeRenderHead, r as renderTemplate, k as renderComponent, h as addAttribute } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
import 'clsx';
/* empty css                                 */
import { $ as $$ExactlyToUs } from '../chunks/ExactlyToUs_C7L7kMrv.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro$1 = createAstro();
const $$WhyUsItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$WhyUsItem;
  const { title, description } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<li data-astro-cid-fat3vxn5> <h3 data-astro-cid-fat3vxn5>${title}</h3> <p data-astro-cid-fat3vxn5>${description}</p> </li> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/WhyUsItem.astro", void 0);

const $$WhyUs = createComponent(($$result, $$props, $$slots) => {
  const advantages = [
    { title: "\u041E\u0444\u0438\u0441\u044B \u0432 \u0447\u0435\u0440\u0442\u0435 \u0433\u043E\u0440\u043E\u0434\u0430", description: "\u0423\u0434\u043E\u0431\u043D\u043E \u0434\u043E\u0431\u0438\u0440\u0430\u0442\u044C\u0441\u044F \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043E\u043C \u0438 \u043D\u0430 \u0430\u0432\u0442\u043E. \u041D\u0435 \u043D\u0443\u0436\u043D\u043E \u0435\u0445\u0430\u0442\u044C \u0434\u0430\u043B\u0435\u043A\u043E \u043D\u0430 \u043A\u043B\u0430\u0434\u0431\u0438\u0449\u0435" },
    { title: "\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u043F\u043E \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0443", description: "\u041F\u043E\u043B\u043D\u043E\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0430 \u0432\u0441\u0435\u0445 \u044D\u0442\u0430\u043F\u0430\u0445" },
    { title: "\u041F\u0440\u044F\u043C\u044B\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0438\u0437 \u041A\u0430\u0440\u0435\u043B\u0438\u0438", description: "\u041D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0430\u043D\u0438\u0442 \u0438 \u043C\u0440\u0430\u043C\u043E\u0440 \u0441 \u043B\u0443\u0447\u0448\u0438\u0445 \u043C\u0435\u0441\u0442\u043E\u0440\u043E\u0436\u0434\u0435\u043D\u0438\u0439. \u041A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0434\u043E 1 \u043C\u043C" },
    { title: "10 \u043B\u0435\u0442 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0438 \u043D\u0430 \u043A\u0430\u043C\u0435\u043D\u044C", description: "\u0418 \u043D\u0430 \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0443 \u043D\u0430\u0434\u043F\u0438\u0441\u0435\u0439 \u0438 \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u043E\u0432" },
    { title: "\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E", description: "\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u0442\u0430\u0442 \u043C\u0430\u0441\u0442\u0435\u0440\u043E\u0432, \u0441\u043A\u043B\u0430\u0434 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0434\u0443\u043A\u0446\u0438\u0438, \u043E\u0442\u043B\u0430\u0436\u0435\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B" },
    { title: "2 \u0433\u043E\u0434\u0430 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0438 \u043D\u0430 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443", description: "\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u043D\u0442\u0430\u0436\u0430 \u2014 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0438 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430" },
    { title: "\u0413\u0438\u0431\u043A\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0430", description: "100%, \u0432 3 \u044D\u0442\u0430\u043F\u0430 \u0438\u043B\u0438 \u0440\u0430\u0441\u0441\u0440\u043E\u0447\u043A\u0430 6\u201312 \u043C\u0435\u0441\u044F\u0446\u0435\u0432" },
    { title: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E\u0435 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435", description: "\u0413\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043D\u0430 \u043D\u0430\u0448\u0435\u043C \u0441\u043A\u043B\u0430\u0434\u0435 \u0434\u043E \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438\u043B\u0438 \u0441\u0430\u043C\u043E\u0432\u044B\u0432\u043E\u0437\u0430" },
    { title: "\u0417\u0430\u043A\u0430\u0437 \u043E\u043D\u043B\u0430\u0439\u043D", description: "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0430\u0437\u0430 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E \u0431\u0435\u0437 \u043F\u043E\u0441\u0435\u0449\u0435\u043D\u0438\u044F \u043E\u0444\u0438\u0441\u0430" },
    { title: "\u0424\u043E\u0442\u043E- \u0438 \u0432\u0438\u0434\u0435\u043E\u043E\u0442\u0447\u0451\u0442\u044B", description: "\u041E\u0442\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u043C\u0441\u044F \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u043C \u044D\u0442\u0430\u043F\u0435" },
    { title: "\u041F\u0440\u043E\u0435\u043A\u0442 \u0437\u0430\u0445\u043E\u0440\u043E\u043D\u0435\u043D\u0438\u044F", description: "\u0420\u0430\u0437\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u043C \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043F\u043E\u0434 \u0432\u0430\u0448\u0438 \u043F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u044F" },
    { title: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0434\u043B\u044F \u0432\u043E\u0435\u043D\u043A\u043E\u043C\u0430\u0442\u0430", description: "\u041F\u043E\u043C\u043E\u0433\u0430\u0435\u043C \u0441 \u043F\u0430\u043A\u0435\u0442\u043E\u043C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0435\u043D\u0441\u0430\u0446\u0438\u0438 (\u0432\u0435\u0442\u0435\u0440\u0430\u043D\u044B \u0412\u041E\u0412 \u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0431\u043E\u0435\u0432\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439)" }
  ];
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-wwnj4t6a> <h2 data-astro-cid-wwnj4t6a>И ещё 12 преимуществ почему <br data-astro-cid-wwnj4t6a> выгодно заказать у нас</h2> <ul data-astro-cid-wwnj4t6a> ${advantages.map((item) => renderTemplate`${renderComponent($$result, "WhyUsItem", $$WhyUsItem, { "title": item.title, "description": item.description, "data-astro-cid-wwnj4t6a": true })}`)} </ul> </section> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/WhyUs.astro", void 0);

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-bbe6dxrz> <div data-astro-cid-bbe6dxrz> <article data-astro-cid-bbe6dxrz> <h1 data-astro-cid-bbe6dxrz>Памятник из гранита от производителя</h1> <p data-astro-cid-bbe6dxrz>Купить памятник онлайн — это выгодно, удобно <br data-astro-cid-bbe6dxrz> и безопасно! Теперь можно в рассрочку!</p> <a href="tel:+79137291914" data-astro-cid-bbe6dxrz>Получите консультацию</a> </article> <img src="/imgs/main.png" alt="main-icon" data-astro-cid-bbe6dxrz> </div> </section> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Hero.astro", void 0);

const $$Astro = createAstro();
const $$StagesWorkItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$StagesWorkItem;
  const { number, title, description, img } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article data-astro-cid-55hf4uao> <span data-astro-cid-55hf4uao>${number}</span> <h4 data-astro-cid-55hf4uao>${title}</h4> <p data-astro-cid-55hf4uao>${description}</p> <img${addAttribute(img, "src")} alt="stage-icon" data-astro-cid-55hf4uao> </article> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/StagesWorkItem.astro", void 0);

const $$StagesFirst = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<article data-astro-cid-ve2uosun> <span data-astro-cid-ve2uosun>1</span> <h4 data-astro-cid-ve2uosun>Получите консультацию</h4> <p data-astro-cid-ve2uosun>Позвоните по номеру:</p> <a href="tel:+79137291914" data-astro-cid-ve2uosun>+7 913 729 1914</a> <img src="https://granit-pamyati.ru/local/templates/granit/app/img/icon_phone_quiz_h.svg" alt="phone-icon" data-astro-cid-ve2uosun> </article> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/StagesFirst.astro", void 0);

const $$StagesWork = createComponent(($$result, $$props, $$slots) => {
  const steps = [
    {
      number: 2,
      title: "\u041A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u044F \u0441 \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440\u043E\u043C",
      description: "\u0412 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u0441 \u0432\u0430\u043C\u0438 \u0441\u0432\u044F\u0436\u0435\u0442\u0441\u044F \u043D\u0430\u0448 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u0438\u0441\u0442, \u0447\u0442\u043E\u0431\u044B \u0443\u0442\u043E\u0447\u043D\u0438\u0442\u044C \u0432\u0430\u0448\u0438 \u043F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u044F, \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441\u044B \u0438 \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u0442\u044C \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-1.2.png"
    },
    {
      number: 3,
      title: "\u041F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442",
      description: "\u041F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u0432\u0448\u0435\u0433\u043E\u0441\u044F \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440 \u0434\u0435\u043B\u0430\u0435\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u0432\u0441\u0435\u0445 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-2.2.png"
    },
    {
      number: 4,
      title: "\u0417\u0430\u043A\u043B\u044E\u0447\u0430\u0435\u043C \u0434\u043E\u0433\u043E\u0432\u043E\u0440",
      description: "\u0412\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0443\u0434\u043E\u0431\u043D\u044B\u0439 \u0441\u043F\u043E\u0441\u043E\u0431 \u043E\u043F\u043B\u0430\u0442\u044B. \u0412 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u043A \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0443 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u0435\u0441\u044C \u043F\u0435\u0440\u0435\u0447\u0435\u043D\u044C \u043F\u043B\u0430\u043D\u0438\u0440\u0443\u0435\u043C\u044B\u0445 \u0440\u0430\u0431\u043E\u0442.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-3.png"
    },
    {
      number: 5,
      title: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0435 \u0437\u0430\u043A\u0430\u0437",
      description: "\u0412\u044B \u0432\u043D\u043E\u0441\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0443 \u043B\u044E\u0431\u044B\u043C \u0443\u0434\u043E\u0431\u043D\u044B\u043C \u0434\u043B\u044F \u0432\u0430\u0441 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u043C: \u043E\u043F\u043B\u0430\u0442\u0430 50/50% \u0438\u043B\u0438 \u0431\u0435\u0441\u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043D\u0430\u044F \u0440\u0430\u0441\u0441\u0440\u043E\u0447\u043A\u0430 \u0440\u0430\u0432\u043D\u044B\u043C\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0430\u043C\u0438 \u043D\u0430 6 \u043C\u0435\u0441\u044F\u0446\u0435\u0432.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-4.2.png"
    },
    {
      number: 6,
      title: "\u041D\u0430\u0447\u0438\u043D\u0430\u0435\u043C \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
      description: "\u0413\u043E\u0442\u043E\u0432\u0438\u043C \u043C\u0430\u043A\u0435\u0442, \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u044B\u0432\u0430\u0435\u043C \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u043C \u0432 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-5.png"
    },
    {
      number: 7,
      title: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0433\u043E\u0442\u043E\u0432",
      description: "\u041F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u043C \u0444\u043E\u0442\u043E \u0438 \u0432\u0438\u0434\u0435\u043E \u0433\u043E\u0442\u043E\u0432\u043E\u0433\u043E \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0430 \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439 \u0432 \u0432\u0430\u0448 \u0433\u043E\u0440\u043E\u0434.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-6.png"
    },
    {
      number: 8,
      title: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430",
      description: "\u041F\u043E\u0434\u0431\u0438\u0440\u0430\u0435\u043C \u043B\u043E\u0433\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u0441 \u0432\u044B\u0433\u043E\u0434\u043D\u044B\u043C\u0438 \u0443\u0441\u043B\u043E\u0432\u0438\u044F\u043C\u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0430.",
      img: "https://granit-pamyati.ru/local/templates/granit/app/img/step-7.2.png"
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-xzvsmcis> <h2 data-astro-cid-xzvsmcis>Этапы работ по изготовлению памятника</h2> <p data-astro-cid-xzvsmcis>Посмотрите, как будет проходить легко и просто <br data-astro-cid-xzvsmcis> ваш заказ </p> <div data-astro-cid-xzvsmcis> ${renderComponent($$result, "StagesFirst", $$StagesFirst, { "data-astro-cid-xzvsmcis": true })} ${steps.map((item) => renderTemplate`${renderComponent($$result, "StagesWorkItem", $$StagesWorkItem, { "number": item.number, "title": item.title, "description": item.description, "img": item.img, "data-astro-cid-xzvsmcis": true })}`)} </div> </section> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/StagesWork.astro", void 0);

const $$HaveQuestions = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-lcyvwmdr> <img class="womanPng" src="https://granit-pamyati.ru/local/templates/granit/app/img/woman.png" alt="woman-png" data-astro-cid-lcyvwmdr> <article data-astro-cid-lcyvwmdr> <h2 data-astro-cid-lcyvwmdr>Остались вопросы?</h2> <p data-astro-cid-lcyvwmdr>Свяжитесь с нами, мы ответим на ваши <br data-astro-cid-lcyvwmdr> и поможем вам с выбором памятника</p> <div class="buttons" data-astro-cid-lcyvwmdr> <a href="tel:+79137291914" data-astro-cid-lcyvwmdr> <img src="https://granit-pamyati.ru/local/templates/granit/app/img/icon_phone_quiz_h.svg" alt="phone-icon" data-astro-cid-lcyvwmdr>
Записаться <br data-astro-cid-lcyvwmdr> на консультацию
</a> <a href="tel:+79137291914" data-astro-cid-lcyvwmdr> <img src="/imgs/telegram.svg" alt="telegramm-icon" data-astro-cid-lcyvwmdr>
Задать вопрос <br data-astro-cid-lcyvwmdr> в мессенджер
</a> </div> </article> <img class="phoneHandPng" src="https://granit-pamyati.ru/local/templates/granit/app/img/phone-hand.png" alt="phone-hand-png" data-astro-cid-lcyvwmdr> </section> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/HaveQuestions.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main> ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "WhyUs", $$WhyUs, {})} ${renderComponent($$result2, "StagesWork", $$StagesWork, {})} ${renderComponent($$result2, "ExactlyToUs", $$ExactlyToUs, {})} ${renderComponent($$result2, "HaveQuestions", $$HaveQuestions, {})} </main> ` })}`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/[category].astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/[category].astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
