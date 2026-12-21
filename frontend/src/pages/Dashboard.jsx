import React from "react";
import { useEffect, useMemo, useState } from "react";
import { Copy, ExternalLink, Link2, MousePointerClick, Plus, Check, BarChart3, LoaderCircle, X, CalendarDays } from "lucide-react";
import api from "../api/client";
import AppLayout from "../components/AppLayout";

const publicBase = (import.meta.env.VITE_PUBLIC_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
function shortUrl(code) { return `${publicBase}/${code}`; }
function hostOf(value) { try { return new URL(value).hostname.replace(/^www\./, ""); } catch { return value; } }
function dateOf(value) { return value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—"; }

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState("");
  const [selected, setSelected] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  async function loadUrls() {
    setLoading(true); setError("");
    try {
      const { data } = await api.get("/urls/my-urls");
      const rows = Array.isArray(data) ? data : (data.urls || data.data || []);
      setUrls(Array.isArray(rows) ? rows : []);
    } catch (err) { setError(err.response?.data?.message || err.response?.data?.error || "Could not load your links. Check that the backend is running."); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadUrls(); }, []);

  async function createUrl(e) {
    e.preventDefault(); setError(""); setNotice("");
    const trimmed = originalUrl.trim();
    try { new URL(trimmed); } catch { setError("Enter a complete URL, including https://"); return; }
    setCreating(true);
    try {
      await api.post("/urls", { original_url: trimmed });
      setOriginalUrl(""); setNotice("Your short link was created.");
      await loadUrls();
    } catch (err) { setError(err.response?.data?.message || err.response?.data?.error || "Could not create this short link."); }
    finally { setCreating(false); }
  }

  async function copyLink(code) {
    const value = shortUrl(code);
    try { await navigator.clipboard.writeText(value); setCopied(code); setTimeout(() => setCopied(""), 1800); }
    catch { setNotice(`Copy this link: ${value}`); }
  }

  async function openAnalytics(row) {
    setSelected(row); setAnalytics(null); setAnalyticsLoading(true);
    try {
      const { data } = await api.get(`/urls/${row.id}/analytics`);
      setAnalytics(data.analytics || data.data || data);
    } catch (err) { setError(err.response?.data?.message || "Could not load analytics."); setSelected(null); }
    finally { setAnalyticsLoading(false); }
  }

  const totalClicks = useMemo(() => urls.reduce((sum, row) => sum + Number(row.click_count || 0), 0), [urls]);
  return <AppLayout>
    <section className="welcome-row"><div><div className="eyebrow">LINK MANAGEMENT</div><h1>Your dashboard</h1><p className="muted">Create, organize, and track your short links.</p></div><div className="stat-card"><span className="stat-icon"><MousePointerClick size={19}/></span><div><strong>{totalClicks}</strong><small>Total clicks</small></div></div></section>
    <section className="create-card"><div className="section-heading"><div className="heading-icon"><Plus size={19}/></div><div><h2>Shorten a link</h2><p className="muted">Paste a long URL to create a compact link.</p></div></div>
      <form className="shorten-form" onSubmit={createUrl}><input type="url" value={originalUrl} onChange={e=>setOriginalUrl(e.target.value)} placeholder="https://example.com/your/long/link" required/><button className="button primary" disabled={creating}>{creating ? <LoaderCircle className="spin" size={18}/> : <><Plus size={18}/> Create link</>}</button></form>
      {error && <div className="error-box inline-error">{error}</div>}{notice && <div className="success-box">{notice}</div>}
    </section>
    <section className="links-section"><div className="links-title"><div><h2>Your links</h2><p className="muted">{urls.length} {urls.length === 1 ? "link" : "links"} created</p></div><button className="button ghost small" onClick={loadUrls}>Refresh</button></div>
      {loading ? <div className="empty-state"><LoaderCircle className="spin" size={24}/> Loading your links…</div> :
       urls.length === 0 ? <div className="empty-state"><span className="empty-icon"><Link2 size={24}/></span><h3>No links yet</h3><p>Your shortened links will appear here.</p></div> :
       <div className="url-list">{urls.map(row => <article className="url-card" key={row.id}><div className="url-main"><span className="site-icon"><ExternalLink size={17}/></span><div className="url-info"><strong>{hostOf(row.original_url)}</strong><a className="original-url" href={row.original_url} target="_blank" rel="noreferrer">{row.original_url}</a><div className="short-line"><a href={shortUrl(row.short_code)} target="_blank" rel="noreferrer">{shortUrl(row.short_code)}</a><button className="icon-button" title="Copy short link" onClick={()=>copyLink(row.short_code)}>{copied === row.short_code ? <Check size={15}/> : <Copy size={15}/>}</button></div></div></div><div className="url-meta"><span><MousePointerClick size={15}/> {row.click_count || 0} clicks</span><span><CalendarDays size={15}/> {dateOf(row.created_at)}</span><button className="button ghost small" onClick={()=>openAnalytics(row)}><BarChart3 size={15}/> Analytics</button></div></article>)}</div>}
    </section>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">LINK PERFORMANCE</div><h2>Analytics</h2></div><button className="icon-button" onClick={()=>setSelected(null)}><X size={20}/></button></div>{analyticsLoading ? <div className="empty-state"><LoaderCircle className="spin" size={24}/> Loading analytics…</div> : analytics && <><div className="analytics-number"><strong>{analytics.total_clicks ?? selected.click_count ?? 0}</strong><span>Total clicks</span></div><div className="detail-row"><span>Short link</span><a href={shortUrl(selected.short_code)} target="_blank" rel="noreferrer">{shortUrl(selected.short_code)}</a></div><div className="detail-row"><span>Original URL</span><a href={selected.original_url} target="_blank" rel="noreferrer">{selected.original_url}</a></div><div className="detail-row"><span>Created</span><strong>{dateOf(selected.created_at)}</strong></div></>}</section></div>}
  </AppLayout>;
}