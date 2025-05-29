# Wiz Policy: EBS Volume Encryption
# Migrated from Prisma Cloud Policy ID: pcp-077
# Severity: Low
# Category: Identity & Access

package wiz.policies.identity & access.ebs_volume_encryption

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-077",
    "name": "EBS Volume Encryption",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "low",
    "category": "identity & access",
    "compliance_frameworks": ["GDPR", "PCI-DSS"],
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
