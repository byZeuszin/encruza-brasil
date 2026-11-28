# Encruza Brasil

Vitrine em HTML, CSS e JavaScript. Abra `index.html` para conferir o layout localmente. A versão publicada lê as peças ativas do Supabase com chave publicável e política de somente leitura. Se a consulta falhar, a versão publicada oferece atendimento pelo WhatsApp. Os dados de demonstração servem à prévia local.

## Publicação

Importe este repositório na Vercel usando o preset Other e a raiz do repositório. As imagens já estão incluídas. A migração do catálogo está em `supabase/migrations`.

## Pedidos

A sacola estima o frete e abre uma mensagem de WhatsApp com os itens, o CEP e o total estimado. O atendimento confirma estoque, prazo, preço e pagamento. A Vercel aplica os cabeçalhos de segurança em `vercel.json`.

## Checkout Transparente

Para a próxima etapa, usar as credenciais de teste do Mercado Pago. O servidor deve validar os itens e variantes, consultar os preços vigentes, recalcular o frete e persistir um pedido pendente antes de criar o pagamento. Usar o SDK oficial para tokenizar o cartão no navegador e manter o Access Token nas variáveis de ambiente do servidor. Vincular uma chave de idempotência a cada tentativa e validar as notificações assinadas antes de atualizar o pedido. Testar Pix, cartão aprovado e recusado, pagamento pendente e reenvio da mesma tentativa antes de ativar produção.
