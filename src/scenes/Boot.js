// Boot scene for the game, responsible for loading initial assets required for the Preloader scene.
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

        // I decided to load in all my assets in the preloader JS file and only kept this essential background image for the title screen.
        this.load.image('titleScreenBG3Boot', 'assets/titleOptionsCreditsMenus/mainMenuBackground3.png');
 
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}
