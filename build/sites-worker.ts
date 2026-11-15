import handler from "vinext/server/fetch-handler";
import {accountStorageConfig,emailDeliveryConfig} from '../lib/account-runtime';
import {dispatchArticleEmails} from '../lib/notifications';
import {cleanupAccounts} from '../lib/accounts';
import {privateHeaders} from '../lib/account-http';
import {toDataPoint,trafficEvent} from '../lib/traffic';
import {closedRedirectTarget,siteClosed} from '../lib/site-mode';

export default {
  scheduled(_event: ScheduledController, env: Cloudflare.Env, ctx: ExecutionContext) {
    const config = emailDeliveryConfig(env);
    if (config && env.EMAIL_UPDATES_ENABLED === 'true') {
      ctx.waitUntil(dispatchArticleEmails(config.db, config.secret, config.base, config.send));
    } else if (env.DB) ctx.waitUntil(cleanupAccounts(env.DB));
  },
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext) {
    const target=new URL(request.url);
    // Geschlossene Seite: öffentliche Inhalte führen auf die Landing Page.
    if(siteClosed(env)&&(request.method==='GET'||request.method==='HEAD')){
      const redirect=closedRedirectTarget(target.pathname);
      if(redirect)return Response.redirect(target.origin+redirect,302);
    }
    const accountPath=target.pathname==='/konto'||target.pathname.startsWith('/konto/');
    const storage=accountPath?accountStorageConfig(env):null;
    if(request.method==='GET'&&storage&&target.origin!==storage.base)
      return Response.redirect(storage.base+target.pathname+target.search,302);
    const started = Date.now();
    const response = await handler.fetch(request, env, ctx);
    // Serverseitige Zählung ohne Cookie und ohne IP; ein Fehler hier darf die Antwort nie stören.
    if (env.TRAFFIC) {
      try {
        const event = trafficEvent(request, response.status, Date.now() - started);
        if (event) env.TRAFFIC.writeDataPoint(toDataPoint(event));
      } catch { /* Messung ist nachrangig gegenüber der Auslieferung. */ }
    }
    const path = target.pathname;
    if (path === '/konto' || path.startsWith('/konto/') || path.startsWith('/api/account/')) {
      const protectedResponse = new Response(response.body, response);
      for (const [key, value] of Object.entries(privateHeaders)) protectedResponse.headers.set(key, value);
      return protectedResponse;
    }
    return response;
  },
};
