import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

// Easter Egg scene for the game, responsible for displaying a hidden easter egg (in level 1) and allowing the player to exit back to the main game.
export class EasterEgg extends Scene {
    constructor() {
        super('EasterEgg');
    }

    create() {
        // Animated background 
        this.easterEggBackground = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEggBG');
        this.easterEggBackground.setScale(1, 1.1);
        this.easterEggBackground.play('easterEggAnimate2');
        
        // added static image on top of the background
        this.easterEggObj = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEgg1');

        // MOUSE / TOUCH EXIT BUTTON 
        // Placed in the top-right corner so it's easy to click or tap
        let exitBtn = this.add.text(this.scale.width - 160, 40, '[ EXIT ]', { 
            fontSize: '36px', 
            fill: '#ffffff', 
            backgroundColor: '#ff0000',
            padding: { x: 15, y: 10 }
        })
        .setInteractive()
        .setScrollFactor(0)
        .setDepth(200);

        // When the button is clicked with a mouse or tapped on touch screen
        exitBtn.on('pointerdown', () => {
            this.exitEasterEgg();
        });

        // KEYBOARD EXIT KEYS (W or Up Arrow) 
        this.input.keyboard.once('keydown-W', () => {
            this.exitEasterEgg();
        });

        this.input.keyboard.once('keydown-UP', () => {
            this.exitEasterEgg();
        });
    }

    // This function handles exiting the easter egg scene and returning to level 1 (with the player having been moved to a different position)
    exitEasterEgg() {
        let level1Scene = this.scene.get('Level1');
        if (level1Scene && level1Scene.playerDino) {
            level1Scene.playerDino.x = 260; // Moves player safely outside the entry zone!
        }

        // Stop background animations immediately to prevent flashing frames
        if (this.easterEggBackground) {
            this.easterEggBackground.stop();
        }

        // Clear out input listeners so no stray clicks/keys trigger twice
        this.input.keyboard.removeAllListeners();
        this.input.removeAllListeners();

        // Completely stop this scene and resume Level 1
        this.scene.stop('EasterEgg');
        this.scene.resume('Level1');
    }
}