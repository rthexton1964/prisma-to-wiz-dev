# Wiz Policy: CloudTrail Logging Enabled
# Migrated from Prisma Cloud Policy ID: pcp-114
# Severity: High
# Category: Database

package wiz.policies.database.cloudtrail_logging_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-114",
    "name": "CloudTrail Logging Enabled",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "high",
    "category": "database",
    "compliance_frameworks": ["CIS", "SOX", "ISO27001"],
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
