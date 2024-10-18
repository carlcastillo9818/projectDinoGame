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

        this.load.image('background', 'assets/bg.png');
        this.load.image('lvl1bg','assets/backgrounds/daylightbackground.png');
        // width and height of the frame in pixels

        // old code for loading in green dinosaur
        // this.load.spritesheet('dino1', 'assets/sprites/Dino1stForm - Copy.png', { frameWidth: 32, frameHeight: 32});
        //this.load.spritesheet('dino1', 'assets/sprites/Dino Walking Art Sprite.png', { frameWidth: 512, frameHeight: 470});
        
        this.load.spritesheet('dino1', 'assets/sprites/Dino Art Sprite Jump and Walk - Copy.png', { frameWidth: 512, frameHeight: 435});
        
 


        // load tileset images 
        this.load.image('skytiles', 'assets/backgrounds/daylightbackground.png');
        this.load.image('grasstiles', 'assets/backgrounds/Grass.png');
        this.load.image('flagtiles', 'assets/backgrounds/America Flag.png');
        this.load.image('house1tiles', 'assets/backgrounds/house1.png');
        this.load.image('treetiles', 'assets/backgrounds/Tree.png');
        this.load.image('house2tiles', 'assets/backgrounds/house2.png');
        this.load.image('lowerblocktiles', 'assets/platforms and obstacles/Square Platform Lower.png');

        //load tilemap json file
        this.load.tilemapTiledJSON('map', 'assets/level1map.json');

        
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}
