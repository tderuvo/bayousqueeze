"use client";
import { useState } from "react";

const RED     = "#B91C1C";
const REDHOT  = "#DC2626";
const GOLD    = "#D97706";
const GOLDLT  = "#F59E0B";
const BLACK   = "#0D0500";
const DARK    = "#1A0A02";
const DARKER  = "#120600";
const CREAM   = "#FEF3C7";
const OFFWHT  = "#FFF8F0";
const GREY    = "#78716C";
const MID     = "#A8A29E";

const usages = [
  {
    icon: "🌮",
    label: "Snack Upgrade",
    color: REDHOT,
    items: [
      "Squeeze over tortilla chips with queso + sour cream",
      "Instant protein boost on nachos",
      "Straight on crackers for a bold bite",
    ],
  },
  {
    icon: "🍳",
    label: "Quick Meals",
    color: GOLD,
    items: [
      "Mix into pasta or spaghetti sauce",
      "Stir into rice bowls or burrito bowls",
      "Spread inside sandwiches and wraps",
    ],
  },
  {
    icon: "🥗",
    label: "Salads & Light Meals",
    color: "#16A34A",
    items: [
      "Add to salads as a protein topping",
      "Microwave 30 seconds for warm, semi-cooked texture",
      "Swirl into soups for depth",
    ],
  },
  {
    icon: "🧇",
    label: "Breakfast & Comfort",
    color: GOLDLT,
    items: [
      "Spread on toast or biscuits",
      "Mix into scrambled eggs",
      "Swirl into grits for Southern comfort",
    ],
  },
];

const skus = [
  { name: "Bayou Squeeze", sub: "Original", flag: "🇺🇸", desc: "Smoky, spicy, savory Cajun pork paste. The one that started it all.", color: RED, tag: "The Original" },
  { name: "Casa Fuego",    sub: "Mexican-Inspired", flag: "🌶️", desc: "Chili-forward smoky heat. Built for tacos, nachos, and bowls.", color: "#EA580C", tag: "Coming Soon" },
  { name: "Bangkok Heat",  sub: "Thai-Inspired", flag: "🌿", desc: "Chili, garlic, lemongrass. Works with rice, noodles, stir-fry.", color: "#16A34A", tag: "Coming Soon" },
  { name: "Tuscan Red",    sub: "Italian-Inspired", flag: "🍷", desc: "Milder, herb-forward. Pasta, bread, antipasto boards.", color: "#7C3AED", tag: "Coming Soon" },
  { name: "Gochu Squeeze", sub: "Korean-Inspired", flag: "🔥", desc: "Gochujang-style sweet heat. Rice bowls, BBQ, fusion.", color: "#DB2777", tag: "Coming Soon" },
  { name: "Med Fire",      sub: "Mediterranean", flag: "🫒", desc: "Pepper, olive oil, herbs. Wraps, salads, mezze plates.", color: "#0891B2", tag: "Coming Soon" },
];

const values = [
  { icon: "⚡", label: "Speed",        desc: "Instant flavor + protein, zero cooking required." },
  { icon: "🎯", label: "Control",      desc: "Precise portioning straight from the tube." },
  { icon: "🎒", label: "Portability",  desc: "Resealable, mess-free, goes anywhere you do." },
  { icon: "🔄", label: "Versatility",  desc: "One tube. Dozens of meals across every cuisine." },
  { icon: "💪", label: "Protein",      desc: "Real meat, not a powder. Actual food, actual fuel." },
];

export default function BayouSqueezePage() {
  const [activeUsage, setActiveUsage] = useState(0);

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: BLACK, color: OFFWHT, overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(13,5,0,0.92)", backdropFilter: "blur(8px)",
        borderBottom: `1px solid rgba(217,119,6,0.2)`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 2rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontSize: "1.4rem" }}>🌶️</span>
          <span style={{ fontWeight: 900, fontSize: "1.1rem", letterSpacing: "0.05em",
            color: GOLDLT, textTransform: "uppercase" }}>
            Bayou Squeeze
          </span>
        </div>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Product", "How to Use", "Story", "Flavors"].map(link => (
            <a key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              style={{ fontSize: "0.82rem", fontFamily: "'Arial', sans-serif",
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: MID, transition: "color 0.15s" }}
              onMouseEnter={e => e.target.style.color = GOLDLT}
              onMouseLeave={e => e.target.style.color = MID}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse at 60% 50%, #3B0A0A 0%, #1A0A02 45%, #0D0500 100%)`,
        display: "flex", alignItems: "center",
        padding: "8rem 2rem 4rem",
        position: "relative", overflow: "hidden",
      }}>
        {/* decorative glow */}
        <div style={{
          position: "absolute", top: "20%", right: "5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(185,28,28,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", left: "0%",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,119,6,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

          {/* Left */}
          <div>
            <div style={{
              display: "inline-block",
              background: `linear-gradient(135deg, ${RED}, ${REDHOT})`,
              color: CREAM, fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
              padding: "0.4rem 1rem", borderRadius: 4, marginBottom: "1.5rem",
            }}>
              Cajun Meat Paste · Real Meat. Real Easy.
            </div>
            <h1 style={{
              fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 900,
              lineHeight: 1.05, letterSpacing: "-0.02em",
              marginBottom: "1.5rem",
            }}>
              <span style={{ color: OFFWHT }}>Real Meat.</span><br />
              <span style={{ color: GOLDLT }}>No Prep.</span><br />
              <span style={{ color: REDHOT }}>Just Squeeze.</span>
            </h1>
            <p style={{
              fontSize: "1.15rem", color: MID, lineHeight: 1.7,
              marginBottom: "2.5rem", fontFamily: "'Arial', sans-serif", fontStyle: "normal",
            }}>
              Turn anything into a bold Southern meal in seconds. Bayou Squeeze is squeezeable Cajun meat paste — smoky, spicy, and packed with protein.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#product" style={{
                display: "inline-block",
                background: `linear-gradient(135deg, ${RED}, ${REDHOT})`,
                color: CREAM, padding: "0.9rem 2rem",
                borderRadius: 6, fontFamily: "'Arial', sans-serif",
                fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.08em",
                textTransform: "uppercase", boxShadow: "0 4px 20px rgba(185,28,28,0.4)",
                transition: "transform 0.15s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                Discover the Product
              </a>
              <a href="#how-to-use" style={{
                display: "inline-block",
                border: `1px solid rgba(217,119,6,0.5)`,
                color: GOLDLT, padding: "0.9rem 2rem",
                borderRadius: 6, fontFamily: "'Arial', sans-serif",
                fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}>
                See How to Use It
              </a>
            </div>
          </div>

          {/* Right — hero image */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <img
              src="/hero.png"
              alt="Bayou Squeeze Cajun meat paste with jambalaya and nachos"
              style={{
                width: "100%", maxWidth: 520,
                borderRadius: 16,
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 40px rgba(185,28,28,0.25)",
                border: "1px solid rgba(217,119,6,0.2)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── POSITIONING STRIP ── */}
      <div style={{
        background: `linear-gradient(135deg, ${RED} 0%, #7F1D1D 100%)`,
        padding: "1.25rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: "3rem", flexWrap: "wrap",
      }}>
        {["Protein as a condiment", "No cooking required", "Squeeze it on anything"].map(t => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ color: GOLDLT, fontSize: "1rem" }}>✦</span>
            <span style={{ fontSize: "0.82rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
              color: CREAM }}>
              {t}
            </span>
          </div>
        ))}
      </div>

      {/* ── PRODUCT SECTION ── */}
      <section id="product" style={{ padding: "6rem 2rem", background: DARKER }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
              color: GOLD, marginBottom: 12 }}>
              The Product
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
              letterSpacing: "-0.02em", marginBottom: "1rem" }}>
              A New Category of Food.
            </h2>
            <p style={{ fontSize: "1.05rem", color: MID, maxWidth: 600,
              margin: "0 auto", lineHeight: 1.7, fontFamily: "'Arial', sans-serif" }}>
              Bayou Squeeze introduces <strong style={{ color: GOLDLT }}>"Squeezeable Protein Condiments"</strong> — reframing protein from something you cook into something you add instantly, like a sauce.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {[
              { label: "Packaging",       value: "Squeeze tube",              icon: "🧴", desc: "Portable, resealable, mess-free" },
              { label: "Texture",         value: "Smooth paste",              icon: "✋", desc: "Spreadable, squeezeable, ready to use" },
              { label: "Flavor Profile",  value: "Smoky · Spicy · Savory",    icon: "🔥", desc: "Southern-inspired Cajun seasoning" },
              { label: "Base",            value: "Real pork + peppers",       icon: "🥩", desc: "Fire-roasted chili blend + oils" },
              { label: "Shelf Stable",    value: "No refrigeration needed",   icon: "📦", desc: "Take it anywhere, use it anytime" },
            ].map(card => (
              <div key={card.label} style={{
                background: `linear-gradient(160deg, #1F0A03 0%, #150800 100%)`,
                border: `1px solid rgba(217,119,6,0.15)`,
                borderRadius: 10, padding: "1.75rem 1.5rem",
                transition: "border-color 0.2s, transform 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(217,119,6,0.5)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(217,119,6,0.15)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{card.icon}</div>
                <div style={{ fontSize: "0.65rem", fontFamily: "'Arial', sans-serif",
                  fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
                  color: GOLD, marginBottom: 6 }}>
                  {card.label}
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: OFFWHT,
                  marginBottom: 6 }}>
                  {card.value}
                </div>
                <div style={{ fontSize: "0.82rem", color: GREY,
                  fontFamily: "'Arial', sans-serif", lineHeight: 1.5 }}>
                  {card.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO USE ── */}
      <section id="how-to-use" style={{ padding: "6rem 2rem", background: BLACK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
              color: GOLD, marginBottom: 12 }}>
              Versatility
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
              letterSpacing: "-0.02em", marginBottom: "1rem" }}>
              One Tube. Dozens of Meals.
            </h2>
            <p style={{ fontSize: "1.05rem", color: MID, maxWidth: 560,
              margin: "0 auto", lineHeight: 1.7, fontFamily: "'Arial', sans-serif" }}>
              Squeeze it, spread it, stir it in. Bayou Squeeze works across every meal of the day.
            </p>
          </div>

          {/* Tab selector */}
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center",
            flexWrap: "wrap", marginBottom: "2.5rem" }}>
            {usages.map((u, i) => (
              <button key={i} onClick={() => setActiveUsage(i)} style={{
                background: activeUsage === i ? u.color : "rgba(255,255,255,0.04)",
                color: activeUsage === i ? CREAM : MID,
                border: activeUsage === i ? "none" : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 6, padding: "0.65rem 1.25rem", cursor: "pointer",
                fontFamily: "'Arial', sans-serif", fontWeight: 700,
                fontSize: "0.82rem", letterSpacing: "0.05em",
                transition: "all 0.15s",
                boxShadow: activeUsage === i ? `0 4px 16px ${u.color}55` : "none",
              }}>
                {u.icon} {u.label}
              </button>
            ))}
          </div>

          {/* Active panel */}
          <div style={{
            background: `linear-gradient(160deg, #1F0A03, #120600)`,
            border: `1px solid ${usages[activeUsage].color}44`,
            borderRadius: 12, padding: "2.5rem",
            boxShadow: `0 8px 40px ${usages[activeUsage].color}22`,
          }}>
            <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
              color: usages[activeUsage].color, marginBottom: "1.25rem" }}>
              {usages[activeUsage].icon} {usages[activeUsage].label}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {usages[activeUsage].items.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                    background: `${usages[activeUsage].color}22`,
                    border: `1px solid ${usages[activeUsage].color}55`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.75rem", fontWeight: 700, color: usages[activeUsage].color,
                    fontFamily: "'Arial', sans-serif",
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: "1rem", color: OFFWHT, lineHeight: 1.6,
                    paddingTop: 4 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key insight strip */}
          <div style={{
            marginTop: "2rem", textAlign: "center",
            padding: "1.25rem", borderRadius: 8,
            background: `linear-gradient(135deg, rgba(217,119,6,0.1), rgba(185,28,28,0.1))`,
            border: "1px solid rgba(217,119,6,0.2)",
          }}>
            <span style={{ fontSize: "0.9rem", fontFamily: "'Arial', sans-serif",
              color: GOLDLT, fontWeight: 700 }}>
              Key insight: One product → dozens of meal applications
            </span>
          </div>
        </div>
      </section>

      {/* ── VALUE PROPS ── */}
      <section style={{ padding: "5rem 2rem", background: DARKER }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
              color: GOLD, marginBottom: 12 }}>
              Why Bayou Squeeze
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
              letterSpacing: "-0.02em" }}>
              Bold Flavor. Zero Effort.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1.5rem" }}>
            {values.map(v => (
              <div key={v.label} style={{
                textAlign: "center", padding: "2rem 1.5rem",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
              }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{v.icon}</div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: GOLDLT,
                  marginBottom: "0.5rem" }}>
                  {v.label}
                </div>
                <div style={{ fontSize: "0.85rem", color: GREY,
                  fontFamily: "'Arial', sans-serif", lineHeight: 1.6 }}>
                  {v.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND STORY ── */}
      <section id="story" style={{
        padding: "7rem 2rem",
        background: `radial-gradient(ellipse at 30% 50%, #2A0808 0%, #0D0500 60%)`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "10%", right: "-5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,119,6,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
            fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
            color: GOLD, marginBottom: 12 }}>
            The Origin
          </div>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
            letterSpacing: "-0.02em", marginBottom: "3rem" }}>
            Born in the Bayou.
          </h2>
          <div style={{
            background: "rgba(217,119,6,0.06)", border: `1px solid rgba(217,119,6,0.2)`,
            borderLeft: `4px solid ${GOLD}`, borderRadius: "0 10px 10px 0",
            padding: "2.5rem 3rem", textAlign: "left", marginBottom: "2rem",
          }}>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: CREAM,
              fontStyle: "italic" }}>
              "Deep in the Louisiana bayou, where bold flavors rule and patience is part of the craft, a pitmaster got tired of waiting on slow-cooked meats.
            </p>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: CREAM,
              fontStyle: "italic", marginTop: "1rem" }}>
              He blended fire-roasted peppers with seasoned pork into a rich, spicy paste — something you could use anytime, anywhere.
            </p>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: CREAM,
              fontStyle: "italic", marginTop: "1rem" }}>
              Folks started squeezing it onto everything — biscuits, grits, chips, even straight into a pan. Someone finally said: <strong style={{ color: GOLDLT }}>'Put it in a tube so we can take it anywhere.'</strong>
            </p>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: GOLDLT,
              fontWeight: 700, marginTop: "1rem", fontStyle: "normal" }}>
              And Bayou Squeeze was born.
            </p>
          </div>
          <p style={{ fontSize: "0.9rem", color: GREY, fontFamily: "'Arial', sans-serif",
            lineHeight: 1.7 }}>
            A product born from Southern ingenuity — taking slow, rich flavors and making them instantly accessible. This isn't just a condiment. It's a new way to interact with protein.
          </p>
        </div>
      </section>

      {/* ── FLAVORS / SKUs ── */}
      <section id="flavors" style={{ padding: "6rem 2rem", background: BLACK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
              fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
              color: GOLD, marginBottom: 12 }}>
              Global Flavors
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
              letterSpacing: "-0.02em", marginBottom: "1rem" }}>
              The Lineup.
            </h2>
            <p style={{ fontSize: "1.05rem", color: MID, maxWidth: 560,
              margin: "0 auto", lineHeight: 1.7, fontFamily: "'Arial', sans-serif" }}>
              The same format. The same use case. Different cultural flavor profiles — a global platform built on one revolutionary idea.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {skus.map(sku => (
              <div key={sku.name} style={{
                background: `linear-gradient(160deg, #1F0A03 0%, #120600 100%)`,
                border: `1px solid ${sku.color}33`,
                borderRadius: 10, padding: "1.75rem",
                display: "flex", gap: "1.25rem", alignItems: "flex-start",
                transition: "border-color 0.2s, transform 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${sku.color}77`; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = `${sku.color}33`; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 10, flexShrink: 0,
                  background: `${sku.color}22`, border: `1px solid ${sku.color}55`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.4rem",
                }}>
                  {sku.flag}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center",
                    justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: "1rem", fontWeight: 700,
                      color: OFFWHT }}>{sku.name}</span>
                    <span style={{
                      fontSize: "0.6rem", fontFamily: "'Arial', sans-serif",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                      color: sku.tag === "The Original" ? GOLDLT : GREY,
                      background: sku.tag === "The Original" ? `${GOLD}22` : "rgba(255,255,255,0.05)",
                      padding: "0.2rem 0.5rem", borderRadius: 4,
                    }}>
                      {sku.tag}
                    </span>
                  </div>
                  <div style={{ fontSize: "0.7rem", fontFamily: "'Arial', sans-serif",
                    color: sku.color, fontWeight: 700, letterSpacing: "0.08em",
                    textTransform: "uppercase", marginBottom: 6 }}>
                    {sku.sub}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: GREY,
                    fontFamily: "'Arial', sans-serif", lineHeight: 1.5 }}>
                    {sku.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{
        padding: "6rem 2rem",
        background: `linear-gradient(135deg, #2A0808 0%, #1A0A02 50%, #2A0808 100%)`,
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🌶️</div>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 900,
            letterSpacing: "-0.02em", marginBottom: "1.25rem" }}>
            Squeeze the South.
          </h2>
          <p style={{ fontSize: "1.1rem", color: MID, lineHeight: 1.7,
            fontFamily: "'Arial', sans-serif", marginBottom: "2.5rem" }}>
            A little heat. A lotta flavor. From the Bayou to your bite.
          </p>
          <a href="mailto:hello@bayousqueeze.com" style={{
            display: "inline-block",
            background: `linear-gradient(135deg, ${RED}, ${REDHOT})`,
            color: CREAM, padding: "1rem 2.5rem", borderRadius: 6,
            fontFamily: "'Arial', sans-serif", fontWeight: 700,
            fontSize: "0.95rem", letterSpacing: "0.08em", textTransform: "uppercase",
            boxShadow: "0 6px 24px rgba(185,28,28,0.5)",
          }}>
            Get Notified at Launch
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        background: DARKER, borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "2rem", textAlign: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          gap: "0.5rem", marginBottom: "0.75rem" }}>
          <span style={{ fontSize: "1.1rem" }}>🌶️</span>
          <span style={{ fontWeight: 900, fontSize: "0.9rem", letterSpacing: "0.08em",
            textTransform: "uppercase", color: GOLDLT }}>
            Bayou Squeeze
          </span>
        </div>
        <p style={{ fontSize: "0.78rem", color: GREY, fontFamily: "'Arial', sans-serif" }}>
          Cajun Meat Paste · Real Meat. Real Easy. · © {new Date().getFullYear()} Bayou Squeeze
        </p>
      </footer>

    </div>
  );
}
