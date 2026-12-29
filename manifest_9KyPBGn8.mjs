import '@astrojs/internal-helpers/path';
import 'kleur/colors';
import { p as NOOP_MIDDLEWARE_HEADER, q as decodeKey } from './chunks/astro/server_B1xgiG5n.mjs';
import 'clsx';
import 'es-module-lexer';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/","cacheDir":"file:///C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/node_modules/.astro/","outDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/527737320277/scratchpad/pages/","srcDir":"file:///C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/","publicDir":"file:///C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/public/","buildClientDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/527737320277/scratchpad/pages/client/","buildServerDir":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/527737320277/scratchpad/pages/server/","adapterName":"","routes":[{"file":"file:///C:/Users/m515/AppData/Local/Temp/claude/s/527737320277/scratchpad/pages/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/C:/Program Files/Git/veon-x/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-renderers":"renderers.mjs","\u0000noop-actions":"_noop-actions.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-manifest":"manifest_9KyPBGn8.mjs","C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_D1URX2LL.mjs","C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/layouts/Base.astro?astro&type=script&index=0&lang.ts":"_astro/Base.astro_astro_type_script_index_0_lang.DIyhvpxU.js","C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.CNQdDhZF.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/layouts/Base.astro?astro&type=script&index=0&lang.ts","const t=document.querySelectorAll(\"[data-reveal]\"),i=window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches;if(i||!(\"IntersectionObserver\"in window))t.forEach(e=>e.classList.add(\"is-visible\"));else{const e=new IntersectionObserver(s=>{for(const r of s)r.isIntersecting&&(r.target.classList.add(\"is-visible\"),e.unobserve(r.target))},{rootMargin:\"0px 0px -10% 0px\",threshold:.12});t.forEach(s=>e.observe(s))}"],["C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro?astro&type=script&index=0&lang.ts","const n=(e,t=document)=>t.querySelector(e),b=matchMedia(\"(prefers-reduced-motion: reduce)\").matches,s=n(\".head\"),v=()=>s?.classList.toggle(\"is-stuck\",scrollY>8);addEventListener(\"scroll\",v,{passive:!0});v();const o=n(\".menu\"),u=[n(\"#main\"),n(\".foot\")],f=n(\"[data-bar]\");let c=!1;if(o){o.addEventListener(\"toggle\",()=>{c=o.open,document.documentElement.style.overflowY=c?\"hidden\":\"\",u.forEach(t=>t?.toggleAttribute(\"inert\",c)),i()});const e=()=>{o.open=!1,document.documentElement.style.overflowY=\"\",u.forEach(t=>t?.removeAttribute(\"inert\"))};o.querySelectorAll(\".menu__panel a\").forEach(t=>t.addEventListener(\"click\",e)),addEventListener(\"keydown\",t=>{t.key===\"Escape\"&&o.open&&(e(),n(\"summary\",o)?.focus())}),matchMedia(\"(min-width: 1180px)\").addEventListener(\"change\",t=>{t.matches&&e()})}const m=[...document.querySelectorAll(\"[data-styles] > details\")];m.forEach(e=>{n(\"summary\",e)?.addEventListener(\"click\",t=>{if(t.preventDefault(),e.open)return;const a=t.currentTarget;m.forEach(d=>{d!==e&&(d.open=!1)}),e.open=!0;const r=a.getBoundingClientRect().top,l=n(\".panel\",e)?.getBoundingClientRect().top??r;s&&matchMedia(\"(min-width: 960px)\").matches?l<s.offsetHeight-80&&scrollBy({top:l-s.offsetHeight-24,behavior:b?\"instant\":\"smooth\"}):s&&r<s.offsetHeight&&scrollBy({top:r-s.offsetHeight-8,behavior:\"instant\"})})});document.querySelectorAll(\"[data-compare]\").forEach(e=>{const t=n(\"input\",e),a=n(\".cmp__stage\",e);if(!t||!a)return;const r=()=>{a.style.setProperty(\"--p\",t.value),t.setAttribute(\"aria-valuetext\",`до: ${t.value} %, після: ${100-Number(t.value)} %`)};t.addEventListener(\"input\",r),r()});let E=!1,y=!1;function i(){const e=E&&!y&&!c;f?.classList.toggle(\"is-on\",e),f?.toggleAttribute(\"inert\",!e)}const h=n(\"[data-hero-actions]\"),p=n(\"#contacts\");h&&p&&(new IntersectionObserver(([e])=>{e&&(E=!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2,i())}).observe(h),new IntersectionObserver(([e])=>{e&&(y=e.isIntersecting||e.boundingClientRect.top<0,i())}).observe(p));const g=n(\".hero__photo .tr__color\");g?.addEventListener(\"animationend\",()=>{g.style.animation=\"none\"},{once:!0});"]],"assets":["/C:/Program Files/Git/veon-x/file:///C:/Users/m515/AppData/Local/Temp/claude/s/527737320277/scratchpad/pages/index.html"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"XUavNiBL5xGp92S5IQQKlPZ1WGFQ3ryMTuTja4f8al4="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
