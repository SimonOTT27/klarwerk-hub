export const metadata = { title: "Datenschutz — Klarwerk Digital" };

export default function DatenschutzPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-3xl mx-auto prose prose-invert prose-sm">
        <h1 className="text-3xl font-bold text-white mb-2">Datenschutzerklärung</h1>
        <p className="text-slate-400 text-sm mb-10">Stand: {new Date().getFullYear()}</p>

        {[
          {
            title: "1. Verantwortlicher",
            content:
              "Verantwortlicher im Sinne der DSGVO ist Klarwerk Digital, vertreten durch den Inhaber. Kontakt über das Impressum.",
          },
          {
            title: "2. Erhobene Daten",
            content:
              "Wir erheben folgende Daten: Name und E-Mail-Adresse bei Registrierung, technische Zugriffsdaten (Server-Logs, IP-Adresse), Session-Cookies für den Login. Wir speichern keine Tracking- oder Marketing-Cookies ohne ausdrückliche Einwilligung.",
          },
          {
            title: "3. Cookies",
            content:
              "Wir verwenden technisch notwendige Cookies (Session-Cookie für den Login, Consent-Cookie). Optionale Analyse-Cookies werden nur nach deiner ausdrücklichen Zustimmung gesetzt. Du kannst die Cookie-Einstellungen jederzeit unter /cookie-einstellungen anpassen.",
          },
          {
            title: "4. Nutzung der Daten",
            content:
              "Deine Daten werden ausschließlich zur Bereitstellung unserer Services genutzt: Authentifizierung, Kontingent-Verwaltung (Credits) und Kommunikation im Rahmen deines Accounts. Eine Weitergabe an Dritte erfolgt nicht, außer wenn dies gesetzlich erforderlich ist.",
          },
          {
            title: "5. Drittanbieter",
            content:
              "Zur Analyse-Generierung nutzen wir KI-APIs (Anthropic / OpenAI). Dabei werden die von dir eingegebenen Projektdaten übertragen. Bitte gib keine personenbezogenen Daten Dritter ohne deren Einwilligung ein.",
          },
          {
            title: "6. Deine Rechte",
            content:
              "Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten sowie das Recht auf Datenübertragbarkeit. Wende dich dazu über das Impressum an uns.",
          },
          {
            title: "7. Datensicherheit",
            content:
              "Deine Daten werden verschlüsselt übertragen (HTTPS) und sicher gespeichert. Passwörter werden ausschließlich als Hashes gespeichert.",
          },
        ].map((s) => (
          <div key={s.title} className="mb-8">
            <h2 className="text-base font-semibold text-white mb-2">{s.title}</h2>
            <p className="text-slate-400 text-sm leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
