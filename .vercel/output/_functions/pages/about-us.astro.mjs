import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, r as renderTemplate, k as renderComponent } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                    */
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Advantages = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Advantages;
  const { img, title, description } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article data-astro-cid-sl3rkopi> <img${addAttribute(img, "src")} alt="advantages-icon" data-astro-cid-sl3rkopi> <h4 data-astro-cid-sl3rkopi>${title}</h4> <p data-astro-cid-sl3rkopi>${description}</p> </article> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Advantages.astro", void 0);

const $$AboutUs = createComponent(($$result, $$props, $$slots) => {
  const ourServices = [
    {
      title: "\u041F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u043B\u044E\u0431\u043E\u0439 \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u0438"
    },
    {
      title: "\u0418\u0437\u0434\u0435\u043B\u0438\u044F \u0438\u0437 10 \u0432\u0438\u0434\u043E\u0432 \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F \u0438 \xAB\u0413\u0430\u0431\u0431\u0440\u043E\xBB"
    },
    {
      title: "\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0430\u044F \u0444\u0443\u0440\u043D\u0438\u0442\u0443\u0440\u0430 \u0438 \u0430\u043A\u0441\u0435\u0441\u0441\u0443\u0430\u0440\u044B \u0440\u0435\u043B\u0438\u0433\u0438\u043E\u0437\u043D\u043E\u0439 \u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0438"
    },
    {
      title: "\u0413\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u0435 \u0438 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043E\u0433\u0440\u0430\u0436\u0434\u0435\u043D\u0438\u044F, \u0441\u043A\u0430\u043C\u0435\u0439\u043A\u0438"
    },
    {
      title: "\u0424\u043E\u0442\u043E\u043A\u0435\u0440\u0430\u043C\u0438\u043A\u0430 (\u0444\u0430\u0440\u0444\u043E\u0440) \u0432\u044B\u0441\u043E\u0447\u0430\u0439\u0448\u0435\u0433\u043E \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430"
    },
    {
      title: "\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0430 \u0438 \u0437\u043E\u043B\u043E\u0447\u0435\u043D\u0438\u0435"
    }
  ];
  const advantages = [
    {
      title: "\u0422\u0432\u043E\u0440\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u0438\u0432",
      description: "\u041F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0438, \u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440\u044B, \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440\u044B, \u0445\u0443\u0434\u043E\u0436\u043D\u0438\u043A\u0438, \u0441\u043A\u0443\u043B\u044C\u043F\u0442\u043E\u0440\u044B, \u043A\u0430\u043C\u0435\u043D\u043E\u0442\u0435\u0441\u044B \u0438 \u043C\u043E\u043D\u0442\u0430\u0436\u043D\u0438\u043A\u0438",
      img: "/imgs/team.svg"
    },
    {
      title: "\u0411\u043E\u043B\u0435\u0435 10 \u043B\u0435\u0442 \u043E\u043F\u044B\u0442\u0430",
      description: "\u041C\u043D\u043E\u0433\u043E\u043B\u0435\u0442\u043D\u0438\u0439 \u043E\u043F\u044B\u0442 \u0432 \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435 \u043D\u0430\u0434\u0433\u0440\u043E\u0431\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439",
      img: "/imgs/medal.svg"
    },
    {
      title: "10 \u0432\u0438\u0434\u043E\u0432 \u043A\u0430\u043C\u043D\u044F",
      description: "\u0418\u0437\u0434\u0435\u043B\u0438\u044F \u0438\u0437 \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u043F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \xAB\u0413\u0430\u0431\u0431\u0440\u043E\xBB",
      img: "/imgs/diamond.svg"
    },
    {
      title: "\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",
      description: "\u0412\u044B\u0441\u043E\u043A\u043E\u0445\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u044B, \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0430, \u0437\u043E\u043B\u043E\u0447\u0435\u043D\u0438\u0435 \u0441\u0443\u0441\u0430\u043B\u044C\u043D\u044B\u043C \u0437\u043E\u043B\u043E\u0442\u043E\u043C",
      img: "/imgs/paint.svg"
    },
    {
      title: "\u041B\u044E\u0431\u0430\u044F \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C",
      description: "\u041E\u0442 \u0440\u0438\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0438 \u0434\u043E \u0441\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u043C\u0435\u043C\u043E\u0440\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u0430",
      img: "/imgs/settings.svg"
    },
    {
      title: "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436",
      description: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0430 \u043D\u0430 \u043B\u044E\u0431\u043E\u043C \u043A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u0432 \u0432\u0430\u0448\u0435\u043C \u0440\u0435\u0433\u0438\u043E\u043D\u0435",
      img: "/imgs/team.svg"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "data-astro-cid-gkq7oefr": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="colorContainer" data-astro-cid-gkq7oefr> <section data-astro-cid-gkq7oefr> <h2 data-astro-cid-gkq7oefr>О компании</h2> <div class="underline" data-astro-cid-gkq7oefr></div> <p class="aboutDescription" data-astro-cid-gkq7oefr>“Реквием в граните" — надёжный партнёр в сохранении памяти о близких</p> <div class="divContainer" data-astro-cid-gkq7oefr> <article class="ourCompany" data-astro-cid-gkq7oefr> <h4 data-astro-cid-gkq7oefr>Наша компания <strong data-astro-cid-gkq7oefr>“Реквием в граните"</strong> работает в сфере изготовления и установки надгробных сооружений, памятников более 10 лет.</h4> <p class="companyDescription1" data-astro-cid-gkq7oefr>За это время мы смогли создать сплоченный творческий коллектив, состоящий из проектировщиков, дизайнеров, архитекторов, художников, скульпторов, каменотесов, монтажников, которые воплотят в камне всю Вашу скорбь о близких и родных людях, ушедших из жизни.</p> <p class="companyDescription2" data-astro-cid-gkq7oefr>Принципиальной концепцией нашей работы является индивидуальный подход к каждому заказчику.</p> </article> <article class="servicesContainer" data-astro-cid-gkq7oefr> <h4 data-astro-cid-gkq7oefr>Наши услуги</h4> <ul class="servicesUl" data-astro-cid-gkq7oefr> ${ourServices.map((item) => renderTemplate`<li data-astro-cid-gkq7oefr>${item.title}</li>`)} </ul> </article> </div> <div class="advantagesContainer" data-astro-cid-gkq7oefr> ${advantages.map((item) => renderTemplate`${renderComponent($$result2, "Advantages", $$Advantages, { "img": item.img, "title": item.title, "description": item.description, "data-astro-cid-gkq7oefr": true })}`)} </div> <article class="mastersContainer" data-astro-cid-gkq7oefr> <h3 data-astro-cid-gkq7oefr>Мастера своего дела</h3> <div class="masterTexts" data-astro-cid-gkq7oefr> <p data-astro-cid-gkq7oefr> <strong data-astro-cid-gkq7oefr>Художники-граверы высшего класса </strong>
оформят памятник, сделают высокохудожественный портрет, в том числе и цветной, шрифтовики вырубят в камне буквы обычные, глубокой рубки, рельефные, по желанию покроют сусальным золотом.</p> <p data-astro-cid-gkq7oefr> <strong data-astro-cid-gkq7oefr>Каменотесы и резчики по камню </strong>
создадут памятник любой формы и сложности, облагородят камень любыми типами фаски.
</p> <p data-astro-cid-gkq7oefr> <strong data-astro-cid-gkq7oefr>Профессиональная бригада монтажников </strong>
установит памятник на любом кладбище в вашем регионе.
</p> <p data-astro-cid-gkq7oefr>Учитывая все пожелания заказчика, мы спроектируем, изготовим и установим на кладбище надгробное сооружение любой сложности, от ритуальной таблички до самого сложного мемориального комплекса.</p> </div> </article> </section> </div> ` })} `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/about-us.astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/about-us.astro";
const $$url = "/about-us";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$AboutUs,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
