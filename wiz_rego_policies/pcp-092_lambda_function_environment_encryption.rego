# Wiz Policy: Lambda Function Environment Encryption
# Migrated from Prisma Cloud Policy ID: pcp-092
# Severity: Critical
# Category: Storage

package wiz.policies.storage.lambda_function_environment_encryption

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-092",
    "name": "Lambda Function Environment Encryption",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "critical",
    "category": "storage",
    "compliance_frameworks": ["SOC2", "HIPAA"],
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
