// The site's faces, as every Estats e-mail sets them: Gmail, where the team reads this, draws its own
// Google Sans in their place
const SYSTEM = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const FONT = `Inter,'Google Sans',${SYSTEM}`;
const HEAD = `'Plus Jakarta Sans','Google Sans',${SYSTEM}`;

type EmailTemplateProps = {
  email: string;
};

export function EmailTemplate({ email }: EmailTemplateProps) {
  return (
    <div style={{ fontFamily: FONT, lineHeight: 1.6, color: "#0f172a" }}>
      <h2 style={{ margin: "0 0 12px", fontFamily: HEAD }}>Nowy zapis na waitlistę Estats</h2>
      <p style={{ margin: 0 }}>
        Adres e-mail: <strong>{email}</strong>
      </p>
    </div>
  );
}
