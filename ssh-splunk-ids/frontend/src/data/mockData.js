export const dashboardStats = [
  { label: 'SSH Events (24h)', value: '48,291', change: '+12%', trend: 'up', color: 'cyan' },
  { label: 'Active Alerts', value: '7', change: '+3', trend: 'up', color: 'red' },
  { label: 'Blocked IPs', value: '142', change: '+18', trend: 'up', color: 'amber' },
  { label: 'Deception Triggers', value: '2', change: 'P1', trend: 'critical', color: 'red' },
  { label: 'Protected Hosts', value: '24', change: '100%', trend: 'neutral', color: 'green' },
  { label: 'Baseline Health', value: '94%', change: 'Stable', trend: 'neutral', color: 'green' },
]

export const attackTimeline = [
  { time: '00:00', failures: 12, baseline: 15 },
  { time: '04:00', failures: 8, baseline: 14 },
  { time: '08:00', failures: 45, baseline: 18 },
  { time: '12:00', failures: 120, baseline: 22 },
  { time: '16:00', failures: 89, baseline: 20 },
  { time: '20:00', failures: 34, baseline: 16 },
  { time: 'Now', failures: 67, baseline: 19 },
]

export const sshLogs = [
  { id: 1, time: '2026-07-21 10:04:12', host: 'WIN-SRV-01', user: 'svc_backup_restore', srcIp: '203.0.113.44', event: 'Failed password', severity: 'critical' },
  { id: 2, time: '2026-07-21 10:03:58', host: 'WIN-SRV-01', user: 'admin', srcIp: '198.51.100.22', event: 'Accepted publickey', severity: 'info' },
  { id: 3, time: '2026-07-21 10:03:41', host: 'WIN-SRV-02', user: 'deploy_ci_readonly', srcIp: '192.0.2.17', event: 'Invalid user', severity: 'critical' },
  { id: 4, time: '2026-07-21 10:02:15', host: 'WIN-SRV-01', user: 'root', srcIp: '203.0.113.44', event: 'Failed password', severity: 'high' },
  { id: 5, time: '2026-07-21 10:01:02', host: 'WIN-SRV-03', user: 'administrator_legacy', srcIp: '198.51.100.88', event: 'Failed password', severity: 'critical' },
  { id: 6, time: '2026-07-21 10:00:33', host: 'WIN-SRV-02', user: 'jsmith', srcIp: '10.0.0.45', event: 'Accepted publickey', severity: 'info' },
]

export const bruteForceAlerts = [
  { id: 'BF-1042', srcIp: '203.0.113.44', host: 'WIN-SRV-01', attempts: 47, users: 8, window: '5 min', status: 'active', severity: 'high' },
  { id: 'BF-1041', srcIp: '192.0.2.91', host: 'WIN-SRV-03', attempts: 23, users: 5, window: '5 min', status: 'mitigated', severity: 'medium' },
  { id: 'BF-1040', srcIp: '198.51.100.17', host: 'WIN-SRV-02', attempts: 15, users: 12, window: '1 hr', status: 'active', severity: 'medium' },
]

export const baselineAnomalies = [
  { host: 'WIN-SRV-01', current: 67, baseline: 19, threshold: 28, deviation: '3.8σ', severity: 'critical' },
  { host: 'WIN-SRV-02', current: 31, baseline: 22, threshold: 35, deviation: '1.2σ', severity: 'low' },
  { host: 'WIN-SRV-03', current: 45, baseline: 18, threshold: 27, deviation: '2.9σ', severity: 'high' },
]

export const deceptionAccounts = [
  { username: 'svc_backup_restore', description: 'Honey service account', enabled: true, probes: 12, lastProbe: '2 min ago', severity: 'critical' },
  { username: 'administrator_legacy', description: 'Retired admin decoy', enabled: true, probes: 5, lastProbe: '18 min ago', severity: 'critical' },
  { username: 'deploy_ci_readonly', description: 'Fake CI deploy account', enabled: true, probes: 3, lastProbe: '1 hr ago', severity: 'critical' },
  { username: 'db_replica_sync', description: 'Fake DB replication', enabled: true, probes: 0, lastProbe: 'Never', severity: 'critical' },
  { username: 'monitoring_agent_x', description: 'Fake monitoring agent', enabled: false, probes: 0, lastProbe: 'Never', severity: 'critical' },
]

export const triggeredAlerts = [
  { id: 'ALT-9001', type: 'deception_credential_probe', severity: 'critical', title: 'Deception probe: svc_backup_restore', srcIp: '203.0.113.44', host: 'WIN-SRV-01', time: '2 min ago', status: 'open' },
  { id: 'ALT-9000', type: 'ssh_adaptive_baseline_anomaly', severity: 'critical', title: 'Baseline breach on WIN-SRV-01', srcIp: '—', host: 'WIN-SRV-01', time: '8 min ago', status: 'investigating' },
  { id: 'ALT-8999', type: 'ssh_bruteforce_threshold', severity: 'high', title: '47 failures from 203.0.113.44', srcIp: '203.0.113.44', host: 'WIN-SRV-01', time: '12 min ago', status: 'open' },
  { id: 'ALT-8998', type: 'ssh_distributed_bruteforce', severity: 'medium', title: 'Distributed attack from 198.51.100.17', srcIp: '198.51.100.17', host: 'WIN-SRV-02', time: '45 min ago', status: 'resolved' },
]

export const incidents = [
  { id: 'INC-201', title: 'Deception credential probe — svc_backup_restore', priority: 'P1', assignee: 'SOC Analyst', status: 'Open', created: '2026-07-21 10:04' },
  { id: 'INC-200', title: 'Adaptive baseline anomaly WIN-SRV-01', priority: 'P2', assignee: 'Tier 2', status: 'Investigating', created: '2026-07-21 09:56' },
]

export const sourceIPs = [
  { ip: '203.0.113.44', country: 'Unknown', attempts: 312, hosts: 3, firstSeen: '2026-07-18', lastSeen: '2 min ago', reputation: 'malicious', blocked: false },
  { ip: '198.51.100.17', country: 'RU', attempts: 89, hosts: 2, firstSeen: '2026-07-19', lastSeen: '45 min ago', reputation: 'suspicious', blocked: true },
  { ip: '192.0.2.91', country: 'CN', attempts: 156, hosts: 4, firstSeen: '2026-07-15', lastSeen: '3 hr ago', reputation: 'malicious', blocked: true },
]

export const dataSources = [
  { name: 'OpenSSH/Operational', type: 'WinEventLog', host: 'WIN-SRV-01', status: 'connected', eventsPerHour: 1240, index: 'ssh_security' },
  { name: 'OpenSSH/Operational', type: 'WinEventLog', host: 'WIN-SRV-02', status: 'connected', eventsPerHour: 890, index: 'ssh_security' },
  { name: 'OpenSSH/Operational', type: 'WinEventLog', host: 'WIN-SRV-03', status: 'lagging', eventsPerHour: 412, index: 'ssh_security' },
]

export const hosts = [
  { name: 'WIN-SRV-01', os: 'Windows Server 2022', ip: '10.0.1.10', forwarder: 'UF-01', sshStatus: 'online', failures24h: 234, decoys: 5 },
  { name: 'WIN-SRV-02', os: 'Windows Server 2019', ip: '10.0.1.11', forwarder: 'UF-02', sshStatus: 'online', failures24h: 89, decoys: 5 },
  { name: 'WIN-SRV-03', os: 'Windows 11 Pro', ip: '10.0.1.50', forwarder: 'UF-03', sshStatus: 'online', failures24h: 45, decoys: 5 },
]

export const detectionRules = [
  { name: 'SSH Brute Force Threshold', threshold: '≥10 failures / 5 min', schedule: '*/5 * * * *', enabled: true, fires24h: 8 },
  { name: 'Adaptive Baseline Anomaly', threshold: 'μ + 3σ (14-day)', schedule: '*/15 * * * *', enabled: true, fires24h: 2 },
  { name: 'Deception Credential Alert', threshold: 'Any probe', schedule: '*/1 * * * *', enabled: true, fires24h: 2 },
  { name: 'Distributed Brute Force', threshold: '≥5 fail, ≥3 users', schedule: '0 * * * *', enabled: true, fires24h: 1 },
  { name: 'Compromise After Brute Force', threshold: '≥5 fail + success', schedule: '*/10 * * * *', enabled: true, fires24h: 0 },
]

export const splQueries = [
  { name: 'Brute Force Threshold', file: '01_bruteforce_threshold.spl' },
  { name: 'Adaptive Baseline', file: '03_adaptive_baseline.spl' },
  { name: 'Deception Credentials', file: '05_deception_credentials.spl' },
  { name: 'Compromise After BF', file: '07_compromise_after_bruteforce.spl' },
]
