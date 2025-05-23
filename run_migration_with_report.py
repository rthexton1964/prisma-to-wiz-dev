import json
from datetime import datetime
from prisma_to_wiz_migrator import migrate_prisma_to_wiz, load_prisma_data

def generate_migration_report(prisma_data, wiz_data):
    report = {
        "timestamp": datetime.now().isoformat(),
        "summary": {
            "total_policies": len(prisma_data.get("policies", [])),
            "total_resources": len(prisma_data.get("resources", [])),
            "migrated_policies": len(wiz_data.get("policies", [])),
            "migrated_resources": len(wiz_data.get("resources", []))
        },
        "policy_status": [],
        "resource_status": []
    }
    
    # Check policies
    for policy in prisma_data.get("policies", []):
        migrated = any(w["wiz_policy_id"] == policy["policyId"] for w in wiz_data.get("policies", []))
        report["policy_status"].append({
            "id": policy["policyId"],
            "name": policy["name"],
            "status": "Success" if migrated else "Failed"
        })
    
    # Check resources
    for resource in prisma_data.get("resources", []):
        migrated = any(w["resourceId"] == resource["resourceId"] for w in wiz_data.get("resources", []))
        report["resource_status"].append({
            "id": resource["resourceId"],
            "name": resource["name"],
            "type": resource["type"],
            "status": "Success" if migrated else "Failed"
        })
    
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
    
    # Print summary
    print("\nMigration Summary:")
    print(f"Total Policies: {report['summary']['total_policies']}")
    print(f"Migrated Policies: {report['summary']['migrated_policies']}")
    print(f"Total Resources: {report['summary']['total_resources']}")
    print(f"Migrated Resources: {report['summary']['migrated_resources']}")
    print(f"\nDetailed report saved to {report_file}")

if __name__ == "__main__":
    main()
