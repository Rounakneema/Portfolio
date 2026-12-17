import { NextResponse } from 'next/server';
import { getProjectBySlug } from '@/lib/projects';

export async function GET() {
  const project = getProjectBySlug('pipelineforge');
  
  if (!project) {
    return new NextResponse('Project not found', { status: 404 });
  }

  const content = `# ${project.title}

> ${project.subtitle}

## Overview
${project.fullDescription}

- [Official Domain](https://pipelineforge.rounakneema.in)
- [Author: Rounak Neema](https://rounakneema.in)
- [Source Repository](https://github.com/Rounakneema/PipelineForge)
- [Successful test CI run](https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404)

## Architecture & Features
${project.solution}

### Key Capabilities
${project.bullets.map(b => `- **${b.label}**: ${b.text}`).join('\n')}

### Technologies Used
${project.tech.join(', ')}

### Project scope
${(project.metrics ?? []).map(m => `- **${m.label}**: ${m.value}`).join('\n')}

## Author & Related Projects
- [Author: Rounak Neema](https://rounakneema.in)
- [GitHub Profile](https://github.com/rounakneema)
- [LinkedIn Profile](https://linkedin.com/in/Rnks23)

### Also By Rounak Neema
- [SortMail - AI Email Layer](https://sortmail.rounakneema.in)
- [PipelineForge - DevSecOps](https://pipelineforge.rounakneema.in)
- [MetroMind - Document AI](https://metromind.rounakneema.in)
- [AXIOM OS - Local AI](https://axiomos.rounakneema.in)
- [OSA - Security Analytics](https://osa.rounakneema.in)
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
    },
  });
}



export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
    },
  });
}
