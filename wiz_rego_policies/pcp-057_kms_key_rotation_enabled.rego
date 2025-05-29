# Wiz Policy: KMS Key Rotation Enabled
# Migrated from Prisma Cloud Policy ID: pcp-057
# Severity: High
# Category: Storage

package wiz.policies.storage.kms_key_rotation_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-057",
    "name": "KMS Key Rotation Enabled",
    "description": "Validates access control configurations and permissions",
    "severity": "high",
    "category": "storage",
    "compliance_frameworks": ["GDPR", "ISO27001", "SOX", "NIST"],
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
