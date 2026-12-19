import { _ as _sfc_main$1 } from './CmsPublicPageRenderer-CD2WM1Sd.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import './Container-CJKfa9zA.mjs';
import './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'consola';
import 'fast-xml-parser';
import 'node:url';
import 'ipx';
import 'pinia';
import 'vue-router';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import './nuxt-link-kdtz2NJK.mjs';
import './Icon-C6LjpYkG.mjs';
import '@iconify/vue/dist/offline';
import '@iconify/vue';
import './index-BemeQQQi.mjs';
import './Sectionhead-DAjZ4P2v.mjs';
import './SiteImage-DNjmvnqT.mjs';
import './NuxtImg-BHLd093M.mjs';
import './imageFallback-CODQxCbd.mjs';
import './useGames-uYK8FfTO.mjs';
import './public.repository-zOMnXrxb.mjs';
import './asyncData-DZl6eo0W.mjs';
import 'perfect-debounce';
import './useGallery-B1oyLD3F.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CmsPublicPageRenderer = _sfc_main$1;
      _push(ssrRenderComponent(_component_CmsPublicPageRenderer, mergeProps({ "page-slug": "inicio" }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DnwcJ3W9.mjs.map
