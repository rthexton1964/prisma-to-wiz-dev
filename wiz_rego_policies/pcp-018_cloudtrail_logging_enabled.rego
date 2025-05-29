# Wiz Policy: CloudTrail Logging Enabled
# Migrated from Prisma Cloud Policy ID: pcp-018
# Severity: High
# Category: Storage

package wiz.policies.storage.cloudtrail_logging_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-018",
    "name": "CloudTrail Logging Enabled",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "high",
    "category": "storage",
    "compliance_frameworks": ["GDPR", "PCI-DSS", "SOX"],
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
