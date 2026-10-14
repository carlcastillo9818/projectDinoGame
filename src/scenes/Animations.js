/* This function holds all the animations for every character 
in the game .*/
export function createAnimations(anims){
    // main menu animated background
    // time portal spritesheet purple swirl animation
    if (!anims.exists('mainMenuBackgroundTwinkle')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'mainMenuBackgroundTwinkle',
            frames: anims.generateFrameNumbers('titleScreenBG2', { start: 0, end: 2}),
            frameRate: 5,
            repeat: -1
        });
    }

    // time portal spritesheet purple swirl animation
    if (!anims.exists('portalSwirl')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'portalSwirl',
            frames: anims.generateFrameNumbers('timePortal', { start: 0, end: 3 }),
            frameRate: 3,
            repeat: -1
        });
    }

    // speech idle (loading ... dots) bubble spritesheet animation
    if (!anims.exists('speechLoading')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'speechLoading',
            frames: anims.generateFrameNumbers('speechBubble', { start: 0,end:4}),
            frameRate: 1,
            repeat: -1
        });
    }

    // upside down speech idle
    if (!anims.exists('upsideDownSpeechIdle')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'upsideDownSpeechIdle',
            frames: anims.generateFrameNumbers('lowSpeechBubble', { start: 0, end: 4}),
            frameRate: 1,
            repeat: -1
        });
    }

    // George Washington speech playing bubble spritesheet animation
    if (!anims.exists('speechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'speechPlaying',
            frames: anims.generateFrameNumbers('speechBubble2', { start: 0, end:17}),
            frameRate: 1,
            repeat: 0
        });
    }

    // Nikola Tesla speech playing bubble spritesheet animation
    if (!anims.exists('nikolaSpeechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'nikolaSpeechPlaying',
            frames: anims.generateFrameNumbers('nikolaSpeech', { start: 0, end: 13 }),
            frameRate: 1,
            repeat: 0
        });
    }

    // Carl speech playing bubble spritesheet animation
    if (!anims.exists('carlSpeechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'carlSpeechPlaying',
            frames: anims.generateFrameNumbers('carlSpeech', { start: 0, end: 11}),
            frameRate: 1,
            repeat: 0
        });
    }

    // beatles speech playing bubble spritesheet animation
    if (!anims.exists('beatlesSpeechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'beatlesSpeechPlaying',
            frames: anims.generateFrameNumbers('beatlesSpeech', { start: 0, end: 26 }),
            frameRate: 1,
            repeat: 0
        });
    }

    // alien speech playing bubble spritesheet animation
    if (!anims.exists('alienSpeechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'alienSpeechPlaying',
            frames: anims.generateFrameNumbers('alienSpeech', { start: 0, end: 16}),
            frameRate: 1,
            repeat: 0
        });
    }

    // astronaut speech playing bubble spritesheet animation
    if (!anims.exists('astronautSpeechPlaying')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'astronautSpeechPlaying',
            frames: anims.generateFrameNumbers('astronautSpeech', { start: 0, end: 15}),
            frameRate: 1,
            repeat: 0
        });
    }

    // ALL green dino main character animations
    if (!anims.exists('idle')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'idle',
            frames: anims.generateFrameNumbers('dinoStandStill', { start: 0, end: 21 }),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('walkRightGreen')) {
        anims.create({
            key: 'walkRightGreen',
            frames: anims.generateFrameNumbers('dinoWalk', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('walkLeftGreen')) {
        anims.create({
            key: 'walkLeftGreen',
            frames: anims.generateFrameNumbers('dinoWalk', { start: 0, end: 3}),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('runRightGreen')) {
        anims.create({
            key: 'runRightGreen',
            frames: anims.generateFrameNumbers('dinoWalk', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('runLeftGreen')) {
        anims.create({
            key: 'runLeftGreen',
            frames: anims.generateFrameNumbers('dinoWalk', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('jump')) {
        anims.create({
            key: 'jump',
            frames: anims.generateFrameNumbers('dinoJump', { start: 0, end: 5}),
            frameRate: 14,
            repeat: -1
        });
    }

    // green dino forms' death animation
    if (!anims.exists('die')) {
        anims.create({
            key: 'die',
            frames: anims.generateFrameNumbers('dinoDie', { start: 0, end: 1 }),
            frameRate: 14,
            repeat: -1
        });
    } 

    // blue dino forms death animation
    if (!anims.exists('blueDie')){
        anims.create({
            key: 'blueDie',
            frames: anims.generateFrameNumbers('dinoDieBlue', {start:0,end:1}),
            frameRate: 14,
            repeat:-1
        });
    }

    // green dino transforming into blue dino animation
    if (!anims.exists('evolveDino')) {
        anims.create({
            key: 'evolveDino',
            frames: anims.generateFrameNumbers('dinoTransform', { start: 0, end: 3}),
            frameRate: 14,
            repeat: 1,
        });
    } 

    if (!anims.exists('dinoRevertAnim')) {
        anims.create({
            key: 'dinoRevertAnim',
            frames: anims.generateFrameNumbers('dinoRevert', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: 1
        })
    }

    if (!anims.exists('blueIdle')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'blueIdle',
            frames: anims.generateFrameNumbers('dinoBlueStandStill', { start: 0, end: 8 }),
            frameRate: 7,
            repeat: -1
        });
    }

    if (!anims.exists('blueRight')){
        anims.create({
            key: 'blueRight',
            frames: anims.generateFrameNumbers('dinoBlueWalk', {start:0,end:6}),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('blueLeft')) {
        anims.create({
            key: 'blueLeft',
            frames: anims.generateFrameNumbers('dinoBlueWalk', { start: 0, end: 6 }),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('blueJump')) {
        anims.create({
            key: 'blueJump',
            frames: anims.generateFrameNumbers('dinoBlueJump', { start: 0}),
            frameRate: 14,
            repeat: -1
        });
    }

    if (!anims.exists('fireBallShoot')) {
        anims.create({
            key: 'fireBallShoot',
            frames: anims.generateFrameNumbers('blueFireBall', { start: 0, end:3}),
            frameRate: 5,
            repeat: -1
        });
    }


    // robot dino tyrano animations
    // please note: the key should NOT be the same as the key for the main character animations, 
    // otherwise they will overlap and cause issues
    if (!anims.exists('robotrexwalk')) {
        anims.create({
            key: 'robotrexwalk',
            frames: anims.generateFrameNumbers('roboTyrano', { start: 0, end: 5 }),
            frameRate: 7,
            repeat: -1
        });
    }

    // robot dino triceratops animations
    // please note: the key should NOT be the same as the key for the main character animations, otherwise they will overlap and cause issues
    if (!anims.exists('robotricerawalk')) {
        anims.create({
            key: 'robotricerawalk',
            frames: anims.generateFrameNumbers('roboTricera', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    } 


    // robot dino pterosaur animations
    // please note: the key should NOT be the same as the key for the main character animations, otherwise they will overlap and cause issues
    if (!anims.exists('robotpteroswalk')) {
        anims.create({
            key: 'robotpteroswalk',
            frames: anims.generateFrameNumbers('roboPteros', { start: 0, end: 1 }),
            frameRate: 5,
            repeat: -1
        });
    }


    // easter egg text animation (will show a special message for Rania)
    if (!anims.exists('easterEggAnimate')) {
        anims.create({
            key: 'easterEggAnimate',
            frames: anims.generateFrameNumbers('easterEgg1', { start: 0, end: 10 }),
            frameRate: 4,
            repeat: -1
        });
    }

    // easter egg background animation (will show a special message for Rania)
    if (!anims.exists('easterEggAnimate2')) {
        anims.create({
            key: 'easterEggAnimate2',
            frames: anims.generateFrameNumbers('easterEggBG', { start: 0, end: 4}),
            frameRate: 3,
            repeat: -1
        });
        }

    // robo dinosaurs death animations (for each robot)
    if (!anims.exists('robotrexdeath')) {
        anims.create({
            key: 'robotrexdeath',
            frames: anims.generateFrameNumbers('roboTyranoDeath', { start: 0, end: 6}),
            frameRate: 7,
            repeat: 0
        });
    }

    if (!anims.exists('robotriceradeath')) {
        anims.create({
            key: 'robotriceradeath',
            frames: anims.generateFrameNumbers('roboTriceraDeath', { start: 0, end: 5 }),
            frameRate: 7,
            repeat: 0
        });
    }

    if (!anims.exists('robopterodeath')) {
        anims.create({
            key: 'robopterodeath',
            frames: anims.generateFrameNumbers('roboPterosDeath', { start: 0, end: 5}),
            frameRate: 7,
            repeat: 0
        });
    }
    
    // time portal player teleportation warp animation
    if (!anims.exists('teleportDino1')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'teleportDino1',
            frames: anims.generateFrameNumbers('greenDinoTeleport1', { start: 0, end: 8}),
            frameRate: 5,
            repeat: 0
        });
    }

    // 2nd time portal player teleportation warp animation (this one is for the blue transformed dinosaur)
    if (!anims.exists('teleportDino2')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'teleportDino2',
            frames: anims.generateFrameNumbers('blueDinoTeleport1', { start: 0, end: 12 }),
            frameRate: 5,
            repeat: 0
        });
    }

    // level 2 items spritesheets animations
    if (!anims.exists('lampFlash')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'lampFlash',
            frames: anims.generateFrameNumbers('teslaLamp', { start: 0, end : 1}),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('coilActive')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'coilActive',
            frames: anims.generateFrameNumbers('teslaCoil', { start: 0, end: 5 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('generatorActive')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'generatorActive',
            frames: anims.generateFrameNumbers('teslaGenerator', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('clockGlowing')) {
        anims.create({
            //frameRate - The frame rate of playback, of the current animation, in frames per second. 0 by default
            //repeat - The number of times to repeat playback of the current animation. -1 val means animation will repeat forever
            // key - a custom name you set for the specific animation that will play (you can make this name up yourself)
            // frames - use the texture key (ex: dinoWalk) and then set the sprites from the spritesheet to play in the animation
            key: 'clockGlowing',
            frames: anims.generateFrameNumbers('teslaClock', { start: 0, end: 8 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('guitarsSelection')){
        anims.create({
            key:'guitarsSelection',
            frames: anims.generateFrameNumbers('londonGuitarsHanging', {start: 0, end:4}),
            frameRate: 1,
            repeat: -1
        });
    }

    if (!anims.exists('pizzaSignFlash')){
        anims.create({
           key:'pizzaSignFlash',
           frames: anims.generateFrameNumbers('londonPizzaShopSign', {start:0,end:3}),
           frameRate: 3,
           repeat:-1
        });   
    }


    if (!anims.exists('guitarSignFlash')) {
        anims.create({
            key: 'guitarSignFlash',
            frames: anims.generateFrameNumbers('londonGuitarShopSign', { start: 0, end: 3 }),
            frameRate: 3,
            repeat: -1
        });
    }

    if (!anims.exists('torchFlameActive')) {
        anims.create({
            key: 'torchFlameActive',
            frames: anims.generateFrameNumbers('castleTorch', { start: 0, end: 9 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('KingIdleState')) {
        anims.create({
            key: 'KingIdleState',
            frames: anims.generateFrameNumbers('skeletonKingIdle', { start: 0, end: 8 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('KingAppearState')) {
        anims.create({
            key: 'KingAppearState',
            frames: anims.generateFrameNumbers('skeletonKingTeleport1', { start: 0, end: 6 }),
            frameRate: 10,
            repeat: 0
        });
    }

    if (!anims.exists('KingDisappearState')) {
        anims.create({
            key: 'KingDisappearState',
            frames: anims.generateFrameNumbers('skeletonKingTeleport2', { start: 0, end: 6 }),
            frameRate: 10,
            repeat: 0
        });
    }

    if (!anims.exists('KingAttackLeft')) {
        anims.create({
            key: 'KingAttackLeft',
            frames: anims.generateFrameNumbers('skeletonKingAttackLeft', { start: 0, end: 7}),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('KingAttackRight')) {
        anims.create({
            key: 'KingAttackRight',
            frames: anims.generateFrameNumbers('skeletonKingAttackRight', { start: 0, end: 7 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('KingDie')) {
        anims.create({
            key: 'KingDie',
            frames: anims.generateFrameNumbers('skeletonKingDie', { start: 0, end: 17 }),
            frameRate: 10,
            repeat: 0
        });
    }

    if (!anims.exists('KingDamaged')) {
        anims.create({
            key: 'KingDamaged',
            frames: anims.generateFrameNumbers('skeletonKingDamaged', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('magicOrbShoot')) {
        anims.create({
            key: 'magicOrbShoot',
            frames: anims.generateFrameNumbers('purpleMagicOrb', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('UFOglow')) {
        anims.create({
            key: 'UFOglow',
            frames: anims.generateFrameNumbers('UFOBottom', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('UFO2flash')) {
        anims.create({
            key: 'UFO2flash',
            frames: anims.generateFrameNumbers('UFO2', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('UFO3flash')) {
        anims.create({
            key: 'UFO3flash',
            frames: anims.generateFrameNumbers('UFO3', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('UFO4flash')) {
        anims.create({
            key: 'UFO4flash',
            frames: anims.generateFrameNumbers('UFO4', { start: 0, end: 1 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('UfoSkyloop')) {
        anims.create({
            key: 'UfoSkyloop',
            frames: anims.generateFrameNumbers('lvl6bg', { start: 0, end: 14 }),
            frameRate: 2,
            repeat: -1
        });
    }

    if (!anims.exists('UfoExteriorBGloop')) {
        anims.create({
            key: 'UfoExteriorBGloop',
            frames: anims.generateFrameNumbers('UfoExteriorBG', { start: 0, end: 14 }),
            frameRate: 2,
            repeat: -1
        });
    }

    if (!anims.exists('roboBossIdle')) {
        anims.create({
            key: 'roboBossIdle',
            frames: anims.generateFrameNumbers('roboBossIdle', { start: 0, end: 18 }),
            frameRate: 10,
            repeat: -1,
            yoyo: true
        });
    }

    if (!anims.exists('roboBossJump')) {
        anims.create({
            key: 'roboBossJump',
            frames: anims.generateFrameNumbers('roboBossJump', { start: 0, end: 12 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!anims.exists('roboBossDeath')) {
        anims.create({
            key: 'roboBossDeath',
            frames: anims.generateFrameNumbers('roboBossDeath', { start: 0, end: 29 }),
            frameRate: 10,
            repeat: 0
            });
    }

    if (!anims.exists('openDoor')) {
        anims.create({
            key: 'openDoor',
            frames: anims.generateFrameNumbers('UfoDoor', { start: 0, end: 12 }),
            frameRate: 3,
            repeat: 0
            });
    }

    if (!anims.exists('digMoonFloor')) {
        anims.create({
            key: 'digMoonFloor',
            frames: anims.generateFrameNumbers('moonDigging2', { start: 0, end: 17}),
            frameRate: 3,
            repeat: 0
        });
    }

    if (!anims.exists('lavaFlow')) {
        anims.create({
            key: 'lavaFlow',
            frames: anims.generateFrameNumbers('lavaTile', { start: 0, end: 5 }),
            frameRate: 3,
            repeat: -1
        });
    }

    if (!anims.exists('iceEffectPlay')){
        anims.create({
            key: 'iceEffectPlay',
            frames: anims.generateFrameNumbers('iceRoomEffect', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('fireEffectPlay')){ 
        anims.create({
            key: 'fireEffectPlay',
            frames: anims.generateFrameNumbers('fireRoomEffect', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('electricEffectPlay')){ 
        anims.create({
            key: 'electricEffectPlay',
            frames: anims.generateFrameNumbers('electricityRoomEffect', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('poisonEffectPlay')){
        anims.create({
            key: 'poisonEffectPlay',
            frames: anims.generateFrameNumbers('poisonRoomEffect', { start: 0, end: 2 }),
            frameRate: 5,
            repeat: -1
        });
    }

    if (!anims.exists('eonamusIdle')) {
        anims.create({
            key: 'eonamusIdle',
            frames: anims.generateFrameNumbers('eonamusTheFinalBoss', { start: 0, end: 6 }),
            frameRate: 7,
            repeat: -1
        });
    }

    if (!anims.exists('eonamusSpeechPlay')) {
        anims.create({
            key: 'eonamusSpeechPlay',
            frames: anims.generateFrameNumbers('eonamusSpeech', { start: 0, end: 31}),
            frameRate: 3,
            repeat: 0
        });
    }

    if (!anims.exists('poisonDamageBoss')) {
        anims.create({
            key: 'poisonDamageBoss',
            frames: anims.generateFrameNumbers('purpleDamageBossEffect', { start: 0, end: 11 }),
            frameRate: 3,
            repeat: -1
        });

    }

    if (!anims.exists('lightningDamageBoss')) {
        anims.create({
            key: 'lightningDamageBoss',
            frames: anims.generateFrameNumbers('orangeDamageBossEffect', { start: 0, end: 8 }),
            frameRate: 3,
            repeat: -1
        });

    }


    if (!anims.exists('frostDamageBoss')) {
        anims.create({
            key: 'frostDamageBoss',
            frames: anims.generateFrameNumbers('yellowDamageBossEffect', { start: 0, end: 14 }),
            frameRate: 3,
            repeat: -1
        });

    }

    if (!anims.exists('fireDamageBoss')) {
        anims.create({
            key: 'fireDamageBoss',
            frames: anims.generateFrameNumbers('redDamageBossEffect', { start: 0, end: 11 }),
            frameRate: 3,
            repeat: -1
        });

    }

    if (!anims.exists('eonamusDeath')) {
        anims.create({
            key: 'eonamusDeath',
            frames: anims.generateFrameNumbers('bossFinalDeath', { start: 0, end: 42 }),
            frameRate: 3,
            repeat: 0
        });
    }

    // if (!anims.exists('epiloguePlayMovie')) {
    //     anims.create({
    //         key: 'epiloguePlayMovie',
    //         frames: anims.generateFrameNumbers('epilogueEscapeMovie', { start: 0 }),
    //         frameRate: 3,
    //         repeat: 0,
    //         hideOnComplete: false
    //     });
    // }



    
    if (!anims.exists('codaPlayMovie')) {
        anims.create({
            key: 'codaPlayMovie',
            frames: anims.generateFrameNumbers('bonusBeachMovie', { start: 0, end:13}),
            frameRate: 5,
            repeat: -1,
        });
    }
}

