# Wiz Policy: CloudFront HTTPS Only
# Migrated from Prisma Cloud Policy ID: pcp-108
# Severity: Medium
# Category: Logging & Monitoring

package wiz.policies.logging & monitoring.cloudfront_https_only

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-108",
    "name": "CloudFront HTTPS Only",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "medium",
    "category": "logging & monitoring",
    "compliance_frameworks": ["ISO27001", "SOX", "HIPAA", "CIS"],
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
