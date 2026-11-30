# Candidate tasks

Use the assessment website. Treat all patient records as synthetic. Do not alter the source files.

## Task A — complete roster
Build a reusable skill and produce a CSV or spreadsheet containing **every patient**. Required columns:
`patient_id, patient_name, dob, cancer_type, drug_name, authorization_required, primary_payer, authorization_status, authorization_number, planned_dos, appointment_date, source_url`.
Read the table and visit detail views as needed. Do not invent missing values.

## Task B — authorization queue
Using the same skill, return only patients whose `authorization_required` is `Yes` and `authorization_status` is either `Pending`, `Denied`, or `Not Started`, including patient ID, name, payer, status, drug, and source URL.

## Task C — exception handling
Identify any records missing a payer. Distinguish a blank field from a website extraction failure.

## Task D — source traceability
Explain how to reproduce the extraction, how pagination is handled, and how duplicate display names are distinguished.

Outputs must include counts, unique IDs, and a validation summary. You may use browser automation or inspect publicly requested data assets.
