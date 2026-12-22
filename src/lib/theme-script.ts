// Theme initialization script to prevent FOUC (Flash of Unstyled Content)
// Runs before React hydration to set the correct data-theme attribute
export const themeScript = `
  (function() {
    try {
      var saved = localStorage.getItem('harcoutian_theme');
      var theme = saved || 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch(e) {}
  })();
`
