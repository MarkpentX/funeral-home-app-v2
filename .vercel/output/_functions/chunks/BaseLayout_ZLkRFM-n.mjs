import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, r as renderTemplate, l as renderScript, k as renderComponent, n as renderHead, o as renderSlot } from './astro/server_CujPIBlR.mjs';
import 'piccolore';
import 'clsx';
/* empty css                            */

const $$Astro$1 = createAstro();
const $$NavItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$NavItem;
  const { title, link } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<li class="nav-item" data-astro-cid-5ov73oor> <a${addAttribute(link, "href")} data-astro-cid-5ov73oor>${title}</a> </li> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/NavItem.astro", void 0);

const $$Navigation = createComponent(($$result, $$props, $$slots) => {
  const mainNavigation = [
    { title: "\u041A\u0430\u0442\u0430\u043B\u043E\u0433", link: "/monuments" },
    { title: "\u041D\u0430\u0448\u0438 \u0440\u0430\u0431\u043E\u0442\u044B", link: "/works" },
    { title: "\u0423\u0441\u043B\u0443\u0433\u0438", link: "/services" },
    { title: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", link: "/contacts" },
    { title: "\u0421\u0442\u0430\u0442\u044C\u0438", link: "/articles" },
    { title: "\u041E\u0442\u0437\u044B\u0432\u044B", link: "/reviews" },
    { title: "\u041E \u043D\u0430\u0441", link: "/about-us" }
  ];
  return renderTemplate`<!-- Navigation.astro обновлённый для мобильного бокового меню -->${maybeRenderHead()}<nav class="nav-container" data-astro-cid-pux6a34n> <ul class="mobile-menu" data-astro-cid-pux6a34n> <li data-astro-cid-pux6a34n><a class="catalog" href="/monuments" data-astro-cid-pux6a34n>Каталог</a></li> <li data-astro-cid-pux6a34n> <button class="menu-toggle" aria-expanded="false" aria-controls="sidebar-menu" data-astro-cid-pux6a34n>
Меню
</button> </li> </ul> <!-- Боковое меню (сайдбар) --> <aside id="sidebar-menu" class="sidebar" aria-hidden="true" data-astro-cid-pux6a34n> <div class="sidebar-header" data-astro-cid-pux6a34n> <button class="close-btn" aria-label="Закрыть меню" data-astro-cid-pux6a34n>×</button> </div> <ul class="sidebar-list" data-astro-cid-pux6a34n> ${mainNavigation.map((item) => renderTemplate`<li data-astro-cid-pux6a34n><a${addAttribute(item.link, "href")} class="sidebar-link" data-astro-cid-pux6a34n>${item.title}</a></li>`)} </ul> </aside> <!-- Оверлей --> <div class="overlay" aria-hidden="true" data-astro-cid-pux6a34n></div> <ul class="pcMenu" data-astro-cid-pux6a34n> ${mainNavigation.map((item) => renderTemplate`${renderComponent($$result, "NavItem", $$NavItem, { "title": item.title, "link": item.link, "data-astro-cid-pux6a34n": true })}`)} </ul> </nav>  ${renderScript($$result, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Navigation.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Navigation.astro", void 0);

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header data-astro-cid-3ef6ksr2> <a href="/" data-astro-cid-3ef6ksr2> <img class="logo-icon" src="/imgs/logo.png" alt="logo-icon" data-astro-cid-3ef6ksr2> </a> <p class="headerDescription" data-astro-cid-3ef6ksr2>Изготовление и установка памятников <br data-astro-cid-3ef6ksr2> из гранита и мрамора в Липецк, Тамбов, Ярославль, Рязань, Калуга, Казань, Волгоград</p> <p class="headerCall" data-astro-cid-3ef6ksr2>Звоните и консультируйтесь <br data-astro-cid-3ef6ksr2> <strong data-astro-cid-3ef6ksr2>Ежедневно с 9:00 до 18:00</strong> </p> <a class="telCall" href="tel:79137291914" data-astro-cid-3ef6ksr2>+7 913 729 1914</a> ${renderComponent($$result, "Navigation", $$Navigation, { "data-astro-cid-3ef6ksr2": true })} </header> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer data-astro-cid-sz7xmlte> <img class="logo-icon" src="/imgs/logo.png" alt="logo-icon" data-astro-cid-sz7xmlte> <p data-astro-cid-sz7xmlte>Изготовление, установка и благоустройство <br data-astro-cid-sz7xmlte>
памятников из гранита и мрамора в Липецк, Тамбов, Ярославль, Рязань, Калуга, Казань, Волгоград </p> <a href="tel:+79137291914" data-astro-cid-sz7xmlte> <img src="/imgs/phone.svg" alt="phone-icon" data-astro-cid-sz7xmlte>
+7 913 729 1914
</a> <a href="mailto:office@granit-pamyati.ru" data-astro-cid-sz7xmlte> <img src="/imgs/email.svg" alt="email-icon" data-astro-cid-sz7xmlte>
office@granit-pamyati.ru
</a> </footer> `;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/Footer.astro", void 0);

const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  return renderTemplate`<html lang="en"> <head><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>Astro</title>${renderHead()}</head> <body> ${renderComponent($$result, "Header", $$Header, {})} ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "Footer", $$Footer, {})} ${renderScript($$result, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
