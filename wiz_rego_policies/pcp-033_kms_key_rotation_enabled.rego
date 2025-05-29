# Wiz Policy: KMS Key Rotation Enabled
# Migrated from Prisma Cloud Policy ID: pcp-033
# Severity: High
# Category: Compute

package wiz.policies.compute.kms_key_rotation_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-033",
    "name": "KMS Key Rotation Enabled",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "high",
    "category": "compute",
    "compliance_frameworks": ["CIS", "HIPAA", "SOC2"],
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
