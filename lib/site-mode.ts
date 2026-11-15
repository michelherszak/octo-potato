// Vorübergehende Schließung: die Website zeigt nur noch eine Landing Page.
// Arbeitsbereiche, Impressum und die Veröffentlichungsschnittstelle bleiben erreichbar,
// damit Redaktion und Betrieb weiterlaufen können.

export function siteClosed(env:{SITE_CLOSED?:string}){return env.SITE_CLOSED==='true';}

// Weiter erreichbar, auch wenn die Seite geschlossen ist.
const OPEN=[
  /^\/rechtliches(\/|$)/,   // Impressum und Datenschutz müssen abrufbar bleiben
  /^\/login(\/|$)/,/^\/konto(\/|$)/,/^\/admin(\/|$)/,/^\/auth\//,/^\/passwort-zuruecksetzen(\/|$)/,
  /^\/api\//,               // Veröffentlichung aus Evaluating Stocks, Konto- und Adminabrufe
  /^\/_next\//,/^\/favicon/,/^\/robots\.txt$/,/^\/sitemap\.xml$/,
];

// Alles andere wird auf die Landing Page geleitet; sie liegt auf der Startseite.
export function closedRedirectTarget(pathname:string){
  if(pathname==='/')return null;
  return OPEN.some(pattern=>pattern.test(pathname))?null:'/';
}
