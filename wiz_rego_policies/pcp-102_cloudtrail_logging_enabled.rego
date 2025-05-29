# Wiz Policy: CloudTrail Logging Enabled
# Migrated from Prisma Cloud Policy ID: pcp-102
# Severity: Critical
# Category: Network

package wiz.policies.network.cloudtrail_logging_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-102",
    "name": "CloudTrail Logging Enabled",
    "description": "Checks for proper logging and monitoring setup across resources",
    "severity": "critical",
    "category": "network",
    "compliance_frameworks": ["CIS"],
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
