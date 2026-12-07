const lessonRoot = document.querySelector("main");

// Answers stay directly below their exercises so learners never have to guess
// where the working code is. They can still close a solution while practising.
lessonRoot?.querySelectorAll("details").forEach((solution) => {
  solution.open = true;
});

const lessonName = location.pathname.match(/lesson-\d{2}(?=\.html$)/)?.[0];

if (lessonRoot && lessonName && !lessonRoot.querySelector("[data-complete-solution]")) {
  const section = document.createElement("section");
  section.dataset.completeSolution = "";
  section.className = "mt-12 rounded-2xl border border-amber-400/40 bg-slate-900 p-6 text-slate-200";

  const heading = document.createElement("h2");
  heading.className = "text-2xl font-bold text-amber-300";
  heading.textContent = "How Tailwind CSS and GSAP connect — complete lesson code";

  const explanation = document.createElement("p");
  explanation.className = "mt-3";
  explanation.innerHTML = "Tailwind CSS styles the element’s normal appearance with <code>class</code> names. GSAP is imported in JavaScript and changes values such as <code>x</code>, <code>opacity</code>, or <code>scale</code> over time. You do not put GSAP inside Tailwind CSS; both tools act on the same HTML element.";

  const steps = document.createElement("ol");
  steps.className = "mt-4 list-decimal space-y-2 pl-6";
  steps.innerHTML = `
    <li>Install once: <code>npm install gsap</code>.</li>
    <li>Keep Tailwind connected with <code>&lt;link rel="stylesheet" href="../dist/output.css"&gt;</code>.</li>
    <li>Give the element Tailwind classes and an id or <code>data-*</code> hook.</li>
    <li>Load this lesson’s module with <code>&lt;script type="module" src="../src/gsap-lessons/${lessonName}.js"&gt;&lt;/script&gt;</code>.</li>
    <li>In JavaScript, use <code>import { gsap } from "gsap";</code>, select the element, and animate it.</li>
    <li>Run <code>npm run dev:gsap</code> and open the lesson through the Vite URL—not by double-clicking the HTML file.</li>`;

  const connectionLabel = document.createElement("h3");
  connectionLabel.className = "mt-6 text-xl font-bold text-white";
  connectionLabel.textContent = "Smallest Tailwind + GSAP example";

  const connectionCode = document.createElement("pre");
  connectionCode.className = "mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-amber-100";
  const connectionCodeText = document.createElement("code");
  connectionCodeText.textContent = `<div id="box" class="h-24 w-24 rounded-xl bg-emerald-400"></div>

<script type="module">
  import { gsap } from "gsap";

  gsap.to("#box", {
    x: 200,
    rotation: 360,
    duration: 1.5,
    ease: "power2.inOut"
  });
</script>`;
  connectionCode.append(connectionCodeText);

  const sourceHeader = document.createElement("div");
  sourceHeader.className = "mt-7 flex flex-wrap items-center justify-between gap-3";
  const sourceLabel = document.createElement("h3");
  sourceLabel.className = "text-xl font-bold text-white";
  sourceLabel.textContent = `Complete JavaScript running ${lessonName}`;
  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "rounded-lg bg-amber-400 px-3 py-2 font-bold text-slate-950 hover:bg-amber-300";
  copyButton.textContent = "Copy complete JavaScript";
  copyButton.disabled = true;
  sourceHeader.append(sourceLabel, copyButton);

  const sourceNote = document.createElement("p");
  sourceNote.className = "mt-2 text-sm text-slate-400";
  sourceNote.textContent = "This is the full implementation used by the live demo above, including selectors, event listeners, reduced-motion handling, and cleanup.";

  const sourcePre = document.createElement("pre");
  sourcePre.className = "mt-3 max-h-[42rem] overflow-auto rounded-xl bg-slate-950 p-4 text-sm text-cyan-100";
  const sourceCode = document.createElement("code");
  sourceCode.textContent = "Loading complete source…";
  sourcePre.append(sourceCode);

  section.append(heading, explanation, steps, connectionLabel, connectionCode, sourceHeader, sourceNote, sourcePre);
  lessonRoot.append(section);

  const sourceUrl = new URL(`./${lessonName}.js`, import.meta.url);
  fetch(sourceUrl)
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load ${sourceUrl.pathname}`);
      return response.text();
    })
    .then((source) => {
      sourceCode.textContent = source;
      copyButton.disabled = false;
      copyButton.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(source);
          copyButton.textContent = "Copied!";
          setTimeout(() => { copyButton.textContent = "Copy complete JavaScript"; }, 1500);
        } catch {
          copyButton.textContent = "Select the code and copy";
        }
      });
    })
    .catch(() => {
      sourceCode.textContent = `Start the lesson with “npm run dev:gsap” to load the complete source from src/gsap-lessons/${lessonName}.js.`;
    });
}
