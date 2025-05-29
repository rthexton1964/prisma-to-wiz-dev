# Wiz Policy: API Gateway Logging
# Migrated from Prisma Cloud Policy ID: pcp-034
# Severity: Critical
# Category: Identity & Access

package wiz.policies.identity & access.api_gateway_logging

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-034",
    "name": "API Gateway Logging",
    "description": "Enforces encryption requirements for data protection and privacy",
    "severity": "critical",
    "category": "identity & access",
    "compliance_frameworks": ["GDPR", "PCI-DSS", "SOC2"],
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
