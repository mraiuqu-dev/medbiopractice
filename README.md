# First Year Medicine — Biology Quiz Bank (2026–2027)

A fast, zero-backend interactive quiz bank aligned to the **2026–2027 Medical Biology Syllabus** (32 active lecture sections · 741 multiple-choice questions with explanations).

## Features
- **Sectioned by Official Syllabus Lesson Name & Department** (Microbiology & Immunology, Clinical Physiology, Genetics Medicine, Clinical Anatomy)
- **Instant Answer + Explanation** the moment a student picks an option, with live **Correct / Mistakes / Accuracy %** counters
- **One-Click "Retake Mistakes Only"** at the end of every lecture and right from each lecture card, plus a global **All Mistakes Bank**
- **Device-Saved Progress (`localStorage`)** — every student's progress stays saved privately on their own phone, iPad, or laptop (no login required), with JSON backup/restore
- **Dark / Light Mode**, **Flagged Questions Deck**, **Shuffle Order**, and **Keyboard Shortcuts** (`A–D`, `←/→`, `F`)
- **CPIT110 Self-Learn** — the supplied English study guides are available page by page, followed by general and exam-style chapter quizzes. The Arabic control translates navigation, not the guide pages; guide progress is saved separately from earlier slide-summary progress.

## Medical Biology Exam Practice
- The Medical Biology chooser keeps the existing **General Practice** bank separate from the gold-highlighted **Recommended Exam Practice** bank.
- Recommended practice contains 1,440 questions across 38 in-scope lectures, with two routes: 24 mixed modules covering every question once (60 questions per 80-minute module), or a lecture picker that quizzes one selected lecture.
- Every recommended question is labeled and color-coded as **Slide MCQ**, **Doctor Example**, or **Past Paper**. Slide numbers appear in the quiz when mapped. The readable source bank is `lecture_mcq_bank.txt`; the site loads `data/medbio-generated.js`.
- Module timers, practice position, and answers are saved locally in the browser, so a timed module can be resumed. The chooser also links to the Medical Biology slide-summary Drive folder.

## Free Launch on GitHub Pages (2 Minutes)
1. Create a new **public** GitHub repository (for example: `medbio-quizbank`).
2. Upload all extracted files (`index.html`, `styles.css`, `app.js`, `README.md`, and the `data/` folder containing `lectures.js`) to the root of the repository — or push via terminal:
   ```bash
   cd medbio-quizbank-site
   git init
   git add .
   git commit -m "Launch MedBio Quiz Bank (L01-L35)"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` · Folder: `/ (root)` → Click **Save**
4. Your free live link (`https://<your-username>.github.io/<repo-name>/`) will go live within ~1 minute!

## Adding Future Lectures Later (L34, L36–L44)
All questions live in `data/lectures.js`. To add a new lecture later:
1. Open `data/lectures.js` and add a new object to the `lectures` array following this exact format:
   ```json
   {
     "id": "l34",
     "code": "L34",
     "week": "W11",
     "department": "Microbiology & Immunology",
     "title": "Growth & Nutrition",
     "subtitle": "Bacterial growth curve, nutritional requirements & culture media",
     "tag": "",
     "questions": [
       {
         "id": "l34_q1",
         "num": 1,
         "q": "Question text here?",
         "options": ["Option A", "Option B", "Option C", "Option D"],
         "answer": 1,
         "explanation": "Short explanation here."
       }
     ]
   }
   ```
2. Remove that lecture's entry from the `upcoming` array at the bottom of `data/lectures.js`.
3. Commit and push — existing students' saved progress for L01–L35 stays completely intact!
