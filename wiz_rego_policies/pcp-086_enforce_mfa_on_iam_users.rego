# Wiz Policy: Enforce MFA on IAM Users
# Migrated from Prisma Cloud Policy ID: pcp-086
# Severity: Medium
# Category: Identity & Access

package wiz.policies.identity & access.enforce_mfa_on_iam_users

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-086",
    "name": "Enforce MFA on IAM Users",
    "description": "Checks for proper logging and monitoring setup across resources",
    "severity": "medium",
    "category": "identity & access",
    "compliance_frameworks": ["ISO27001", "SOX", "NIST"],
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
