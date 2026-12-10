
export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const [question, answer] = row.children;

    // Handle incomplete authored content.
    if (!question || !answer) return;

    const details = document.createElement('details');

    details.className = 'accordion__item';

    const summary = document.createElement('summary');

    summary.className = 'accordion__question';
    summary.textContent = question.textContent.trim();

    const content = document.createElement('div');

    content.className = 'accordion__answer';

    // Preserve authored links, images and rich text.
    content.append(...answer.childNodes);

    details.append(summary, content);

    // Open the first item by default.
    if (index === 0) {
      details.open = true;
    }

    row.replaceWith(details);
  });
}
