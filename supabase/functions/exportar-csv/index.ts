import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')

serve(async (req) => {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    const { pedido_id } = await req.json()

    // Busca todos os itens do pedido usando a nossa view
    const { data: itens, error } = await supabase
      .from('detalhes_do_pedido')
      .select('produto_nome, quantidade, preco_unitario')
      .eq('pedido_id', pedido_id)

    if (error) throw error

    // 1. Cria o cabeçalho do CSV
    let csvContent = "Produto,Quantidade,Preco Unitario\n";

    // 2. Adiciona cada item como uma nova linha
    itens.forEach(item => {
      csvContent += `${item.produto_nome},${item.quantidade},${item.preco_unitario}\n`;
    });

    // 3. Retorna o conteúdo com os headers corretos para forçar o download
    return new Response(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="pedido_${pedido_id}.csv"`,
      },
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
