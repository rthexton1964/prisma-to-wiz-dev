# Wiz Policy: Security Groups - No Open SSH
# Migrated from Prisma Cloud Policy ID: pcp-055
# Severity: High
# Category: Storage

package wiz.policies.storage.security_groups_-_no_open_ssh

import rego.v1

# Policy metadata
metadata := {
    "id": "pcp-055",
    "name": "Security Groups - No Open SSH",
    "description": "Validates access control configurations and permissions",
    "severity": "high",
    "category": "storage",
    "compliance_frameworks": ["NIST", "HIPAA", "GDPR", "SOC2"],
    "migrated_from": "prisma_cloud"
}

# Main policy rule
deny contains msg if {
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    resource.type == "aws_security_group"
    some rule in resource.configuration.ingress_rules
    rule.from_port == 22
    rule.cidr_blocks[_] == "0.0.0.0/0"
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}

# Remediation guidance
remediation := "Automated remediation available through Wiz platform"
