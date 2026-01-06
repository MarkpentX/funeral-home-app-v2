import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BcLe9p-e.mjs';
import { manifest } from './manifest_CJbxclhm.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/about-us.astro.mjs');
const _page2 = () => import('./pages/articles/beautiful-monuments.astro.mjs');
const _page3 = () => import('./pages/articles/grave-fence-sizes.astro.mjs');
const _page4 = () => import('./pages/articles/grave-lamp.astro.mjs');
const _page5 = () => import('./pages/articles/grave-without-monument.astro.mjs');
const _page6 = () => import('./pages/articles/mansur-granite.astro.mjs');
const _page7 = () => import('./pages/articles/memorial-layout.astro.mjs');
const _page8 = () => import('./pages/articles/modern-monuments.astro.mjs');
const _page9 = () => import('./pages/articles/monument-parts.astro.mjs');
const _page10 = () => import('./pages/articles.astro.mjs');
const _page11 = () => import('./pages/contacts.astro.mjs');
const _page12 = () => import('./pages/monuments/_id_.astro.mjs');
const _page13 = () => import('./pages/monuments.astro.mjs');
const _page14 = () => import('./pages/reviews.astro.mjs');
const _page15 = () => import('./pages/services.astro.mjs');
const _page16 = () => import('./pages/works.astro.mjs');
const _page17 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/about-us.astro", _page1],
    ["src/pages/articles/beautiful-monuments.md", _page2],
    ["src/pages/articles/grave-fence-sizes.md", _page3],
    ["src/pages/articles/grave-lamp.md", _page4],
    ["src/pages/articles/grave-without-monument.md", _page5],
    ["src/pages/articles/mansur-granite.md", _page6],
    ["src/pages/articles/memorial-layout.md", _page7],
    ["src/pages/articles/modern-monuments.md", _page8],
    ["src/pages/articles/monument-parts.md", _page9],
    ["src/pages/articles.astro", _page10],
    ["src/pages/contacts.astro", _page11],
    ["src/pages/monuments/[id].astro", _page12],
    ["src/pages/monuments/[category].astro", _page13],
    ["src/pages/reviews.astro", _page14],
    ["src/pages/services.astro", _page15],
    ["src/pages/works.astro", _page16],
    ["src/pages/[category].astro", _page17]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "d6203721-8af4-4fc1-be58-901a9afc1206",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
