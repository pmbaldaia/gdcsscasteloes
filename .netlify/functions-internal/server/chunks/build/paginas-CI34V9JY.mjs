import { _ as _sfc_main$1 } from './CmsResourceManager-DLfjcXik.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { u as useResourceService } from './useResourceService-DJ5Hinfn.mjs';
import './Icon-C6LjpYkG.mjs';
import '@iconify/vue/dist/offline';
import '@iconify/vue';
import './index-BemeQQQi.mjs';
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
import './server.mjs';
import 'pinia';
import 'vue-router';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import './CmsBadge-0fejhyyb.mjs';
import './CmsPagination-Dbk3YDKt.mjs';
import './media.service-CMqfabLb.mjs';
import './useApi-DOpLqPli.mjs';
import './useToast-CVdd-At6.mjs';
import './useConfirm-DTa4dtyF.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "paginas",
  __ssrInlineRender: true,
  setup(__props) {
    const service = useResourceService("pages");
    const fields = [
      { key: "title", label: "T\xEDtulo" },
      { key: "slug", label: "Endere\xE7o da p\xE1gina", hint: "Ex.: historia-do-clube. N\xE3o uses espa\xE7os." },
      { key: "status", label: "Estado", type: "select", filterable: true, options: [{ value: "draft", label: "Rascunho" }, { value: "published", label: "Publicado" }, { value: "archived", label: "Arquivado" }], defaultValue: "draft" },
      { key: "seoTitle", label: "T\xEDtulo SEO", required: false },
      { key: "metaDescription", label: "Descri\xE7\xE3o SEO", type: "textarea", required: false },
      { key: "socialImage", label: "Imagem para partilha", type: "image", required: false },
      { key: "canonical", label: "Endere\xE7o can\xF3nico", required: false },
      { key: "indexable", label: "Indexa\xE7\xE3o", type: "select", options: [{ value: true, label: "Permitir indexa\xE7\xE3o" }, { value: false, label: "N\xE3o permitir indexa\xE7\xE3o" }], defaultValue: true }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CmsResourceManager = _sfc_main$1;
      _push(ssrRenderComponent(_component_CmsResourceManager, mergeProps({
        service: unref(service),
        title: "P\xE1ginas",
        description: "Gere p\xE1ginas din\xE2micas, publica\xE7\xE3o e informa\xE7\xE3o para motores de pesquisa.",
        fields,
        columns: ["title", "slug", "status"]
      }, _attrs), null, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/paginas.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=paginas-CI34V9JY.mjs.map
