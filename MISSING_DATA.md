# Missing Portfolio Data

The following fields do not exist in the current codebase and were intentionally left empty in [src/data/site-data.js](src/data/site-data.js) so no information is invented.

## Owner / Profile
- **`owner.avatar`** — Profile photo/headshot (if you want one displayed).
- **`owner.resumeUrl`** — Downloadable resume PDF (place inside `public/`).
- **`toolsAndTechnologies`** — Specific languages, frameworks, and design tools you use (e.g., HTML, CSS, JavaScript, React, Figma).

## Projects (all 3 entries)
For each of **Resume Website**, **Answer.ai – Study App**, and **3D Website**:
- **`tech`** — Array of technologies/tools actually used in that project.
- **`image`** — Real screenshot or preview image (e.g., `/projects/<name>.webp`).
- **`liveDemoUrl`** — Live deployed URL.
- **`viewProjectUrl`** — GitHub repository or case-study URL.

## Education & Experience Timelines
- **`education[].period`** — Start/completion years for 10th Grade, 12th Grade, and BCA.
- **`experience[0].period`** — Start/end dates for the Infosys Internship.
- **`experience[0].description`** — Short factual summary of what you built/learned during the Infosys Internship.
- **`certifications[0].date`** — Issue date of the Infosys Internship Certificate.

## Empty Sections (No Existing Data)
- **`achievements`** — Empty array (`[]`). Add real awards, hackathon placements, or academic honors if desired.
- **`testimonials`** — Empty array (`[]`). Add real quotes from mentors, teammates, or clients only if you have permission.
- **`clients`** — Empty array (`[]`). Add real client/organization names only if applicable.

## Additional Social Links (Optional)
Currently only **GitHub** and **LinkedIn** exist. Provide URLs if you also want X/Twitter, Instagram, Dribbble, Behance, or CodePen.
