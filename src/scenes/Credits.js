import { Scene } from 'phaser';
import ButtonComponent from './buttonComponent.js';
import { createAnimations } from './Animations.js';

// Credits scene for the game, responsible for displaying the credits and allowing the player to return to the main menu / title menu.
export class Credits extends Scene{
    constructor() {
        super('Credits');
    }

    create() {
        // allow player to use arrow keys or wasd keys in credit menu selection of buttons
        this.cursors = this.input.keyboard.createCursorKeys();

        // WASD + Enter
        this.keys = this.input.keyboard.addKeys({
            enter: Phaser.Input.Keyboard.KeyCodes.ENTER
        });

        // the background from the title scene will carry over to the options scene
        this.menuBackground = this.physics.add.sprite(500, 320, 'titleScreenBG3');
        this.menuBackground.body.allowGravity = false;

        // load in all animations for all spritesheets here 
        createAnimations(this.anims);

        this.menuBackground.play('mainMenuBackgroundTwinkle');

        /* Button component code will be used here, this ensures the user can only proceed to the game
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

        // Scrolling credits formatted to fit within the defined credits box
        const boxX = 80;
        const boxY = 130;
        const boxWidth = 860;
        const boxHeight = 470;

        this.creditsStartY = boxY + boxHeight + 10;
        this.creditsEndY = boxY - 10;
        this.scrollSpeed = 40; // pixels per second

        const creditsContent = [
            'CREDITS',
            'Carlos C. - Lead Developer',
            'Rania N. - Art Designer',
            'Benjamin B. - Menu QA Tester',
            'Nicole L. - Level QA Tester',
            'Emily T. - Level QA Tester',
            'Press Start2P Font Creator by CodeMan38',
            'Animal Sprites Assets by DeepDive',
            'Lvl 1 Music by RasmusDamsgaard',
            'Lvl 2 Music by MintoDog',
            'Lvl 3 Music by Sygil',
            'Lvl 4 Music by Marcelofg55',
            'Lvl 5 Music by Centurion_of_war',
            'Lvl 6 Music by Umplix',
            'Lvl 7 Music by Leohpaz',
            'Lvl 8 Music by MatthewPablo',
            'Title Scene Music by Juhani Junkala',
            'Ending Scene Music by Lesiakower',
            'Sound Effects by: phoenix1291,',
            'vinrex, greg300, prettylobster',
            'spring spring, littlerobotsoundfactory,',
            'mobeyeeSounds, packsmithy, diego200052'
            // Add more lines here
        ].join('\n');

        this.listingCreditsText = this.add.text(
            500, // centerX of 1000px width
            this.creditsStartY,
            creditsContent,
            {
                fontFamily: 'PressStart2P-Regular',
                fontSize: 20,
                color: '#ffffff',
                stroke: '#000000',
                align: 'center',
                strokeThickness: 6,
                lineSpacing: 14
            }
        ).setOrigin(0.5, 0);

        // more sharper looking text (uses more memory)
        this.listingCreditsText.setResolution(2);

        // Mask clips scrolling text strictly to the credits box area
        const maskShape = this.make.graphics({ x: 0, y: 0, add: false });
        maskShape.fillStyle(0xffffff);
        maskShape.fillRect(boxX, boxY, boxWidth, boxHeight);

        const mask = maskShape.createGeometryMask();
        this.listingCreditsText.setMask(mask);

        // menu buttons , index that represents the current selected button, and a function to highlight the current button
        this.menuButtons = [goBackButton];
        this.selectedIndex = 0;
        this.highlightButton(this.selectedIndex);

        // Touch control listener for menu buttons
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

                // Optional: Highlight button when pointer hovers over it (using computer mouse)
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

    update(time, delta) {
        // Scroll only the masked credits text upward
        if (this.listingCreditsText) {
            const dt = delta / 1000;
            this.listingCreditsText.y -= this.scrollSpeed * dt;

            const bottomOfText = this.listingCreditsText.y + this.listingCreditsText.height;
            if (bottomOfText < this.creditsEndY) {
                this.listingCreditsText.y = this.creditsStartY;
            }
        }

        // Safe check in case keyboard plugin is missing on mobile
        if (!this.cursors || !this.keys) return;
        
        // keyboard WASD and arrow keys are defined and can be used to select the button to be highlighted
        const enterPressed =
            Phaser.Input.Keyboard.JustDown(this.keys.enter);

        // enter triggers the current 'button' to be activated after it gets pushed
        if (enterPressed) {
            this.sound.play('menuAcceptSound1', { volume: 0.8 }); // play menu accept sound effect when the player presses enter to select a button

            const selectedButton = this.menuButtons[this.selectedIndex];
            selectedButton.onPush();
            this.time.delayedCall(100, () => selectedButton.onPull());
        }
    }
}