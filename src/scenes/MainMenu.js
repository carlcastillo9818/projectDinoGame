import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

export class MainMenu extends Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {

        // background's x and y coordinates will be (width / 2) and ( height / 2 ) because phaser3 defaults all image positions to the top left corner 
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG2');
        this.menuBackground.body.allowGravity = false;
        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        this.menuBackground.play('mainMenuBackgroundTwinkle');

        // generic phaser logo - delete later
        // this.add.image(512, 300, 'logo');

        this.titleScreenText = this.add.text(312, 250, 'Project Dino\n\t\tAdventure\n', {
            fontFamily: 'PressStart2P-Regular', fontSize: 32, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });
        
        // more sharper looking text (uses more memory)
        this.titleScreenText.setResolution(2);

        this.input.once('pointerdown', () => {

            this.scene.start('Level4');

        });
    }
}
