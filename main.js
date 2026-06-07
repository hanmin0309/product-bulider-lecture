const THEME_STORAGE_KEY = 'lotto-theme';
const DARK_THEME = 'dark';
const LIGHT_THEME = 'light';

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === DARK_THEME || savedTheme === LIGHT_THEME) {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK_THEME : LIGHT_THEME;
};

const applyTheme = (theme) => {
  const isDark = theme === DARK_THEME;
  document.body.dataset.theme = theme;

  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) {
    return;
  }

  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? LIGHT_THEME : DARK_THEME} mode`);
  themeToggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☀' : '☾';
  themeToggle.querySelector('.theme-toggle__text').textContent = isDark ? 'Light' : 'Dark';
};

const setupThemeToggle = () => {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) {
    return;
  }

  applyTheme(getPreferredTheme());

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
};

class LottoGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'lotto-wrapper');

    const resultContainer = document.createElement('div');
    resultContainer.setAttribute('class', 'result-container');

    const generateButton = document.createElement('button');
    generateButton.textContent = 'Generate Numbers';
    generateButton.setAttribute('class', 'generate-button');

    const style = document.createElement('style');
    style.textContent = `
      .lotto-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2rem; /* Adds space between the result and the button */
      }
      .result-container {
        display: flex;
        justify-content: center;
        flex-wrap: wrap; /* Allows numbers to wrap on smaller screens */
        gap: 10px;
        min-height: 60px; /* Ensures the container has a consistent height */
        padding: 10px;
      }
      .lotto-number {
        width: 50px;
        height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        font-size: 1.5rem;
        font-weight: bold;
        box-shadow: 0 4px 6px var(--shadow-color);
        transition: all 0.3s ease;
        transform: scale(0);
        animation: pop-in 0.5s forwards;
      }
      @keyframes pop-in {
        to { transform: scale(1); }
      }
      .generate-button {
        font-family: var(--font-family);
        font-size: 1.2rem;
        padding: 1rem 2rem;
        border: none;
        border-radius: 50px;
        background-color: var(--primary-color);
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px var(--button-shadow-color);
      }
      .generate-button:hover {
        background-color: var(--primary-hover-color);
        transform: translateY(-3px);
        box-shadow: 0 8px 20px var(--button-shadow-hover-color);
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(resultContainer);
    wrapper.appendChild(generateButton);

    const generateNumbers = () => {
      resultContainer.innerHTML = ''; // Clear previous numbers
      const numbers = new Set();
      while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
      }
      
      const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
      
      sortedNumbers.forEach((number, index) => {
        setTimeout(() => {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('lotto-number');
            numberDiv.textContent = number;
            resultContainer.appendChild(numberDiv);
        }, index * 200); // Staggered animation
      });
    };

    generateButton.addEventListener('click', generateNumbers);

    // Generate initial set of numbers on load
    generateNumbers();
  }
}

customElements.define('lotto-generator', LottoGenerator);
setupThemeToggle();
