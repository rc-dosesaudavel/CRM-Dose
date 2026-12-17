# Publicação (deploy)

## Ambientes

| Ambiente | Endereço | Onde roda | Versão do Twenty |
| --- | --- | --- | --- |
| Produção | _ainda não publicado_ | Vercel (planejado) | 2.74.0 |

## Como publicar

_Ainda não publicado (dezembro de 2026). A escolha é a Vercel._

O Twenty tem quatro partes, e só a primeira cabe na Vercel:

| Parte | O que é | Roda na Vercel? |
| --- | --- | --- |
| Front (`twenty-front`) | Site estático gerado pelo Vite | Sim |
| Servidor (`twenty-server`) | API NestJS sempre ligada | Não: precisa de um processo contínuo |
| Worker | Fila de tarefas em segundo plano (e-mails, automações) | Não |
| PostgreSQL 16 e Redis | Banco de dados e fila | Não: serviços gerenciados à parte |

Por isso o servidor, o worker, o banco e o Redis precisam de outra hospedagem. O Twenty oferece imagens Docker e arquivos de exemplo em [packages/twenty-docker/](../packages/twenty-docker/) (Docker Compose, Kubernetes e Helm).

## Variáveis de ambiente

Liste aqui o nome e a finalidade de cada variável usada em produção. Nunca escreva os valores (senhas, chaves) neste arquivo.

## Histórico de atualizações do Twenty

| Data | De | Para | Observações |
| --- | --- | --- | --- |
| 2026-12 | — | 2.74.0 | Importação inicial |
