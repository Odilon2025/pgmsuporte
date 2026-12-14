# PGM Suporte

Protótipo de portal de serviços de tecnologia para a Procuradoria Geral do Município de São Paulo (PGM-SP), com proposta de gestão pela Coordenadoria de Inovação Tecnológica (CIT).

**Status:** desenvolvimento, não homologado. Não é um canal oficial de atendimento.

## Executar

Abra `index.html` em um navegador. Não há dependências, backend, formulários de coleta de dados ou chaves de API.

## Escopo inicial

- Catálogo de nove serviços, com pesquisa por palavras-chave.
- Orientações e perguntas frequentes.
- Links públicos para portais oficiais.
- Layout responsivo, navegação por teclado, ajuste de tamanho do texto e opção de alto contraste.
- Identidade visual inspirada no [portal público da PGM](https://prefeitura.sp.gov.br/web/procuradoria_geral/). As cores são propostas, não uma reprodução certificada do manual. A aplicação do brasão e logotipo oficiais requer validação conforme o [manual de identidade visual](https://prefeitura.sp.gov.br/web/comunicacao/w/manual_ident_visual/logo-secretarias).

## Publicação

Para uma demonstração estática: Settings → Pages → Deploy from a branch → main → / (root). Não configurar o domínio municipal antes da autorização e da validação do ambiente de hospedagem.

## Evolução para produção

1. Validar escopo, identidade visual, acessibilidade e governança institucional.
2. Migrar para repositório institucional privado e ambiente de homologação.
3. Configurar autenticação Entra ID de tenant único e autorização no servidor.
4. Integrar GLPI por backend institucional (sem credenciais no navegador).
5. Integrar base de conhecimento, catálogo, sistemas e status dos serviços conforme permissões.
6. Validar segurança, logs, privacidade, gestão de segredos, continuidade e operação.
7. Solicitar DNS e HTTPS para `pgmsuporte.prefeitura.sp.gov.br` e validar incorporação no SharePoint, se aplicável.

Não publicar dados de inventário, usuários, chamados, endereços de serviços internos ou informações de processos neste repositório público.
