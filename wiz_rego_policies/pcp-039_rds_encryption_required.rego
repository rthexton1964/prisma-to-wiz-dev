# Wiz Policy: RDS Encryption Required
# Migrated from Prisma Cloud Policy ID: pcp-039
# Severity: Critical
# Category: Storage

package wiz.policies.storage.rds_encryption_required

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-039",
    "name": "RDS Encryption Required",
    "description": "Validates access control configurations and permissions",
    "severity": "critical",
    "category": "storage",
    "compliance_frameworks": ["SOX"],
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
