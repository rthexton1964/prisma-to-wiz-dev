# Wiz Policy: RDS Encryption Required
# Migrated from Prisma Cloud Policy ID: pcp-063
# Severity: Medium
# Category: Identity & Access

package wiz.policies.identity & access.rds_encryption_required

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-063",
    "name": "RDS Encryption Required",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "medium",
    "category": "identity & access",
    "compliance_frameworks": ["PCI-DSS", "NIST", "SOX", "GDPR"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    resource.type == "aws_rds_instance"
    not resource.configuration.storage_encrypted
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
