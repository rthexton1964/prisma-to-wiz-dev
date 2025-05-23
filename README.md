# Prisma Cloud to Wiz Migration Utility

This utility migrates security policies and resources from Prisma Cloud (synthetic JSON export) to a Wiz-compatible format.

## Files
- `prisma_to_wiz_migrator.py`: Main migration script.
- `synthetic_prisma_data.json`: Example Prisma Cloud export (synthetic data).
- `test_migration.py`: Test script to run the migration and show output.

## Usage

### 1. Run the migration manually
```sh
python3 prisma_to_wiz_migrator.py synthetic_prisma_data.json wiz_output.json
```
This will create `wiz_output.json` with the migrated data.

### 2. Run the test script
```sh
python3 test_migration.py
```
This will run the migration and print the Wiz output data for verification.

## Customizing
- To test with other data, modify `synthetic_prisma_data.json` or provide your own Prisma Cloud export in the same format.
- The mapping logic in `prisma_to_wiz_migrator.py` can be extended to support additional fields or more complex transformations.

## Requirements
- Python 3.7+
- No external dependencies (uses built-in Python modules)

---

For real-world usage, adapt the mapping logic to match your actual Prisma Cloud and Wiz export/import schemas.
