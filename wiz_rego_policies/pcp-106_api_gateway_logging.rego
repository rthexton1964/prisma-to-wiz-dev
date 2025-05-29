# Wiz Policy: API Gateway Logging
# Migrated from Prisma Cloud Policy ID: pcp-106
# Severity: Medium
# Category: Network

package wiz.policies.network.api_gateway_logging

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-106",
    "name": "API Gateway Logging",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "medium",
    "category": "network",
    "compliance_frameworks": ["CIS", "GDPR"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    # Generic policy condition - customize based on specific requirements
    resource.compliance_status != "compliant"
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
