# Wiz Policy: EBS Volume Encryption
# Migrated from Prisma Cloud Policy ID: pcp-101
# Severity: High
# Category: Identity & Access

package wiz.policies.identity & access.ebs_volume_encryption

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-101",
    "name": "EBS Volume Encryption",
    "description": "Validates access control configurations and permissions",
    "severity": "high",
    "category": "identity & access",
    "compliance_frameworks": ["ISO27001", "GDPR", "SOC2", "SOX"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    resource.type == "aws_ebs_volume"
    not resource.configuration.encrypted
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
