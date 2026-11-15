import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { noRedirectCookie, signedInRedirect } from "./lib/session-hint";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// A signed-in visitor of the home page goes on to the app, before anything renders, as an HTTP
// redirect; a page opened with ?noRedirect=true keeps the home page where it is for the rest of the
// session (see session-hint.ts)
const appRedirectMiddleware = createMiddleware().server(async ({ request, next }) => {
  const redirect = signedInRedirect(request);
  if (redirect) return redirect;

  const result = await next();
  const stay = noRedirectCookie(request);
  if (!stay) return result;

  const response = new Response(result.response.body, result.response);
  response.headers.append("set-cookie", stay);
  return response;
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, appRedirectMiddleware],
}));
