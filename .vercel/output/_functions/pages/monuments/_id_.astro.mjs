import { e as createComponent, f as createAstro, k as renderComponent, r as renderTemplate } from '../../chunks/astro/server_CujPIBlR.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_ZLkRFM-n.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const prerender = false;
const $$id = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { id } = Astro2.params;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "MonumentConfig", null, { "client:only": "react", "id": id, "client:component-hydration": "only", "client:component-path": "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/components/MonumentConfig.jsx", "client:component-export": "default" })} ` })}`;
}, "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/monuments/[id].astro", void 0);

const $$file = "C:/Users/krejz/WebstormProjects/astro-learning/granit-pamyati-app/src/pages/monuments/[id].astro";
const $$url = "/monuments/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$id,
    file: $$file,
    prerender,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
