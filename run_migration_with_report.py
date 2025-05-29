import json
from datetime import datetime
from prisma_to_wiz_migrator import migrate_prisma_to_wiz, load_prisma_data

def generate_migration_report(prisma_data, wiz_data):
    report = {
        "timestamp": datetime.now().isoformat(),
        "summary": {
            "total_policies": len(prisma_data.get("policies", [])),
            "total_resources": len(prisma_data.get("resources", [])),
            "total_compliance_frameworks": len(prisma_data.get("compliance_frameworks", [])),
            "total_security_findings": len(prisma_data.get("security_findings", [])),
            "migrated_policies": len(wiz_data.get("policies", [])),
            "migrated_resources": len(wiz_data.get("resources", [])),
            "migrated_frameworks": len(wiz_data.get("compliance_frameworks", [])),
            "migrated_findings": len(wiz_data.get("security_findings", []))
        },
        "policy_status": [],
        "resource_status": [],
        "compliance_status": [],
        "findings_status": [],
        "compliance_overview": {},
        "security_overview": {}
    }
    
    # Check policies
    for policy in prisma_data.get("policies", []):
        migrated = any(w["wiz_policy_id"] == policy["policyId"] for w in wiz_data.get("policies", []))
        report["policy_status"].append({
            "id": policy["policyId"],
            "name": policy["name"],
            "category": policy.get("category", "General"),
            "severity": policy.get("severity", "Medium"),
            "compliance": policy.get("compliance", []),
            "status": "Success" if migrated else "Failed"
        })
    
    # Check resources
    for resource in prisma_data.get("resources", []):
        migrated = any(w["resourceId"] == resource["resourceId"] for w in wiz_data.get("resources", []))
        report["resource_status"].append({
            "id": resource["resourceId"],
            "name": resource["name"],
            "type": resource["type"],
            "region": resource.get("region", "unknown"),
            "compliance_status": resource.get("compliance_status", "Unknown"),
            "status": "Success" if migrated else "Failed"
        })
    
    # Check compliance frameworks
    for framework in prisma_data.get("compliance_frameworks", []):
        migrated = any(w["framework_name"] == framework["framework"] for w in wiz_data.get("compliance_frameworks", []))
        report["compliance_status"].append({
            "framework": framework["framework"],
            "controls": framework.get("controls", 0),
            "compliant_controls": framework.get("compliant_controls", 0),
            "compliance_percentage": framework.get("compliance_percentage", 0),
            "status": "Success" if migrated else "Failed"
        })
    
    # Check security findings
    for finding in prisma_data.get("security_findings", []):
        migrated = any(w["finding_id"] == finding["finding_id"] for w in wiz_data.get("security_findings", []))
        report["findings_status"].append({
            "id": finding["finding_id"],
            "title": finding["title"],
            "severity": finding["severity"],
            "resource_id": finding.get("resource_id", "unknown"),
            "finding_status": finding.get("status", "Unknown"),
            "status": "Success" if migrated else "Failed"
        })
    
    # Generate compliance overview
    total_frameworks = len(prisma_data.get("compliance_frameworks", []))
    if total_frameworks > 0:
        avg_compliance = sum(f.get("compliance_percentage", 0) for f in prisma_data.get("compliance_frameworks", [])) / total_frameworks
        report["compliance_overview"] = {
            "total_frameworks": total_frameworks,
            "average_compliance": round(avg_compliance, 2),
            "frameworks_above_80": len([f for f in prisma_data.get("compliance_frameworks", []) if f.get("compliance_percentage", 0) > 80]),
            "frameworks_below_80": len([f for f in prisma_data.get("compliance_frameworks", []) if f.get("compliance_percentage", 0) <= 80])
        }
    
    # Generate security overview
    findings = prisma_data.get("security_findings", [])
    if findings:
        severity_counts = {}
        for finding in findings:
            severity = finding.get("severity", "Unknown")
            severity_counts[severity] = severity_counts.get(severity, 0) + 1
        
        report["security_overview"] = {
            "total_findings": len(findings),
            "open_findings": len([f for f in findings if f.get("status") == "Open"]),
            "severity_breakdown": severity_counts,
            "critical_findings": severity_counts.get("Critical", 0),
            "high_findings": severity_counts.get("High", 0),
            "medium_findings": severity_counts.get("Medium", 0),
            "low_findings": severity_counts.get("Low", 0)
        }
    
    return report

def main():
    input_file = "synthetic_prisma_data.json"
    output_file = "wiz_output.json"
    report_file = "migration_report.json"
    
    # Load and migrate data
    print(f"Loading Prisma data from {input_file}...")
    prisma_data = load_prisma_data(input_file)
    
    print("Performing migration...")
    wiz_data = migrate_prisma_to_wiz(prisma_data)
    
    # Save Wiz data
    print(f"Saving Wiz data to {output_file}...")
    with open(output_file, "w") as f:
        json.dump(wiz_data, f, indent=2)
    
    # Generate and save report
    print("Generating migration report...")
    report = generate_migration_report(prisma_data, wiz_data)
    
    with open(report_file, "w") as f:
        json.dump(report, f, indent=2)
    
    # Print comprehensive summary
    print("\n" + "="*60)
    print("COMPREHENSIVE MIGRATION SUMMARY")
    print("="*60)
    print(f"📋 Total Policies: {report['summary']['total_policies']}")
    print(f"✅ Migrated Policies: {report['summary']['migrated_policies']}")
    print(f"🔧 Total Resources: {report['summary']['total_resources']}")
    print(f"✅ Migrated Resources: {report['summary']['migrated_resources']}")
    print(f"📊 Total Compliance Frameworks: {report['summary']['total_compliance_frameworks']}")
    print(f"✅ Migrated Frameworks: {report['summary']['migrated_frameworks']}")
    print(f"🚨 Total Security Findings: {report['summary']['total_security_findings']}")
    print(f"✅ Migrated Findings: {report['summary']['migrated_findings']}")
    
    # Print compliance overview
    if report.get("compliance_overview"):
        print(f"\n📈 COMPLIANCE OVERVIEW:")
        print(f"   Average Compliance: {report['compliance_overview']['average_compliance']}%")
        print(f"   Frameworks >80%: {report['compliance_overview']['frameworks_above_80']}")
        print(f"   Frameworks ≤80%: {report['compliance_overview']['frameworks_below_80']}")
    
    # Print security overview
    if report.get("security_overview"):
        print(f"\n🔒 SECURITY OVERVIEW:")
        print(f"   Total Findings: {report['security_overview']['total_findings']}")
        print(f"   Open Findings: {report['security_overview']['open_findings']}")
        print(f"   Critical: {report['security_overview']['critical_findings']}")
        print(f"   High: {report['security_overview']['high_findings']}")
        print(f"   Medium: {report['security_overview']['medium_findings']}")
    
    print(f"\n📄 Detailed report saved to {report_file}")
    print("="*60)

if __name__ == "__main__":
    main()
