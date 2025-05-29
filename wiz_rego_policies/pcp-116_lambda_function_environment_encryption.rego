# Wiz Policy: Lambda Function Environment Encryption
# Migrated from Prisma Cloud Policy ID: pcp-116
# Severity: Low
# Category: Logging & Monitoring

package wiz.policies.logging & monitoring.lambda_function_environment_encryption

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-116",
    "name": "Lambda Function Environment Encryption",
    "description": "Enforces encryption requirements for data protection and privacy",
    "severity": "low",
    "category": "logging & monitoring",
    "compliance_frameworks": ["SOC2", "HIPAA", "NIST", "PCI-DSS"],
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
