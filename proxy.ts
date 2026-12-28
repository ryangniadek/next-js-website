import { NextRequest, NextResponse } from 'next/server';

const markdownPages: Record<string, string> = {
  '/': `# Ryan Gniadek

Ryan Gniadek is an Integrations Engineer at AirOps, building production AI workflows and integrations across more than 15 CMS and CRM platforms. His work spans engineering, product, customer delivery, AI agents, and technical sales. He is focused on computer systems, infrastructure, DevOps, and software engineering.

Previously, Ryan was a Solutions Architect and ETL Engineer at Celonis and a Cloud and Data Center Infrastructure Consultant at Red Hat, advising Fortune 100 organizations on infrastructure modernization and automation. He earned an undergraduate degree in Computer Science from Virginia Tech and serves as chairman of the Young Alumni Council for the College of Engineering.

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

Ryan Gniadek is an Integrations Engineer at AirOps. He has deployed production AI workflows across 15+ CMS and CRM platforms for 50+ enterprise customers, built internal Slack agents for engineering intake and deal desk discovery, and developed the company's post-sales delivery scoping methodology. Previously, he was a Solutions Architect and ETL Engineer at Celonis and a Cloud and Data Center Infrastructure Consultant at Red Hat, where he led customer projects including an Ansible migration of 700+ automation templates that achieved $10 million in annual savings. Earlier roles include technical lead and course designer at Virginia Tech, software engineering at Anedot and Mastercard, and engineering roles at Leidos.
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
