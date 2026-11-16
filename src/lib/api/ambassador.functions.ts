import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";

import { AMBASSADOR_CHANNELS } from "../ambassador";
import { AmbassadorApplicationEmail } from "../ambassador-application-email";
import { COMPANY } from "../company";

// An application to the ambassador programme, sent from the form on /ambasador:
//   await applyToAmbassadorProgram({ data: { name, email, channels, link, about, consent: true } })
// The programme takes no sign-ups of its own - the team reads each application and sends the invitation
// from ambassador.estats.pl - so the application is mailed to the team inbox, the applicant as its
// reply-to address. The handler runs server-only, so RESEND_API_KEY never reaches the browser.

const SENDER = "noreply@estats.pl";

const application = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  channels: z.array(z.enum(AMBASSADOR_CHANNELS)).min(1).max(AMBASSADOR_CHANNELS.length),
  link: z.string().trim().max(300),
  about: z.string().trim().max(1000),
  consent: z.literal(true),
});

export const applyToAmbassadorProgram = createServerFn({ method: "POST" })
  .inputValidator(application)
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const { error } = await new Resend(apiKey).emails.send({
      from: SENDER,
      to: COMPANY.email,
      replyTo: data.email,
      subject: `Estats - zgłoszenie do programu ambasadorów: ${data.name}`,
      react: AmbassadorApplicationEmail(data),
    });

    // Resend reports a refusal (an unverified domain, say) in `error` rather than throwing, so it is
    // raised here and the applicant is told to try again
    if (error) {
      throw new Error(error.message ?? "Nie udało się wysłać zgłoszenia.");
    }

    return { ok: true } as const;
  });
