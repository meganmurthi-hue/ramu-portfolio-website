import React from "react";

const featuredWork = [
  {
    title: "TSYS Platform & Major Card Conversions",
    scope: "5M+ Active Customer Accounts",
    summary:
      "Directed end-to-end agile roadmap planning and migrations of legacy credit card portfolios to modern target platforms (TSYS) across Visa, Mastercard, Amex, and Line of Credit (LOC) products with zero data corruption.",
    stack: ["TSYS", "Informatica", "SQL", "ServiceNow", "Jira", "Confluence"],
  },
  {
    title: "Legacy-to-Cloud Architecture Transformation",
    scope: "Sub-100ms Real-Time Processing",
    summary:
      "Architected strategic modernization from 30-year-old monolithic mainframe systems to event-driven RESTful microservices on AWS (ECS, EKS) and Docker/Kubernetes using Domain-Driven Design (DDD), Redis, and PostgreSQL.",
    stack: ["AWS ECS & EKS", "Docker", "Kubernetes", "Redis", "PostgreSQL", "DDD"],
  },
  {
    title: "Dollar-to-Dollar Financial Reconciliation",
    scope: "100% Audit Precision",
    summary:
      "Built automated ledger audit and exception-handling pipelines using SQL, Python (Pandas), AWS Athena, and Apache Airflow to reconcile target system balances against legacy general ledgers, cutting resolution times from days to hours.",
    stack: ["SQL", "Python (Pandas)", "AWS Athena", "Apache Airflow", "Collibra", "Apache Atlas"],
  },
  {
    title: "Real-Time Data Streaming & AI Anomaly Detection",
    scope: "4-Hour Batch Window Reduction",
    summary:
      "Re-engineered legacy batch file processing into real-time event-driven streaming pipelines with Apache Kafka and Snowflake, and deployed Scikit-Learn anomaly detection with Tableau executive dashboards.",
    stack: ["Apache Kafka", "Confluent Schema Registry", "Snowflake", "Scikit-Learn", "Tableau"],
  },
];

const skillGroups = [
  {
    category: "Core Platforms & Networks",
    items: ["TSYS", "Base24", "Visa", "Mastercard", "Amex", "Line of Credit (LOC)"],
  },
  {
    category: "Cloud & Architecture",
    items: [
      "AWS (ECS, EKS, Athena, Route 53, CloudWatch)",
      "Docker",
      "Kubernetes",
      "Microservices",
      "RESTful APIs",
      "DDD",
      "Terraform",
    ],
  },
  {
    category: "Data, Big Data & Analytics",
    items: [
      "Data Warehousing (EDW/EDL)",
      "Big Data Hadoop",
      "ETL (Informatica, DataStage)",
      "SQL",
      "Python (Pandas)",
      "Apache Kafka",
      "Confluent Schema Registry",
      "Snowflake",
      "Tableau",
      "Business Intelligence Tools",
    ],
  },
  {
    category: "Infrastructure & Security",
    items: [
      "Thales/SafeNet HSMs",
      "SAN & Server Provisioning",
      "Network Gateways",
      "PCI-DSS 4.0",
      "Qualys",
      "HashiCorp Vault",
    ],
  },
  {
    category: "Telemetry & Operations",
    items: [
      "Splunk",
      "Dynatrace",
      "Datadog",
      "Grafana",
      "OpenTelemetry",
      "Jaeger",
      "PagerDuty",
      "ServiceNow",
      "Jira & Confluence",
    ],
  },
];

const experience = [
  {
    role: "Senior Product Delivery Manager — Card Modernization & Conversions",
    company: "Global Credit Card & Payment Processing",
    period: "2016 – Present",
    highlights: [
      "Spearheaded agile roadmap planning and seamless cutovers for 5M+ active customer accounts across Visa, Mastercard, Amex, and LOC products.",
      "Architected legacy mainframe-to-cloud migrations on AWS (ECS, EKS) with Docker/Kubernetes, Redis, and PostgreSQL.",
      "Established automated data governance and lineage tracking using Collibra and Apache Atlas to satisfy SOX and OCC audit standards.",
    ],
  },
  {
    role: "Senior Bigdata Hadoop Consultant & Production Support",
    company: "Scotiabank · Toronto, ON",
    period: "Nov 2019 – Present",
    highlights: [],
  },
  {
    role: "Senior Bigdata Hadoop Consultant",
    company: "CGI · Toronto, ON",
    period: "Nov 2016 – Oct 2019",
    highlights: [],
  },
  {
    role: "Product Delivery Lead — Core Infrastructure & Production Support",
    company: "Tenured Experience",
    period: "Previous Era",
    highlights: [
      "Generated $4.2M+ in annual recurring operational savings by optimizing mainframe MIPS (22%) and establishing Terraform/AWS FinOps controls (18% monthly cloud savings).",
      "Sustained 99.99% system uptime SLA with AWS Route 53 HA failover and reduced MTTR by up to 55% using Splunk, Dynatrace, OpenTelemetry, and Jaeger.",
      "Directed server provisioning, SAN scaling, Thales/SafeNet HSMs, and Qualys/HashiCorp Vault audits for full PCI-DSS 4.0 compliance.",
    ],
  },
  {
    role: "Subject Matter Expert",
    company: "J.P. Morgan · Toronto, ON",
    period: "Mar 2012 – Oct 2016",
    highlights: [],
  },
  {
    role: "Senior Software Engineer",
    company: "Northbridge Financial Corporation · Toronto, ON",
    period: "Oct 2011 – Mar 2012",
    highlights: [],
  },
  {
    role: "Senior Program Specialist",
    company: "Scotiabank · Toronto, ON",
    period: "Jan 2011 – Sep 2011",
    highlights: [],
  },
  {
    role: "ETL (DataStage) Developer and Support",
    company: "IBM · Essex Junction, VT, USA",
    period: "Feb 2003 – Sep 2010",
    highlights: [],
  },
  {
    role: "Earlier Career — ETL & Application Development",
    company: "Aetna · Vanguard · Lockheed Martin · American Bureau of Shipping · Johnson & Johnson",
    period: "Mar 1998 – Jan 2003",
    highlights: [],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-bold text-lg tracking-tight text-slate-900">
            Ramu Budarapu
          </a>
          <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-700 transition-colors">About</a>
            <a href="#work" className="hover:text-blue-700 transition-colors">Featured Work</a>
            <a href="#experience" className="hover:text-blue-700 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-blue-700 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-blue-700 transition-colors">Contact</a>
          </nav>
          <a
            href="#contact"
            className="sm:hidden text-sm font-semibold text-blue-700"
          >
            Contact
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Intro / Hero */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-20 sm:py-24">
            <p className="text-sm font-medium text-blue-700 mb-3">
              Mississauga / Toronto, Ontario, Canada
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Ramu Budarapu
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-slate-700 mb-6 max-w-3xl">
              Product Delivery Manager &amp; Senior Big Data / ETL Consultant
            </p>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8">
              Directing high-impact technology modernizations, core credit card portfolio conversions
              for 5M+ active accounts, enterprise data warehousing, and 24/7 production support.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
              >
                Get in touch
              </a>
              <a
                href="https://www.linkedin.com/in/ramu-budarapu/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-900 text-sm font-semibold hover:bg-slate-200 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/meganmurthi-hue"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-900 text-sm font-semibold hover:bg-slate-200 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">About me</h2>
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4 text-slate-600 leading-relaxed max-w-3xl">
            <p>
              Accomplished and strategic <strong className="text-slate-900 font-semibold">Product Delivery Lead</strong> and{" "}
              <strong className="text-slate-900 font-semibold">Senior Big Data Consultant</strong> with over a decade of
              expertise directing high-impact technology modernizations and core portfolio conversions within the global
              credit card and payment processing industries.
            </p>
            <p>
              Proven success managing large-scale migrations from legacy mainframe architectures to cloud-native
              infrastructure for <strong className="text-slate-900 font-semibold">5M+ active portfolios</strong> spanning
              Visa, Mastercard, Amex, and Line of Credit (LOC) products. Core expertise in Designing and Development of
              Data Warehousing &amp; Decision Support (DW/DSS) systems, Data Integration, ETL, Big Data Hadoop, and BI
              applications for Large Enterprise Data Warehouses/Lakes (EDW/EDL), alongside technical data lineage,
              dollar-to-dollar financial reconciliation, and 24/7 production application support.
            </p>
          </div>
        </section>

        {/* Featured Work */}
        <section id="work" className="bg-white border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-8">Featured work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredWork.map((item) => (
                <article
                  key={item.title}
                  className="border border-slate-200 rounded-xl p-6 bg-slate-50/60 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-blue-700 mb-1.5">{item.scope}</p>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience" className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-8">Work experience</h2>
          <div className="space-y-4">
            {experience.map((job) => (
              <article
                key={`${job.role}-${job.period}`}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">{job.role}</h3>
                    <p className="text-sm font-medium text-blue-700">{job.company}</p>
                  </div>
                  <span className="inline-block self-start text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-md shrink-0">
                    {job.period}
                  </span>
                </div>
                {job.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-600 list-disc pl-5">
                    {job.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-white border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-8">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group) => (
                <div key={group.category} className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
                  <h3 className="text-sm font-bold text-slate-900 mb-3">{group.category}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-5xl mx-auto px-6 py-16 sm:py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">Contact</h2>
          <p className="text-slate-600 mb-6">
            Feel free to reach out by email or connect on LinkedIn and GitHub.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:bramu@hotmail.com"
              className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
            >
              bramu@hotmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/ramu-budarapu/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-sm font-semibold hover:border-blue-700 transition-colors"
            >
              linkedin.com/in/ramu-budarapu
            </a>
            <a
              href="https://github.com/meganmurthi-hue"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-sm font-semibold hover:border-blue-700 transition-colors"
            >
              github.com/meganmurthi-hue
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <div className="max-w-5xl mx-auto px-6">
          &copy; 2026 Ramu Budarapu. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
