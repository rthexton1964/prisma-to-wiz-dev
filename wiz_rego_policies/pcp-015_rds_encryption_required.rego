# Wiz Policy: RDS Encryption Required
# Migrated from Prisma Cloud Policy ID: pcp-015
# Severity: Low
# Category: Network

package wiz.policies.network.rds_encryption_required

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-015",
    "name": "RDS Encryption Required",
    "description": "Validates access control configurations and permissions",
    "severity": "low",
    "category": "network",
    "compliance_frameworks": ["CIS", "SOX", "SOC2"],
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
