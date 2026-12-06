import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {

        //  We loaded this image in our Boot Scene, so we can display it here
        // the x and y coordinates will be (width / 2) and ( height / 2 ) because phaser3 defaults all image positions to the top left corner 
        this.add.image(500, 320, 'titleScreenBG');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });


    }

    preload ()
    {
        
        //  Load the assets for the game - indicate folder location
        this.load.setPath('assets');

        // image and sprite sheet for the title screen
        // this.load.image('titleScreenBG', 'assets/mainMenuBackground.png');
        this.load.spritesheet('titleScreenBG2', 'titleOptionsCreditsMenus/mainMenuBackground2.png', { frameWidth: 1000, frameHeight: 640 });

        // loading screen logo img (generic phaser logo)
        // this.load.image('logo', 'logo.png');

        // level backgrounds
        this.load.image('lvl1bg', 'backgrounds/daylightbackground.png');
        this.load.image('lvl2bg', 'backgrounds/Level2BGs/rainybg.png');
        this.load.image('lvl3bg', 'backgrounds/Level3BGs/nightskybg.png');
        // level 4 doesnt have an image layer background, instead the background is made up of tiles so thats why its skipped here
        this.load.image('lvl5bg', 'backgrounds/Level5BGs/desertBg.png');
        this.load.spritesheet('lvl6bg', 'backgrounds/Level6BGs/animalCloudySkyBossFight2.png', { frameWidth: 1920, frameHeight: 640 });
        this.load.image('lvl7bg', 'backgrounds/Level7BGs/moonMountains.png');
        this.load.image('lvl8bg', 'backgrounds/Level8BGs/GrayLabInteriorBlackBorder2.png');
        // this.load.spritesheet('lvl9bg', 'backgrounds/Level9BGs/placeholderBg.png');

        // all title scene buttons (also may appear in option scene and credits scene)
        this.load.image('goBackButton', 'titleOptionsCreditsMenus/buttons/back button.png');
        this.load.image('continueButton1', 'titleOptionsCreditsMenus/buttons/Continue Button.png');
        this.load.image('goTitleScreenButton1', 'titleOptionsCreditsMenus/buttons/go back to title screen button.png');
        this.load.image('creditsScreen1', 'titleOptionsCreditsMenus/CreditsBackground.png');


        // load spritesheets below
        // green dinosaur (smaller version)
        this.load.spritesheet('dinoStandStill', 'sprites/Characters/DinoIdleGreen3.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoJump', 'sprites/Characters/DinoJump4.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoWalk', 'sprites/Characters/DinoWalk2.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoDie', 'sprites/Characters/DinoDeath.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('dinoTransform', 'sprites/Characters/DinoTransformation.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoBlueStandStill', 'sprites/Characters/BlueDinoIdle2.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoBlueJump', 'sprites/Characters/DinoBlueJump.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoBlueWalk', 'sprites/Characters/BlueDinoWalk.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoRevert', 'sprites/Characters/DinoReverted.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('dinoDieBlue', 'sprites/Characters/DinoDeath2.png', { frameWidth: 120, frameHeight: 120 });

        // teleportation spritesheets when the green or blue dino get teleported at the end of a level
        this.load.spritesheet('greenDinoTeleport1', 'sprites/Characters/GreenDinoTeleport1.png', { frameWidth: 102, frameHeight: 102 });
        this.load.spritesheet('blueDinoTeleport1', 'sprites/Characters/BlueDinoTeleport1.png', { frameWidth: 120, frameHeight: 120 });

        // human npcs
        this.load.image('carlImg', 'sprites/Characters/Carls.png');
        this.load.image('farmerImg1', 'sprites/Characters/Farmer 1.png');
        this.load.image('farmerImg2', 'sprites/Characters/Farmer 2.png');
        this.load.image('soldierImg1', 'sprites/Characters/Gun guy 1.png');
        this.load.image('soldierImg2', 'sprites/Characters/Gun guy 2.png');
        this.load.image('gwashingtonImg', 'sprites/Characters/George Washington.png');
        this.load.image('nteslaImg', 'sprites/Characters/TeslaNicolas.png');
        this.load.image('beatlesImg', 'sprites/Characters/All4BeatlesUnited.png');


        // Idle speech bubble sprite sheet (aka box,cloud) for NPC's to use when they're not speakinig (idle state)
        this.load.spritesheet('speechBubble', 'sprites/Misc/speechCloudSpriteSheet.png', { frameWidth: 256, frameHeight: 256 });

        // dialog sprite (when George Washington is talking, this replaces the dots with actual text from spritesheet)
        this.load.spritesheet('speechBubble2', 'sprites/Misc/georgeWashingtonQuote.png', { frameWidth: 256, frameHeight: 256 });

        // dialog sprite that links to nikola tesla
        this.load.spritesheet('nikolaSpeech', 'sprites/Misc/nikolaTeslaQuote.png', { frameWidth: 256, frameHeight: 256 });

        // dialog sprite sheet for the Carl character sprite (When he's talking)
        this.load.spritesheet('carlSpeech', 'sprites/Misc/carlQuote.png', { frameWidth: 256, frameHeight: 256 });

        // dialog sprite for beatles sprites
        this.load.spritesheet('beatlesSpeech', 'sprites/Misc/beatlesQuotesV4.png', { frameWidth: 256, frameHeight: 256 });

        // idle upside down speech bubble (when a character is close to the top of the screen, the cloud should be underneath them in this case, the alien in the desert level would be an example)
        this.load.spritesheet('lowSpeechBubble', 'sprites/Misc/upsideDownCloudRev2.png', { frameWidth: 256, frameHeight: 256 });

        // dialog sprite for the alien named Alpha, in the desert level
        this.load.spritesheet('alienSpeech', 'sprites/Misc/alienDialogue5.png', { frameWidth: 256, frameHeight: 256 });
        
        // dialog sprite for the astronaut, in the moon space level
        this.load.spritesheet('astronautSpeech', 'sprites/Misc/ruthyQuoteV5.png', { frameWidth: 256, frameHeight: 256 });
        
        
        // horse npcs
        this.load.image('horseImg1', 'sprites/Characters/Horse 1.png');
        this.load.image('horseImg2', 'sprites/Characters/Horse 2.png');

        // robot t-rex npcs
        this.load.spritesheet('roboTyrano', 'sprites/Characters/Trex Robot.png', { frameWidth: 120, frameHeight: 120 });

        // robot triceratops npc
        this.load.spritesheet('roboTricera', 'sprites/Characters/TriceraRobotFinal.png', { frameWidth: 250, frameHeight: 200 });

        // robot terasaur npc (flying)
        this.load.spritesheet('roboPteros', 'sprites/Characters/PterosaurRobotFinal3.png', { frameWidth: 120, frameHeight: 120 });

        this.load.spritesheet('roboTyranoDeath', 'sprites/Characters/DeadRoboTRex1.png', { frameWidth: 120, frameHeight: 120 });
        this.load.spritesheet('roboTriceraDeath', 'sprites/Characters/DeadRoboTricera1.png', { frameWidth: 250, frameHeight: 200 });
        this.load.spritesheet('roboPterosDeath', 'sprites/Characters/DeadRoboPtero1.png', { frameWidth: 120, frameHeight: 120 });


        // TIME PORTAL that appears at the end of the level (it will have multiple frames of animation for the swirl effect)
        //this.load.spritesheet('timePortal','sprites/Misc/TimePortalPixelsPurple2.png', {frameWidth:256, frameHeight:256});
        this.load.spritesheet('timePortal', 'sprites/Misc/TimePortalPixelsColor2.png', { frameWidth: 256, frameHeight: 256 });

        // food power ups 
        this.load.spritesheet('foodPowerup', 'sprites/Foods/PizzaPixels1.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup2', 'sprites/Foods/bean.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup3', 'sprites/Foods/MintIceCream.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup4', 'sprites/Foods/StrwbIceCream.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('foodPowerup5', 'sprites/Foods/ChVanillaIceCream.png', { frameWidth: 320, frameHeight: 320 });

        // blue fire projectile (that the player shoots out)
        this.load.spritesheet('blueFireBall', 'sprites/Misc/Blue flame projectile.png', { frameWidth: 512, frameHeight: 512 });

        // easter egg animation in the first level (the easter egg is a secret that the player can find, and it will trigger this animation to play)
        this.load.spritesheet('easterEgg1', 'sprites/Misc/dachshundFunny.png.gif', { frameWidth: 640, frameHeight: 478 });
        this.load.spritesheet('easterEggBG', 'sprites/Misc/SecretBG.png', { frameWidth: 1000, frameHeight: 600 });

        // active and inactive food blocks (that will hold the food which is a separate sprite)
        this.load.spritesheet('FoodBlockActive', 'sprites/Misc/FoodBlock1.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('FoodBlockInactive', 'sprites/Misc/FoodBlock2.png', { frameWidth: 64, frameHeight: 64 });

        // load tileset images 
        // BACKGROUNDS layer -> dino can jump or walk through these
        //this.load.image('skybg', 'backgrounds/daylightbackground.png');
        this.load.image('grasstiles2', 'backgrounds/Grass2.png');
        this.load.image('flagtiles', 'backgrounds/America Flag.png');
        this.load.image('house1tiles', 'backgrounds/house1.png');
        this.load.image('treetiles', 'backgrounds/Tree.png');
        this.load.image('brownpoletiles', 'backgrounds/Pole Platform.png');
        this.load.image('house2tiles', 'backgrounds/house2.png');
        this.load.image('building3tiles', 'backgrounds/Building 3.png');
        this.load.image('house4tiles', 'backgrounds/house 4.png');

        // OBSTACLES PLATFORMS layer -> dino can collide with these  
        this.load.image('lowerblocktiles', 'platforms and obstacles/Square Platform Lower.png');
        this.load.image('upperblocktiles', 'platforms and obstacles/Square Platform Upper.png');
        
        // I ended up taking roof 1 and merging it with house 1 tiles so roof 1 is part of house 1 tiles.
        this.load.image('roof2', 'platforms and obstacles/roof 2.png');
        this.load.image('pole1', 'platforms and obstacles/Pole 1.png');
        this.load.image('pole2', 'platforms and obstacles/pole 2.png');
        this.load.image('pole3', 'platforms and obstacles/Pole 3.png');
        this.load.image('rectvert', 'platforms and obstacles/Rectangle Vertical.png');
        this.load.image('roof4', 'platforms and obstacles/roof 4.png');
        this.load.image('horizontalRect', 'platforms and obstacles/Horizontal Rectangle.png');
        this.load.image('horizontalRect2', 'platforms and obstacles/HorizontalBlock2.png');
        this.load.image('platformtiny1', 'platforms and obstacles/PlatformBlock1tiny.png');
        this.load.image('platformtiny2', 'platforms and obstacles/PlatformBlock2tiny.png');

        // SPIKES layer -> dino can collide with these and they will LOSE the level.
        this.load.image('spikes1', 'platforms and obstacles/Square Spike.png');
        this.load.image('spikes2', 'platforms and obstacles/Spike.png');
        this.load.image('spikes3', 'platforms and obstacles/UpsideDownSpike.png');
        this.load.image('spikes4', 'platforms and obstacles/medium spike.png');

        // Level 2 tesla barn lab related items
        this.load.image('barntiles4', 'backgrounds/Level2BGs/barnCeilingTiles.png');
        this.load.image('barntiles', 'backgrounds/Level2BGs/barn1.png');
        this.load.image('barntiles2', 'backgrounds/Level2BGs/barnFLOOR1.png');
        this.load.image('barntiles3', 'backgrounds/Level2BGs/barnFLOOR2.png');
        this.load.image('barntiles5', 'backgrounds/Level2BGs/barnBackgroundWall.png');
        this.load.spritesheet('teslaTable', 'backgrounds/Level2BGs/Table .png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('teslaBookshelf', 'backgrounds/Level2BGs/BookShelf.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('teslaLamp', 'backgrounds/Level2BGs/Lamp Nikolas .png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('teslaCoil', 'backgrounds/Level2BGs/Tesla Coil.png', { frameWidth: 300, frameHeight: 300 });
        this.load.spritesheet('teslaGenerator', 'backgrounds/Level2BGs/Generator_Reactor.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('teslaClock', 'backgrounds/Level2BGs/clockGlowing.png', { frameWidth: 72, frameHeight: 72 });

        // Level 3 London city related items
        this.load.image('roadtiles', 'backgrounds/Level3BGs/RoadTileSet2.png');
        this.load.image('londonPizzaBuilding', 'backgrounds/Level3BGs/pizzabuilding.png');
        this.load.image('londonTree', 'backgrounds/Level3BGs/LondonTree.png');
        this.load.image('londonBus', 'backgrounds/Level3BGs/London Bus.png');
        this.load.image('londonHaircutBuilding', 'backgrounds/Level3BGs/haircutbuilding.png');
        this.load.image('londonGuitarBuilding', 'backgrounds/Level3BGs/guitarbuildingfinal.png');
        this.load.image('londonShoppingMall', 'backgrounds/Level3BGs/finalBuildingShopping4.png');
        this.load.image('londonLightPosts', 'backgrounds/Level3BGs/CityLightPost.png');
        this.load.spritesheet('londonTrafficLight', 'backgrounds/Level3BGs/trafficlight1.png', { frameWidth: 320, frameHeight: 320 });
        this.load.spritesheet('londonPizzaShopSign', 'backgrounds/Level3BGs/pizzaShopSign.png', { frameWidth: 184, frameHeight: 128 });
        this.load.spritesheet('londonGuitarShopSign', 'backgrounds/Level3BGs/guitarShopSign.png', { frameWidth: 180, frameHeight: 128 });
        this.load.spritesheet('londonBarberPole', 'backgrounds/Level3BGs/barberpole.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('londonGuitarsHanging', 'backgrounds/Level3BGs/guitarsInStock6.png', { frameWidth: 44, frameHeight: 82 });

        // level 4 castle interior items
        this.load.image('redCarpetFloor', 'backgrounds/Level4BGs/RedCarpetTileSet2.png');
        this.load.image('castleGrayWalls', 'backgrounds/Level4BGs/grayCastleBackground.png');
        this.load.image('kingThrone', 'backgrounds/Level4BGs/KingThroneSeat.png');
        this.load.image('oldPainting', 'backgrounds/Level4BGs/HumanKingPainting.png');
        this.load.image('castleBorderWalls', 'backgrounds/Level4BGs/CastleWalls.png');
        this.load.image('glassWindows', 'backgrounds/Level4BGs/GlassWindowArt.png');
        this.load.spritesheet('castleChairs', 'backgrounds/Level4BGs/CastleChairs.png', { frameWidth: 96, frameHeight: 96 });
        this.load.image('castleShortTable', 'backgrounds/Level4BGs/castleTables.png');
        this.load.image('castleLongTable', 'backgrounds/Level4BGs/castleLongTable.png');
        this.load.image('castleKingThrone', 'backgrounds/Level4BGs/KingThroneSeat.png');

        // skeleton king (boss NPC in level 4 that the dino has to fight and defeat)
        this.load.spritesheet('skeletonKingIdle', 'sprites/Characters/KingIdleState.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingTeleport1', 'sprites/Characters/KingAppearTeleport.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingTeleport2', 'sprites/Characters/KingDisappearTeleport.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingAttackLeft', 'sprites/Characters/KingAttackStateLeft.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingAttackRight', 'sprites/Characters/KingAttackStateRight.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingDie', 'sprites/Characters/KingDeathState.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('skeletonKingDamaged', 'sprites/Characters/KingHurtState2.png', { frameWidth: 200, frameHeight: 200 });
        this.load.spritesheet('castleTorch', 'backgrounds/Level4BGs/CastleTorch.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('emeralds', 'backgrounds/Level4BGs/Emerald1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('sapphires', 'backgrounds/Level4BGs/Sapphire1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('rubies', 'backgrounds/Level4BGs/Ruby1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('goldBars', 'backgrounds/Level4BGs/GoldBar3.png', { frameWidth: 64, frameHeight: 48 });

        // purple magic orb projectile (that the skeleton king boss shoots out)
        this.load.spritesheet('purpleMagicOrb', 'sprites/Misc/PurpleAttackProjectile.png', { frameWidth: 128, frameHeight: 128 });

        // level 5 desert level items 
        this.load.spritesheet('desertTiles', 'backgrounds/Level5BGs/SandTileSet1.png', {frameWidth:32, frameHeight:32});
        this.load.spritesheet('runwayTiles', 'backgrounds/Level5BGs/aircraftRunway.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('fenceSprites', 'backgrounds/Level5BGs/fenceSprite.png', { frameWidth: 192, frameHeight: 192 });
        this.load.spritesheet('UFOBottom', 'backgrounds/Level5BGs/UFOBottom.png', { frameWidth: 640, frameHeight: 320 });
        this.load.spritesheet('UFOLegs', 'backgrounds/Level5BGs/UFOLegs.png', { frameWidth: 640, frameHeight: 320 });
        this.load.spritesheet('UFOAlien', 'backgrounds/Level5BGs/UFOAlien.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('UFO2', 'backgrounds/Level5BGs/PyramidUFO.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('UFO3', 'backgrounds/Level5BGs/MiniUFO1.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('UFO4', 'backgrounds/Level5BGs/ovalUFO.png', { frameWidth: 256, frameHeight: 128 });
        this.load.spritesheet('jetSprite', 'backgrounds/Level5BGs/AirCraft1.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('bunkerSprite', 'backgrounds/Level5BGs/airbaseBldg.png', { frameWidth: 512, frameHeight: 256 });
        this.load.spritesheet('signSprite', 'backgrounds/Level5BGs/restrictSigns.png', { frameWidth: 128, frameHeight: 256 });

        // MOVING PLATFORMS layer -> dino can collide with these and they will LOSE the level.
        // the images below have already been loaded in this file, many lines above, so just putting this here for reference.
        // this.load.image('platformtiny1', 'platforms and obstacles/PlatformBlock1tiny.png');
        // this.load.image('platformtiny2', 'platforms and obstacles/PlatformBlock2tiny.png');
        // this.load.image('lowerblocktiles', 'platforms and obstacles/Square Platform Lower.png');
        // this.load.image('upperblocktiles', 'platforms and obstacles/Square Platform Upper.png');

        // lvl 6 (boss fight 2) specific items, character, backgrounds
        this.load.spritesheet('bossFightSkyBG', 'backgrounds/Level6BGs/animalCloudySkyBossFight2.png', { frameWidth: 1920, frameHeight: 640 });
        this.load.spritesheet('UfoExteriorBG', 'backgrounds/Level6BGs/UFOExterior1.png', { frameWidth: 1920, frameHeight: 640 });
        this.load.spritesheet('UfoFloorTiles', 'backgrounds/Level6BGs/UFOFloor2.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('roboBossIdle', 'sprites/Characters/BigRoboV2Idle.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('roboBossJump', 'sprites/Characters/BigRoboV2Jump.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('roboBossDeath', 'sprites/Characters/BigRoboV2Death.png', { frameWidth: 256, frameHeight: 256 });
        this.load.spritesheet('UfoDoor', 'backgrounds/Level6BGs/UFOSecretDoor.png', { frameWidth: 96, frameHeight: 96 });

        // lvl 7 (moon platforming lvl) specific sprites
        this.load.spritesheet('moonTiles', 'backgrounds/Level7BGs/moonSurface.png', {frameWidth:32, frameHeight:32});
        this.load.spritesheet('astronautRuthy', 'sprites/Characters/RuthyAstronautIdle.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('astronautRuthy2', 'sprites/Characters/RuthyAstronautIdle2.png', { frameWidth: 160, frameHeight: 160 });
        this.load.spritesheet('moonDigging', 'backgrounds/Level7BGs/MoonFloorDigging.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('moonDigging2', 'backgrounds/Level7BGs/MoonFloorDigging2.png', { frameWidth: 64, frameHeight: 64 });

        // lvl 8 (lava boss fight lvl) specific sprites
        this.load.spritesheet('yellowCannon', 'backgrounds/Level8BGs/YellowCannon.png', { frameWidth: 160, frameHeight: 128 });
        this.load.spritesheet('greenCannon', 'backgrounds/Level8BGs/GreenCannon.png', { frameWidth: 160, frameHeight: 128 });
        this.load.spritesheet('lavaTile', 'backgrounds/Level8BGs/LavaSprite.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('blueStripePlatform','backgrounds/Level8BGs/BluePlatformStriped.png',{ frameWidth: 96, frameHeight: 32 });
        this.load.spritesheet('greenStripePlatform', 'backgrounds/Level8BGs/GreenPlatformStriped.png', { frameWidth: 96, frameHeight: 32 });
        
        this.load.spritesheet('redRoom', 'backgrounds/Level8BGs/RedBox.png', { frameWidth: 160, frameHeight: 192 });
        this.load.spritesheet('orangeRoom', 'backgrounds/Level8BGs/OrangeBox.png', { frameWidth: 160, frameHeight: 192 });
        this.load.spritesheet('purpleRoom', 'backgrounds/Level8BGs/PurpleBox.png', { frameWidth: 160, frameHeight: 192 });
        this.load.spritesheet('yellowRoom', 'backgrounds/Level8BGs/YellowBox.png', { frameWidth: 160, frameHeight: 192 });
        
        this.load.spritesheet('iceRoomEffect', 'backgrounds/Level8BGs/ice1.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('fireRoomEffect', 'backgrounds/Level8BGs/fire1.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('electricityRoomEffect', 'backgrounds/Level8BGs/electricity1.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('poisonRoomEffect', 'backgrounds/Level8BGs/poison1.png', { frameWidth: 96, frameHeight: 96 });

        this.load.spritesheet('orange', 'backgrounds/Level8BGs/buttonTrapOrange.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('yellow', 'backgrounds/Level8BGs/buttonTrap2.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('purple', 'backgrounds/Level8BGs/buttonTrap3.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('red', 'backgrounds/Level8BGs/buttonTrap4.png', { frameWidth: 96, frameHeight: 96 });

        this.load.spritesheet('blackPipe', 'backgrounds/Level8BGs/shortPipe1.png', { frameWidth: 80, frameHeight: 16 });

        this.load.spritesheet('eonamusTheFinalBoss', "sprites/Characters/madScientistIdleEonamus1.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('purpleDamageBossEffect', "sprites/Characters/madScientistPurplePhase.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('orangeDamageBossEffect', "sprites/Characters/madScientistOrangePhase.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('redDamageBossEffect', "sprites/Characters/madScientistRedPhase.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('yellowDamageBossEffect', "sprites/Characters/madScientistYellowPhase.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('bossRunLeft', "sprites/Characters/bossRunLeft.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('bossRunRight', "sprites/Characters/bossRunRight.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('bossFinalDeath', "sprites/Characters/ultimateDeathScientist.png", {frameWidth: 160, frameHeight: 160});
        this.load.spritesheet('wallButtons', 'sprites/Misc/bossRandomButtons.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('eonamusSpeech', 'sprites/Misc/textBoxFinalBoss.png', { frameWidth: 256, frameHeight: 128 });

        // epilogue scene and bonus scene spritesheets
        this.load.spritesheet('epilogueEscapeMovie', 'backgrounds/Level9BGs/familyReunitedEpilogue2.png', { frameWidth: 1024, frameHeight: 640 });
        this.load.spritesheet('bonusBeachMovie', 'backgrounds/Level9BGs/postCreditsScene.png', { frameWidth: 1024, frameHeight: 640 });
        


        // load in each button image to be used for the button components in the mainmenu js file
        this.load.spritesheet('button1', 'sprites/Misc/MenuButton1.png', { frameWidth: 512, frameHeight: 512 });
        this.load.spritesheet('button2', 'sprites/Misc/MenuButton2.png', { frameWidth: 512, frameHeight: 512 });
        this.load.spritesheet('button3', 'sprites/Misc/MenuButton3.png', { frameWidth: 512, frameHeight: 512 });
        this.load.spritesheet('button4', 'sprites/Misc/MenuButton4.png', { frameWidth: 512, frameHeight: 512 }); // go back button on the options and credits scenes
        this.load.spritesheet('button5', 'sprites/Misc/MenuButton5.png', { frameWidth: 512, frameHeight: 512 }); // unmute button
        this.load.spritesheet('button6', 'sprites/Misc/MenuButton6.png', { frameWidth: 512, frameHeight: 512 }); // mute button

        //load tilemap json file (which contains objects from ALL the tilesets above, can be viewed in Tiled app, necessary for levels to load correctly in the phaser web server)
        this.load.tilemapTiledJSON('map', 'level1map.json');
        this.load.tilemapTiledJSON('map2', 'level 2 Tiled files/level2.json');
        this.load.tilemapTiledJSON('map3', 'level 3 Tiled files/level3.json');
        this.load.tilemapTiledJSON('map3', 'level 3 Tiled files/level3.json');
        this.load.tilemapTiledJSON('map4', 'level 4 Tiled files/level4.json');
        this.load.tilemapTiledJSON('map5', 'level 5 Tiled files/level5.json');
        this.load.tilemapTiledJSON('map5', 'level 5 Tiled files/level5.json');
        this.load.tilemapTiledJSON('map6', 'level 6 Tiled files/level6.json');
        this.load.tilemapTiledJSON('map7', 'level 7 Tiled files/level7.json');
        this.load.tilemapTiledJSON('map8', 'level 8 Tiled files/level8.json');
        this.load.tilemapTiledJSON('map9', 'epilogue level 9 tiled files/epilogue.json');
        this.load.tilemapTiledJSON('map10', 'epilogue level 9 tiled files/bonusScene.json');

        // load custom font to be used in the levels
        this.load.font('PressStart2P-Regular', 'fonts/press_start_2p/PressStart2P-Regular.ttf');

        // each boss fight's hearts meter and boss icons
        this.load.spritesheet('bossIcon', 'sprites/Misc/skullBossIcon.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('heartIcon', 'sprites/Misc/heartIcons.png', { frameWidth: 64, frameHeight: 64 });
        // ufo robot boss hearts life meter and robo head icon
        this.load.spritesheet('bossIcon2', 'sprites/Misc/robotBossIcon.png', { frameWidth: 64, frameHeight: 64 });
        // final boss eonamous - head icon next to the hearts life meter
        this.load.spritesheet('bossIcon3', 'sprites/Misc/eonamousHeadSprite.png', { frameWidth: 64, frameHeight: 64 });


        // each levels background music goes here
        this.load.audio('title_music', 'audio/main menu theme/Juhani Junkala [Chiptune Adventures].ogg');
        this.load.audio('level1_music', 'audio/music for each level/level 1 music/march.ogg');
        this.load.audio('level2_music', 'audio/music for each level/level 2 music/sci-fi_puzzle_stage_select_bpm105mix.ogg');
        this.load.audio('level3_music', 'audio/music for each level/level 3 music/piston.wav');
        this.load.audio('level4_music', 'audio/music for each level/level 4 music/Something is near.mp3');
        this.load.audio('level5_music', 'audio/music for each level/level 5 music/biohazardsv3.ogg');
        this.load.audio('level6_music', 'audio/music for each level/level 6 music/return_of_the_omega_droid.wav');
        this.load.audio('level7_music', 'audio/music for each level/level 7 music/03_racing_through_asteroids_loop.ogg');
        this.load.audio('level8_music', 'audio/music for each level/level 8 music/Orbital Colossus.mp3');
        this.load.audio('epilogue_music', 'audio/music for each level/ending coda music/lesiakower-victory-screen-150573.mp3');
        // this.load.audio('bonusScene_music', 'audio/music for each level/bonus scene music/postCreditsSceneMusic.ogg');
    

        //sound effect audio files for the game go here
        this.load.audio('jumpSound', 'audio/sound effects/Jump/OGG/Jump.ogg');
        this.load.audio('jumpSound2', 'audio/sound effects/Jump/OGG/Jump2.ogg');

        this.load.audio('playerDeathSound2', 'audio/sound effects/Lose/OGG/Lose.ogg');

        this.load.audio('fireBallSound', 'audio/sound effects/Laser-weapon/OGG/Laser-weapon.ogg');

        this.load.audio('hitFoodBlockSound', 'audio/sound effects/1up/OGG/hitFoodBlock.ogg');

        this.load.audio('powerUpCollectSound1', 'audio/sound effects/Coins/OGG/foodCollectSound.ogg');
        this.load.audio('powerUpCollectSound2', 'audio/sound effects/Power-up/OGG/Powerup1.ogg');

        this.load.audio('playerRevertFormSound', 'audio/sound effects/1up/OGG/revertFormSound.ogg');
        this.load.audio('crushEnemySound', 'audio/sound effects/Explosions/OGG/stompEnemyDead.ogg');

        this.load.audio('boss1MagicOrbSoundPlay', 'audio/sound effects/boss1Sounds/EvilOrbSound.wav');
        this.load.audio("boss1IntroSound", "audio/sound effects/boss1Sounds/i_see_you_voice.mp3");
        this.load.audio("boss1DamageSound", "audio/sound effects/boss1Sounds/Skeleton Roar.mp3");

        this.load.audio('boss2StompSound', 'audio/sound effects/boss2Sounds/bossStompSound.wav');
        this.load.audio("boss2IntroSound", "audio/sound effects/boss2Sounds/end_of_you.mp3");
        this.load.audio("boss2DamageSound", "audio/sound effects/boss2Sounds/mechanical_explosion.wav");

        this.load.audio('boss3FireBallSound', 'audio/sound effects/finalBossSounds/FireBossSound.wav');
        this.load.audio('boss3IceFrostSound', 'audio/sound effects/finalBossSounds/IceBossSound.wav');
        this.load.audio('boss3LightningStrikeSound', 'audio/sound effects/finalBossSounds/LightningBossSound.wav');
        this.load.audio('boss3PoisonOrbSound', 'audio/sound effects/finalBossSounds/PoisonBossSound.wav');
        this.load.audio("boss3Dmg1Sound", "audio/sound effects/finalBossSounds/damage1.wav");
        this.load.audio("boss3Dmg2Sound", "audio/sound effects/finalBossSounds/damage2.wav");
        this.load.audio("boss3Dmg3Sound", "audio/sound effects/finalBossSounds/damage3.wav");
        this.load.audio("boss3Dmg4Sound", "audio/sound effects/finalBossSounds/damage4.wav");
        this.load.audio("boss3IntroLaugh", "audio/sound effects/finalBossSounds/introLaugh.wav");

        this.load.audio("menuScrollSound1", "audio/sound effects/mainMenuSounds/MenuScrollSound.wav");
        this.load.audio("menuAcceptSound1", "audio/sound effects/mainMenuSounds/MenuAcceptSound.wav");

        this.load.audio("teleporterWooshSound", "audio/sound effects/Teleport/teleporterSound.mp3");

    }

    create ()
    {
        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        this.scene.start('MainMenu');


    }
}
