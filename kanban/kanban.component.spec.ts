import { moveBoard, sampleBoard } from './kanban.component';

describe('Kanban moves', () => {
  it('moves cards without changing the parent data', () => {
    const source = sampleBoard();
    const result = moveBoard(source, 0, 0, 1, 1);
    expect(result[1].cards[1].id).toBe('01');
    expect(source[0].cards.length).toBe(3);
    expect(result[0].cards.length).toBe(2);
  });
  it('reorders columns and cards', () => {
    const board = moveBoard(sampleBoard(), 0, -1, 2);
    expect(board[2].title).toBe('To do');
    expect(moveBoard(board, 2, 0, 2, 2)[2].cards[2].id).toBe('01');
  });
});
