// IBVU v6.22 — what changed in this file: a small round photo next to each founder's name
// (Dr Tatenda Mutshiya, Dara Pierre), side by side; they stack on phones. The photo is matched by
// name, so the names and links can still be changed in admin → Pages → About.
//
// IBVU v5.9 — what changed in this file since v5.6:
// - The About text now comes from admin → Pages → About. Until someone edits
//   it, the pop-up shows exactly the same text as before.
// - The pop-up closes with the Escape key.
// - People signed in to admin see an "Edit" link in the pop-up.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePage, useSession, can } from '../lib/content.js';
import Emph from './Emph.jsx';
import tatendaImg from '../assets/founder-tatenda.jpg';
import daraImg from '../assets/founder-dara.jpg';

function founderPhoto(name) {
  const n = (name || "").toLowerCase();
  if (n.includes("tatenda")) return tatendaImg;
  if (n.includes("dara")) return daraImg;
  return null;
}

export default function InfoPanel({ type, onClose }) {
  const c = usePage("about");
  const session = useSession();
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (type !== "about") return null;

  return (
    <div className="panel" role="dialog" aria-modal="true" aria-label="About IBVU">
      <button className="panel-close" onClick={onClose}>✕ close</button>

      <div className="panel-inner wide">
        <p className="panel-eyebrow">{c.eyebrow}</p>
        <h2 className="panel-title">{c.title}</h2>

        {c.intro.map((p, i) => <p className="panel-body" key={i}><Emph text={p.text} /></p>)}

        {c.pillars.length > 0 && (
          <div className="panel-pillars">
            {c.pillars.map((p, i) => <p key={i}><strong>{p.name}</strong> <Emph text={p.text} /></p>)}
          </div>
        )}

        {c.more.map((p, i) => <p className="panel-body" key={i}><Emph text={p.text} /></p>)}

        {c.signoff && <p className="panel-signoff">{c.signoff}</p>}

        <div className="panel-rule" />
        {c.founders.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 300, letterSpacing: 4, textTransform: "uppercase", color: "rgba(245,240,232,0.65)", marginBottom: 22 }}>{c.foundersHeading}</p>
            <div className="panel-founders">
              {c.founders.map((f, i) => {
                const photo = founderPhoto(f.name);
                const img = photo && <img className="panel-founder-photo" src={photo} alt="" width="72" height="72" />;
                return f.link
                  ? <a key={i} href={f.link} target="_blank" rel="noreferrer" className="panel-founder">{img}<span className="panel-contact-link">{f.name} ↗</span></a>
                  : <span key={i} className="panel-founder">{img}<span className="panel-contact-link">{f.name}</span></span>;
              })}
            </div>
          </div>
        )}
        {session && can(session.role, "pages") && (
          <p className="panel-edit"><Link to="/admin/pages?page=about" onClick={onClose}>✎ Edit this text</Link></p>
        )}
      </div>
    </div>
  );
}
