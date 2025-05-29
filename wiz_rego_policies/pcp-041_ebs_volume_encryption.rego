# Wiz Policy: EBS Volume Encryption
# Migrated from Prisma Cloud Policy ID: pcp-041
# Severity: Critical
# Category: Identity & Access

package wiz.policies.identity & access.ebs_volume_encryption

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-041",
    "name": "EBS Volume Encryption",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "critical",
    "category": "identity & access",
    "compliance_frameworks": ["SOX", "NIST", "PCI-DSS", "GDPR"],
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
