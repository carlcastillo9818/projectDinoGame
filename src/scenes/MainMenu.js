import { Scene } from 'phaser';

export class MainMenu extends Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        // background's x and y coordinates will be (width / 2) and ( height / 2 ) because phaser3 defaults all image positions to the top left corner 
        this.add.image(500, 320, 'background');

        //this.add.image(512, 300, 'logo');

        // this.add.text(512, 460, 'Main Menu', {
        //     fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
        //     stroke: '#000000', strokeThickness: 8,
        //     align: 'center'
        // }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('Level3');

        });
    }
}
