// function getHorizontalLength(grid, row, col) {
//     console.log(`\n=== getHorizontalLength(grid, ${row}, ${col}) ===`);
//     console.log("Grid:");
//     grid.forEach((r, i) => console.log(`  Row ${i}: [${r.join(', ')}]`));
//     console.log(`Starting at position (${row}, ${col}): "${grid[row][col]}"`);
    
//     let length = 0;
//     console.log("Initial length:", length);
    
//     for (let j = col; j < grid[0].length && grid[row][j] !== '.'; j++) {
//         console.log(`  Checking column ${j}: "${grid[row][j]}"`);
        
//         if (grid[row][j] !== '.') {
//             length++;
//             console.log(`    → Not a dot, incrementing length to: ${length}`);
//         }
        
//         // Check if we'll continue or stop
//         if (j + 1 < grid[0].length) {
//             if (grid[row][j + 1] === '.') {
//                 console.log(`    → Next cell (${j + 1}) is a dot, will stop after this`);
//             } else if (j + 1 >= grid[0].length) {
//                 console.log(`    → Reached end of row, will stop after this`);
//             }
//         } else {
//             console.log(`    → Reached end of row`);
//         }
//     }
    
//     console.log(`Final length: ${length}`);
//     return length;
// }

// // Test with example grid
// const testGrid = [
//     [1, 2, 3, '.', 5],
//     [4, '.', 6, 7, 8],
//     [9, 1, 2, '.', 4]
// ];

// console.log("Testing different starting positions:");

// // Test case 1: Start at beginning, hits dot
// getHorizontalLength(testGrid, 0, 0);

// // Test case 2: Start in middle, hits dot  
// getHorizontalLength(testGrid, 0, 1);

// // Test case 3: Start at dot (should return 0)
// getHorizontalLength(testGrid, 1, 1);

// // Test case 4: Goes to end of row
// getHorizontalLength(testGrid, 1, 2);

// // Test case 5: Single cell before dot
// getHorizontalLength(testGrid, 0, 4);



function getVerticalLength(grid, row, col) {
    console.log(`\n=== getVerticalLength(grid, ${row}, ${col}) ===`);
    console.log("Grid:");
    grid.forEach((r, i) => console.log(`  Row ${i}: [${r.join(', ')}]`));
    console.log(`Starting at position (${row}, ${col}): "${grid[row][col]}"`);
    console.log(`Checking column ${col} vertically...`);
    
    let length = 0;
    console.log("Initial length:", length);
    
    for (let i = row; i < grid.length && grid[i][col] !== '.'; i++) {
        console.log(`  Checking row ${i}: "${grid[i][col]}"`);
        
        if (grid[i][col] !== '.') {
            length++;
            console.log(`    → Not a dot, incrementing length to: ${length}`);
        }
        
        // Check if we'll continue or stop
        if (i + 1 < grid.length) {
            if (grid[i + 1][col] === '.') {
                console.log(`    → Next cell (row ${i + 1}) is a dot, will stop after this`);
            }
        } else {
            console.log(`    → Reached bottom of grid`);
        }
    }
    
    console.log(`Final length: ${length}`);
    return length;
}

// Test with example grid
const testGrid = [
    [1, 2, 3, '.'],
    [4, '.', 6, 7],
    [8, 9, '.', 1],
    ['.', 5, 2, 3]
];

console.log("Testing different starting positions:");

// Test case 1: Full column from top
getVerticalLength(testGrid, 0, 0);

// Test case 2: Hits dot quickly
getVerticalLength(testGrid, 0, 1);

// Test case 3: Start at dot (should return 0)
getVerticalLength(testGrid, 1, 1);

// Test case 4: Start in middle, goes to bottom
getVerticalLength(testGrid, 1, 2);

// Test case 5: Start at bottom row
getVerticalLength(testGrid, 3, 3);
