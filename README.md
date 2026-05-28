# Jutan Sir Computer Home Tuition — Website

A premium, bilingual (English + Bengali), mobile-responsive static website for **Jutan Sir Computer Home Tuition**, serving students in Teliamura and nearby areas of Tripura, India.

---

## 📁 File Structure

```
jutan-sir-tuition/
├── index.html       ← Main website page
├── style.css        ← All styles & responsive layout
├── script.js        ← Language switcher, animations, interactions
├── 404.html         ← Custom 404 error page
├── robots.txt       ← SEO crawler instructions
├── sitemap.xml      ← XML sitemap for search engines
└── README.md        ← This file
```

---

## 🚀 How to Deploy on GitHub Pages (Free)

### Step 1: Create a GitHub Account
- Go to [https://github.com](https://github.com)
- Sign up for a free account

### Step 2: Create a New Repository
- Click the **+** button → **New repository**
- Name it: `computer-home-tuition` (or any name you prefer)
- Set it to **Public**
- Click **Create repository**

### Step 3: Upload All Files
- On your new repository page, click **Add file** → **Upload files**
- Drag and drop ALL 7 files:
  - `index.html`
  - `style.css`
  - `script.js`
  - `404.html`
  - `robots.txt`
  - `sitemap.xml`
  - `README.md`
- Click **Commit changes**

### Step 4: Enable GitHub Pages
- Go to **Settings** tab of your repository
- Scroll down to **Pages** section (left sidebar)
- Under **Source**, select **Deploy from a branch**
- Select branch: **main**
- Select folder: **/ (root)**
- Click **Save**

### Step 5: Your Website is Live!
- Wait 2–3 minutes
- Your website will be live at:
  ```
  https://yourusername.github.io/computer-home-tuition/
  ```
- Replace `yourusername` with your actual GitHub username
- Replace `computer-home-tuition` with your actual repository name

---

## ✏️ How to Edit Content

### Change Phone / WhatsApp Number
Search for `9089500240` in **index.html** and **script.js** and replace with your new number.

Also update the WhatsApp link format:
```
https://wa.me/91XXXXXXXXXX?text=...
```
Replace `91XXXXXXXXXX` with your country code + number.

### Change Text Content
All English and Bengali text is in **script.js** inside the `translations` object:
```javascript
const translations = {
  en: {
    heroTitle: "Learn Computer From Your Home",
    ...
  },
  bn: {
    heroTitle: "এখন নিজের বাড়িতে বসেই কম্পিউটার শিক্ষা",
    ...
  }
};
```
Edit any value to update the website text.

### Change Colors
Open **style.css** and find the `:root` section at the top:
```css
:root {
  --navy: #071B3A;
  --royal: #155EEF;
  --orange: #F97316;
  --yellow: #FACC15;
}
```
Change any color value to update the whole website.

### Add Images
To add a real photo of Jutan Sir or the tuition setup:
1. Upload the image to your GitHub repository
2. In `index.html`, find the `about-avatar` div and replace the emoji with:
   ```html
   <img src="your-photo.jpg" alt="Jutan Sir" style="width:100%;border-radius:50%;">
   ```

### Update Sitemap After Publishing
Open **sitemap.xml** and replace:
```
https://yourusername.github.io/your-repository-name/
```
with your actual GitHub Pages URL.

Also update **robots.txt** — the Sitemap line.

---

## 📱 Features

- ✅ Bilingual: English + Bengali with localStorage preference
- ✅ Mobile-responsive (mobile-first design)
- ✅ Sticky header with blur effect
- ✅ Smooth scroll navigation
- ✅ Scroll reveal animations
- ✅ FAQ accordion
- ✅ Expandable schools list
- ✅ Floating WhatsApp button with pulse animation
- ✅ Back-to-top button
- ✅ Premium hero section with animated floating cards
- ✅ SEO optimized (meta tags, schema markup, local keywords)
- ✅ Custom 404 page
- ✅ XML Sitemap & robots.txt
- ✅ No external dependencies (works offline)
- ✅ Fast loading — pure HTML/CSS/JS

---

## 🔍 SEO Keywords Covered

- Computer Home Tuition in Teliamura
- Computer Tutor in Teliamura
- ICT Syllabus Home Tuition
- MS Office Training in Teliamura
- Python Basics Tutor
- AI Tools for Students
- Computer Home Tuition in Agartala
- বাড়িতে কম্পিউটার শেখানো
- স্কুল কম্পিউটার টিউশন

---

## 📞 Business Contact

**WhatsApp:** 9089500240  
**Location:** Teliamura & Nearby Areas, Agartala Selected Areas  
**WhatsApp Link:** https://wa.me/919089500240

---

## ⚠️ Disclaimer Note

School names mentioned on the website are for local area coverage indication only. This is an independent tuition service with no official affiliation to any school.

---

*Built with pure HTML, CSS & JavaScript. Hosted free on GitHub Pages.*
