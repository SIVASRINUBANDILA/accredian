const fs = require('fs');
const files = ['src/App.jsx', 'src/components/FAQs.jsx', 'src/components/Navbar.jsx'];
files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/ΓÇÖ/g, "'");
    content = content.replace(/ΓÇ£/g, '"');
    content = content.replace(/ΓÇ¥/g, '"');
    content = content.replace(/┬⌐/g, '©');
    fs.writeFileSync(f, content);
  }
});
