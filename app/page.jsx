"use client";
import { useEffect, useMemo, useState } from "react";

// === QUICK SETTINGS ===========================
const BRAND = "Suncoast Home Lists"; // your site/brand name
const CITY = "Boca Raton";           // primary city/market
const PRICE_POINT = 500000;          // headline price point shown
const PHONE = "(561) 555-0199";      // optional display phone

// Where the form should POST.
// Examples:
//  - Tally: "https://tally.so/r/wxxxx?hideTitle=1"
//  - Google Forms: the formResponse endpoint URL
// Leave empty for demo mode (no external submit)
const FORM_ACTION = ""; // <- put your endpoint here when ready

export default function LandingPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [maxPrice, setMaxPrice] = useState(PRICE_POINT);
  const [zip, setZip] = useState("");

  // Grab UTM params for attribution
  const utms = useMemo(() => {
    if (typeof window === "undefined") return {};
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
    const out = {};
    keys.forEach((k) => {
      const v = params.get(k);
      if (v) out[k] = v;
    });
    return out;
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const z = params.get("zip");
      if (z) setZip(z);
    }
  }, []);

  async function handleSubmit(e) {
    if (!FORM_ACTION) {
      e.preventDefault();
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 700));
      setSent(true);
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(to bottom, white, #f8fafc)", color: "#0f172a" }}>
      {/* Top bar */}
      <header style={{ position: "sticky", top: 0, zIndex: 30, backdropFilter: "blur(6px)", background: "rgba(255,255,255,0.7)", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ height: 36, width: 36, borderRadius: 16, background: "#0f172a", color: "white", display: "grid", placeItems: "center", fontWeight: 700 }}>SL</div>
            <div>
              <h1 style={{ fontSize: 18, fontWeight: 600, lineHeight: 1 }}> {BRAND} </h1>
              <p style={{ fontSize: 12, color: "#64748b" }}>Exclusive {CITY} buyer lists</p>
            </div>
          </div>
          <nav style={{ display: "none" }} aria-hidden>
            {/* Hidden simple nav to keep it minimal */}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 16px", display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857", fontSize: 12, fontWeight: 600, border: "1px solid #d1fae5" }}>Low-down & buydown-eligible options</div>
            <h2 style={{ marginTop: 12, fontSize: 36, fontWeight: 800, lineHeight: 1.15 }}>
              Get a daily list of {CITY} homes under ${PRICE_POINT.toLocaleString()} — delivered free.
            </h2>
            <p style={{ marginTop: 12, color: "#475569", fontSize: 16 }}>
              We find price-drops, new builds with incentives, and motivated sellers. Tell us your budget & zip; we’ll send matching homes and set up showings when you’re ready.
            </p>
            <ul style={{ marginTop: 16, color: "#334155", fontSize: 14, paddingLeft: 16 }}>
              <li>• Only real, available listings — updated daily</li>
              <li>• Optional lender intro for faster pre-approval</li>
              <li>• No spam. Opt out anytime.</li>
            </ul>
            {PHONE && <p style={{ marginTop: 12, fontSize: 12, color: "#94a3b8" }}>Questions? Text us at {PHONE}</p>}
          </div>

          <div id="apply">
            {!sent ? (
              <LeadForm
                onSubmit={handleSubmit}
                submitting={submitting}
                utms={utms}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                zip={zip}
                setZip={setZip}
                formAction={FORM_ACTION}
              />
            ) : (
              <ThankYou />
            )}
          </div>
        </div>
      </section>

      {/* Lists section */}
      <section style={{ padding: "48px 0", background: "white", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px" }}>
          <h3 style={{ fontSize: 24, fontWeight: 700 }}>Popular quick-pick lists</h3>
          <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {[
              { title: `New Construction under $${PRICE_POINT.toLocaleString()}`, desc: "Builder incentives & buydowns" },
              { title: "Homes with Seller Credits", desc: "Rate buydown friendly" },
              { title: `${CITY} Townhomes with Garages`, desc: "HOA under $350/mo" },
              { title: "FHA-Friendly Condos", desc: "Great for first-timers" }
            ].map((c, i) => (
              <div key={i} style={{ padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#f8fafc" }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Curated list</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{c.title}</div>
                <p style={{ marginTop: 6, fontSize: 14, color: "#475569" }}>{c.desc}</p>
                <a href="#apply" style={{ marginTop: 8, display: "inline-block", fontSize: 14, textDecoration: "underline" }}>Get this list →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "56px 0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px", display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {[
            { n: 1, h: "Tell us what you want", p: "Budget, ZIPs, must-haves, and timeline." },
            { n: 2, h: "We send matching homes", p: "Daily picks + instant alerts on price drops and incentives." },
            { n: 3, h: "Tour & get guidance", p: "We’ll connect you with a local pro when you’re ready to see homes." }
          ].map((s) => (
            <div key={s.n} style={{ padding: 20, borderRadius: 20, border: "1px solid #e2e8f0", background: "white" }}>
              <div style={{ height: 40, width: 40, display: "grid", placeItems: "center", borderRadius: 12, background: "#0f172a", color: "white", fontWeight: 700 }}>{s.n}</div>
              <h4 style={{ marginTop: 10, fontWeight: 600, fontSize: 18 }}>{s.h}</h4>
              <p style={{ marginTop: 4, color: "#475569", fontSize: 14 }}>{s.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials (placeholders) */}
      <section style={{ padding: "48px 0", background: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px", display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {["We found a new build with a 2-1 buydown.", "They texted us three homes the day they hit.", "Smooth process — we toured that weekend."].map((t, i) => (
            <div key={i} style={{ padding: 20, borderRadius: 20, background: "white", border: "1px solid #e2e8f0" }}>
              <p style={{ color: "#334155" }}>“{t}”</p>
              <div style={{ marginTop: 10, fontSize: 14, color: "#64748b" }}>— Happy {CITY} buyer</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "56px 0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 16px" }}>
          <h3 style={{ fontSize: 24, fontWeight: 700 }}>FAQ</h3>
          <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
            <Faq q="How much does this cost?" a="Getting matched lists is free. If you request tours, we’ll introduce you to a local pro at no cost to you." />
            <Faq q="Will you spam me?" a="No. We send relevant homes and market tips. Unsubscribe any time in one click." />
            <Faq q="Are you real estate agents?" a="We’re a home-search and marketing service. When you’re ready to tour or make offers, we’ll connect you with a licensed local pro." />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "36px 0", borderTop: "1px solid #e2e8f0", fontSize: 14 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px", display: "grid", gap: 16 }}>
          <div>
            <div style={{ fontWeight: 600 }}>{BRAND}</div>
            <div style={{ color: "#64748b", marginTop: 6 }}>This site provides marketing and home-search services. We are not acting as your real-estate broker. Equal Housing Opportunity.</div>
            <div style={{ color: "#94a3b8", marginTop: 6 }}>© {new Date().getFullYear()} {BRAND}. All rights reserved.</div>
          </div>
          <div>
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy: We only use your info to send matching homes and coordinate tours. We don’t sell data. Opt out anytime."); }} style={{ textDecoration: "underline", marginRight: 16 }}>Privacy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms: No guarantee of availability or pricing. Listings change frequently. Always verify details with the licensed agent."); }} style={{ textDecoration: "underline" }}>Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LeadForm({ onSubmit, submitting, utms, maxPrice, setMaxPrice, zip, setZip, formAction }) {
  const [agree, setAgree] = useState(true);

  return (
    <form
      onSubmit={onSubmit}
      action={formAction || undefined}
      method={formAction ? "POST" : undefined}
      style={{ padding: 24, borderRadius: 24, background: "white", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
    >
      <h3 style={{ fontSize: 20, fontWeight: 600 }}>Get your custom {CITY} list</h3>
      <p style={{ fontSize: 14, color: "#475569", marginTop: 6 }}>We’ll send options in 5–10 minutes (business hours).</p>

      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>First name</label>
            <input required name="first_name" placeholder="Ava" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Last name</label>
            <input required name="last_name" placeholder="Rivera" style={inputStyle} />
          </div>
        </div>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Email</label>
            <input required type="email" name="email" placeholder="you@email.com" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Mobile (for tour updates)</label>
            <input required type="tel" name="phone" pattern="[+()\-\s0-9]{7,}" placeholder="(561) 555-0199" style={inputStyle} />
          </div>
        </div>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Target ZIP or area</label>
            <input required name="zip" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="33431" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Max price: ${maxPrice.toLocaleString()}</label>
            <input type="range" name="max_price" min={150000} max={1500000} step={5000} value={maxPrice} onChange={(e) => setMaxPrice(parseInt(e.target.value))} style={{ width: "100%" }} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Move-in time</label>
            <select required name="timeline" style={inputStyle}>
              <option value="0-3">0–3 months</option>
              <option value="3-6">3–6 months</option>
              <option value="6-12">6–12 months</option>
              <option value=">12">12+ months</option>
            </select>
          </div>
        </div>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Financing</label>
            <select name="financing" style={inputStyle}>
              <option value="preapproved">Pre-approved</option>
              <option value="cash">Cash</option>
              <option value="need-lender">Need lender intro</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>Top 3 must-haves</label>
            <input name="must_haves" placeholder="Garage, fenced yard, updated kitchen" style={inputStyle} />
          </div>
        </div>

        {/* UTM hidden fields for attribution */}
        {Object.entries(utms).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12, color: "#64748b" }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 4 }} />
          <span>By submitting, you agree to get messages about matching homes and tour scheduling. Opt out anytime.</span>
        </label>

        <button type="submit" disabled={!agree || submitting} style={{ width: "100%", padding: "12px 0", borderRadius: 12, background: "#0f172a", color: "white", fontWeight: 600, opacity: !agree || submitting ? 0.7 : 1 }}>
          {submitting ? "Sending…" : "Send My List"}
        </button>
        <p style={{ fontSize: 11, color: "#64748b", marginTop: 6 }}>We’ll email your list and text if something urgent hits the market.</p>
      </div>
    </form>
  );
}

const inputStyle = { marginTop: 4, width: "100%", borderRadius: 12, border: "1px solid #cbd5e1", padding: "8px 10px", outline: "none" };

function ThankYou() {
  return (
    <div style={{ padding: 24, borderRadius: 24, background: "white", border: "1px solid #bbf7d0", textAlign: "center", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
      <div style={{ display: "inline-flex", height: 48, width: 48, alignItems: "center", justifyContent: "center", borderRadius: 999, background: "#dcfce7", color: "#15803d", fontSize: 24 }}>✓</div>
      <h3 style={{ marginTop: 8, fontSize: 20, fontWeight: 600 }}>Request received!</h3>
      <p style={{ marginTop: 6, color: "#475569" }}>We’re building your {CITY} list now. Check your email in a few minutes. Want it faster? Reply to our confirmation text with your #1 must-have.</p>
      <a href="#list" style={{ marginTop: 8, display: "inline-block", textDecoration: "underline" }}>See popular quick-pick lists</a>
    </div>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", textAlign: "left", padding: "10px 12px", fontWeight: 600, background: open ? "#f8fafc" : "white" }}>
        <span>{q}</span>
        <span style={{ float: "right" }}>{open ? "–" : "+"}</span>
      </button>
      {open && <div style={{ padding: "0 12px 12px", fontSize: 14, color: "#475569" }}>{a}</div>}
    </div>
  );
}
