const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');

const startStr = 'id="faqs"';
const endStr = 'id="supportSection"';

const startIdx = content.lastIndexOf('<div', content.indexOf(startStr));
const endIdx = content.lastIndexOf('<div', content.indexOf(endStr));

if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + '<FAQs />\n              <Testimonials />\n              ' + content.substring(endIdx);
  
  // also add imports
  if (!content.includes('import FAQs')) {
    content = content.replace('import Navbar from "./components/Navbar";', 'import Navbar from "./components/Navbar";\nimport FAQs from "./components/FAQs";\nimport Testimonials from "./components/Testimonials";');
  }
  
  fs.writeFileSync('src/App.jsx', content);
  console.log('Replaced successfully');
} else {
  console.log('Not found', startIdx, endIdx);
}
