import { Scene } from 'phaser';
import ButtonComponent from './buttonComponent.js';
import { createAnimations } from './Animations.js';
export class Options extends Scene {
    constructor() {
        super('Options');
    }

    create() {
        console.log('Options.create');

        // allow player to use arrow keys or wasd keys in options menu selection of buttons
        // Arrow keys
        this.cursors = this.input.keyboard.createCursorKeys();

        // WASD + Enter
        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            enter: Phaser.Input.Keyboard.KeyCodes.ENTER
        });

        // the background from the title scene will carry over to the options scene
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG2');
        this.menuBackground.body.allowGravity = false;

        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        this.menuBackground.play('mainMenuBackgroundTwinkle');

         /* Button component code will be used instead of the code above, this ensures the user can only proceed to the game
        if they click on the button and not anything else.*/
        const goBackButton = new ButtonComponent({
            scene: this,
            x: 100, y: 75,
            scale: 0.3,
            text: "GO BACK",
            background: 'button4',
            onPush: () => {
                this.scene.stop();        
                this.scene.resume('MainMenu'); // return to the Main Menu scene right where it left off
            }
        });

        // Mute button that activates a method that will silence all game noises (mute)
        const muteButton = new ButtonComponent({
            scene: this,
            x: 375, y: 350,
            scale: 0.3,
            background: 'button6',
            onPush: this.muteAllAudio.bind(this)
        });

        // Mute button that activates a method that will silence all game noises (mute)
        const soundButton = new ButtonComponent({
            scene: this,
            x: 625, y: 350,
            scale: 0.3,
            background: 'button5',
            onPush: this.playAllAudio.bind(this)
        });


        // menu buttons , index that represents the current selected button, and a function to highlight the current button
        this.menuButtons = [goBackButton,muteButton,soundButton];
        this.selectedIndex = 0;
        this.highlightButton(this.selectedIndex);

        // --- NEW: TOUCH CONTROL LISTENERS FOR MENU BUTTONS ---
        this.menuButtons.forEach((btn, index) => {
            // Ensure interactive is enabled on the underlying Game Object or Container
            const target = btn.gameObject || btn.container || btn;

            if (target.setInteractive) {
                target.setInteractive();

                // When tapped/clicked, highlight this button and trigger its action
                target.on('pointerdown', () => {
                    this.selectedIndex = index;
                    this.highlightButton(this.selectedIndex);

                    // Trigger button push logic
                    if (btn.onPush) {
                        this.sound.play('menuAcceptSound1', { volume: 0.8 }); // play menu accept sound effect when the player presses enter to select a button
                        btn.onPush();
                    }
                });

                // Optional: Highlight button when pointer hovers over it on desktop
                target.on('pointerover', () => {
                    this.selectedIndex = index;
                    this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving the menu buttons

                    this.highlightButton(this.selectedIndex);
                });
            }
        });

    }

    // This function allows for any of the menu buttons to be the highlighted button (the button that the player is currently hovering over)
    highlightButton(index) {
        this.menuButtons.forEach((btn, i) => {
            if (i === index) {
                btn.setScale(0.35); // highlighted
            } else {
                btn.setScale(0.3);  // normal
            }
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
        this.sound.mute = true;
    }

    // This method plays all in-game music and sounds
    playAllAudio() {
        console.log("unmuting all music");

        this.sound.mute = false;
    }


    update() {
        // Safe check in case keyboard plugin is missing on mobile
        if (!this.cursors || !this.keys) return;

        
        // keyboard WASD and arrow keys are defined and can be used to select the button to be highlighted
        const leftPressed =
            Phaser.Input.Keyboard.JustDown(this.cursors.left) ||
            Phaser.Input.Keyboard.JustDown(this.keys.left);

        const rightPressed =
            Phaser.Input.Keyboard.JustDown(this.cursors.right) ||
            Phaser.Input.Keyboard.JustDown(this.keys.right);

        const enterPressed =
            Phaser.Input.Keyboard.JustDown(this.keys.enter);

        // move to the button above
        if (leftPressed) {
            this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving left or right the menu buttons

            this.selectedIndex--;
            if (this.selectedIndex < 0) {
                this.selectedIndex = this.menuButtons.length - 1;
            }
            this.highlightButton(this.selectedIndex);
        }

        // move to the button below
        if (rightPressed) {
            this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving left or right the menu buttons

            this.selectedIndex++;
            if (this.selectedIndex >= this.menuButtons.length) {
                this.selectedIndex = 0;
            }
            this.highlightButton(this.selectedIndex);
        }

        // enter triggers the current 'button' to be activated after it gets pushed
        if (enterPressed) {
            this.sound.play('menuAcceptSound1', { volume: 0.8 }); // play menu accept sound effect when the player presses enter to select a button
            const selectedButton = this.menuButtons[this.selectedIndex];
            selectedButton.onPush();
            this.time.delayedCall(100, () => selectedButton.onPull());
        }

    }

}
