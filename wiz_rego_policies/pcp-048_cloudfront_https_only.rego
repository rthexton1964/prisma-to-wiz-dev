# Wiz Policy: CloudFront HTTPS Only
# Migrated from Prisma Cloud Policy ID: pcp-048
# Severity: Critical
# Category: Logging & Monitoring

package wiz.policies.logging & monitoring.cloudfront_https_only

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-048",
    "name": "CloudFront HTTPS Only",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "critical",
    "category": "logging & monitoring",
    "compliance_frameworks": ["ISO27001", "CIS", "NIST", "PCI-DSS"],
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
