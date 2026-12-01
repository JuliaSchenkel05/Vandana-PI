# HTML

### PONTOS POSITIVOS

- Uso links para telefone e emails, ótimo.
- Legal te usado o textarea no caso adequado.
- Estrutura da página está boa.
- Navegação dos menus já definida, ótimo.

### SUGESTÕES DE MELHORIAS

- Cuidado com arquivos duplicados.

- Pode melhorar as meta tags e incluir outras tags importantes ali.

- Pode melhorar o menu de navegação utilizando listas não ordenadas.

- Poderia melhorar o horário de atendimento e endereço utilizando algumas tags relacionadas, como a tag address e br para incluir endereço completo em texto também.

- Uma sugestão de identação: quando houver uma tag muito curta vale deixar tudo na mesma linha, isso reduz consideravelmente o número de linhas do arquivo e facilita a leitura. Por exemplo <a href="#">Instagram</a> ou <p>Erechim - RS</p>

- Cuidado com a hierarquia de títulos, alguns títulos aninhados usam o mesmo nome de tag.

- Alt das imagens pode ser melhorado quando não descreve o que se vê na imagem.

- Uma sugestão legal é incluir alguns atributos a mais no formulário, como por exemplo pattern para campos que requerem um tipo de valor específico e não texto livre, required, placeholder, etc.

- Adicionar as imagens no projeto, elas estão referenciadas mas ainda não existem.

- Não colocaria o mapa (iframe) dentro de uma tag <a>, pois o mapa ja seria um conteúdo interativo.

- Sugestão de colocar os dados de contato e redes sociais no rodapé, e a parte se orçamento dividir em duas seções (uma para o cliente primeiro conhecer como funciona, e uma segunda seção para então ele solicitar o orçamento).

- Para links externos, como redes sociais por exemplo, pode melhorar e usar atributos para abrir esses links em nova aba.

- Ajustar a coerência entre como funciona o orçamento e o formulário de solicitação, o formulário não segue a descrição de como funciona.

- Pode enriquecer um pouco os detalhes na página, incluir ícones nas opções de contato, incluir imagens de fundo para alguma seção, transformar algumas seções com muito texto/descrição em cards com imagem, etc. Você pode procurar alguns exemplos em sites na internet pra ter algumas ideias.

- Bora completar essa páginas. 



# CSS

### PONTOS POSITIVOS

- Parabéns pelo uso de CSS nesting, foi o único projeto que incluiu isso.
- Boa definição de variáveis gerais.
- Utilizou fonte externa.
- Utilizou funcionalidades de grid e flexbox.
- Incluiu estilos para evitar deformação das imagens.
- Utilizou animações
- Usou pseudo elementos
- Usou responsividade

### SUGESTÕES DE MELHORIAS

- A animação das marcas opde ser refinada, poderia ajustar o CSS para evitar o espaço em branco que fica na direita em telas grandes. Ou pode virar um carrossel usando uma biblioteca, e usar animação em outra coisa. 

- Pode melhorar a responsividade, por exemplo na seção `Sobre nós` onde as imagens poderiam ficar abaixo do texto no mobile. A imagem principal no início também talvez sesteja ocupando muito espaço verticalmente ao abrir em uma tela de celular.

- Em alguns locais você poderia aproveitar as variáveis ao invés de colocar valores fixos, por exemplo alguns lugares que tem cores fixas ao invés das variáveis. É bom seguir um padrão sempre.

- Header deveria ser absolute ou sticky?

- Nas media query você usou alguns breakpoints bem parecidos (600px e 768px), tenta definir um único breakpoint ou se quiser múltiplos coloca um padrão (por exemplo mobile, tablet e desktop).



# JAVASCRIPT

### PONTOS POSITIVOS

- Uso de template literals
- Uso de libs
- Uso de storage
- Bom uso de eventos de listeners

### SUGESTÕES DE MELHORIAS

- Não usou operador ternário, nullish coalescing nem optional chaining

- Não usou arrays nem valores de .map, filter e similares

- Procura tentar exibir algo com valores ou datas para formatação.

- Poderia usar mais validação de formulário ao alterar valor nos campos por exemplo.

- Revisar pattern usados, alguns permitem valores inconsistentes (telefone por exemplo).

- O rascunho do formulário poderia ser salvo a cada campo alterado por exemplo, ao invés de a cada tecla digitada. Isso ainda funcionaria bem na experiência do usuário e não executaria demais sem necessidade.

- O formulário ainda não envia a solicitação a lugar nenhum, poderia enviar a uma API de testes ou similar.

- Vale incrementar o projeto para ter mais conteúdo e códigos. Poderia incluir mais uma página ou mais dados para o projeto, pois está bem pequeno e simples ainda.
