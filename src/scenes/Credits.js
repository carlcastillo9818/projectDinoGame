import { Scene } from 'phaser';
import ButtonComponent from './buttonComponent.js';
import { createAnimations } from './Animations.js';
export class Credits extends Scene{
    constructor() {
        super('Credits');
        //this.music;
    }

    create() {
        console.log('Credits.create');


        // the background from the title scene will carry over to the options scene
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG2');
        this.menuBackground.body.allowGravity = false;
        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        this.menuBackground.play('mainMenuBackgroundTwinkle');

        this.add.image(500, 300, "creditsScreen1");

        /* Button component code will be used instead of the code above, this ensures the user can only proceed to the game
        if they click on the button and not anything else.*/
        const goBackButton = new ButtonComponent({
            scene: this,
            x: 100, y: 75,
            scale: 0.3,
            background: 'goBackButton',
            onPush: this.goToTitleScene.bind(this)
        });

        // activate the mp3 music sound for the credits game scene
        //this.music = this.sound.add('ingameMUSIC');
        //this.music.play();


        // display game creators string text in the credits scene
        //this.add.text(300, 200, "project creators\n\ncarlos castillo\n\nrania aisha nuralisa", { fontFamily: 'Dream MMA', fontSize: '35px', fill: "#7DDA58" });

    }

    // This method will allow the button pressed earlier to proceed to the title screen game scene.
    goToTitleScene() {
        // stop the music before going back to the title screen
        //this.music.stop();
        console.log("hi carl");
        this.scene.start('MainMenu');
    }
}