
// ASCII Font Definitions
const fonts = {
    block: {
        name: 'Block',
        description: 'Classic block letters',
        chars: '█▓▒░ ',
        pattern: [
            '█▀▀▀█ █▀▀█ █▀▀ █▀▀\n█   █ █  █ █▀▀ █▀▀\n▀▀▀▀▀ ▀▀▀▀ ▀▀▀ ▀▀▀'
        ]
    },
    banner: {
        name: 'Banner',
        description: 'Banner style',
        chars: '#######',
        pattern: [
            '###  #    # #####\n#  # #    #   #  \n#  # #    #   #  '
        ]
    },
    slant: {
        name: 'Slant',
        description: 'Slanted italic',
        chars: '/\\/_',
        pattern: [
            '   __/\\      __/\\\n  /    \\    /    \\\n /_____/\\  /_____/\\'
        ]
    },
    bubble: {
        name: 'Bubble',
        description: 'Rounded bubble',
        chars: 'OOOOO',
        pattern: [
            ' OOO  O   O OOOOO\nO   O O   O O    \nO   O OOOOO OOO  '
        ]
    },
    digital: {
        name: 'Digital',
        description: 'Digital clock style',
        chars: '|-|_',
        pattern: [
            '|-_|  |  |-_|_|\n| | | |  |     |\n|-_|  |  |-_|   '
        ]
    },
    minimal: {
        name: 'Minimal',
        description: 'Simple minimal',
        chars: '+-+|',
        pattern: [
            '+-+  +  +-+-+ \n| |  |  |   | \n+-+  +  +-+   '
        ]
    }
};

// Density presets
const densities = {
    high: { name: 'High', chars: '█▓▒░ ', description: 'Most detailed' },
    medium: { name: 'Medium', chars: '#@%* ', description: 'Balanced' },
    low: { name: 'Low', chars: '#-:. ', description: 'Simplest' }
};

// State
let currentFont = 'block';
let currentDensity = 'high';
let isInverted = false;

// DOM Elements
const textInput = document.getElementById('textInput');
const previewContainer = document.getElementById('previewContainer');
const fontStylesContainer = document.getElementById('fontStyles');
const densityOptionsContainer = document.getElementById('densityOptions');
const outputChar = document.getElementById('outputChar');
const spacing = document.getElementById('spacing');
const copyBtn = document.getElementById('copyBtn');
const invertBtn = document.getElementById('invertBtn');
const downloadBtn = document.getElementById('downloadBtn');
const charCount = document.getElementById('charCount');

// Initialize font style cards
function initFontStyles() {
    fontStylesContainer.innerHTML = '';
    Object.entries(fonts).forEach(([key, font]) => {
        const card = document.createElement('button');
        card.className = `style-card p-3 bg-gray-900/50 border-2 border-gray-600 rounded-xl text-left transition-all ${currentFont === key ? 'active' : ''}`;
        card.innerHTML = `
            <div class="font-bold text-sm text-white mb-1">${font.name}</div>
            <div class="text-xs text-gray-400 mb-3">${font.description}</div>
            <div class="ascii-preview text-[10px] text-indigo-400 leading-none bg-black/40 p-2 rounded-lg border border-indigo-500/20 overflow-x-auto min-h-[42px] flex items-center shadow-inner">${font.pattern[0].split('\n').slice(0, 3).join('\n')}</div>
        `;
        card.onclick = () => {
            currentFont = key;
            updateFontCards();
            generateASCII();
        };
        fontStylesContainer.appendChild(card);
    });
}

// Initialize density options
function initDensityOptions() {
    densityOptionsContainer.innerHTML = '';
    Object.entries(densities).forEach(([key, density]) => {
        const card = document.createElement('button');
        card.className = `style-card p-3 bg-gray-900/50 border-2 border-gray-600 rounded-xl text-center transition-all ${currentDensity === key ? 'active' : ''}`;
        card.innerHTML = `
            <div class="font-bold text-sm text-white">${density.name}</div>
            <div class="text-xs text-gray-400 mt-1">${density.description}</div>
        `;
        card.onclick = () => {
            currentDensity = key;
            updateDensityCards();
            generateASCII();
        };
        densityOptionsContainer.appendChild(card);
    });
}

function updateFontCards() {
    const cards = fontStylesContainer.querySelectorAll('.style-card');
    cards.forEach((card, index) => {
        const key = Object.keys(fonts)[index];
        if (key === currentFont) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

function updateDensityCards() {
    const cards = densityOptionsContainer.querySelectorAll('.style-card');
    cards.forEach((card, index) => {
        const key = Object.keys(densities)[index];
        if (key === currentDensity) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

// Character to ASCII mapping (simplified 5x5 font)
const charMap = {
    'A': [
        ' ███ ',
        '█   █',
        '█████',
        '█   █',
        '█   █'
    ],
    'B': [
        '████ ',
        '█   █',
        '████ ',
        '█   █',
        '████ '
    ],
    'C': [
        ' ███ ',
        '█    ',
        '█    ',
        '█    ',
        ' ███ '
    ],
    'D': [
        '████ ',
        '█   █',
        '█   █',
        '█   █',
        '████ '
    ],
    'E': [
        '█████',
        '█    ',
        '████ ',
        '█    ',
        '█████'
    ],
    'F': [
        '█████',
        '█    ',
        '████ ',
        '█    ',
        '█    '
    ],
    'G': [
        ' ███ ',
        '█    ',
        '█ ██ ',
        '█   █',
        ' ███ '
    ],
    'H': [
        '█   █',
        '█   █',
        '█████',
        '█   █',
        '█   █'
    ],
    'I': [
        '█████',
        '  █  ',
        '  █  ',
        '  █  ',
        '█████'
    ],
    'J': [
        '█████',
        '    █',
        '    █',
        '█   █',
        ' ███ '
    ],
    'K': [
        '█   █',
        '█  █ ',
        '███  ',
        '█  █ ',
        '█   █'
    ],
    'L': [
        '█    ',
        '█    ',
        '█    ',
        '█    ',
        '█████'
    ],
    'M': [
        '█   █',
        '██ ██',
        '█ █ █',
        '█   █',
        '█   █'
    ],
    'N': [
        '█   █',
        '██  █',
        '█ █ █',
        '█  ██',
        '█   █'
    ],
    'O': [
        ' ███ ',
        '█   █',
        '█   █',
        '█   █',
        ' ███ '
    ],
    'P': [
        '████ ',
        '█   █',
        '████ ',
        '█    ',
        '█    '
    ],
    'Q': [
        ' ███ ',
        '█   █',
        '█   █',
        '█  █ ',
        ' ██ █'
    ],
    'R': [
        '████ ',
        '█   █',
        '████ ',
        '█  █ ',
        '█   █'
    ],
    'S': [
        ' ███ ',
        '█    ',
        ' ███ ',
        '    █',
        ' ███ '
    ],
    'T': [
        '█████',
        '  █  ',
        '  █  ',
        '  █  ',
        '  █  '
    ],
    'U': [
        '█   █',
        '█   █',
        '█   █',
        '█   █',
        ' ███ '
    ],
    'V': [
        '█   █',
        '█   █',
        '█   █',
        ' █ █ ',
        '  █  '
    ],
    'W': [
        '█   █',
        '█   █',
        '█ █ █',
        '██ ██',
        '█   █'
    ],
    'X': [
        '█   █',
        ' █ █ ',
        '  █  ',
        ' █ █ ',
        '█   █'
    ],
    'Y': [
        '█   █',
        ' █ █ ',
        '  █  ',
        '  █  ',
        '  █  '
    ],
    'Z': [
        '█████',
        '   █ ',
        '  █  ',
        ' █   ',
        '█████'
    ],
    '0': [
        ' ███ ',
        '█   █',
        '█  ██',
        '█   █',
        ' ███ '
    ],
    '1': [
        '  █  ',
        ' ██  ',
        '  █  ',
        '  █  ',
        ' ███ '
    ],
    '2': [
        ' ███ ',
        '█   █',
        '  █  ',
        ' █   ',
        '█████'
    ],
    '3': [
        '████ ',
        '    █',
        ' ███ ',
        '    █',
        '████ '
    ],
    '4': [
        '█   █',
        '█   █',
        '█████',
        '    █',
        '    █'
    ],
    '5': [
        '█████',
        '█    ',
        '████ ',
        '    █',
        '████ '
    ],
    '6': [
        ' ███ ',
        '█    ',
        '████ ',
        '█   █',
        ' ███ '
    ],
    '7': [
        '█████',
        '    █',
        '   █ ',
        '  █  ',
        '  █  '
    ],
    '8': [
        ' ███ ',
        '█   █',
        ' ███ ',
        '█   █',
        ' ███ '
    ],
    '9': [
        ' ███ ',
        '█   █',
        ' ████',
        '    █',
        ' ███ '
    ],
    ' ': [
        '     ',
        '     ',
        '     ',
        '     ',
        '     '
    ],
    '!': [
        '  █  ',
        '  █  ',
        '  █  ',
        '     ',
        '  █  '
    ],
    '?': [
        ' ███ ',
        '█   █',
        '  ██ ',
        '     ',
        '  █  '
    ],
    '.': [
        '     ',
        '     ',
        '     ',
        '     ',
        '  █  '
    ],
    ':': [
        '     ',
        '  █  ',
        '     ',
        '  █  ',
        '     '
    ],
    '-': [
        '     ',
        '     ',
        '████ ',
        '     ',
        '     '
    ],
    '+': [
        '     ',
        '  █  ',
        '█████',
        '  █  ',
        '     '
    ],
    '*': [
        '  █  ',
        ' ███ ',
        '█████',
        ' ███ ',
        '  █  '
    ],
    '/': [
        '    █',
        '   █ ',
        '  █  ',
        ' █   ',
        '█    '
    ],
    '(': [
        '  █  ',
        ' █   ',
        ' █   ',
        ' █   ',
        '  █  '
    ],
    ')': [
        '  █  ',
        '   █ ',
        '   █ ',
        '   █ ',
        '  █  '
    ],
    '<': [
        '   █ ',
        '  █  ',
        ' █   ',
        '  █  ',
        '   █ '
    ],
    '>': [
        '  █  ',
        '   █ ',
        ' █   ',
        '   █ ',
        '  █  '
    ],
    '=': [
        '     ',
        '████ ',
        '     ',
        '████ ',
        '     '
    ],
    '_': [
        '     ',
        '     ',
        '     ',
        '     ',
        '█████'
    ],
    '@': [
        ' ███ ',
        '█   █',
        '█ ██ ',
        '█ █  ',
        ' ███ '
    ]
};

// Get density characters
function getDensityChars() {
    const density = densities[currentDensity].chars;
    const customChar = outputChar.value;
    return [customChar, density[1], density[2], density[3], ' '];
}

// Render a character based on font style
function renderPixel(char, pixel, lineIndex, colIndex, fontKey, densityChars, patternLine) {
    if (pixel === ' ') return ' ';
    
    const charToUse = densityChars[0];
    
    switch (fontKey) {
        case 'block':
            return charToUse;
        case 'banner':
            return '#';
        case 'bubble':
            return 'O';
        case 'digital':
            if (lineIndex === 0) return '_';
            if (lineIndex === 2) return '-';
            if (lineIndex === 4) return '_';
            return '|';
        case 'minimal':
            // Check for corners
            const isTop = lineIndex === 0;
            const isBottom = lineIndex === 4;
            const isLeft = colIndex === 0 || (colIndex > 0 && patternLine[colIndex-1] === ' ');
            const isRight = colIndex === patternLine.length - 1 || (colIndex < patternLine.length - 1 && patternLine[colIndex+1] === ' ');
            
            if ((isTop || isBottom) && (isLeft || isRight)) return '+';
            if (isTop || isBottom || lineIndex === 2) return '-';
            return '|';
        case 'slant':
            if (lineIndex < 2) return '/';
            if (lineIndex === 2) return '_';
            return '\\';
        default:
            return charToUse;
    }
}

// Generate ASCII art
function generateASCII() {
    const text = textInput.value.toUpperCase() || 'ASCII';
    const densityChars = getDensityChars();
    const spacingVal = parseInt(spacing.value);
    const fontKey = currentFont;
    
    // Initialize result lines
    const result = ['', '', '', '', ''];
    
    for (const char of text) {
        const pattern = charMap[char] || charMap[' '];
        for (let i = 0; i < 5; i++) {
            let line = '';
            const patternLine = pattern[i];
            
            for (let j = 0; j < patternLine.length; j++) {
                const pixel = patternLine[j];
                let renderedPixel = renderPixel(char, pixel, i, j, fontKey, densityChars, patternLine);
                
                if (isInverted) {
                    renderedPixel = renderedPixel === ' ' ? densityChars[0] : ' ';
                }
                
                line += renderedPixel;
            }
            
            // Post-processing for certain fonts to make them look better
            if (fontKey === 'digital' && (i === 0 || i === 2 || i === 4)) {
                line = line.replace(/--/g, '-_');
            }

            result[i] += line + ' '.repeat(spacingVal);
        }
    }
    
    let ascii = result.join('\n');
    
    if (fontKey === 'slant') {
        ascii = applySlantEffect(ascii);
    }
    
    previewContainer.textContent = ascii;
}

function applySlantEffect(text) {
    const lines = text.split('\n');
    const maxOffset = lines.length - 1;
    return lines.map((line, i) => ' '.repeat(maxOffset - i) + line).join('\n');
}

// Copy to clipboard
async function copyToClipboard() {
    const text = previewContainer.textContent;
    try {
        await navigator.clipboard.writeText(text);
        copyBtn.classList.add('copied-animation');
        document.getElementById('copyIcon').textContent = '✅';
        document.getElementById('copyText').textContent = 'Copied!';
        
        setTimeout(() => {
            copyBtn.classList.remove('copied-animation');
            document.getElementById('copyIcon').textContent = '📋';
            document.getElementById('copyText').textContent = 'Copy to Clipboard';
        }, 2000);
    } catch (err) {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
}

// Download as text file
function downloadASCII() {
    const text = previewContainer.textContent;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ascii-art.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// Event Listeners
textInput.addEventListener('input', () => {
    charCount.textContent = textInput.value.length;
    generateASCII();
});

outputChar.addEventListener('change', generateASCII);
spacing.addEventListener('change', generateASCII);
copyBtn.addEventListener('click', copyToClipboard);
invertBtn.addEventListener('click', () => {
    isInverted = !isInverted;
    generateASCII();
});
downloadBtn.addEventListener('click', downloadASCII);

// Example buttons
document.querySelectorAll('.example-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        textInput.value = btn.textContent;
        charCount.textContent = btn.textContent.length;
        generateASCII();
    });
});

// Color presets for preview
const colorPresets = [
    { bg: '#000000', fg: '#22c55e' },
    { bg: '#1a1a2e', fg: '#f472b6' },
    { bg: '#0f172a', fg: '#60a5fa' },
    { bg: '#000000', fg: '#fbbf24' }
];

// Initialize
initFontStyles();
initDensityOptions();
generateASCII();

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        copyToClipboard();
    }
});
