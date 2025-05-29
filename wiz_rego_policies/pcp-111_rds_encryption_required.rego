# Wiz Policy: RDS Encryption Required
# Migrated from Prisma Cloud Policy ID: pcp-111
# Severity: Low
# Category: Identity & Access

package wiz.policies.identity & access.rds_encryption_required

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-111",
    "name": "RDS Encryption Required",
    "description": "Checks for proper logging and monitoring setup across resources",
    "severity": "low",
    "category": "identity & access",
    "compliance_frameworks": ["SOX", "CIS"],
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
