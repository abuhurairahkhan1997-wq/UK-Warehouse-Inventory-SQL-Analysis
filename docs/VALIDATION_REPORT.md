# Validation report

Tested on 28 December 2026 in a temporary MySQL 8.0.46 server on Linux, started for this check only.

## Results

| Check | Result |
|---|---|
| Original script in MySQL 8.0.46 | **Failed** at line 160: `DROP COLUMN IF EXISTS` is not supported by MySQL. Fixed |
| Corrected script on an empty database | Passed: no errors, all 148 numbered tasks ran |
| Same script run a second time | Passed: identical output |
| `local_infile` set to OFF | Stops with error 3948 and loads nothing, as the README says |
| Records and columns | Passed: 5,000 records and 22 columns in both CSV files |
| Raw and cleaned CSV | Passed: all 110,000 values match. Only the date format differs |
| Database table and cleaned CSV | Passed: all 5,000 rows match |
| Output compared with the earlier MariaDB output | Matches, except for number formatting, row order in ties, and two rows that were tied at a top-N cut-off |
| Financial totals | Passed: recalculated outside SQL to the penny |
| Joins and views | Passed: the scorecard join gives one row per warehouse, and all three views add up to the same totals as the table |
| 18 summary tables in `outputs/summary_tables` | Passed: every row recalculated and matching |
| Report segment tables (61 rows) | Passed: every row matches the data |
| Report rebuilt from `scripts/` | Passed |

## Mistakes found and corrected

| Where | Was | Now |
|---|---|---|
| Report, section 9 | Leeds had the second-highest dispatch volume | It had the **highest** (182,717 units) |
| Report, section 10 | Fashion ranked fourth by dispatched volume | It ranked **last of five** (263,959 units) |
| Report and README | Only 12 rows (0.24%) had inconsistencies | **574 rows (11.48%) also have negative remaining stock** |
| Report, section 7 | A small number of batch numbers are shared | **951 of 3,854** are linked to more than one product or supplier |
| Report, section 14 | January to May was a like-for-like comparison | May 2026 covers 16 days only |
| Report, section 15 | Task 13.2 gave a filtered high-risk list | It returned no rows |
| Report, section 15 | Task 13.5 used a correlated subquery | It is an ordinary subquery |
| Report, section 12 | Product loss rates varied by about 0.5 points | They vary by 0.85 points |
| Report cover | "[Your Full Name]" | Author name |
| README | Loss value was based on dispatched quantity | It is (damaged + missing units) × unit cost |
| SQL, task 6.11 comment | Minimum 50 units | Minimum 500 units, as the query uses |

## Extra check on the findings

Dispatch status does not differ clearly between warehouses (chi-square test, p = 0.14). Audit failure rate does show some difference (p = 0.03), but this is one of ten such comparisons that were run, so it is weak evidence. This supports treating the warehouse rankings with care.

## Not tested

- MySQL Workbench, Windows and macOS
- The corrected script in MariaDB
- Opening the report in Microsoft Word (it was checked in LibreOffice)
