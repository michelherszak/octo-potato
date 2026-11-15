import {topics} from '@/lib/catalog';

// Landing Page für die vorübergehend geschlossene Website.
export default function Landing({companies,articles}:{companies:number;articles:number}){
  return <main id="inhalt" className="container narrow landing">
    <section className="landing-hero">
      <p className="eyebrow">In Vorbereitung</p>
      <h1>Technologie verstehen.<br/>Unternehmen einordnen.</h1>
      <p className="landing-lead">TechThese erklärt, was hinter Technologieunternehmen steckt — verständlich, mit nachvollziehbaren Zahlen und offengelegten Quellen. Die Seite wird gerade überarbeitet und ist derzeit nicht öffentlich zugänglich.</p>
    </section>

    <section className="landing-block">
      <h2>Was hier entsteht</h2>
      <p>Zu jedem Unternehmen eine Einordnung in einfacher Sprache: Womit verdient es Geld, was treibt das Geschäft, wo liegen die Risiken. Dazu ein ausführliches Memo mit Kennzahlen aus den Pflichtveröffentlichungen der Unternehmen — jede Zahl mit Zeitraum und Quelle, verlinkt auf das Originaldokument.</p>
      <p>Die Beiträge entstehen aus eigenen Auswertungen und werden vor der Veröffentlichung redaktionell geprüft. Erscheint zu einem Unternehmen eine neue Analyse, bleibt die frühere erhalten und verweist auf die aktuelle. So bleibt nachvollziehbar, was wann gedacht wurde.</p>
    </section>

    <section className="landing-block">
      <h2>Acht Themenbereiche</h2>
      <ul className="landing-topics">{topics.map(topic=><li key={topic.id}>{topic.name}</li>)}</ul>
      <p className="muted">Unternehmen gehören oft zu mehreren Bereichen. Die Zuordnung beschreibt das Geschäftsmodell, nicht die Attraktivität einer Aktie.</p>
    </section>

    <section className="landing-block">
      <h2>Was dich erwartet</h2>
      <dl className="landing-facts">
        <div><dt>{companies}</dt><dd>recherchierte Unternehmen</dd></div>
        {articles>0&&<div><dt>{articles}</dt><dd>vorbereitete Analysen</dd></div>}
        <div><dt>8</dt><dd>Themenbereiche</dd></div>
      </dl>
      <p>Geplant sind außerdem ein Konto, mit dem man einzelnen Unternehmen folgen kann, und auf Wunsch eine Benachrichtigung per E-Mail, sobald zu einem gefolgten Unternehmen etwas Neues erscheint.</p>
    </section>

    <section className="landing-block landing-note">
      <h2>Wichtiger Hinweis</h2>
      <p>TechThese ist keine Anlageberatung und gibt keine Kauf-, Verkaufs- oder Halteempfehlungen. Die Beiträge dienen der Information und der Einordnung von Technologie und Geschäftsmodellen. Wertpapiere unterliegen Kursschwankungen bis zum Totalverlust.</p>
      <p className="muted">Betreiberangaben und Datenschutzhinweise findest du unter <a href="/rechtliches">Impressum &amp; Rechtliches</a>.</p>
    </section>
  </main>;
}
