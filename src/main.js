/* This file contains all references to every level (scene) js file for the project, 
the correct window configuration size, and other properties to ensure game runs properly.*/
import { Boot } from './scenes/Boot';
import { EasterEgg } from './scenes/EasterEgg';
import { Level1 } from './scenes/Level1';
import { Level2 } from './scenes/Level2';
import { Level3 } from './scenes/Level3';
import { Level4 } from './scenes/Level4';
import { Level5 } from './scenes/Level5';
import { Level6 } from './scenes/Level6';
import { Level7 } from './scenes/Level7';
import { Level8 } from './scenes/Level8';
import { Epilogue } from './scenes/Epilogue';
import { Coda } from './scenes/Coda';
import { MainMenu } from './scenes/MainMenu';
import { Preloader } from './scenes/Preloader';
import { FontPlugin } from 'phaser-font-plugin';
import { Options } from './scenes/Options';
import { Credits } from './scenes/Credits';
import { EndingAudioScene } from './scenes/EndingAudioScene';

const config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 640,
    parent: 'game-container',
    backgroundColor: '#028af8',
     render: {
         pixelArt: true,
    //      antialias: true,
    //     roundPixels: true
    },
    scale: {
        // Fit to window
        mode: Phaser.Scale.FIT,
        // Center vertically and horizontally
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 1000 },
            // debug:true
        }
    },
    plugins: {
        global: [
            {
                key: 'FontPlugin',
                plugin: FontPlugin,
                start: true,
            },
        ],
    },
    scene: [
        Boot,
        Preloader,
        EndingAudioScene,
        MainMenu,
        Options,
        Credits,
        Level1,
        EasterEgg,
        Level2,
        Level3,
        Level4,
        Level5,
        Level6,
        Level7,
        Level8,
        Epilogue,
        Coda,
    ]
};

export default new Phaser.Game(config);
