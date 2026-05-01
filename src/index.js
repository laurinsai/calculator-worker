const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>iOS Calculator</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif;
            background: #000;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        
        .calculator {
            background: #000;
            width: 100%;
            max-width: 400px;
            padding: 20px;
        }
        
        .display {
            text-align: right;
            padding: 20px 10px;
            margin-bottom: 10px;
        }
        
        .current {
            color: #fff;
            font-size: 4rem;
            font-weight: 300;
            word-wrap: break-word;
            overflow-wrap: break-word;
            min-height: 80px;
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
        }
        
        .buttons {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
        }
        
        button {
            border: none;
            border-radius: 50%;
            font-size: 1.75rem;
            font-weight: 400;
            width: 100%;
            aspect-ratio: 1;
            cursor: pointer;
            transition: all 0.1s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        button:active {
            opacity: 0.8;
            transform: scale(0.95);
        }
        
        .number {
            background: #333;
            color: #fff;
        }
        
        .number:hover {
            background: #737373;
        }
        
        .zero {
            grid-column: span 2;
            border-radius: 9999px;
            aspect-ratio: auto;
            justify-content: flex-start;
            padding-left: 32px;
        }
        
        .function {
            background: #a5a5a5;
            color: #000;
            font-size: 1.5rem;
        }
        
        .function:hover {
            background: #d4d4d2;
        }
        
        .operator {
            background: #ff9f0c;
            color: #fff;
            font-size: 2rem;
            font-weight: 400;
        }
        
        .operator:hover {
            background: #fff;
            color: #ff9f0c;
        }
        
        .operator.active {
            background: #fff;
            color: #ff9f0c;
        }
        
        .equals {
            background: #ff9f0c;
            color: #fff;
            font-size: 2rem;
        }
        
        .equals:hover {
            background: #fff;
            color: #ff9f0c;
        }
        
        @media (max-width: 400px) {
            .current {
                font-size: 3.5rem;
            }
            
            button {
                font-size: 1.5rem;
            }
            
            .operator, .equals {
                font-size: 1.75rem;
            }
        }
    </style>
</head>
<body>
    <div class="calculator">
        <div class="display">
            <div class="current" id="current">0</div>
        </div>
        <div class="buttons">
            <button class="function" onclick="clearAll()" id="ac">AC</button>
            <button class="function" onclick="toggleSign()">±</button>
            <button class="function" onclick="percentage()">%</button>
            <button class="operator" onclick="setOperator('/')" id="op-/">÷</button>
            
            <button class="number" onclick="appendNumber('7')">7</button>
            <button class="number" onclick="appendNumber('8')">8</button>
            <button class="number" onclick="appendNumber('9')">9</button>
            <button class="operator" onclick="setOperator('*')" id="op-*">×</button>
            
            <button class="number" onclick="appendNumber('4')">4</button>
            <button class="number" onclick="appendNumber('5')">5</button>
            <button class="number" onclick="appendNumber('6')">6</button>
            <button class="operator" onclick="setOperator('-')" id="op--">−</button>
            
            <button class="number" onclick="appendNumber('1')">1</button>
            <button class="number" onclick="appendNumber('2')">2</button>
            <button class="number" onclick="appendNumber('3')">3</button>
            <button class="operator" onclick="setOperator('+')" id="op-+">+</button>
            
            <button class="number zero" onclick="appendNumber('0')">0</button>
            <button class="number" onclick="appendDecimal()">.</button>
            <button class="equals" onclick="calculate()">=</button>
        </div>
    </div>
    
    <script>
        let currentValue = '0';
        let previousValue = '';
        let operator = null;
        let shouldResetScreen = false;
        
        const currentDisplay = document.getElementById('current');
        const acButton = document.getElementById('ac');
        
        function updateDisplay() {
            currentDisplay.textContent = currentValue;
            
            // Update AC button text
            acButton.textContent = currentValue !== '0' || operator ? 'C' : 'AC';
            
            // Update active operator button
            document.querySelectorAll('.operator').forEach(btn => btn.classList.remove('active'));
            if (operator) {
                const opBtn = document.getElementById('op-' + operator);
                if (opBtn) opBtn.classList.add('active');
            }
        }
        
        function appendNumber(num) {
            if (shouldResetScreen) {
                currentValue = num;
                shouldResetScreen = false;
            } else {
                currentValue = currentValue === '0' ? num : currentValue + num;
            }
            updateDisplay();
        }
        
        function appendDecimal() {
            if (shouldResetScreen) {
                currentValue = '0.';
                shouldResetScreen = false;
            } else if (!currentValue.includes('.')) {
                currentValue += '.';
            }
            updateDisplay();
        }
        
        function setOperator(op) {
            if (operator !== null && !shouldResetScreen) {
                calculate();
            }
            previousValue = currentValue;
            operator = op;
            shouldResetScreen = true;
            updateDisplay();
        }
        
        function calculate() {
            if (operator === null || previousValue === '') return;
            
            const prev = parseFloat(previousValue);
            const current = parseFloat(currentValue);
            
            if (isNaN(prev) || isNaN(current)) return;
            
            let result;
            switch (operator) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '*':
                    result = prev * current;
                    break;
                case '/':
                    if (current === 0) {
                        result = 'Error';
                    } else {
                        result = prev / current;
                    }
                    break;
                default:
                    return;
            }
            
            if (result !== 'Error') {
                result = Math.round(result * 1000000000) / 1000000000;
            }
            
            currentValue = result.toString();
            operator = null;
            previousValue = '';
            shouldResetScreen = true;
            updateDisplay();
        }
        
        function clearAll() {
            if (currentValue !== '0' && !operator) {
                currentValue = '0';
            } else {
                currentValue = '0';
                previousValue = '';
                operator = null;
                shouldResetScreen = false;
            }
            updateDisplay();
        }
        
        function toggleSign() {
            if (currentValue !== '0' && currentValue !== 'Error') {
                currentValue = currentValue.startsWith('-') 
                    ? currentValue.slice(1) 
                    : '-' + currentValue;
            }
            updateDisplay();
        }
        
        function percentage() {
            if (currentValue !== 'Error') {
                const value = parseFloat(currentValue);
                if (!isNaN(value)) {
                    currentValue = (value / 100).toString();
                }
            }
            updateDisplay();
        }
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
            if (e.key === '.') appendDecimal();
            if (e.key === '+') setOperator('+');
            if (e.key === '-') setOperator('-');
            if (e.key === '*') setOperator('*');
            if (e.key === '/') { e.preventDefault(); setOperator('/'); }
            if (e.key === 'Enter' || e.key === '=') calculate();
            if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') clearAll();
            if (e.key === '%') percentage();
        });
        
        updateDisplay();
    </script>
</body>
</html>`;

export default {
  async fetch(request) {
    return new Response(html, {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
      },
    });
  },
};
