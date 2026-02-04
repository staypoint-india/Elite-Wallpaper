const container = document.getElementById('main-container');
const loadingText = document.getElementById('loading-text');
const scriptURL = "https://script.google.com/macros/s/AKfycbypmD8WWhsKuSk3DfdGiEc1UeQVIL9i8ljRsjcxPQk4I47CLQZfOl0ZCFzHsEG2TJmRow/exec"; 

function enterSite() { document.getElementById('age-overlay').style.display = 'none'; }
function exitSite() { window.location.href = "https://google.com"; }

fetch(scriptURL)
  .then(res => res.json())
  .then(data => {
    loadingText.style.display = 'none';
    for (let section in data) {
      if (data[section].length > 0) {
        const title = document.createElement('h2');
        title.innerText = section;
        container.appendChild(title);

        const gallery = document.createElement('div');
        gallery.className = 'section-gallery';
        
        data[section].forEach(id => {
          const link = `https://drive.google.com/uc?id=${id}`;
          const card = document.createElement('div');
          card.className = 'img-card';
          card.innerHTML = `<img src="${link}" loading="lazy"><a href="${link}" target="_blank" class="download-btn">SAVE</a>`;
          gallery.appendChild(card);
        });
        container.appendChild(gallery);
      }
    }
  });
