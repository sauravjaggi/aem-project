export default function decorate(block) {
  const heading = block.querySelector('h2');
  const paragraphs = block.querySelectorAll('p');
  const link = block.querySelector('a');

  heading?.classList.add('cta__title');

  paragraphs.forEach((paragraph) => {
    if (!paragraph.querySelector('a')) {
      paragraph.classList.add('cta__description');
    }
  });

  link?.classList.add('cta__button');
} 
