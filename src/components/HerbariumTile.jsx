// IBVU v6.18 — new file. The Herbarium tile on the home page, under the three pillar cards
// ("the specimen cabinet"): the title Herbarium Scientifica, one sentence, an "Enter the
// Herbarium" button (to ibvu.org/educate/hs) and three drawn specimen sheets (Olive leaf,
// Ginkgo, Turmeric), each opening that herb's page. The title, sentence and button wording
// can be changed in admin → Pages → Home. The paper counts are the PubMed numbers saved
// for each herb on 30 Nov 2026.
import { Link } from 'react-router-dom';
import { usePage } from '../lib/content.js';

const SPECIMENS = [
  { slug: "olive-leaf", name: "Olive leaf", latin: "Olea europaea", papers: "28,459", tilt: "left",
    drawing: "olive", label: "Line drawing of an olive sprig" },
  { slug: "ginkgo", name: "Ginkgo", latin: "Ginkgo biloba", papers: "5,914", tilt: "front",
    drawing: "ginkgo", label: "Line drawing of a ginkgo leaf" },
  { slug: "turmeric", name: "Turmeric", latin: "Curcuma longa", papers: "9,464", tilt: "right",
    drawing: "turmeric", label: "Line drawing of a turmeric plant and root" },
];

function Drawing({ kind, label }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", role: "img", "aria-label": label };
  if (kind === "olive") return (
    <svg viewBox="0 0 168 200" {...common}>
      <path d="M84 196 C82 150 88 110 96 70 C100 50 108 30 118 12" />
      <path d="M90 150 C70 146 52 134 44 118 C62 120 78 132 90 150z" />
      <path d="M88 128 C104 120 122 118 136 122 C124 132 104 136 88 128z" />
      <path d="M92 104 C74 98 60 84 56 68 C72 74 86 88 92 104z" />
      <path d="M96 82 C110 72 126 66 140 66 C130 78 112 84 96 82z" />
      <path d="M104 54 C92 46 84 34 84 20 C96 28 104 40 104 54z" />
      <path d="M110 38 C120 30 132 26 142 28 C134 36 122 40 110 38z" />
      <circle cx="72" cy="168" r="6" /><circle cx="62" cy="178" r="5" />
      <path d="M84 170 L72 168 M76 176 L62 178" />
    </svg>
  );
  if (kind === "ginkgo") return (
    <svg viewBox="0 0 182 214" {...common}>
      <path d="M92 208 C92 176 91 150 90 128" />
      <path d="M90 128 C60 124 26 100 14 66 C10 52 16 40 30 36 C50 30 72 34 84 46 C86 54 88 60 90 66 C92 60 94 54 98 46 C110 34 132 30 152 36 C166 40 172 52 168 66 C156 100 122 124 90 128z" />
      <path d="M90 128 L34 52 M90 128 L56 40 M90 128 L76 42 M90 128 L104 42 M90 128 L126 40 M90 128 L148 52 M90 128 L24 70 M90 128 L158 70" />
    </svg>
  );
  return (
    <svg viewBox="0 0 168 200" {...common}>
      <path d="M84 168 C80 120 60 70 40 20 C70 60 88 110 86 168" />
      <path d="M62 44 L76 120" />
      <path d="M88 168 C96 120 116 74 140 30 C126 80 104 124 92 168" />
      <path d="M118 58 L100 130" />
      <path d="M86 168 C86 130 84 96 84 60" />
      <path d="M50 180 C62 168 110 166 124 176 C132 182 126 192 112 192 C96 194 70 194 56 190 C46 188 44 184 50 180z" />
      <path d="M124 176 C136 170 148 172 152 180 C148 186 138 186 130 184" />
      <path d="M52 186 C42 190 32 188 28 182 C34 176 44 178 50 180" />
      <path d="M70 182 L72 188 M90 180 L92 188 M108 180 L110 188" />
    </svg>
  );
}

export default function HerbariumTile() {
  const c = usePage("home");
  return (
    <section className="herb-tile-section" id="herbarium-tile" aria-labelledby="herb-tile-title">
      <div className="herb-tile">
        <div className="herb-tile-text">
          <h2 className="herb-tile-title" id="herb-tile-title">{c.herbTitle}</h2>
          <p className="herb-tile-lead">{c.herbText}</p>
          <Link className="herb-tile-btn" to="/educate/hs">{c.herbLinkLabel} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="herb-tile-specimens">
          {SPECIMENS.map(s => (
            <Link key={s.slug} to={"/educate/hs/" + s.slug} className={"herb-specimen tilt-" + s.tilt} aria-label={"Open " + s.name + " in the Herbarium"}>
              <span className="herb-specimen-drawing"><Drawing kind={s.drawing} label={s.label} /></span>
              <span className="herb-specimen-label">
                <span className="herb-specimen-latin">{s.latin}</span>
                <span className="herb-specimen-meta">{s.name}</span>
                <span className="herb-specimen-meta">{s.papers} papers</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
