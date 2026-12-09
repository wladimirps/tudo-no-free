globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { C as defineScriptVars, S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/pages/obrigado.astro
var obrigado_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Obrigado,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://apps.tudonofree.com");
var $$Obrigado = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Obrigado;
	const metadata = {
		title: "Obrigado! Seu site está quase no ar",
		ignoreTitleTemplate: true
	};
	const GRUPO_AJUDA = "https://chat.whatsapp.com/HlJGehHwi8D9yDcJZAnr0f?s=cl&p=i&iam=2";
	const DEPLOY_API = "https://vps-api.8links.com.br/api/ssh/deploy";
	const clientId = "f96909bbc18dbb4aa06e3a8e02b9bd58";
	const origin = new URL(Astro.request.url).origin;
	const oauthUrl = `https://dash.cloudflare.com/oauth2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(`${origin}/callback`)}&response_type=code&state=${crypto.randomUUID()}&scope=${encodeURIComponent("account-settings.read workers-scripts.edit workers-scripts.admin d1.write workers-kv-storage.write workers-r2.write")}`;
	const url = new URL(Astro.request.url);
	const cfToken = Astro.cookies.get("_cf_tok")?.value ?? "";
	const oauthError = url.searchParams.get("oauth_error") ?? "";
	const oauthErrorDesc = url.searchParams.get("desc") ?? "";
	const autoDeply = !!cfToken;
	if (cfToken) Astro.cookies.delete("_cf_tok", { path: "/" });
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="px-4 py-12 sm:px-6 mx-auto lg:px-8 lg:py-16 max-w-2xl"><!-- Cabeçalho --><div class="text-center mb-10"><div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-5"><svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><h1 class="text-3xl sm:text-4xl font-bold leading-tight mb-3">Cadastro feito! Agora vamos instalar seu site.</h1><p class="text-lg text-muted dark:text-slate-400">Conecte sua conta Cloudflare e o site sobe automático.</p></div><!-- Aviso grupo --><a${addAttribute(GRUPO_AJUDA, "href")} target="_blank" rel="noopener noreferrer" class="flex items-center gap-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-8 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors group"><div class="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"></path><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.989.574 3.842 1.558 5.411L2 22l4.741-1.516A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2z"></path></svg></div><div class="flex-1"><p class="font-semibold text-green-800 dark:text-green-300 text-sm">Travou em algum passo?</p><p class="text-green-700 dark:text-green-400 text-xs mt-0.5">Entre no grupo de ajuda — comunidade gratuita para te ajudar.</p></div><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a><!-- Erro OAuth -->${oauthError && renderTemplate`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6 text-sm text-red-700 dark:text-red-300"><p>Erro OAuth: <strong>${oauthError}</strong></p>${oauthErrorDesc && renderTemplate`<p class="mt-1 text-xs opacity-75">${oauthErrorDesc}</p>`}</div>`}<!-- Área principal de deploy --><div class="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6"><!-- Estado: aguardando conexão --><div id="connect-wrap"${addAttribute(autoDeply ? "hidden" : "", "class")}><div class="text-center py-4"><div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-4"><svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div><h2 class="text-xl font-bold dark:text-white mb-2">Conecte sua conta Cloudflare</h2><p class="text-muted dark:text-slate-400 text-sm mb-6">Clique no botão abaixo. Você vai ser redirecionado para o Cloudflare, autoriza com 1 clique e o site sobe automaticamente.</p>${oauthUrl ? renderTemplate`<a${addAttribute(oauthUrl, "href")} class="inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors w-full sm:w-auto"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>Conectar com Cloudflare →</a>` : renderTemplate`<p class="text-red-500 text-sm">OAuth não configurado. Use o token manual abaixo.</p>`}<p class="text-xs text-slate-400 dark:text-slate-500 mt-4">Não tem conta ainda?<a href="https://cloudflare.com" target="_blank" rel="noopener noreferrer" class="underline hover:text-slate-600">Crie grátis em cloudflare.com</a>e volte aqui.</p></div><!-- Fallback: token manual --><div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"><button id="toggle-manual" type="button" class="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 w-full text-center transition-colors">Prefiro usar token manual ▾</button><div id="manual-wrap" class="hidden mt-4"><p class="text-sm text-muted dark:text-slate-400 mb-3">Cole o token de API do Cloudflare abaixo:</p><div class="flex flex-col sm:flex-row gap-2"><input id="deploy-token-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Cole o token aqui..." class="flex-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"><button id="deploy-btn" type="button" class="bg-primary hover:bg-primary/90 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap flex-shrink-0">Publicar →</button></div><p id="deploy-error-msg" class="text-red-500 text-sm mt-2 hidden"></p></div></div></div><!-- Estado: loading (auto-deploy ou manual) --><div id="deploy-loading"${addAttribute(autoDeply ? "" : "hidden", "class")}><div class="text-center py-4"><svg class="animate-spin w-10 h-10 text-primary mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg><p class="font-semibold dark:text-white mb-1">Instalando seu site...</p><div id="deploy-progress" class="text-sm text-slate-500 dark:text-slate-400 space-y-1 mt-3"><p>→ Conectando à conta Cloudflare...</p></div></div></div><!-- Estado: sucesso --><div id="deploy-success" class="hidden"><div class="text-center py-4"><div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 mb-4"><svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><p class="text-xl font-bold dark:text-white mb-4">Site publicado com sucesso!</p><a id="deploy-site-url" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base">Acesse seu site gratuito aqui →</a></div></div></div><!-- Rodapé grupo --><div class="text-center border-t border-slate-200 dark:border-slate-700 pt-8"><p class="text-slate-500 dark:text-slate-400 text-sm mb-4">Travou em algum passo? Sem estresse.</p><a${addAttribute(GRUPO_AJUDA, "href")} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors w-full sm:w-auto justify-center"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"></path><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.989.574 3.842 1.558 5.411L2 22l4.741-1.516A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2z"></path></svg>Entrar no grupo de ajuda gratuito</a></div></section>` })}<script>(function(){${defineScriptVars({
		DEPLOY_API,
		cfToken,
		autoDeply
	})}
  const loadingEl   = document.getElementById('deploy-loading');
  const progressEl  = document.getElementById('deploy-progress');
  const successEl   = document.getElementById('deploy-success');
  const connectWrap = document.getElementById('connect-wrap');
  const siteUrlEl   = document.getElementById('deploy-site-url');
  const deployBtn   = document.getElementById('deploy-btn');
  const tokenInput  = document.getElementById('deploy-token-input');
  const errorMsg    = document.getElementById('deploy-error-msg');
  const toggleManual = document.getElementById('toggle-manual');
  const manualWrap  = document.getElementById('manual-wrap');

  toggleManual?.addEventListener('click', () => {
    manualWrap?.classList.toggle('hidden');
    toggleManual.textContent = manualWrap?.classList.contains('hidden')
      ? 'Prefiro usar token manual ▾'
      : 'Ocultar token manual ▴';
  });

  function setProgress(msg) {
    if (progressEl) progressEl.innerHTML = msg;
  }

  async function runDeploy(token) {
    connectWrap?.classList.add('hidden');
    loadingEl?.classList.remove('hidden');
    successEl?.classList.add('hidden');

    const steps = [
      [1500,  '<p>→ Conectando à conta Cloudflare...</p>'],
      [4000,  '<p>→ Conectando à conta Cloudflare...</p><p>→ Criando banco de dados...</p>'],
      [12000, '<p>→ Conectando à conta Cloudflare...</p><p>→ Criando banco de dados...</p><p>→ Configurando armazenamento...</p>'],
      [25000, '<p>→ Conectando à conta Cloudflare...</p><p>→ Criando banco de dados...</p><p>→ Configurando armazenamento...</p><p>→ Publicando arquivos... (pode levar 30s)</p>'],
    ];
    const timers = steps.map(([delay, html]) => setTimeout(() => setProgress(html), delay));

    try {
      const res = await fetch(DEPLOY_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      timers.forEach(clearTimeout);
      const data = await res.json();

      if (data.ok && data.url) {
        loadingEl?.classList.add('hidden');
        successEl?.classList.remove('hidden');
        siteUrlEl.href = data.url + '/admin';
      } else {
        throw new Error(data.error ?? 'Algo deu errado.');
      }
    } catch (err) {
      timers.forEach(clearTimeout);
      loadingEl?.classList.add('hidden');
      connectWrap?.classList.remove('hidden');
      if (errorMsg) {
        errorMsg.textContent = err.message || 'Algo deu errado. Tente novamente.';
        errorMsg.classList.remove('hidden');
        manualWrap?.classList.remove('hidden');
      }
    }
  }

  // Auto-deploy se veio via OAuth
  if (autoDeply && cfToken) {
    runDeploy(cfToken);
  }

  // Deploy manual via token
  deployBtn?.addEventListener('click', () => {
    const token = tokenInput?.value.trim();
    if (!token) {
      if (errorMsg) {
        errorMsg.textContent = 'Cole o token antes de continuar.';
        errorMsg.classList.remove('hidden');
      }
      return;
    }
    errorMsg?.classList.add('hidden');
    runDeploy(token);
  });
})();<\/script>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/obrigado.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/obrigado.astro";
var $$url = "/obrigado";
// \0virtual:astro:page:src/pages/obrigado@_@astro
var page = () => obrigado_exports;
export { page };
