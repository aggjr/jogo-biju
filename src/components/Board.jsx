import React from 'react';
import './Board.css';
import foccusLogo from '../assets/foccus_logo.png'; // Keeping import just in case, but unused now
import parqueImg from '../assets/parque_jujubinha.jpg';
import auroraImg from '../assets/aurora.png';

const Board = () => {
    // Generate 20 spaces
    const spaces = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        label: `Casa ${i + 1}`,
        type: 'property' // default
    }));

    // Custom Labels
    spaces[0].label = "INÍCIO\nGANHE 20 NOTAS"; // Casa 1 (using newline for wrap)
    spaces[1].label = "PARQUE DA JUJUBINHA"; // Casa 2

    // Function to determine grid area based on index (0-19) for a 6x6 grid loop
    const getGridArea = (index) => {
        // Top Row: 0,1,2,3,4,5 -> Row 1, Cols 1-6
        if (index >= 0 && index <= 5) return `1 / ${index + 1} / 2 / ${index + 2}`;

        // Right Col: 6,7,8,9 -> Rows 2-5, Col 6
        if (index >= 6 && index <= 9) return `${index - 4} / 6 / ${index - 3} / 7`;

        // Bottom Row: 10,11,12,13,14,15 -> Row 6, Cols 6-1 (Reversed)
        // Index 10 is bottom-right (Row 6, Col 6)
        // Index 15 is bottom-left (Row 6, Col 1)
        if (index >= 10 && index <= 15) {
            const col = 6 - (index - 10);
            return `6 / ${col} / 7 / ${col + 1}`;
        }

        // Left Col: 16,17,18,19 -> Rows 5-2, Col 1 (Reversed)
        // Index 16 is Row 5, Col 1
        // Index 19 is Row 2, Col 1
        if (index >= 16 && index <= 19) {
            const row = 6 - (index - 15); // 16->5, 17->4...
            return `${row} / 1 / ${row + 1} / 2`;
        }
        return '';
    };

    return (
        <div className="board-container">
            <div className="board-grid">
                {spaces.map((space) => (
                    <div
                        key={space.id}
                        className={`board-space ${space.id === 0 || space.id === 1 ? 'image-space' : ''}`}
                        style={{ gridArea: getGridArea(space.id) }}
                    >
                        {space.id === 0 ? (
                            <div className="image-content" style={{ backgroundImage: `url(${auroraImg})` }}>
                                <span className="image-label">{space.label}</span>
                            </div>
                        ) : space.id === 1 ? (
                            <div className="image-content" style={{ backgroundImage: `url(${parqueImg})` }}>
                                <span className="image-label">{space.label}</span>
                            </div>
                        ) : (
                            <div className="space-content">
                                <span>{space.label}</span>
                            </div>
                        )}
                    </div>
                ))}

                {/* Center Area */}
                <div className="board-center">
                    <h1>JOGO BIJU</h1>
                    <p>Role os dados!</p>
                </div>
            </div>
        </div>
    );
};

export default Board;
