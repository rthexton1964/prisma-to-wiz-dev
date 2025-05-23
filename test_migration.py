import subprocess
import json
import os

PRISMA_DATA = "synthetic_prisma_data.json"
WIZ_OUTPUT = "wiz_output.json"

# Run the migration utility
subprocess.run([
    "python3", "prisma_to_wiz_migrator.py", PRISMA_DATA, WIZ_OUTPUT
], check=True)

# Load and print the output for verification
def main():
    with open(WIZ_OUTPUT, "r") as f:
        wiz_data = json.load(f)
    print("Wiz Output Data:\n", json.dumps(wiz_data, indent=2))

if __name__ == "__main__":
    main()
