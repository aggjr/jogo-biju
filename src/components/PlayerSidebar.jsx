import React from 'react';
import './PlayerSidebar.css';

const PlayerSidebar = () => {
    // 5 placeholder players
    const players = [
        { id: 1, name: 'Jogador 1', money: 1500, cards: 0 },
        { id: 2, name: 'Jogador 2', money: 1500, cards: 0 },
        { id: 3, name: 'Jogador 3', money: 1500, cards: 0 },
        { id: 4, name: 'Jogador 4', money: 1500, cards: 0 },
        { id: 5, name: 'Jogador 5', money: 1500, cards: 0 },
    ];

    return (
        <div className="player-sidebar">
            <h2>Jogadores</h2>
            <div className="player-list">
                {players.map(player => (
                    <div key={player.id} className="player-card">
                        <div className="player-header">
                            <span className="player-icon">👤</span>
                            <span className="player-name">{player.name}</span>
                        </div>
                        <div className="player-stats">
                            <div className="stat-row">
                                <span className="stat-label">Saldo:</span>
                                <span className="stat-value money">R$ {player.money}</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Cartas:</span>
                                <span className="stat-value cards">{player.cards}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlayerSidebar;
