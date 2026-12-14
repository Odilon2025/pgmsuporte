# PGM Suporte — mapa mental operacional

Protótipo estático de referência técnica para as equipes de suporte de TI da PGM-SP. Não é um canal oficial de atendimento.

## Navegação

O atlas estelar principal tem oito constelações: Sistemas, Procedimentos, Contatos, Ferramentas, Comunicados, Governança de TIC, Documentos e Monitoramento e indicadores. Ao selecionar uma categoria, os subtemas aparecem como estrelas interativas na órbita externa. Na visão geral e nas categorias o mapa ocupa o centro, sem listas de cards duplicadas. O painel de leitura aparece ao selecionar uma estrela ou pesquisar (abaixo do mapa no celular). As linhas representam relações de navegação, não topologia de rede ou dependências técnicas. O núcleo retorna ao início. A busca global pesquisa os 76 registros iniciais e ignora acentuação.

## Arquivos

- `index.html`: estrutura, atlas e conteúdo de referência.
- `style.css`: identidade visual, desenho circular, responsividade e contraste.
- `script.js`: navegação orbital, busca local, painel de leitura e cópia de comandos.
- `README.md`: documentação.

Abra `index.html` em um navegador. Não há dependências externas, frameworks, banco de dados, backend, autenticação ou APIs. Com JavaScript desativado, o conteúdo permanece acessível como página convencional; os comandos podem ser selecionados manualmente.

## Manutenção

Edite os artigos da seção `reference` no HTML. A classe `entry` identifica cada registro e o atributo `data-keywords` permite adicionar termos de pesquisa. O mapa deriva os registros do HTML. Para novos registros, use `data-short` para o rótulo orbital. Categorias com mais de sete tópicos são divididas em órbitas navegáveis. Valide os procedimentos e as atribuições com a CIT antes da publicação institucional.

## Segurança e publicação

Não inclua dados pessoais, credenciais, inventário, registros de chamados, endereços restritos ou informações internas. Repositório privado não torna automaticamente o site privado. Não configure domínio municipal sem autorização institucional.

Para demonstração estática, se o plano e a visibilidade permitirem: Settings → Pages → Deploy from a branch → main → / (root).

A identidade visual é inspirada na referência do portal público da PGM; cores e eventual uso de logotipos oficiais ainda requerem validação institucional.

## Validação

Antes da homologação, testar navegação radial, busca, cópia de comandos, teclado, alto contraste, aumento de fonte e telas de diferentes tamanhos. Não há suíte de testes automatizados.

## Referências documentais (v0.8)

O catálogo de POPs, acessível por Procedimentos e Documentos, agrupa 13 códigos distintos em nove temas com referências e um tema (PGMChat) ainda sem título de POP identificado. Os títulos truncados na fonte são identificados como parciais. A repetição de POP042 foi consolidada. Não foram incorporados arquivos, links internos, contatos pessoais ou procedimentos não fornecidos. Validar a classificação da informação antes da divulgação externa.

## Catálogo de sistemas (v0.9)

A relação principal segue os 20 nomes do índice apresentado, na mesma ordem, distribuídos em três órbitas (7 + 7 + 6). Referências complementares anteriormente catalogadas estão em Ferramentas → Serviços e recursos auxiliares. Não foram presumidos links ou atribuições. Os POPs de CAC/PIDE não identificam a versão do PIDE; a aplicabilidade ao sistema antigo ou novo deve ser confirmada.
