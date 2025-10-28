function Anjo(context, imagem, nave){
    this.context = context;
    this.imagem = imagem;
    this.x = nave.x;
    this.y = nave.y;
    this.velocidade = 100;

    this.spritesheet = new Spritesheet(context, imagem, 1, 4);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 100;

    SOM_ANJO.currentTime = 0.0;
    SOM_ANJO.play();
}

Anjo.prototype = {
    atualizar: function(){
        var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
        
            this.y -= incremento;
       
            //Excluir o anjo quando sumir da tela
         if (this.y < -this.imagem.height){
            this.animacao.excluirSprite(this);
            alert('GAME OVER!');
            animacao.desligar();
        }
    },
    desenhar: function(){
            this.spritesheet.desenhar(this.x, this.y);
            this.spritesheet.proximoQuadro();
    }
}