// ==========================================
// Masar AI Dashboard Core
// Version 6.5
// ==========================================

export const Dashboard = {

    career: null,

    progress: {
        completed: [],
        percent: 0
    },

    init(careerData) {

        this.career = careerData;

        console.log("🚀 Dashboard Core Ready");

    }

};