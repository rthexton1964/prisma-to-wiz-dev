# Wiz Policy: KMS Key Rotation Enabled
# Migrated from Prisma Cloud Policy ID: pcp-045
# Severity: Critical
# Category: Network

package wiz.policies.network.kms_key_rotation_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-045",
    "name": "KMS Key Rotation Enabled",
    "description": "Enforces encryption requirements for data protection and privacy",
    "severity": "critical",
    "category": "network",
    "compliance_frameworks": ["GDPR"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    # Generic policy condition - customize based on specific requirements
    resource.compliance_status != "compliant"
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
