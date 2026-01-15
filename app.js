/**
 * Chess Move Visualizer - Skeleton
 */

// --- Configuration & Constantes ---
const PIECES = {
    white: {
        P: '♙', R: '♖', N: '♘', B: '♗', Q: '♕', K: '♔'
    },
    black: {
        P: '♟', R: '♜', N: '♞', B: '♝', Q: '♛', K: '♚'
    }
};

// --- État de l'application ---
/**
 * Le plateau est représenté par un tableau 2D de 8x8.
 * Chaque case contient soit null (vide), soit un objet pièce :
 * { type: 'P', color: 'white' }
 * Les types sont : 'P' (Pion), 'R' (Tour), 'N' (Cavalier), 'B' (Fou), 'Q' (Reine), 'K' (Roi)
 */
let board = []; 
let selectedSquare = null; // {x, y} ou null si aucune pièce n'est sélectionnée
let possibleMoves = []; // Liste des coups possibles pour la pièce sélectionnée [{x, y, type}, ...]
let currentPlayer = 'white'; // 'white' ou 'black'

// --- Initialisation ---
function initGame() {
    createBoardData();
    renderBoard();
    updateUI();
    
    // Gestionnaire de clic sur le bouton Reset
    document.getElementById('reset-btn').addEventListener('click', () => {
        currentPlayer = 'white';
        selectedSquare = null;
        possibleMoves = [];
        initGame();
        document.getElementById('log').innerHTML = '';
        addLog("Partie réinitialisée");
    });

    console.log("Jeu initialisé.");
}

/**
 * Crée la structure de données initiale du plateau
 */
function createBoardData() {
    board = Array(8).fill(null).map(() => Array(8).fill(null));

    // Exemple de placement initial simplifié (quelques pièces pour le test)
    // À compléter par les étudiants pour un jeu complet
    
    // Pièces Noires
    board[0][0] = { type: 'R', color: 'black' };
    board[0][1] = { type: 'N', color: 'black' };
    board[0][2] = { type: 'B', color: 'black' };
    board[0][3] = { type: 'Q', color: 'black' };
    board[0][4] = { type: 'K', color: 'black' };
    board[0][5] = { type: 'B', color: 'black' };
    board[0][6] = { type: 'N', color: 'black' };
    board[0][7] = { type: 'R', color: 'black' };
    for (let i = 0; i < 8; i++) board[1][i] = { type: 'P', color: 'black' };

    // Pièces Blanches
    board[7][0] = { type: 'R', color: 'white' };
    board[7][1] = { type: 'N', color: 'white' };
    board[7][2] = { type: 'B', color: 'white' };
    board[7][3] = { type: 'Q', color: 'white' };
    board[7][4] = { type: 'K', color: 'white' };
    board[7][5] = { type: 'B', color: 'white' };
    board[7][6] = { type: 'N', color: 'white' };
    board[7][7] = { type: 'R', color: 'white' };
    for (let i = 0; i < 8; i++) board[6][i] = { type: 'P', color: 'white' };
}

/**
 * Gère le clic sur une case
 */
function handleSquareClick(x, y) {
    const piece = board[y][x];

    // Cas 1 : On clique sur un coup possible (déplacement)
    const move = possibleMoves.find(m => m.x === x && m.y === y);
    if (move) {
        executeMove(selectedSquare, move);
        return;
    }

    // Cas 2 : On clique sur une pièce de sa couleur (sélection)
    if (piece && piece.color === currentPlayer) {
        selectedSquare = { x, y };
        possibleMoves = getLegalMoves(x, y);
        renderBoard();
        return;
    }

    // Cas 3 : On clique ailleurs (désélection)
    selectedSquare = null;
    possibleMoves = [];
    renderBoard();
}

/**
 * Exécute le déplacement d'une pièce
 */
function executeMove(from, to) {
    const piece = board[from.y][from.x];
    const targetPiece = board[to.y][to.x];

    // Mise à jour de la structure de données
    board[to.y][to.x] = piece;
    board[from.y][from.x] = null;

    // Historique
    const captureText = targetPiece ? ` (capture ${targetPiece.type})` : '';
    addLog(`${currentPlayer === 'white' ? 'Blanc' : 'Noir'} : ${piece.type} ${indexToCoord(from.x, from.y)} → ${indexToCoord(to.x, to.y)}${captureText}`);

    // --- Changement de joueur ---
    // BONUS : Décommentez la ligne suivante pour activer l'alternance des tours
    // currentPlayer = currentPlayer === 'white' ? 'black' : 'white';
    
    // Réinitialisation de la sélection
    selectedSquare = null;
    possibleMoves = [];
    
    // Rafraîchissement
    renderBoard();
    updateUI();
}

/**
 * Calcule tous les coups légaux pour une pièce donnée
 */
function getLegalMoves(x, y) {
    const piece = board[y][x];
    if (!piece) return [];

    let moves = [];
    switch (piece.type) {
        case 'N': moves = getKnightMoves(x, y); break;
        case 'R': moves = getRookMoves(x, y); break;
        case 'B': moves = getBishopMoves(x, y); break;
        case 'P': moves = getPawnMoves(x, y); break;
        case 'Q': moves = getQueenMoves(x, y); break;
        case 'K': moves = getKingMoves(x, y); break;
    }
    return moves;
}

/**
 * Calcule les coups possibles pour un Pion
 */
function getPawnMoves(x, y) {
    console.log("À vous de jouer pour le Pion ! Attention au sens de déplacement selon la couleur.");
    return [];
}

/**
 * Calcule les coups possibles pour la Reine
 */
function getQueenMoves(x, y) {
    console.log("À vous de jouer pour la Reine ! Astuce : c'est un mix de la Tour et du Fou.");
    return [];
}

/**
 * Calcule les coups possibles pour le Roi
 */
function getKingMoves(x, y) {
    console.log("À vous de jouer pour le Roi !");
    return [];
}

/**
 * EXEMPLE : Calcule les coups possibles pour un Cavalier
 */
function getKnightMoves(x, y) {
    const piece = board[y][x];
    const moves = [];
    
    // Les 8 déplacements possibles du Cavalier
    const offsets = [
        {dx: 1, dy: 2}, {dx: 2, dy: 1}, {dx: 2, dy: -1}, {dx: 1, dy: -2},
        {dx: -1, dy: -2}, {dx: -2, dy: -1}, {dx: -2, dy: 1}, {dx: -1, dy: 2}
    ];

    offsets.forEach(off => {
        const nx = x + off.dx;
        const ny = y + off.dy;

        // 1. Vérifier si on est toujours sur l'échiquier
        if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
            const target = board[ny][nx];
            // 2. Vérifier si la case est vide ou occupée par un ennemi
            if (!target) {
                moves.push({ x: nx, y: ny, type: 'move' });
            } else if (target.color !== piece.color) {
                // TODO (Bonus) : Activer la capture en ajoutant la ligne suivante
                // moves.push({ x: nx, y: ny, type: 'capture' });
                console.log("Capture possible détectée mais non activée !");
            }
        }
    });

    return moves;
}

/**
 * TODO : Implémenter les mouvements de la Tour
 */
function getRookMoves(x, y) {
    const piece = board[y][x];
    const moves = [];
    
    // Une tour se déplace dans 4 directions : haut, bas, gauche, droite
    const directions = [
        {dx: 0, dy: 1}, {dx: 0, dy: -1}, {dx: 1, dy: 0}, {dx: -1, dy: 0}
    ];

    directions.forEach(dir => {
        let nx = x + dir.dx;
        let ny = y + dir.dy;

        // On continue d'avancer tant qu'on est sur le plateau
        while (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
            const target = board[ny][nx];
            
            if (!target) {
                // Case vide : on ajoute et on continue
                moves.push({ x: nx, y: ny, type: 'move' });
            } else {
                // Case occupée : si c'est un ennemi, on peut capturer
                if (target.color !== piece.color) {
                    // TODO (Bonus) : Activer la capture ici
                    // moves.push({ x: nx, y: ny, type: 'capture' });
                }
                // Dans tous les cas, une pièce bloque le chemin
                break;
            }
            nx += dir.dx;
            ny += dir.dy;
        }
    });

    return moves;
}

/**
 * TODO : Implémenter les mouvements du Fou
 */
function getBishopMoves(x, y) {
    // ASTUCE : C'est la même logique que la Tour, mais avec des directions diagonales !
    // Directions : {dx: 1, dy: 1}, {dx: 1, dy: -1}, {dx: -1, dy: 1}, {dx: -1, dy: -1}
    console.log("À vous de jouer pour le Fou !");
    return [];
}

/**
 * Convertit des coordonnées (0,0) en notation échecs (a8)
 */
function indexToCoord(x, y) {
    const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    return letters[x] + (8 - y);
}

/**
 * Génère le DOM de l'échiquier
 */
function renderBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = '';

    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.classList.add((x + y) % 2 === 0 ? 'light' : 'dark');
            
            // Gestion des surbrillances
            if (selectedSquare && selectedSquare.x === x && selectedSquare.y === y) {
                square.classList.add('selected');
            }
            
            const move = possibleMoves.find(m => m.x === x && m.y === y);
            if (move) {
                square.classList.add(move.type); // 'move' ou 'capture'
            }

            const piece = board[y][x];
            if (piece) {
                square.textContent = PIECES[piece.color][piece.type];
                square.classList.add(piece.color);
            }

            square.addEventListener('click', () => handleSquareClick(x, y));
            boardElement.appendChild(square);
        }
    }
}

function updateUI() {
    document.getElementById('current-player').textContent = currentPlayer === 'white' ? 'Blanc' : 'Noir';
}

function addLog(message) {
    const log = document.getElementById('log');
    const li = document.createElement('li');
    li.textContent = message;
    log.prepend(li);
}

// Lancement au chargement
window.addEventListener('DOMContentLoaded', initGame);
