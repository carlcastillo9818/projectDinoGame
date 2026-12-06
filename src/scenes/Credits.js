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

        // allow player to use arrow keys or wasd keys in credit menu selection of buttons
        // Arrow keys
        this.cursors = this.input.keyboard.createCursorKeys();

        // WASD + Enter
        this.keys = this.input.keyboard.addKeys({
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

        this.listingCreditsText = this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, `CREDITS\nCarlos C. - Developer\nRania N. - Designer\nBenjamin B. - Game Tester\nNicole L. - Game Tester\nEmily T. - Game Tester\nCodeMan38 - Press Start2P Font Creator\nDeep Dive Game Studio - Animal Sprites Asset Pack\n`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 20, color: '#ffffff',
            stroke: '#000000',align: 'center', // <-- This centers the lines relative to each other
            strokeThickness: 6
        }).setOrigin(0.5);

        // more sharper looking text (uses more memory)
        this.listingCreditsText.setResolution(2);

        // activate the mp3 music sound for the credits game scene
        //this.music = this.sound.add('ingameMUSIC');
        //this.music.play();


        // display game creators string text in the credits scene
        //this.add.text(300, 200, "project creators\n\ncarlos castillo\n\nrania aisha nuralisa", { fontFamily: 'Dream MMA', fontSize: '35px', fill: "#7DDA58" });

        // menu buttons , index that represents the current selected button, and a function to highlight the current button
        this.menuButtons = [goBackButton];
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

    // This function will allow the button pressed earlier to proceed to the title screen game scene.
    goToTitleScene() {
        this.scene.start('MainMenu');
    }

    update() {
        // Safe check in case keyboard plugin is missing on mobile
        if (!this.cursors || !this.keys) return;

        
        // keyboard WASD and arrow keys are defined and can be used to select the button to be highlighted
        const enterPressed =
            Phaser.Input.Keyboard.JustDown(this.keys.enter);


        // enter triggers the current 'button' to be activated after it gets pushed
        if (enterPressed) {
            this.sound.play('menuAcceptSound1', { volume: 0.8 }); // play menu accept sound effect when the player presses enter to select a button

            console.log(`Enter pressed on button index: ${this.selectedIndex}`);
            const selectedButton = this.menuButtons[this.selectedIndex];
            selectedButton.onPush();
            this.time.delayedCall(100, () => selectedButton.onPull());
        }

    }

}