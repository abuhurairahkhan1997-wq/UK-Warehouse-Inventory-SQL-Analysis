# Data provenance

## What is known

| Item | Detail |
|---|---|
| Original file | `data/UK_Warehouse_Inventory_Dataset.csv`: 5,000 records, 22 columns, 879,876 bytes |
| SHA-256 | `b976034527182faeea7ce5760b18a649aa078e514b4b41e0e60aaf8200a551c9` |
| How it was obtained | Provided for this SQL project, which follows a project handbook |
| Period | 1 January 2025 to 16 May 2026 |
| Cleaned file | `data/warehouse_transactions_cleaned.csv`: the same records, with dates changed from DD-MM-YYYY to YYYY-MM-DD and nothing else |
| SHA-256 (cleaned) | `4d96392c13fd0bf5160983d284afec3895310fa423d5a2a1b463ab82b7b421af` |

## What is not known

- **Original publisher or author:** not recorded. A web search on 28 December 2026 for the file name and columns did not find it.
- **Licence and permission to republish:** not recorded. The MIT License in this repository does not cover the data.
- **Whether the records are real or generated:** not stated. Every warehouse is linked to all 8 cities, and records are spread almost evenly across warehouses, suppliers and products. That is common in generated practice data, but it is not proof.

Some supplier names resemble real companies, and the file contains employee names. Do not read any figure as a fact about a real company or person.
