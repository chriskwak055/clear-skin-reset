import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "clear-skin-reset-tracker-v1";
const ACCESS_KEY_STORAGE = "clear-skin-reset-access-v1";
const DEFAULT_ACCESS_CODE = "CLEARSKIN";

const pageStyle = {
  minHeight: "100vh",
  background: "#f8f6f2",
  color: "#1f2937",
};

const shellStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "32px 16px",
};

const gridStyle = {
  display: "grid",
  gap: "24px",
  gridTemplateColumns: "280px 1fr",
};

const card = {
  background: "#ffffff",
  border: "1px solid #e7e1d7",
  borderRadius: "28px",
  padding: "24px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
};

const smallCard = {
  background: "#f2ede4",
  borderRadius: "24px",
  padding: "18px",
};

const buttonStyle = {
  border: "1px solid #d8d0c4",
  background: "#ffffff",
  borderRadius: "999px",
  padding: "10px 14px",
  cursor: "pointer",
};

const selectedButtonStyle = {
  ...buttonStyle,
  background: "#1f2937",
  color: "#ffffff",
  borderColor: "#1f2937",
};

const navLink = {
  display: "block",
  padding: "10px 12px",
  borderRadius: "16px",
  color: "#44403c",
  textDecoration: "none",
};

const tableCell = {
  padding: "12px",
  borderTop: "1px solid #e7e1d7",
  verticalAlign: "top",
};

const inputStyle = {
  width: "100%",
  border: "1px solid #d8d0c4",
  borderRadius: "12px",
  padding: "10px 12px",
  background: "#fff",
};

export default function Home() {
  const sections = [
    {
      id: "overview",
      title: "The Clear Skin Reset™",
      subtitle: "A 30-Day Clear-Skin Programme for Women 25–40 With Acne-Prone, Sensitive, Easily Overwhelmed Skin",
      content: [
        "A precise skincare system for women whose skin is breaking out, reacting easily, and not improving with random products.",
        "This is not a trend-based skincare guide. This is a 30-day execution plan.",
        "You are not guessing. You are following a system."
      ]
    },
    {
      id: "foundations",
      title: "Foundations",
      blocks: [
        {
          heading: "Who This Programme Is For",
          bullets: [
            "Women aged 25–40 with regular breakouts, reactive skin, and too much routine confusion.",
            "Especially useful for women dealing with acne plus sensitivity at the same time.",
            "Not designed for severe cystic acne or infected skin lesions requiring medical care."
          ]
        },
        {
          heading: "The 7 Non-Negotiable Skin Rules",
          bullets: [
            "Pick one primary goal for 30 days.",
            "Use one treatment track at night.",
            "Do not add random products.",
            "Give products enough time.",
            "If irritation happens, change the plan immediately.",
            "Sunscreen is part of treatment.",
            "Consistency beats intensity."
          ]
        }
      ]
    },
    {
      id: "plan",
      title: "30-Day Plan",
      blocks: [
        {
          heading: "Days 1–3 — Reset",
          bullets: [
            "Morning: cleanse, hydrating support if needed, moisturizer, sunscreen.",
            "Night: cleanse, moisturizer only.",
            "No masks, no exfoliation, no extra products."
          ]
        },
        {
          heading: "Days 4–7 — Controlled Introduction",
          bullets: [
            "Niacinamide: start morning Day 4.",
            "Vitamin C: Day 4, then Day 6.",
            "Salicylic acid: Night 4 or 5.",
            "Retinoid: Night 4 or 5."
          ]
        },
        {
          heading: "Days 8–14 — Tolerance Building",
          bullets: [
            "Assess stinging, peeling, burning, breakouts, and overall calmness.",
            "If irritated, pause actives for 3 days and restart at half-frequency."
          ]
        }
      ]
    },
    {
      id: "troubleshooting",
      title: "Troubleshooting",
      blocks: [
        {
          heading: "If You Burn, Sting, Peel, Purge, or Break Out",
          bullets: [
            "Burning: stop all actives for 3 full days and use cleanser, moisturizer, sunscreen only.",
            "Mild peeling: reduce active frequency for 7 days and increase moisturizer.",
            "Breakouts in new areas: stop the newest product and continue basics for 5–7 days."
          ]
        }
      ]
    }
  ];

  const activeOptions = ["", "None", "Niacinamide", "Vitamin C", "Salicylic Acid", "Benzoyl Peroxide", "Adapalene / Retinoid", "Barrier-Only"];

  const createTrackerRows = () =>
    Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      amDone: false,
      pmDone: false,
      activeUsed: "",
      comfort: "",
      breakouts: "",
      redness: "",
      notes: "",
    }));

  const [isHydrated, setIsHydrated] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [accessCodeInput, setAccessCodeInput] = useState("");
  const [accessMessage, setAccessMessage] = useState("");
  const [trackerRows, setTrackerRows] = useState(createTrackerRows);
  const [selectedGoal, setSelectedGoal] = useState("Fewer active breakouts");
  const [selectedTrack, setSelectedTrack] = useState("Salicylic Acid Track");
  const [selectedSkinType, setSelectedSkinType] = useState("Sensitive / Reactive");

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(STORAGE_KEY);
      const savedAccess = localStorage.getItem(ACCESS_KEY_STORAGE);

      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed?.trackerRows) setTrackerRows(parsed.trackerRows);
        if (parsed?.selectedGoal) setSelectedGoal(parsed.selectedGoal);
        if (parsed?.selectedTrack) setSelectedTrack(parsed.selectedTrack);
        if (parsed?.selectedSkinType) setSelectedSkinType(parsed.selectedSkinType);
      }

      if (savedAccess === "unlocked") {
        setIsUnlocked(true);
      }
    } catch (error) {
      console.error("Failed to load saved progress", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated || !isUnlocked) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          trackerRows,
          selectedGoal,
          selectedTrack,
          selectedSkinType,
        })
      );
    } catch (error) {
      console.error("Failed to save progress", error);
    }
  }, [isHydrated, isUnlocked, trackerRows, selectedGoal, selectedTrack, selectedSkinType]);

  const expectedAccessCode = process.env.NEXT_PUBLIC_ACCESS_CODE || DEFAULT_ACCESS_CODE;

  const unlockProduct = () => {
    if (accessCodeInput.trim() === expectedAccessCode) {
      setIsUnlocked(true);
      localStorage.setItem(ACCESS_KEY_STORAGE, "unlocked");
      setAccessMessage("Access unlocked.");
      return;
    }
    setAccessMessage("That access code is incorrect.");
  };

  const lockProduct = () => {
    setIsUnlocked(false);
    localStorage.removeItem(ACCESS_KEY_STORAGE);
  };

  const updateRow = (day, field, value) => {
    setTrackerRows((prev) => prev.map((row) => (row.day === day ? { ...row, [field]: value } : row)));
  };

  const resetTracker = () => {
    setTrackerRows(createTrackerRows());
  };

  const completedDays = useMemo(() => trackerRows.filter((row) => row.amDone && row.pmDone).length, [trackerRows]);

  const averageComfort = useMemo(() => {
    const values = trackerRows.map((row) => Number(row.comfort)).filter((value) => !Number.isNaN(value) && value > 0);
    if (!values.length) return "—";
    return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
  }, [trackerRows]);

  const currentWeek = useMemo(() => {
    if (completedDays <= 7) return "Week 1";
    if (completedDays <= 14) return "Week 2";
    if (completedDays <= 21) return "Week 3";
    return "Week 4";
  }, [completedDays]);

  if (!isHydrated) {
    return <div style={{ padding: 32 }}>Loading your programme…</div>;
  }

  if (!isUnlocked) {
    return (
      <div style={{ ...pageStyle, padding: "40px 16px" }}>
        <div style={{ ...card, maxWidth: 560, margin: "0 auto" }}>
          <p style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.22em", color: "#78716c" }}>Protected Access</p>
          <h1 style={{ fontSize: 34, marginTop: 12, marginBottom: 0 }}>The Clear Skin Reset™</h1>
          <p style={{ marginTop: 18, lineHeight: 1.7, color: "#57534e" }}>
            Enter your customer access code to unlock the programme. This is a simple access gate for delivery. For a real secure paywall, connect checkout and member access through a payment platform.
          </p>

          <div style={{ marginTop: 24 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Access code</label>
            <input
              type="password"
              value={accessCodeInput}
              onChange={(e) => setAccessCodeInput(e.target.value)}
              placeholder="Enter your access code"
              style={inputStyle}
            />
            <button onClick={unlockProduct} style={{ ...buttonStyle, width: "100%", marginTop: 12, background: "#1f2937", color: "#fff", borderColor: "#1f2937", borderRadius: 18, padding: "14px 16px" }}>
              Unlock Programme
            </button>
            {accessMessage ? <p style={{ fontSize: 14, color: "#57534e" }}>{accessMessage}</p> : null}
          </div>

          <div style={{ ...smallCard, marginTop: 28 }}>
            <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Recommended setup for selling</p>
            <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6, color: "#57534e" }}>
              Sell on Gumroad, Lemon Squeezy, or Shopify and send buyers this protected link plus their access code. That works for light protection, but it is not as secure as a true members-only login system.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={shellStyle}>
        <div style={gridStyle}>
          <aside style={{ ...card, alignSelf: "start", position: "sticky", top: 16 }}>
            <p style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.22em", color: "#78716c" }}>Interactive Guide</p>
            <h1 style={{ fontSize: 30, margin: "10px 0 0" }}>The Clear Skin Reset™</h1>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "#57534e" }}>Auto-saving tracker and protected access included.</p>

            <nav style={{ marginTop: 16 }}>
              <a href="#planbuilder" style={navLink}>Build My Plan</a>
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} style={navLink}>{section.title}</a>
              ))}
              <a href="#tracker" style={navLink}>30-Day Tracker</a>
            </nav>

            <button onClick={lockProduct} style={{ ...buttonStyle, marginTop: 16, width: "100%", borderRadius: 16, background: "#f2ede4" }}>
              Lock Product
            </button>
          </aside>

          <main style={{ display: "grid", gap: 24 }}>
            <section style={card}>
              <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
                <div style={smallCard}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Completed days</p>
                  <p style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 700 }}>{completedDays}/30</p>
                </div>
                <div style={smallCard}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Average comfort</p>
                  <p style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 700 }}>{averageComfort}</p>
                </div>
                <div style={smallCard}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Current phase</p>
                  <p style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 700 }}>{currentWeek}</p>
                </div>
              </div>
            </section>

            <section id="planbuilder" style={card}>
              <h2 style={{ fontSize: 30, marginTop: 0 }}>Build My Plan</h2>
              <p style={{ color: "#57534e" }}>Your selections save automatically in this browser.</p>

              <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, minmax(0, 1fr))", marginTop: 18 }}>
                <div style={{ ...smallCard, border: "1px solid #e7e1d7" }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Choose your main goal</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                    {["Fewer active breakouts", "Barrier repair / sensitivity", "Dullness + marks"].map((goal) => (
                      <button key={goal} onClick={() => setSelectedGoal(goal)} style={selectedGoal === goal ? selectedButtonStyle : buttonStyle}>{goal}</button>
                    ))}
                  </div>
                </div>

                <div style={{ ...smallCard, border: "1px solid #e7e1d7" }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Choose your treatment track</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                    {["Salicylic Acid Track", "Benzoyl Peroxide Track", "Retinoid / Adapalene Track", "Barrier-First Track"].map((track) => (
                      <button key={track} onClick={() => setSelectedTrack(track)} style={selectedTrack === track ? selectedButtonStyle : buttonStyle}>{track}</button>
                    ))}
                  </div>
                </div>

                <div style={{ ...smallCard, border: "1px solid #e7e1d7" }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Choose your skin type</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                    {["Sensitive / Reactive", "Oily / Acne-Prone", "Barrier-Damaged"].map((type) => (
                      <button key={type} onClick={() => setSelectedSkinType(type)} style={selectedSkinType === type ? selectedButtonStyle : buttonStyle}>{type}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ background: "#1f2937", color: "#fff", borderRadius: 24, padding: 22, marginTop: 20 }}>
                <p style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em", color: "#d6d3d1", margin: 0 }}>Your selected pathway</p>
                <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, minmax(0, 1fr))", marginTop: 14 }}>
                  <div><p style={{ margin: 0, fontSize: 13, color: "#d6d3d1" }}>Goal</p><p style={{ margin: "6px 0 0", fontSize: 18, fontWeight: 600 }}>{selectedGoal}</p></div>
                  <div><p style={{ margin: 0, fontSize: 13, color: "#d6d3d1" }}>Track</p><p style={{ margin: "6px 0 0", fontSize: 18, fontWeight: 600 }}>{selectedTrack}</p></div>
                  <div><p style={{ margin: 0, fontSize: 13, color: "#d6d3d1" }}>Skin type</p><p style={{ margin: "6px 0 0", fontSize: 18, fontWeight: 600 }}>{selectedSkinType}</p></div>
                </div>
              </div>
            </section>

            {sections.map((section) => (
              <section key={section.id} id={section.id} style={card}>
                <h2 style={{ fontSize: 30, marginTop: 0 }}>{section.title}</h2>
                {section.subtitle ? <p style={{ color: "#57534e", lineHeight: 1.7 }}>{section.subtitle}</p> : null}
                {section.content ? section.content.map((item, idx) => (
                  <p key={idx} style={{ lineHeight: 1.7, color: "#44403c" }}>{item}</p>
                )) : null}
                {section.blocks ? (
                  <div style={{ display: "grid", gap: 14 }}>
                    {section.blocks.map((block, index) => (
                      <details key={index} open={index === 0} style={{ ...smallCard, border: "1px solid #e7e1d7" }}>
                        <summary style={{ cursor: "pointer", fontWeight: 600 }}>{block.heading}</summary>
                        <div style={{ marginTop: 14 }}>
                          {block.bullets.map((bullet, i) => (
                            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                              <div style={{ width: 8, height: 8, background: "#a8a29e", borderRadius: "50%", marginTop: 8 }} />
                              <p style={{ margin: 0, lineHeight: 1.7, color: "#44403c" }}>{bullet}</p>
                            </div>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}

            <section id="tracker" style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <h2 style={{ fontSize: 30, marginTop: 0, marginBottom: 0 }}>30-Day Tracker</h2>
                  <p style={{ color: "#57534e" }}>This saves automatically in the browser. Users can close the page and come back later on the same device.</p>
                </div>
                <button onClick={resetTracker} style={{ ...buttonStyle, borderRadius: 18, background: "#f2ede4" }}>Reset Tracker</button>
              </div>

              <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(4, minmax(0, 1fr))", marginTop: 16 }}>
                <div style={smallCard}><p style={{ margin: 0, fontSize: 14, color: "#57534e" }}>AM + PM complete</p><p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>{completedDays}</p></div>
                <div style={smallCard}><p style={{ margin: 0, fontSize: 14, color: "#57534e" }}>Average comfort</p><p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>{averageComfort}</p></div>
                <div style={smallCard}><p style={{ margin: 0, fontSize: 14, color: "#57534e" }}>Selected track</p><p style={{ margin: "8px 0 0", fontSize: 16, fontWeight: 700 }}>{selectedTrack}</p></div>
                <div style={smallCard}><p style={{ margin: 0, fontSize: 14, color: "#57534e" }}>Selected goal</p><p style={{ margin: "8px 0 0", fontSize: 16, fontWeight: 700 }}>{selectedGoal}</p></div>
              </div>

              <div style={{ overflowX: "auto", marginTop: 18, border: "1px solid #e7e1d7", borderRadius: 24 }}>
                <table style={{ width: "100%", minWidth: 1100, borderCollapse: "collapse", textAlign: "left" }}>
                  <thead style={{ background: "#f2ede4" }}>
                    <tr>
                      <th style={{ padding: 12 }}>Day</th>
                      <th style={{ padding: 12 }}>AM Done</th>
                      <th style={{ padding: 12 }}>PM Done</th>
                      <th style={{ padding: 12 }}>Active Used</th>
                      <th style={{ padding: 12 }}>Skin Comfort 1–10</th>
                      <th style={{ padding: 12 }}>Breakouts</th>
                      <th style={{ padding: 12 }}>Redness</th>
                      <th style={{ padding: 12 }}>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trackerRows.map((row) => (
                      <tr key={row.day}>
                        <td style={tableCell}>{row.day}</td>
                        <td style={tableCell}><input type="checkbox" checked={row.amDone} onChange={(e) => updateRow(row.day, "amDone", e.target.checked)} /></td>
                        <td style={tableCell}><input type="checkbox" checked={row.pmDone} onChange={(e) => updateRow(row.day, "pmDone", e.target.checked)} /></td>
                        <td style={tableCell}>
                          <select value={row.activeUsed} onChange={(e) => updateRow(row.day, "activeUsed", e.target.value)} style={inputStyle}>
                            {activeOptions.map((option) => (
                              <option key={option} value={option}>{option || "Select"}</option>
                            ))}
                          </select>
                        </td>
                        <td style={tableCell}><input type="number" min="1" max="10" value={row.comfort} onChange={(e) => updateRow(row.day, "comfort", e.target.value)} style={{ ...inputStyle, width: 100 }} placeholder="1–10" /></td>
                        <td style={tableCell}><input type="text" value={row.breakouts} onChange={(e) => updateRow(row.day, "breakouts", e.target.value)} style={inputStyle} placeholder="e.g. 2 chin spots" /></td>
                        <td style={tableCell}><input type="text" value={row.redness} onChange={(e) => updateRow(row.day, "redness", e.target.value)} style={inputStyle} placeholder="Low / Medium / High" /></td>
                        <td style={tableCell}><textarea value={row.notes} onChange={(e) => updateRow(row.day, "notes", e.target.value)} style={{ ...inputStyle, minHeight: 76 }} placeholder="What happened today?" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
      <style jsx global>{`
        @media (max-width: 980px) {
          aside { position: static !important; }
          div[style*="grid-template-columns: 280px 1fr"] { grid-template-columns: 1fr !important; }
          div[style*="repeat(3, minmax(0, 1fr))"] { grid-template-columns: 1fr !important; }
          div[style*="repeat(4, minmax(0, 1fr))"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}