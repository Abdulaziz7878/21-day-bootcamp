## 21 Day Bootcamp – Web Platform

This project is a Vite + React single-page application that acts as the main system for the **21 Day Bootcamp**. It organises the 21 days of learning, provides reflection space, and tracks progress in the browser.

### How to run the project

1. Open a terminal in the project folder:
   - Path: `21 DAY/21-day-bootcamp`
2. Install dependencies (already done once, but safe to repeat):

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the URL that appears in the terminal (usually `http://localhost:5173`).

### Main routes/pages

- **Home** (`/`): Overview of the bootcamp and what the platform does.
- **Curriculum** (`/curriculum`): List of all 21 days with titles and descriptions.
- **Day detail** (`/day/:dayId`): For example `/day/1`. Shows the focus for the day, space for reflection, and a placeholder for the PDF.
- **My Progress** (`/dashboard`): Shows overall completion percentage, completed vs remaining days, and a quick list of all days.
- **Instructor** (`/instructor`): Information about Dr. Daniel Digafie with a placeholder area for a photo.
- **Pricing & Scholarships** (`/pricing`): Standard tuition and scholarship information.
- **FAQ** (`/faq`): Common questions and answers about the bootcamp.
- **Contact & Applications** (`/contact`): A placeholder form plus space to show official contact details.

### How progress and reflections are stored

- Progress (which days are completed) and daily reflections are stored in **`localStorage`** in the browser.
- This means:
  - The data is saved on that device only.
  - Clearing the browser storage or using another device will reset the progress.

You can change this later to use a real backend or database if needed.

### Connecting your 21 PDF materials

The file `src/data/bootcampData.js` contains an array called `days` with 21 entries. Each day has:

- `id` / `number`: the day number (1–21)
- `title`: title for the day
- `description`: short description of the focus for the day
- `pdfLabel`: text to show for the PDF link
- `pdfUrl`: currently `null`

To attach your real PDFs once they are uploaded somewhere:

1. Open `src/data/bootcampData.js`.
2. For a given day, set `pdfUrl` to the correct link, for example:

```js
pdfUrl: 'https://your-domain.com/materials/day-1.pdf'
```

3. Save the file and restart `npm run dev` if needed.
4. On the **Day Detail** page, the link will appear under “Today’s material”.

If you host PDFs inside this project (for example in `public/materials`), you can link them like:

```js
pdfUrl: '/materials/day-1.pdf'
```

### Adding your real contact and application information

Go to `src/pages/Contact.jsx` and update:

- The example email (`info@21daybootcamp.com`)
- The example phone/WhatsApp number (`+251 9XX XXX XXX`)
- Any text describing how to apply (for example link to a Google Form).

You can also replace the placeholder form submission behaviour with a real integration (email service, API, or form tool).

### Adding testimonials and success stories

When you have real testimonials:

1. Create a new section on the **Home** page or a new page under `src/pages` (for example `Testimonials.jsx`).
2. Add an array of testimonial objects (name, role, quote) and map over them to display cards.
3. Link that page from the navigation if you want it visible in the top menu.

### Updating branding (logo, colours, wording)

- **Logo**: Replace the text-based logo in `src/App.jsx` with your real logo (for example an image in `src/assets`).
- **Colours and styles**:
  - Global theme variables are in `src/index.css` under `:root` (e.g. `--color-primary`).
  - Layout and component styling is in `src/App.css`.
- **Text content**:
  - Home page text is in `src/pages/Home.jsx`.
  - Instructor bio is in `src/pages/Instructor.jsx`.
  - Pricing details are in `src/pages/Pricing.jsx`.
  - FAQ items are in `src/pages/Faq.jsx`.

You can safely edit these files to match your exact messaging.

### Building for deployment

To create a production build (for hosting on Netlify, Vercel, or any static hosting):

```bash
npm run build
```

This creates a `dist` folder. Deploy the contents of `dist` to your hosting provider.


