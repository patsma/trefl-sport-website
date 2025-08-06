$(document).ready(function () {
    const select = function (x) {
        return document.querySelector(x);
    };
    const selectAll = function (x) {
        return document.querySelectorAll(x);
    };


   




    (function () {
        MorphSVGPlugin.convertToPath("circle, rect, ellipse, line, polygon, polyline");
        TweenMax.to('html',0.1,{autoAlpha:1})
      
        const animationWrapper = select('.grid-gdansk');
        const outline = select('#outline');
        const lionMouthPaths = selectAll('#mouth > path');

        const lionMouth = selectAll('#mouth');
        const lion = select('#Layer_2');
        const lionHead = selectAll('#head > path');
        const lionTorso = select('#torso');

        function tl01() {
            const tl = new TimelineMax();
            tl
                .to('#Layer_3',1,{autoAlpha:0})
                .add('play')
                .from(lionTorso, 1, {autoAlpha: 0}, 'play+=0.8')
                .staggerFrom(lionHead, 1, {
                    autoAlpha: 0,
                    scale: 0,
                    transformOrigin: 'center top',
                    cycle: {rotation: [-5, -10, 0, 20, 10], y: [-5, -10, 0, 5, 10], x: [-5, -10, 0, 5, 10]}
                }, -0.003, 'play-=0.3')
                .staggerFrom(lionMouthPaths, 1, {
                    autoAlpha: 0,
                    scale: 0,
                    transformOrigin: 'center top',
                    cycle: {rotation: [-5, -10, 0, 20, 10], y: [-5, -10, 0, 5, 10], x: [-5, -10, 0, 5, 10]}
                }, 0.004, 'play+=1')
                .from(outline, 2, {autoAlpha: 0}, '-=1')
                .add('playMouth', '-=2.7')
                .to(lion, 1, {rotation: '+=5', repeat: 1, yoyo: true}, 'playMouth')
                .to(lionMouth, 1.4, {
                    rotation: '+=20',
                    transformOrigin: '20% 10%',
                    ease: Back.easeInOut,
                    repeat: 1,
                    yoyo: true
                }, 'playMouth')
                .to(lionMouth, 1.4, {
                    rotation: '+=20',
                    transformOrigin: '20% 10%',
                    ease: Back.easeInOut,
                    repeat: 1,
                    yoyo: true
                })
            ;
            return tl;
        }

        const masterGdansk = new TimelineMax({paused:true});
        masterGdansk
            .add(tl01())
            .reverse()
           
            
            
            
        ;
        masterGdansk.timeScale(1.5);

        const treflGdanskTl = new TimelineMax();

        treflGdanskTl
        .add('showGdansk')
        .staggerFrom('#backgrounds > path',1,{autoAlpha:0},0.1,'showGdansk')
        .staggerFrom('#gdansk > path',1,{autoAlpha:0},0.1,'showGdansk+=0.2')
        .staggerFrom('#textLogoTrefl > path',1,{autoAlpha:0},0.1,'showGdansk+=0.3')
        .staggerFrom('#logoTrefl > path',1,{autoAlpha:0},0.1,'showGdansk+=0.4')
        .staggerFrom('#ball > path',1,{autoAlpha:0},0.1,'showGdansk+=0.5')
        .staggerFrom('#leftShape',1,{autoAlpha:0},0.1,'showGdansk+=0.6')
     
        ;
    
      
        
        const showButtonGdanskTl = new TimelineMax()

      
      
        
        // showButtonGdanskTl
        // .add('showButton')
        // .to('#link-gdansk',0.5,{yPercent:'+=150'},'showButton')
        // .from('#link-gdansk',0.5,{autoAlpha:0},'showButton')

        // .reverse()
        // ;

     
        $(".grid-gdansk").hover(function() {
          
            // showButtonGdanskTl.reversed() ? showButtonGdanskTl.play() : showButtonGdanskTl.reverse();
            masterGdansk.reversed() ? masterGdansk.play() : masterGdansk.reverse();
          
        });
       

       

      
    
    
    }());

    (function () {
        // GSDevTools.create();
        MorphSVGPlugin.convertToPath("circle, rect, ellipse, line, polygon, polyline");
        const select = function (x) {
            return document.querySelector(x);
        };
        const selectAll = function (x) {
            return document.querySelectorAll(x);
        };
        const sopotWraper = select('.grid-sopot');
        const serce = selectAll('#serce > path');
        const sopotu = selectAll('#sopotu > path');
        const hash = selectAll('#hash > path');
        const part01 = select('#part01');
        const part02 = select('#part02');
        const part03 = select('#part03');
        const part04 = select('#part04');
        const part05 = select('#part05');
        const part06 = select('#part06');
        const part07 = select('#part07');
        const part08 = select('#part08');
        const part09 = select('#part09');
        const signatureMask01 = select('#signature-masks > path:nth-child(1)');
        const signatureMask02 = select('#signature-masks > path:nth-child(2)');
        const signatureMask03 = select('#signature-masks > path:nth-child(3)');
        const signatureMask04 = select('#signature-masks > path:nth-child(4)');
        const signatureMask05 = select('#signature-masks > path:nth-child(5)');
        const signatureMask06 = select('#signature-masks > path:nth-child(6)');
        const signatureMask07 = select('#signature-masks > path:nth-child(7)');
        const signatureMask08 = select('#signature-masks > path:nth-child(8)');
        const signatureMask09 = select('#signature-masks > path:nth-child(9)');
        const signatureMask10 = select('#signature-masks > path:nth-child(10)');
        const signatureMask11 = select('#signature-masks > path:nth-child(11)');
        const signatureMask12 = select('#signature-masks > path:nth-child(12)');
    
    
        const signatureMask01second = select('#signature-masks-second > path:nth-child(1)');
        const signatureMask02second = select('#signature-masks-second > path:nth-child(2)');
        const signatureMask03second = select('#signature-masks-second > path:nth-child(3)');
        const signatureMask04second = select('#signature-masks-second > path:nth-child(4)');
        const signatureMask05second = select('#signature-masks-second > path:nth-child(5)');
        const signatureMask06second = select('#signature-masks-second > path:nth-child(6)');
        const signatureMask07second = select('#signature-masks-second > path:nth-child(7)');
        const signatureMask08second = select('#signature-masks-second > path:nth-child(8)');
        const signatureMask09second = select('#signature-masks-second > path:nth-child(9)');
        const signatureMask10second = select('#signature-masks-second > path:nth-child(10)');
        const signatureMask11second = select('#signature-masks-second > path:nth-child(11)');
        const signatureMask12second = select('#signature-masks-second > path:nth-child(12)');
    
    
        function tl00() {
            const tl = new TimelineMax();
            tl
                .staggerFrom(serce, 1, {autoAlpha: 0}, 0.1, 0)
                .staggerFrom(serce, .7, {
                    scale: 0.9,
                    repeat: 4,
                    yoyo: true,
                    ease: Back.easeInOut,
                    transformOrigin: 'center center'
                }, 0.05, 0)
                .staggerFrom(sopotu, 1, {
                    autoAlpha: 0,
                    scale: 0,
                    transformOrigin: 'center bottom',
                    ease: Back.easeInOut
                }, 0.1, '-=3.5')
    
            ;
            return tl.timeScale(1);
        }
    
        function tl01() {
            const tl = new TimelineMax();
            tl
                .from(part01, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(part02, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(part03, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(part04, 1, {drawSVG: 0, ease: Power0.easeNone})
                .add('playAll')
                .from(part05, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part06, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part07, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part08, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part09, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part10, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part11, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
                .from(part12, 1, {drawSVG: 0, ease: Power0.easeNone}, 'playAll')
    
    
            ;
            return tl.timeScale(5.5);
        }
    
        function tl02() {
            const tl = new TimelineMax();
            tl
                .from(signatureMask01, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask02, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask03, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask04, 1, {drawSVG: 0, ease: Power0.easeNone}, '-=0.3')
                .from(signatureMask05, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask06, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask07, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask08, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask09, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask10, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask11, 1, {drawSVG: 0, ease: Power0.easeNone})
                .from(signatureMask12, 1, {drawSVG: 0, ease: Power0.easeNone})
    
    
            ;
            return tl.timeScale(9.5);
        }
    
     
      
    
        const masterSopot = new TimelineMax();
        masterSopot
            .to('#sopotTrefl',1,{autoAlpha:0})
            .add(tl00(), 0)
            .add(tl01(), '-=2.5')
            .add(tl02(), '-=1.7')
          
            .staggerFrom(hash, .5, {drawSVG: 0}, -0.2, '-=0.5')
            .to(hash, 0.5, {scale: 1.1, transformOrigin: 'center center', repeat: 3, yoyo: true})
            .reverse()
        ;
        // masterSopot.timeScale(1);
        // sopotWraper.addEventListener('mouseenter', function () {
        //     masterSopot.progress(0);
        // });
      
        const treflSopotTl = new TimelineMax();
    
        treflSopotTl
        .add('showSopot')
        .to('body',2,{autoAlpha:1})
        .staggerFrom('#sopotBackgrounds > path',1,{autoAlpha:0},0.1,'showSopot')
        .staggerFrom('#sopot > path',1,{autoAlpha:0},0.1,'showSopot+=0.2')
        .staggerFrom('#sopotTreflLogoText > path',1,{autoAlpha:0},0.1,'showSopot+=0.3')
        .staggerFrom('#sopotTreflLogo > path',1,{autoAlpha:0},0.1,'showSopot+=0.4')
        .staggerFrom('#sopotBall > path',1,{autoAlpha:0},0.1,'showSopot+=0.5')
        .staggerFrom('#sopotTreflShape',1,{autoAlpha:0},0.1,'showSopot+=0.6')
        ;
  
        const showButtonSopotTl = new TimelineMax()

        // showButtonSopotTl
        // .add('showButton')
        // .to('#link-sopot',0.5,{yPercent:'+=150'},'showButton')
        // .from('#link-sopot',0.5,{autoAlpha:0},'showButton')
       
        // .reverse()
        // ;

        $(".grid-sopot").hover(function() {
          
            masterSopot.reversed() ? masterSopot.play() : masterSopot.reverse();
         
            // showButtonSopotTl.reversed() ? showButtonSopotTl.play() : showButtonSopotTl.reverse();
          
        });

     
    }());

 
  
});