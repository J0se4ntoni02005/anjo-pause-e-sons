function Colisor() {
    this.sprites = [];
}
Colisor.prototype = {
    novoSprite : function(sprite){
        this.sprites.push(sprite);
    },
    processar : function(){
        for(var i in this.sprites){
            for(var j in this.sprites){
                //Não colidir um sprite com ele mesmo
                if (i == j) continue;

                //abstrair a colisão
                this.testarColisao(this.sprites[i],this.sprites[j]);
            }
        }
    },
    testarColisao : function(sprite1, sprite2){
        //Obter os retangulos de colisao de cada sprite
        var rets1 = sprite1.retangulosColisao();
        var rets2 = sprite2.retangulosColisao();

        colisoes: 
        for (var i in rets1){
            for (var j in rets2){
                //Ainda abstraindo a formula
                if (this.retangulosColidem(rets1[i], rets2[j])){
                    //avisa que colidui 
                    sprite1.colidiuCom(sprite2);
                    sprite2.colidiuCom(sprite1);

                    break colisoes;
                } 
            }
        }
    },
    retangulosColidem: function(rets1,rets2){
        return (rets1.x + rets1.largura) > rets2.x &&
                rets1.x < (rets2.x + rets2.largura) &&
                (rets1.x + rets1.altura) > rets2.x &&
                rets1.x < (rets2.x + rets2.altura); 
    }
}