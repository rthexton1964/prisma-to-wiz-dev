# Wiz Policy: RDS Encryption Required
# Migrated from Prisma Cloud Policy ID: pcp-075
# Severity: Critical
# Category: Compute

package wiz.policies.compute.rds_encryption_required

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-075",
    "name": "RDS Encryption Required",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "critical",
    "category": "compute",
    "compliance_frameworks": ["CIS", "NIST", "SOX", "HIPAA"],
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
