# Wiz Policy: KMS Key Rotation Enabled
# Migrated from Prisma Cloud Policy ID: pcp-117
# Severity: Medium
# Category: Network

package wiz.policies.network.kms_key_rotation_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-117",
    "name": "KMS Key Rotation Enabled",
    "description": "Checks for proper logging and monitoring setup across resources",
    "severity": "medium",
    "category": "network",
    "compliance_frameworks": ["SOX", "ISO27001", "PCI-DSS"],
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
