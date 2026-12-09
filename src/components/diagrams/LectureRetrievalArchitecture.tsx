import { Defs, Edge, Label, Node, Step } from "./kit";

const ID = "lr";

// Row tops and shared geometry.
const H = 52;
const rows = [40, 118, 196, 274, 352, 430, 508];
const mid = (r: number) => rows[r] + H / 2;
const L = { x: 30, w: 210 };
const C = { x: 285, w: 150 };
const R = { x: 480, w: 210 };
const lx = L.x + L.w / 2;
const rx = R.x + R.w / 2;

/**
 * Lecture retrieval architecture, derived from the repository:
 * Backend/app/main.py, search_service.py, index_manager.py, reranker.py,
 * relevance.py, answerGenerator.py, auto_ingest.py and Frontend/vite.config.js.
 */
export function LectureRetrievalArchitecture() {
  return (
    <svg
      viewBox="0 0 720 580"
      role="img"
      aria-labelledby="lr-arch-title"
      aria-describedby="lr-arch-desc"
      className="h-auto w-full"
    >
      <title id="lr-arch-title">Lecture video retrieval architecture</title>
      <desc id="lr-arch-desc">
        Left: the query path. The browser posts a question to the FastAPI /ask
        endpoint, which embeds it, searches the FAISS index, fetches matching
        transcript chunks from MongoDB, reranks and filters them, and asks the
        OpenAI API for a grounded answer before returning answer, summary and
        clip timestamps. The browser then streams the lecture video from the
        /videos static route. Right, read bottom to top: a background watcher
        detects new lecture videos, transcribes them with faster-whisper,
        chunks and embeds the transcript, writes chunks to MongoDB, rebuilds
        the FAISS index and hot-reloads it.
      </desc>
      <Defs id={ID} />

      {/* Lane headings */}
      <Label x={L.x} y={22}>QUERY · POST /ask</Label>
      <Label x={C.x} y={22}>DATA &amp; SERVICES</Label>
      <Label x={R.x} y={22}>INGESTION · BOTTOM TO TOP ↑</Label>

      {/* Query path (top to bottom) */}
      <Node x={L.x} y={rows[0]} w={L.w} title="Browser" sub="React chat UI · Vite" variant="external" />
      <Node x={L.x} y={rows[1]} w={L.w} title="Embed question" sub="all-MiniLM-L6-v2 (local)" />
      <Node x={L.x} y={rows[2]} w={L.w} title="Vector search" sub="top 8 by cosine similarity" />
      <Node x={L.x} y={rows[3]} w={L.w} title="Fetch chunks" sub="transcript text + timestamps" />
      <Node x={L.x} y={rows[4]} w={L.w} title="Rerank & relevance gates" sub="reject weak or unrelated hits" />
      <Node x={L.x} y={rows[5]} w={L.w} title="Generate answer" sub="prompt from top chunks only" />
      <Node x={L.x} y={rows[6]} w={L.w} title="JSON response" sub="answer · summary · clip times" />

      {/* Shared stores and external services */}
      <Node x={C.x} y={rows[2]} w={C.w} title="FAISS index" sub="in memory + on disk" variant="store" />
      <Node x={C.x} y={rows[3]} w={C.w} title="MongoDB" sub="transcript chunks" variant="store" />
      <Node x={C.x} y={rows[5]} w={C.w} title="OpenAI API" sub="gpt-4.1-mini" variant="external" />

      {/* Ingestion path (bottom to top) */}
      <Node x={R.x} y={rows[6]} w={R.w} title="Lecture videos" sub="Data/videos · .mp4" variant="store" />
      <Node x={R.x} y={rows[5]} w={R.w} title="Folder watcher" sub="watchdog · stable-file check" />
      <Node x={R.x} y={rows[4]} w={R.w} title="Transcribe" sub="faster-whisper → WebVTT" />
      <Node x={R.x} y={rows[3]} w={R.w} title="Parse, chunk & embed" sub="overlapping ≤35 s chunks" />
      <Node x={R.x} y={rows[2]} w={R.w} title="Rebuild FAISS index" sub="from all stored embeddings" />
      <Node x={R.x} y={rows[1]} w={R.w} title="Record & hot-reload" sub="manifest · IndexManager" />

      {/* Query path edges */}
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <Edge key={r} arrowId={ID} d={`M${lx},${rows[r] + H} V${rows[r + 1]}`} />
      ))}
      <Label x={lx + 16} y={rows[0] + H + 17}>POST /ask</Label>
      <Edge arrowId={ID} d={`M${L.x + L.w},${mid(2)} H${C.x}`} both />
      <Edge arrowId={ID} d={`M${L.x + L.w},${mid(3)} H${C.x}`} both />
      <Edge arrowId={ID} d={`M${L.x + L.w},${mid(5)} H${C.x}`} both />
      {/* Response back to the browser */}
      <Edge arrowId={ID} d={`M${L.x},${mid(6)} H14 V${mid(0)} H${L.x}`} />
      {/* Browser streams the lecture clip from the /videos static route */}
      <Edge
        arrowId={ID}
        d={`M${L.x + L.w},${rows[0] + 16} H706 V${mid(6)} H${R.x + R.w}`}
        dashed
      />
      <Label x={L.x + L.w + 16} y={rows[0] + 10}>{"GET /videos/{id}.mp4 · plays the clip"}</Label>

      {/* Ingestion edges (upwards) */}
      {[6, 5, 4, 3, 2].map((r) => (
        <Edge key={r} arrowId={ID} d={`M${rx},${rows[r]} V${rows[r - 1] + H}`} />
      ))}
      <Label x={rx - 16} y={rows[6] - 9} anchor="end">new or changed .mp4</Label>
      <Edge arrowId={ID} d={`M${R.x},${mid(3)} H${C.x + C.w}`} />
      <Edge arrowId={ID} d={`M${R.x},${mid(2)} H${C.x + C.w}`} />
      <Edge arrowId={ID} d={`M${R.x},${mid(1)} H${C.x + C.w / 2} V${rows[2]}`} dashed />
      <Label x={C.x + C.w / 2 + 10} y={mid(1) - 8}>reload</Label>

      {/* Step markers */}
      <Step n={1} cx={lx} cy={rows[0] + H + 13} />
      <Step n={2} cx={262} cy={mid(2)} />
      <Step n={3} cx={262} cy={mid(3)} />
      <Step n={4} cx={lx} cy={rows[4] - 13} />
      <Step n={5} cx={262} cy={mid(5)} />
      <Step n={6} cx={14} cy={mid(3)} />
      <Step n={7} cx={706} cy={mid(3)} />
      <Step n={8} cx={rx} cy={rows[6] - 13} />
      <Step n={9} cx={457} cy={mid(3)} />
      <Step n={10} cx={457} cy={mid(2)} />
    </svg>
  );
}
