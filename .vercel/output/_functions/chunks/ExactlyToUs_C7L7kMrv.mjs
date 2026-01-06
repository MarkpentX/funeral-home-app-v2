import { e as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate } from './astro/server_CujPIBlR.mjs';
import 'piccolore';
import 'clsx';
/* empty css                         */

const $$ExactlyToUs = createComponent(($$result, $$props, $$slots) => {
  const advantages = [
    {
      title: "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0430\u043D\u0438\u0442",
      description: "\u0418\u0442\u0430\u043B\u044C\u044F\u043D\u0441\u043A\u0438\u0439 \u0438 \u043A\u0430\u0440\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0433\u0440\u0430\u043D\u0438\u0442 \u0432\u044B\u0441\u0448\u0435\u0433\u043E \u0441\u043E\u0440\u0442\u0430, \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0443\u0447\u043D\u0430\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430",
      img: "/imgs/quality.svg"
    },
    {
      title: "\u0428\u0442\u0430\u0442\u043D\u044B\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0430",
      description: "\u0421\u043A\u0443\u043B\u044C\u043F\u0442\u043E\u0440\u044B \u0438 \u0445\u0443\u0434\u043E\u0436\u043D\u0438\u043A\u0438 \u0441 \u0434\u0438\u043F\u043B\u043E\u043C\u0430\u043C\u0438, \u043D\u0438\u043A\u0430\u043A\u0438\u0445 \u0448\u0430\u0431\u043B\u043E\u043D\u0449\u0438\u043A\u043E\u0432",
      img: "/imgs/certified2.svg"
    },
    {
      title: "\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C",
      description: "\u041B\u0438\u0447\u043D\u044B\u0439 \u043A\u0443\u0440\u0430\u0442\u043E\u0440 \u0438 \u0444\u043E\u0442\u043E\u043E\u0442\u0447\u0451\u0442\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u044D\u0442\u0430\u043F\u0435 \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
      img: "/imgs/check.svg"
    },
    {
      title: "\u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u0438 \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u044F",
      description: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u043D\u043E\u0441\u0442\u0438 \u043E\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439 \u043A\u043B\u0430\u0434\u0431\u0438\u0449 \u0421\u041F\u0431 \u0438 \u041B\u0435\u043D\u0438\u043D\u0433\u0440\u0430\u0434\u0441\u043A\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438",
      img: "/imgs/reputation.svg"
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-comwhde6> <h2 data-astro-cid-comwhde6>Почему стоит обратиться  именно к нам</h2> <div class="advantagesContainer" data-astro-cid-comwhde6> ${advantages.map((item) => renderTemplate`<article class="advantagesItem" data-astro-cid-comwhde6> <img${addAttribute(item.img, "src")} alt="advantages-icon" data-astro-cid-comwhde6> <h4 data-astro-cid-comwhde6>${item.title}</h4> <p data-astro-cid-comwhde6>${item.description}</p> </article>`)} </div> </section> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/ExactlyToUs.astro", void 0);

export { $$ExactlyToUs as $ };
