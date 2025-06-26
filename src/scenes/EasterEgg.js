import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

export class EasterEgg extends Scene {
    constructor() {
        super('EasterEgg');
    }

    create() {
        this.easterEggStarrySky = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEggBG');
        this.easterEggStarrySky.setScale(1,1.1);
        
        this.easterEggStarrySky.play('easterEggAnimate2');

        this.easterEggObj = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEgg1');
        this.easterEggObj.play('easterEggAnimate');

        this.input.once('pointerdown', () => {
            // stop the EE room and resume the first level progress again
            this.scene.stop();
            this.scene.resume("Level1");
        });
    }
}
