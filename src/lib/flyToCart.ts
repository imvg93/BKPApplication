export function flyToCart(sourceEl: HTMLElement, targetEl: HTMLElement) {
  const container = document.getElementById('phone-screen') ?? document.body;
  const containerRect = container.getBoundingClientRect();
  const srcRect = sourceEl.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();

  const clone = sourceEl.cloneNode(true) as HTMLElement;
  clone.style.position = 'fixed';
  clone.style.left = `${srcRect.left - containerRect.left}px`;
  clone.style.top = `${srcRect.top - containerRect.top}px`;
  clone.style.width = `${srcRect.width}px`;
  clone.style.height = `${srcRect.height}px`;
  clone.style.margin = '0';
  clone.style.zIndex = '65';
  clone.style.borderRadius = '999px';
  clone.style.objectFit = 'cover';
  clone.style.pointerEvents = 'none';
  clone.style.boxShadow = '0 12px 28px rgba(0, 0, 0, 0.28)';

  const startCenterX = srcRect.left + srcRect.width / 2;
  const startCenterY = srcRect.top + srcRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;

  clone.style.setProperty('--fly-x', `${targetCenterX - startCenterX}px`);
  clone.style.setProperty('--fly-y', `${targetCenterY - startCenterY}px`);
  clone.classList.add('animate-fly-to-cart');

  container.appendChild(clone);

  const cleanup = () => clone.remove();
  clone.addEventListener('animationend', cleanup, { once: true });
  setTimeout(cleanup, 900);
}
