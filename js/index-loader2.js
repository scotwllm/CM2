const teaserGrid = document.getElementById("teaser-grid");

fetch("/json/index.json")
  .then(res => res.json())
  .then(articleFiles => {
    articleFiles.forEach(file => {
      fetch(`/json/${file}`)
        .then(res => res.json())
        .then(data => createTeaserBlock(data, file))
        .catch(err => console.error(`Error loading ${file}:`, err));
    });
  })
  .catch(err => console.error("Error loading index.json:", err));


function createTeaserBlock(data, filename) {
  const teaser = document.createElement("div");
  teaser.className = "card article-teaser";

  const title = data.title || "Untitled";
  const teaserText = data.teaser || "No teaser available.";
  const htmlFilename = filename.replace(".json", ".html");

const daymod4 = window.daymod4 || 0;

  const imageFilename = filename.replace(".json", `-${daymod4}.png`);
  console.log("Image path:", `png/${imageFilename}`); // ← Add this line

  teaser.innerHTML = `
    <div class="card-image" style="background-image: url('png/${imageFilename}');"></div>
    <div class="card-content">
      <h3 class="card-title">${title}</h3>
      <p class="card-teaser">${teaserText}</p>
      <a href="${htmlFilename}" class="more-button">More</a>
    </div>
  `;

  teaserGrid.appendChild(teaser);
}


articleFiles.forEach(file => {
  fetch(`/json/${file}`)
    .then(res => res.json())
    .then(data => createTeaserBlock(data, file))
    .catch(err => console.error(`Error loading ${file}:`, err));
});