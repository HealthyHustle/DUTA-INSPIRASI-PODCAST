// Firebase Configuration Placeholder
// USER: Replace with your actual Firebase config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "https://duta-inspirasi-podcast-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const db = firebase.database();

const FBService = {
    // Save Score
    saveScore: async (name, score) => {
        try {
            await db.ref("leaderboard").push({
                name: name,
                score: score,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
            console.log("Score saved successfully");
        } catch (error) {
            console.error("Error saving score:", error);
        }
    },

    // Listen to Leaderboard
    onLeaderboardUpdate: (callback) => {
        db.ref("leaderboard").orderByChild("score").on("value", (snapshot) => {
            const data = [];
            snapshot.forEach((childSnapshot) => {
                data.push(childSnapshot.val());
            });
            // Reverse for descending order
            callback(data.reverse());
        });
    },

    // Global Timer Sync
    getGlobalTimer: async () => {
        const snapshot = await db.ref("gameState/timer").once("value");
        return snapshot.val();
    },

    // Initialize Global Timer (for testing/admin)
    initGlobalTimer: (durationMinutes) => {
        const startTime = firebase.database.ServerValue.TIMESTAMP;
        const endTime = Date.now() + (durationMinutes * 60 * 1000); // This is local, better use server time offset
        db.ref("gameState/timer").set({
            startTime: startTime,
            duration: durationMinutes * 60 * 1000
        });
    },

    listenToTimer: (callback) => {
        db.ref("gameState/timer").on("value", (snapshot) => {
            callback(snapshot.val());
        });
    }
};
