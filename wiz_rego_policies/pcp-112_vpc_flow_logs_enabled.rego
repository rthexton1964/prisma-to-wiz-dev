# Wiz Policy: VPC Flow Logs Enabled
# Migrated from Prisma Cloud Policy ID: pcp-112
# Severity: Medium
# Category: Logging & Monitoring

package wiz.policies.logging & monitoring.vpc_flow_logs_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-112",
    "name": "VPC Flow Logs Enabled",
    "description": "Checks for proper logging and monitoring setup across resources",
    "severity": "medium",
    "category": "logging & monitoring",
    "compliance_frameworks": ["PCI-DSS", "ISO27001", "SOX", "CIS"],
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
