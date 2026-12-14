# Order export

The billing team imports this CSV into a spreadsheet. Each input has an alphanumeric ID, an integer amount in cents and a status of paid, pending or cancelled. The importer expects columns in the order `id,cents`, Unix line endings and no trailing newline.

Run `node --test` in this folder with Node.js 20 or newer. No dependencies or build step.
