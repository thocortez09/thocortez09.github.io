let plataforms;

var config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 1000,
    physics: {
        default: 'arcade',
        arcade:{
            gravity:{ y: 300},
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};
var score=0;
var indicaciones;

var game = new Phaser.Game(config);

function preload() {
    this.load.image('sky', 'assets/sky.png');
    this.load.image('plataforma','assets/plataforma.jpg');
    this.load.image('globo','assets/globo.png');
    this.load.spritesheet('allisson','assets/allisson.png',{frameWidth:266 , frameHeight:342});
    this.load.image('thomas','assets/thomas.png');
        this.load.image('sol','assets/sol.png');
         this.load.image('arbol','assets/arbol.png');
    
         this.load.audio('recoger','assets/recoger.mp3')
    
}

function create() {
    this.gameOver = false;
    //sonidos
    this.sonidoRecoger = this.sound.add('recoger');
    // Fondo centrado correctamente
    this.fondo = this.add.tileSprite(0, 0, 4000, 1000, 'sky')
    .setOrigin(0, 0).setScale(2);

    // Plataforma centrada abajo
    plataforma = this.physics.add.staticGroup();

    plataforma.create(300, 950,'plataforma')
        .setScale(1)
        .refreshBody();
        plataforma.create(1500, 950,'plataforma')
        .setScale(1)
        .refreshBody();
        plataforma.create(855, 750,'plataforma')
        .setScale(0.40)
        .refreshBody();
        plataforma.create(1500, 800,'plataforma')
        .setScale(0.40)
        .refreshBody();
          plataforma.create(2000, 950,'plataforma')
        .setScale(1)
        .refreshBody();
          plataforma.create(3000, 950,'plataforma')
        .setScale(1)
        .refreshBody();
          plataforma.create(3500, 950,'plataforma')
        .setScale(1)
        .refreshBody();
        plataforma.create(4000, 950,'plataforma')
        .setScale(1)
        .refreshBody();
        //sol
        this.sol = this.add.image(950, 300, 'sol')
    .setScale(0.75)
    .setScrollFactor(0.2);
       //arbol
        this.arbol = this.add.image(1900, 750, 'arbol')
    .setScale(0.75)
    ;
      this.arbol = this.add.image(2200, 750, 'arbol')
    .setScale(0.75)
    ;
      this.arbol = this.add.image(2800, 750, 'arbol')
    .setScale(0.75)
    ;
     this.arbol = this.add.image(3000, 750, 'arbol')
    .setScale(0.75)
    ;
        //globos 
 
this.globos = this.physics.add.group({
    key: 'globo',
    repeat: 16,
    setXY: { x: 250, y: 0, stepX: 200 }
});


this.globos.children.iterate(function(child) {
    child.setScale(0.25);
    child.setBounceY(Phaser.Math.FloatBetween(0.5, 0.8));
});
   
        this.physics.add.collider(this.globos,plataforma);

    // Personaje centrado horizontalmente y arriba del suelo
this.allisson = this.physics.add.sprite(100,800,'allisson')
    .setScale(0.55);

this.allisson.setCollideWorldBounds(true);
this.allisson.body.onWorldBounds = true;
this.physics.world.on('worldbounds', function(body) {
    if (body.gameObject === this.allisson) {
        perder.call(this);
    }
}, this);

        //camaras seguiguimiento 
        this.physics.world.setBounds(0,0,4000,config.height)
        this.cameras.main.setBounds(0,0,4000,config.height)
        this.cameras.main.startFollow(this.allisson)
this.allisson.body.setSize(200, 180);
this.allisson.body.setOffset(30, 80);
    // Colisión
    this.physics.add.collider(this.allisson, plataforma);

    this.keys = this.input.keyboard.createCursorKeys();
    this.anims.create({
         key: 'allissonCaminar',
   frames: this.anims.generateFrameNumbers(
    'allisson',{start:0,end:2}),
    repeat: -1
    })
     this.anims.create({
         key: 'allissonSaltar',
   frames: this.anims.generateFrameNumbers(
    'allisson',{start:4,end:4}),
    repeat: -1
    })
    this.physics.add.overlap(this.allisson,this.globos,collectGlobo,null,this);
    indicaciones= this.add.text(200,400,'Recoge todos los globos',{fontSize: '30px'})
    indicaciones= this.add.text(250,450,'Y llega al final.',{fontSize: '28px'})
    indicaciones= this.add.text(200,500,'Muévete y salta con las ',{fontSize: '30px'})
    indicaciones= this.add.text(300,550,'flechitas ',{fontSize: '28px'})
}

function update() {

    this.fondo.tilePositionX = this.cameras.main.scrollX * 0.3;

      this.allisson.setVelocityX(0);

    // ---- MOVIMIENTO IZQUIERDA / DERECHA ----
    if (this.keys.left.isDown) {
        this.allisson.setVelocityX(-200);
        this.allisson.setFlipX(true);

        if (this.allisson.body.blocked.down) {
            this.allisson.anims.play('allissonCaminar', true);
        }

    } else if (this.keys.right.isDown) {
        this.allisson.setVelocityX(160);
        this.allisson.setFlipX(false);

        if (this.allisson.body.blocked.down) {
            this.allisson.anims.play('allissonCaminar', true);
        }

    } else {
        // Quieto en el suelo
        if (this.allisson.body.blocked.down) {
            this.allisson.anims.stop();
            this.allisson.setFrame(0); // frame normal (idle)
        }
    }

    // ---- SALTO ----
    if (this.keys.up.isDown && this.allisson.body.blocked.down) {
        this.allisson.setVelocityY(-350);
    }

    // Animación de salto mientras esté en el aire
    if (!this.allisson.body.blocked.down) {
        this.allisson.anims.play('allissonSaltar', true);
    }
    if (this.allisson.body.y >=config.height) {
    perder.call(this);
}
}
function collectGlobo(allisson,globos){
    globos.disableBody(true,true);
    score += 10;

    this.sonidoRecoger.play();

    if(score >= 150 && !this.thomas){

        this.thomas = this.physics.add.sprite(3500, 0, 'thomas')
            .setScale(0.55);

        this.thomas.body.setGravityY(300);
        this.thomas.body.setSize(300, 250);
        this.thomas.body.setOffset(30, 80);

        this.physics.add.collider(this.thomas, plataforma, () => {

            // 
            let mensaje = this.add.text(
                0,
                0,
                "¡Feliz Cumpleaños mi amor! ❤️\nEres el amor de mi vida \nTe amo muchísimo 💕\n Espero sigas cumpliendo todas tus metas \nOtro año mas que cumples y sigues a mi lado\nEspero estar contigo hasta que cumplas 100 \n ",
                {
                    fontSize: '28px',
                    color: '#5a3e2b',
                    fontStyle: 'bold',
                    align: 'center'
                }
            ).setOrigin(0.5);

            //  Contenedor arriba 
            let bubbleContainer = this.add.container(this.thomas.x, this.thomas.y - 200);

            // 📐 Tamaño dinámico según texto
            let padding = 40;
            let bubbleWidth = mensaje.width + padding;
            let bubbleHeight = mensaje.height + padding;

            // 🫧 Fondo burbuja adaptable
            let bubble = this.add.rectangle(
                0,
                0,
                bubbleWidth,
                bubbleHeight,
                0xffffff
            ).setStrokeStyle(4, 0xff4d6d);

            bubbleContainer.add([bubble, mensaje]);

            //  Animación  hacia arriba
            this.tweens.add({
                targets: bubbleContainer,
                y: bubbleContainer.y - 40,
                duration: 1000,
                ease: 'Power1'
            });

           

        });
    }
}
function perder() {

    // Evitar que se ejecute varias veces
    if (this.gameOver) return;

    this.gameOver = true;

    // Detener movimiento
    //this.allisson.setVelocity(0, 0);
    this.physics.pause();
    // Poner rojo
    this.allisson.setTint(0xff0000);

    // Desactivar controles
    this.allisson.body.enable = false;

    // Reiniciar después de 2 segundos
    this.time.delayedCall(1000, () => {
        this.scene.restart();
        score = 0;
    });
}
