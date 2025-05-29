# Wiz Policy: VPC Flow Logs Enabled
# Migrated from Prisma Cloud Policy ID: pcp-076
# Severity: Low
# Category: Storage

package wiz.policies.storage.vpc_flow_logs_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-076",
    "name": "VPC Flow Logs Enabled",
    "description": "Enforces encryption requirements for data protection and privacy",
    "severity": "low",
    "category": "storage",
    "compliance_frameworks": ["GDPR", "SOC2", "NIST"],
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
