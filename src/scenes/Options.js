import { Scene } from 'phaser';
import ButtonComponent from './buttonComponent.js';
import { createAnimations } from './Animations.js';
export class Options extends Scene {
    constructor() {
        super('Options');
    }

    create() {
        console.log('Options.create');

        // the background from the title scene will carry over to the options scene
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG2');
        this.menuBackground.body.allowGravity = false;
        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        this.menuBackground.play('mainMenuBackgroundTwinkle');

        /* Button object allows user to go back to the title screen.*/
        const goBackButton = new ButtonComponent({
            scene: this,
            x: 100, y: 75,
            scale: 0.3,
            background: 'goBackButton',
            onPush: this.goToTitleScene.bind(this)
        });

        // Mute button that activates a method that will silence all game noises (mute)
        const muteButton = new ButtonComponent({
            scene: this,
            x: 375, y: 350,
            scale: 0.3,
            background: 'muteButton',
            onPush: this.muteAllAudio.bind(this)
        });

        // Mute button that activates a method that will silence all game noises (mute)
        const soundButton = new ButtonComponent({
            scene: this,
            x: 625, y: 350,
            scale: 0.3,
            background: 'soundButton',
            onPush: this.playAllAudio.bind(this)
        });

    }

    // This method will allow the button pressed earlier to proceed to the title screen game scene.
    goToTitleScene() {
        // stop the music before going back to the title screen
        //this.music.stop();
        console.log("hi carl");
        this.scene.start('MainMenu');
    }

    // This method mutes all in-game music and sounds
    muteAllAudio() {

        console.log("muting all music");
        game.sound.mute = true;
    }

    // This method plays all in-game music and sounds
    playAllAudio() {
        console.log("unmuting all music");

        game.sound.mute = false;
    }

}
