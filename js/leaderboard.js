const Leaderboard = {
    tableBody: document.getElementById('leaderboard-body'),

    update: function(players, currentPlayerName) {
        this.tableBody.innerHTML = '';
        
        players.forEach((player, index) => {
            const tr = document.createElement('tr');
            if (player.name === currentPlayerName) {
                tr.classList.add('current-user');
            }
            
            tr.innerHTML = `
                <td>#${index + 1}</td>
                <td>${player.name} ${player.name === currentPlayerName ? '(You)' : ''}</td>
                <td>${player.score}</td>
            `;
            this.tableBody.appendChild(tr);
        });
    },

    getTop3: function(players) {
        return players.slice(0, 3);
    }
};
