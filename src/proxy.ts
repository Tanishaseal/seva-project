import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/config/projects";

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (projects.some(project => project.slug === slug)) {
    return NextResponse.next();
  }

  // Set the status before a streamed project response can commit its headers.
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

export const config = { matcher: "/activities-and-projects/:slug" };
