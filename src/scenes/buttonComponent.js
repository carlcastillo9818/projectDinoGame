// this class was used in our previous game Azetude for the main menu buttons
//  I have modified it slightly to work better in this PROJECT DINO game
class ButtonComponent extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);
        this.config = config;
        this.spawnButton();
    }

    spawnButton() {
        this.x = this.config.x;
        this.y = this.config.y;
        this.scale = this.config.scale;

        // this is for the title screen and option screen buttons
        //this.setScale(0.3,0.3);

        // this is for the game scene
        //this.setScale(0.2,0.2);

        this.background = this.scene.add.image(0, 0, this.config.background);

        this.background.setInteractive();

        this.background.on('pointerdown', this.onPush, this);
        this.background.on('pointerup', this.onPull, this);
        this.background.on('pointerout', this.onOut, this);

        this.text = this.scene.add.text(0, 0, this.config.text || '', {
            fontSize: 64,
            fontFamily: 'PressStart2P-Regular',
            padding: {x:10, y:10},
            align: 'center',
            fill: '#ffffff',
            wordWrap: {
                width: this.background.displayWidth - 20,
            }
        });

        this.text.setOrigin(0.5); // center anchor
        this.text.setPosition(0, 0); // relative to container center

        this.firstScale = this.background.scale;

        this.add(this.background);
        this.add(this.text);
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

export default ButtonComponent;