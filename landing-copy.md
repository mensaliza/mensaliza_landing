# Mensaliza — Copy da Landing Page

> ⚠️ **Documento histórico (rascunho de out/2026).** Não é a copy publicada. Planos, preços e CTAs daqui estão desatualizados (placeholders R$ 49/99/199 e "Agendar demonstração"). A copy viva está em `src/lib/landing-content.ts`, e os planos espelham o `MENSALIZA_PLANS` do mensaliza_app (Basic R$ 29 a Scale R$ 179). O CTA atual é "Testar 14 dias grátis".

Documento de referência para a landing one-page do Mensaliza.  
Todas as seções usam âncoras internas — sem navegação para outras páginas.

---

## Metadados (SEO)

- **Title:** Mensaliza — Cobrança mensal automática via WhatsApp
- **Description:** Organize seus assinantes, envie cobranças no dia certo pelo WhatsApp e acompanhe pagamentos Pix com comprovante. Menos mensagens manuais, mais previsibilidade.
- **Lang:** pt-BR

---

## 1. Header

**Logo:** Mensaliza

**Links de navegação (âncoras):**
- Para quem é → `#para-quem-e`
- Funcionalidades → `#funcionalidades`
- Como funciona → `#como-funciona`
- Preços → `#precos`
- FAQ → `#faq`

**Botões:**
- Secundário: **Entrar** → link externo para o app SaaS (URL a definir)
- Primário: **Agendar demonstração** → `#agendar-demo` ou link de calendário/WhatsApp

---

## 2. Hero

**Badge (opcional):** Para profissionais com receita recorrente

**Headline:**
> Pare de cobrar seus clientes um por um. Deixe o Mensaliza fazer isso por você.

**Subheadline:**
> Cadastre seus assinantes, defina o dia de pagamento e o Mensaliza envia a cobrança automaticamente via WhatsApp. Seu cliente paga pelo Pix, envia o comprovante e você aprova tudo em um só lugar.

**CTAs:**
- Primário: **Agendar demonstração**
- Secundário: **Ver como funciona** → `#como-funciona`

**Bullets de confiança:**
- Sem maquininha
- Sem intermediar o pagamento — o dinheiro cai direto na sua conta
- Controle total dos comprovantes
- Cobrança no dia certo, sem você precisar lembrar

**Visual sugerido:** mockup do dashboard + preview de mensagem WhatsApp com link de pagamento.

---

## 3. Para quem é

**ID da âncora:** `#para-quem-e`

**Título:**
> Feito para quem vive de mensalidade

**Subtítulo:**
> Se você tem clientes que pagam todo mês e já cansou de mandar mensagem cobrando, o Mensaliza foi feito para você.

**Cards / lista de personas:**

| Persona | Dor | Como o Mensaliza ajuda |
|---------|-----|------------------------|
| Nutricionistas | Pacientes esquecem de pagar o plano mensal | Cobrança automática no vencimento |
| Psicólogas | Cobrar pode parecer invasivo e atrapalhar a relação | O bot envia a mensagem — você não precisa |
| Professores de beach tennis / tênis | Turmas grandes, difícil controlar quem pagou | Dashboard com pagos, pendentes e atrasados |
| Personal trainers | Receita recorrente espalhada no WhatsApp | Base organizada + previsão de recebimentos |
| Mentores e comunidades | Membros somem sem avisar quando não pagam | Visibilidade de inativos e atrasos |
| Pequenos negócios com assinatura | Planilha ou caderno não escalam | Gestão centralizada da base de assinantes |

**Frase de fechamento:**
> Se você cobra por Pix ou transferência todo mês e quer parar de fazer isso na mão, o Mensaliza é para você.

---

## 4. Funcionalidades

**ID da âncora:** `#funcionalidades`

**Título:**
> Tudo que você precisa para cobrar sem estresse

**Subtítulo:**
> Quatro pilares que resolvem o dia a dia de quem gerencia assinantes.

---

### 4.1 Gestão da base de assinantes

**Ícone sugerido:** usuários / lista

**Título:** Sua base de clientes organizada

**Texto:**
> Cadastre todos os seus assinantes em um só lugar. Veja quem está ativo, quem está inativo, datas de vencimento e histórico de pagamentos. Ative ou desative assinantes quando quiser — sem planilha, sem caderno.

**Bullets:**
- Cadastro completo de assinantes
- Status ativo / inativo
- Data de vencimento por cliente
- Histórico de pagamentos

---

### 4.2 Previsão e controle financeiro

**Ícone sugerido:** gráfico / calendário

**Título:** Saiba quanto vai entrar — e quem está atrasado

**Texto:**
> Tenha visão clara da sua receita recorrente. Veja recebimentos previstos para o mês, pagamentos confirmados, pendentes de aprovação e clientes em atraso. Tome decisões com dados, não com achismo.

**Bullets:**
- Previsão de recebimentos do mês
- Pagamentos confirmados vs. pendentes
- Alertas de atraso
- Dashboard financeiro simplificado

---

### 4.3 Cobrança automática via WhatsApp

**Ícone sugerido:** WhatsApp / mensagem

**Título:** Cobrança no dia certo, sem você precisar mandar mensagem

**Texto:**
> No dia de pagamento de cada assinante, o Mensaliza envia automaticamente uma mensagem via WhatsApp com o link de pagamento. Sem você precisar abrir o celular, sem lista de contatos, sem "oi, lembra da mensalidade?".

**Bullets:**
- Envio automático no dia do vencimento
- Mensagem personalizada com link de pagamento
- Chave Pix copiável com um clique
- Funciona enquanto você atende, treina ou descansa

---

### 4.4 Aprovação de comprovantes

**Ícone sugerido:** check / documento

**Título:** Cliente envia o comprovante, você aprova em segundos

**Texto:**
> Seu cliente paga pelo Pix no banco dele, tira print ou envia o PDF do comprovante pelo link. Você recebe tudo no dashboard e aprova ou rejeita com um clique. Simples, rápido e sob seu controle.

**Bullets:**
- Comprovante por imagem ou PDF
- Fila de aprovação no dashboard
- Aprovar ou rejeitar com um clique
- Histórico completo por assinante

---

## 5. Alívio da cobrança

**Título:**
> Cobrar não precisa ser constrangedor

**Texto:**
> Você conhece a sensação: o cliente está atrasado, você precisa cobrar, mas não quer parecer insistente ou atrapalhar a relação. Então você adia. E adia de novo. E a receita vai escapando.

> O Mensaliza assume essa responsabilidade por você. A mensagem vem do sistema, no tom certo, no dia certo. Você continua sendo o profissional — não o cobrador.

**Destaques (3 colunas):**

| Antes | Com Mensaliza |
|-------|---------------|
| Você manda "oi, tudo bem? só lembrando..." | O bot envia a cobrança automaticamente |
| Planilha desatualizada | Dashboard em tempo real |
| Constrangimento de cobrar pessoalmente | Relacionamento preservado |

**Frase de fechamento:**
> Menos peso na consciência. Mais previsibilidade no bolso.

---

## 6. Como funciona

**ID da âncora:** `#como-funciona`

**Título:**
> Simples para você. Simples para seu cliente.

**Subtítulo:**
> Do cadastro à aprovação do comprovante — em poucos passos.

---

### Para o profissional

**Passo 1 — Cadastre seus assinantes**  
Adicione nome, valor, dia de vencimento e chave Pix.

**Passo 2 — Configure a cobrança**  
Defina a mensagem e o horário de envio. O Mensaliza cuida do resto.

**Passo 3 — Acompanhe no dashboard**  
Veja quem pagou, quem está pendente e quem está atrasado.

**Passo 4 — Aprove os comprovantes**  
Cliente envia, você valida. Pronto.

---

### Para o cliente do profissional

**Passo 1 — Recebe a mensagem no WhatsApp**  
No dia do vencimento, chega uma mensagem com o link de pagamento.

**Passo 2 — Abre o link e copia a chave Pix**  
Com um toque, a chave Pix é copiada.

**Passo 3 — Paga no app do banco**  
O pagamento vai direto para a conta do profissional — sem intermediário.

**Passo 4 — Envia o comprovante**  
Tira print ou envia o PDF pelo mesmo link.

**Passo 5 — Aguarda aprovação**  
O profissional confirma e o pagamento fica registrado.

**Nota de destaque:**
> O Mensaliza **não processa pagamentos**. Seu cliente paga pelo Pix normalmente, direto para você. A plataforma organiza a cobrança e o comprovante.

---

## 7. Vídeo demonstrativo

**ID da âncora:** `#video`

**Título:**
> Veja o Mensaliza em ação

**Subtítulo:**
> Em menos de 2 minutos, entenda como funciona na prática.

**Placeholder:** embed de vídeo (YouTube / Loom) — URL a definir

**Roteiro sugerido (60–90 segundos):**

1. **Abertura (5s):** "Você cobra mensalidade e cansou de mandar mensagem um por um?"
2. **Problema (10s):** Mostrar profissional olhando WhatsApp, planilha bagunçada, cliente atrasado.
3. **Solução (15s):** Cadastro rápido de assinante no Mensaliza.
4. **Automação (15s):** Mensagem automática chegando no WhatsApp do cliente.
5. **Fluxo do cliente (15s):** Cliente abre link → copia Pix → paga → envia comprovante.
6. **Dashboard (15s):** Profissional aprova comprovante, vê receita prevista e atrasos.
7. **Fechamento (10s):** "Mensaliza. Cobrança automática. Sem constrangimento." + CTA Agendar demonstração.

**CTA abaixo do vídeo:** **Agendar demonstração**

---

## 8. Preços

**ID da âncora:** `#precos`

**Título:**
> Planos para cada tamanho de base

**Subtítulo:**
> Comece pequeno e escale conforme sua base cresce. Valores sujeitos a ajuste — confirme na demonstração.

**Toggle (opcional):** Mensal / Anual (economize X% no anual — placeholder)

---

### Plano Essencial

**Preço:** R$ 49/mês *(placeholder)*

**Para quem:** até 30 assinantes

**Inclui:**
- Gestão de assinantes (ativar / desativar)
- Cobrança automática via WhatsApp
- Link de pagamento com chave Pix
- Recebimento de comprovantes
- Dashboard com status de pagamentos
- Suporte por e-mail

**CTA:** Agendar demonstração

---

### Plano Profissional *(destaque — "Mais popular")*

**Preço:** R$ 99/mês *(placeholder)*

**Para quem:** até 100 assinantes

**Inclui:**
- Tudo do Essencial
- Previsão de recebimentos
- Alertas de atraso
- Histórico completo por assinante
- Relatórios mensais
- Suporte prioritário

**CTA:** Agendar demonstração

---

### Plano Escala

**Preço:** R$ 199/mês *(placeholder)*

**Para quem:** assinantes ilimitados

**Inclui:**
- Tudo do Profissional
- Múltiplos profissionais / equipe *(se aplicável)*
- Onboarding personalizado
- Suporte dedicado

**CTA:** Agendar demonstração

---

**Nota abaixo dos planos:**
> Todos os planos incluem cobrança automática via WhatsApp e aprovação de comprovantes. O pagamento Pix é feito diretamente entre seu cliente e você — o Mensaliza não retém valores.

**CTA alternativo (empresa / volume alto):**
> Tem uma base maior ou precisa de algo sob medida? **Fale conosco na demonstração.**

---

## 9. FAQ

**ID da âncora:** `#faq`

**Título:**
> Perguntas frequentes

---

**O Mensaliza processa pagamentos?**  
Não. O Mensaliza não é gateway de pagamento. Seu cliente paga pelo Pix diretamente na sua conta bancária. A plataforma organiza a cobrança, facilita o envio da chave Pix e centraliza os comprovantes para você aprovar.

---

**Como funciona o Pix?**  
Você cadastra sua chave Pix no Mensaliza. Quando o cliente abre o link de pagamento, a chave é copiada automaticamente. Ele paga no app do banco dele e envia o comprovante de volta pelo mesmo link.

---

**Como funciona a cobrança via WhatsApp?**  
No dia de vencimento de cada assinante, o Mensaliza envia automaticamente uma mensagem via WhatsApp com o link de pagamento. Você configura o horário e personaliza o texto. Não precisa mandar mensagem manualmente.

---

**Meu cliente precisa instalar algum app?**  
Não. Ele recebe a mensagem no WhatsApp, abre o link no navegador, copia a chave Pix, paga e envia o comprovante — tudo pelo celular, sem cadastro.

---

**E se o cliente enviar um comprovante errado ou falso?**  
Você tem controle total. Todo comprovante passa pela sua aprovação no dashboard. Se algo não bater, você rejeita e o assinante é notificado para reenviar.

---

**Posso ativar e desativar assinantes?**  
Sim. Assinantes inativos não recebem cobrança. Útil para pausas, cancelamentos ou clientes sazonais.

---

**Funciona para qualquer tipo de profissional?**  
Sim, desde que você tenha clientes pagando mensalmente — nutricionistas, psicólogas, professores de esporte, personal trainers, mentores, comunidades e pequenos negócios com assinatura.

---

**Preciso de maquininha ou conta PJ?**  
Não. O Mensaliza funciona com Pix pessoal ou PJ. Seu cliente paga por transferência normal.

---

**Meus dados e os dos meus clientes estão seguros?**  
Sim. Seus dados e os de seus assinantes são armazenados com segurança e não são compartilhados com terceiros.

---

**Posso cancelar quando quiser?**  
Sim. Sem fidelidade, sem multa. Você cancela quando quiser pelo painel ou entrando em contato.

---

**Como começo?**  
Agende uma demonstração. Em poucos minutos você vê o sistema funcionando e tira todas as dúvidas antes de começar.

---

## 10. CTA final

**ID da âncora:** `#agendar-demo`

**Título:**
> Pronto para parar de cobrar na mão?

**Subtítulo:**
> Agende uma demonstração gratuita e veja como o Mensaliza pode organizar sua receita recorrente.

**CTA primário:** **Agendar demonstração**

**CTA secundário:** **Entrar** (para quem já tem conta)

**Microcopy abaixo do botão:**
> Demonstração gratuita · Sem compromisso · Setup em minutos

---

## 11. Footer

**Logo:** Mensaliza

**Tagline:**
> Cobrança mensal automática para profissionais com assinantes.

**Links (âncoras internas):**
- Para quem é
- Funcionalidades
- Como funciona
- Preços
- FAQ

**Links externos:**
- Entrar → app SaaS (URL a definir)
- Agendar demonstração → calendário / WhatsApp (URL a definir)

**Legal (placeholders):**
- Termos de uso
- Política de privacidade

**Copyright:**
> © 2026 Mensaliza. Todos os direitos reservados.

---

## Notas para implementação

| Item | Status |
|------|--------|
| URL do app (botão Entrar) | A definir |
| URL agendar demonstração | A definir (Calendly, WhatsApp, etc.) |
| Vídeo demonstrativo | Placeholder — roteiro acima |
| Valores dos planos | Placeholder — confirmar antes do launch |
| Logo | Textual por enquanto |
| Imagens / mockups | A produzir na fase de design |

**Ordem das seções na página:**
1. Header (fixo)
2. Hero
3. Para quem é
4. Funcionalidades
5. Alívio da cobrança
6. Como funciona
7. Vídeo demonstrativo
8. Preços
9. FAQ
10. CTA final
11. Footer
