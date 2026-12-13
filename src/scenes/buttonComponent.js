// this class was used in our previous game Azetude for the main menu buttons
//  I have modified it slightly to work for the PROJECT DINO game
class ButtonComponent extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);
        this.config = config;
        this.spawnButton();
    }

    // Spawns a button with a background image and text, and handles pointer interactions.
    spawnButton() {
        this.x = this.config.x;
        this.y = this.config.y;
        this.scale = this.config.scale;

        this.background = this.scene.add.image(0, 0, this.config.background);

        this.text = this.scene.add.text(0, 0, this.config.text || '', {
            fontSize: 64,
            fontFamily: 'PressStart2P-Regular',
            padding: { x: 10, y: 10 },
            align: 'center',
            fill: '#ffffff',
            wordWrap: {
                width: this.background.displayWidth - 20,
            }
        });

        this.text.setOrigin(0.5);
        this.text.setPosition(0, 0);

        this.firstScale = this.background.scale;

        this.add(this.background);
        this.add(this.text);


        this.setSize(
            this.background.width - 20,
            this.background.height - 250,
        );
        
        this.setInteractive();

        this.on('pointerdown', this.onPush, this);
        this.on('pointerup', this.onPull, this);
        this.on('pointerout', this.onOut, this);

        this.scene.add.existing(this);
    }

    destroy(fromScene) {
        super.destroy(fromScene);
    }

    onPush() {
        this.tweenObject('push');
    }

    onPull() {
        if (typeof this.config.onPush === "function") {
            this.config.onPush();
            //this.scene.scene.start('Game');
        }
        this.tweenObject('pull');
    }

    onOut() {
        this.tweenObject('pull');
    }

    tweenObject(status) {
        const pressure = (status === "push" ? 0.9 : 1);
        if (typeof this.text !== "undefined") {
            this.config.scene.tweens.add({
                targets: this.text,
                scale: this.firstScale * pressure,
                ease: 'Linear',
                duration: 100,
            });
        }
        this.scene.tweens.add({
            targets: this.background,
            scale: this.firstScale * pressure,
            ease: 'Linear',
            duration: 100,
        });
    }
}

// Exporting the ButtonComponent class for use in other parts of the game.
export default ButtonComponent;