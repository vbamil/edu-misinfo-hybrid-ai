import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { withAuth } from "next-auth/middleware";
import { Role } from "@prisma/client";

function enforceParticipantConsent(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/survey")) {
    const participant = request.cookies.get("participant")?.value;
    if (!participant) {
      const url = new URL("/consent", request.url);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export default withAuth(
  (request) => {
    const consentCheck = enforceParticipantConsent(request);
    if (consentCheck.headers.has("location")) {
      return consentCheck;
    }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        if (!req.nextUrl.pathname.startsWith("/dashboard")) {
          return true;
        }
        const role = token?.role as Role | undefined;
        return role === Role.ADMIN || role === Role.RESEARCHER || role === Role.REVIEWER;
      }
    }
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/survey/:path*"],
};
