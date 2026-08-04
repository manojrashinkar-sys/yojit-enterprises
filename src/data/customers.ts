/**
 * ---------------------------------------------------------------------------
 * CUSTOMER & INDUSTRY LOGOS
 * ---------------------------------------------------------------------------
 * Reproduced from page 11 of the supplied brochure ("OUR CUSTOMERS").
 *
 * ⚠️  READ BEFORE PUBLISHING
 *
 * Every logo below is a THIRD-PARTY REGISTERED TRADEMARK owned by the company
 * it identifies — not by Yojit Enterprises. Printing a logo in a brochure and
 * publishing it on a public website are different acts, and the second one
 * usually needs permission.
 *
 * Yojit Enterprises should obtain WRITTEN PERMISSION from each brand before
 * this section goes live. Practical options:
 *
 *   1. Permission for all brands  → set `customerLogosVisibleUntil` to `null`
 *      in `src/config/site.ts` to remove the expiry.
 *   2. Permission for some brands → delete the other entries from the array
 *      below. The grid reflows automatically; nothing else needs editing.
 *   3. No permission yet          → set `featureFlags.showCustomerLogos` to
 *      `false`. The whole section disappears cleanly and the homepage still
 *      reads correctly.
 *
 * ⏳ THIS SECTION IS CURRENTLY ON A TIMER. `customerLogosVisibleUntil` in
 * `src/config/site.ts` holds a deadline, after which the grid hides itself
 * automatically — no redeploy needed. Nothing here has to be remembered; if the
 * date passes without a decision, the logos come down on their own.
 *
 * The section heading is deliberately neutral ("Customers & Industry
 * Associations"). No endorsement, testimonial, quote or performance claim is
 * attached to any logo anywhere on this website, and none should be added
 * without that company's written approval.
 */

export interface CustomerLogo {
  /** Company name — used as the accessible label and alt text. */
  name: string;
  src: string;
  width: number;
  height: number;
}

export const customerLogos: CustomerLogo[] = [
  { name: "Amul", src: "/images/customers/amul.webp", width: 241, height: 83 },
  { name: "Mother Dairy", src: "/images/customers/mother-dairy.webp", width: 201, height: 166 },
  { name: "Rufil", src: "/images/customers/rufil.webp", width: 188, height: 172 },
  { name: "Cream Bell", src: "/images/customers/cream-bell.webp", width: 197, height: 179 },
  { name: "Prabhat", src: "/images/customers/prabhat.webp", width: 262, height: 183 },
  { name: "Dairy Power", src: "/images/customers/dairy-power.webp", width: 225, height: 180 },
  { name: "Bossqueen", src: "/images/customers/bossqueen.webp", width: 177, height: 181 },
  { name: "GOMA", src: "/images/customers/goma.webp", width: 212, height: 65 },
  { name: "Kelvion", src: "/images/customers/kelvion.webp", width: 224, height: 108 },
  { name: "Yashwant", src: "/images/customers/yashwant.webp", width: 171, height: 170 },
  { name: "Anik", src: "/images/customers/anik.webp", width: 188, height: 113 },
  { name: "Daivatam", src: "/images/customers/daivatam.webp", width: 249, height: 126 },
  { name: "OMFED", src: "/images/customers/omfed.webp", width: 200, height: 117 },
  { name: "Lactalis India", src: "/images/customers/lactalis-india.webp", width: 266, height: 90 },
  { name: "Govind Milk & Milk Products", src: "/images/customers/govind-milk.webp", width: 183, height: 115 },
  { name: "Gokul", src: "/images/customers/gokul.webp", width: 212, height: 147 },
  { name: "Warana", src: "/images/customers/warana.webp", width: 264, height: 164 },
  { name: "Dilicia", src: "/images/customers/dilicia.webp", width: 189, height: 211 },
  { name: "Krishna Milk", src: "/images/customers/krishna-milk.webp", width: 187, height: 117 },
  { name: "Shivprasad Dairy Foods", src: "/images/customers/shivprasad-dairy-foods.webp", width: 157, height: 76 },
  { name: "Hamba", src: "/images/customers/hamba.webp", width: 276, height: 192 },
  { name: "Nandini", src: "/images/customers/nandini.webp", width: 192, height: 123 },
  { name: "Dairylane", src: "/images/customers/dairylane.webp", width: 277, height: 175 },
  { name: "Odisha Dairy", src: "/images/customers/odisha-dairy.webp", width: 173, height: 175 },
  { name: "Mauli Milk", src: "/images/customers/mauli-milk.webp", width: 242, height: 186 },
  { name: "Real Dairy", src: "/images/customers/real-dairy.webp", width: 114, height: 95 },
  { name: "Nature Delight", src: "/images/customers/nature-delight.webp", width: 221, height: 169 },
  { name: "Granaducas", src: "/images/customers/granaducas.webp", width: 278, height: 193 },
  { name: "Patanjali", src: "/images/customers/patanjali.webp", width: 272, height: 120 },
  { name: "iD Fresh Food", src: "/images/customers/id-fresh.webp", width: 277, height: 186 },
];
