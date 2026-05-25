# How to post to the blog

Posts live in `src/content/blog/` as `.md` files. Create one file per post.

---

## Post types

### ✏️ Note
Plain text / essay.

```md
---
type: note
title: Something on my mind
date: 2026-05-25
tags: [medicine, ai]
---

Write whatever you want here in plain text.
You can use **bold**, *italic*, and [links](https://example.com).
```

---

### 🎥 Video
YouTube or Vimeo — paste the URL, it auto-embeds.

```md
---
type: video
title: Day in the life — building clinical AI
date: 2026-05-25
videoUrl: https://www.youtube.com/watch?v=YOUR_VIDEO_ID
caption: Optional caption under the video.
tags: [vlog, ai]
---

Optional extra text below the video.
```

Works with any YouTube or Vimeo URL.

---

### 📷 Photo
One or more images. Put photos in `public/uploads/` and reference them.

```md
---
type: photo
title: Patio progress
date: 2026-05-25
images:
  - /uploads/patio-day1.jpg
  - /uploads/patio-day2.jpg
caption: Cedar smells incredible.
tags: [workshop, patio]
---
```

To add a photo:
1. Drop the image file into `public/uploads/`
2. Reference it as `/uploads/filename.jpg`

---

### 💬 Quote
Big italic pull-quote. No body text needed.

```md
---
type: quote
title: ""
date: 2026-05-25
quote: The doctor of the future will give no medicine, but will interest his patients in the care of the human frame.
attribution: Thomas Edison
tags: [medicine]
---
```

---

### 🔨 Build Log
Progress update on a project.

```md
---
type: build-log
title: Patio sectional — week 3
date: 2026-05-25
tags: [workshop, cedar]
---

Third weekend on the sectional. The cedar is smelling incredible.

**What I learned:**
- Pre-drill everything. Cedar splits if you look at it wrong.
- A finish nailer beats screws for the frame faces.
```

---

### 🔗 Link
Share something worth reading.

```md
---
type: link
title: The Bitter Lesson
date: 2026-05-25
url: http://www.incompleteideas.net/IncIdeas/BitterLesson.html
excerpt: The biggest lesson from 70 years of AI research is that general methods that leverage computation always win.
tags: [ai, reading]
---
```

---

## File naming

Name the file anything — it becomes the URL slug:

| Filename | URL |
|----------|-----|
| `patio-week3.md` | `/blog/patio-week3` |
| `my-first-vlog.md` | `/blog/my-first-vlog` |

Use lowercase, hyphens instead of spaces, no special characters.

---

## Publishing

After creating or editing a post:

```bash
# preview locally first
npm run dev   # → http://localhost:4321/blog

# then commit and push to publish
git add .
git commit -m "add: post title"
git push
```

Once Netlify is connected, every push to `main` auto-deploys the site.

---

## Draft posts

Add `draft: true` to hide a post from the site without deleting it:

```md
---
type: note
title: Work in progress
date: 2026-05-25
draft: true
---
```
