# Wiz Policy: Enforce MFA on IAM Users
# Migrated from Prisma Cloud Policy ID: pcp-014
# Severity: Critical
# Category: Network

package wiz.policies.network.enforce_mfa_on_iam_users

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-014",
    "name": "Enforce MFA on IAM Users",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "critical",
    "category": "network",
    "compliance_frameworks": ["HIPAA", "NIST", "PCI-DSS", "ISO27001"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    resource.type == "aws_iam_user"
    not resource.configuration.mfa_devices
    count(resource.configuration.mfa_devices) == 0
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
