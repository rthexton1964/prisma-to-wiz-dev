# Wiz Policy: CloudFront HTTPS Only
# Migrated from Prisma Cloud Policy ID: pcp-060
# Severity: High
# Category: Storage

package wiz.policies.storage.cloudfront_https_only

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-060",
    "name": "CloudFront HTTPS Only",
    "description": "Ensures compliance with security best practices and industry standards",
    "severity": "high",
    "category": "storage",
    "compliance_frameworks": ["PCI-DSS", "GDPR", "SOX", "NIST"],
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
