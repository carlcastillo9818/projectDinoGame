import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import ButtonComponent from './buttonComponent.js';
import { playLoopingMusic } from './utilFunctions.js';

// Main menu scene containing the title screen, background music, and navigation buttons for Play, Options, and Credits
export class MainMenu extends Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        // Check if background music is already playing globally (if coming back from options or credits scene files)
        let existingMusic = this.sound.get('title_music');

        if (existingMusic && existingMusic.isPlaying) {
            // If it's already playing, just link to it so we don't duplicate
            this.bgMusic = existingMusic;
        } else {
            // Otherwise, start it fresh (e.g., when the game first loads)
            this.bgMusic = playLoopingMusic(this, 'title_music', 0.8);
        }
        
        // allow player to use arrow keys or wasd keys 
        this.cursors = this.input.keyboard.createCursorKeys();

        // WASD + Enter
        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            enter: Phaser.Input.Keyboard.KeyCodes.ENTER
        });

        // background's x and y coordinates will be (width / 2) and ( height / 2 ) because phaser3 defaults all image positions to the top left corner 
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG2');
        this.menuBackground.body.allowGravity = false;


        // load in all animations for all spritesheets here 
        createAnimations(this.anims);
        this.menuBackground.play('mainMenuBackgroundTwinkle');

        // game title text in big font
        this.titleScreenText = this.add.text(312, 180, 'Project Dino\n\t\tAdventure\n', {
            fontFamily: 'PressStart2P-Regular', fontSize: 32, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });
        
        // more sharper looking text (uses more memory)
        this.titleScreenText.setResolution(2);

        // Place the Cranatis logo in the bottom-right corner of the title screen.
        this.add.image(this.scale.width - 15, this.scale.height - 15, 'cranatisLogo')
            .setOrigin(1, 1)
            .setScale(0.14)
            .setDepth(20);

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
                this.scene.start('Level5'); // starting at level 1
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
                // Pause the main menu instead of destroying it, and launch Options on top
                this.scene.pause();
                this.scene.launch('Options');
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
                this.scene.pause();
                this.scene.launch('Credits'); // show off the credits scene that displays all people involved in the making of the game
            }
        });

        // Menu buttons , index that represents the current selected button, and a function to highlight the current button
        this.menuButtons = [playButton, optionsButton, creditsButton];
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
                    this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving up or down the menu buttons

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

    update() {
        // Safe check in case keyboard plugin is missing on mobile
        if (!this.cursors || !this.keys) return;
        
        // keyboard WASD and arrow keys are defined and can be used to select the button to be highlighted
        const upPressed =
            Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
            Phaser.Input.Keyboard.JustDown(this.keys.up);

        const downPressed =
            Phaser.Input.Keyboard.JustDown(this.cursors.down) ||
            Phaser.Input.Keyboard.JustDown(this.keys.down);

        const enterPressed =
            Phaser.Input.Keyboard.JustDown(this.keys.enter);

        // move to the button above
        if (upPressed) {
            this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving up or down the menu buttons
            this.selectedIndex--;
            if (this.selectedIndex < 0) {
                this.selectedIndex = this.menuButtons.length - 1;
            }
            this.highlightButton(this.selectedIndex);
        }

        // move to the button below
        if (downPressed) {
            this.sound.play('menuScrollSound1', { volume: 0.8 }); // play menu scroll sound effect when moving up or down the menu buttons
            this.selectedIndex++;
            if (this.selectedIndex >= this.menuButtons.length) {
                this.selectedIndex = 0;
            }
            this.highlightButton(this.selectedIndex);
        }

        // enter triggers the current 'button' to be activated after it gets pushed
        if (enterPressed) {
            const selectedButton = this.menuButtons[this.selectedIndex];
            this.sound.play('menuAcceptSound1', { volume: 0.8 }); // play menu accept sound effect when the player presses enter to select a button

            selectedButton.onPush();
            this.time.delayedCall(100, () => selectedButton.onPull());
        }

    }

}
