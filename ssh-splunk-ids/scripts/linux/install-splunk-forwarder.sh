#!/bin/bash
# Install Splunk Universal Forwarder inputs for SSH log collection (Linux)
# Usage: sudo ./install-splunk-forwarder.sh /opt/splunkforwarder

set -euo pipefail

SPLUNK_HOME="${1:-/opt/splunkforwarder}"
APP_NAME="ssh_adaptive_ids"
APP_DIR="${SPLUNK_HOME}/etc/apps/${APP_NAME}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

if [[ ! -d "$SPLUNK_HOME" ]]; then
  echo "Splunk forwarder not found at $SPLUNK_HOME"
  exit 1
fi

echo "Installing SSH Adaptive IDS app to ${APP_DIR}"
mkdir -p "${APP_DIR}/local" "${APP_DIR}/lookups"

# Copy app bundle
cp -r "${SCRIPT_DIR}/splunk/default/"* "${APP_DIR}/default/" 2>/dev/null || \
  cp -r "${SCRIPT_DIR}/splunk/default" "${APP_DIR}/"

# Enable auth log monitoring
cat > "${APP_DIR}/local/inputs.conf" <<EOF
[monitor:///var/log/auth.log]
disabled = 0
index = ssh_security
sourcetype = linux:secure

[monitor:///var/log/secure]
disabled = 0
index = ssh_security
sourcetype = linux:secure
EOF

# Create index on indexer (run on search head / indexer):
# splunk add index ssh_security -datatype event -maxGlobalDataSizeMB 5120

"${SPLUNK_HOME}/bin/splunk" restart
echo "Forwarder configured. Verify with: ${SPLUNK_HOME}/bin/splunk list monitor"
