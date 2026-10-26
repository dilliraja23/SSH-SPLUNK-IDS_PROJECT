#Requires -RunAsAdministrator
<#
.SYNOPSIS
  Creates deception (honey) local accounts on Windows for SSH/OpenSSH monitoring.
  Any authentication attempt against these accounts should trigger Splunk P1 alerts.
#>

$ErrorActionPreference = "Stop"

$DecoyUsers = @(
    @{ Name = "svc_backup_restore";    Description = "DECOY - Honey service account" },
    @{ Name = "administrator_legacy";  Description = "DECOY - Retired admin" },
    @{ Name = "deploy_ci_readonly";    Description = "DECOY - Fake CI account" },
    @{ Name = "db_replica_sync";       Description = "DECOY - Fake DB replication" },
    @{ Name = "monitoring_agent_x";   Description = "DECOY - Fake monitoring agent" }
)

$AuditLog = "C:\ProgramData\ssh-splunk-ids\deception_deploy.log"
$LogDir = Split-Path $AuditLog -Parent
if (-not (Test-Path $LogDir)) { New-Item -ItemType Directory -Path $LogDir -Force | Out-Null }

function Write-Audit($Message) {
    "$(Get-Date -Format o) $Message" | Add-Content -Path $AuditLog
}

Write-Audit "Starting Windows deception account deployment"

foreach ($decoy in $DecoyUsers) {
    $name = $decoy.Name
    $existing = Get-LocalUser -Name $name -ErrorAction SilentlyContinue

    if ($existing) {
        Write-Host "[exists] $name"
        continue
    }

    $password = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | ForEach-Object { [char]$_ })
    $securePass = ConvertTo-SecureString $password -AsPlainText -Force

    New-LocalUser -Name $name `
        -Password $securePass `
        -Description $decoy.Description `
        -PasswordNeverExpires `
        -UserMayNotChangePassword `
        -AccountNeverExpires | Out-Null

    # Disable interactive logon; account exists only to generate auth events
    Disable-LocalUser -Name $name

    Write-Host "[created] $name (disabled, random password set)"
    Write-Audit "Created decoy user: $name"
}

Write-Audit "Deployment complete"
Write-Host @"

Next steps:
1. Ensure OpenSSH logs to Event Log (OpenSSH/Operational)
2. Forward events to Splunk (WinEventLog input in inputs.conf)
3. Verify deception_users.csv in Splunk matches account names above

"@
