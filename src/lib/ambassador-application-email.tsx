type AmbassadorApplicationEmailProps = {
  name: string;
  email: string;
  channels: readonly string[];
  link: string;
  about: string;
};

// The team's copy of an application to the ambassador programme: who applied, where they would recommend
// Estats and what they wrote about themselves. Replying to it answers the applicant.
export function AmbassadorApplicationEmail({
  name,
  email,
  channels,
  link,
  about,
}: AmbassadorApplicationEmailProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.6, color: "#0f172a" }}>
      <h2 style={{ margin: "0 0 12px" }}>Nowe zgłoszenie do programu ambasadorów</h2>
      <p style={{ margin: "0 0 4px" }}>
        Imię i nazwisko: <strong>{name}</strong>
      </p>
      <p style={{ margin: "0 0 4px" }}>
        Adres e-mail: <strong>{email}</strong>
      </p>
      <p style={{ margin: "0 0 4px" }}>
        Gdzie poleci Estats: <strong>{channels.join(", ")}</strong>
      </p>
      {link && (
        <p style={{ margin: "0 0 4px" }}>
          Profil lub strona: <strong>{link}</strong>
        </p>
      )}
      {about && <p style={{ margin: "12px 0 0", whiteSpace: "pre-wrap" }}>{about}</p>}
    </div>
  );
}
