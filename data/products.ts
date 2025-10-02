export type Categoria =
  | "cafes"
  | "lanches"
  | "cafes-em-saco"
  | "cheesecakes"
  | "xicaras"
  | "vestuario";

export interface Produto {
  id: string;
  slug: string;
  nome: string;
  categoria: Categoria;
  descricao: string;
  preco: number; // em reais
  imagem: string; // url remota
  alt?: string;
  tags?: string[];
  destaque?: boolean;
}

// URLs do Unsplash (livre para uso; recomenda-se dar crédito em produção)
export const produtos: Produto[] = [
  {
    id: "1",
    slug: "espresso-classico",
    nome: "Espresso Clássico",
    categoria: "cafes",
    descricao: "Café espresso encorpado com notas de chocolate amargo.",
    preco: 8.5,
    imagem:
      "https://images.unsplash.com/photo-1717768023941-78186ff7a5d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Xícara de espresso com crema dourada",
    tags: ["forte", "clássico"],
    destaque: true,
  },
  {
    id: "2",
    slug: "capuccino-cremoso",
    nome: "Capuccino Cremoso",
    categoria: "cafes",
    descricao: "Espuma aveludada e equilíbrio entre café, leite e cacau.",
    preco: 12.0,
    imagem:
      "https://images.unsplash.com/photo-1735450894872-081ac8a1c9de?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Capuccino com espuma cremosa visto de cima",
    tags: ["cremoso"],
  },
  {
    id: "3",
    slug: "pao-de-queijo-artesanal",
    nome: "Pão de Queijo Artesanal",
    categoria: "lanches",
    descricao: "Tradicional, crocante por fora e macio por dentro.",
    preco: 7.0,
    imagem:
      "https://images.unsplash.com/photo-1559141680-d0bd7bc5af84?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Pão de queijo em prato rústico",
    tags: ["artesanal"],
  },
  {
    id: "4",
    slug: "blend-casa-250g",
    nome: "Blend da Casa 250g",
    categoria: "cafes-em-saco",
    descricao: "Mistura especial de grãos selecionados, torra média.",
    preco: 32.9,
    imagem:
      "https://images.unsplash.com/photo-1656038005237-8a2ba5f6f0c9?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Saco de café em grãos com grãos derramados ao redor",
    tags: ["torra média"],
    destaque: true,
  },
  {
    id: "5",
    slug: "cold-brew-frutas",
    nome: "Cold Brew Frutas",
    categoria: "cafes",
    descricao: "Infusão lenta e refrescante com notas frutadas.",
    preco: 14.5,
    imagem:
      "https://images.unsplash.com/photo-1673878651517-9d6f621f5eb4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Copo de cold brew com gelo e condensação",
    tags: ["frutado", "gelado"],
  },
  {
    id: "6",
    slug: "cookie-chocolate",
    nome: "Cookie de Chocolate",
    categoria: "lanches",
    descricao:
      "Cookie amanteigado com pedaços generosos de chocolate meio amargo.",
    preco: 9.0,
    imagem:
      "https://images.unsplash.com/photo-1623659945071-5a25a75bcd86?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Cookie de chocolate próximo à câmera",
  },
  // Novos sacos de grãos de café
  {
    id: "7",
    slug: "cafe-gourmet-500g",
    nome: "Café Gourmet 500g",
    categoria: "cafes-em-saco",
    descricao: "Grãos especiais de origem única, torra escura.",
    preco: 58.9,
    imagem:
      "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Embalagem de café gourmet com grãos ao fundo",
    tags: ["gourmet", "torra escura"],
    destaque: true,
  },
  {
    id: "8",
    slug: "arabica-premium-1kg",
    nome: "Arábica Premium 1kg",
    categoria: "cafes-em-saco",
    descricao: "100% arábica de montanha, sabor intenso e aroma marcante.",
    preco: 89.9,
    imagem:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Grãos de café arábica em tigela de madeira",
    tags: ["arábica", "premium"],
  },
  {
    id: "9",
    slug: "decafeinado-250g",
    nome: "Descafeinado 250g",
    categoria: "cafes-em-saco",
    descricao: "Café sem cafeína com todo o sabor preservado.",
    preco: 36.9,
    imagem:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Grãos de café espalhados sobre superfície escura",
    tags: ["descafeinado"],
  },
  // Cheesecakes
  {
    id: "10",
    slug: "cheesecake-frutas-vermelhas",
    nome: "Cheesecake de Frutas Vermelhas",
    categoria: "cheesecakes",
    descricao: "Cremoso cheesecake com cobertura de frutas vermelhas frescas.",
    preco: 18.5,
    imagem:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Fatia de cheesecake com frutas vermelhas em prato elegante",
    tags: ["cremoso", "frutas"],
    destaque: true,
  },
  {
    id: "11",
    slug: "cheesecake-doce-leite",
    nome: "Cheesecake de Doce de Leite",
    categoria: "cheesecakes",
    descricao: "Irresistível cheesecake com calda de doce de leite artesanal.",
    preco: 16.9,
    imagem:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Cheesecake com cobertura dourada de doce de leite",
    tags: ["doce de leite", "artesanal"],
  },
  {
    id: "12",
    slug: "cheesecake-limao",
    nome: "Cheesecake de Limão",
    categoria: "cheesecakes",
    descricao: "Refrescante cheesecake com toque cítrico equilibrado.",
    preco: 15.5,
    imagem:
      "https://images.unsplash.com/photo-1710362778452-07fabf048bb1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hlZXNlY2FrZSUyMGxlbW9ufGVufDB8fDB8fHwy",
    alt: "Cheesecake de limão com decoração cítrica",
    tags: ["cítrico", "refrescante"],
  },
  // Xícaras de café
  {
    id: "13",
    slug: "xicara-ceramica-artesanal",
    nome: "Xícara Cerâmica Artesanal",
    categoria: "xicaras",
    descricao: "Xícara de cerâmica feita à mão com pires combinando.",
    preco: 45.0,
    imagem:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Xícara de cerâmica artesanal em tons terrosos",
    tags: ["artesanal", "cerâmica"],
  },
  {
    id: "14",
    slug: "xicara-vidro-duplo",
    nome: "Xícara Vidro Duplo",
    categoria: "xicaras",
    descricao: "Elegante xícara de vidro duplo que mantém a temperatura.",
    preco: 52.9,
    imagem:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Xícara de vidro duplo transparente com café",
    tags: ["elegante", "térmica"],
  },
  {
    id: "15",
    slug: "kit-xicaras-espresso",
    nome: "Kit Xícaras Espresso (4un)",
    categoria: "xicaras",
    descricao: "Conjunto de 4 xícaras pequenas ideais para espresso.",
    preco: 89.9,
    imagem:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Conjunto de xícaras pequenas para espresso",
    tags: ["conjunto", "espresso"],
  },
  // Vestuário
  {
    id: "16",
    slug: "camiseta-logo-cafeteria",
    nome: "Camiseta Logo Cafeteria",
    categoria: "vestuario",
    descricao: "Camiseta 100% algodão com logo da cafeteria estampado.",
    preco: 39.9,
    imagem:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Camiseta casual com estampa de café",
    tags: ["algodão", "casual"],
  },
  {
    id: "17",
    slug: "bone-snapback-cafe",
    nome: "Boné Snapback Café",
    categoria: "vestuario",
    descricao: "Boné ajustável com bordado temático de café.",
    preco: 29.9,
    imagem:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Boné escuro com logo bordado",
    tags: ["ajustável", "bordado"],
  },
  {
    id: "18",
    slug: "camiseta-coffee-lover",
    nome: "Camiseta Coffee Lover",
    categoria: "vestuario",
    descricao: "Design exclusivo para verdadeiros amantes de café.",
    preco: 42.9,
    imagem:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FtaXNhfGVufDB8fDB8fHwy",
    alt: "Camiseta com design gráfico relacionado a café",
    tags: ["design exclusivo", "coffee lover"],
    destaque: true,
  },
];

export function getProdutoPorSlug(slug: string) {
  return produtos.find((p) => p.slug === slug);
}

export function listarPorCategoria(categoria?: Categoria) {
  return categoria
    ? produtos.filter((p) => p.categoria === categoria)
    : produtos;
}
