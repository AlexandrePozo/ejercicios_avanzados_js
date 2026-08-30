const users = [  
  {    name: "Alberto",    favoritesSounds: {      waves: { format: "mp3", volume: 50 },      rain: { format: "ogg", volume: 60 },      firecamp: { format: "mp3", volume: 80 },    },  },  
  {    name: "Antonio",    favoritesSounds: {      waves: { format: "mp3", volume: 30 },      shower: { format: "ogg", volume: 55 },      train: { format: "mp3", volume: 60 },    },  },  
  {    name: "Santiago",    favoritesSounds: {      shower: { format: "mp3", volume: 50 },      train: { format: "ogg", volume: 60 },      firecamp: { format: "mp3", volume: 80 },    },  },  
  {    name: "Laura",    favoritesSounds: {      waves: { format: "mp3", volume: 67 },      wind: { format: "ogg", volume: 35 },      firecamp: { format: "mp3", volume: 60 },    },  },
];

function calculateAverageVolume(usersList) {
  let totalVolume = 0;
  let totalSounds = 0;

  for (const user of usersList) {
    for (const key in user.favoritesSounds) {
      totalVolume += user.favoritesSounds[key].volume;
      totalSounds++;
    }
  }

  return totalSounds === 0 ? 0 : totalVolume / totalSounds;
}

console.log("El volumen medio es:", calculateAverageVolume(users));