const htmlFile = window.location.pathname.split("/").pop(); // e.g., donate.html
const jsonFile = htmlFile.replace(".html", ".json");        // e.g., donate.json
const jsonPath = `json/${jsonFile}`;

function addClassesFromString(clsString, el) {
  if (!clsString || !el) return;
  clsString
    .toString()
    .split(/\s+/)
    .filter(Boolean)
    .forEach(c => el.classList.add(c));
}

fetch(jsonPath)
  .then(response => response.json())
  .then(data => {
    // Title and document title
    const titleEl = document.getElementById("title");
    if (titleEl) titleEl.textContent = data["title"] || "";
    if (data["title"]) document.title = data["title"];

    // Publish date
    const publishDateEl = document.getElementById("publish-date");
    if (publishDateEl) {
      publishDateEl.textContent =
        data["publish-date"] || data["publish_date"] || "";
    }

    // Byline
    let bylineText = "";
    if (data.byline) {
      bylineText = "By: " + data.byline;
    } else if (Array.isArray(data.authors)) {
      const names = data.authors.map(author => author.name).filter(Boolean);
      if (names.length > 0) {
        bylineText = "By: " + names.join(" and ");
      }
    } else if (data["primary-author"] || data["secondary-author"]) {
      const names = [data["primary-author"], data["secondary-author"]].filter(Boolean);
      if (names.length > 0) {
        bylineText = "By: " + names.join(" and ");
      }
    }
    const bylineEl = document.getElementById("byline");
    if (bylineEl) bylineEl.textContent = bylineText;

    // References to main containers
    const mainEl =
      document.getElementById("article-content") ||
      document.querySelector("main") ||
      document.body;

    const bodyContainer = document.getElementById("body");

    // --- Executive summary ---
    const summary = data["executive-summary"];
    if (summary && typeof summary === "object") {
      // Use existing element if present, otherwise create one and insert before #body
      let summaryElement = document.getElementById("executive-summary");
      if (!summaryElement) {
        summaryElement = document.createElement("p");
        summaryElement.id = "executive-summary";
        // Insert before body container if possible, else append to main
        if (bodyContainer && bodyContainer.parentNode) {
          bodyContainer.parentNode.insertBefore(summaryElement, bodyContainer);
        } else {
          mainEl.appendChild(summaryElement);
        }
      }

      if (summary.text) summaryElement.textContent = summary.text;
      if (summary.style) summaryElement.classList.add(summary.style);
      // This supports: "class": "translate" (or multiple classes like "translate highlight")
      if (summary.class) addClassesFromString(summary.class, summaryElement);
    }

    // --- Body content ---
    if (Array.isArray(data["body"]) && bodyContainer) {
      data["body"].forEach(block => {
        // Background image block
        if (
          block &&
          typeof block === "object" &&
          block.type === "image" &&
          block.layout === "background"
        ) {
          const wrapper = document.createElement("div");
          wrapper.className = "main-column";
          wrapper.style.margin = "1.5rem auto";
          wrapper.style.position = "relative";
          wrapper.style.width = "600px";
          wrapper.style.height = "400px";
          wrapper.style.overflow = "hidden";

          const background = document.createElement("img");
          background.src = block.src;
          background.alt = block.alt || "";
          background.style.position = "absolute";
          background.style.top = "0";
          background.style.left = "0";
          background.style.width = "100%";
          background.style.height = "100%";
          background.style.mixBlendMode = block.blend || "normal";
          background.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
          background.style.borderRadius = "8px";
          background.style.zIndex = "0";

          const overlay = document.createElement("img");
          overlay.src = "png/fourheads.png";
          overlay.alt = "Layered heads";
          overlay.style.position = "absolute";
          overlay.style.top = "0";
          overlay.style.left = "0";
          overlay.style.width = "100%";
          overlay.style.height = "100%";
          overlay.style.borderRadius = "8px";
          overlay.style.pointerEvents = "none";
          overlay.style.zIndex = "1";

          wrapper.appendChild(background);
          wrapper.appendChild(overlay);
          bodyContainer.appendChild(wrapper);
          return;
        }

        // Trusted inline HTML block
        if (block && typeof block === "object" && block.type === "html") {
          const wrapper = document.createElement("div");
          wrapper.innerHTML = block.content; // may include <p class='translate'>…</p>
          bodyContainer.appendChild(wrapper);
          return;
        }

        // Regular image (non-background) block
        if (
          block &&
          typeof block === "object" &&
          block.type === "image" &&
          block.layout !== "background"
        ) {
          const container = document.createElement("div");
          const img = document.createElement("img");

          img.src = block.src;
          img.alt = block.alt || "";
          img.style.width = "100%";
          img.style.height = "auto";
          img.style.borderRadius = "8px";
          img.style.objectFit = "contain";

          const caption = document.createElement("div");
          caption.textContent = block.alt?.split(" in ")[0] || "";
          caption.style.fontSize = "0.8rem";
          caption.style.textAlign = "center";
          caption.style.color = "#555";
          caption.style.marginTop = "0.3rem";

          container.appendChild(img);
          container.appendChild(caption);

          if (block.size === "large" && block.layout === "center") {
            container.style.display = "block";
            container.style.maxWidth = "600px";
            container.style.margin = "1.5rem auto";
            container.style.textAlign = "center";
            bodyContainer.appendChild(container);
          } else if (block.layout === "column") {
            const wrapper = document.createElement("div");
            wrapper.className = "main-column";
            wrapper.style.margin = "1.5rem auto";
            wrapper.style.textAlign = "center";
            wrapper.appendChild(container);
            bodyContainer.appendChild(wrapper);
          } else {
            container.style.display = "inline-block";
            container.style.width = "140px";
            container.style.margin = "0 1rem 1rem 0";
            container.style.verticalAlign = "top";
            container.style.float = img.alt.includes("Mrs. Dr. Colorman") ? "right" : "left";
            bodyContainer.appendChild(container);
          }
          return;
        }

        // Plain text block
        if (block && typeof block === "object" && block.type === "text") {
          const paragraph = document.createElement("p");
          paragraph.textContent = block.body;
          bodyContainer.appendChild(paragraph);
          return;
        }

        // Persona note block (JSON-driven classes supported)
        if (block && typeof block === "object" && block.type === "persona-note") {
          const container = document.createElement("div");
          container.className = "persona-note";
          container.classList.add(block.side === "right" ? "right" : "left");

          const img = document.createElement("img");
          img.src = block.avatar;
          img.alt = block.persona || "";
          img.className = "persona-avatar";

          const textWrapper = document.createElement("div");
          textWrapper.className = "persona-text-wrapper";

          const name = document.createElement("h4");
          name.textContent = `From the desk of ${block.persona}`;
          name.className = "persona-name";

          const note = document.createElement("p");
          note.textContent = block.note;
          note.className = "persona-text";
          // Apply any class provided by JSON (e.g., "translate")
          if (block.class) addClassesFromString(block.class, note);

          textWrapper.appendChild(name);
          textWrapper.appendChild(note);

          if (block.side === "right") {
            container.appendChild(textWrapper);
            container.appendChild(img);
          } else {
            container.appendChild(img);
            container.appendChild(textWrapper);
          }

          bodyContainer.appendChild(container);
          return;
        }

        // Fallback: if block is a simple string
        if (typeof block === "string") {
          const paragraph = document.createElement("p");
          paragraph.textContent = block;
          bodyContainer.appendChild(paragraph);
        }
      });
    }

    // Optional extra blocks (forms, etc.)
    if (Array.isArray(data["blocks"]) && bodyContainer) {
      data["blocks"].forEach(block => {
        if (block && typeof block === "object" && block.type === "form") {
          const formData = block.content;
          const form = document.createElement("form");
          form.id = "contact-form";
          form.method = formData.method || "POST";
          form.action = formData.action || "#";

          formData.fields.forEach(field => {
            let input;
            if (field.type === "textarea") {
              input = document.createElement("textarea");
              input.rows = field.rows || 4;
            } else {
              input = document.createElement("input");
              input.type = field.type;
              if (field.type === "hidden") {
                input.value = field.value || "";
              }
            }
            input.name = field.name;
            input.placeholder = field.placeholder || "";
            if (field.required) input.required = true;
            form.appendChild(input);
          });

          const submit = document.createElement("button");
          submit.type = "submit";
          submit.textContent = formData.submit?.text || "Send";
          form.appendChild(submit);

          const wrapper = document.createElement("div");
          wrapper.className = "main-column";
          wrapper.appendChild(form);
          bodyContainer.appendChild(wrapper);
        }
      });
    }

    // Inject contact-form.js only on contact.html
    if (htmlFile === "contact.html") {
      const script = document.createElement("script");
      script.src = "js/contact-form.js";
      document.body.appendChild(script);
    }

    // Run translator on just the marked paragraphs and keep hover enabled
    if (window.applyTranslator) {
      window.applyTranslator({ root: "p.translate, #executive-summary.translate", hover: true });
    }
  })
  .catch(error => {
    console.error("Error loading article:", error);
    const titleEl = document.getElementById("title");
    if (titleEl) titleEl.textContent = "Failed to load article.";
  });
