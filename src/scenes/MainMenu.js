import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import ButtonComponent from './buttonComponent.js';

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

        this.titleScreenText = this.add.text(312, 180, 'Project Dino\n\t\tAdventure\n', {
            fontFamily: 'PressStart2P-Regular', fontSize: 32, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });
        
        // more sharper looking text (uses more memory)
        this.titleScreenText.setResolution(2);

        // After clicking on the screen to make the initial loaded game title disappear, then the buttons will appear on the center of the screen
        let offsetY1 = 10;
        let offsetY2 = offsetY1 + 100;
        let offsetY3 = offsetY2 + 100;

        const playButton = new ButtonComponent({
            scene: this,
            x: this.sys.game.config.width / 2,
            y: (this.sys.game.config.height / 2) + offsetY1,
            scale: 0.3,
            text: "PLAY",
            background: 'button1', // must be a loaded key from preload
            onPush: () => {
                this.scene.start('Level7'); // what happens when clicked
            }
        });

        const optionsButton = new ButtonComponent({
            scene: this,
            x: this.sys.game.config.width / 2,
            y: (this.sys.game.config.height / 2) + offsetY2,
            scale: 0.3,
            text: "OPTIONS",
            background: 'button2', // must be a loaded key from preload
            onPush: () => {
                this.scene.start('Options'); // what happens when clicked
            }
        });

        const creditsButton = new ButtonComponent({
            scene: this,
            x: this.sys.game.config.width / 2,
            y: (this.sys.game.config.height / 2) + offsetY3,
            scale: 0.3,
            text: "CREDITS",
            background: 'button3', // must be a loaded key from preload
            onPush: () => {
                this.scene.start('Credits'); // what happens when clicked
            }
        });

        // this.input.enableDebug(playButton);
        // this.input.enableDebug(optionsButton);
        // this.input.enableDebug(creditsButton);


    }
}
