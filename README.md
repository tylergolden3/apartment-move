# Moving Sale

A small static catalogue. Visitors tick the pieces they like and send one WhatsApp message asking if they are still available. English and Hebrew are shown together on one page. No build step, no backend.

## Files

- `index.html` : the page (layout, styles, behaviour)
- `items.js` : the catalogue data, the only file that changes when stock changes
- `images/` : the photos

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New Project and import the repository.
3. Framework preset: Other. Leave build command and output directory empty. Deploy.

Every push to the main branch redeploys the site.

## Mark items sold from the Google Sheet

When `statusSheet` at the top of `items.js` holds the link to the published "Site status" tab, the site reads availability from the sheet every time it loads. Change the Status cell of an item on the Sell tab to Sold, Reserved or Not Available and the site follows within a few minutes, with nothing to upload. Not Available shows as sold. If the sheet can't be reached, the site uses the `status` values in `items.js`.

To get the link: in the sheet choose File, Share, Publish to web, pick the "Site status" tab and "Comma-separated values (.csv)", publish, and paste the link into `statusSheet`.

## Update the catalogue

Open `items.js` and edit the item.

- Mark as sold: change `status: "available"` to `status: "sold"`. The card greys out, gets a Sold badge and can no longer be selected.
- Hold for someone: `status: "reserved"`.
- Change a price: edit `price`.
- Hide the "new" price note: delete the `paid` line.
- Add or swap a photo: put the file in `images/` and list it in `images: ["images/your-file.jpg"]`. List several files to get a swipeable gallery, the first one is the main photo. An empty list `[]` shows a "Photo on request" tile.
- Add an item: copy an existing block, give it a new `id`, set its `category`, and fill in both languages.
- Categories: the filter buttons come from the `categories` list at the top of `items.js`. Rename one there, or add a new one and use its `id` on the items. The second dropdown filters by availability: `available` items count as available, `reserved` and `sold` as not available.

## Views

Visitors can switch between three views with the toggle next to the filters. Details shows full cards with descriptions. Gallery shows small photo tiles, and opening a tile shows one piece per screen that can be swiped or stepped through with the arrows. Carousel shows the full cards in one row that scrolls sideways. The choice is remembered on the visitor's device.

The intro text and the three "How this works" steps are plain HTML near the top of `index.html`.

The WhatsApp number is the `whatsapp` value at the top of `items.js`, digits only with country code.

The page carries a `noindex` tag so search engines do not list it. Remove that line in `index.html` if you want it to be found.
