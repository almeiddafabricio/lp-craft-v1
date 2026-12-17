/* =========================================================================
   CONFIGURAÇÃO CENTRAL DA PÁGINA
   Tudo que você precisa trocar antes de publicar está aqui.
   ========================================================================= */

/**
 * Checkout do Plano Básico (R$ 9,90) no botão "QUERO O BÁSICO" do card.
 * O clique abre o pop-up de upsell em vez de navegar; este link só é usado
 * se o visitante abrir o botão em nova aba (Ctrl/Cmd + clique) ou sem JavaScript.
 */
export const CHECKOUT_BASICO = "https://ggcheckout.app/checkout/v5/cnwvDubAwmon77SvEWNt9W";

/**
 * Checkout do Plano Básico (R$ 9,90) para quem RECUSA a oferta de R$ 14,90:
 * link "Não, obrigado. Quero só o Básico por R$ 9,90" do pop-up de upsell.
 */
export const CHECKOUT_BASICO_RECUSA = "https://ggcheckout.app/checkout/v5/EjG9EGy8RM9GPT0eIyoNTO";

/** Checkout do Plano Premium (R$ 24,90): botão "QUERO O PREMIUM" do card */
export const CHECKOUT_PREMIUM = "https://ggcheckout.app/checkout/v5/qf94tOYeYDGW5yPTikUYpD";

/**
 * Checkout do Premium com preço especial (R$ 14,90 = PRICES.ofertaPremium).
 * Botão "QUERO A OFERTA" do pop-up de upsell que abre ao clicar em "QUERO O BÁSICO".
 */
export const CHECKOUT_PREMIUM_OFERTA = "https://ggcheckout.app/checkout/v2/8WkaFPwRibvjIFZB6x2oy5";

/** id da seção de planos: todos os CTAs do topo rolam até aqui */
export const PLANOS_ID = "planos";

/** Nome do produto (logo, rodapé, textos) */
export const PRODUCT_NAME = "+300 Moldes Carros 3D";

/** TROCAR: links legais do rodapé */
export const TERMS_URL = "#";
export const PRIVACY_URL = "#";

/**
 * VSL do Hero, hospedada na VTurb (vídeo vertical 9:16).
 * ATENÇÃO: os mesmos IDs aparecem no index.html (código de otimização no <head>
 * e carregador do player no fim do <body>). Ao trocar o vídeo, troque nos dois lugares.
 */
export const VTURB = {
  playerId: "6b1b5eaac918ff31e9bd3b2b",
  playerScript:
    "https://scripts.converteai.net/bc0580f9-e97a-4019-ac88-9467636745fb/players/6b1b5eaac918ff31e9bd3b2b/v4/player.js",
  /** Capa do vídeo: aparece na tela do celular enquanto o player carrega */
  poster: "https://cdn.converteai.net/bc0580f9-e97a-4019-ac88-9467636745fb/6b1b5ea5adeb98933f939c7f/poster.jpg",
} as const;

/** Vídeo de depoimento (VTurb, vertical 9:16): 1º item do carrossel de feedbacks.
 *  Vai em iframe (código de embed em iframe da VTurb): roda isolado da página, sem dividir
 *  scripts com a VSL do topo. Só carrega quando o visitante chega perto da seção. */
export const VTURB_FEEDBACK = {
  playerId: "6b2361e8997d30d7beb9ae06",
  embedUrl:
    "https://scripts.converteai.net/bc0580f9-e97a-4019-ac88-9467636745fb/players/6b2361e8997d30d7beb9ae06/v4/embed.html",
  sdkUrl: "https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js",
  /** Capa do vídeo: aparece no card enquanto o iframe carrega */
  poster: "https://cdn.converteai.net/bc0580f9-e97a-4019-ac88-9467636745fb/6b2361e5bcdb38db0d62a208/poster.jpg",
} as const;

/** Preços (em reais). Usados nos cards de plano e no pop-up de upsell. */
export const PRICES = {
  basico: { de: 47.9, por: 9.9 },
  premium: { de: 67.9, por: 24.9 },
  /** Preço especial do Premium no pop-up de upsell (clique em "QUERO O BÁSICO") */
  ofertaPremium: 14.9,
} as const;
