export function parsePuzzle(puzzle){
    const lines=puzzle.split('\n');
    const grid=[];

    for(const line of lines){
        const row=[];
        for(const char of line){
            if (char>='0' && char<='9'){
                row.push(parseInt(char));
            }else if (char==='.'){
                row.push('.')
            }else{
                return null;
            }
        }
        grid.push(row);
    }
    return grid;
}


export function getHorizontalLength(grid, row, col){
    let length=0;
    for(let j=col;j<grid[0].length && grid[row][j]!='.';j++){
        length++;
    }
    return length;
}


export function getVerticalLength(grid, row, col){
    let length=0;
    for(let i=row;i<grid.length && grid[i][col]!='.';i++){
        length ++
    }
    return length;
}


export function findWordSlots(grid){
    const slots=[];
    const rows=grid.length;
    const cols=grid[0].length

    for(let i=0;i<rows;i++){
        for(let j=0;j<cols;j++){
            if(typeof grid[i][j]==='number' && grid[i][j]>0){
                const startCount = grid[i][j]
                let slotsAdded=0
                
                let hLen=getHorizontalLength(grid,i,j);
                if(hLen>1 && slotsAdded<startCount){
                    slots.push({row:i, col:j, length: hLen, direction:'horizontal'});
                    slotsAdded++
                }

                let vLen=getHorizontalLength(grid,i,j);
                if (vLen>1 && slotsAdded<startCount){
                    slots.push({row:i, col:j,length:vLen, direction:'vertical'});
                    slotsAdded++;
                }
            }
        }
    }
    return slots;
}
