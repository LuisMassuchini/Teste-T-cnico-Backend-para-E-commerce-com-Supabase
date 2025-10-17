# Teste Técnico: Backend para E-commerce com Supabase

Este repositório contém a resolução do teste técnico para a vaga de Desenvolvedor Júnior/Estagiário, com foco na construção de um backend de e-commerce utilizando a plataforma Supabase.

## Critérios Avaliados e Soluções Implementadas

O projeto implementa todas as funcionalidades solicitadas:

- **1. Criação de Tabelas**: Modelagem de dados para `produtos`, `profiles` (clientes), `pedidos` e `pedido_items`.
- **2. Row-Level Security (RLS)**: Políticas de segurança foram implementadas para garantir que um usuário só possa acessar e gerenciar seus próprios pedidos e perfil.
- **3. Funções no Banco de Dados**: Um trigger e uma função PostgreSQL (`atualizar_total_pedido`) foram criados para automatizar o cálculo do total do pedido sempre que itens são adicionados/removidos.
- **4. Views**: Uma view `detalhes_do_pedido` foi criada para simplificar e otimizar a consulta de informações completas de um pedido.
- **5. Edge Functions**:
    - `email-confirmacao`: Função para envio de e-mail de confirmação (simulado).
    - `exportar-csv`: Endpoint que gera e retorna um arquivo CSV com os detalhes de um pedido.

## Tecnologias Utilizadas
- **Supabase** (PostgreSQL, Auth, Storage, Edge Functions)
- **Deno / TypeScript** para as Edge Functions
- **Docker** para o ambiente de desenvolvimento local

## Como Executar o Projeto Localmente

1.  Clone este repositório: `git clone `
2.  Instale a Supabase CLI (se ainda não tiver).
3.  Execute `supabase start` para iniciar o ambiente local.
4.  As migrations do banco (criação de tabelas, funções, etc.) estão na pasta `supabase/migrations`. O Supabase as aplica automaticamente ao iniciar.
5.  Para testar as Edge Functions, execute `supabase functions serve` em um novo terminal e use as chaves de API fornecidas pelo comando `supabase start`.

## Decisões de Arquitetura

Nesta seção, explique brevemente as decisões que você tomou, por exemplo:

* **Autenticação**: "Optei por utilizar o sistema de autenticação nativo do Supabase (`auth.users`) e criar uma tabela `profiles` separada para dados públicos, que é a prática recomendada pela documentação oficial para maior segurança e flexibilidade."
* **Cálculo do Total**: "Decidi usar uma função e um trigger no PostgreSQL para calcular o total do pedido. Isso garante consistência dos dados no nível do banco e remove a responsabilidade da aplicação cliente, tornando o sistema mais robusto."

---