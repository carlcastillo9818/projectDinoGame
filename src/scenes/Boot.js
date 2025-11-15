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

        this.load.image('titleScreenBG', 'assets/mainMenuBackground.png');
        this.load.spritesheet('titleScreenBG2', 'assets/mainMenuBackground2.png', {frameWidth: 1000, frameHeight: 640});

        this.load.image('lvl1bg','assets/backgrounds/daylightbackground.png');
        this.load.image('lvl2bg', 'assets/backgrounds/Level2BGs/rainybg.png');
        this.load.image('lvl3bg','assets/backgrounds/Level3BGs/nightskybg.png');

        // load sprites images

        // skeleton king (boss NPC in level 4 that the dino has to fight and defeat)
        this.load.spritesheet('kingIdle', 'assets/sprites/Characters/KingIdleState.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingTeleportIn', 'assets/sprites/Characters/KingAppearTeleport.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingTeleportOut', 'assets/sprites/Characters/KingDisappearTeleport.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingAttackLeft', 'assets/sprites/Characters/KingAttackStateLeft.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingAttackRight', 'assets/sprites/Characters/KingAttackStateRight.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingDie', 'assets/sprites/Characters/KingDeathState.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('kingDamaged', 'assets/sprites/Characters/KingHurtState.png', { frameWidth: 160, frameHeight: 160 });


        // green dinosaur (smaller version)
        this.load.spritesheet('dinoStandStill', 'assets/sprites/Characters/DinoIdleGreen3.png',{frameWidth:102,frameHeight:102});
        this.load.spritesheet('dinoJump', 'assets/sprites/Characters/DinoJump4.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoWalk', 'assets/sprites/Characters/DinoWalk2.png', { frameWidth: 102, frameHeight: 102});
        this.load.spritesheet('dinoDie', 'assets/sprites/Characters/DinoDeath.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoTransform','assets/sprites/Characters/DinoTransformation.png',{frameWidth:120,frameHeight:120});
        this.load.spritesheet('dinoBlueStandStill', 'assets/sprites/Characters/BlueDinoIdle.png',{frameWidth:120, frameHeight:120});
        this.load.spritesheet('dinoBlueJump', 'assets/sprites/Characters/DinoBlueJump.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoBlueWalk', 'assets/sprites/Characters/BlueDinoWalk.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoRevert', 'assets/sprites/Characters/DinoReverted.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoDieBlue', 'assets/sprites/Characters/DinoDeath2.png', { frameWidth: 120, frameHeight: 120});
        
        // teleportation spritesheets when the green or blue dino get teleported at the end of a level
        this.load.spritesheet('greenDinoTeleport1', 'assets/sprites/Characters/GreenDinoTeleport1.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('blueDinoTeleport1', 'assets/sprites/Characters/BlueDinoTeleport1.png', { frameWidth: 120, frameHeight: 120 });

        // human npcs
        this.load.image('carlImg','assets/sprites/Characters/Carls.png');
        this.load.image('farmerImg1', 'assets/sprites/Characters/Farmer 1.png');
        this.load.image('farmerImg2', 'assets/sprites/Characters/Farmer 2.png');
        this.load.image('soldierImg1', 'assets/sprites/Characters/Gun guy 1.png');
        this.load.image('soldierImg2', 'assets/sprites/Characters/Gun guy 2.png');
        this.load.image('gwashingtonImg', 'assets/sprites/Characters/George Washington.png');
        this.load.image('nteslaImg', 'assets/sprites/Characters/TeslaNicolas.png');
        this.load.image('beatlesImg', 'assets/sprites/Characters/All4BeatlesUnited.png');


        // Idle speech bubble sprite sheet (aka box,cloud) for NPC's to use when they're not speakinig (idle state)
        this.load.spritesheet('speechBubble', 'assets/sprites/Misc/speechCloudSpriteSheet.png', { frameWidth: 256, frameHeight: 256 });

        // speech bubble sprite (when George Washington is talking, this replaces the dots with actual text from spritesheet)
        this.load.spritesheet('speechBubble2', 'assets/sprites/Misc/georgeWashingtonQuote.png', { frameWidth: 256, frameHeight: 256 });

        // speech bubble sprite that links to nikola tesla
        this.load.spritesheet('nikolaSpeech', 'assets/sprites/Misc/nikolaTeslaQuote.png', { frameWidth: 256, frameHeight: 256 });

        // speech bubble sprite sheet for the Carl character sprite (When he's talking)
        this.load.spritesheet('carlSpeech', 'assets/sprites/Misc/carlQuote.png',{frameWidth:256, frameHeight:256});

        // speech bubble for beatles sprites
        this.load.spritesheet('beatlesSpeech', 'assets/sprites/Misc/beatlesQuotesV4.png', { frameWidth: 256, frameHeight: 256 });

        // horse npcs
        this.load.image('horseImg1', 'assets/sprites/Characters/Horse 1.png');
        this.load.image('horseImg2', 'assets/sprites/Characters/Horse 2.png');

        // robot t-rex npcs
        this.load.spritesheet('roboTyrano', 'assets/sprites/Characters/Trex Robot.png', {frameWidth: 120,frameHeight:120});

        // robot triceratops npc
        this.load.spritesheet('roboTricera', 'assets/sprites/Characters/TriceraRobotFinal.png', { frameWidth: 250, frameHeight: 200 });

        // robot terasaur npc (flying)
        this.load.spritesheet('roboPteros', 'assets/sprites/Characters/PterosaurRobotFinal3.png', { frameWidth: 120, frameHeight: 120 });

        this.load.spritesheet('roboTyranoDeath', 'assets/sprites/Characters/DeadRoboTRex1.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('roboTriceraDeath', 'assets/sprites/Characters/DeadRoboTricera1.png', { frameWidth: 250, frameHeight: 200 });
        this.load.spritesheet('roboPterosDeath', 'assets/sprites/Characters/DeadRoboPtero1.png', { frameWidth: 120, frameHeight: 120 });


        // TIME PORTAL that appears at the end of the level (it will have multiple frames of animation for the swirl effect)
        //this.load.spritesheet('timePortal','assets/sprites/Misc/TimePortalPixelsPurple2.png', {frameWidth:256, frameHeight:256});
        this.load.spritesheet('timePortal', 'assets/sprites/Misc/TimePortalPixelsColor2.png', { frameWidth: 256, frameHeight: 256 });

        // food power ups 
        this.load.spritesheet('foodPowerup', 'assets/sprites/Foods/PizzaPixels1.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup2', 'assets/sprites/Foods/bean.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup3', 'assets/sprites/Foods/MintIceCream.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup4', 'assets/sprites/Foods/StrwbIceCream.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup5', 'assets/sprites/Foods/ChVanillaIceCream.png', { frameWidth: 320, frameHeight: 320 });
        
        // blue fire projectile (that the player shoots out)
        this.load.spritesheet('blueFireBall','assets/sprites/Misc/Blue flame projectile.png',{frameWidth:512,frameHeight:512});

        // easter egg animation for a special girl in my heart
        this.load.spritesheet('easterEgg1', 'assets/sprites/Misc/ForMyRania.png', { frameWidth: 600, frameHeight: 320 });
        this.load.spritesheet('easterEggBG', 'assets/sprites/Misc/SecretBG.png', { frameWidth: 1000, frameHeight: 600});

        // active and inactive food blocks (that will hold the food which is a separate sprite)
        this.load.spritesheet('FoodBlockActive','assets/sprites/Misc/FoodBlock1.png', {frameWidth:64, frameHeight:64});
        this.load.spritesheet('FoodBlockInactive', 'assets/sprites/Misc/FoodBlock2.png', {frameWidth:64,frameHeight:64});

        // load tileset images 
        // BACKGROUNDS layer -> dino can jump or walk through these
        //this.load.image('skybg', 'assets/backgrounds/daylightbackground.png');
        this.load.image('grasstiles2', 'assets/backgrounds/Grass2.png');
        this.load.image('flagtiles', 'assets/backgrounds/America Flag.png');
        this.load.image('house1tiles', 'assets/backgrounds/house1.png');
        this.load.image('treetiles', 'assets/backgrounds/Tree.png');
        this.load.image('brownpoletiles', 'assets/backgrounds/Pole Platform.png');
        this.load.image('house2tiles', 'assets/backgrounds/house2.png');
        this.load.image('building3tiles', 'assets/backgrounds/Building 3.png');
        this.load.image('house4tiles', 'assets/backgrounds/house 4.png');

        // OBSTACLES PLATFORMS layer -> dino can collide with these  
        this.load.image('lowerblocktiles', 'assets/platforms and obstacles/Square Platform Lower.png');
        this.load.image('upperblocktiles', 'assets/platforms and obstacles/Square Platform Upper.png');
        // I ended up taking roof 1 and merging it with house 1 tiles so roof 1 is part of house 1 tiles.
        this.load.image('roof2', 'assets/platforms and obstacles/roof 2.png');
        this.load.image('pole1', 'assets/platforms and obstacles/Pole 1.png');
        this.load.image('pole2', 'assets/platforms and obstacles/pole 2.png');
        this.load.image('pole3', 'assets/platforms and obstacles/Pole 3.png');
        this.load.image('rectvert', 'assets/platforms and obstacles/Rectangle Vertical.png');
        this.load.image('roof4', 'assets/platforms and obstacles/roof 4.png');
        this.load.image('horizontalRect','assets/platforms and obstacles/Horizontal Rectangle.png');
        this.load.image('horizontalRect2', 'assets/platforms and obstacles/HorizontalBlock2.png');
        this.load.image('platformtiny1', 'assets/platforms and obstacles/PlatformBlock1tiny.png');
        this.load.image('platformtiny2', 'assets/platforms and obstacles/PlatformBlock2tiny.png');

        // SPIKES layer -> dino can collide with these and they will LOSE the level.
        this.load.image('spikes1','assets/platforms and obstacles/Square Spike.png');
        this.load.image('spikes2', 'assets/platforms and obstacles/Spike.png');
        this.load.image('spikes3', 'assets/platforms and obstacles/UpsideDownSpike.png');
        this.load.image('spikes4', 'assets/platforms and obstacles/medium spike.png');

        // Level 2 tesla barn lab related items
        this.load.image('barntiles4', 'assets/backgrounds/Level2BGs/barnCeilingTiles.png');
        this.load.image('barntiles', 'assets/backgrounds/Level2BGs/barn1.png');
        this.load.image('barntiles2', 'assets/backgrounds/Level2BGs/barnFLOOR1.png');
        this.load.image('barntiles3', 'assets/backgrounds/Level2BGs/barnFLOOR2.png');
        this.load.image('barntiles5', 'assets/backgrounds/Level2BGs/barnBackgroundWall.png');
        this.load.spritesheet('teslaTable', 'assets/backgrounds/Level2BGs/Table .png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('teslaBookshelf', 'assets/backgrounds/Level2BGs/BookShelf.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('teslaLamp', 'assets/backgrounds/Level2BGs/Lamp Nikolas .png', { frameWidth: 96, frameHeight:96 });
        this.load.spritesheet('teslaCoil', 'assets/backgrounds/Level2BGs/Tesla Coil.png', { frameWidth: 300, frameHeight: 300 });
        this.load.spritesheet('teslaGenerator', 'assets/backgrounds/Level2BGs/Generator_Reactor.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('teslaClock', 'assets/backgrounds/Level2BGs/clockGlowing.png', { frameWidth: 72, frameHeight: 72 });

        // Level 3 London city related items
        this.load.image('roadtiles', 'assets/backgrounds/Level3BGs/RoadTileSet2.png');
        this.load.image('londonPizzaBuilding','assets/backgrounds/Level3BGs/pizzabuilding.png');
        this.load.image('londonTree', 'assets/backgrounds/Level3BGs/LondonTree.png');
        this.load.image('londonBus', 'assets/backgrounds/Level3BGs/London Bus.png');
        this.load.image('londonHaircutBuilding', 'assets/backgrounds/Level3BGs/haircutbuilding.png');
        this.load.image('londonGuitarBuilding', 'assets/backgrounds/Level3BGs/guitarbuildingfinal.png');
        this.load.image('londonShoppingMall', 'assets/backgrounds/Level3BGs/finalBuildingShopping4.png');
        this.load.image('londonLightPosts', 'assets/backgrounds/Level3BGs/CityLightPost.png');
        this.load.spritesheet('londonTrafficLight', 'assets/backgrounds/Level3BGs/trafficlight1.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('londonPizzaShopSign', 'assets/backgrounds/Level3BGs/pizzaShopSign.png', { frameWidth: 184, frameHeight: 128 });
        this.load.spritesheet('londonGuitarShopSign', 'assets/backgrounds/Level3BGs/guitarShopSign.png', { frameWidth: 180, frameHeight: 128});
        this.load.spritesheet('londonBarberPole', 'assets/backgrounds/Level3BGs/barberpole.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('londonGuitarsHanging', 'assets/backgrounds/Level3BGs/guitarsInStock6.png', { frameWidth: 44, frameHeight: 82 });

        // level 4 castle interior items
        this.load.image('redCarpetFloor', 'assets/backgrounds/Level4BGs/RedCarpetTileSet2.png');
        this.load.image('castleGrayWalls', 'assets/backgrounds/Level4BGs/grayCastleBackground.png');
        this.load.image('kingThrone', 'assets/backgrounds/Level4BGs/KingThroneSeat.png');
        this.load.image('oldPainting', 'assets/backgrounds/Level4BGs/HumanKingPainting.png');
        this.load.image('castleBorderWalls', 'assets/backgrounds/Level4BGs/CastleWalls.png');
        this.load.image('glassWindows', 'assets/backgrounds/Level4BGs/GlassWindowArt.png');
        this.load.spritesheet('castleChairs', 'assets/backgrounds/Level4BGs/CastleChairs.png', { frameWidth: 96, frameHeight: 96 });
        this.load.image('castleShortTable', 'assets/backgrounds/Level4BGs/castleTables.png');
        this.load.image('castleLongTable', 'assets/backgrounds/Level4BGs/castleLongTable.png');
        this.load.image('castleKingThrone', 'assets/backgrounds/Level4BGs/KingThroneSeat.png');

        this.load.spritesheet('skeletonKingIdle', 'assets/sprites/Characters/KingIdleState.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingTeleport1', 'assets/sprites/Characters/KingAppearTeleport.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingTeleport2', 'assets/sprites/Characters/KingDisappearTeleport.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingAttackLeft', 'assets/sprites/Characters/KingAttackStateLeft.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingAttackRight', 'assets/sprites/Characters/KingAttackStateRight.png', { frameWidth: 200, frameHeight: 200 });

        this.load.spritesheet('castleTorch', 'assets/backgrounds/Level4BGs/CastleTorch.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('emeralds', 'assets/backgrounds/Level4BGs/Emerald1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('sapphires', 'assets/backgrounds/Level4BGs/Sapphire1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('rubies', 'assets/backgrounds/Level4BGs/Ruby1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('goldBars', 'assets/backgrounds/Level4BGs/GoldBar3.png', { frameWidth: 64, frameHeight: 48 });

        // purple magic orb projectile (that the skeleton king boss shoots out)
        this.load.spritesheet('purpleMagicOrb', 'assets/sprites/Misc/PurpleAttackProjectile.png', { frameWidth: 128, frameHeight: 128 });


        //load tilemap json file (which contains objects from ALL the tilesets above, can be viewed in Tiled app, necessary for levels to load correctly in the phaser web server)
        this.load.tilemapTiledJSON('map', 'assets/level1map.json');
        this.load.tilemapTiledJSON('map2', 'assets/level 2 Tiled files/level2.json');
        this.load.tilemapTiledJSON('map3', 'assets/level 3 Tiled files/level3.json');
        this.load.tilemapTiledJSON('map3', 'assets/level 3 Tiled files/level3.json');
        this.load.tilemapTiledJSON('map4', 'assets/level 4 Tiled files/level4.json');

        // load custom font to be used in the levels
        this.load.font('PressStart2P-Regular', '../assets/fonts/press_start_2p/PressStart2P-Regular.ttf');

    }

    create ()
    {
        this.scene.start('Preloader');
    }
}
