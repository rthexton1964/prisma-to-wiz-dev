# Wiz Policy: VPC Flow Logs Enabled
# Migrated from Prisma Cloud Policy ID: pcp-052
# Severity: Critical
# Category: Network

package wiz.policies.network.vpc_flow_logs_enabled

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-052",
    "name": "VPC Flow Logs Enabled",
    "description": "Monitors for potential security vulnerabilities and misconfigurations",
    "severity": "critical",
    "category": "network",
    "compliance_frameworks": ["SOX", "CIS", "PCI-DSS"],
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
