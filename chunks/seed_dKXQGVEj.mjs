globalThis.process ??= {};
globalThis.process.env ??= {};
// \0virtual:emdash/seed
var userSeed = {
	"version": "1",
	"meta": {
		"name": "Tudo no Free",
		"description": "Template para pequenos negócios locais"
	},
	"collections": [
		{
			"slug": "hero",
			"label": "Hero",
			"labelSingular": "Hero",
			"supports": [],
			"fields": [
				{
					"slug": "titulo",
					"label": "Título principal",
					"type": "string"
				},
				{
					"slug": "tagline",
					"label": "Tagline (linha acima do título)",
					"type": "string"
				},
				{
					"slug": "subtitulo",
					"label": "Subtítulo",
					"type": "text"
				},
				{
					"slug": "cta_texto",
					"label": "Botão — Texto",
					"type": "string"
				},
				{
					"slug": "cta_url",
					"label": "Botão — Link",
					"type": "string"
				}
			]
		},
		{
			"slug": "passos",
			"label": "Como Funciona",
			"labelSingular": "Como Funciona",
			"supports": [],
			"fields": [
				{
					"slug": "titulo",
					"label": "Título da seção",
					"type": "string"
				},
				{
					"slug": "passo_1_titulo",
					"label": "Passo 1 — Título",
					"type": "string"
				},
				{
					"slug": "passo_1_descricao",
					"label": "Passo 1 — Descrição",
					"type": "text"
				},
				{
					"slug": "passo_2_titulo",
					"label": "Passo 2 — Título",
					"type": "string"
				},
				{
					"slug": "passo_2_descricao",
					"label": "Passo 2 — Descrição",
					"type": "text"
				},
				{
					"slug": "passo_3_titulo",
					"label": "Passo 3 — Título",
					"type": "string"
				},
				{
					"slug": "passo_3_descricao",
					"label": "Passo 3 — Descrição",
					"type": "text"
				}
			]
		},
		{
			"slug": "servicos",
			"label": "Funcionalidades",
			"labelSingular": "Funcionalidade",
			"supports": [],
			"fields": [{
				"slug": "titulo",
				"label": "Título",
				"type": "string",
				"required": true,
				"searchable": true
			}, {
				"slug": "descricao",
				"label": "Descrição",
				"type": "text"
			}]
		},
		{
			"slug": "autoridade",
			"label": "Autoridade",
			"labelSingular": "Autoridade",
			"supports": [],
			"fields": [
				{
					"slug": "titulo",
					"label": "Título da seção",
					"type": "string"
				},
				{
					"slug": "tagline",
					"label": "Tagline (linha acima do título)",
					"type": "string"
				},
				{
					"slug": "bio",
					"label": "Bio / Texto principal",
					"type": "text"
				},
				{
					"slug": "foto",
					"label": "Foto",
					"type": "image"
				},
				{
					"slug": "stat_1_numero",
					"label": "Stat 1 — Número",
					"type": "string"
				},
				{
					"slug": "stat_1_label",
					"label": "Stat 1 — Label",
					"type": "string"
				},
				{
					"slug": "stat_2_numero",
					"label": "Stat 2 — Número",
					"type": "string"
				},
				{
					"slug": "stat_2_label",
					"label": "Stat 2 — Label",
					"type": "string"
				},
				{
					"slug": "stat_3_numero",
					"label": "Stat 3 — Número",
					"type": "string"
				},
				{
					"slug": "stat_3_label",
					"label": "Stat 3 — Label",
					"type": "string"
				}
			]
		},
		{
			"slug": "faqs",
			"label": "Perguntas Frequentes",
			"labelSingular": "Pergunta",
			"supports": [],
			"fields": [{
				"slug": "pergunta",
				"label": "Pergunta",
				"type": "string",
				"required": true,
				"searchable": true
			}, {
				"slug": "resposta",
				"label": "Resposta",
				"type": "text",
				"required": true
			}]
		},
		{
			"slug": "cta",
			"label": "CTA Final",
			"labelSingular": "CTA Final",
			"supports": [],
			"fields": [
				{
					"slug": "titulo",
					"label": "Título",
					"type": "string"
				},
				{
					"slug": "subtitulo",
					"label": "Subtítulo",
					"type": "string"
				},
				{
					"slug": "botao_texto",
					"label": "Botão — Texto",
					"type": "string"
				},
				{
					"slug": "botao_url",
					"label": "Botão — Link",
					"type": "string"
				}
			]
		},
		{
			"slug": "posts",
			"label": "Posts",
			"labelSingular": "Post",
			"supports": [
				"drafts",
				"revisions",
				"search"
			],
			"fields": [
				{
					"slug": "title",
					"label": "Título",
					"type": "string",
					"required": true,
					"searchable": true
				},
				{
					"slug": "featured_image",
					"label": "Imagem de capa",
					"type": "image"
				},
				{
					"slug": "content",
					"label": "Conteúdo",
					"type": "portableText",
					"searchable": true
				},
				{
					"slug": "excerpt",
					"label": "Resumo",
					"type": "text"
				}
			]
		},
		{
			"slug": "pages",
			"label": "Páginas",
			"labelSingular": "Página",
			"supports": [
				"drafts",
				"revisions",
				"search"
			],
			"fields": [{
				"slug": "title",
				"label": "Título",
				"type": "string",
				"required": true,
				"searchable": true
			}, {
				"slug": "content",
				"label": "Conteúdo",
				"type": "portableText",
				"searchable": true
			}]
		}
	],
	"menus": [{
		"id": "menu-primary",
		"name": "primary",
		"label": "Menu Principal",
		"items": [
			{
				"type": "custom",
				"label": "Como funciona",
				"url": "/#como-funciona"
			},
			{
				"type": "custom",
				"label": "Funcionalidades",
				"url": "/#funcionalidades"
			},
			{
				"type": "custom",
				"label": "Blog",
				"url": "/blog"
			}
		]
	}],
	"content": {
		"hero": [{
			"id": "hero-principal",
			"slug": "hero-principal",
			"status": "published",
			"data": {
				"titulo": "Site profissional em 3 cliques. Banco de dados incluído. Zero custo com hospedagem.",
				"tagline": "2 minutos do zero ao site publicado",
				"subtitulo": "Enquanto \"especialistas\" ganham comissão da Hostgator e Hostinger, você instala um site completo com banco de dados e painel admin em 3 cliques — de graça, na sua conta Cloudflare, para sempre.",
				"cta_texto": "Criar meu site agora",
				"cta_url": "#instalar"
			}
		}],
		"passos": [{
			"id": "como-funciona",
			"slug": "como-funciona",
			"status": "published",
			"data": {
				"titulo": "Como funciona",
				"passo_1_titulo": "Clique no botão",
				"passo_1_descricao": "Coloque seu nome e e-mail. Pronto.",
				"passo_2_titulo": "Siga o tutorial",
				"passo_2_descricao": "A gente te mostra exatamente o que fazer. É só seguir.",
				"passo_3_titulo": "Site no ar",
				"passo_3_descricao": "Seu site publicado com banco de dados e painel admin. De graça."
			}
		}],
		"servicos": [
			{
				"id": "servico-1",
				"slug": "zero-mensalidade",
				"status": "published",
				"data": {
					"titulo": "Zero mensalidade — para sempre",
					"descricao": "Seu site fica na sua conta Cloudflare. Não tem plano, não tem cobrança, não tem surpresa."
				}
			},
			{
				"id": "servico-2",
				"slug": "banco-de-dados-incluso",
				"status": "published",
				"data": {
					"titulo": "Banco de dados incluído",
					"descricao": "A concorrência cobra caro por isso. Aqui vem junto, de graça."
				}
			},
			{
				"id": "servico-3",
				"slug": "painel-admin-sem-programador",
				"status": "published",
				"data": {
					"titulo": "Painel admin sem ser programador",
					"descricao": "Publique posts, atualize conteúdo, gerencie seu site. Direto pelo navegador."
				}
			},
			{
				"id": "servico-4",
				"slug": "dono-de-tudo",
				"status": "published",
				"data": {
					"titulo": "Você é dono de tudo",
					"descricao": "Não é uma plataforma que pode sair do ar ou mudar de preço. É sua conta, seu site, sua infraestrutura."
				}
			},
			{
				"id": "servico-5",
				"slug": "site-seguro-sem-pagar",
				"status": "published",
				"data": {
					"titulo": "Seu site seguro sem pagar nada",
					"descricao": "HTTPS automático incluído. Seus visitantes navegam com segurança."
				}
			},
			{
				"id": "servico-6",
				"slug": "personalizacao-total",
				"status": "published",
				"data": {
					"titulo": "Personalização total",
					"descricao": "Mude cores, textos, imagens, páginas. Do jeito que você quiser, quando quiser."
				}
			}
		],
		"autoridade": [{
			"id": "autoridade-principal",
			"slug": "autoridade-principal",
			"status": "published",
			"data": {
				"titulo": "Quem criou isso",
				"tagline": "Por que confiar",
				"bio": "Me chamo Tudo no Free. Faço sites desde os 12 anos. Já são 25 anos e mais de 200 sites no ar — sem pagar hospedagem. Criei essa ferramenta porque me enchi de ver gente pagando mensalidade à toa.",
				"stat_1_numero": "25+",
				"stat_1_label": "anos fazendo sites",
				"stat_2_numero": "200+",
				"stat_2_label": "sites sem pagar hospedagem",
				"stat_3_numero": "∞",
				"stat_3_label": "posts que você pode criar no painel"
			}
		}],
		"faqs": [
			{
				"id": "faq-1",
				"slug": "e-gratuito",
				"status": "published",
				"data": {
					"pergunta": "É realmente de graça?",
					"resposta": "Sim. Sem asterisco, sem \"grátis por 30 dias\". Seu site fica hospedado na sua conta Cloudflare, que tem plano gratuito permanente com limite de aproximadamente 1,5 milhão de visualizações por mês. Para um pequeno negócio, isso é mais do que suficiente."
				}
			},
			{
				"id": "faq-2",
				"slug": "preciso-programar",
				"status": "published",
				"data": {
					"pergunta": "Preciso saber programar?",
					"resposta": "Não. É seguir um tutorial. Se você sabe copiar e colar, você consegue."
				}
			},
			{
				"id": "faq-3",
				"slug": "o-que-e-cloudflare",
				"status": "published",
				"data": {
					"pergunta": "O que é o Cloudflare?",
					"resposta": "É a empresa de infraestrutura que sustenta 20% da internet. Shopify, Netflix e Wix usam a mesma rede. Tem plano gratuito para sempre."
				}
			},
			{
				"id": "faq-4",
				"slug": "dominio-proprio",
				"status": "published",
				"data": {
					"pergunta": "Posso colocar meu próprio domínio?",
					"resposta": "Sim. Depois que o site subir, você conecta seu domínio direto pelo painel do Cloudflare. Tutorial incluso."
				}
			},
			{
				"id": "faq-5",
				"slug": "mudar-site",
				"status": "published",
				"data": {
					"pergunta": "E se eu quiser mudar alguma coisa no site?",
					"resposta": "Textos, imagens e posts você já muda pelo painel admin. Para mudanças maiores no visual, você contrata um desenvolvedor ou fala com a gente."
				}
			},
			{
				"id": "faq-6",
				"slug": "por-que-gratuito",
				"status": "published",
				"data": {
					"pergunta": "Por que isso é de graça?",
					"resposta": "Porque o custo pra manter é zero. O site fica na sua conta, não na nossa. Não temos servidor pra pagar."
				}
			}
		],
		"cta": [{
			"id": "cta-final",
			"slug": "cta-final",
			"status": "published",
			"data": {
				"titulo": "Pronto para ter seu site no ar?",
				"subtitulo": "3 cliques. 2 minutos. De graça. Para sempre.",
				"botao_texto": "Criar meu site agora",
				"botao_url": "#instalar"
			}
		}],
		"posts": [
			{
				"id": "post-influenciadores-comissao",
				"slug": "quanto-influenciador-ganha-indicando-hospedagem",
				"status": "published",
				"data": {
					"title": "Quanto um influenciador ganha indicando hospedagem pra você",
					"featured_image": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80",
					"excerpt": "Enquanto você paga R$30/mês, o criador embolsa R$80 de comissão por cada indicação. Os números que eles não mostram.",
					"content": [
						{
							"_type": "block",
							"_key": "b1",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s1",
								"text": "O que ninguém te conta sobre indicações de hospedagem",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b2",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s2",
								"text": "Quando um influenciador de tecnologia faz um vídeo sobre \"a melhor hospedagem do mercado\", existe algo que ele raramente menciona: a comissão.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b3",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s3",
								"text": "Como funciona o programa de afiliados de hospedagem",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b4",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s4",
								"text": "Hostgator, Hostinger e GoDaddy têm programas de afiliados que pagam comissões de até 40% por cada venda indicada. Na prática, para cada cliente que usa o link do influenciador, ele embolsa um valor fixo ou percentual sobre a venda.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b5",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s5",
								"text": "Os números reais",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b6",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s6",
								"text": "Uma hospedagem de R$30/mês pode gerar R$80 a R$150 de comissão para o afiliado na primeira venda. Multiplica por milhares de seguidores clicando no link e você entende o incentivo financeiro por trás de cada \"recomendação honesta\".",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b7",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s7",
								"text": "Por que eles não falam do Cloudflare?",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b8",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s8",
								"text": "O Cloudflare tem um plano gratuito permanente que sustenta sites profissionais com banco de dados, CDN global e HTTPS automático. O problema para os afiliados: o Cloudflare não tem programa de comissão para hospedagem. Sem comissão, sem indicação.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b9",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s9",
								"text": "A alternativa que eles preferem ignorar",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b10",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s10",
								"text": "20% da internet já roda no Cloudflare. Netflix, Shopify e Wix usam a mesma infraestrutura que você pode usar de graça, para sempre, com banco de dados incluído.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b11",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s11",
								"text": "Conclusão",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "b12",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s12",
								"text": "Antes de contratar uma hospedagem por indicação de influenciador, pergunte: ele estaria indicando isso se não ganhasse comissão? Com o Tudo no Free, você coloca seu site no ar em 3 cliques, de graça, sem nenhum custo mensal.",
								"marks": []
							}],
							"markDefs": []
						}
					]
				}
			},
			{
				"id": "post-conta-cloudflare",
				"slug": "como-criar-conta-gratuita-cloudflare",
				"status": "published",
				"data": {
					"title": "Como criar sua conta gratuita na Cloudflare",
					"featured_image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
					"excerpt": "Passo a passo completo: do cadastro ao token de API. Leva 5 minutos e é de graça para sempre.",
					"content": [
						{
							"_type": "block",
							"_key": "c1",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s1",
								"text": "Por que criar uma conta no Cloudflare?",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c2",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s2",
								"text": "O Cloudflare é a maior rede de distribuição de conteúdo do mundo. 20% da internet roda por lá — e tem um plano gratuito permanente que suporta sites de pequenos negócios sem custo.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c3",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s3",
								"text": "Passo a passo para criar sua conta",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c4",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s4",
								"text": "1. Acesse o site do Cloudflare",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c5",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s5",
								"text": "Vá para cloudflare.com e clique em \"Sign Up\" no canto superior direito. Não precisa de cartão de crédito.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c6",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s6",
								"text": "2. Preencha seu e-mail e crie uma senha",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c7",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s7",
								"text": "Use um e-mail que você acessa com frequência. A confirmação chega em segundos.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c8",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s8",
								"text": "3. Confirme seu e-mail",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c9",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s9",
								"text": "Clique no link que o Cloudflare envia para ativar sua conta. Pronto — você já tem acesso ao painel.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c10",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s10",
								"text": "Como gerar seu token de API",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c11",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s11",
								"text": "O token é o que permite instalar seu site automaticamente. Veja como gerar:",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c12",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s12",
								"text": "1. Vá em My Profile → API Tokens",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c13",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s13",
								"text": "No canto superior direito, clique na sua foto e depois em \"My Profile\". Na aba lateral, clique em \"API Tokens\".",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c14",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s14",
								"text": "2. Clique em Create Token",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c15",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s15",
								"text": "Escolha a opção \"Edit Cloudflare Workers\" como template base e siga as instruções na tela.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c16",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s16",
								"text": "3. Copie o token",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c17",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s17",
								"text": "Guarde o token que aparece na tela — você só vê uma vez. Cole no Tudo no Free e clique em publicar.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c18",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s18",
								"text": "Pronto. Seu site sobe automaticamente.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "c19",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s19",
								"text": "Com o token na mão, volte ao Tudo no Free, cole e clique em publicar. Em menos de 2 minutos seu site está no ar com banco de dados e painel admin.",
								"marks": []
							}],
							"markDefs": []
						}
					]
				}
			},
			{
				"id": "post-ia-no-site",
				"slug": "como-integrar-ia-no-site-gratuito-sem-hosting",
				"status": "published",
				"data": {
					"title": "Como integrar IA no seu site gratuito sem hosting",
					"featured_image": "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=80",
					"excerpt": "Seu site pode responder perguntas, gerar conteúdo e atender clientes automaticamente — sem pagar nada a mais.",
					"content": [
						{
							"_type": "block",
							"_key": "i1",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s1",
								"text": "IA no seu site sem pagar nada a mais",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i2",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s2",
								"text": "Integrar inteligência artificial ao seu site já foi coisa de empresa grande com budget alto. Hoje, com as ferramentas certas, você conecta IA ao seu site Cloudflare de graça ou por centavos.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i3",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s3",
								"text": "O que é possível fazer com IA no seu site",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i4",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s4",
								"text": "Atendimento automático",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i5",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s5",
								"text": "Um chatbot que responde perguntas dos seus clientes 24 horas por dia, 7 dias por semana — sem você precisar estar online.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i6",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s6",
								"text": "Geração de conteúdo para o blog",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i7",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s7",
								"text": "Crie posts para o blog automaticamente com base em um tema. A IA escreve, você revisa e publica pelo painel admin.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i8",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s8",
								"text": "Respostas inteligentes nos formulários",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i9",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s9",
								"text": "Quando um visitante preenche um formulário de contato, a IA pode analisar a mensagem e responder automaticamente com informações relevantes.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i10",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s10",
								"text": "Ferramentas que funcionam com o Cloudflare",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i11",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s11",
								"text": "O Cloudflare tem o Workers AI — um serviço de IA que roda direto na borda da rede, sem servidor, sem custo extra no plano gratuito. Para casos mais avançados, você pode integrar com a API da OpenAI ou Claude da Anthropic.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i12",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s12",
								"text": "Por onde começar",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "i13",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s13",
								"text": "Comece pelo básico: instale seu site grátis com o Tudo no Free. Com o site no ar e o painel admin funcionando, você já tem a base para adicionar qualquer integração de IA.",
								"marks": []
							}],
							"markDefs": []
						}
					]
				}
			},
			{
				"id": "post-dominio-personalizado",
				"slug": "como-colocar-dominio-personalizado-site-sem-hosting",
				"status": "published",
				"data": {
					"title": "Como colocar seu domínio personalizado no site sem hosting",
					"featured_image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
					"excerpt": "Tem um .com.br? Conecta direto pelo painel do Cloudflare. Tutorial completo sem precisar de programador.",
					"content": [
						{
							"_type": "block",
							"_key": "d1",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s1",
								"text": "Por que ter um domínio próprio?",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d2",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s2",
								"text": "Ter um endereço como \"minhabarbearia.com.br\" passa muito mais profissionalismo do que um link genérico. E conectar ao Cloudflare é gratuito — você só paga pelo domínio em si.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d3",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s3",
								"text": "Comprando seu domínio",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d4",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s4",
								"text": "Se ainda não tem um domínio, você pode comprar no Registro.br (para .com.br) por cerca de R$40/ano, ou em provedores internacionais como Namecheap para .com. Escolha um nome curto, fácil de lembrar e relacionado ao seu negócio.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d5",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s5",
								"text": "Conectando o domínio ao Cloudflare",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d6",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s6",
								"text": "1. Adicione o domínio no painel do Cloudflare",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d7",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s7",
								"text": "No painel do Cloudflare, clique em \"Add a Site\" e digite seu domínio. Escolha o plano gratuito.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d8",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s8",
								"text": "2. Troque os nameservers",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d9",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s9",
								"text": "O Cloudflare vai te dar dois nameservers. Você precisa trocar esses nameservers no painel de onde comprou o domínio. Se tiver dúvida, o suporte do seu registrador pode te ajudar — é um processo simples.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d10",
							"style": "h3",
							"children": [{
								"_type": "span",
								"_key": "s10",
								"text": "3. Aguarde a propagação",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d11",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s11",
								"text": "Em até 24 horas o domínio propaga e seu site aparece no endereço escolhido, com HTTPS automático incluído.",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d12",
							"style": "h2",
							"children": [{
								"_type": "span",
								"_key": "s12",
								"text": "Resultado",
								"marks": []
							}],
							"markDefs": []
						},
						{
							"_type": "block",
							"_key": "d13",
							"style": "normal",
							"children": [{
								"_type": "span",
								"_key": "s13",
								"text": "Site profissional com domínio próprio, HTTPS automático e banco de dados — tudo de graça, para sempre, no Cloudflare. Se ainda não tem seu site no ar, instale agora com o Tudo no Free em 3 cliques.",
								"marks": []
							}],
							"markDefs": []
						}
					]
				}
			}
		]
	}
};
var seed = userSeed;
var mediaBasePath = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/.emdash";
export { mediaBasePath, seed, userSeed };
