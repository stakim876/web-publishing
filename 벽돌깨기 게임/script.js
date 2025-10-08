// 벽돌 설정
const brickRowConut = 5;
const brickColumnCount = 8;
const brickwidth = 50;
const brickHeight = 20;
const brickPadding = 10;
const brickOffsetTop = 30;
const brickoffsetLeft = 35;

// 벽돌 배열 초기화
const bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowConut; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1};
    }
}