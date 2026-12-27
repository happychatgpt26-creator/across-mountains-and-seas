# How to check a blank PDF before sharing it

A volunteer fills a form to test it, saves it, and later sees two files with almost identical names. Which one is the safe starting point for the next team? A filename is a weak signal. For our [school gift drive worksheet](README.md), we can check what the file actually contains.

## Start with the unit

The worksheet records a batch of packs. The planning row needs one number. So does the row for confirmed distribution. Neither step requires a name, phone number, student ID or signature in this file.

There is a second choice that matters. A blank means **unknown**. A zero means **someone confirmed zero**. Pre-filling numeric fields with zeros would erase that distinction before a volunteer had even opened the sheet.

## Check two views of the form

This PDF has a single page and a flat set of form fields. Its field list is what a script reads. A widget is the control a reader sees on a page. The two should agree. A screenshot alone cannot tell us what a form reader will extract.

The following Python check expects nine blank text controls, three unchecked boxes and a description for every field. It prints the field name on failure so a private value stays out of the log.

Download the [original blank worksheet](School-Gift-Drive-Worksheet.pdf), put it next to the script and run the script from that folder. We tested it with Python 3.12 and pypdf 6.21.4. In a fresh virtual environment you can install that version with `python -m pip install pypdf==6.21.4`.

```python
from pypdf import PdfReader

pdf = PdfReader("School-Gift-Drive-Worksheet.pdf")
boxes = {"proof", "repeat", "prior"}
text_fields = {
    "batch", "cutoff", "role", "planned", "shipped",
    "received", "distributed", "priorCount", "new",
}
fields = pdf.get_fields() or {}
if len(pdf.pages) != 1 or set(fields) != boxes | text_fields:
    raise ValueError("Unexpected page or field layout")

widgets = [
    ref.get_object() for ref in pdf.pages[0]["/Annots"]
    if ref.get_object().get("/Subtype") == "/Widget"
]
if len(widgets) != len(fields) or {w.get("/T") for w in widgets} != set(fields):
    raise ValueError("Review the visible form controls")

for w in widgets:
    key = w["/T"]
    field = fields[key]
    empty = "/Off" if key in boxes else ""
    if field.get("/V") != empty or w.get("/V") != empty:
        raise ValueError(f"Nonblank control: {key}")
    if not field.get("/TU"):
        raise ValueError(f"Missing field description: {key}")

print("12 blank controls with descriptions")
```

## Try a failure on purpose

1. Run the check on the blank download. It should report 12 blank controls with descriptions.
2. In a separate test folder, make another copy with the same filename. Enter the word **TESTONLY** in the batch code field and save the copy.
3. Run the script in the test folder. It should stop at the batch field. Keep test files separate from the version you share.

We ran both checks. The blank file passed and a filled test copy stopped at the batch field. We also reopened a filled copy and checked the page visually to catch clipped values or missing marks.

## Where the check stops

The script relies on this template's flat field layout. A PDF with nested fields or several widgets per field needs different handling. A passing result cannot rule out identifying text in the page itself, images, attachments, annotations, metadata or earlier revisions. It cannot verify deliveries either.

For a release, generate a fresh blank version from the template source. Inspect it in a PDF reader, check print preview and keep working records private. Never upload a filled copy to a public issue to ask for debugging help.

Prepared with AI assistance by the volunteers at Across Mountains & Seas. [Back to the blank template](README.md)
