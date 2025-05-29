import json
import sys
import os
from typing import Dict, Any, List

def load_prisma_data(filepath: str) -> Dict[str, Any]:
    with open(filepath, 'r') as f:
        return json.load(f)

def generate_rego_policy(prisma_policy: Dict[str, Any]) -> str:
    """Generate Rego policy from Prisma Cloud policy"""
    policy_id = prisma_policy.get("policyId", "unknown")
    policy_name = prisma_policy.get("name", "Unknown Policy").replace(" ", "_").lower()
    severity = prisma_policy.get("severity", "Medium").lower()
    category = prisma_policy.get("category", "General").lower()
    
    # Generate Rego policy based on policy type and rule
    rego_template = f'''# Wiz Policy: {prisma_policy.get("name", "Unknown Policy")}
# Migrated from Prisma Cloud Policy ID: {policy_id}
# Severity: {severity.title()}
# Category: {category.title()}

package wiz.policies.{category}.{policy_name}

import rego.v1

# Policy metadata
metadata := {{
    "id": "{policy_id}",
    "name": "{prisma_policy.get("name", "Unknown Policy")}",
    "description": "{prisma_policy.get("description", "Migrated from Prisma Cloud")}",
    "severity": "{severity}",
    "category": "{category}",
    "compliance_frameworks": {json.dumps(prisma_policy.get("compliance", []))},
    "migrated_from": "prisma_cloud"
}}

# Main policy rule
deny contains msg if {{
    # Resource evaluation logic
    resource := input.resource
    
    # Policy-specific checks based on original Prisma rule
    {generate_rego_conditions(prisma_policy)}
    
    msg := sprintf("Policy violation: %s - %s", [metadata.name, metadata.description])
}}

# Remediation guidance
remediation := "{prisma_policy.get("remediation", "No remediation provided")}"
'''
    
    return rego_template

def generate_rego_conditions(prisma_policy: Dict[str, Any]) -> str:
    """Generate Rego conditions based on Prisma policy type"""
    policy_name = prisma_policy.get("name", "").lower()
    category = prisma_policy.get("category", "").lower()
    
    # Generate conditions based on common security patterns
    if "s3" in policy_name and "encrypt" in policy_name:
        return '''resource.type == "aws_s3_bucket"
    not resource.configuration.encryption.server_side_encryption_configuration'''
    
    elif "iam" in policy_name and "mfa" in policy_name:
        return '''resource.type == "aws_iam_user"
    not resource.configuration.mfa_devices
    count(resource.configuration.mfa_devices) == 0'''
    
    elif "security" in policy_name and "group" in policy_name:
        return '''resource.type == "aws_security_group"
    some rule in resource.configuration.ingress_rules
    rule.from_port == 22
    rule.cidr_blocks[_] == "0.0.0.0/0"'''
    
    elif "rds" in policy_name and "encrypt" in policy_name:
        return '''resource.type == "aws_rds_instance"
    not resource.configuration.storage_encrypted'''
    
    elif "cloudtrail" in policy_name:
        return '''resource.type == "aws_cloudtrail"
    not resource.configuration.is_logging'''
    
    elif "ebs" in policy_name and "encrypt" in policy_name:
        return '''resource.type == "aws_ebs_volume"
    not resource.configuration.encrypted'''
    
    else:
        # Generic condition for unknown policy types
        return '''# Generic policy condition - customize based on specific requirements
    resource.compliance_status != "compliant"'''

def map_policy(prisma_policy: Dict[str, Any]) -> Dict[str, Any]:
    """Enhanced policy mapping with Rego policy generation"""
    rego_policy = generate_rego_policy(prisma_policy)
    
    return {
        "wiz_policy_id": prisma_policy.get("policyId"),
        "name": prisma_policy.get("name"),
        "description": prisma_policy.get("description"),
        "severity": prisma_policy.get("severity", "Medium"),
        "category": prisma_policy.get("category", "General"),
        "compliance_frameworks": prisma_policy.get("compliance", []),
        "rule": prisma_policy.get("rule"),
        "rego_policy": rego_policy,
        "labels": prisma_policy.get("labels", []),
        "remediation": prisma_policy.get("remediation", "No remediation provided"),
        "wiz_metadata": {
            "migrated_from": "prisma_cloud",
            "original_policy_id": prisma_policy.get("policyId"),
            "migration_timestamp": "2025-05-29T09:42:00Z",
            "policy_format": "rego"
        }
    }

def map_resource(prisma_resource: Dict[str, Any]) -> Dict[str, Any]:
    """Enhanced resource mapping with comprehensive field support"""
    return {
        "resourceId": prisma_resource.get("resourceId"),
        "name": prisma_resource.get("name"),
        "type": prisma_resource.get("type"),
        "region": prisma_resource.get("region", "unknown"),
        "account": prisma_resource.get("account", "unknown"),
        "tags": prisma_resource.get("tags", {}),
        "configuration": prisma_resource.get("configuration", {}),
        "compliance_status": prisma_resource.get("compliance_status", "Unknown"),
        "wiz_metadata": {
            "migrated_from": "prisma_cloud",
            "original_resource_id": prisma_resource.get("resourceId"),
            "migration_timestamp": "2025-05-28T12:49:00Z"
        }
    }

def map_compliance_framework(framework: Dict[str, Any]) -> Dict[str, Any]:
    """Map compliance framework data to Wiz format"""
    return {
        "framework_name": framework.get("framework"),
        "total_controls": framework.get("controls", 0),
        "compliant_controls": framework.get("compliant_controls", 0),
        "compliance_percentage": framework.get("compliance_percentage", 0.0),
        "status": "Active" if framework.get("compliance_percentage", 0) > 80 else "Needs Attention"
    }

def map_security_finding(finding: Dict[str, Any]) -> Dict[str, Any]:
    """Map security findings to Wiz format"""
    return {
        "finding_id": finding.get("finding_id"),
        "severity": finding.get("severity"),
        "title": finding.get("title"),
        "description": finding.get("description"),
        "affected_resource": finding.get("resource_id"),
        "related_policy": finding.get("policy_id"),
        "status": finding.get("status"),
        "first_detected": finding.get("first_seen"),
        "last_detected": finding.get("last_seen"),
        "wiz_metadata": {
            "migrated_from": "prisma_cloud",
            "original_finding_id": finding.get("finding_id"),
            "migration_timestamp": "2025-05-28T12:49:00Z"
        }
    }

def migrate_prisma_to_wiz(prisma_data: Dict[str, Any]) -> Dict[str, Any]:
    """Comprehensive migration from Prisma Cloud to Wiz format"""
    wiz_data = {
        "policies": [],
        "resources": [],
        "compliance_frameworks": [],
        "security_findings": [],
        "migration_summary": {},
        "metadata": {}
    }
    
    # Migrate policies
    for policy in prisma_data.get("policies", []):
        wiz_data["policies"].append(map_policy(policy))
    
    # Migrate resources
    for resource in prisma_data.get("resources", []):
        wiz_data["resources"].append(map_resource(resource))
    
    # Migrate compliance frameworks
    for framework in prisma_data.get("compliance_frameworks", []):
        wiz_data["compliance_frameworks"].append(map_compliance_framework(framework))
    
    # Migrate security findings
    for finding in prisma_data.get("security_findings", []):
        wiz_data["security_findings"].append(map_security_finding(finding))
    
    # Create migration summary
    wiz_data["migration_summary"] = {
        "total_policies_migrated": len(wiz_data["policies"]),
        "total_resources_migrated": len(wiz_data["resources"]),
        "total_frameworks_migrated": len(wiz_data["compliance_frameworks"]),
        "total_findings_migrated": len(wiz_data["security_findings"]),
        "migration_timestamp": "2025-05-28T12:49:00Z",
        "source_system": "prisma_cloud",
        "target_system": "wiz"
    }
    
    # Preserve original metadata with enhancements
    original_metadata = prisma_data.get("metadata", {})
    wiz_data["metadata"] = {
        **original_metadata,
        "wiz_migration_version": "2.0",
        "migration_tool": "prisma_to_wiz_migrator",
        "data_completeness": "comprehensive"
    }
    
    return wiz_data

def save_wiz_data(wiz_data: Dict[str, Any], filepath: str):
    with open(filepath, 'w') as f:
        json.dump(wiz_data, f, indent=2)

def save_rego_policies(wiz_data: Dict[str, Any], output_dir: str = "wiz_rego_policies"):
    """Save individual Rego policy files for Wiz"""
    # Create output directory if it doesn't exist
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    policies_saved = 0
    for policy in wiz_data.get("policies", []):
        if "rego_policy" in policy:
            # Generate filename from policy name
            policy_name = policy.get("name", "unknown_policy").replace(" ", "_").lower()
            policy_id = policy.get("wiz_policy_id", "unknown")
            filename = f"{policy_id}_{policy_name}.rego"
            filepath = os.path.join(output_dir, filename)
            
            # Save Rego policy to file
            with open(filepath, 'w') as f:
                f.write(policy["rego_policy"])
            
            policies_saved += 1
            print(f"✅ Saved Rego policy: {filename}")
    
    print(f"\n🎉 Successfully generated {policies_saved} Rego policy files in '{output_dir}' directory")
    return policies_saved

def main():
    if len(sys.argv) != 2:
        print("Usage: python prisma_to_wiz_migrator.py <prisma_data.json>")
        sys.exit(1)
    
    input_file = sys.argv[1]
    prisma_data = load_prisma_data(input_file)
    wiz_data = migrate_prisma_to_wiz(prisma_data)
    
    # Save JSON output
    save_wiz_data(wiz_data, 'wiz_output.json')
    print("✅ Wiz data saved to wiz_output.json")
    
    # Save individual Rego policy files
    save_rego_policies(wiz_data)
    
    print(f"\n📊 Migration Summary:")
    print(f"   • Policies migrated: {len(wiz_data['policies'])}")
    print(f"   • Resources migrated: {len(wiz_data['resources'])}")
    print(f"   • Compliance frameworks: {len(wiz_data['compliance_frameworks'])}")
    print(f"   • Security findings: {len(wiz_data['security_findings'])}")
    print(f"   • Rego policies generated: {len([p for p in wiz_data['policies'] if 'rego_policy' in p])}")

if __name__ == "__main__":
    main()
