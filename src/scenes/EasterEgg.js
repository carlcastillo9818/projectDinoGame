import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

export class EasterEgg extends Scene {
    constructor() {
        super('EasterEgg');
    }

    create() {
        this.easterEggBackground = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEggBG');
        this.easterEggBackground.setScale(1,1.1);
        
        this.easterEggBackground.play('easterEggAnimate2');

        this.easterEggObj = this.add.sprite(this.scale.width / 2, this.scale.height / 2, 'easterEgg1');

        this.input.once('pointerdown', () => {
            // stop the EE room and resume the first level progress again
            this.scene.stop();
            this.scene.resume("Level1");
        });

        // up , down , left and right LETTER keys (W,S,A and D)
        this.wasd = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S
        });

        /**
         * This populates the cursors object with four properties: up, down, left, right, 
         * that are all instances of Key objects. Then all we need to do is poll these in 
         * our update loop.
         */
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // --- NEW: TOUCH INPUT STATE & ON-SCREEN BUTTONS ---
        this.touchInput = { left: false, right: false, shift: false, fire: false };
        
        // Enable multi-touch support so movement and jumping can happen simultaneously
        this.input.addPointer(2);

        // Left Button
        let leftBtn = this.add.text(40, this.scale.height - 70, '(◀)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive()
            .setScrollFactor(0)
            .setDepth(100);
            
        leftBtn.on('pointerdown', () => { this.touchInput.left = true; });
        leftBtn.on('pointerup', () => { this.touchInput.left = false; });
        leftBtn.on('pointerout', () => { this.touchInput.left = false; });
            
        // Right Button
        let rightBtn = this.add.text(120, this.scale.height - 70, '(▶)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive()
            .setScrollFactor(0)
            .setDepth(100);

        rightBtn.on('pointerdown', () => { this.touchInput.right = true; });
        rightBtn.on('pointerup', () => { this.touchInput.right = false; });
        rightBtn.on('pointerout', () => { this.touchInput.right = false; });

        
    }

    
    update(){
        const isButtonPressed = (this.touchInput && this.touchInput.left && this.touchInput.right) || this.wasd.up.isDown || this.cursors.up.isDown;

        if (isButtonPressed) {
            // stop the EE room and resume the first level progress again
            this.scene.stop();
            this.scene.resume("Level1");
        }
    }
}
