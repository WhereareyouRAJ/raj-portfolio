import { useEffect, useRef } from 'react';
import awsLogo from '../assets/logos/aws.svg';
import ghaLogo from '../assets/logos/githubactions.svg';
import grafanaLogo from '../assets/logos/grafana.svg';
import dockerLogo from '../assets/logos/docker.svg';

/**
 * The hero's live platform: `terraform apply` builds the architecture node by node, then lime traffic
 * flows, grey metrics flow to monitoring, and every ~9 s a deploy rolls through the API's tasks.
 * Generic and simplified: no real hostnames, accounts or internal names.
 * Built imperatively in one effect so StrictMode's double mount cleans up fully.
 */

const NS = 'http://www.w3.org/2000/svg';
const W = 168;
const H = 62;
const LIME = '#ebf923';
const SNOW = '#f7f8f8';
const GREY = '#a1a1a6';

type NodeDef = {
  x: number; y: number; t: string; sub: string; tf: string | null; tip: string;
  ext?: boolean; tasks?: number; spark?: boolean; logo?: string;
};

const NODES: Record<string, NodeDef> = {
  users: { x: 8, y: 240, t: 'Users', sub: 'Browser and mobile', tf: null, ext: true, tip: 'Requests from the web app and API clients.' },
  waf: { x: 226, y: 240, t: 'WAF', sub: 'Rate limits, rule sets', tf: 'aws_wafv2_web_acl.edge', tip: 'Blocks abusive traffic before it reaches the app.' },
  alb: { x: 420, y: 240, t: 'Load balancer', sub: 'Multi-AZ, TLS', tf: 'aws_lb.public', tip: 'Spreads requests across healthy tasks in 3 zones.' },
  api: { x: 614, y: 240, t: 'API service', sub: 'ECS on Fargate', tf: 'aws_ecs_service.api', tasks: 3, logo: dockerLogo, tip: 'Stateless API. Rolling deploys replace tasks one at a time.' },
  cache: { x: 818, y: 140, t: 'Cache', sub: 'ElastiCache Valkey', tf: 'aws_elasticache_cluster.cache', tip: 'Sessions and hot data, multi-AZ with failover.' },
  queue: { x: 818, y: 285, t: 'Job queue', sub: 'SQS', tf: 'aws_sqs_queue.jobs', tip: 'Buffers long-running work so the API stays fast.' },
  worker: { x: 614, y: 355, t: 'Workers', sub: 'ECS on EC2', tf: 'aws_ecs_service.worker', tasks: 2, logo: dockerLogo, tip: 'Scale on queue depth, down to zero overnight in dev.' },
  gha: { x: 330, y: 10, t: 'GitHub Actions', sub: 'Build and deploy', tf: null, ext: true, logo: ghaLogo, tip: 'Builds multi-arch images and deploys on merge.' },
  oidc: { x: 614, y: 10, t: 'OIDC role', sub: 'Short-lived credentials', tf: 'aws_iam_role.deploy', tip: 'CI assumes a per-environment role. No access keys stored anywhere.' },
  cw: { x: 614, y: 470, t: 'CloudWatch', sub: 'Logs and alarms', tf: 'aws_cloudwatch_alarm.api', tip: 'Collects logs and fires alarms on errors and saturation.' },
  graf: { x: 818, y: 470, t: 'Grafana', sub: 'Dashboards', tf: null, ext: true, spark: true, logo: grafanaLogo, tip: 'One dashboard per service: latency, errors, saturation.' },
};

const EDGES: [string, string, 'r' | 'b', 'l' | 't' | 'r', string?][] = [
  ['users', 'waf', 'r', 'l'], ['waf', 'alb', 'r', 'l'], ['alb', 'api', 'r', 'l'],
  ['api', 'cache', 'r', 'l'], ['api', 'queue', 'r', 'l'], ['queue', 'worker', 'b', 'r'],
  ['gha', 'oidc', 'r', 'l', 'assume role'], ['oidc', 'api', 'b', 't', 'deploy'],
  ['worker', 'cw', 'b', 't', 'logs and metrics'], ['cw', 'graf', 'r', 'l'],
];

const anchor = (n: NodeDef, s: string): [number, number] =>
  ({ l: [n.x, n.y + H / 2], r: [n.x + W, n.y + H / 2], t: [n.x + W / 2, n.y], b: [n.x + W / 2, n.y + H] } as Record<string, [number, number]>)[s];

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e;
}

export default function LivePlatform() {
  const svgRef = useRef<SVGSVGElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = svgRef.current, log = logRef.current, tip = tipRef.current, stage = stageRef.current;
    if (!svg || !log || !tip || !stage) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true;
    const timers: number[] = [];
    const intervals: number[] = [];
    let raf = 0;

    const gE = svg.querySelector('#lp-edges')!, gP = svg.querySelector('#lp-packets')!, gN = svg.querySelector('#lp-nodes')!;
    gE.replaceChildren(); gP.replaceChildren(); gN.replaceChildren(); log.replaceChildren();
    const regionLabel = svg.querySelector('#lp-region-label') as SVGGElement;
    regionLabel.setAttribute('opacity', '0');

    // Edges
    type Edge = { p: SVGPathElement; len: number; a: string; b: string; t: SVGTextElement | null; drawn: boolean };
    const edges: Record<string, Edge> = {};
    for (const [a, b, sa, sb, label] of EDGES) {
      const [x1, y1] = anchor(NODES[a], sa), [x2, y2] = anchor(NODES[b], sb);
      let d: string;
      if (sa === 'r' && sb === 'l') { const m = (x1 + x2) / 2; d = `M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`; }
      else if (sa === 'b' && sb === 't') { const m = (y1 + y2) / 2; d = `M${x1},${y1} C${x1},${m} ${x2},${m} ${x2},${y2}`; }
      else d = `M${x1},${y1} C${x1},${y2} ${x1 + 10},${y2} ${x2},${y2}`;
      const p = el('path', { d, class: 'lp-edge' }, gE);
      const len = p.getTotalLength();
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = reduce ? '0' : String(len);
      p.style.transition = 'stroke-dashoffset .7s ease, stroke .25s, opacity .25s';
      let t: SVGTextElement | null = null;
      if (label) {
        const mid = p.getPointAtLength(len / 2);
        const hz = sa === 'r';
        t = el('text', { x: hz ? mid.x : mid.x + 10, y: hz ? mid.y - 9 : mid.y + 4, 'text-anchor': hz ? 'middle' : 'start', class: 'lp-edge-label', opacity: 0 }, gE);
        t.textContent = label;
      }
      edges[`${a}>${b}`] = { p, len, a, b, t, drawn: false };
    }

    // Nodes
    type Live = NodeDef & { g: SVGGElement; taskEls?: SVGRectElement[]; sparkEl?: SVGPolylineElement };
    const N: Record<string, Live> = {};
    for (const [k, n] of Object.entries(NODES)) {
      const outer = el('g', { transform: `translate(${n.x},${n.y})` }, gN);
      const g = el('g', { class: `lp-node${n.ext ? ' ext' : ''}`, tabindex: 0, role: 'img', 'aria-label': `${n.t}: ${n.tip}` }, outer);
      el('rect', { class: 'lp-card', width: W, height: H, rx: 11 }, g);
      const tx = n.logo ? 40 : 30;
      if (n.logo) el('image', { href: n.logo, x: 13, y: 13, width: 18, height: 18 }, g);
      else el('circle', { class: 'lp-dot', cx: 17, cy: 22, r: 3.5 }, g);
      el('text', { class: 'lp-title', x: tx, y: 27 }, g).textContent = n.t;
      el('text', { class: 'lp-sub', x: 14, y: 47 }, g).textContent = n.sub;
      const live: Live = { ...n, g };
      if (n.tasks) {
        live.taskEls = [];
        for (let i = 0; i < n.tasks; i++) live.taskEls.push(el('rect', { class: 'lp-task', x: W - 18 - (n.tasks - 1 - i) * 9, y: 36, width: 5, height: 13, rx: 1.5 }, g));
      }
      if (n.spark) live.sparkEl = el('polyline', { points: '', fill: 'none', stroke: GREY, 'stroke-width': 1.5 }, g);
      N[k] = live;
      const on = () => focusNode(k, true), off = () => focusNode(k, false);
      g.addEventListener('mouseenter', on); g.addEventListener('mouseleave', off);
      g.addEventListener('focus', on); g.addEventListener('blur', off);
    }

    function focusNode(k: string, on: boolean) {
      svg!.classList.toggle('dimmed', on);
      N[k].g.classList.toggle('focus', on);
      for (const e of Object.values(edges)) {
        if (e.a === k || e.b === k) { e.p.classList.toggle('hot', on); N[e.a === k ? e.b : e.a].g.classList.toggle('focus', on); }
      }
      if (on) {
        const r = N[k].g.getBoundingClientRect(), s = stage!.getBoundingClientRect();
        tip!.replaceChildren();
        const b = document.createElement('b');
        b.className = 'mb-0.5 block text-snow';
        b.textContent = N[k].t;
        tip!.append(b, document.createTextNode(N[k].tip));
        let left = r.left - s.left, top = r.bottom - s.top + 8;
        if (left + 260 > s.width) left = s.width - 272;
        if (top + 90 > s.height) top = r.top - s.top - 90;
        tip!.style.left = `${Math.max(8, left)}px`; tip!.style.top = `${top}px`;
        tip!.dataset.show = 'true';
      } else tip!.dataset.show = 'false';
    }

    // Terminal
    const sleep = (ms: number) => new Promise<void>((res) => { timers.push(window.setTimeout(res, reduce ? 0 : ms)); });
    function line(text: string, cls = 'text-fog') {
      const d = document.createElement('div');
      d.className = `shrink-0 truncate ${cls}`;
      d.textContent = text;
      log!.appendChild(d);
      while (log!.children.length > 16) log!.firstChild?.remove();
      return d;
    }
    async function type(text: string) {
      const d = line('', 'text-snow');
      const prompt = '$ ';
      if (reduce) { d.textContent = prompt + text; return; }
      for (let i = 1; i <= text.length && alive; i++) { d.textContent = prompt + text.slice(0, i); await sleep(26 + Math.random() * 28); }
    }
    function show(k: string) {
      N[k].g.classList.add('on');
      for (const e of Object.values(edges)) {
        if (!e.drawn && N[e.a].g.classList.contains('on') && N[e.b].g.classList.contains('on')) {
          e.drawn = true;
          e.p.style.strokeDashoffset = '0';
          timers.push(window.setTimeout(() => { e.p.style.strokeDasharray = 'none'; e.t?.setAttribute('opacity', '1'); }, reduce ? 0 : 720));
        }
      }
    }

    // Packets
    type Packet = { path: string[]; i: number; t: number; c: SVGCircleElement; speed: number };
    const packets: Packet[] = [];
    function send(path: string[], color: string, speed = 0.22, r = 4) {
      if (reduce || document.hidden) return;
      const c = el('circle', { r, fill: color }, gP);
      packets.push({ path, i: 0, t: 0, c, speed });
    }
    let last = performance.now();
    function tick(now: number) {
      const dt = Math.min(50, now - last); last = now;
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        let e = edges[p.path[p.i]];
        p.t += (p.speed * dt * 3.2) / e.len;
        if (p.t >= 1) { p.i++; p.t = 0; if (p.i >= p.path.length) { p.c.remove(); packets.splice(k, 1); continue; } e = edges[p.path[p.i]]; }
        const pt = e.p.getPointAtLength(p.t * e.len);
        p.c.setAttribute('cx', String(pt.x)); p.c.setAttribute('cy', String(pt.y));
      }
      raf = requestAnimationFrame(tick);
    }
    if (!reduce) raf = requestAnimationFrame(tick);

    const spark: number[] = [];
    function sparkTick() {
      spark.push(18 + Math.sin(Date.now() / 900) * 5 + Math.random() * 7);
      if (spark.length > 18) spark.shift();
      N.graf.sparkEl!.setAttribute('points', spark.map((v, i) => `${W - 72 + i * 3.3},${53 - v * 0.55}`).join(' '));
    }

    function traffic() {
      if (reduce) return;
      const routes = [
        ['users>waf', 'waf>alb', 'alb>api', 'api>cache'],
        ['users>waf', 'waf>alb', 'alb>api', 'api>queue', 'queue>worker'],
        ['users>waf', 'waf>alb', 'alb>api'],
      ];
      intervals.push(window.setInterval(() => send(routes[Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 2 : 1], LIME), 420));
      intervals.push(window.setInterval(() => send(['worker>cw', 'cw>graf'], GREY, 0.18, 3), 900));
    }

    let version = 41;
    async function deployLoop() {
      while (alive) {
        version++;
        await type(`gh workflow run deploy --ref v${version}`);
        if (!alive) return;
        send(['gha>oidc', 'oidc>api'], SNOW, 0.16, 4.5);
        await sleep(2300);
        line('assumed role deploy-prod (expires in 1h)', 'text-mute');
        const tasks = N.api.taskEls!;
        for (let i = 0; i < tasks.length && alive; i++) {
          tasks[i].classList.add('new'); await sleep(700);
          tasks[i].classList.remove('new');
          line(`api: task ${i + 1}/${tasks.length} on v${version}, health check passed`);
          await sleep(500);
        }
        line(`deploy v${version} complete, 0 errors, p95 212 ms`, 'text-accent');
        if (reduce) return;
        await sleep(7000);
      }
    }

    async function build() {
      await sleep(600);
      await type('terraform apply tfplan');
      line('Plan: 9 to add, 0 to change.', 'text-mute');
      regionLabel.setAttribute('opacity', '1');
      show('users'); show('gha'); show('graf');
      for (const k of ['waf', 'alb', 'api', 'cache', 'queue', 'worker', 'oidc', 'cw']) {
        if (!alive) return;
        N[k].g.classList.add('on', 'building');
        const l = line(`+ ${N[k].tf}  creating`, 'text-mute');
        await sleep(400);
        N[k].g.classList.remove('building'); show(k);
        l.textContent = `+ ${N[k].tf}  created`; l.className = 'shrink-0 truncate text-fog';
        await sleep(150);
      }
      line('Apply complete! 9 added.', 'text-accent');
      await sleep(500);
      traffic();
      sparkTick();
      if (!reduce) intervals.push(window.setInterval(sparkTick, 500));
      await sleep(2600);
      deployLoop();
    }
    build();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stageRef} id="platform" className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-[#0b0c0e]/90 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5 text-[0.9375rem]">
        <p className="text-fog">
          <span className="font-semibold text-snow">Production platform</span>, built live
        </p>
        <ul className="hidden items-center gap-5 text-sm text-fog md:flex" aria-label="Legend">
          <li className="flex items-center gap-2"><i className="h-[2px] w-4 rounded bg-accent" />traffic</li>
          <li className="flex items-center gap-2"><i className="h-[2px] w-4 rounded bg-snow" />deploys</li>
          <li className="flex items-center gap-2"><i className="h-[2px] w-4 rounded bg-fog" />metrics</li>
        </ul>
      </div>
      <div className="grid lg:grid-cols-[340px_1fr]">
        <div className="border-b border-line bg-black/40 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[0.8125rem] text-mute">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-2">platform / prod</span>
          </div>
          <div
            ref={logRef}
            aria-hidden="true"
            className="flex h-[200px] flex-col justify-end overflow-hidden px-4 py-3 font-mono text-[0.8125rem] leading-[1.8] lg:h-[470px]"
          />
        </div>
        <div className="overflow-x-auto px-3 pb-2 pt-4">
          <svg
            ref={svgRef}
            className="lp-svg block h-auto w-full min-w-[720px]"
            viewBox="0 0 1000 540"
            role="img"
            aria-label="Architecture: users reach a WAF and load balancer in front of an API service on ECS, which uses a cache and a job queue processed by workers. GitHub Actions deploys through an OIDC role; logs and metrics flow to CloudWatch and Grafana."
          >
            <rect className="lp-region" x="208" y="100" width="788" height="335" rx="14" />
            <g id="lp-region-label" style={{ transition: 'opacity .5s' }}>
              <rect x="222" y="110" width="36" height="22" rx="5" fill="#f7f8f8" />
              <image href={awsLogo} x="226" y="111" width="28" height="20" />
              <text className="lp-region-label" x="268" y="126">AWS region, VPC across 3 availability zones</text>
            </g>
            <g id="lp-edges" />
            <g id="lp-packets" />
            <g id="lp-nodes" />
          </svg>
        </div>
      </div>
      <div
        ref={tipRef}
        data-show="false"
        className="pointer-events-none absolute z-10 max-w-[260px] rounded-xl border border-line-strong bg-ink px-3.5 py-2.5 text-[0.875rem] leading-snug text-fog opacity-0 transition-opacity duration-150 data-[show=true]:opacity-100"
      />
      <p className="border-t border-line px-5 py-3 text-sm text-mute">Simplified and generic. <span className="hidden md:inline">Hover a component to see what it does.</span><span className="md:hidden">Swipe the diagram sideways to see all of it.</span></p>
    </div>
  );
}
