document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const article = params.get("article") || "donate"; // default fallback

  fetch(`./${article}.json`)
    .then((response) => {
      if (!response.ok) throw new Error("Article not found");
      return response.json();
    })
    .then((data) => {
      const container = document.getElementById("article-content");
      container.innerHTML = `
        <h1>${data.title}</h1>
        <p><em>${data.date}</em></p>
        ${data.content.map(p => `<p>${p}</p>`).join("")}
      `;
    })
    .catch((error) => {
      const container = document.getElementById("article-content");
      container.innerHTML = `
        <h1>Support Color Me Too</h1>
        <p>We couldn’t load the page you were looking for.</p>
        <p>If you enjoy the site, please consider donating to help cover hosting costs.</p>
        <p><a href="#">Learn How to Donate</a></p>
      `;
    });
});
