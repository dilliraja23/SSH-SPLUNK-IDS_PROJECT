# SSH Splunk Adaptive IDS — Deployment Guide

## Architecture

```
SSH Servers (Linux auth.log / Windows OpenSSH Event Log)
        │
        ▼
Splunk Universal Forwarder  ──►  Index: ssh_security
        │
        ▼
Saved Searches (scheduled)
  ├── Static brute-force threshold
  ├── Adaptive baseline (15m rolling vs 14-day mean + 3σ)
  ├── Per-source IP baseline
  ├── Deception credential probes (P1, no suppression)
  └── Compromise-after-bruteforce
        │
        ▼
Alerts → Email / Webhook / SOAR (PagerDuty, Slack, etc.)
```

## Quick Start

### 1. Create Splunk index

```bash
splunk add index ssh_security -datatype event -maxGlobalDataSizeMB 5120
```

### 2. Deploy the app

Copy `splunk/` to `$SPLUNK_HOME/etc/apps/ssh_adaptive_ids/` on forwarders and search head.

```bash
cp -r ssh-splunk-ids/splunk/default $SPLUNK_HOME/etc/apps/ssh_adaptive_ids/
cp ssh-splunk-ids/splunk/local/indexes.conf $SPLUNK_HOME/etc/system/local/
```

### 3. Deploy deception accounts

**Linux:**
```bash
sudo bash deception/setup-deception-users.sh
```

**Windows (Admin PowerShell):**
```powershell
.\scripts\windows\Setup-DeceptionUsers.ps1
```

### 4. Customize deception list

Edit `splunk/default/deception_users.csv` — usernames must match deployed decoys.

### 5. Configure alerts

Edit `savedsearches.conf`:
- Replace `soc@example.com` with your SOC mailbox
- Set `action.webhook.param.url` to Slack/PagerDuty/Teams webhook
- Tune thresholds in SPL files if needed

### 6. Validate ingestion

```spl
index=ssh_security | stats count by sourcetype host
```

Simulate a decoy probe:
```bash
ssh decoy_user@target-host   # expect Splunk alert within 1 minute
```

## Detection Logic

| Search | Trigger | Severity |
|--------|---------|----------|
| Brute Force Threshold | ≥10 failures / 5 min / IP | High |
| Distributed Brute Force | ≥5 failures, ≥3 users / 1 hr | Medium |
| Adaptive Baseline | Current 15m failures > μ + 3σ (14-day) | High–Critical |
| Source IP Baseline | IP exceeds own 24h pattern | High |
| Deception Credentials | Any attempt on honey account | Critical (P1) |
| Compromise After BF | ≥5 failures then success | Critical |

## Adaptive Baseline Notes

- Requires ~14 days of SSH failure data for stable baselines
- Before 96 samples (15m buckets), falls back to static threshold of 15
- Adjust `sigma_multiplier` in `03_adaptive_baseline.spl` (default: 3)
- Seasonal hosts (batch jobs) may need per-host overrides or exclusion windows

## Operational Response

**Deception alert (P1):**
1. Block `src_ip` at firewall immediately
2. Run enrichment search `06_deception_enrichment.spl` with `$src_ip$`
3. Check for lateral movement from same IP across all indexes
4. Preserve auth logs; do not delete decoy accounts

**Adaptive baseline alert:**
1. Correlate with threshold and distributed searches
2. If single IP → likely brute force
3. If many IPs → possible credential stuffing or scan

## Files

```
ssh-splunk-ids/
├── splunk/default/          # App configs, lookups, saved searches
├── splunk/searches/         # SPL reference (human-readable)
├── deception/               # Honey account deployment
└── scripts/                 # Forwarder install helpers
```
