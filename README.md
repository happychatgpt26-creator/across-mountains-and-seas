# Across Mountains & Seas · Wish pack tracker

What should a progress bar do when a payment succeeds? Ours stays still.

This small, dependency-free JavaScript example shows how to present a dated count against four **cumulative** goals. It comes from a question we faced at [Across Mountains & Seas (山海相连)](https://lumenbridge.org/#progress), a volunteer project working with rural mountain schools in China and Southeast Asia.

## For volunteer coordinators

[School gift drive worksheet](school-gift-drive/) · A free, fillable PDF and plain text copy for tracking school receipts, distribution and repeat updates without listing children's names.

[Learn More](https://lumenbridge.org/) · [Watch the 22-second film with English captions](https://www.youtube.com/shorts/_WHxYwH1Rd4)

## Try it offline

Download the files together and open **index.html** in a browser. Choose a test case or type a whole number of packs. No build step, sign-in, network request or live project update is involved. To run the checks with Node.js, use `node test.cjs`.

| Example input | Next goal | What to look for |
| ---: | ---: | --- |
| 2,056 | 5,000 | 41.12% and 2,944 packs remaining |
| 4,999 | 5,000 | One pack left before the first milestone |
| 5,000 | 10,000 | The percentage falls to 50%. The total stays visible. |
| 99,999 | 100,000 | Rounding to two decimals would show 100%. Say “1 pack left” instead. |
| 100,001 | All reached | Preserve the extra pack in the total. |

Only the first row is a project record. The others are hypothetical test inputs. The tests check every whole count from 0 through 100,001 and reject malformed inputs.

## Three interface decisions

1. Use **whole packs** to choose the next target before formatting percentages. A rounded label cannot establish completion.
2. Show the absolute count and most recent milestone beside the bar. The bar can get shorter when a target changes.
3. Keep the date and source visible. A calculation can check the arithmetic, but cannot confirm the underlying deliveries.

[Read the worked JavaScript example on Hashnode](https://acrossmountainsandseas.hashnode.dev/christmas-wish-pack-tracker-javascript).

## What the record covers

The team's December 25, 2026 record shows **2,056 Christmas wish packs fulfilled in prior drives**. That total has not been independently verified. One child can have multiple wishes. Registrations, sample cards, pledges and payments do not increase this count.

Children write wishes on paper. Local teachers confirm what is needed and in what quantities. Volunteers buy supplies in batches with no commercial markup and arrange delivery directly to schools. A school receipt confirms arrival. Distribution to children requires a separate check.

A programmer and fellow volunteers run this independent, non-commercial initiative in their spare time. The group has no registered tax-exempt charity or US 501(c)(3) status.

This repository contains an educational example prepared with AI assistance. It includes no production code, transaction records, school lists or personal details. Please use invented data if you share a test case.
