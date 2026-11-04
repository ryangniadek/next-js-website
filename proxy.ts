import { NextRequest, NextResponse } from 'next/server';

const markdownPages: Record<string, string> = {
  '/': `# Ryan Gniadek

Ryan Gniadek is an Integrations Engineer at AirOps and a software engineer focused on computer systems, infrastructure, DevOps, and software engineering.

Previously, Ryan was a Solutions Architect at Celonis and a Software Consultant at Red Hat. He earned an undergraduate degree in Computer Science from Virginia Tech and serves as board chair for the Young Alumni Council for the College of Engineering.

## Site map

- [Projects](/projects)
- [Work experience](/experience)
- [Contact Ryan](/contact)
- [Sitemap](/sitemap.xml)
- [LLM instructions](/llms.txt)
`,
  '/projects': `# Projects

Ryan Gniadek's projects include computer systems education, the Computer Systems Genome Project, VibeCheck, and SafeRyde.
`,
  '/experience': `# Work Experience

Ryan Gniadek is an Integrations Engineer at AirOps. Previously, he worked as a Solutions Architect at Celonis, a Software Consultant at Red Hat, and an engineer at several other organizations.
`,
  '/contact': `# Contact Ryan Gniadek

Email: rgniadek@vt.edu

LinkedIn: https://linkedin.com/in/ryangniadek
`,
};

function acceptsMarkdown(request: NextRequest) {
  return request.headers
    .get('accept')
    ?.split(',')
    .some((value) => value.trim().split(';')[0] === 'text/markdown');
}

export function proxy(request: NextRequest) {
  const responseHeaders = new Headers();
  responseHeaders.set('Vary', 'Accept, Accept-Encoding');

  if (acceptsMarkdown(request) && markdownPages[request.nextUrl.pathname]) {
    responseHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
    responseHeaders.set('Cache-Control', 'public, max-age=300');
    return new NextResponse(markdownPages[request.nextUrl.pathname], {
      status: 200,
      headers: responseHeaders,
    });
  }

  return NextResponse.next({ headers: responseHeaders });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|files/|images/).*)'],
};
