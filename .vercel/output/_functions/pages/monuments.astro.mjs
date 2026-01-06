import { e as createComponent, k as renderComponent, r as renderTemplate } from '../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_ZLkRFM-n.mjs';
export { renderers } from '../renderers.mjs';

const prerender = false;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "MonumentsList", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/MonumentsList", "client:component-export": "default" })} ` })}`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/monuments/[category].astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/monuments/[category].astro";
const $$url = "/monuments";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    prerender,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
