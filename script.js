const input = document.getElementById('input-text');
const output = document.getElementById('output-text');
const convertBtn = document.getElementById('convert-btn');
const pasteBtn = document.getElementById('paste-btn');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');
const message = document.getElementById('message');
const status = document.getElementById('result-status');
const modeTabs = document.querySelectorAll('.tab');

let mode = 'encode';

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#ff9b9b' : 'var(--success)';
}

function encodeText(text) {
  return Array.from(text.toUpperCase()).map(char => {
    if (char === ' ') return '00';
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) return String(code - 64).padStart(2, '0');
    throw new Error(`Unsupported character: "${char}". Please use English letters and spaces only.`);
  }).join('');
}

function decodeCode(code) {
  const compact = code.replace(/\s+/g, '');
  if (compact.length % 2 !== 0) {
    throw new Error('Invalid code: enter pairs of digits (for example, 080512).');
  }

  const chunks = compact.match(/.{2}/g) || [];
  return chunks.map(pair => {
    const number = Number(pair);
    if (number === 0) return ' ';
    if (number >= 1 && number <= 26) return String.fromCharCode(number + 64);
    throw new Error(`Invalid code "${pair}". Use 00 to 26 only.`);
  }).join('');
}

function convert() {
  const value = input.value;
  if (!value.trim()) {
    output.value = '';
    showMessage('Please enter some text or code first.', true);
    status.textContent = 'Waiting for input';
    return;
  }

  try {
    output.value = mode === 'encode' ? encodeText(value) : decodeCode(value);
    status.textContent = 'Converted successfully';
    showMessage('Conversion complete.');
  } catch (error) {
    output.value = '';
    status.textContent = 'Conversion error';
    showMessage(error.message, true);
  }
}

function setMode(nextMode) {
  mode = nextMode;
  modeTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.mode === mode));
  document.getElementById('mode-label').textContent = mode === 'encode' ? 'CONVERTER 01' : 'CONVERTER 02';
  document.getElementById('mode-title').textContent = mode === 'encode' ? 'Text to Secret Code' : 'Secret Code to Text';
  document.getElementById('input-label').textContent = mode === 'encode' ? 'Your text' : 'Your secret code';
  document.getElementById('output-label').textContent = mode === 'encode' ? 'Secret code' : 'Decoded text';
  input.placeholder = mode === 'encode' ? 'Type or paste your text here...' : 'Enter code, e.g. 080512...';
  document.getElementById('format-hint').textContent = mode === 'encode'
    ? 'Code format: A = 01, B = 02 ... Z = 26, Space = 00.'
    : 'Enter two digits per character. Example: 080512 = HEL, 00 = Space.';
  input.value = '';
  output.value = '';
  status.textContent = 'Ready';
  showMessage('');
}

modeTabs.forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
convertBtn.addEventListener('click', convert);

clearBtn.addEventListener('click', () => {
  input.value = '';
  output.value = '';
  status.textContent = 'Cleared';
  showMessage('Both fields cleared.');
  input.focus();
});

pasteBtn.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      throw new Error('Clipboard access is not available in this browser.');
    }
    input.value = await navigator.clipboard.readText();
    showMessage('Pasted from clipboard.');
    input.focus();
  } catch (error) {
    showMessage('Paste was blocked. Please allow clipboard permission or paste manually.', true);
  }
});

copyBtn.addEventListener('click', async () => {
  if (!output.value) {
    showMessage('There is no result to copy.', true);
    return;
  }
  try {
    await navigator.clipboard.writeText(output.value);
    showMessage('Result copied to clipboard.');
  } catch (error) {
    output.focus();
    output.select();
    showMessage('Clipboard access blocked. Select and copy the result manually.', true);
  }
});

input.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') convert();
});
