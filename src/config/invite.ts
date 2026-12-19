export interface InviteConfig {
  noivos: {
    noiva: string;
    noivaSobrenome: string;
    noivo: string;
    noivoSobrenome: string;
    monograma: string;
  };
  capa: {
    toqueParaAbrir: string;
    mostrarPassarinho: boolean;
  };
  versiculo: {
    texto: string;
    referencia: string;
  };
  pais: {
    titulo: string;
    noiva: string[];
    noivo: string[];
  };
  convite: {
    chamada: string;
    subtituloData: string;
  };
  data: {
    dia: string;
    mes: string;
    ano: string;
    diaSemana: string;
    horario: string;
    isoDateTime: string;
  };
  local: {
    nome: string;
    enderecoLinha1: string;
    enderecoLinha2: string;
    googleMapsUrl: string;
  };
  acoes: {
    titulo: string;
    whatsappNumero: string;
    whatsappMensagemPadrao: string;
    listaPresentesUrl: string;
    siteCasamentoUrl: string;
  };
  contagemRegressiva: {
    ativo: boolean;
    titulo: string;
  };
  musica: {
    arquivoUrl: string;
  };
  fotos: {
    hero: string;
    meio: string;
    final: string;
  };
  rodape: {
    despedida: string;
  };
}

export const CONFIG: InviteConfig = {
  noivos: {
    noiva: 'Fernanda',
    noivaSobrenome: 'Amaral',
    noivo: 'Gustavo',
    noivoSobrenome: 'do Carmo',
    monograma: 'F & G',
  },
  capa: {
    toqueParaAbrir: 'Toque para abrir',
    mostrarPassarinho: true,
  },
  versiculo: {
    texto: '“Portanto, o que Deus uniu, ninguém separe.”',
    referencia: 'Mateus 19:6',
  },
  pais: {
    titulo: 'COM A BÊNÇÃO DE DEUS E DE SEUS PAIS',
    noiva: [], // TODO: Adicionar nomes dos pais da noiva quando desejar
    noivo: [], // TODO: Adicionar nomes dos pais do noivo quando desejar
  },
  convite: {
    chamada: 'CONVIDAM PARA O SEU CASAMENTO',
    subtituloData: 'A REALIZAR-SE NO DIA',
  },
  data: {
    dia: '20',
    mes: '02',
    ano: '2027',
    diaSemana: 'Sábado',
    horario: 'às 17h00', // TODO: Confirmar horário da cerimônia
    isoDateTime: '2027-02-20T17:00:00',
  },
  local: {
    nome: 'Espaço Jardim das Oliveiras', // TODO: Substituir pelo nome do espaço
    enderecoLinha1: 'Av. das Palmeiras, 1250 — Jardim Botânico', // TODO: Substituir pelo endereço
    enderecoLinha2: 'São Paulo — SP', // TODO: Substituir pela cidade/UF
    googleMapsUrl: 'https://maps.google.com/?q=Jardim+Botanico+Sao+Paulo', // TODO: Colocar link exato do Google Maps
  },
  acoes: {
    titulo: 'CLIQUE NOS BOTÕES ABAIXO:',
    whatsappNumero: '5511999999999', // TODO: Colocar número real do WhatsApp com DDI e DDD
    whatsappMensagemPadrao:
      'Olá! Confirmo minha presença no casamento da Fernanda e do Gustavo.\nNome: \nNº de pessoas: ',
    listaPresentesUrl: '', // TODO: Adicionar link da lista de presentes depois
    siteCasamentoUrl: '', // TODO: Colocar link do site do casamento (ou deixar '' para ocultar)
  },
  contagemRegressiva: {
    ativo: true,
    titulo: 'E falta apenas…',
  },
  musica: {
    arquivoUrl: '', // TODO: Opcional — colocar caminho em /audio/musica.mp3 ou deixar '' para não exibir o botão
  },
  fotos: {
    hero: '/fotos/foto-1.jpg',
    meio: '/fotos/foto-2.jpg',
    final: '/fotos/foto-3.jpg',
  },
  rodape: {
    despedida: 'COM CARINHO,',
  },
};
