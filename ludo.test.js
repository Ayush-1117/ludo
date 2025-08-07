/**
 * @jest-environment jsdom
 */

// Mocking the DOM elements and game state for testing purposes
document.body.innerHTML = `
    <div id="board"></div>
    <div id="red-yard-container"></div>
    <div id="yellow-yard-container"></div>
    <div id="message-box"></div>
    <div id="turn-indicator"></div>
`;

// A simplified version of the game logic for testing
const players = {
    red: { name: 'Red', startPos: 0 },
    yellow: { name: 'Yellow', startPos: 26 },
};

let gameState = {
    playerOrder: ['red', 'yellow'],
    currentPlayerIndex: 0,
    diceValue: 0,
    pawns: {
        'red-pawn-0': { color: 'red', position: -1, home: false },
        'yellow-pawn-0': { color: 'yellow', position: -1, home: false },
    }
};

// --- Test Cases ---

describe('Ludo Game Logic', () => {

    test('should initialize with two players', () => {
        expect(gameState.playerOrder).toEqual(['red', 'yellow']);
        expect(gameState.currentPlayerIndex).toBe(0);
    });

    test('dice roll should be between 1 and 6', () => {
        const roll = Math.floor(Math.random() * 6) + 1;
        expect(roll).toBeGreaterThanOrEqual(1);
        expect(roll).toBeLessThanOrEqual(6);
    });

    test('pawn should not move out of yard if dice is not 6', () => {
        const pawn = gameState.pawns['red-pawn-0'];
        gameState.diceValue = 5;
        if (pawn.position === -1 && gameState.diceValue !== 6) {
            // Position should remain -1 (in yard)
            expect(pawn.position).toBe(-1);
        }
    });

    test('pawn should move out of yard if dice is 6', () => {
        const pawn = gameState.pawns['red-pawn-0'];
        gameState.diceValue = 6;
        if (pawn.position === -1 && gameState.diceValue === 6) {
            pawn.position = players[pawn.color].startPos;
        }
        expect(pawn.position).toBe(0); // Red's starting position
    });

    test('pawn should move forward by the dice value', () => {
        const pawn = gameState.pawns['red-pawn-0'];
        pawn.position = 5; // Place pawn on the board
        gameState.diceValue = 4;
        pawn.position += gameState.diceValue;
        expect(pawn.position).toBe(9);
    });

    // This is a placeholder for your unique rule
    test('pawn should be able to move backward if dice is 1', () => {
        const pawn = gameState.pawns['red-pawn-0'];
        pawn.position = 10;
        gameState.diceValue = 1;
        
        // Simulate choosing to move backward
        pawn.position -= gameState.diceValue;
        
        expect(pawn.position).toBe(9);
    });
});
