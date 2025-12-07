(function(global){
  // Prevent XSS attacks
  function escapeHtml(text) {
    if (!text) return text;
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
  }

  // Simple Toast Notification
  function toast(msg) {
    let t = document.getElementById('toast');
    if(!t) {
        t = document.createElement('div');
        t.id = 'toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = 'block';
    
    // Reset timer
    if(t.timer) clearTimeout(t.timer);
    t.timer = setTimeout(() => { t.style.display = 'none'; }, 3000);
  }

  // Function to render star rating HTML
  function renderStars(rating, maxStars = 5) {
    // Round to the nearest whole number for display consistency
    const fullStars = Math.round(rating); 
    const emptyStars = maxStars - fullStars;
    
    let html = '';
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        html += '<span class="star-filled">★</span>';
    }
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        html += '<span class="star-empty">★</span>';
    }
    return html;
  }

  global.escapeHtml = escapeHtml;
  global.toast = toast;
  global.renderStars = renderStars; // Export new function
})(window);