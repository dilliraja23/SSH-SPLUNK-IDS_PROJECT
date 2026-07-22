#!/bin/bash
# Deploy deception (honey) SSH accounts on Linux
# These accounts MUST never be used legitimately — any auth attempt = intrusion signal
# Run as root on target SSH servers

set -euo pipefail

DECOY_USERS=(
  "svc_backup_restore"
  "administrator_legacy"
  "deploy_ci_readonly"
  "db_replica_sync"
  "monitoring_agent_x"
)

# Locked shell — no interactive access even if password somehow matches
NOLOGIN_SHELL="/usr/sbin/nologin"
if [[ ! -x "$NOLOGIN_SHELL" ]]; then
  NOLOGIN_SHELL="/sbin/nologin"
fi

# Random high-entropy passwords (stored only for audit; never share or use)
generate_password() {
  openssl rand -base64 32 | tr -d '/+=' | head -c 32
}

AUDIT_LOG="/var/log/deception_accounts_deploy.log"
echo "$(date -Iseconds) Starting deception account deployment" >> "$AUDIT_LOG"

for user in "${DECOY_USERS[@]}"; do
  if id "$user" &>/dev/null; then
    echo "  [exists] $user"
  else
    useradd -r -s "$NOLOGIN_SHELL" -c "DECOY - DO NOT USE" -M "$user"
    passwd=$(generate_password)
    echo "${user}:${passwd}" | chpasswd
    echo "  [created] $user (password logged to audit file only)"
    echo "$(date -Iseconds) Created decoy user: $user" >> "$AUDIT_LOG"
  fi

  # Ensure account stays locked from interactive use
  usermod -s "$NOLOGIN_SHELL" "$user" 2>/dev/null || true
  passwd -l "$user" 2>/dev/null || true
done

# Optional: add to AllowUsers in sshd_config comment block for visibility
# Do NOT add to AllowUsers unless you want to restrict all SSH to listed users only

cat <<'SSHD_NOTE'

=== SSHD HARDENING (manual steps) ===
1. Ensure PasswordAuthentication no (prefer keys only for real users)
2. Decoy accounts still appear in auth.log on failed attempts
3. To log invalid-user probes for decoys not yet created, rely on Splunk
   deception_users lookup matching "Invalid user" lines

4. Optional fail2ban integration — EXCLUDE decoy alerts from auto-ban
   if you want to observe attacker behavior longer:

   [DEFAULT]
   ignoreip = 127.0.0.1/8

SSHD_NOTE

echo "$(date -Iseconds) Deployment complete" >> "$AUDIT_LOG"
echo "Done. Decoy users deployed. Update Splunk deception_users.csv if you add custom names."
