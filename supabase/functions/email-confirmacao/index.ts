import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

// Declaração mínima para o editor/TypeScript quando a configuração do Deno
// não está habilitada no workspace. Isso não altera o comportamento em tempo
// de execução no Deno, apenas ajuda o TS/IDE a reconhecer o global.
declare const Deno: {
  env: {
    get(name: string): string | undefined
  }
}

// ATENÇÃO: É crucial usar um serviço de e-mail. Supabase não envia e-mails.
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')

serve(async (req: Request) => {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    const { pedido_id } = await req.json()

    // Usamos a view para buscar os dados do cliente e do pedido
    const { data: pedidoData, error } = await supabase
      .from('detalhes_do_pedido')
      .select('cliente_nome, total_do_pedido')
      .eq('pedido_id', pedido_id)
      .single()

    if (error) throw error

    // Lógica para enviar o e-mail usando Resend
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'ecommerce@seudominio.com',
        to: 'email.do.cliente@exemplo.com', 
        subject: `Confirmação do Pedido #${pedido_id}`,
        html: `<h1>Olá, ${pedidoData.cliente_nome}!</h1><p>Seu pedido de R$ ${pedidoData.total_do_pedido} foi confirmado com sucesso.</p>`,
      }),
    })

    if (!res.ok) {
      throw new Error('Falha ao enviar e-mail')
    }

    return new Response(JSON.stringify({ message: "E-mail enviado!" }), {
      headers: { 'Content-Type': 'application/json' },
    })

  } catch (error: unknown) {
    
    const message = error instanceof Error ? error.message : String(error)
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
