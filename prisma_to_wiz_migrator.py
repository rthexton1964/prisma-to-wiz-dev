import json
import sys
from typing import Dict, Any

def load_prisma_data(filepath: str) -> Dict[str, Any]:
    with open(filepath, 'r') as f:
        return json.load(f)

def map_policy(prisma_policy: Dict[str, Any]) -> Dict[str, Any]:
    # Basic mapping example, extend as needed for real data
    return {
        "wiz_policy_id": prisma_policy.get("policyId"),
        "name": prisma_policy.get("name"),
        "description": prisma_policy.get("description"),
        "severity": prisma_policy.get("severity", "Medium"),
        "rule": prisma_policy.get("rule"),
        "labels": prisma_policy.get("labels", []),
        # Add more mappings as needed
    }

def migrate_prisma_to_wiz(prisma_data: Dict[str, Any]) -> Dict[str, Any]:
    wiz_data = {"policies": [], "resources": []}
    for policy in prisma_data.get("policies", []):
        wiz_data["policies"].append(map_policy(policy))
    # Copy resources as-is for this example
    wiz_data["resources"] = prisma_data.get("resources", [])
    return wiz_data

def save_wiz_data(wiz_data: Dict[str, Any], filepath: str):
    with open(filepath, 'w') as f:
        json.dump(wiz_data, f, indent=2)

def main():
    if len(sys.argv) != 3:
        print("Usage: python prisma_to_wiz_migrator.py <prisma_data.json> <wiz_output.json>")
        sys.exit(1)
    prisma_path = sys.argv[1]
    wiz_path = sys.argv[2]
    prisma_data = load_prisma_data(prisma_path)
    wiz_data = migrate_prisma_to_wiz(prisma_data)
    save_wiz_data(wiz_data, wiz_path)
    print(f"Migration complete! Wiz data saved to {wiz_path}")

if __name__ == "__main__":
    main()
