const scams = [
  {
    title: 'Phishing', icon: 'mail', tone: 'blue', summary: 'Mensagens que tentam induzir você a entregar dados.',
    how: 'Uma mensagem imita um serviço conhecido e leva a uma página falsa ou a um anexo suspeito.',
    signs: 'Remetente inesperado, endereço diferente do oficial e ameaça de bloqueio imediato.',
    example: 'Um e-mail informa que a conta será suspensa e aponta para um botão de atualização de cadastro.',
    prevent: 'Abra o serviço pelo seu aplicativo ou endereço conhecido e confira se existe mesmo uma pendência.',
    react: 'Denuncie a mensagem. Se informou sua senha, troque-a em um aparelho confiável e revise os acessos.'
  },
  {
    title: 'Golpe do falso Pix', icon: 'wallet', tone: 'teal', summary: 'Pagamentos simulados ou pedidos de Pix enganosos.',
    how: 'Um comprovante adulterado simula uma transferência ou um pedido de pagamento direciona o dinheiro para outra pessoa.',
    signs: 'Pix ausente no extrato, nome do recebedor diferente ou insistência para liberar uma compra imediatamente.',
    example: 'Um comprador apresenta uma imagem de comprovante e tenta levar o produto antes de o pagamento aparecer no extrato.',
    prevent: 'Confirme o recebimento no próprio aplicativo do banco e revise nome e valor antes de pagar.',
    react: 'Se transferiu dinheiro por fraude, conteste pelo app ou procure o banco imediatamente e pergunte sobre o MED.'
  },
  {
    title: 'Golpes pelo WhatsApp', icon: 'chat', tone: 'teal', summary: 'Alguém finge ser uma pessoa conhecida ou um atendente.',
    how: 'Um perfil desconhecido usa nome ou foto familiar para pedir dinheiro ou informações.',
    signs: 'Número novo, história urgente, pedido de segredo ou dificuldade para confirmar a identidade por ligação.',
    example: 'Uma conta com a foto de um familiar afirma que trocou de número e precisa de ajuda com um pagamento.',
    prevent: 'Ligue para o contato que já estava salvo. Trate pedidos de códigos e transferências com cuidado.',
    react: 'Guarde a conversa, denuncie o perfil pelo aplicativo e avise a pessoa que teve a identidade usada.'
  },
  {
    title: 'Falsa central bancária', icon: 'phone', tone: 'coral', summary: 'Um suposto atendente pede senha, acesso ou transferência.',
    how: 'O contato tenta parecer um alerta de segurança e induz a vítima a tomar uma ação arriscada.',
    signs: 'Pedido de senha, código, transferência para conta de terceiros ou instalação de aplicativo durante a ligação.',
    example: 'Um suposto atendente afirma que detectou fraude e pede que a pessoa movimente o dinheiro durante a conversa.',
    prevent: 'Encerre a ligação. Entre no app oficial ou use o telefone do cartão para verificar o alerta.',
    react: 'Avise o banco imediatamente, relate o que foi compartilhado e solicite o bloqueio ou a contestação cabível.'
  },
  {
    title: 'Sites e lojas virtuais falsas', icon: 'store', tone: 'blue', summary: 'Páginas que parecem lojas, mas desviam pagamentos ou dados.',
    how: 'Uma página imita uma marca ou cria uma loja fictícia para receber pagamentos sem entregar a compra.',
    signs: 'Endereço diferente do oficial, preço muito abaixo do mercado ou ausência de informações verificáveis sobre o vendedor.',
    example: 'Uma suposta loja de eletrônicos anuncia um preço muito baixo e aceita somente Pix para uma pessoa desconhecida.',
    prevent: 'Busque a loja por conta própria, confira o endereço e a reputação em fontes independentes e revise o beneficiário.',
    react: 'Guarde a oferta e o recibo. Procure o banco ou emissor do cartão para avaliar a contestação.'
  },
  {
    title: 'Falsas vagas de emprego', icon: 'briefcase', tone: 'coral', summary: 'Promessas de contratação usadas para cobrar taxas ou obter dados.',
    how: 'Uma oferta pede pagamento antecipado ou documentos antes de um processo de seleção verificável.',
    signs: 'Contratação imediata, remuneração fora do comum e cobrança para reservar a vaga ou comprar material.',
    example: 'Uma pessoa afirma que a vaga já está garantida e cobra uma taxa por um curso de admissão.',
    prevent: 'Confirme a vaga no canal de carreiras da empresa e verifique quem está conduzindo a seleção.',
    react: 'Interrompa o contato, guarde as provas e avise a empresa citada. Se houve pagamento, fale com o banco.'
  },
  {
    title: 'Clonagem e invasão de contas', icon: 'lock', tone: 'blue', summary: 'Acesso indevido a uma conta ou uso de um perfil que imita o seu.',
    how: 'A pessoa pode perder a conta após revelar um código ou reutilizar uma senha exposta. Também há perfis falsos que usam foto e nome alheios.',
    signs: 'Aviso de login desconhecido, mudança de senha inesperada ou amigos recebendo pedidos em seu nome.',
    example: 'Seus contatos recebem pedidos de dinheiro de um perfil que usa seu nome e sua foto.',
    prevent: 'Use senhas exclusivas, ative a verificação em duas etapas e revise os aparelhos conectados.',
    react: 'Recupere a conta pelo suporte oficial, encerre sessões desconhecidas e avise seus contatos por outro canal.'
  },
  {
    title: 'Falsas ofertas e promoções', icon: 'tag', tone: 'teal', summary: 'Prêmios e descontos exagerados para apressar sua decisão.',
    how: 'Uma promoção falsa induz a pessoa a pagar uma taxa, compartilhar dados ou abrir um endereço suspeito.',
    signs: 'Desconto incompatível com o mercado, limite de tempo muito curto ou cobrança para retirar um prêmio.',
    example: 'Um anúncio oferece um prêmio de um sorteio em que você nunca se inscreveu e pede o pagamento do frete.',
    prevent: 'Consulte a promoção no site oficial, leia as condições e compare o preço em fontes independentes.',
    react: 'Denuncie o anúncio. Se pagou ou forneceu dados bancários, procure seu banco.'
  },
  {
    title: 'Boletos falsos', icon: 'file', tone: 'blue', summary: 'Cobranças alteradas que enviam o dinheiro à pessoa errada.',
    how: 'O boleto parece corresponder a uma conta real, mas os dados de pagamento encaminham o valor a outro beneficiário.',
    signs: 'Nome do recebedor divergente, envio inesperado ou aviso de mudança de boleto sem confirmação.',
    example: 'Uma cobrança recebida por mensagem imita uma mensalidade, mas o app mostra outro beneficiário.',
    prevent: 'Gere o boleto pela área oficial do fornecedor e confirme beneficiário, vencimento e valor no app do banco.',
    react: 'Guarde o boleto e comprovante. Procure o banco e o emissor pelos canais oficiais.'
  },
  {
    title: 'Engenharia social', icon: 'users', tone: 'coral', summary: 'Pressão ou manipulação para obter informações ou dinheiro.',
    how: 'Alguém explora urgência, medo ou confiança para convencer você a fazer algo que normalmente verificaria.',
    signs: 'Pressão para decidir, pedido de sigilo ou exigência de dados que o atendimento não precisa.',
    example: 'Uma pessoa se apresenta como suporte técnico e pede acesso ao aparelho para corrigir um problema inesperado.',
    prevent: 'Faça uma pausa e confirme o pedido por outro canal antes de agir. Mantenha códigos e senhas em sigilo.',
    react: 'Interrompa o contato, preserve provas e revise contas e sessões usando um aparelho confiável.'
  }
];

const quizQuestions = [
  {
    text: 'Um e-mail ameaça bloquear sua conta e pede que você abra um link. Qual é o primeiro passo?',
    choices: ['Abrir o link para conferir o aviso.', 'Consultar a conta no app ou site oficial.', 'Encaminhar a mensagem a outras pessoas.', 'Responder ao remetente com seus dados.'],
    answer: 1, explanation: 'Abra o serviço por conta própria. A ameaça de bloqueio e a pressão para clicar são sinais comuns de phishing.', topic: 'golpes'
  },
  {
    text: 'Qual hábito ajuda a proteger suas contas mesmo quando um serviço sofre um vazamento?',
    choices: ['Repetir uma senha forte em todas as contas.', 'Acrescentar o nome do serviço à mesma senha.', 'Usar a data de nascimento com um símbolo.', 'Usar uma senha longa e diferente em cada serviço.'],
    answer: 3, explanation: 'Senhas únicas ajudam a evitar que o vazamento de uma conta afete as demais. Um gerenciador pode guardar essas senhas.', topic: 'prevencao'
  },
  {
    text: 'Para que serve a verificação em duas etapas?',
    choices: ['Pedir uma segunda confirmação para entrar na conta.', 'Permitir que várias pessoas usem a mesma conta.', 'Fazer backup das conversas do celular.', 'Compartilhar a senha de forma mais rápida.'],
    answer: 0, explanation: 'Uma segunda confirmação, como um código de aplicativo ou uma chave de segurança, dificulta o acesso só com a senha.', topic: 'prevencao'
  },
  {
    text: 'Um número novo no WhatsApp usa a foto de um familiar e pede um Pix urgente. O que fazer?',
    choices: ['Confiar na foto do perfil.', 'Fazer um Pix de valor menor para testar.', 'Ligar para o número do familiar que você já tinha salvo.', 'Pedir ajuda ao próprio perfil que enviou a mensagem.'],
    answer: 2, explanation: 'O nome e a foto podem ser copiados. Ligue para o número que você já conhece antes de transferir.', topic: 'simulacoes'
  },
  {
    text: 'Você vendeu um produto e recebeu uma foto do comprovante Pix. Como confirmar o pagamento?',
    choices: ['Confirmar se o dinheiro entrou no extrato do próprio banco.', 'Aceitar a foto se ela tiver o logotipo do banco.', 'Pedir que o comprador mande a mesma imagem por e-mail.', 'Confiar no horário que aparece no comprovante.'],
    answer: 0, explanation: 'Imagens podem ser adulteradas e agendamentos ainda podem ser cancelados. Confira se o pagamento foi concluído no seu extrato.', topic: 'golpes'
  },
  {
    text: 'Uma loja pouco conhecida oferece um celular por um preço muito abaixo do mercado. O que conferir?',
    choices: ['Somente se a página tem fotos bonitas.', 'O endereço do site, a reputação da loja e quem recebe o pagamento.', 'Apenas se aparece um cadeado no navegador.', 'A quantidade de pessoas que curtiram o anúncio.'],
    answer: 1, explanation: 'Uma página falsa também pode ter cadeado e avaliações inventadas. Verifique a origem e compare informações em fontes independentes.', topic: 'golpes'
  },
  {
    text: 'Uma pessoa pede seu código de verificação para liberar um atendimento. Qual é a resposta segura?',
    choices: ['Enviar apenas se a pessoa souber seu nome.', 'Enviar o código por áudio.', 'Dividir os números em duas mensagens.', 'Guardar o código para você e consultar o canal oficial.'],
    answer: 3, explanation: 'O código pode autorizar um acesso ou uma operação em seu nome. Use-o apenas no serviço oficial que você abriu para realizar a ação.', topic: 'prevencao'
  },
  {
    text: 'Uma ligação supostamente do banco pede uma transferência para uma “conta segura”. O que fazer?',
    choices: ['Seguir as instruções para proteger o dinheiro.', 'Pedir o telefone do atendente e ligar de volta.', 'Desligar e confirmar a situação pelo app ou telefone oficial.', 'Fazer a transferência e questionar depois.'],
    answer: 2, explanation: 'Encerre o contato e fale com o banco pelo app ou número do cartão. Uma transferência solicitada por telefone é um sinal de alerta.', topic: 'simulacoes'
  },
  {
    text: 'Chega uma mensagem inesperada sobre uma encomenda, com pedido de pagamento. Como verificar?',
    choices: ['Consultar o rastreamento pelo app ou site que você já usa.', 'Tocar no endereço encurtado da mensagem.', 'Pagar imediatamente se a taxa parecer baixa.', 'Informar seus dados ao remetente para confirmar a entrega.'],
    answer: 0, explanation: 'Consulte o pedido em um canal que você abriu por conta própria. Uma taxa pequena e a urgência também podem fazer parte de um golpe.', topic: 'simulacoes'
  },
  {
    text: 'Você percebe que fez um Pix em um golpe. Qual atitude deve tomar logo?',
    choices: ['Esperar alguns dias antes de avisar o banco.', 'Contestar pelo app ou avisar o banco e perguntar sobre o MED.', 'Apagar a conversa para interromper o golpe.', 'Fazer outro Pix para tentar recuperar o primeiro.'],
    answer: 1, explanation: 'Comunique a fraude ao banco o quanto antes e preserve os comprovantes. Em casos elegíveis, o MED pode ser acionado. A recuperação de valores não é garantida.', topic: 'vitima'
  }
];

const simulations = [
  { channel: 'WhatsApp · número desconhecido', icon: 'chat', scene: 'Uma mensagem de um número novo usa a foto do seu irmão e diz que ele precisa de dinheiro ainda hoje.', suspicious: true, explanation: 'Número novo, pedido de dinheiro e urgência merecem atenção. Confirme ligando para o número que você já tinha salvo.' },
  { channel: 'Ligação · suposta central bancária', icon: 'phone', scene: 'Quem liga afirma que o banco detectou uma fraude e pede autorização para acessar a tela do seu celular.', suspicious: true, explanation: 'O pedido de acesso ao aparelho é um sinal de alerta. Encerre a ligação e consulte o app oficial do banco por conta própria.' },
  { channel: 'Loja · sua área de pedidos', icon: 'store', scene: 'Você abre o aplicativo da loja que já usa. Na área de pedidos aparece a nota fiscal da compra que fez ontem, sem pedido de pagamento adicional.', suspicious: false, explanation: 'Você abriu o aplicativo oficial por conta própria e a informação corresponde a uma compra conhecida. Se o pedido mudar ou surgir uma cobrança, confirme pelo canal oficial.' },
  { channel: 'Rede social · anúncio', icon: 'tag', scene: 'Um anúncio oferece um produto por uma pequena fração do preço comum e diz que só aceita pagamento por Pix.', suspicious: true, explanation: 'Preço muito abaixo do mercado e restrição de pagamento pedem verificação. Pesquise a loja e o valor antes de comprar.' },
  { channel: 'Mensagem · verificação de acesso', icon: 'lock', scene: 'Você recebe um código de acesso sem ter tentado entrar. Logo depois, alguém pede que você repasse o código.', suspicious: true, explanation: 'O código pode permitir o acesso à sua conta. Mantenha-o em sigilo e confira os dispositivos conectados pelo aplicativo oficial.' },
  { channel: 'Aplicativo de mensagens · pedido urgente', icon: 'wallet', scene: 'Um perfil que diz ser de alguém do seu trabalho pede transferência imediata e solicita segredo sobre o pagamento.', suspicious: true, explanation: 'Pressão e sigilo dificultam a verificação. Confirme o pedido com a pessoa por outro canal antes de movimentar dinheiro.' },
  { channel: 'E-mail · aviso de entrega', icon: 'mail', scene: 'Um aviso de encomenda pede que você abra um botão para pagar uma taxa. Você não reconhece o endereço de quem enviou.', suspicious: true, explanation: 'O remetente inesperado e o pedido de pagamento são sinais de alerta. Confira a entrega pelo canal que você já usa.' }
];
