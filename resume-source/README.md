# Resume source

`public/resume.pdf` is generated from `resume.html` in this folder. The
previous PDF was a single flat image, which meant applicant tracking
systems parsed it as a blank page — every keyword in it was invisible to
the automated screen that most applications pass through first.

Regenerate after editing `resume.html`:

```bash
chrome --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=/abs/path/to/public/resume.pdf \
  file:///abs/path/to/resume-source/resume.html
```

Both paths must be absolute, and the input must be a `file://` URL — given
a bare filename Chrome treats it as a hostname, tries to resolve it, and
times out without writing anything.

(On Windows the binary is `C:/Program Files/Google/Chrome/Application/chrome.exe`.)

Keep this in step with `data/personal.ts`, `data/experience.ts`,
`data/skills.ts` and `data/achievements.ts`. If the
site and the resume disagree, a recruiter comparing them sees a
discrepancy where there is none.
