# PGM Suporte — mapa mental operacional

Protótipo estático de referência técnica para as equipes de suporte de TI da PGM-SP. Não é um canal oficial de atendimento.

## Navegação

O atlas estelar principal tem cinco constelações: Sistemas, Procedimentos, Contatos, Ferramentas e Comunicados. Ao selecionar uma categoria, os subtemas aparecem como estrelas interativas na órbita externa. Na visão geral e nas categorias o mapa ocupa o centro, sem listas de cards duplicadas. O painel de leitura aparece ao selecionar uma estrela ou pesquisar (abaixo do mapa no celular). As linhas representam relações de navegação, não topologia de rede ou dependências técnicas. O núcleo retorna ao início. A busca global pesquisa os 28 registros iniciais e ignora acentuação.

## Arquivos

- `index.html`: estrutura, atlas e conteúdo de referência.
- `style.css`: identidade visual, desenho circular, responsividade e contraste.
- `script.js`: navegação orbital, busca local, painel de leitura e cópia de comandos.
- `README.md`: documentação.

Abra `index.html` em um navegador. Não há dependências externas, frameworks, banco de dados, backend, autenticação ou APIs. Com JavaScript desativado, o conteúdo permanece acessível como página convencional; os comandos podem ser selecionados manualmente.

## Manutenção

Edite os artigos da seção `reference` no HTML. A classe `entry` identifica cada registro e o atributo `data-keywords` permite adicionar termos de pesquisa. O mapa deriva suas categorias e registros desse conteúdo; ao alterar a ordem dos registros, revise os rótulos curtos em `script.js`. Valide os procedimentos e as atribuições com a CIT antes da publicação institucional.

## Segurança e publicação

Não inclua dados pessoais, credenciais, inventário, registros de chamados, endereços restritos ou informações internas. Repositório privado não torna automaticamente o site privado. Não configure domínio municipal sem autorização institucional.

Para demonstração estática, se o plano e a visibilidade permitirem: Settings → Pages → Deploy from a branch → main → / (root).

A identidade visual é inspirada na referência do portal público da PGM; cores e eventual uso de logotipos oficiais ainda requerem validação institucional.

## Validação

Antes da homologação, testar navegação radial, busca, cópia de comandos, teclado, alto contraste, aumento de fonte e telas de diferentes tamanhos. Não há suíte de testes automatizados.
