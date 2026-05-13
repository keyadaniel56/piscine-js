function crosswordSolver(emptyPuzzle, words) {
    try {
        // Validate inputs
        if (!emptyPuzzle || !Array.isArray(words)) {
            console.log('Error');
            return;
        }

        // Parse puzzle into 2D grid
        const grid = parsePuzzle(emptyPuzzle);
        if (!grid) {
            console.log('Error');
            return;
        }

        // Find word slots (where words can be placed)
        const slots = findWordSlots(grid);
        
        // Must have same number of slots as words
        if (slots.length !== words.length) {
            console.log('Error');
            return;
        }

        // Solve using backtracking
        const solutions = [];
        solve(grid, slots, words, 0, new Array(words.length).fill(false), solutions);
        
        if (solutions.length === 1) {
            console.log(formatSolution(solutions[0]));
        } else {
            console.log('Error');
        }
    } catch (error) {
        console.log('Error');
    }
}

function parsePuzzle(puzzle) {
    const lines = puzzle.split('\n');
    const grid = [];
    
    for (const line of lines) {
        const row = [];
        for (const char of line) {
            if (char >= '0' && char <= '9') {
                row.push(parseInt(char));
            } else if (char === '.') {
                row.push('.');
            } else {
                return null;
            }
        }
        grid.push(row);
    }
    
    return grid;
}

function findWordSlots(grid) {
    const slots = [];
    const rows = grid.length;
    const cols = grid[0].length;
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (typeof grid[i][j] === 'number' && grid[i][j] > 0) {
                const startCount = grid[i][j];
                let slotsAdded = 0;
                
                // Check horizontal direction
                let hLen = getHorizontalLength(grid, i, j);
                if (hLen > 1 && slotsAdded < startCount) {
                    slots.push({ row: i, col: j, length: hLen, direction: 'horizontal' });
                    slotsAdded++;
                }
                
                // Check vertical direction
                let vLen = getVerticalLength(grid, i, j);
                if (vLen > 1 && slotsAdded < startCount) {
                    slots.push({ row: i, col: j, length: vLen, direction: 'vertical' });
                    slotsAdded++;
                }
            }
        }
    }
    
    return slots;
}

function getHorizontalLength(grid, row, col) {
    let length = 0;
    for (let j = col; j < grid[0].length && grid[row][j] !== '.'; j++) {
        length++;
    }
    return length;
}

function getVerticalLength(grid, row, col) {
    let length = 0;
    for (let i = row; i < grid.length && grid[i][col] !== '.'; i++) {
        length++;
    }
    return length;
}

function solve(grid, slots, words, slotIndex, usedWords, solutions) {
    if (solutions.length > 1) return; // Stop if multiple solutions found
    
    if (slotIndex === slots.length) {
        solutions.push(copyGrid(grid));
        return;
    }
    
    const slot = slots[slotIndex];
    
    for (let i = 0; i < words.length; i++) {
        if (usedWords[i]) continue;
        
        const word = words[i];
        if (word.length !== slot.length) continue;
        
        if (canPlaceWord(grid, slot, word)) {
            const backup = placeWord(grid, slot, word);
            usedWords[i] = true;
            
            solve(grid, slots, words, slotIndex + 1, usedWords, solutions);
            
            restoreWord(grid, slot, backup);
            usedWords[i] = false;
        }
    }
}

function canPlaceWord(grid, slot, word) {
    for (let i = 0; i < word.length; i++) {
        const row = slot.direction === 'horizontal' ? slot.row : slot.row + i;
        const col = slot.direction === 'horizontal' ? slot.col + i : slot.col;
        
        const cell = grid[row][col];
        if (typeof cell === 'string' && cell !== word[i]) {
            return false;
        }
    }
    return true;
}

function placeWord(grid, slot, word) {
    const backup = [];
    for (let i = 0; i < word.length; i++) {
        const row = slot.direction === 'horizontal' ? slot.row : slot.row + i;
        const col = slot.direction === 'horizontal' ? slot.col + i : slot.col;
        
        backup.push(grid[row][col]);
        grid[row][col] = word[i];
    }
    return backup;
}

function restoreWord(grid, slot, backup) {
    for (let i = 0; i < backup.length; i++) {
        const row = slot.direction === 'horizontal' ? slot.row : slot.row + i;
        const col = slot.direction === 'horizontal' ? slot.col + i : slot.col;
        
        grid[row][col] = backup[i];
    }
}

function copyGrid(grid) {
    return grid.map(row => [...row]);
}

function formatSolution(grid) {
    return grid.map(row => 
        row.map(cell => typeof cell === 'string' ? cell : (cell === '.' ? '.' : 'i')).join('')
    ).join('\n');
}

module.exports = crosswordSolver;


const emptyPuzzle = `2001
0..0
1000
0..0`;
const words = ["casa", "alan", "ciao", "anta"];

crosswordSolver(emptyPuzzle, words);