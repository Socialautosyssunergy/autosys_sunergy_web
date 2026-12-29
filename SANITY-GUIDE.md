# Sanity Guide — Autosys Sunergy Website

Website ka content (Services, Products, Blog, Photos/Videos) Sanity Studio se
badla ja sakta hai. Code chhoone ki zaroorat nahi hai.

## Studio kholein

1. Website ke address ke aage `/studio` lagakar kholein
   (jaise `website-address/studio`).
2. Apne diye gaye login se sign in karein.
3. Left side mein 5 section dikhenge:
   **Services · Products · Blog Posts · Projects · Site Media**

## Sabse zaroori baatein (pehle ye padhein)

- **Publish dabana zaroori hai.** Sirf likhne se website par kuch nahi
  badlega. Har change ke baad neeche **Publish** button dabayein.
- **Draft = website par nahi dikhega.** Publish karne ke baad hi dikhega.
- **Active OFF = website se hata diya.** Delete karne ki zaroorat nahi;
  Active band karke Publish kar dein, item gayab ho jayega. Wapas laana ho
  to Active ON karke Publish kar dein.
- **Order:** chhota number = pehle dikhega (0, 1, 2...).
- **Slug (URL) ek baar banne ke baad na badlein** — purana link toot jayega.
  Title/Name likhkar Slug ke paas **Generate** dabayein, bas.
- **Jab tak Sanity mein koi Service/Product publish nahi hai, website apna
  purana (static) data dikhati rahegi.** Pehli Service publish karte hi
  Services page Sanity wali list dikhayega — isliye pehle saari services
  add karke phir ek-ek karke publish karein, warna page par sirf wahi
  ek service dikhegi. Products ke saath bhi yahi hai.
- Sirf **confirm jaankari** likhein. Price, saving ya payback ka pakka
  number tabhi likhein jab woh publish karna pakka ho.

---

## 1. Service add / edit karna

**Services → upar "+" (Create) → Service**

| Field | Kya bharein |
|---|---|
| Title | Service ka naam |
| Slug | Generate dabayein |
| Category | Industrial / Commercial / Trading — ek chunein |
| Description | Service kya hai, kis ke liye hai (2–4 line) |
| Process Steps | "Add item" karke har step: Title + chaahein to detail |
| Image | Real photo upload karein + Alt Text (photo mein kya hai) |
| Video File / Video URL | Video file upload karein **ya** YouTube link — ek hi kaafi hai |
| FAQs | Sawaal-jawaab add karein. Khaali chhoda to website ke standard FAQs dikhenge |
| CTA Button Text / Link | Button par kya likha ho aur kahan le jaye (`/contact` ya pura `https://` link). Khaali chhoda to standard enquiry button aayega |
| Order | Chhota number = pehle |
| Active | ON rakhein |

Phir **Publish** dabayein. Edit karna ho to Services list mein usi service
par click karein, badlein, phir Publish karein.

Note: Industrial services "Industrial" tab mein, Commercial services
"Commercial" aur "Corporate" dono tab mein, aur Trading services page par
alag "Trading / Dealer Supply" section mein dikhti hain.

## 2. Product add / edit karna

**Products → upar "+" (Create) → Product**

| Field | Kya bharein |
|---|---|
| Product Name | Product ka naam |
| Slug | Generate dabayein |
| Brand | Jaise Novasys, Microtek |
| Category | Solar Panels / Inverters / GI Structure / Batteries / Accessories / Monitoring |
| Description | Product kya hai, kis kaam aata hai |
| Specs | "Add item" karke har spec: Label (jaise Capacity) + Value (jaise 550W) |
| Image | Real product photo + Alt Text |
| Video File / Video URL | Ek hi kaafi hai |
| Price Mode | **"Price on request" hi rakhein** (default). Rate enquiry par confirm hota hai |
| Price (₹) | Sirf tab dikhega jab Price Mode = "Show price" ho. Rate publish karna pakka ho tabhi bharein |
| Dealer Enquiry Button Text / Link | Khaali chhoda to WhatsApp rate/stock button aayega |
| Order / Active | Upar wale rule se |

Phir **Publish** dabayein.

## 3. Blog post add / edit karna

**Blog Posts → All Blog Posts → "+" (Create)**

1. Title likhein, Slug Generate karein.
2. Excerpt = 1–2 line ka summary.
3. Cover Image + Alt Text lagayein.
4. Content mein pura article likhein.
5. Author ka naam aur Category chunein.
   - Nayi category chahiye to pehle **Blog Posts → Blog Categories** mein
     category banakar Publish karein, phir post mein chunein.
6. **Publish** dabayein.

## 4. Photo / Video (Site Media) add karna

**Site Media → "+" (Create)**

1. Title likhein (photo/video kya hai).
2. Key: Generate dabayein (jaise `gallery-industrial-rooftop`).
3. Category chunein: gallery / hero / services / products / projects / team.
4. Image upload karein + Alt Text, **ya** Video file upload karein.
5. **Demo / placeholder media:** real photo hai to ye **OFF** rakhein.
   Demo photo hai to ON rakhein — website par DEMO badge dikhega.
6. **Publish** dabayein.

Service/Product ki apni photo usi Service/Product ke Image field mein
lagayein (upar dekhein). Site Media baaki jagah ki photos ke liye hai.

## 5. Projects

**Projects → "+" (Create)** — Title, Slug, Description, Image/Video,
Order, Active bharkar Publish karein. Sirf real, confirm project hi add
karein.

> Note: Website ka Projects page abhi purane (static) data par hai.
> Yahan add kiye project abhi website par nahi dikhenge — ye section
> content taiyaar rakhne ke liye hai. Page ko Sanity se jodna ho to
> Midgrow team ko batayein.

---

## Publish karne se pehle checklist

- [ ] Title/Name sahi hai, Slug Generate kiya hai
- [ ] Category sahi chuni hai
- [ ] Photo real hai aur Alt Text likha hai (photo nahi hai to khaali —
      website demo image dikhayegi, DEMO badge ke saath)
- [ ] Price Mode "Price on request" hai (jab tak rate publish pakka na ho)
- [ ] Active ON hai, Order set hai
- [ ] **Publish** dabaya hai

## Kuch galat ho jaye to?

- Item website se turant hatana hai → us item ko kholein, **Active OFF**
  karein, **Publish** karein. Delete mat karein.
- Galti se publish ho gaya → sahi karke dobara Publish karein, website
  updated dikhayegi.
- Samajh na aaye to Midgrow team se poochh lein — galat price ya galat
  jaankari publish karne se behtar hai pehle confirm karna.
