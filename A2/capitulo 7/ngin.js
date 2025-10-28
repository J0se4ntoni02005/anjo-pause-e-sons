function Ngin(context, imagem){
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.velocidadeY = 0;
    this.velocidadeA = 0;
    this.velocidadeB = 0;
    this.velocidadeC = 0;
    this.velocidadeD = 0;
    this.vida = 0
}

Ngin.prototype = {
    atualizar: function(){
        var ctx = this.context;

        if(this.x < 0 || this.x > ctx.canvas.width - this.imagem.width) {
            this.velocidade *= -1; 
            this.velocidadeA *= -1;  
            this.velocidadeB *= -1;
            this.velocidadeC *= -1; 
            this.velocidadeD *= -1;
        };

        if(this.y < 0 || this.y > ctx.canvas.height - this.imagem.height){
            this.velocidadeY *= -1;
        }
        
        if((this.vida <= 100) && (this.vida >= 81)){
            this.velocidade = this.velocidade;
        }else if((this.vida <= 80) && (this.vida >= 61)){
            this.velocidade = this.velocidadeA;
        }else if((this.vida <= 60) && (this.vida >= 41)){
            this.velocidade = this.velocidadeB;
        } else if((this.vida <= 40) && (this.vida >= 21)){
            this.velocidade = this.velocidadeC;
        } else{
            this.velocidade = this.velocidadeD;
        }
        
        this.x += this.velocidade;
        this.y += this.velocidadeY;
        
    },
    desenhar: function(){
        this.context.drawImage(this.imagem, this.x, this.y,
        this.imagem.width, this.imagem.height);
    
        var ctx = this.context;
        ctx.save();
        ctx.strokeStyle = 'yellow'; 
        var rets = this.retangulosColisao();
        for (var i in rets) {
        var r = rets[i];
        //ctx.strokeRect(r.x, r.y, r.largura, r.altura);
    }
        ctx.restore();
    },

    retangulosColisao: function() {
    var rets = [];

    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width,
        altura: this.imagem.height
    });

    return rets;
    },
    colidiuCom: function(outro) {
        if (outro instanceof Tiro) {
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            if (this.vida <= 0) {
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                alert('SEXTOU');
                
            }
        }
    }
}
