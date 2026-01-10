// projects.js - Fetch and display GitHub projects

const githubUsername = "EKennard"; // Change to your GitHub username
const projectsList = document.getElementById("projects-list");
const projectsIndicators = document.getElementById("projects-indicators");

// Fetch only repos with the 'portfolio-project' topic
fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`, {
  headers: { 'Accept': 'application/vnd.github.mercy-preview+json' }
})
  .then(response => response.json())
  .then(repos => {
    // Filter repos to only those with the 'portfolio-project' topic
    const filtered = repos.filter(repo => Array.isArray(repo.topics) ? repo.topics.includes('portfolio-project') : false);
    if (filtered.length === 0) {
      projectsList.innerHTML = "<div class='carousel-item active'><div class='d-flex justify-content-center align-items-center' style='min-height: 300px;'><p class='text-warning'>No portfolio projects found with the 'portfolio-project' topic.</p></div></div>";
      return;
    }
    
    // Process repos sequentially to maintain order
    processRepos(filtered, 0);
  })
  .catch(error => {
    projectsList.innerHTML = "<div class='carousel-item active'><div class='d-flex justify-content-center align-items-center' style='min-height: 300px;'><p class='text-danger'>Failed to load projects.</p></div></div>";
  });

async function processRepos(repos, index) {
  if (index >= repos.length) return;
  
  const repo = repos[index];
  
  // Try to fetch hero image (hero.png or hero.jpg in repo root)
  let heroUrl = null;
  const heroFilenames = ["hero.png", "hero.jpg", "hero.jpeg"];
  for (const filename of heroFilenames) {
    const imgUrl = `https://raw.githubusercontent.com/${githubUsername}/${repo.name}/main/${filename}`;
    try {
      const imgRes = await fetch(imgUrl, { method: 'HEAD' });
      if (imgRes.ok) {
        heroUrl = imgUrl;
        break;
      }
    } catch (e) {}
  }

  // Create carousel indicator
  const indicator = document.createElement("button");
  indicator.type = "button";
  indicator.setAttribute("data-bs-target", "#projectsCarousel");
  indicator.setAttribute("data-bs-slide-to", index);
  indicator.setAttribute("aria-label", `Slide ${index + 1}`);
  if (index === 0) {
    indicator.className = "active";
    indicator.setAttribute("aria-current", "true");
  }
  projectsIndicators.appendChild(indicator);

  // Create carousel item
  const carouselItem = document.createElement("div");
  carouselItem.className = index === 0 ? "carousel-item active" : "carousel-item";
  
  carouselItem.innerHTML = `
    <div class="d-flex justify-content-center align-items-center" style="min-height: 180px;">
      <div class="card" style="max-width: 600px; width: 100%;">
        ${heroUrl ? `<img src="${heroUrl}" alt="${repo.name} hero image" class="card-img-top" style="height: 100px; object-fit: cover;">` : ""}
        <div class="card-body p-2">
          <h3 class="card-title h6 mb-1" style="color: #15803d; font-size: 0.95rem;">${repo.name}</h3>
          <p class="card-text small mb-1" style="font-size: 0.85rem;">${repo.description || "No description"}</p>
          <a href="${repo.html_url}" target="_blank" class="btn btn-sm py-1 px-2" style="background-color: #15803d; color: white; font-size: 0.8rem;">View on GitHub</a>
        </div>
      </div>
    </div>
  `;
  
  projectsList.appendChild(carouselItem);
  
  // Process next repo
  processRepos(repos, index + 1);
}
