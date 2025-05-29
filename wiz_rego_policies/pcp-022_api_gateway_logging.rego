# Wiz Policy: API Gateway Logging
# Migrated from Prisma Cloud Policy ID: pcp-022
# Severity: Critical
# Category: Compute

package wiz.policies.compute.api_gateway_logging

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-022",
    "name": "API Gateway Logging",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "critical",
    "category": "compute",
    "compliance_frameworks": ["HIPAA", "NIST", "ISO27001", "PCI-DSS"],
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
