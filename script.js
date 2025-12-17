let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    { songName: "On & On - Cartoon, Daniel Levi", filePath: "1.mp3", coverPath: "onandon.jpg" },
    { songName: "Nahin Milta - Bayaan", filePath: "2.mp3", coverPath: "nahin-milta-bayaan_4.jpg" },
    { songName: "Zindagi Bata De - Tony Kakkar", filePath: "3.mp3", coverPath: "4554776.jpg" },
    { songName: "Hosanna - Leon D'souza", filePath: "4.mp3", coverPath: "size_l.webp" },
    { songName: "Shidaat - Manan Bhardwaj", filePath: "5.mp3", coverPath: "535.jpg" },
    { songName: "Jo Tum Mere Ho - Anuv Jain", filePath: "6.mp3", coverPath: "2424.jpg.webp" },
    { songName: "Co2 - Prateek Kuhad", filePath: "7.mp3", coverPath: "praaaa.webp" },
    { songName: "Ilzaam - Arjun Kanunjo", filePath: "8.mp3", coverPath: "222.jpg" },
    { songName: "Sajde - Faheen Abdullah", filePath: "9.mp3", coverPath: "sajde-faheem-abdullah_4.jpg" },
    { songName:"Saiyaara - Faheen Abdullah", filePath: "10.mp3", coverPath: "4573883.jpg" },
    { songName:"Sajke - Panther", filePath: "11.mp3", coverPath: "sajke-panther.webp" },
    { songName:"Dil Ye Bekarar Kyun Hai - Mohit Chauhan", filePath: "12.mp3", coverPath: "players-pritam.webp" },
];


const playSong = () => {
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
};

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

const initializeSongItems = () => {
    songItems.forEach((element, i) => {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
        element.getElementsByClassName("songItemPlay")[0].addEventListener('click', (e) => {
            makeAllPlays();
            songIndex = i;
            e.target.classList.remove('fa-play-circle');
            e.target.classList.add('fa-pause-circle');
            playSong();
        });
    });
};

masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        playSong();
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    playSong();
});

audioElement.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

initializeSongItems();
