import marked from 'marked';
import DOMPurify from 'dompurify';

const markdownParser = (markdownText) => {
  const html = marked(markdownText);
  const purifiedHtml = DOMPurify.sanitize(html);
  return purifiedHtml;
};

export default markdownParser;