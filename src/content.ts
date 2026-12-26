/**
 * All site text lives here. Edit this file to change what the site says —
 * no other file needs to change for normal content updates.
 */

export const content = {
  name: 'Raj Kumar Singh',
  title: 'DevOps Engineer',
  location: 'Gurgaon, India',

  /** Words that rotate under the name in the hero. */
  roles: ['DevOps Engineer', 'Cloud Infrastructure', 'Platform & Reliability'],

  summary:
    'DevOps Engineer and **first DevOps hire** at an AI video-editing startup, owning **cloud infrastructure, CI/CD, observability and load testing** across AWS, Azure and GCP. Hands-on with Terraform, GitHub Actions, Docker, ECS, Kubernetes and Grafana. Skilled in **root-cause analysis**, **cost optimization** and **keyless cloud security**.',

  contact: {
    linkedin: 'https://www.linkedin.com/in/raj-devops',
    github: 'https://github.com/WhereareyouRAJ',
    // Shown as the "Email me" button. '' hides it.
    email: 'rajx4684@gmail.com',
    // Web3Forms access key (free, from web3forms.com, sent to the inbox you want messages in).
    // Safe to keep in frontend code: it can only deliver mail to that inbox. '' hides the form.
    formKey: 'b51e5848-9aad-43a2-ac00-29da78bb09cb',
  },


  /** Short line under the name in the hero. */
  lead:
    'DevOps engineer. I build cloud platforms on **AWS with Terraform**, ship them through **CI/CD without stored keys**, and keep them observable after launch.',

  /** Highlights under the hero. `value` animates as a counter; `text` is shown as-is. */
  stats: [
    { prefix: '~', value: 70, suffix: '%', text: '', label: 'dev compute cost cut' },
    { prefix: '', value: 3, suffix: '', text: '', label: 'environments in Terraform' },
    { prefix: '', value: 3, suffix: '', text: '', label: 'clouds: AWS, Azure and GCP' },
    { prefix: '', value: 100, suffix: '', text: '', label: 'concurrent users load-tested' },
    { prefix: '', value: 0, suffix: '', text: 'OIDC', label: 'keyless CI and AI access' },
  ],

  /** Logos in the "Tools I use" strip (files live in src/assets/logos). */
  tools: [
    { key: 'aws', name: 'AWS' },
    { key: 'terraform', name: 'Terraform' },
    { key: 'githubactions', name: 'GitHub Actions' },
    { key: 'docker', name: 'Docker' },
    { key: 'kubernetes', name: 'Kubernetes' },
    { key: 'grafana', name: 'Grafana' },
    { key: 'prometheus', name: 'Prometheus' },
    { key: 'azure', name: 'Azure' },
    { key: 'gcp', name: 'Google Cloud' },
    { key: 'linux', name: 'Linux' },
    { key: 'nginx', name: 'NGINX' },
    { key: 'bash', name: 'Bash' },
    { key: 'python', name: 'Python' },
    { key: 'git', name: 'Git' },
  ],

  /**
   * The big scroll statement. Words wrapped in *asterisks* are set in the serif accent.
   */
  statement:
    'I build platforms that *deploy* themselves, scale on their own and tell you when something *breaks.*',

  caseStudies: [
    {
      tone: 'paper',
      title: 'Cut dev compute cost by about 70% without touching working hours.',
      problem: 'EC2 was 68% of the cloud bill, and the dev environment ran 24/7, sized for far more load than a small team needs.',
      did: [
        '`EventBridge Scheduler` calls the ECS and Auto Scaling APIs directly, no Lambda: services stop at night and instance groups scale to zero.',
        '`lifecycle ignore_changes` so a routine terraform apply never quietly undoes the schedule.',
        'Right-sized oversized instance types.',
      ],
      gotcha: 'A queue worker’s instance stayed up all night with zero tasks. The Application Auto Scaling **min_capacity = 1** floor was silently blocking scale-in. Set to 0 in dev, kept at 1 in prod on purpose.',
      metric: '~70%',
      metricLabel: 'lower dev compute cost',
      status: '',
    },
    {
      tone: 'lime',
      title: 'Keyless access across AWS, GCP and Azure.',
      problem: 'App servers and developer machines called Google’s AI APIs with long-lived keys and personal credentials.',
      did: [
        'A least-privilege ECS task role per environment.',
        '`Workload Identity Federation`: AWS workloads trade their role identity for short-lived Google tokens. Azure developer VMs do the same through managed identity.',
        'Rolled out dev first, verified, then prod. Personal roles removed last.',
      ],
      gotcha: 'One developer still got a 403. “Sign out” had only **disconnected** the session, so it predated the new config. A real logoff fixed it.',
      metric: '95 / 95',
      metricLabel: 'production AI calls succeeded, zero auth errors',
      status: '',
    },
    {
      tone: 'paper',
      title: 'Terraform CI/CD with guardrails on every change.',
      problem: 'Terraform ran from laptops, with no review, no scanning and no audit trail.',
      did: [
        'Every pull request runs `fmt`, `validate`, `TFLint`, `Checkov`, `gitleaks` (redacted output), `zizmor` and `actionlint`.',
        'Plan runs through a **read-only OIDC role**, and every action is pinned to a commit SHA.',
        'Approval-gated applies per environment from the saved plan, under a concurrency lock, rolling out next.',
      ],
      gotcha: '',
      metric: '4 roots',
      metricLabel: 'checked on every pull request',
      status: '',
    },
  ],

  /** "How I work" strip under the big statement. */
  principles: [
    { title: 'Plan first, then change.', text: 'Nothing touches prod without a reviewed plan.' },
    { title: 'Prove it’s fixed.', text: 'Re-run the same test, compare the numbers.' },
    { title: 'Every incident gets a write-up.', text: 'Root cause, fix, lesson.' },
    { title: 'Secrets never leave the vault.', text: 'Not in code, not in logs, not in chat.' },
    { title: 'Least privilege by default.', text: 'Short-lived credentials, one role per job.' },
  ],

  /** "Beyond the code" section. Only the load-testing card shows numbers. */
  beyond: {
    intro: 'The work around the code: proving the platform holds under load, getting it ready to launch, and handing it over.',
    loadTest: {
      tone: 'lime',
      title: 'Found the bottleneck before users did.',
      problem: 'Ran staged load tests at 25, 50 and 100 concurrent users on a production-like staging environment.',
      did: [
        'At 100 users, hosts hit 100% CPU and AI tasks timed out. The cause: worker tasks had **no CPU reservation**, so the scheduler packed them by memory only.',
        'Gave them a real CPU reservation and raised the scaling ceiling, then re-ran the same test to prove it.',
      ],
      gotcha: 'Scale-out alone wasn’t the fix. Existing sessions stayed on the old, overloaded tasks.',
      metric: '90% → 97.8%',
      metricLabel: 'journeys succeeded at 100 users',
      metricNote: 'Chat start p95 8.3 s → 3.6 s, 0 server errors, 0 crashes.',
    },
    launch: {
      tone: 'paper',
      title: 'Owned the DevOps side of go-live.',
      problem: 'The DevOps items and launch-gate checks for go-live: multi-AZ, MFA on every account, no root keys, runbooks.',
      did: [
        'Sorted alerts into **page** (service down, 5xx) and **inform** (CPU, memory), so on-call isn’t woken by noise.',
      ],
      gotcha: 'Two alarms showed OK forever: they watched a metric that didn’t exist, and missing data counted as healthy.',
    },
    onboarding: {
      title: 'Handed over a platform, not a password list.',
      text: 'When a second DevOps engineer joined, I prepared the handover: **architecture diagrams**, a README, a **step-by-step infrastructure guide** and an onboarding plan covering access, environments and runbooks.',
    },
  },

  /** KodeKloud course certificates, newest first. `url` is empty until links are added. */
  certifications: {
    issuer: 'KodeKloud, 2025',
    items: [
      { name: 'AWS Networking Fundamentals', date: 'Sep 2025', url: '' },
      { name: 'AWS IAM', date: 'Sep 2025', url: '' },
      { name: 'Helm for Beginners', date: 'May 2025', url: '' },
      { name: 'Terraform Basics', date: 'May 2025', url: '' },
      { name: 'Kubernetes for the Absolute Beginners', date: 'Apr 2025', url: '' },
      { name: 'Docker for the Absolute Beginner', date: 'Mar 2025', url: '' },
      { name: 'Jenkins for Beginners', date: 'Mar 2025', url: '' },
      { name: 'Git for Beginners', date: 'Mar 2025', url: '' },
      { name: 'Shell Scripts for Beginners', date: 'Mar 2025', url: '' },
      { name: 'Linux Basics', date: 'Mar 2025', url: '' },
      { name: 'Fundamentals of DevOps', date: 'Feb 2025', url: '' },
      { name: 'DevOps Pre-Requisite Course', date: 'Feb 2025', url: '' },
    ] as { name: string; date: string; url?: string }[],
  },

  incident: {
    title: '“Connection issue” on an AI feature',
    steps: [
      { label: 'Symptom', text: 'One AI feature failed in dev with a “Connection issue” toast. It worked fine locally.' },
      { label: 'Why it was hard', text: 'App logs only said `Child process died`, no traceback. The 1-minute memory dashboard peaked near 3.2 GB of a 6 GB limit, which looked fine.' },
      { label: 'Investigation', text: 'The host’s kernel log (`dmesg`) showed a **memory cgroup OOM kill**. One worker spiked to {{3.5–4.8 GB}} while fitting colour lookup tables (parallel interpolation on a 65³ grid), with 4 workers sharing one 6 GB limit.' },
      { label: 'Root cause', text: 'Short memory spikes from parallel work inside one worker. One-minute metrics averaged them away.' },
      { label: 'Fix', text: 'Developers capped the parallel jobs and downscaled frames (the real fix). Infra gave short-term memory relief.' },
      { label: 'Lesson', text: 'For “worker died” errors, **check the kernel log for OOM first**. Dashboards hide spikes shorter than their sample window.' },
    ],
  },

  incident2: {
    title: 'The memory leak that wasn’t',
    text: 'Worker memory kept growing under load and looked like a leak. With `memray` and `gdb` (`malloc_trim`) I showed most of it was **freed-but-retained heap**, not a leak: {{−525 MB}} came back from one worker. That led to targeted fixes (trim after heavy operations, preload in the master before fork, worker recycling) instead of a rewrite.',
  },

  platform: {
    heading: 'A platform built from scratch',
    intro:
      'The shape of the AWS platform I designed in **modular Terraform**: multi-AZ, autoscaled, and deployed by GitHub Actions through OIDC with **no long-lived keys**.',
  },

  experience: [
    {
      role: 'DevOps Engineer',
      company: 'PlanetAI Technologies Private Limited',
      period: 'Apr 2026 – Present',
      points: [
        {
          title: 'End-to-end ownership',
          text: 'Owned **end-to-end DevOps** for an AI video-editing product — cloud infrastructure, CI/CD, observability, security and the launch plan (multi-AZ HA, alerting, runbooks) — while **onboarding a second DevOps engineer**.',
        },
        {
          title: 'AWS platform in Terraform',
          text: '**Architected the AWS platform from scratch** in modular `Terraform` across {{dev, staging and prod}}: multi-AZ VPC, `ECS` (EC2 + Fargate), ALB + WAF, ElastiCache, SQS and autoscaling, plus Azure Virtual Desktop with GPU hosts.',
        },
        {
          title: 'Application CI/CD',
          text: 'Built `GitHub Actions` pipelines for {{3 services and 2 shared libraries}} with multi-arch (x86 + ARM) Docker builds to ECR and **keyless OIDC deploys** using a separate AWS role per environment, enabling branch-per-environment releases with weekly security scans.',
        },
        {
          title: 'Terraform CI/CD (in progress)',
          text: 'Building a **Terraform CI/CD pipeline** across {{4 roots}} — `TFLint`, `Checkov` and an auto-updated plan comment on every PR, **approval-gated applies (in progress)** through a least-privilege OIDC role, and supply-chain checks (SHA-pinned actions, zizmor, gitleaks).',
        },
        {
          title: 'Observability and load testing',
          text: 'Implemented observability with structured JSON logging, `CloudWatch` alarms and `Grafana` dashboards, and load-tested the platform with real-user journeys at up to {{100 concurrent users}} — **tracing failures to root causes** (reconnect gaps, CPU-starved workers, slow scale-out) and disproving a suspected memory leak.',
        },
        {
          title: 'Cost and security',
          text: '**Reduced dev EC2 compute cost** by {{~70%}} through scheduled nightly shutdown, Graviton migration and right-sizing; secured cross-cloud access with `Workload Identity Federation`, least-privilege IAM with MFA and self-hosted `Infisical`.',
        },
      ],
    },
  ],

  projects: [
    {
      name: 'GenAI on Amazon EKS',
      stack: ['AWS EKS', 'Terraform', 'Kubernetes', 'Docker', 'Helm', 'vLLM', 'S3', 'IAM', 'Python'],
      points: [
        'Provisioned the AWS infrastructure with `Terraform`.',
        'Deployed **AI/ML workloads** on `EKS` with manifests and `Helm`.',
        'Ran LLM inference with `vLLM`, including **baseline and saturation benchmarking**.',
        '**Fine-tuned models with LoRA** and served them with `vLLM`.',
        'Built a **RAG workflow**; integrated AI agent workflows with `Strands` and explored `MCP`.',
        'Gave workloads S3 access via IAM and the `S3 CSI Driver` with **no long-lived credentials**.',
      ],
      link: '', // optional: a GitHub repo URL; leave '' to hide the link
    },
  ],

  skills: [
    {
      group: 'Cloud',
      items: [
        'AWS ECS', 'EC2', 'Fargate', 'VPC', 'ALB', 'WAF', 'ElastiCache', 'SQS', 'IAM', 'CloudWatch',
        'EventBridge', 'SSM', 'ECR', 'EKS', 'S3', 'Azure Virtual Desktop', 'Entra ID', 'Key Vault',
        'GCP Vertex AI', 'Workload Identity Federation',
      ],
    },
    {
      group: 'IaC & CI/CD',
      items: ['Terraform', 'TFLint', 'GitHub Actions OIDC', 'Jenkins', 'ArgoCD', 'SonarQube', 'Git'],
    },
    {
      group: 'Containers & observability',
      items: ['Docker', 'ECS', 'Kubernetes / EKS', 'Helm', 'Kustomize', 'Grafana', 'Prometheus', 'CloudWatch'],
    },
    {
      group: 'Security',
      items: [
        'IAM least privilege', 'OIDC', 'WIF', 'Infisical', 'Trivy', 'Cosign', 'Checkov', 'zizmor',
        'actionlint', 'Gitleaks', 'Semgrep', 'Bandit', 'TruffleHog',
      ],
    },
    {
      group: 'Data & scripting',
      items: ['MongoDB Atlas', 'Valkey / Redis', 'Cloudflare R2', 'Bash', 'Python', 'Linux'],
    },
  ],

  /** Short tool names that scroll in the marquee strip. */
  marquee: [
    'Terraform', 'AWS', 'GitHub Actions', 'Docker', 'Kubernetes', 'ECS', 'Grafana', 'Prometheus',
    'Azure', 'GCP', 'Helm', 'ArgoCD', 'Checkov', 'Infisical', 'vLLM', 'Python', 'Bash', 'Linux',
  ],

  contactSection: {
    heading: 'Let’s talk infrastructure',
    text: 'Open to **DevOps, cloud and platform roles** in Gurgaon, Delhi NCR or remote. The fastest way to reach me is **LinkedIn**.',
  },
} as const;

export type Content = typeof content;
