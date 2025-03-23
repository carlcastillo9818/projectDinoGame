import { Boot } from './scenes/Boot';
import { Game } from './scenes/Game';
import { GameOver } from './scenes/GameOver';
import { MainMenu } from './scenes/MainMenu';
import { Preloader } from './scenes/Preloader';
import { FontPlugin } from 'phaser-font-plugin';


const config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 640,
    parent: 'game-container',
    backgroundColor: '#028af8',
    // render: {
    //      pixelArt: false,
    // //     antialias: true,
    // //     roundPixels: false
    //  },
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
            debug: false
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
        MainMenu,
        Game,
        GameOver
    ]
};

export default new Phaser.Game(config);
