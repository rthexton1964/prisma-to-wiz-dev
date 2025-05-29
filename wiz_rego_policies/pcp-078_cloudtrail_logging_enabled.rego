# Wiz Policy: CloudTrail Logging Enabled
# Migrated from Prisma Cloud Policy ID: pcp-078
# Severity: High
# Category: Compute

package wiz.policies.compute.cloudtrail_logging_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-078",
    "name": "CloudTrail Logging Enabled",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "high",
    "category": "compute",
    "compliance_frameworks": ["SOC2", "ISO27001", "SOX", "HIPAA"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    resource.type == "aws_cloudtrail"
    not resource.configuration.is_logging
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
