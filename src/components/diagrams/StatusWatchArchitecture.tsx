import { Defs, Edge, Group, Label, Node, Step } from "./kit";

const ID = "sw";

/**
 * StatusWatch production architecture, derived from the repository:
 * backend/cmd/server/main.go, docker-compose.yml, docker/prometheus.yml,
 * backend/internal/worker/*, and docs/cloud-deployment.md.
 */
export function StatusWatchArchitecture() {
  return (
    <svg
      viewBox="0 0 780 620"
      role="img"
      aria-labelledby="sw-arch-title"
      aria-describedby="sw-arch-desc"
      className="h-auto w-full"
    >
      <title id="sw-arch-title">StatusWatch architecture</title>
      <desc id="sw-arch-desc">
        Browser traffic goes through Cloudflare to Caddy on an Oracle Cloud VM.
        Caddy routes the root path to an nginx frontend container and /api to
        the Go backend. The Go backend contains the REST API, a background
        health checker, a summary aggregator and a retention cleaner, and stores
        data in PostgreSQL. The health checker sends HTTP requests to monitored
        URLs and email alerts via Brevo SMTP. Prometheus scrapes the backend
        metrics and Grafana queries Prometheus; an operator reaches Grafana only
        through an SSH tunnel.
      </desc>
      <Defs id={ID} />

      {/* Boundaries */}
      <Group x={195} y={8} w={575} h={604} label="Oracle Cloud VM · Ubuntu" />
      <Group x={396} y={36} w={364} h={566} label="Docker Compose network" />
      <Group x={405} y={150} w={335} h={220} label="Go backend container" solid />

      {/* Outside the VM */}
      <Node x={10} y={30} w={150} h={58} title="Browser" sub="React app · JWT" variant="external" />
      <Node x={10} y={150} w={150} h={58} title="Cloudflare" sub="statuswatch.co.uk" variant="external" />
      <Node x={10} y={231} w={150} h={58} title="Monitored URLs" sub="users' sites & APIs" variant="external" />
      <Node x={10} y={390} w={150} h={58} title="Brevo SMTP" sub="email delivery" variant="external" />
      <Node x={10} y={520} w={150} h={58} title="Operator" sub="admin machine" variant="external" />

      {/* On the VM host */}
      <Node x={210} y={150} w={140} h={58} title="Caddy" sub="TLS · reverse proxy" />

      {/* Containers */}
      <Node x={405} y={64} w={335} h={52} title="Frontend · nginx" sub="static React + Vite build" />
      <Node x={420} y={180} w={150} h={58} title="REST API" sub="JWT · /api/*" />
      <Node x={582} y={180} w={146} h={58} title="Health checker" sub="scans every 10 s" />
      <Node x={420} y={282} w={150} h={58} title="Aggregator" sub="hourly / daily" />
      <Node x={582} y={282} w={146} h={58} title="Retention cleaner" sub="prunes raw checks" />
      <Node x={405} y={420} w={150} h={58} title="PostgreSQL 16" sub="not published" variant="store" />
      <Node x={590} y={420} w={150} h={58} title="Prometheus" sub="not published" variant="store" />
      <Node x={590} y={520} w={150} h={58} title="Grafana" sub="127.0.0.1 only" />

      {/* 1 · Browser → Cloudflare → Caddy */}
      <Edge arrowId={ID} d="M85,88 V150" />
      <Edge arrowId={ID} d="M160,179 H210" />
      <Label x={100} y={123}>HTTPS</Label>

      {/* 2 · Caddy → frontend */}
      <Edge arrowId={ID} d="M280,150 V90 H405" />
      <Label x={330} y={84}>/</Label>

      {/* 3 · Caddy → REST API */}
      <Edge arrowId={ID} d="M350,179 H388 V209 H420" />
      <Label x={354} y={171}>/api/*</Label>

      {/* 4 · Health checker → monitored URLs */}
      <Edge arrowId={ID} d="M655,238 V260 H160" />
      <Label x={207} y={278}>HTTP GET health checks</Label>

      {/* 5 · Backend ↔ PostgreSQL */}
      <Edge arrowId={ID} d="M480,370 V420" both />
      <Label x={497} y={399}>GORM</Label>

      {/* 6 · Backend → Brevo */}
      <Edge arrowId={ID} d="M405,345 H300 V419 H160" />
      <Label x={207} y={411}>SMTP</Label>

      {/* 7 · Prometheus scrapes backend, Grafana queries Prometheus */}
      <Edge arrowId={ID} d="M665,420 V370" />
      <Label x={652} y={399} anchor="end">/metrics · 5 s</Label>
      <Edge arrowId={ID} d="M665,520 V478" />
      <Label x={652} y={503} anchor="end">queries</Label>

      {/* 8 · Operator → Grafana via SSH tunnel */}
      <Edge arrowId={ID} d="M160,549 H590" dashed />
      <Label x={207} y={541}>SSH tunnel</Label>

      {/* Step markers */}
      <Step n={1} cx={85} cy={119} />
      <Step n={2} cx={280} cy={122} />
      <Step n={3} cx={388} cy={194} />
      <Step n={4} cx={345} cy={260} />
      <Step n={5} cx={480} cy={395} />
      <Step n={6} cx={300} cy={385} />
      <Step n={7} cx={665} cy={395} />
      <Step n={8} cx={330} cy={549} />
    </svg>
  );
}
