function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowConut; r++) {
            if (bricks[c][r].status === 1) {
                const brickX = c * (brickwidth + brickPadding) + brickoffsetLeft;
                const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;
            }
        }
    }
}