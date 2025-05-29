# Wiz Policy: CloudTrail Logging Enabled
# Migrated from Prisma Cloud Policy ID: pcp-042
# Severity: Critical
# Category: Compute

package wiz.policies.compute.cloudtrail_logging_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-042",
    "name": "CloudTrail Logging Enabled",
    "description": "Enforces encryption requirements for data protection and privacy",
    "severity": "critical",
    "category": "compute",
    "compliance_frameworks": ["CIS", "SOC2", "ISO27001", "GDPR"],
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
