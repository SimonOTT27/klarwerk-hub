export const metadata = { title: "Impressum — Klarwerk Digital" };

export default function ImpressumPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Impressum</h1>
        <p className="text-slate-400 text-sm mb-10">Angaben gemäß § 5 TMG</p>

        <div className="space-y-8 text-sm text-slate-400">
          <div>
            <h2 className="text-white font-semibold text-sm mb-2">Anbieter</h2>
            <p>Klarwerk Digital<br />
            [Dein Name]<br />
            [Straße und Hausnummer]<br />
            [PLZ Stadt]<br />
            Deutschland</p>
          </div>
          <div>
            <h2 className="text-white font-semibold text-sm mb-2">Kontakt</h2>
            <p>E-Mail: kontakt@klarwerk-digital.de</p>
          </div>
          <div>
            <h2 className="text-white font-semibold text-sm mb-2">Umsatzsteuer-ID</h2>
            <p>[USt-IdNr. eintragen, sobald vorhanden]</p>
          </div>
          <div>
            <h2 className="text-white font-semibold text-sm mb-2">Verantwortlich für den Inhalt</h2>
            <p>[Dein Name], Anschrift wie oben</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#0d1627] p-4 text-xs text-slate-500">
            Bitte ergänze deine vollständigen Angaben (Name, Adresse, ggf. Handelsregisternummer)
            vor dem Launch der Website.
          </div>
        </div>
      </div>
    </div>
  );
}
