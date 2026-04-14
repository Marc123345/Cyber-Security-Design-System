/**
 * Sentinel DS — Enterprise Cybersecurity Design System
 * ----------------------------------------------------
 * Single-file interactive reference. Drop into any React app.
 *
 * Includes:
 *   1. Design tokens (CSS custom properties, dark + light)
 *   2. Component gallery
 *   3. Sample SOC dashboard composition
 *
 * Tailwind equivalent (for tailwind.config.js):
 *   theme.extend.colors: {
 *     bg: 'var(--bg)', surface: 'var(--surface)', ...
 *     severity: { critical: 'var(--sev-critical)', high: 'var(--sev-high)', ... }
 *   }
 */

import React, { useEffect, useRef, useState } from 'react';

/* ============================================================
   TOKENS + BASE STYLES
   ============================================================ */
const styles = `
:root[data-theme="dark"] {
  /* Surfaces */
  --bg:              #0a0f1a;
  --surface:         #0f1623;
  --surface-raised:  #151e2e;
  --surface-hover:   #1b2639;
  --surface-sunken:  #080c15;
  --overlay:         rgba(5, 8, 14, 0.72);

  /* Borders */
  --border:          #1f2a3d;
  --border-strong:   #2c3a54;
  --border-focus:    #4f7cff;

  /* Text */
  --text:            #e6ebf5;
  --text-muted:      #9aa7bd;
  --text-subtle:     #64748b;
  --text-inverse:    #0a0f1a;

  /* Brand / primary */
  --primary:         #4f7cff;
  --primary-hover:   #6890ff;
  --primary-active:  #3f68e6;
  --primary-soft:    rgba(79, 124, 255, 0.12);
  --primary-ring:    rgba(79, 124, 255, 0.45);

  --secondary:       #7b5cff;
  --secondary-soft:  rgba(123, 92, 255, 0.14);

  /* Semantic */
  --success:         #22c55e;
  --success-soft:    rgba(34, 197, 94, 0.14);
  --warning:         #f59e0b;
  --warning-soft:    rgba(245, 158, 11, 0.14);
  --danger:          #ef4444;
  --danger-soft:     rgba(239, 68, 68, 0.14);
  --info:            #38bdf8;
  --info-soft:       rgba(56, 189, 248, 0.14);

  /* Severity scale */
  --sev-critical:    #ff3b5c;
  --sev-critical-soft: rgba(255, 59, 92, 0.14);
  --sev-high:        #ff8a3d;
  --sev-high-soft:   rgba(255, 138, 61, 0.14);
  --sev-medium:      #f5c24a;
  --sev-medium-soft: rgba(245, 194, 74, 0.14);
  --sev-low:         #38bdf8;
  --sev-low-soft:    rgba(56, 189, 248, 0.14);
  --sev-info:        #94a3b8;
  --sev-info-soft:   rgba(148, 163, 184, 0.14);

  /* Elevation */
  --shadow-sm:  0 1px 2px rgba(0,0,0,0.4);
  --shadow-md:  0 4px 12px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.02);
  --shadow-lg:  0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.03);
  --shadow-focus: 0 0 0 3px var(--primary-ring);
}

:root[data-theme="light"] {
  --bg:              #f5f7fb;
  --surface:         #ffffff;
  --surface-raised:  #ffffff;
  --surface-hover:   #f1f4fa;
  --surface-sunken:  #eef2f8;
  --overlay:         rgba(15, 22, 35, 0.45);

  --border:          #e2e8f0;
  --border-strong:   #cbd5e1;
  --border-focus:    #3f68e6;

  --text:            #0f172a;
  --text-muted:      #475569;
  --text-subtle:     #64748b;
  --text-inverse:    #ffffff;

  --primary:         #3f68e6;
  --primary-hover:   #3558cc;
  --primary-active:  #2f4bb3;
  --primary-soft:    rgba(63, 104, 230, 0.10);
  --primary-ring:    rgba(63, 104, 230, 0.35);

  --secondary:       #6d4eff;
  --secondary-soft:  rgba(109, 78, 255, 0.10);

  --success:         #16a34a;
  --success-soft:    rgba(22, 163, 74, 0.10);
  --warning:         #d97706;
  --warning-soft:    rgba(217, 119, 6, 0.10);
  --danger:          #dc2626;
  --danger-soft:     rgba(220, 38, 38, 0.10);
  --info:            #0284c7;
  --info-soft:       rgba(2, 132, 199, 0.10);

  --sev-critical:    #dc2626;
  --sev-critical-soft: rgba(220, 38, 38, 0.10);
  --sev-high:        #ea580c;
  --sev-high-soft:   rgba(234, 88, 12, 0.10);
  --sev-medium:      #ca8a04;
  --sev-medium-soft: rgba(202, 138, 4, 0.12);
  --sev-low:         #0284c7;
  --sev-low-soft:    rgba(2, 132, 199, 0.10);
  --sev-info:        #64748b;
  --sev-info-soft:   rgba(100, 116, 139, 0.10);

  --shadow-sm:  0 1px 2px rgba(15,23,42,0.06);
  --shadow-md:  0 4px 12px rgba(15,23,42,0.08);
  --shadow-lg:  0 16px 48px rgba(15,23,42,0.14);
  --shadow-focus: 0 0 0 3px var(--primary-ring);
}

/* Typography + spacing tokens (theme-independent) */
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', 'Menlo', monospace;

  --text-xs:   0.6875rem;  /* 11px */
  --text-sm:   0.8125rem;  /* 13px */
  --text-base: 0.875rem;   /* 14px */
  --text-md:   0.9375rem;  /* 15px */
  --text-lg:   1.0625rem;  /* 17px */
  --text-xl:   1.25rem;    /* 20px */
  --text-2xl:  1.5rem;     /* 24px */
  --text-3xl:  1.875rem;   /* 30px */

  --leading-tight: 1.25;
  --leading-snug:  1.375;
  --leading-normal: 1.5;

  --fw-regular: 400;
  --fw-medium:  500;
  --fw-semi:    600;
  --fw-bold:    700;

  /* 4px spacing base */
  --sp-0: 0;
  --sp-1: 0.25rem; --sp-2: 0.5rem;  --sp-3: 0.75rem; --sp-4: 1rem;
  --sp-5: 1.25rem; --sp-6: 1.5rem;  --sp-8: 2rem;    --sp-10: 2.5rem;
  --sp-12: 3rem;   --sp-16: 4rem;   --sp-24: 6rem;

  /* Radius */
  --r-sm: 4px;  --r-md: 6px;  --r-lg: 10px;  --r-xl: 14px;  --r-pill: 999px;

  /* Motion */
  --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
  --dur-fast: 120ms;
  --dur-med:  200ms;
  --dur-slow: 320ms;
}

* { box-sizing: border-box; }

html, body, #root {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: var(--leading-normal);
  -webkit-font-smoothing: antialiased;
}

.mono { font-family: var(--font-mono); font-feature-settings: 'tnum' 1; }

/* Focus rings — accessible, consistent */
:focus { outline: none; }
:focus-visible { box-shadow: var(--shadow-focus); outline: none; }

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex; align-items: center; gap: var(--sp-2);
  height: 34px; padding: 0 var(--sp-4);
  border-radius: var(--r-md);
  font-size: var(--text-base); font-weight: var(--fw-medium);
  font-family: inherit; white-space: nowrap; user-select: none;
  border: 1px solid transparent; cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out);
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-sm { height: 28px; padding: 0 var(--sp-3); font-size: var(--text-sm); }
.btn-lg { height: 40px; padding: 0 var(--sp-5); font-size: var(--text-md); }

.btn-primary { background: var(--primary); color: var(--text-inverse); }
.btn-primary:hover:not(:disabled) { background: var(--primary-hover); }
.btn-primary:active:not(:disabled) { background: var(--primary-active); }

.btn-secondary { background: var(--surface-raised); color: var(--text); border-color: var(--border-strong); }
.btn-secondary:hover:not(:disabled) { background: var(--surface-hover); border-color: var(--border-focus); }

.btn-ghost { background: transparent; color: var(--text-muted); }
.btn-ghost:hover:not(:disabled) { background: var(--surface-hover); color: var(--text); }

.btn-danger { background: var(--danger); color: #fff; }
.btn-danger:hover:not(:disabled) { filter: brightness(1.08); }

.btn-icon {
  width: 34px; height: 34px; padding: 0; justify-content: center;
  background: transparent; color: var(--text-muted);
}
.btn-icon:hover:not(:disabled) { background: var(--surface-hover); color: var(--text); }

.btn-spinner {
  width: 14px; height: 14px; border: 2px solid currentColor;
  border-right-color: transparent; border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- Inputs ---------- */
.input, .select, .textarea {
  width: 100%; height: 34px; padding: 0 var(--sp-3);
  background: var(--surface-sunken); color: var(--text);
  border: 1px solid var(--border); border-radius: var(--r-md);
  font: inherit; font-size: var(--text-base);
  transition: border-color var(--dur-fast), background var(--dur-fast);
}
.textarea { height: auto; min-height: 80px; padding: var(--sp-2) var(--sp-3); resize: vertical; }
.input::placeholder, .textarea::placeholder { color: var(--text-subtle); }
.input:hover, .select:hover, .textarea:hover { border-color: var(--border-strong); }
.input:focus-visible, .select:focus-visible, .textarea:focus-visible {
  border-color: var(--border-focus); background: var(--surface);
}
.input:disabled { opacity: 0.5; cursor: not-allowed; }

.input-group { position: relative; }
.input-group .input { padding-left: 32px; }
.input-group .input-icon {
  position: absolute; left: 10px; top: 50%; transform: translateY(-50%);
  color: var(--text-subtle); pointer-events: none;
}

.label {
  display: block; font-size: var(--text-sm); font-weight: var(--fw-medium);
  color: var(--text-muted); margin-bottom: var(--sp-2);
}

/* Checkbox + toggle */
.checkbox {
  width: 16px; height: 16px; border-radius: var(--r-sm);
  border: 1.5px solid var(--border-strong); background: var(--surface-sunken);
  appearance: none; -webkit-appearance: none; display: grid; place-items: center;
  cursor: pointer; transition: all var(--dur-fast);
}
.checkbox:hover { border-color: var(--border-focus); }
.checkbox:checked { background: var(--primary); border-color: var(--primary); }
.checkbox:checked::after {
  content: ''; width: 9px; height: 5px;
  border-left: 2px solid #fff; border-bottom: 2px solid #fff;
  transform: rotate(-45deg) translate(1px, -1px);
}

.toggle { position: relative; display: inline-block; width: 34px; height: 20px; }
.toggle input { opacity: 0; width: 0; height: 0; }
.toggle-track {
  position: absolute; inset: 0; background: var(--border-strong);
  border-radius: var(--r-pill); cursor: pointer;
  transition: background var(--dur-fast);
}
.toggle-track::after {
  content: ''; position: absolute; top: 2px; left: 2px;
  width: 16px; height: 16px; background: #fff; border-radius: 50%;
  transition: transform var(--dur-fast) var(--ease-out);
  box-shadow: var(--shadow-sm);
}
.toggle input:checked + .toggle-track { background: var(--primary); }
.toggle input:checked + .toggle-track::after { transform: translateX(14px); }
.toggle input:focus-visible + .toggle-track { box-shadow: var(--shadow-focus); }

/* ---------- Badges / severity pills ---------- */
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  height: 20px; padding: 0 var(--sp-2);
  border-radius: var(--r-pill);
  font-size: var(--text-xs); font-weight: var(--fw-semi);
  letter-spacing: 0.02em;
}
.badge-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

.sev-critical { color: var(--sev-critical); background: var(--sev-critical-soft); }
.sev-high     { color: var(--sev-high);     background: var(--sev-high-soft); }
.sev-medium   { color: var(--sev-medium);   background: var(--sev-medium-soft); }
.sev-low      { color: var(--sev-low);      background: var(--sev-low-soft); }
.sev-info     { color: var(--sev-info);     background: var(--sev-info-soft); }

.badge-success { color: var(--success); background: var(--success-soft); }
.badge-warning { color: var(--warning); background: var(--warning-soft); }
.badge-danger  { color: var(--danger);  background: var(--danger-soft); }
.badge-neutral { color: var(--text-muted); background: var(--surface-hover); }

/* ---------- Alerts ---------- */
.alert {
  display: flex; gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border: 1px solid; border-radius: var(--r-md);
  background: var(--surface-raised);
}
.alert-icon { flex-shrink: 0; margin-top: 2px; }
.alert-body { flex: 1; }
.alert-title { font-weight: var(--fw-semi); margin: 0 0 2px; font-size: var(--text-base); }
.alert-message { color: var(--text-muted); font-size: var(--text-sm); margin: 0; }

.alert-critical { border-color: var(--sev-critical); background: var(--sev-critical-soft); }
.alert-critical .alert-title, .alert-critical .alert-icon { color: var(--sev-critical); }
.alert-high { border-color: var(--sev-high); background: var(--sev-high-soft); }
.alert-high .alert-title, .alert-high .alert-icon { color: var(--sev-high); }
.alert-medium { border-color: var(--sev-medium); background: var(--sev-medium-soft); }
.alert-medium .alert-title, .alert-medium .alert-icon { color: var(--sev-medium); }
.alert-low { border-color: var(--sev-low); background: var(--sev-low-soft); }
.alert-low .alert-title, .alert-low .alert-icon { color: var(--sev-low); }
.alert-info { border-color: var(--sev-info); background: var(--sev-info-soft); }
.alert-info .alert-title, .alert-info .alert-icon { color: var(--sev-info); }

/* ---------- Cards ---------- */
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); box-shadow: var(--shadow-sm);
}
.card-header {
  padding: var(--sp-4) var(--sp-5);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3);
}
.card-title { font-size: var(--text-md); font-weight: var(--fw-semi); margin: 0; }
.card-body { padding: var(--sp-5); }

/* ---------- Stat card ---------- */
.stat {
  padding: var(--sp-5); background: var(--surface);
  border: 1px solid var(--border); border-radius: var(--r-lg);
  display: flex; flex-direction: column; gap: var(--sp-2);
}
.stat-label {
  font-size: var(--text-xs); font-weight: var(--fw-medium);
  text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted);
}
.stat-value { font-size: var(--text-3xl); font-weight: var(--fw-bold); letter-spacing: -0.02em; }
.stat-delta { display: inline-flex; align-items: center; gap: 4px; font-size: var(--text-sm); font-weight: var(--fw-medium); }
.stat-delta.up { color: var(--success); }
.stat-delta.down { color: var(--danger); }

/* ---------- Table ---------- */
.table-wrap {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); overflow: hidden;
}
.table { width: 100%; border-collapse: collapse; font-size: var(--text-base); }
.table thead th {
  text-align: left; font-weight: var(--fw-medium);
  color: var(--text-muted); font-size: var(--text-xs);
  text-transform: uppercase; letter-spacing: 0.06em;
  padding: var(--sp-3) var(--sp-4);
  background: var(--surface-sunken);
  border-bottom: 1px solid var(--border);
  user-select: none;
}
.table thead th.sortable { cursor: pointer; }
.table thead th.sortable:hover { color: var(--text); }
.table tbody td {
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}
.table tbody tr:last-child td { border-bottom: 0; }
.table tbody tr:hover { background: var(--surface-hover); }
.table tbody tr.selected { background: var(--primary-soft); }
.sort-indicator { opacity: 0.5; margin-left: 4px; }

/* ---------- Tabs ---------- */
.tabs {
  display: inline-flex; gap: 2px;
  border-bottom: 1px solid var(--border);
  width: 100%;
}
.tab {
  padding: var(--sp-3) var(--sp-4);
  background: none; border: 0; color: var(--text-muted);
  font: inherit; font-size: var(--text-base); font-weight: var(--fw-medium);
  cursor: pointer; position: relative;
  border-bottom: 2px solid transparent; margin-bottom: -1px;
  transition: color var(--dur-fast);
}
.tab:hover { color: var(--text); }
.tab.active { color: var(--primary); border-bottom-color: var(--primary); }

/* ---------- Sidebar ---------- */
.sidebar {
  width: 240px; min-height: 100vh;
  background: var(--surface); border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  transition: width var(--dur-med) var(--ease-out);
  flex-shrink: 0;
}
.sidebar.collapsed { width: 60px; }
.sidebar-brand {
  padding: var(--sp-5); display: flex; align-items: center; gap: var(--sp-3);
  border-bottom: 1px solid var(--border);
}
.sidebar-brand-logo {
  width: 28px; height: 28px; border-radius: 6px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: grid; place-items: center; color: #fff; font-weight: var(--fw-bold);
  flex-shrink: 0;
}
.sidebar-brand-name { font-size: var(--text-md); font-weight: var(--fw-semi); letter-spacing: -0.01em; }
.sidebar-nav { padding: var(--sp-3); flex: 1; overflow-y: auto; }
.sidebar-group-label {
  font-size: var(--text-xs); font-weight: var(--fw-semi);
  text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--text-subtle); padding: var(--sp-4) var(--sp-3) var(--sp-2);
  display: flex; align-items: center; justify-content: space-between;
  cursor: pointer; user-select: none;
}
.sidebar-group-label:hover { color: var(--text-muted); }
.sidebar-item {
  display: flex; align-items: center; gap: var(--sp-3);
  padding: var(--sp-2) var(--sp-3); border-radius: var(--r-md);
  color: var(--text-muted); font-size: var(--text-base); font-weight: var(--fw-medium);
  cursor: pointer; transition: background var(--dur-fast), color var(--dur-fast);
  white-space: nowrap; overflow: hidden;
}
.sidebar-item:hover { background: var(--surface-hover); color: var(--text); }
.sidebar-item.active { background: var(--primary-soft); color: var(--primary); }
.sidebar-item-count {
  margin-left: auto; font-size: var(--text-xs); color: var(--text-subtle);
  background: var(--surface-sunken); padding: 2px 6px; border-radius: var(--r-pill);
}
.sidebar-item.active .sidebar-item-count { background: var(--primary); color: #fff; }

/* ---------- Breadcrumbs ---------- */
.breadcrumbs { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--text-sm); color: var(--text-muted); }
.breadcrumbs a { color: inherit; text-decoration: none; }
.breadcrumbs a:hover { color: var(--text); }
.breadcrumbs .current { color: var(--text); }
.breadcrumbs .sep { color: var(--text-subtle); }

/* ---------- Modal + slide-over ---------- */
.backdrop {
  position: fixed; inset: 0; background: var(--overlay);
  display: grid; place-items: center; z-index: 50;
  animation: fadeIn var(--dur-fast) var(--ease-out);
}
.modal {
  background: var(--surface-raised); border: 1px solid var(--border);
  border-radius: var(--r-xl); box-shadow: var(--shadow-lg);
  width: 100%; max-width: 480px; max-height: 80vh;
  display: flex; flex-direction: column;
  animation: scaleIn var(--dur-med) var(--ease-out);
}
.modal-header {
  padding: var(--sp-5); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.modal-title { margin: 0; font-size: var(--text-lg); font-weight: var(--fw-semi); }
.modal-body { padding: var(--sp-5); overflow-y: auto; }
.modal-footer {
  padding: var(--sp-4) var(--sp-5);
  border-top: 1px solid var(--border);
  display: flex; justify-content: flex-end; gap: var(--sp-2);
}

.slideover {
  position: fixed; top: 0; right: 0; height: 100vh;
  width: 100%; max-width: 420px;
  background: var(--surface); border-left: 1px solid var(--border);
  box-shadow: var(--shadow-lg); z-index: 50;
  display: flex; flex-direction: column;
  animation: slideInRight var(--dur-med) var(--ease-out);
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }

/* ---------- Tooltip + popover ---------- */
.tooltip-wrap { position: relative; display: inline-block; }
.tooltip-content {
  position: absolute; bottom: calc(100% + 8px); left: 50%;
  transform: translateX(-50%);
  background: var(--surface-raised); color: var(--text);
  border: 1px solid var(--border);
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--r-md); font-size: var(--text-sm);
  white-space: nowrap; box-shadow: var(--shadow-md);
  pointer-events: none; z-index: 40;
  animation: fadeIn var(--dur-fast) var(--ease-out);
}
.popover-content {
  position: absolute; top: calc(100% + 6px); left: 0;
  background: var(--surface-raised); border: 1px solid var(--border);
  border-radius: var(--r-md); box-shadow: var(--shadow-md);
  padding: var(--sp-2); min-width: 180px; z-index: 40;
  animation: fadeIn var(--dur-fast) var(--ease-out);
}

/* ---------- Progress ---------- */
.progress {
  width: 100%; height: 6px;
  background: var(--surface-sunken); border-radius: var(--r-pill);
  overflow: hidden;
}
.progress-bar {
  height: 100%; background: var(--primary); border-radius: var(--r-pill);
  transition: width var(--dur-med) var(--ease-out);
}
.spinner {
  width: 18px; height: 18px; border: 2px solid var(--border-strong);
  border-top-color: var(--primary); border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* ---------- Filter chips ---------- */
.chip {
  display: inline-flex; align-items: center; gap: 4px;
  height: 24px; padding: 0 var(--sp-2) 0 var(--sp-3);
  background: var(--primary-soft); color: var(--primary);
  border: 1px solid var(--primary-ring); border-radius: var(--r-pill);
  font-size: var(--text-xs); font-weight: var(--fw-medium);
}
.chip-close {
  width: 16px; height: 16px; border-radius: 50%; border: 0;
  background: transparent; color: inherit; cursor: pointer;
  display: grid; place-items: center; padding: 0;
}
.chip-close:hover { background: rgba(0,0,0,0.15); }

/* ---------- Empty / error state ---------- */
.empty {
  display: flex; flex-direction: column; align-items: center;
  padding: var(--sp-12) var(--sp-6); text-align: center; gap: var(--sp-3);
}
.empty-icon {
  width: 48px; height: 48px; border-radius: var(--r-lg);
  background: var(--surface-sunken); color: var(--text-muted);
  display: grid; place-items: center;
}
.empty-title { font-size: var(--text-md); font-weight: var(--fw-semi); margin: 0; }
.empty-message { color: var(--text-muted); font-size: var(--text-sm); margin: 0; max-width: 340px; }

/* ---------- Severity scale row (dashboard) ---------- */
.sev-bar { display: flex; height: 8px; border-radius: var(--r-pill); overflow: hidden; }
.sev-bar > span { display: block; }

/* ---------- Swatches ---------- */
.swatch-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: var(--sp-3); }
.swatch {
  border: 1px solid var(--border); border-radius: var(--r-md); overflow: hidden;
  font-size: var(--text-xs);
}
.swatch-color { height: 48px; }
.swatch-meta { padding: var(--sp-2) var(--sp-3); background: var(--surface); }
.swatch-name { font-weight: var(--fw-medium); color: var(--text); }
.swatch-value { color: var(--text-subtle); font-family: var(--font-mono); }

/* ---------- Layout helpers ---------- */
.row { display: flex; }
.col { display: flex; flex-direction: column; }
.gap-1 { gap: var(--sp-1); } .gap-2 { gap: var(--sp-2); } .gap-3 { gap: var(--sp-3); }
.gap-4 { gap: var(--sp-4); } .gap-5 { gap: var(--sp-5); } .gap-6 { gap: var(--sp-6); }
.items-center { align-items: center; } .justify-between { justify-content: space-between; }
.flex-1 { flex: 1; } .flex-wrap { flex-wrap: wrap; }
.grid { display: grid; }
.muted { color: var(--text-muted); }
.subtle { color: var(--text-subtle); }
`;

/* ============================================================
   ICONS (minimal inline set)
   ============================================================ */
const Icon = ({ name, size = 16, color = 'currentColor' }) => {
  const P = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'shield': return <svg {...P}><path d="M12 2L4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z"/></svg>;
    case 'alert': return <svg {...P}><path d="M12 9v4m0 4h.01M4.93 19h14.14a2 2 0 001.75-3L13.73 4a2 2 0 00-3.46 0L3.18 16a2 2 0 001.75 3z"/></svg>;
    case 'bell': return <svg {...P}><path d="M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2zM10 20a2 2 0 004 0"/></svg>;
    case 'check': return <svg {...P}><path d="M20 6L9 17l-5-5"/></svg>;
    case 'x': return <svg {...P}><path d="M18 6L6 18M6 6l12 12"/></svg>;
    case 'search': return <svg {...P}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>;
    case 'plus': return <svg {...P}><path d="M12 5v14M5 12h14"/></svg>;
    case 'chevron-down': return <svg {...P}><path d="M6 9l6 6 6-6"/></svg>;
    case 'chevron-right': return <svg {...P}><path d="M9 6l6 6-6 6"/></svg>;
    case 'info': return <svg {...P}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>;
    case 'trend-up': return <svg {...P}><path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></svg>;
    case 'trend-down': return <svg {...P}><path d="M23 18l-9.5-9.5-5 5L1 6"/><path d="M17 18h6v-6"/></svg>;
    case 'more': return <svg {...P}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>;
    case 'moon': return <svg {...P}><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>;
    case 'sun': return <svg {...P}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;
    case 'activity': return <svg {...P}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
    case 'layers': return <svg {...P}><path d="M12 2l10 6-10 6L2 8l10-6z"/><path d="M2 17l10 6 10-6M2 12l10 6 10-6"/></svg>;
    case 'lock': return <svg {...P}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
    case 'scan': return <svg {...P}><path d="M3 7V4a1 1 0 011-1h3M21 7V4a1 1 0 00-1-1h-3M3 17v3a1 1 0 001 1h3M21 17v3a1 1 0 01-1 1h-3"/></svg>;
    case 'clipboard': return <svg {...P}><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/></svg>;
    case 'settings': return <svg {...P}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1.03 1.56V21a2 2 0 11-4 0v-.09A1.7 1.7 0 008.4 19.4a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.7 1.7 0 00.34-1.87A1.7 1.7 0 002.09 14H2a2 2 0 110-4h.09A1.7 1.7 0 004.6 8.4a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06a1.7 1.7 0 001.87.34H9a1.7 1.7 0 001-1.56V2a2 2 0 114 0v.09a1.7 1.7 0 001 1.56 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06a1.7 1.7 0 00-.34 1.87V9a1.7 1.7 0 001.56 1H22a2 2 0 110 4h-.09a1.7 1.7 0 00-1.56 1z"/></svg>;
    case 'folder': return <svg {...P}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>;
    case 'filter': return <svg {...P}><path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3z"/></svg>;
    case 'download': return <svg {...P}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>;
    case 'eye': return <svg {...P}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>;
    default: return null;
  }
};

/* ============================================================
   PRIMITIVES
   ============================================================ */
const Button = ({ variant = 'primary', size, iconLeft, iconRight, loading, children, ...rest }) => {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={rest.disabled || loading} {...rest}>
      {loading ? <span className="btn-spinner" /> : iconLeft && <Icon name={iconLeft} size={14} />}
      {children}
      {!loading && iconRight && <Icon name={iconRight} size={14} />}
    </button>
  );
};

const IconButton = ({ icon, label, ...rest }) => (
  <button className="btn btn-icon" aria-label={label} {...rest}>
    <Icon name={icon} size={16} />
  </button>
);

const Input = ({ icon, ...rest }) => (
  icon ? (
    <div className="input-group">
      <span className="input-icon"><Icon name={icon} size={14} /></span>
      <input className="input" {...rest} />
    </div>
  ) : <input className="input" {...rest} />
);

const Select = ({ children, ...rest }) => <select className="select" {...rest}>{children}</select>;

const Checkbox = ({ label, id, ...rest }) => (
  <label htmlFor={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-2)', cursor: 'pointer' }}>
    <input id={id} type="checkbox" className="checkbox" {...rest} />
    {label && <span style={{ fontSize: 'var(--text-base)' }}>{label}</span>}
  </label>
);

const Toggle = ({ checked, onChange, label, id }) => (
  <label htmlFor={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-3)', cursor: 'pointer' }}>
    <span className="toggle">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange?.(e.target.checked)} role="switch" aria-checked={checked} />
      <span className="toggle-track" />
    </span>
    {label && <span style={{ fontSize: 'var(--text-base)' }}>{label}</span>}
  </label>
);

const Badge = ({ variant = 'neutral', dot, children }) => (
  <span className={`badge badge-${variant}`}>
    {dot && <span className="badge-dot" />}
    {children}
  </span>
);

const SeverityPill = ({ level, children }) => (
  <span className={`badge sev-${level}`}>
    <span className="badge-dot" />
    {children || level.toUpperCase()}
  </span>
);

const Alert = ({ severity = 'info', title, children, onClose }) => (
  <div role="alert" className={`alert alert-${severity}`}>
    <div className="alert-icon"><Icon name={severity === 'info' || severity === 'low' ? 'info' : 'alert'} size={18} /></div>
    <div className="alert-body">
      {title && <p className="alert-title">{title}</p>}
      <p className="alert-message">{children}</p>
    </div>
    {onClose && <IconButton icon="x" label="Dismiss" onClick={onClose} />}
  </div>
);

const StatCard = ({ label, value, delta, deltaDir = 'up', sublabel }) => (
  <div className="stat">
    <span className="stat-label">{label}</span>
    <span className="stat-value mono">{value}</span>
    <div className="row items-center gap-2">
      {delta != null && (
        <span className={`stat-delta ${deltaDir}`}>
          <Icon name={deltaDir === 'up' ? 'trend-up' : 'trend-down'} size={12} />
          {delta}
        </span>
      )}
      {sublabel && <span className="subtle" style={{ fontSize: 'var(--text-sm)' }}>{sublabel}</span>}
    </div>
  </div>
);

const Tooltip = ({ content, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <span className="tooltip-wrap" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      {open && <span role="tooltip" className="tooltip-content">{content}</span>}
    </span>
  );
};

const Popover = ({ trigger, children }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onClick); document.removeEventListener('keydown', onKey); };
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      {React.cloneElement(trigger, { onClick: () => setOpen(o => !o), 'aria-expanded': open, 'aria-haspopup': true })}
      {open && <div className="popover-content" role="menu">{children}</div>}
    </div>
  );
};

const Modal = ({ open, onClose, title, children, footer }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <IconButton icon="x" label="Close" onClick={onClose} />
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

const SlideOver = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <>
      <div className="backdrop" onClick={onClose} style={{ display: 'block' }} />
      <aside className="slideover" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <IconButton icon="x" label="Close" onClick={onClose} />
        </div>
        <div style={{ padding: 'var(--sp-5)', overflowY: 'auto', flex: 1 }}>{children}</div>
      </aside>
    </>
  );
};

const Tabs = ({ tabs, value, onChange }) => (
  <div className="tabs" role="tablist">
    {tabs.map(t => (
      <button key={t.value} role="tab" aria-selected={value === t.value}
              className={`tab ${value === t.value ? 'active' : ''}`}
              onClick={() => onChange(t.value)}>
        {t.label}
      </button>
    ))}
  </div>
);

const Progress = ({ value, label }) => (
  <div>
    {label && <div className="row justify-between" style={{ marginBottom: 'var(--sp-2)', fontSize: 'var(--text-sm)' }}>
      <span className="muted">{label}</span><span className="mono">{value}%</span>
    </div>}
    <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-bar" style={{ width: `${value}%` }} />
    </div>
  </div>
);

const FilterChip = ({ label, onRemove }) => (
  <span className="chip">
    {label}
    <button className="chip-close" onClick={onRemove} aria-label={`Remove ${label}`}><Icon name="x" size={10} /></button>
  </span>
);

const EmptyState = ({ icon = 'folder', title, message, action }) => (
  <div className="empty">
    <div className="empty-icon"><Icon name={icon} size={22} /></div>
    <h3 className="empty-title">{title}</h3>
    <p className="empty-message">{message}</p>
    {action}
  </div>
);

const Breadcrumbs = ({ items }) => (
  <nav className="breadcrumbs" aria-label="Breadcrumb">
    {items.map((item, i) => (
      <React.Fragment key={i}>
        {i > 0 && <span className="sep"><Icon name="chevron-right" size={12} /></span>}
        {i === items.length - 1 ? <span className="current">{item}</span> : <a href="#">{item}</a>}
      </React.Fragment>
    ))}
  </nav>
);

/* ============================================================
   DATA TABLE
   ============================================================ */
const DataTable = ({ columns, rows, selectable, onRowAction }) => {
  const [sort, setSort] = useState({ key: null, dir: 'asc' });
  const [selected, setSelected] = useState(new Set());

  const sorted = React.useMemo(() => {
    if (!sort.key) return rows;
    const c = columns.find(c => c.key === sort.key);
    return [...rows].sort((a, b) => {
      const va = c?.sortValue ? c.sortValue(a) : a[sort.key];
      const vb = c?.sortValue ? c.sortValue(b) : b[sort.key];
      if (va < vb) return sort.dir === 'asc' ? -1 : 1;
      if (va > vb) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [rows, sort, columns]);

  const toggleSort = (key) => setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  const toggleRow = (id) => setSelected(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => setSelected(s => s.size === rows.length ? new Set() : new Set(rows.map(r => r.id)));

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {selectable && <th style={{ width: 36 }}>
              <Checkbox id="all" checked={selected.size === rows.length && rows.length > 0} onChange={toggleAll} />
            </th>}
            {columns.map(c => (
              <th key={c.key} className={c.sortable ? 'sortable' : ''} onClick={c.sortable ? () => toggleSort(c.key) : undefined} style={c.width ? { width: c.width } : undefined}>
                {c.label}
                {c.sortable && <span className="sort-indicator">{sort.key === c.key ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}</span>}
              </th>
            ))}
            {onRowAction && <th style={{ width: 40 }} />}
          </tr>
        </thead>
        <tbody>
          {sorted.map(row => (
            <tr key={row.id} className={selected.has(row.id) ? 'selected' : ''}>
              {selectable && <td><Checkbox id={`r-${row.id}`} checked={selected.has(row.id)} onChange={() => toggleRow(row.id)} /></td>}
              {columns.map(c => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
              {onRowAction && <td>
                <Popover trigger={<IconButton icon="more" label="Row actions" />}>
                  <button className="sidebar-item" onClick={() => onRowAction('view', row)}>View</button>
                  <button className="sidebar-item" onClick={() => onRowAction('assign', row)}>Assign</button>
                  <button className="sidebar-item" style={{ color: 'var(--danger)' }} onClick={() => onRowAction('dismiss', row)}>Dismiss</button>
                </Popover>
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ============================================================
   SIDEBAR
   ============================================================ */
const Sidebar = ({ active, onNavigate, collapsed }) => {
  const groups = [
    { label: 'Monitor', items: [
      { id: 'overview', label: 'Overview', icon: 'activity' },
      { id: 'alerts', label: 'Alerts', icon: 'bell', count: 47 },
      { id: 'incidents', label: 'Incidents', icon: 'alert', count: 12 },
    ]},
    { label: 'Defend', items: [
      { id: 'vulns', label: 'Vulnerabilities', icon: 'scan' },
      { id: 'assets', label: 'Assets', icon: 'layers' },
      { id: 'policies', label: 'Policies', icon: 'lock' },
    ]},
    { label: 'Govern', items: [
      { id: 'compliance', label: 'Compliance', icon: 'clipboard' },
      { id: 'reports', label: 'Reports', icon: 'folder' },
      { id: 'settings', label: 'Settings', icon: 'settings' },
    ]},
  ];
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-logo"><Icon name="shield" size={16} /></div>
        {!collapsed && <span className="sidebar-brand-name">Sentinel</span>}
      </div>
      <nav className="sidebar-nav">
        {groups.map(g => (
          <div key={g.label}>
            {!collapsed && <div className="sidebar-group-label">{g.label}</div>}
            {g.items.map(it => (
              <div key={it.id}
                   className={`sidebar-item ${active === it.id ? 'active' : ''}`}
                   onClick={() => onNavigate?.(it.id)}
                   role="button" tabIndex={0}>
                <Icon name={it.icon} size={16} />
                {!collapsed && <>
                  <span>{it.label}</span>
                  {it.count != null && <span className="sidebar-item-count">{it.count}</span>}
                </>}
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
};

/* ============================================================
   REFERENCE SECTIONS
   ============================================================ */
const TokensSection = () => {
  const colorGroups = [
    { title: 'Surface', tokens: ['--bg', '--surface', '--surface-raised', '--surface-hover', '--surface-sunken'] },
    { title: 'Text', tokens: ['--text', '--text-muted', '--text-subtle'] },
    { title: 'Brand', tokens: ['--primary', '--primary-hover', '--secondary'] },
    { title: 'Semantic', tokens: ['--success', '--warning', '--danger', '--info'] },
    { title: 'Severity', tokens: ['--sev-critical', '--sev-high', '--sev-medium', '--sev-low', '--sev-info'] },
  ];
  const typeScale = [
    { name: 'xs', token: '--text-xs', sample: 'Data cell label' },
    { name: 'sm', token: '--text-sm', sample: 'Secondary text, table cells' },
    { name: 'base', token: '--text-base', sample: 'Body copy, form fields' },
    { name: 'md', token: '--text-md', sample: 'Emphasized body' },
    { name: 'lg', token: '--text-lg', sample: 'Section subtitle' },
    { name: 'xl', token: '--text-xl', sample: 'Card title' },
    { name: '2xl', token: '--text-2xl', sample: 'Page heading' },
    { name: '3xl', token: '--text-3xl', sample: 'Hero metric' },
  ];
  const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];

  return (
    <div className="col gap-6">
      <div>
        <h2 style={{ margin: '0 0 var(--sp-4)' }}>Color</h2>
        <div className="col gap-5">
          {colorGroups.map(g => (
            <div key={g.title}>
              <h4 className="muted" style={{ margin: '0 0 var(--sp-2)', fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{g.title}</h4>
              <div className="swatch-grid">
                {g.tokens.map(t => (
                  <div key={t} className="swatch">
                    <div className="swatch-color" style={{ background: `var(${t})` }} />
                    <div className="swatch-meta">
                      <div className="swatch-name">{t.replace('--', '')}</div>
                      <div className="swatch-value mono">{t}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ margin: '0 0 var(--sp-4)' }}>Typography</h2>
        <div className="card"><div style={{ padding: 'var(--sp-2) 0' }}>
          {typeScale.map(s => (
            <div key={s.name} className="row items-center" style={{ padding: 'var(--sp-3) var(--sp-5)', borderBottom: '1px solid var(--border)', gap: 'var(--sp-6)' }}>
              <div style={{ width: 60 }} className="mono subtle">{s.name}</div>
              <div style={{ width: 100 }} className="mono subtle">{s.token}</div>
              <div style={{ fontSize: `var(${s.token})` }}>{s.sample}</div>
            </div>
          ))}
        </div></div>
      </div>

      <div>
        <h2 style={{ margin: '0 0 var(--sp-4)' }}>Spacing (4px base)</h2>
        <div className="card"><div className="card-body col gap-3">
          {spacing.map(s => (
            <div key={s} className="row items-center gap-4">
              <div style={{ width: 50 }} className="mono subtle">sp-{s}</div>
              <div style={{ width: 70 }} className="mono subtle">{s * 4}px</div>
              <div style={{ height: 16, width: `${s * 4}px`, background: 'var(--primary)', borderRadius: 2 }} />
            </div>
          ))}
        </div></div>
      </div>

      <div>
        <h2 style={{ margin: '0 0 var(--sp-4)' }}>Elevation & Radius</h2>
        <div className="row gap-4 flex-wrap">
          {['sm', 'md', 'lg'].map(e => (
            <div key={e} style={{ width: 160, height: 100, background: 'var(--surface)', borderRadius: 'var(--r-lg)', boxShadow: `var(--shadow-${e})`, display: 'grid', placeItems: 'center', border: '1px solid var(--border)' }} className="mono subtle">shadow-{e}</div>
          ))}
          {['sm', 'md', 'lg', 'xl'].map(r => (
            <div key={r} style={{ width: 100, height: 100, background: 'var(--surface)', borderRadius: `var(--r-${r})`, display: 'grid', placeItems: 'center', border: '1px solid var(--border-strong)' }} className="mono subtle">r-{r}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GallerySection = () => {
  const [checked, setChecked] = useState(true);
  const [toggled, setToggled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [slideOpen, setSlideOpen] = useState(false);
  const [tab, setTab] = useState('all');
  const [chips, setChips] = useState(['severity:critical', 'source:edr', 'last_24h']);
  const [loading, setLoading] = useState(false);

  return (
    <div className="col gap-6">
      {/* Buttons */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Buttons</h3></div>
        <div className="card-body col gap-4">
          <div className="row gap-3 flex-wrap items-center">
            <Button variant="primary" iconLeft="plus">Create rule</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">View details</Button>
            <Button variant="danger" iconLeft="alert">Quarantine</Button>
            <Button variant="primary" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }}>
              {loading ? 'Scanning...' : 'Run scan'}
            </Button>
            <IconButton icon="settings" label="Settings" />
          </div>
          <div className="row gap-3 items-center">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary">Default</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </div>
      </section>

      {/* Form inputs */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Form inputs</h3></div>
        <div className="card-body grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--sp-5)' }}>
          <div>
            <label className="label" htmlFor="q">Search query</label>
            <Input id="q" icon="search" placeholder="Search alerts, IOCs, assets..." />
          </div>
          <div>
            <label className="label" htmlFor="sev">Minimum severity</label>
            <Select id="sev" defaultValue="high">
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
          <div>
            <label className="label">Controls</label>
            <div className="row gap-6 items-center" style={{ height: 34 }}>
              <Checkbox id="cb1" label="Auto-escalate" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
              <Toggle id="tg1" label="Live feed" checked={toggled} onChange={setToggled} />
            </div>
          </div>
          <div>
            <label className="label">Active filters</label>
            <div className="row gap-2 flex-wrap">
              {chips.map(c => <FilterChip key={c} label={c} onRemove={() => setChips(cs => cs.filter(x => x !== c))} />)}
              {chips.length === 0 && <span className="subtle" style={{ fontSize: 'var(--text-sm)' }}>No filters applied</span>}
            </div>
          </div>
        </div>
      </section>

      {/* Alerts */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Alert banners</h3></div>
        <div className="card-body col gap-3">
          <Alert severity="critical" title="Critical: Ransomware indicators on 3 hosts">
            EDR detected AES encryption patterns on win-srv-04, win-srv-07, win-srv-12. Immediate isolation recommended.
          </Alert>
          <Alert severity="high" title="Suspicious outbound traffic">Egress to known C2 infrastructure detected on port 443.</Alert>
          <Alert severity="medium" title="Failed login threshold exceeded">12 failed logins for svc-backup within 5 minutes.</Alert>
          <Alert severity="low" title="New CVE published">CVE-2026-1847 affects 4 assets in your inventory.</Alert>
          <Alert severity="info" title="Scheduled maintenance">Vulnerability scanner will update signatures at 02:00 UTC.</Alert>
        </div>
      </section>

      {/* Badges */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Severity pills & badges</h3></div>
        <div className="card-body col gap-3">
          <div className="row gap-2 flex-wrap">
            <SeverityPill level="critical" /><SeverityPill level="high" /><SeverityPill level="medium" /><SeverityPill level="low" /><SeverityPill level="info" />
          </div>
          <div className="row gap-2 flex-wrap">
            <Badge variant="success" dot>Resolved</Badge>
            <Badge variant="warning" dot>Investigating</Badge>
            <Badge variant="danger" dot>Active</Badge>
            <Badge variant="neutral">Triaged</Badge>
          </div>
        </div>
      </section>

      {/* Tabs + Progress + Spinner */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Tabs, progress, loading</h3></div>
        <div className="card-body col gap-4">
          <Tabs value={tab} onChange={setTab} tabs={[
            { label: 'All', value: 'all' }, { label: 'Open', value: 'open' },
            { label: 'Investigating', value: 'investigating' }, { label: 'Resolved', value: 'resolved' },
          ]} />
          <div className="subtle" style={{ fontSize: 'var(--text-sm)' }}>Active tab: <span className="mono">{tab}</span></div>
          <Progress value={34} label="Compliance coverage" />
          <Progress value={78} label="Patch rollout" />
          <div className="row gap-3 items-center">
            <div className="spinner" /><span className="muted">Correlating events...</span>
          </div>
        </div>
      </section>

      {/* Tooltip + Popover + Modal + SlideOver */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Overlays</h3></div>
        <div className="card-body row gap-3 flex-wrap">
          <Tooltip content="SHA-256 of observed binary"><Button variant="secondary" iconLeft="info">Tooltip</Button></Tooltip>
          <Popover trigger={<Button variant="secondary" iconRight="chevron-down">Menu</Button>}>
            <button className="sidebar-item">Export CSV</button>
            <button className="sidebar-item">Export PDF</button>
            <button className="sidebar-item">Share link</button>
          </Popover>
          <Button variant="secondary" onClick={() => setModalOpen(true)}>Open modal</Button>
          <Button variant="secondary" onClick={() => setSlideOpen(true)}>Open slide-over</Button>
        </div>
      </section>

      {/* Empty state */}
      <section className="card">
        <div className="card-header"><h3 className="card-title">Empty state</h3></div>
        <EmptyState icon="shield" title="No critical alerts" message="Your environment is quiet. Incidents that breach your severity threshold will appear here."
                    action={<Button variant="secondary" iconLeft="settings">Configure thresholds</Button>} />
      </section>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Quarantine host"
             footer={<>
               <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
               <Button variant="danger" onClick={() => setModalOpen(false)}>Quarantine</Button>
             </>}>
        <p className="muted" style={{ margin: 0 }}>
          This will isolate <span className="mono">win-srv-07</span> from the network. Existing sessions will be terminated.
          An incident will be opened automatically.
        </p>
      </Modal>

      <SlideOver open={slideOpen} onClose={() => setSlideOpen(false)} title="Alert details">
        <div className="col gap-4">
          <div>
            <div className="muted" style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Detection</div>
            <div style={{ fontWeight: 600 }}>Credential dumping (LSASS access)</div>
          </div>
          <SeverityPill level="critical" />
          <div className="mono" style={{ fontSize: 'var(--text-sm)', background: 'var(--surface-sunken)', padding: 'var(--sp-3)', borderRadius: 'var(--r-md)', border: '1px solid var(--border)' }}>
            procmon.exe → lsass.exe<br/>
            access_rights: 0x1010<br/>
            mitre: T1003.001
          </div>
          <Progress value={62} label="Investigation confidence" />
        </div>
      </SlideOver>
    </div>
  );
};

/* ============================================================
   SAMPLE DASHBOARD
   ============================================================ */
const SampleDashboard = () => {
  const alerts = [
    { id: 'a1', severity: 'critical', title: 'LSASS credential access', asset: 'win-srv-07', source: 'EDR', time: '2m ago', status: 'active' },
    { id: 'a2', severity: 'critical', title: 'Ransomware file patterns', asset: 'win-srv-04', source: 'EDR', time: '8m ago', status: 'investigating' },
    { id: 'a3', severity: 'high',     title: 'Outbound traffic to known C2', asset: 'prod-db-02', source: 'NDR', time: '21m ago', status: 'active' },
    { id: 'a4', severity: 'high',     title: 'Privilege escalation attempt', asset: 'k8s-api-01', source: 'CWP', time: '34m ago', status: 'investigating' },
    { id: 'a5', severity: 'medium',   title: 'Failed login threshold', asset: 'svc-backup', source: 'IAM', time: '1h ago', status: 'triaged' },
    { id: 'a6', severity: 'low',      title: 'New CVE matches inventory', asset: 'nginx-fleet', source: 'Vuln', time: '2h ago', status: 'open' },
  ];
  const columns = [
    { key: 'severity', label: 'Sev', width: 100, sortable: true, sortValue: r => ({ critical: 0, high: 1, medium: 2, low: 3, info: 4 })[r.severity],
      render: r => <SeverityPill level={r.severity} /> },
    { key: 'title', label: 'Detection', sortable: true,
      render: r => <div><div style={{ fontWeight: 500 }}>{r.title}</div><div className="subtle mono" style={{ fontSize: 'var(--text-xs)' }}>ALT-{r.id.toUpperCase()}</div></div> },
    { key: 'asset', label: 'Asset', sortable: true, render: r => <span className="mono">{r.asset}</span> },
    { key: 'source', label: 'Source', sortable: true },
    { key: 'status', label: 'Status', sortable: true,
      render: r => <Badge variant={{ active: 'danger', investigating: 'warning', triaged: 'neutral', open: 'neutral' }[r.status]} dot>{r.status}</Badge> },
    { key: 'time', label: 'Seen' },
  ];
  const sevCounts = { critical: 2, high: 4, medium: 8, low: 17, info: 32 };
  const total = Object.values(sevCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="col gap-5">
      <div className="row items-center justify-between">
        <div className="col gap-2">
          <Breadcrumbs items={['Monitor', 'Overview']} />
          <h1 style={{ margin: 0, fontSize: 'var(--text-2xl)', fontWeight: 600, letterSpacing: '-0.01em' }}>SOC Overview</h1>
        </div>
        <div className="row gap-2">
          <Button variant="secondary" iconLeft="download">Export</Button>
          <Button variant="primary" iconLeft="plus">Create rule</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--sp-4)' }}>
        <StatCard label="Active incidents" value="12" delta="+3" deltaDir="up" sublabel="vs. yesterday" />
        <StatCard label="Critical alerts (24h)" value="2" delta="-40%" deltaDir="down" sublabel="trend improving" />
        <StatCard label="MTTR" value="27m" delta="-5m" deltaDir="down" sublabel="last 7 days" />
        <StatCard label="Assets covered" value="2,418" sublabel="98.3% coverage" />
      </div>

      {/* Severity distribution + compliance */}
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--sp-4)' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Alert severity (last 24h)</h3>
            <Badge variant="neutral">{total} total</Badge>
          </div>
          <div className="card-body col gap-4">
            <div className="sev-bar">
              {Object.entries(sevCounts).map(([k, v]) => (
                <span key={k} style={{ width: `${(v/total)*100}%`, background: `var(--sev-${k})` }} title={`${k}: ${v}`} />
              ))}
            </div>
            <div className="row gap-5 flex-wrap">
              {Object.entries(sevCounts).map(([k, v]) => (
                <div key={k} className="row items-center gap-2">
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: `var(--sev-${k})` }} />
                  <span style={{ textTransform: 'capitalize' }}>{k}</span>
                  <span className="mono subtle">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><h3 className="card-title">Compliance</h3></div>
          <div className="card-body col gap-4">
            <Progress value={94} label="SOC 2" />
            <Progress value={81} label="ISO 27001" />
            <Progress value={67} label="PCI DSS" />
            <Progress value={48} label="HIPAA" />
          </div>
        </div>
      </div>

      {/* Priority alert banner */}
      <Alert severity="critical" title="Active ransomware campaign detected">
        Correlated behaviors across 3 hosts match Akira TTPs. <a href="#" style={{ color: 'inherit', textDecoration: 'underline' }}>Open incident →</a>
      </Alert>

      {/* Alert queue table */}
      <div className="card" style={{ padding: 0 }}>
        <div className="card-header">
          <div className="row items-center gap-3">
            <h3 className="card-title">Alert queue</h3>
            <Badge variant="danger" dot>Live</Badge>
          </div>
          <div className="row gap-2 items-center">
            <Input icon="search" placeholder="Filter alerts..." style={{ width: 240 }} />
            <IconButton icon="filter" label="Filters" />
            <IconButton icon="download" label="Export" />
          </div>
        </div>
        <DataTable columns={columns} rows={alerts} selectable onRowAction={() => {}} />
      </div>
    </div>
  );
};

/* ============================================================
   APP SHELL
   ============================================================ */
export default function DesignSystem() {
  const [theme, setTheme] = useState('dark');
  const [view, setView] = useState('dashboard'); // tokens | gallery | dashboard
  const [nav, setNav] = useState('overview');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    return () => document.documentElement.removeAttribute('data-theme');
  }, [theme]);

  return (
    <>
      <style>{styles}</style>
      <div className="row" style={{ minHeight: '100vh' }}>
        <Sidebar active={nav} onNavigate={setNav} />
        <main className="col flex-1" style={{ minWidth: 0 }}>
          {/* Top bar */}
          <header style={{
            padding: 'var(--sp-3) var(--sp-6)',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--sp-4)'
          }}>
            <Tabs value={view} onChange={setView} tabs={[
              { label: 'Sample Dashboard', value: 'dashboard' },
              { label: 'Component Gallery', value: 'gallery' },
              { label: 'Tokens', value: 'tokens' },
            ]} />
            <div className="row items-center gap-2">
              <Tooltip content="47 unread alerts"><IconButton icon="bell" label="Notifications" /></Tooltip>
              <IconButton icon={theme === 'dark' ? 'sun' : 'moon'} label="Toggle theme" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 600 }}>MF</div>
            </div>
          </header>

          <div style={{ padding: 'var(--sp-6)', overflowY: 'auto' }}>
            {view === 'tokens' && <TokensSection />}
            {view === 'gallery' && <GallerySection />}
            {view === 'dashboard' && <SampleDashboard />}
          </div>
        </main>
      </div>
    </>
  );
}
