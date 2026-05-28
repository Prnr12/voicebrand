import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #f5f2eb;
    --accent: #e8500a;
    --accent2: #f5c842;
    --mid: #2a2a2a;
    --border: #2e2e2e;
  }

  body { background: var(--black); color: var(--white); font-family: 'DM Mono', monospace; min-height: 100vh; }

  .app { max-width: 780px; margin: 0 auto; padding: 48px 24px 80px; }

  .header { margin-bottom: 56px; }

  .badge {
    display: inline-block;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    border: 1px solid var(--accent);
    padding: 4px 10px;
    margin-bottom: 20px;
  }

  h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(36px, 7vw, 64px);
    font-weight: 800;
    line-height: 1.0;
    letter-spacing: -0.02em;
    color: var(--white);
  }

  h1 span { color: var(--accent); }

  .subtitle { margin-top: 16px; font-size: 13px; color: #888; line-height: 1.6; max-width: 480px; }

  .card { background: var(--mid); border: 1px solid var(--border); padding: 32px; margin-bottom: 24px; }

  .card-label { font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent2); margin-bottom: 12px; }

  .card h2 { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; margin-bottom: 8px; }

  .card p { font-size: 12px; color: #888; margin-bottom: 20px; line-height: 1.6; }

  .api-key-gate {
    background: var(--black);
    border: 1px solid var(--accent2);
    padding: 28px;
    margin-bottom: 32px;
  }

  .api-key-gate h3 {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: var(--accent2);
    margin-bottom: 8px;
  }

  .api-key-gate p { font-size: 12px; color: #888; margin-bottom: 16px; line-height: 1.6; }

  .api-key-gate a { color: var(--accent); text-decoration: none; }
  .api-key-gate a:hover { text-decoration: underline; }

  .api-key-row { display: flex; gap: 8px; align-items: stretch; }

  .api-key-row input { flex: 1; }

  .api-key-saved {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #0a1a0a;
    border: 1px solid #1a4a1a;
    padding: 12px 16px;
    margin-bottom: 0;
  }

  .api-key-saved span { font-size: 12px; color: #4a9a4a; }

  .api-key-saved button {
    background: transparent;
    border: 1px solid #2a2a2a;
    color: #666;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    padding: 4px 10px;
    cursor: pointer;
  }

  textarea {
    width: 100%;
    background: var(--black);
    border: 1px solid var(--border);
    color: var(--white);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    padding: 16px;
    resize: vertical;
    min-height: 160px;
    line-height: 1.6;
    outline: none;
    transition: border-color 0.2s;
  }

  textarea:focus { border-color: var(--accent); }
  textarea::placeholder { color: #444; }
  textarea:disabled { opacity: 0.5; }

  input[type="text"], input[type="password"] {
    width: 100%;
    background: var(--black);
    border: 1px solid var(--border);
    color: var(--white);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s;
  }

  input[type="text"]:focus, input[type="password"]:focus { border-color: var(--accent); }
  input[type="text"]::placeholder, input[type="password"]::placeholder { color: #444; }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: var(--accent);
    color: var(--white);
    border: none;
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 16px 32px;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
    width: 100%;
    justify-content: center;
    margin-top: 16px;
  }

  .btn:hover:not(:disabled) { background: #ff6820; transform: translateY(-1px); }
  .btn:disabled { background: #333; color: #666; cursor: not-allowed; }

  .btn-secondary {
    background: transparent;
    border: 1px solid var(--border);
    color: #888;
  }

  .btn-secondary:hover:not(:disabled) { background: var(--mid); color: var(--white); transform: translateY(-1px); }

  .btn-small {
    width: auto;
    padding: 14px 20px;
    margin-top: 0;
    white-space: nowrap;
  }

  .voice-profile {
    background: var(--black);
    border: 1px solid var(--accent);
    padding: 24px;
    margin-top: 20px;
  }

  .voice-profile-title {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
  }

  .voice-profile p { font-size: 13px; color: #ccc; line-height: 1.7; }

  .traits { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }

  .trait {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border: 1px solid var(--border);
    padding: 4px 10px;
    color: var(--accent2);
  }

  .output-box {
    background: var(--black);
    border: 1px solid var(--border);
    padding: 24px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--white);
    white-space: pre-wrap;
    min-height: 120px;
    margin-top: 16px;
    position: relative;
  }

  .copy-btn {
    position: absolute;
    top: 12px;
    right: 12px;
    background: var(--mid);
    border: 1px solid var(--border);
    color: #888;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.1em;
    padding: 4px 10px;
    cursor: pointer;
    transition: color 0.2s;
  }

  .copy-btn:hover { color: var(--white); }

  .loading-bar { height: 2px; background: var(--border); margin-top: 16px; overflow: hidden; display: none; }
  .loading-bar.active { display: block; }
  .loading-bar-inner { height: 100%; background: var(--accent); animation: loadpulse 1.8s ease-in-out infinite; }

  @keyframes loadpulse {
    0% { width: 0%; margin-left: 0; }
    50% { width: 60%; margin-left: 20%; }
    100% { width: 0%; margin-left: 100%; }
  }

  .step-indicator { display: flex; gap: 8px; margin-bottom: 32px; }

  .step-dot { width: 8px; height: 8px; border: 1px solid var(--border); background: transparent; transition: background 0.3s; }
  .step-dot.active { background: var(--accent); border-color: var(--accent); }
  .step-dot.done { background: var(--accent2); border-color: var(--accent2); }

  .error { background: #1a0000; border: 1px solid #440000; color: #ff6666; padding: 12px 16px; font-size: 12px; margin-top: 12px; }

  .char-count { font-size: 10px; color: #555; text-align: right; margin-top: 6px; }

  .examples { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }

  .example-chip {
    font-size: 10px;
    letter-spacing: 0.08em;
    padding: 5px 12px;
    border: 1px solid var(--border);
    color: #666;
    cursor: pointer;
    transition: all 0.15s;
    background: transparent;
    font-family: 'DM Mono', monospace;
  }

  .example-chip:hover { border-color: #555; color: #aaa; }
`;

const EXAMPLE_PROMPTS = [
  "Write an Instagram caption about a flash sale",
  "Write a welcome email for new customers",
  "Write a product description for our hero item",
  "Write a response to a negative review",
  "Write a LinkedIn post about company growth",
  "Write a TikTok hook for our latest product",
];

export default function BrandVoiceApp() {
  const [apiKey, setApiKey] = useState("");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [apiKeyError, setApiKeyError] = useState("");

  const [sampleContent, setSampleContent] = useState("");
  const [voiceProfile, setVoiceProfile] = useState(null);
  const [voiceTraits, setVoiceTraits] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState("");

  const [request, setRequest] = useState("");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");
  const [copied, setCopied] = useState(false);

  const saveApiKey = () => {
    const trimmed = apiKeyInput.trim();
    if (!trimmed.startsWith("sk-ant-")) {
      setApiKeyError("That doesn't look like an Anthropic API key. It should start with sk-ant-");
      return;
    }
    setApiKeyError("");
    setApiKey(trimmed);
    setApiKeyInput("");
  };

  const callAPI = async (messages) => {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages,
      })
    });
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return data.content.map(i => i.text || "").join("");
  };

  const analyzeVoice = async () => {
    if (sampleContent.trim().length < 100) {
      setAnalyzeError("Paste at least a few sentences of your content so I can learn your voice.");
      return;
    }
    setAnalyzeError("");
    setAnalyzing(true);
    setVoiceProfile(null);
    setVoiceTraits([]);

    try {
      const text = await callAPI([{
        role: "user",
        content: `You are a brand voice analyst. Analyze the following content and extract the brand's unique voice profile.

Respond ONLY in this exact JSON format, no preamble, no markdown:
{
  "summary": "2-3 sentence description of this brand's unique voice and personality",
  "traits": ["trait1", "trait2", "trait3", "trait4", "trait5"]
}

The traits should be 1-3 word descriptors like "conversational", "bold & direct", "warmly witty", etc.

Content to analyze:
${sampleContent}`
      }]);
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setVoiceProfile(parsed.summary);
      setVoiceTraits(parsed.traits || []);
    } catch (err) {
      setAnalyzeError("Something went wrong. Check your API key and try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const generateContent = async () => {
    if (!request.trim()) return;
    setGenerateError("");
    setGenerating(true);
    setOutput("");

    try {
      const text = await callAPI([{
        role: "user",
        content: `You are a brand content writer. You must write EXACTLY in this brand's voice.

BRAND VOICE PROFILE:
${voiceProfile}

VOICE TRAITS: ${voiceTraits.join(", ")}

ORIGINAL BRAND CONTENT SAMPLES:
${sampleContent}

---
Now write the following in this brand's exact voice. Match their tone, sentence length, energy, word choices, and personality precisely. Do NOT add generic marketing language. Sound exactly like them.

REQUEST: ${request}

Write only the content, no explanation or labels.`
      }]);
      setOutput(text.trim());
    } catch (err) {
      setGenerateError("Something went wrong generating content. Try again.");
    } finally {
      setGenerating(false);
    }
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setSampleContent("");
    setVoiceProfile(null);
    setVoiceTraits([]);
    setRequest("");
    setOutput("");
    setAnalyzeError("");
    setGenerateError("");
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="badge">Brand AI</div>
          <h1>Your brand.<br /><span>Your voice.</span><br />Every time.</h1>
          <p className="subtitle">
            Paste any existing content. The AI learns exactly how your brand writes — then generates everything new sounding perfectly like you. No briefs. No back-and-forth.
          </p>
        </div>

        {/* API Key Gate */}
        {!apiKey ? (
          <div className="api-key-gate">
            <h3>Connect Your API Key</h3>
            <p>
              This app uses your own Anthropic API key — so it runs forever at no cost to anyone but you, and only when you use it. Get a free key at{" "}
              <a href="https://console.anthropic.com" target="_blank" rel="noreferrer">console.anthropic.com</a>.
              Your key stays in your browser only.
            </p>
            <div className="api-key-row">
              <input
                type="password"
                value={apiKeyInput}
                onChange={e => setApiKeyInput(e.target.value)}
                placeholder="sk-ant-..."
                onKeyDown={e => e.key === "Enter" && saveApiKey()}
              />
              <button className="btn btn-small" onClick={saveApiKey} style={{marginTop:0}}>
                Connect →
              </button>
            </div>
            {apiKeyError && <div className="error" style={{marginTop:"12px"}}>{apiKeyError}</div>}
          </div>
        ) : (
          <div className="api-key-saved" style={{marginBottom:"32px"}}>
            <span>✓ API key connected — you're good to go</span>
            <button onClick={() => { setApiKey(""); reset(); }}>Change key</button>
          </div>
        )}

        {apiKey && (
          <>
            <div className="step-indicator">
              <div className={`step-dot ${voiceProfile ? "done" : "active"}`} />
              <div className={`step-dot ${voiceProfile ? "active" : ""}`} />
            </div>

            {/* Step 1 */}
            <div className="card">
              <div className="card-label">Step 01</div>
              <h2>Teach it your voice</h2>
              <p>Paste existing content — website copy, social posts, emails, anything you've written. More = better results.</p>
              <textarea
                value={sampleContent}
                onChange={e => setSampleContent(e.target.value)}
                placeholder="Paste your brand's existing content here — website homepage, Instagram captions, email newsletters, product descriptions... anything you've written as a brand."
                disabled={!!voiceProfile}
              />
              <div className="char-count">{sampleContent.length} characters {sampleContent.length < 100 ? `(need ${100 - sampleContent.length} more)` : "✓"}</div>
              {analyzeError && <div className="error">{analyzeError}</div>}
              {!voiceProfile ? (
                <button className="btn" onClick={analyzeVoice} disabled={analyzing || sampleContent.length < 100}>
                  {analyzing ? "Analyzing your voice..." : "→ Analyze My Brand Voice"}
                </button>
              ) : (
                <button className="btn btn-secondary" onClick={reset}>
                  ↺ Start Over
                </button>
              )}
              <div className={`loading-bar ${analyzing ? "active" : ""}`}>
                <div className="loading-bar-inner" />
              </div>

              {voiceProfile && (
                <div className="voice-profile">
                  <div className="voice-profile-title">✓ Voice Profile Locked In</div>
                  <p>{voiceProfile}</p>
                  <div className="traits">
                    {voiceTraits.map((t, i) => <span key={i} className="trait">{t}</span>)}
                  </div>
                </div>
              )}
            </div>

            {/* Step 2 */}
            {voiceProfile && (
              <div className="card">
                <div className="card-label">Step 02</div>
                <h2>Generate anything in your voice</h2>
                <p>Tell it what you need. It writes it sounding exactly like you.</p>
                <div className="examples">
                  {EXAMPLE_PROMPTS.map((p, i) => (
                    <button key={i} className="example-chip" onClick={() => setRequest(p)}>{p}</button>
                  ))}
                </div>
                <input
                  type="text"
                  value={request}
                  onChange={e => setRequest(e.target.value)}
                  placeholder="What do you need written? Be specific..."
                  onKeyDown={e => e.key === "Enter" && generateContent()}
                />
                {generateError && <div className="error">{generateError}</div>}
                <button className="btn" onClick={generateContent} disabled={generating || !request.trim()}>
                  {generating ? "Writing in your voice..." : "→ Generate Content"}
                </button>
                <div className={`loading-bar ${generating ? "active" : ""}`}>
                  <div className="loading-bar-inner" />
                </div>

                {output && (
                  <div className="output-box">
                    <button className="copy-btn" onClick={copyOutput}>
                      {copied ? "copied ✓" : "copy"}
                    </button>
                    {output}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
