import { authorProfile, person, projectEntities, projectsItemList } from '../../../shared/seo-identity';
export type PageType = 'home' | 'portfolio' | 'projects' | 'blog' | 'post';

const baseNodes = {
  "website": {
    "@type": "WebSite",
    "@id": "https://rounakneema.in/#website",
    "url": "https://rounakneema.in",
    "name": "Rounak Neema",
    "description": "Rounak Neema's personal engineering portfolio covering cybersecurity, DevSecOps, cloud infrastructure, AI systems, backend engineering, projects, and technical writing.",
    "publisher": {
      "@id": "https://rounakneema.in/#person"
    },
    "inLanguage": "en-IN"
  },
  "person": person,
  "webpageHome": {
    "@type": "WebPage",
    "@id": "https://rounakneema.in/#webpage",
    "url": "https://rounakneema.in",
    "name": "Rounak Neema | Cybersecurity, DevSecOps & Cloud Engineering",
    "isPartOf": {
      "@id": "https://rounakneema.in/#website"
    },
    "about": {
      "@id": "https://rounakneema.in/#person"
    },
    "mainEntity": {
      "@id": "https://rounakneema.in/#person"
    },
    "inLanguage": "en-IN"
  },
  "faq": {
    "@type": "FAQPage",
    "@id": "https://rounakneema.in/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who is Rounak Neema?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Rounak Neema is a Computer Science engineering student and early-career Security & Infrastructure Engineer focused on cybersecurity, cloud infrastructure, DevSecOps, AI systems, backend engineering, and security automation."
        }
      },
      {
        "@type": "Question",
        "name": "What does Rounak Neema specialize in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Rounak Neema focuses on cybersecurity, DevSecOps, cloud infrastructure, penetration testing, network security, security automation, backend engineering, AI systems, and distributed systems."
        }
      },
      {
        "@type": "Question",
        "name": "What projects has Rounak Neema built?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Projects include Revealr, an adaptive Go network scanner and vulnerability mapping tool; OSA, an offline security auditor; MetroMind, an AI document intelligence platform; PipelineForge, a DevSecOps CI/CD automation platform; SortMail, an AI email operating layer; DevContext, a repository analysis and interview preparation project; AXIOM OS, a local-first personal AI operating system; and Dizzy, a standalone design editor in development for voice and text edits."
        }
      },
      {
        "@type": "Question",
        "name": "What technologies does Rounak Neema work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Technologies include Go, Python, Java, Bash, SQL, Docker, Kubernetes, GitHub Actions, PostgreSQL, SQLite, Git, Burp Suite, Wireshark, Nmap, Linux, networking, AI engineering, DevSecOps, and cloud infrastructure."
        }
      },
      {
        "@type": "Question",
        "name": "Is Rounak Neema open to internships and entry-level roles?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Rounak Neema's portfolio states that he is open to internships, entry-level roles, and learning-focused opportunities."
        }
      }
    ]
  },
  "projectsItemList": projectsItemList,
  "webpagePortfolio": {
    "@type": "WebPage",
    "@id": "https://rounakneema.in/portfolio#webpage",
    "url": "https://rounakneema.in/portfolio",
    "name": "Rounak Neema | Portfolio",
    "description": "Professional portfolio of Rounak Neema covering cybersecurity, DevSecOps, cloud infrastructure, security engineering, backend systems, and technical projects.",
    "isPartOf": {
      "@id": "https://rounakneema.in/#website"
    },
    "about": {
      "@id": "https://rounakneema.in/#person"
    },
    "mainEntity": {
      "@id": "https://rounakneema.in/#person"
    },
    "breadcrumb": {
      "@id": "https://rounakneema.in/portfolio#breadcrumb"
    },
    "inLanguage": "en-IN"
  },
  "education": {
    "@type": "EducationalOccupationalCredential",
    "@id": "https://rounakneema.in/#education",
    "credentialCategory": "Bachelor of Technology in Computer Science",
    "educationalLevel": "Undergraduate",
    "recognizedBy": {
      "@id": "https://rounakneema.in/#nmims"
    },
    "holder": {
      "@id": "https://rounakneema.in/#person"
    }
  },
  "nmims": {
    "@type": "CollegeOrUniversity",
    "@id": "https://rounakneema.in/#nmims",
    "name": "NMIMS University",
    "url": "https://www.nmims.edu/",
    "sameAs": "https://en.wikipedia.org/wiki/Narsee_Monjee_Institute_of_Management_Studies"
  },
  "skills": {
    "@type": "ItemList",
    "@id": "https://rounakneema.in/#skills",
    "name": "Technical Skills",
    "itemListElement": [
      {
        "@type": "Thing",
        "name": "Go"
      },
      {
        "@type": "Thing",
        "name": "Java"
      },
      {
        "@type": "Thing",
        "name": "Python"
      },
      {
        "@type": "Thing",
        "name": "Bash / Shell"
      },
      {
        "@type": "Thing",
        "name": "SQL"
      },
      {
        "@type": "Thing",
        "name": "Linux Internals"
      },
      {
        "@type": "Thing",
        "name": "TCP/IP"
      },
      {
        "@type": "Thing",
        "name": "Vulnerability Testing"
      },
      {
        "@type": "Thing",
        "name": "Threat Detection"
      },
      {
        "@type": "Thing",
        "name": "Docker"
      },
      {
        "@type": "Thing",
        "name": "Kubernetes"
      },
      {
        "@type": "Thing",
        "name": "CI/CD"
      },
      {
        "@type": "Thing",
        "name": "Git"
      },
      {
        "@type": "Thing",
        "name": "Burp Suite"
      },
      {
        "@type": "Thing",
        "name": "Wireshark"
      },
      {
        "@type": "Thing",
        "name": "Nmap"
      },
      {
        "@type": "Thing",
        "name": "PostgreSQL"
      },
      {
        "@type": "Thing",
        "name": "SQLite"
      }
    ]
  },
  "breadcrumbPortfolio": {
    "@type": "BreadcrumbList",
    "@id": "https://rounakneema.in/portfolio#breadcrumb",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rounakneema.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Portfolio",
        "item": "https://rounakneema.in/portfolio"
      }
    ]
  },
  "collectionPageProjects": {
    "@type": "CollectionPage",
    "@id": "https://rounakneema.in/projects#webpage",
    "url": "https://rounakneema.in/projects",
    "name": "Projects | Rounak Neema",
    "description": "Engineering projects by Rounak Neema across cybersecurity, DevSecOps, AI, cloud infrastructure, backend engineering, and automation.",
    "isPartOf": {
      "@id": "https://rounakneema.in/#website"
    },
    "about": {
      "@id": "https://rounakneema.in/#person"
    },
    "mainEntity": {
      "@id": "https://rounakneema.in/#projects"
    },
    "breadcrumb": {
      "@id": "https://rounakneema.in/projects#breadcrumb"
    },
    "inLanguage": "en-IN"
  },
  "breadcrumbProjects": {
    "@type": "BreadcrumbList",
    "@id": "https://rounakneema.in/projects#breadcrumb",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rounakneema.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": "https://rounakneema.in/projects"
      }
    ]
  },
  "blog": {
    "@type": "Blog",
    "@id": "https://rounakneema.in/blog#blog",
    "url": "https://rounakneema.in/blog",
    "name": "Rounak Neema � Engineering Blog",
    "description": "Technical writing covering cybersecurity, networking, Go, DevSecOps, cloud infrastructure, security engineering, and software development.",
    "publisher": {
      "@id": "https://rounakneema.in/#person"
    },
    "author": {
      "@id": "https://rounakneema.in/#person"
    },
    "inLanguage": "en-IN"
  },
  "softwareApps": projectEntities
};

export default function JsonLd({ type = 'home' }: { type?: PageType }) {
    const graph: any[] = [baseNodes.website, baseNodes.person];

    if (type === 'home') {
        if (baseNodes.webpageHome) graph.push(baseNodes.webpageHome);
        if (baseNodes.faq) graph.push(baseNodes.faq);
        if (baseNodes.projectsItemList) graph.push(baseNodes.projectsItemList);
    } else if (type === 'portfolio') {
        graph.push({
            "@type": "ProfilePage",
            "@id": authorProfile + "#profile",
            url: authorProfile,
            name: "About Rounak Neema",
            mainEntity: { "@id": person["@id"] },
        });
        if (baseNodes.education) graph.push(baseNodes.education);
        if (baseNodes.nmims) graph.push(baseNodes.nmims);
        if (baseNodes.skills) graph.push(baseNodes.skills);
        if (baseNodes.projectsItemList) graph.push(baseNodes.projectsItemList);
        if (baseNodes.softwareApps) graph.push(...baseNodes.softwareApps);
        if (baseNodes.breadcrumbPortfolio) graph.push(baseNodes.breadcrumbPortfolio);
    } else if (type === 'projects') {
        if (baseNodes.collectionPageProjects) graph.push(baseNodes.collectionPageProjects);
        if (baseNodes.projectsItemList) graph.push(baseNodes.projectsItemList);
        if (baseNodes.softwareApps) graph.push(...baseNodes.softwareApps);
        if (baseNodes.breadcrumbProjects) graph.push(baseNodes.breadcrumbProjects);
    } else if (type === 'blog') {
        if (baseNodes.blog) graph.push(baseNodes.blog);
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': graph
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
