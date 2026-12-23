# KVS Circulars — ZIET Mumbai

A public, read-only circular discovery portal hosted entirely on GitHub Pages.

## How it works

- The website is `index.html`.
- Circular records are maintained in `data/circulars.csv`.
- PDF circulars can be stored in the repository under `circulars/`.
- The portal reads the CSV register directly from this repository.
- Circulars are automatically grouped into subject-wise sections using keyword classification.
- Visitors can search, filter by category/year, open circular PDFs and print the register.

## Add a circular

1. Open `data/circulars.csv` in this repository.
2. Choose the pencil (Edit this file) option.
3. Add one new row beneath the header, keeping the same column order:
   `Date,Circular No,Subject,Category,Issuing Authority,Summary,Document URL,Deadline,Priority`
4. If the PDF is to be stored here, upload it to the `circulars/` folder and use its public GitHub Pages URL in the Document URL column. For example:
   `https://taprimaryzietmumbai-kjrd.github.io/KVS-CIRCULARS/circulars/example.pdf`
5. Commit the changes. The portal will show the updated record after the site refreshes.

Use ISO dates such as `2026-12-23`. For fields containing commas, enclose the value in double quotes. Category may be left blank; the portal will classify the circular from its subject and summary. The public portal is read-only; repository write access is required to add or change records.

## Publish with GitHub Pages

In repository **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.

Expected website URL: https://taprimaryzietmumbai-kjrd.github.io/KVS-CIRCULARS/

## Important

This is a public portal. Do not upload confidential, personal, restricted or non-public circulars. GitHub repository and Pages file-size limits apply; keep PDFs reasonably sized.
