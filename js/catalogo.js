/* =========================================================
   Dados do site: WhatsApp e catálogos.
   Para trocar um produto, edite só este arquivo.

   ATENÇÃO: as fotos de óculos vêm do Instagram da loja e as de
   joias são do fornecedor (pedido GD Joias), como marcadores.
   Os PREÇOS são de exemplo: confirmar com a loja antes de publicar.
   ========================================================= */
window.SIQUEIRA = {
  // Número com DDI + DDD, só dígitos
  whatsapp: "5567992594413",

  catalogos: {
    /* ---------- ÓCULOS ----------
       tipo: grau | solar | clipon | infantil
       formato: redondo | quadrado | gatinho | geometrico */
    oculos: {
      pasta: "img/oculos/",
      categoria: "óculos",
      itens: [
        { nome: "Gatinho Cristal", marca: "Collins", selo: "Feminino", preco: "189,90",
          tipo: ["grau"], formato: ["gatinho"], fotos: ["gatinho-cristal"],
          alt: "Armação gatinho transparente na mão de uma cliente" },
        { nome: "Quadrado Acetato Preto", marca: "Coleção Siqueira", selo: "Unissex", preco: "169,90",
          tipo: ["grau"], formato: ["quadrado"], fotos: ["quadrado-preto"],
          alt: "Armação quadrada de acetato preto" },
        { nome: "Ray-Ban Redondo", marca: "Ray-Ban", selo: "Unissex", preco: "899,90",
          tipo: ["grau"], formato: ["redondo"], fotos: ["rayban-redondo"],
          alt: "Armações redondas Ray-Ban em preto e dourado" },
        { nome: "Clip-on Polarizado", marca: "Coleção Siqueira", selo: "Unissex", preco: "289,90",
          tipo: ["clipon", "grau", "solar"], formato: ["quadrado", "gatinho"], fotos: ["clipon-1", "clipon-2"],
          alt: "Armação marrom com lente solar magnética de encaixar" },
        { nome: "Infantil Flexível", marca: "Miraflex", selo: "Infantil", preco: "249,90",
          tipo: ["infantil", "grau"], formato: ["quadrado", "redondo"], fotos: ["infantil-miraflex"],
          alt: "Armações infantis coloridas em expositor de acrílico" },
        { nome: "Gatinho Nude Tartaruga", marca: "Coleção Siqueira", selo: "Feminino", preco: "219,90",
          tipo: ["grau"], formato: ["gatinho"], fotos: ["gatinho-nude"],
          alt: "Armação gatinho nude com detalhe tartaruga" },
        { nome: "Geométrico Metal", marca: "Coleção Siqueira", selo: "Feminino", preco: "199,90",
          tipo: ["grau"], formato: ["geometrico"], fotos: ["geometrico-metal"],
          alt: "Armação geométrica de metal prateado" },
        { nome: "Óculos de Sol", marca: "Coleção Siqueira", selo: "Solar", preco: "149,90",
          tipo: ["solar"], formato: ["redondo", "quadrado"], fotos: ["solares-vitrine"],
          alt: "Óculos de sol expostos na vitrine da loja" }
      ]
    },

    /* ---------- ALIANÇAS (preço do par) ----------
       material: ouro | prata
       estilo: chanfrada | reta | abaulada | concava | fosca | pedras */
    aliancas: {
      pasta: "img/aliancas/",
      categoria: "aliança",
      prefixo: "o par em",
      itens: [
        { nome: "Aliança BS 22", marca: "Ouro 18k", selo: "Chanfrada", preco: "10x de R$ 415,80",
          material: ["ouro"], estilo: ["chanfrada"], fotos: ["bs22"],
          alt: "Par de alianças chanfradas em ouro 18k" },
        { nome: "Prata com Zircônias", marca: "Prata", selo: "Com pedras", preco: "10x de R$ 39,90",
          material: ["prata"], estilo: ["pedras", "reta"], fotos: ["prata-zirconia"],
          alt: "Par de alianças de prata, a feminina com fileira de zircônias" },
        { nome: "Aliança BS 19", marca: "Ouro 18k", selo: "Reta", preco: "10x de R$ 389,90",
          material: ["ouro"], estilo: ["reta"], fotos: ["bs19"],
          alt: "Par de alianças retas em ouro 18k" },
        { nome: "Fosca com Friso", marca: "Ouro 18k", selo: "Fosca", preco: "10x de R$ 479,90",
          material: ["ouro"], estilo: ["fosca", "reta"], fotos: ["fosca-6mm"],
          alt: "Par de alianças largas em ouro 18k com centro fosco e bordas polidas" },
        { nome: "Aliança BS 16", marca: "Ouro 18k", selo: "Chanfrada", preco: "10x de R$ 329,90",
          material: ["ouro"], estilo: ["chanfrada"], fotos: ["bs16"],
          alt: "Par de alianças finas chanfradas em ouro 18k" },
        { nome: "Tradicional Abaulada", marca: "Ouro 18k", selo: "Abaulada", preco: "10x de R$ 299,90",
          material: ["ouro"], estilo: ["abaulada"], fotos: ["abaulada-3mm"],
          alt: "Par de alianças tradicionais abauladas em ouro 18k" },
        { nome: "Aliança BS 25", marca: "Ouro 18k", selo: "Chanfrada", preco: "10x de R$ 459,90",
          material: ["ouro"], estilo: ["chanfrada"], fotos: ["bs25"],
          alt: "Par de alianças largas chanfradas em ouro 18k" },
        { nome: "Aliança BS 28", marca: "Ouro 18k", selo: "Côncava", preco: "10x de R$ 499,90",
          material: ["ouro"], estilo: ["concava"], fotos: ["bs28"],
          alt: "Par de alianças côncavas em ouro 18k" }
      ]
    },

    /* ---------- JOIAS ----------
       tipo: anel | brinco | pulseira | kit
       pedra: branca | colorida | lisa */
    joias: {
      pasta: "img/joias/",
      categoria: "joia",
      itens: [
        { nome: "Anel Solitário", marca: "Prata", selo: "Anel", preco: "89,90",
          tipo: ["anel"], pedra: ["branca"], fotos: ["solitario-1", "solitario-2"],
          alt: "Anel solitário de prata com zircônia" },
        { nome: "Brinco Ponto de Luz", marca: "Prata", selo: "Brinco", preco: "49,90",
          tipo: ["brinco"], pedra: ["branca"], fotos: ["ponto-de-luz-1", "ponto-de-luz-2"],
          alt: "Brincos ponto de luz com zircônia branca" },
        { nome: "Pulseira Riviera", marca: "Prata", selo: "Pulseira", preco: "129,90",
          tipo: ["pulseira"], pedra: ["branca", "colorida"], fotos: ["pulseira-riviera-1", "pulseira-riviera-2"],
          alt: "Pulseira riviera de prata com zircônias" },
        { nome: "Brinco Borboleta", marca: "Prata", selo: "Brinco", preco: "69,90",
          tipo: ["brinco"], pedra: ["colorida"], fotos: ["borboleta-1", "borboleta-2", "borboleta-3", "borboleta-4"],
          alt: "Brincos de borboleta cravejados" },
        { nome: "Anel Trançado Cravejado", marca: "Prata", selo: "Anel", preco: "99,90",
          tipo: ["anel"], pedra: ["branca"], fotos: ["trancado-cravejado"],
          alt: "Anel trançado de prata cravejado" },
        { nome: "Kit Ponto de Luz", marca: "Prata", selo: "Kit", preco: "119,90",
          tipo: ["kit", "brinco"], pedra: ["branca", "colorida"], fotos: ["kit-1", "kit-2", "kit-3", "kit-4"],
          alt: "Cartela com três pares de brincos ponto de luz" },
        { nome: "Argola Lisa", marca: "Prata", selo: "Brinco", preco: "59,90",
          tipo: ["brinco"], pedra: ["lisa"], fotos: ["argola-1", "argola-2"],
          alt: "Brincos de argola lisa em prata" },
        { nome: "Pulseira Coração", marca: "Prata", selo: "Pulseira", preco: "89,90",
          tipo: ["pulseira"], pedra: ["lisa"], fotos: ["pulseira-coracao"],
          alt: "Pulseira de prata com pingente de coração" },
        { nome: "Solitário Cravejado", marca: "Prata", selo: "Anel", preco: "109,90",
          tipo: ["anel"], pedra: ["branca"], fotos: ["solitario-cravejado-1", "solitario-cravejado-2"],
          alt: "Anel solitário com aro cravejado" },
        { nome: "Meia Aliança Cravejada", marca: "Prata", selo: "Anel", preco: "79,90",
          tipo: ["anel"], pedra: ["branca"], fotos: ["meia-alianca-1", "meia-alianca-2", "meia-alianca-3"],
          alt: "Anel meia aliança cravejado de zircônias" },
        { nome: "Anel Coroa", marca: "Prata", selo: "Anel", preco: "84,90",
          tipo: ["anel"], pedra: ["branca"], fotos: ["anel-coroa"],
          alt: "Anel de prata em formato de coroa cravejada" },
        { nome: "Anel Colorido", marca: "Prata", selo: "Anel", preco: "79,90",
          tipo: ["anel"], pedra: ["colorida"], fotos: ["anel-colorido"],
          alt: "Anel de prata com zircônias coloridas" },
        { nome: "Brinco Coração Colorido", marca: "Prata", selo: "Brinco", preco: "54,90",
          tipo: ["brinco"], pedra: ["colorida"], fotos: ["coracao-colorido"],
          alt: "Brincos de coração com zircônias coloridas" },
        { nome: "Brinco Redondo Colorido", marca: "Prata", selo: "Brinco", preco: "54,90",
          tipo: ["brinco"], pedra: ["colorida"], fotos: ["redondo-colorido-1", "redondo-colorido-2"],
          alt: "Brincos redondos com zircônias coloridas" },
        { nome: "Brinco Bolinha", marca: "Prata", selo: "Brinco", preco: "39,90",
          tipo: ["brinco"], pedra: ["lisa"], fotos: ["bolinha-1", "bolinha-2"],
          alt: "Brincos de bolinha em prata em vários tamanhos" },
        { nome: "Brinco Carré", marca: "Prata", selo: "Brinco", preco: "54,90",
          tipo: ["brinco"], pedra: ["branca"], fotos: ["carre-1", "carre-2"],
          alt: "Brincos carré com zircônia branca" },
        { nome: "Brinco Infinito", marca: "Prata", selo: "Brinco", preco: "49,90",
          tipo: ["brinco"], pedra: ["lisa"], fotos: ["infinito"],
          alt: "Brincos em formato de infinito" }
      ]
    }
  }
};
