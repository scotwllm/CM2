fetch('/components/chatbox.html')
  .then(response => response.text())
  .then(html => {
    const container = document.getElementById('chatbox-container');
    if (container) {
      container.innerHTML = html;

      // Load interactivity after injection
      const script = document.createElement('script');
      script.src = 'js/chatbox.js';
      document.body.appendChild(script);
    }
  });