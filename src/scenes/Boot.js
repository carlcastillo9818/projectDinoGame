import { Scene } from 'phaser';

export class Boot extends Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.image('titleScreenBG', 'assets/titleOptionsCreditsMenus/mainMenuBackground.png');
        // this.load.spritesheet('titleScreenBG2', 'assets/mainMenuBackground2.png', {frameWidth: 1000, frameHeight: 640});
 
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}
