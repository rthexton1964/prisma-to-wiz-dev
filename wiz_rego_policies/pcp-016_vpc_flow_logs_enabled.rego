# Wiz Policy: VPC Flow Logs Enabled
# Migrated from Prisma Cloud Policy ID: pcp-016
# Severity: Low
# Category: Logging & Monitoring

package wiz.policies.logging & monitoring.vpc_flow_logs_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-016",
    "name": "VPC Flow Logs Enabled",
    "description": "Validates access control configurations and permissions",
    "severity": "low",
    "category": "logging & monitoring",
    "compliance_frameworks": ["CIS", "HIPAA"],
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
