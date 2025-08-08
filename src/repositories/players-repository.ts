import { PlayerModel } from "../models/players-model";
import { statisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
    {
        id: 1,
        name: "Lionel Messi",
        club: "Paris Saint-Germain",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 85,
            Shooting: 94,
            Passing: 91,
            Dribbling: 95,
            Defending: 38,
            Physical: 65,
        }
    },
    {
        id: 2,
        name: "Cristiano Ronaldo",
        club: "Al-Nassr (ex-Manchester United/Real Madrid)",
        nationality: "Portugal",
        position: "Forward",
        statistics: {
            Overall: 91,
            Pace: 87,
            Shooting: 93,
            Passing: 82,
            Dribbling: 88,
            Defending: 35,
            Physical: 78,
        }
    },
    {
        id: 3,
        name: "Kylian Mbappé",
        club: "Paris Saint-Germain",
        nationality: "France",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 97,
            Shooting: 89,
            Passing: 80,
            Dribbling: 92,
            Defending: 36,
            Physical: 77,
        }
    },
    {
        id: 4,
        name: "Erling Haaland",
        club: "Manchester City",
        nationality: "Norway",
        position: "Striker",
        statistics: {
            Overall: 91,
            Pace: 90,
            Shooting: 94,
            Passing: 75,
            Dribbling: 82,
            Defending: 45,
            Physical: 88,
        }
    },
    {
        id: 5,
        name: "Kevin De Bruyne",
        club: "Manchester City",
        nationality: "Belgium",
        position: "Midfielder",
        statistics: {
            Overall: 91,
            Pace: 76,
            Shooting: 86,
            Passing: 94,
            Dribbling: 88,
            Defending: 64,
            Physical: 78,
        }
    },
    {
        id: 6,
        name: "Mohamed Salah",
        club: "Liverpool",
        nationality: "Egypt",
        position: "Forward",
        statistics: {
            Overall: 90,
            Pace: 93,
            Shooting: 87,
            Passing: 82,
            Dribbling: 90,
            Defending: 45,
            Physical: 74,
        }
    },
        {
        id: 7,
        name: "Karim Benzema",
        club: "Real Madrid (2022)/Al-Ittihad (2023+)",
        nationality: "France",
        position: "Striker",
        statistics: {
            Overall: 90,
            Pace: 78,
            Shooting: 91,
            Passing: 83,
            Dribbling: 87,
            Defending: 40,
            Physical: 79,
        }
    },
    {
        id: 8,
        name: "Robert Lewandowski",
        club: "Barcelona",
        nationality: "Poland",
        position: "Striker",
        statistics: {
            Overall: 91,
            Pace: 78,
            Shooting: 92,
            Passing: 80,
            Dribbling: 86,
            Defending: 44,
            Physical: 83,
        }
    },
    {
        id: 9,
        name: "Vinícius Júnior",
        club: "Real Madrid",
        nationality: "Brazil",
        position: "Winger",
        statistics: {
            Overall: 89,
            Pace: 96,
            Shooting: 84,
            Passing: 79,
            Dribbling: 92,
            Defending: 36,
            Physical: 72,
        }
    },
    {
        id: 10,
        name: "Jude Bellingham",
        club: "Real Madrid",
        nationality: "England",
        position: "Midfielder",
        statistics: {
            Overall: 88,
            Pace: 80,
            Shooting: 82,
            Passing: 84,
            Dribbling: 85,
            Defending: 78,
            Physical: 84,
        }
    },
        {
        id: 11,
        name: "Luka Modrić",
        club: "Real Madrid",
        nationality: "Croatia",
        position: "Midfielder",
        statistics: {
            Overall: 88,
            Pace: 72,
            Shooting: 76,
            Passing: 89,
            Dribbling: 88,
            Defending: 70,
            Physical: 66,
        }
    },
     {
        id: 12,
        name: "Bernardo Silva",
        club: "Manchester City",
        nationality: "Portugal",
        position: "Midfielder",
        statistics: {
            Overall: 88,
            Pace: 77,
            Shooting: 78,
            Passing: 85,
            Dribbling: 92,
            Defending: 65,
            Physical: 68,
        }
    },
     {
        id: 13,
        name: "Harry Kane",
        club: "Bayern Munich",
        nationality: "England",
        position: "Striker",
        statistics: {
            Overall: 90,
            Pace: 76,
            Shooting: 93,
            Passing: 84,
            Dribbling: 82,
            Defending: 48,
            Physical: 83,
        }
    },
     {
        id: 14,
        name: "Rúben Dias",
        club: "Manchester City",
        nationality: "Portugal",
        position: "Defender",
        statistics: {
            Overall: 88,
            Pace: 67,
            Shooting: 47,
            Passing: 72,
            Dribbling: 70,
            Defending: 90,
            Physical: 85,
        }
    },
    {
        id: 15,
        name: "Rodri",
        club: "Manchester City",
        nationality: "Spain",
        position: "Defensive Midfielder",
        statistics: {
            Overall: 88,
            Pace: 70,
            Shooting: 78,
            Passing: 87,
            Dribbling: 80,
            Defending: 85,
            Physical: 86,
        }
    } 
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
    return database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
    const index = database.findIndex(player => player.id === id);

    if(index !== -1) {
        database.splice(index, 1);
        return true
    };
    return false;
};

export const findAndModifyPlayer = async (id: number, statistics: statisticsModel): Promise<PlayerModel> => {
    //Find player
    const playerIndex = database.findIndex( player => player.id === id);

    if(playerIndex !== -1) {
        database[playerIndex].statistics = statistics;
    }
    return database[playerIndex];
};