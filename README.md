# PGM Suporte — Central de referência técnica

Protótipo estático de apoio ao trabalho das equipes de suporte de TI da Procuradoria Geral do Município de São Paulo. Não é portal de abertura de chamados nem canal oficial de atendimento.

## Arquivos

- `index.html`: conteúdo e cinco seções (Sistemas, Procedimentos, Contatos, Ferramentas e Comunicados).
- `style.css`: identidade visual proposta, layout responsivo e alto contraste.
- `script.js`: busca local sem acentos, cópia de comandos e ajuste de fonte.
- `README.md`: instruções de manutenção.

Abra `index.html` em um navegador. Não há dependências, frameworks, backend, banco de dados, login, APIs ou integrações. A pesquisa é feita sobre o próprio conteúdo da página. Os comandos não são executados pelo site.

## Manutenção

Edite os artigos ou procedimentos no HTML. Utilize a classe `entry` e, se necessário, o atributo `data-keywords` para facilitar a pesquisa. Valide o conteúdo com a CIT antes de tratá-lo como orientação institucional. Comunicados iniciais são lembretes demonstrativos, não avisos oficiais vigentes. A matriz de contatos é uma proposta por função, sem atribuições formalmente confirmadas.

## Segurança e publicação

O repositório está público na data desta atualização. Não inclua informações internas, dados pessoais, credenciais, endereços restritos, registros de chamados ou inventário. Um repositório privado não torna automaticamente o site privado. Não configure o domínio municipal antes de autorização institucional.

Para demonstração estática, se o plano e a visibilidade permitirem: Settings → Pages → Deploy from a branch → main → / (root).

A identidade visual é uma proposta inspirada no [portal público da PGM](https://prefeitura.sp.gov.br/web/procuradoria_geral/); cores e eventual aplicação do brasão/logotipo oficial devem ser validadas conforme o manual institucional.

## Validação

Antes da publicação institucional, testar navegação, pesquisa, cópia de comandos, teclado, alto contraste, tamanhos de tela e conteúdo dos procedimentos. Esta versão não possui testes automatizados.
