# Warehouse Inventory SQL Analysis

An SQL project analysing 5,000 UK warehouse inventory transactions (1 January 2025 – 16 May 2026) to evaluate stock movement, inventory loss, supplier quality, warehouse efficiency, dispatch reliability, employee handling, audit outcomes, customer returns and financial performance.

**Platform:** MySQL 8.0 (tested on 8.0.46)
**Records analysed:** 5,000 transactions × 22 fields
**Analytical tasks completed:** 148 individually numbered SQL queries across 13 project phases, plus database setup and a final KPI summary

## Central Analytical Question

> How effectively is inventory being received, stored, handled, dispatched and converted into revenue, and where are losses, delays, audit failures and returns creating operational or financial risk?

## Key Findings (see full report for evidence and detail)

1. **Dispatch reliability is the operation's weakest area** — only 29.84% of transactions were dispatched on time, against 40.82% recorded as Delayed. No warehouse was above 34% on time.
2. **Liverpool Logistics is the highest combined-risk warehouse** — highest inventory loss (6.03%), highest audit failure rate (18.11%), and above-average delivery time.
3. **Inventory loss represents 24.8% of estimated gross profit** — £89.75M in loss value against £362.3M in estimated gross profit.
4. **Audit failure is not associated with higher physical inventory loss** — Failed-audit and Passed-audit transactions show almost identical loss rates (5.71% vs 5.74%), so audit results do not explain the losses in this data.
5. **Prime Wholesale UK is the priority supplier for engagement** — it has the highest supply volume. Its loss rate (5.74%) is only 0.01 points above the average, so the reason is scale, not poor quality.

## Repository Structure

```
├── README.md                                          This file
├── EXECUTIVE_SUMMARY.md                                Standalone one-page executive summary
├── sql/
│   └── warehouse_inventory_analysis.sql                The SQL script: setup and data loading (Section 0), 148 tasks
                                                          and a final KPI summary
├── report/
│   ├── Warehouse_Inventory_SQL_Analysis_Report.docx     Full 58-page analysis report (Word), including the
                                                          complete SQL script reproduced in the appendix (20.2)
│   └── Warehouse_Inventory_SQL_Analysis_Report.pdf      Same report, PDF version
├── data/
│   ├── UK_Warehouse_Inventory_Dataset.csv               Original source dataset, as provided
│   └── warehouse_transactions_cleaned.csv               Validated analytical table (Transaction_Date converted to DATE)
├── docs/
│   ├── DATA_PROVENANCE.md                               Dataset source, licence and what is not known
│   └── VALIDATION_REPORT.md                             What was tested, the results and what was not tested
├── scripts/                                             Code that builds the Word report
└── outputs/
    ├── FULL_OUTPUT.txt                                  Output of every query, from a MySQL 8.0.46 run on an
                                                          empty database (28 December 2026)
    └── summary_tables/                                  Key result tables exported as CSV (warehouse, category,
                                                           supplier, product, dispatch, employee, storage-section,
                                                           temperature-control, audit, time-series, risk-flag tables)
```

## How to Reproduce

Use a database made only for this project. The script deletes and rebuilds two tables (`warehouse_transactions_raw` and `warehouse_transactions`) and replaces three views (names starting `vw_`), so that you can run it again without duplicate rows. It never drops a database and touches no other table.

**1. Create the database.** In MySQL:

```sql
CREATE DATABASE warehouse_inventory CHARACTER SET utf8mb4;
```

If MySQL says it already exists, check what is in it before you go on.

**2. Check that local file loading is allowed** (see [Loading the data safely](#loading-the-data-safely)):

```sql
SHOW VARIABLES LIKE 'local_infile';
```

**3. Run the script from the main project folder.** On Windows, use Command Prompt, because PowerShell does not support `<`:

```bash
mysql -u <user> -p --local-infile=1 warehouse_inventory < sql/warehouse_inventory_analysis.sql
```

The script loads the CSV, converts the dates, builds the analysis table, then runs all 148 tasks and creates the views. `Rows_Imported` should be 5,000. The results should match `outputs/FULL_OUTPUT.txt`.

### Loading the data safely

`LOAD DATA LOCAL INFILE` needs permission from both the program you connect with and the MySQL server. The server setting applies to every user and database, so the script only shows it and never changes it.

- **Client:** `--local-infile=1` in the command above allows it for that connection only.
- **Server:** if the value is `OFF`, the script stops with error 3948 and loads nothing. On your own computer, an administrator account can turn it on for the import and off again afterwards:

  ```sql
  SET GLOBAL local_infile = 1;   -- before the import
  SET GLOBAL local_infile = 0;   -- after the import, if it was OFF before
  ```

  On a shared or work server, ask the administrator instead.
- **MySQL Workbench:** add `OPT_LOCAL_INFILE=1` to the connection (Advanced tab, "Others" box), and change the file path in Section 0 to the full path, with forward slashes. I have not tested this route.

### Rebuilding the report

The Word report is generated from the files in `scripts/`. From the main project folder, with Node.js installed:

```bash
npm install --no-save docx
node scripts/generate_report_final.js
```

The PDF was exported from the Word file with LibreOffice.

## Methodology Notes

- All financial figures are **estimates**. They exclude transport, labour, storage, tax and other operating expenses, and should not be read as audited revenue or net profit. Both Inbound and Outbound rows are included.

  | Measure | Calculation | Total |
  |---|---|---|
  | Estimated sales value | Quantity dispatched × selling price | £1,170,728,632.87 |
  | Dispatched inventory cost | Quantity dispatched × unit cost | £808,422,287.40 |
  | Estimated gross profit | Sales value − dispatched inventory cost | £362,306,345.47 |
  | Inventory loss value | (Damaged + missing units) × unit cost | £89,754,534.13 |
  | Adjusted contribution | Gross profit − inventory loss value | £272,551,811.34 |
  | Estimated return value | Returned units × selling price | £54,904,102.21 |

  Sales value and gross profit are calculated **before returns**. The return value is shown separately and not deducted.
- All rate-based comparisons (loss %, return %, audit failure %, on-time %) use `NULLIF`-protected safe division to avoid divide-by-zero errors.
- Employee-level findings are presented as *association*, not causation, per the report's interpretation caution in Section 12.2.
- The dataset has no duplicates, blanks or invalid categories, but it does have inconsistencies. In 574 rows (11.48%), more units leave than arrive (dispatched + damaged + missing is greater than received), which gives negative remaining stock. In 9 rows, returns are greater than units dispatched. All rows were kept.
- Dispatch status follows directly from delivery days: 1–3 is On Time, 4–6 Slightly Delayed, 7–10 Delayed.
- May 2026 stops at 16 May, so its lower totals are not a real fall.
- Most differences between warehouses, suppliers and products are small, and no significance tests are part of the 148 tasks.

## License

The SQL script, report and documentation are under the MIT License, see [LICENSE](LICENSE). **The licence does not cover the dataset**, whose original publisher and licence are not recorded. See [docs/DATA_PROVENANCE.md](docs/DATA_PROVENANCE.md). Some supplier names resemble real companies: do not read any figure as a fact about a real company or person.

## Author

**Pathan Abu Hurairah Rahman**, MSc Bioinformatics, University of Liverpool
[LinkedIn](https://www.linkedin.com/in/pathan-abuhurairah-rahman-1997-khan)
