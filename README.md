# KVS Circulars — ZIET Mumbai

A public, read-only circular discovery portal hosted on GitHub Pages. Circular records are read from the designated Google Sheets CSV export; the website itself is hosted on GitHub Pages.

## Data source

The portal currently reads the first worksheet (gid=0) from the shared KVS circular register:
https://docs.google.com/spreadsheets/d/1G7Cxnuz28rDpXmOMxAqUDXu-JxmlQXrHIc1k0W-60Z4/edit

For the website to read the sheet, its data must be accessible as CSV to public visitors. Set **Share → General access → Anyone with the link → Viewer**, or publish the relevant worksheet using **File → Share → Publish to web → Comma-separated values (.csv)**. Avoid publishing confidential or personal information. If the sheet has multiple tabs, the portal currently reads the first tab (gid=0).

## Expected column headings

The portal recognizes these headings (common alternatives are also supported):
- Date
- Circular No
- Subject
- Category (optional; the portal can classify automatically)
- Issuing Authority
- Summary
- Document URL
- Deadline
- Priority

Category can be left blank; keyword classification groups circulars into subject-wise sections. The actual sheet headings should be checked against these fields during the first live test.

## PDFs

PDF links can be added in the **Document URL** column. The PDFs may be stored in a public GitHub repository folder such as `circulars/`, or at another publicly accessible official URL. Only link documents approved for public access.

## Website

GitHub Pages URL: https://taprimaryzietmumbai-kjrd.github.io/KVS-CIRCULARS/

## GitHub-only alternative

The repository contains `data/circulars.csv` as an optional local register template and `circulars/` for PDF storage. The current portal source is the Google Sheets CSV export configured in `index.html`.
